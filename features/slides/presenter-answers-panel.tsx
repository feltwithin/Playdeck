"use client"

import { useEffect, useMemo, useRef, useState, type Ref } from "react"
import { useQuery } from "convex/react"
import { ArrowDown, Check, Dices, ListChecks, X } from "lucide-react"

import { Button, cn } from "@/design-system"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import type { QuestionBlock } from "@/features/decks/parse-slide-question"
import { slideMarkdownToSafeHtml } from "@/features/decks/render-slide-markdown"
import type { QuestionSubmissionDoc } from "@/features/live/types"
import { LatexMath } from "@/features/math-input/components/latex-math"
import {
  buildAnswerRows,
  pickRandomAnswerRow,
  sortAnswerRows,
  summarizeAnswerRows,
  type AnswerRow,
  type AnswerSortKey,
} from "@/features/slides/presenter-answers"

function InlineMd({ markdown }: { markdown: string }) {
  return (
    <span
      className="[&_p]:mb-0 [&_p]:inline"
      dangerouslySetInnerHTML={{ __html: slideMarkdownToSafeHtml(markdown) }}
    />
  )
}

/**
 * Presenter-only live table of who answered what for one question. Rows
 * update as students submit; wrong answers sort to the top by default.
 */
export function PresenterAnswersPanel({
  sessionId,
  block,
  status,
  submissions,
  openedAtMs,
  onClose,
}: {
  sessionId: string
  block: QuestionBlock | null
  status: "idle" | "open" | "revealed" | null
  submissions: readonly QuestionSubmissionDoc[] | undefined
  openedAtMs: number | null | undefined
  onClose: () => void
}) {
  const roster = useQuery(api.picker.roster, {
    sessionId: sessionId as Id<"liveSessions">,
  })
  const [sortKey, setSortKey] = useState<AnswerSortKey>("result")

  const rows = useMemo(() => {
    if (!block || !roster) return []
    return sortAnswerRows(
      buildAnswerRows({
        block,
        submissions: submissions ?? [],
        roster,
        openedAtMs,
      }),
      sortKey
    )
  }, [block, roster, submissions, openedAtMs, sortKey])
  const summary = summarizeAnswerRows(rows)

  // Presenter-only random pick, scoped to the current question.
  const questionKey = block?.questionKey ?? null
  const [pick, setPick] = useState<{
    questionKey: string | null
    uid: string
    status: "correct" | "incorrect"
  } | null>(null)
  const pickedRow =
    pick && pick.questionKey === questionKey
      ? (rows.find((r) => r.uid === pick.uid) ?? null)
      : null
  const pickedRowRef = useRef<HTMLTableRowElement | null>(null)

  function drawPick(status: "correct" | "incorrect") {
    const row = pickRandomAnswerRow(rows, status, pickedRow?.uid ?? null)
    setPick(row ? { questionKey, uid: row.uid, status } : null)
  }

  useEffect(() => {
    pickedRowRef.current?.scrollIntoView({ block: "nearest" })
  }, [pickedRow?.uid])

  let emptyMessage: string | null = null
  if (!block) emptyMessage = "No question on this slide."
  else if (roster === undefined) emptyMessage = "Loading…"
  else if (rows.length === 0) emptyMessage = "No students have joined yet."

  return (
    <div
      role="dialog"
      aria-label="Student answers"
      className="absolute top-4 right-4 bottom-4 z-[60] flex w-[min(34rem,calc(100%-2rem))] flex-col rounded-xl border border-border bg-card text-card-foreground shadow-xl"
    >
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <ListChecks className="h-4 w-4" /> Answers
          </h2>
          {block ? (
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {block.prompt}
            </p>
          ) : null}
        </div>
        <button type="button" onClick={onClose} aria-label="Close answers">
          <X className="h-4 w-4" />
        </button>
      </div>

      {emptyMessage ? (
        <p className="p-4 text-sm text-muted-foreground">{emptyMessage}</p>
      ) : (
        <>
          <div className="border-b border-border px-4 py-3">
            {status === "idle" ? (
              <p className="mb-2 text-xs text-muted-foreground">
                Launch the question to collect answers.
              </p>
            ) : null}
            <p className="flex flex-wrap gap-x-4 text-lg font-semibold tabular-nums">
              <span className="text-emerald-700 dark:text-emerald-400">
                {summary.correct} right
              </span>
              <span className="text-red-700 dark:text-red-400">
                {summary.incorrect} wrong
              </span>
              <span className="text-muted-foreground">
                {summary.waiting} waiting
              </span>
            </p>
            <div
              aria-hidden
              className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-muted"
            >
              <div
                className="bg-emerald-500"
                style={{ width: `${(summary.correct / summary.total) * 100}%` }}
              />
              <div
                className="bg-red-500"
                style={{
                  width: `${(summary.incorrect / summary.total) * 100}%`,
                }}
              />
            </div>
            {status !== "idle" ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={summary.correct === 0}
                  onClick={() => drawPick("correct")}
                  className="text-emerald-700 dark:text-emerald-400"
                >
                  <Dices className="h-4 w-4" /> Random right
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={summary.incorrect === 0}
                  onClick={() => drawPick("incorrect")}
                  className="text-red-700 dark:text-red-400"
                >
                  <Dices className="h-4 w-4" /> Random wrong
                </Button>
              </div>
            ) : null}
            {pickedRow && pick ? (
              <div
                aria-live="polite"
                className="mt-3 flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xl font-bold">{pickedRow.name}</p>
                  <p
                    className={cn(
                      "text-xs font-medium",
                      pickedRow.status === "correct"
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-red-700 dark:text-red-400"
                    )}
                  >
                    {pickedRow.status === "correct"
                      ? "Got it right"
                      : "Got it wrong"}
                    {pickedRow.username ? (
                      <span className="ml-1.5 text-muted-foreground">
                        {pickedRow.username}
                      </span>
                    ) : null}
                  </p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => drawPick(pick.status)}
                >
                  <Dices className="h-4 w-4" /> Again
                </Button>
                <button
                  type="button"
                  onClick={() => setPick(null)}
                  aria-label="Clear pick"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : null}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <table className="w-full text-sm">
              <thead className="sticky top-0 bg-card text-left text-xs text-muted-foreground">
                <tr className="border-b border-border">
                  <SortHeader
                    label="Student"
                    sortKey="name"
                    active={sortKey}
                    onSort={setSortKey}
                  />
                  <th className="px-3 py-2 font-medium">Answer</th>
                  <SortHeader
                    label="Result"
                    sortKey="result"
                    active={sortKey}
                    onSort={setSortKey}
                  />
                  <SortHeader
                    label="Time"
                    sortKey="time"
                    active={sortKey}
                    onSort={setSortKey}
                    className="text-right"
                  />
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <AnswerTableRow
                    key={row.uid}
                    row={row}
                    picked={row.uid === pickedRow?.uid}
                    rowRef={
                      row.uid === pickedRow?.uid ? pickedRowRef : undefined
                    }
                  />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

function SortHeader({
  label,
  sortKey,
  active,
  onSort,
  className,
}: {
  label: string
  sortKey: AnswerSortKey
  active: AnswerSortKey
  onSort: (key: AnswerSortKey) => void
  className?: string
}) {
  const isActive = sortKey === active
  return (
    <th
      className={cn("px-3 py-2 font-medium", className)}
      aria-sort={isActive ? "ascending" : undefined}
    >
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={cn(
          "inline-flex items-center gap-1 hover:text-foreground",
          isActive && "text-foreground"
        )}
      >
        {label}
        {isActive ? <ArrowDown className="h-3 w-3" /> : null}
      </button>
    </th>
  )
}

function AnswerTableRow({
  row,
  picked,
  rowRef,
}: {
  row: AnswerRow
  picked: boolean
  rowRef?: Ref<HTMLTableRowElement>
}) {
  return (
    <tr
      ref={rowRef}
      data-answer-status={row.status}
      data-picked={picked || undefined}
      className={cn(
        "border-b border-border/60 align-top",
        row.status === "correct" && "bg-emerald-500/[0.07]",
        row.status === "incorrect" && "bg-red-500/[0.08]",
        picked && "bg-primary/15 outline-2 -outline-offset-2 outline-primary"
      )}
    >
      <td className="px-3 py-2">
        <div className="font-medium">{row.name}</div>
        {row.username ? (
          <div className="text-xs text-muted-foreground">{row.username}</div>
        ) : null}
      </td>
      <td className="max-w-[12rem] px-3 py-2 break-words">
        {row.status === "waiting" ? (
          <span className="text-muted-foreground">—</span>
        ) : row.answerLatex ? (
          <LatexMath latex={row.answerLatex} />
        ) : row.optionNumber != null ? (
          <span>
            <span className="mr-1.5 text-xs text-muted-foreground tabular-nums">
              {row.optionNumber}.
            </span>
            {row.optionText ? <InlineMd markdown={row.optionText} /> : null}
          </span>
        ) : null}
      </td>
      <td className="px-3 py-2">
        {row.status === "correct" ? (
          <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400">
            <Check className="h-4 w-4" /> Right
          </span>
        ) : row.status === "incorrect" ? (
          <span className="inline-flex items-center gap-1 font-semibold text-red-700 dark:text-red-400">
            <X className="h-4 w-4" /> Wrong
          </span>
        ) : (
          <span className="text-muted-foreground">Waiting</span>
        )}
      </td>
      <td className="px-3 py-2 text-right text-muted-foreground tabular-nums">
        {row.seconds != null ? `${row.seconds.toFixed(1)}s` : ""}
      </td>
    </tr>
  )
}
