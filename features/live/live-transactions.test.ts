import { describe, expect, test, vi } from "vitest"
import type { Db } from "jazz-tools"

import { app } from "@/schema"
import {
  goLive,
  startQuestion,
  stopQuestion,
  submitQuestionAnswer,
  upsertPollVote,
} from "@/features/live/live-session-mutations"
import { liveSessionById } from "@/features/live/refs"
import { setupSharedJazzServer } from "./test-jazz-server"

// ---------------------------------------------------------------------------
// Live-session mutations against a real local Jazz authority.
//
// Harness: ONE shared in-memory sync server per file (see
// ./test-jazz-server.ts; deployed with OPEN permissions, enforcing no ACLs)
// and a fresh memory Db per test.
// Row isolation comes from a unique sessionId per test. Permissions
// themselves are covered separately in test/jazz-permissions.test.ts against
// the real permissions bundle.
// ---------------------------------------------------------------------------

let db: Db
let SID = ""

vi.setConfig({ testTimeout: 60000, hookTimeout: 120000 })

setupSharedJazzServer({
  setDb: (v) => {
    db = v
  },
  setSID: (v) => {
    SID = v
  },
})

const idCache = new Map<string, string>()
/** Stable UUID per friendly test name (uuid columns validate format). */
function U(name: string): string {
  const hit = idCache.get(name)
  if (hit) return hit
  const id = crypto.randomUUID()
  idCache.set(name, id)
  return id
}

const PRESENTER = U("presenter")

type Row = Record<string, unknown>

async function seedSession(overrides: Row = {}): Promise<void> {
  const created = await goLive(
    db,
    PRESENTER,
    crypto.randomUUID(),
    "Test",
    "# Hi",
    1,
    0,
  )
  if (!created.ok) throw new Error("seedSession failed")
  SID = created.sessionId
  if (Object.keys(overrides).length > 0) {
    const row = await db.one(liveSessionById(SID))
    db.update(app.liveSessions, row!.id, overrides as never)
  }
}


async function seedPlayer(uid: string, fields: Row = {}): Promise<void> {
  const existing = await db.one(app.players.where({ sessionId: SID, uid }).limit(1))
  if (existing) {
    db.update(app.players, existing.id, { name: uid, playPoints: 0, ...fields } as never)
    return
  }
  db.insert(app.players, {
    sessionId: SID,
    uid,
    name: uid,
    playPoints: 0,
    ...fields,
  } as never)
}

async function seedQuestionState(key: string, fields: Row = {}): Promise<void> {
  db.insert(app.questionStates, {
    sessionId: SID,
    questionKey: key,
    status: "open",
    ...fields,
  } as never)
}

async function seedSubmission(
  uid: string,
  questionKey: string,
  optionIndex: number,
  fields: Row = {},
): Promise<void> {
  db.insert(app.questionSubmissions, {
    sessionId: SID,
    uid,
    questionKey,
    optionIndex,
    ...fields,
  } as never)
}




async function playerRow(uid: string): Promise<Row | undefined> {
  const row = await db.one(app.players.where({ sessionId: SID, uid }).limit(1))
  return (row ?? undefined) as Row | undefined
}

async function votesFor(uid: string, pollKey: string): Promise<Row[]> {
  const rows = await db.all(
    app.pollVotes.where({ sessionId: SID, uid, pollKey }),
  )
  return rows as Row[]
}

async function resultsFor(questionKey: string): Promise<Row[]> {
  const rows = await db.all(
    app.questionResults.where({ sessionId: SID, questionKey }),
  )
  return rows as Row[]
}

async function openStates(): Promise<Row[]> {
  const rows = await db.all(app.questionStates.where({ sessionId: SID, status: "open" }))
  return rows as Row[]
}

