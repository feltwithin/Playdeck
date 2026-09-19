import { schema as s, type RowRefValue } from "jazz-tools"

import { app } from "./schema.js"

/**
 * Row-level permissions for PlayDeck (Jazz v2).
 *
 * Access model:
 * - Decks are presenter-private (`ownerId` = Jazz account).
 * - Sessions are world-readable (IDs + join codes are unguessable
 *   capabilities) but only the presenter (`presenterId`) writes them.
 * - Players/votes/submissions are world-readable (live tallies + attendance)
 *   but a guest may only write rows whose `uid` is their own account — except
 *   for presenter-owned moderation paths (kick, restart, fulfill, resolve).
 * - `joinCodes` are world-readable (the code IS the capability); only the
 *   owning presenter allocates/rotates them.
 *
 * Closed-policy rule: once a table declares any policy, every omitted
 * operation is denied — so all four ops are declared per table below.
 * Numeric guards (e.g. +10 participation for poll votes /
 * question answers and +20 correct-answer bonus, list shapes) are enforced
 * in TypeScript mutations inside exclusive transactions, not here.
 */
export default s.definePermissions(app, ({ policy, anyOf, session }) => {
  const account = session.user.account

  // Row belongs to a session presented by the caller.
  const presentedByCaller = (sessionId: RowRefValue) =>
    policy.liveSessions.exists.where({
      id: sessionId,
      presenterId: account,
    })

  // --- Decks: owner-only -------------------------------------------------
  policy.decks.allowRead.where({ ownerId: account })
  policy.decks.allowInsert.where({ ownerId: account })
  policy.decks.allowUpdate.whereOld({ ownerId: account }).whereNew({
    ownerId: account,
  })
  policy.decks.allowDelete.where({ ownerId: account })

  // --- Sessions: public read, presenter write -----------------------------
  policy.liveSessions.allowRead.always()
  policy.liveSessions.allowInsert.where({ presenterId: account })
  policy.liveSessions.allowUpdate
    .whereOld({ presenterId: account })
    .whereNew({ presenterId: account })
  policy.liveSessions.allowDelete.where({ presenterId: account })

  // --- Players: public read; self-join; self or presenter writes ----------
  policy.players.allowRead.always()
  policy.players.allowInsert.where({ uid: account })
  policy.players.allowUpdate.where((row) =>
    anyOf([{ uid: account }, presentedByCaller(row.sessionId)]),
  )
  policy.players.allowDelete.where((row) =>
    anyOf([{ uid: account }, presentedByCaller(row.sessionId)]),
  )

  // --- Poll votes: public read; own votes only. Re-votes update the ------
  // --- existing row in place (delete+insert in one transaction conflicts ---
  // --- under concurrency); ownership is pinned on both sides. ---------------
  policy.pollVotes.allowRead.always()
  policy.pollVotes.allowInsert.where({ uid: account })
  policy.pollVotes.allowUpdate
    .whereOld({ uid: account })
    .whereNew({ uid: account })
  policy.pollVotes.allowDelete.where((row) =>
    anyOf([{ uid: account }, presentedByCaller(row.sessionId)]),
  )

  // --- Question states: public read; presenter writes; audience may only ---
  // --- flip open -> revealed (deadline expiry fallback path). ---------------
  policy.questionStates.allowRead.always()
  policy.questionStates.allowInsert.where((row) =>
    presentedByCaller(row.sessionId),
  )
  policy.questionStates.allowUpdate
    .whereOld((row) =>
      anyOf([presentedByCaller(row.sessionId), { status: "open" }]),
    )
    .whereNew((row) =>
      anyOf([presentedByCaller(row.sessionId), { status: "revealed" }]),
    )
  policy.questionStates.allowDelete.where((row) =>
    presentedByCaller(row.sessionId),
  )

  // --- Submissions: presenter sees all; guests see only their own ---------
  policy.questionSubmissions.allowRead.where((row) =>
    anyOf([{ uid: account }, presentedByCaller(row.sessionId)]),
  )
  policy.questionSubmissions.allowInsert.where({ uid: account })
  policy.questionSubmissions.allowUpdate.never()
  policy.questionSubmissions.allowDelete.where((row) =>
    presentedByCaller(row.sessionId),
  )

  // --- Results: public read, presenter write -------------
  policy.questionResults.allowRead.always()
  policy.questionResults.allowInsert.where((row) =>
    presentedByCaller(row.sessionId),
  )
  policy.questionResults.allowUpdate.where((row) =>
    presentedByCaller(row.sessionId),
  )
  policy.questionResults.allowDelete.where((row) =>
    presentedByCaller(row.sessionId),
  )

  // --- Join codes: public read (capability); owning presenter manages -------
  policy.joinCodes.allowRead.always()
  policy.joinCodes.allowInsert.where({ presenterId: account })
  policy.joinCodes.allowUpdate
    .whereOld({ presenterId: account })
    .whereNew({ presenterId: account })
  policy.joinCodes.allowDelete.where({ presenterId: account })
})
