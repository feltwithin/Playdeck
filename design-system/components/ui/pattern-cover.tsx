import type { CSSProperties, ReactNode } from "react"

import { cn } from "../../lib/utils"

const COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--chart-3)",
] as const
const PATTERNS = ["dots", "grid", "stripes", "rings"] as const

export type CoverPattern = (typeof PATTERNS)[number]

/** Small stable hash so a seed keeps its colour and pattern everywhere. */
function hash(value: string): number {
  // FNV-1a, then a final mix so similar ids still spread out.
  let h = 0x811c9dc5
  for (let i = 0; i < value.length; i++) {
    h ^= value.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  h ^= h >>> 15
  h = Math.imul(h, 0x2c1b3c6d)
  h ^= h >>> 12
  return h >>> 0
}

export function patternCover(seed: string): {
  color: string
  pattern: CoverPattern
} {
  const h = hash(seed)
  return {
    color: COLORS[h % COLORS.length],
    pattern: PATTERNS[(h >>> 8) % PATTERNS.length],
  }
}

/**
 * A coloured, patterned cover picked from `seed` (usually a document id).
 * Decorative unless it has children.
 */
export function PatternCover({
  seed,
  className,
  children,
}: {
  seed: string
  className?: string
  children?: ReactNode
}) {
  const { color, pattern } = patternCover(seed)
  return (
    <div
      aria-hidden={children ? undefined : true}
      data-pattern={pattern}
      style={{ "--cover": color } as CSSProperties}
      className={cn("cover-pattern", className)}
    >
      {children}
    </div>
  )
}
