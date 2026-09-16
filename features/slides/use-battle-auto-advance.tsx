"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { Button } from "@/design-system"

/** B4: results → battle_log → podium auto-advance delay. */
export const BATTLE_AUTO_ADVANCE_MS = 8000

/**
 * Local presenter-only countdown that fires `onAdvance` once after
 * `delayMs`. The callback ref pattern keeps the timer stable across renders
 * (inline closures change identity every render); `phaseKey` (e.g.
 * `${battlePhase}:${battleQuestionKey}`) restarts it on phase changes.
 * `hold()` cancels the timer (presenter Back/Stay override); `skip()`
 * advances immediately (presenter Skip override). Audience clients never
 * mount this — they follow battlePhase via subscription.
 */
export function useBattleAutoAdvance(args: {
  enabled: boolean
  phaseKey: string
  delayMs?: number
  onAdvance: () => void
}): {
  secondsLeft: number
  held: boolean
  hold: () => void
  skip: () => void
} {
  const { enabled, phaseKey, delayMs = BATTLE_AUTO_ADVANCE_MS, onAdvance } = args
  const [secondsLeft, setSecondsLeft] = useState(Math.ceil(delayMs / 1000))
  const [held, setHeld] = useState(false)
  const [trackedKey, setTrackedKey] = useState(phaseKey)
  const onAdvanceRef = useRef(onAdvance)
  useEffect(() => {
    onAdvanceRef.current = onAdvance
  })
  // Guard so onAdvance fires at most once per phase: skip() sets held
  // asynchronously, so the pending timeout could otherwise fire in the same
  // tick (or skip could be double-clicked) and advance twice.
  const firedRef = useRef(false)
  useEffect(() => {
    firedRef.current = false
  }, [phaseKey])
  const fireOnce = useCallback(() => {
    if (firedRef.current) return
    firedRef.current = true
    onAdvanceRef.current()
  }, [])

  // Reset the countdown when the phase changes. This is the documented
  // derived-state pattern (adjust state during render, not in an effect).
  if (trackedKey !== phaseKey) {
    setTrackedKey(phaseKey)
    setHeld(false)
    setSecondsLeft(Math.ceil(delayMs / 1000))
  }

  useEffect(() => {
    if (!enabled || held) return
    const started = Date.now()
    const tick = window.setInterval(() => {
      setSecondsLeft(Math.max(0, Math.ceil((delayMs - (Date.now() - started)) / 1000)))
    }, 250)
    const t = window.setTimeout(() => {
      fireOnce()
    }, delayMs)
    return () => {
      window.clearTimeout(t)
      window.clearInterval(tick)
    }
  }, [enabled, held, phaseKey, delayMs, fireOnce])

  return {
    secondsLeft,
    held,
    hold: () => setHeld(true),
    skip: () => {
      setHeld(true)
      fireOnce()
    },
  }
}

export function BattleAutoAdvanceBanner({
  label,
  secondsLeft,
  held,
  onSkip,
  onStay,
  onBack,
}: {
  label: string
  secondsLeft: number
  held: boolean
  onSkip: () => void
  onStay: () => void
  /** B4 Back: optional previous-phase nav (battle_log → results, podium → battle_log). */
  onBack?: () => void
}) {
  return (
    <div
      className="flex flex-wrap items-center justify-center gap-3 px-4 py-2 text-center"
      role="status"
      aria-live="polite"
    >
      <p className="text-xs font-medium text-muted-foreground">
        {held ? `${label} paused — advance manually.` : `${label} in ${secondsLeft}s…`}
      </p>
      {!held ? (
        <>
          {onBack ? (
            <Button type="button" variant="ghost" size="sm" onClick={onBack}>
              Back
            </Button>
          ) : null}
          <Button type="button" variant="outline" size="sm" onClick={onSkip}>
            Skip
          </Button>
          <Button type="button" variant="ghost" size="sm" onClick={onStay}>
            Stay
          </Button>
        </>
      ) : onBack ? (
        <Button type="button" variant="ghost" size="sm" onClick={onBack}>
          Back
        </Button>
      ) : null}
    </div>
  )
}
