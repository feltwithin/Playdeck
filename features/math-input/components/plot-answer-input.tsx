"use client"

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react"

import { cn } from "@/design-system"
import {
  decodePlot,
  encodePlot,
  plotTickCount,
  snapPlotAxis,
  type PlotAxis,
  type PlotPoint,
  type PlotSpec,
} from "@/features/math-input/plot"

const W = 640
const H = 380
const LEFT = 58
const RIGHT = 22
const TOP = 18
const BOTTOM = 56

const fmt = (n: number) => String(Number(n.toFixed(6)))

const xPx = (axis: PlotAxis, v: number) =>
  LEFT + ((v - axis.min) / (axis.max - axis.min)) * (W - LEFT - RIGHT)
const yPx = (axis: PlotAxis, v: number) =>
  H - BOTTOM - ((v - axis.min) / (axis.max - axis.min)) * (H - TOP - BOTTOM)
const xVal = (axis: PlotAxis, px: number) =>
  axis.min + ((px - LEFT) / (W - LEFT - RIGHT)) * (axis.max - axis.min)
const yVal = (axis: PlotAxis, px: number) =>
  axis.min + ((H - BOTTOM - px) / (H - TOP - BOTTOM)) * (axis.max - axis.min)

/** Tick values, with every k-th one labelled (k·step a round number). */
function ticks(axis: PlotAxis, maxLabels: number): { all: number[]; labelled: Set<number> } {
  const n = plotTickCount(axis)
  const all = Array.from({ length: n }, (_, i) => Number((axis.min + i * axis.step).toFixed(6)))
  const nice = (v: number) => {
    const m = v / 10 ** Math.floor(Math.log10(v))
    return [1, 2, 2.5, 5, 10].some((x) => Math.abs(m - x) < 1e-6)
  }
  let every = Math.max(1, Math.ceil(n / maxLabels))
  while (!nice(Number((every * axis.step).toFixed(6))) && every < n) every++
  return { all, labelled: new Set(all.filter((_, i) => i % every === 0)) }
}

const same = (a: PlotPoint, b: PlotPoint) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9

/** Flat segments of a CDF drawn from its points, with open dots at the jumps. */
function StepLines({ spec, points, tone }: { spec: PlotSpec; points: PlotPoint[]; tone: "brand" | "correct" }) {
  const { x, y } = spec
  const sorted = [...points].sort((a, b) => a[0] - b[0])
  const stroke = tone === "correct" ? "stroke-success" : "stroke-brand"
  const segs: { x1: number; x2: number; y: number; open: boolean }[] = []
  if (sorted.length > 0 && sorted[0][0] > x.min + 1e-9) {
    segs.push({ x1: x.min, x2: sorted[0][0], y: y.min, open: true })
  }
  sorted.forEach(([px, py], i) => {
    const next = sorted[i + 1]
    segs.push({ x1: px, x2: next ? next[0] : x.max, y: py, open: !!next })
  })
  return (
    <g>
      {segs.map((s, i) => (
        <g key={i}>
          <line x1={xPx(x, s.x1)} x2={xPx(x, s.x2)} y1={yPx(y, s.y)} y2={yPx(y, s.y)} className={stroke} strokeWidth={3} />
          {s.open ? (
            <circle cx={xPx(x, s.x2)} cy={yPx(y, s.y)} r={6} className={cn("fill-card", stroke)} strokeWidth={2.5} />
          ) : null}
        </g>
      ))}
    </g>
  )
}

type ViewProps = {
  spec: PlotSpec
  /** The student's points (or, in a review, the correct ones). */
  added: PlotPoint[]
  /** Aim marker while the pointer is down or the keyboard cursor is active. */
  guide?: PlotPoint | null
  /** Read-only views set the tone of the added points. */
  tone?: "brand" | "correct"
  interactive?: boolean
  svgRef?: React.Ref<SVGSVGElement>
  className?: string
  label?: string
  onKeyDown?: (e: React.KeyboardEvent) => void
}

