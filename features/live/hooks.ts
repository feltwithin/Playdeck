"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { useAll, useOne } from "jazz-tools/react"
import type { QueryBuilder, QueryOptions } from "jazz-tools"

import { isJazzConfigured } from "@/features/live/jazz-config"
import { useJazzDb } from "@/features/live/jazz-provider"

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

const MISSING_UID_ERROR = new Error("Jazz identity is not available.")

/**
 * How long a subscription may stay pending before one automatic retry.
 * jazz-tools caches subscriptions by query key and never re-creates a stuck
 * entry, so a subscription opened during an auth/connection transition can
 * stay pending forever. Re-subscribing is the only recovery.
 */
const FIRST_LOAD_TIMEOUT_MS = 8_000

/**
 * Subscribe to a Jazz query by owning the subscription directly.
 *
 * Unlike {@link useLiveCollection} (backed by `useAll`'s shared, keyed entry
 * cache), this hook creates a fresh native subscription per mount/retry and
 * tears it down on unmount. That makes `retry()` real: the runtime never
 * re-runs a pending or rejected cached entry, so keyed hooks cannot recover
 * without waiting out the cache cleanup window.
 *
 * `options` must be identity-stable (a module constant or memoized) — it is a
 * subscription-effect dependency.
 *
 * Gating mirrors the sibling identity-gated hooks: no uid -> error, no db ->
 * loading, no query -> idle/empty.
 */
export function useLiveSubscription<R extends { id: string }>(
  uid: string | null | undefined,
  query: QueryBuilder<R> | null | undefined,
  options?: QueryOptions,
): LiveCollectionResult<R> {
  const db = useJazzDb()
  const configured = isJazzConfigured()
  const [retryNonce, setRetryNonce] = useState(0)
  const [state, setState] = useState<
    | { key: string; status: "loading" }
    | { key: string; status: "ready"; data: R[] }
    | { key: string; status: "error"; error: Error }
  >({ key: "", status: "loading" })

  const retry = useCallback(() => setRetryNonce((n) => n + 1), [])

  // Identity of the query/session this hook is watching; retryNonce is kept
  // separate so a retry does not reset the one-shot watchdog budget.
  const identityKey =
    configured && db && uid && query ? `${uid}:${query._build()}` : null

  // One automatic retry per query identity, so a stalled initial subscription
  // self-heals without a retry storm when the server is slow or offline.
  const autoRetryKeyRef = useRef<string | null>(null)
  const autoRetriesRef = useRef(0)

  useEffect(() => {
    if (!identityKey || !db || !query) return
    if (autoRetryKeyRef.current !== identityKey) {
      autoRetryKeyRef.current = identityKey
      autoRetriesRef.current = 0
    }
    const stateKey = `${identityKey}:${retryNonce}`
    let cancelled = false
    let settled = false
    // First expiry re-subscribes once (stuck opens are not re-created by the
    // shared cache); a second expiry surfaces an error instead of an endless
    // skeleton.
    const watchdog = setTimeout(() => {
      if (cancelled || settled) return
      if (autoRetriesRef.current < 1) {
        autoRetriesRef.current += 1
        setRetryNonce((n) => n + 1)
        return
      }
      setState({
        key: stateKey,
        status: "error",
        error: new Error("Timed out loading data. Check your connection."),
      })
    }, FIRST_LOAD_TIMEOUT_MS)
    const unsubscribe = db.subscribe(
      query,
      {
        onUpdate: (rows) => {
          if (cancelled) return
          settled = true
          clearTimeout(watchdog)
          setState({ key: stateKey, status: "ready", data: rows })
        },
        onError: (error) => {
          if (cancelled) return
          settled = true
          clearTimeout(watchdog)
          setState({ key: stateKey, status: "error", error })
        },
      },
      options,
    )
    return () => {
      cancelled = true
      clearTimeout(watchdog)
      unsubscribe()
    }
  }, [identityKey, db, query, options, retryNonce])

  return useMemo<LiveCollectionResult<R>>(() => {
    if (!configured) return { loading: false, data: [], error: null, retry }
    if (!uid) {
      return { loading: false, data: [], error: MISSING_UID_ERROR, retry }
    }
    if (!db || !query) return { loading: false, data: [], error: null, retry }
    // A state from a previous query/retry is stale until the new subscription
    // settles; report loading instead of showing another class's rows.
    const stateKey = `${uid}:${query._build()}:${retryNonce}`
    if (state.key !== stateKey || state.status === "loading") {
      return { loading: true, data: [], error: null, retry }
    }
    if (state.status === "error") {
      return { loading: false, data: [], error: state.error, retry }
    }
    return { loading: false, data: state.data, error: null, retry }
  }, [configured, db, uid, query, retryNonce, state, retry])
}
