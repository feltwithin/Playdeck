import { describe, expect, it } from "vitest"

import {
  findBadgeLineNumber,
  findSlideIndexForOffset,
  getSlideBadgeLines,
  getSlideRanges,
} from "@/features/decks/slide-marker-utils"

function badgeLines(docText: string): number[] {
  return getSlideRanges(docText).map((r) =>
    findBadgeLineNumber(docText, r.from, r.to),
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

describe("findSlideIndexForOffset", () => {
  it("maps offsets to slide indexes", () => {
    const md = "# One\n\nalpha\n\n---\n\n# Two\n\nbeta\n"
    const ranges = getSlideRanges(md)
    expect(ranges.length).toBe(2)
    expect(findSlideIndexForOffset(ranges, 0)).toBe(0)
    expect(findSlideIndexForOffset(ranges, ranges[0]!.to)).toBe(0)
    expect(findSlideIndexForOffset(ranges, ranges[1]!.from)).toBe(1)
    expect(findSlideIndexForOffset(ranges, Number.MAX_SAFE_INTEGER)).toBe(1)
  })

  it("returns 0 for empty ranges", () => {
    expect(findSlideIndexForOffset([], 10)).toBe(0)
  })
})

describe("getSlideBadgeLines", () => {
  it("matches per-range findBadgeLineNumber on a mixed doc", () => {
    const md =
      "# One\n\nalpha\n\n---\n\n# Two\n\nbeta\n---\n   \n---\nLast\n"
    const ranges = getSlideRanges(md)
    const expected = new Map<number, string>()
    for (const r of ranges) {
      const line = findBadgeLineNumber(md, r.from, r.to)
      if (!expected.has(line)) expected.set(line, String(r.index + 1))
    }
    expect(getSlideBadgeLines(md)).toEqual(expected)
  })

  it("matches on blank-heavy and empty-slide docs", () => {
    for (const md of [
      "a\n---\n\n",
      "\n\n# T\n\n\n---\n\n\n",
      "# A\n---\n# B\n---\n# C\n",
      "   \n  \n",
      "",
    ]) {
      const ranges = getSlideRanges(md)
      const expected = new Map<number, string>()
      for (const r of ranges) {
        const line = findBadgeLineNumber(md, r.from, r.to)
        if (!expected.has(line)) expected.set(line, String(r.index + 1))
      }
      expect(getSlideBadgeLines(md)).toEqual(expected)
    }
  })
})
