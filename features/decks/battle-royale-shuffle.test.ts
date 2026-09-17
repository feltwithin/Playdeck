import { describe, expect, it } from "vitest"

import {
  deckSlidesToRevealModels,
  parseMarkdownDocumentToSlides,
} from "@/features/decks/slide-markdown-document"
import {
  getBattleRoyaleQuestionIndices,
  isBattleRoyaleMarker,
  parsedSlidesToMarkdown,
  shuffleItemsAtIndices,
  shuffledPermutation,
} from "@/features/decks/battle-royale-shuffle"

const QUESTION_BODY = `? Prompt?\n\n1. A {correct}\n2. B\n`

function modelsFromMarkdown(md: string) {
  return deckSlidesToRevealModels(parseMarkdownDocumentToSlides(md))
}

describe("isBattleRoyaleMarker", () => {
  it("matches case-insensitively with surrounding whitespace", () => {
    expect(isBattleRoyaleMarker("Battle Royale")).toBe(true)
    expect(isBattleRoyaleMarker("  battle royale  ")).toBe(true)
    expect(isBattleRoyaleMarker("BATTLE ROYALE")).toBe(true)
    expect(isBattleRoyaleMarker("Question")).toBe(false)
    expect(isBattleRoyaleMarker("")).toBe(false)
    expect(isBattleRoyaleMarker(null)).toBe(false)
    expect(isBattleRoyaleMarker(undefined)).toBe(false)
  })
})

describe("getBattleRoyaleQuestionIndices", () => {
  it("collects contiguous questions after the marker", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    expect(getBattleRoyaleQuestionIndices(slides, 0)).toEqual([1, 2])
  })

  it("stops at the first non-question slide", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Intermission\n\nhello\n---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    expect(getBattleRoyaleQuestionIndices(slides, 0)).toEqual([1])
  })

  it("returns [] for non-marker index or out-of-range index", () => {
    const slides = modelsFromMarkdown(
      `# Intro\n\nhello\n---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    expect(getBattleRoyaleQuestionIndices(slides, 0)).toEqual([])
    expect(getBattleRoyaleQuestionIndices(slides, -1)).toEqual([])
    expect(getBattleRoyaleQuestionIndices(slides, 99)).toEqual([])
  })

  it("isolates multiple battle sections", () => {
    const slides = modelsFromMarkdown(
      `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Outro\n\ndone\n---\n\n# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Question\n\n${QUESTION_BODY}`,
    )
    expect(getBattleRoyaleQuestionIndices(slides, 0)).toEqual([1])
    expect(getBattleRoyaleQuestionIndices(slides, 3)).toEqual([4, 5])
  })

  it("returns [] when the marker has fewer than two questions", () => {
    const slides = modelsFromMarkdown(`# Battle Royale\n\n---\n\n# Outro\n\ndone\n`)
    expect(getBattleRoyaleQuestionIndices(slides, 0)).toEqual([])
  })
})

describe("shuffledPermutation", () => {
  it("returns a permutation of [0, count)", () => {
    const order = shuffledPermutation(5, () => 0.5)
    expect([...order].sort((a, b) => a - b)).toEqual([0, 1, 2, 3, 4])
  })
})

describe("shuffleItemsAtIndices", () => {
  it("returns a copy with non-question positions untouched", () => {
    const items = ["BR", "Q1", "Q2", "Q3", "Outro"]
    const next = shuffleItemsAtIndices(items, [1, 2, 3], () => 0)
    expect(next[0]).toBe("BR")
    expect(next[4]).toBe("Outro")
    expect([...next.slice(1, 4)].sort()).toEqual(["Q1", "Q2", "Q3"])
  })

  it("guarantees a visible change for 2+ questions even on identity draws", () => {
    const items = ["BR", "Q1", "Q2"]
    const next = shuffleItemsAtIndices(items, [1, 2], () => 0.9999)
    expect(next.slice(1, 3).sort()).toEqual(["Q1", "Q2"])
    expect(next.slice(1, 3)).not.toEqual(["Q1", "Q2"])
  })

  it("returns an equal copy when fewer than two indices", () => {
    const items = ["BR", "Q1"]
    expect(shuffleItemsAtIndices(items, [1])).toEqual(items)
    expect(shuffleItemsAtIndices(items, [])).toEqual(items)
  })
})

describe("parsedSlidesToMarkdown", () => {
  it("round-trips parsed slides back to the same titles and bodies", () => {
    const md = `# Battle Royale\n\n---\n\n# Question\n\n${QUESTION_BODY}---\n\n# Outro\n\ndone\n`
    const parsed = parseMarkdownDocumentToSlides(md)
    const reserialized = parsedSlidesToMarkdown(parsed)
    expect(parseMarkdownDocumentToSlides(reserialized)).toEqual(parsed)
  })
})
