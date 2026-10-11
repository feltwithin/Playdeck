"use client"

import { useEffect, useId, useState } from "react"

import { cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"

/**
 * Dojo's one loading state (replaces skeletons). Between questions: a pencil scribbling up and down while it travels
 * left to right, dead centre of the stage. Every pass is a freshly randomised,
 * smoothly curved stroke. The draw/erase motion lives in globals.css
 * (`dojo-sketch`) and stops under prefers-reduced-motion.
 */

const W = 140
const H = 56

const rand = (min: number, max: number) => min + Math.random() * (max - min)

/** Catmull-Rom through the points, as cubic Béziers, so the scribble flows. */
function smooth(pts: [number, number][]): string {
  const f = (n: number) => n.toFixed(1)
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[Math.min(pts.length - 1, i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`
  }
  return d
}

function randomScribble(): string {
  const strokes = Math.round(rand(7, 11))
  const left = rand(4, 14)
  const right = W - rand(4, 14)
  const mid = H / 2 + rand(-4, 4)
  const tilt = rand(-5, 5) // whole scribble leans a little
  const pts: [number, number][] = []
  for (let i = 0; i <= strokes; i++) {
    const t = i / strokes
    const up = i % 2 === 0
    const reach = rand(12, H / 2 - 4) * (0.75 + 0.25 * Math.sin(Math.PI * t))
    const x = left + (right - left) * t + rand(-3, 3)
    const y = mid + (up ? -reach : reach) + (t - 0.5) * tilt * 2
    pts.push([x, y])
  }
  return smooth(pts)
}

export function SketchLoader({
  label = "Loading",
  className,
  tone = "light",
}: {
  label?: string
  /** `light` for the blue page background, `blue` for the frosted practice stage. */
  tone?: "light" | "blue"
  /** Sizes the box the scribble centres in; pass `absolute inset-0` to fill a stage. */
  className?: string
}) {
  // Random on the client only (after mount) so SSR markup never mismatches.
  const gradientId = useId()
  const [d, setD] = useState<string | null>(null)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setD(randomScribble()))
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "dojo-sketch-loader flex w-full items-center justify-center",
        className
      )}
    >
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        fill="none"
        overflow="visible"
        aria-hidden
      >
        <defs>
          <linearGradient
            id={gradientId}
            gradientUnits="userSpaceOnUse"
            x1="0"
            x2={W}
            y1="0"
            y2="0"
          >
            <stop offset="0" stopColor={tone === "light" ? "#ffffff" : "#8db4ee"} />
            <stop
              offset="1"
              stopColor={tone === "light" ? "#d6e4fa" : "#4a7fd4"}
            />
          </linearGradient>
        </defs>
        {d ? (
          <path
            className={cn(
              "dojo-sketch-stroke",
              tone === "light" && "dojo-sketch-stroke--light"
            )}
            d={d}
            stroke={`url(#${gradientId})`}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength="1"
            // The stroke is fully erased as each pass ends: swap in a new one.
            onAnimationIteration={() => setD(randomScribble())}
          />
        ) : null}
      </svg>
    </div>
  )
}

/** Full-page Dojo loader: clear sky with the scribble dead centre. */
export function DojoPageLoader({ label }: { label?: string }) {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <ClearSkyBackground />
      <SketchLoader label={label} />
    </div>
  )
}
