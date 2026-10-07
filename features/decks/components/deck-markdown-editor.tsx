"use client"

/* eslint-disable react-hooks/refs -- Monaco listeners/commands are attached once on mount and close over stable wrappers; refs keep latest props without re-attaching */

import { useCallback, useEffect, useRef } from "react"
import Editor, { type BeforeMount, type OnMount } from "@monaco-editor/react"
import type * as monaco from "monaco-editor"

import { cn, toast } from "@/design-system"

import type { ImageUploadFn } from "@/features/decks/monaco-image-utils"
import { getDroppedImageBlobs, getPastedImageBlobs } from "@/features/decks/clipboard-image-utils"
import { insertSlideChunkAtOffsetWithMeta } from "@/features/decks/build-mcq-markdown"
import {
  findBadgeLineNumber,
  findSlideIndexForOffset,
  getSlideBadgeLines,
  getSlideRanges,
  type SlideRange,
} from "@/features/decks/slide-marker-utils"
import {
  isImportSlideAtPosition,
  replaceSlideBodyAtPosition,
} from "@/features/decks/slide-markdown-editor-utils"

// NOTE: Use @monaco-editor/react's default CDN loader. Bundling monaco
// locally via `loader.config({ monaco })` breaks under Turbopack/Next
// because Monaco workers are loaded via `new URL(..., import.meta.url)`
// which Turbopack can't bundle — it fails with
// "Failed to load worker script for label: editorWorkerService" and
// surfaces as `Uncaught (in promise) ErrorEvent` / `[object ErrorEvent]`.
// The CDN loader avoids worker bundling entirely (official Next.js path).

export type DeckEditorApi = {
  insertTextAtCursor: (text: string) => void
  wrapSelection: (before: string, after: string, placeholder?: string) => void
  appendSlideChunk: (chunk: string) => void
  insertSlideChunkAtCursor: (chunk: string) => void
  jumpToSlide: (index: number) => void
}

type Props = {
  value: string
  onChange: (value: string) => void
  onImageUpload: ImageUploadFn
  className?: string
  onActiveSlideChange?: (index: number) => void
  jumpTo?: { index: number; nonce: number } | null
  /** Called with the API once Monaco has mounted, and with `null` on
   * unmount, so callers never hold an API for a dead editor. */
  onReady?: (api: DeckEditorApi | null) => void
  /** Cursor/selection/scroll to restore on mount (e.g. back from Preview). */
  initialViewState?: monaco.editor.ICodeEditorViewState | null
  /** Slide to land on at mount; wins over `initialViewState` if it differs. */
  initialSlideIndex?: number
  /** Called on unmount with the editor's view state and active slide. */
  onSaveViewState?: (
    state: monaco.editor.ICodeEditorViewState,
    slideIndex: number,
  ) => void
}

const MONACO_OPTIONS: monaco.editor.IStandaloneEditorConstructionOptions = {
  fontFamily:
    'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
  fontSize: 14,
  lineHeight: 24,
  wordWrap: "on",
  wrappingIndent: "same",
  lineNumbers: "off",
  lineNumbersMinChars: 2,
  glyphMargin: false,
  folding: false,
  lineDecorationsWidth: 0,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  renderLineHighlight: "none",
  occurrencesHighlight: "off",
  selectionHighlight: false,
  scrollbar: { verticalScrollbarSize: 8, horizontalScrollbarSize: 8 },
  padding: { top: 28, bottom: 120 },
  // Explicit layout via ResizeObserver (see onMount): the built-in
  // automaticLayout polls on an interval and janks typing for no benefit
  // in a flex container we already observe.
  automaticLayout: false,
  quickSuggestions: false,
  suggestOnTriggerCharacters: false,
  tabCompletion: "off",
  wordBasedSuggestions: "off",
  links: false,
  stickyScroll: { enabled: false },
  cursorBlinking: "smooth",
  renderWhitespace: "none",
  ariaLabel: "Deck markdown editor",
}

