import { v } from "convex/values"

import { internal } from "./_generated/api"
import type { Doc } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { internalMutation, mutation } from "./_generated/server"
import { resetGameData } from "./lib/gameState"
import { fail, requirePresenterSession } from "./lib/identity"
import { nowIso } from "./lib/time"
import { clampSlideIndex, validateQuestionDuration } from "./lib/validation"
import {
  getState,
  isValidCorrectOptionIndex,
  openQuestion,
  revealAndSettle,
} from "./questions"

/**
 * Kahoot-style game loop on a `mode: "game"` live session:
 *
 *   lobby → countdown → question → reveal → leaderboard → countdown … → podium
 *
 * The server owns `gamePhase`; clients only render it. Timed hops
 * (countdown → question, question → reveal) run as scheduled mutations so
 * the room advances even if the host's tab stalls. Reveal and leaderboard
 * wait for the host, who usually talks through the explanation.
 */

/** "Get ready" 3-2-1 before answers open. */
export const GAME_COUNTDOWN_MS = 3000

type GamePhase = NonNullable<Doc<"liveSessions">["gamePhase"]>

async function requireGameSession(
  ctx: MutationCtx,
  sessionId: Doc<"liveSessions">["_id"]
): Promise<Doc<"liveSessions"> & { gamePhase: GamePhase }> {
  const session = await requirePresenterSession(ctx, sessionId)
  if (session.status !== "live") fail("Session is not live.")
  if (session.mode !== "game" || !session.gamePhase) {
    fail("This session is not in game mode.")
  }
  return { ...session, gamePhase: session.gamePhase }
}

async function cancelPhaseJob(
  ctx: MutationCtx,
  session: Doc<"liveSessions">
): Promise<void> {
  if (session.phaseJobId) await ctx.scheduler.cancel(session.phaseJobId)
}

/**
 * Client clock sync. A mutation (not a query) because queries must not read
 * the wall clock; clients estimate their offset from the round-trip midpoint.
 */
export const serverNow = mutation({
  args: {},
  handler: async () => Date.now(),
})

/**
 * Host picks the next question: move the room to it and start the 3-2-1.
 * Allowed from the lobby or between questions.
 */
export const startQuestion = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    slideIndex: v.number(),
    slideCount: v.number(),
    correctOptionIndex: v.number(),
    optionCount: v.number(),
    durationSec: v.number(),
  },
  handler: async (ctx, args) => {
    const session = await requireGameSession(ctx, args.sessionId)
    if (!args.questionKey) fail("Missing question.")
    if (
      session.gamePhase !== "lobby" &&
      session.gamePhase !== "reveal" &&
      session.gamePhase !== "leaderboard"
    ) {
      fail("Finish the current question first.")
    }
    const duration = validateQuestionDuration(args.durationSec)
    if (!duration.ok) fail(duration.error)
    if (
      !isValidCorrectOptionIndex(args.correctOptionIndex) ||
      args.correctOptionIndex >= args.optionCount
    ) {
      fail("Invalid correct option.")
    }
    const existing = await getState(ctx, session._id, args.questionKey)
    if (existing && existing.status !== "idle") {
      fail("This question has already been played.")
    }
    // Idle row carries the answer key + timer until the countdown opens it.
    if (existing) {
      await ctx.db.patch("questionStates", existing._id, {
        correctOptionIndex: args.correctOptionIndex,
        durationSec: duration.durationSec,
      })
    } else {
      await ctx.db.insert("questionStates", {
        sessionId: session._id,
        questionKey: args.questionKey,
        status: "idle",
        correctOptionIndex: args.correctOptionIndex,
        durationSec: duration.durationSec,
      })
    }
    const phaseEndsAtMs = Date.now() + GAME_COUNTDOWN_MS
    const phaseJobId = await ctx.scheduler.runAt(
      phaseEndsAtMs,
      internal.game.openAfterCountdown,
      { sessionId: session._id, questionKey: args.questionKey }
    )
    await cancelPhaseJob(ctx, session)
    await ctx.db.patch("liveSessions", session._id, {
      activeSlideIndex:
        args.slideCount >= 1
          ? clampSlideIndex(args.slideIndex, args.slideCount)
          : session.activeSlideIndex,
      isLobbyVisible: false,
      gamePhase: "countdown",
      gameQuestionKey: args.questionKey,
      phaseEndsAtMs,
      phaseJobId,
      updatedAt: nowIso(),
    })
    return null
  },
})

