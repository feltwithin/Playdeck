import { ConvexError, v } from "convex/values"

import { hashSource } from "../../../features/dojo/content/compile-course"
import { KEY_RE, parseTopic } from "../../../features/dojo/content/parse-topic"
import { internal } from "../../_generated/api"
import type { Doc, Id } from "../../_generated/dataModel"
import {
  action,
  env,
  internalAction,
  internalMutation,
  internalQuery,
  mutation,
  query,
  type MutationCtx,
  type QueryCtx,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"
import { logAudit } from "../lib/audit"

import { MAX_SOURCE_BYTES, MAX_TOPICS } from "./content"
import { buildPlan, runPublish } from "./publish"

/**
 * Drafts: topic sources the playdeck-dojo skill uploads for review
 * (docs/dojo/studio.md §2.7). The skill talks to the internal functions via
 * `npx convex run`; the admin reviews, edits and accepts in Studio. Accepting
 * writes the topic source and publishes the course.
 */

const MAX_DRAFTS = 100
const MAX_COURSES = 100
const MAX_KPS = 400
const MAX_NOTES_BYTES = 20_000

/** Topic key, title and counts from a draft's front matter. */
function describe(markdown: string) {
  if (new TextEncoder().encode(markdown).length > MAX_SOURCE_BYTES) {
    fail("This draft is too large. Split it into two topics.")
  }
  const { topic } = parseTopic(markdown)
  if (!topic || !KEY_RE.test(topic.key)) {
    fail("The draft needs front matter with a valid `topic:` (or `extends:`) key.")
  }
  return {
    topicKey: topic.key,
    title: topic.extends ? `Additions to ${topic.extends}` : topic.title || topic.key,
    kpCount: topic.kps.length,
    lessonCount: topic.lessons.length,
    itemCount: topic.items.length,
  }
}

async function requireDraft(ctx: QueryCtx, draftId: Id<"dojoDrafts">) {
  const draft = await ctx.db.get("dojoDrafts", draftId)
  if (!draft) fail("Draft not found.")
  return draft
}

/** The draft still in review for this course's topic, if any. */
async function openDraftFor(ctx: QueryCtx, courseId: Id<"dojoCourses">, topicKey: string) {
  const open = await ctx.db
    .query("dojoDrafts")
    .withIndex("by_courseId_and_status", (q) => q.eq("courseId", courseId).eq("status", "draft"))
    .take(MAX_DRAFTS)
  return open.find((d) => d.topicKey === topicKey) ?? null
}

/** The draft and the other open drafts of its group in this course, the draft first. */
async function openGroup(ctx: QueryCtx, courseId: Id<"dojoCourses">, draft: Doc<"dojoDrafts">) {
  if (!draft.group) return [draft]
  const open = await ctx.db
    .query("dojoDrafts")
    .withIndex("by_courseId_and_status", (q) => q.eq("courseId", courseId).eq("status", "draft"))
    .take(MAX_DRAFTS)
  return [draft, ...open.filter((d) => d.group === draft.group && d._id !== draft._id)]
}

async function requireRoomForDraft(ctx: QueryCtx) {
  const open = await ctx.db
    .query("dojoDrafts")
    .withIndex("by_status", (q) => q.eq("status", "draft"))
    .take(MAX_DRAFTS)
  if (open.length >= MAX_DRAFTS) fail("Too many drafts in review. Commit or discard some first.")
}

async function topicSource(ctx: QueryCtx, courseId: Id<"dojoCourses">, topicKey: string) {
  return await ctx.db
    .query("dojoTopicSources")
    .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", courseId).eq("topicKey", topicKey))
    .unique()
}

async function courseBySlug(ctx: QueryCtx, slug: string) {
  return await ctx.db
    .query("dojoCourses")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique()
}

// ---------------------------------------------------------------------------
// For the skill (internal; `npx convex run [--prod] dojo/studio/drafts:<fn>`)
// ---------------------------------------------------------------------------

export const listCoursesForSkill = internalQuery({
  args: {},
  handler: async (ctx) => {
    const courses = await ctx.db.query("dojoCourses").take(MAX_COURSES)
    const titles = new Map(courses.map((c) => [c._id as string, c.slug]))
    return courses
      .filter((c) => c.status !== "archived")
      .map((c) => ({
        slug: c.slug,
        title: c.title,
        publishedVersion: c.publishedVersion,
        forkOf: c.fork ? (titles.get(c.fork.parentCourseId) ?? null) : null,
      }))
  },
})

async function publishedOutline(ctx: QueryCtx, course: Doc<"dojoCourses">) {
  const topics = await ctx.db
    .query("dojoTopics")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
    .take(MAX_TOPICS * 4)
  const kps = await ctx.db
    .query("dojoKps")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
    .take(MAX_KPS * 4)
  const topicKey = new Map(topics.map((t) => [t._id as string, t.key]))
  const kpKey = new Map(kps.map((k) => [k._id as string, k.key]))
  return {
    topics: topics
      .filter((t) => !t.retired)
      .map((t) => ({ key: t.key, title: t.title, order: t.order })),
    kps: kps
      .filter((k) => !k.retired)
      .map((k) => ({
        key: k.key,
        topicKey: topicKey.get(k.topicId) ?? "",
        title: k.title,
        prerequisites: k.prerequisiteKpIds.map((id) => kpKey.get(id) ?? "?"),
      })),
  }
}

/**
 * Everything the skill needs to fit new content into a course: its sources
 * (to merge into or avoid id clashes with), the published KP graph, the
 * parent's graph for a fork, and drafts still waiting for review.
 */
export const courseOutline = internalQuery({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const course = await courseBySlug(ctx, args.slug)
    if (!course) fail(`No course with slug "${args.slug}".`)
    const sources = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", course._id))
      .take(MAX_TOPICS)
    const parent = course.fork ? await ctx.db.get("dojoCourses", course.fork.parentCourseId) : null
    const drafts = await ctx.db
      .query("dojoDrafts")
      .withIndex("by_courseId_and_status", (q) =>
        q.eq("courseId", course._id).eq("status", "draft")
      )
      .take(MAX_DRAFTS)
    return {
      course: {
        slug: course.slug,
        title: course.title,
        publishedVersion: course.publishedVersion,
      },
      sources: sources.map((s) => ({ topicKey: s.topicKey, markdown: s.markdown })),
      published: await publishedOutline(ctx, course),
      parent: parent
        ? { slug: parent.slug, title: parent.title, published: await publishedOutline(ctx, parent) }
        : null,
      pendingDrafts: drafts.map((d) => ({ id: d._id, topicKey: d.topicKey, markdown: d.markdown })),
    }
  },
})

