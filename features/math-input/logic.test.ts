import { describe, expect, it } from "vitest"

import { expectedAnswerLatex, parseAnswerSection } from "@/features/math-input/answer"
import {
  checkLoops,
  encodeLogicLoops,
  encodeLogicTable,
  encodeLogicTyped,
  gradeLogic,
  kmapGrid,
  loopCube,
  minimalCover,
  minimalLatex,
  minimalLoops,
  parseLogicExpression,
  parseLogicFunction,
  parseLogicSpec,
  truthTable,
  type LogicSpec,
} from "@/features/math-input/logic"
import { gradeInput } from "@/features/math-input/math-equivalence"

const ABCD = ["A", "B", "C", "D"]

const table = (vars: string[], raw: string) => {
  const r = parseLogicFunction(vars, raw)
  if (!r.ok) throw new Error(r.reason)
  return r.value
}
const expr = (vars: string[], raw: string) => {
  const r = parseLogicExpression(vars, raw)
  if (!r.ok) throw new Error(r.reason)
  return truthTable(vars, r.value)
}
const section = (lines: string) => {
  const r = parseAnswerSection(lines.split("\n"))
  if (!r.ok) throw new Error(r.reason)
  return r.section
}
const r = (latex: string) => ({ kind: "expression" as const, latex })

describe("logic expressions", () => {
  it("reads primes, overlines, juxtaposition and precedence", () => {
    const xyz = ["x", "y", "z"]
    expect(expr(xyz, "x(y+z)")).toBe(expr(xyz, "xy + xz"))
    expect(expr(xyz, "x'y")).toBe(expr(xyz, "\\overline{x} y"))
    expect(expr(xyz, "(x+y)'")).toBe(expr(xyz, "x'y'"))
    expect(expr(xyz, "\\overline{x + y}")).toBe(expr(xyz, "x'y'"))
    expect(expr(xyz, "x + y z")).toBe(expr(xyz, "x + (yz)"))
    expect(expr(xyz, "x \\oplus y")).toBe(expr(xyz, "xy' + x'y"))
    expect(expr(xyz, "x \\cdot y")).toBe(expr(xyz, "xy"))
    expect(expr(xyz, "x^{\\prime}")).toBe(expr(xyz, "x'"))
    expect(expr(xyz, "x+1")).toBe("11111111")
  })

  it("rejects unknown variables and broken input", () => {
    expect(parseLogicExpression(["A", "B"], "A + C").ok).toBe(false)
    expect(parseLogicExpression(["A", "B"], "(A + B").ok).toBe(false)
    expect(parseLogicExpression(["A", "B"], "A +").ok).toBe(false)
    expect(parseLogicExpression(["A", "B"], "").ok).toBe(false)
  })

  it("parses minterm and maxterm lists", () => {
    expect(table(["x", "y", "z"], "m(1,4,5,6,7)")).toBe("01001111")
    expect(table(["x", "y", "z"], "\\prod M(0,2,3)")).toBe("01001111")
    expect(table(["A", "B"], "\\sum m(1) + \\sum d(2)")).toBe("01x0")
    expect(parseLogicFunction(["A", "B"], "m(4)").ok).toBe(false)
    expect(parseLogicFunction(["A", "B"], "m(1) d(1)").ok).toBe(false)
  })
})

describe("minimisation", () => {
  it("finds the slides' minimal forms", () => {
    // Lec 5 pp.22-24
    expect(minimalLatex(["w", "x", "y", "z"], table(["w", "x", "y", "z"], "m(4,5,10,11,14,15)"), "sop")).toBe(
      "w'xy' + wy"
    )
    // Midterm 2023 A2 Q2a
    const t = table(ABCD, "m(3,7,11,12,13,14,15)")
    expect(minimalCover(4, [3, 7, 11, 12, 13, 14, 15], [])).toMatchObject({ terms: 2, literals: 4 })
    expect(gradeLogic({ mode: "expr", vars: ABCD, minimal: "sop" }, encodeLogicTable(t), encodeLogicTyped("CD + AB"))).toBe(true)
    // Lec 5 pp.43-44: don't cares
    expect(minimalLatex(ABCD, table(ABCD, "m(2,8,10,15) d(0,1,3,7)"), "sop")).toBe("B'D' + BCD")
    expect(minimalLoops(4, table(ABCD, "m(2,8,10,15) d(0,1,3,7)"), "sop")).toEqual([[0, 2, 8, 10], [7, 15]])
    // Lec 5 pp.38-39: POS
    expect(minimalCover(4, [4, 6, 12, 13, 14, 15], [])).toMatchObject({ terms: 2, literals: 4 })
  })

  it("handles constants", () => {
    expect(minimalLatex(["A", "B"], "0000", "sop")).toBe("0")
    expect(minimalLatex(["A", "B"], "1111", "sop")).toBe("1")
    expect(gradeLogic({ mode: "expr", vars: ["A", "B"], minimal: "sop" }, encodeLogicTable("1111"), encodeLogicTyped("1"))).toBe(true)
  })
})

