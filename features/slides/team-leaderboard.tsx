"use client"

import { useState } from "react"

import { cn } from "@/design-system"
import { useTeamPointsLeaderboard } from "@/features/firestore/live-session-state"
import type { PlayerDoc, TeamDoc } from "@/features/firestore/types"
import { ChevronDown, Heart, Trophy } from "lucide-react"

export type TeamLeaderboardProps = {
  teams: TeamDoc[] | undefined | null
  /** Full players list; points are summed per team (sum of member playPoints). */
  players: Pick<PlayerDoc, "uid" | "teamId" | "playPoints">[] | undefined | null
  variant?: "presenter" | "audience"
  /** When true, renders a toggle to collapse/expand (audience default). */
  collapsible?: boolean
  defaultOpen?: boolean
  title?: string
  /** Highlights the viewer's own team row. */
  highlightTeamId?: string | null
  className?: string
}

/**
 * Live team-points leaderboard: sorts teams by sum(member playPoints),
 * HP as tiebreak. Pure sort lives in live-session-state.ts.
 *
 * team.color is a translucent card theme (e.g. bg-red-500/10) — never use it
 * directly for the status dot, or the dot washes out. Map to a solid dot.
 */
export function teamSolidDotClass(
  team: Pick<TeamDoc, "color" | "name">,
): string {
  const hay = `${team.color ?? ""} ${team.name ?? ""}`.toLowerCase()
  if (hay.includes("red")) return "bg-red-500"
  if (hay.includes("blue")) return "bg-blue-500"
  if (hay.includes("green")) return "bg-green-500"
  if (hay.includes("amber") || hay.includes("yellow")) return "bg-amber-400"
  if (hay.includes("purple") || hay.includes("violet")) return "bg-purple-500"
  if (hay.includes("pink")) return "bg-pink-500"
  return "bg-neutral-400"
}
export function TeamLeaderboard({
  teams,
  players,
  variant = "presenter",
  collapsible = false,
  defaultOpen = true,
  title = "Team leaderboard",
  highlightTeamId = null,
  className,
}: TeamLeaderboardProps) {
  const [open, setOpen] = useState(defaultOpen)
  const rows = useTeamPointsLeaderboard(teams, players)
  const isAudience = variant === "audience"

  const body = (
    <div data-team-leaderboard-body>
      {rows.length === 0 ? (
        <p className="px-4 py-3 text-center text-sm text-muted-foreground">
          No teams yet.
        </p>
      ) : (
        <ol className="flex flex-col gap-1.5 p-3">
          {rows.map(({ team, points, hp, memberCount }, i) => {
            const rank = i + 1
            const highlighted =
              highlightTeamId != null && team.teamId === highlightTeamId
            return (
              <li
                key={team.teamId}
                data-team-row={team.teamId}
                data-team-rank={rank}
                aria-label={`Rank ${rank}: ${team.name}, ${points} points, ${hp} HP`}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border px-3 py-2 text-sm",
                  highlighted
                    ? "border-primary/50 bg-primary/10"
                    : "border-border/60 bg-card/60",
                )}
              >
                <span
                  aria-hidden
                  className="w-5 shrink-0 text-center text-xs font-bold tabular-nums text-muted-foreground"
                >
                  {rank}
                </span>
                <span
                  aria-hidden
                  className={cn(
                    "h-2.5 w-2.5 shrink-0 rounded-full border border-black/20",
                    teamSolidDotClass(team),
                  )}
                  data-team-color-dot={team.teamId}
                />
                <span className="min-w-0 flex-1 truncate font-semibold">
                  {team.name}
                  <span className="ml-1.5 text-xs font-normal text-muted-foreground tabular-nums">
                    {memberCount} {memberCount === 1 ? "member" : "members"}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-bold tabular-nums text-amber-600 dark:text-amber-400">
                  {points} pts
                </span>
                <span className="flex shrink-0 items-center gap-1 text-xs tabular-nums text-muted-foreground">
                  <Heart
                    className="h-3.5 w-3.5 fill-red-500/50 text-red-500"
                    aria-hidden
                  />
                  {hp}
                </span>
              </li>
            )
          })}
        </ol>
      )}
    </div>
  )

  return (
    <section
      data-team-leaderboard
      data-variant={variant}
      aria-label={title}
      className={cn(
        "overflow-hidden rounded-xl border border-border/60 bg-background/90 shadow-sm backdrop-blur-md",
        isAudience && "text-sm",
        className,
      )}
    >
      {collapsible ? (
        <>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold hover:bg-muted/40"
          >
            <Trophy className="h-4 w-4 text-amber-500" aria-hidden />
            <span className="flex-1">{title}</span>
            <ChevronDown
              className={cn(
                "h-4 w-4 text-muted-foreground transition-transform",
                open && "rotate-180",
              )}
              aria-hidden
            />
          </button>
          {open ? body : null}
        </>
      ) : (
        <>
          <header className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
            <Trophy className="h-4 w-4 text-amber-500" aria-hidden />
            <h3 className="text-sm font-semibold">{title}</h3>
          </header>
          {body}
        </>
      )}
    </section>
  )
}