/**
 * Upload a new draft, or replace one (`draftId`; a committed or discarded
 * draft goes back into review). Without `draftId`, an open draft for the same
 * course topic is replaced rather than duplicated.
 */
export const uploadDraft = internalMutation({
  args: {
    courseSlug: v.optional(v.string()),
    markdown: v.string(),
    sourceNotes: v.optional(v.string()),
    draftId: v.optional(v.id("dojoDrafts")),
    group: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const info = describe(args.markdown)
    if (args.group !== undefined && !KEY_RE.test(args.group)) fail("A group name must be [a-z0-9-].")
    if (args.sourceNotes && new TextEncoder().encode(args.sourceNotes).length > MAX_NOTES_BYTES) {
      fail("Source notes are too long.")
    }
    let courseId: Id<"dojoCourses"> | undefined
    if (args.courseSlug) {
      const course = await courseBySlug(ctx, args.courseSlug)
      if (!course) fail(`No course with slug "${args.courseSlug}".`)
      courseId = course._id
    }
    const now = nowIso()
    const target = args.draftId
      ? await requireDraft(ctx, args.draftId)
      : courseId
        ? await openDraftFor(ctx, courseId, info.topicKey)
        : null
    if (target) {
      if (target.status !== "draft") await requireRoomForDraft(ctx)
      await ctx.db.patch("dojoDrafts", target._id, {
        ...info,
        markdown: args.markdown,
        ...(courseId ? { courseId } : {}),
        ...(args.sourceNotes !== undefined ? { sourceNotes: args.sourceNotes } : {}),
        group: args.group,
        status: "draft",
        committedAt: undefined,
        committedBy: undefined,
        updatedAt: now,
      })
      return { draftId: target._id, ...info }
    }
    await requireRoomForDraft(ctx)
    const draftId = await ctx.db.insert("dojoDrafts", {
      ...info,
      courseId,
      markdown: args.markdown,
      sourceNotes: args.sourceNotes,
      group: args.group,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    })
    return { draftId, ...info }
  },
})

