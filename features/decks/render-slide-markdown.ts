import DOMPurify from "isomorphic-dompurify"
import { marked } from "marked"
import type { Tokens } from "marked"

import {
  extractSlideMath,
  restoreSlideMath,
} from "@/features/decks/render-slide-math"
import {
  buildColumnsHtml,
  parseColumnOpening,
  type ColumnLayout,
} from "@/features/decks/parse-slide-columns"
import {
  buildAlignHtml,
  parseAlignOpening,
  type AlignLayout,
} from "@/features/decks/parse-slide-align"

marked.setOptions({ gfm: true, breaks: true })

// 1x1 transparent GIF placeholder to prevent broken image icon before Jazz loads
const PLACEHOLDER_SRC =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
const MARKDOWN_IMAGE_CLASS = "slide-markdown-image"

function escapeHtmlAttribute(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

/** Safe token for `language-*` class on fenced code (alphanumeric, dot, dash). */
function safeFenceLangToken(lang: string): string {
  const lower = lang.trim().toLowerCase()
  const aliases: Record<string, string> = {
    "c#": "csharp",
    "c++": "cpp",
    "f#": "fsharp",
  }
  return (aliases[lower] ?? lang).replace(/[^\w.-]/g, "")
}

type ParsedCodeFenceInfo = {
  language: string
  lineNumbers: string | null
}

function parseCodeFenceInfo(info: string | undefined): ParsedCodeFenceInfo {
  const trimmed = info?.trim() ?? ""
  if (trimmed === "") {
    return { language: "", lineNumbers: null }
  }

  let remaining = trimmed
  let lineNumbers: string | null = null

  const attrMatch = remaining.match(
    /\bdata-line-numbers\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s]+))/i
  )
  if (attrMatch) {
    lineNumbers =
      (attrMatch[1] ?? attrMatch[2] ?? attrMatch[3] ?? "").trim() || null
    remaining = remaining.replace(attrMatch[0], "").trim()
  }

  const shorthandMatch = remaining.match(/(?:\{|\[)([\d,\-| ]+)(?:\}|\])\s*$/)
  if (!lineNumbers && shorthandMatch) {
    lineNumbers = shorthandMatch[1]?.trim() || null
    remaining = remaining.slice(0, shorthandMatch.index).trim()
  }

  const language = remaining.split(/\s+/, 1)[0] ?? ""
  return { language, lineNumbers }
}

function escapeCodeBlockHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

marked.use({
  renderer: {
    code({ text, lang, escaped }: Tokens.Code) {
      const fenceInfo = parseCodeFenceInfo(lang)
      const langToken =
        fenceInfo.language !== "" ? safeFenceLangToken(fenceInfo.language) : ""
      const langClass = langToken !== "" ? `language-${langToken}` : ""
      const lineNumbersAttr =
        fenceInfo.lineNumbers != null && fenceInfo.lineNumbers !== ""
          ? ` data-line-numbers="${escapeHtmlAttribute(fenceInfo.lineNumbers)}"`
          : ""
      const wrapperDataAttrs = [
        langToken !== ""
          ? ` data-language="${escapeHtmlAttribute(langToken)}"`
          : "",
        lineNumbersAttr,
      ].join("")
      const languageBadge =
        langToken !== ""
          ? `<div class="slide-codeblock-header"><span class="slide-codeblock-language">${escapeHtmlAttribute(langToken)}</span></div>`
          : ""
      const codeHtml = escaped ? text : escapeCodeBlockHtml(text)
      const codeClass =
        langClass !== ""
          ? `slide-codeblock-code ${langClass}`
          : "slide-codeblock-code"
      return `<div class="slide-codeblock"${wrapperDataAttrs}>${languageBadge}<pre class="slide-codeblock-pre"><code class="${codeClass}">${codeHtml}</code></pre></div>\n`
    },
    image({ href, title, text }) {
      // Phase 3: low fetch priority + sizes hint so below-fold slide images
      // never contend with the Reveal deck / first paint. CSS
      // (.slide-markdown-image) already bounds layout (max-width + height
      // auto), so no width/height attrs are needed from markdown.
      // NOTE: true next/image needs React nodes; slide bodies render via
      // dangerouslySetInnerHTML, so optimized <img> attrs are the ceiling
      // without a larger body-AST refactor (deferred).
      const lazyAttrs =
        'loading="lazy" decoding="async" fetchpriority="low" sizes="(max-width: 768px) 100vw, 960px"'
      if (href?.startsWith("jazz:")) {
        const id = href.slice("jazz:".length)
        return `<img src="${PLACEHOLDER_SRC}" data-jazz-id="${escapeHtmlAttribute(id)}" alt="${escapeHtmlAttribute(text ?? "")}" class="${MARKDOWN_IMAGE_CLASS} jazz-image jazz-image--loading" ${lazyAttrs} />`
      }
      const titleAttr = title ? ` title="${escapeHtmlAttribute(title)}"` : ""
      return `<img src="${escapeHtmlAttribute(href ?? "")}" alt="${escapeHtmlAttribute(text ?? "")}"${titleAttr} class="${MARKDOWN_IMAGE_CLASS}" ${lazyAttrs} />`
    },
  },
})

