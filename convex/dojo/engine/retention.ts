/**
 * Exam-aware desired retention (engine.md §11). FSRS memory state doesn't
 * depend on desired retention, only the due time does, so the boost is
 * applied when reading dueness and never stored on the card: replay is
 * unaffected by exams being added, moved or deleted.
 */

import { reviewDueMs } from "./fsrs"
import type { EngineKp, KpStatus, StoredCard } from "./types"

const DAY_MS = 24 * 60 * 60 * 1000
/** An exam starts raising its KPs' desired retention this far out. */
export const EXAM_FOCUS_MS = 14 * DAY_MS
/** Desired retention on the exam date. */
export const EXAM_RETENTION = 0.95

export type ExamWindow = {
  dateMs: number
  topicIds: readonly string[]
  /** For the student's screens ("Midterm prep"); the engine never reads it. */
  title?: string
}

/**
 * One exam's desired retention at `atMs`: ramps linearly from `base` (14
 * days out) to `EXAM_RETENTION` (exam day), and is `base` outside that window.
 */
export function examRetention(
  examMs: number,
  atMs: number,
  base: number
): number {
  const left = examMs - atMs
  if (left < 0 || left > EXAM_FOCUS_MS) return base
  const ramp = 1 - left / EXAM_FOCUS_MS
  return base + Math.max(EXAM_RETENTION - base, 0) * ramp
}

/** The highest desired retention over the exams covering `topicId`. */
export function desiredRetention(
  topicId: string,
  exams: readonly ExamWindow[],
  atMs: number,
  base: number
): number {
  return exams
    .filter((e) => e.topicIds.includes(topicId))
    .reduce((best, e) => Math.max(best, examRetention(e.dateMs, atMs, base)), base)
}

/**
 * When a KP's review is due, or undefined if it isn't reviewed: only passed
 * KPs are. A card on a learning KP is memory state, not a review queue entry.
 */
export function kpReviewDueMs(
  kp: Pick<EngineKp, "topicId">,
  status: KpStatus | undefined,
  card: StoredCard | undefined,
  exams: readonly ExamWindow[],
  nowMs: number,
  baseRetention: number
): number | undefined {
  if (status !== "passed" || !card) return undefined
  return reviewDueMs(
    card,
    desiredRetention(kp.topicId, exams, nowMs, baseRetention),
    baseRetention
  )
}
