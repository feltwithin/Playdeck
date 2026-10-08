"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "framer-motion"

// Matches the chart tokens: brand blue, green, yellow, orange, purple.
const COLORS = [
  "oklch(0.56 0.22 268)",
  "oklch(0.7 0.19 148)",
  "oklch(0.85 0.165 85)",
  "oklch(0.7 0.18 45)",
  "oklch(0.6 0.2 300)",
  "oklch(0.75 0.12 230)",
]
const PIECES = 70

type Piece = {
  left: number
  delay: number
  duration: number
  drift: number
  spin: number
  size: number
  color: string
  round: boolean
}

function makePieces(): Piece[] {
  return Array.from({ length: PIECES }, (_, i) => ({
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 2.4 + Math.random() * 1.8,
    drift: (Math.random() - 0.5) * 160,
    spin: (Math.random() - 0.5) * 900,
    size: 6 + Math.random() * 8,
    color: COLORS[i % COLORS.length]!,
    round: Math.random() < 0.3,
  }))
}

/** One-shot confetti burst over the viewport. Skipped for reduced motion. */
export function Confetti() {
  const reduceMotion = useReducedMotion()
  const [pieces] = useState(makePieces)
  if (reduceMotion) return null
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {pieces.map((piece, i) => (
        <motion.span
          key={i}
          className="absolute top-0 block"
          style={{
            left: `${piece.left}%`,
            width: piece.size,
            height: piece.round ? piece.size : piece.size * 0.45,
            backgroundColor: piece.color,
            borderRadius: piece.round ? "9999px" : "1px",
          }}
          initial={{ y: "-5vh", x: 0, rotate: 0, opacity: 1 }}
          animate={{
            y: "105vh",
            x: piece.drift,
            rotate: piece.spin,
            opacity: [1, 1, 0.8],
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: [0.2, 0.6, 0.4, 1],
          }}
        />
      ))}
    </div>
  )
}
