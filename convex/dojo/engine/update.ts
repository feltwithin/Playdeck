import { drift, GRID, normalise, prior } from "./grid"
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
 * How far θ can move between two graded answers (engine.md §2, drift):
 * `learnSd` per answer (learning while practising) plus `daySd` per √day
 * away (forgetting, or learning elsewhere), with the time capped. Tuned with
 * the course simulation (spikes/simulation.md).
 */
export const DRIFT = { learnSd: 0.15, daySd: 0.06, maxDays: 60 }

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * The drift sd before a graded answer at `atMs`; 0 before the first. Time away
 * runs from the last graded answer, so a skip after a break doesn't hide it.
 */
export function driftSd(model: KpModel, atMs: number): number {
  if (model.nAttempts === 0) return 0
  const since = model.lastGradedMs ?? model.lastAttemptMs ?? atMs
  const days = Math.min(
    Math.max(atMs - since, 0) / DAY_MS,
    DRIFT.maxDays
  )
  return Math.sqrt(DRIFT.learnSd ** 2 + DRIFT.daySd ** 2 * days)
}

/**
 * Posterior and counters only. Status, pass, card and triggers live in
 * `step.ts`. A skip doesn't update or count; every attempt (skips included)
 * uses up one post-lesson easier item, since each one was a serve. Before a
 * graded update the posterior drifts (θ isn't fixed).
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
    posterior: updatePosterior(
      drift(model.posterior, driftSd(model, attempt.atMs)),
      item,
      correct
    ),
    nAttempts: model.nAttempts + 1,
    consecutiveDontKnow:
      attempt.responseType === "dont_know" ? model.consecutiveDontKnow + 1 : 0,
    easyRemaining,
    lastAttemptMs: attempt.atMs,
    lastGradedMs: attempt.atMs,
  }
}
