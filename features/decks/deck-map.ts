import type { DeckListItemView, DeckSlideView } from "@/features/decks/deck-types"
import type { DeckDoc } from "@/features/firestore/types"

export function coValueId(v: { id: string }): string {
  return v.id
}

export function deckToListItem(deck: DeckDoc): DeckListItemView {
  return {
    id: deck.id,
    title: deck.title,
    updated_at: deck.updatedAt,
  }
}

export function deckSlidesToViews(deck: DeckDoc): DeckSlideView[] {
  return deck.slides.map((s) => ({
    id: s.id,
    title: s.title,
    body: s.body,
    updated_at: deck.updatedAt,
  }))
}
