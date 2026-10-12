"use client"

import {
  Fragment,
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"

import { cn } from "@/design-system"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { MathField } from "@/features/math-input/components/math-field"
import { treeLayout, type TreeSpec } from "@/features/math-input/tree"

const BLANK_RE = /\\blank\{(\d+)\}/g

/** How far along a branch (0 = parent, 1 = child) its label sits. */
const LABEL_AT = 0.55

/** A label split into LaTeX text and blank indexes: ["P(A)=", 3, ""] */
function segments(label: string): (string | number)[] {
  const out: (string | number)[] = []
  let at = 0
  for (const m of label.matchAll(BLANK_RE)) {
    out.push(label.slice(at, m.index), Number(m[1]))
    at = m.index + m[0].length
  }
  out.push(label.slice(at))
  return out
}

/** A rough width of a rendered label in rem, to size the branch columns. */
function labelRem(label: string): number {
  const blanks = label.match(BLANK_RE)?.length ?? 0
  const text = label
    .replace(BLANK_RE, "")
    .replace(/\\[a-zA-Z]+/g, "x")
    .replace(/[{}\s^_]/g, "")
  return blanks * 4.5 + text.length * 0.6 + 1
}

type BlankRenderer = (index: number) => ReactNode

function Label({
  label,
  renderBlank,
}: {
  label: string
  renderBlank: BlankRenderer
}) {
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap">
      {segments(label).map((part, i) =>
        typeof part === "number" ? (
          <Fragment key={i}>{renderBlank(part)}</Fragment>
        ) : part ? (
          <LatexMath key={i} latex={part} />
        ) : null
      )}
    </span>
  )
}

const rows = ([first, last]: [number, number]) => `${first + 1} / ${last + 2}`
const nodeColumn = (depth: number) => 3 + 2 * depth

/** Space between a branch's end and the label it meets, in px. */
const BRANCH_GAP = 6

type Branch = { x1: number; y1: number; x2: number; y2: number }

type DiagramProps = {
  spec: TreeSpec
  renderBlank: BlankRenderer
  ariaLabel: string
  className?: string
}

/**
 * A tree drawn left to right, as in a textbook: the root on the left, each
 * branch a line with its label beside it (above a rising branch, below a
 * falling one), each node a plain label at the branch's end.
 * A CSS grid with one row per leaf places the nodes (a parent spans its
 * leaves' rows and sits in their middle), with a spacer column between
 * levels. The branches are measured from the rendered labels, so each one
 * runs from its parent label's right edge to its child label's left edge,
 * and re-measured whenever a label resizes (e.g. while typing in a blank).
 * Wide trees scroll inside their own box.
 */
