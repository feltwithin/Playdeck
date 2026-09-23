/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { api, internal } from "./_generated/api"
import { GAME_COUNTDOWN_MS } from "./game"
import { SUBMIT_GRACE_MS } from "./questions"
import schema from "./schema"

const modules = import.meta.glob("./**/*.ts")

const Q1 = "question_one"
const Q2 = "question_two"
const T0 = Date.UTC(2026, 0, 1, 9, 0, 0)

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(T0)
})

afterEach(() => {
  vi.useRealTimers()
})

async function setup(opts?: { mode?: "slides" | "game" }) {
  const t = convexTest(schema, modules)
  const asHost = t.withIdentity({ subject: "host" })
  const asA = t.withIdentity({ subject: "student-a" })
  const asB = t.withIdentity({ subject: "student-b" })
  const { deckId } = await asHost.mutation(api.decks.create, { title: "Quiz" })
  const goLive = async (mode?: "slides" | "game") =>
    await asHost.mutation(api.liveSessions.goLive, {
      deckId,
      deckTitle: "Quiz",
      markdown: "# Q1\n---\n# Q2",
      slideCount: 2,
      activeSlideIndex: 0,
      mode,
    })
  const { sessionId } = await goLive(opts?.mode ?? "game")
  await asA.mutation(api.players.join, { sessionId, name: "Ada" })
  await asB.mutation(api.players.join, { sessionId, name: "Bo" })

  const startQuestion = async (questionKey = Q1, slideIndex = 0) =>
    await asHost.mutation(api.game.startQuestion, {
      sessionId,
      questionKey,
      slideIndex,
      slideCount: 2,
      correctOptionIndex: 1,
      optionCount: 4,
      durationSec: 20,
    })
  /** Lets the scheduled 3-2-1 fire (called directly, like the scheduler). */
  const finishCountdown = async (questionKey = Q1) => {
    vi.setSystemTime(Date.now() + GAME_COUNTDOWN_MS)
    await t.mutation(internal.game.openAfterCountdown, {
      sessionId,
      questionKey,
    })
  }
  const answer = async (
    who: typeof asA,
    optionIndex: number,
    questionKey = Q1
  ) =>
    await who.mutation(api.questions.submit, {
      sessionId,
      questionKey,
      optionIndex,
      optionCount: 4,
    })
  const session = async () =>
    await asHost.query(api.liveSessions.get, { sessionId })
  const playersByName = async () => {
    const rows = await asHost.query(api.players.list, { sessionId })
    return Object.fromEntries(rows.map((row) => [row.name, row]))
  }
  return {
    t,
    asHost,
    asA,
    asB,
    sessionId,
    goLive,
    startQuestion,
    finishCountdown,
    answer,
    session,
    playersByName,
  }
}

