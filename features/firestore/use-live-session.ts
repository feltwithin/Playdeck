"use client"

import { useMemo } from "react"

import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useFirestoreCollection, useFirestoreDoc } from "@/features/firestore/hooks"
import {
  mapBattleRoundSummaryDoc,
  mapLiveSessionDoc,
  mapPlayerDoc,
  mapPollVoteDoc,
  mapPowerupDoc,
  mapPowerupSelectionDoc,
  mapQuestionStateDoc,
  mapQuestionSubmissionDoc,
  mapTeamDoc,
  mapTeamPrepDoc,
} from "@/features/firestore/live-session-mutations"
import {
  liveSessionRef,
  playersQuery,
  pollVotesQuery,
  powerupSelectionsQuery,
  questionStatesQuery,
  questionSubmissionsQuery,
  roundSummariesQuery,
  teamPowerupsRef,
  teamPrepQuery,
  teamsQuery,
} from "@/features/firestore/refs"

export function useLiveSession(sessionId: string | null | undefined) {
  const db = getFirebaseDb()
  const ref = useMemo(
    () => (db && sessionId ? liveSessionRef(db, sessionId) : null),
    [db, sessionId],
  )
  return useFirestoreDoc(ref, (id, data) =>
    mapLiveSessionDoc(id, data as Record<string, unknown>),
  )
}

export type LiveSessionCollectionsOpts = {
  /** When set, poll votes are filtered server-side to this poll. Omit for full tally (presenter/grid). */
  activePollKey?: string | null
  /** When set, submissions are filtered server-side to this question. Omit for full tally. */
  activeQuestionKey?: string | null
}

export function useLiveSessionCollections(
  sessionId: string | null | undefined,
  opts?: LiveSessionCollectionsOpts,
) {
  const db = getFirebaseDb()
  const activePollKey = opts?.activePollKey ?? null
  const activeQuestionKey = opts?.activeQuestionKey ?? null
  const refs = useMemo(() => {
    if (!db || !sessionId) return null
    return {
      players: playersQuery(db, sessionId),
      pollVotes: pollVotesQuery(db, sessionId, {
        pollKey: activePollKey,
      }),
      questionStates: questionStatesQuery(db, sessionId),
      questionSubmissions: questionSubmissionsQuery(db, sessionId, {
        questionKey: activeQuestionKey,
      }),
      teams: teamsQuery(db, sessionId),
      teamPrep: teamPrepQuery(db, sessionId),
      powerupSelections: powerupSelectionsQuery(db, sessionId),
      roundSummaries: roundSummariesQuery(db, sessionId),
    }
  }, [db, sessionId, activePollKey, activeQuestionKey])

  const players = useFirestoreCollection(refs?.players ?? null, (id, data) =>
    mapPlayerDoc(id, data as Record<string, unknown>),
  )
  const pollVotes = useFirestoreCollection(refs?.pollVotes ?? null, (id, data) =>
    mapPollVoteDoc(id, data as Record<string, unknown>),
  )
  const questionStates = useFirestoreCollection(refs?.questionStates ?? null, (id, data) =>
    mapQuestionStateDoc(id, data as Record<string, unknown>),
  )
  const questionSubmissions = useFirestoreCollection(
    refs?.questionSubmissions ?? null,
    (id, data) => mapQuestionSubmissionDoc(id, data as Record<string, unknown>),
  )
  const teams = useFirestoreCollection(refs?.teams ?? null, (id, data) =>
    mapTeamDoc(id, data as Record<string, unknown>),
  )
  const teamPrep = useFirestoreCollection(refs?.teamPrep ?? null, (id, data) =>
    mapTeamPrepDoc(id, data as Record<string, unknown>),
  )
  const powerupSelections = useFirestoreCollection(
    refs?.powerupSelections ?? null,
    (id, data) => mapPowerupSelectionDoc(id, data as Record<string, unknown>),
  )
  const roundSummaries = useFirestoreCollection(
    refs?.roundSummaries ?? null,
    (id, data) => mapBattleRoundSummaryDoc(id, data as Record<string, unknown>),
  )

  return { players, pollVotes, questionStates, questionSubmissions, teams, teamPrep, powerupSelections, roundSummaries }
}

/**
 * Lightweight pre-join subscription: only players (for username-taken check).
 * Use on the code/name entry steps so we don't open the other 7 collection
 * listeners twice (see app/join/page.tsx double-sub fix).
 */
export function useJoinSessionPlayers(
  sessionId: string | null | undefined,
) {
  const db = getFirebaseDb()
  const ref = useMemo(() => {
    if (!db || !sessionId) return null
    return playersQuery(db, sessionId)
  }, [db, sessionId])
  return useFirestoreCollection(ref, (id, data) =>
    mapPlayerDoc(id, data as Record<string, unknown>),
  )
}

export function useTeamPowerups(
  sessionId: string | null | undefined,
  teamId: string | null | undefined,
) {
  const db = getFirebaseDb()
  const ref = useMemo(() => {
    if (!db || !sessionId || !teamId) return null
    return teamPowerupsRef(db, sessionId, teamId)
  }, [db, sessionId, teamId])
  return useFirestoreCollection(ref, (id, data) =>
    mapPowerupDoc(id, data as Record<string, unknown>),
  )
}
