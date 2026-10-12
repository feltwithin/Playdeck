"use client"

import { AnimatePresence, animate, motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"

/** Long enough to read the number before it floats away. */
const SHOW_MS = 4500
const SPARKS = [
  { x: -46, y: -14, d: 0 },
  { x: -30, y: 16, d: 0.04 },
  { x: 34, y: -16, d: 0.02 },
  { x: 50, y: 12, d: 0.06 },
  { x: 4, y: -22, d: 0.03 },
]

/** The XP bolt, in a 24×24 viewBox. */
export const BOLT_PATH = "M13.2 2.5 5 13.2h5.6l-1 8.3L19 10.4h-5.7l-.1-7.9Z"

export function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(0)
  // A later `to` (the server's number replacing the prediction) continues
  // from where the count is instead of restarting.
  const from = useRef(0)
  useEffect(() => {
    const controls = animate(from.current, to, {
      duration: 0.4,
      ease: "easeOut",
      onUpdate: (v) => {
        from.current = v
        setN(Math.round(v))
      },
    })
    return () => controls.stop()
  }, [to])
  return <>{n.toLocaleString()}</>
}

/**
 * A frosted pill that drops in at the top centre when an answer earns XP,
 * counts the XP up, then floats away. Re-keyed per
 * answer so every award gets its own pop; `xp` may change while it's up (the
 * server's number replacing the client's prediction).
 */
export function XpPill({ id, xp }: { id: string; xp: number }) {
  const [hiddenFor, setHiddenFor] = useState<string | null>(null)

  useEffect(() => {
    const t = setTimeout(() => setHiddenFor(id), SHOW_MS)
    return () => clearTimeout(t)
  }, [id])

  const visible = hiddenFor !== id

  return (
    <div className="pointer-events-none absolute inset-x-0 top-4 z-50 flex justify-center px-4">
      <AnimatePresence>
        {visible ? (
          <motion.div
            key={id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -28, scale: 0.7 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -14, scale: 0.92, filter: "blur(3px)" }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
            className="relative"
          >
            {SPARKS.map((s, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 size-1.5 rounded-full bg-white shadow-[0_0_8px_2px_rgba(130,180,255,0.9)]"
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                animate={{ x: s.x, y: s.y, opacity: [0, 1, 0], scale: [0.4, 1, 0.3] }}
                transition={{ duration: 0.7, delay: 0.1 + s.d, ease: "easeOut" }}
              />
            ))}
            <div className="relative overflow-hidden rounded-full border border-white/80 bg-white/55 px-4 py-2 shadow-[0_10px_30px_-8px_rgba(60,100,200,0.5),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
              <motion.span
                aria-hidden="true"
                className="absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/90 to-transparent"
                initial={{ x: "0%" }}
                animate={{ x: "400%" }}
                transition={{ duration: 0.9, delay: 0.1, ease: "easeInOut" }}
              />
              <span className="sr-only">+{xp} XP</span>
              <div aria-hidden="true" className="relative flex items-center gap-2.5">
                <motion.svg
                  viewBox="0 0 24 24"
                  className="size-5 text-[#3b6fd8]"
                  fill="currentColor"
                  aria-hidden="true"
                  initial={{ rotate: -30, scale: 0.4 }}
                  animate={{ rotate: 0, scale: [0.4, 1.25, 1] }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  <path d={BOLT_PATH} />
                </motion.svg>
                <span className="text-base leading-none font-bold text-[#2c55a0] tabular-nums">
                  +<CountUp to={xp} /> XP
                </span>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
