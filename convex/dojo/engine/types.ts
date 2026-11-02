/**
 * Engine-local shapes (docs/dojo/engine.md). Ids are plain strings so the
 * engine stays free of Convex imports; `Id<"dojoKps">` etc. assign to them.
 */

import type { LessonKind } from "../../../features/dojo/content/parse-topic"

export type KpStatus = "learning" | "needs_lesson" | "passed" | "relearning"
export type Mode = "practice" | "review"
export type ResponseType = "answer" | "skip" | "dont_know"
export type ItemFormat = "input" | "mcq"
export type TriggerReason =
  | "new_topic"
  | "repeated_dont_know"
  | "model"
  | "review_lapse"
  | "routed_prereq"
  | "manual"
  | "learn_first"
  | "not_ready"

export type EngineItem = {
  id: string
  /** Shares the namespace of lesson check ids (exposures match on it). */
  key: string
  kpId: string
  b: number
  format: ItemFormat
  /** The worked example it practises (`ex=`); the picker avoids back-to-back repeats. */
  sectionKey?: string
}

export type EngineKp = {
  id: string
  topicId: string
  prerequisiteIds: string[]
  entryB: number
  passB: number
  /** False when the student's effective overlay hides it. */
  enabled: boolean
  /** Within its topic. */
  order: number
  topicOrder: number
}

export type EngineLesson = {
  id: string
  topicId: string
  kind: LessonKind
  enabled: boolean
}

/**
 * The replayable part of `dojoKpStates` (engine.md §10). Pending offers are
 * history, not model, so they are not here.
 */
export type KpModel = {
  status: KpStatus
  posterior: number[]
  /** Practice + review, excluding skips. */
  nAttempts: number
  consecutiveDontKnow: number
  /** Rule R: two in a row lapses the KP. */
  consecutiveReviewIncorrect: number
  easyRemaining: number
  lastAttemptMs?: number
  /** Last graded answer (skips excluded): the drift clock. */
  lastGradedMs?: number
  passedAtMs?: number
  /** Last completed lesson slice for this KP (rule A, "didn't help"). */
  lastLessonCompletedMs?: number
  /** Passed by implicit credit (engine.md §4a), not yet answered directly. */
  inferred?: boolean
}

/** `dojoCards`: ts-fsrs `Card` with epoch-ms dates (Convex can't store Date). */
export type StoredCard = {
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

export type AttemptInput = {
  atMs: number
  mode: Mode
  responseType: ResponseType
  /** Client-graded; required for `answer`, ignored otherwise. */
  correct?: boolean
  /**
   * A foundation question asked by routing (engine.md §7): a miss is the gap
   * routing was looking for, a right answer triggers nothing.
   */
  probe?: boolean
}

export type OverrideKind =
  | "mark_passed"
  | "reset"
  | "dismiss_lesson"
  /** Implicit credit from a dependent KP or placement (engine.md §4a). */
  | "inferred_pass"
  /** A correct answer on a dependent KP counted as this KP's review. */
  | "implicit_review"

export type Trigger = { reason: TriggerReason }
