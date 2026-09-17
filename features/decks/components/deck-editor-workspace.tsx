"use client"

import {
  startTransition,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
} from "react"

import dynamic from "next/dynamic"

import { replaceSlidesFromMarkdown } from "@/features/firestore/deck-mutations"
import { useAuthUser } from "@/features/firestore/auth-provider"
import { getFirebaseDb } from "@/features/firestore/firebase-app"
import {
  createLocalImportedSlideRecord,
  ensureImportedSlideUploaded,
  getImportedSlideRecord,
  subscribeToImportedSlideChanges,
} from "@/features/decks/local-imported-slide-store"
import {
  buildImportedSlideDirective,
  extractLocalImportedSlideIds,
  replaceImportedSlideSource,
} from "@/features/decks/parse-slide-import"
import type { DeckSlideView } from "@/features/decks/deck-types"
import { uploadSlideImage } from "@/features/decks/uploadthing-image-upload"
import type { ImageUploadFn } from "@/features/decks/monaco-image-utils"
import {
  deckSlidesToRevealModels,
  markdownMatchesSlides,
  parseMarkdownDocumentToSlides,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import type { DeckEditorApi } from "@/features/decks/components/deck-markdown-editor"
import { McqBuilderDialog } from "@/features/decks/components/mcq-builder-dialog"
import { insertSlideChunkAtOffset } from "@/features/decks/build-mcq-markdown"
import { DeckSlideOutlinePanel } from "@/features/decks/components/deck-slide-outline-panel"
import {
  DeckSyntaxHelpPanel,
  type SyntaxInsert,
} from "@/features/decks/components/deck-syntax-help-panel"
import { extractJazzImageIds } from "@/features/slides/jazz-image-ids"
import { DeckRevealPreview } from "@/features/slides/deck-reveal-preview"
import { useDebouncedValue } from "@/features/decks/use-debounced-value"
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  cn,
  toast,
} from "@/design-system"
import { getPastedImageBlobs } from "@/features/decks/clipboard-image-utils"
import {
  deleteToken,
  hasPendingImageUpload,
  replaceToken,
} from "@/features/decks/monaco-image-utils"
import {
  insertTextAtSlideEnd,
  replaceSlideBodyAtPosition,
} from "@/features/decks/slide-markdown-editor-utils"
import {
  getBattleRoyaleQuestionIndices,
  parsedSlidesToMarkdown,
  shuffleItemsAtIndices,
} from "@/features/decks/battle-royale-shuffle"
import { parseImportedSlideBody } from "@/features/decks/parse-slide-import"

const AUTOSAVE_MS = 1500
const PREVIEW_DEBOUNCE_MS = 250

// Monaco pulls in a ~2MB client-only bundle; split it off the initial
// chunk and skip SSR (it touches window on import).
const DeckMarkdownEditor = dynamic(
  () =>
    import("@/features/decks/components/deck-markdown-editor").then(
      (m) => m.DeckMarkdownEditor,
    ),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Loading editor"
        className="flex h-full min-h-50 items-center justify-center bg-[#f5f4f0] text-sm text-neutral-500"
      >
        Loading editor…
      </div>
    ),
  },
)

function initialMarkdown(slides: DeckSlideView[]): string {
  if (slides.length === 0) return "# Slide\n\n"
  return slidesToMarkdownDocument(slides)
}

/** Cheap content hash for Reveal re-init. Replaces serializing every
 * slide's HTML on each change — same signal (debounced content changed)
 * at O(chars) instead of O(rendered html). */
function hashMarkdown(s: string): string {
  let h = 5381
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) | 0
  }
  return `${s.length}:${(h >>> 0).toString(36)}`
}

type Props = {
  deckId: string
  slides: DeckSlideView[]
  onEditorStateChange?: (state: {
    isDirty: boolean
    hasPendingUploads: boolean
    isSaving: boolean
  }) => void
}

