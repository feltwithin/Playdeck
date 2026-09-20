import { act, renderHook } from "@testing-library/react"
import { beforeEach, describe, expect, it, vi } from "vitest"
import type { QueryBuilder } from "jazz-tools"

type Row = { id: string }
type Callbacks = {
  onUpdate: (rows: Row[]) => void
  onError?: (error: Error) => void
}
type SubscriptionRecord = {
  callbacks: Callbacks
  unsubscribed: boolean
}
type FakeDb = {
  subscribe: ReturnType<typeof vi.fn>
  subscriptions: SubscriptionRecord[]
}

const { dbRef } = vi.hoisted(() => ({
  dbRef: { current: null as FakeDb | null },
}))

vi.mock("jazz-tools/react", () => ({
  useAll: () => ({ data: undefined, isLoading: false, error: null }),
  useOne: () => ({ data: undefined, isLoading: false, error: null }),
}))

vi.mock("@/features/live/jazz-config", () => ({
  isJazzConfigured: () => true,
}))

vi.mock("@/features/live/jazz-provider", () => ({
  useJazzDb: () => dbRef.current,
}))

import { useLiveSubscription } from "@/features/live/hooks"

const QUERY = { _build: () => "classMembers:class-1" } as unknown as QueryBuilder<Row>

function makeDb(): FakeDb {
  const subscriptions: SubscriptionRecord[] = []
  return {
    subscriptions,
    subscribe: vi.fn((_query: unknown, callbacks: Callbacks) => {
      const record: SubscriptionRecord = { callbacks, unsubscribed: false }
      subscriptions.push(record)
      return () => {
        record.unsubscribed = true
      }
    }),
  }
}

beforeEach(() => {
  dbRef.current = makeDb()
  vi.useRealTimers()
})

describe("useLiveSubscription", () => {
  it("subscribes once and reports rows after the first update", () => {
    const db = dbRef.current!
    const { result } = renderHook(() =>
      useLiveSubscription("u1", QUERY)
    )

    expect(result.current.loading).toBe(true)
    expect(db.subscribe).toHaveBeenCalledTimes(1)

    act(() => {
      db.subscriptions[0].callbacks.onUpdate([{ id: "m1" }])
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.data).toEqual([{ id: "m1" }])
    expect(result.current.error).toBeNull()
  })

  it("surfaces terminal subscription errors", () => {
    const db = dbRef.current!
    const { result } = renderHook(() =>
      useLiveSubscription("u1", QUERY)
    )

    act(() => {
      db.subscriptions[0].callbacks.onError?.(new Error("policy denied"))
    })

    expect(result.current.loading).toBe(false)
    expect(result.current.error?.message).toBe("policy denied")
    expect(result.current.data).toEqual([])
  })

  it("retry tears down the old subscription and opens a fresh one", () => {
    const db = dbRef.current!
    const { result } = renderHook(() =>
      useLiveSubscription("u1", QUERY)
    )

    act(() => {
      db.subscriptions[0].callbacks.onError?.(new Error("stuck"))
    })
    act(() => {
      result.current.retry()
    })

    expect(db.subscribe).toHaveBeenCalledTimes(2)
    expect(db.subscriptions[0].unsubscribed).toBe(true)
    expect(db.subscriptions[1].unsubscribed).toBe(false)
    expect(result.current.loading).toBe(true)

    act(() => {
      db.subscriptions[1].callbacks.onUpdate([{ id: "m2" }])
    })
    expect(result.current.data).toEqual([{ id: "m2" }])
  })

  it("does not subscribe without a uid and reports a missing identity", () => {
    const db = dbRef.current!
    const { result } = renderHook(() => useLiveSubscription(null, QUERY))

    expect(db.subscribe).not.toHaveBeenCalled()
    expect(result.current.loading).toBe(false)
    expect(result.current.error?.message).toMatch(/identity/i)
  })

  it("unsubscribes on unmount", () => {
    const db = dbRef.current!
    const { unmount } = renderHook(() => useLiveSubscription("u1", QUERY))

    unmount()

    expect(db.subscriptions[0].unsubscribed).toBe(true)
  })

  it("auto-retries once, then surfaces a timeout error", () => {
    vi.useFakeTimers()
    const db = dbRef.current!
    const { result } = renderHook(() => useLiveSubscription("u1", QUERY))

    expect(db.subscribe).toHaveBeenCalledTimes(1)
    act(() => {
      vi.advanceTimersByTime(8_000)
    })
    expect(db.subscribe).toHaveBeenCalledTimes(2)
    expect(db.subscriptions[0].unsubscribed).toBe(true)

    act(() => {
      vi.advanceTimersByTime(8_000)
    })
    expect(db.subscribe).toHaveBeenCalledTimes(2)
    expect(result.current.loading).toBe(false)
    expect(result.current.error?.message).toMatch(/timed out/i)
  })

  it("does not subscribe when the query is idle", () => {
    const db = dbRef.current!
    const { result } = renderHook(() => useLiveSubscription("u1", null))

    expect(db.subscribe).not.toHaveBeenCalled()
    expect(result.current.loading).toBe(false)
    expect(result.current.data).toEqual([])
  })
})
