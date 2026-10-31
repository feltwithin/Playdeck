"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import { Button, cn } from "@/design-system"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { nextLogicCell } from "@/features/math-input/components/truth-table-answer-input"
import {
  cubeLatex,
  encodeLogicLoops,
  encodeLogicTable,
  kmapAxes,
  kmapGrid,
  loopCube,
  type LogicSpec,
} from "@/features/math-input/logic"

// Literal class names so Tailwind keeps them.
const LOOP_BORDER = ["border-chart-1", "border-chart-2", "border-chart-4", "border-chart-5", "border-chart-3"]
const LOOP_TINT = ["bg-chart-1/15", "bg-chart-2/15", "bg-chart-4/15", "bg-chart-5/15", "bg-chart-3/15"]
const MAX_LOOPS = 8

/** Split sorted indices into runs of neighbours, e.g. [0, 1, 3] → [[0, 1], [3]]. */
function runs(indices: number[]): number[][] {
  const out: number[][] = []
  for (const i of [...indices].sort((a, b) => a - b)) {
    const last = out[out.length - 1]
    if (last && last[last.length - 1] === i - 1) last.push(i)
    else out.push([i])
  }
  return out
}

type Props = {
  spec: LogicSpec
  /** Group mode: the function whose map is shown (`0`/`1`/`x` per minterm). */
  given?: string
  /** The encoded map (fill) or loops (group), or null before the first tap. */
  onChange: (encoded: string | null) => void
  /** Fill mode: the correct map; cells that differ are marked wrong. */
  marks?: string | null
  /** Group mode: loops to draw from the start (the answer view). */
  initialLoops?: number[][]
  disabled?: boolean
  className?: string
}

/**
 * A Karnaugh map. Fill mode: tap cells to enter 1 (or X). Group mode: the map
 * is given and the student builds loops; each loop shows its term as it grows.
 */
