import type {
  BattleRoundEntryDoc,
  BattleRoundSummaryDoc,
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  PowerupRequestDoc,
  PowerupSelectionDoc,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
  TeamDoc,
  TeamPrepDoc,
} from "@/features/firestore/types"

export type LiveBundle = {
  session: LiveSessionDoc | null
  players: PlayerDoc[]
  pollVotes: PollVoteDoc[]
  questionStates: QuestionStateDoc[]
  questionSubmissions: QuestionSubmissionDoc[]
  questionResults: QuestionResultDoc[]
  powerupRequests: PowerupRequestDoc[]
  teams: TeamDoc[]
  teamPrep: TeamPrepDoc[]
  powerupSelections: PowerupSelectionDoc[]
  roundSummaries: BattleRoundSummaryDoc[]
  loading: boolean
}

export function resultForQuestion(
  results: QuestionResultDoc[],
  questionKey: string,
): QuestionResultDoc | null {
  return results.find((r) => r.questionKey === questionKey) ?? null
}

export function latestRoundEntries(
  summaries: BattleRoundSummaryDoc[],
  questionKey?: string,
): BattleRoundEntryDoc[] {
  if (summaries.length === 0) return []
  if (questionKey) {
    const match = summaries.find((s) => s.questionKey === questionKey)
    // A new question has no summary yet — return empty instead of leaking
    // the previous question's entries into its Battle Log.
    if (match) return match.entries
    return []
  }
  return summaries[summaries.length - 1]?.entries ?? []
}

export function myPlayer(
  players: PlayerDoc[],
  uid: string,
): PlayerDoc | null {
  return players.find((p) => p.uid === uid) ?? null
}

export function myTeam(
  teams: TeamDoc[],
  player: PlayerDoc | null,
): TeamDoc | undefined {
  if (!player?.teamId) return undefined
  return teams.find((t) => t.teamId === player.teamId)
}
