import { describe, expect, it } from "vitest"

import {
  KAHOOT_BASE_POINTS,
  kahootStreakBonus,
  questionSpeedWindowMs,
  scoreKahootAnswer,
} from "./kahoot-score"

describe("scoreKahootAnswer", () => {
  it("returns 0 for wrong answers", () => {
    expect(
      scoreKahootAnswer({ correct: false, elapsedMs: 0, durationMs: 20_000 }),
    ).toBe(0)
  })

  it("returns full base for untimed correct", () => {
    expect(
      scoreKahootAnswer({ correct: true, elapsedMs: 5_000, durationMs: null }),
    ).toBe(KAHOOT_BASE_POINTS)
  })

  it("returns 1000 for instant correct", () => {
    expect(
      scoreKahootAnswer({ correct: true, elapsedMs: 0, durationMs: 20_000 }),
    ).toBe(1000)
  })

  it("returns 750 at half duration", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: 10_000,
        durationMs: 20_000,
      }),
    ).toBe(750)
  })

  it("returns 500 at full duration", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: 20_000,
        durationMs: 20_000,
      }),
    ).toBe(500)
  })

  it("clamps overshoot past deadline to 500", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: 30_000,
        durationMs: 20_000,
      }),
    ).toBe(500)
  })

  it("clamps negative elapsed to 1000", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: -500,
        durationMs: 20_000,
      }),
    ).toBe(1000)
  })

  it("treats missing elapsed as slowest timed (500)", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: null,
        durationMs: 20_000,
      }),
    ).toBe(500)
  })

  it("treats missing elapsed as full base when untimed", () => {
    expect(
      scoreKahootAnswer({
        correct: true,
        elapsedMs: null,
        durationMs: null,
      }),
    ).toBe(1000)
  })
})

describe("questionSpeedWindowMs", () => {
  it("prefers the timer window when a deadline exists", () => {
    expect(
      questionSpeedWindowMs({
        openedAtMs: 1_000,
        deadlineMs: 21_000,
        durationSec: 30,
        revealedAtMs: 5_000,
      }),
    ).toBe(20_000)
  })

  it("falls back to durationSec when no deadline exists", () => {
    expect(
      questionSpeedWindowMs({
        openedAtMs: 1_000,
        deadlineMs: null,
        durationSec: 30,
        revealedAtMs: 5_000,
      }),
    ).toBe(30_000)
  })

  it("uses the open-to-reveal window for untimed questions", () => {
    expect(
      questionSpeedWindowMs({
        openedAtMs: 1_000,
        deadlineMs: null,
        durationSec: null,
        revealedAtMs: 21_000,
      }),
    ).toBe(20_000)
  })

  it("clamps an instant reveal to a zero window", () => {
    expect(
      questionSpeedWindowMs({ openedAtMs: 21_000, revealedAtMs: 21_000 }),
    ).toBe(0)
  })

  it("returns null when no window can be derived", () => {
    expect(questionSpeedWindowMs({})).toBeNull()
    expect(
      questionSpeedWindowMs({ openedAtMs: 1_000, revealedAtMs: null }),
    ).toBeNull()
  })

  it("scores an untimed manual stop inside the 500-1000 band", () => {
    const durationMs = questionSpeedWindowMs({
      openedAtMs: 1_000,
      revealedAtMs: 21_000,
    })
    expect(
      scoreKahootAnswer({ correct: true, elapsedMs: 10_000, durationMs }),
    ).toBe(750)
  })
})

describe("kahootStreakBonus", () => {
  it.each([
    [0, 0],
    [1, 0],
    [2, 100],
    [3, 200],
    [6, 500],
    [20, 500],
  ])("streak %i → +%i", (streak, bonus) => {
    expect(kahootStreakBonus(streak)).toBe(bonus)
  })
})
