import { describe, expect, it } from "vitest"
import {
  buildAlignHtml,
  extractAlignBlocks,
  parseAlignOpening,
} from "@/features/decks/parse-slide-align"

describe("parseAlignOpening", () => {
  it("recognizes supported layouts", () => {
    expect(parseAlignOpening("::: align-left")).toBe("align-left")
    expect(parseAlignOpening("::: align-center")).toBe("align-center")
    expect(parseAlignOpening("::: align-right")).toBe("align-right")
  })

  it("trims surrounding whitespace", () => {
    expect(parseAlignOpening("  ::: align-left  ")).toBe("align-left")
  })

  it("rejects unsupported directives", () => {
    expect(parseAlignOpening("::: notes")).toBeNull()
    expect(parseAlignOpening("::: cols-2")).toBeNull()
    expect(parseAlignOpening("::: align-justify")).toBeNull()
    expect(parseAlignOpening("::: align-left extra")).toBeNull()
    expect(parseAlignOpening("hello")).toBeNull()
  })
})

describe("extractAlignBlocks", () => {
  it("extracts a single align-left block", () => {
    const md = "# Title\n\n::: align-left\nLeft\n:::\n"
    const blocks = extractAlignBlocks(md)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]!.layout).toBe("align-left")
    expect(blocks[0]!.inner.trim()).toBe("Left")
  })

  it("returns empty for unclosed block", () => {
    const md = "::: align-left\nLeft\n"
    expect(extractAlignBlocks(md)).toEqual([])
  })

  it("ignores directives inside fenced code", () => {
    const md = "```\n::: align-left\nA\n:::\n```\n"
    expect(extractAlignBlocks(md)).toEqual([])
  })

  it("extracts multiple blocks", () => {
    const md =
      "::: align-left\nA\n:::\n\nSome text\n\n::: align-right\nB\n:::\n"
    const blocks = extractAlignBlocks(md)
    expect(blocks).toHaveLength(2)
    expect(blocks[0]!.layout).toBe("align-left")
    expect(blocks[1]!.layout).toBe("align-right")
  })

  it("does not confuse ::: notes with align", () => {
    const md = "::: notes\nsecret\n:::\n\n::: align-left\nA\n:::\n"
    const blocks = extractAlignBlocks(md)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]!.layout).toBe("align-left")
  })
})

describe("buildAlignHtml", () => {
  it("wraps inner html with alignment classes", () => {
    const html = buildAlignHtml("align-left", "<p>A</p>")
    expect(html).toContain('class="playdeck-align playdeck-align-left"')
    expect(html).toContain("<p>A</p>")
  })

  it("uses center/right suffixes", () => {
    expect(buildAlignHtml("align-center", "x")).toContain(
      "playdeck-align-center",
    )
    expect(buildAlignHtml("align-right", "x")).toContain("playdeck-align-right")
  })
})
