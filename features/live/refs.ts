import { app } from "@/schema"

/**
 * Jazz query builders (replaces Jazz collection/doc refs + queries).
 *
 * Tables are flat and keyed by `sessionId`; one-per-user rows (players,
 * votes, submissions, selections) are found with `.where({ sessionId, uid })`
 * instead of deterministic document IDs. Mutations enforce those invariants
 * inside `db.exclusiveTransaction`.
 */

// ---------------------------------------------------------------------------
// Listener budgets for large live events (100+ concurrent users)
// ---------------------------------------------------------------------------

export const LIVE_QUERY_LIMITS = {
  players: 500,
  pollVotes: 1000,
  questionSubmissions: 1000,
  small: 100,
} as const

// ---------------------------------------------------------------------------
// Decks (presenter-private)
// ---------------------------------------------------------------------------

export function decksByOwner(ownerId: string) {
  return app.decks.where({ ownerId }).orderBy("updatedAt", "desc")
}

export function deckById(id: string) {
  return app.decks.where({ id }).limit(1)
}

// ---------------------------------------------------------------------------
// Sessions
// ---------------------------------------------------------------------------

export function liveSessionById(id: string) {
  return app.liveSessions.where({ id }).limit(1)
}

/** At most one live session per presenter+deck (enforced by goLive). */
export function liveSessionByPresenterDeck(
  presenterId: string,
  deckId: string
) {
  return app.liveSessions
    .where({ presenterId, deckId, status: "live" })
    .limit(1)
}

/** Public lookup: short human code -> live session. */
export function liveSessionByJoinCode(code: string) {
  return app.liveSessions
    .where({ joinCode: code.toUpperCase(), status: "live" })
    .limit(1)
}

// ---------------------------------------------------------------------------
// Players
// ---------------------------------------------------------------------------

export function playersBySession(
  sessionId: string,
  limitN = LIVE_QUERY_LIMITS.players
) {
  return app.players.where({ sessionId }).limit(limitN)
}

export function playerBySessionUid(sessionId: string, uid: string) {
  return app.players.where({ sessionId, uid }).limit(1)
}

// ---------------------------------------------------------------------------
// Poll votes
// ---------------------------------------------------------------------------

export function pollVotesBySession(
  sessionId: string,
  opts?: { pollKey?: string | null; limitN?: number }
) {
  const limitN = opts?.limitN ?? LIVE_QUERY_LIMITS.pollVotes
  if (opts?.pollKey) {
    return app.pollVotes
      .where({ sessionId, pollKey: opts.pollKey })
      .limit(limitN)
  }
  return app.pollVotes.where({ sessionId }).limit(limitN)
}

export function pollVoteByVoter(
  sessionId: string,
  uid: string,
  pollKey: string
) {
  return app.pollVotes.where({ sessionId, uid, pollKey }).limit(1)
}

// ---------------------------------------------------------------------------
// Questions
// ---------------------------------------------------------------------------

export function questionStatesBySession(sessionId: string) {
  return app.questionStates.where({ sessionId }).limit(LIVE_QUERY_LIMITS.small)
}

export function questionStateByKey(sessionId: string, questionKey: string) {
  return app.questionStates.where({ sessionId, questionKey }).limit(1)
}

export function submissionsBySession(
  sessionId: string,
  opts?: { questionKey?: string | null; limitN?: number; uid?: string | null }
) {
  const limitN = opts?.limitN ?? LIVE_QUERY_LIMITS.questionSubmissions
  // Non-presenters may only read their own answer rows (permissions enforce
  // owner-or-presenter), so owner-scoped queries are required.
  if (opts?.uid) {
    if (opts?.questionKey) {
      return app.questionSubmissions
        .where({ sessionId, uid: opts.uid, questionKey: opts.questionKey })
        .limit(limitN)
    }
    return app.questionSubmissions
      .where({ sessionId, uid: opts.uid })
      .limit(limitN)
  }
  if (opts?.questionKey) {
    return app.questionSubmissions
      .where({ sessionId, questionKey: opts.questionKey })
      .limit(limitN)
  }
  return app.questionSubmissions.where({ sessionId }).limit(limitN)
}

export function submissionByVoter(
  sessionId: string,
  uid: string,
  questionKey: string
) {
  return app.questionSubmissions.where({ sessionId, uid, questionKey }).limit(1)
}

export function resultsBySession(sessionId: string) {
  return app.questionResults.where({ sessionId }).limit(LIVE_QUERY_LIMITS.small)
}

export function resultByKey(sessionId: string, questionKey: string) {
  return app.questionResults.where({ sessionId, questionKey }).limit(1)
}

// ---------------------------------------------------------------------------
// TakeAway classes
// ---------------------------------------------------------------------------

export function classesByOwner(ownerId: string) {
  return app.classes.where({ ownerId }).orderBy("updatedAt", "desc")
}

export function classById(id: string) {
  return app.classes.where({ id }).limit(1)
}

/** Public lookup: short human code -> class. */
export function classByJoinCode(code: string) {
  return app.classes.where({ joinCode: code }).limit(1)
}

export function membersByClass(classId: string, limitN = 500) {
  return app.classMembers.where({ classId }).limit(limitN)
}

export function memberByClassUid(classId: string, uid: string) {
  return app.classMembers.where({ classId, uid }).limit(1)
}

export function membershipsByUid(uid: string, limitN = 100) {
  return app.classMembers.where({ uid }).limit(limitN)
}

export function takeawaysByClass(classId: string) {
  return app.takeaways.where({ classId }).orderBy("updatedAt", "desc")
}

export function takeawayById(id: string) {
  return app.takeaways.where({ id }).limit(1)
}
