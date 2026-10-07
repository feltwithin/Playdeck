import { describe, expect, it } from "vitest"

import {
  expressionsEquivalent,
  gradeInput,
} from "@/features/math-input/math-equivalence"

describe("expressionsEquivalent", () => {
  it.each([
    ["\\frac{3}{4}", "0.75"],
    ["\\frac{3}{4}", "3/4"],
    ["\\frac{3}{4}", "\\frac{6}{8}"],
    ["\\frac{3}{4}", "x=0.75"],
    ["\\frac{3}{2}", "1\\frac{1}{2}"],
    ["\\sqrt{8}", "2\\sqrt{2}"],
    ["\\pi", "3.14159265358979"],
    ["2x+2", "2(x+1)"],
    ["(x+1)^2", "x^2+2x+1"],
    ["\\frac{1}{2}", "50\\%"],
    ["-3", "−3"],
    ["12", "3\\cdot 4"],
  ])("accepts %s ≡ %s", async (expected, student) => {
    expect(await expressionsEquivalent(expected, student)).toBe(true)
  })

  it.each([
    ["\\frac{3}{4}", "0.7"],
    ["\\frac{1}{3}", "0.33"],
    ["2x+2", "2x+1"],
    ["2x+2", "2y+2"],
    ["x^2", "x^3"],
    ["1", ""],
    ["1", "\\frac{"],
    ["1", "\\sqrt{-1}"],
    ["2", "\\frac{1}{0}"],
  ])("rejects %s vs %s", async (expected, student) => {
    expect(await expressionsEquivalent(expected, student)).toBe(false)
  })

  it("honours an absolute tolerance", async () => {
    expect(await expressionsEquivalent("\\frac{1}{3}", "0.33", 0.01)).toBe(true)
    expect(await expressionsEquivalent("\\frac{1}{3}", "0.3", 0.01)).toBe(false)
  })
})

describe("gradeInput", () => {
  const matrix = {
    answers: [
      {
        kind: "matrix" as const,
        rows: [
          ["1", "0.5"],
          ["0", "-3"],
        ],
      },
    ],
  }

  it("accepts an equivalent matrix", async () => {
    const res = await gradeInput(matrix, {
      kind: "matrix",
      rows: [
        ["1", "\\frac{1}{2}"],
        ["0", "-3"],
      ],
    })
    expect(res).toBe("correct")
  })

  it("rejects a matrix of the wrong size", async () => {
    const res = await gradeInput(matrix, {
      kind: "matrix",
      rows: [
        ["1", "0.5", "0"],
        ["0", "-3", "0"],
      ],
    })
    expect(res).toBe("incorrect")
  })

  it("rejects a matrix with one wrong cell", async () => {
    const res = await gradeInput(matrix, {
      kind: "matrix",
      rows: [
        ["1", "0.5"],
        ["0", "3"],
      ],
    })
    expect(res).toBe("incorrect")
  })

  it("accepts any of several answers", async () => {
    const block = {
      answers: [
        { kind: "expression" as const, latex: "2" },
        { kind: "expression" as const, latex: "-2" },
      ],
    }
    expect(await gradeInput(block, { kind: "expression", latex: "-2" })).toBe(
      "correct"
    )
    expect(await gradeInput(block, { kind: "expression", latex: "4" })).toBe(
      "incorrect"
    )
  })
})
