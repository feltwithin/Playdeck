import { paginationOptsValidator } from "convex/server"
import { v, type Infer } from "convex/values"

import {
  compileCourse,
  type CompiledCourse,
  type CourseIssue,
} from "../../../features/dojo/content/compile-course"
import {
  diffCourse,
  type PublishDiff,
  type PublishedSnapshot,
} from "../../../features/dojo/content/diff"
import { internal } from "../../_generated/api"
import type { Doc, Id } from "../../_generated/dataModel"
import {
  action,
  internalMutation,
  internalQuery,
  type ActionCtx,
  type MutationCtx,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"
import {
  itemOptionValidator,
  lessonBlockValidator,
  mathAnswerSpecValidator,
} from "../validators"
import { MAX_TOPICS } from "./content"

/**
 * Publish pipeline (docs/dojo/studio.md §2.4). Compile is pure TS; the action
 * diffs against the published rows, writes changes in batched internal
 * mutations, and bumps `publishedVersion` last so students never see a
 * half-published course.
 */

/** data-model.md §6 bounds. */
const MAX_KPS = 400
const MAX_LESSONS = 1000
const ITEM_PAGE = 1000
const ITEM_BATCH = 200
const LESSON_BATCH = 20

// ---------------------------------------------------------------------------
// Loading
// ---------------------------------------------------------------------------

export const loadCourseState = internalQuery({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) return null
    const sources = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", course._id))
      .take(MAX_TOPICS)
    const topics = await ctx.db
      .query("dojoTopics")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
      .take(MAX_TOPICS * 4)
    const kps = await ctx.db
      .query("dojoKps")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
      .take(MAX_KPS * 4)
    const lessons = await ctx.db
      .query("dojoLessons")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
      .take(MAX_LESSONS)
    const kpKeyById = new Map(kps.map((k) => [k._id, k.key]))
    return {
      publishedVersion: course.publishedVersion,
      sources: sources.map((s) => ({ topicKey: s.topicKey, markdown: s.markdown })),
      topics: topics.map((t) => ({ key: t.key, contentHash: t.contentHash, retired: t.retired })),
      kps: kps.map((k) => ({
        key: k.key,
        contentHash: k.contentHash,
        retired: k.retired,
        prerequisiteKeys: k.prerequisiteKpIds.map((id) => kpKeyById.get(id) ?? ""),
      })),
      lessons: lessons.map((l) => ({ key: l.key, contentHash: l.contentHash, retired: l.retired })),
    }
  },
})

export const loadItemsPage = internalQuery({
  args: { courseId: v.id("dojoCourses"), paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const result = await ctx.db
      .query("dojoItems")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", args.courseId))
      .paginate(args.paginationOpts)
    return {
      ...result,
      page: result.page.map((i) => ({
        key: i.key,
        contentHash: i.contentHash,
        answerHash: i.answerHash,
        retired: i.status === "retired",
      })),
    }
  },
})

const MAX_COUNTED_ATTEMPTS = 2000

/**
 * Of these item keys, the ones a student has already attempted, with how many
 * attempts (capped). A changed answer key on such an item goes through the
 * re-grade flow (engine.md §10) instead of silently rewriting history.
 */
export const itemKeysWithAttempts = internalQuery({
  args: { courseId: v.id("dojoCourses"), keys: v.array(v.string()) },
  handler: async (ctx, args) => {
    const attempted: { key: string; attempts: number }[] = []
    for (const key of args.keys) {
      const item = await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) =>
          q.eq("courseId", args.courseId).eq("key", key)
        )
        .first()
      if (!item) continue
      const rows = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
        .take(MAX_COUNTED_ATTEMPTS)
      if (rows.length > 0) attempted.push({ key, attempts: rows.length })
    }
    return attempted
  },
})

type Plan = {
  publishedVersion: number
  course: CompiledCourse | null
  errors: CourseIssue[]
  warnings: CourseIssue[]
  sourceHashes: Record<string, string>
  diff: PublishDiff | null
  /** Answer-key changes on items that students have attempted. */
  answerKeyChanges: { key: string; attempts: number }[]
}

