export type SlideRange = { from: number; to: number; index: number }

/**
 * Split a markdown document into slide ranges using the same `\n---\n`
 * convention as `parseMarkdownDocumentToSlides`, but preserving offsets.
 * Leading `---\n` is treated as empty preamble and skipped.
 * Pure string utils — no editor dependency (used by Monaco + tests).
 */
export function getSlideRanges(docText: string): SlideRange[] {
  const normalized = docText.replace(/\r\n/g, "\n")
  if (normalized.trim() === "") return []

  // Strip a single leading --- line like the parser does.
  let base = 0
  let text = normalized
  if (text.startsWith("---\n")) {
    base = 4
    text = text.slice(4)
  } else if (text === "---") {
    return []
  }

  const ranges: SlideRange[] = []
  let slideStart = base
  let i = 0 // offset within `text`
  const push = (endBase: number, index: number) => {
    ranges.push({ from: slideStart, to: endBase, index })
  }

  let index = 0
  while (i <= text.length) {
    const sep = text.indexOf("\n---\n", i)
    if (sep === -1) {
      push(base + text.length, index)
      break
    }
    // slide ends at sep (excluding the leading \n), separator spans sep+1 .. sep+5
    push(base + sep, index)
    index++
    i = sep + 5 // skip "\n---\n"
    slideStart = base + i
    // trailing empty chunk after final separator still counts as empty doc end;
    // parser would create an empty slide which we drop upstream, so stop if empty tail.
    if (i >= text.length) break
  }
  return ranges
}

export function findSlideIndexForOffset(ranges: SlideRange[], offset: number): number {
  if (ranges.length === 0) return 0
  for (let k = 0; k < ranges.length; k++) {
    const r = ranges[k]!
    if (offset <= r.to) return k
  }
  return ranges.length - 1
}

function offsetToLineNumber(normalized: string, offset: number): number {
  const clamped = Math.min(Math.max(0, offset), normalized.length)
  let line = 1
  for (let i = 0; i < clamped; i++) {
    if (normalized[i] === "\n") line++
  }
  return line
}

function lineStartOffset(normalized: string, lineNumber: number): number {
  if (lineNumber <= 1) return 0
  let line = 1
  for (let i = 0; i < normalized.length; i++) {
    if (normalized[i] === "\n") {
      line++
      if (line === lineNumber) return i + 1
    }
  }
  return normalized.length
}

/**
 * Badge line for every slide in a single O(lines + slides) pass.
 * Same semantics as calling `findBadgeLineNumber` per range: the first
 * non-blank line within [from, to], falling back to the range start line
 * so empty slides still get a badge. First range wins on line collision.
 */
export function getSlideBadgeLines(docText: string): Map<number, string> {
  const badges = new Map<number, string>()
  const normalized = docText.replace(/\r\n/g, "\n")
  if (normalized.trim() === "") return badges
  const ranges = getSlideRanges(docText)
  if (ranges.length === 0) return badges

  const lines = normalized.split("\n")
  const starts = new Array<number>(lines.length)
  let off = 0
  for (let i = 0; i < lines.length; i++) {
    starts[i] = off
    off += (lines[i] ?? "").length + 1
  }
  const lineIndexAt = (target: number): number => {
    const clamped = Math.min(Math.max(0, target), normalized.length)
    let lo = 0
    let hi = starts.length - 1
    let ans = 0
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (starts[mid]! <= clamped) {
        ans = mid
        lo = mid + 1
      } else {
        hi = mid - 1
      }
    }
    return ans
  }

  let ri = 0
  for (let i = 0; i < lines.length && ri < ranges.length; i++) {
    const r = ranges[ri]!
    const lineFrom = starts[i]!
    if (lineFrom < r.from) continue
    if (lineFrom > r.to) {
      // No non-blank line in this range — fallback to its start line.
      const s = lineIndexAt(r.from) + 1
      if (!badges.has(s)) badges.set(s, String(r.index + 1))
      ri++
      i-- // re-examine this line for the next range
      continue
    }
    if ((lines[i] ?? "").trim() !== "") {
      if (!badges.has(i + 1)) badges.set(i + 1, String(r.index + 1))
      ri++
    }
  }
  while (ri < ranges.length) {
    const r = ranges[ri]!
    const s = lineIndexAt(r.from) + 1
    if (!badges.has(s)) badges.set(s, String(r.index + 1))
    ri++
  }
  return badges
}

/**
 * Badge line for a slide: 1-indexed line number of first non-blank line
 * within [from, to]. Falls back to start line so empty slides still get
 * a badge instead of disappearing.
 */
export function findBadgeLineNumber(
  docText: string,
  from: number,
  to: number,
): number {
  const normalized = docText.replace(/\r\n/g, "\n")
  const safeFrom = Math.min(Math.max(0, from), normalized.length)
  const safeTo = Math.min(Math.max(0, to), normalized.length)
  const startLine = offsetToLineNumber(normalized, safeFrom)
  const endLine = offsetToLineNumber(normalized, Math.max(safeTo, safeFrom))
  const lines = normalized.split("\n")
  for (let n = startLine; n <= endLine; n++) {
    const text = lines[n - 1] ?? ""
    const lineFrom = lineStartOffset(normalized, n)
    if (lineFrom < safeFrom) continue
    if (text.trim() !== "") return n
  }
  return startLine
}
