import { describe, expect, it } from "vitest"

import { parseAnswerSection } from "@/features/math-input/answer"
import {
  decodePlot,
  encodePlot,
  gradePlot,
  parsePlotAnswer,
  parsePlotSpec,
  plotAnswerToLatex,
  snapPlotAxis,
} from "@/features/math-input/plot"

const line = 'x 0 to 10 step 1 "Hours"; y 0 to 80 step 2 "Score"; given (1,12) (2,18)'
const spec = (() => {
  const r = parsePlotSpec(line)
  if (!r.ok) throw new Error(r.reason)
  return r.spec
})()

describe("plot spec and answer", () => {
  it("parses axes, labels and given points", () => {
    expect(spec.x).toEqual({ min: 0, max: 10, step: 1, label: "Hours" })
    expect(spec.y.max).toBe(80)
    expect(spec.given).toEqual([[1, 12], [2, 18]])
  })

  it("rejects bad specs", () => {
    expect(parsePlotSpec("x 0 to 10 step 3; y 0 to 10 step 1").ok).toBe(false)
    expect(parsePlotSpec("x 0 to 10 step 1").ok).toBe(false)
    expect(parsePlotSpec("x 0 to 10 step 1; y 0 to 10 step 1; given (11,2)").ok).toBe(false)
    expect(parsePlotSpec("x 0 to 10 step 1; y 0 to 10 step 1; given (1.5,2)").ok).toBe(false)
  })

  it("round-trips an answer, sorted", () => {
    const r = parsePlotAnswer(spec, "(9,60) (7,50)")
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.latex).toBe("plot:7,50;9,60")
    expect(decodePlot(r.latex)).toEqual([[7, 50], [9, 60]])
    expect(encodePlot(decodePlot(r.latex)!)).toBe(r.latex)
    expect(plotAnswerToLatex(r.latex)).toBe("(7, 50),\\ (9, 60)")
  })

  it("rejects answers off the grid, outside it, or repeating a given point", () => {
    expect(parsePlotAnswer(spec, "(7,51)").ok).toBe(false)
    expect(parsePlotAnswer(spec, "(11,50)").ok).toBe(false)
    expect(parsePlotAnswer(spec, "(1,12)").ok).toBe(false)
    expect(parsePlotAnswer(spec, "(7,50) (7,50)").ok).toBe(false)
    expect(parsePlotAnswer(spec, "").ok).toBe(false)
  })

  it("grades the set of added points", () => {
    expect(gradePlot("plot:7,50;9,60", "plot:9,60;7,50")).toBe(true)
    expect(gradePlot("plot:7,50;9,60", "plot:7,50;9,70")).toBe(false)
    expect(gradePlot("plot:7,50;9,60", "plot:7,50")).toBe(false)
    expect(gradePlot("plot:7,50", "plot:7,60", 10)).toBe(true)
  })

  it("snaps to the grid", () => {
    expect(snapPlotAxis(spec.y, 44.9)).toBe(44)
    expect(snapPlotAxis(spec.x, -3)).toBe(0)
    expect(snapPlotAxis(spec.x, 99)).toBe(10)
  })

  it("is read by the answer-section parser", () => {
    const r = parseAnswerSection([`**Plot:** ${line}`, "**Answer:** (7,50) (9,60)", "**Explain:** Because."])
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.section.plot).toEqual(spec)
    expect(r.section.fields).toHaveLength(1)
    expect(parseAnswerSection([`**Plot:** ${line}`, "**Answer:** (7,51)"]).ok).toBe(false)
  })
})

describe("steps flag", () => {
  it("parses a bare steps piece", () => {
    const r = parsePlotSpec("x 0 to 4 step 1; y 0 to 1 step 0.1; steps; given (0,0.1)")
    expect(r.ok && r.spec.steps).toBe(true)
    expect(parsePlotSpec("x 0 to 4 step 1; y 0 to 1 step 0.1").ok && true).toBe(true)
  })
})