// ---------------------------------------------------------------------------
// Studio (admin)
// ---------------------------------------------------------------------------

/** Drafts in review. Committed topics live on their course page. */
export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireDojoAdmin(ctx)
    const rows = await ctx.db
      .query("dojoDrafts")
      .withIndex("by_status", (q) => q.eq("status", "draft"))
      .order("desc")
      .take(MAX_DRAFTS)
    const courses = new Map<string, Doc<"dojoCourses"> | null>()
    const out = []
    for (const row of rows) {
      if (row.courseId && !courses.has(row.courseId)) {
        courses.set(row.courseId, await ctx.db.get("dojoCourses", row.courseId))
      }
      const course = row.courseId ? courses.get(row.courseId) : null
      out.push({
        id: row._id,
        title: row.title,
        topicKey: row.topicKey,
        course: course ? { slug: course.slug, title: course.title } : null,
        kpCount: row.kpCount,
        lessonCount: row.lessonCount,
        itemCount: row.itemCount,
        createdAt: row.createdAt,
        updatedAt: row.updatedAt,
      })
    }
    return out
  },
})

async function countOpen(ctx: QueryCtx) {
  return (
    await ctx.db
      .query("dojoDrafts")
      .withIndex("by_status", (q) => q.eq("status", "draft"))
      .take(MAX_DRAFTS)
  ).length
}

export const openCount = query({
  args: {},
  handler: async (ctx) => {
    await requireDojoAdmin(ctx)
    return await countOpen(ctx)
  },
})

export const loadOpenCount = internalQuery({
  args: {},
  handler: async (ctx) => await countOpen(ctx),
})

export const get = query({
  args: { draftId: v.id("dojoDrafts") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const draft = await ctx.db.get("dojoDrafts", args.draftId)
    if (!draft) return null
    const course = draft.courseId ? await ctx.db.get("dojoCourses", draft.courseId) : null
    const existing = course ? await topicSource(ctx, course._id, draft.topicKey) : null
    const group = course && draft.status === "draft" ? await openGroup(ctx, course._id, draft) : [draft]
    return {
      id: draft._id,
      title: draft.title,
      topicKey: draft.topicKey,
      markdown: draft.markdown,
      sourceNotes: draft.sourceNotes ?? null,
      status: draft.status,
      course: course ? { id: course._id, slug: course.slug, title: course.title } : null,
      /** The course already has this topic: committing replaces its source. */
      replaces: existing != null,
      /** The other drafts accepted along with this one (a topic split). */
      acceptsWith: group
        .filter((d) => d._id !== draft._id)
        .map((d) => ({ id: d._id, topicKey: d.topicKey, title: d.title })),
      createdAt: draft.createdAt,
      updatedAt: draft.updatedAt,
    }
  },
})

/** Every course a draft can go to (the course picker). */
export const targetCourses = query({
  args: {},
  handler: async (ctx) => {
    await requireDojoAdmin(ctx)
    const courses = await ctx.db.query("dojoCourses").take(MAX_COURSES)
    return courses
      .filter((c) => c.status !== "archived")
      .map((c) => ({ id: c._id, slug: c.slug, title: c.title }))
      .sort((a, b) => a.title.localeCompare(b.title))
  },
})

/** Autosave. Unlike `uploadDraft`, it keeps a draft that doesn't parse yet. */
export const save = mutation({
  args: { draftId: v.id("dojoDrafts"), markdown: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const draft = await requireDraft(ctx, args.draftId)
    if (draft.status !== "draft") fail("This draft was already committed or discarded.")
    if (new TextEncoder().encode(args.markdown).length > MAX_SOURCE_BYTES) {
      fail("This draft is too large. Split it into two topics.")
    }
    if (draft.markdown === args.markdown) return null
    const { topic } = parseTopic(args.markdown)
    const info =
      topic && KEY_RE.test(topic.key)
        ? {
            topicKey: topic.key,
            title: topic.extends ? `Additions to ${topic.extends}` : topic.title || topic.key,
            kpCount: topic.kps.length,
            lessonCount: topic.lessons.length,
            itemCount: topic.items.length,
          }
        : {}
    await ctx.db.patch("dojoDrafts", draft._id, {
      ...info,
      markdown: args.markdown,
      updatedAt: nowIso(),
    })
    return null
  },
})

