import { describe, expect, it } from "vitest"
import { EditorState } from "@codemirror/state"

import {
  findBadgeLineNumber,
  getSlideRanges,
} from "@/features/decks/codemirror-ia-theme"

function badgeLines(docText: string): number[] {
  const state = EditorState.create({ doc: docText })
  const doc = state.doc
  return getSlideRanges(docText).map((r) =>
    findBadgeLineNumber(doc, r.from, r.to),
  )
}

function lineTexts(docText: string, lines: number[]): (string | undefined)[] {
  const split = docText.replace(/\r\n/g, "\n").split("\n")
  return lines.map((n) => split[n - 1])
}

describe("slide gutter badge lines", () => {
  it("badges screenshot doc on title lines 1,4,8", () => {
    const md =
      "### Hello\nThis is quite nice.\n---\n# Why is it not formatted at all?\n\nheh!\n---\nThis feels cool.\nhello\n"
    expect(badgeLines(md)).toEqual([1, 4, 8])
    expect(lineTexts(md, badgeLines(md))).toEqual([
      "### Hello",
      "# Why is it not formatted at all?",
      "This feels cool.",
    ])
  })

  it("skips blank line after separator (canonical \\n---\\n\\n)", () => {
    const md = "# One\n\nalpha\n\n---\n\n# Two\n\nbeta\n"
    const lines = badgeLines(md)
    expect(lines).toEqual([1, 7])
    expect(lineTexts(md, lines)).toEqual(["# One", "# Two"])
  })

  it("badges without blank lines around separator", () => {
    const md = "# One\n\nalpha\n---\n# Two\n\nbeta\n"
    expect(badgeLines(md)).toEqual([1, 5])
  })

  it("falls back to start line for empty slide instead of disappearing", () => {
    const md = "a\n---\n\n"
    const ranges = getSlideRanges(md)
    expect(ranges.length).toBeGreaterThanOrEqual(1)
    expect(badgeLines(md).length).toBe(ranges.length)
  })

  it("returns no badges for empty doc", () => {
    expect(getSlideRanges("   \n  \n")).toEqual([])
  })
})
