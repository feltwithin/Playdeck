"use client"

import { useMemo, useState } from "react"

import { cn } from "@/design-system"
import {
  computeTeamAnswerProgress,
  missedVotersForQuestion,
} from "@/features/firestore/live-session-state"
import type {
  PlayerDoc,
  QuestionSubmissionDoc,
  TeamDoc,
} from "@/features/firestore/types"
import { ChevronDown, Users } from "lucide-react"

import { teamSolidDotClass } from "@/features/slides/team-leaderboard"

export type QuestionParticipationPanelProps = {
  teams: Pick<TeamDoc, "teamId" | "name" | "color">[] | undefined | null
  players: Pick<PlayerDoc, "uid" | "name" | "teamId">[] | undefined | null
  submissions:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey">[]
    | undefined
    | null
  questionKey: string | null | undefined
  className?: string
}

/**
 * Task D presenter dashboard counts: per-team answered/total for the open
 * question, derived live from the players roster grouped by team plus the
 * submissions for the key (no new collection). The missed-vote list
 * (unsubmitted names) is collapsible. Returns null when there is no open
 * question so callers can mount it unconditionally next to the leaderboard.
 */
export function QuestionParticipationPanel({
  teams,
  players,
  submissions,
  questionKey,
  className,
}: QuestionParticipationPanelProps) {
  const [missedOpen, setMissedOpen] = useState(false)
  const rows = useMemo(
    () =>
      computeTeamAnswerProgress({
        teams,
        players,
        submissions,
        questionKey: questionKey ?? "",
      }),
    [teams, players, submissions, questionKey],
  )
  const visibleRows = useMemo(
    () => rows.filter((r) => r.total > 0),
    [rows],
  )
  const missed = useMemo(() => missedVotersForQuestion(rows), [rows])
  const colorByTeamId = useMemo(() => {
    const map = new Map<string, string>()
    if (teams) {
      for (const t of teams) {
        if (t.teamId && !map.has(t.teamId)) map.set(t.teamId, t.color ?? "")
      }
    }
    return map
  }, [teams])
  const answeredTotal = visibleRows.reduce((n, r) => n + r.answered, 0)
  const playerTotal = visibleRows.reduce((n, r) => n + r.total, 0)

  if (!questionKey) return null

  return (
    <section
      data-question-participation
      data-question-key={questionKey}
      aria-label="Question participation"
      className={cn(
        "overflow-hidden rounded-xl border border-border/60 bg-background/90 shadow-sm backdrop-blur-md",
        className,
      )}
    >
      <header className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <Users className="h-4 w-4 text-muted-foreground" aria-hidden />
        <h3 className="flex-1 text-sm font-semibold">Responses</h3>
        <span
          className="text-xs font-bold tabular-nums text-muted-foreground"
          title="Players who answered"
        >
          {answeredTotal}/{playerTotal}
        </span>
      </header>
      {visibleRows.length === 0 ? (
        <p className="px-4 py-3 text-center text-sm text-muted-foreground">
          No players yet.
        </p>
      ) : (
        <ol className="flex flex-col gap-1.5 p-3">
          {visibleRows.map((row) => {
            const pct =
              row.total > 0 ? Math.round((row.answered / row.total) * 100) : 0
            return (
              <li
                key={row.teamId}
                data-participation-row={row.teamId}
                aria-label={`${row.teamName}: ${row.answered} of ${row.total} answered`}
                className="flex items-center gap-2.5 rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-sm"
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full border border-black/20",
                    teamSolidDotClass({
                      color: colorByTeamId.get(row.teamId) ?? "",
                      name: row.teamName,
                    }),
                  )}
                />
                <span className="min-w-0 flex-1 truncate font-semibold">
                  {row.teamName}
                </span>
                <span
                  aria-hidden
                  className="h-1.5 w-16 shrink-0 overflow-hidden rounded-full bg-muted"
                >
                  <span
                    className="block h-full rounded-full bg-emerald-500 transition-[width] duration-500 motion-reduce:transition-none"
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className="shrink-0 text-xs font-bold tabular-nums text-muted-foreground">
                  {row.answered}/{row.total}
                </span>
              </li>
            )
          })}
        </ol>
      )}
      {missed.length > 0 ? (
        <div className="border-t border-border/50">
          <button
            type="button"
            onClick={() => setMissedOpen((v) => !v)}
            aria-expanded={missedOpen}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold hover:bg-muted/40"
          >
            <span className="flex-1">
              Missed{" "}
              <span className="tabular-nums text-muted-foreground">
                ({missed.length})
              </span>
            </span>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform",
                missedOpen && "rotate-180",
              )}
              aria-hidden
            />
          </button>
          {missedOpen ? (
            <ul className="flex flex-wrap gap-1.5 px-4 pb-3">
              {missed.map((m) => (
                <li
                  key={m.uid}
                  data-missed-voter={m.uid}
                  title={`${m.name} (${m.teamName})`}
                  className="max-w-32 truncate rounded-md border border-border/40 bg-card/60 px-2 py-1 text-xs font-medium"
                >
                  {m.name}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
