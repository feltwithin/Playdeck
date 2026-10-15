/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { describe, expect, test } from "vitest"

import { api, internal } from "./_generated/api"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

const QUESTION_KEY = "slide_1:question"

async function setup() {
  const t = convexTest(schema, modules)
  const asPresenter = t.withIdentity({ subject: "presenter" })
  const asA = t.withIdentity({ subject: "student-a" })
  const asB = t.withIdentity({ subject: "student-b" })
  const { deckId } = await asPresenter.mutation(api.decks.create, {
    title: "Quiz",
  })
  const { sessionId } = await asPresenter.mutation(api.liveSessions.goLive, {
    deckId,
    deckTitle: "Quiz",
    markdown: "# Q",
    slideCount: 1,
    activeSlideIndex: 0,
  })
  await asA.mutation(api.players.join, { sessionId, name: "Ada" })
  await asB.mutation(api.players.join, { sessionId, name: "Bo" })
  const startQuestion = async (opts?: { durationSec?: number }) =>
    await asPresenter.mutation(api.questions.start, {
      sessionId,
      questionKey: QUESTION_KEY,
      correctOptionIndex: 1,
      ...opts,
    })
  return { t, asPresenter, asA, asB, sessionId, startQuestion }
}

describe("question lifecycle", () => {
  test("start opens a question and only one may be open", async () => {
    const { asPresenter, sessionId, startQuestion } = await setup()
    await startQuestion()
    const states = await asPresenter.query(api.questions.listStates, {
      sessionId,
    })
    expect(states).toHaveLength(1)
    expect(states[0]?.status).toBe("open")
    await expect(
      asPresenter.mutation(api.questions.start, {
        sessionId,
        questionKey: "other",
        correctOptionIndex: 0,
      })
    ).rejects.toThrow("Another question is already open")
  })

  test("start is idempotent while the same question is open", async () => {
    const { asPresenter, sessionId, startQuestion } = await setup()
    await startQuestion()
    await startQuestion()
    const states = await asPresenter.query(api.questions.listStates, {
      sessionId,
    })
    expect(states).toHaveLength(1)
  })

  test("guests cannot start or stop questions", async () => {
    const { asA, sessionId, startQuestion } = await setup()
    await expect(
      asA.mutation(api.questions.start, {
        sessionId,
        questionKey: QUESTION_KEY,
      })
    ).rejects.toThrow("Only the presenter can do that.")
    await expect(
      asA.mutation(api.questions.stop, { sessionId, questionKey: QUESTION_KEY })
    ).rejects.toThrow("Only the presenter can do that.")
  })

  test("submissions are one per user and only while open", async () => {
    const { asPresenter, asA, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await expect(
      asA.mutation(api.questions.submit, {
        sessionId,
        questionKey: QUESTION_KEY,
        optionIndex: 2,
        optionCount: 4,
      })
    ).rejects.toThrow("You have already answered this question.")
    await expect(
      asPresenter.mutation(api.questions.submit, {
        sessionId,
        questionKey: QUESTION_KEY,
        optionIndex: 1,
        optionCount: 4,
      })
    ).rejects.toThrow("Presenters cannot answer their own questions.")
  })

  test("stop reveals, awards the first correct answer, and is idempotent", async () => {
    const { t, asPresenter, asA, asB, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await asB.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 0,
      optionCount: 4,
    })
    // Pin the open window so the untimed speed score is deterministic:
    // Ada answered at the instant the question opened -> full base points.
    await t.run(async (ctx) => {
      const state = await ctx.db
        .query("questionStates")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .unique()
      const openedAtMs = Date.now() - 20_000
      await ctx.db.patch("questionStates", state!._id, { openedAtMs })
      const submissions = await ctx.db
        .query("questionSubmissions")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .take(10)
      for (const submission of submissions) {
        await ctx.db.patch("questionSubmissions", submission._id, {
          submittedAtMs: openedAtMs,
        })
      }
    })
    const first = await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(first.awardedCount).toBe(1)
    const second = await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(second.awardedCount).toBe(0)

    const players = await asPresenter.query(api.players.list, { sessionId })
    const ada = players.find((p) => p.name === "Ada")
    const bo = players.find((p) => p.name === "Bo")
    expect(ada?.playPoints).toBe(1000)
    expect(bo?.playPoints).toBe(0)

    const results = await asPresenter.query(api.questions.listResults, {
      sessionId,
    })
    expect(results).toHaveLength(1)
    expect(results[0]?.counts).toEqual([1, 1])
    expect(results[0]?.answeredCount).toBe(2)
    expect(results[0]?.correctOptionIndex).toBe(1)
  })

  test("untimed manual stop scores by the actual open window", async () => {
    const { t, asPresenter, asA, asB, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await asB.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    // Ada answered 5s in, Bo 25s in, and the presenter stops at ~40s.
    await t.run(async (ctx) => {
      const state = await ctx.db
        .query("questionStates")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .unique()
      const openedAtMs = Date.now() - 40_000
      await ctx.db.patch("questionStates", state!._id, { openedAtMs })
      const players = await ctx.db
        .query("players")
        .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
        .take(10)
      const adaUid = players.find((p) => p.name === "Ada")?.uid
      const submissions = await ctx.db
        .query("questionSubmissions")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .take(10)
      for (const submission of submissions) {
        const offsetMs = submission.uid === adaUid ? 5_000 : 25_000
        await ctx.db.patch("questionSubmissions", submission._id, {
          submittedAtMs: openedAtMs + offsetMs,
        })
      }
    })
    const stopped = await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(stopped.awardedCount).toBe(2)

    const players = await asPresenter.query(api.players.list, { sessionId })
    const ada = players.find((p) => p.name === "Ada")
    const bo = players.find((p) => p.name === "Bo")
    expect(ada?.playPoints).toBeGreaterThan(900)
    expect(ada?.playPoints).toBeLessThanOrEqual(1000)
    expect(bo?.playPoints).toBeGreaterThanOrEqual(500)
    expect(bo?.playPoints).toBeLessThan(700)
    expect(ada!.playPoints).toBeGreaterThan(bo!.playPoints)

    const states = await asPresenter.query(api.questions.listStates, {
      sessionId,
    })
    expect(typeof states[0]?.revealedAtMs).toBe("number")
  })

  test("guests only read their own submissions; presenter reads all", async () => {
    const { asPresenter, asA, asB, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await asB.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 2,
      optionCount: 4,
    })
    const mine = await asA.query(api.questions.listSubmissions, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(mine).toHaveLength(1)
    expect(mine[0]?.optionIndex).toBe(1)
    const all = await asPresenter.query(api.questions.listSubmissions, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(all).toHaveLength(2)
  })

  test("presenter still sees new answers after the session passes the row cap", async () => {
    const { t, asPresenter, asA, sessionId } = await setup()
    await t.run(async (ctx) => {
      for (let i = 0; i < 1000; i++) {
        await ctx.db.insert("questionSubmissions", {
          sessionId,
          uid: `old-${i}`,
          questionKey: "old_question",
          optionIndex: 0,
          submittedAtMs: i,
        })
      }
    })
    await asPresenter.mutation(api.questions.start, {
      sessionId,
      questionKey: QUESTION_KEY,
      correctOptionIndex: 1,
    })
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    const all = await asPresenter.query(api.questions.listSubmissions, {
      sessionId,
    })
    expect(all.some((row) => row.questionKey === QUESTION_KEY)).toBe(true)
  })

  test("mine returns only the caller's own answers", async () => {
    const { asPresenter, asA, asB, sessionId, startQuestion } = await setup()
    await startQuestion()
    for (const [as, optionIndex] of [
      [asA, 1],
      [asB, 2],
    ] as const) {
      await as.mutation(api.questions.submit, {
        sessionId,
        questionKey: QUESTION_KEY,
        optionIndex,
        optionCount: 4,
      })
    }
    const mineA = await asA.query(api.questions.listSubmissions, {
      sessionId,
      mine: true,
    })
    expect(mineA.map((row) => row.optionIndex)).toEqual([1])
    const scoped = await asB.query(api.questions.listSubmissions, {
      sessionId,
      questionKey: QUESTION_KEY,
      mine: true,
    })
    expect(scoped.map((row) => row.optionIndex)).toEqual([2])
    // Even the presenter gets only their own (none) with `mine`.
    const presenterMine = await asPresenter.query(api.questions.listSubmissions, {
      sessionId,
      mine: true,
    })
    expect(presenterMine).toEqual([])
  })

  test("restart clears answers and results and reopens the question", async () => {
    const { asPresenter, asA, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    const restarted = await asPresenter.mutation(api.questions.restart, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(restarted.clearedSubmissions).toBe(1)
    const states = await asPresenter.query(api.questions.listStates, {
      sessionId,
    })
    expect(states[0]?.status).toBe("open")
    expect(states[0]?.awardsSettled).toBe(false)
    expect(states[0]?.revealedAtMs).toBeUndefined()
    await expect(
      asPresenter.query(api.questions.listResults, { sessionId })
    ).resolves.toHaveLength(0)
    // The answer slot is reusable after a restart.
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
  })

  test("expire refuses before the deadline and settles after it", async () => {
    const { t, asPresenter, asA, sessionId, startQuestion } = await setup()
    await startQuestion({ durationSec: 30 })
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await expect(
      asPresenter.mutation(api.questions.expire, {
        sessionId,
        questionKey: QUESTION_KEY,
      })
    ).rejects.toThrow("not-expired")
    await t.run(async (ctx) => {
      const state = await ctx.db
        .query("questionStates")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .unique()
      await ctx.db.patch("questionStates", state!._id, {
        deadlineMs: Date.now() - 1000,
      })
    })
    const expired = await asPresenter.mutation(api.questions.expire, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(expired.expired).toBe(true)
    expect(expired.awardedCount).toBe(1)
  })

  test("audience fallback closes an expired question; presenter settles later", async () => {
    const { t, asPresenter, asA, asB, sessionId, startQuestion } = await setup()
    await startQuestion({ durationSec: 30 })
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await t.run(async (ctx) => {
      const state = await ctx.db
        .query("questionStates")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .unique()
      await ctx.db.patch("questionStates", state!._id, {
        deadlineMs: Date.now() - 1000,
      })
    })
    const closed = await asB.mutation(api.questions.closeExpired, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(closed.closed).toBe(true)
    const states = await asPresenter.query(api.questions.listStates, {
      sessionId,
    })
    expect(states[0]?.status).toBe("revealed")
    expect(states[0]?.awardsSettled).toBe(false)

    const settled = await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(settled.awardedCount).toBe(1)
  })

  test("scheduled expiry settles a missed deadline", async () => {
    const { t, asPresenter, asA, sessionId, startQuestion } = await setup()
    await startQuestion({ durationSec: 30 })
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    await t.run(async (ctx) => {
      const state = await ctx.db
        .query("questionStates")
        .withIndex("by_sessionId_and_questionKey", (q) =>
          q.eq("sessionId", sessionId).eq("questionKey", QUESTION_KEY)
        )
        .unique()
      await ctx.db.patch("questionStates", state!._id, {
        deadlineMs: Date.now() - 1000,
      })
    })
    await t.mutation(internal.questions.expireScheduled, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    const players = await asPresenter.query(api.players.list, { sessionId })
    expect(players.find((p) => p.name === "Ada")?.playPoints).toBe(1000)
  })

  test("extend clamps at the 120s maximum and rejects non-open questions", async () => {
    const { asPresenter, sessionId, startQuestion } = await setup()
    await startQuestion({ durationSec: 115 })
    const extended = await asPresenter.mutation(api.questions.extendDeadline, {
      sessionId,
      questionKey: QUESTION_KEY,
      extraSec: 10,
    })
    expect(extended.clamped).toBe(true)
    expect(extended.deadlineMs).toBeDefined()
    await asPresenter.mutation(api.questions.stop, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    await expect(
      asPresenter.mutation(api.questions.extendDeadline, {
        sessionId,
        questionKey: QUESTION_KEY,
        extraSec: 10,
      })
    ).rejects.toThrow("Only an open question can be extended.")
  })

  test("setDeadline starts a timer only when none exists", async () => {
    const { asPresenter, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asPresenter.mutation(api.questions.setDeadline, {
      sessionId,
      questionKey: QUESTION_KEY,
      durationSec: 20,
    })
    await expect(
      asPresenter.mutation(api.questions.setDeadline, {
        sessionId,
        questionKey: QUESTION_KEY,
        durationSec: 20,
      })
    ).rejects.toThrow("already has a timer")
  })

  test("kick removes the player and their answers", async () => {
    const { t, asPresenter, asA, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 1,
      optionCount: 4,
    })
    const ada = await t.run(async (ctx) => {
      return await ctx.db
        .query("players")
        .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
        .first()
    })
    await asPresenter.mutation(api.players.kick, {
      sessionId,
      targetUid: ada!.uid,
    })
    const players = await asPresenter.query(api.players.list, { sessionId })
    expect(players.map((p) => p.name)).not.toContain("Ada")
    const submissions = await asPresenter.query(api.questions.listSubmissions, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(submissions).toHaveLength(0)
  })
})

describe("typed-answer submissions", () => {
  test("stores the typed LaTeX with the graded outcome", async () => {
    const { asA, asPresenter, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: QUESTION_KEY,
      optionIndex: 0,
      optionCount: 2,
      answerLatex: "\\frac{3}{4}",
    })
    const rows = await asPresenter.query(api.questions.listSubmissions, {
      sessionId,
      questionKey: QUESTION_KEY,
    })
    expect(rows).toHaveLength(1)
    expect(rows[0]).toMatchObject({
      optionIndex: 0,
      answerLatex: "\\frac{3}{4}",
    })
  })

  test("rejects an empty or oversized typed answer", async () => {
    const { asA, sessionId, startQuestion } = await setup()
    await startQuestion()
    const submit = (answerLatex: string) =>
      asA.mutation(api.questions.submit, {
        sessionId,
        questionKey: QUESTION_KEY,
        optionIndex: 1,
        optionCount: 2,
        answerLatex,
      })
    await expect(submit("  ")).rejects.toThrow("empty or too long")
    await expect(submit("1".repeat(4001))).rejects.toThrow("empty or too long")
  })
})
