import { describe, expect, it } from "vitest"

import {
  deriveSlideLabel,
  stripInlineMarkdown,
  truncateSlideLabel,
} from "@/features/decks/slide-label"

describe("deriveSlideLabel", () => {
  it("prefers the heading and strips markdown decoration", () => {
    expect(deriveSlideLabel({ title: "**Augmented Matrices**" })).toBe(
      "Augmented Matrices"
    )
  })

  it("falls back to interactive prompts", () => {
    expect(deriveSlideLabel({ prompt: "Which matrix is inconsistent?" })).toBe(
      "Which matrix is inconsistent?"
    )
  })

  it("labels code slides by fence language", () => {
    expect(deriveSlideLabel({ code: true, codeLanguage: "python" })).toBe(
      "python code"
    )
    expect(deriveSlideLabel({ code: true, codeLanguage: "" })).toBe("Code")
  })

  it("labels imported slides as Image", () => {
    expect(deriveSlideLabel({ image: true })).toBe("Image")
  })

  it("uses the first meaningful body line for heading-less slides", () => {
    expect(
      deriveSlideLabel({
        body: "\n\nFirst, we find the **coefficient matrix**:\n",
      })
    ).toBe("First, we find the coefficient matrix:")
  })

  it("labels math-only slides as Equation", () => {
    expect(deriveSlideLabel({ body: "$$\n\\left\\{ x = 1\n$$" })).toBe(
      "Equation"
    )
  })

  it("returns empty for blank slides so callers can show the slide number", () => {
    expect(deriveSlideLabel({ title: "  ", body: "\n\n" })).toBe("")
  })
})

describe("stripInlineMarkdown", () => {
  it("unwraps images, links, emphasis, and code", () => {
    expect(stripInlineMarkdown("![alt](x.png) and [text](y) and `code`")).toBe(
      "alt and text and code"
    )
  })
})

describe("truncateSlideLabel", () => {
  it("keeps short labels and ellipsizes long ones", () => {
    expect(truncateSlideLabel("short")).toBe("short")
    const label = truncateSlideLabel("a".repeat(80))
    expect(label).toHaveLength(48)
    expect(label.endsWith("…")).toBe(true)
  })
})
