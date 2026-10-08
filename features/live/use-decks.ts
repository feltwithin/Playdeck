"use client"

import { useCallback } from "react"
import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import { mapDeckRow } from "@/features/live/deck-mutations"
import { EMPTY_ARRAY, useMappedQuery } from "@/features/live/query-state"
import type { DeckDoc, DeckSummary } from "@/features/live/types"

/**
 * Deck subscriptions. `uid` is retained for call-site compatibility; the
 * server derives the owner from the authenticated identity.
 */
export function useDecks(_uid?: string | null) {
  const rows = useQuery(api.decks.listByOwner)
  const map = useCallback(
    (docs: NonNullable<typeof rows>): DeckSummary[] =>
      docs.map((row) => ({
        id: row._id,
        title: row.title || "Untitled",
        updatedAt: row.updatedAt,
        firstSlideTitle: row.firstSlideTitle,
      })),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as DeckSummary[])
}

export function useDeck(
  _uid: string | null | undefined,
  deckId: string | null | undefined
) {
  const rows = useQuery(
    api.decks.get,
    deckId ? { deckId: deckId as Id<"decks"> } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof rows, undefined>) =>
      row ? mapDeckRow(row._id, row) : null,
    []
  )
  return useMappedQuery(rows, map, null as DeckDoc | null, !!deckId)
}

export type { DeckDoc, DeckSummary }
