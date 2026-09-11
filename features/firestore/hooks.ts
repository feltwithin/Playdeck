"use client"

import { useEffect, useState } from "react"
import {
  onSnapshot,
  type CollectionReference,
  type DocumentData,
  type DocumentReference,
  type Query,
} from "firebase/firestore"

export type FirestoreDocState<T> =
  | { loading: true; data: null; error: null }
  | { loading: false; data: T | null; error: null }
  | { loading: false; data: null; error: Error }

export function useFirestoreDoc<T>(
  ref: DocumentReference<DocumentData> | null | undefined,
  map: (id: string, data: DocumentData) => T,
): FirestoreDocState<T> {
  const [state, setState] = useState<FirestoreDocState<T>>({
    loading: true,
    data: null,
    error: null,
  })

  useEffect(() => {
    if (!ref) return
    const unsub = onSnapshot(
      ref,
      (snap) => {
        if (!snap.exists()) {
          setState({ loading: false, data: null, error: null })
          return
        }
        try {
          setState({
            loading: false,
            data: map(snap.id, snap.data()),
            error: null,
          })
        } catch (e) {
          setState({
            loading: false,
            data: null,
            error: e instanceof Error ? e : new Error("Failed to parse doc"),
          })
        }
      },
      (e) => setState({ loading: false, data: null, error: e as Error }),
    )
    return () => unsub()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref])

  if (!ref) {
    return { loading: false as const, data: null, error: null }
  }
  return state
}

export type FirestoreCollectionState<T> =
  | { loading: true; data: T[]; error: null }
  | { loading: false; data: T[]; error: null }
  | { loading: false; data: T[]; error: Error }

export function useFirestoreCollection<T>(
  query: Query<DocumentData> | CollectionReference<DocumentData> | null | undefined,
  map: (id: string, data: DocumentData) => T,
): FirestoreCollectionState<T> {
  const [state, setState] = useState<FirestoreCollectionState<T>>({
    loading: true,
    data: [],
    error: null,
  })

  useEffect(() => {
    if (!query) return
    const unsub = onSnapshot(
      query,
      (snap) => {
        try {
          setState({
            loading: false,
            data: snap.docs.map((d) => map(d.id, d.data())),
            error: null,
          })
        } catch (e) {
          setState({
            loading: false,
            data: [],
            error: e instanceof Error ? e : new Error("Failed to parse docs"),
          })
        }
      },
      (e) => setState({ loading: false, data: [], error: e as Error }),
    )
    return () => unsub()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  if (!query) {
    return { loading: false as const, data: [], error: null }
  }
  return state
}
