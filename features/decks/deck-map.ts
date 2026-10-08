import type { DeckSlideView } from "@/features/decks/deck-types"
import type { DeckDoc } from "@/features/live/types"

export function coValueId(v: { id: string }): string {
  return v.id
}

export function deckSlidesToViews(deck: DeckDoc): DeckSlideView[] {
  return deck.slides.map((s) => ({
    id: s.id,
    title: s.title,
    body: s.body,
    updated_at: deck.updatedAt,
  }))
}