async function buildPlan(ctx: ActionCtx, courseId: Id<"dojoCourses">): Promise<Plan> {
  const state = await ctx.runQuery(internal.dojo.studio.publish.loadCourseState, { courseId })
  if (!state) fail("Course not found.")
  const items: PublishedSnapshot["items"] = []
  let cursor: string | null = null
  for (;;) {
    const page: {
      page: PublishedSnapshot["items"]
      isDone: boolean
      continueCursor: string
    } = await ctx.runQuery(internal.dojo.studio.publish.loadItemsPage, {
      courseId,
      paginationOpts: { numItems: ITEM_PAGE, cursor },
    })
    items.push(...page.page)
    if (page.isDone) break
    cursor = page.continueCursor
  }
  const compiled = compileCourse(state.sources)
  if (state.sources.length === 0) {
    compiled.errors.push({ topicKey: "", line: 0, message: "The course has no topics yet." })
    compiled.course = null
  }
  const snapshot: PublishedSnapshot = {
    topics: state.topics,
    kps: state.kps,
    lessons: state.lessons,
    items,
  }
  const diff = compiled.course ? diffCourse(compiled.course, snapshot) : null
  const answerKeyChanges =
    diff && diff.answerKeyChanges.length > 0
      ? await ctx.runQuery(internal.dojo.studio.publish.itemKeysWithAttempts, {
          courseId,
          keys: diff.answerKeyChanges,
        })
      : []
  return {
    publishedVersion: state.publishedVersion,
    course: compiled.course,
    errors: compiled.errors,
    warnings: compiled.warnings,
    sourceHashes: compiled.sourceHashes,
    diff,
    answerKeyChanges,
  }
}

// ---------------------------------------------------------------------------
// Public actions
// ---------------------------------------------------------------------------

export const previewPublish = action({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const plan = await buildPlan(ctx, args.courseId)
    return {
      publishedVersion: plan.publishedVersion,
      errors: plan.errors,
      warnings: plan.warnings,
      sourceHashes: plan.sourceHashes,
      diff: plan.diff,
      answerKeyChanges: plan.answerKeyChanges,
    }
  },
})

export const publish = action({
  args: {
    courseId: v.id("dojoCourses"),
    /** From `previewPublish`: refuse if a topic changed since the admin reviewed it. */
    expectedSourceHashes: v.record(v.string(), v.string()),
    /**
     * The attempted items whose answer key changes, as the admin saw them in
     * the review. Publish refuses unless this is exactly that set.
     */
    confirmRegradeKeys: v.optional(v.array(v.string())),
  },
  handler: async (ctx, args): Promise<{ version: number; changed: boolean }> => {
    const adminUid = await requireDojoAdmin(ctx)
    return await runPublish(
      ctx,
      args.courseId,
      adminUid,
      args.expectedSourceHashes,
      args.confirmRegradeKeys ?? []
    )
  },
})

/**
 * Compile, diff and write a course. `expectedSourceHashes` guards a reviewed
 * preview; the seed script passes null because it writes the sources itself.
 */