/** The grid, the given points (grey) and the added points (coloured). */
export const PlotView = memo(function PlotView({
  spec,
  added,
  guide,
  tone = "brand",
  interactive = false,
  svgRef,
  className,
  label,
  onKeyDown,
}: ViewProps) {
  const { x, y } = spec
  const xt = useMemo(() => ticks(x, 12), [x])
  const yt = useMemo(() => ticks(y, 9), [y])
  const addedClass = tone === "correct" ? "fill-success stroke-foreground" : "fill-brand stroke-foreground"
  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role={interactive ? "application" : "img"}
      aria-label={label ?? "Grid for plotting points"}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={onKeyDown}
      className={cn(
        "block w-full max-w-2xl rounded-2xl select-none outline-none focus-visible:ring-2 focus-visible:ring-primary",
        interactive && "cursor-crosshair",
        className
      )}
      style={{ touchAction: "none" }}
    >
      {/* grid */}
      {xt.all.map((t) => (
        <line
          key={`gx${t}`}
          x1={xPx(x, t)}
          x2={xPx(x, t)}
          y1={TOP}
          y2={H - BOTTOM}
          className="stroke-border"
          strokeWidth={xt.labelled.has(t) ? 1 : 0.5}
          opacity={xt.labelled.has(t) ? 1 : 0.6}
        />
      ))}
      {yt.all.map((t) => (
        <line
          key={`gy${t}`}
          x1={LEFT}
          x2={W - RIGHT}
          y1={yPx(y, t)}
          y2={yPx(y, t)}
          className="stroke-border"
          strokeWidth={yt.labelled.has(t) ? 1 : 0.5}
          opacity={yt.labelled.has(t) ? 1 : 0.6}
        />
      ))}

      {/* axes and numbers */}
      <line x1={LEFT} x2={W - RIGHT} y1={H - BOTTOM} y2={H - BOTTOM} className="stroke-foreground" strokeWidth={1.6} />
      <line x1={LEFT} x2={LEFT} y1={TOP} y2={H - BOTTOM} className="stroke-foreground" strokeWidth={1.6} />
      {xt.all.filter((t) => xt.labelled.has(t)).map((t) => (
        <text key={`lx${t}`} x={xPx(x, t)} y={H - BOTTOM + 20} textAnchor="middle" fontSize={13} className="fill-foreground">
          {fmt(t)}
        </text>
      ))}
      {yt.all.filter((t) => yt.labelled.has(t)).map((t) => (
        <text key={`ly${t}`} x={LEFT - 8} y={yPx(y, t) + 4} textAnchor="end" fontSize={13} className="fill-foreground">
          {fmt(t)}
        </text>
      ))}
      {x.label ? (
        <text x={(LEFT + W - RIGHT) / 2} y={H - 10} textAnchor="middle" fontSize={14} fontWeight={600} className="fill-foreground">
          {x.label}
        </text>
      ) : null}
      {y.label ? (
        <text
          transform={`translate(14 ${(TOP + H - BOTTOM) / 2}) rotate(-90)`}
          textAnchor="middle"
          fontSize={14}
          fontWeight={600}
          className="fill-foreground"
        >
          {y.label}
        </text>
      ) : null}

      {/* step function: one flat step per point, open dot where it jumps */}
      {spec.steps ? <StepLines spec={spec} points={[...spec.given, ...added]} tone={tone} /> : null}

      {/* given points */}
      {spec.given.map(([px, py]) => (
        <circle
          key={`g${px},${py}`}
          cx={xPx(x, px)}
          cy={yPx(y, py)}
          r={6}
          className="fill-card stroke-foreground"
          strokeWidth={2.5}
        />
      ))}

      {/* added points */}
      {added.map(([px, py]) => (
        <circle
          key={`a${px},${py}`}
          cx={xPx(x, px)}
          cy={yPx(y, py)}
          r={7.5}
          className={addedClass}
          strokeWidth={2}
        />
      ))}

      {guide ? (
        <g pointerEvents="none">
          <line x1={xPx(x, guide[0])} x2={xPx(x, guide[0])} y1={TOP} y2={H - BOTTOM} className="stroke-primary" strokeWidth={1.2} strokeDasharray="4 3" />
          <line x1={LEFT} x2={W - RIGHT} y1={yPx(y, guide[1])} y2={yPx(y, guide[1])} className="stroke-primary" strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={xPx(x, guide[0])} cy={yPx(y, guide[1])} r={9} fill="none" className="stroke-primary" strokeWidth={2} />
          <text
            x={Math.min(Math.max(xPx(x, guide[0]), LEFT + 40), W - RIGHT - 40)}
            y={Math.max(yPx(y, guide[1]) - 14, TOP + 12)}
            textAnchor="middle"
            fontSize={13}
            fontWeight={700}
            className="fill-primary"
          >
            ({fmt(guide[0])}, {fmt(guide[1])})
          </text>
        </g>
      ) : null}
    </svg>
  )
})

