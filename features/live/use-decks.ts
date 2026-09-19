"use client"

import { useMemo } from "react"

import { useJazzDb } from "@/features/live/jazz-provider"
import { useLiveCollection, useLiveDoc } from "@/features/live/hooks"
import { deckById, decksByOwner } from "@/features/live/refs"
import { mapDeckRow } from "@/features/live/deck-mutations"
import type { DeckDoc } from "@/features/live/types"

export function useDecks(uid: string | null | undefined) {
  const db = useJazzDb()
  const q = useMemo(() => {
    if (!db || !uid) return null
    return decksByOwner(uid)
  }, [db, uid])
  const state = useLiveCollection(q, (row) => mapDeckRow(row.id, row))
  return state
}

export function useDeck(
  uid: string | null | undefined,
  deckId: string | null | undefined,
) {
  const db = useJazzDb()
  const q = useMemo(() => {
    if (!db || !uid || !deckId) return null
    return deckById(deckId)
  }, [db, uid, deckId])
  const state = useLiveDoc(q, (row) => mapDeckRow(row.id, row))
  return state
}

export type { DeckDoc }