export async function runPublish(
  ctx: ActionCtx,
  courseId: Id<"dojoCourses">,
  adminUid: string,
  expectedSourceHashes: Record<string, string> | null,
  confirmRegradeKeys: readonly string[] = []
): Promise<{ version: number; changed: boolean }> {
  const plan = await buildPlan(ctx, courseId)
  if (expectedSourceHashes && !sameHashes(plan.sourceHashes, expectedSourceHashes)) {
    fail("Topics changed since you reviewed them. Review the publish again.")
  }
    if (!plan.course || !plan.diff || plan.errors.length > 0) {
      fail("Fix the errors before publishing.")
    }
    const attempted = plan.answerKeyChanges.map((c) => c.key).sort()
    const confirmed = [...confirmRegradeKeys].sort()
    if (
      attempted.length !== confirmed.length ||
      attempted.some((k, i) => k !== confirmed[i])
    ) {
      fail(
        `Students have attempted ${attempted.join(", ")}, whose answer key changes. ` +
          "Confirm the re-grade in the publish review."
      )
    }
    const { course, diff } = plan
    if (diff.isEmpty && plan.publishedVersion > 0) {
      await ctx.runMutation(internal.dojo.studio.publish.markSourcesPublished, {
        courseId,
        sourceHashes: plan.sourceHashes,
      })
      return { version: plan.publishedVersion, changed: false }
    }

    const changedTopics = new Set([...diff.topics.added, ...diff.topics.changed])
    await ctx.runMutation(internal.dojo.studio.publish.writeTopics, {
      courseId,
      upserts: course.topics
        .filter((t) => changedTopics.has(t.key))
        .map(({ key, title, order, contentHash }) => ({ key, title, order, contentHash })),
      retire: diff.topics.retired,
    })

    const changedKps = new Set([...diff.kps.added, ...diff.kps.changed])
    await ctx.runMutation(internal.dojo.studio.publish.writeKps, {
      courseId,
      upserts: course.kps.filter((k) => changedKps.has(k.key)),
      retire: diff.kps.retired,
    })

    const changedLessons = new Set([...diff.lessons.added, ...diff.lessons.changed])
    const lessons = course.lessons.filter((l) => changedLessons.has(l.key))
    for (let i = 0; i < Math.max(lessons.length, 1); i += LESSON_BATCH) {
      await ctx.runMutation(internal.dojo.studio.publish.writeLessons, {
        courseId,
        upserts: lessons.slice(i, i + LESSON_BATCH),
        retire: i === 0 ? diff.lessons.retired : [],
      })
    }

    const changedItems = new Set([...diff.items.added, ...diff.items.changed])
    const items = course.items.filter((it) => changedItems.has(it.key))
    for (let i = 0; i < items.length; i += ITEM_BATCH) {
      await ctx.runMutation(internal.dojo.studio.publish.writeItems, {
        courseId,
        upserts: items.slice(i, i + ITEM_BATCH).map(withoutTopicKey),
      })
    }
    for (let i = 0; i < diff.items.retired.length; i += ITEM_BATCH) {
      await ctx.runMutation(internal.dojo.studio.publish.retireItems, {
        courseId,
        keys: diff.items.retired.slice(i, i + ITEM_BATCH),
      })
    }

    const count = (k: "added" | "changed" | "retired") =>
      diff.topics[k].length + diff.kps[k].length + diff.lessons[k].length + diff.items[k].length
    const version: number = await ctx.runMutation(internal.dojo.studio.publish.finalize, {
      courseId,
      adminUid,
      sourceHashes: plan.sourceHashes,
      summary: { added: count("added"), changed: count("changed"), retired: count("retired") },
      answerKeyChangeKeys: diff.answerKeyChanges,
    })
    const fixedItemKeys = [...diff.items.changed, ...diff.items.retired]
    for (let i = 0; i < fixedItemKeys.length; i += ITEM_BATCH) {
      await ctx.runMutation(internal.dojo.studio.publish.closeFixedReports, {
        courseId,
        version,
        itemKeys: fixedItemKeys.slice(i, i + ITEM_BATCH),
        lessonKeys: i === 0 ? diff.lessons.changed : [],
      })
    }
    if (fixedItemKeys.length === 0 && diff.lessons.changed.length > 0) {
      await ctx.runMutation(internal.dojo.studio.publish.closeFixedReports, {
        courseId,
        version,
        itemKeys: [],
        lessonKeys: diff.lessons.changed,
      })
    }
    if (attempted.length > 0) {
      await ctx.runMutation(internal.dojo.studio.publish.createRegradeJobs, {
        courseId,
        adminUid,
        keys: attempted,
      })
    }
    return { version, changed: true }
}


/** Items are found by key within the course; the topic is implied by the KP. */
function withoutTopicKey({ topicKey, ...item }: CompiledCourse["items"][number]) {
  void topicKey
  return item
}

