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
      className="animate-pop fixed inset-x-3 top-3 z-[100] mx-auto flex max-w-md items-center justify-between gap-4 rounded-2xl border-2 border-brand-edge bg-brand px-5 py-4 text-brand-foreground shadow-[0_4px_0_var(--brand-edge)]"
    >
      <span className="text-lg font-extrabold">You&apos;ve been picked!</span>
      <button
        type="button"
        onClick={onDismiss}
        className="h-9 rounded-full bg-white px-4 text-sm font-bold text-brand shadow-[0_3px_0_var(--brand-edge)] transition-[transform,box-shadow] duration-150 ease-(--ease-out) active:translate-y-[3px] active:shadow-none"
      >
        Got it
      </button>
    </div>
  )
}
