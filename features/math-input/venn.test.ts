import { describe, expect, it } from "vitest"

import { parseAnswerSection } from "@/features/math-input/answer"
import {
  decodeVenn,
  encodeVenn,
  evaluateVennExpression,
  gradeVenn,
  parseVennAnswer,
  parseVennSpec,
  vennAnswerToLatex,
  vennLayout,
  vennRegionAt,
  vennRegions,
} from "@/features/math-input/venn"

const two = { sets: ["A", "B"] }
const three = { sets: ["A", "B", "C"] }

const regions = (spec: { sets: string[] }, expr: string) => {
  const r = evaluateVennExpression(spec, expr)
  if (!r.ok) throw new Error(r.reason)
  return r.regions.sort()
}

describe("venn spec", () => {
  it("parses two or three sets", () => {
    expect(parseVennSpec("A, B")).toEqual({ ok: true, spec: two })
    expect(parseVennSpec("A B C")).toEqual({ ok: true, spec: three })
  })

  it("rejects bad lists", () => {
    expect(parseVennSpec("A").ok).toBe(false)
    expect(parseVennSpec("A, B, C, D").ok).toBe(false)
    expect(parseVennSpec("A, A").ok).toBe(false)
    expect(parseVennSpec("a, b").ok).toBe(false)
  })

  it("lists every region", () => {
    expect(vennRegions(two).sort()).toEqual(["00", "01", "10", "11"])
    expect(vennRegions(three)).toHaveLength(8)
  })
})

describe("set expressions", () => {
  it("evaluates the basic operations", () => {
    expect(regions(two, "A")).toEqual(["10", "11"])
    expect(regions(two, "A \\cap B")).toEqual(["11"])
    expect(regions(two, "A \\cup B")).toEqual(["01", "10", "11"])
    expect(regions(two, "A \\cap B'")).toEqual(["10"])
    expect(regions(two, "(A \\cup B)'")).toEqual(["00"])
    expect(regions(two, "A \\setminus B")).toEqual(["10"])
  })

  it("accepts the ASCII and unicode spellings", () => {
    expect(regions(two, "A & ~B")).toEqual(["10"])
    expect(regions(two, "A | B")).toEqual(regions(two, "A \\cup B"))
    expect(regions(two, "A′ ∩ B")).toEqual(["01"])
    expect(regions(two, "A^c \\cap B")).toEqual(["01"])
    expect(regions(two, "A^{\\prime} \\cap B")).toEqual(["01"])
    expect(regions(two, "$A - B$")).toEqual(["10"])
  })

  it("binds intersection tighter than union", () => {
    expect(regions(three, "A \\cup B \\cap C")).toEqual(regions(three, "A \\cup (B \\cap C)"))
    expect(regions(three, "A \\cup B \\cap C")).not.toEqual(regions(three, "(A \\cup B) \\cap C"))
  })

  it("obeys De Morgan", () => {
    expect(regions(three, "(A \\cap B)'")).toEqual(regions(three, "A' \\cup B'"))
    expect(regions(three, "(A \\cup B \\cup C)'")).toEqual(["000"])
  })

  it("rejects unreadable expressions", () => {
    expect(evaluateVennExpression(two, "A \\cap C").ok).toBe(false)
    expect(evaluateVennExpression(two, "A \\cap").ok).toBe(false)
    expect(evaluateVennExpression(two, "(A \\cap B").ok).toBe(false)
    expect(evaluateVennExpression(two, "A B").ok).toBe(false)
    expect(evaluateVennExpression(two, "A ? B").ok).toBe(false)
  })
})

describe("venn answer", () => {
  it("round-trips sorted regions", () => {
    const r = parseVennAnswer(two, "A \\cup B")
    expect(r).toEqual({ ok: true, latex: "venn:01,10,11" })
    expect(decodeVenn("venn:01,10,11")).toEqual(["01", "10", "11"])
    expect(encodeVenn(["11", "01", "11"])).toBe("venn:01,11")
  })

  it("rejects an empty set", () => {
    expect(parseVennAnswer(two, "A \\cap A'").ok).toBe(false)
  })

  it("grades by exact region set", () => {
    expect(gradeVenn("venn:01,10", "venn:10,01")).toBe(true)
    expect(gradeVenn("venn:01,10", "venn:01")).toBe(false)
    expect(gradeVenn("venn:01,10", "venn:01,10,11")).toBe(false)
  })

  it("names the shaded regions", () => {
    expect(vennAnswerToLatex(two, "venn:10")).toBe("\\text{Shaded: }A\\cap B'")
    expect(vennAnswerToLatex(two, "venn:00")).toBe("\\text{Shaded: }(A\\cup B)'")
  })
})

describe("vennRegionAt", () => {
  it("finds the region under a point", () => {
    expect(vennRegionAt(two, 200, 115)).toBe("11")
    expect(vennRegionAt(two, 100, 115)).toBe("10")
    expect(vennRegionAt(two, 300, 115)).toBe("01")
    expect(vennRegionAt(two, 10, 10)).toBe("00")
  })

  it("reaches every region of a three-set diagram with room to tap it", () => {
    const three = { sets: ["A", "B", "C"] }
    const { w, h } = vennLayout(three)
    const area = new Map<string, number>()
    for (let x = 0; x < w; x += 2) {
      for (let y = 0; y < h; y += 2) {
        const id = vennRegionAt(three, x, y)
        area.set(id, (area.get(id) ?? 0) + 4)
      }
    }
    expect([...area.keys()].sort()).toEqual([...vennRegions(three)].sort())
    // The smallest region is still bigger than a 30×30 fingertip.
    expect(Math.min(...area.values())).toBeGreaterThan(900)
  })
})

describe("**Venn:** in an answer section", () => {
  it("parses into one field holding the encoding", () => {
    const r = parseAnswerSection(["**Venn:** A, B", "**Answer:** A \\cap B'", "**Explain:** x"])
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.section.venn).toEqual(two)
    expect(r.section.fields).toEqual([{ answers: [{ kind: "expression", latex: "venn:10" }] }])
  })

  it("rejects a missing or extra answer and mixing with other widgets", () => {
    expect(parseAnswerSection(["**Venn:** A, B", "**Explain:** x"]).ok).toBe(false)
    expect(
      parseAnswerSection(["**Venn:** A, B", "**Answer:** A", "**Answer:** B", "**Explain:** x"]).ok
    ).toBe(false)
    expect(
      parseAnswerSection(["**Venn:** A, B", "**Plot:** x 0 to 1 step 1; y 0 to 1 step 1", "**Answer:** A", "**Explain:** x"]).ok
    ).toBe(false)
  })
})
