"use client"

import { useEffect, useId, useState, type PointerEvent } from "react"

/**
 * A speedometer for exam readiness. `value` is 0..1, or null when there isn't
 * enough evidence yet: then the dial stays empty and reads "???" / "Unsure".
 */

/** Compact dial crops the viewBox to the outer prep arc so it fills its box. */
const COMPACT_X = 10
const COMPACT_W = 100
const CX = 60
const CY = 58
const R = 46
/** Degrees from 12 o'clock: the dial sweeps from -120° to +120°. */
const START = -120
const SWEEP = 240

function point(deg: number, r: number): [number, number] {
  const rad = (deg * Math.PI) / 180
  return [CX + r * Math.sin(rad), CY - r * Math.cos(rad)]
}

const [sx, sy] = point(START, R)
const [ex, ey] = point(START + SWEEP, R)
const ARC = `M${sx.toFixed(2)} ${sy.toFixed(2)} A${R} ${R} 0 1 1 ${ex.toFixed(2)} ${ey.toFixed(2)}`

const TICKS = Array.from({ length: 11 }, (_, i) => {
  const deg = START + (SWEEP * i) / 10
  const major = i % 5 === 0
  const [x1, y1] = point(deg, R - 9)
  const [x2, y2] = point(deg, R - (major ? 14 : 12))
  return { x1, y1, x2, y2, major }
})

export function readinessLabel(value: number | null): string {
  if (value == null) return "Not sure yet"
  if (value >= 0.8) return "Looking good"
  if (value >= 0.5) return "Getting there"
  return "Warming up"
}

const PREP_R = 55
const [psx, psy] = point(START, PREP_R)
const [pex, pey] = point(START + SWEEP, PREP_R)
const PREP_ARC = `M${psx.toFixed(2)} ${psy.toFixed(2)} A${PREP_R} ${PREP_R} 0 1 1 ${pex.toFixed(2)} ${pey.toFixed(2)}`

