"use client"

import { useEffect, useState } from "react"

import { playCueNow } from "@/features/game/game-sound"

/**
 * Pings this student when the presenter's fair picker draws them: sound,
 * vibration and a banner. Keyed on `drawnAtMs` so a refresh mid-draw doesn't
 * re-ring, but a fresh draw of the same student does.
 */
export function usePickPing(
  pick: { uid: string | null; drawnAtMs: number } | null,
  uid: string
) {
  const drawnAtMs = pick?.uid === uid ? pick.drawnAtMs : null
  const [dismissedAt, setDismissedAt] = useState<number | null>(null)
  const [firstSeen] = useState(drawnAtMs)

  useEffect(() => {
    if (drawnAtMs == null || drawnAtMs === firstSeen) return
    playCueNow("pick")
    try {
      navigator.vibrate?.([200, 100, 200])
    } catch {
      // Vibration is best-effort.
    }
  }, [drawnAtMs, firstSeen])

  return {
    picked: drawnAtMs != null && drawnAtMs !== dismissedAt,
    dismiss: () => setDismissedAt(drawnAtMs),
  }
}

export function PickedBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      role="alert"
      className="fixed inset-x-0 top-0 z-[100] flex items-center justify-center gap-4 bg-primary px-4 py-4 text-primary-foreground shadow-lg"
    >
      <span className="text-lg font-bold">🎯 You&apos;ve been picked!</span>
      <button
        type="button"
        onClick={onDismiss}
        className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium hover:bg-white/30"
      >
        Got it
      </button>
    </div>
  )
}
