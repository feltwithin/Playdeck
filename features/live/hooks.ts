"use client"

import { useCallback, useMemo, useState } from "react"
import { useAll, useOne } from "jazz-tools/react"
import type { QueryBuilder } from "jazz-tools"

export type LiveDocState<T> =
  | { loading: true; data: null; error: null }
  | { loading: false; data: T | null; error: null }
  | { loading: false; data: null; error: Error }

export type LiveDocResult<T> = LiveDocState<T> & {
  /** Re-run the mapper after an error (subscriptions recover on their own). */
  retry: () => void
}

/**
 * Subscribe to a single Jazz row. `query` is a `.where({ id }).limit(1)`
 * builder (or null to stay idle, mirroring the old null-ref behavior).
 */
export function useLiveDoc<R extends { id: string }, T>(
  query: QueryBuilder<R> | null | undefined,
  map: (row: R) => T,
): LiveDocResult<T> {
  const [retryNonce, setRetryNonce] = useState(0)
  const { data, isLoading, error } = useOne(
    query ?? undefined,
  )

  const retry = useCallback(() => setRetryNonce((n) => n + 1), [])

  return useMemo<LiveDocResult<T>>(() => {
    void retryNonce
    if (!query) return { loading: false, data: null, error: null, retry }
    if (isLoading) return { loading: true, data: null, error: null, retry }
    if (error)
      return {
        loading: false as const,
        data: null,
        error: error as Error,
        retry,
      }
    const row = data ?? null
    if (!row) return { loading: false, data: null, error: null, retry }
    try {
      return { loading: false, data: map(row), error: null, retry }
    } catch (e) {
      return {
        loading: false as const,
        data: null,
        error: e instanceof Error ? e : new Error("Failed to parse doc"),
        retry,
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, data, isLoading, error, retryNonce, retry])
}

export type LiveCollectionState<T> =
  | { loading: true; data: T[]; error: null }
  | { loading: false; data: T[]; error: null }
  | { loading: false; data: T[]; error: Error }

export type LiveCollectionResult<T> = LiveCollectionState<T> & {
  /** Re-run the mapper after an error (subscriptions recover on their own). */
  retry: () => void
}

/** Subscribe to a Jazz table query; re-renders on local + remote edits. */
export function useLiveCollection<R extends { id: string }, T>(
  query: QueryBuilder<R> | null | undefined,
  map: (row: R) => T,
): LiveCollectionResult<T> {
  const [retryNonce, setRetryNonce] = useState(0)
  const { data, isLoading, error } = useAll(query ?? undefined)

  const retry = useCallback(() => setRetryNonce((n) => n + 1), [])

  return useMemo<LiveCollectionResult<T>>(() => {
    void retryNonce
    if (!query) return { loading: false, data: [], error: null, retry }
    if (isLoading) return { loading: true, data: [], error: null, retry }
    if (error)
      return {
        loading: false as const,
        data: [],
        error: error as Error,
        retry,
      }
    try {
      return {
        loading: false,
        data: (data ?? []).map((row) => map(row)),
        error: null,
        retry,
      }
    } catch (e) {
      return {
        loading: false as const,
        data: [],
        error: e instanceof Error ? e : new Error("Failed to parse docs"),
        retry,
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, data, isLoading, error, retryNonce, retry])
}
