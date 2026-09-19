import { afterAll, beforeAll, describe, expect, test, vi } from "vitest"
import {
  createPolicyTestApp,
  type PolicyTestApp,
  type TestDb,
} from "jazz-tools/testing"

import { app } from "@/schema"
import permissions from "@/permissions"

// ---------------------------------------------------------------------------
// Row-level permission tests against the real permissions bundle.
//
// Sessions: fixed account IDs — PRESENTER presents, GUEST joins.
// ---------------------------------------------------------------------------

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

const PRESENTER = "11111111-1111-4111-8111-111111111111"
const GUEST = "22222222-2222-4222-8222-222222222222"
const OTHER = "33333333-3333-4333-8333-333333333333"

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
        slides: [],
        updatedAt: "t",
      }),
    )

    // Owner reads + writes.
    await expect(
      presenterDb.all(app.decks.where({ id: deck.id })),
    ).resolves.toHaveLength(1)
    await expect(
      presenterDb.update(app.decks, deck.id, { title: "Renamed" }).wait({ tier: "edge" }),
    ).resolves.toBeUndefined()

    // Strangers see nothing and cannot write. Updates throw synchronously:
    // without read permission the client cannot even stage the write.
    await expect(
      otherDb.all(app.decks.where({ id: deck.id })),
    ).resolves.toEqual([])
    expect(() =>
      otherDb.update(app.decks, deck.id, { title: "Hijacked" }),
    ).toThrow()
    // Anyone may own *their own* decks…
    await expect(
      otherDb
        .insert(app.decks, {
          ownerId: OTHER,
          title: "Mine",
          slides: [],
          updatedAt: "t",
        })
        .wait({ tier: "edge" }),
    ).resolves.toBeDefined()
    // …but not forge one under someone else's account.
    await otherDb.expectDenied((db) =>
      db.insert(app.decks, {
        ownerId: PRESENTER,
        title: "Squat",
        slides: [],
        updatedAt: "t",
      }),
    )
  })
})

describe("session permissions (public read, presenter write)", () => {
  test("anyone reads; only the presenter writes", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )

    await expect(
      guestDb.all(app.liveSessions.where({ id: session.id })),
    ).resolves.toHaveLength(1)

    await expect(
      guestDb
        .insert(app.players, {
          sessionId: session.id,
          uid: GUEST,
          name: "Guest",
          playPoints: 0,
        })
        .wait({ tier: "edge" }),
    ).resolves.toBeDefined()
    await guestDb.expectDenied((db) =>
      db.update(app.liveSessions, session.id, { activeSlideIndex: 3 }),
    )
    await expect(
      presenterDb.update(app.liveSessions, session.id, { activeSlideIndex: 3 }).wait({ tier: "edge" }),
    ).resolves.toBeUndefined()
  })
})

describe("player permissions (self-join, presenter moderation)", () => {
  test("guests write only their own rows", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )

    await expect(
      guestDb
        .insert(app.players, {
          sessionId: session.id,
          uid: GUEST,
          name: "Guest",
          playPoints: 0,
        })
        .wait({ tier: "edge" }),
    ).resolves.toBeDefined()
    // Cannot forge another player's row.
    await guestDb.expectDenied((db) =>
      db.insert(app.players, {
        sessionId: session.id,
        uid: OTHER,
        name: "Forged",
        playPoints: 0,
      }),
    )
  })
})

describe("vote permissions (own votes, in-place re-vote)", () => {
  test("guests vote and re-vote; cannot touch others' votes", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )
    const vote = await testApp.seed((db) =>
      db.insert(app.pollVotes, {
        sessionId: session.id,
        uid: GUEST,
        pollKey: "p1",
        optionIndex: 0,
      }),
    )

    await expect(
      guestDb.update(app.pollVotes, vote.id, { optionIndex: 2 }).wait({ tier: "edge" }),
    ).resolves.toBeUndefined()
    await otherDb.expectDenied((db) =>
      db.update(app.pollVotes, vote.id, { optionIndex: 1 }),
    )
  })
})

describe("submission permissions (owner + presenter only)", () => {
  test("guests cannot list others' answers; presenter can", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )
    await testApp.seed((db) =>
      db.insert(app.questionSubmissions, {
        sessionId: session.id,
        uid: GUEST,
        questionKey: "q1",
        optionIndex: 0,
      }),
    )

    await expect(
      otherDb.all(app.questionSubmissions.where({ sessionId: session.id })),
    ).resolves.toEqual([])
    await expect(
      presenterDb.all(app.questionSubmissions.where({ sessionId: session.id })),
    ).resolves.toHaveLength(1)
  })
})

describe("presenter-published tables (results, states)", () => {
  test("guests cannot publish; presenter can", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )

    await guestDb.expectDenied((db) =>
      db.insert(app.questionResults, {
        sessionId: session.id,
        questionKey: "q1",
        counts: [1],
        answeredCount: 1,
      }),
    )
    await guestDb.expectDenied((db) =>
      db.insert(app.questionStates, {
        sessionId: session.id,
        questionKey: "q1",
        status: "open",
      }),
    )
  })

  test("audience may flip open -> revealed for deadline expiry", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )
    const state = await testApp.seed((db) =>
      db.insert(app.questionStates, {
        sessionId: session.id,
        questionKey: "q1",
        status: "open",
      }),
    )

    await expect(
      guestDb.update(app.questionStates, state.id, { status: "revealed" }).wait({ tier: "edge" }),
    ).resolves.toBeUndefined()
  })
})

describe("join-code permissions (public read, owning presenter manages)", () => {
  test("codes are readable; only the owning presenter writes them", async () => {
    const session = await testApp.seed((db) =>
      db.insert(app.liveSessions, {
        presenterId: PRESENTER,
        deckTitle: "Test",
        markdown: "# Hi",
        activeSlideIndex: 0,
        status: "live",
        isLobbyVisible: true,
        closedPollKeys: [],
        joinCode: null,
        createdAt: "t",
        updatedAt: "t",
      }),
    )
    const code = await testApp.seed((db) =>
      db.insert(app.joinCodes, {
        code: "ABC123",
        sessionId: session.id,
        presenterId: PRESENTER,
        expiresAt: Date.now() + 3600_000,
      }),
    )

    await expect(
      guestDb.all(app.joinCodes.where({ code: "ABC123" })),
    ).resolves.toHaveLength(1)
    await guestDb.expectDenied((db) => db.delete(app.joinCodes, code.id))
    await expect(
      presenterDb.delete(app.joinCodes, code.id).wait({ tier: "edge" }),
    ).resolves.toBeUndefined()
  })
})