describe("transactional live-session mutations", () => {
  test("concurrent double-vote collapses to a single vote with no points", async () => {
    await seedSession()
    await seedPlayer(U("u"))

    const [ra, rb] = await Promise.all([
      upsertPollVote(db, SID, U("u"), { pollKey: "p1", optionIndex: 0, optionCount: 3 }),
      upsertPollVote(db, SID, U("u"), { pollKey: "p1", optionIndex: 1, optionCount: 3 }),
    ])

    expect(ra.ok).toBe(true)
    expect(rb.ok).toBe(true)
    await expect(votesFor(U("u"), "p1")).resolves.toHaveLength(1)
    await expect(playerRow(U("u"))).resolves.toMatchObject({ playPoints: 0 })
  })

  test("sequential re-vote overwrites with no points", async () => {
    await seedSession()
    await seedPlayer(U("u"))

    await upsertPollVote(db, SID, U("u"), { pollKey: "p1", optionIndex: 0, optionCount: 3 })
    const r = await upsertPollVote(db, SID, U("u"), {
      pollKey: "p1",
      optionIndex: 2,
      optionCount: 3,
    })

    expect(r.ok).toBe(true)
    const votes = await votesFor(U("u"), "p1")
    expect(votes).toHaveLength(1)
    expect(votes[0]?.["optionIndex"]).toBe(2)
    await expect(playerRow(U("u"))).resolves.toMatchObject({ playPoints: 0 })
  })

  test("concurrent starts for different questions leave exactly one open", async () => {
    await seedSession()

    const [ra, rb] = await Promise.all([
      startQuestion(db, SID, PRESENTER, "q1"),
      startQuestion(db, SID, PRESENTER, "q2"),
    ])

    expect([ra.ok, rb.ok].filter(Boolean)).toHaveLength(1)
    await expect(openStates()).resolves.toHaveLength(1)
  })

  test("double-stop race: single Kahoot award, single reveal aggregate", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    await seedQuestionState("q1", { status: "open" })
    await seedSubmission(U("u1"), "q1", 0)
    await seedSubmission(U("u2"), "q1", 1)

    const [ra, rb] = await Promise.all([
      stopQuestion(db, SID, PRESENTER, "q1", 0),
      stopQuestion(db, SID, PRESENTER, "q1", 0),
    ])

    expect(ra.ok).toBe(true)
    expect(rb.ok).toBe(true)
    // Untimed correct → 1000 once; wrong → 0.
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 1000 })
    await expect(playerRow(U("u2"))).resolves.toMatchObject({ playPoints: 0 })
    await expect(resultsFor("q1")).resolves.toHaveLength(1)
  })

  test("sequential double-stop is idempotent", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    await seedQuestionState("q1", { status: "open" })
    await seedSubmission(U("u1"), "q1", 0)
    await seedSubmission(U("u2"), "q1", 1)

    const ra = await stopQuestion(db, SID, PRESENTER, "q1", 0)
    const rb = await stopQuestion(db, SID, PRESENTER, "q1", 0)

    expect(ra.ok).toBe(true)
    expect(rb.ok).toBe(true)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 1000 })
    await expect(playerRow(U("u2"))).resolves.toMatchObject({ playPoints: 0 })
    await expect(resultsFor("q1")).resolves.toHaveLength(1)
  })

  test("stop publishes room-readable reveal aggregates", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    await seedPlayer(U("u3"))
    await seedQuestionState("q1", { status: "open" })
    await seedSubmission(U("u1"), "q1", 0)
    await seedSubmission(U("u2"), "q1", 0)
    await seedSubmission(U("u3"), "q1", 1)

    const r = await stopQuestion(db, SID, PRESENTER, "q1", 0)

    expect(r.ok).toBe(true)
    const rows = await db.all(
      app.questionResults.where({ sessionId: SID, questionKey: "q1" }),
    )
    expect(rows[0]).toMatchObject({
      questionKey: "q1",
      counts: [2, 1],
      answeredCount: 3,
      correctOptionIndex: 0,
    })
  })

  test("concurrent double-submit collapses to a single answer with no points yet", async () => {
    await seedSession()
    await seedPlayer(U("u"))
    await seedQuestionState("q1", { status: "open" })

    const [ra, rb] = await Promise.all([
      submitQuestionAnswer(db, SID, U("u"), { questionKey: "q1", optionIndex: 0, optionCount: 3 }),
      submitQuestionAnswer(db, SID, U("u"), { questionKey: "q1", optionIndex: 1, optionCount: 3 }),
    ])

    const oks = [ra.ok, rb.ok].filter(Boolean)
    expect(oks).toHaveLength(1)
    await expect(playerRow(U("u"))).resolves.toMatchObject({ playPoints: 0 })
  })

  test("stop pays Kahoot speed points from submittedAtMs", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    const openedAtMs = 1_000_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 20_000,
      durationSec: 20,
    })
    await seedSubmission(U("u1"), "q1", 0, { submittedAtMs: openedAtMs + 10_000 })
    await seedSubmission(U("u2"), "q1", 1, { submittedAtMs: openedAtMs })

    const r = await stopQuestion(db, SID, PRESENTER, "q1", 0)
    expect(r.ok).toBe(true)
    // Half-duration correct → 750; wrong → 0.
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 750 })
    await expect(playerRow(U("u2"))).resolves.toMatchObject({ playPoints: 0 })
  })
})
