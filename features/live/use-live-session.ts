"use client"

import { useCallback, useMemo } from "react"
import { useQueries, useQuery } from "convex/react"
import type { FunctionReturnType } from "convex/server"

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

/**
 * Subscribe to a live session. The deck markdown comes from its own query
 * so slide changes don't re-send the whole deck.
 */
export function useLiveSession(sessionId: string | null | undefined) {
  const args = sessionId
    ? { sessionId: sessionId as Id<"liveSessions"> }
    : ("skip" as const)
  const state = useQuery(api.liveSessions.getState, args)
  const markdown = useQuery(api.liveSessions.getMarkdown, args)
  const doc = useMemo(() => {
    if (state === undefined || markdown === undefined) return undefined
    if (state === null) return null
    return { ...state, markdown: markdown ?? "" }
  }, [state, markdown])
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>) =>
      row ? mapLiveSessionDoc(row._id, row) : null,
    []
  )
  return useMappedQuery(doc, map, null as LiveSessionDoc | null, !!sessionId)
}

export type LiveSessionRef = { id: string; joinCode: string | null }

/** The presenter's live session id + join code for a deck (durable attach). */
export function useLiveSessionForDeck(
  _presenterId: string | null | undefined,
  deckId: string | null | undefined
) {
  const doc = useQuery(
    api.liveSessions.getForDeck,
    deckId ? { deckId } : "skip"
  )
  const map = useCallback(
    (row: Exclude<typeof doc, undefined>): LiveSessionRef | null =>
      row
        ? {
            id: row._id,
            joinCode:
              typeof row.joinCode === "string" && row.joinCode.length > 0
                ? row.joinCode
                : null,
          }
        : null,
    []
  )
  return useMappedQuery(doc, map, null as LiveSessionRef | null, !!deckId)
}

export type LiveSessionCollectionsOpts = {
  /** When set, poll votes are filtered server-side to this poll. */
  activePollKey?: string | null
  /**
   * Skip the poll-vote subscription (audience off a poll slide). Without a
   * key the server returns every vote in the session.
   */
  skipPollVotes?: boolean
  /** When set, submissions are filtered server-side to this question. */
  activeQuestionKey?: string | null
  /**
   * Skip the submissions subscription (presenter off a question slide).
   * Without a key the presenter would get every answer in the session.
   */
  skipSubmissions?: boolean
  /**
   * Only the viewer's own answers (students). The server then skips the
   * session read, so slide changes don't re-run the query for everyone.
   */
  mineOnly?: boolean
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

  // Students only need their own row; the leaderboard loads the class when
  // it is opened (`useSessionPlayers`).
  const mineOnly = opts?.mineOnly === true
  const allPlayerRows = useQuery(api.players.list, id && !mineOnly ? id : "skip")
  const myPlayerRow = useQuery(api.players.me, id && mineOnly ? id : "skip")
  const myPlayerRows = useMemo(
    () =>
      myPlayerRow === undefined ? undefined : myPlayerRow ? [myPlayerRow] : [],
    [myPlayerRow]
  )
  const playersRows = mineOnly ? myPlayerRows : allPlayerRows
  const votesEnabled = id !== null && opts?.skipPollVotes !== true
  const voteRows = useQuery(
    api.polls.listVotes,
    id && votesEnabled ? { ...id, pollKey: activePollKey } : "skip"
  )
  const stateRows = useQuery(api.questions.listStates, id ?? "skip")
  const submissionsEnabled = id !== null && opts?.skipSubmissions !== true
  const submissionRows = useQuery(
    api.questions.listSubmissions,
    id && submissionsEnabled
      ? {
          ...id,
          questionKey: activeQuestionKey,
          ...(opts?.mineOnly ? { mine: true } : {}),
        }
      : "skip"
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
    votesEnabled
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
    submissionsEnabled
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
 * Every player in the session. Students mount this only while their
 * leaderboard is open.
 */
export function useSessionPlayers(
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

export type ActiveJoinSession = NonNullable<
  FunctionReturnType<typeof api.players.myActiveSession>
>

// Module-level so `useQueries` sees the same object every render. A fresh
// literal changes its subscription each render, which setStates during render
// and loops until React throws "Too many re-renders".
const ACTIVE_SESSION_QUERIES = {
  active: { query: api.players.myActiveSession, args: {} },
}
const NO_QUERIES = {}

/**
 * The live session this student is still a player in, for rejoining after
 * a reload. `undefined` while loading. A failed lookup reads as `null` so
 * /student falls back to code entry instead of crashing.
 */
export function useMyActiveJoinSession(
  enabled: boolean
): ActiveJoinSession | null | undefined {
  const results = useQueries(
    enabled ? ACTIVE_SESSION_QUERIES : NO_QUERIES
  )
  if (!enabled) return null
  const value: unknown = results.active
  if (value === undefined) return undefined
  if (value instanceof Error || value == null) return null
  return value as ActiveJoinSession
}
