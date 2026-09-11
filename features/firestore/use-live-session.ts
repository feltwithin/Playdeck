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
  playersRef,
  pollVotesRef,
  powerupSelectionsRef,
  questionStatesRef,
  questionSubmissionsRef,
  roundSummariesRef,
  teamPowerupsRef,
  teamPrepRef,
  teamsRef,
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

export function useLiveSessionCollections(sessionId: string | null | undefined) {
  const db = getFirebaseDb()
  const refs = useMemo(() => {
    if (!db || !sessionId) return null
    return {
      players: playersRef(db, sessionId),
      pollVotes: pollVotesRef(db, sessionId),
      questionStates: questionStatesRef(db, sessionId),
      questionSubmissions: questionSubmissionsRef(db, sessionId),
      teams: teamsRef(db, sessionId),
      teamPrep: teamPrepRef(db, sessionId),
      powerupSelections: powerupSelectionsRef(db, sessionId),
      roundSummaries: roundSummariesRef(db, sessionId),
    }
  }, [db, sessionId])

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
