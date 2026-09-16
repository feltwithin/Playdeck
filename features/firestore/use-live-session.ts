"use client"

import { useMemo } from "react"

import { getFirebaseDb } from "@/features/firestore/firebase-app"
import { useFirestoreCollection, useFirestoreDoc } from "@/features/firestore/hooks"
import { useEffect, useRef } from "react"
import type { Firestore } from "firebase/firestore"

import {
  fulfillPendingPowerupRequests,
  mapBattleRoundSummaryDoc,
  mapLiveSessionDoc,
  mapPlayerDoc,
  mapPollVoteDoc,
  mapPowerupDoc,
  mapPowerupRequestDoc,
  mapPowerupSelectionDoc,
  mapQuestionResultDoc,
  mapQuestionStateDoc,
  mapQuestionSubmissionDoc,
  mapTeamDoc,
  mapTeamPrepDoc,
} from "@/features/firestore/live-session-mutations"
import {
  liveSessionRef,
  myPowerupRequestsQuery,
  playersQuery,
  pollVotesQuery,
  powerupRequestsQuery,
  powerupSelectionsQuery,
  questionResultsQuery,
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
  /**
   * Non-presenter viewers may only read their own answer docs and their own
   * powerup requests (rules deny unfiltered lists). Pass the viewer's uid
   * with viewerIsPresenter: false to scope those two subscriptions.
   * Presenters (default) keep full tallies.
   */
  viewerUid?: string | null
  viewerIsPresenter?: boolean
}

export function useLiveSessionCollections(
  sessionId: string | null | undefined,
  opts?: LiveSessionCollectionsOpts,
) {
  const db = getFirebaseDb()
  const activePollKey = opts?.activePollKey ?? null
  const activeQuestionKey = opts?.activeQuestionKey ?? null
  const viewerUid = opts?.viewerUid ?? null
  const viewerIsPresenter = opts?.viewerIsPresenter ?? true
  const refs = useMemo(() => {
    if (!db || !sessionId) return null
    const submissions = !viewerIsPresenter
      ? viewerUid
        ? questionSubmissionsQuery(db, sessionId, {
            questionKey: activeQuestionKey,
            uid: viewerUid,
          })
        : null
      : questionSubmissionsQuery(db, sessionId, {
          questionKey: activeQuestionKey,
        })
    const requests =
      !viewerIsPresenter && viewerUid
        ? myPowerupRequestsQuery(db, sessionId, viewerUid)
        : !viewerIsPresenter
          ? null
          : powerupRequestsQuery(db, sessionId)
    return {
      players: playersQuery(db, sessionId),
      pollVotes: pollVotesQuery(db, sessionId, {
        pollKey: activePollKey,
      }),
      questionStates: questionStatesQuery(db, sessionId),
      questionSubmissions: submissions,
      questionResults: questionResultsQuery(db, sessionId),
      powerupRequests: requests,
      teams: teamsQuery(db, sessionId),
      teamPrep: teamPrepQuery(db, sessionId),
      powerupSelections: powerupSelectionsQuery(db, sessionId),
      roundSummaries: roundSummariesQuery(db, sessionId),
    }
  }, [db, sessionId, activePollKey, activeQuestionKey, viewerUid, viewerIsPresenter])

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
  const questionResults = useFirestoreCollection(
    refs?.questionResults ?? null,
    (id, data) => mapQuestionResultDoc(id, data as Record<string, unknown>),
  )
  const powerupRequests = useFirestoreCollection(
    refs?.powerupRequests ?? null,
    (id, data) => mapPowerupRequestDoc(id, data as Record<string, unknown>),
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

  return { players, pollVotes, questionStates, questionSubmissions, questionResults, powerupRequests, teams, teamPrep, powerupSelections, roundSummaries }
}

/**
 * Presenter-side auto-fulfillment for powerup purchase requests. While the
 * store is open, the presenter's client settles each pending order in its
 * own debit+mint transaction (see fulfillPowerupRequest). Best-effort and
 * idempotent: already-handled orders are skipped, failures stay pending
 * for the next pass.
 */
export function usePowerupRequestFulfillment(
  db: Firestore | null,
  sessionId: string | null | undefined,
  actorUid: string | null | undefined,
  enabled: boolean,
) {
  const inFlightRef = useRef(false)
  const argsRef = useRef({ db, sessionId, actorUid, enabled })
  useEffect(() => {
    argsRef.current = { db, sessionId, actorUid, enabled }
  }, [db, sessionId, actorUid, enabled])

  const requests = useFirestoreCollection(
    db && sessionId && enabled && actorUid
      ? powerupRequestsQuery(db, sessionId)
      : null,
    (id, data) => mapPowerupRequestDoc(id, data as Record<string, unknown>),
  )

  useEffect(() => {
    const { db: d, sessionId: sid, actorUid: auid, enabled: en } = argsRef.current
    if (!d || !sid || !auid || !en) return
    if (requests.loading || requests.error) return
    if (!requests.data.some((r) => r.status === "pending")) return
    if (inFlightRef.current) return
    inFlightRef.current = true
    void fulfillPendingPowerupRequests(d, sid, auid).finally(() => {
      inFlightRef.current = false
    })
  }, [requests.loading, requests.error, requests.data])

  return requests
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
