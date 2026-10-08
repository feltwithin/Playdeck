import { describe, expect, test } from "vitest"

import { parseMarkdownDocumentToSlides } from "@/features/decks/slide-markdown-document"

import { firstSlideTitle } from "./slideTitle"

const cases = [
  "",
  "   \n  ",
  "# Intro\n\nBody",
  "## Second level\nBody",
  "### Too deep\nBody",
  "Plain text first\n# Late heading",
  "\n\n  # Indented heading  \n\nBody",
  "---\n# After leading rule\n\n---\n# Two",
  "# One\r\n\r\n---\r\n# Two",
  "Body only\n\n---\n\n# Two",
  "#NoSpace",
]

describe("firstSlideTitle", () => {
  test.each(cases)("matches the client parser for %j", (markdown) => {
    const expected =
      parseMarkdownDocumentToSlides(markdown)[0]?.title.trim() || null
    expect(firstSlideTitle(markdown)).toBe(expected)
  })

  test("handles a missing field", () => {
    expect(firstSlideTitle(undefined)).toBeNull()
  })
})
