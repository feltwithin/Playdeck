import { describe, expect, test, vi } from "vitest"
import type { Db } from "jazz-tools"

import { app } from "@/schema"
import {
  closeExpiredQuestion,
  expireQuestion,
  extendQuestionDeadline,
  goLive,
  restartQuestion,
  setQuestionDeadline,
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

// Contended exclusive transactions plus a local authority need headroom
// under parallel CI load.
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

async function sessionRow(): Promise<Row | undefined> {
  const row = await db.one(liveSessionById(SID))
  return (row ?? undefined) as Row | undefined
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

async function seedVote(uid: string, pollKey: string, optionIndex: number): Promise<void> {
  db.insert(app.pollVotes, { sessionId: SID, uid, pollKey, optionIndex })
}

async function seedResult(questionKey: string, fields: Row = {}): Promise<void> {
  db.insert(app.questionResults, {
    sessionId: SID,
    questionKey,
    counts: [1],
    answeredCount: 1,
    correctOptionIndex: 0,
    ...fields,
  } as never)
}

// Lenient accessors for additive success fields: they compile against both
// pre-fix shapes (field absent) and post-fix shapes, so the regression tests
// below fail on behavior, not on types.
function warningsOf(r: unknown): string[] {
  if (typeof r === "object" && r !== null && "warnings" in r) {
    const w = (r as { warnings?: unknown }).warnings
    return Array.isArray(w) ? (w as string[]) : []
  }
  return []
}

function awardedOf(r: unknown): number | undefined {
  if (typeof r === "object" && r !== null && "awardedCount" in r) {
    const n = (r as { awardedCount?: unknown }).awardedCount
    return typeof n === "number" ? n : undefined
  }
  return undefined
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



describe("atomicity regressions (exclusive-transaction guarantees)", () => {
  test("re-vote replacement never leaves zero votes", async () => {
    await seedSession()
    await seedPlayer(U("u"))
    await upsertPollVote(db, SID, U("u"), { pollKey: "p1", optionIndex: 0, optionCount: 3 })

    // Delete + re-insert commit in ONE exclusive transaction, so a crash
    // between them cannot leave zero votes.
    const r = await upsertPollVote(db, SID, U("u"), {
      pollKey: "p1",
      optionIndex: 1,
      optionCount: 3,
    })

    expect(r.ok).toBe(true)
    const votes = await votesFor(U("u"), "p1")
    expect(votes).toHaveLength(1)
    expect(votes[0]?.["optionIndex"]).toBe(1)
    await expect(playerRow(U("u"))).resolves.toMatchObject({ playPoints: 0 })
  })

  test("legacy dupes converge to the canonical vote when cleanup succeeds", async () => {
    await seedSession()
    await seedPlayer(U("u"))
    await upsertPollVote(db, SID, U("u"), { pollKey: "p1", optionIndex: 0, optionCount: 3 })
    // Legacy pre-transaction random-ID duplicate of the canonical vote.
    await seedVote(U("u"), "p1", 0)

    const r = await upsertPollVote(db, SID, U("u"), {
      pollKey: "p1",
      optionIndex: 1,
      optionCount: 3,
    })

    expect(r.ok).toBe(true)
    expect(warningsOf(r)).toEqual([])
    const votes = await votesFor(U("u"), "p1")
    expect(votes).toHaveLength(1)
    expect(votes[0]?.["optionIndex"]).toBe(1)
  })

  test("stopQuestion awards a correct answer that lands mid-stop", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    await seedQuestionState("q1", { status: "open" })
    await seedSubmission(U("u1"), "q1", 0)
    // Two-phase settle: the claim flips revealed first, awards are read
    // fresh from submissions afterwards. u2's correct answer commits while
    // the claim is still in flight, so it must still be paid.
    const stopPromise = stopQuestion(db, SID, PRESENTER, "q1", 0)
    await seedSubmission(U("u2"), "q1", 0)
    const r = await stopPromise

    expect(r.ok).toBe(true)
    expect(awardedOf(r)).toBe(2)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 1000 })
    await expect(playerRow(U("u2"))).resolves.toMatchObject({ playPoints: 1000 })
  })
})