function sameHashes(a: Record<string, string>, b: Record<string, string>): boolean {
  const ka = Object.keys(a)
  return ka.length === Object.keys(b).length && ka.every((k) => a[k] === b[k])
}

// ---------------------------------------------------------------------------
// Internal writes (called only by `publish`)
// ---------------------------------------------------------------------------

async function topicIdsByKey(ctx: MutationCtx, courseId: Id<"dojoCourses">) {
  const rows = await ctx.db
    .query("dojoTopics")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_TOPICS * 4)
  return new Map(rows.map((r) => [r.key, r]))
}

async function kpsByKey(ctx: MutationCtx, courseId: Id<"dojoCourses">) {
  const rows = await ctx.db
    .query("dojoKps")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_KPS * 4)
  return new Map(rows.map((r) => [r.key, r]))
}

function requireId<T>(map: Map<string, { _id: T }>, key: string, what: string): T {
  const row = map.get(key)
  if (!row) throw new Error(`Publish: unknown ${what} "${key}".`)
  return row._id
}

export const writeTopics = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    upserts: v.array(
      v.object({ key: v.string(), title: v.string(), order: v.number(), contentHash: v.string() })
    ),
    retire: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await topicIdsByKey(ctx, args.courseId)
    for (const t of args.upserts) {
      const row = existing.get(t.key)
      if (row) await ctx.db.patch("dojoTopics", row._id, { ...t, retired: false })
      else await ctx.db.insert("dojoTopics", { courseId: args.courseId, ...t, retired: false })
    }
    for (const key of args.retire) {
      const row = existing.get(key)
      if (row) await ctx.db.patch("dojoTopics", row._id, { retired: true })
    }
    return null
  },
})

const compiledKpValidator = v.object({
  key: v.string(),
  topicKey: v.string(),
  title: v.string(),
  order: v.number(),
  prerequisiteKeys: v.array(v.string()),
  entryB: v.number(),
  passB: v.number(),
  contentHash: v.string(),
})

export const writeKps = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    upserts: v.array(compiledKpValidator),
    retire: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const topics = await topicIdsByKey(ctx, args.courseId)
    const existing = await kpsByKey(ctx, args.courseId)
    // Pass 1: rows. Pass 2: prerequisite ids, once every KP has an id.
    const written: Id<"dojoKps">[] = []
    for (const kp of args.upserts) {
      const fields = {
        topicId: requireId(topics, kp.topicKey, "topic"),
        key: kp.key,
        title: kp.title,
        order: kp.order,
        entryB: kp.entryB,
        passB: kp.passB,
        contentHash: kp.contentHash,
        retired: false,
      }
      const row = existing.get(kp.key)
      if (row) {
        await ctx.db.patch("dojoKps", row._id, fields)
        written.push(row._id)
      } else {
        written.push(
          await ctx.db.insert("dojoKps", { courseId: args.courseId, ...fields, prerequisiteKpIds: [] })
        )
      }
    }
    const all = await kpsByKey(ctx, args.courseId)
    for (let i = 0; i < args.upserts.length; i++) {
      await ctx.db.patch("dojoKps", written[i], {
        prerequisiteKpIds: args.upserts[i].prerequisiteKeys.map((k) => requireId(all, k, "KP")),
      })
    }
    for (const key of args.retire) {
      const row = all.get(key)
      if (row) await ctx.db.patch("dojoKps", row._id, { retired: true })
    }
    return null
  },
})

const compiledLessonValidator = v.object({
  key: v.string(),
  topicKey: v.string(),
  kind: v.union(v.literal("full"), v.literal("recap"), v.literal("alternative")),
  title: v.string(),
  estMinutes: v.number(),
  blocks: v.array(
    v.object({
      role: v.union(v.literal("tutorial"), v.literal("example"), v.literal("check")),
      kpKey: v.optional(v.string()),
      checkKey: v.optional(v.string()),
      block: lessonBlockValidator,
    })
  ),
  contentHash: v.string(),
})

