import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"
import type { AppCtx } from "../../lib/identity"
import { initialModel } from "../engine/update"
import type {
  EngineItem,
  EngineKp,
  EngineLesson,
  KpModel,
  StoredCard,
} from "../engine/types"

import type { CourseView } from "./access"

/** Bounds from docs/dojo/data-model.md §6 (+1 so overflow is detectable). */
const MAX_TOPICS = 151
const MAX_KPS = 401
const MAX_LESSONS = 501
const MAX_ITEMS_PER_KP = 201

type GraphDoc = Omit<Doc<"dojoCourseGraphs">, "_id" | "_creationTime">
export type ModelTopic = { _id: Id<"dojoTopics"> } & Omit<GraphDoc["topics"][number], "id">
export type ModelKp = { _id: Id<"dojoKps"> } & Omit<GraphDoc["kps"][number], "id">

export type CourseModel = {
  topics: ModelTopic[]
  kps: ModelKp[]
  /** Every non-retired KP, disabled ones flagged (routing follows them). */
  engineKps: EngineKp[]
  engineKpById: Map<string, EngineKp>
  lessons: EngineLesson[]
}

/** Each content course's rows of one table, in index order (a fork has two). */
async function rowsOf<T>(
  courseIds: readonly Id<"dojoCourses">[],
  load: (courseId: Id<"dojoCourses">) => Promise<T[]>
): Promise<T[]> {
  const rows: T[] = []
  for (const courseId of courseIds) rows.push(...(await load(courseId)))
  return rows
}

/** One course's live topics, KPs and lessons, read from its rows. */
export async function buildCourseGraph(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<GraphDoc> {
  const topics = await ctx.db
    .query("dojoTopics")
    .withIndex("by_courseId_and_order", (q) => q.eq("courseId", courseId))
    .take(MAX_TOPICS)
  const kps = await ctx.db
    .query("dojoKps")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_KPS)
  const lessons = await ctx.db
    .query("dojoLessons")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_LESSONS)
  return {
    courseId,
    topics: topics
      .filter((t) => !t.retired)
      .map((t) => ({ id: t._id, key: t.key, title: t.title, order: t.order })),
    kps: kps
      .filter((k) => !k.retired)
      .map((k) => ({
        id: k._id,
        topicId: k.topicId,
        title: k.title,
        order: k.order,
        prerequisiteKpIds: k.prerequisiteKpIds,
        entryB: k.entryB,
        passB: k.passB,
      })),
    lessons: lessons
      .filter((l) => !l.retired)
      .map((l) => ({ id: l._id, topicId: l.topicId, kind: l.kind })),
  }
}

/** Writes (or replaces) a course's graph row from its current rows. */
export async function rebuildCourseGraph(
  ctx: MutationCtx,
  courseId: Id<"dojoCourses">
): Promise<void> {
  const graph = await buildCourseGraph(ctx, courseId)
  const existing = await ctx.db
    .query("dojoCourseGraphs")
    .withIndex("by_courseId", (q) => q.eq("courseId", courseId))
    .unique()
  if (existing) await ctx.db.replace("dojoCourseGraphs", existing._id, graph)
  else await ctx.db.insert("dojoCourseGraphs", graph)
}