describe("server-authoritative timers", () => {
  async function questionRow(key: string): Promise<Row | undefined> {
    const row = await db.one(
      app.questionStates.where({ sessionId: SID, questionKey: key }).limit(1),
    )
    return (row ?? undefined) as Row | undefined
  }

  test("startQuestion without duration opens with no deadline", async () => {
    await seedSession()
    const before = Date.now()
    const r = await startQuestion(db, SID, PRESENTER, "q1")
    expect(r.ok).toBe(true)
    const row = await questionRow("q1")
    expect(row).toMatchObject({
      status: "open",
      questionKey: "q1",
      deadlineMs: null,
      durationSec: null,
    })
    expect(typeof row?.["openedAtMs"]).toBe("number")
    expect(row?.["openedAtMs"] as number).toBeGreaterThanOrEqual(before - 5000)
  })

  test("startQuestion honors custom duration and rejects out-of-range", async () => {
    await seedSession()
    const ok = await startQuestion(db, SID, PRESENTER, "q1", {
      durationSec: 60,
      correctOptionIndex: 2,
    })
    expect(ok.ok).toBe(true)
    expect(await questionRow("q1")).toMatchObject({
      durationSec: 60,
      correctOptionIndex: 2,
    })

    await seedSession()
    const bad = await startQuestion(db, SID, PRESENTER, "q2", {
      durationSec: 3,
    })
    expect(bad.ok).toBe(false)
  })

  test("expireQuestion is a no-op before deadline", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 60 })
    const r = await expireQuestion(db, SID, "q1", Date.now())
    expect(r.ok).toBe(false)
    expect(await questionRow("q1")).toMatchObject({ status: "open" })
  })

  test("expireQuestion auto-reveals with awards after deadline", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    const openedAtMs = Date.now() - 60_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: Date.now() - 1_000,
      durationSec: 30,
      correctOptionIndex: 0,
    })
    // Missing submittedAt on a timed question → slowest correct (500).
    await seedSubmission(U("u1"), "q1", 0)
    await seedSubmission(U("u2"), "q1", 1)

    const r = await expireQuestion(db, SID, "q1", Date.now())
    expect(r.ok).toBe(true)
    expect(await questionRow("q1")).toMatchObject({ status: "revealed" })
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 500 })
    await expect(playerRow(U("u2"))).resolves.toMatchObject({ playPoints: 0 })
  })

  test("expireQuestion is idempotent and races safely with stopQuestion", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    const openedAtMs = Date.now() - 60_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: Date.now() - 1_000,
      durationSec: 30,
      correctOptionIndex: 0,
    })
    await seedSubmission(U("u1"), "q1", 0, { submittedAtMs: openedAtMs })

    const [a, b] = await Promise.all([
      expireQuestion(db, SID, "q1", Date.now()),
      stopQuestion(db, SID, PRESENTER, "q1", 0),
    ])
    expect(a.ok).toBe(true)
    expect(b.ok).toBe(true)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 1000 })
    const second = await expireQuestion(db, SID, "q1", Date.now())
    expect(second.ok).toBe(true)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 1000 })
  })

  test("closeExpiredQuestion flips status without awards; presenter settles after", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    const openedAtMs = 1_000_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 30_000,
      durationSec: 30,
      correctOptionIndex: 0,
      awardsSettled: false,
    })
    await seedSubmission(U("u1"), "q1", 0, {
      submittedAtMs: openedAtMs + 15_000,
    })

    const close = await closeExpiredQuestion(db, SID, "q1", openedAtMs + 31_000)
    expect(close.ok).toBe(true)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 0 })

    const settle = await stopQuestion(db, SID, PRESENTER, "q1", 0)
    expect(settle.ok).toBe(true)
    // Half of 30s → 750.
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 750 })

    const again = await stopQuestion(db, SID, PRESENTER, "q1", 0)
    expect(again.ok).toBe(true)
    await expect(playerRow(U("u1"))).resolves.toMatchObject({ playPoints: 750 })
  })

  test("closeExpiredQuestion is a no-op before deadline", async () => {
    await seedSession()
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 60 })
    const r = await closeExpiredQuestion(db, SID, "q1", Date.now())
    expect(r.ok).toBe(false)
  })
})

