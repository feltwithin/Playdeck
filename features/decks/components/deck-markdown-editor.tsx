"use client"

/* eslint-disable react-hooks/refs -- Monaco listeners/commands are attached once on mount and close over stable wrappers; refs keep latest props without re-attaching */

import { useCallback, useEffect, useRef } from "react"
import Editor, { type BeforeMount, type OnMount } from "@monaco-editor/react"
import type * as monaco from "monaco-editor"

import { cn } from "@/design-system"

import type { ImageUploadFn } from "@/features/decks/monaco-image-utils"
import { insertSlideChunkAtOffsetWithMeta } from "@/features/decks/build-mcq-markdown"
import {
  findBadgeLineNumber,
  findSlideIndexForOffset,
  getSlideRanges,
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
  onReady?: (api: DeckEditorApi) => void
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
  automaticLayout: true,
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
  valueRef.current = value // Keep ref in sync with prop

  // Use refs for callbacks to avoid re-attaching editor listeners
  const onChangeRef = useRef(onChange)
  const onImageUploadRef = useRef(onImageUpload)
  const onActiveSlideChangeRef = useRef(onActiveSlideChange)
  onChangeRef.current = onChange
  onImageUploadRef.current = onImageUpload
  onActiveSlideChangeRef.current = onActiveSlideChange

  const refreshBadgesDecorationsAndActive = useCallback(() => {
    const editor = editorRef.current
    const monacoInstance = monacoRef.current
    const model = editor?.getModel()
    if (!editor || !model || !monacoInstance) return
    const text = model.getValue()

    // Slide badges: show the slide number only on each slide's first
    // non-blank line (mirrors the old gutter badges).
    const ranges = getSlideRanges(text)
    const badges = new Map<number, string>()
    for (const r of ranges) {
      const line = findBadgeLineNumber(text, r.from, r.to)
      if (!badges.has(line)) badges.set(line, String(r.index + 1))
    }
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

    // Active slide tracking (no visual highlight, callback only).
    const pos = editor.getPosition()
    if (pos) {
      const idx = findSlideIndexForOffset(
        ranges,
        model.getOffsetAt(pos),
      )
      if (idx !== lastActiveRef.current) {
        lastActiveRef.current = idx
        onActiveSlideChangeRef.current?.(idx)
      }
    }
  }, [])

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
    if (!editor || !model || !monacoInstance) return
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
      })
  }, [])

  const uploadImportedSlideAt = useCallback((blob: Blob, atOffset: number) => {
    void onImageUploadRef
      .current(blob, { mode: "imported-slide" })
      .then((result) => {
        if ("error" in result) return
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
      })
  }, [])

  const replaceOffsetRangeRef = useRef(replaceOffsetRange)
  replaceOffsetRangeRef.current = replaceOffsetRange

  const handleBeforeMount: BeforeMount = useCallback((m) => {
    monacoRef.current = m
    handleEditorWillMount(m)
  }, [])

  const handleMount: OnMount = useCallback(
    (editor, m) => {
      editorRef.current = editor
      monacoRef.current = m
      decorationsRef.current = editor.createDecorationsCollection()
      refreshBadgesDecorationsAndActive()
      queueMicrotask(() =>
        onActiveSlideChangeRef.current?.(lastActiveRef.current),
      )

      disposablesRef.current.push(
        editor.onDidChangeCursorPosition(() =>
          refreshBadgesDecorationsAndActive(),
        ),
      )
      editor.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.KeyB, () =>
        wrapWithRef.current("**", "**"),
      )
      editor.addCommand(m.KeyMod.CtrlCmd | m.KeyCode.KeyI, () =>
        wrapWithRef.current("*", "*"),
      )

      const dom = editor.getDomNode()
      if (dom) {
        const onPaste = (e: ClipboardEvent) => {
          const items = Array.from(e.clipboardData?.items ?? [])
          const imageItems = items.filter((item) =>
            item.type.startsWith("image/"),
          )
          if (imageItems.length === 0) return
          e.preventDefault()
          const model = editor.getModel()
          const pos = editor.getPosition()
          if (!model || !pos) return
          const docText = model.getValue()
          const offset = model.getOffsetAt(pos)
          if (isImportSlideAtPosition(docText, offset)) {
            const blob = imageItems[0]?.getAsFile()
            if (!blob) return
            uploadImportedSlideAt(blob, offset)
            return
          }
          let cursor = offset
          for (const item of imageItems) {
            const blob = item.getAsFile()
            if (!blob) continue
            uploadInlineAt(blob, cursor)
            // Advance past the placeholder this upload just inserted.
            cursor = editor.getModel()?.getValue().indexOf("]()", cursor) ?? cursor
            cursor += 3
          }
        }
        const onDrop = (e: DragEvent) => {
          const files = Array.from(e.dataTransfer?.files ?? [])
          const imageFiles = files.filter((f) => f.type.startsWith("image/"))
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
            uploadImportedSlideAt(file, dropOffset)
            return
          }
          let cursor = dropOffset
          for (const file of imageFiles) {
            uploadInlineAt(file, cursor)
            cursor = editor.getModel()?.getValue().indexOf("]()", cursor) ?? cursor
            cursor += 3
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
    [refreshBadgesDecorationsAndActive, uploadImportedSlideAt, uploadInlineAt],
  )

  // Dispose listeners/decorations on unmount to avoid leaks.
  useEffect(
    () => () => {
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
      valueRef.current = text
      onChangeRef.current(text)
      refreshBadgesDecorationsAndActive()
    },
    [refreshBadgesDecorationsAndActive],
  )

  const insertTextAtCursor = useCallback((text: string) => {
    const editor = editorRef.current
    const monacoInstance = monacoRef.current
    const model = editor?.getModel()
    if (!editor || !model || !monacoInstance) {
      if (!editor || !model) {
        onChangeRef.current(valueRef.current + text)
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
  }, [])

  const wrapSelection = useCallback(
    (before: string, after: string, placeholder = "") => {
      wrapWith(before, after, placeholder)
    },
    [wrapWith],
  )

  const appendSlideChunk = useCallback((chunk: string) => {
    const editor = editorRef.current
    const model = editor?.getModel()
    const current = model?.getValue() ?? valueRef.current
    const t = current.replace(/\s+$/, "")
    const next =
      t === ""
        ? `${chunk.replace(/\s+$/, "")}\n`
        : `${t}\n---\n\n${chunk.replace(/\s+$/, "")}\n`
    if (!editor || !model) {
      onChangeRef.current(next)
      return
    }
    const full = model.getFullModelRange()
    editor.executeEdits("append-slide", [
      { range: full, text: next, forceMoveMarkers: true },
    ])
    editor.setPosition(model.getPositionAt(next.length))
    editor.revealLineInCenter(model.getLineCount())
    editor.focus()
  }, [])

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
      onChangeRef.current(next)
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

  // Expose imperative API to parent (outline + syntax panel)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady
  useEffect(() => {
    onReadyRef.current?.({
      insertTextAtCursor,
      wrapSelection,
      appendSlideChunk,
      insertSlideChunkAtCursor,
      jumpToSlide,
    })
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
                onChangeRef.current(
                  latestValue.slice(0, change.from) +
                    change.insert +
                    latestValue.slice(change.to),
                )
                return
              }

              onChangeRef.current(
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
    [uploadImportedSlideAt, uploadInlineAt],
  )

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
          value={value}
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
