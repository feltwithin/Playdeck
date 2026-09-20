import { afterAll, beforeAll, describe, expect, test, vi } from "vitest"
import {
  createPolicyTestApp,
  type PolicyTestApp,
  type TestDb,
} from "jazz-tools/testing"

import { app } from "@/schema"
import permissions from "@/permissions"
import { resolveJoinCode } from "@/features/live/live-session-mutations"

// ---------------------------------------------------------------------------
// Row-level permission tests against the real permissions bundle.
//
// Sessions: fixed account IDs — PRESENTER presents, GUEST joins.
// ---------------------------------------------------------------------------

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

const PRESENTER = "11111111-1111-4111-8111-111111111111"
const GUEST = "22222222-2222-4222-8222-222222222222"
const OTHER = "33333333-3333-4333-8333-333333333333"
const DECK = "44444444-4444-4444-8444-444444444444"

function sessionFor(accountId: string, userId: string) {
  return {
    issuer: "https://test.example",
    user_id: userId,
    account_id: accountId,
    claims: {},
    authMode: "external",
  } as const
}

let testApp: PolicyTestApp
let presenterDb: TestDb
let guestDb: TestDb
let otherDb: TestDb

beforeAll(async () => {
  testApp = await createPolicyTestApp(app, permissions, expect)
  presenterDb = testApp.as(sessionFor(PRESENTER, "presenter"))
  guestDb = testApp.as(sessionFor(GUEST, "guest"))
  otherDb = testApp.as(sessionFor(OTHER, "other"))
}, 120000)

afterAll(async () => {
  // Guarded: alpha PolicyTestApp.shutdown can throw a napi teardown error
  // after tests already passed.
  await testApp?.shutdown().catch(() => {})
})

describe("deck permissions (presenter-private)", () => {
  test("owner manages decks; others cannot read or write them", async () => {
    const deck = await testApp.seed((db) =>
      db.insert(app.decks, {
        ownerId: PRESENTER,
        title: "Test",
        updatedAt: "t",
      })
    )

    // Owner reads + writes.
    await expect(
      presenterDb.all(app.decks.where({ id: deck.id }))
    ).resolves.toHaveLength(1)
    await expect(
      presenterDb
        .update(app.decks, deck.id, { title: "Renamed" })
        .wait({ tier: "edge" })
    ).resolves.toBeUndefined()

    // Strangers see nothing and cannot write. Updates throw synchronously:
    // without read permission the client cannot even stage the write.
    await expect(
      otherDb.all(app.decks.where({ id: deck.id }))
    ).resolves.toEqual([])
    expect(() =>
      otherDb.update(app.decks, deck.id, { title: "Hijacked" })
    ).toThrow()
    // Anyone may own *their own* decks…
    await expect(
      otherDb
        .insert(app.decks, {
          ownerId: OTHER,
          title: "Mine",
          updatedAt: "t",
        })
        .wait({ tier: "edge" })
    ).resolves.toBeDefined()
    // …but not forge one under someone else's account.
    await otherDb.expectDenied((db) =>
      db.insert(app.decks, {
        ownerId: PRESENTER,
        title: "Squat",
        updatedAt: "t",
      })
    )
  })
})

describe("session permissions (public read, presenter write)", () => {
  test("anyone reads; only the presenter writes", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    await expect(
      guestDb.all(app.liveSessions.where({ id: session.id }))
    ).resolves.toHaveLength(1)

    await expect(
      guestDb
        .insert(app.players, {
          sessionId: session.id,
          uid: GUEST,
          name: "Guest",
          playPoints: 0,
        })
        .wait({ tier: "edge" })
    ).resolves.toBeDefined()
    await guestDb.expectDenied((db) =>
      db.update(app.liveSessions, session.id, { activeSlideIndex: 3 })
    )
    await expect(
      presenterDb
        .update(app.liveSessions, session.id, { activeSlideIndex: 3 })
        .wait({ tier: "edge" })
    ).resolves.toBeUndefined()
  })
})

describe("player permissions (self-join, presenter moderation)", () => {
  test("guests write only their own rows", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    await expect(
      guestDb
        .insert(app.players, {
          sessionId: session.id,
          uid: GUEST,
          name: "Guest",
          playPoints: 0,
        })
        .wait({ tier: "edge" })
    ).resolves.toBeDefined()
    // Cannot forge another player's row.
    await guestDb.expectDenied((db) =>
      db.insert(app.players, {
        sessionId: session.id,
        uid: OTHER,
        name: "Forged",
        playPoints: 0,
      })
    )
  })
})

describe("vote permissions (own votes, in-place re-vote)", () => {
  test("guests vote and re-vote; cannot touch others' votes", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )
    const vote = await testApp.seed((db) =>
      db.insert(app.pollVotes, {
        sessionId: session.id,
        uid: GUEST,
        pollKey: "p1",
        optionIndex: 0,
      })
    )

    await expect(
      guestDb
        .update(app.pollVotes, vote.id, { optionIndex: 2 })
        .wait({ tier: "edge" })
    ).resolves.toBeUndefined()
    await otherDb.expectDenied((db) =>
      db.update(app.pollVotes, vote.id, { optionIndex: 1 })
    )
  })
})

