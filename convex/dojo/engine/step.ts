/**
 * The one transition function for a KP's model and card. `submitAttempt`,
 * lesson completion, overrides (M3+) and `replayKp` all go through here, so
 * incremental updates and a full replay can't drift (data-model.md §5, 5).
 */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { initCard, reviewCard } from "./fsrs"
import { widen } from "./grid"
import { isPassed } from "./pass"
import { evaluateTriggers } from "./triggers"
import { applyAttempt, gradedCorrect, initialModel } from "./update"
import type {
  AttemptInput,
  EngineItem,
  EngineKp,
  KpModel,
  OverrideKind,
  StoredCard,
  Trigger,
} from "./types"

export type KpSnapshot = { model: KpModel; card?: StoredCard }

/** Course settings with the student's effective overrides applied. */
export type StepSettings = Pick<
  CourseSettings,
  | "passMinAttempts"
  | "passProbability"
  | "triggerC"
  | "postLessonEasyCount"
  | "fsrsRequestRetention"
>

const DAY_MS = 24 * 60 * 60 * 1000

export type AttemptStep = KpSnapshot & {
  trigger: Trigger | null
  /** This attempt moved the KP to `passed` (the pass moment). */
  passedNow: boolean
}

/** engine.md §14 steps 6–8, minus I/O (routing and offers are the caller's). */
export function stepAttempt(
  snapshot: KpSnapshot,
  attempt: AttemptInput,
  kp: Pick<EngineKp, "entryB" | "passB">,
  item: Pick<EngineItem, "b" | "format">,
  settings: StepSettings
): AttemptStep {
  const before = snapshot.model
  let model = applyAttempt(before, attempt, item)
  let card = snapshot.card
  const correct = gradedCorrect(attempt)
  if (correct === undefined) {
    return { model, card, trigger: null, passedNow: false }
  }
  // Answered directly: no longer just assumed.
  if (model.inferred) model = { ...model, inferred: undefined }

  let passedNow = false
  if (attempt.mode === "review") {
    model = {
      ...model,
      consecutiveReviewIncorrect: correct
        ? 0
        : model.consecutiveReviewIncorrect + 1,
    }
    if (card) {
      card = reviewCard(
        card,
        attempt.atMs,
        correct ? "good" : "again",
        settings.fsrsRequestRetention
      )
    }
  } else if (
    model.status !== "passed" &&
    isPassed(model, kp, correct, settings)
  ) {
    passedNow = true
    model = { ...model, status: "passed", passedAtMs: attempt.atMs }
    // Relearning keeps its card (lapses already lowered stability).
    card = card
      ? { ...card, dueMs: attempt.atMs + DAY_MS }
      : initCard(attempt.atMs, settings.fsrsRequestRetention)
  }

  // A passed KP only leaves `passed` through rule R (review mode).
  const trigger =
    passedNow || (attempt.mode === "practice" && model.status === "passed")
      ? null
      : evaluateTriggers({
          mode: attempt.mode,
          responseType: attempt.responseType,
          before,
          after: model,
          kp,
          settings,
        })

  if (trigger?.reason === "review_lapse") {
    model = { ...model, status: "relearning", consecutiveReviewIncorrect: 0 }
  } else if (trigger && model.status !== "relearning") {
    model = { ...model, status: "needs_lesson" }
  }
  return { model, card, trigger, passedNow }
}

/**
 * A completed lesson slice (engine.md §8): widen, queue easier items, and
 * clear `needs_lesson`. Don't-know streaks restart, so one more Don't know
 * right after a lesson isn't already "repeated".
 */
export function stepLessonCompleted(
  snapshot: KpSnapshot,
  atMs: number,
  settings: Pick<CourseSettings, "postLessonEasyCount">
): KpSnapshot {
  const { model } = snapshot
  return {
    card: snapshot.card,
    model: {
      ...model,
      posterior: widen(model.posterior),
      easyRemaining: settings.postLessonEasyCount,
      consecutiveDontKnow: 0,
      status: model.status === "needs_lesson" ? "learning" : model.status,
      lastLessonCompletedMs: atMs,
    },
  }
}

/**
 * An inferred pass's first review comes after this long (engine.md §4a).
 * Implicit reviews usually push it back before then.
 */
export const INFERRED_FIRST_REVIEW_MS = 3 * DAY_MS

/** Teacher/admin overrides and implicit credit (engine.md §4a, §10). */
export function stepOverride(
  snapshot: KpSnapshot,
  kind: OverrideKind,
  atMs: number,
  settings: Pick<CourseSettings, "fsrsRequestRetention">
): KpSnapshot {
  const { model, card } = snapshot
  switch (kind) {
    case "mark_passed":
      if (model.status === "passed") return snapshot
      return {
        model: { ...model, status: "passed", passedAtMs: atMs },
        card: card ?? initCard(atMs, settings.fsrsRequestRetention),
      }
    case "inferred_pass":
      // Real evidence of a gap (a lesson offer, a lapse) beats inference.
      if (model.status !== "learning") return snapshot
      return {
        model: { ...model, status: "passed", passedAtMs: atMs, inferred: true },
        card: card ?? {
          ...initCard(atMs, settings.fsrsRequestRetention),
          dueMs: atMs + INFERRED_FIRST_REVIEW_MS,
        },
      }
    case "implicit_review":
      if (model.status !== "passed" || !card) return snapshot
      return {
        model,
        card: reviewCard(card, atMs, "good", settings.fsrsRequestRetention),
      }
    case "reset":
      return {
        model: { ...initialModel(), lastAttemptMs: model.lastAttemptMs },
      }
    case "dismiss_lesson":
      return {
        card,
        model:
          model.status === "needs_lesson"
            ? { ...model, status: "learning" }
            : model,
      }
  }
}
