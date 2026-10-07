"use client"

import { memo, useMemo } from "react"
import katex from "katex"

import { cn } from "@/design-system"

/**
 * Typeset raw LaTeX (an expected answer or a student's typed answer) with
 * KaTeX directly — no markdown pass, so student input can't break out of
 * math mode. KaTeX escapes its input and runs with `trust: false`.
 */
export const LatexMath = memo(function LatexMath({
  latex,
  display = false,
  className,
}: {
  latex: string
  display?: boolean
  className?: string
}) {
  const html = useMemo(
    () =>
      katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
        trust: false,
      }),
    [latex, display]
  )
  return (
    <span
      className={cn(display ? "block overflow-x-auto" : "inline", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
})