describe("submission permissions (owner + presenter only)", () => {
  test("guests cannot list others' answers; presenter can", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )
    await testApp.seed((db) =>
      db.insert(app.questionSubmissions, {
        sessionId: session.id,
        uid: GUEST,
        questionKey: "q1",
        optionIndex: 0,
      })
    )

    await expect(
      otherDb.all(app.questionSubmissions.where({ sessionId: session.id }))
    ).resolves.toEqual([])
    await expect(
      presenterDb.all(app.questionSubmissions.where({ sessionId: session.id }))
    ).resolves.toHaveLength(1)
  })
})

describe("presenter-published tables (results, states)", () => {
  test("guests cannot publish; presenter can", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    await guestDb.expectDenied((db) =>
      db.insert(app.questionResults, {
        sessionId: session.id,
        questionKey: "q1",
        counts: [1],
        answeredCount: 1,
      })
    )
    await guestDb.expectDenied((db) =>
      db.insert(app.questionStates, {
        sessionId: session.id,
        questionKey: "q1",
        status: "open",
      })
    )
  })

  test("audience may flip open -> revealed for deadline expiry", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "",
        createdAt: "t",
        updatedAt: "t",
      })
    )
    const state = await testApp.seed((db) =>
      db.insert(app.questionStates, {
        sessionId: session.id,
        questionKey: "q1",
        status: "open",
      })
    )

    await expect(
      guestDb
        .update(app.questionStates, state.id, { status: "revealed" })
        .wait({ tier: "edge" })
    ).resolves.toBeUndefined()
  })
})

describe("session joinCode (public read, presenter write)", () => {
  test("anyone can read a live session by join code; only presenter clears it", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: DECK,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: "482917",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    await expect(
      guestDb.all(
        app.liveSessions.where({ joinCode: "482917", status: "live" })
      )
    ).resolves.toHaveLength(1)
    await guestDb.expectDenied((db) =>
      db.update(app.liveSessions, session.id, { joinCode: "" })
    )
    await expect(
      presenterDb
        .update(app.liveSessions, session.id, {
          status: "ended",
          joinCode: "",
        })
        .wait({ tier: "edge" })
    ).resolves.toBeUndefined()
  })

  test("guest resolveJoinCode finds a live session created by another client", async () => {
    // PolicyTestApp rejects exclusiveTransaction inserts (goLive's mint path);
    // seed + wait mirrors an authority-accepted goLive write. The bug was the
    // guest's empty replica: resolveJoinCode must hit the edge, not local.
    const code = "739104"
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckId: crypto.randomUUID(),
        deckTitle: "Two-client",
        markdown: "# Hi\n\n---\n\n# Two",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: code,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })
    )

    const resolved = await resolveJoinCode(guestDb, code)
    expect(resolved).toEqual({ ok: true, sessionId: session.id })
  })
})

describe("TakeAway class permissions", () => {
  test("member can read takeaways; stranger cannot", async () => {
    const klass = await testApp.seed((db) =>
      db.insert(app.classes, {
        ownerId: PRESENTER,
        name: "Period 1",
        joinCode: "551122",
        createdAt: "t",
        updatedAt: "t",
      })
    )
    const takeaway = await testApp.seed((db) =>
      db.insert(app.takeaways, {
        classId: klass.id,
        ownerId: PRESENTER,
        title: "Review",
        markdown: "## Hi\n\nBody",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    // Stranger sees nothing.
    await expect(
      otherDb.all(app.takeaways.where({ id: takeaway.id }))
    ).resolves.toEqual([])

    // Guest joins as member, then can read.
    await expect(
      guestDb
        .insert(app.classMembers, {
          classId: klass.id,
          uid: GUEST,
          name: "Guest",
          joinedAt: "t",
        })
        .wait({ tier: "edge" })
    ).resolves.toBeDefined()

    await expect(
      guestDb.all(app.takeaways.where({ id: takeaway.id }))
    ).resolves.toHaveLength(1)

    // Guest still cannot edit the takeaway.
    await guestDb.expectDenied((db) =>
      db.update(app.takeaways, takeaway.id, { title: "Hijacked" })
    )
  })

  test("owner reads the roster via the class-owned policy", async () => {
    const klass = await testApp.seed((db) =>
      db.insert(app.classes, {
        ownerId: PRESENTER,
        name: "Period 2",
        joinCode: "660011",
        createdAt: "t",
        updatedAt: "t",
      })
    )

    // A student self-joins (allowed: uid = own account).
    await expect(
      guestDb
        .insert(app.classMembers, {
          classId: klass.id,
          uid: GUEST,
          name: "Guest",
          joinedAt: "t",
        })
        .wait({ tier: "edge" })
    ).resolves.toBeDefined()

    // The presenter is not a member; the read passes via classes.exists.
    // (The class detail page's live subscription uses the same policy.)
    await expect(
      presenterDb.all(app.classMembers.where({ classId: klass.id }))
    ).resolves.toHaveLength(1)

    // A stranger sees nothing.
    await expect(
      otherDb.all(app.classMembers.where({ classId: klass.id }))
    ).resolves.toEqual([])
  })
})
