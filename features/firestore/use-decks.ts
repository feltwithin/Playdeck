"use client"

import { useMemo } from "react"
import { orderBy, query } from "firebase/firestore"

import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useFirestoreCollection, useFirestoreDoc } from "@/features/firestore/hooks"
import { deckDocRef, decksCollectionRef } from "@/features/firestore/refs"
import { mapDeckDoc } from "@/features/firestore/deck-mutations"
import type { DeckDoc } from "@/features/firestore/types"

export function useDecks(uid: string | null | undefined) {
  const db = getFirebaseDb()
  const q = useMemo(() => {
    if (!db || !uid) return null
    return query(decksCollectionRef(db, uid), orderBy("updatedAt", "desc"))
  }, [db, uid])
  const state = useFirestoreCollection(q, (id, data) =>
    mapDeckDoc(id, data as Record<string, unknown>),
  )
  return state
}

export function useDeck(uid: string | null | undefined, deckId: string | null | undefined) {
  const db = getFirebaseDb()
  const ref = useMemo(() => {
    if (!db || !uid || !deckId) return null
    return deckDocRef(db, uid, deckId)
  }, [db, uid, deckId])
  const state = useFirestoreDoc(ref, (id, data) =>
    mapDeckDoc(id, data as Record<string, unknown>),
  )
  return state
}

export type { DeckDoc }
