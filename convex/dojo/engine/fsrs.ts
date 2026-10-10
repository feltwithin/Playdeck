/**
 * ts-fsrs wrapper (engine.md §9, spike S3). Always pass `now` explicitly:
 * fuzz is seeded from review time and card state, so replay is deterministic
 * only without ts-fsrs's `new Date()` defaults. Don't read `elapsed_days`
 * (deprecated in ts-fsrs 5).
 */

import {
  type Card,
  createEmptyCard,
  fsrs,
  type FSRS,
  generatorParameters,
  Rating,
} from "ts-fsrs"

import type { StoredCard } from "./types"

export type CardGrade = "good" | "again"

const schedulers = new Map<number, FSRS>()

function scheduler(requestRetention: number): FSRS {
  let s = schedulers.get(requestRetention)
  if (!s) {
    // Short-term steps stay on (default 1m, 10m): a fresh pass gets a quick
    // same-session review before the card graduates to days.
    s = fsrs(
      generatorParameters({
        request_retention: requestRetention,
        enable_fuzz: true,
      })
    )
    schedulers.set(requestRetention, s)
  }
  return s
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
  return toStored(
    scheduler(requestRetention).next(fromStored(card), new Date(nowMs), rating)
      .card
  )
}

/** Created on first pass: an empty card reviewed `Good` at `nowMs`. */
export function initCard(nowMs: number, requestRetention: number): StoredCard {
  return reviewCard(
    toStored(createEmptyCard(new Date(nowMs))),
    nowMs,
    "good",
    requestRetention
  )
}

/** R(kp, t); 0 when there is no card. */
export function retrievability(
  card: StoredCard | undefined,
  atMs: number,
  requestRetention: number
): number {
  if (!card) return 0
  return scheduler(requestRetention).get_retrievability(
    fromStored(card),
    new Date(atMs),
    false
  )
}