describe("grading typed expressions", () => {
  const spec: LogicSpec = { mode: "expr", vars: ABCD, minimal: "sop" }
  const want = encodeLogicTable(table(ABCD, "m(3,7,11,12,13,14,15)"))

  it("wants an equal function", () => {
    expect(gradeLogic({ mode: "expr", vars: ABCD }, want, encodeLogicTyped("AB + CD + ABCD"))).toBe(true)
    expect(gradeLogic({ mode: "expr", vars: ABCD }, want, encodeLogicTyped("AB + C"))).toBe(false)
  })

  it("wants a minimal SOP when asked", () => {
    expect(gradeLogic(spec, want, encodeLogicTyped("AB + CD + ABCD"))).toBe(false)
    expect(gradeLogic(spec, want, encodeLogicTyped("(A+C)(A+D)(B+C)(B+D)"))).toBe(false)
  })

  it("wants a minimal POS when asked", () => {
    const pos: LogicSpec = { mode: "expr", vars: ABCD, minimal: "pos" }
    const f = encodeLogicTable(table(ABCD, "m(0,1,2,3,5,7,8,9,10,11)"))
    expect(gradeLogic(pos, f, encodeLogicTyped("(B'+D)(A'+B')"))).toBe(true)
    expect(gradeLogic(pos, f, encodeLogicTyped("B' + A'D"))).toBe(false)
  })

  it("lets don't cares go either way", () => {
    const f = encodeLogicTable(table(ABCD, "m(2,8,10,15) d(0,1,3,7)"))
    expect(gradeLogic(spec, f, encodeLogicTyped("B'D' + BCD"))).toBe(true)
    expect(gradeLogic(spec, f, encodeLogicTyped("B'D' + CD"))).toBe(false)
  })
})

describe("K-maps", () => {
  it("lays out a 4-variable map with AB across the top by default", () => {
    const { grid, colLabels } = kmapGrid({ mode: "kmap", vars: ABCD })
    expect(colLabels).toEqual(["00", "01", "11", "10"])
    expect(grid[0]).toEqual([0, 4, 12, 8])
    expect(grid[3]).toEqual([2, 6, 14, 10])
  })

  it("follows rows= and cols=", () => {
    const { grid } = kmapGrid({ mode: "kmap", vars: ["w", "x", "y", "z"], rows: ["w", "x"], cols: ["y", "z"] })
    expect(grid[0]).toEqual([0, 1, 3, 2])
    expect(grid[2]).toEqual([12, 13, 15, 14])
  })

  it("lays out a 3-variable map as a by bc", () => {
    expect(kmapGrid({ mode: "kmap", vars: ["a", "b", "c"] }).grid).toEqual([
      [0, 1, 3, 2],
      [4, 5, 7, 6],
    ])
  })

  it("recognises rectangles, including the wrap and the corners", () => {
    expect(loopCube(4, [0, 2, 8, 10])).toBe("-0-0")
    expect(loopCube(4, [4, 5])).toBe("010-")
    expect(loopCube(4, [0, 1, 3])).toBeNull()
    expect(loopCube(4, [0, 5])).toBeNull()
  })

  it("checks loops as a minimal cover", () => {
    const spec: LogicSpec = { mode: "group", vars: ABCD, minimal: "sop" }
    const t = table(ABCD, "m(2,8,10,15) d(0,1,3,7)")
    expect(checkLoops(spec, t, [[0, 2, 8, 10], [7, 15]]).ok).toBe(true)
    expect(checkLoops(spec, t, [[0, 2, 8, 10]])).toEqual({ ok: false, reason: "Cell m15 isn't in any loop." })
    expect(checkLoops(spec, t, [[2, 10], [8, 10], [7, 15]]).ok).toBe(false)
    expect(checkLoops(spec, t, [[0, 2, 8, 10], [15]])).toEqual({ ok: false, reason: "Some loop could be bigger." })
    expect(checkLoops(spec, t, [[0, 2, 8, 10], [14, 15]]).ok).toBe(false)
  })

  it("loops the 0s for POS", () => {
    const spec: LogicSpec = { mode: "group", vars: ABCD, minimal: "pos" }
    const t = table(ABCD, "m(0,1,2,3,5,7,8,9,10,11)")
    expect(checkLoops(spec, t, [[4, 6, 12, 14], [12, 13, 14, 15]]).ok).toBe(true)
    expect(gradeLogic(spec, encodeLogicTable(t), encodeLogicLoops([[4, 6, 12, 14], [12, 13, 14, 15]]))).toBe(true)
  })
})

