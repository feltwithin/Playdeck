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
import type { ImageUploadFn } from "@/features/decks/codemirror-image-paste"
import { hasPendingImageUpload } from "@/features/decks/codemirror-image-paste"
import {
  deckSlidesToRevealModels,
  markdownMatchesSlides,
  parseMarkdownDocumentToSlides,
  slidesToMarkdownDocument,
} from "@/features/decks/slide-markdown-document"
import {
  DeckMarkdownEditor,
  type DeckEditorApi,
} from "@/features/decks/components/deck-markdown-editor"
import { DeckSlideOutlinePanel } from "@/features/decks/components/deck-slide-outline-panel"
import {
  DeckSyntaxHelpPanel,
  type SyntaxInsert,
} from "@/features/decks/components/deck-syntax-help-panel"
import { extractJazzImageIds } from "@/features/slides/jazz-image-ids"
import { DeckRevealPreview } from "@/features/slides/deck-reveal-preview"
import { cn } from "@/design-system"

const AUTOSAVE_MS = 600

function initialMarkdown(slides: DeckSlideView[]): string {
  if (slides.length === 0) return "# Slide\n\n"
  return slidesToMarkdownDocument(slides)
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
  const [activeSlide, setActiveSlide] = useState(0)
  const [jumpTo, setJumpTo] = useState<{ index: number; nonce: number } | null>(
    null,
  )
  const editorApiRef = useRef<DeckEditorApi | null>(null)

  const markdownRef = useRef(markdown)
  const lastSavedRef = useRef(lastSavedMarkdown)
  const autosaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const userRef = useRef(user)
  /* eslint-disable react-hooks/refs -- sync refs during render avoids autosave / image-upload races */
  userRef.current = user
  // Sync refs immediately (not in effect) to avoid race conditions
  markdownRef.current = markdown
  lastSavedRef.current = lastSavedMarkdown
  /* eslint-enable react-hooks/refs */

  const slidesSyncKey = useMemo(
    () =>
      slides
        .map((s) => `${s.id}\t${s.updated_at}\t${s.title}\t${s.body}`)
        .join("\n"),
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
        const r = await replaceSlidesFromMarkdown(db, uid, deckId, current)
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
  const nonEmptyParsed = useMemo(
    () =>
      parsed.filter(
        (s) => s.title.trim() !== "" || s.body.trim() !== "",
      ),
    [parsed],
  )
  const revealModels = useMemo(
    () => deckSlidesToRevealModels(nonEmptyParsed),
    [nonEmptyParsed],
  )
  const outlineModels = useMemo(
    () => deckSlidesToRevealModels(parsed),
    [parsed],
  )
  const slidesContentKey = useMemo(
    () =>
      JSON.stringify(
        revealModels.map((s) => [
          s.html,
          s.importedImage?.src ?? null,
          s.poll?.pollKey ?? null,
          s.question?.questionKey ?? null,
          s.interactiveError?.message ?? null,
        ]),
      ),
    [revealModels],
  )

  const isDirty = markdown !== lastSavedMarkdown
  const hasPendingUploads = useMemo(
    () => hasPendingImageUpload(markdown) || pendingImportedUploads > 0,
    [markdown, pendingImportedUploads],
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
      void runFullSync()
    }, 15000)

    return () => {
      active = false
      unsubscribe()
      window.clearInterval(timer)
    }
  }, [markdown])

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

  const addSlide = useCallback(() => {
    const api = editorApiRef.current
    if (api) {
      api.appendSlideChunk("# New slide\n")
      return
    }
    setMarkdown((m) => {
      const t = m.trim()
      if (t === "") return "# New slide\n\n"
      return `${m.replace(/\s+$/, "")}\n---\n\n# New slide\n\n`
    })
  }, [])

  const handleOutlineSelect = useCallback((index: number) => {
    // No forced setMode("write"): in preview mode the controlled preview
    // follows the selection instead of being torn down.
    setActiveSlide(index)
    setJumpTo({ index, nonce: Date.now() })
  }, [])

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

  // Top-bar "+" menu (iA style) dispatches window events; listen here so the
  // chrome component stays decoupled from the editor API.
  useEffect(() => {
    const onAdd = (e: Event) => {
      const kind = (e as CustomEvent<string>).detail
      if (kind === "poll") {
        handleSyntaxAction({
          kind: "append-slide",
          chunk: "# Poll\n\n? Your question here?\n\n1. First choice\n2. Second choice\n",
        })
      } else if (kind === "question") {
        handleSyntaxAction({
          kind: "append-slide",
          chunk:
            "# Question\n\n## Warm-up\n\n? Your question here?\n\n1. Correct answer {correct}\n2. Second choice\n3. Third choice\n4. Fourth choice\n",
        })
      } else if (kind === "code") {
        handleSyntaxAction({
          kind: "append-slide",
          chunk: '# Code\n\n```python\nprint("hello")\n```\n',
        })
      } else if (kind === "battle") {
        handleSyntaxAction({
          kind: "append-slide",
          chunk:
            "# Battle Royale\n\n---\n\n# Question\n? What React hook triggers a side effect?\n1. useEffect {correct}\n2. useState\n3. useMemo\n4. useCallback\n",
        })
      } else {
        addSlide()
      }
    }
    window.addEventListener("playdeck:add-slide", onAdd as EventListener)
    return () => window.removeEventListener("playdeck:add-slide", onAdd as EventListener)
  }, [addSlide, handleSyntaxAction])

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
          onAddSlide={addSlide}
          className="hidden w-[228px] shrink-0 border-r border-black/[0.07] md:flex"
        />

        {/* Center: Write / Preview */}
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center justify-center border-b border-black/[0.06] bg-[#f5f4f0] px-3 py-1.5">
            <div
              role="tablist"
              aria-label="Editor mode"
              className="flex rounded-full bg-black/[0.06] p-0.5"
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
                  {m === "write" ? "Write" : `Preview · ${revealModels.length}`}
                </button>
              ))}
            </div>
          </div>

          <div className="min-h-0 min-w-0 flex-1 overflow-hidden">
            {mode === "write" ? (
              <DeckMarkdownEditor
                className="h-full min-h-[200px]"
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
          <div className="flex shrink-0 items-center justify-between border-t border-black/[0.06] bg-[#f5f4f0] px-3 py-1.5">
            {error ? (
              <p className="text-[12px] text-destructive">{error}</p>
            ) : (
              <p className="text-[12px] text-neutral-500">{statusMessage}</p>
            )}
            <p className="text-[11px] text-neutral-400 tabular-nums">
              {parsed.length > 0
                ? `Slide ${clampedActive + 1} / ${parsed.length}`
                : "No slides"}
            </p>
          </div>
        </div>

        {/* Right: iA-style syntax help with PlayDeck inserts */}
        <DeckSyntaxHelpPanel
          onAction={handleSyntaxAction}
          className="hidden w-[248px] shrink-0 border-l border-black/[0.07] lg:flex"
        />
      </div>
    </div>
  )
}
