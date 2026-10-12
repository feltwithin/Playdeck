import { describe, expect, it } from "vitest"

import { parseAnswerSection } from "@/features/math-input/answer"
import { gradeInput } from "@/features/math-input/math-equivalence"
import { parseTreeSpec, spanMiddle, treeDepths, treeLayout, treeToLatex } from "@/features/math-input/tree"

const body = [
  "- 0.3 => A",
  "  - \\blank{0.02} => A \\cap D = \\blank{0.006}",
  "  - 0.98 => A \\cap D'",
  "- \\blank{0.7} => B",
  "  - 0.05 => B \\cap D",
].join("\n")

describe("tree spec", () => {
  it("builds nodes with parents from the indentation", () => {
    const r = parseTreeSpec(body)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.nodes.map((n) => n.parent)).toEqual([-1, 0, 0, -1, 3])
    expect(r.nodes[1]).toEqual({ parent: 0, edge: "\\blank{0.02}", node: "A \\cap D = \\blank{0.006}" })
    expect(treeDepths({ nodes: r.nodes })).toEqual([0, 1, 1, 0, 1])
  })

  it("reads a first non-branch line as the root label", () => {
    const r = parseTreeSpec(`\\text{Unit}\n${body}`)
    expect(r.ok && r.root).toBe("\\text{Unit}")
    expect(r.ok && r.nodes).toHaveLength(5)
    expect(parseTreeSpec(body).ok && "root" in parseTreeSpec(body)).toBe(false)
    expect(parseTreeSpec(`\\blank{1}\n${body}`).ok).toBe(false)
  })

  it("allows an empty node label", () => {
    const r = parseTreeSpec("- 0.5 =>")
    expect(r.ok && r.nodes[0].node).toBe("")
  })

  it("rejects bad shapes", () => {
    expect(parseTreeSpec("").ok).toBe(false)
    expect(parseTreeSpec("0.3 => A").ok).toBe(false)
    expect(parseTreeSpec("- 0.3 => A\n   - 0.1 => B").ok).toBe(false)
    expect(parseTreeSpec("- 0.3 => A\n      - 0.1 => B").ok).toBe(false)
    expect(parseTreeSpec("- => A").ok).toBe(false)
  })
})

describe("treeLayout", () => {
  it("gives each leaf a row and centres parents over their leaves", () => {
    const r = parseTreeSpec(body)
    if (!r.ok) throw new Error(r.reason)
    const l = treeLayout({ nodes: r.nodes })
    expect(l.rows).toBe(3)
    expect(l.levels).toBe(2)
    expect(l.rootChildren).toEqual([0, 3])
    expect(l.children[0]).toEqual([1, 2])
    expect(l.spans).toEqual([
      [0, 1],
      [0, 0],
      [1, 1],
      [2, 2],
      [2, 2],
    ])
    expect(spanMiddle(l.spans[0])).toBe(1)
    expect(spanMiddle(l.spans[3])).toBe(2.5)
  })

  it("treats a branch that stops early as a leaf", () => {
    const r = parseTreeSpec(["- a => X", "  - b => XY", "- c => Z"].join("\n"))
    if (!r.ok) throw new Error(r.reason)
    expect(treeLayout({ nodes: r.nodes }).spans).toEqual([
      [0, 0],
      [0, 0],
      [1, 1],
    ])
  })
})

describe("**Tree:** in an answer section", () => {
  const lines = ["**Tree:**", ...body.split("\n"), "**Explain:** x"]

  it("numbers the blanks in reading order and makes them fields", () => {
    const r = parseAnswerSection(lines)
    expect(r.ok).toBe(true)
    if (!r.ok) return
    const tree = r.section.tree!
    expect(tree.nodes[1].edge).toBe("\\blank{0}")
    expect(tree.nodes[1].node).toBe("A \\cap D = \\blank{1}")
    expect(tree.nodes[3].edge).toBe("\\blank{2}")
    expect(r.section.fields).toHaveLength(3)
  })

  it("grades the blanks in place", async () => {
    const r = parseAnswerSection(lines)
    if (!r.ok) throw new Error(r.reason)
    const e = (latex: string) => ({ kind: "expression" as const, latex })
    expect(await gradeInput(r.section, ["0.02", "0.006", "0.7"].map(e))).toBe("correct")
    expect(await gradeInput(r.section, ["\\frac{1}{50}", "6\\cdot10^{-3}", "\\frac{7}{10}"].map(e))).toBe("correct")
    expect(await gradeInput(r.section, ["0.02", "0.006", "0.07"].map(e))).toBe("incorrect")
  })

  it("rejects a tree without blanks or mixed with answers", () => {
    expect(parseAnswerSection(["**Tree:**", "- 0.3 => A", "**Explain:** x"]).ok).toBe(false)
    expect(parseAnswerSection([...lines.slice(0, -1), "**Answer:** 1", "**Explain:** x"]).ok).toBe(false)
  })

  it("renders an outline for the answer", () => {
    const r = parseAnswerSection(lines)
    if (!r.ok) throw new Error(r.reason)
    const out = treeToLatex(r.section.tree!, (label) => label.replace(/\\blank\{\d+\}/g, "?"))
    expect(out).toContain("\\begin{array}{l}")
    expect(out).toContain("\\quad ?\\ \\to\\ A \\cap D = ?")
  })
})
