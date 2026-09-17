import { describe, expect, it } from "vitest"

import { insertTextAtSlideEnd } from "@/features/decks/slide-markdown-editor-utils"

describe("insertTextAtSlideEnd", () => {
  it("appends to the end of the targeted slide", () => {
    const doc = "# One\n\nhello\n---\n\n# Two\n\nworld"
    const { doc: next, offset } = insertTextAtSlideEnd(
      doc,
      0,
      "![uploading-1]()",
    )
    expect(next).toContain("hello\n\n![uploading-1]()")
    expect(next).toContain("# Two")
    expect(next.slice(offset, offset + "![uploading-1]()".length)).toBe(
      "![uploading-1]()",
    )
  })

  it("appends to the last slide when index is out of range", () => {
    const doc = "# One\n\nhello"
    const { doc: next } = insertTextAtSlideEnd(doc, 9, "![uploading-1]()")
    expect(next).toContain("hello\n\n![uploading-1]()")
  })

  it("handles an empty document", () => {
    const { doc: next, offset } = insertTextAtSlideEnd("", 0, "![uploading-1]()")
    expect(next).toContain("![uploading-1]()")
    expect(offset).toBe(next.indexOf("![uploading-1]()"))
  })
})
