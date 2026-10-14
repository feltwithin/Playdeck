import { describe, expect, test } from "vitest"

import {
  discreteNormal,
  drift,
  GRID,
  GRID_SIZE,
  mean,
  normalise,
  pAtLeast,
  pBelow,
  prior,
  sd,
  widen,
} from "./grid"
import { guessFloor, pCorrect } from "./irt"
import { DRIFT, driftSd, initialModel, updatePosterior } from "./update"

const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0)

describe("grid", () => {
  test("41 points from −4 to 4 in steps of 0.2", () => {
    expect(GRID).toHaveLength(GRID_SIZE)
    expect(GRID[0]).toBe(-4)
    expect(GRID[20]).toBe(0)
    expect(GRID[40]).toBe(4)
  })

  test("prior is a normalised N(0, 1.5)", () => {
    const p = prior()
    expect(p).toHaveLength(GRID_SIZE)
    expect(sum(p)).toBeCloseTo(1, 12)
    expect(mean(p)).toBeCloseTo(0, 9)
    expect(sd(p)).toBeGreaterThan(1.4)
    expect(sd(p)).toBeLessThan(1.5)
  })

  test("normalise clamps zeros and never degenerates", () => {
    const p = normalise(new Array(GRID_SIZE).fill(0))
    expect(sum(p)).toBeCloseTo(1, 12)
    expect(Math.min(...p)).toBeGreaterThan(0)
  })

  test("pBelow and pAtLeast are complementary", () => {
    const p = prior()
    expect(pBelow(p, 0) + pAtLeast(p, 0)).toBeCloseTo(1, 12)
    expect(pBelow(p, -10)).toBe(0)
    expect(pBelow(p, 10)).toBeCloseTo(1, 12)
  })
})

describe("update", () => {
  const input = { b: 0, format: "input" as const }

  test("stays normalised over many updates (invariant 3)", () => {
    let p = prior()
    for (let i = 0; i < 200; i++) p = updatePosterior(p, input, i % 3 !== 0)
    expect(p).toHaveLength(GRID_SIZE)
    expect(Math.abs(sum(p) - 1)).toBeLessThan(1e-9)
  })

  test("correct moves the mean up, incorrect moves it down", () => {
    const p = prior()
    expect(mean(updatePosterior(p, input, true))).toBeGreaterThan(mean(p))
    expect(mean(updatePosterior(p, input, false))).toBeLessThan(mean(p))
  })

  test("a correct MCQ is weaker evidence than a correct input (guessing floor)", () => {
    const p = prior()
    const mcq = mean(updatePosterior(p, { b: 0, format: "mcq" }, true))
    const typed = mean(updatePosterior(p, input, true))
    expect(mcq).toBeGreaterThan(mean(p))
    expect(mcq).toBeLessThan(typed)
  })

  test("pCorrect has the MCQ floor and is 0.5 at θ = b for input", () => {
    expect(guessFloor("mcq")).toBe(0.2)
    expect(guessFloor("input")).toBe(0)
    expect(pCorrect(-20, 0, 0.2)).toBeCloseTo(0.2, 6)
    expect(pCorrect(1, 1, 0)).toBe(0.5)
  })
})

describe("widen", () => {
  test.each([-2, -1, 0, 0.7, 1.5, 2])(
    "keeps the mean within ±0.05 and grows the spread (μ = %d)",
    (mu) => {
      const narrow = discreteNormal(mu, 0.4)
      const wide = widen(narrow)
      expect(Math.abs(mean(wide) - mean(narrow))).toBeLessThanOrEqual(0.05)
      expect(sd(wide)).toBeGreaterThan(sd(narrow))
      expect(sum(wide)).toBeCloseTo(1, 12)
    }
  )
})

describe("drift", () => {
  const DAY_MS = 24 * 60 * 60 * 1000

  test("spreads the posterior, keeps its mean and stays normalised", () => {
    const narrow = discreteNormal(0.4, 0.3)
    const moved = drift(narrow, 0.5)
    expect(sd(moved)).toBeCloseTo(Math.sqrt(0.3 ** 2 + 0.5 ** 2), 1)
    expect(mean(moved)).toBeCloseTo(mean(narrow), 2)
    expect(sum(moved)).toBeCloseTo(1, 12)
    expect(drift(narrow, 0)).toEqual(narrow)
  })

  test("mass near an edge stays there instead of pulling the mean to 0", () => {
    const high = discreteNormal(3.8, 0.2)
    expect(mean(drift(high, 1))).toBeGreaterThan(3.4)
  })

  test("driftSd: nothing before the first answer, then learning plus time away", () => {
    const fresh = initialModel()
    expect(driftSd(fresh, 0)).toBe(0)
    const started = { ...fresh, nAttempts: 3, lastAttemptMs: 0 }
    expect(driftSd(started, 0)).toBeCloseTo(DRIFT.learnSd, 12)
    expect(driftSd(started, 10 * DAY_MS)).toBeGreaterThan(driftSd(started, DAY_MS))
    // Time away is capped.
    expect(driftSd(started, 1000 * DAY_MS)).toBe(
      driftSd(started, DRIFT.maxDays * DAY_MS)
    )
  })

  test("recent answers outweigh old ones: a later run of correct answers recovers faster", () => {
    const item = { b: 0, format: "input" as const }
    let fixed = prior()
    let moving = prior()
    for (const correct of [false, false, false, true, true, true]) {
      fixed = updatePosterior(fixed, item, correct)
      moving = updatePosterior(drift(moving, DRIFT.learnSd), item, correct)
    }
    expect(mean(moving)).toBeGreaterThan(mean(fixed))
  })
})
