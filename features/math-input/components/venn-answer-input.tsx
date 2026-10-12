"use client"

import {
  memo,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
} from "react"

import { cn } from "@/design-system"
import {
  encodeVenn,
  vennLayout,
  vennRegionAt,
  vennRegions,
  type VennSpec,
} from "@/features/math-input/venn"

/** A human name for one region, for screen readers. */
function regionLabel(spec: VennSpec, id: string): string {
  const inside = spec.sets.filter((_, i) => id[i] === "1")
  const outside = spec.sets.filter((_, i) => id[i] === "0")
  if (inside.length === 0) return `Outside ${outside.join(", ")}`
  if (outside.length === 0) return `In ${inside.join(" and ")}`
  return `In ${inside.join(" and ")} only, not ${outside.join(" or ")}`
}

type ViewProps = {
  spec: VennSpec
  /** Region ids that are shaded. */
  shaded: ReadonlySet<string>
  /** Read-only views set the tone of the shading. */
  tone?: "brand" | "correct"
  interactive?: boolean
  onToggle?: (id: string) => void
  className?: string
  label?: string
}

/**
 * Two or three overlapping sets in a universe box. Each region is drawn as
 * the intersection of the circles it is inside (nested clip paths) with the
 * complement of those it is outside (masks). Masks don't limit hit-testing,
 * so a tap is resolved by geometry instead (`vennRegionAt`) on the whole SVG.
 * The box is an HTML squircle that clips the shading at its corners.
 */
export const VennView = memo(function VennView({
  spec,
  shaded,
  tone = "brand",
  interactive = false,
  onToggle,
  className,
  label,
}: ViewProps) {
  const uid = useId().replace(/:/g, "")
  const svgRef = useRef<SVGSVGElement>(null)
  const [focused, setFocused] = useState<string | null>(null)
  const [hovered, setHovered] = useState<string | null>(null)
  const { w, h, circles, labels } = vennLayout(spec)
  const fillClass = tone === "correct" ? "fill-success" : "fill-brand"

  const regionUnder = (e: MouseEvent | PointerEvent): string | null => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return null
    return vennRegionAt(
      spec,
      ((e.clientX - rect.left) / rect.width) * w,
      ((e.clientY - rect.top) / rect.height) * h
    )
  }

  const full = <rect x={0} y={0} width={w} height={h} />

  const region = (id: string) => {
    const isShaded = shaded.has(id)
    const tint =
      interactive && focused === id
        ? 0.2
        : interactive && hovered === id
          ? 0.1
          : 0
    let body = (
      <>
        <rect
          x={0}
          y={0}
          width={w}
          height={h}
          className={isShaded ? fillClass : "fill-transparent"}
          fillOpacity={isShaded ? 0.5 : 1}
        />
        {tint > 0 ? (
          <rect
            x={0}
            y={0}
            width={w}
            height={h}
            className="fill-foreground"
            fillOpacity={tint}
          />
        ) : null}
      </>
    )
    // Wrap inside-out: masks for the sets it is outside, clips for those it is inside.
    spec.sets.forEach((_, i) => {
      if (id[i] === "0") body = <g mask={`url(#${uid}m${i})`}>{body}</g>
      else body = <g clipPath={`url(#${uid}c${i})`}>{body}</g>
    })
    return (
      <g
        key={id}
        role={interactive ? "checkbox" : undefined}
        aria-checked={interactive ? isShaded : undefined}
        aria-label={interactive ? regionLabel(spec, id) : undefined}
        tabIndex={interactive ? 0 : undefined}
        pointerEvents="none"
        className="outline-none"
        onFocus={interactive ? () => setFocused(id) : undefined}
        onBlur={
          interactive
            ? () => setFocused((f) => (f === id ? null : f))
            : undefined
        }
        onKeyDown={
          interactive
            ? (e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault()
                  onToggle?.(id)
                }
              }
            : undefined
        }
      >
        {body}
      </g>
    )
  }

  return (
    <div
      className={cn(
        "w-full max-w-md overflow-hidden rounded-2xl border-[1.5px] border-foreground bg-card",
        className
      )}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${w} ${h}`}
        role={interactive ? "group" : "img"}
        aria-label={label ?? "Venn diagram"}
        className={cn(
          "block h-auto w-full select-none",
          interactive && "cursor-pointer touch-manipulation"
        )}
        onClick={
          interactive
            ? (e) => {
                const id = regionUnder(e)
                if (id) onToggle?.(id)
              }
            : undefined
        }
        onPointerMove={
          interactive
            ? (e) =>
                setHovered(e.pointerType === "mouse" ? regionUnder(e) : null)
            : undefined
        }
        onPointerLeave={interactive ? () => setHovered(null) : undefined}
      >
        <defs>
          {circles.map((c, i) => (
            <clipPath key={`c${i}`} id={`${uid}c${i}`}>
              <circle cx={c.cx} cy={c.cy} r={c.r} />
            </clipPath>
          ))}
          {circles.map((c, i) => (
            <mask
              key={`m${i}`}
              id={`${uid}m${i}`}
              maskUnits="userSpaceOnUse"
              x={0}
              y={0}
              width={w}
              height={h}
            >
              <g fill="white">{full}</g>
              <circle cx={c.cx} cy={c.cy} r={c.r} fill="black" />
            </mask>
          ))}
        </defs>

        {vennRegions(spec).map(region)}
        {circles.map((c, i) => (
          <circle
            key={`o${i}`}
            cx={c.cx}
            cy={c.cy}
            r={c.r}
            fill="none"
            className="stroke-foreground"
            strokeWidth={1.8}
            pointerEvents="none"
          />
        ))}
        {spec.sets.map((name, i) => (
          <text
            key={`t${name}`}
            x={labels[i][0]}
            y={labels[i][1]}
            textAnchor="middle"
            fontSize={20}
            fontWeight={700}
            className="fill-foreground"
            pointerEvents="none"
          >
            {name}
          </text>
        ))}
        <text
          x={16}
          y={30}
          fontSize={18}
          fontStyle="italic"
          className="fill-muted-foreground"
          pointerEvents="none"
        >
          S
        </text>
      </svg>
    </div>
  )
})

type Props = {
  spec: VennSpec
  /** The encoded shaded regions, or null while nothing is shaded. */
  onChange: (encoded: string | null) => void
  disabled?: boolean
  className?: string
}

/** The shade-the-Venn-diagram exercise: tap a region to shade it, tap again to clear it. */
export function VennAnswerInput({
  spec,
  onChange,
  disabled = false,
  className,
}: Props) {
  const [shaded, setShaded] = useState<ReadonlySet<string>>(() => new Set())
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(shaded.size > 0 ? encodeVenn(shaded) : null)
  }, [shaded])

  const toggle = useCallback(
    (id: string) => {
      if (disabled) return
      setShaded((prev) => {
        const next = new Set(prev)
        if (!next.delete(id)) next.add(id)
        return next
      })
    },
    [disabled]
  )

  return (
    <div className={cn("w-full space-y-2", className)}>
      <VennView
        spec={spec}
        shaded={shaded}
        interactive={!disabled}
        onToggle={toggle}
        label="Venn diagram. Each region is a checkbox: tap it, or press Space, to shade it."
      />
      <p className="text-xs text-muted-foreground">
        Tap a region to shade it; tap it again to clear it.
      </p>
    </div>
  )
}

/** Decode an encoded answer into a set of region ids for a read-only view. */
export function vennForView(encoded: string): Set<string> | null {
  if (!encoded.startsWith("venn:")) return null
  const body = encoded.slice("venn:".length)
  return new Set(body === "" ? [] : body.split(","))
}