/** countdown → question. Shared by the scheduled hop and a host skip. */
async function openCountdownQuestion(
  ctx: MutationCtx,
  session: Doc<"liveSessions">
): Promise<void> {
  const questionKey = session.gameQuestionKey
  if (!questionKey) fail("No question is queued.")
  const state = await getState(ctx, session._id, questionKey)
  if (!state || state.status !== "idle") fail("This question is not queued.")
  await openQuestion(ctx, session, {
    questionKey,
    durationSec: state.durationSec ?? null,
    correctOptionIndex: state.correctOptionIndex ?? null,
  })
  await ctx.db.patch("liveSessions", session._id, {
    gamePhase: "question",
    phaseEndsAtMs: undefined,
    phaseJobId: undefined,
  })
}

/** Scheduled countdown hop. No-ops if the host already moved on. */
export const openAfterCountdown = internalMutation({
  args: { sessionId: v.id("liveSessions"), questionKey: v.string() },
  handler: async (ctx, args) => {
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (
      !session ||
      session.status !== "live" ||
      session.mode !== "game" ||
      session.gamePhase !== "countdown" ||
      session.gameQuestionKey !== args.questionKey
    ) {
      return null
    }
    await openCountdownQuestion(ctx, session)
    return null
  },
})

/**
 * Host "Next" within a round: skip the countdown, end the question early,
 * or go from the answer reveal to the leaderboard. Moving to the next
 * question is `startQuestion`; ending the game is `finish`.
 */
export const advance = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requireGameSession(ctx, args.sessionId)
    switch (session.gamePhase) {
      case "countdown":
        await cancelPhaseJob(ctx, session)
        await openCountdownQuestion(ctx, session)
        return null
      case "question": {
        const questionKey = session.gameQuestionKey
        const state = questionKey
          ? await getState(ctx, session._id, questionKey)
          : null
        if (!state) fail("No question is open.")
        if (state.status === "revealed" && state.awardsSettled === true) {
          await ctx.db.patch("liveSessions", session._id, { gamePhase: "reveal" })
          return null
        }
        await revealAndSettle(ctx, session, state)
        return null
      }
      case "reveal":
        await ctx.db.patch("liveSessions", session._id, {
          gamePhase: "leaderboard",
        })
        return null
      default:
        fail("Pick the next question or finish the game.")
    }
  },
})

/** End the game on the podium. Settles an in-flight question first. */
export const finish = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requireGameSession(ctx, args.sessionId)
    if (session.gamePhase === "podium") return null
    await cancelPhaseJob(ctx, session)
    if (session.gamePhase === "question" && session.gameQuestionKey) {
      const state = await getState(ctx, session._id, session.gameQuestionKey)
      if (state && !(state.status === "revealed" && state.awardsSettled)) {
        await revealAndSettle(ctx, session, state)
      }
    }
    await ctx.db.patch("liveSessions", session._id, {
      gamePhase: "podium",
      phaseEndsAtMs: undefined,
      phaseJobId: undefined,
      updatedAt: nowIso(),
    })
    return null
  },
})

/** "Play again": same room and players, scores and answers wiped. */
export const playAgain = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requireGameSession(ctx, args.sessionId)
    await cancelPhaseJob(ctx, session)
    await resetGameData(ctx, session._id)
    await ctx.db.patch("liveSessions", session._id, {
      gamePhase: "lobby",
      gameQuestionKey: undefined,
      openQuestionKey: undefined,
      phaseEndsAtMs: undefined,
      phaseJobId: undefined,
      isLobbyVisible: true,
      updatedAt: nowIso(),
    })
    return null
  },
})
