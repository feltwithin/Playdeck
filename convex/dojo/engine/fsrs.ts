/**
 * ts-fsrs wrapper (engine.md §9, spike S3). Always pass `now` explicitly:
 * fuzz is seeded from review time and card state, so replay is deterministic
 * only without ts-fsrs's `new Date()` defaults. Don't read `elapsed_days`
 * (deprecated in ts-fsrs 5).
 *
 * FSRS schedules every interval, sub-day ones included: there are no fixed
 * learning steps. Same-day reviews use FSRS-6 short-term stability, and an
 * interval under a day is the exact one from stability (ts-fsrs would round
 * it up to a whole day).
 */

import {
  type Card,
  createEmptyCard,
  forgetting_curve,
  fsrs,
  type FSRS,
  generatorParameters,
  Rating,
} from "ts-fsrs"

import type { StoredCard } from "./types"

export type CardGrade = "good" | "again"

const DAY_MS = 24 * 60 * 60 * 1000

const schedulers = new Map<number, FSRS>()

function scheduler(requestRetention: number): FSRS {
  let s = schedulers.get(requestRetention)
  if (!s) {
    s = fsrs(
      generatorParameters({
        request_retention: requestRetention,
        enable_fuzz: true,
        enable_short_term: true,
        learning_steps: [],
        relearning_steps: [],
      })
    )
    schedulers.set(requestRetention, s)
  }
  return s
}

/** Days until R falls from 1 to `retention` for a card of stability `s`. */
function intervalDays(stability: number, retention: number): number {
  return (
    stability * scheduler(retention).calculate_interval_modifier(retention)
  )
}

export function toStored(card: Card): StoredCard {
  return {
    dueMs: card.due.getTime(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsedDays: card.elapsed_days,
    scheduledDays: card.scheduled_days,
    learningSteps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    ...(card.last_review ? { lastReviewMs: card.last_review.getTime() } : {}),
  }
}

export function fromStored(stored: StoredCard): Card {
  return {
    due: new Date(stored.dueMs),
    stability: stored.stability,
    difficulty: stored.difficulty,
    elapsed_days: stored.elapsedDays,
    scheduled_days: stored.scheduledDays,
    learning_steps: stored.learningSteps,
    reps: stored.reps,
    lapses: stored.lapses,
    state: stored.state,
    last_review:
      stored.lastReviewMs == null ? undefined : new Date(stored.lastReviewMs),
  }
}

export function reviewCard(
  card: StoredCard,
  nowMs: number,
  grade: CardGrade,
  requestRetention: number
): StoredCard {
  const rating = grade === "good" ? Rating.Good : Rating.Again
  const next = toStored(
    scheduler(requestRetention).next(fromStored(card), new Date(nowMs), rating)
      .card
  )
  const days = intervalDays(next.stability, requestRetention)
  if (days >= 1) return next
  // ts-fsrs rounds intervals up to a whole day; under a day, keep FSRS's own.
  return {
    ...next,
    dueMs: nowMs + Math.max(Math.round(days * DAY_MS), 60_000),
    scheduledDays: 0,
  }
}

/** When R(t) falls to `retention` (no fuzz). */
export function dueAtMs(card: StoredCard, retention: number): number {
  if (card.lastReviewMs == null) return card.dueMs
  return (
    card.lastReviewMs + Math.round(intervalDays(card.stability, retention) * DAY_MS)
  )
}

/**
 * When the card is due for review at a desired retention. The stored `dueMs`
 * is the due at the course's retention; a higher desired retention (an exam
 * coming up, engine.md §11) brings it forward.
 */
export function reviewDueMs(
  card: StoredCard,
  desiredRetention: number,
  baseRetention: number
): number {
  return desiredRetention > baseRetention
    ? Math.min(card.dueMs, dueAtMs(card, desiredRetention))
    : card.dueMs
}

/** An empty card reviewed once at `nowMs`. */
export function initCard(
  nowMs: number,
  requestRetention: number,
  grade: CardGrade = "good"
): StoredCard {
  return reviewCard(
    toStored(createEmptyCard(new Date(nowMs))),
    nowMs,
    grade,
    requestRetention
  )
}

/** Grades `card`, creating it on the first graded answer. */
export function gradeCard(
  card: StoredCard | undefined,
  nowMs: number,
  grade: CardGrade,
  requestRetention: number
): StoredCard {
  return card
    ? reviewCard(card, nowMs, grade, requestRetention)
    : initCard(nowMs, requestRetention, grade)
}

/**
 * R(kp, t); 0 when there is no card. From the forgetting curve with
 * fractional days: ts-fsrs's `get_retrievability` floors elapsed time to
 * whole days, so R would sit at 1 for a card due in hours.
 */
export function retrievability(
  card: StoredCard | undefined,
  atMs: number,
  requestRetention: number
): number {
  if (!card || card.lastReviewMs == null) return 0
  const elapsedDays = Math.max(atMs - card.lastReviewMs, 0) / DAY_MS
  return forgetting_curve(
    scheduler(requestRetention).parameters.w,
    elapsedDays,
    card.stability
  )
}
