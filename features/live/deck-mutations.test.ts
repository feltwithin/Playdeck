import { describe, expect, it } from "vitest"

import {
  mapDeckRow,
  markdownToSlideItems,
} from "@/features/live/deck-mutations"

describe("markdownToSlideItems", () => {
  it("parses slides with position-stable ids", () => {
    const md = "# One\n\na\n---\n\n# Two\n\nb\n"
    const items = markdownToSlideItems(md)
    expect(items.map((s) => s.id)).toEqual(["slide_0", "slide_1"])
    expect(items[0]).toMatchObject({ title: "One", body: "a" })
    expect(items[1]).toMatchObject({ title: "Two", body: "b" })
  })

  it("returns no items for empty markdown", () => {
    expect(markdownToSlideItems("")).toEqual([])
  })
})

describe("mapDeckRow", () => {
  it("derives slides from the stored markdown", () => {
    const deck = mapDeckRow("deck-1", {
      title: "Stored",
      markdown: "# From markdown\n\nbody\n",
      updatedAt: "2026-01-01T00:00:00.000Z",
    })
    expect(deck.markdown).toBe("# From markdown\n\nbody\n")
    expect(deck.slides).toEqual([
      { id: "slide_0", title: "From markdown", body: "body" },
    ])
  })

  it("falls back to empty markdown and slides when the column is missing", () => {
    const deck = mapDeckRow("deck-2", { title: "Empty" })
    expect(deck.markdown).toBe("")
    expect(deck.slides).toEqual([])
    expect(deck.title).toBe("Empty")
  })

  it("falls back to Untitled and a generated timestamp", () => {
    const deck = mapDeckRow("deck-3", {})
    expect(deck.title).toBe("Untitled")
    expect(deck.updatedAt).not.toBe("")
  })
})
