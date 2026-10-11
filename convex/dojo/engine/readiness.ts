/** Exam readiness and the daily plan (engine.md §11). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { retrievability, reviewCard, reviewDueMs } from "./fsrs"
import { pPass } from "./pass"
import { examRetention } from "./retention"
import type { EngineKp, KpModel, StoredCard } from "./types"
import { initialModel } from "./update"

// TODO(dojo): make these course settings (engine.md §11).
const MINUTES_PER_ITEM = 2.5
const MINUTES_PER_REVIEW = 2
const DAY_MS = 24 * 60 * 60 * 1000
const MAX_PROJECTED_REVIEWS = 50

/** Readiness of one KP at `atMs` (projected forward with no more reviews). */
export function kpReadiness(
  model: KpModel | undefined,
  card: StoredCard | undefined,
  kp: Pick<EngineKp, "passB">,
  atMs: number,
  settings: Pick<CourseSettings, "fsrsRequestRetention">
): number {
  if (!model) return 0
  switch (model.status) {
    case "passed":
      return retrievability(card, atMs, settings.fsrsRequestRetention)
    case "needs_lesson":
      return 0
    case "learning":
    case "relearning":
      return 0.5 * pPass(model, kp)
  }
}

/** Min over enabled KPs, or the mean weighted by KP item count. */
export function topicReadiness(
  kps: readonly { readiness: number; itemCount: number }[],
  aggregation: "min" | "weighted"
): number {
  if (kps.length === 0) return 0
  if (aggregation === "min") return Math.min(...kps.map((k) => k.readiness))
  const total = kps.reduce((s, k) => s + k.itemCount, 0)
  if (total === 0) return 0
  return kps.reduce((s, k) => s + k.readiness * k.itemCount, 0) / total
}

/** Weighted mean of topic readiness by the exam's topic weights. */
export function examReadiness(
  topics: readonly { readiness: number; weight: number }[]
): number {
  const total = topics.reduce((s, t) => s + t.weight, 0)
  if (total === 0) return 0
  return topics.reduce((s, t) => s + t.readiness * t.weight, 0) / total
}

/** Rough ("≈") attempts left to pass a KP. */
export function estAttemptsToPass(
  model: KpModel | undefined,
  kp: Pick<EngineKp, "passB">,
  settings: Pick<CourseSettings, "passMinAttempts">
): number {
  // No row = not started, with the prior posterior.
  const m = model ?? initialModel()
  return (
    Math.max(settings.passMinAttempts - m.nAttempts, 0) +
    3 * (1 - pPass(m, kp)) * 5
  )
}

/**
 * Reviews a card will need before `untilMs`, assuming each is graded Good.
 * With `examMs`, dues come forward as the exam nears (exam-aware retention,
 * `retention.ts`), the way Continue will serve them.
 */
export function reviewsUntil(
  card: StoredCard,
  untilMs: number,
  requestRetention: number,
  examMs?: number
): number {
  let count = 0
  let c = card
  const dueOf = (s: StoredCard) =>
    examMs === undefined
      ? s.dueMs
      : reviewDueMs(
          s,
          examRetention(examMs, s.dueMs, requestRetention),
          requestRetention
        )
  let due = dueOf(c)
  while (due <= untilMs && count < MAX_PROJECTED_REVIEWS) {
    c = reviewCard(c, due, "good", requestRetention)
    due = dueOf(c)
    count++
  }
  return count
}

export type ReadinessKp = Pick<EngineKp, "id" | "topicId" | "passB" | "enabled"> & {
  /** Active items; only used by `aggregation: "weighted"`. */
  itemCount: number
}

export type ExamInput = {
  title: string
  dateMs: number
  topics: readonly { topicId: string; weight: number }[]
  aggregation: "min" | "weighted"
}

export type ExamReadiness = {
  title: string
  dateMs: number
  /** 0..1 at the exam date (passed KPs projected forward, engine.md §11). */
  readiness: number
  /** The three weakest enabled KPs in the exam's topics. */
  weakest: { kpId: string; readiness: number }[]
  /** "≈ N min a day" to be ready; label it approximate in the UI. */
  minutesPerDay: number
  daysLeft: number
  /** False while there's too little evidence to trust `readiness` ("Unsure"). */
  confident: boolean
}

/** Below these, readiness is shown as "Unsure" rather than a number. */
export const MIN_STARTED_SHARE = 0.5
export const MIN_EXAM_ATTEMPTS = 20

/**
 * Whether the student has done enough in an exam's KPs for its readiness to
 * mean something: at least half the KPs started and 20 attempts overall. A
 * pass with no attempts (implicit credit, a test-out) counts as started and
 * as one attempt.
 */
