import DOMPurify from "isomorphic-dompurify"
import { marked } from "marked"
import type { Tokens } from "marked"

import { extractSlideMath, restoreSlideMath } from "@/features/decks/render-slide-math"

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
    /\bdata-line-numbers\s*=\s*(?:"([^"]+)"|'([^']+)'|([^\s]+))/i,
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
        fenceInfo.language !== ""
          ? safeFenceLangToken(fenceInfo.language)
          : ""
      const langClass =
        langToken !== ""
          ? `language-${langToken}`
          : ""
      const lineNumbersAttr =
        fenceInfo.lineNumbers != null && fenceInfo.lineNumbers !== ""
          ? ` data-line-numbers="${escapeHtmlAttribute(fenceInfo.lineNumbers)}"`
          : ""
      const wrapperDataAttrs = [
        langToken !== "" ? ` data-language="${escapeHtmlAttribute(langToken)}"` : "",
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
const SAFE_HTML_CACHE_MAX = 200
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
  const { text, maths } = extractSlideMath(markdown)
  const html = marked.parse(text, { async: false }) as string
  const withMath = maths.length > 0 ? restoreSlideMath(html, maths) : html
  const safe = DOMPurify.sanitize(withMath, {
    ADD_ATTR: [
      "data-jazz-id",
      "data-language",
      "data-line-numbers",
      "fetchpriority",
      "sizes",
    ],
  })
  safeHtmlCacheSet(markdown, safe)
  return safe
}
