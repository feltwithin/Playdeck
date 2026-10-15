import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"
import { type AppCtx, fail } from "../../lib/identity"
import type { CourseView } from "./access"
import { contentCourseIdsOf } from "./access"
import type { CourseModel } from "./courseModel"
import { loadCourseTree } from "./courseTree"

/**
 * "Change focus" groups (student-experience.md §2): the author's chapters or
 * lectures, each a set of topics. Students pick a whole group, never a topic.
 */

export type FocusGroups = NonNullable<Doc<"dojoCourses">["focusGroups"]>
export type FocusGroup = FocusGroups["groups"][number]

export const MAX_GROUPS = 50
const MAX_TITLE = 80
/** Topic sources and open drafts read when checking keys (data-model.md §6). */
const MAX_SOURCES = 151

export type GroupInput = {
  /** An existing group's key, kept so students' saved choices survive a rename. */
  key?: string
  title: string
  topicKeys: string[]
}

function slugOf(title: string): string {
  const slug = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40)
  return slug || "group"
}

/**
 * Topic keys a group may name: published topics, plus Studio sources and open
 * drafts, so a chapter can list topics that aren't published yet.
 */
export async function knownTopicKeys(
  ctx: AppCtx,
  course: Doc<"dojoCourses">
): Promise<Set<string>> {
  const keys = new Set<string>()
  for (const t of (await loadCourseTree(ctx, course._id)).topics) keys.add(t.key)
  for (const courseId of contentCourseIdsOf(course)) {
    const sources = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", courseId))
      .take(MAX_SOURCES)
    for (const s of sources) keys.add(s.topicKey)
    const drafts = await ctx.db
      .query("dojoDrafts")
      .withIndex("by_courseId_and_status", (q) =>
        q.eq("courseId", courseId).eq("status", "draft")
      )
      .take(MAX_SOURCES)
    for (const d of drafts) keys.add(d.topicKey)
  }
  return keys
}

/**
 * Checks a full replacement list of groups and gives each a key: the one it
 * names if that group exists, else an existing group's with the same title,
 * else a fresh slug of the title.
 */
export async function validateGroups(
  ctx: MutationCtx,
  course: Doc<"dojoCourses">,
  input: readonly GroupInput[]
): Promise<FocusGroup[]> {
  if (input.length > MAX_GROUPS) fail(`Keep it to ${MAX_GROUPS} groups.`)
  const known = await knownTopicKeys(ctx, course)
  const existing = course.focusGroups?.groups ?? []
  const existingKeys = new Set(existing.map((g) => g.key))
  // A topic since retired or renamed mustn't block saving unrelated edits.
  const listed = new Set(existing.flatMap((g) => g.topicKeys))
  const used = new Set<string>()
  const out: FocusGroup[] = []
  for (const g of input) {
    const title = g.title.trim()
    if (!title) fail("Give every group a title.")
    if (title.length > MAX_TITLE) fail(`Keep group titles under ${MAX_TITLE} characters.`)
    if (g.topicKeys.length === 0) fail(`"${title}" needs at least one topic.`)
    const seen = new Set<string>()
    for (const key of g.topicKeys) {
      if (!known.has(key) && !listed.has(key)) fail(`"${title}": there's no topic "${key}" in this course.`)
      if (seen.has(key)) fail(`"${title}" lists "${key}" twice.`)
      seen.add(key)
    }
    let key =
      g.key && existingKeys.has(g.key) && !used.has(g.key)
        ? g.key
        : existing.find((e) => e.title === title && !used.has(e.key))?.key
    if (!key) {
      const base = slugOf(title)
      key = base
      for (let n = 2; used.has(key) || existingKeys.has(key); n++) key = `${base}-${n}`
    }
    used.add(key)
    out.push({ key, title, topicKeys: [...g.topicKeys] })
  }
  return out
}

/** A group as the engine sees it: its live topics in this view. */
export type ResolvedGroup = {
  key: string
  title: string
  topicIds: Set<string>
  /** Enabled KPs in the group's topics. */
  kpIds: string[]
}

/** The enabled groups with their live topics; groups left with no KP drop out. */
export function resolveGroups(view: CourseView, model: CourseModel): ResolvedGroup[] {
  if (!view.focusGroups?.enabled) return []
  const topicIdByKey = new Map<string, string>()
  for (const t of model.topics) {
    if (!topicIdByKey.has(t.key)) topicIdByKey.set(t.key, t._id)
  }
  const out: ResolvedGroup[] = []
  for (const g of view.focusGroups.groups) {
    const topicIds = new Set(
      g.topicKeys
        .map((k) => topicIdByKey.get(k))
        .filter((id): id is string => id !== undefined)
    )
    const kpIds = model.engineKps
      .filter((k) => k.enabled && topicIds.has(k.topicId))
      .map((k) => k.id)
    if (kpIds.length > 0) out.push({ key: g.key, title: g.title, topicIds, kpIds })
  }
  return out
}

/** The student's saved choice for this course, or null (Auto). */
export async function focusRow(
  ctx: AppCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<Doc<"dojoFocus"> | null> {
  return await ctx.db
    .query("dojoFocus")
    .withIndex("by_uid_and_courseId", (q) => q.eq("uid", uid).eq("courseId", courseId))
    .unique()
}

/** The group the student is focused on, or null when it's Auto, off or gone. */
export async function resolveFocus(
  ctx: AppCtx,
  uid: string,
  view: CourseView,
  model: CourseModel
): Promise<ResolvedGroup | null> {
  const row = await focusRow(ctx, uid, view.course._id)
  if (!row) return null
  return resolveGroups(view, model).find((g) => g.key === row.groupKey) ?? null
}

/** Passed vs. enabled KPs in a group. */
export function groupProgress(
  group: ResolvedGroup,
  states: ReadonlyMap<string, Pick<Doc<"dojoKpStates">, "status">>
): { passed: number; total: number } {
  return {
    passed: group.kpIds.filter((id) => states.get(id)?.status === "passed").length,
    total: group.kpIds.length,
  }
}
