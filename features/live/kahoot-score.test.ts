import { describe, expect, it } from "vitest"

import { KAHOOT_BASE_POINTS, scoreKahootAnswer } from "./kahoot-score"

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
