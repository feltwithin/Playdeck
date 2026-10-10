"use client"

import type { ReactNode } from "react"
import { motion } from "framer-motion"

/**
 * Chrome shared by the live follower and Dojo practice: the frosted progress
 * track and the full-stage layer that interactive cards rise into.
 */

/** Thin frosted progress track with a sky-blue fill. */
export function FrostProgress({
  value,
  max,
  label,
}: {
  value: number
  max: number
  label: string
}) {
  const safeMax = Math.max(1, max)
  const clamped = Math.min(Math.max(0, value), safeMax)
  const pct = (clamped / safeMax) * 100
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className="relative h-2.5 min-w-16 flex-1 overflow-hidden rounded-full bg-[#1c2740]/8 shadow-[inset_0_1px_2px_rgb(28_39_64/0.08)]"
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-linear-to-r from-[#8db4ee] to-[#4a7fd4] shadow-[0_0_12px_rgb(74_127_212/0.45)] transition-[width] duration-700 ease-(--ease-out) motion-reduce:transition-none"
        style={{ width: `max(0.625rem, ${pct}%)` }}
      >
        <span
          aria-hidden
          className="absolute inset-x-1.5 top-[2px] h-[2px] rounded-full bg-white/45"
        />
      </div>
    </div>
  )
}

/** Full-stage layer for interactive slides; rises in, fades out. */
export function StageOverlay({ children }: { children: ReactNode }) {
  return (
    <motion.div
      role="presentation"
      className="absolute inset-0 z-10 flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.12, ease: "easeOut" } }}
      transition={{ duration: 0.18, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  )
}