export function ReadinessGauge({
  value,
  className,
  compact = false,
  prep = null,
}: {
  value: number | null
  className?: string
  /** Exam-prep problems solved: drawn as a thin outer arc and in the caption. */
  prep?: { done: number; total: number } | null
  /** Small dial: drops the caption, which is illegible below ~100px. */
  compact?: boolean
}) {
  const gradientId = useId()
  const unsure = value == null
  const target = unsure ? 0 : Math.min(Math.max(value, 0), 1)
  // Start at zero and sweep up after the first paint.
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(target))
    return () => cancelAnimationFrame(frame)
  }, [target])

  const percent = Math.round(target * 100)

  const prepTarget =
    prep && prep.total > 0 ? Math.min(Math.max(prep.done / prep.total, 0), 1) : 0
  const [prepShown, setPrepShown] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setPrepShown(prepTarget))
    return () => cancelAnimationFrame(frame)
  }, [prepTarget])
  const prepDone = prep != null && prep.total > 0 && prep.done >= prep.total
  const prepCaption = !prep ? "" : prepDone ? "PREP DONE" : `PREP ${prep.done}/${prep.total}`
  const prepTip = !prep ? "" : prepDone ? "Prep done" : `Prep ${prep.done}/${prep.total}`
  // Hover zones: anywhere outside the dial is prep, anywhere on it is readiness.
  // The caption defaults to readiness.
  const [zone, setZone] = useState<"main" | "prep" | null>(null)
  const hoverPrep = zone === "prep" && prep != null
  const hoverMain = zone === "main"
  function onMove(e: PointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width === 0) return
    const scale = rect.width / (compact ? COMPACT_W : 120)
    const x = (e.clientX - rect.left) / scale + (compact ? COMPACT_X : 0)
    const y = (e.clientY - rect.top) / scale
    const outside = Math.hypot(x - CX, y - CY) > R + 6
    setZone(outside && prep ? "prep" : "main")
  }
  const prepSpoken = prep ? `, ${prep.done} of ${prep.total} prep problems solved` : ""

  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={unsure ? undefined : percent}
      aria-valuetext={
        unsure ? `Not sure yet${prepSpoken}` : `${percent}% ready${prepSpoken}`
      }
      className={compact ? `relative ${className ?? ""}` : className}
    >
      <svg
        viewBox={compact ? `${COMPACT_X} 0 ${COMPACT_W} 90` : "0 0 120 104"}
        className="block w-full overflow-visible"
        onPointerMove={onMove}
        onPointerLeave={() => setZone(null)}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#e0892f" />
            <stop offset="0.5" stopColor="#4a7fd4" />
            <stop offset="1" stopColor="#22a86a" />
          </linearGradient>
        </defs>
        {prep ? (
          <>
            <path
              d={PREP_ARC}
              fill="none"
              stroke={hoverPrep ? "rgb(44 85 160 / 0.28)" : "rgb(28 39 64 / 0.07)"}
              strokeWidth="3"
              className="transition-[stroke] duration-150"
              strokeLinecap="round"
            />
            {prepTarget > 0 ? (
              <path
                d={PREP_ARC}
                fill="none"
                stroke={hoverPrep ? "#1d6fe8" : "#2c55a0"}
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100 100"
                strokeDashoffset={100 - prepShown * 100}
                className="transition-[stroke-dashoffset,stroke] duration-700 ease-(--ease-out) motion-reduce:transition-none"
              />
            ) : null}
          </>
        ) : null}
        <path
          d={ARC}
          fill="none"
          stroke={hoverMain ? "rgb(74 127 212 / 0.28)" : "rgb(28 39 64 / 0.1)"}
          strokeWidth="8"
          strokeLinecap="round"
          className="transition-[stroke] duration-150"
        />
        {unsure ? null : (
          <path
            d={ARC}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth="8"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 100"
            strokeDashoffset={100 - shown * 100}
            style={{ filter: hoverMain ? "saturate(1.5) brightness(1.08)" : undefined }}
            className="transition-[stroke-dashoffset,filter] duration-700 ease-(--ease-out) motion-reduce:transition-none"
          />
        )}
        {TICKS.map((t, i) => (
          <line
            key={i}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke="rgb(28 39 64)"
            strokeOpacity={t.major ? 0.35 : 0.18}
            strokeWidth={t.major ? 1.5 : 1}
            strokeLinecap="round"
          />
        ))}
        <g
          style={{
            transform: `rotate(${START + SWEEP * shown}deg)`,
            transformOrigin: `${CX}px ${CY}px`,
          }}
          className="transition-transform duration-700 ease-(--ease-out) motion-reduce:transition-none"
          opacity={unsure ? 0.3 : 1}
        >
          <path
            d={`M${CX - 2} ${CY} L${CX} ${CY - R + 16} L${CX + 2} ${CY} Z`}
            fill="#1c2740"
          />
        </g>
        <circle cx={CX} cy={CY} r="4.5" fill="#1c2740" opacity={unsure ? 0.3 : 1} />
        <circle cx={CX} cy={CY} r="1.6" fill="white" />
        <text
          x={CX}
          y={CY + 30}
          textAnchor="middle"
          className="fill-[#1c2740] font-display"
          style={{ fontSize: 22, letterSpacing: "-0.02em" }}
        >
          {unsure ? "???" : `${percent}%`}
        </text>
        {compact ? null : (
          <text
            x={CX}
            y={CY + 43}
            textAnchor="middle"
            className={`transition-[fill] duration-150 ${hoverPrep ? "fill-[#1d6fe8]" : hoverMain ? "fill-[#4a7fd4]" : "fill-[#1c2740]/60"}`}
            style={{ fontSize: 8.5, fontWeight: 600, letterSpacing: "0.06em" }}
          >
            {hoverPrep && prep ? prepCaption : readinessLabel(value).toUpperCase()}
          </text>
        )}
      </svg>
      {compact ? (
        <span
          aria-hidden
          className={`pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 rounded-full bg-[#1c2740] px-2.5 py-1 text-xs leading-none font-semibold whitespace-nowrap text-white shadow-[0_4px_12px_rgb(28_39_64/0.25)] transition-opacity duration-150 ${zone ? "opacity-100" : "opacity-0"}`}
        >
          {hoverPrep && prep ? prepTip : readinessLabel(value)}
        </span>
      ) : null}
    </div>
  )
}
