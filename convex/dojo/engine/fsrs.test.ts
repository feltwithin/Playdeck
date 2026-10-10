// @vitest-environment edge-runtime
import { State } from "ts-fsrs"
import { describe, expect, test } from "vitest"

import {
  fromStored,
  initCard,
  retrievability,
  reviewCard,
  toStored,
} from "./fsrs"

const NOW = Date.UTC(2026, 9, 10, 9, 0, 0)
const HOUR_MS = 60 * 60 * 1000
const DAY_MS = 24 * HOUR_MS

describe("fsrs wrapper (spike S3 behaviour)", () => {
  test("first pass: Learning, due within the hour", () => {
    const card = initCard(NOW, 0.9)
    expect(card.reps).toBe(1)
    expect(card.state).toBe(State.Learning)
    expect(card.lastReviewMs).toBe(NOW)
    expect(card.dueMs - NOW).toBeGreaterThan(0)
    expect(card.dueMs - NOW).toBeLessThan(HOUR_MS)
  })

  test("Good graduates to days; Again lapses into Relearning", () => {
    const good = reviewCard(initCard(NOW, 0.9), NOW + 10 * 60_000, "good", 0.9)
    expect(good.state).toBe(State.Review)
    expect(good.dueMs - good.lastReviewMs!).toBeGreaterThanOrEqual(DAY_MS)

    const again = reviewCard(good, good.dueMs, "again", 0.9)
    expect(again.lapses).toBe(1)
    expect(again.state).toBe(State.Relearning)
    expect(again.stability).toBeLessThan(good.stability)
  })

  test("deterministic with fuzz on, and stored shape round-trips", () => {
    const a = reviewCard(initCard(NOW, 0.9), NOW + DAY_MS, "good", 0.9)
    const b = reviewCard(initCard(NOW, 0.9), NOW + DAY_MS, "good", 0.9)
    expect(b).toEqual(a)
    expect(toStored(fromStored(a))).toEqual(a)
  })

  test("higher requested retention schedules sooner", () => {
    const at = (r: number) =>
      reviewCard(initCard(NOW, r), NOW + 10 * 60_000, "good", r).dueMs
    expect(at(0.97)).toBeLessThan(at(0.9))
  })

  test("retrievability decays and is 0 without a card", () => {
    const card = reviewCard(initCard(NOW, 0.9), NOW + 10 * 60_000, "good", 0.9)
    const soon = retrievability(card, card.lastReviewMs! + DAY_MS, 0.9)
    const later = retrievability(card, card.lastReviewMs! + 30 * DAY_MS, 0.9)
    expect(soon).toBeGreaterThan(later)
    expect(later).toBeGreaterThan(0)
    expect(retrievability(undefined, NOW, 0.9)).toBe(0)
  })
})
