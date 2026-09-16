import {
  collection,
  doc,
  limit,
  query,
  where,
  type CollectionReference,
  type DocumentReference,
  type Firestore,
  type Query,
} from "firebase/firestore"

export function userDocRef(db: Firestore, uid: string) {
  return doc(db, "users", uid)
}

export function decksCollectionRef(db: Firestore, uid: string) {
  return collection(db, "users", uid, "decks")
}

export function deckDocRef(db: Firestore, uid: string, deckId: string) {
  return doc(db, "users", uid, "decks", deckId)
}

export function liveSessionRef(db: Firestore, sessionId: string) {
  return doc(db, "liveSessions", sessionId)
}

export function playersRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "players")
}

export function playerDocRef(db: Firestore, sessionId: string, uid: string) {
  return doc(db, "liveSessions", sessionId, "players", uid)
}

export function pollVotesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "pollVotes")
}

export function questionStatesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "questionStates")
}

export function questionStateDocRef(
  db: Firestore,
  sessionId: string,
  questionKey: string,
) {
  return doc(db, "liveSessions", sessionId, "questionStates", questionKey)
}

export function questionSubmissionsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "questionSubmissions")
}

export function teamsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "teams")
}

export function teamDocRef(db: Firestore, sessionId: string, teamId: string) {
  return doc(db, "liveSessions", sessionId, "teams", teamId)
}

export function teamPowerupsRef(
  db: Firestore,
  sessionId: string,
  teamId: string,
) {
  return collection(db, "liveSessions", sessionId, "teams", teamId, "powerups")
}

export function powerupRequestsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "powerupRequests")
}

export function powerupRequestDocRef(
  db: Firestore,
  sessionId: string,
  requestId: string,
) {
  return doc(db, "liveSessions", sessionId, "powerupRequests", requestId)
}

export function questionResultsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "questionResults")
}

export function questionResultDocRef(
  db: Firestore,
  sessionId: string,
  questionKey: string,
) {
  return doc(db, "liveSessions", sessionId, "questionResults", questionKey)
}

export function teamPrepRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "teamPrep")
}

export function teamPrepDocRef(
  db: Firestore,
  sessionId: string,
  teamId: string,
) {
  return doc(db, "liveSessions", sessionId, "teamPrep", teamId)
}

export function powerupSelectionsRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "powerupSelections")
}

export function powerupSelectionDocRef(
  db: Firestore,
  sessionId: string,
  pickerUid: string,
) {
  return doc(db, "liveSessions", sessionId, "powerupSelections", pickerUid)
}

export function roundSummariesRef(db: Firestore, sessionId: string) {
  return collection(db, "liveSessions", sessionId, "roundSummaries")
}

// ---------------------------------------------------------------------------
// Phase 3: constrained queries for large live events (100+ concurrent users).
// Collection refs stay unbounded for backwards compat; query helpers below
// bound listener cost. `where` filters are opt-in so presenter tallies that
// span slides keep working when no active key is passed.
// ---------------------------------------------------------------------------

export const LIVE_QUERY_LIMITS = {
  players: 500,
  pollVotes: 1000,
  questionSubmissions: 1000,
  small: 100,
} as const

export function playersQuery(
  db: Firestore,
  sessionId: string,
  limitN = LIVE_QUERY_LIMITS.players,
): Query {
  return query(playersRef(db, sessionId), limit(limitN))
}

export function pollVotesQuery(
  db: Firestore,
  sessionId: string,
  opts?: { pollKey?: string | null; limitN?: number },
): Query {
  const base = pollVotesRef(db, sessionId)
  const limitN = opts?.limitN ?? LIVE_QUERY_LIMITS.pollVotes
  if (opts?.pollKey) {
    return query(base, where("pollKey", "==", opts.pollKey), limit(limitN))
  }
  return query(base, limit(limitN))
}

export function questionSubmissionsQuery(
  db: Firestore,
  sessionId: string,
  opts?: { questionKey?: string | null; limitN?: number; uid?: string | null },
): Query {
  const base = questionSubmissionsRef(db, sessionId)
  const limitN = opts?.limitN ?? LIVE_QUERY_LIMITS.questionSubmissions
  // Non-presenters may only read their own answer docs (rules enforce
  // resource.data.uid == caller), so owner-scoped queries are required.
  if (opts?.uid) {
    if (opts?.questionKey) {
      return query(
        base,
        where("uid", "==", opts.uid),
        where("questionKey", "==", opts.questionKey),
        limit(limitN),
      )
    }
    return query(base, where("uid", "==", opts.uid), limit(limitN))
  }
  if (opts?.questionKey) {
    return query(
      base,
      where("questionKey", "==", opts.questionKey),
      limit(limitN),
    )
  }
  return query(base, limit(limitN))
}

export function powerupRequestsQuery(db: Firestore, sessionId: string): Query {
  return query(powerupRequestsRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function myPowerupRequestsQuery(
  db: Firestore,
  sessionId: string,
  uid: string,
): Query {
  return query(
    powerupRequestsRef(db, sessionId),
    where("uid", "==", uid),
    limit(LIVE_QUERY_LIMITS.small),
  )
}

export function questionResultsQuery(db: Firestore, sessionId: string): Query {
  return query(questionResultsRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function questionStatesQuery(db: Firestore, sessionId: string): Query {
  return query(questionStatesRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function teamsQuery(db: Firestore, sessionId: string): Query {
  return query(teamsRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function teamPrepQuery(db: Firestore, sessionId: string): Query {
  return query(teamPrepRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function powerupSelectionsQuery(
  db: Firestore,
  sessionId: string,
): Query {
  return query(
    powerupSelectionsRef(db, sessionId),
    limit(LIVE_QUERY_LIMITS.small),
  )
}

export function roundSummariesQuery(
  db: Firestore,
  sessionId: string,
): Query {
  return query(roundSummariesRef(db, sessionId), limit(LIVE_QUERY_LIMITS.small))
}

export function joinCodeDocRef(db: Firestore, code: string) {
  return doc(db, "joinCodes", code.toUpperCase())
}

export type { CollectionReference, DocumentReference }
