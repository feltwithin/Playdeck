import { describe, expect, test } from "vitest"

import {
  discreteNormal,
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
import { updatePosterior } from "./update"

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
