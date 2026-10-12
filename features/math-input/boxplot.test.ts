import { describe, expect, it } from "vitest"

import { parseAnswerSection } from "@/features/math-input/answer"
import {
  boxplotAnswerToLatex,
  decodeBoxplot,
  encodeBoxplot,
  gradeBoxplot,
  parseBoxplotAnswer,
  parseBoxplotSpec,
  snapToAxis,
} from "@/features/math-input/boxplot"

const spec = (() => {
  const r = parseBoxplotSpec("10 to 60 step 1 fences outliers")
  if (!r.ok) throw new Error(r.reason)
  return r.spec
})()

const answer =
  "low=22 q1=25 median=28 q3=31 high=33 lowfence=16 highfence=40 outliers=60"

describe("boxplot spec and answer", () => {
  it("parses the axis line", () => {
    expect(spec).toEqual({ axis: { min: 10, max: 60, step: 1 }, fences: true, outliers: true })
    expect(parseBoxplotSpec("0 to 10 step 3").ok).toBe(false)
    expect(parseBoxplotSpec("5 to 1 step 1").ok).toBe(false)
    expect(parseBoxplotSpec("nonsense").ok).toBe(false)
  })

  it("encodes canonically and round-trips", () => {
    const r = parseBoxplotAnswer(spec, answer)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const v = decodeBoxplot(r.latex)!
    expect(v.q1).toBe(25)
    expect(v.outliers).toEqual([60])
    expect(encodeBoxplot(spec, v)).toBe(r.latex)
    expect(boxplotAnswerToLatex(spec, r.latex)).toContain("outliers } 60")
  })

  it("rejects bad answers", () => {
    expect(parseBoxplotAnswer(spec, answer.replace("q1=25 ", "")).ok).toBe(false)
    expect(parseBoxplotAnswer(spec, answer.replace("q1=25", "q1=29")).ok).toBe(false)
    expect(parseBoxplotAnswer(spec, answer.replace("outliers=60", "outliers=30")).ok).toBe(false)
    expect(parseBoxplotAnswer(spec, answer.replace("q1=25", "q1=25.5")).ok).toBe(false)
    expect(parseBoxplotAnswer(spec, answer.replace("outliers=60", "outliers=99")).ok).toBe(false)
  })

  it("grades parts and the outlier set", () => {
    const r = parseBoxplotAnswer(spec, answer)
    if (!r.ok) throw new Error(r.reason)
    expect(gradeBoxplot(spec, r.latex, r.latex)).toBe(true)
    const shifted = r.latex.replace("median=28", "median=29")
    expect(gradeBoxplot(spec, r.latex, shifted)).toBe(false)
    expect(gradeBoxplot(spec, r.latex, shifted, 1)).toBe(true)
    expect(gradeBoxplot(spec, r.latex, r.latex.replace("outliers=60", "outliers="))).toBe(false)
  })

  it("lets each question set its own scale", () => {
    const wide = parseBoxplotSpec("0 to 1000 step 50 outliers")
    const fine = parseBoxplotSpec("-1 to 2 step 0.25")
    expect(wide.ok && wide.spec.axis).toEqual({ min: 0, max: 1000, step: 50 })
    expect(fine.ok && fine.spec.axis).toEqual({ min: -1, max: 2, step: 0.25 })
    if (!fine.ok) return
    const ok = parseBoxplotAnswer(fine.spec, "low=-0.5 q1=0 median=0.25 q3=0.75 high=1.5")
    expect(ok.ok).toBe(true)
    // 0.3 is not on the 0.25 grid for this question's scale.
    expect(parseBoxplotAnswer(fine.spec, "low=-0.5 q1=0 median=0.3 q3=0.75 high=1.5").ok).toBe(false)
    expect(snapToAxis(fine.spec.axis, 0.4)).toBe(0.5)
  })

  it("snaps to the axis", () => {
    expect(snapToAxis(spec.axis, 24.4)).toBe(24)
    expect(snapToAxis(spec.axis, -5)).toBe(10)
    expect(snapToAxis(spec.axis, 99)).toBe(60)
  })

  it("is read by the answer-section parser", () => {
    const lines = [
      "**Boxplot:** 10 to 60 step 1 fences outliers",
      `**Answer:** ${answer}`,
      "**Explain:** Because.",
    ]
    const r = parseAnswerSection(lines)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.section.boxplot).toEqual(spec)
    expect(r.section.fields).toHaveLength(1)
    const bad = parseAnswerSection(["**Boxplot:** 10 to 60 step 1",`**Answer:** ${answer}`])
    expect(bad.ok).toBe(false)
  })
})
