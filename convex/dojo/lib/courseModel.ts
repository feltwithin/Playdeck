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

export type CourseModel = {
  topics: Doc<"dojoTopics">[]
  kps: Doc<"dojoKps">[]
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

/**
 * Rows → engine shapes for one course, as the student's overlay sees them.
 * A fork's model is its parent's rows plus its own (`view.contentCourseIds`).
 */
export async function loadCourseModel(
  ctx: AppCtx,
  view: CourseView
): Promise<CourseModel> {
  const ids = view.contentCourseIds
  const allTopics = await rowsOf(ids, (courseId) =>
    ctx.db
      .query("dojoTopics")
      .withIndex("by_courseId_and_order", (q) => q.eq("courseId", courseId))
      .take(MAX_TOPICS)
  )
  const topics = allTopics.filter((t) => !t.retired).sort((a, b) => a.order - b.order)
  const topicById = new Map(topics.map((t) => [t._id as string, t]))

  const allKps = await rowsOf(ids, (courseId) =>
    ctx.db
      .query("dojoKps")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
      .take(MAX_KPS)
  )
  const kps = allKps.filter((k) => !k.retired && topicById.has(k.topicId))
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

  const lessonRows = await rowsOf(ids, (courseId) =>
    ctx.db
      .query("dojoLessons")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
      .take(MAX_LESSONS)
  )
  const lessons = lessonRows
    .filter((l) => !l.retired && topicById.has(l.topicId))
    .map(
      (l): EngineLesson => ({
        id: l._id,
        topicId: l.topicId,
        kind: l.kind,
        enabled:
          !view.disabledLessonIds.has(l._id) &&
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