export const writeLessons = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    upserts: v.array(compiledLessonValidator),
    retire: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const topics = await topicIdsByKey(ctx, args.courseId)
    const kps = await kpsByKey(ctx, args.courseId)
    const lessonRow = (key: string) =>
      ctx.db
        .query("dojoLessons")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", args.courseId).eq("key", key))
        .unique()
    for (const lesson of args.upserts) {
      const fields = {
        topicId: requireId(topics, lesson.topicKey, "topic"),
        key: lesson.key,
        kind: lesson.kind,
        title: lesson.title,
        estMinutes: lesson.estMinutes,
        blocks: lesson.blocks.map(({ kpKey, ...b }) => ({
          ...b,
          ...(kpKey ? { kpId: requireId(kps, kpKey, "KP") } : {}),
        })),
        contentHash: lesson.contentHash,
        retired: false,
      }
      const row = await lessonRow(lesson.key)
      if (row) await ctx.db.replace("dojoLessons", row._id, { courseId: args.courseId, ...fields })
      else await ctx.db.insert("dojoLessons", { courseId: args.courseId, ...fields })
    }
    for (const key of args.retire) {
      const row = await lessonRow(key)
      if (row) await ctx.db.patch("dojoLessons", row._id, { retired: true })
    }
    return null
  },
})

const compiledItemValidator = v.object({
  key: v.string(),
  kpKey: v.string(),
  difficulty: v.number(),
  b: v.number(),
  format: v.union(v.literal("input"), v.literal("mcq")),
  title: v.optional(v.string()),
  prompt: v.string(),
  options: v.optional(v.array(itemOptionValidator)),
  correctIndex: v.optional(v.number()),
  answerSpec: v.optional(mathAnswerSpecValidator),
  explanation: v.string(),
  solutionSteps: v.optional(v.array(v.string())),
  status: v.union(v.literal("active"), v.literal("paused")),
  contentHash: v.string(),
  answerHash: v.string(),
})

type CompiledItemArg = Infer<typeof compiledItemValidator>

async function itemRow(ctx: MutationCtx, courseId: Id<"dojoCourses">, key: string) {
  return await ctx.db
    .query("dojoItems")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId).eq("key", key))
    .unique()
}

export const writeItems = internalMutation({
  args: { courseId: v.id("dojoCourses"), upserts: v.array(compiledItemValidator) },
  handler: async (ctx, args) => {
    const kps = await kpsByKey(ctx, args.courseId)
    for (const item of args.upserts) {
      const { kpKey, ...rest }: CompiledItemArg = item
      // A changed item takes its status from the source (an edit clears a reports pause).
      const doc: Omit<Doc<"dojoItems">, "_id" | "_creationTime"> = {
        courseId: args.courseId,
        kpId: requireId(kps, kpKey, "KP"),
        ...rest,
        ...(item.status === "paused" ? { pausedReason: "author" as const } : {}),
      }
      const row = await itemRow(ctx, args.courseId, item.key)
      if (row) await ctx.db.replace("dojoItems", row._id, doc)
      else await ctx.db.insert("dojoItems", doc)
    }
    return null
  },
})

export const retireItems = internalMutation({
  args: { courseId: v.id("dojoCourses"), keys: v.array(v.string()) },
  handler: async (ctx, args) => {
    for (const key of args.keys) {
      const row = await itemRow(ctx, args.courseId, key)
      if (row) await ctx.db.patch("dojoItems", row._id, { status: "retired", pausedReason: undefined })
    }
    return null
  },
})

async function markPublished(
  ctx: MutationCtx,
  courseId: Id<"dojoCourses">,
  sourceHashes: Record<string, string>
) {
  const sources = await ctx.db
    .query("dojoTopicSources")
    .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", courseId))
    .take(MAX_TOPICS)
  for (const source of sources) {
    const hash = sourceHashes[source.topicKey]
    if (hash != null && source.publishedHash !== hash) {
      await ctx.db.patch("dojoTopicSources", source._id, { publishedHash: hash })
    }
  }
}

