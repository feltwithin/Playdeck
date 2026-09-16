"use client"

import { useEffect, useRef } from "react"
import { Timer } from "lucide-react"

import { closeExpiredQuestion } from "@/features/firestore/live-session-mutations"
import { getFirebaseDb } from "@/features/firestore/firebase-app"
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
      const db = getFirebaseDb()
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
      className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-sm font-semibold tabular-nums text-amber-600 dark:text-amber-400"
    >
      <Timer className="h-3.5 w-3.5" aria-hidden />
      {secondsLeft}s left
    </span>
  )
}
