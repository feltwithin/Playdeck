"use client"

import {
  EditorView,
  Decoration,
  GutterMarker,
  gutter,
  type DecorationSet,
} from "@codemirror/view"
import { RangeSetBuilder, type Extension, type Text } from "@codemirror/state"
import { ViewPlugin, type ViewUpdate } from "@codemirror/view"

/**
 * iA Presenter-inspired paper theme for the deck markdown editor.
 * Warm paper background, mono prose, gutter badges on the side.
 * Cream theme is kept intentionally. No active-slide highlighting.
 */
export const iaPaperTheme = EditorView.theme(
  {
    "&": {
      backgroundColor: "var(--ia-paper, #f5f4f0)",
      color: "#33302b",
      fontSize: "14.5px",
      lineHeight: "1.65",
    },
    ".cm-content": {
      fontFamily:
        'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
      caretColor: "#2563eb",
      padding: "28px 12px 120px 8px",
      maxWidth: "700px",
      margin: "0 auto",
      tabSize: "2",
    },
    ".cm-line": {
      padding: "1px 12px",
    },
    ".cm-activeLine": {
      backgroundColor: "transparent",
    },
    ".cm-activeLineGutter": {
      backgroundColor: "transparent",
    },
    ".cm-selectionBackground, ::selection": {
      backgroundColor: "#d7e5fb !important",
    },
    ".cm-gutters": {
      backgroundColor: "transparent",
      border: "none",
    },
    ".cm-slide-gutter": {
      width: "36px",
    },
    ".cm-slide-gutter .cm-gutterElement": {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    "&.cm-focused": {
      outline: "none",
    },
    ".cm-scroller": {
      fontVariantLigatures: "none",
    },
    // Dim slide-break lines
    ".ia-slide-break": {
      color: "#a8a29a",
      letterSpacing: "0.2em",
    },
    // Headings
    ".ia-heading": {
      color: "#1f2937",
      fontWeight: "700",
    },
  },
  { dark: false },
)

export type SlideRange = { from: number; to: number; index: number }

/**
 * Split a markdown document into slide ranges using the same `\n---\n`
 * convention as `parseMarkdownDocumentToSlides`, but preserving offsets.
 * Leading `---\n` is treated as empty preamble and skipped.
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

// --- Gutter badges (side, never inline, never disappear while editing) ---

class SlideNumberMarker extends GutterMarker {
  constructor(readonly label: string) {
    super()
  }
  eq(other: SlideNumberMarker): boolean {
    return other instanceof SlideNumberMarker && other.label === this.label
  }
  toDOM() {
    const div = document.createElement("div")
    div.className = "ia-gutter-badge"
    div.style.display = "inline-flex"
    div.style.alignItems = "center"
    div.style.justifyContent = "center"
    div.style.width = "22px"
    div.style.height = "22px"
    div.style.borderRadius = "9999px"
    div.style.backgroundColor = "#e3e9f7"
    div.style.color = "#5b6b8c"
    div.style.fontSize = "12px"
    div.style.fontWeight = "600"
    div.style.userSelect = "none"
    div.textContent = this.label
    div.setAttribute("aria-hidden", "true")
    return div
  }
}

/**
 * Badge line for a slide: first non-blank line within [from, to].
 * `getSlideRanges` leaves a leading blank line when the doc uses
 * "\n---\n\n", so badging `r.from` directly puts the number on an empty
 * line above the title. Falls back to the start line so empty slides
 * still get a badge instead of disappearing.
 */
export function findBadgeLineNumber(
  doc: Text,
  from: number,
  to: number,
): number {
  const startLine = doc.lineAt(Math.min(from, doc.length)).number
  const endLine = doc.lineAt(Math.min(Math.max(to, 0), doc.length)).number
  for (let n = startLine; n <= endLine; n++) {
    const line = doc.line(n)
    if (line.from < from) continue
    if (line.text.trim() !== "") return n
  }
  return startLine
}

function buildSlideMarkers(view: EditorView) {
  const builder = new RangeSetBuilder<GutterMarker>()
  const text = view.state.doc.toString()
  const ranges = getSlideRanges(text)
  if (ranges.length === 0) return builder.finish()

  // Badge on first non-blank line of each slide (not on the blank line
  // left by "\n---\n\n"), deduped by line.
  const byLine = new Map<number, string>()
  for (const r of ranges) {
    try {
      const lineNumber = findBadgeLineNumber(view.state.doc, r.from, r.to)
      if (!byLine.has(lineNumber)) byLine.set(lineNumber, String(r.index + 1))
    } catch {
      // doc may be empty; ignore
    }
  }
  const sorted = [...byLine.entries()].sort((a, b) => a[0] - b[0])
  for (const [lineNumber, label] of sorted) {
    try {
      const line = view.state.doc.line(lineNumber)
      builder.add(line.from, line.from, new SlideNumberMarker(label))
    } catch {
      // line vanished mid-update; ignore
    }
  }
  return builder.finish()
}

/**
 * Gutter showing one muted-circle slide number per slide-start line.
 * Markers depend only on the document (not selection), so the badge for
 * the slide being edited never disappears.
 */
export const slideNumberGutter: Extension = gutter({
  class: "cm-slide-gutter",
  markers: (view) => buildSlideMarkers(view),
  initialSpacer: () => new SlideNumberMarker("00"),
})

// --- Syntax lines: headings / breaks (line-only plugin) ---

const HEADING_LINE_RE = /^#{1,6}\s+\S/
const BREAK_LINE_RE = /^---\s*$/

function buildSyntaxDecos(view: EditorView): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>()
  const doc = view.state.doc
  for (let n = 1; n <= doc.lines; n++) {
    const line = doc.line(n)
    const text = line.text
    if (text.trim() === "") continue
    if (BREAK_LINE_RE.test(text.trim())) {
      builder.add(line.from, line.from, Decoration.line({ class: "ia-slide-break" }))
      continue
    }
    if (HEADING_LINE_RE.test(text)) {
      builder.add(line.from, line.from, Decoration.line({ class: "ia-heading" }))
    }
  }
  return builder.finish()
}

const syntaxPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet
    constructor(view: EditorView) {
      this.decorations = buildSyntaxDecos(view)
    }
    update(update: ViewUpdate) {
      if (update.docChanged || update.viewportChanged) {
        this.decorations = buildSyntaxDecos(update.view)
      }
    }
  },
  { decorations: (v) => v.decorations },
)

/**
 * Extension that tracks the active slide and reports
 * active-slide changes. `onActiveChange` is called only when index changes.
 * No visual highlighting — badges in `slideNumberGutter` stay uniform
 * and the editor content has no active-slide wash.
 */
export function slideActiveHighlight(
  onActiveChange?: (index: number) => void,
): Extension {
  const plugin = ViewPlugin.fromClass(
    class {
      lastActive: number
      constructor(view: EditorView) {
        const text = view.state.doc.toString()
        this.lastActive = findSlideIndexForOffset(
          getSlideRanges(text),
          view.state.selection.main.head,
        )
        // report initial async to avoid setState-during-render
        if (onActiveChange) {
          const initial = this.lastActive
          queueMicrotask(() => onActiveChange(initial))
        }
      }
      update(update: ViewUpdate) {
        if (update.docChanged || update.selectionSet || update.viewportChanged) {
          const text = update.view.state.doc.toString()
          const active = findSlideIndexForOffset(
            getSlideRanges(text),
            update.view.state.selection.main.head,
          )
          if (active !== this.lastActive) {
            this.lastActive = active
            onActiveChange?.(active)
          }
        }
      }
    },
  )
  return [plugin, syntaxPlugin]
}