export const markSourcesPublished = internalMutation({
  args: { courseId: v.id("dojoCourses"), sourceHashes: v.record(v.string(), v.string()) },
  handler: async (ctx, args) => {
    await markPublished(ctx, args.courseId, args.sourceHashes)
    return null
  },
})

/** One job per item whose key changed under student attempts (engine.md §10). */
export const createRegradeJobs = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    adminUid: v.string(),
    keys: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const nowMs = Date.now()
    for (const key of args.keys) {
      const item = await itemRow(ctx, args.courseId, key)
      if (!item) continue
      const open = await ctx.db
        .query("dojoRegrades")
        .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
        .order("desc")
        .first()
      // A second key change before the first re-grade finished reuses the job:
      // it always compares attempts with the item's current key.
      if (open && open.status !== "done") continue
      await ctx.db.insert("dojoRegrades", {
        courseId: args.courseId,
        itemId: item._id,
        status: "pending",
        regraded: 0,
        flipped: 0,
        replayed: 0,
        startedBy: args.adminUid,
        createdAtMs: nowMs,
      })
    }
    return null
  },
})

/**
 * Accepted reports are closed by the first publish that changes what they
 * point at (studio.md §2.6): the student then sees "fixed".
 */
export const closeFixedReports = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    version: v.number(),
    itemKeys: v.array(v.string()),
    lessonKeys: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const close = async (report: Doc<"dojoReports">) => {
      await ctx.db.patch("dojoReports", report._id, {
        fixedInVersion: args.version,
        studentSeenResolution: false,
      })
    }
    for (const key of args.itemKeys) {
      const item = await itemRow(ctx, args.courseId, key)
      if (!item) continue
      const accepted = await ctx.db
        .query("dojoReports")
        .withIndex("by_itemId_and_status", (q) =>
          q.eq("itemId", item._id).eq("status", "accepted")
        )
        .take(100)
      for (const r of accepted) if (r.fixedInVersion === undefined) await close(r)
    }
    if (args.lessonKeys.length > 0) {
      const lessons = new Set<string>()
      for (const key of args.lessonKeys) {
        const row = await ctx.db
          .query("dojoLessons")
          .withIndex("by_courseId_and_key", (q) =>
            q.eq("courseId", args.courseId).eq("key", key)
          )
          .unique()
        if (row) lessons.add(row._id)
      }
      const accepted = await ctx.db
        .query("dojoReports")
        .withIndex("by_courseId_and_status_and_createdAtMs", (q) =>
          q.eq("courseId", args.courseId).eq("status", "accepted")
        )
        .take(500)
      for (const r of accepted) {
        if (
          r.fixedInVersion === undefined &&
          r.target.kind === "lessonBlock" &&
          lessons.has(r.target.lessonId)
        ) {
          await close(r)
        }
      }
    }
    return null
  },
})

export const finalize = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    adminUid: v.string(),
    sourceHashes: v.record(v.string(), v.string()),
    summary: v.object({ added: v.number(), changed: v.number(), retired: v.number() }),
    answerKeyChangeKeys: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) throw new Error("Publish: course disappeared.")
    await markPublished(ctx, course._id, args.sourceHashes)
    const answerKeyChanges: Id<"dojoItems">[] = []
    for (const key of args.answerKeyChangeKeys) {
      const row = await itemRow(ctx, course._id, key)
      if (row) answerKeyChanges.push(row._id)
    }
    const version = course.publishedVersion + 1
    const now = nowIso()
    await ctx.db.insert("dojoPublishes", {
      courseId: course._id,
      version,
      publishedBy: args.adminUid,
      publishedAt: now,
      summary: { ...args.summary, answerKeyChanges },
    })
    await ctx.db.patch("dojoCourses", course._id, {
      publishedVersion: version,
      status: course.status === "archived" ? "archived" : "published",
      updatedAt: now,
    })
    return version
  },
})
