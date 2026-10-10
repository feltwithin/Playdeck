"use client"

import { useEffect, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

import { playCueNow } from "@/features/feedback/sound"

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
  const reduceMotion = useReducedMotion()
  return (
    <motion.div
      role="alert"
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98 }}
      transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
      className="glass-panel fixed inset-x-3 top-3 z-[100] mx-auto flex max-w-md items-center gap-3 rounded-full py-2 pr-2 pl-5"
    >
      <span aria-hidden className="relative flex size-2.5 shrink-0">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#4a7fd4]/60 motion-reduce:hidden" />
        <span className="relative size-2.5 rounded-full bg-[#4a7fd4]" />
      </span>
      <span className="flex-1 text-[0.9375rem] font-semibold">
        You&apos;ve been picked!
      </span>
      <button
        type="button"
        onClick={onDismiss}
        className="h-10 rounded-full bg-[#1c2740] px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-150 outline-none hover:bg-[#1c2740]/90 focus-visible:ring-4 focus-visible:ring-[#1c2740]/15 active:scale-[0.97]"
      >
        Got it
      </button>
    </motion.div>
  )
}
