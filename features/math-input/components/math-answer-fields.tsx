"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import { cn } from "@/design-system"
import {
  isSingleInput,
  labelToLatex,
  type MathAnswer,
  type MathAnswerSpec,
} from "@/features/math-input/answer"
import { BoxplotAnswerInput } from "@/features/math-input/components/boxplot-answer-input"
import { ChooseAnswerInput } from "@/features/math-input/components/choose-answer-input"
import { PlotAnswerInput } from "@/features/math-input/components/plot-answer-input"
import { encodeChoice } from "@/features/math-input/choose"
import { decodePlot } from "@/features/math-input/plot"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { MathAnswerInput } from "@/features/math-input/components/math-answer-input"
import { TemplateAnswerInput } from "@/features/math-input/components/template-answer-input"
import { TreeAnswerInput } from "@/features/math-input/components/tree-answer-input"
import { VennAnswerInput } from "@/features/math-input/components/venn-answer-input"

type Props = {
  spec: MathAnswerSpec
  /** One response per field, or null while any field is still empty. */
  onChange: (responses: MathAnswer[] | null) => void
  disabled?: boolean
  className?: string
}

/**
 * Every input of a typed question: the formula with blanks for a template,
 * a single `MathAnswerInput` for an old-style question, else one labelled
 * input per field.
 */
export function MathAnswerFields({
  spec,
  onChange,
  disabled = false,
  className,
}: Props) {
  const count = spec.fields.length
  const [responses, setResponses] = useState<(MathAnswer | null)[]>(() =>
    Array.from({ length: count }, () => null)
  )
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    const complete = responses.length === count && responses.every(Boolean)
    onChangeRef.current(complete ? (responses as MathAnswer[]) : null)
  }, [responses, count])

  const setAt = useCallback((index: number, response: MathAnswer | null) => {
    setResponses((prev) => {
      if (prev[index] === response) return prev
      const next = prev.slice()
      next[index] = response
      return next
    })
  }, [])

  if (spec.boxplot) {
    return (
      <BoxplotAnswerInput
        spec={spec.boxplot}
        onChange={(latex) => setAt(0, latex ? { kind: "expression", latex } : null)}
        disabled={disabled}
        className={className}
      />
    )
  }

  if (spec.plot) {
    const want = spec.fields[0]?.answers[0]
    return (
      <PlotAnswerInput
        spec={spec.plot}
        needed={want?.kind === "expression" ? (decodePlot(want.latex)?.length ?? 1) : 1}
        onChange={(latex) => setAt(0, latex ? { kind: "expression", latex } : null)}
        disabled={disabled}
        className={className}
      />
    )
  }

  if (spec.venn) {
    return (
      <VennAnswerInput
        spec={spec.venn}
        onChange={(latex) => setAt(0, latex ? { kind: "expression", latex } : null)}
        disabled={disabled}
        className={className}
      />
    )
  }

  if (spec.choose) {
    return (
      <ChooseAnswerInput
        spec={spec.choose}
        onChange={(values) =>
          setResponses(
            values.map((v) => (v == null ? null : { kind: "expression", latex: encodeChoice(v) }))
          )
        }
        disabled={disabled}
        className={cn("text-lg", className)}
      />
    )
  }

  if (spec.tree) {
    return (
      <TreeAnswerInput
        spec={spec.tree}
        blankCount={count}
        onChange={(values) =>
          setResponses(values.map((latex) => (latex ? { kind: "expression", latex } : null)))
        }
        disabled={disabled}
        className={className}
      />
    )
  }

  if (spec.template) {
    return (
      <TemplateAnswerInput
        template={spec.template}
        blankCount={count}
        onChange={(values) =>
          setResponses(values.map((latex) => (latex ? { kind: "expression", latex } : null)))
        }
        disabled={disabled}
        className={cn("w-full text-lg", className)}
      />
    )
  }

  if (isSingleInput(spec)) {
    return (
      <MathAnswerInput
        kind={spec.fields[0].answers[0]?.kind ?? "expression"}
        onChange={(response) => setAt(0, response)}
        disabled={disabled}
        className={className}
      />
    )
  }

  return (
    <div className={cn("w-full space-y-2", className)}>
      {spec.anyOrder ? (
        <p className="text-xs text-muted-foreground">
          Enter the answers in any order.
        </p>
      ) : null}
      {spec.fields.map((field, index) => (
        <div key={index} className="flex w-full items-center gap-3">
          {field.label ? (
            <LatexMath latex={labelToLatex(field.label)} className="shrink-0" />
          ) : null}
          <MathAnswerInput
            kind={field.answers[0]?.kind ?? "expression"}
            onChange={(response) => setAt(index, response)}
            disabled={disabled}
            ariaLabel={`Answer ${index + 1}`}
            className="min-w-0 flex-1"
          />
        </div>
      ))}
    </div>
  )
}
