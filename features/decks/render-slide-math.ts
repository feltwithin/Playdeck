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
 * MathJax `\bbox[bg, padding]{math}` → KaTeX `\colorbox{bg}{$math$}`.
 * KaTeX has no `\bbox`, so without this it renders as red `\bbox` error
 * text. Only the background color is preserved; padding/border options are
 * ignored because KaTeX `\colorbox` has fixed padding.
 */
function parseBracketOptions(tex: string, openIndex: number): string | null {
  // openIndex points at `[`. Returns inner text or null if unbalanced.
  let j = openIndex + 1
  while (j < tex.length && tex[j] !== "]") {
    if (tex[j] === "\\" && j + 1 < tex.length) {
      j += 2
      continue
    }
    j++
  }
  if (j >= tex.length) return null
  return tex.slice(openIndex + 1, j)
}

function parseBraceGroup(tex: string, openIndex: number): string | null {
  // openIndex points at `{`. Returns inner text or null if unbalanced.
  let depth = 0
  let j = openIndex
  while (j < tex.length) {
    const ch = tex[j]!
    if (ch === "\\" && j + 1 < tex.length) {
      j += 2
      continue
    }
    if (ch === "{") depth++
    if (ch === "}") {
      depth--
      if (depth === 0) return tex.slice(openIndex + 1, j)
    }
    j++
  }
  return null
}

function skipSpaces(tex: string, index: number): number {
  let j = index
  while (j < tex.length && /\s/.test(tex[j]!)) j++
  return j
}

function isDimensionToken(token: string): boolean {
  return /^\d+(\.\d+)?(pt|px|em|ex|mu|cm|mm|in|pc|bp|dd|cc|sp)$/i.test(
    token.trim(),
  )
}

function bboxBackgroundColor(options: string | null): string | null {
  if (options == null) return null
  const trimmed = options.trim()
  if (trimmed === "") return null
  for (const part of trimmed.split(",")) {
    const token = part.trim()
    if (token === "") continue
    // Ignore padding (`3pt`, `5px`) and CSS (`border:...`, `padding:...`).
    if (token.includes(":")) continue
    if (isDimensionToken(token)) continue
    return token
  }
  return null
}

export function convertBboxToColorbox(tex: string): string {
  let out = ""
  let i = 0
  while (i < tex.length) {
    const idx = tex.indexOf("\\bbox", i)
    if (idx === -1) {
      out += tex.slice(i)
      break
    }
    // Don't match a longer control word like `\bboxx`.
    const afterName = tex[idx + "\\bbox".length]
    if (afterName !== undefined && /[a-zA-Z]/.test(afterName)) {
      out += tex.slice(i, idx + "\\bbox".length)
      i = idx + "\\bbox".length
      continue
    }
    let j = skipSpaces(tex, idx + "\\bbox".length)
    let options: string | null = null
    let optionsEnd = j
    if (tex[j] === "[") {
      const parsed = parseBracketOptions(tex, j)
      if (parsed === null) {
        // Unbalanced `[`: leave literal and keep scanning.
        out += tex.slice(i, j + 1)
        i = j + 1
        continue
      }
      options = parsed
      // Find matching `]` again to advance (no nesting inside options).
      let k = j + 1
      while (k < tex.length && tex[k] !== "]") {
        if (tex[k] === "\\" && k + 1 < tex.length) {
          k += 2
          continue
        }
        k++
      }
      optionsEnd = k + 1
      j = skipSpaces(tex, optionsEnd)
    }
    if (tex[j] !== "{") {
      // Not `\bbox[...]{...}`: leave literal.
      out += tex.slice(i, j)
      i = j
      continue
    }
    const content = parseBraceGroup(tex, j)
    if (content === null) {
      out += tex.slice(i, j + 1)
      i = j + 1
      continue
    }
    // Advance past the matching `}` (mirror parseBraceGroup to find end).
    let depth = 0
    let k = j
    while (k < tex.length) {
      const ch = tex[k]!
      if (ch === "\\" && k + 1 < tex.length) {
        k += 2
        continue
      }
      if (ch === "{") depth++
      if (ch === "}") {
        depth--
        if (depth === 0) break
      }
      k++
    }
    const end = k + 1
    out += tex.slice(i, idx)
    const color = bboxBackgroundColor(options)
    const inner = convertBboxToColorbox(content)
    if (color) {
      out += `\\colorbox{${color}}{$${inner}$}`
    } else {
      out += `\\boxed{${inner}}`
    }
    i = end
  }
  return out
}

/** Environments with tight rows where KaTeX renders `\frac` in cramped
 * `mtight` scriptscript style — even in display mode. Numerators and
 * denominators turn into an unreadable blur once Reveal.js scales the slide
 * for presenter fullscreen. */
