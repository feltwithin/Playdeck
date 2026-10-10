import { v } from "convex/values"
import {
  type Card,
  createEmptyCard,
  fsrs,
  generatorParameters,
  type Grade,
  Rating,
} from "ts-fsrs"

import { internalMutation } from "../_generated/server"

/**
 * Spike S3 (docs/dojo/spikes/S3-fsrs.md): ts-fsrs inside a Convex mutation.
 * Internal only; delete once `convex/dojo/engine/fsrs.ts` lands in M2.
 */

const DAY_MS = 24 * 60 * 60 * 1000

/** Convex can't store `Date`, so cards are stored with epoch-ms fields. */
type StoredCard = {
  dueMs: number
  stability: number
  difficulty: number
  elapsedDays: number
  scheduledDays: number
  learningSteps: number
  reps: number
  lapses: number
  state: number
  lastReviewMs?: number
}

function toStored(card: Card): StoredCard {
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

function fromStored(stored: StoredCard): Card {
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

/** Card created on first pass, then reviewed Good, then Again (engine §9). */
export const fsrsSpike = internalMutation({
  args: { nowMs: v.number(), requestRetention: v.optional(v.number()) },
  handler: async (_ctx, { nowMs, requestRetention }) => {
    const scheduler = fsrs(
      generatorParameters({
        request_retention: requestRetention ?? 0.9,
        enable_fuzz: true,
        // Short-term steps stay on (default 1m, 10m): a fresh pass gets a
        // quick same-session review before the card graduates to days.
      })
    )
    const review = (stored: StoredCard, atMs: number, grade: Grade) =>
      toStored(scheduler.next(fromStored(stored), new Date(atMs), grade).card)

    const created = review(
      toStored(createEmptyCard(new Date(nowMs))),
      nowMs,
      Rating.Good
    )
    const good = review(created, created.dueMs, Rating.Good)
    const again = review(good, good.dueMs, Rating.Again)
    const retrievabilityIn10Days = scheduler.get_retrievability(
      fromStored(good),
      new Date(good.lastReviewMs! + 10 * DAY_MS),
      false
    )
    return { created, good, again, retrievabilityIn10Days }
  },
})
