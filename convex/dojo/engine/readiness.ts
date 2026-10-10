/** Exam readiness and the daily plan (engine.md §11). */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { retrievability, reviewCard } from "./fsrs"
import { pPass } from "./pass"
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

/** Reviews a card will need before `untilMs`, assuming each is graded Good. */
export function reviewsUntil(
  card: StoredCard,
  untilMs: number,
  requestRetention: number
): number {
  let count = 0
  let c = card
  while (c.dueMs <= untilMs && count < MAX_PROJECTED_REVIEWS) {
    c = reviewCard(c, c.dueMs, "good", requestRetention)
    count++
  }
  return count
}

export type DailyPlanInput = {
  /** Every enabled KP in the exam's topics that isn't passed. */
  unpassed: readonly { model?: KpModel; kp: Pick<EngineKp, "passB"> }[]
  pendingLessonMinutes: readonly number[]
  /** Cards of KPs in the exam's topics. */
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
      reviewsUntil(card, input.examMs, settings.fsrsRequestRetention) *
        MINUTES_PER_REVIEW,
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