const TIGHT_MATRIX_ENVS = new Set([
  "matrix",
  "pmatrix",
  "bmatrix",
  "vmatrix",
  "Bmatrix",
  "Vmatrix",
  "smallmatrix",
  "array",
])

/** Plain-TeX `\matrix{...}` family (expanded via KATEX_MACROS at render). */
const PLAIN_MATRIX_CMDS = new Set([
  "\\matrix",
  "\\pmatrix",
  "\\bmatrix",
  "\\vmatrix",
  "\\Bmatrix",
  "\\Vmatrix",
])

function braceGroupEnd(tex: string, openIndex: number): number {
  let depth = 0
  let j = openIndex
  while (j < tex.length) {
    const ch = tex[j]!
    if (ch === "\\" && j + 1 < tex.length) {
      j += 2
      continue
    }
    if (ch === "{") depth++
    if (ch === "}") {
      depth--
      if (depth === 0) return j
    }
    j++
  }
  return -1
}

/**
 * Upgrade `\frac` → `\dfrac` inside tight matrix/array environments so
 * numerators and denominators render at full size instead of KaTeX's
 * `mtight` scriptscript style. Author-intent styles (`\dfrac`, `\tfrac`,
 * `\cfrac`) and everything outside those environments are left alone.
 */
export function upgradeMatrixFractions(tex: string, baseDepth = 0): string {
  let out = ""
  let i = 0
  let depth = baseDepth
  const n = tex.length
  while (i < n) {
    const ch = tex[i]!
    if (ch !== "\\") {
      out += ch
      i++
      continue
    }
    if (tex.startsWith("\\begin{", i)) {
      const close = tex.indexOf("}", i + 7)
      if (close === -1) {
        out += tex.slice(i)
        break
      }
      if (TIGHT_MATRIX_ENVS.has(tex.slice(i + 7, close))) depth++
      out += tex.slice(i, close + 1)
      i = close + 1
      continue
    }
    if (tex.startsWith("\\end{", i)) {
      const close = tex.indexOf("}", i + 5)
      if (close === -1) {
        out += tex.slice(i)
        break
      }
      if (TIGHT_MATRIX_ENVS.has(tex.slice(i + 5, close)) && depth > 0) {
        depth--
      }
      out += tex.slice(i, close + 1)
      i = close + 1
      continue
    }
    const word = /^\\[a-zA-Z]+/.exec(tex.slice(i))?.[0]
    if (!word) {
      // Escaped non-letter (`\\`, `\%`, `\{`, …): copy verbatim.
      out += tex.slice(i, i + 2)
      i += 2
      continue
    }
    if (word === "\\frac" && depth > 0) {
      out += "\\dfrac"
      i += word.length
      continue
    }
    if (depth === 0 && PLAIN_MATRIX_CMDS.has(word)) {
      out += word
      let j = i + word.length
      while (j < n && /\s/.test(tex[j]!)) j++
      out += tex.slice(i + word.length, j)
      if (j < n && tex[j] === "{") {
        const end = braceGroupEnd(tex, j)
        if (end === -1) {
          out += tex.slice(j)
          break
        }
        out += `{${upgradeMatrixFractions(tex.slice(j + 1, end), depth + 1)}}`
        i = end + 1
      } else {
        i = j
      }
      continue
    }
    out += word
    i += word.length
  }
  return out
}

/** Environments KaTeX only accepts in display mode (`align*` inside `$…$`
 * would otherwise render as red error text). */
const DISPLAY_ONLY_ENV =
  /\\begin\{(?:align|alignat|gather|equation|split|CD)\*?\}/

/** True when inline TeX needs display mode to parse at all. */
export function needsDisplayMode(tex: string): boolean {
  return DISPLAY_ONLY_ENV.test(tex)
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
    // Inline math holding a display-only environment is typeset in display
    // mode but kept in the text flow (inline-block wrapper, not a `<p>`).
    const promoted = !m.displayMode && needsDisplayMode(m.tex)
    let rendered: string
    try {
      rendered = katex.renderToString(
        convertBboxToColorbox(upgradeMatrixFractions(m.tex)),
        {
          displayMode: m.displayMode || promoted,
          throwOnError: false,
          strict: false,
          trust: false,
          macros: KATEX_MACROS,
        },
      )
    } catch {
      rendered = escapeHtml(m.source)
    }
    const finalHtml = m.displayMode
      ? `<div class="slide-math-display">${rendered}</div>`
      : promoted
        ? `<span class="slide-math-inline-display">${rendered}</span>`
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
