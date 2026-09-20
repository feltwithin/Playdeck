"use client"

import { useCallback } from "react"
import { useQuery } from "convex/react"

import { api } from "@/convex/_generated/api"
import type { Id } from "@/convex/_generated/dataModel"
import {
  mapLiveSessionDoc,
  mapPlayerDoc,
  mapPollVoteDoc,
  mapQuestionResultDoc,
  mapQuestionStateDoc,
  mapQuestionSubmissionDoc,
} from "@/features/live/live-session-mutations"
import { EMPTY_ARRAY, useMappedQuery } from "@/features/live/query-state"
import type {
  LiveSessionDoc,
  PlayerDoc,
  PollVoteDoc,
  QuestionResultDoc,
  QuestionStateDoc,
  QuestionSubmissionDoc,
} from "@/features/live/types"

export function useLiveSession(sessionId: string | null | undefined) {
  const doc = useQuery(
    api.liveSessions.get,
    sessionId ? { sessionId: sessionId as Id<"liveSessions"> } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapLiveSessionDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as LiveSessionDoc | null, !!sessionId)
}

/** Subscribe to the presenter's live session for a deck (durable attach). */
export function useLiveSessionForDeck(
  _presenterId: string | null | undefined,
  deckId: string | null | undefined
) {
  const doc = useQuery(
    api.liveSessions.getForDeck,
    deckId ? { deckId } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapLiveSessionDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as LiveSessionDoc | null, !!deckId)
}

export type LiveSessionCollectionsOpts = {
  /** When set, poll votes are filtered server-side to this poll. */
  activePollKey?: string | null
  /** When set, submissions are filtered server-side to this question. */
  activeQuestionKey?: string | null
  /** @deprecated Server scopes submissions by the authenticated identity. */
  viewerUid?: string | null
  /** @deprecated Server derives presenter status from the identity. */
  viewerIsPresenter?: boolean
}

export function useLiveSessionCollections(
  sessionId: string | null | undefined,
  opts?: LiveSessionCollectionsOpts
) {
  const activePollKey = opts?.activePollKey ?? undefined
  const activeQuestionKey = opts?.activeQuestionKey ?? undefined
  const id = sessionId
    ? ({ sessionId: sessionId as Id<"liveSessions"> } as const)
    : null

  const playersRows = useQuery(api.players.list, id ?? "skip")
  const voteRows = useQuery(
    api.polls.listVotes,
    id ? { ...id, pollKey: activePollKey } : "skip"
  )
  const stateRows = useQuery(api.questions.listStates, id ?? "skip")
  const submissionRows = useQuery(
    api.questions.listSubmissions,
    id ? { ...id, questionKey: activeQuestionKey } : "skip"
  )
  const resultRows = useQuery(api.questions.listResults, id ?? "skip")

  const mapPlayers = useCallback(
    (rows: NonNullable<typeof playersRows>) =>
      rows.map((row) => mapPlayerDoc(row._id, row)),
    []
  )
  const mapVotes = useCallback(
    (rows: NonNullable<typeof voteRows>) =>
      rows.map((row) => mapPollVoteDoc(row._id, row)),
    []
  )
  const mapStates = useCallback(
    (rows: NonNullable<typeof stateRows>) =>
      rows.map((row) => mapQuestionStateDoc(row._id, row)),
    []
  )
  const mapSubmissions = useCallback(
    (rows: NonNullable<typeof submissionRows>) =>
      rows.map((row) => mapQuestionSubmissionDoc(row._id, row)),
    []
  )
  const mapResults = useCallback(
    (rows: NonNullable<typeof resultRows>) =>
      rows.map((row) => mapQuestionResultDoc(row._id, row)),
    []
  )

  const enabled = id !== null
  const players = useMappedQuery(
    playersRows,
    mapPlayers,
    EMPTY_ARRAY as PlayerDoc[],
    enabled
  )
  const pollVotes = useMappedQuery(
    voteRows,
    mapVotes,
    EMPTY_ARRAY as PollVoteDoc[],
    enabled
  )
  const questionStates = useMappedQuery(
    stateRows,
    mapStates,
    EMPTY_ARRAY as QuestionStateDoc[],
    enabled
  )
  const questionSubmissions = useMappedQuery(
    submissionRows,
    mapSubmissions,
    EMPTY_ARRAY as QuestionSubmissionDoc[],
    enabled
  )
  const questionResults = useMappedQuery(
    resultRows,
    mapResults,
    EMPTY_ARRAY as QuestionResultDoc[],
    enabled
  )

  return {
    players,
    pollVotes,
    questionStates,
    questionSubmissions,
    questionResults,
  }
}

/**
 * Lightweight pre-join subscription: only players (username-taken check).
 */
export function useJoinSessionPlayers(
  sessionId: string | null | undefined
) {
  const rows = useQuery(
    api.players.list,
    sessionId ? { sessionId: sessionId as Id<"liveSessions"> } : "skip"
  )
  const map = useCallback(
    (docs: NonNullable<typeof rows>) =>
      docs.map((row) => mapPlayerDoc(row._id, row)),
    []
  )
  return useMappedQuery(rows, map, EMPTY_ARRAY as PlayerDoc[], !!sessionId)
}
