"use client"

import { computeRevealSummary } from "@/features/firestore/live-session-state"

export type AudienceRevealSummaryProps = {
  /** Per-option tallies from the presenter-published aggregate (never raw submissions). */
  counts: number[]
  answeredCount: number
  correctOptionIndex: number | null | undefined
  myAnswer: number | null
  teamName?: string | null
}

/** Format a 0-100 percentage, trimming a trailing ".0" (50% not 50.0%). */
export function formatRevealPercent(v: number): string {
  if (!(v > 0)) return "0%"
  return `${v.toFixed(1).replace(/\.0$/, "")}%`
}

/**
 * Audience reveal summary: correct % + your-pick %, derived from
 * questionResults aggregates only — never raw submissions.
 */
export function AudienceRevealSummary({
  counts,
  answeredCount,
  correctOptionIndex,
  myAnswer,
  teamName,
}: AudienceRevealSummaryProps) {
  const { correctPct, correctCount, myPct } = computeRevealSummary({
    counts,
    answeredCount,
    correctOptionIndex,
    myAnswer,
  })
  return (
    <div
      data-reveal-summary
      role="status"
      aria-live="polite"
      className="mb-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-center text-sm"
    >
      {correctOptionIndex != null ? (
        <span className="font-semibold text-emerald-700 tabular-nums dark:text-emerald-300">
          {formatRevealPercent(correctPct)} correct ({correctCount}/
          {answeredCount})
        </span>
      ) : null}
      {myPct != null ? (
        <span className="text-muted-foreground tabular-nums">
          Your pick: {formatRevealPercent(myPct)}
        </span>
      ) : (
        <span className="text-muted-foreground">You didn&apos;t answer</span>
      )}
      {teamName ? (
        <span className="text-muted-foreground">
          Team: <span className="font-medium text-foreground">{teamName}</span>
        </span>
      ) : null}
    </div>
  )
}