// Expensive gutter/decoration work is debounced off the typing hot path.
const BADGE_REFRESH_MS = 250

function handleEditorWillMount(m: typeof monaco) {
  // Stored on a ref inside the component too (see below); defining the
  // theme here keeps beforeMount side-effect free for tests.
  m.editor.defineTheme("playdeck-paper", {
    base: "vs",
    inherit: true,
    rules: [
      { token: "markup.heading", foreground: "1f2937", fontStyle: "bold" },
      { token: "strong", foreground: "1f2937", fontStyle: "bold" },
      { token: "emphasis", foreground: "33302b", fontStyle: "italic" },
      { token: "string.link", foreground: "2563eb" },
    ],
    colors: {
      "editor.background": "#f5f4f0",
      "editor.foreground": "#33302b",
      "editor.lineHighlightBackground": "#00000000",
      "editorLineNumber.foreground": "#5b6b8c",
      "editorLineNumber.activeForeground": "#5b6b8c",
      "editor.selectionBackground": "#d7e5fb",
      "editor.inactiveSelectionBackground": "#d7e5fb80",
      "editorCursor.foreground": "#2563eb",
      "editorWidget.background": "#ffffff",
      "editorGutter.background": "#f5f4f0",
    },
  })
}

export function DeckMarkdownEditor({
  value,
  onChange,
  onImageUpload,
  className,
  onActiveSlideChange,
  jumpTo,
  onReady,
  initialViewState,
  initialSlideIndex,
  onSaveViewState,
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const pendingInsertAtRef = useRef<number | null>(null)
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null)
  const monacoRef = useRef<typeof monaco | null>(null)
  const decorationsRef =
    useRef<monaco.editor.IEditorDecorationsCollection | null>(null)
  const disposablesRef = useRef<monaco.IDisposable[]>([])
  const domCleanupRef = useRef<Array<() => void>>([])
  const badgeKeyRef = useRef("")
  const lastActiveRef = useRef(0)
  const valueRef = useRef(value)
  // Last text we notified the parent about. Lets external `value` updates
  // (remote sync, fallback inserts) through while ignoring our own echo.
  const notifiedRef = useRef(value)
  // Uncontrolled Monaco: the model is the source of truth after mount.
  // `value` is only the initial content + external sync signal.
  const initialValueRef = useRef(value)
  // Mount-time restore inputs, captured once like `initialValueRef`.
  const initialViewStateRef = useRef(initialViewState)
  const initialSlideIndexRef = useRef(initialSlideIndex)
  const badgeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Cache slide ranges by model version so cursor moves (no content
  // change) never re-split the document.
  const rangesCacheRef = useRef<{
    versionId: number
    ranges: SlideRange[]
  } | null>(null)
  valueRef.current = value // Keep ref in sync with prop

  // Use refs for callbacks to avoid re-attaching editor listeners
  const onChangeRef = useRef(onChange)
  const onImageUploadRef = useRef(onImageUpload)
  const onActiveSlideChangeRef = useRef(onActiveSlideChange)
  const onSaveViewStateRef = useRef(onSaveViewState)
  onChangeRef.current = onChange
  onImageUploadRef.current = onImageUpload
  onActiveSlideChangeRef.current = onActiveSlideChange
  onSaveViewStateRef.current = onSaveViewState
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady
  // Latest imperative API; handed to the parent only once Monaco is live.
  const apiRef = useRef<DeckEditorApi | null>(null)

  const notifyChange = useCallback((text: string) => {
    notifiedRef.current = text
    valueRef.current = text
    onChangeRef.current(text)
  }, [])

  const getCachedRanges = useCallback(
    (model: monaco.editor.ITextModel, text: string): SlideRange[] => {
      const cached = rangesCacheRef.current
      const versionId = model.getVersionId()
      if (cached && cached.versionId === versionId) return cached.ranges
      const ranges = getSlideRanges(text)
      rangesCacheRef.current = { versionId, ranges }
      return ranges
    },
    [],
  )

  // Cheap: cursor position -> active slide. Safe on every cursor move.
  const updateActiveSlide = useCallback(() => {
    const editor = editorRef.current
    const model = editor?.getModel()
    if (!editor || !model) return
    const pos = editor.getPosition()
    if (!pos) return
    const ranges = getCachedRanges(model, model.getValue())
    const idx = findSlideIndexForOffset(ranges, model.getOffsetAt(pos))
    if (idx !== lastActiveRef.current) {
      lastActiveRef.current = idx
      onActiveSlideChangeRef.current?.(idx)
    }
  }, [getCachedRanges])

  // Expensive: badge gutter + break decorations. Debounced — never on
  // the typing hot path, and never forces a relayout unless badges moved.
  const doBadgeRefresh = useCallback(() => {
    const editor = editorRef.current
    const monacoInstance = monacoRef.current
    const model = editor?.getModel()
    if (!editor || !model || !monacoInstance) return
    const text = model.getValue()

    // Slide badges: show the slide number only on each slide's first
    // non-blank line (mirrors the old gutter badges). Single pass.
    const badges = getSlideBadgeLines(text)
    const key = [...badges.entries()]
      .sort((a, b) => a[0] - b[0])
      .map(([line, label]) => `${line}:${label}`)
      .join(",")
    if (key !== badgeKeyRef.current) {
      badgeKeyRef.current = key
      editor.updateOptions({
        lineNumbers: (lineNumber: number) => badges.get(lineNumber) ?? "",
      })
    }

    // Dim slide-break lines.
    const next: monaco.editor.IModelDeltaDecoration[] = []
    const lines = text.split("\n")
    for (let i = 0; i < lines.length; i++) {
      if ((lines[i] ?? "").trim() === "---") {
        next.push({
          range: new monacoInstance.Range(i + 1, 1, i + 1, 1),
          options: { isWholeLine: true, className: "ia-slide-break" },
        })
      }
    }
    decorationsRef.current?.set(next)

    updateActiveSlide()
  }, [updateActiveSlide])

  const scheduleBadgeRefresh = useCallback(() => {
    if (badgeTimerRef.current) return
    badgeTimerRef.current = setTimeout(() => {
      badgeTimerRef.current = null
      doBadgeRefresh()
    }, BADGE_REFRESH_MS)
  }, [doBadgeRefresh])

  const wrapWith = useCallback(
    (before: string, after: string, placeholder = "") => {
      const editor = editorRef.current
      const monacoInstance = monacoRef.current
      const model = editor?.getModel()
      if (!editor || !model || !monacoInstance) return
      const selections = editor.getSelections()
      if (!selections || selections.length === 0) return
      const infos = selections.map((sel) => ({
        sel,
        selected: model.getValueInRange(sel),
      }))
      editor.executeEdits(
        "wrap",
        infos.map(({ sel, selected }) => ({
          range: sel,
          text:
            selected !== ""
              ? before + selected + after
              : before + placeholder + after,
          forceMoveMarkers: true,
        })),
      )
      editor.setSelections(
        infos.map(({ sel, selected }) => {
          if (selected !== "") {
            return new monacoInstance.Selection(
              sel.selectionStartLineNumber,
              sel.selectionStartColumn + before.length,
              sel.positionLineNumber,
              sel.positionColumn + before.length,
            )
          }
          const line = sel.positionLineNumber
          const col = sel.positionColumn + before.length
          return new monacoInstance.Selection(line, col, line, col + placeholder.length)
        }),
      )
      editor.focus()
    },
    [],
  )
  const wrapWithRef = useRef(wrapWith)
  wrapWithRef.current = wrapWith

  const replaceOffsetRange = useCallback(
    (from: number, to: number, insert: string) => {
      const editor = editorRef.current
      const monacoInstance = monacoRef.current
      const model = editor?.getModel()
      if (!editor || !model || !monacoInstance) return false
      editor.executeEdits("edit", [
        {
          range: new monacoInstance.Range(
            model.getPositionAt(from).lineNumber,
            model.getPositionAt(from).column,
            model.getPositionAt(to).lineNumber,
            model.getPositionAt(to).column,
          ),
          text: insert,
          forceMoveMarkers: true,
        },
      ])
      return true
    },
    [],
  )

  const uploadInlineAt = useCallback((blob: Blob, atOffset: number) => {
    const editor = editorRef.current
    const monacoInstance = monacoRef.current
    const model = editor?.getModel()
    if (!editor || !model || !monacoInstance) return 0
    const token = `uploading-${crypto.randomUUID()}`
    const placeholder = `![${token}]()`
    const at = model.getPositionAt(atOffset)
    editor.executeEdits("paste-image", [
      {
        range: new monacoInstance.Range(
          at.lineNumber,
          at.column,
          at.lineNumber,
          at.column,
        ),
        text: placeholder,
        forceMoveMarkers: true,
      },
    ])
    const removePlaceholder = () => {
      const m = editorRef.current?.getModel()
      const monacoNow = monacoRef.current
      if (!m || !monacoNow) return
      const current = m.getValue()
      const start = current.indexOf(`![${token}]()`)
      if (start === -1) return
      const from = m.getPositionAt(start)
      const to = m.getPositionAt(start + placeholder.length)
      editorRef.current?.executeEdits("paste-image-error", [
        {
          range: new monacoNow.Range(
            from.lineNumber,
            from.column,
            to.lineNumber,
            to.column,
          ),
          text: "",
          forceMoveMarkers: true,
        },
      ])
    }
    void onImageUploadRef
      .current(blob, { mode: "inline" })
      .then((result) => {
        const m = editorRef.current?.getModel()
        const monacoNow = monacoRef.current
        if (!m || !monacoNow) return
        const current = m.getValue()
        const start = current.indexOf(`![${token}]()`)
        if (start === -1) return
        const from = m.getPositionAt(start)
        const to = m.getPositionAt(start + placeholder.length)
        if ("error" in result) {
          editorRef.current?.executeEdits("paste-image-error", [
            {
              range: new monacoNow.Range(
                from.lineNumber,
                from.column,
                to.lineNumber,
                to.column,
              ),
              text: "",
              forceMoveMarkers: true,
            },
          ])
          toast.error("Image upload failed", { description: result.error })
          return
        }
        editorRef.current?.executeEdits("paste-image-done", [
          {
            range: new monacoNow.Range(
              from.lineNumber,
              from.column,
              to.lineNumber,
              to.column,
            ),
            text: result.markdown,
            forceMoveMarkers: true,
          },
        ])
      })
      .catch((err: unknown) => {
        console.error("inline image upload failed", err)
        removePlaceholder()
        toast.error("Image upload failed", {
          description: err instanceof Error ? err.message : "Upload failed",
        })
      })
    // Synchronous insert length so multi-image pastes can advance the
    // cursor deterministically without re-scanning the model.
    return placeholder.length
  }, [])

  const uploadImportedSlideAt = useCallback((blob: Blob, atOffset: number) => {
    void onImageUploadRef
      .current(blob, { mode: "imported-slide" })
      .then((result) => {
        if ("error" in result) {
          toast.error("Image upload failed", { description: result.error })
          return
        }
        const m = editorRef.current?.getModel()
        const monacoNow = monacoRef.current
        if (!m || !monacoNow) return
        const change = replaceSlideBodyAtPosition(
          m.getValue(),
          atOffset,
          result.markdown,
        )
        const from = m.getPositionAt(change.from)
        const to = m.getPositionAt(change.to)
        editorRef.current?.executeEdits("imported-slide-image", [
          {
            range: new monacoNow.Range(
              from.lineNumber,
              from.column,
              to.lineNumber,
              to.column,
            ),
            text: change.insert,
            forceMoveMarkers: true,
          },
        ])
      })
      .catch((err: unknown) => {
        console.error("imported-slide image upload failed", err)
        toast.error("Image upload failed", {
          description: err instanceof Error ? err.message : "Upload failed",
        })
      })
  }, [])

  const replaceOffsetRangeRef = useRef(replaceOffsetRange)
  replaceOffsetRangeRef.current = replaceOffsetRange

  const handleBeforeMount: BeforeMount = useCallback((m) => {
    monacoRef.current = m
    handleEditorWillMount(m)
  }, [])

  const jumpToSlide = useCallback((index: number) => {
    const editor = editorRef.current
    const model = editor?.getModel()
    if (!editor || !model) return
    const docText = model.getValue()
    const ranges = getSlideRanges(docText)
    const r = ranges[Math.min(Math.max(0, index), Math.max(0, ranges.length - 1))]
    if (!r) return
    const line = findBadgeLineNumber(docText, r.from, r.to)
    editor.revealLineInCenter(line)
    editor.setPosition({ lineNumber: line, column: 1 })
    editor.focus()
  }, [])

  const handleMount: OnMount = useCallback(
    (editor, m) => {
      editorRef.current = editor
      monacoRef.current = m
      decorationsRef.current = editor.createDecorationsCollection()

      // Back from Preview: restore the exact cursor/selection/scroll, unless
      // the user moved to a different slide there — then land on that one.
      const viewState = initialViewStateRef.current
      if (viewState) {
        editor.restoreViewState(viewState)
        editor.focus()
      }
      const targetSlide = initialSlideIndexRef.current
      if (targetSlide != null) {
        const model = editor.getModel()
        const pos = editor.getPosition()
        const cursorSlide =
          model && pos
            ? findSlideIndexForOffset(
                getSlideRanges(model.getValue()),
                model.getOffsetAt(pos),
              )
            : 0
        if (cursorSlide !== targetSlide) jumpToSlide(targetSlide)
      }

      // Seeds lastActiveRef from the real cursor (not a stale 0) before the
      // parent is told which slide is active.
      doBadgeRefresh()
      queueMicrotask(() =>
        onActiveSlideChangeRef.current?.(lastActiveRef.current),
      )
      // Exposed only now: before mount every API call would be a no-op.
      if (apiRef.current) onReadyRef.current?.(apiRef.current)

      disposablesRef.current.push(
        // Cheap active-slide tracking only — badges/decorations refresh
        // on content change (debounced), never on cursor movement.
        editor.onDidChangeCursorPosition(() => updateActiveSlide()),
      )
      editor.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.KeyB, () =>
        wrapWithRef.current("**", "**"),
      )
      editor.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.KeyI, () =>
        wrapWithRef.current("*", "*"),
      )

      const dom = editor.getDomNode()
      if (dom) {
        // Explicit layout on container resize (automaticLayout disabled).
        if (typeof ResizeObserver !== "undefined") {
          const ro = new ResizeObserver(() => editor.layout())
          ro.observe(dom)
          domCleanupRef.current.push(() => ro.disconnect())
        }
        const onPaste = (e: ClipboardEvent) => {
          // DIAGNOSTIC (temporary): trace what the clipboard carries.
          console.debug("[playdeck:paste:editor] types=", [
            ...(e.clipboardData?.types ?? []),
          ])
          const imageBlobs = getPastedImageBlobs(e)
          console.debug(
            "[playdeck:paste:editor] imageBlobs=",
            imageBlobs.length,
          )
          if (imageBlobs.length === 0) return
          e.preventDefault()
          const model = editor.getModel()
          const pos = editor.getPosition()
          if (!model || !pos) return
          const docText = model.getValue()
          const offset = model.getOffsetAt(pos)
          if (isImportSlideAtPosition(docText, offset)) {
            const blob = imageBlobs[0]
            if (!blob) return
            if (imageBlobs.length > 1) {
              toast.info("Only the first image was used on this #import slide")
            }
            uploadImportedSlideAt(blob, offset)
            return
          }
          if (imageBlobs.length > 1) {
            toast.info(`Uploading ${imageBlobs.length} images…`)
          }
          let cursor = offset
          for (const blob of imageBlobs) {
            cursor += uploadInlineAt(blob, cursor)
          }
        }
        const onDrop = (e: DragEvent) => {
          const imageFiles = getDroppedImageBlobs(e)
          if (imageFiles.length === 0) return
          e.preventDefault()
          const model = editor.getModel()
          if (!model) return
          const target = editor.getTargetAtClientPoint(e.clientX, e.clientY)
          const dropPos =
            target?.position ?? editor.getPosition() ?? { lineNumber: 1, column: 1 }
          const dropOffset = model.getOffsetAt(dropPos)
          const docText = model.getValue()
          if (isImportSlideAtPosition(docText, dropOffset)) {
            const file = imageFiles[0]
            if (!file) return
            if (imageFiles.length > 1) {
              toast.info("Only the first image was used on this #import slide")
            }
            uploadImportedSlideAt(file, dropOffset)
            return
          }
          if (imageFiles.length > 1) {
            toast.info(`Uploading ${imageFiles.length} images…`)
          }
          let cursor = dropOffset
          for (const file of imageFiles) {
            cursor += uploadInlineAt(file, cursor)
          }
        }
        const onKeyDown = (e: KeyboardEvent) => {
          if (e.key !== "Enter") return
          const model = editor.getModel()
          const pos = editor.getPosition()
          if (!model || !pos) return
          const lineText = model.getLineContent(pos.lineNumber)
          if (lineText.trim() !== "/image") return
          e.preventDefault()
          e.stopPropagation()
          const lineStart = model.getOffsetAt({
            lineNumber: pos.lineNumber,
            column: 1,
          })
          const lineEnd = model.getOffsetAt({
            lineNumber: pos.lineNumber,
            column: lineText.length + 1,
          })
          const deleteFrom = pos.lineNumber > 1 ? lineStart - 1 : lineStart
          replaceOffsetRangeRef.current(deleteFrom, lineEnd, "")
          pendingInsertAtRef.current = deleteFrom
          setTimeout(() => fileInputRef.current?.click(), 0)
        }
        dom.addEventListener("paste", onPaste)
        dom.addEventListener("drop", onDrop)
        dom.addEventListener("keydown", onKeyDown)
        domCleanupRef.current.push(() => {
          dom.removeEventListener("paste", onPaste)
          dom.removeEventListener("drop", onDrop)
          dom.removeEventListener("keydown", onKeyDown)
        })
      }
    },
    [
      doBadgeRefresh,
      jumpToSlide,
      updateActiveSlide,
      uploadImportedSlideAt,
      uploadInlineAt,
    ],
  )

  // Dispose listeners/decorations on unmount to avoid leaks.
  useEffect(
    () => () => {
      if (badgeTimerRef.current) {
        clearTimeout(badgeTimerRef.current)
        badgeTimerRef.current = null
      }
      // Our cleanup runs before <Editor>'s own dispose (parent-first), but
      // don't let a disposed editor break unmount if that ever changes.
      let viewState: monaco.editor.ICodeEditorViewState | null = null
      try {
        viewState = editorRef.current?.saveViewState() ?? null
      } catch {
        viewState = null
      }
      if (viewState) {
        onSaveViewStateRef.current?.(viewState, lastActiveRef.current)
      }
      onReadyRef.current?.(null)
      for (const fn of domCleanupRef.current) fn()
      domCleanupRef.current = []
      for (const d of disposablesRef.current) d.dispose()
      disposablesRef.current = []
      decorationsRef.current?.clear()
      decorationsRef.current = null
      editorRef.current = null
      monacoRef.current = null
    },
    [],
  )

  const handleMonacoChange = useCallback(
    (next: string | undefined) => {
      const text = next ?? ""
      notifyChange(text)
      // Badges/decorations lag typing by design; the model itself
      // (and the cursor) stays instant.
      scheduleBadgeRefresh()
    },
    [notifyChange, scheduleBadgeRefresh],
  )

  const insertTextAtCursor = useCallback((text: string) => {
    const editor = editorRef.current
    const monacoInstance = monacoRef.current
    const model = editor?.getModel()
    if (!editor || !model || !monacoInstance) {
      if (!editor || !model) {
        notifyChange(valueRef.current + text)
        return
      }
      return
    }
    const sel = editor.getSelection()
    const range = sel
      ? new monacoInstance.Range(
          sel.selectionStartLineNumber,
          sel.selectionStartColumn,
          sel.positionLineNumber,
          sel.positionColumn,
        )
      : new monacoInstance.Range(1, 1, 1, 1)
    const startOffset = model.getOffsetAt({
      lineNumber: range.startLineNumber,
      column: range.startColumn,
    })
    editor.executeEdits("insert", [
      { range, text, forceMoveMarkers: true },
    ])
    editor.setPosition(model.getPositionAt(startOffset + text.length))
    editor.focus()
  }, [notifyChange])

  const wrapSelection = useCallback(
    (before: string, after: string, placeholder = "") => {
      wrapWith(before, after, placeholder)
    },
    [wrapWith],
  )

  const appendSlideChunk = useCallback((chunk: string) => {
    const clean = chunk.replace(/\s+$/, "")
    const editor = editorRef.current
    const model = editor?.getModel()
    const current = model?.getValue() ?? valueRef.current
    if (!editor || !model) {
      const t = current.replace(/\s+$/, "")
      notifyChange(t === "" ? `${clean}\n` : `${t}\n---\n\n${clean}\n`)
      return
    }
    if (current.trim() === "") {
      const full = model.getFullModelRange()
      const text = `${clean}\n`
      editor.executeEdits("append-slide", [
        { range: full, text, forceMoveMarkers: true },
      ])
      editor.setPosition(model.getPositionAt(text.length))
      editor.revealLineInCenter(model.getLineCount())
      editor.focus()
      return
    }
    // Minimal edit: replace trailing whitespace at the end of the doc
    // with the separator + chunk. The untouched prefix keeps its undo
    // history and never flickers.
    const trailingWs = current.match(/\s*$/)?.[0].length ?? 0
    const fromOffset = current.length - trailingWs
    const insert = `\n---\n\n${clean}\n`
    const from = model.getPositionAt(fromOffset)
    const to = model.getPositionAt(current.length)
    editor.executeEdits("append-slide", [
      {
        range: {
          startLineNumber: from.lineNumber,
          startColumn: from.column,
          endLineNumber: to.lineNumber,
          endColumn: to.column,
        },
        text: insert,
        forceMoveMarkers: true,
      },
    ])
    editor.setPosition(model.getPositionAt(fromOffset + insert.length))
    editor.revealLineInCenter(model.getLineCount())
    editor.focus()
  }, [notifyChange])

  const insertSlideChunkAtCursor = useCallback((chunk: string) => {
    const editor = editorRef.current
    const model = editor?.getModel()
    const current = model?.getValue() ?? valueRef.current
    const offset = (() => {
      if (!editor || !model) return current.length
      const pos = editor.getPosition()
      if (!pos) return current.length
      return model.getOffsetAt(pos)
    })()
    const { text: next, insertEnd } = insertSlideChunkAtOffsetWithMeta(
      current,
      offset,
      chunk,
    )
    if (!editor || !model) {
      notifyChange(next)
      return
    }
    const full = model.getFullModelRange()
    editor.executeEdits("insert-slide-at-cursor", [
      { range: full, text: next, forceMoveMarkers: true },
    ])
    const clampedEnd = Math.max(0, Math.min(next.length, insertEnd))
    editor.setPosition(model.getPositionAt(clampedEnd))
    editor.revealLineInCenter(model.getPositionAt(clampedEnd).lineNumber)
    editor.focus()
  }, [notifyChange])

  // Expose imperative API to parent (outline + syntax panel). Before
  // Monaco mounts this only stashes it; handleMount hands it over.
  useEffect(() => {
    apiRef.current = {
      insertTextAtCursor,
      wrapSelection,
      appendSlideChunk,
      insertSlideChunkAtCursor,
      jumpToSlide,
    }
    if (editorRef.current) onReadyRef.current?.(apiRef.current)
  }, [
    insertTextAtCursor,
    wrapSelection,
    appendSlideChunk,
    insertSlideChunkAtCursor,
    jumpToSlide,
  ])

  // External jump request (thumbnail click)
  useEffect(() => {
    if (!jumpTo) return
    jumpToSlide(jumpTo.index)
  }, [jumpTo, jumpToSlide])

  const handleFileSelected = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      e.target.value = ""
      if (!file) {
        pendingInsertAtRef.current = null
        return
      }

      const insertAt = pendingInsertAtRef.current ?? 0
      pendingInsertAtRef.current = null

      const editor = editorRef.current
      const model = editor?.getModel()
      const currentDoc = model?.getValue() ?? valueRef.current
      const isImportSlide = isImportSlideAtPosition(currentDoc, insertAt)

      if (!editor || !model) {
        void onImageUploadRef
          .current(file, {
            mode: isImportSlide ? "imported-slide" : "inline",
          })
          .then((result) => {
            if ("markdown" in result) {
              const latestValue = valueRef.current
              if (isImportSlide) {
                const change = replaceSlideBodyAtPosition(
                  latestValue,
                  insertAt,
                  result.markdown,
                )
                notifyChange(
                  latestValue.slice(0, change.from) +
                    change.insert +
                    latestValue.slice(change.to),
                )
                return
              }

              notifyChange(
                latestValue.slice(0, insertAt) +
                  `${result.markdown}\n` +
                  latestValue.slice(insertAt),
              )
            }
          })
          .catch((err: unknown) => {
            console.error("image upload failed (no editor view)", err)
          })
        return
      }

      if (isImportSlide) {
        uploadImportedSlideAt(file, insertAt)
        return
      }

      uploadInlineAt(file, insertAt)
    },
    [notifyChange, uploadImportedSlideAt, uploadInlineAt],
  )

  // External value sync (remote update, fallback insert while Monaco was
  // unmounted). Our own keystrokes already live in the model, so the echo
  // is skipped — this is what stops the cursor fight.
  useEffect(() => {
    const editor = editorRef.current
    const model = editor?.getModel()
    if (!editor || !model) return
    if (value === notifiedRef.current) return
    if (model.getValue() === value) {
      notifiedRef.current = value
      return
    }
    notifiedRef.current = value
    valueRef.current = value
    editor.executeEdits("external-sync", [
      { range: model.getFullModelRange(), text: value, forceMoveMarkers: true },
    ])
    scheduleBadgeRefresh()
  }, [value, scheduleBadgeRefresh])

  return (
    <div className={cn("playdeck-monaco flex min-h-0 flex-col bg-[#f5f4f0]", className)}>
      <style>{`.playdeck-monaco .monaco-editor .line-numbers{color:#5b6b8c!important;font-weight:600;font-size:12px}.playdeck-monaco .monaco-editor .ia-slide-break{color:#a8a29a!important;letter-spacing:.2em}.playdeck-monaco .monaco-editor,.playdeck-monaco .monaco-editor-background,.playdeck-monaco .monaco-editor .margin{background-color:#f5f4f0}`}</style>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelected}
        aria-hidden
      />
      <div className="min-h-0 min-h-[260px] flex-1 overflow-hidden">
        <Editor
          height="100%"
          language="markdown"
          theme="playdeck-paper"
          // Uncontrolled: the model owns typing after mount. `value` only
          // seeds the initial content and drives the external-sync effect
          // above — never the per-keystroke echo.
          defaultValue={initialValueRef.current}
          options={MONACO_OPTIONS}
          onChange={handleMonacoChange}
          beforeMount={handleBeforeMount}
          onMount={handleMount}
          loading={
            <div
              role="status"
              aria-label="Loading editor"
              className="flex h-full items-center justify-center text-sm text-neutral-500"
            >
              Loading editor…
            </div>
          }
        />
      </div>
    </div>
  )
}
