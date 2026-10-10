"use client"

import { useEffect, useRef } from "react"
import { Timer } from "@react-zero-ui/icon-sprite"

import { cn } from "@/design-system"
import { closeExpiredQuestion } from "@/features/live/live-session-mutations"
import { getConvexDb } from "@/features/live/convex-provider"
import { useQuestionCountdown } from "@/features/slides/use-question-countdown"

// Grace before followers attempt the fallback expiry close, giving the
// presenter's own 500ms-interval expiry the first shot at the doc.
export const FOLLOWER_CLOSE_GRACE_MS = 2500

export function FollowerQuestionTimer({
  sessionId,
  questionKey,
  deadlineMs,
}: {
  sessionId: string
  questionKey: string
  deadlineMs: number | null | undefined
}) {
  const secondsLeft = useQuestionCountdown(deadlineMs)
  const firedRef = useRef<string | null>(null)

  useEffect(() => {
    firedRef.current = null
  }, [questionKey])

  useEffect(() => {
    if (deadlineMs == null) return
    if (secondsLeft == null || secondsLeft > 0) return
    if (firedRef.current === questionKey) return
    firedRef.current = questionKey
    // Presenter-first expiry: the presenter closes over its own 500ms
    // countdown right at the deadline. Followers hold a grace window plus
    // jitter so 100 clients don't transaction-contend the same doc at T+0 —
    // the fallback still fires if the presenter is gone. A presenter close
    // first turns this into a cheap closed:false no-op.
    const overdueMs = Date.now() - deadlineMs
    const delayMs = Math.max(0, FOLLOWER_CLOSE_GRACE_MS - overdueMs) + Math.random() * 1200
    const t = window.setTimeout(() => {
      const db = getConvexDb()
      if (!db) return
      // Best-effort audience close: status-only flip, presenter settles awards.
      // Failures (e.g. presenter already stopped) are safe to ignore.
      void closeExpiredQuestion(db, sessionId, questionKey, Date.now()).catch(() => {})
    }, delayMs)
    return () => window.clearTimeout(t)
  }, [secondsLeft, deadlineMs, sessionId, questionKey])

  if (deadlineMs == null || secondsLeft == null) return null
  return (
    <span
      role="timer"
      aria-live="polite"
      aria-label={`${secondsLeft} seconds left to answer`}
      data-urgent={secondsLeft <= 5 ? "true" : undefined}
      className={cn(
        "frost-chip inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-bold whitespace-nowrap tabular-nums transition-colors duration-300 data-urgent:border-[#dc4646]/40 data-urgent:bg-[#ffe4e1]/80 data-urgent:text-[#b8322a]",
        secondsLeft <= 5 && secondsLeft > 0 && "timer-shake"
      )}
    >
      <Timer className="size-4 opacity-70" aria-hidden />
      <span className="tabular-nums">{secondsLeft}s</span>
    </span>
  )
}