export function KmapAnswerInput({ spec, given, onChange, marks, initialLoops, disabled = false, className }: Props) {
  const n = spec.vars.length
  const group = spec.mode === "group"
  const form = spec.minimal ?? "sop"
  const { rows, cols } = kmapAxes(spec)
  const { rowLabels, colLabels, grid } = useMemo(() => kmapGrid(spec), [spec])
  const [cells, setCells] = useState(() => given ?? "0".repeat(2 ** n))
  const [loops, setLoops] = useState<number[][]>(() => initialLoops ?? [[]])
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (!touched) return onChangeRef.current(null)
    if (!group) return onChangeRef.current(encodeLogicTable(cells))
    const built = loops.filter((l) => l.length > 0)
    onChangeRef.current(built.length > 0 ? encodeLogicLoops(built) : null)
  }, [cells, loops, touched, group])

  const tap = (m: number) => {
    if (disabled) return
    setTouched(true)
    if (!group) {
      setCells((prev) => prev.slice(0, m) + nextLogicCell(prev[m], spec.dontcare) + prev.slice(m + 1))
      return
    }
    setLoops((prev) =>
      prev.map((l, i) => (i !== active ? l : l.includes(m) ? l.filter((c) => c !== m) : [...l, m]))
    )
  }

  const newLoop = () => {
    const last = loops.length - 1
    if (loops[last].length === 0) return setActive(last)
    if (loops.length >= MAX_LOOPS) return
    setLoops([...loops, []])
    setActive(loops.length)
  }

  const removeLoop = (i: number) => {
    setTouched(true)
    const next = loops.length === 1 ? [[]] : loops.filter((_, k) => k !== i)
    setLoops(next)
    setActive(next.length - 1)
  }

  const position = (m: number) => {
    for (let r = 0; r < grid.length; r++) {
      const c = grid[r].indexOf(m)
      if (c >= 0) return [r, c] as const
    }
    return [0, 0] as const
  }

  // The outline pieces of each valid loop (a wrapped loop splits into pieces).
  const outlines = loops.flatMap((loop, i) => {
    if (loop.length === 0 || !loopCube(n, loop)) return []
    const at = loop.map(position)
    const rRuns = runs([...new Set(at.map(([r]) => r))])
    const cRuns = runs([...new Set(at.map(([, c]) => c))])
    return rRuns.flatMap((rr) => cRuns.map((cr) => ({ i, rr, cr })))
  })

  const loopTerm = (loop: number[]) => {
    const cube = loopCube(n, loop)
    return cube ? cubeLatex(spec.vars, cube, form) : null
  }

  return (
    <div className={cn("w-full space-y-3", className)}>
      <div className="mx-auto w-full max-w-sm">
        <div
          className="grid items-center gap-0 text-center font-mono"
          style={{ gridTemplateColumns: `auto repeat(${colLabels.length}, minmax(0, 1fr))` }}
        >
          <LatexMath latex={`{}_{${rows.join("")}}\\backslash^{${cols.join("")}}`} className="px-2 text-sm" />
          {colLabels.map((l) => (
            <div key={l} className="pb-1 text-sm text-muted-foreground">
              {l}
            </div>
          ))}
          <div className="flex flex-col">
            {rowLabels.map((l) => (
              <div key={l} className="flex h-14 items-center justify-end pr-2 text-sm text-muted-foreground">
                {l}
              </div>
            ))}
          </div>
          <div
            className="relative grid rounded-xl border-[1.5px] border-foreground"
            style={{ gridColumn: `span ${colLabels.length}`, gridTemplateColumns: `repeat(${colLabels.length}, minmax(0, 1fr))` }}
          >
            {grid.flatMap((row, r) =>
              row.map((m, c) => {
                const v = cells[m]
                const inLoop = group && !initialLoops ? loops.findIndex((l, i) => i === active && l.includes(m)) : -1
                const wrong = marks != null && marks[m] !== v
                return (
                  <button
                    key={m}
                    type="button"
                    disabled={disabled}
                    onClick={() => tap(m)}
                    aria-label={`m${m}: ${v === "x" ? "don't care" : v}${group && inLoop >= 0 ? ", in this loop" : ""}${wrong ? ", wrong" : ""}`}
                    className={cn(
                      "relative h-14 border-border text-lg font-semibold touch-manipulation active:bg-muted",
                      c > 0 && "border-l",
                      r > 0 && "border-t",
                      inLoop >= 0 && LOOP_TINT[active % LOOP_TINT.length],
                      wrong && "bg-destructive-soft ring-2 ring-inset ring-destructive"
                    )}
                  >
                    <span className="absolute left-1 top-0.5 text-[10px] font-normal text-muted-foreground">{m}</span>
                    <span className={cn(v === "0" && "text-muted-foreground/40")}>
                      {v === "x" ? "X" : v === "0" ? (group ? "0" : "") : "1"}
                    </span>
                  </button>
                )
              })
            )}
            {outlines.map(({ i, rr, cr }, k) => (
              <div
                key={k}
                aria-hidden
                className={cn("pointer-events-none absolute rounded-xl border-[2.5px]", LOOP_BORDER[i % LOOP_BORDER.length])}
                style={{
                  left: `calc(${(cr[0] / colLabels.length) * 100}% + ${3 + (i % 3) * 3}px)`,
                  width: `calc(${(cr.length / colLabels.length) * 100}% - ${2 * (3 + (i % 3) * 3)}px)`,
                  top: `calc(${(rr[0] / rowLabels.length) * 100}% + ${3 + (i % 3) * 3}px)`,
                  height: `calc(${(rr.length / rowLabels.length) * 100}% - ${2 * (3 + (i % 3) * 3)}px)`,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {group ? (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {loops.map((loop, i) => {
              const term = loopTerm(loop)
              return (
                <div
                  key={i}
                  className={cn(
                    "flex items-center gap-1 rounded-full border-2 py-0.5 pl-3 pr-1 text-sm",
                    LOOP_BORDER[i % LOOP_BORDER.length],
                    i === active && !initialLoops && LOOP_TINT[i % LOOP_TINT.length]
                  )}
                >
                  <button type="button" disabled={disabled} onClick={() => setActive(i)} className="min-h-8">
                    {loop.length === 0 ? (
                      <span className="text-muted-foreground">Loop {i + 1}: tap cells</span>
                    ) : term ? (
                      <LatexMath latex={term} />
                    ) : (
                      <span className="text-muted-foreground">Loop {i + 1}: not a rectangle yet</span>
                    )}
                  </button>
                  {initialLoops ? null : (
                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => removeLoop(i)}
                      aria-label={`Remove loop ${i + 1}`}
                      className="flex size-7 items-center justify-center rounded-full text-muted-foreground active:bg-muted"
                    >
                      ×
                    </button>
                  )}
                </div>
              )
            })}
          </div>
          <div className={cn("flex items-center gap-3", initialLoops && "hidden")}>
            <Button type="button" variant="secondary" size="sm" onClick={newLoop} disabled={disabled || loops.length >= MAX_LOOPS}>
              New loop
            </Button>
            <p className="text-xs text-muted-foreground">
              Tap cells to add them to the highlighted loop; loop every {form === "sop" ? "1" : "0"}.
            </p>
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          {marks
            ? "Cells outlined in red differ from the answer."
            : `Tap a cell to enter 1${spec.dontcare ? ", again for X (don't care)," : ""} and again to clear it.`}
        </p>
      )}
    </div>
  )
}