describe("game phase machine", () => {
  test("a game session starts in the lobby", async () => {
    const { session } = await setup()
    expect(await session()).toMatchObject({ mode: "game", gamePhase: "lobby" })
  })

  test("only the host can drive the game", async () => {
    const { asA, sessionId } = await setup()
    await expect(
      asA.mutation(api.game.startQuestion, {
        sessionId,
        questionKey: Q1,
        slideIndex: 0,
        slideCount: 2,
        correctOptionIndex: 1,
        optionCount: 4,
        durationSec: 20,
      })
    ).rejects.toThrow("Only the presenter can do that.")
    await expect(asA.mutation(api.game.advance, { sessionId })).rejects.toThrow(
      "Only the presenter can do that."
    )
    await expect(asA.mutation(api.game.finish, { sessionId })).rejects.toThrow(
      "Only the presenter can do that."
    )
  })

  test("startQuestion runs a 3-2-1 countdown, then opens the question", async () => {
    const { startQuestion, finishCountdown, session } = await setup()
    await startQuestion(Q1, 1)
    expect(await session()).toMatchObject({
      gamePhase: "countdown",
      gameQuestionKey: Q1,
      activeSlideIndex: 1,
      phaseEndsAtMs: T0 + GAME_COUNTDOWN_MS,
    })

    await finishCountdown()
    const after = await session()
    expect(after?.gamePhase).toBe("question")
    expect(after?.openQuestionKey).toBe(Q1)
    expect(after?.phaseJobId).toBeUndefined()
  })

  test("answers are closed during the countdown", async () => {
    const { asA, startQuestion, answer } = await setup()
    await startQuestion()
    await expect(answer(asA, 1)).rejects.toThrow("not accepting answers")
  })

  test("a stale countdown job does nothing after the host skips ahead", async () => {
    const { t, asHost, sessionId, startQuestion, session } = await setup()
    await startQuestion()
    await asHost.mutation(api.game.advance, { sessionId })
    expect((await session())?.gamePhase).toBe("question")
    // The cancelled hop firing anyway (or late) must not reopen anything.
    await t.mutation(internal.game.openAfterCountdown, {
      sessionId,
      questionKey: Q1,
    })
    expect((await session())?.gamePhase).toBe("question")
  })

  test("the slides-mode question controls are locked in game mode", async () => {
    const { asHost, sessionId } = await setup()
    await expect(
      asHost.mutation(api.questions.start, {
        sessionId,
        questionKey: Q1,
        correctOptionIndex: 1,
      })
    ).rejects.toThrow("game mode")
  })
})

describe("game scoring", () => {
  test("reveal scores speed, tracks streaks, and snapshots prior rank", async () => {
    const {
      asHost,
      asA,
      asB,
      sessionId,
      startQuestion,
      finishCountdown,
      answer,
      session,
      playersByName,
    } = await setup()

    await startQuestion(Q1)
    await finishCountdown(Q1)
    await answer(asA, 1) // instant + correct → 1000
    vi.setSystemTime(Date.now() + 10_000)
    await answer(asB, 0) // wrong
    await asHost.mutation(api.game.advance, { sessionId })

    expect((await session())?.gamePhase).toBe("reveal")
    let players = await playersByName()
    expect(players.Ada).toMatchObject({
      playPoints: 1000,
      streak: 1,
      lastQuestionPoints: 1000,
      prevRank: 1,
    })
    expect(players.Bo).toMatchObject({
      playPoints: 0,
      streak: 0,
      lastQuestionPoints: 0,
      prevRank: 1, // tied on 0 before the round
    })

    await asHost.mutation(api.game.advance, { sessionId })
    expect((await session())?.gamePhase).toBe("leaderboard")

    await startQuestion(Q2, 1)
    await finishCountdown(Q2)
    await answer(asA, 1, Q2)
    await answer(asB, 1, Q2)
    await asHost.mutation(api.game.advance, { sessionId })

    players = await playersByName()
    // Second in a row: 1000 speed + 100 streak bonus.
    expect(players.Ada).toMatchObject({
      playPoints: 2100,
      streak: 2,
      lastQuestionPoints: 1100,
      prevRank: 1,
    })
    expect(players.Bo).toMatchObject({
      playPoints: 1000,
      streak: 1,
      lastQuestionPoints: 1000,
      prevRank: 2,
    })
  })

  test("the scheduled deadline reveals the round", async () => {
    const { t, sessionId, startQuestion, finishCountdown, session } =
      await setup()
    await startQuestion()
    await finishCountdown()
    vi.setSystemTime(Date.now() + 20_000)
    await t.mutation(internal.questions.expireScheduled, {
      sessionId,
      questionKey: Q1,
    })
    expect((await session())?.gamePhase).toBe("reveal")
  })

  test("answers after the deadline (plus grace) are rejected", async () => {
    const { asA, asB, startQuestion, finishCountdown, answer } = await setup()
    await startQuestion()
    await finishCountdown()
    vi.setSystemTime(Date.now() + 20_000 + SUBMIT_GRACE_MS)
    await answer(asA, 1) // inside the grace window
    vi.setSystemTime(Date.now() + 1)
    await expect(answer(asB, 1)).rejects.toThrow("Time's up")
  })

  test("a played question cannot be started again", async () => {
    const { asHost, sessionId, startQuestion, finishCountdown } = await setup()
    await startQuestion()
    await finishCountdown()
    await asHost.mutation(api.game.advance, { sessionId })
    await expect(startQuestion()).rejects.toThrow("already been played")
  })

  test("startQuestion is rejected while a round is in flight", async () => {
    const { startQuestion, finishCountdown } = await setup()
    await startQuestion(Q1)
    await expect(startQuestion(Q2)).rejects.toThrow("Finish the current question")
    await finishCountdown()
    await expect(startQuestion(Q2)).rejects.toThrow("Finish the current question")
  })
})

