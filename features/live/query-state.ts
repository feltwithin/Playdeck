"use client"

import { useMemo } from "react"

const noop = () => {}

export type LiveState<T> = {
  loading: boolean
  data: T
  error: Error | null
  /** Kept for API compatibility; Convex subscriptions self-heal. */
  retry: () => void
}

const IDLE = <T,>(empty: T): LiveState<T> => ({
  loading: false,
  data: empty,
  error: null,
  retry: noop,
})

/**
 * Map a Convex `useQuery` result into the `{loading, data, error, retry}`
 * shape the UI has always consumed. `undefined` means the subscription is
 * still loading; `enabled: false` mirrors the old "idle query" behavior for
 * missing ids (not loading, empty data).
 */
export function useMappedQuery<T, R>(
  value: T | null | undefined,
  map: (value: T) => R,
  empty: R,
  enabled = true
): LiveState<R> {
  return useMemo(() => {
    if (!enabled) return IDLE(empty)
    if (value === undefined) {
      return { loading: true, data: empty, error: null, retry: noop }
    }
    try {
      return {
        loading: false,
        data: map(value as T),
        error: null,
        retry: noop,
      }
    } catch (e) {
      return {
        loading: false,
        data: empty,
        error: e instanceof Error ? e : new Error("Failed to parse docs"),
        retry: noop,
      }
    }
  }, [value, map, empty, enabled])
}

export const EMPTY_ARRAY: never[] = []
