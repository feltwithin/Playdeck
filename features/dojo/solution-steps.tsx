"use client"

import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"

/** The one explanation: every worked step, all shown (student-experience.md §3). */
export function SolutionSteps({ steps }: { steps: readonly string[] }) {
  return (
    <section
      aria-label="Explanation"
      className="frost-rise w-full border-l-2 border-foreground/15 py-0.5 pl-4 text-left"
    >
      <p className="text-xs font-bold tracking-wide text-muted-foreground uppercase">
        Explanation
      </p>
      <ol className="mt-2 space-y-2">
        {steps.map((step, i) => (
          <li key={i} className="flex gap-3">
            <span className="answer-key mt-0.5 shrink-0">{i + 1}</span>
            <div
              className="lesson-md min-w-0 flex-1 text-base leading-relaxed text-foreground [&_p]:mb-1 [&_p:last-child]:mb-0"
              dangerouslySetInnerHTML={{ __html: slideMarkdownToSafeHtml(step) }}
            />
          </li>
        ))}
      </ol>
    </section>
  )
}
