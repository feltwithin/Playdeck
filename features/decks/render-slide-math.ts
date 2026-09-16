import katex from "katex"

export type SlideMathSegment = {
  /** Alphanumeric placeholder left in the markdown for `marked` to pass through. */
  token: string
  /** Raw TeX between the dollar delimiters. */
  tex: string
  displayMode: boolean
  /** Original delimited source (`$…$` / `$$…$$`), used for safe fallback. */
  source: string
}

function tokenFor(index: number): string {
  return `PLAYDECKMATH${index}END`
}

function isSpaceChar(ch: string): boolean {
  return ch === " " || ch === "\t" || ch === "\n" || ch === "\r"
}

function isDigitChar(ch: string): boolean {
  return ch >= "0" && ch <= "9"
}

function isLineStart(source: string, index: number): boolean {
  return index === 0 || source[index - 1] === "\n"
}

/** Find the index of a closing `$$` from `from`, skipping `\X` escapes. */
function findClosingDouble(source: string, from: number): number {
  let j = from
  while (j < source.length - 1) {
    const ch = source[j]!
    if (ch === "\\") {
      j += 2
      continue
    }
    if (ch === "$" && source[j + 1] === "$") return j
    j++
  }
  return -1
}

/**
 * Split `$…$` (inline) and `$$…$$` (display) math out of markdown before it
 * reaches `marked`, so emphasis/breaks parsing can't mangle TeX (`_`, `*`,
 * newlines). Fenced code blocks, inline code spans, and `\$` escapes are left
 * untouched.
 *
 * Strict dollar rules: an inline opener must be followed by a non-space and
 * must not follow a digit (keeps `$20` literal); the closer must follow a
 * non-space and must not precede a digit. Unmatched dollars stay literal.
 */
export function extractSlideMath(markdown: string): {
  text: string
  maths: SlideMathSegment[]
} {
  const maths: SlideMathSegment[] = []
  let out = ""
  let i = 0
  const n = markdown.length

  while (i < n) {
    // Fenced code blocks (``` / ~~~) at line starts: skip wholesale.
    if (
      isLineStart(markdown, i) &&
      (markdown.startsWith("```", i) || markdown.startsWith("~~~", i))
    ) {
      const fence = markdown[i]!
      const fenceRun = fence.repeat(3)
      const close = markdown.indexOf(fenceRun, i + 3)
      if (close === -1) {
        out += markdown.slice(i)
        break
      }
      out += markdown.slice(i, close + 3)
      i = close + 3
      continue
    }

    const ch = markdown[i]!

    // Escaped dollar: pass through for markdown to unescape to `$`.
    if (ch === "\\" && markdown[i + 1] === "$") {
      out += "\\$"
      i += 2
      continue
    }

    // Inline code spans: skip to the matching run of equal length.
    if (ch === "`") {
      let run = 0
      while (markdown[i + run] === "`") run++
      const closing = markdown.indexOf("`".repeat(run), i + run)
      if (closing !== -1) {
        out += markdown.slice(i, closing + run)
        i = closing + run
      } else {
        out += markdown.slice(i, i + run)
        i += run
      }
      continue
    }

    // Display math `$$…$$` (may span lines).
    if (ch === "$" && markdown[i + 1] === "$") {
      const close = findClosingDouble(markdown, i + 2)
      if (close !== -1) {
        const tex = markdown.slice(i + 2, close)
        if (tex.trim() !== "") {
          const token = tokenFor(maths.length)
          maths.push({
            token,
            tex,
            displayMode: true,
            source: markdown.slice(i, close + 2),
          })
          out += `\n\n${token}\n\n`
          i = close + 2
          continue
        }
      }
      out += "$$"
      i += 2
      continue
    }

    // Inline math `$…$` (no blank line inside).
    if (ch === "$") {
      const prev = i > 0 ? markdown[i - 1]! : ""
      const next = i + 1 < n ? markdown[i + 1]! : ""
      if (
        next !== "" &&
        !isSpaceChar(next) &&
        next !== "$" &&
        !(prev !== "" && isDigitChar(prev))
      ) {
        let j = i + 1
        let found = -1
        while (j < n) {
          const c = markdown[j]!
          if (c === "\\" && j + 1 < n) {
            j += 2
            continue
          }
          if (c === "\n" && markdown[j + 1] === "\n") break
          if (c === "$") {
            if (markdown[j + 1] === "$") break
            const before = markdown[j - 1]!
            const after = j + 1 < n ? markdown[j + 1]! : ""
            if (
              before !== "" &&
              !isSpaceChar(before) &&
              !(after !== "" && isDigitChar(after))
            ) {
              found = j
              break
            }
          }
          j++
        }
        if (found !== -1) {
          const tex = markdown.slice(i + 1, found)
          if (tex.trim() !== "") {
            const token = tokenFor(maths.length)
            maths.push({
              token,
              tex,
              displayMode: false,
              source: markdown.slice(i, found + 1),
            })
            out += token
            i = found + 1
            continue
          }
        }
      }
      out += "$"
      i++
      continue
    }

    out += ch
    i++
  }

  return { text: out, maths }
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

/** Plain-TeX `\matrix{...}` family → KaTeX `\begin{...}` environments. */
const KATEX_MACROS: Record<string, string> = {
  "\\matrix": "\\begin{matrix}#1\\end{matrix}",
  "\\pmatrix": "\\begin{pmatrix}#1\\end{pmatrix}",
  "\\bmatrix": "\\begin{bmatrix}#1\\end{bmatrix}",
  "\\vmatrix": "\\begin{vmatrix}#1\\end{vmatrix}",
  "\\Bmatrix": "\\begin{Bmatrix}#1\\end{Bmatrix}",
  "\\Vmatrix": "\\begin{Vmatrix}#1\\end{Vmatrix}",
}

/**
 * Swap placeholders back for rendered KaTeX HTML. Runs after `marked` and
 * before sanitizing. Display placeholders occupy their own `<p>` (we emitted
 * blank lines around them), so replace the whole paragraph to avoid
 * `<div>`-inside-`<p>` nesting.
 */
export function restoreSlideMath(
  html: string,
  maths: SlideMathSegment[],
): string {
  let out = html
  for (const m of maths) {
    let rendered: string
    try {
      rendered = katex.renderToString(m.tex, {
        displayMode: m.displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
        macros: KATEX_MACROS,
      })
    } catch {
      rendered = escapeHtml(m.source)
    }
    const finalHtml = m.displayMode
      ? `<div class="slide-math-display">${rendered}</div>`
      : rendered
    if (m.displayMode) {
      out = out.replace(
        new RegExp(`<p>\\s*${m.token}\\s*</p>`, "g"),
        () => finalHtml,
      )
    }
    out = out.split(m.token).join(finalHtml)
  }
  return out
}
