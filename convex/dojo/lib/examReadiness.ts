import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import { courseReadiness } from "../engine/readiness"
import type { KpModel, StoredCard } from "../engine/types"

import type { CourseView } from "./access"
import { loadActiveItems, type CourseModel } from "./courseModel"

/**
 * Pending lessons this view can serve, keyed both ways. Progress is shared
 * with forks, so a pending lesson can be one this view lacks.
 */
export async function loadPendingLessons(
  ctx: AppCtx,
  model: CourseModel,
  states: ReadonlyMap<Id<"dojoKps">, Doc<"dojoKpStates">>
): Promise<{
  lessonKeyById: Map<string, string>
  lessonMinutesByKp: Map<string, number>
}> {
  const lessonKeyById = new Map<string, string>()
  const lessonMinutesByKp = new Map<string, number>()
  const viewLessons = new Set(model.lessons.filter((l) => l.enabled).map((l) => l.id))
  for (const row of states.values()) {
    if (!row.pendingLessonId || !viewLessons.has(row.pendingLessonId)) continue
    const lesson = await ctx.db.get("dojoLessons", row.pendingLessonId)
    if (!lesson) continue
    lessonKeyById.set(lesson._id, lesson.key)
    lessonMinutesByKp.set(row.kpId, lesson.estMinutes)
  }
  return { lessonKeyById, lessonMinutesByKp }
}

/**
 * Exam readiness and the daily plan (engine.md §11) for one student and
 * course, with KP titles on the weakest list. Item counts only matter to
 * `weighted` aggregation, so they're loaded only for those exams.
 */
export async function studentExamReadiness(
  ctx: AppCtx,
  input: {
    view: CourseView
    model: CourseModel
    states: ReadonlyMap<string, KpModel>
    cards: ReadonlyMap<string, StoredCard>
    lessonMinutesByKp: ReadonlyMap<string, number>
    nowMs: number
  }
) {
  const { view, model } = input
  const kpTitle = new Map(model.kps.map((k) => [k._id as string, k.title]))
  const examTopicIds = new Set(
    view.exams
      .filter((e) => e.aggregation === "weighted")
      .flatMap((e) => e.topicIds)
  )
  const itemCounts = new Map<string, number>()
  for (const kp of model.engineKps) {
    if (kp.enabled && examTopicIds.has(kp.topicId)) {
      itemCounts.set(kp.id, (await loadActiveItems(ctx, kp.id as Id<"dojoKps">, view)).length)
    }
  }
  return courseReadiness({
    kps: model.engineKps.map((k) => ({
      id: k.id,
      topicId: k.topicId,
      passB: k.passB,
      enabled: k.enabled,
      itemCount: itemCounts.get(k.id) ?? 0,
    })),
    states: input.states,
    cards: input.cards,
    lessonMinutes: input.lessonMinutesByKp,
    exams: view.exams,
    nowMs: input.nowMs,
    settings: view.settings,
  }).map((e) => ({
    ...e,
    weakest: e.weakest.map((w) => ({
      ...w,
      title: kpTitle.get(w.kpId) ?? "a topic",
    })),
  }))
}