export const setCourse = mutation({
  args: { draftId: v.id("dojoDrafts"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const draft = await requireDraft(ctx, args.draftId)
    if (draft.status !== "draft") fail("This draft was already committed or discarded.")
    if (!(await ctx.db.get("dojoCourses", args.courseId))) fail("Course not found.")
    await ctx.db.patch("dojoDrafts", draft._id, { courseId: args.courseId, updatedAt: nowIso() })
    return null
  },
})

export const setStatus = mutation({
  args: {
    draftId: v.id("dojoDrafts"),
    status: v.union(v.literal("draft"), v.literal("discarded")),
  },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const draft = await requireDraft(ctx, args.draftId)
    if (draft.status === args.status) return null
    if (args.status === "discarded") {
      if (draft.status === "committed") fail("A committed draft can't be discarded.")
      await ctx.db.patch("dojoDrafts", draft._id, { status: "discarded", updatedAt: nowIso() })
      return null
    }
    // Back into review. The topic may have been edited since a commit, so a
    // committed draft restarts from the course's current source.
    if (draft.courseId) {
      const other = await openDraftFor(ctx, draft.courseId, draft.topicKey)
      if (other) fail("This topic already has a draft in review.")
    }
    await requireRoomForDraft(ctx)
    const source =
      draft.status === "committed" && draft.courseId
        ? await topicSource(ctx, draft.courseId, draft.topicKey)
        : null
    await ctx.db.patch("dojoDrafts", draft._id, {
      ...(source ? { ...describe(source.markdown), markdown: source.markdown } : {}),
      status: "draft",
      committedAt: undefined,
      committedBy: undefined,
      updatedAt: nowIso(),
    })
    return null
  },
})

/**
 * Open a course topic as a draft (Studio's "Draft changes"): the open draft
 * for it if there is one, else a new draft of its current source.
 */
export const draftFromTopic = mutation({
  args: { courseId: v.id("dojoCourses"), topicKey: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const open = await openDraftFor(ctx, args.courseId, args.topicKey)
    if (open) return open._id
    const source = await topicSource(ctx, args.courseId, args.topicKey)
    if (!source) fail("Topic not found.")
    await requireRoomForDraft(ctx)
    const now = nowIso()
    return await ctx.db.insert("dojoDrafts", {
      ...describe(source.markdown),
      courseId: args.courseId,
      markdown: source.markdown,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    })
  },
})

export const loadForCommit = internalQuery({
  args: { draftId: v.id("dojoDrafts") },
  handler: async (ctx, args) => await ctx.db.get("dojoDrafts", args.draftId),
})

export const loadGroup = internalQuery({
  args: { draftId: v.id("dojoDrafts"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const draft = await requireDraft(ctx, args.draftId)
    return await openGroup(ctx, args.courseId, draft)
  },
})

/** The KP keys of the course's other open drafts, to say where a missing prerequisite waits. */
export const openDraftKps = internalQuery({
  args: { courseId: v.id("dojoCourses"), exceptDraftId: v.id("dojoDrafts") },
  handler: async (ctx, args) => {
    const open = await ctx.db
      .query("dojoDrafts")
      .withIndex("by_courseId_and_status", (q) => q.eq("courseId", args.courseId).eq("status", "draft"))
      .take(MAX_DRAFTS)
    return open
      .filter((d) => d._id !== args.exceptDraftId)
      .map((d) => ({ topicKey: d.topicKey, kps: parseTopic(d.markdown).topic?.kps.map((k) => k.key) ?? [] }))
  },
})

const UNKNOWN_PREREQ = /: unknown prerequisite "([^"]+)"\.$/

type DraftCheck = {
  errors: { topicKey: string; line: number; message: string }[]
  warnings: { topicKey: string; line: number; message: string }[]
  /** The draft topic's KPs and what each requires, with titles. */
  kps: {
    key: string
    title: string
    isNew: boolean
    prerequisites: { key: string; title: string; topicKey: string; inDraft: boolean }[]
  }[]
  /** The rest of the course that requires the draft's KPs. */
  dependents: { key: string; title: string; topicKey: string; requires: string }[]
  diff: { added: number; changed: number; retired: number } | null
  markdownHash: string
  /** The course's source hashes with the draft in, for the publish guard. */
  sourceHashes: Record<string, string>
  /** Attempted items whose answer key changes: accepting needs a re-grade confirm. */
  answerKeyChanges: { key: string; attempts: number }[]
  /** Other topics with unpublished changes that publish along with the draft. */
  alsoPublishes: string[]
  /** The other drafts of its group, accepted along with it (a topic split). */
  acceptsWith: string[]
}

