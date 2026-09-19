"use client"

import { useMemo } from "react"

import { isJazzConfigured } from "@/features/live/jazz-config"
import { useJazzDb } from "@/features/live/jazz-provider"
import { useLiveCollection, useLiveDoc } from "@/features/live/hooks"
import { deckById, decksByOwner } from "@/features/live/refs"
import { mapDeckRow } from "@/features/live/deck-mutations"
import type { DeckDoc } from "@/features/live/types"

/** Jazz is on but account/db not ready — treat as loading, not empty/not-found. */
export function isAwaitingJazzIdentity(
  configured: boolean,
  uid: string | null | undefined,
  db: unknown,
): boolean {
  return configured && (!uid || !db)
}

/** Jazz is on but uid is gone — surface an error, never skeleton forever. */
export function isMissingJazzUid(
  configured: boolean,
  uid: string | null | undefined,
): boolean {
  return configured && !uid
}

const MISSING_UID_ERROR = new Error("Jazz identity is not available.")

export function useDecks(uid: string | null | undefined) {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const missingUid = isMissingJazzUid(configured, uid)
  const awaiting = isAwaitingJazzIdentity(configured, uid, db)
  const q = useMemo(() => {
    if (!db || !uid) return null
    return decksByOwner(uid)
  }, [db, uid])
  const state = useLiveCollection(q, (row) => mapDeckRow(row.id, row))
  if (missingUid) {
    return {
      loading: false as const,
      data: [] as DeckDoc[],
      error: MISSING_UID_ERROR,
      retry: state.retry,
    }
  }
  if (awaiting) {
    return { loading: true as const, data: [] as DeckDoc[], error: null, retry: state.retry }
  }
  return state
}

export function useDeck(
  uid: string | null | undefined,
  deckId: string | null | undefined,
) {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const missingUid = isMissingJazzUid(configured, uid)
  const awaiting = isAwaitingJazzIdentity(configured, uid, db)
  const q = useMemo(() => {
    if (!db || !uid || !deckId) return null
    return deckById(deckId)
  }, [db, uid, deckId])
  const state = useLiveDoc(q, (row) => mapDeckRow(row.id, row))
  if (missingUid) {
    return {
      loading: false as const,
      data: null,
      error: MISSING_UID_ERROR,
      retry: state.retry,
    }
  }
  if (awaiting) {
    return { loading: true as const, data: null, error: null, retry: state.retry }
  }
  return state
}

export type { DeckDoc }