function TreeDiagram({
  spec,
  renderBlank,
  ariaLabel,
  className,
}: DiagramProps) {
  const layout = useMemo(() => treeLayout(spec), [spec])
  const allRows: [number, number] = [0, layout.rows - 1]
  const rowRem = spec.nodes.some((n) => n.edge.includes("\\blank"))
    ? 4.25
    : 3.25

  const columns = [spec.root ? "max-content" : "1rem"]
  for (let d = 0; d < layout.levels; d++) {
    const widest = Math.max(
      0,
      ...spec.nodes
        .filter((_, i) => layout.depths[i] === d)
        .map((n) => labelRem(n.edge))
    )
    // The label ends at LABEL_AT, so the space to its left bounds it.
    const width = Math.min(14, Math.max(5, widest / LABEL_AT + 1))
    columns.push(`${width}rem`, "max-content")
  }

  const gridRef = useRef<HTMLDivElement>(null)
  // The rendered mark (label or dot) of the root at 0 and of node i at i + 1.
  const marks = useRef<(HTMLElement | null)[]>([])
  const [branches, setBranches] = useState<Branch[] | null>(null)

  useLayoutEffect(() => {
    const grid = gridRef.current
    if (!grid) return
    const measure = () => {
      const origin = grid.getBoundingClientRect()
      const at = (k: number) => {
        const el = marks.current[k]
        if (!el) return null
        const r = el.getBoundingClientRect()
        // Branches touch a dot but stop short of a label.
        const gap = el.dataset.dot != null ? 0 : BRANCH_GAP
        const y = r.top + r.height / 2 - origin.top
        return {
          left: r.left - origin.left - gap,
          right: r.right - origin.left + gap,
          y,
        }
      }
      setBranches(
        spec.nodes.map((n, i) => {
          const a = at(n.parent + 1)
          const b = at(i + 1)
          return a && b
            ? { x1: a.right, y1: a.y, x2: b.left, y2: b.y }
            : { x1: 0, y1: 0, x2: 0, y2: 0 }
        })
      )
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(grid)
    for (const el of marks.current) if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [spec, layout])

  const markRef = (k: number) => (el: HTMLElement | null) => {
    marks.current[k] = el
  }

  // The branch label of node i, tucked into the open side of its line: a
  // rising branch's label sits above-left of the point, a falling one's
  // below-left, a level one's centred above.
  const branchLabel = (i: number) => {
    const b = branches?.[i]
    const dy = b ? b.y2 - b.y1 : 0
    const transform =
      dy < -1
        ? "translate(calc(-100% - 0.3rem), calc(-100% - 0.1rem))"
        : dy > 1
          ? "translate(calc(-100% - 0.3rem), 0.1rem)"
          : "translate(-50%, calc(-100% - 0.25rem))"
    return (
      <div
        key={`e${i}`}
        className={cn(
          "absolute text-sm text-muted-foreground",
          !b && "invisible"
        )}
        style={{
          left: b ? b.x1 + LABEL_AT * (b.x2 - b.x1) : 0,
          top: b ? b.y1 + LABEL_AT * dy : 0,
          transform,
        }}
      >
        <Label label={spec.nodes[i].edge} renderBlank={renderBlank} />
      </div>
    )
  }

  const node = (i: number) => {
    const n = spec.nodes[i]
    return (
      <div
        key={`n${i}`}
        className="flex items-center"
        style={{
          gridColumn: nodeColumn(layout.depths[i]),
          gridRow: rows(layout.spans[i]),
        }}
      >
        {n.node ? (
          <div ref={markRef(i + 1)}>
            <Label label={n.node} renderBlank={renderBlank} />
          </div>
        ) : (
          <span
            ref={markRef(i + 1)}
            data-dot=""
            aria-hidden
            className="size-2 shrink-0 rounded-full bg-foreground"
          />
        )}
      </div>
    )
  }

  return (
    <div className={cn("w-full overflow-x-auto pb-1", className)}>
      <div
        ref={gridRef}
        role="group"
        aria-label={ariaLabel}
        className="relative grid w-max"
        style={{
          gridTemplateColumns: columns.join(" "),
          gridTemplateRows: `repeat(${layout.rows}, ${rowRem}rem)`,
        }}
      >
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        >
          {branches?.map((b, i) => (
            <line
              key={i}
              {...b}
              className="stroke-border-strong"
              strokeWidth={1.5}
            />
          ))}
        </svg>
        <div
          className="flex items-center"
          style={{ gridColumn: 1, gridRow: rows(allRows) }}
        >
          {spec.root ? (
            <div ref={markRef(0)}>
              <LatexMath latex={spec.root} />
            </div>
          ) : (
            <span
              ref={markRef(0)}
              data-dot=""
              aria-hidden
              className="size-2.5 shrink-0 rounded-full bg-foreground"
            />
          )}
        </div>
        {/* Reading order (branch, then node), so Tab follows the blank numbers. */}
        {spec.nodes.map((_, i) => [branchLabel(i), node(i)])}
      </div>
    </div>
  )
}

type Props = {
  spec: TreeSpec
  blankCount: number
  /** The LaTeX typed in each blank ("" while empty). */
  onChange: (values: string[]) => void
  disabled?: boolean
  className?: string
}

/** The fill-in-the-tree exercise: a tree whose labels hold blanks to type into. */
export function TreeAnswerInput({
  spec,
  blankCount,
  onChange,
  disabled = false,
  className,
}: Props) {
  const [values, setValues] = useState<string[]>(() =>
    Array.from({ length: blankCount }, () => "")
  )
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(values.map((v) => v.trim()))
  }, [values])

  const onValue = useCallback((index: number, latex: string) => {
    setValues((prev) => {
      if (prev[index] === latex) return prev
      const next = prev.slice()
      next[index] = latex
      return next
    })
  }, [])

  const renderBlank = useCallback(
    (index: number) => (
      <MathField
        value={values[index] ?? ""}
        onChange={(latex) => onValue(index, latex)}
        disabled={disabled}
        ariaLabel={`Blank ${index + 1}`}
        keyboardToggle={false}
        className="min-w-16"
      />
    ),
    [values, onValue, disabled]
  )

  return (
    <div className={cn("w-full space-y-2", className)}>
      <TreeDiagram
        spec={spec}
        renderBlank={renderBlank}
        ariaLabel={`Tree with ${blankCount} blanks`}
      />
      <p className="text-xs text-muted-foreground">
        Fill in each blank on the branches and at the nodes.
      </p>
    </div>
  )
}

/** A read-only tree with its blanks filled in, e.g. the correct answer. */
export const TreeView = memo(function TreeView({
  spec,
  values,
  label,
  className,
}: {
  spec: TreeSpec
  /** The LaTeX for each blank, in blank order. */
  values: readonly string[]
  label?: string
  className?: string
}) {
  const renderBlank = useCallback(
    (index: number) => (
      <span className="inline-block rounded-md bg-success-soft px-1.5 py-0.5 ring-1 ring-success/50">
        <LatexMath latex={values[index] || "?"} />
      </span>
    ),
    [values]
  )
  return (
    <TreeDiagram
      spec={spec}
      renderBlank={renderBlank}
      ariaLabel={label ?? "Tree diagram"}
      className={className}
    />
  )
})
