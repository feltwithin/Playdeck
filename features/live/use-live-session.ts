"use client"

import { useMemo } from "react"

import { useJazzDb } from "@/features/live/jazz-provider"
import { useLiveCollection, useLiveDoc } from "@/features/live/hooks"

import {
  mapLiveSessionDoc,
  mapPlayerDoc,
  mapPollVoteDoc,
  mapQuestionResultDoc,
  mapQuestionStateDoc,
  mapQuestionSubmissionDoc,
} from "@/features/live/live-session-mutations"
import {
  liveSessionById,
  liveSessionByPresenterDeck,
  playersBySession,
  pollVotesBySession,
  resultsBySession,
  questionStatesBySession,
  submissionsBySession,
} from "@/features/live/refs"

export function useLiveSession(sessionId: string | null | undefined) {
  const db = useJazzDb()
  const q = useMemo(
    () => (db && sessionId ? liveSessionById(sessionId) : null),
    [db, sessionId],
  )
  return useLiveDoc(q, (row) => mapLiveSessionDoc(row.id, row))
}

/** Subscribe to the presenter's live session for a deck (durable attach). */
export function useLiveSessionForDeck(
  presenterId: string | null | undefined,
  deckId: string | null | undefined,
) {
  const db = useJazzDb()
  const q = useMemo(
    () =>
      db && presenterId && deckId
        ? liveSessionByPresenterDeck(presenterId, deckId)
        : null,
    [db, presenterId, deckId],
  )
  return useLiveDoc(q, (row) => mapLiveSessionDoc(row.id, row))
}

export type LiveSessionCollectionsOpts = {
  /** When set, poll votes are filtered server-side to this poll. Omit for full tally (presenter/grid). */
  activePollKey?: string | null
  /** When set, submissions are filtered server-side to this question. Omit for full tally. */
  activeQuestionKey?: string | null
  /**
   * Non-presenter viewers may only read their own answer rows (permissions
   * deny unfiltered lists). Pass the viewer's uid with viewerIsPresenter:
   * false to scope that subscription. Presenters (default) keep full tallies.
   */
  viewerUid?: string | null
  viewerIsPresenter?: boolean
}

export function useLiveSessionCollections(
  sessionId: string | null | undefined,
  opts?: LiveSessionCollectionsOpts,
) {
  const db = useJazzDb()
  const activePollKey = opts?.activePollKey ?? null
  const activeQuestionKey = opts?.activeQuestionKey ?? null
  const viewerUid = opts?.viewerUid ?? null
  const viewerIsPresenter = opts?.viewerIsPresenter ?? true
  const queries = useMemo(() => {
    if (!db || !sessionId) return null
    const submissions = !viewerIsPresenter
      ? viewerUid
        ? submissionsBySession(sessionId, {
            questionKey: activeQuestionKey,
            uid: viewerUid,
          })
        : null
      : submissionsBySession(sessionId, {
          questionKey: activeQuestionKey,
        })
    return {
      players: playersBySession(sessionId),
      pollVotes: pollVotesBySession(sessionId, {
        pollKey: activePollKey,
      }),
      questionStates: questionStatesBySession(sessionId),
      questionSubmissions: submissions,
      questionResults: resultsBySession(sessionId),
    }
  }, [db, sessionId, activePollKey, activeQuestionKey, viewerUid, viewerIsPresenter])

  const players = useLiveCollection(queries?.players ?? null, (row) =>
    mapPlayerDoc(row.id, row),
  )
  const pollVotes = useLiveCollection(queries?.pollVotes ?? null, (row) =>
    mapPollVoteDoc(row.id, row),
  )
  const questionStates = useLiveCollection(queries?.questionStates ?? null, (row) =>
    mapQuestionStateDoc(row.id, row),
  )
  const questionSubmissions = useLiveCollection(
    queries?.questionSubmissions ?? null,
    (row) => mapQuestionSubmissionDoc(row.id, row),
  )
  const questionResults = useLiveCollection(
    queries?.questionResults ?? null,
    (row) => mapQuestionResultDoc(row.id, row),
  )
  return { players, pollVotes, questionStates, questionSubmissions, questionResults }
}

/**
 * Lightweight pre-join subscription: only players (for username-taken check).
 * Use on the code/name entry steps so we don't open the other collection
 * listeners twice (see app/join/page.tsx double-sub fix).
 */
export function useJoinSessionPlayers(
  sessionId: string | null | undefined,
) {
  const db = useJazzDb()
  const q = useMemo(() => {
    if (!db || !sessionId) return null
    return playersBySession(sessionId)
  }, [db, sessionId])
  return useLiveCollection(q, (row) => mapPlayerDoc(row.id, row))
}
