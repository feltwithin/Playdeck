"use client"

import { useEffect, useState } from "react"

import {
  DEFAULT_QUESTION_DURATION_SEC,
  getQuestionSecondsLeft,
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
  validateQuestionDuration,
} from "@/features/live/live-session-state"

export const QUESTION_DURATION_STORAGE_KEY = "playdeck:question-duration-sec"

export function loadQuestionDurationPreference(): number {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return DEFAULT_QUESTION_DURATION_SEC
    }
    const raw = window.localStorage.getItem(QUESTION_DURATION_STORAGE_KEY)
    if (raw == null) return DEFAULT_QUESTION_DURATION_SEC
    const parsed = Number.parseInt(raw, 10)
    const check = validateQuestionDuration(parsed)
    return check.ok ? check.durationSec : DEFAULT_QUESTION_DURATION_SEC
  } catch {
    return DEFAULT_QUESTION_DURATION_SEC
  }
}

export function saveQuestionDurationPreference(durationSec: number): void {
  const check = validateQuestionDuration(durationSec)
  if (!check.ok) return
  try {
    window.localStorage?.setItem(
      QUESTION_DURATION_STORAGE_KEY,
      String(check.durationSec),
    )
  } catch {
    // best-effort persistence only
  }
}

export function useQuestionCountdown(
  deadlineMs: number | null | undefined,
  intervalMs = 500,
): number | null {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (deadlineMs == null) return
    // Skip state updates when the displayed second hasn't changed: the
    // interval fires 2x/sec for expiry precision, but re-rendering the
    // header twice per second while presenting is wasteful.
    let lastSecond = getQuestionSecondsLeft(deadlineMs, Date.now())
    const t = window.setInterval(() => {
      const nextSecond = getQuestionSecondsLeft(deadlineMs, Date.now())
      if (nextSecond !== lastSecond) {
        lastSecond = nextSecond
        setNow(Date.now())
      }
    }, intervalMs)
    return () => window.clearInterval(t)
  }, [deadlineMs, intervalMs])
  if (deadlineMs == null) return null
  return getQuestionSecondsLeft(deadlineMs, now)
}

export {
  DEFAULT_QUESTION_DURATION_SEC,
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
}
