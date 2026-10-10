import { GRID, normalise, prior } from "./grid"
import { guessFloor, pCorrect } from "./irt"
import type { AttemptInput, EngineItem, KpModel } from "./types"

/** A KP with no `dojoKpStates` row: not started, prior posterior. */
export function initialModel(): KpModel {
  return {
    status: "learning",
    posterior: prior(),
    nAttempts: 0,
    consecutiveDontKnow: 0,
    consecutiveReviewIncorrect: 0,
    easyRemaining: 0,
  }
}

/** The correctness an attempt counts as: dont_know is incorrect, skip is none. */
export function gradedCorrect(attempt: AttemptInput): boolean | undefined {
  if (attempt.responseType === "skip") return undefined
  if (attempt.responseType === "dont_know") return false
  if (attempt.correct === undefined) {
    throw new Error("An `answer` attempt needs `correct`.")
  }
  return attempt.correct
}

/** Bayes update of the posterior with one graded response (engine.md §2). */
export function updatePosterior(
  post: readonly number[],
  item: Pick<EngineItem, "b" | "format">,
  correct: boolean
): number[] {
  const c = guessFloor(item.format)
  return normalise(
    post.map((p, i) => {
      const pc = pCorrect(GRID[i], item.b, c)
      return p * (correct ? pc : 1 - pc)
    })
  )
}

/**
 * Posterior and counters only. Status, pass, card and triggers live in
 * `step.ts`. A skip doesn't update or count; every attempt (skips included)
 * uses up one post-lesson easier item, since each one was a serve.
 */
export function applyAttempt(
  model: KpModel,
  attempt: AttemptInput,
  item: Pick<EngineItem, "b" | "format">
): KpModel {
  const easyRemaining = Math.max(model.easyRemaining - 1, 0)
  const correct = gradedCorrect(attempt)
  if (correct === undefined) {
    return { ...model, easyRemaining, lastAttemptMs: attempt.atMs }
  }
  return {
    ...model,
    posterior: updatePosterior(model.posterior, item, correct),
    nAttempts: model.nAttempts + 1,
    consecutiveDontKnow:
      attempt.responseType === "dont_know" ? model.consecutiveDontKnow + 1 : 0,
    easyRemaining,
    lastAttemptMs: attempt.atMs,
  }
}
