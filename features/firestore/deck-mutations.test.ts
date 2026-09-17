import { describe, expect, it } from "vitest"

import { markdownToSlideItems } from "@/features/firestore/deck-mutations"

describe("markdownToSlideItems", () => {
  it("reuses previous ids by index so autosaves don't churn identity", () => {
    const md = "# One\n\na\n---\n\n# Two\n\nb\n"
    const prev = [
      { id: "keep-1" },
      { id: "keep-2" },
    ]
    const items = markdownToSlideItems(md, prev)
    expect(items.map((s) => s.id)).toEqual(["keep-1", "keep-2"])
    expect(items[0]).toMatchObject({ title: "One", body: "a" })
  })

  it("mints fresh ids only for new positions", () => {
    const md = "# One\n\na\n---\n\n# Two\n\nb\n"
    const prev = [{ id: "keep-1" }]
    const items = markdownToSlideItems(md, prev)
    expect(items[0]!.id).toBe("keep-1")
    expect(typeof items[1]!.id).toBe("string")
    expect(items[1]!.id).not.toBe("keep-1")
  })

  it("mints fresh ids when no previous items are passed", () => {
    const items = markdownToSlideItems("# Solo\n\nx\n")
    expect(items.length).toBe(1)
    expect(typeof items[0]!.id).toBe("string")
  })
})