type Props = {
  spec: PlotSpec
  /** The encoded points to add, once the right number is placed, else null. */
  onChange: (encoded: string | null) => void
  /** How many points the student must add (the length of the answer). */
  needed: number
  disabled?: boolean
  className?: string
}

/**
 * The plot-the-points exercise. Press (or tap) the grid and slide to aim; the
 * snapped coordinates show, and releasing drops a point there. Tap one of your
 * own points to remove it. Keyboard: arrows move the cursor, Enter adds or
 * removes a point, Escape hides the cursor.
 */
export function PlotAnswerInput({ spec, onChange, needed, disabled = false, className }: Props) {
  const [added, setAdded] = useState<PlotPoint[]>([])
  const [guide, setGuide] = useState<PlotPoint | null>(null)
  const [aiming, setAiming] = useState(false)
  const svgRef = useRef<SVGSVGElement>(null)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(added.length === needed ? encodePlot(added) : null)
  }, [added, needed])

  const pointAt = useCallback(
    (clientX: number, clientY: number): PlotPoint | null => {
      const svg = svgRef.current
      if (!svg) return null
      const rect = svg.getBoundingClientRect()
      const px = ((clientX - rect.left) / rect.width) * W
      const py = ((clientY - rect.top) / rect.height) * H
      const slack = 14
      if (px < LEFT - slack || px > W - RIGHT + slack || py < TOP - slack || py > H - BOTTOM + slack) return null
      return [snapPlotAxis(spec.x, xVal(spec.x, px)), snapPlotAxis(spec.y, yVal(spec.y, py))]
    },
    [spec]
  )

  const toggle = useCallback(
    (p: PlotPoint) => {
      if (spec.given.some((g) => same(g, p))) return
      setAdded((prev) => {
        if (prev.some((q) => same(q, p))) return prev.filter((q) => !same(q, p))
        return prev.length >= needed ? prev : [...prev, p]
      })
    },
    [spec.given, needed]
  )

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    setAiming(true)
    setGuide(pointAt(e.clientX, e.clientY))
  }
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    if (aiming || e.pointerType === "mouse") setGuide(pointAt(e.clientX, e.clientY))
  }
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!aiming) return
    const p = pointAt(e.clientX, e.clientY)
    if (p) toggle(p)
    setAiming(false)
    if (e.pointerType !== "mouse") setGuide(null)
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return
    const cur: PlotPoint = guide ?? [snapPlotAxis(spec.x, (spec.x.min + spec.x.max) / 2), snapPlotAxis(spec.y, (spec.y.min + spec.y.max) / 2)]
    const big = e.shiftKey ? 5 : 1
    const move = (dx: number, dy: number) => {
      e.preventDefault()
      setGuide([snapPlotAxis(spec.x, cur[0] + dx * spec.x.step * big), snapPlotAxis(spec.y, cur[1] + dy * spec.y.step * big)])
    }
    if (e.key === "ArrowLeft") move(-1, 0)
    else if (e.key === "ArrowRight") move(1, 0)
    else if (e.key === "ArrowUp") move(0, 1)
    else if (e.key === "ArrowDown") move(0, -1)
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      if (guide) toggle(guide)
      else setGuide(cur)
    } else if (e.key === "Escape") setGuide(null)
  }

  const left = needed - added.length
  return (
    <div className={cn("w-full space-y-3", className)}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span className="rounded-full border-2 border-brand px-3 py-0.5 font-semibold">
          {left > 0
            ? `Add ${left} more point${left === 1 ? "" : "s"}`
            : `All ${needed} point${needed === 1 ? "" : "s"} added`}
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="inline-block size-3 rounded-full border-2 border-foreground bg-card" aria-hidden /> given
        </span>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <span className="inline-block size-3 rounded-full bg-brand" aria-hidden /> yours
        </span>
      </div>
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          setAiming(false)
          setGuide(null)
        }}
        onPointerLeave={(e) => {
          if (!aiming && e.pointerType === "mouse") setGuide(null)
        }}
        className="max-w-2xl"
      >
        <PlotView
          spec={spec}
          added={added}
          guide={guide}
          interactive={!disabled}
          svgRef={svgRef}
          onKeyDown={onKeyDown}
          label="Plot grid. Press the grid to aim, release to add a point. Arrow keys move, Enter adds."
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Press the grid and slide to aim, then release to drop a point. Tap one of your points to remove it.
      </p>
    </div>
  )
}

/** Decode an encoded answer for a read-only view. */
export function plotForView(encoded: string): PlotPoint[] | null {
  return decodePlot(encoded)
}