describe("game lifecycle", () => {
  test("finish mid-question settles the round and shows the podium", async () => {
    const {
      asHost,
      asA,
      sessionId,
      startQuestion,
      finishCountdown,
      answer,
      session,
      playersByName,
    } = await setup()
    await startQuestion()
    await finishCountdown()
    await answer(asA, 1)
    await asHost.mutation(api.game.finish, { sessionId })
    expect((await session())?.gamePhase).toBe("podium")
    expect((await playersByName()).Ada?.playPoints).toBe(1000)
  })

  test("playAgain returns to the lobby with scores and rounds wiped", async () => {
    const {
      asHost,
      asA,
      sessionId,
      startQuestion,
      finishCountdown,
      answer,
      session,
      playersByName,
    } = await setup()
    await startQuestion()
    await finishCountdown()
    await answer(asA, 1)
    await asHost.mutation(api.game.finish, { sessionId })
    await asHost.mutation(api.game.playAgain, { sessionId })

    expect(await session()).toMatchObject({ gamePhase: "lobby" })
    expect((await playersByName()).Ada).toMatchObject({ playPoints: 0, streak: 0 })
    expect(
      await asHost.query(api.questions.listStates, { sessionId })
    ).toHaveLength(0)
    // Same question is playable again.
    await startQuestion()
  })

  test("switching a slides session into a game resets earlier rounds", async () => {
    const { asHost, asA, sessionId, goLive, session, playersByName } =
      await setup({ mode: "slides" })
    await asHost.mutation(api.questions.start, {
      sessionId,
      questionKey: Q1,
      correctOptionIndex: 1,
    })
    await asA.mutation(api.questions.submit, {
      sessionId,
      questionKey: Q1,
      optionIndex: 1,
      optionCount: 4,
    })
    await asHost.mutation(api.questions.stop, { sessionId, questionKey: Q1 })
    expect((await playersByName()).Ada?.playPoints).toBeGreaterThan(0)

    await goLive("game")
    expect(await session()).toMatchObject({ mode: "game", gamePhase: "lobby" })
    expect((await playersByName()).Ada?.playPoints).toBe(0)
    expect(
      await asHost.query(api.questions.listStates, { sessionId })
    ).toHaveLength(0)
  })

  test("re-attaching without a mode keeps the game running", async () => {
    const { goLive, startQuestion, session } = await setup()
    await startQuestion()
    await goLive(undefined)
    expect((await session())?.gamePhase).toBe("countdown")
  })

  test("ending the session cancels the pending countdown", async () => {
    const { t, asHost, sessionId, startQuestion } = await setup()
    await startQuestion()
    await asHost.mutation(api.liveSessions.end, { sessionId })
    const jobs = await t.run(async (ctx) =>
      ctx.db.system.query("_scheduled_functions").collect()
    )
    const countdownJobs = jobs.filter((job) =>
      job.name.includes("openAfterCountdown")
    )
    expect(countdownJobs.every((job) => job.state.kind === "canceled")).toBe(true)
  })
})
