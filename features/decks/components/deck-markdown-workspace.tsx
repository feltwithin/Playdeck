"use client"

import { useCallback, useState } from "react"
import Link from "next/link"

import type { DeckSlideView } from "@/features/decks/deck-types"
import { EditableDeckTitle } from "@/features/decks/components/editable-deck-title"
import { DeckEditorWorkspace } from "@/features/decks/components/deck-editor-workspace"
import { buttonVariants, cn } from "@/design-system"
import { ChevronLeft, Play } from "lucide-react"

type Props = {
  deckId: string
  initialTitle: string
  slides: DeckSlideView[]
}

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

  const presentDisabled =
    editorState.isDirty || editorState.hasPendingUploads || editorState.isSaving
  const presentDisabledTitle = editorState.hasPendingUploads
    ? "Wait for image upload to finish before presenting."
    : "Wait for changes to save before presenting."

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
