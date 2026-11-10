import { describe, expect, it } from "vitest"

import { fieldsToLatex, labelToLatex } from "@/features/math-input/answer"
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
    ["5\\ln 2\\cdot 2^x-3e^x+2x", "5\\ln\\left(2\\right)2^x-3e^x+2x"],
    ["\\cos(x)\\ln(x)", "\\cos x\\ln x"],
    ["\\sin(x)\\cos(x)\\ln(x)", "\\sin x\\cos x\\ln x"],
    ["\\sin^2(x)\\cos(x)", "\\sin^2x\\cos x"],
    ["\\sec(x)\\tan(x)", "\\sec x\\tan x"],
    ["2\\sin(x)\\sqrt{x}", "2\\sin x\\sqrt{x}"],
    ["9+k", "k+9"],
    ["\\frac{k(k+9)}{2}", "\\frac{\\left.k\\left(9+k\\right.\\right)}{2}"],
    ["\\frac{\\sin x}{x^2+1}", "\\frac{\\sin\\left(x\\right)}{^{x^2+1}}"],
  ])("accepts %s ≡ %s", async (expected, student) => {
    expect(await expressionsEquivalent(expected, student)).toBe(true)
  })

  it.each([
    ["\\frac{3}{4}", "0.7"],
    ["\\frac{1}{3}", "0.33"],
    ["2x+2", "2x+1"],
    ["2x+2", "2y+2"],
    ["\\cos(x\\ln x)", "\\cos x\\ln x"],
    ["x^2", "x^3"],
    ["1", ""],
    ["1", "\\frac{"],
    ["1", "\\sqrt{-1}"],
    ["2", "\\frac{1}{0}"],
    ["k(k+9)", "k\\left(9+k"],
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
    fields: [
      {
        answers: [
          {
            kind: "matrix" as const,
            rows: [
              ["1", "0.5"],
              ["0", "-3"],
            ],
          },
        ],
      },
    ],
  }

  it("accepts an equivalent matrix", async () => {
    const res = await gradeInput(matrix, [
      {
        kind: "matrix",
        rows: [
          ["1", "\\frac{1}{2}"],
          ["0", "-3"],
        ],
      },
    ])
    expect(res).toBe("correct")
  })

  it("rejects a matrix of the wrong size", async () => {
    const res = await gradeInput(matrix, [
      {
        kind: "matrix",
        rows: [
          ["1", "0.5", "0"],
          ["0", "-3", "0"],
        ],
      },
    ])
    expect(res).toBe("incorrect")
  })

  it("rejects a matrix with one wrong cell", async () => {
    const res = await gradeInput(matrix, [
      {
        kind: "matrix",
        rows: [
          ["1", "0.5"],
          ["0", "3"],
        ],
      },
    ])
    expect(res).toBe("incorrect")
  })

  it("accepts any of several answers", async () => {
    const block = {
      fields: [
        {
          answers: [
            { kind: "expression" as const, latex: "2" },
            { kind: "expression" as const, latex: "-2" },
          ],
        },
      ],
    }
    expect(await gradeInput(block, [expr("-2")])).toBe("correct")
    expect(await gradeInput(block, [expr("4")])).toBe("incorrect")
  })

  const twoValues = (anyOrder: boolean) => ({
    fields: [
      { label: "$k =$", answers: [expr("4")] },
      { label: "$k =$", answers: [expr("6")] },
    ],
    ...(anyOrder ? { anyOrder } : {}),
  })

  it("grades several inputs in place", async () => {
    const spec = twoValues(false)
    expect(await gradeInput(spec, [expr("4"), expr("12/2")])).toBe("correct")
    expect(await gradeInput(spec, [expr("6"), expr("4")])).toBe("incorrect")
  })

  it("grades several inputs in any order, each used once", async () => {
    const spec = twoValues(true)
    expect(await gradeInput(spec, [expr("6"), expr("4")])).toBe("correct")
    expect(await gradeInput(spec, [expr("4"), expr("6")])).toBe("correct")
    expect(await gradeInput(spec, [expr("4"), expr("4")])).toBe("incorrect")
  })

  it("rejects the wrong number of responses", async () => {
    expect(await gradeInput(twoValues(true), [expr("4")])).toBe("incorrect")
  })
})

describe("fieldsToLatex", () => {
  it("labels each field and sorts any-order responses", () => {
    const spec = {
      fields: [
        { label: "$k =$", answers: [expr("4")] },
        { label: "$k =$", answers: [expr("6")] },
      ],
      anyOrder: true,
    }
    expect(fieldsToLatex(spec, [expr("6"), expr("4")])).toBe(
      "k = 4,\\quad k = 6"
    )
  })

  it("keeps a single unlabeled answer as-is", () => {
    expect(
      fieldsToLatex({ fields: [{ answers: [expr("4")] }] }, [expr("4")])
    ).toBe("4")
  })

  it("wraps label text outside math", () => {
    expect(labelToLatex("Smaller root, $x_1 =$")).toBe(
      "\\text{Smaller root,} x_1 ="
    )
  })
})

function expr(latex: string) {
  return { kind: "expression" as const, latex }
}