export function examConfidence(
  models: readonly (KpModel | undefined)[]
): boolean {
  if (models.length === 0) return false
  const evidence = (m: KpModel | undefined) =>
    m?.nAttempts || (m?.status === "passed" ? 1 : 0)
  const started = models.filter((m) => evidence(m) > 0).length
  const attempts = models.reduce((s, m) => s + evidence(m), 0)
  return (
    started >= models.length * MIN_STARTED_SHARE && attempts >= MIN_EXAM_ATTEMPTS
  )
}

/**
 * Per-exam readiness and daily plan for one student (engine.md §11). Pure, so
 * the student map and the teacher views share it. Past exams are dropped.
 * `lessonMinutes` is the estimated time of each KP's pending lesson.
 */
export function courseReadiness(input: {
  kps: readonly ReadinessKp[]
  states: ReadonlyMap<string, KpModel>
  cards: ReadonlyMap<string, StoredCard>
  lessonMinutes: ReadonlyMap<string, number>
  exams: readonly ExamInput[]
  nowMs: number
  settings: Pick<CourseSettings, "fsrsRequestRetention" | "passMinAttempts">
}): ExamReadiness[] {
  const { kps, states, cards, nowMs, settings } = input
  return input.exams
    .filter((e) => e.dateMs >= nowMs)
    .sort((a, b) => a.dateMs - b.dateMs)
    .map((exam): ExamReadiness => {
      const topicIds = new Set(exam.topics.map((t) => t.topicId))
      const inExam = kps.filter((k) => k.enabled && topicIds.has(k.topicId))
      const readinessOf = new Map(
        inExam.map((k) => [
          k.id,
          kpReadiness(states.get(k.id), cards.get(k.id), k, exam.dateMs, settings),
        ])
      )
      const topics = exam.topics.map((t) => ({
        weight: t.weight,
        readiness: topicReadiness(
          inExam
            .filter((k) => k.topicId === t.topicId)
            .map((k) => ({
              readiness: readinessOf.get(k.id)!,
              itemCount: k.itemCount,
            })),
          exam.aggregation
        ),
      }))
      const plan = dailyPlan({
        unpassed: inExam
          .filter((k) => states.get(k.id)?.status !== "passed")
          .map((k) => ({ model: states.get(k.id), kp: k })),
        pendingLessonMinutes: inExam
          .map((k) => input.lessonMinutes.get(k.id))
          .filter((m): m is number => m !== undefined),
        // Only passed KPs are reviewed; a learning KP's card is memory state.
        cards: inExam
          .filter((k) => states.get(k.id)?.status === "passed")
          .map((k) => cards.get(k.id))
          .filter((c): c is StoredCard => c !== undefined),
        nowMs,
        examMs: exam.dateMs,
        settings,
      })
      return {
        title: exam.title,
        dateMs: exam.dateMs,
        readiness: examReadiness(topics),
        weakest: inExam
          .map((k) => ({ kpId: k.id, readiness: readinessOf.get(k.id)! }))
          .sort((a, b) => a.readiness - b.readiness || (a.kpId < b.kpId ? -1 : 1))
          .slice(0, 3),
        minutesPerDay: plan.minutesPerDay,
        daysLeft: plan.daysLeft,
        confident: examConfidence(inExam.map((k) => states.get(k.id))),
      }
    })
}

export type DailyPlanInput = {
  /** Every enabled KP in the exam's topics that isn't passed. */
  unpassed: readonly { model?: KpModel; kp: Pick<EngineKp, "passB"> }[]
  pendingLessonMinutes: readonly number[]
  /** Cards of passed KPs in the exam's topics. */
  cards: readonly StoredCard[]
  nowMs: number
  examMs: number
  settings: Pick<CourseSettings, "passMinAttempts" | "fsrsRequestRetention">
}

export function dailyPlan(input: DailyPlanInput): {
  remainingMinutes: number
  daysLeft: number
  minutesPerDay: number
} {
  const { settings } = input
  const practice = input.unpassed.reduce(
    (s, u) => s + estAttemptsToPass(u.model, u.kp, settings) * MINUTES_PER_ITEM,
    0
  )
  const lessons = input.pendingLessonMinutes.reduce((s, m) => s + m, 0)
  const reviews = input.cards.reduce(
    (s, card) =>
      s +
      reviewsUntil(
        card,
        input.examMs,
        settings.fsrsRequestRetention,
        input.examMs
      ) * MINUTES_PER_REVIEW,
    0
  )
  const remainingMinutes = practice + lessons + reviews
  const daysLeft = Math.ceil((input.examMs - input.nowMs) / DAY_MS)
  return {
    remainingMinutes,
    daysLeft,
    minutesPerDay: remainingMinutes / Math.max(daysLeft, 1),
  }
}
