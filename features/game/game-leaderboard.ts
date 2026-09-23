import { compareForLeaderboard, rankPlayers } from "@/convex/lib/gameRanking"
import type { PlayerDoc } from "@/features/live/types"

export type GameLeaderboardRow = {
  uid: string
  name: string
  playPoints: number
  /** Competition rank (ties share a rank). */
  rank: number
  /** Places gained since the last question (+ up, − down); null = unknown. */
  rankDelta: number | null
  lastQuestionPoints: number | null
  streak: number
}

/** Leaderboard rows in display order. Pure — safe for vitest. */
export function buildGameLeaderboard(
  players: readonly PlayerDoc[]
): GameLeaderboardRow[] {
  const rows = players.map((player) => ({
    ...player,
    name: player.name || "Player",
  }))
  const ranks = rankPlayers(rows)
  return rows.sort(compareForLeaderboard).map((player) => {
    const rank = ranks.get(player.uid) ?? rows.length
    return {
      uid: player.uid,
      name: player.name,
      playPoints: player.playPoints,
      rank,
      rankDelta: player.prevRank == null ? null : player.prevRank - rank,
      lastQuestionPoints: player.lastQuestionPoints,
      streak: player.streak,
    }
  })
}

/**
 * Standings as they were before the last question, so the leaderboard can
 * show the old order first and animate rows into their new places.
 */
export function previousGameLeaderboard(
  players: readonly PlayerDoc[]
): GameLeaderboardRow[] {
  return buildGameLeaderboard(
    players.map((player) => ({
      ...player,
      playPoints: player.playPoints - (player.lastQuestionPoints ?? 0),
      prevRank: null,
    }))
  )
}

/** "1st", "2nd", "3rd", "11th", "22nd"… */
export function ordinal(n: number): string {
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`
  switch (n % 10) {
    case 1:
      return `${n}st`
    case 2:
      return `${n}nd`
    case 3:
      return `${n}rd`
    default:
      return `${n}th`
  }
}

/** Points between this row and the one ranked directly above it. */
export function pointsBehindNext(
  rows: readonly GameLeaderboardRow[],
  uid: string
): { name: string; points: number } | null {
  const index = rows.findIndex((row) => row.uid === uid)
  if (index <= 0) return null
  const me = rows[index]!
  for (let i = index - 1; i >= 0; i--) {
    const above = rows[i]!
    if (above.playPoints > me.playPoints) {
      return { name: above.name, points: above.playPoints - me.playPoints }
    }
  }
  return null
}