// Phase 3: LRU cache for repeated slide renders (typing, grid thumbs,
// presenter + follower re-renders). `marked.parse` + KaTeX + DOMPurify are
// the hottest synchronous costs in the editor; identical markdown strings
// are common across outline/preview/thumbnail renders of the same doc.
// Sized so a whole blocked lesson (hundreds of fragments) stays resident and
// re-renders can't thrash the cache.
const SAFE_HTML_CACHE_MAX = 1000
const safeHtmlCache = new Map<string, string>()

function safeHtmlCacheGet(key: string): string | undefined {
  const hit = safeHtmlCache.get(key)
  if (hit === undefined) return undefined
  // Refresh LRU order.
  safeHtmlCache.delete(key)
  safeHtmlCache.set(key, hit)
  return hit
}

function safeHtmlCacheSet(key: string, value: string): void {
  if (safeHtmlCache.has(key)) safeHtmlCache.delete(key)
  safeHtmlCache.set(key, value)
  if (safeHtmlCache.size > SAFE_HTML_CACHE_MAX) {
    const oldest = safeHtmlCache.keys().next()
    if (!oldest.done) safeHtmlCache.delete(oldest.value)
  }
}

export function clearSlideMarkdownCache(): void {
  safeHtmlCache.clear()
}

export function slideMarkdownToSafeHtml(markdown: string): string {
  if (markdown.trim() === "") return ""
  const cached = safeHtmlCacheGet(markdown)
  if (cached !== undefined) return cached
  const safe = renderRichMarkdown(markdown, 0)
  safeHtmlCacheSet(markdown, safe)
  return safe
}

type RichBlock =
  | {
      kind: "cols"
      layout: ColumnLayout
      inner: string
      start: number
      end: number
      raw: string
    }
  | {
      kind: "align"
      layout: AlignLayout
      inner: string
      start: number
      end: number
      raw: string
    }

function isRichClosingLine(line: string): boolean {
  return /^\s*:::\s*$/.test(line)
}

