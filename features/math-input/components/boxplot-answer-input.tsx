"use client"

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"

import { cn } from "@/design-system"
import {
  BOXPLOT_PART_LABELS,
  decodeBoxplot,
  encodeBoxplot,
  requiredParts,
  snapToAxis,
  tickCount,
  type BoxplotPart,
  type BoxplotSpec,
  type BoxplotValues,
} from "@/features/math-input/boxplot"

const W = 640
const H = 214
const MARGIN = 30
const AXIS_Y = 186
const BOX_TOP = 112
const BOX_BOTTOM = 156
const MID_Y = (BOX_TOP + BOX_BOTTOM) / 2
const LANE_Y: Record<BoxplotPart, number> = {
  lowfence: 14,
  highfence: 14,
  low: 40,
  high: 40,
  q1: 66,
  q3: 66,
  median: 90,
}

const PART_TONE: Record<BoxplotPart, string> = {
  low: "text-foreground",
  high: "text-foreground",
  q1: "text-brand",
  q3: "text-brand",
  median: "text-brand",
  lowfence: "text-warning",
  highfence: "text-warning",
}

const SHORT: Record<BoxplotPart, string> = {
  low: "Low",
  high: "High",
  q1: "Q1",
  q3: "Q3",
  median: "Med",
  lowfence: "Fence",
  highfence: "Fence",
}

type Axis = BoxplotSpec["axis"]

function xOf(axis: Axis, value: number): number {
  return MARGIN + ((value - axis.min) / (axis.max - axis.min)) * (W - 2 * MARGIN)
}

function valueOfX(axis: Axis, x: number): number {
  return axis.min + ((x - MARGIN) / (W - 2 * MARGIN)) * (axis.max - axis.min)
}

/** Tick values, and the subset that gets a number (about a dozen labels at most). */
function ticks(axis: Axis): { all: number[]; labelled: Set<number> } {
  const n = tickCount(axis)
  const all = Array.from({ length: n }, (_, i) => Number((axis.min + i * axis.step).toFixed(6)))
  // Label every k-th tick, with k·step a round number (1, 2, 2.5, 5 × a power of ten).
  const nice = (v: number) => {
    const m = v / 10 ** Math.floor(Math.log10(v))
    return [1, 2, 2.5, 5, 10].some((x) => Math.abs(m - x) < 1e-6)
  }
  let every = Math.max(1, Math.ceil(n / 13))
  while (!nice(Number((every * axis.step).toFixed(6))) && every < n) every++
  return { all, labelled: new Set(all.filter((_, i) => i % every === 0)) }
}

const fmt = (n: number) => String(Number(n.toFixed(6)))

type PinProps = {
  axis: Axis
  part: BoxplotPart
  value: number
  hidden?: boolean
  interactive: boolean
  onPick?: (e: React.PointerEvent) => void
  onKey?: (e: React.KeyboardEvent) => void
}

/** A part's label bubble and the line down to the axis. */
function Pin({ axis, part, value, hidden, interactive, onPick, onKey }: PinProps) {
  if (hidden) return null
  const x = xOf(axis, value)
  const y = LANE_Y[part]
  const fence = part === "lowfence" || part === "highfence"
  return (
    <g
      className={cn(PART_TONE[part], interactive && "cursor-grab outline-none")}
      style={{ touchAction: "none" }}
      tabIndex={interactive ? 0 : undefined}
      role={interactive ? "slider" : undefined}
      aria-label={interactive ? `${BOXPLOT_PART_LABELS[part]}` : undefined}
      aria-valuemin={axis.min}
      aria-valuemax={axis.max}
      aria-valuenow={value}
      onPointerDown={interactive ? onPick : undefined}
      onKeyDown={interactive ? onKey : undefined}
    >
      <line
        x1={x}
        x2={x}
        y1={y + 12}
        y2={AXIS_Y}
        stroke="currentColor"
        strokeWidth={fence ? 1.6 : 1}
        strokeDasharray={fence ? "5 4" : "2 4"}
        opacity={fence ? 0.9 : 0.45}
      />
      <rect
        x={x - 27}
        y={y - 12}
        width={54}
        height={24}
        rx={12}
        className="fill-card"
        stroke="currentColor"
        strokeWidth={2}
      />
      <text
        x={x}
        y={y + 0.5}
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize={12}
        fontWeight={700}
        fill="currentColor"
      >
        {SHORT[part]} {fmt(value)}
      </text>
      {interactive ? <rect x={x - 28} y={y - 13} width={56} height={AXIS_Y - y + 13} fill="transparent" /> : null}
    </g>
  )
}

