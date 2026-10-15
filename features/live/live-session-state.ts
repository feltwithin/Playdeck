import { useMemo } from "react"

import type {
  PlayerDoc,
  PollVoteDoc,
  QuestionLiveStatus,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/live/types"

// ---------------------------------------------------------------------------
// Polls
// ---------------------------------------------------------------------------

export function isPollClosed(
  closedKeys: string[] | undefined | null,
  pollKey: string
): boolean {
  if (!closedKeys) return false
  return closedKeys.includes(pollKey)
}

export function aggregatePollCounts(
  votes: Pick<PollVoteDoc, "pollKey" | "optionIndex">[] | undefined | null,
  pollKey: string,
  optionCount: number
): number[] {
  const counts = Array.from({ length: optionCount }, () => 0)
  if (!votes) return counts
  for (const v of votes) {
    if (v.pollKey !== pollKey) continue
    if (v.optionIndex >= 0 && v.optionIndex < optionCount)
      counts[v.optionIndex]++
  }
  return counts
}

export function myPollVote(
  votes:
    Pick<PollVoteDoc, "uid" | "pollKey" | "optionIndex">[] | undefined | null,
  uid: string,
  pollKey: string
): number | null {
  if (!votes) return null
  for (const v of votes) {
    if (v.uid === uid && v.pollKey === pollKey) return v.optionIndex
  }
  return null
}

export {
  clampSlideIndex,
  computeExtendedDeadline,
  DEFAULT_QUESTION_DURATION_SEC,
  MAX_QUESTION_DURATION_SEC,
  MIN_QUESTION_DURATION_SEC,
  QUESTION_EXTEND_DEFAULT_SEC,
  validatePollVote,
  validateQuestionDuration,
} from "@/convex/lib/validation"

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export function questionStatus(
  states: Pick<QuestionStateDoc, "questionKey" | "status">[] | undefined | null,
  questionKey: string
): QuestionLiveStatus {
  if (!states) return "idle"
  for (const s of states) {
    if (s.questionKey === questionKey) return s.status
  }
  return "idle"
}

export function hasAnotherOpenQuestion(
  states: Pick<QuestionStateDoc, "questionKey" | "status">[] | undefined | null,
  questionKey?: string
): boolean {
  if (!states) return false
  for (const s of states) {
    if (s.status !== "open") continue
    if (questionKey && s.questionKey === questionKey) continue
    return true
  }
  return false
}

export function getQuestionSecondsLeft(
  deadlineMs: number | null | undefined,
  nowMs: number
): number | null {
  if (typeof deadlineMs !== "number" || Number.isNaN(deadlineMs)) return null
  return Math.max(0, Math.ceil((deadlineMs - nowMs) / 1000))
}

export function isQuestionExpired(
  status: QuestionLiveStatus,
  deadlineMs: number | null | undefined,
  nowMs: number
): boolean {
  if (status !== "open") return false
  if (typeof deadlineMs !== "number" || Number.isNaN(deadlineMs)) return false
  return nowMs >= deadlineMs
}

export function findQuestionState(
  states:
    | Pick<
        QuestionStateDoc,
        | "questionKey"
        | "status"
        | "deadlineMs"
        | "durationSec"
        | "openedAtMs"
        | "revealedAtMs"
      >[]
    | undefined
    | null,
  questionKey: string
): Pick<
  QuestionStateDoc,
  | "questionKey"
  | "status"
  | "deadlineMs"
  | "durationSec"
  | "openedAtMs"
  | "revealedAtMs"
> | null {
  if (!states) return null
  for (const s of states) {
    if (s.questionKey === questionKey) return s
  }
  return null
}

export function myQuestionAnswer(
  subs:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey" | "optionIndex">[]
    | undefined
    | null,
  uid: string,
  questionKey: string
): number | null {
  if (!subs) return null
  for (const s of subs) {
    if (s.uid === uid && s.questionKey === questionKey) return s.optionIndex
  }
  return null
}

export function countQuestionAnswers(
  subs: Pick<QuestionSubmissionDoc, "uid" | "questionKey">[] | undefined | null,
  questionKey: string
): number {
  if (!subs) return 0
  const users = new Set<string>()
  for (const s of subs) {
    if (s.questionKey === questionKey) users.add(s.uid)
  }
  return users.size
}

export function aggregateQuestionCounts(
  subs:
    | Pick<QuestionSubmissionDoc, "questionKey" | "optionIndex">[]
    | undefined
    | null,
  questionKey: string,
  optionCount: number
): number[] {
  const counts = Array.from({ length: optionCount }, () => 0)
  if (!subs) return counts
  for (const s of subs) {
    if (s.questionKey !== questionKey) continue
    if (s.optionIndex >= 0 && s.optionIndex < optionCount)
      counts[s.optionIndex]++
  }
  return counts
}

// ---------------------------------------------------------------------------
// Memoized tally hooks (Phase 3: avoid O(votes) recompute on every render)
// ---------------------------------------------------------------------------

/** Memoized poll tally; stable ref while votes/key/count are unchanged. */
export function usePollTally(
  votes: Pick<PollVoteDoc, "pollKey" | "optionIndex">[] | undefined | null,
  pollKey: string,
  optionCount: number
): number[] {
  return useMemo(
    () => aggregatePollCounts(votes, pollKey, optionCount),
    [votes, pollKey, optionCount]
  )
}

/** Memoized question tally for revealed results. */
export function useQuestionTally(
  subs:
    | Pick<QuestionSubmissionDoc, "questionKey" | "optionIndex">[]
    | undefined
    | null,
  questionKey: string,
  optionCount: number
): number[] {
  return useMemo(
    () => aggregateQuestionCounts(subs, questionKey, optionCount),
    [subs, questionKey, optionCount]
  )
}

/**
 * Option counts and answered count for one question. Uses live answer rows
 * when this question's answers are subscribed (presenters only subscribe
 * to one question), else the counts saved when it was revealed.
 */
export function useQuestionAnswerTally(
  subs:
    | Pick<QuestionSubmissionDoc, "uid" | "questionKey" | "optionIndex">[]
    | undefined
    | null,
  results: QuestionResultDoc[] | undefined | null,
  questionKey: string,
  optionCount: number
): { counts: number[]; answeredCount: number } {
  return useMemo(() => {
    const answeredCount = countQuestionAnswers(subs, questionKey)
    const result =
      answeredCount === 0 && questionKey
        ? results?.find((row) => row.questionKey === questionKey)
        : undefined
    if (!result) {
      return {
        counts: aggregateQuestionCounts(subs, questionKey, optionCount),
        answeredCount,
      }
    }
    return {
      counts: Array.from(
        { length: optionCount },
        (_, i) => result.counts[i] ?? 0
      ),
      answeredCount: result.answeredCount,
    }
  }, [subs, results, questionKey, optionCount])
}

/** Memoized lookup of the current user's vote for a poll. */
export function useMyPollVote(
  votes:
    Pick<PollVoteDoc, "uid" | "pollKey" | "optionIndex">[] | undefined | null,
  uid: string,
  pollKey: string
): number | null {
  return useMemo(() => myPollVote(votes, uid, pollKey), [votes, uid, pollKey])
}

// ---------------------------------------------------------------------------
// Individual leaderboard (playPoints desc, name asc tiebreak)
// ---------------------------------------------------------------------------

export type IndividualLeaderboardRow = {
  uid: string
  name: string
  playPoints: number
}

/**
 * Sort players by playPoints (desc), name (asc) as tiebreak, then uid for
 * stability. Pure — safe for vitest.
 */
export function computeIndividualLeaderboard(
  players: Pick<PlayerDoc, "uid" | "name" | "playPoints">[] | undefined | null
): IndividualLeaderboardRow[] {
  if (!players || players.length === 0) return []
  const rows: IndividualLeaderboardRow[] = players.map((p) => ({
    uid: p.uid,
    name: p.name || "Player",
    playPoints: p.playPoints ?? 0,
  }))
  rows.sort((a, b) => {
    if (b.playPoints !== a.playPoints) return b.playPoints - a.playPoints
    return a.name.localeCompare(b.name) || a.uid.localeCompare(b.uid)
  })
  return rows
}

/** Memoized individual leaderboard; stable ref while players are unchanged. */
export function useIndividualLeaderboard(
  players: Pick<PlayerDoc, "uid" | "name" | "playPoints">[] | undefined | null
): IndividualLeaderboardRow[] {
  return useMemo(() => computeIndividualLeaderboard(players), [players])
}

// ---------------------------------------------------------------------------
// Presenter pacing: deadline extension
// ---------------------------------------------------------------------------

