"use client"

import { useEffect, useId, useState } from "react"

import { cn } from "@/design-system"
import { ClearSkyBackground } from "@/design-system/components/clear-sky-background"

/**
 * Dojo's one loading state (replaces skeletons). Between questions: a pencil scribbling up and down while it travels
 * left to right, dead centre of the stage. Every pass is a freshly randomised,
 * smoothly curved stroke (zigzag, loops or wave, never the same kind twice running). The draw/erase motion lives in globals.css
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

type Frame = { left: number; right: number; mid: number; tilt: number }

/** Sharp up-and-down strokes, uneven in height and spacing. */
function zigzag({ left, right, mid, tilt }: Frame): [number, number][] {
  const strokes = Math.round(rand(5, 13))
  const flip = Math.random() < 0.5 ? 1 : -1
  const pts: [number, number][] = []
  for (let i = 0; i <= strokes; i++) {
    const t = i / strokes
    const reach = rand(6, H / 2 - 2) * (0.6 + 0.4 * Math.sin(Math.PI * t))
    const x = left + (right - left) * t + rand(-5, 5)
    const y = mid + (i % 2 === 0 ? -flip : flip) * reach + (t - 0.5) * tilt
    pts.push([x, y])
  }
  return pts
}

/** Cursive loops rolling along, like a row of l's or e's. */
function loops({ left, right, mid, tilt }: Frame): [number, number][] {
  const n = Math.round(rand(3, 7))
  const ry = rand(10, H / 2 - 4)
  const step = (right - left) / (2 * Math.PI * n)
  const rx = step * rand(1.4, 2.6) // > step, so the stroke crosses back on itself
  const flip = Math.random() < 0.5 ? 1 : -1
  const pts: [number, number][] = []
  const samples = n * 8
  for (let i = 0; i <= samples; i++) {
    const a = (i / samples) * 2 * Math.PI * n
    const t = i / samples
    const x = left + step * a - rx * Math.sin(a)
    const y = mid + flip * ry * Math.cos(a) * rand(0.85, 1) + (t - 0.5) * tilt
    pts.push([x, y])
  }
  return pts
}

/** A loose wave whose height and pitch drift as it goes. */
function wave({ left, right, mid, tilt }: Frame): [number, number][] {
  const cycles = rand(2, 5)
  const phase = rand(0, 2 * Math.PI)
  const amp = rand(8, H / 2 - 4)
  const swellRate = rand(0.6, 1.4)
  const pts: [number, number][] = []
  const samples = Math.round(cycles * 6)
  for (let i = 0; i <= samples; i++) {
    const t = i / samples
    const swell = 0.4 + 0.6 * Math.abs(Math.sin(Math.PI * t * swellRate + 0.3))
    const x = left + (right - left) * t
    const y =
      mid +
      amp * swell * Math.sin(2 * Math.PI * cycles * t + phase) +
      (t - 0.5) * tilt
    pts.push([x, y])
  }
  return pts
}

const STYLES = [zigzag, loops, wave]
let lastStyle = -1

function randomScribble(): string {
  // Never the same kind of scribble twice in a row, so consecutive loads
  // (and consecutive passes) visibly differ.
  let pick: number
  if (lastStyle < 0) pick = Math.floor(Math.random() * STYLES.length)
  else {
    pick = Math.floor(Math.random() * (STYLES.length - 1))
    if (pick >= lastStyle) pick++
  }
  lastStyle = pick
  const frame: Frame = {
    left: rand(2, 18),
    right: W - rand(2, 18),
    mid: H / 2 + rand(-5, 5),
    tilt: rand(-14, 14), // whole scribble leans a little
  }
  return smooth(STYLES[pick](frame))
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
            <stop
              offset="0"
              stopColor={tone === "light" ? "#ffffff" : "#8db4ee"}
            />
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
