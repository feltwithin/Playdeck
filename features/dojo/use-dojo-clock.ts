import { useEffect, useState } from "react"

const MINUTE_MS = 60_000
/** Each new `nowMs` arg is a fresh server run, so queries only see a coarse clock. */
const QUERY_STEP_MS = 5 * MINUTE_MS

const minuteNow = () => Math.floor(Date.now() / MINUTE_MS) * MINUTE_MS

/**
 * Queries can't read the clock, so the client supplies it. `nowMs` ticks a
 * minute at a time for countdowns; `queryNowMs` moves every five minutes, or
 * as soon as `wakeAtMs` (say, the next review) passes. Neither ticks while
 * the tab is hidden, and both catch up when it shows again.
 */
export function useDojoClock(wakeAtMs?: number | null) {
  const [nowMs, setNowMs] = useState(minuteNow)
  useEffect(() => {
    let id: number | undefined
    const start = () => {
      window.clearInterval(id)
      id = undefined
      if (document.visibilityState === "hidden") return
      setNowMs(minuteNow())
      id = window.setInterval(() => setNowMs(minuteNow()), MINUTE_MS)
    }
    start()
    document.addEventListener("visibilitychange", start)
    return () => {
      window.clearInterval(id)
      document.removeEventListener("visibilitychange", start)
    }
  }, [])

  const step = Math.floor(nowMs / QUERY_STEP_MS) * QUERY_STEP_MS
  const woke =
    wakeAtMs != null && wakeAtMs > step && wakeAtMs <= nowMs
      ? Math.ceil(wakeAtMs / MINUTE_MS) * MINUTE_MS
      : step
  return { nowMs, queryNowMs: woke }
}
