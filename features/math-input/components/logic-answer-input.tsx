"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import { cn, Input } from "@/design-system"
import { LatexMath } from "@/features/math-input/components/latex-math"
import {
  encodeLogicTyped,
  logicToLatex,
  parseLogicExpression,
  type LogicSpec,
} from "@/features/math-input/logic"

type Props = {
  spec: LogicSpec
  /** The encoded expression, or null while it doesn't parse. */
  onChange: (encoded: string | null) => void
  disabled?: boolean
  className?: string
}

/** Type a Boolean expression (`A'B + CD`); a live preview shows how it reads. */
export function LogicAnswerInput({ spec, onChange, disabled = false, className }: Props) {
  const [raw, setRaw] = useState("")
  const onChangeRef = useRef(onChange)
  const parsed = useMemo(() => (raw.trim() ? parseLogicExpression(spec.vars, raw) : null), [spec.vars, raw])

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(parsed?.ok ? encodeLogicTyped(raw) : null)
  }, [parsed, raw])

  return (
    <div className={cn("w-full space-y-2", className)}>
      <div className="flex items-center gap-3">
        <LatexMath latex="F =" className="shrink-0 text-lg" />
        <Input
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          disabled={disabled}
          placeholder={`e.g. ${spec.vars[0]}'${spec.vars[1]} + ${spec.vars.slice(-2).join("")}`}
          aria-label="Boolean expression"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 font-mono text-lg"
        />
      </div>
      <p className="min-h-6 text-sm text-muted-foreground" aria-live="polite">
        {parsed == null ? (
          <>
            Variables {spec.vars.join(", ")}. Type <code>{"'"}</code> for NOT, <code>+</code> for OR, letters side by side
            for AND{spec.minimal ? `; give a minimal ${spec.minimal.toUpperCase()}` : ""}.
          </>
        ) : parsed.ok ? (
          <LatexMath latex={`F = ${logicToLatex(parsed.value)}`} />
        ) : (
          parsed.reason
        )}
      </p>
    </div>
  )
}
