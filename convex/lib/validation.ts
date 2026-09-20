export const DEFAULT_QUESTION_DURATION_SEC = 27
export const MIN_QUESTION_DURATION_SEC = 5
export const MAX_QUESTION_DURATION_SEC = 120

/** Default +10s bump for extendQuestionDeadline. */
export const QUESTION_EXTEND_DEFAULT_SEC = 10

export function validatePollVote(args: {
  optionIndex: number
  optionCount: number
}): { ok: true } | { ok: false; error: string } {
  if (
    !Number.isInteger(args.optionIndex) ||
    args.optionIndex < 0 ||
    args.optionIndex >= args.optionCount
  ) {
    return { ok: false, error: "Invalid option." }
  }
  return { ok: true }
}

export function validateQuestionDuration(
  durationSec: unknown
): { ok: true; durationSec: number } | { ok: false; error: string } {
  if (
    typeof durationSec !== "number" ||
    !Number.isInteger(durationSec) ||
    Number.isNaN(durationSec) ||
    durationSec < MIN_QUESTION_DURATION_SEC ||
    durationSec > MAX_QUESTION_DURATION_SEC
  ) {
    return {
      ok: false,
      error: `Duration must be ${MIN_QUESTION_DURATION_SEC}-${MAX_QUESTION_DURATION_SEC}s.`,
    }
  }
  return { ok: true, durationSec }
}

/**
 * Pure deadline-extension math: bump deadlineMs by extraSec, clamped so the
 * total open time never exceeds MAX_QUESTION_DURATION_SEC from openedAtMs.
 */
export function computeExtendedDeadline(args: {
  openedAtMs: number | null | undefined
  deadlineMs: number | null | undefined
  extraSec?: number
}):
  | { ok: true; deadlineMs: number; clamped: boolean }
  | { ok: false; error: string } {
  const extraSec = args.extraSec ?? QUESTION_EXTEND_DEFAULT_SEC
  if (
    !Number.isInteger(extraSec) ||
    extraSec <= 0 ||
    extraSec > MAX_QUESTION_DURATION_SEC
  ) {
    return {
      ok: false,
      error: `Extension must be 1-${MAX_QUESTION_DURATION_SEC}s.`,
    }
  }
  const { openedAtMs, deadlineMs } = args
  if (
    typeof openedAtMs !== "number" ||
    Number.isNaN(openedAtMs) ||
    typeof deadlineMs !== "number" ||
    Number.isNaN(deadlineMs)
  ) {
    return { ok: false, error: "This question has no deadline yet." }
  }
  const maxDeadlineMs = openedAtMs + MAX_QUESTION_DURATION_SEC * 1000
  const desired = deadlineMs + extraSec * 1000
  const next = Math.min(desired, maxDeadlineMs)
  if (next <= deadlineMs) {
    return {
      ok: false,
      error: "This question is already at the maximum duration.",
    }
  }
  return { ok: true, deadlineMs: next, clamped: next < desired }
}

export function clampSlideIndex(index: number, slideCount: number): number {
  if (slideCount < 1) return 0
  return Math.min(Math.max(0, index), slideCount - 1)
}
