import { describe, expect, it } from "vitest"

import {
  expectedAnswerLatex,
  fillTemplate,
  isSingleInput,
  parseAnswerSection,
  parseTemplate,
} from "@/features/math-input/answer"
import { gradeInput } from "@/features/math-input/math-equivalence"

describe("parseTemplate", () => {
  it("turns each \\blank into a field and numbers the blanks", () => {
    const parsed = parseTemplate("$\\binom{\\blank{5}}{\\blank{2}} = \\blank{10}$")
    expect(parsed).toEqual({
      ok: true,
      template: "\\binom{\\blank{0}}{\\blank{1}} = \\blank{2}",
      fields: [
        { answers: [{ kind: "expression", latex: "5" }] },
        { answers: [{ kind: "expression", latex: "2" }] },
        { answers: [{ kind: "expression", latex: "10" }] },
      ],
    })
  })

  it("keeps nested braces and splits top-level alternates", () => {
    const parsed = parseTemplate("p = \\blank{\\frac{1}{4}|0.25}")
    expect(parsed.ok && parsed.fields[0].answers).toEqual([
      { kind: "expression", latex: "\\frac{1}{4}" },
      { kind: "expression", latex: "0.25" },
    ])
  })

  it.each([
    ["x = 1", "at least one"],
    ["x = \\blank{1", "never closes"],
    ["\\blank{\\begin{pmatrix}1\\end{pmatrix}}", "can't be a matrix"],
    ["\\blank{}", "Blank 1"],
  ])("rejects %s", (raw, reason) => {
    const parsed = parseTemplate(raw)
    expect(parsed.ok).toBe(false)
    if (!parsed.ok) expect(parsed.reason).toContain(reason)
  })
})

describe("parseAnswerSection with **Template:**", () => {
  it("parses a template with a tolerance and explanation", () => {
    const parsed = parseAnswerSection([
      "**Template:** $P = \\blank{0.5}$",
      "**Tolerance:** 0.01",
      "**Explain:** Half.",
    ])
    expect(parsed).toEqual({
      ok: true,
      section: {
        fields: [{ answers: [{ kind: "expression", latex: "0.5" }] }],
        tolerance: 0.01,
        template: "P = \\blank{0}",
        explanation: "Half.",
      },
    })
  })

  it("rejects a template mixed with answers", () => {
    const parsed = parseAnswerSection(["**Template:** \\blank{1}", "**Answer:** 1"])
    expect(parsed.ok).toBe(false)
  })

  it("is never a single input, even with one blank", () => {
    const parsed = parseAnswerSection(["**Template:** x = \\blank{1}"])
    expect(parsed.ok && isSingleInput(parsed.section)).toBe(false)
  })
})

describe("template display and grading", () => {
  const spec = {
    template: "\\binom{\\blank{0}}{\\blank{1}}",
    fields: [
      { answers: [{ kind: "expression" as const, latex: "5" }] },
      { answers: [{ kind: "expression" as const, latex: "2" }] },
    ],
  }

  it("shows the expected answer boxed inside the formula", () => {
    expect(expectedAnswerLatex(spec)).toBe("\\binom{\\boxed{5}}{\\boxed{2}}")
  })

  it("fills blanks by index", () => {
    expect(fillTemplate("\\blank{1}-\\blank{0}", (i) => `x_${i}`)).toBe("x_1-x_0")
  })

  it("grades each blank in place", async () => {
    const r = (latex: string) => ({ kind: "expression" as const, latex })
    expect(await gradeInput(spec, [r("5"), r("2")])).toBe("correct")
    expect(await gradeInput(spec, [r("2"), r("5")])).toBe("incorrect")
  })
})