/** The draft's open group in the course (the draft first; just the draft if it has none). */
async function groupOf(
  ctx: Parameters<typeof buildPlan>[0],
  draft: Doc<"dojoDrafts">,
  courseId: Id<"dojoCourses">
): Promise<Doc<"dojoDrafts">[]> {
  if (!draft.group) return [draft]
  return await ctx.runQuery(internal.dojo.studio.drafts.loadGroup, { draftId: draft._id, courseId })
}

/**
 * Compile the course with this draft (and the rest of its group) swapped in,
 * exactly as publish would: unknown prerequisites, cycles and id clashes are
 * errors here too.
 */
async function checkDraft(
  ctx: Parameters<typeof buildPlan>[0],
  group: Doc<"dojoDrafts">[],
  courseId: Id<"dojoCourses">
): Promise<DraftCheck> {
  const draft = group[0]
  const plan = await buildPlan(
    ctx,
    courseId,
    group.map((d) => ({ topicKey: d.topicKey, markdown: d.markdown }))
  )
  const course = plan.course
  const addedKps = new Set(plan.diff?.kps.added ?? [])
  const byKey = new Map(course?.kps.map((k) => [k.key, k]) ?? [])
  const groupTopics = new Set(group.map((d) => d.topicKey))
  const draftKps = course?.kps.filter((k) => groupTopics.has(k.topicKey)) ?? []
  const draftKeys = new Set(draftKps.map((k) => k.key))
  const relevant = (topicKey: string) => groupTopics.has(topicKey) || topicKey === ""
  // A prerequisite in another draft resolves once that draft is committed: say which.
  const openDrafts: { topicKey: string; kps: string[] }[] = plan.errors.some((e) => UNKNOWN_PREREQ.test(e.message))
    ? (
        await ctx.runQuery(internal.dojo.studio.drafts.openDraftKps, { courseId, exceptDraftId: draft._id })
      ).filter((d) => !groupTopics.has(d.topicKey))
    : []
  const errors = plan.errors.map((e) => {
    const ref = e.message.match(UNKNOWN_PREREQ)?.[1]
    const kpKey = ref?.split("/").pop()
    const waiting = kpKey && openDrafts.find((d) => d.kps.includes(kpKey))
    return waiting
      ? { ...e, message: `${e.message} It's in the draft "${waiting.topicKey}": accept that one first.` }
      : e
  })
  return {
    // Other topics' errors block the commit too (publish would fail), so keep them.
    errors,
    warnings: plan.warnings.filter((w) => relevant(w.topicKey)),
    kps: draftKps.map((k) => ({
      key: k.key,
      title: k.title,
      isNew: addedKps.has(k.key),
      prerequisites: k.prerequisiteKeys.map((key) => {
        const pre = byKey.get(key)
        return {
          key,
          title: pre?.title ?? key,
          topicKey: pre?.topicKey ?? "(parent course)",
          inDraft: draftKeys.has(key),
        }
      }),
    })),
    dependents: (course?.kps ?? [])
      .filter((k) => !draftKeys.has(k.key))
      .flatMap((k) =>
        k.prerequisiteKeys
          .filter((key) => draftKeys.has(key))
          .map((requires) => ({ key: k.key, title: k.title, topicKey: k.topicKey, requires }))
      ),
    diff: plan.diff
      ? (() => {
          const parts = [plan.diff.topics, plan.diff.kps, plan.diff.lessons, plan.diff.items]
          return {
            added: parts.reduce((s, p) => s + p.added.length, 0),
            changed: parts.reduce((s, p) => s + p.changed.length, 0),
            retired: parts.reduce((s, p) => s + p.retired.length, 0),
          }
        })()
      : null,
    markdownHash: hashSource(draft.markdown),
    sourceHashes: plan.sourceHashes,
    answerKeyChanges: plan.answerKeyChanges,
    alsoPublishes: plan.unpublishedTopicKeys.filter((key) => !groupTopics.has(key)),
    acceptsWith: group.slice(1).map((d) => d.topicKey),
  }
}