describe("spec lines", () => {
  it("parses each marker", () => {
    expect(parseLogicSpec("Logic", "A, B, C minimal sop")).toEqual({
      ok: true,
      value: { mode: "expr", vars: ["A", "B", "C"], minimal: "sop" },
    })
    expect(parseLogicSpec("TruthTable", "x, y, z -> A, B, C")).toEqual({
      ok: true,
      value: { mode: "table", vars: ["x", "y", "z"], outputs: ["A", "B", "C"] },
    })
    expect(parseLogicSpec("KMap", "w, x, y, z rows=wx cols=yz dontcare")).toEqual({
      ok: true,
      value: { mode: "kmap", vars: ["w", "x", "y", "z"], dontcare: true, rows: ["w", "x"], cols: ["y", "z"] },
    })
    expect(parseLogicSpec("KMap", "A, B, C, D group pos")).toMatchObject({ ok: true, value: { mode: "group", minimal: "pos" } })
  })

  it("rejects bad lines", () => {
    expect(parseLogicSpec("Logic", "A").ok).toBe(false)
    expect(parseLogicSpec("Logic", "A, B minimal").ok).toBe(false)
    expect(parseLogicSpec("KMap", "A, B, C, D rows=AB").ok).toBe(false)
    expect(parseLogicSpec("KMap", "A, B, C, D, E").ok).toBe(false)
  })
})

describe("answer sections", () => {
  it("grades a typed expression end to end", async () => {
    const spec = section("**Logic:** A, B, C, D minimal sop\n**Answer:** AB + CD\n**Explain:** Two quads.")
    expect(expectedAnswerLatex(spec)).toBe("F = AB + CD")
    expect(await gradeInput(spec, [r(encodeLogicTyped("CD+AB"))])).toBe("correct")
    expect(await gradeInput(spec, [r(encodeLogicTyped("ABC + ABD' + CD"))])).toBe("incorrect")
  })

  it("refuses a non-minimal key", () => {
    expect(parseAnswerSection(["**Logic:** A, B minimal sop", "**Answer:** AB + AB'", "**Explain:** x"]).ok).toBe(false)
  })

  it("grades a truth table with several outputs", async () => {
    // Midterm 2023 Q3: +2 for 0-3, -3 for 4-7.
    const spec = section(
      [
        "**TruthTable:** x, y, z -> A, B, C",
        "**Answer:** A = m(2,3,7)",
        "**Answer:** B = m(0,1,5,6)",
        "**Answer:** C = m(1,3,4,6)",
        "**Explain:** Add 2, or take 3 away.",
      ].join("\n")
    )
    expect(spec.fields).toHaveLength(3)
    const ok = ["00110001", "11000110", "01011010"].map((t) => r(encodeLogicTable(t)))
    expect(await gradeInput(spec, ok)).toBe("correct")
    expect(await gradeInput(spec, [ok[0], ok[1], r(encodeLogicTable("01011011"))])).toBe("incorrect")
    expect(expectedAnswerLatex(spec)).toContain("\\begin{array}")
  })

  it("grades a K-map fill and needs dontcare for X", async () => {
    const spec = section("**KMap:** A, B, C, D dontcare\n**Answer:** m(2,8,10,15) d(0,1,3,7)\n**Explain:** Plot.")
    expect(await gradeInput(spec, [r(encodeLogicTable(table(ABCD, "m(2,8,10,15) d(0,1,3,7)")))])).toBe("correct")
    expect(await gradeInput(spec, [r(encodeLogicTable(table(ABCD, "m(2,8,10,15)")))])).toBe("incorrect")
    expect(parseAnswerSection(["**KMap:** A, B, C, D", "**Answer:** m(2) d(0)", "**Explain:** x"]).ok).toBe(false)
  })

  it("grades K-map loops", async () => {
    const spec = section("**KMap:** A, B, C, D group\n**Answer:** m(2,8,10,15) d(0,1,3,7)\n**Explain:** Corners and a pair.")
    expect(expectedAnswerLatex(spec)).toBe("F = B'D' + BCD")
    expect(await gradeInput(spec, [r(encodeLogicLoops([[0, 2, 8, 10], [7, 15]]))])).toBe("correct")
    expect(await gradeInput(spec, [r(encodeLogicLoops([[0, 2, 8, 10], [15]]))])).toBe("incorrect")
  })
})
