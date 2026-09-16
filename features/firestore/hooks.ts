"use client"

import { useCallback, useEffect, useRef, useState } from "react"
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

export type FirestoreDocResult<T> = FirestoreDocState<T> & {
  /** Re-subscribe after an error (e.g. permission denied / offline). */
  retry: () => void
}

export function useFirestoreDoc<T>(
  ref: DocumentReference<DocumentData> | null | undefined,
  map: (id: string, data: DocumentData) => T,
): FirestoreDocResult<T> {
  const [state, setState] = useState<FirestoreDocState<T>>({
    loading: true,
    data: null,
    error: null,
  })
  const [retryNonce, setRetryNonce] = useState(0)
  const mapRef = useRef(map)
  useEffect(() => {
    mapRef.current = map
  }, [map])

  const retry = useCallback(() => {
    setState({ loading: true, data: null, error: null })
    setRetryNonce((n) => n + 1)
  }, [])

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
            data: mapRef.current(snap.id, snap.data()),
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
  }, [ref, retryNonce])

  if (!ref) {
    return {
      loading: false as const,
      data: null,
      error: null,
      retry,
    }
  }
  return { ...state, retry }
}

export type FirestoreCollectionState<T> =
  | { loading: true; data: T[]; error: null }
  | { loading: false; data: T[]; error: null }
  | { loading: false; data: T[]; error: Error }

export type FirestoreCollectionResult<T> = FirestoreCollectionState<T> & {
  /** Re-subscribe after an error (e.g. permission denied / offline). */
  retry: () => void
}

export function useFirestoreCollection<T>(
  query: Query<DocumentData> | CollectionReference<DocumentData> | null | undefined,
  map: (id: string, data: DocumentData) => T,
): FirestoreCollectionResult<T> {
  const [state, setState] = useState<FirestoreCollectionState<T>>({
    loading: true,
    data: [],
    error: null,
  })
  const [retryNonce, setRetryNonce] = useState(0)
  const mapRef = useRef(map)
  useEffect(() => {
    mapRef.current = map
  }, [map])

  const retry = useCallback(() => {
    setState({ loading: true, data: [], error: null })
    setRetryNonce((n) => n + 1)
  }, [])

  useEffect(() => {
    if (!query) return
    const unsub = onSnapshot(
      query,
      (snap) => {
        try {
          setState({
            loading: false,
            data: snap.docs.map((d) => mapRef.current(d.id, d.data())),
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
  }, [query, retryNonce])

  if (!query) {
    return { loading: false as const, data: [], error: null, retry }
  }
  return { ...state, retry }
}
