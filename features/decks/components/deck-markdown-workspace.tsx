"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"

import type { DeckSlideView } from "@/features/decks/deck-types"
import { EditableDeckTitle } from "@/features/decks/components/editable-deck-title"
import { DeckEditorWorkspace } from "@/features/decks/components/deck-editor-workspace"
import { buttonVariants, cn } from "@/design-system"
import { ChevronLeft, Play, Plus } from "lucide-react"

type Props = {
  deckId: string
  initialTitle: string
  slides: DeckSlideView[]
}

const ADD_MENU: { key: string; label: string }[] = [
  { key: "slide", label: "New slide" },
  { key: "poll", label: "New poll" },
  { key: "question", label: "New question (MCQ)" },
  { key: "code", label: "New code slide" },
  { key: "battle", label: "Battle Royale set" },
]

export function DeckMarkdownWorkspace({
  deckId,
  initialTitle,
  slides,
}: Props) {
  const presentHref = `/presenter/decks/${deckId}/present`
  const [editorState, setEditorState] = useState({
    isDirty: false,
    hasPendingUploads: false,
    isSaving: false,
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const handleEditorStateChange = useCallback(
    (next: typeof editorState) => {
      setEditorState((prev) =>
        prev.isDirty === next.isDirty &&
          prev.hasPendingUploads === next.hasPendingUploads &&
          prev.isSaving === next.isSaving
          ? prev
          : next,
      )
    },
    [],
  )

  useEffect(() => {
    if (!menuOpen) return
    const onDown = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    return () => window.removeEventListener("mousedown", onDown)
  }, [menuOpen])

  const presentDisabled =
    editorState.isDirty || editorState.hasPendingUploads || editorState.isSaving
  const presentDisabledTitle = editorState.hasPendingUploads
    ? "Wait for image upload to finish before presenting."
    : "Wait for changes to save before presenting."

  const dispatchAdd = (key: string) => {
    setMenuOpen(false)
    window.dispatchEvent(new CustomEvent("playdeck:add-slide", { detail: key }))
  }

  return (
    <div className="flex h-svh min-h-0 flex-col overflow-hidden bg-[#f5f4f0]">
      <header className="relative flex h-12 shrink-0 items-center border-b border-black/[0.08] bg-[#ececea]/80 px-2 backdrop-blur">
        <div className="flex min-w-0 flex-1 items-center justify-start gap-1">
          <Link
            href="/presenter/decks"
            className={cn(
              buttonVariants({ variant: "ghost", size: "icon" }),
              "shrink-0 text-neutral-500 hover:text-neutral-800",
            )}
            aria-label="Back to decks"
          >
            <ChevronLeft className="size-5" />
          </Link>
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              title="Add slide"
              className="flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-1 text-neutral-600 hover:bg-black/[0.05] hover:text-neutral-900"
            >
              <Plus className="size-4" />
              <span className="text-[11px] text-neutral-400">⌄</span>
            </button>
            {menuOpen ? (
              <div
                role="menu"
                className="absolute top-full left-0 z-50 mt-1 w-56 overflow-hidden rounded-xl border border-black/10 bg-white py-1 shadow-xl"
              >
                {ADD_MENU.map((item) => (
                  <button
                    key={item.key}
                    role="menuitem"
                    type="button"
                    onClick={() => dispatchAdd(item.key)}
                    className="flex w-full items-center px-3 py-2 text-left text-[13px] text-neutral-700 hover:bg-black/[0.04]"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-32 sm:px-40">
          <div className="pointer-events-auto w-full max-w-[min(560px,50vw)] min-w-0">
            <EditableDeckTitle
              deckId={deckId}
              initialTitle={initialTitle}
              appearance="chrome"
            />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-end gap-1.5">
          <span
            title="Text appearance"
            className="hidden rounded-md px-2 py-1 text-[13px] font-medium text-neutral-500 sm:block"
            aria-hidden
          >
            Aa
          </span>
          {presentDisabled ? (
            <button
              type="button"
              disabled
              title={presentDisabledTitle}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-900/80 px-3 py-1.5 text-[13px] font-medium text-white opacity-50"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span className="hidden sm:inline">Present</span>
            </button>
          ) : (
            <Link
              href={presentHref}
              className="flex shrink-0 items-center gap-1.5 rounded-full bg-neutral-900 px-3 py-1.5 text-[13px] font-medium text-white hover:bg-neutral-700"
              title="Present"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span className="hidden sm:inline">Present</span>
            </Link>
          )}
        </div>
      </header>

      <DeckEditorWorkspace
        key={deckId}
        deckId={deckId}
        slides={slides}
        onEditorStateChange={handleEditorStateChange}
      />
    </div>
  )
}