export function DeckEditorWorkspace({
  deckId,
  slides,
  onEditorStateChange,
}: Props) {
  const { user } = useAuthUser()
  const [markdown, setMarkdown] = useState(() => initialMarkdown(slides))
  const [lastSavedMarkdown, setLastSavedMarkdown] = useState(() =>
    initialMarkdown(slides),
  )
  const [error, setError] = useState<string | undefined>()
  const [pendingImportedUploads, setPendingImportedUploads] = useState(0)
  const [pending, startSaveTransition] = useTransition()

  // iA layout state: thumbnails-first, preview on demand
  const [mode, setMode] = useState<"write" | "preview">("write")
  const [mcqBuilderOpen, setMcqBuilderOpen] = useState(false)
  const [activeSlide, setActiveSlide] = useState(0)
  const [jumpTo, setJumpTo] = useState<{ index: number; nonce: number } | null>(
    null,
  )
  const [pendingShuffle, setPendingShuffle] = useState<{
    markerIndex: number
    count: number
  } | null>(null)
  const editorApiRef = useRef<DeckEditorApi | null>(null)

  const markdownRef = useRef(markdown)
  const lastSavedRef = useRef(lastSavedMarkdown)
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const userRef = useRef(user)
  const serverSlidesRef = useRef(slides)
  const activeSlideRef = useRef(activeSlide)
  const handleImageUploadRef = useRef<ImageUploadFn | null>(null)
  /* eslint-disable react-hooks/refs -- sync refs during render avoids autosave / image-upload races */
  userRef.current = user
  serverSlidesRef.current = slides
  activeSlideRef.current = activeSlide
  // Sync refs immediately (not in effect) to avoid race conditions
  markdownRef.current = markdown
  lastSavedRef.current = lastSavedMarkdown
  /* eslint-enable react-hooks/refs */

  const slidesSyncKey = useMemo(
    // Content only: slide ids are reused across saves and updatedAt is
    // deck-level, so neither may invalidate the clean/dirty comparison.
    () => slides.map((s) => `${s.title}	${s.body}`).join("\n"),
    [slides],
  )

  // External sync: only apply if local is clean and content actually differs
  useEffect(() => {
    // Only sync from server if we haven't made local changes
    if (markdown !== lastSavedMarkdown) return
    const next = initialMarkdown(slides)
    if (next === markdown) return
    if (markdownMatchesSlides(markdown, slides)) return
    startTransition(() => {
      setMarkdown(next)
      setLastSavedMarkdown(next)
    })
  }, [slidesSyncKey, slides, markdown, lastSavedMarkdown])

  const saveMarkdown = useCallback(
    (current: string) => {
      const lastSaved = lastSavedRef.current
      const uid = userRef.current?.uid
      if (current === lastSaved) return
      if (hasPendingImageUpload(current)) return
      if (!uid) return
      const db = getFirebaseDb()
      if (!db) return

      startSaveTransition(async () => {
        const r = await replaceSlidesFromMarkdown(
          db,
          uid,
          deckId,
          current,
          serverSlidesRef.current,
        )
        if (!r.ok) {
          setError(r.error)
          return
        }
        setError(undefined)
        setLastSavedMarkdown(current)
      })
    },
    [deckId],
  )

  // Save newly resolved images immediately so refresh/live snapshots can't race them.
  useEffect(() => {
    if (markdown === lastSavedMarkdown) return
    if (hasPendingImageUpload(markdown)) return

    const currentIds = extractJazzImageIds(markdown)
    if (currentIds.length === 0) return

    const savedIds = new Set(extractJazzImageIds(lastSavedMarkdown))
    const hasNewResolvedImage = currentIds.some((id) => !savedIds.has(id))
    if (!hasNewResolvedImage) return

    saveMarkdown(markdown)
  }, [lastSavedMarkdown, markdown, saveMarkdown])

  // Autosave effect - debounced save to Firestore
  useEffect(() => {
    // Clear any existing timer
    if (autosaveTimerRef.current) {
      clearTimeout(autosaveTimerRef.current)
      autosaveTimerRef.current = null
    }

    // Nothing to save if clean
    if (markdown === lastSavedMarkdown) return

    autosaveTimerRef.current = setTimeout(() => {
      autosaveTimerRef.current = null
      // Re-read refs at execution time to get latest values
      const current = markdownRef.current
      saveMarkdown(current)
    }, AUTOSAVE_MS)

    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current)
        autosaveTimerRef.current = null
      }
    }
  }, [deckId, lastSavedMarkdown, markdown, saveMarkdown])

  // Save on unmount
  useEffect(() => {
    return () => {
      if (autosaveTimerRef.current) {
        clearTimeout(autosaveTimerRef.current)
      }
      const current = markdownRef.current
      saveMarkdown(current)
    }
  }, [deckId, saveMarkdown])

  const parsed = useMemo(
    () => parseMarkdownDocumentToSlides(markdown),
    [markdown],
  )
  // Phase 3: debounce the expensive marked+sanitize pipeline so typing stays
  // responsive; outline/preview/thumbnails lag ≤150ms by design. Cheap
  // `parsed` above stays immediate for cursor/active-index math.
  const debouncedMarkdown = useDebouncedValue(markdown, PREVIEW_DEBOUNCE_MS)
  const debouncedParsed = useMemo(
    () => parseMarkdownDocumentToSlides(debouncedMarkdown),
    [debouncedMarkdown],
  )
  const nonEmptyParsed = useMemo(
    () =>
      debouncedParsed.filter(
        (s) => s.title.trim() !== "" || s.body.trim() !== "",
      ),
    [debouncedParsed],
  )
  const revealModels = useMemo(
    () => deckSlidesToRevealModels(nonEmptyParsed),
    [nonEmptyParsed],
  )
  const outlineModels = useMemo(
    () => deckSlidesToRevealModels(debouncedParsed),
    [debouncedParsed],
  )
  const slidesContentKey = useMemo(
    () => hashMarkdown(debouncedMarkdown),
    [debouncedMarkdown],
  )

  const isDirty = markdown !== lastSavedMarkdown
  const hasPendingUploads = useMemo(
    () => hasPendingImageUpload(markdown) || pendingImportedUploads > 0,
    [markdown, pendingImportedUploads],
  )

  // Local imported-slide ids, derived from debounced content so the
  // IndexedDB sync below runs on slide-structure changes — not on every
  // keystroke.
  const importedSlideIdsKey = useMemo(
    () => extractLocalImportedSlideIds(debouncedMarkdown).sort().join(","),
    [debouncedMarkdown],
  )

  useEffect(() => {
    let active = true

    const syncPendingCount = async () => {
      const importIds = extractLocalImportedSlideIds(markdownRef.current)
      if (importIds.length === 0) {
        if (active) setPendingImportedUploads(0)
        return
      }
      const records = await Promise.all(
        importIds.map((id) => getImportedSlideRecord(id)),
      )
      if (!active) return
      setPendingImportedUploads(
        records.filter((record) => !record || record.remoteUrl == null).length,
      )
    }

    const flushRemoteForIds = async (ids: string[]) => {
      for (const importId of ids) {
        const result = await ensureImportedSlideUploaded(importId)
        if (!result.remoteUrl) continue
        const url = result.remoteUrl
        setMarkdown((current) => {
          const next = replaceImportedSlideSource(
            current,
            `local://${importId}`,
            url,
          )
          return next === current ? current : next
        })
      }
    }

    const runFullSync = async () => {
      await syncPendingCount()
      const ids = extractLocalImportedSlideIds(markdownRef.current)
      if (ids.length > 0) await flushRemoteForIds(ids)
    }

    void runFullSync()

    const unsubscribe = subscribeToImportedSlideChanges((importId) => {
      if (!extractLocalImportedSlideIds(markdownRef.current).includes(importId)) {
        return
      }
      void (async () => {
        await syncPendingCount()
        await flushRemoteForIds([importId])
      })()
    })

    const timer = window.setInterval(() => {
      // Background flush only matters while local imports are pending.
      if (extractLocalImportedSlideIds(markdownRef.current).length === 0) {
        return
      }
      void runFullSync()
    }, 15000)

    return () => {
      active = false
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [importedSlideIdsKey])

  useEffect(() => {
    onEditorStateChange?.({
      isDirty,
      hasPendingUploads,
      isSaving: pending,
    })
  }, [hasPendingUploads, isDirty, onEditorStateChange, pending])

  // Derived clamped index — avoids setState-in-effect when doc shrinks
  const clampedActive =
    parsed.length === 0 ? 0 : Math.min(Math.max(0, activeSlide), parsed.length - 1)

  // Outline space (`parsed`, empties included) -> preview space
  // (`revealModels`, empties filtered) for the controlled preview index.
  const previewActiveIndex = useMemo(() => {
    let count = 0
    for (let i = 0; i < clampedActive && i < parsed.length; i++) {
      const s = parsed[i]
      if (s.title.trim() !== "" || s.body.trim() !== "") count++
    }
    return Math.min(count, Math.max(0, revealModels.length - 1))
  }, [clampedActive, parsed, revealModels.length])

  // Preview space -> outline space, so in-preview navigation (arrows,
  // slidechanged) keeps the outline highlight and status bar in sync.
  const handlePreviewSlideChange = useCallback(
    (previewIndex: number) => {
      let seen = -1
      for (let i = 0; i < parsed.length; i++) {
        const s = parsed[i]
        if (s.title.trim() !== "" || s.body.trim() !== "") seen++
        if (seen === previewIndex) {
          setActiveSlide(i)
          return
        }
      }
    },
    [parsed],
  )

  const handleOutlineSelect = useCallback((index: number) => {
    // No forced setMode("write"): in preview mode the controlled preview
    // follows the selection instead of being torn down.
    setActiveSlide(index)
    setJumpTo({ index, nonce: Date.now() })
  }, [])

  const handleShuffleBattleRoyaleRequest = useCallback((markerIndex: number) => {
    // Authoritative count from immediate markdown (outline may lag ≤250ms).
    const current = markdownRef.current
    const parsedNow = parseMarkdownDocumentToSlides(current)
    const modelsNow = deckSlidesToRevealModels(parsedNow)
    const indices = getBattleRoyaleQuestionIndices(modelsNow, markerIndex)
    if (indices.length < 2) {
      toast.info("Add at least 2 question slides after Battle Royale to shuffle.")
      return
    }
    setPendingShuffle({ markerIndex, count: indices.length })
  }, [])

  const handleShuffleBattleRoyaleConfirm = useCallback(() => {
    if (!pendingShuffle) return
    const current = markdownRef.current
    const parsedNow = parseMarkdownDocumentToSlides(current)
    const modelsNow = deckSlidesToRevealModels(parsedNow)
    // Recompute in case the doc changed while the dialog was open.
    const indices = getBattleRoyaleQuestionIndices(
      modelsNow,
      pendingShuffle.markerIndex,
    )
    if (indices.length < 2) {
      toast.info("Add at least 2 question slides after Battle Royale to shuffle.")
      setPendingShuffle(null)
      return
    }
    const prev = current
    const shuffled = shuffleItemsAtIndices(parsedNow, indices)
    const next = parsedSlidesToMarkdown(shuffled)
    setPendingShuffle(null)
    if (next === current) return
    setMarkdown(next)
    setActiveSlide(pendingShuffle.markerIndex)
    setJumpTo({ index: pendingShuffle.markerIndex, nonce: Date.now() })
    // Existing autosave persists `next` via replaceSlidesFromMarkdown.
    toast.success(`Shuffled ${indices.length} questions`, {
      action: {
        label: "Undo",
        onClick: () => setMarkdown(prev),
      },
    })
  }, [pendingShuffle])

  const handleActiveSlideChange = useCallback(
    (index: number) => {
      setActiveSlide((prev) => {
        const clamped = Math.min(index, Math.max(0, parsed.length - 1))
        return prev === clamped ? prev : Math.max(0, clamped)
      })
    },
    [parsed.length],
  )

  const handleReady = useCallback((api: DeckEditorApi) => {
    editorApiRef.current = api
  }, [])

  const handleOpenMcqBuilder = useCallback(() => {
    setMcqBuilderOpen(true)
  }, [])

  const handleMcqInsert = useCallback(
    (chunk: string) => {
      const api = editorApiRef.current
      setMode("write")
      if (api) {
        api.insertSlideChunkAtCursor(chunk)
        return
      }
      setMarkdown((m) => insertSlideChunkAtOffset(m, m.length, chunk))
    },
    [],
  )

  const handleSyntaxAction = useCallback(
    (insert: SyntaxInsert) => {
      const api = editorApiRef.current
      setMode("write")
      switch (insert.kind) {
        case "new-slide":
        case "append-slide":
          if (api) {
            api.appendSlideChunk(insert.chunk)
          } else {
            setMarkdown((m) => {
              const t = m.trimEnd()
              if (!t) return insert.chunk
              return `${t}\n---\n\n${insert.chunk}`
            })
          }
          break
        case "insert-text":
          if (api) api.insertTextAtCursor(insert.text)
          else setMarkdown((m) => `${m}${insert.text}`)
          break
        case "wrap":
          if (api)
            api.wrapSelection(insert.before, insert.after, insert.placeholder ?? "")
          break
      }
    },
    [],
  )

  const handleImageUpload: ImageUploadFn = useCallback(
    async (blob, options) => {
      try {
        if (options?.mode === "imported-slide") {
          const localRecord = await createLocalImportedSlideRecord(blob)
          setPendingImportedUploads((count) => count + 1)
          return {
            markdown: buildImportedSlideDirective(localRecord.src),
          }
        }

        const result = await uploadSlideImage(blob)
        if ("error" in result) {
          setError(result.error)
          return result
        }

        return { markdown: `![image](${result.url})` }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Upload failed"
        setError(msg)
        return { error: msg }
      }
    },
    [setError],
  )

  useEffect(() => {
    handleImageUploadRef.current = handleImageUpload
  })

  // Page-wide CMD+V fallback: when Monaco isn't focused (outline selected,
  // Preview mode, chrome focused) the editor's own paste listener never
  // fires. Insert into the active slide via markdown state instead.
  // The editor listener calls preventDefault first, so this skips anything
  // it already handled via defaultPrevented.
  useEffect(() => {
    const onWindowPaste = (e: ClipboardEvent) => {
      if (e.defaultPrevented) return
      const target = e.target as HTMLElement | null
      if (target?.closest?.(".playdeck-monaco")) return
      if (
        target?.closest?.(
          'input, textarea, [contenteditable="true"], [role="dialog"]',
        )
      ) {
        return
      }
      // DIAGNOSTIC (temporary): trace page-level pastes.
      console.debug(
        "[playdeck:paste:page] defaultPrevented=",
        e.defaultPrevented,
        "target=",
        (e.target as HTMLElement | null)?.tagName ?? "?",
      )
      const blobs = getPastedImageBlobs(e)
      console.debug(
        "[playdeck:paste:page] types=",
        [...(e.clipboardData?.types ?? [])],
        "blobs=",
        blobs.length,
      )
      if (blobs.length === 0) return
      e.preventDefault()

      const current = markdownRef.current
      const parsedNow = parseMarkdownDocumentToSlides(current)
      const activeIdx =
        parsedNow.length === 0
          ? 0
          : Math.min(
              Math.max(0, activeSlideRef.current),
              parsedNow.length - 1,
            )
      const activeBody = parsedNow[activeIdx]?.body ?? ""
      const isImportSlide =
        parseImportedSlideBody(activeBody).kind === "imported-image"

      if (isImportSlide) {
        const first = blobs[0]
        if (!first) return
        if (blobs.length > 1) {
          toast.info("Only the first image was used on this #import slide")
        }
        // Anchor inside the active slide so replaceSlideBodyAtPosition
        // rewrites that slide's body (not whatever slide offset 0 hits).
        const sep = "\n---\n"
        let pos = 0
        let seen = 0
        while (seen < activeIdx) {
          const next = current.indexOf(sep, pos)
          if (next === -1) break
          pos = next + sep.length
          seen++
        }
        const anchor = Math.min(pos + 1, current.length)
        const importUploader = handleImageUploadRef.current
        if (!importUploader) return
        void importUploader(first, { mode: "imported-slide" })
          .then((result) => {
            if ("error" in result) {
              toast.error("Image upload failed", {
                description: result.error,
              })
              return
            }
            const change = replaceSlideBodyAtPosition(
              markdownRef.current,
              anchor,
              result.markdown,
            )
            setMarkdown(
              (prev) =>
                prev.slice(0, change.from) +
                change.insert +
                prev.slice(change.to),
            )
          })
          .catch((err: unknown) => {
            console.error("page paste imported-slide upload failed", err)
            toast.error("Image upload failed", {
              description: err instanceof Error ? err.message : "Upload failed",
            })
          })
        return
      }

      if (blobs.length > 1) {
        toast.info(`Uploading ${blobs.length} images…`)
      }
      let doc = current
      const tokens: string[] = []
      for (let k = 0; k < blobs.length; k++) {
        const token = `uploading-${crypto.randomUUID()}`
        const placeholder = `![${token}]()`
        const r = insertTextAtSlideEnd(doc, activeIdx, placeholder)
        doc = r.doc
        tokens.push(token)
      }
      setMarkdown(doc)

      const inlineUploader = handleImageUploadRef.current
      if (!inlineUploader) return
      blobs.forEach((blob, i) => {
        const token = tokens[i]
        if (!token) return
        void inlineUploader(blob, { mode: "inline" })
          .then((result) => {
            if ("error" in result) {
              setMarkdown((prev) => deleteToken(prev, token))
              toast.error("Image upload failed", {
                description: result.error,
              })
              return
            }
            setMarkdown((prev) => replaceToken(prev, token, result.markdown))
          })
          .catch((err: unknown) => {
            console.error("page paste image upload failed", err)
            setMarkdown((prev) => deleteToken(prev, token))
            toast.error("Image upload failed", {
              description: err instanceof Error ? err.message : "Upload failed",
            })
          })
      })
    }
    window.addEventListener("paste", onWindowPaste)
    return () => window.removeEventListener("paste", onWindowPaste)
  }, [])

  const statusMessage = error
    ? null
    : hasPendingUploads
      ? "Syncing slide media…"
    : pending
      ? "Syncing…"
      : isDirty
        ? "Draft unsaved"
        : "Changes saved"

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden bg-[#f5f4f0]">
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left: iA-style slide thumbnails */}
        <DeckSlideOutlinePanel
          slides={outlineModels}
          activeIndex={clampedActive}
          onSelect={handleOutlineSelect}
          onShuffleBattleRoyale={handleShuffleBattleRoyaleRequest}
          className="hidden w-57 shrink-0 border-r border-black/[0.07] md:flex"
        />

        {/* Center: Write / Preview */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-center border-b border-black/6 bg-[#f5f4f0] px-3 py-1.5">
            <div
              role="tablist"
              aria-label="Editor mode"
              className="flex rounded-full bg-black/6 p-0.5"
            >
              {(["write", "preview"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={mode === m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={cn(
                    "rounded-full px-3 py-1 text-[12px] font-medium capitalize transition-colors",
                    mode === m
                      ? "bg-white text-neutral-900 shadow-sm"
                      : "text-neutral-500 hover:text-neutral-700",
                  )}
                >
                  {m === "write" ? "Write" : "Preview"}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
            {mode === "write" ? (
              <DeckMarkdownEditor
                className="h-full min-h-50"
                value={markdown}
                onChange={setMarkdown}
                onImageUpload={handleImageUpload}
                onActiveSlideChange={handleActiveSlideChange}
                jumpTo={jumpTo}
                onReady={handleReady}
              />
            ) : (
              <div className="flex h-full min-h-0 flex-col overflow-hidden bg-[#f5f4f0]">
                <DeckRevealPreview
                  className="h-full"
                  slides={revealModels}
                  slidesContentKey={slidesContentKey}
                  activeSlideIndex={previewActiveIndex}
                  onActiveSlideChange={handlePreviewSlideChange}
                />
              </div>
            )}
          </div>

          {/* Slim status bar (replaces bottom action bar) */}
          <div className="flex shrink-0 items-center justify-start border-t border-black/6 bg-[#f5f4f0] px-3 py-1.5">
            {error ? (
              <p className="text-[12px] text-destructive">{error}</p>
            ) : (
              <p className="text-[12px] text-neutral-500">{statusMessage}</p>
            )}
          </div>
        </div>

        {/* Right: iA-style syntax help with PlayDeck inserts */}
        <DeckSyntaxHelpPanel
          onAction={handleSyntaxAction}
          onOpenMcqBuilder={handleOpenMcqBuilder}
          className="hidden w-62 shrink-0 border-l border-black/[0.07] lg:flex"
        />
      </div>
      <McqBuilderDialog
        open={mcqBuilderOpen}
        onOpenChange={setMcqBuilderOpen}
        onInsert={handleMcqInsert}
      />
      <Dialog
        open={pendingShuffle !== null}
        onOpenChange={(open) => {
          if (!open) setPendingShuffle(null)
        }}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Shuffle battle questions?</DialogTitle>
            <DialogDescription>
              {pendingShuffle
                ? `This will randomly reorder the ${pendingShuffle.count} questions after “Battle Royale” (slide ${pendingShuffle.markerIndex + 1}). Saved automatically — you can undo right after.`
                : "This will randomly reorder the battle questions."}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setPendingShuffle(null)}
            >
              Cancel
            </Button>
            <Button type="button" onClick={handleShuffleBattleRoyaleConfirm}>
              Shuffle
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
