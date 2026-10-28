"use client"

import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react"
import { createPortal } from "react-dom"

import { cn, Menu, MenuContent, MenuItem, MenuTrigger } from "@/design-system"
import { labelToLatex } from "@/features/math-input/answer"
import { fillChooseBody, type ChooseSpec } from "@/features/math-input/choose"
import { LatexMath } from "@/features/math-input/components/latex-math"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

/** Survives the Markdown pass as plain text; swapped for a mount point after. */
const sentinel = (i: number) => `CHOOSESLOT${i}END`
const SENTINEL_RE = /CHOOSESLOT(\d+)END/g

/** The body as safe HTML with an empty `<span data-choice-slot>` per slot. */
function bodyHtml(body: string): string {
  const html = slideMarkdownToSafeHtml(fillChooseBody(body, sentinel))
  return html.replace(SENTINEL_RE, (_, i: string) => `<span data-choice-slot="${Number(i)}"></span>`)
}

/**
 * Writes the HTML into the host itself (React owns none of its children, so a
 * re-render can't replace the slots) and returns each slot's mount point.
 */
function useSlotHosts(html: string, count: number) {
  const hostRef = useRef<HTMLDivElement>(null)
  const [hosts, setHosts] = useState<(HTMLElement | null)[]>([])
  useLayoutEffect(() => {
    const root = hostRef.current
    if (!root) return
    root.innerHTML = html
    setHosts(
      Array.from({ length: count }, (_, i) =>
        root.querySelector<HTMLElement>(`[data-choice-slot="${i}"]`)
      )
    )
  }, [html, count])
  return { hostRef, hosts }
}

/** An option: plain text as-is (matching the body's font), with any `$…$` typeset. */
export function ChoiceLabel({ text, className }: { text: string; className?: string }) {
  if (!text.includes("$")) return <span className={className}>{text}</span>
  return <LatexMath latex={labelToLatex(text)} className={className} />
}

type Props = {
  spec: ChooseSpec
  /** The option index picked in each slot (null while empty). */
  onChange: (values: (number | null)[]) => void
  disabled?: boolean
  className?: string
}

/**
 * Fill in the blanks from choices: the body rendered as Markdown, each slot a
 * chip that opens a menu of its options.
 */
export const ChooseAnswerInput = memo(function ChooseAnswerInput({
  spec,
  onChange,
  disabled = false,
  className,
}: Props) {
  const count = spec.options.length
  const html = useMemo(() => bodyHtml(spec.body), [spec.body])
  const { hostRef, hosts } = useSlotHosts(html, count)
  const [values, setValues] = useState<(number | null)[]>(() => Array(count).fill(null))
  const onChangeRef = useRef(onChange)

  useEffect(() => {
    onChangeRef.current = onChange
  }, [onChange])

  useEffect(() => {
    onChangeRef.current(values)
  }, [values])

  const pick = (slot: number, option: number) =>
    setValues((prev) => prev.map((v, i) => (i === slot ? option : v)))

  return (
    <div className={cn("choose-answer lesson-md w-full min-w-0 text-left", className)}>
      <div ref={hostRef} />
      {hosts.map((host, slot) => {
        if (!host) return null
        const value = values[slot]
        return createPortal(
          <Menu>
            <MenuTrigger
              disabled={disabled}
              aria-label={`Blank ${slot + 1}`}
              className={cn(
                "mx-0.5 inline-flex min-h-9 min-w-12 items-center justify-center gap-1 rounded-lg border-2 px-2 py-0.5 align-middle font-medium transition-colors",
                value == null
                  ? "border-dashed border-ring/60 bg-muted/40 text-muted-foreground"
                  : "border-ring bg-background text-foreground",
                disabled ? "opacity-80" : "hover:bg-muted"
              )}
            >
              {value == null ? (
                <span className="text-sm">{slot + 1} ▾</span>
              ) : (
                <ChoiceLabel text={spec.options[slot][value]} />
              )}
            </MenuTrigger>
            <MenuContent align="center" className="min-w-24">
              {spec.options[slot].map((option, i) => (
                <MenuItem key={i} onClick={() => pick(slot, i)} className="justify-center text-base">
                  <ChoiceLabel text={option} />
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>,
          host,
          `slot-${slot}`
        )
      })}
    </div>
  )
})

/**
 * The body read-only with each slot filled: the shown option, struck through
 * and red where `right[i]` is false, green where true, plain where undefined.
 */
export const ChooseAnswerView = memo(function ChooseAnswerView({
  spec,
  picks,
  right,
  className,
}: {
  spec: ChooseSpec
  picks: readonly (number | null)[]
  right?: readonly (boolean | undefined)[]
  className?: string
}) {
  const count = spec.options.length
  const html = useMemo(() => bodyHtml(spec.body), [spec.body])
  const { hostRef, hosts } = useSlotHosts(html, count)
  return (
    <div className={cn("choose-answer lesson-md w-full min-w-0 text-left", className)}>
      <div ref={hostRef} />
      {hosts.map((host, slot) => {
        if (!host) return null
        const pickIndex = picks[slot]
        const ok = right?.[slot]
        return createPortal(
          <span
            className={cn(
              "mx-0.5 inline-flex min-w-9 items-center justify-center rounded-md border-2 px-1.5 align-middle font-medium",
              ok === true && "border-emerald-500/70 bg-emerald-500/10",
              ok === false && "border-rose-500/70 bg-rose-500/10 line-through decoration-2",
              ok == null && "border-border"
            )}
          >
            {pickIndex != null && spec.options[slot]?.[pickIndex] != null ? (
              <ChoiceLabel text={spec.options[slot][pickIndex]} />
            ) : (
              <span className="text-muted-foreground">—</span>
            )}
          </span>,
          host,
          `slot-${slot}`
        )
      })}
    </div>
  )
})
