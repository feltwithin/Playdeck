"use client"

import { useState } from "react"

import { Button } from "@/design-system"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

/** The worked solution, one step at a time (student-experience.md §3). */
export function SolutionSteps({
  steps,
  expanded = false,
}: {
  steps: readonly string[]
  /** Start with every step shown (authoring previews). */
  expanded?: boolean
}) {
  const [shown, setShown] = useState(expanded ? steps.length : 1)
  const visible = steps.slice(0, shown)
  const done = shown >= steps.length
  return (
    <section
      aria-label="Worked solution"
      className="frost-rise w-full border-l-2 border-foreground/15 py-0.5 pl-4 text-left"
    >
      <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
        Worked solution
      </p>
      <ol className="mt-2 space-y-2">
        {visible.map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="answer-key mt-0.5 shrink-0">{i + 1}</span>
            <div
              className="lesson-md min-w-0 flex-1 text-base leading-relaxed text-foreground [&_p]:mb-1 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: slideMarkdownToSafeHtml(step) }}
            />
          </li>
        ))}
      </ol>
      {done ? null : (
        <div className="mt-3 flex flex-wrap gap-2">
          <Button type="button" size="sm" onClick={() => setShown((n) => n + 1)}>
            Next step
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => setShown(steps.length)}
          >
            Show all
          </Button>
        </div>
      )}
    </section>
  )
}
