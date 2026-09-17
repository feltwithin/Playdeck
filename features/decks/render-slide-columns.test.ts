import { describe, expect, it } from "vitest"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

describe("slideMarkdownToSafeHtml — columns", () => {
  it("renders cols-2 with markdown in each column", () => {
    const md = "::: cols-2\n**Left**\n|||\n*Right*\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain('class="playdeck-cols playdeck-cols-2"')
    expect(html).toContain("<strong>Left</strong>")
    expect(html).toContain("<em>Right</em>")
    expect(html).not.toContain("|||")
    expect(html).not.toContain("::: cols-2")
  })

  it("renders cols-3 with three columns", () => {
    const md = "::: cols-3\nA\n|||\nB\n|||\nC\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-cols-3")
    expect(html.match(/playdeck-col/g)!.length).toBeGreaterThanOrEqual(3)
  })

  it("renders ratio layouts with correct class", () => {
    const html = slideMarkdownToSafeHtml("::: cols-1-2\nA\n|||\nB\n:::\n")
    expect(html).toContain("playdeck-cols-1-2")
  })

  it("keeps text outside columns", () => {
    const md = "# Title\n\n::: cols-2\nA\n|||\nB\n:::\n\nAfter\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("Title")
    expect(html).toContain("After")
    expect(html).toContain("playdeck-cols-2")
  })

  it("leaves unclosed blocks literal", () => {
    const md = "::: cols-2\nA\n|||\nB\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).not.toContain("playdeck-cols")
  })

  it("renders images inside columns", () => {
    const md =
      "::: cols-2\n![photo](https://example.com/a.png)\n|||\nHello\n:::\n"
    const html = slideMarkdownToSafeHtml(md)
    expect(html).toContain("playdeck-cols-2")
    expect(html).toContain('src="https://example.com/a.png"')
  })
})