function isRichFenceLine(line: string): boolean {
  return /^\s*(```|~~~)/.test(line)
}

/**
 * Find top-level `::: cols-*` and `::: align-*` blocks in a single pass so
 * cross-nesting (columns inside align, align inside columns) matches the
 * correct closing `:::`. Fence-aware; unclosed / stray directives are
 * ignored so broken syntax renders literally.
 */
function extractRichBlocks(markdown: string): RichBlock[] {
  const lines = markdown.split("\n")
  const offsets: number[] = []
  let pos = 0
  for (let i = 0; i < lines.length; i++) {
    offsets.push(pos)
    pos += lines[i]!.length + 1
  }

  const blocks: RichBlock[] = []
  const stack: {
    kind: "cols" | "align"
    layout: ColumnLayout | AlignLayout
    openLine: number
  }[] = []
  let inFence = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    if (isRichFenceLine(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue

    const alignLayout = parseAlignOpening(line)
    if (alignLayout) {
      stack.push({ kind: "align", layout: alignLayout, openLine: i })
      continue
    }
    const colLayout = parseColumnOpening(line)
    if (colLayout) {
      stack.push({ kind: "cols", layout: colLayout, openLine: i })
      continue
    }
    if (!isRichClosingLine(line)) continue
    if (stack.length === 0) continue
    const popped = stack.pop()!
    if (stack.length !== 0) continue
    const inner = lines.slice(popped.openLine + 1, i).join("\n")
    const start = offsets[popped.openLine]!
    const end = i + 1 < lines.length ? offsets[i + 1]! : markdown.length
    if (popped.kind === "cols") {
      blocks.push({
        kind: "cols",
        layout: popped.layout as ColumnLayout,
        inner,
        start,
        end,
        raw: markdown.slice(start, end),
      })
    } else {
      blocks.push({
        kind: "align",
        layout: popped.layout as AlignLayout,
        inner,
        start,
        end,
        raw: markdown.slice(start, end),
      })
    }
  }
  return blocks
}

/**
 * Split a columns inner body on top-level `|||` lines. Fence-aware and
 * directive-aware: separators inside fenced code or nested
 * `::: cols-*` / `::: align-*` blocks stay literal.
 */
function splitColumnsTopLevel(inner: string): string[] {
  const lines = inner.split("\n")
  const columns: string[] = []
  let current: string[] = []
  let inFence = false
  let depth = 0
  const isOpening = (line: string): boolean =>
    parseColumnOpening(line) != null || parseAlignOpening(line) != null
  for (const line of lines) {
    if (isRichFenceLine(line)) {
      inFence = !inFence
      current.push(line)
      continue
    }
    if (inFence) {
      current.push(line)
      continue
    }
    if (isOpening(line)) {
      depth++
      current.push(line)
      continue
    }
    if (isRichClosingLine(line)) {
      if (depth > 0) depth--
      current.push(line)
      continue
    }
    if (depth === 0 && line.trim() === "|||") {
      columns.push(current.join("\n").trim())
      current = []
      continue
    }
    current.push(line)
  }
  columns.push(current.join("\n").trim())
  return columns
}

const RICH_MAX_DEPTH = 5

function sanitizeCombined(html: string): string {
  return DOMPurify.sanitize(html, {
    ADD_ATTR: [
      "data-jazz-id",
      "data-language",
      "data-line-numbers",
      "fetchpriority",
      "sizes",
    ],
  })
}

function renderRichMarkdown(markdown: string, depth: number): string {
  if (markdown.trim() === "") return ""
  if (depth > RICH_MAX_DEPTH) return coreMarkdownToSafeHtml(markdown)
  const blocks = extractRichBlocks(markdown)
  if (blocks.length === 0) return coreMarkdownToSafeHtml(markdown)
  const parts: string[] = []
  let cursor = 0
  for (const block of blocks) {
    const before = markdown.slice(cursor, block.start)
    if (before.trim() !== "") parts.push(coreMarkdownToSafeHtml(before))
    if (block.kind === "cols") {
      const renderedCols = splitColumnsTopLevel(block.inner).map((col) =>
        col.trim() === "" ? "" : renderRichMarkdown(col, depth + 1)
      )
      parts.push(buildColumnsHtml(block.layout, renderedCols))
    } else {
      const innerRendered =
        block.inner.trim() === ""
          ? ""
          : renderRichMarkdown(block.inner, depth + 1)
      parts.push(buildAlignHtml(block.layout, innerRendered))
    }
    cursor = block.end
  }
  const after = markdown.slice(cursor)
  if (after.trim() !== "") parts.push(coreMarkdownToSafeHtml(after))
  return sanitizeCombined(parts.join("\n"))
}

function coreMarkdownToSafeHtml(markdown: string): string {
  if (markdown.trim() === "") return ""
  const { text, maths } = extractSlideMath(markdown)
  const html = marked.parse(text, { async: false }) as string
  const withMath = maths.length > 0 ? restoreSlideMath(html, maths) : html
  return DOMPurify.sanitize(withMath, {
    ADD_ATTR: [
      "data-jazz-id",
      "data-language",
      "data-line-numbers",
      "fetchpriority",
      "sizes",
    ],
  })
}