describe("presenter pacing controls", () => {
  async function questionRow(key: string): Promise<Row | undefined> {
    const row = await db.one(
      app.questionStates.where({ sessionId: SID, questionKey: key }).limit(1),
    )
    return (row ?? undefined) as Row | undefined
  }

  async function subsFor(questionKey: string): Promise<Row[]> {
    const rows = await db.all(
      app.questionSubmissions.where({ sessionId: SID, questionKey }),
    )
    return rows as Row[]
  }

  test("extend bumps an open deadline by +10s, preserving openedAt", async () => {
    await seedSession()
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 })
    const before = await questionRow("q1")
    const oldDeadline = before?.["deadlineMs"] as number

    const r = await extendQuestionDeadline(db, SID, PRESENTER, "q1")

    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.deadlineMs).toBe(oldDeadline + 10_000)
    expect(r.clamped).toBe(false)
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      openedAtMs: before?.["openedAtMs"],
      deadlineMs: oldDeadline + 10_000,
    })
  })

  test("extend clamps at the 120s max and errors when already maxed", async () => {
    await seedSession()
    const openedAtMs = Date.now() - 115_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 115_000,
      durationSec: 30,
    })

    const r = await extendQuestionDeadline(db, SID, PRESENTER, "q1", 10)

    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.deadlineMs).toBe(openedAtMs + 120_000)
    expect(r.clamped).toBe(true)

    const again = await extendQuestionDeadline(db, SID, PRESENTER, "q1", 10)
    expect(again.ok).toBe(false)
  })

  test("extend rejects non-presenter, missing, and non-open questions", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 })

    await expect(extendQuestionDeadline(db, SID, U("u1"), "q1")).resolves.toMatchObject({
      ok: false,
    })
    await expect(
      extendQuestionDeadline(db, SID, PRESENTER, "never-started"),
    ).resolves.toMatchObject({ ok: false })
    await expect(
      extendQuestionDeadline(db, SID, PRESENTER, "q1", 0),
    ).resolves.toMatchObject({ ok: false })

    await stopQuestion(db, SID, PRESENTER, "q1", 0)
    await expect(extendQuestionDeadline(db, SID, PRESENTER, "q1")).resolves.toMatchObject({
      ok: false,
    })
  })

  test("restart clears submissions and reopens an open question", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedPlayer(U("u2"))
    const openedAtMs = Date.now() - 20_000
    await seedQuestionState("q1", {
      status: "open",
      openedAtMs,
      deadlineMs: openedAtMs + 30_000,
      durationSec: 30,
      correctOptionIndex: 1,
      awardsSettled: false,
    })
    await seedSubmission(U("u1"), "q1", 0)
    await seedSubmission(U("u2"), "q1", 1)

    const r = await restartQuestion(db, SID, PRESENTER, "q1")

    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.clearedSubmissions).toBe(2)
    const row = await questionRow("q1")
    expect(row).toMatchObject({ status: "open", correctOptionIndex: 1, awardsSettled: false })
    expect(row?.["openedAtMs"] as number).toBeGreaterThan(openedAtMs)
    expect((row?.["deadlineMs"] as number) - (row?.["openedAtMs"] as number)).toBe(30_000)
    await expect(subsFor("q1")).resolves.toHaveLength(0)
    await expect(sessionRow()).resolves.toMatchObject({ openQuestionKey: "q1" })
    // The answer slot is reusable: the same players can answer again.
    const resubmit = await submitQuestionAnswer(db, SID, U("u1"), {
      questionKey: "q1",
      optionIndex: 1,
      optionCount: 3,
    })
    expect(resubmit.ok).toBe(true)
    await expect(subsFor("q1")).resolves.toHaveLength(1)
  })

  test("restart reopens a revealed question via delete+create", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await seedQuestionState("q1", {
      status: "revealed",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 30_000,
      durationSec: 30,
      correctOptionIndex: 0,
      awardsSettled: true,
    })
    await seedSubmission(U("u1"), "q1", 0)
    await seedResult("q1", { counts: [1], answeredCount: 1, correctOptionIndex: 0 })

    const r = await restartQuestion(db, SID, PRESENTER, "q1")

    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.clearedSubmissions).toBe(1)
    // Answer lock preserved, awards reset, stale aggregate gone.
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      correctOptionIndex: 0,
      awardsSettled: false,
    })
    await expect(subsFor("q1")).resolves.toHaveLength(0)
    const resultRow = await db.one(
      app.questionResults.where({ sessionId: SID, questionKey: "q1" }).limit(1),
    )
    expect(resultRow).toBeNull()
    await expect(sessionRow()).resolves.toMatchObject({ openQuestionKey: "q1" })
  })

  test("setQuestionDeadline starts a timer on an open untimed question", async () => {
    await seedSession()
    await startQuestion(db, SID, PRESENTER, "q1")
    const before = Date.now()

    const r = await setQuestionDeadline(db, SID, PRESENTER, "q1", 30)

    expect(r.ok).toBe(true)
    if (!r.ok) return
    const row = await questionRow("q1")
    expect(row).toMatchObject({ status: "open", durationSec: 30 })
    const opened = row?.["openedAtMs"] as number
    const deadline = row?.["deadlineMs"] as number
    expect(opened).toBeGreaterThanOrEqual(before - 5000)
    expect(deadline - opened).toBe(30_000)
    expect(r.deadlineMs).toBe(deadline)
  })

  test("setQuestionDeadline rejects already-timed, not-open, and out-of-range", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 })

    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 15),
    ).resolves.toMatchObject({ ok: false })
    await expect(setQuestionDeadline(db, SID, U("u1"), "q1", 15)).resolves.toMatchObject({
      ok: false,
    })
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "never-started", 15),
    ).resolves.toMatchObject({ ok: false })
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 3),
    ).resolves.toMatchObject({ ok: false })

    await stopQuestion(db, SID, PRESENTER, "q1", 0)
    await expect(
      setQuestionDeadline(db, SID, PRESENTER, "q1", 15),
    ).resolves.toMatchObject({ ok: false })
  })

  test("restart of an untimed question stays untimed", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await startQuestion(db, SID, PRESENTER, "q1")
    await submitQuestionAnswer(db, SID, U("u1"), {
      questionKey: "q1",
      optionIndex: 0,
      optionCount: 3,
    })

    const r = await restartQuestion(db, SID, PRESENTER, "q1")

    expect(r.ok).toBe(true)
    if (!r.ok) return
    expect(r.deadlineMs).toBeNull()
    await expect(questionRow("q1")).resolves.toMatchObject({
      status: "open",
      deadlineMs: null,
      durationSec: null,
    })
    await expect(subsFor("q1")).resolves.toHaveLength(0)
  })

  test("restart is presenter-only and guards another open question", async () => {
    await seedSession()
    await seedPlayer(U("u1"))
    await startQuestion(db, SID, PRESENTER, "q1", { durationSec: 30 })

    await expect(restartQuestion(db, SID, U("u1"), "q1")).resolves.toMatchObject({
      ok: false,
    })
    await expect(
      restartQuestion(db, SID, PRESENTER, "never-started"),
    ).resolves.toMatchObject({ ok: false })

    // q1 open + q2 revealed: restarting q2 must not orphan q1.
    await seedQuestionState("q2", {
      status: "revealed",
      openedAtMs: Date.now() - 60_000,
      deadlineMs: Date.now() - 30_000,
      durationSec: 30,
      awardsSettled: true,
    })
    await expect(restartQuestion(db, SID, PRESENTER, "q2")).resolves.toMatchObject({
      ok: false,
    })
    await expect(questionRow("q1")).resolves.toMatchObject({ status: "open" })
  })
})
