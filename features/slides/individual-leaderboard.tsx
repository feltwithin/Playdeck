"use client"

import { cn } from "@/design-system"
import { useIndividualLeaderboard } from "@/features/live/live-session-state"
import { useSessionPlayers } from "@/features/live/use-live-session"

export type IndividualLeaderboardRowInput = {
  uid: string
  name: string
  playPoints: number
}

export type IndividualLeaderboardProps = {
  /** Pre-sorted rows (playPoints desc, name asc tiebreak). */
  rows: IndividualLeaderboardRowInput[]
  /** When set, that row renders highlighted (e.g. the viewer's own row). */
  highlightUid?: string
}

// Gold, silver and bronze rank chips for the top three.
const MEDALS = [
  "bg-linear-to-b from-[#ffd970] to-[#f0b429] text-[#6b4a00]",
  "bg-linear-to-b from-[#eef1f6] to-[#c5cdd9] text-[#3d4655]",
  "bg-linear-to-b from-[#f6c9a0] to-[#d9925a] text-[#5c3210]",
]

/**
 * Ranked individual points board (rank, name, pts). Pure presentational —
 * callers feed it `useIndividualLeaderboard(players)` rows.
 */
export function IndividualLeaderboard({
  rows,
  highlightUid,
}: IndividualLeaderboardProps) {
  if (rows.length === 0) {
    return (
      <p className="text-xs text-muted-foreground">No players yet.</p>
    )
  }
  return (
    <ol className="flex max-h-64 flex-col gap-0.5 overflow-auto">
      {rows.map((row, i) => {
        const highlighted =
          highlightUid != null && row.uid === highlightUid
        return (
          <li
            key={row.uid}
            aria-current={highlighted || undefined}
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-xs transition-colors",
              highlighted
                ? "bg-primary/10 font-bold in-[.live-frost]:bg-white/70 in-[.live-frost]:shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_2px_8px_-4px_rgb(40_60_120/0.3)]"
                : "text-muted-foreground",
            )}
          >
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-[0.6875rem] font-bold tabular-nums",
                MEDALS[i] ?? "bg-foreground/6 text-muted-foreground",
              )}
            >
              {i + 1}
            </span>
            <span className="min-w-0 flex-1 truncate">{row.name}</span>
            <span className="shrink-0 font-semibold tabular-nums">
              {row.playPoints}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

/**
 * The audience's leaderboard. It follows the whole class list only while
 * mounted (the board is open), so joins and reveals don't re-send every
 * player to every student the rest of the time.
 */
export function SessionLeaderboard({
  sessionId,
  highlightUid,
}: {
  sessionId: string
  highlightUid?: string
}) {
  const players = useSessionPlayers(sessionId)
  const rows = useIndividualLeaderboard(players.data)
  if (players.loading) {
    return <p className="text-xs text-muted-foreground">Loading…</p>
  }
  return <IndividualLeaderboard rows={rows} highlightUid={highlightUid} />
}
