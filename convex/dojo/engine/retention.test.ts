import { describe, expect, test } from "vitest"

import { initCard } from "./fsrs"
import {
  desiredRetention,
  EXAM_FOCUS_MS,
  EXAM_RETENTION,
  examRetention,
  kpReviewDueMs,
} from "./retention"

const NOW = Date.UTC(2026, 9, 10, 9)
const DAY_MS = 24 * 60 * 60 * 1000

describe("exam-aware desired retention", () => {
  test("ramps from base 14 days out to EXAM_RETENTION on the day", () => {
    const exam = NOW + EXAM_FOCUS_MS
    expect(examRetention(exam, NOW - DAY_MS, 0.9)).toBe(0.9)
    expect(examRetention(exam, NOW, 0.9)).toBeCloseTo(0.9)
    expect(examRetention(exam, NOW + EXAM_FOCUS_MS / 2, 0.9)).toBeCloseTo(0.925)
    expect(examRetention(exam, exam, 0.9)).toBeCloseTo(EXAM_RETENTION)
    expect(examRetention(exam, exam + 1, 0.9)).toBe(0.9)
    // A course already above the exam target keeps its own.
    expect(examRetention(exam, exam, 0.97)).toBe(0.97)
  })

  test("only exams covering the KP's topic count; the highest wins", () => {
    const exams = [
      { dateMs: NOW + DAY_MS, topicIds: ["t1"] },
      { dateMs: NOW + 10 * DAY_MS, topicIds: ["t0", "t1"] },
    ]
    expect(desiredRetention("t2", exams, NOW, 0.9)).toBe(0.9)
    expect(desiredRetention("t1", exams, NOW, 0.9)).toBeGreaterThan(
      desiredRetention("t0", exams, NOW, 0.9)
    )
  })

  test("only passed KPs with a card are reviewed", () => {
    const card = initCard(NOW, 0.9)
    const kp = { topicId: "t0" }
    expect(kpReviewDueMs(kp, "learning", card, [], NOW, 0.9)).toBeUndefined()
    expect(kpReviewDueMs(kp, "passed", undefined, [], NOW, 0.9)).toBeUndefined()
    expect(kpReviewDueMs(kp, "passed", card, [], NOW, 0.9)).toBe(card.dueMs)
    const exams = [{ dateMs: NOW + DAY_MS, topicIds: ["t0"] }]
    expect(kpReviewDueMs(kp, "passed", card, exams, NOW, 0.9)).toBeLessThan(
      card.dueMs
    )
  })
})
