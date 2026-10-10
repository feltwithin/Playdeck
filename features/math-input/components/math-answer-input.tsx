"use client"

import { memo, useCallback, useEffect, useRef, useState } from "react"
import { Minus, Plus } from "@react-zero-ui/icon-sprite"

import { Button, cn } from "@/design-system"
import type { MathAnswer } from "@/features/math-input/answer"
import { MathField } from "@/features/math-input/components/math-field"

const MATRIX_MIN = 1
const MATRIX_MAX = 6
const MATRIX_DEFAULT = 2

function emptyGrid(): string[][] {
  return Array.from({ length: MATRIX_MAX }, () =>
    Array.from({ length: MATRIX_MAX }, () => "")
  )
}

function SizeStepper({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string
  value: number
  disabled: boolean
  onChange: (next: number) => void
}) {
  return (
    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
      <span>{label}</span>
      <Button
        type="button"
        size="icon-xs"
        variant="outline"
        aria-label={`Fewer ${label.toLowerCase()}`}
        disabled={disabled || value <= MATRIX_MIN}
        onClick={() => onChange(value - 1)}
      >
        <Minus aria-hidden />
      </Button>
      <span className="w-4 text-center font-medium text-foreground tabular-nums">
        {value}
      </span>
      <Button
        type="button"
        size="icon-xs"
        variant="outline"
        aria-label={`More ${label.toLowerCase()}`}
        disabled={disabled || value >= MATRIX_MAX}
        onClick={() => onChange(value + 1)}
      >
        <Plus aria-hidden />
      </Button>
    </div>
  )
}

/** One matrix cell; binds row/col so the shared setter stays stable. */
const MathCell = memo(function MathCell({
  row,
  col,
  value,
  disabled,
  onChange,
}: {
  row: number
  col: number
  value: string
  disabled: boolean
  onChange: (row: number, col: number, value: string) => void
}) {
  const handleChange = useCallback(
    (latex: string) => onChange(row, col, latex),
    [onChange, row, col]
  )
  return (
    <MathField
      value={value}
      onChange={handleChange}
      disabled={disabled}
      ariaLabel={`Row ${row + 1}, column ${col + 1}`}
      keyboardToggle={false}
    />
  )
})

type Props = {
  kind: MathAnswer["kind"]
  /** The complete response, or null while any field is still empty. */
  onChange: (response: MathAnswer | null) => void
  disabled?: boolean
  /** Accessible name of the expression field. */
  ariaLabel?: string
  className?: string
}

/**
 * A typed math answer: one MathLive field, or a matrix grid whose size the
 * student picks (1–6 each way). Keeps its own draft, so it survives being
 * locked and unlocked (Retry) while mounted.
 */
export function MathAnswerInput({
  kind,
  onChange,
  disabled = false,
  ariaLabel = "Your answer",
  className,
}: Props) {
  const [latex, setLatex] = useState("")
  // A full 6×6 grid, so shrinking then growing keeps what was typed.
  const [cells, setCells] = useState(emptyGrid)
  const [rows, setRows] = useState(MATRIX_DEFAULT)
  const [cols, setCols] = useState(MATRIX_DEFAULT)
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    if (kind === "expression") {
      onChangeRef.current(
        latex.trim() === "" ? null : { kind: "expression", latex }
      )
      return
    }
    const visible = cells.slice(0, rows).map((row) => row.slice(0, cols))
    const empty = visible.some((row) => row.some((cell) => cell.trim() === ""))
    onChangeRef.current(empty ? null : { kind: "matrix", rows: visible })
  }, [kind, latex, cells, rows, cols])

  const setCell = useCallback((r: number, c: number, value: string) => {
    setCells((prev) => {
      if (prev[r][c] === value) return prev
      const next = prev.map((row) => row.slice())
      next[r][c] = value
      return next
    })
  }, [])

  if (kind === "expression") {
    return (
      <MathField
        value={latex}
        onChange={setLatex}
        disabled={disabled}
        ariaLabel={ariaLabel}
        className={cn("max-w-md", className)}
      />
    )
  }

  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex flex-wrap items-center gap-4">
        <SizeStepper
          label="Rows"
          value={rows}
          disabled={disabled}
          onChange={setRows}
        />
        <SizeStepper
          label="Columns"
          value={cols}
          disabled={disabled}
          onChange={setCols}
        />
      </div>
      <div className="overflow-x-auto pb-1">
        <div
          className="inline-grid gap-1.5 rounded-md border-x-2 border-foreground/70 px-2 py-1"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(4.5rem, 1fr))`,
          }}
        >
          {cells
            .slice(0, rows)
            .map((row, r) =>
              row
                .slice(0, cols)
                .map((cell, c) => (
                  <MathCell
                    key={`${r}-${c}`}
                    row={r}
                    col={c}
                    value={cell}
                    disabled={disabled}
                    onChange={setCell}
                  />
                ))
            )}
        </div>
      </div>
    </div>
  )
}