export const check = action({
  args: { draftId: v.id("dojoDrafts"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args): Promise<DraftCheck> => {
    await requireDojoAdmin(ctx)
    const draft: Doc<"dojoDrafts"> | null = await ctx.runQuery(
      internal.dojo.studio.drafts.loadForCommit,
      { draftId: args.draftId }
    )
    if (!draft) fail("Draft not found.")
    return await checkDraft(ctx, await groupOf(ctx, draft, args.courseId), args.courseId)
  },
})

export const commit = action({
  args: {
    draftId: v.id("dojoDrafts"),
    courseId: v.id("dojoCourses"),
    /** From `check`: refuse if the draft was edited since the admin reviewed it. */
    expectedHash: v.string(),
    /** From `check`: refuse if another topic changed since the admin reviewed it. */
    expectedSourceHashes: v.optional(v.record(v.string(), v.string())),
    /** From `check`: the attempted items whose answer key changes, confirmed for re-grade. */
    confirmRegradeKeys: v.optional(v.array(v.string())),
  },
  handler: async (
    ctx,
    args
  ): Promise<{ slug: string; topicKey: string; version: number; openDrafts: number }> => {
    const adminUid = await requireDojoAdmin(ctx)
    const draft: Doc<"dojoDrafts"> | null = await ctx.runQuery(
      internal.dojo.studio.drafts.loadForCommit,
      { draftId: args.draftId }
    )
    if (!draft) fail("Draft not found.")
    if (draft.status !== "draft") fail("This draft was already committed or discarded.")
    const group = await groupOf(ctx, draft, args.courseId)
    const result = await checkDraft(ctx, group, args.courseId)
    if (result.errors.length > 0) {
      fail(`Fix ${result.errors.length === 1 ? "the error" : `the ${result.errors.length} errors`} before accepting.`)
    }
    // Refuse before writing anything, so a refused accept leaves the course as it was.
    if (args.expectedSourceHashes && !sameHashes(result.sourceHashes, args.expectedSourceHashes)) {
      fail("Topics changed since you reviewed them. Check the draft again.")
    }
    const confirmRegradeKeys = args.confirmRegradeKeys ?? []
    if (!sameKeys(result.answerKeyChanges.map((c) => c.key), confirmRegradeKeys)) {
      fail("Students have attempted items whose answer key changes. Confirm the re-grade first.")
    }
    const committed = await ctx.runMutation(internal.dojo.studio.drafts.applyCommit, {
      draftId: args.draftId,
      courseId: args.courseId,
      expectedHash: args.expectedHash,
      group: groupHashes(group),
      adminUid,
    })
    let version: number
    try {
      ;({ version } = await runPublish(ctx, args.courseId, adminUid, result.sourceHashes, confirmRegradeKeys))
    } catch (err) {
      const message =
        err instanceof ConvexError && typeof err.data === "string"
          ? err.data
          : err instanceof Error
            ? err.message
            : String(err)
      fail(`Accepted into the course, but publishing failed: ${message} Publish it from the course page.`)
    }
    const openDrafts: number = await ctx.runQuery(internal.dojo.studio.drafts.loadOpenCount, {})
    return { ...committed, version, openDrafts }
  },
})

/**
 * Studio's "Accept and publish" for the playdeck-dojo skill's CLI, which has no
 * admin session. Same checks as `commit`, acting as the first admin in
 * `DOJO_ADMIN_UIDS`. It never confirms a re-grade: a draft that changes an
 * attempted item's answer key is refused and must be accepted in Studio.
 */
export const acceptFromSkill = internalAction({
  args: { draftId: v.id("dojoDrafts") },
  handler: async (
    ctx,
    args
  ): Promise<{ slug: string; topicKey: string; version: number }> => {
    const adminUid = (env.DOJO_ADMIN_UIDS ?? "")
      .split(",")
      .map((s) => s.trim())
      .find(Boolean)
    if (!adminUid) fail("DOJO_ADMIN_UIDS is empty, so there is no admin to accept as.")
    const draft: Doc<"dojoDrafts"> | null = await ctx.runQuery(
      internal.dojo.studio.drafts.loadForCommit,
      { draftId: args.draftId }
    )
    if (!draft) fail("Draft not found.")
    if (draft.status !== "draft") fail("This draft was already committed or discarded.")
    if (!draft.courseId) fail("This draft has no course. Set one in Studio.")
    const courseId = draft.courseId
    const group = await groupOf(ctx, draft, courseId)
    const result = await checkDraft(ctx, group, courseId)
    if (result.errors.length > 0) {
      fail(`Draft has ${result.errors.length} error(s); fix them before accepting.`)
    }
    if (result.answerKeyChanges.length > 0) {
      fail("This draft changes answer keys of attempted items. Accept it in Studio to confirm the re-grade.")
    }
    const committed = await ctx.runMutation(internal.dojo.studio.drafts.applyCommit, {
      draftId: args.draftId,
      courseId,
      expectedHash: hashSource(draft.markdown),
      group: groupHashes(group),
      adminUid,
    })
    const { version } = await runPublish(ctx, courseId, adminUid, result.sourceHashes, [])
    return { ...committed, version }
  },
})

function sameHashes(a: Record<string, string>, b: Record<string, string>) {
  return sameKeys(Object.keys(a), Object.keys(b)) && Object.keys(a).every((k) => a[k] === b[k])
}

function sameKeys(a: readonly string[], b: readonly string[]) {
  const x = [...a].sort()
  const y = [...b].sort()
  return x.length === y.length && x.every((k, i) => k === y[i])
}

/** The group's other drafts with the hash each was checked at. */
function groupHashes(group: Doc<"dojoDrafts">[]) {
  return group.slice(1).map((d) => ({ draftId: d._id, hash: hashSource(d.markdown) }))
}

/** Commits the draft and the rest of its group in one transaction. */
export const applyCommit = internalMutation({
  args: {
    draftId: v.id("dojoDrafts"),
    courseId: v.id("dojoCourses"),
    expectedHash: v.string(),
    /** The group's other drafts, as checked. */
    group: v.optional(v.array(v.object({ draftId: v.id("dojoDrafts"), hash: v.string() }))),
    adminUid: v.string(),
  },
  handler: async (ctx, args) => {
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    const draft = await requireDraft(ctx, args.draftId)
    const drafts = [{ draftId: args.draftId, hash: args.expectedHash }, ...(args.group ?? [])]
    const rows: Doc<"dojoDrafts">[] = []
    for (const d of drafts) {
      const row = await requireDraft(ctx, d.draftId)
      if (row.status !== "draft") fail("This draft was already committed or discarded.")
      if (hashSource(row.markdown) !== d.hash) {
        fail("The draft changed since it was checked. Check it again.")
      }
      rows.push(row)
    }
    // A group member added since the check would publish unreviewed.
    const open = draft.group ? await openGroup(ctx, course._id, draft) : [draft]
    if (open.length !== rows.length) fail("The draft's group changed since it was checked. Check it again.")
    // Counted once: re-reading every topic's source per new topic overruns the read limit on big splits.
    const topics = {
      count: (
        await ctx.db
          .query("dojoTopicSources")
          .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", course._id))
          .take(MAX_TOPICS)
      ).length,
    }
    for (const row of rows) await commitOne(ctx, course, row, args.adminUid, topics)
    return { slug: course.slug, topicKey: draft.topicKey }
  },
})

async function commitOne(
  ctx: MutationCtx,
  course: Doc<"dojoCourses">,
  draft: Doc<"dojoDrafts">,
  adminUid: string,
  topics: { count: number }
) {
  const now = nowIso()
  const existing = await topicSource(ctx, course._id, draft.topicKey)
  if (existing) {
    await ctx.db.patch("dojoTopicSources", existing._id, { markdown: draft.markdown, updatedAt: now })
  } else {
    if (topics.count >= MAX_TOPICS) fail(`A course can have at most ${MAX_TOPICS} topics.`)
    topics.count++
    await ctx.db.insert("dojoTopicSources", {
      courseId: course._id,
      topicKey: draft.topicKey,
      markdown: draft.markdown,
      updatedAt: now,
    })
  }
  await ctx.db.patch("dojoDrafts", draft._id, {
    courseId: course._id,
    status: "committed",
    committedAt: now,
    committedBy: adminUid,
    updatedAt: now,
  })
  await logAudit(ctx, {
    courseId: course._id,
    actorUid: adminUid,
    action: "draft_committed",
    details: {
      draftId: draft._id,
      topicKey: draft.topicKey,
      replaced: existing != null,
      ...(draft.group ? { group: draft.group } : {}),
    },
  })
}