/** The stored graph, or one built from rows for a course published before graphs. */
export async function courseGraph(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<GraphDoc> {
  const stored = await ctx.db
    .query("dojoCourseGraphs")
    .withIndex("by_courseId", (q) => q.eq("courseId", courseId))
    .unique()
  return stored ?? (await buildCourseGraph(ctx, courseId))
}

/**
 * Course graphs → engine shapes for one course, as the student's overlay
 * sees them. A fork's model is its parent's graph plus its own
 * (`view.contentCourseIds`).
 */
export async function loadCourseModel(
  ctx: AppCtx,
  view: CourseView
): Promise<CourseModel> {
  const graphs: GraphDoc[] = []
  for (const courseId of view.contentCourseIds) {
    graphs.push(await courseGraph(ctx, courseId))
  }
  const topics = graphs
    .flatMap((g) => g.topics)
    .map(({ id, ...t }): ModelTopic => ({ _id: id, ...t }))
    .sort((a, b) => a.order - b.order)
  const topicById = new Map(topics.map((t) => [t._id as string, t]))

  const kps = graphs
    .flatMap((g) => g.kps)
    .filter((k) => topicById.has(k.topicId))
    .map(({ id, ...k }): ModelKp => ({ _id: id, ...k }))
  const kpIds = new Set<string>(kps.map((k) => k._id))

  const engineKps = kps.map((k): EngineKp => {
    const topic = topicById.get(k.topicId)!
    return {
      id: k._id,
      topicId: k.topicId,
      // A fork KP can require a parent KP the parent has since retired.
      prerequisiteIds: k.prerequisiteKpIds.filter((id) => kpIds.has(id)),
      entryB: k.entryB,
      passB: k.passB,
      enabled:
        !view.disabledKpIds.has(k._id) && !view.disabledTopicIds.has(k.topicId),
      order: k.order,
      topicOrder: topic.order,
    }
  })

  const lessons = graphs
    .flatMap((g) => g.lessons)
    .filter((l) => topicById.has(l.topicId))
    .map(
      (l): EngineLesson => ({
        id: l.id,
        topicId: l.topicId,
        kind: l.kind,
        enabled:
          !view.disabledLessonIds.has(l.id) &&
          !view.disabledTopicIds.has(l.topicId),
      })
    )

  return {
    topics,
    kps,
    engineKps,
    engineKpById: new Map(engineKps.map((k) => [k.id, k])),
    lessons,
  }
}

/** A lesson's compiled blocks, from its body row (or the row itself, if published before bodies). */
export async function lessonBlocks(
  ctx: AppCtx,
  lesson: Doc<"dojoLessons">
): Promise<Doc<"dojoLessonBodies">["blocks"]> {
  if (lesson.blocks) return lesson.blocks
  const body = await ctx.db
    .query("dojoLessonBodies")
    .withIndex("by_lessonId", (q) => q.eq("lessonId", lesson._id))
    .unique()
  return body?.blocks ?? []
}

export function toEngineItem(row: Doc<"dojoItems">): EngineItem {
  return {
    id: row._id,
    key: row.key,
    kpId: row.kpId,
    b: row.b,
    format: row.format,
    ...(row.sectionKey ? { sectionKey: row.sectionKey } : {}),
  }
}

/**
 * Active items of a KP that the view serves, bounded. A parent KP can carry
 * items from several forks; only the view's own content courses count.
 */
export async function loadActiveItems(
  ctx: AppCtx,
  kpId: Id<"dojoKps">,
  view: Pick<CourseView, "contentCourseIds" | "disabledItemIds">
): Promise<Doc<"dojoItems">[]> {
  const items = await rowsOf(view.contentCourseIds, (courseId) =>
    ctx.db
      .query("dojoItems")
      .withIndex("by_kpId_and_courseId_and_status", (q) =>
        q.eq("kpId", kpId).eq("courseId", courseId).eq("status", "active")
      )
      .take(MAX_ITEMS_PER_KP)
  )
  return items.filter((i) => !view.disabledItemIds.has(i._id))
}

/**
 * How many items `loadActiveItems` would return for each KP, from the
 * `dojoKpItemCounts` rows instead of the items. A missing row is a course
 * with no active items for the KP; a KP with no rows at all (not backfilled)
 * falls back to loading its items.
 */
export async function loadActiveItemCounts(
  ctx: AppCtx,
  kpIds: readonly Id<"dojoKps">[],
  view: Pick<CourseView, "contentCourseIds" | "disabledItemIds">
): Promise<Map<string, number>> {
  const counts = new Map<string, number>()
  if (kpIds.length === 0) return counts
  // Active items the view disables, per KP: the rows count them.
  const disabled = new Map<string, number>()
  for (const id of view.disabledItemIds) {
    const item = await ctx.db.get("dojoItems", id as Id<"dojoItems">)
    if (item?.status === "active" && view.contentCourseIds.includes(item.courseId)) {
      disabled.set(item.kpId, (disabled.get(item.kpId) ?? 0) + 1)
    }
  }
  for (const kpId of kpIds) {
    let active = 0
    let found = false
    for (const courseId of view.contentCourseIds) {
      const row = await itemCountRow(ctx, kpId, courseId)
      if (!row) continue
      found = true
      active += row.active
    }
    counts.set(
      kpId,
      found
        ? Math.max(0, active - (disabled.get(kpId) ?? 0))
        : (await loadActiveItems(ctx, kpId, view)).length
    )
  }
  return counts
}

async function itemCountRow(
  ctx: AppCtx,
  kpId: Id<"dojoKps">,
  courseId: Id<"dojoCourses">
): Promise<Doc<"dojoKpItemCounts"> | null> {
  return await ctx.db
    .query("dojoKpItemCounts")
    .withIndex("by_kpId_and_courseId", (q) =>
      q.eq("kpId", kpId).eq("courseId", courseId)
    )
    .unique()
}

/** Recounts one KP's active items from one course and writes its count row. */
export async function writeItemCount(
  ctx: MutationCtx,
  kpId: Id<"dojoKps">,
  courseId: Id<"dojoCourses">
): Promise<void> {
  const active = (
    await ctx.db
      .query("dojoItems")
      .withIndex("by_kpId_and_courseId_and_status", (q) =>
        q.eq("kpId", kpId).eq("courseId", courseId).eq("status", "active")
      )
      .take(MAX_ITEMS_PER_KP)
  ).length
  const row = await itemCountRow(ctx, kpId, courseId)
  if (row) await ctx.db.patch("dojoKpItemCounts", row._id, { active })
  else await ctx.db.insert("dojoKpItemCounts", { courseId, kpId, active })
}

type ItemSlot = Pick<Doc<"dojoItems">, "courseId" | "kpId" | "status">

/**
 * Keeps `dojoKpItemCounts` in step with an item write. Call it after the
 * write, with the row before (null if new) and after (null if deleted).
 */
export async function adjustActiveItemCount(
  ctx: MutationCtx,
  before: ItemSlot | null,
  after: ItemSlot | null
): Promise<void> {
  const wasActive = before?.status === "active"
  const isActive = after?.status === "active"
  if (
    wasActive &&
    isActive &&
    before.kpId === after.kpId &&
    before.courseId === after.courseId
  ) {
    return
  }
  if (wasActive) await bumpItemCount(ctx, before, -1)
  if (isActive) await bumpItemCount(ctx, after, 1)
}

async function bumpItemCount(
  ctx: MutationCtx,
  slot: ItemSlot,
  delta: number
): Promise<void> {
  const row = await itemCountRow(ctx, slot.kpId, slot.courseId)
  if (row) {
    await ctx.db.patch("dojoKpItemCounts", row._id, {
      active: Math.max(0, row.active + delta),
    })
  } else {
    // No row yet: count from the items, which already include this write.
    await writeItemCount(ctx, slot.kpId, slot.courseId)
  }
}

/** The view serves this item: active, from its content courses, not disabled. */
export function isServable(
  item: Doc<"dojoItems">,
  view: Pick<CourseView, "contentCourseIds" | "disabledItemIds">
): boolean {
  return (
    item.status === "active" &&
    view.contentCourseIds.includes(item.courseId) &&
    !view.disabledItemIds.has(item._id)
  )
}

// ── Row ⇄ model ──

/** No row means not started: the prior posterior. */
export function rowToModel(row: Doc<"dojoKpStates"> | null): KpModel {
  if (!row) return initialModel()
  return {
    status: row.status,
    posterior: row.posterior,
    nAttempts: row.nAttempts,
    consecutiveDontKnow: row.consecutiveDontKnow,
    consecutiveReviewIncorrect: row.consecutiveReviewIncorrect,
    easyRemaining: row.easyRemaining,
    lastAttemptMs: row.lastAttemptMs,
    lastGradedMs: row.lastGradedMs,
    passedAtMs: row.passedAtMs,
    lastLessonCompletedMs: row.lastLessonCompletedMs,
    inferred: row.inferred,
  }
}

/** Fields of `dojoKpStates` that the replayable model owns. */
export function modelToFields(model: KpModel) {
  return {
    status: model.status,
    posterior: model.posterior,
    nAttempts: model.nAttempts,
    consecutiveDontKnow: model.consecutiveDontKnow,
    consecutiveReviewIncorrect: model.consecutiveReviewIncorrect,
    easyRemaining: model.easyRemaining,
    lastAttemptMs: model.lastAttemptMs,
    lastGradedMs: model.lastGradedMs,
    passedAtMs: model.passedAtMs,
    lastLessonCompletedMs: model.lastLessonCompletedMs,
    inferred: model.inferred,
  }
}

export function rowToCard(row: Doc<"dojoCards"> | null): StoredCard | undefined {
  if (!row) return undefined
  return {
    dueMs: row.dueMs,
    stability: row.stability,
    difficulty: row.difficulty,
    elapsedDays: row.elapsedDays,
    scheduledDays: row.scheduledDays,
    learningSteps: row.learningSteps,
    reps: row.reps,
    lapses: row.lapses,
    state: row.state,
    lastReviewMs: row.lastReviewMs,
  }
}

/** Inserts or patches the one card of `(uid, kpId)`. */
export async function writeCard(
  ctx: MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">,
  kpId: Id<"dojoKps">,
  existing: Doc<"dojoCards"> | null,
  card: StoredCard
) {
  if (existing) await ctx.db.patch("dojoCards", existing._id, card)
  else await ctx.db.insert("dojoCards", { uid, courseId, kpId, ...card })
}
