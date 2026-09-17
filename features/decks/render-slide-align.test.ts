import { describe, expect, it } from "vitest"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

describe("slideMarkdownToSafeHtml — align", () => {
  it("renders align-left with markdown inside", () => {
    const md = "::: align-left\n**Left**\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="playdeck-align playdeck-align-left"')
    expect(html).toContain("<strong>Left</strong>")
    expect(html).not.toContain("::: align-left")
  })

  it("renders center and right with correct classes", () => {
    expect(slideMarkdownToSafeHtml("::: align-center\nA\n:::\n")).toContain(
      "playdeck-align-center",
    )
    expect(slideMarkdownToSafeHtml("::: align-right\nA\n:::\n")).toContain(
      "playdeck-align-right",
    )
  })

  it("keeps text outside align blocks", () => {
    const md = "# Title\n\n::: align-left\nA\n:::\n\nAfter\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("Title")
    expect(html).toContain("After")
    expect(html).toContain("playdeck-align-left")
  })

  it("leaves unclosed blocks literal", () => {
    const md = "::: align-left\nA\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).not.toContain("playdeck-align")
  })

  it("renders images inside align", () => {
    const md =
      "::: align-left\n![photo](https://example.com/a.png)\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-align-left")
    expect(html).toContain('src="https://example.com/a.png"')
  })

  it("renders bullet lists inside align-left", () => {
    const md =
      "::: align-left\n- starting with the lowest equation\n- substituting the result\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-align-left")
    expect(html).toContain("<li>")
    expect(html).toContain("lowest equation")
  })

  it("renders columns inside align", () => {
    const md =
      "::: align-left\n::: cols-2\nA\n|||\nB\n:::\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-align-left")
    expect(html).toContain("playdeck-cols-2")
  })

  it("renders align inside columns", () => {
    const md =
      "::: cols-2\n::: align-right\nA\n:::\n|||\nB\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-cols-2")
    expect(html).toContain("playdeck-align-right")
  })

  it("does not split outer columns on ||| inside nested align", () => {
    const md =
      "::: cols-2\n::: align-left\nA\n|||\nB\n:::\n|||\nC\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    // Outer has 2 columns; inner ||| stays inside the align block.
    expect(html).toContain("playdeck-cols-2")
    expect(html).toContain("playdeck-align-left")
    expect(html).toContain("|||")
  })

  it("ignores directives inside fenced code", () => {
    const md = "```\n::: align-left\nA\n:::\n```\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).not.toContain("playdeck-align")
    expect(html).toContain("slide-codeblock")
  })
})
