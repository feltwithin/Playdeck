/**
 * Game-mode ranking shared by the server (rank snapshots at reveal) and the
 * client (leaderboard order + rank deltas). Pure — safe for vitest.
 */

export type RankablePlayer = {
  uid: string
  name: string
  playPoints: number
}

/**
 * Leaderboard order: points desc, then name asc, then uid for stability.
 * Matches `computeIndividualLeaderboard` so both boards agree.
 */
export function compareForLeaderboard(a: RankablePlayer, b: RankablePlayer): number {
  if (b.playPoints !== a.playPoints) return b.playPoints - a.playPoints
  return a.name.localeCompare(b.name) || a.uid.localeCompare(b.uid)
}

/**
 * Competition ranking ("1224"): tied scores share a rank, so a tie never
 * depends on name order. Returns uid → 1-based rank.
 */
export function rankPlayers(players: readonly RankablePlayer[]): Map<string, number> {
  const sorted = [...players].sort(compareForLeaderboard)
  const ranks = new Map<string, number>()
  let prevPoints: number | null = null
  let prevRank = 0
  sorted.forEach((player, index) => {
    const rank = player.playPoints === prevPoints ? prevRank : index + 1
    ranks.set(player.uid, rank)
    prevPoints = player.playPoints
    prevRank = rank
  })
  return ranks
}
