import { describe, expect, it } from "vitest"
import {
  buildColumnsHtml,
  extractColumnBlocks,
  parseColumnOpening,
  splitColumnInner,
} from "@/features/decks/parse-slide-columns"

describe("parseColumnOpening", () => {
  it("recognizes supported layouts", () => {
    expect(parseColumnOpening("::: cols-2")).toBe("cols-2")
    expect(parseColumnOpening("::: cols-3")).toBe("cols-3")
    expect(parseColumnOpening("::: cols-1-2")).toBe("cols-1-2")
    expect(parseColumnOpening("::: cols-2-1")).toBe("cols-2-1")
  })

  it("trims surrounding whitespace", () => {
    expect(parseColumnOpening("  ::: cols-2  ")).toBe("cols-2")
  })

  it("rejects unsupported directives", () => {
    expect(parseColumnOpening("::: notes")).toBeNull()
    expect(parseColumnOpening("::: cols-4")).toBeNull()
    expect(parseColumnOpening("::: cols-2 extra")).toBeNull()
    expect(parseColumnOpening("hello")).toBeNull()
  })
})

describe("splitColumnInner", () => {
  it("splits two columns on ||| line", () => {
    expect(splitColumnInner("Left\n|||\nRight")).toEqual(["Left", "Right"])
  })

  it("splits three columns on two ||| lines", () => {
    expect(splitColumnInner("A\n|||\nB\n|||\nC")).toEqual(["A", "B", "C"])
  })

  it("ignores ||| inside fenced code", () => {
    const inner = "Before\n```\n|||\n```\n|||\nAfter"
    expect(splitColumnInner(inner)).toEqual(["Before\n```\n|||\n```", "After"])
  })

  it("trims column whitespace", () => {
    expect(splitColumnInner("\n  Left  \n|||\n  Right  \n")).toEqual([
      "Left",
      "Right",
    ])
  })
})

describe("extractColumnBlocks", () => {
  it("extracts a single cols-2 block", () => {
    const md = "# Title\n\n::: cols-2\nLeft\n|||\nRight\n:::\n"
    const blocks = extractColumnBlocks(md)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]!.layout).toBe("cols-2")
    expect(blocks[0]!.columns).toEqual(["Left", "Right"])
  })

  it("returns empty for unclosed block", () => {
    const md = "::: cols-2\nLeft\n|||\nRight\n"
    expect(extractColumnBlocks(md)).toEqual([])
  })

  it("ignores directives inside fenced code", () => {
    const md = "```\n::: cols-2\nA\n|||\nB\n:::\n```\n"
    expect(extractColumnBlocks(md)).toEqual([])
  })

  it("extracts multiple blocks", () => {
    const md =
      "::: cols-2\nA\n|||\nB\n:::\n\nSome text\n\n::: cols-3\n1\n|||\n2\n|||\n3\n:::\n"
    const blocks = extractColumnBlocks(md)
    expect(blocks).toHaveLength(2)
    expect(blocks[0]!.layout).toBe("cols-2")
    expect(blocks[1]!.layout).toBe("cols-3")
    expect(blocks[1]!.columns).toEqual(["1", "2", "3"])
  })

  it("does not confuse ::: notes with columns", () => {
    const md = "::: notes\nsecret\n:::\n\n::: cols-2\nA\n|||\nB\n:::\n"
    const blocks = extractColumnBlocks(md)
    expect(blocks).toHaveLength(1)
    expect(blocks[0]!.layout).toBe("cols-2")
  })
})

describe("buildColumnsHtml", () => {
  it("wraps column html with grid classes", () => {
    const html = buildColumnsHtml("cols-2", ["<p>A</p>", "<p>B</p>"])
    expect(html).toContain('class="playdeck-cols playdeck-cols-2"')
    expect(html).toContain('class="playdeck-col"')
    expect(html).toContain("<p>A</p>")
    expect(html).toContain("<p>B</p>")
  })

  it("uses ratio class for 1-2 split", () => {
    const html = buildColumnsHtml("cols-1-2", ["<p>A</p>", "<p>B</p>"])
    expect(html).toContain("playdeck-cols-1-2")
  })
})
