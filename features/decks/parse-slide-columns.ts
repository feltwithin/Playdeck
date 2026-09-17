export type ColumnLayout = "cols-2" | "cols-3" | "cols-1-2" | "cols-2-1"

export type ColumnBlock = {
  layout: ColumnLayout
  columns: string[]
  /** Start offset (inclusive) of the opening `::: cols-*` line in the source. */
  start: number
  /** End offset (exclusive) just past the closing `:::` line in the source. */
  end: number
  /** Raw source slice from `start` to `end` (opening through closing). */
  raw: string
}

const OPENING_RES: Record<ColumnLayout, RegExp> = {
  "cols-2": /^:::\s+cols-2$/,
  "cols-3": /^:::\s+cols-3$/,
  "cols-1-2": /^:::\s+cols-1-2$/,
  "cols-2-1": /^:::\s+cols-2-1$/,
}

/** Parse a single line as a `::: cols-*` opening. Returns layout or null. */
export function parseColumnOpening(line: string): ColumnLayout | null {
  const trimmed = line.trim()
  for (const layout of Object.keys(OPENING_RES) as ColumnLayout[]) {
    if (OPENING_RES[layout]!.test(trimmed)) return layout
  }
  return null
}

function isClosingLine(line: string): boolean {
  return /^\s*:::\s*$/.test(line)
}

function isFenceLine(line: string): boolean {
  return /^\s*(```|~~~)/.test(line)
}

function isSeparatorLine(line: string): boolean {
  return line.trim() === "|||"
}

/**
 * Split a column block inner body on `|||` separator lines.
 * Fence-aware: separators inside ``` / ~~~ fences stay literal.
 * Each column is trimmed; empty columns are preserved.
 */
export function splitColumnInner(inner: string): string[] {
  const lines = inner.split("\n")
  const columns: string[] = []
  let current: string[] = []
  let inFence = false
  for (const line of lines) {
    if (isFenceLine(line)) {
      inFence = !inFence
      current.push(line)
      continue
    }
    if (!inFence && isSeparatorLine(line)) {
      columns.push(current.join("\n").trim())
      current = []
      continue
    }
    current.push(line)
  }
  columns.push(current.join("\n").trim())
  return columns
}

/**
 * Find top-level `::: cols-* … :::` blocks. Fence-aware and single-level
 * (nested openings are treated as literal content). Unclosed blocks are
 * ignored so broken syntax renders literally instead of breaking the slide.
 */
export function extractColumnBlocks(markdown: string): ColumnBlock[] {
  const lines = markdown.split("\n")
  // Character offset of each line start (assuming "\n" joins).
  const offsets: number[] = []
  let pos = 0
  for (let i = 0; i < lines.length; i++) {
    offsets.push(pos)
    pos += lines[i]!.length + 1
  }

  const blocks: ColumnBlock[] = []
  let inFence = false
  let i = 0
  while (i < lines.length) {
    const line = lines[i]!
    if (isFenceLine(line)) {
      inFence = !inFence
      i++
      continue
    }
    if (inFence) {
      i++
      continue
    }
    const layout = parseColumnOpening(line)
    if (!layout) {
      i++
      continue
    }
    // Found opening at line i; scan for closing bare ::: (fence-aware).
    let innerFence = false
    let close = -1
    for (let j = i + 1; j < lines.length; j++) {
      const candidate = lines[j]!
      if (isFenceLine(candidate)) {
        innerFence = !innerFence
        continue
      }
      if (innerFence) continue
      if (isClosingLine(candidate)) {
        close = j
        break
      }
    }
    if (close === -1) {
      // Unclosed: treat opening literally, keep scanning after it.
      i++
      continue
    }
    const inner = lines.slice(i + 1, close).join("\n")
    const start = offsets[i]!
    const end =
      close + 1 < lines.length ? offsets[close + 1]! : markdown.length
    blocks.push({
      layout,
      columns: splitColumnInner(inner),
      start,
      end,
      raw: markdown.slice(start, end),
    })
    i = close + 1
  }
  return blocks
}

/** Wrap already-rendered (safe HTML) columns in the Playdeck grid shell. */
export function buildColumnsHtml(
  layout: ColumnLayout,
  columnHtmls: string[],
): string {
  const suffix = layout.replace(/^cols-/, "")
  const cols = columnHtmls
    .map((html) => `<div class="playdeck-col">${html}</div>`)
    .join("")
  return `<div class="playdeck-cols playdeck-cols-${suffix}">${cols}</div>`
}
