"use client"

import { EditorView, Decoration, WidgetType, type DecorationSet } from "@codemirror/view"
import { RangeSetBuilder, type Extension } from "@codemirror/state"
import { ViewPlugin, type ViewUpdate } from "@codemirror/view"

/**
 * iA Presenter-inspired paper theme for the deck markdown editor.
 * Warm paper background, mono prose, no gutters, subtle active-slide wash.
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
      padding: "28px 12px 120px 12px",
      maxWidth: "700px",
      margin: "0 auto",
    },
    ".cm-line": {
      padding: "1px 12px",
    },
    ".cm-activeLine": {
      backgroundColor: "transparent",
    },
    ".cm-selectionBackground, ::selection": {
      backgroundColor: "#d7e5fb !important",
    },
    ".cm-gutters": {
      display: "none",
    },
    "&.cm-focused": {
      outline: "none",
    },
    ".cm-scroller": {
      fontVariantLigatures: "none",
    },
    // Slide block wash (active slide)
    ".ia-slide-active": {
      backgroundColor: "#e9effc",
      borderRadius: "10px",
    },
    // Dim slide-break lines
    ".ia-slide-break": {
      color: "#a8a29a",
      letterSpacing: "0.2em",
    },
    // Heading markers in iA blue-grey
    ".ia-heading": {
      color: "#1f2937",
      fontWeight: "700",
    },
    ".ia-slide-badge": {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: "22px",
      height: "22px",
      borderRadius: "9999px",
      backgroundColor: "#e3e9f7",
      color: "#5b6b8c",
      fontSize: "12px",
      fontWeight: "600",
      marginRight: "8px",
      verticalAlign: "2px",
      userSelect: "none",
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

class SlideBadgeWidget extends WidgetType {
  constructor(readonly slideIndex: number) {
    super()
  }
  toDOM() {
    const span = document.createElement("span")
    span.className = "ia-slide-badge"
    span.textContent = String(this.slideIndex + 1)
    span.setAttribute("aria-hidden", "true")
    return span
  }
  ignoreEvent() {
    return true
  }
}

function buildSlideDecos(view: EditorView): DecorationSet {
  const builder = new RangeSetBuilder<Decoration>()
  const text = view.state.doc.toString()
  const ranges = getSlideRanges(text)
  if (ranges.length === 0) return builder.finish()

  const head = view.state.selection.main.head
  const active = findSlideIndexForOffset(ranges, head)

  for (const r of ranges) {
    const from = Math.min(r.from, view.state.doc.length)
    const to = Math.min(Math.max(r.to, from), view.state.doc.length)
    if (r.index === active && to > from) {
      builder.add(
        from,
        to,
        Decoration.mark({ class: "ia-slide-active" }),
      )
    }
    // Badge at slide start (line-wise). Only decorate if non-empty doc.
    try {
      const line = view.state.doc.lineAt(from)
      builder.add(
        line.from,
        line.from,
        Decoration.widget({
          widget: new SlideBadgeWidget(r.index),
          side: -1,
        }),
      )
    } catch {
      // doc may be empty; ignore
    }
  }
  return builder.finish()
}

const slideBlockPlugin = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet
    lastActive: number = -1
    onActiveChange: ((index: number) => void) | null = null
    constructor(view: EditorView) {
      this.decorations = buildSlideDecos(view)
      const text = view.state.doc.toString()
      this.lastActive = findSlideIndexForOffset(
        getSlideRanges(text),
        view.state.selection.main.head,
      )
    }
    update(update: ViewUpdate) {
      if (update.docChanged || update.selectionSet || update.viewportChanged) {
        this.decorations = buildSlideDecos(update.view)
        const text = update.view.state.doc.toString()
        const active = findSlideIndexForOffset(
          getSlideRanges(text),
          update.view.state.selection.main.head,
        )
        if (active !== this.lastActive) {
          this.lastActive = active
          this.onActiveChange?.(active)
        }
      }
    }
  },
  {
    decorations: (v) => v.decorations,
    provide: (plugin) =>
      EditorView.updateListener.of((update) => {
        // forward active-slide changes via facet stored on plugin value
        const val = update.view.plugin(plugin)
        if (!val) return
        // no-op: actual callback wired via `slideActiveListener` below
        void val
      }),
  },
)

/**
 * Extension that highlights the active slide block and reports
 * active-slide changes. `onActiveChange` is called only when index changes.
 */
export function slideActiveHighlight(
  onActiveChange?: (index: number) => void,
): Extension {
  const plugin = ViewPlugin.fromClass(
    class {
      decorations: DecorationSet
      lastActive: number
      constructor(view: EditorView) {
        this.decorations = buildSlideDecos(view)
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
          this.decorations = buildSlideDecos(update.view)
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
    { decorations: (v) => v.decorations },
  )
  // Keep base plugin import referenced to avoid dead-code elimination confusion
  void slideBlockPlugin
  return plugin
}
