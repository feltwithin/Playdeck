"use client"

/* eslint-disable react-hooks/refs -- CodeMirror callbacks need latest props via ref sync; extensions close over stable wrappers */

import { markdown } from "@codemirror/lang-markdown"
import { EditorSelection } from "@codemirror/state"
import { EditorView } from "@codemirror/view"
import { useCallback, useEffect, useMemo, useRef } from "react"
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror"

import { cn } from "@/design-system"

import { markdownFormattingKeymap } from "@/features/decks/codemirror-markdown-formatting"
import {
  imagePasteExtension,
  type ImageUploadFn,
  removeUploadingPlaceholderView,
} from "@/features/decks/codemirror-image-paste"
import { imageDropExtension } from "@/features/decks/codemirror-image-drop"
import { imageCommandExtension } from "@/features/decks/codemirror-image-command"
import {
  findBadgeLineNumber,
  getSlideRanges,
  iaPaperTheme,
  slideActiveHighlight,
  slideNumberGutter,
} from "@/features/decks/codemirror-ia-theme"
import {
  isImportSlideAtPosition,
  replaceSlideBodyAtPosition,
} from "@/features/decks/slide-markdown-editor-utils"

export type DeckEditorApi = {
  insertTextAtCursor: (text: string) => void
  wrapSelection: (before: string, after: string, placeholder?: string) => void
  appendSlideChunk: (chunk: string) => void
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
  const editorRef = useRef<ReactCodeMirrorRef>(null)
  const valueRef = useRef(value)
  valueRef.current = value // Keep ref in sync with prop

  const handleImageCommand = useCallback((insertAt: number) => {
    pendingInsertAtRef.current = insertAt
    fileInputRef.current?.click()
  }, [])

  // Use refs for callbacks to avoid recreating extensions
  const onChangeRef = useRef(onChange)
  const onImageUploadRef = useRef(onImageUpload)
  const onActiveSlideChangeRef = useRef(onActiveSlideChange)
  onChangeRef.current = onChange
  onImageUploadRef.current = onImageUpload
  onActiveSlideChangeRef.current = onActiveSlideChange

  const syncParentFromView = useCallback((nextValue: string) => {
    onChangeRef.current(nextValue)
  }, [])

  const stableOnImageUpload = useCallback<ImageUploadFn>(
    (blob, options) => onImageUploadRef.current(blob, options),
    [],
  )

  const stableOnActiveSlideChange = useCallback((index: number) => {
    onActiveSlideChangeRef.current?.(index)
  }, [])

  const extensions = useMemo(
    () => [
      markdown(),
      EditorView.lineWrapping,
      iaPaperTheme,
      slideNumberGutter,
      slideActiveHighlight(stableOnActiveSlideChange),
      markdownFormattingKeymap,
      imagePasteExtension(stableOnImageUpload, syncParentFromView),
      imageDropExtension(stableOnImageUpload, syncParentFromView),
      imageCommandExtension(handleImageCommand),
    ],
    [
      stableOnActiveSlideChange,
      stableOnImageUpload,
      syncParentFromView,
      handleImageCommand,
    ],
  )

  const insertTextAtCursor = useCallback(
    (text: string) => {
      const view = editorRef.current?.view
      if (!view) {
        onChangeRef.current(valueRef.current + text)
        return
      }
      const head = view.state.selection.main.head
      view.dispatch({
        changes: { from: head, insert: text },
        selection: EditorSelection.cursor(head + text.length),
        scrollIntoView: true,
      })
      syncParentFromView(view.state.doc.toString())
      view.focus()
    },
    [syncParentFromView],
  )

  const wrapSelection = useCallback(
    (before: string, after: string, placeholder = "") => {
      const view = editorRef.current?.view
      if (!view) return
      view.dispatch(
        view.state.changeByRange((range) => {
          if (range.from === range.to) {
            const insert = before + placeholder + after
            return {
              changes: { from: range.from, to: range.to, insert },
              range: EditorSelection.range(
                range.from + before.length,
                range.from + before.length + placeholder.length,
              ),
            }
          }
          const selected = view.state.sliceDoc(range.from, range.to)
          return {
            changes: {
              from: range.from,
              to: range.to,
              insert: before + selected + after,
            },
            range: EditorSelection.range(
              range.from + before.length,
              range.to + before.length,
            ),
          }
        }),
      )
      syncParentFromView(view.state.doc.toString())
      view.focus()
    },
    [syncParentFromView],
  )

  const appendSlideChunk = useCallback(
    (chunk: string) => {
      const view = editorRef.current?.view
      const current = view?.state.doc.toString() ?? valueRef.current
      const t = current.replace(/\s+$/, "")
      const next =
        t === "" ? `${chunk.replace(/\s+$/, "")}\n` : `${t}\n---\n\n${chunk.replace(/\s+$/, "")}\n`
      if (view) {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: next },
          selection: EditorSelection.cursor(next.length),
          scrollIntoView: true,
        })
        syncParentFromView(next)
        view.focus()
      } else {
        onChangeRef.current(next)
      }
    },
    [syncParentFromView],
  )

  const jumpToSlide = useCallback(
    (index: number) => {
      const view = editorRef.current?.view
      const docText = view?.state.doc.toString() ?? valueRef.current
      const ranges = getSlideRanges(docText)
      const r = ranges[Math.min(Math.max(0, index), Math.max(0, ranges.length - 1))]
      if (!r) return
      if (view) {
        const doc = view.state.doc
        let target = Math.min(r.from, doc.length)
        try {
          const badgeLine = findBadgeLineNumber(doc, r.from, r.to)
          target = Math.min(doc.line(badgeLine).from, doc.length)
        } catch {
          // fall back to range start
        }
        view.dispatch({
          selection: EditorSelection.cursor(target),
          effects: EditorView.scrollIntoView(target, { y: "start" }),
        })
        view.focus()
      }
    },
    [],
  )

  // Expose imperative API to parent (outline + syntax panel)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady
  useEffect(() => {
    onReadyRef.current?.({
      insertTextAtCursor,
      wrapSelection,
      appendSlideChunk,
      jumpToSlide,
    })
  }, [insertTextAtCursor, wrapSelection, appendSlideChunk, jumpToSlide])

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

      // Access the CM EditorView from the CodeMirror React component ref
      const view = editorRef.current?.view
      const currentDoc = valueRef.current
      const isImportSlide = isImportSlideAtPosition(currentDoc, insertAt)

      if (!view) {
        onImageUploadRef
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
        void onImageUploadRef
          .current(file, { mode: "imported-slide" })
          .then((result) => {
            if ("error" in result) return
            const updatedDoc = view.state.doc.toString()
            const change = replaceSlideBodyAtPosition(
              updatedDoc,
              insertAt,
              result.markdown,
            )
            view.dispatch({ changes: change })
            syncParentFromView(view.state.doc.toString())
          })
          .catch((err: unknown) => {
            console.error("imported-slide image upload failed", err)
          })
        return
      }

      const token = `uploading-${crypto.randomUUID()}`
      const placeholder = `![${token}]()\n`

      view.dispatch({
        changes: { from: insertAt, insert: placeholder },
      })
      syncParentFromView(view.state.doc.toString())

      onImageUploadRef
        .current(file, { mode: "inline" })
        .then((result) => {
          const current = view.state.doc.toString()
          const placeholderText = `![${token}]()`
          const placeholderStart = current.indexOf(placeholderText)

          if (placeholderStart === -1) return

          if ("error" in result) {
            removeUploadingPlaceholderView(view, token, syncParentFromView)
            return
          }
          const actualPlaceholder =
            placeholderText +
            (current[placeholderStart + placeholderText.length] === "\n"
              ? "\n"
              : "")
          view.dispatch({
            changes: {
              from: placeholderStart,
              to: placeholderStart + actualPlaceholder.length,
              insert: result.markdown + "\n",
            },
          })
          syncParentFromView(view.state.doc.toString())
        })
        .catch((err: unknown) => {
          console.error("inline image upload failed", err)
          removeUploadingPlaceholderView(view, token, syncParentFromView)
        })
    },
    [syncParentFromView],
  )

  return (
    <div className={cn("flex min-h-0 flex-col bg-[#f5f4f0]", className)}>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelected}
        aria-hidden
      />
      <CodeMirror
        ref={editorRef}
        theme="none"
        value={value}
        height="100%"
        className="min-h-0 flex-1 overflow-hidden bg-[#f5f4f0] [&_.cm-editor]:flex [&_.cm-editor]:min-h-0 [&_.cm-editor]:h-full [&_.cm-editor]:flex-col [&_.cm-editor]:bg-[#f5f4f0] [&_.cm-scroller]:h-full [&_.cm-scroller]:min-h-[260px] [&_.cm-scroller]:overflow-auto"
        extensions={extensions}
        onChange={onChange}
        basicSetup={{
          lineNumbers: false,
          foldGutter: false,
          dropCursor: true,
          allowMultipleSelections: false,
          highlightActiveLine: false,
          highlightActiveLineGutter: false,
          highlightSelectionMatches: false,
          searchKeymap: false,
        }}
      />
    </div>
  )
}
