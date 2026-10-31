"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/design-system"
import { encodeLogicTable, type LogicSpec } from "@/features/math-input/logic"

/** Tap order of a cell: 0 → 1 (→ X) → 0. */
export function nextLogicCell(c: string, dontcare: boolean | undefined): string {
  if (c === "0") return "1"
  if (c === "1" && dontcare) return "x"
  return "0"
}

type Props = {
  spec: LogicSpec
  /** One encoded column per output, or null before the first tap. */
  onChange: (encoded: (string | null)[]) => void
  /** The correct column per output: cells that differ are marked wrong. */
  marks?: readonly (string | null)[]
  disabled?: boolean
  className?: string
}

/** A truth table whose input rows are given; tap the output cells to set them. */
export function TruthTableAnswerInput({ spec, onChange, marks, disabled = false, className }: Props) {
  const outputs = spec.outputs ?? ["F"]
  const n = spec.vars.length
  const rows = 2 ** n
  const [cols, setCols] = useState<string[]>(() => outputs.map(() => "0".repeat(rows)))
  const [touched, setTouched] = useState(false)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(cols.map((c) => (touched ? encodeLogicTable(c) : null)))
  }, [cols, touched])

  const tap = (o: number, r: number) => {
    if (disabled) return
    setTouched(true)
    setCols((prev) =>
      prev.map((col, k) => (k === o ? col.slice(0, r) + nextLogicCell(col[r], spec.dontcare) + col.slice(r + 1) : col))
    )
  }

  return (
    <div className={cn("w-full space-y-2", className)}>
      <div className="overflow-x-auto">
        <table className="mx-auto border-collapse text-center font-mono text-base">
          <thead>
            <tr>
              {spec.vars.map((v) => (
                <th key={v} className="px-3 py-1 font-semibold italic">
                  {v}
                </th>
              ))}
              {outputs.map((o, k) => (
                <th key={o} className={cn("px-3 py-1 font-semibold italic", k === 0 && "border-l-2 border-foreground")}>
                  {o}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, r) => (
              <tr key={r} className="border-t border-border">
                {r
                  .toString(2)
                  .padStart(n, "0")
                  .split("")
                  .map((b, k) => (
                    <td key={k} className="px-3 py-0.5 text-muted-foreground">
                      {b}
                    </td>
                  ))}
                {outputs.map((o, k) => {
                  const c = cols[k][r]
                  const wrong = marks?.[k] != null && marks[k]![r] !== c
                  return (
                    <td key={o} className={cn("p-0.5", k === 0 && "border-l-2 border-foreground")}>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => tap(k, r)}
                        aria-label={`${o} in row ${r}: ${c === "x" ? "don't care" : c}${wrong ? ", wrong" : ""}`}
                        className={cn(
                          "h-8 w-10 rounded-lg border-[1.5px] font-semibold touch-manipulation active:bg-muted",
                          c === "1" ? "border-brand bg-brand-soft text-foreground" : "border-border text-muted-foreground",
                          c === "x" && "border-warning bg-warning-soft text-foreground",
                          wrong && "border-2 border-destructive bg-destructive-soft text-foreground"
                        )}
                      >
                        {c === "x" ? "X" : c}
                      </button>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">
        {marks
          ? "Cells outlined in red differ from the answer."
          : `Tap an output cell to switch it between 0 and 1${spec.dontcare ? " and X (don't care)" : ""}.`}
      </p>
    </div>
  )
}