type ViewProps = {
  spec: BoxplotSpec
  values: Partial<Record<BoxplotPart, number>>
  outliers: number[]
  /** A dashed guide while dragging. */
  guide?: number | null
  /** Parts or outliers currently being carried (not drawn). */
  carrying?: { part?: BoxplotPart; outlier?: number } | null
  interactive?: boolean
  onPickPart?: (part: BoxplotPart, e: React.PointerEvent) => void
  onPickOutlier?: (index: number, e: React.PointerEvent) => void
  onKeyPart?: (part: BoxplotPart, e: React.KeyboardEvent) => void
  onKeyOutlier?: (index: number, e: React.KeyboardEvent) => void
  svgRef?: React.Ref<SVGSVGElement>
  className?: string
  label?: string
}

/** The number line and whatever has been placed on it. Read-only unless `interactive`. */
export const BoxplotView = memo(function BoxplotView({
  spec,
  values,
  outliers,
  guide,
  carrying,
  interactive = false,
  onPickPart,
  onPickOutlier,
  onKeyPart,
  onKeyOutlier,
  svgRef,
  className,
  label,
}: ViewProps) {
  const { axis } = spec
  const { all, labelled } = useMemo(() => ticks(axis), [axis])
  const visible = (part: BoxplotPart) => (carrying?.part === part ? undefined : values[part])
  const vq1 = visible("q1")
  const vq3 = visible("q3")
  const vlow = visible("low")
  const vhigh = visible("high")
  const vmed = visible("median")
  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label ?? "Box plot number line"}
      className={cn("block w-full max-w-2xl select-none", className)}
      style={{ touchAction: "none" }}
    >
      {/* axis */}
      <line x1={MARGIN - 10} x2={W - MARGIN + 10} y1={AXIS_Y} y2={AXIS_Y} className="stroke-foreground" strokeWidth={1.6} />
      {all.map((t) => (
        <g key={t}>
          <line
            x1={xOf(axis, t)}
            x2={xOf(axis, t)}
            y1={AXIS_Y - (labelled.has(t) ? 6 : 3)}
            y2={AXIS_Y + (labelled.has(t) ? 6 : 3)}
            className="stroke-foreground"
            strokeWidth={1.2}
          />
          {labelled.has(t) ? (
            <text x={xOf(axis, t)} y={AXIS_Y + 22} textAnchor="middle" fontSize={13} className="fill-foreground">
              {fmt(t)}
            </text>
          ) : null}
        </g>
      ))}

      {/* box, median and whiskers */}
      {vq1 != null && vq3 != null ? (
        <rect
          x={xOf(axis, vq1)}
          y={BOX_TOP}
          width={Math.max(0, xOf(axis, vq3) - xOf(axis, vq1))}
          height={BOX_BOTTOM - BOX_TOP}
          className="fill-brand/15 stroke-foreground"
          strokeWidth={2}
        />
      ) : null}
      {vmed != null ? (
        <line x1={xOf(axis, vmed)} x2={xOf(axis, vmed)} y1={BOX_TOP} y2={BOX_BOTTOM} className="stroke-brand" strokeWidth={4} />
      ) : null}
      {vlow != null ? (
        <g className="stroke-foreground" strokeWidth={2}>
          {vq1 != null ? <line x1={xOf(axis, vlow)} x2={xOf(axis, vq1)} y1={MID_Y} y2={MID_Y} /> : null}
          <line x1={xOf(axis, vlow)} x2={xOf(axis, vlow)} y1={MID_Y - 11} y2={MID_Y + 11} />
        </g>
      ) : null}
      {vhigh != null ? (
        <g className="stroke-foreground" strokeWidth={2}>
          {vq3 != null ? <line x1={xOf(axis, vq3)} x2={xOf(axis, vhigh)} y1={MID_Y} y2={MID_Y} /> : null}
          <line x1={xOf(axis, vhigh)} x2={xOf(axis, vhigh)} y1={MID_Y - 11} y2={MID_Y + 11} />
        </g>
      ) : null}

      {/* outliers */}
      {outliers.map((o, i) =>
        carrying?.outlier === i ? null : (
          <g
            key={`${i}-${o}`}
            className={cn("text-destructive", interactive && "cursor-grab outline-none")}
            style={{ touchAction: "none" }}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? "slider" : undefined}
            aria-label={interactive ? `Outlier ${i + 1}` : undefined}
            aria-valuenow={o}
            aria-valuemin={axis.min}
            aria-valuemax={axis.max}
            onPointerDown={interactive ? (e) => onPickOutlier?.(i, e) : undefined}
            onKeyDown={interactive ? (e) => onKeyOutlier?.(i, e) : undefined}
          >
            <circle cx={xOf(axis, o)} cy={MID_Y} r={8} className="fill-card" stroke="currentColor" strokeWidth={2.4} />
            <text x={xOf(axis, o)} y={MID_Y - 16} textAnchor="middle" fontSize={12} fontWeight={700} fill="currentColor">
              {fmt(o)}
            </text>
            {interactive ? <circle cx={xOf(axis, o)} cy={MID_Y} r={16} fill="transparent" /> : null}
          </g>
        )
      )}

      {/* label pins */}
      {(Object.keys(values) as BoxplotPart[]).map((part) => {
        const value = values[part]
        if (value == null) return null
        return (
          <Pin
            key={part}
            axis={axis}
            part={part}
            value={value}
            hidden={carrying?.part === part}
            interactive={interactive}
            onPick={(e) => onPickPart?.(part, e)}
            onKey={(e) => onKeyPart?.(part, e)}
          />
        )
      })}

      {guide != null ? (
        <g pointerEvents="none">
          <line
            x1={xOf(axis, guide)}
            x2={xOf(axis, guide)}
            y1={4}
            y2={AXIS_Y}
            className="stroke-primary"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
          <text x={xOf(axis, guide)} y={AXIS_Y - 6} textAnchor="middle" fontSize={13} fontWeight={700} className="fill-primary">
            {fmt(guide)}
          </text>
        </g>
      ) : null}
    </svg>
  )
})

