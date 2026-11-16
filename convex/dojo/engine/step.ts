/**
 * The one transition function for a KP's model and card. `submitAttempt`,
 * lesson completion, overrides (M3+) and `replayKp` all go through here, so
 * incremental updates and a full replay can't drift (data-model.md §5, 5).
 */

import type { CourseSettings } from "../../../features/dojo/content/settings"

import { gradeCard, initCard, reviewCard } from "./fsrs"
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

export type AttemptStep = KpSnapshot & {
  trigger: Trigger | null
  /** This attempt moved the KP to `passed` (the pass moment). */
  passedNow: boolean
}

/** Share of a card's interval that must pass before practice counts as a review. */
export const EARLY_PRACTICE_SHARE = 0.5

/** Practice on a passed KP whose card is less than half way to due (engine.md §11a). */
function isEarlyPractice(
  before: KpModel,
  attempt: AttemptInput,
  card: StoredCard | undefined
): boolean {
  if (before.status !== "passed" || attempt.mode !== "practice") return false
  if (!card || card.lastReviewMs === undefined) return false
  const interval = card.dueMs - card.lastReviewMs
  return attempt.atMs < card.lastReviewMs + EARLY_PRACTICE_SHARE * interval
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

  // Every graded answer is FSRS evidence; the card is born at the first one
  // (engine.md §9). FSRS alone sets when it's next due.
  // Exception: a correct exam-prep answer early in a passed card's interval
  // is practice, not recall evidence; grading it would push the next review out.
  if (!(correct && isEarlyPractice(before, attempt, card))) {
    card = gradeCard(
      card,
      attempt.atMs,
      correct ? "good" : "again",
      settings.fsrsRequestRetention
    )
  }

  let passedNow = false
  if (attempt.mode === "review") {
    model = {
      ...model,
      consecutiveReviewIncorrect: correct
        ? 0
        : model.consecutiveReviewIncorrect + 1,
    }
  } else if (
    model.status !== "passed" &&
    isPassed(model, kp, correct, settings)
  ) {
    passedNow = true
    model = { ...model, status: "passed", passedAtMs: attempt.atMs }
  }

  // A passed KP only leaves `passed` through rule R (review mode). A missed
  // foundation question is the gap routing was looking for.
  // A correct answer never offers a lesson: rule C reads the whole history, so
  // it fired right after a right answer and read as "you were wrong".
  const trigger =
    passedNow ||
    correct ||
    (attempt.mode === "practice" && model.status === "passed")
      ? null
      : attempt.probe
        ? correct
          ? null
          : { reason: "routed_prereq" as const }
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
      // No card yet: count the inference as one `Good`; FSRS sets the due.
      // Implicit reviews usually push it back before then.
      return {
        model: { ...model, status: "passed", passedAtMs: atMs, inferred: true },
        card: card ?? initCard(atMs, settings.fsrsRequestRetention),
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
