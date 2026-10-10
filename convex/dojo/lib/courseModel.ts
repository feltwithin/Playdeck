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
const MAX_TOPICS = 61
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

/** Rows → engine shapes for one course, as the student's overlay sees them. */
export async function loadCourseModel(
  ctx: AppCtx,
  view: CourseView
): Promise<CourseModel> {
  const courseId = view.course._id
  const allTopics = await ctx.db
    .query("dojoTopics")
    .withIndex("by_courseId_and_order", (q) => q.eq("courseId", courseId))
    .take(MAX_TOPICS)
  const topics = allTopics.filter((t) => !t.retired)
  const topicById = new Map(topics.map((t) => [t._id as string, t]))

  const allKps = await ctx.db
    .query("dojoKps")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_KPS)
  const kps = allKps.filter((k) => !k.retired && topicById.has(k.topicId))

  const engineKps = kps.map((k): EngineKp => {
    const topic = topicById.get(k.topicId)!
    return {
      id: k._id,
      topicId: k.topicId,
      prerequisiteIds: k.prerequisiteKpIds,
      entryB: k.entryB,
      passB: k.passB,
      enabled:
        !view.disabledKpIds.has(k._id) && !view.disabledTopicIds.has(k.topicId),
      order: k.order,
      topicOrder: topic.order,
    }
  })

  const lessonRows = await ctx.db
    .query("dojoLessons")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
    .take(MAX_LESSONS)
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

export function toEngineItem(row: Doc<"dojoItems">): EngineItem {
  return {
    id: row._id,
    key: row.key,
    kpId: row.kpId,
    b: row.b,
    format: row.format,
  }
}

/** Active items of a KP, bounded. */
export async function loadActiveItems(
  ctx: AppCtx,
  kpId: Id<"dojoKps">
): Promise<Doc<"dojoItems">[]> {
  return await ctx.db
    .query("dojoItems")
    .withIndex("by_kpId_and_status", (q) => q.eq("kpId", kpId).eq("status", "active"))
    .take(MAX_ITEMS_PER_KP)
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
    passedAtMs: row.passedAtMs,
    lastLessonCompletedMs: row.lastLessonCompletedMs,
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
    passedAtMs: model.passedAtMs,
    lastLessonCompletedMs: model.lastLessonCompletedMs,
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
