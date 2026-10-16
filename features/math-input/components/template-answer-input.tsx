"use client"

import { memo, useEffect, useRef, useState } from "react"
import type { MathfieldElement } from "mathlive"

import { cn, Skeleton } from "@/design-system"
import { fillTemplate, templatePromptId } from "@/features/math-input/answer"
import { loadMathLive } from "@/features/math-input/components/math-field"

type Props = {
  /** Stored template, blanks as `\blank{0}`, `\blank{1}`… */
  template: string
  blankCount: number
  /** The LaTeX typed in each blank ("" while empty). */
  onChange: (values: string[]) => void
  disabled?: boolean
  className?: string
}

/**
 * A formula with blanks to fill in: one read-only MathLive field whose
 * blanks are `\placeholder[id]{}` prompts (MathLive keeps prompts editable
 * in a read-only field).
 */
export const TemplateAnswerInput = memo(function TemplateAnswerInput({
  template,
  blankCount,
  onChange,
  disabled = false,
  className,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<MathfieldElement | null>(null)
  const onChangeRef = useRef(onChange)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    let cancelled = false
    let field: MathfieldElement | null = null
    const ids = Array.from({ length: blankCount }, (_, i) => templatePromptId(i))
    loadMathLive().then(({ MathfieldElement }) => {
      const host = hostRef.current
      if (cancelled || !host) return
      field = new MathfieldElement()
      field.mathVirtualKeyboardPolicy = "auto"
      field.smartSuperscript = false
      field.readOnly = true
      field.value = fillTemplate(template, (i) => `\\placeholder[${templatePromptId(i)}]{}`)
      field.setAttribute("aria-label", `Formula with ${blankCount} blanks`)
      field.addEventListener("input", () => {
        if (field) onChangeRef.current(ids.map((id) => field!.getPromptValue(id).trim()))
      })
      // Enter submits the surrounding form; MathLive would swallow it.
      field.addEventListener(
        "keydown",
        (event) => {
          if (event.key !== "Enter" || event.shiftKey || event.isComposing) return
          const form = host.closest("form")
          if (!form) return
          event.preventDefault()
          event.stopPropagation()
          form.requestSubmit()
        },
        true
      )
      host.appendChild(field)
      fieldRef.current = field
      setReady(true)
    })
    return () => {
      cancelled = true
      field?.remove()
      fieldRef.current = null
      setReady(false)
    }
  }, [template, blankCount])

  useEffect(() => {
    const field = fieldRef.current
    if (!field) return
    for (let i = 0; i < blankCount; i++) {
      field.setPromptState(templatePromptId(i), undefined, disabled)
    }
  }, [disabled, ready, blankCount])

  return (
    <div
      ref={hostRef}
      className={cn(
        "lesson-math-field relative min-w-0 rounded-md border border-input bg-background text-foreground",
        "focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        disabled && "opacity-80",
        className
      )}
    >
      {!ready ? <Skeleton className="h-16 w-full" /> : null}
    </div>
  )
})
