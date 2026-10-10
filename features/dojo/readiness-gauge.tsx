"use client"

import { useEffect, useId, useState } from "react"

/**
 * A speedometer for exam readiness. `value` is 0..1, or null when there isn't
 * enough evidence yet: then the dial stays empty and reads "???" / "Unsure".
 */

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
  if (value == null) return "Unsure"
  if (value >= 0.8) return "On track"
  if (value >= 0.5) return "Getting there"
  return "Needs work"
}

export function ReadinessGauge({
  value,
  className,
  compact = false,
}: {
  value: number | null
  className?: string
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

  return (
    <div
      role="meter"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={unsure ? undefined : percent}
      aria-valuetext={unsure ? "Unsure" : `${percent}% ready`}
      className={className}
    >
      <svg viewBox={compact ? "0 0 120 90" : "0 0 120 104"} className="block w-full overflow-visible">
        <defs>
          <linearGradient id={gradientId} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#e0892f" />
            <stop offset="0.5" stopColor="#4a7fd4" />
            <stop offset="1" stopColor="#22a86a" />
          </linearGradient>
        </defs>
        <path
          d={ARC}
          fill="none"
          stroke="rgb(28 39 64 / 0.1)"
          strokeWidth="8"
          strokeLinecap="round"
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
            className="transition-[stroke-dashoffset] duration-700 ease-(--ease-out) motion-reduce:transition-none"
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
            className="fill-[#1c2740]/60"
            style={{ fontSize: 8.5, fontWeight: 600, letterSpacing: "0.06em" }}
          >
            {readinessLabel(value).toUpperCase()}
          </text>
        )}
      </svg>
    </div>
  )
}
