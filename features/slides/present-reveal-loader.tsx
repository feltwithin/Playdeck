"use client"

import dynamic from "next/dynamic"

import { GlassLoader } from "@/design-system"
import type { DeckLiveControls } from "@/features/slides/deck-reveal-presenter"
import type { RevealSlideModel } from "@/features/decks/slide-timeline"
import { SlideErrorBoundary } from "@/features/slides/slide-error-boundary"

const DeckRevealPresenter = dynamic(
  () =>
    import("@/features/slides/deck-reveal-presenter").then(
      (m) => m.DeckRevealPresenter,
    ),
  {
    ssr: false,
    loading: () => (
      <GlassLoader />
    ),
  },
)

type PresentRevealLoaderProps = {
  deckTitle: string
  slides: RevealSlideModel[]
  backHref: string
  initialSlideIndex?: number
  live?: DeckLiveControls
  role?: "full" | "audience" | "presenter"
  externalSlideIndex?: number | null
  onSlideChange?: (index: number) => void
  notes?: string | null
  notesOpen?: boolean
  onToggleNotes?: () => void
  onClosePresenter?: () => void
  onExit?: () => void
  isExiting?: boolean
  closeSignal?: number
}

export function PresentRevealLoader(props: PresentRevealLoaderProps) {
  return (
    <SlideErrorBoundary
      resetKey={`${props.deckTitle}-${props.slides.length}`}
      title="Presenter view crashed"
    >
      <DeckRevealPresenter {...props} />
    </SlideErrorBoundary>
  )
}
