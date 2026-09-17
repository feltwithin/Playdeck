export type AlignLayout = "align-left" | "align-center" | "align-right"

export type AlignBlock = {
  layout: AlignLayout
  /** Raw inner markdown between opening and closing (untrimmed joins). */
  inner: string
  /** Start offset (inclusive) of the opening `::: align-*` line in the source. */
  start: number
  /** End offset (exclusive) just past the closing `:::` line in the source. */
  end: number
  /** Raw source slice from `start` to `end` (opening through closing). */
  raw: string
}

const OPENING_RES: Record<AlignLayout, RegExp> = {
  "align-left": /^:::\s+align-left$/,
  "align-center": /^:::\s+align-center$/,
  "align-right": /^:::\s+align-right$/,
}

/** Parse a single line as a `::: align-*` opening. Returns layout or null. */
export function parseAlignOpening(line: string): AlignLayout | null {
  const trimmed = line.trim()
  for (const layout of Object.keys(OPENING_RES) as AlignLayout[]) {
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

/**
 * Find top-level `::: align-* … :::` blocks. Fence-aware and single-level
 * (nested openings are treated as literal content). Unclosed blocks are
 * ignored so broken syntax renders literally instead of breaking the slide.
 */
export function extractAlignBlocks(markdown: string): AlignBlock[] {
  const lines = markdown.split("\n")
  // Character offset of each line start (assuming "\n" joins).
  const offsets: number[] = []
  let pos = 0
  for (let i = 0; i < lines.length; i++) {
    offsets.push(pos)
    pos += lines[i]!.length + 1
  }

  const blocks: AlignBlock[] = []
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
    const layout = parseAlignOpening(line)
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
      inner,
      start,
      end,
      raw: markdown.slice(start, end),
    })
    i = close + 1
  }
  return blocks
}

/** Wrap already-rendered (safe HTML) inner content in the alignment shell. */
export function buildAlignHtml(
  layout: AlignLayout,
  innerHtml: string,
): string {
  const suffix = layout.replace(/^align-/, "")
  return `<div class="playdeck-align playdeck-align-${suffix}">${innerHtml}</div>`
}
