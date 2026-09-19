import { cn } from "@/design-system"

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
    <ol className="flex max-h-64 flex-col gap-1 overflow-auto">
      {rows.map((row, i) => {
        const highlighted =
          highlightUid != null && row.uid === highlightUid
        return (
          <li
            key={row.uid}
            aria-current={highlighted || undefined}
            className={cn(
              "flex items-center justify-between gap-2 rounded-md px-2 py-1 text-xs",
              highlighted ? "bg-primary/10 font-bold" : "text-muted-foreground",
            )}
          >
            <span className="truncate tabular-nums">
              {i + 1}. {row.name}
            </span>
            <span className="shrink-0 font-semibold tabular-nums">
              {row.playPoints}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
