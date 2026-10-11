// @vitest-environment edge-runtime
import { default_w, State } from "ts-fsrs"
import { describe, expect, test } from "vitest"

import {
  dueAtMs,
  fromStored,
  gradeCard,
  initCard,
  retrievability,
  reviewCard,
  reviewDueMs,
  toStored,
} from "./fsrs"

const NOW = Date.UTC(2026, 9, 10, 9, 0, 0)
const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

describe("fsrs wrapper: FSRS schedules every interval", () => {
  test("no fixed learning steps: a first Good is days out", () => {
    const card = initCard(NOW, 0.9)
    expect(card.reps).toBe(1)
    expect(card.state).toBe(State.Review)
    expect(card.learningSteps).toBe(0)
    expect(card.lastReviewMs).toBe(NOW)
    expect(card.dueMs - NOW).toBeGreaterThanOrEqual(DAY_MS)
  })

  test("a sub-day interval is FSRS's exact one, not rounded to a day", () => {
    // A first Again: stability w0 (≈ 0.21 d), so due ≈ 5 h at 90% retention.
    const card = initCard(NOW, 0.9, "again")
    expect(card.stability).toBeCloseTo(default_w[0], 6)
    expect(card.dueMs - NOW).toBeCloseTo(default_w[0] * DAY_MS, -5)
    expect(card.scheduledDays).toBe(0)
  })

  test("same-day answers use short-term stability", () => {
    const missed = gradeCard(undefined, NOW, "again", 0.9)
    const again = gradeCard(missed, NOW + 60_000, "again", 0.9)
    expect(again.stability).toBeLessThan(missed.stability)
    const good = gradeCard(again, NOW + 120_000, "good", 0.9)
    expect(good.stability).toBeGreaterThan(again.stability)
    expect(good.dueMs - good.lastReviewMs!).toBeLessThan(DAY_MS)
  })

  test("a lapse lowers stability and is scheduled from it", () => {
    const good = reviewCard(initCard(NOW, 0.9), NOW + DAY_MS, "good", 0.9)
    const again = reviewCard(good, good.dueMs, "again", 0.9)
    expect(again.lapses).toBe(1)
    expect(again.stability).toBeLessThan(good.stability)
    expect(again.dueMs).toBeGreaterThan(again.lastReviewMs!)
  })

  test("deterministic with fuzz on, and stored shape round-trips", () => {
    const a = reviewCard(initCard(NOW, 0.9), NOW + DAY_MS, "good", 0.9)
    const b = reviewCard(initCard(NOW, 0.9), NOW + DAY_MS, "good", 0.9)
    expect(b).toEqual(a)
    expect(toStored(fromStored(a))).toEqual(a)
  })

  test("higher requested retention schedules sooner", () => {
    const at = (r: number) =>
      reviewCard(initCard(NOW, r), NOW + 3 * DAY_MS, "good", r).dueMs
    expect(at(0.97)).toBeLessThan(at(0.9))
  })

  test("dueAtMs: R falls to the retention there", () => {
    const card = reviewCard(initCard(NOW, 0.9), NOW + 3 * DAY_MS, "good", 0.9)
    expect(retrievability(card, dueAtMs(card, 0.9), 0.9)).toBeCloseTo(0.9, 3)
    expect(retrievability(card, dueAtMs(card, 0.95), 0.9)).toBeCloseTo(0.95, 3)
  })

  test("reviewDueMs: a higher desired retention only brings the due forward", () => {
    const card = reviewCard(initCard(NOW, 0.9), NOW + 3 * DAY_MS, "good", 0.9)
    expect(reviewDueMs(card, 0.9, 0.9)).toBe(card.dueMs)
    expect(reviewDueMs(card, 0.95, 0.9)).toBeLessThan(card.dueMs)
  })

  test("retrievability decays and is 0 without a card", () => {
    const card = initCard(NOW, 0.9)
    const soon = retrievability(card, NOW + DAY_MS, 0.9)
    const later = retrievability(card, NOW + 30 * DAY_MS, 0.9)
    expect(soon).toBeGreaterThan(later)
    expect(later).toBeGreaterThan(0)
    expect(retrievability(undefined, NOW, 0.9)).toBe(0)
  })
})
