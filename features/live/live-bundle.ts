import type {
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/live/types"

export type LiveBundle = {
  session: LiveSessionDoc | null
  players: PlayerDoc[]
  pollVotes: PollVoteDoc[]
  questionStates: QuestionStateDoc[]
  questionSubmissions: QuestionSubmissionDoc[]
  questionResults: QuestionResultDoc[]
  loading: boolean
}

export function resultForQuestion(
  results: QuestionResultDoc[],
  questionKey: string,
): QuestionResultDoc | null {
  return results.find((r) => r.questionKey === questionKey) ?? null
}

export function myPlayer(
  players: PlayerDoc[],
  uid: string,
): PlayerDoc | null {
  return players.find((p) => p.uid === uid) ?? null
}