type Carry =
  | { kind: "part"; part: BoxplotPart; existing: boolean }
  | { kind: "outlier"; index: number | null }

type Props = {
  spec: BoxplotSpec
  /** The encoded plot once every required part is placed, else null. */
  onChange: (encoded: string | null) => void
  disabled?: boolean
  className?: string
}

/**
 * The box-plot exercise: drag the parts from the tray onto the number line,
 * drag them again to adjust, drop one back off the line to remove it.
 * Arrow keys nudge a focused part and Delete removes it.
 */
export function BoxplotAnswerInput({ spec, onChange, disabled = false, className }: Props) {
  const { axis } = spec
  const [placed, setPlaced] = useState<Partial<Record<BoxplotPart, number>>>({})
  const [outliers, setOutliers] = useState<number[]>([])
  const [carry, setCarry] = useState<Carry | null>(null)
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null)
  /** The snapped value under the pointer while carrying (null off the line). */
  const [guide, setGuide] = useState<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  const required = useMemo(() => requiredParts(spec), [spec])
  const unplaced = required.filter((p) => placed[p] == null)

  useEffect(() => {
    const complete = required.every((p) => placed[p] != null)
    onChangeRef.current(
      complete ? encodeBoxplot(spec, { ...(placed as BoxplotValues), outliers }) : null
    )
  }, [placed, outliers, required, spec])

  /** The snapped value under the pointer, or null when it is not over the number line. */
  const valueAt = useCallback(
    (clientX: number, clientY: number): number | null => {
      const svg = svgRef.current
      if (!svg) return null
      const rect = svg.getBoundingClientRect()
      const slack = 28
      if (
        clientX < rect.left - slack ||
        clientX > rect.right + slack ||
        clientY < rect.top - slack ||
        clientY > rect.bottom + slack
      ) {
        return null
      }
      const x = ((clientX - rect.left) / rect.width) * W
      return snapToAxis(axis, valueOfX(axis, x))
    },
    [axis]
  )

  const drop = useCallback(
    (c: Carry, value: number | null) => {
      if (c.kind === "part") {
        setPlaced((prev) => {
          const next = { ...prev }
          if (value == null) delete next[c.part]
          else next[c.part] = value
          return next
        })
      } else {
        setOutliers((prev) => {
          if (c.index == null) return value == null ? prev : [...prev, value]
          return value == null ? prev.filter((_, i) => i !== c.index) : prev.map((o, i) => (i === c.index ? value : o))
        })
      }
    },
    []
  )

  // While carrying, follow the pointer on the window so the drop works anywhere.
  useEffect(() => {
    if (!carry) return
    const move = (e: PointerEvent) => {
      setPointer({ x: e.clientX, y: e.clientY })
      setGuide(valueAt(e.clientX, e.clientY))
    }
    const up = (e: PointerEvent) => {
      const value = valueAt(e.clientX, e.clientY)
      // A new chip dropped off the line is cancelled; a placed one dropped off the line is removed.
      const isNew = (carry.kind === "part" && !carry.existing) || (carry.kind === "outlier" && carry.index == null)
      if (value != null || !isNew) drop(carry, value)
      setCarry(null)
      setPointer(null)
      setGuide(null)
    }
    const cancel = () => {
      setCarry(null)
      setPointer(null)
      setGuide(null)
    }
    window.addEventListener("pointermove", move)
    window.addEventListener("pointerup", up)
    window.addEventListener("pointercancel", cancel)
    return () => {
      window.removeEventListener("pointermove", move)
      window.removeEventListener("pointerup", up)
      window.removeEventListener("pointercancel", cancel)
    }
  }, [carry, drop, valueAt])

  const begin = (c: Carry, e: React.PointerEvent) => {
    if (disabled || e.button !== 0) return
    e.preventDefault()
    setCarry(c)
    setPointer({ x: e.clientX, y: e.clientY })
    setGuide(valueAt(e.clientX, e.clientY))
  }

  const middle = () => snapToAxis(axis, (axis.min + axis.max) / 2)
  const nudge = (current: number, e: React.KeyboardEvent): number | null | undefined => {
    const big = e.shiftKey ? 5 : 1
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") return snapToAxis(axis, current - axis.step * big)
    if (e.key === "ArrowRight" || e.key === "ArrowUp") return snapToAxis(axis, current + axis.step * big)
    if (e.key === "Delete" || e.key === "Backspace") return null
    return undefined
  }

  const carrying =
    carry?.kind === "part" && carry.existing
      ? { part: carry.part }
      : carry?.kind === "outlier" && carry.index != null
        ? { outlier: carry.index }
        : null

  return (
    <div className={cn("w-full space-y-3", className)}>
      <div
        className="flex min-h-11 flex-wrap items-center gap-2"
        aria-label="Parts to place"
        role="group"
      >
        {unplaced.map((part) => (
          <button
            key={part}
            type="button"
            disabled={disabled}
            onPointerDown={(e) => begin({ kind: "part", part, existing: false }, e)}
            onClick={(e) => {
              // Keyboard activation (no pointer): drop it mid-axis, then nudge with the arrows.
              if (e.detail === 0) drop({ kind: "part", part, existing: false }, middle())
            }}
            style={{ touchAction: "none" }}
            className={cn(
              "cursor-grab rounded-full border-2 bg-card px-3 py-1 text-sm font-semibold select-none active:cursor-grabbing active:scale-95 disabled:cursor-not-allowed disabled:opacity-60",
              PART_TONE[part],
              "border-current"
            )}
          >
            <span className="text-foreground">{BOXPLOT_PART_LABELS[part]}</span>
          </button>
        ))}
        {spec.outliers ? (
          <button
            type="button"
            disabled={disabled}
            onPointerDown={(e) => begin({ kind: "outlier", index: null }, e)}
            onClick={(e) => {
              if (e.detail === 0) drop({ kind: "outlier", index: null }, middle())
            }}
            style={{ touchAction: "none" }}
            className="cursor-grab rounded-full border-2 border-destructive bg-card px-3 py-1 text-sm font-semibold text-foreground select-none active:cursor-grabbing active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Outlier (drag as many as you need)
          </button>
        ) : null}
        {unplaced.length === 0 && !spec.outliers ? (
          <span className="text-sm text-muted-foreground">Everything is placed. Drag a marker to adjust it.</span>
        ) : null}
      </div>

      <BoxplotView
        spec={spec}
        values={placed}
        outliers={outliers}
        guide={guide}
        carrying={carrying}
        interactive={!disabled}
        svgRef={svgRef}
        onPickPart={(part, e) => begin({ kind: "part", part, existing: true }, e)}
        onPickOutlier={(index, e) => begin({ kind: "outlier", index }, e)}
        onKeyPart={(part, e) => {
          const next = nudge(placed[part]!, e)
          if (next === undefined) return
          e.preventDefault()
          drop({ kind: "part", part, existing: true }, next)
        }}
        onKeyOutlier={(index, e) => {
          const next = nudge(outliers[index], e)
          if (next === undefined) return
          e.preventDefault()
          drop({ kind: "outlier", index }, next)
        }}
      />
      <p className="text-xs text-muted-foreground">
        Drag each part onto the number line. Drag a placed part to move it, or off the line to remove it.
      </p>

      {carry && pointer ? (
        <div
          aria-hidden
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-card px-3 py-1 text-sm font-semibold shadow-lift"
          style={{ left: pointer.x, top: pointer.y - 26 }}
        >
          {carry.kind === "part" ? BOXPLOT_PART_LABELS[carry.part] : "Outlier"}
          {guide != null ? ` · ${fmt(guide)}` : ""}
        </div>
      ) : null}
    </div>
  )
}

/** Decode an encoded answer for a read-only view. */
export function boxplotForView(encoded: string): { values: Partial<Record<BoxplotPart, number>>; outliers: number[] } | null {
  const v = decodeBoxplot(encoded)
  if (!v) return null
  const { outliers, ...values } = v
  return { values, outliers }
}
