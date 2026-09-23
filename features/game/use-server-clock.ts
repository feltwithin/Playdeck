"use client"

import { useEffect, useState } from "react"
import { useMutation } from "convex/react"

import { api } from "@/convex/_generated/api"

export type ClockSample = {
  /** Client clock just before the request. */
  sentAt: number
  serverNow: number
  /** Client clock when the response arrived. */
  receivedAt: number
}

/**
 * Offset (server − client) from the sample with the shortest round trip,
 * assuming the server read its clock halfway through (NTP-style).
 */
export function estimateClockOffset(
  samples: readonly ClockSample[]
): number | null {
  let best: ClockSample | null = null
  for (const sample of samples) {
    if (!(sample.receivedAt >= sample.sentAt)) continue
    if (
      !best ||
      sample.receivedAt - sample.sentAt < best.receivedAt - best.sentAt
    ) {
      best = sample
    }
  }
  if (!best) return null
  return Math.round(best.serverNow - (best.sentAt + best.receivedAt) / 2)
}

const SAMPLE_COUNT = 3

// One sync per page load, shared by every countdown on the page.
let cachedOffsetMs: number | null = null
let inflight: Promise<number | null> | null = null

/** Milliseconds to add to `Date.now()` to get the Convex server's clock. */
export function useServerClockOffset(): number {
  const ping = useMutation(api.game.serverNow)
  const [offsetMs, setOffsetMs] = useState(cachedOffsetMs ?? 0)

  useEffect(() => {
    if (cachedOffsetMs != null) return
    let cancelled = false
    inflight ??= (async () => {
      const samples: ClockSample[] = []
      for (let i = 0; i < SAMPLE_COUNT; i++) {
        try {
          const sentAt = Date.now()
          const serverNow = await ping({})
          samples.push({ sentAt, serverNow, receivedAt: Date.now() })
        } catch {
          break
        }
      }
      const estimate = estimateClockOffset(samples)
      if (estimate != null) cachedOffsetMs = estimate
      inflight = null
      return estimate
    })()
    void inflight.then((estimate) => {
      if (!cancelled && estimate != null) setOffsetMs(estimate)
    })
    return () => {
      cancelled = true
    }
  }, [ping])

  return offsetMs
}

export function secondsUntil(endMs: number, nowMs: number): number {
  return Math.max(0, Math.ceil((endMs - nowMs) / 1000))
}

/**
 * Whole seconds left until `endMs` on the server's clock. Polls 5×/s for
 * precision but only re-renders when the displayed second changes.
 */
export function useServerSecondsLeft(
  endMs: number | null | undefined
): number | null {
  const offsetMs = useServerClockOffset()
  const [secondsLeft, setSecondsLeft] = useState<number | null>(() =>
    endMs == null ? null : secondsUntil(endMs, Date.now() + offsetMs)
  )

  useEffect(() => {
    if (endMs == null) {
      queueMicrotask(() => setSecondsLeft(null))
      return
    }
    const tick = () =>
      setSecondsLeft(secondsUntil(endMs, Date.now() + offsetMs))
    queueMicrotask(tick)
    const id = window.setInterval(tick, 200)
    return () => window.clearInterval(id)
  }, [endMs, offsetMs])

  return secondsLeft
}
