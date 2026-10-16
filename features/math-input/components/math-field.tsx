"use client"

import { memo, useEffect, useRef, useState } from "react"
import type { MathfieldElement } from "mathlive"

import { cn, Skeleton } from "@/design-system"

let mathLivePromise: Promise<typeof import("mathlive")> | null = null

/** Load MathLive once, client-side only (custom elements can't SSR). */
export function loadMathLive(): Promise<typeof import("mathlive")> {
  mathLivePromise ??= import("mathlive").then((mod) => {
    // KaTeX fonts are already loaded app-wide (app/layout.tsx); no sounds.
    mod.MathfieldElement.fontsDirectory = null
    mod.MathfieldElement.soundsDirectory = null
    return mod
  })
  return mathLivePromise
}

type Props = {
  value: string
  onChange: (latex: string) => void
  disabled?: boolean
  ariaLabel: string
  /** Show MathLive's virtual-keyboard toggle inside the field. */
  keyboardToggle?: boolean
  className?: string
}

/**
 * A MathLive `<math-field>` with a controlled LaTeX value. The element is
 * created imperatively after MathLive loads; a skeleton holds its place.
 */
export const MathField = memo(function MathField({
  value,
  onChange,
  disabled = false,
  ariaLabel,
  keyboardToggle = true,
  className,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null)
  const fieldRef = useRef<MathfieldElement | null>(null)
  const onChangeRef = useRef(onChange)
  const initialRef = useRef({ value, disabled, ariaLabel })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    let cancelled = false
    let field: MathfieldElement | null = null
    loadMathLive().then(({ MathfieldElement }) => {
      const host = hostRef.current
      if (cancelled || !host) return
      const init = initialRef.current
      field = new MathfieldElement()
      field.mathVirtualKeyboardPolicy = "auto"
      // Stay in an exponent after typing a digit (x^{2x+1}); → or Tab leaves.
      field.smartSuperscript = false
      field.value = init.value
      field.readOnly = init.disabled
      field.setAttribute("aria-label", init.ariaLabel)
      field.addEventListener("input", () => {
        if (field) onChangeRef.current(field.value)
      })
      // Enter submits the surrounding form; MathLive would swallow it.
      field.addEventListener(
        "keydown",
        (event) => {
          if (event.key !== "Enter" || event.shiftKey || event.isComposing) {
            return
          }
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
    }
  }, [])

  useEffect(() => {
    const field = fieldRef.current
    if (field && field.value !== value) field.value = value
  }, [value, ready])

  useEffect(() => {
    const field = fieldRef.current
    if (field) field.readOnly = disabled
  }, [disabled, ready])

  return (
    <div
      ref={hostRef}
      className={cn(
        "lesson-math-field relative min-w-0 rounded-md border border-input bg-background text-foreground",
        "focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        disabled && "opacity-80",
        !keyboardToggle && "lesson-math-field-no-keyboard",
        className
      )}
    >
      {!ready ? (
        <Skeleton className={keyboardToggle ? "h-16 w-full" : "h-10 w-full"} />
      ) : null}
    </div>
  )
})
