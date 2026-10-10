import type { CourseSettings } from "../../../features/dojo/content/settings"

import { pBelow } from "./grid"
import type { EngineKp, KpModel, Mode, ResponseType, Trigger } from "./types"

export type TriggerInput = {
  mode: Mode
  responseType: ResponseType
  /** Model before the attempt (rule A needs "first attempt"). */
  before: KpModel
  /** Model after `applyAttempt`, with review counters updated. */
  after: KpModel
  kp: Pick<EngineKp, "entryB">
  settings: Pick<CourseSettings, "triggerC">
}

/**
 * engine.md §6. Call after graded attempts only; returns the first matching
 * rule. Practice: A, B, C. Review: R.
 */
export function evaluateTriggers(input: TriggerInput): Trigger | null {
  const { mode, responseType, before, after, kp, settings } = input
  if (responseType === "skip") return null

  if (mode === "review") {
    if (responseType === "dont_know" || after.consecutiveReviewIncorrect >= 2) {
      return { reason: "review_lapse" }
    }
    return null
  }

  if (
    responseType === "dont_know" &&
    before.nAttempts === 0 &&
    before.lastLessonCompletedMs === undefined
  ) {
    return { reason: "new_topic" }
  }
  if (after.consecutiveDontKnow >= 2) return { reason: "repeated_dont_know" }
  if (
    after.nAttempts >= settings.triggerC.minAttempts &&
    pBelow(after.posterior, kp.entryB) >= settings.triggerC.pBelow
  ) {
    return { reason: "model" }
  }
  return null
}
