import { v } from "convex/values"

import { internal } from "./_generated/api"
import type { Doc, Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { internalMutation, mutation, query } from "./_generated/server"
import { rankPlayers } from "./lib/gameRanking"
import { fail, requirePresenterSession, requireUser } from "./lib/identity"
import {
  kahootStreakBonus,
  questionSpeedWindowMs,
  scoreKahootAnswer,
} from "./lib/kahootScore"
import {
  computeExtendedDeadline,
  MAX_QUESTION_DURATION_SEC,
  QUESTION_EXTEND_DEFAULT_SEC,
  validatePollVote,
  validateQuestionDuration,
} from "./lib/validation"

const MAX_SUBMISSIONS = 1000
const MAX_STATES = 100
const MAX_PLAYERS = 500
/** Cap on a typed answer's LaTeX (a 6×6 matrix of short cells fits easily). */
const MAX_ANSWER_LATEX_LENGTH = 4000

/**
 * Answers may land this long after deadlineMs: covers the network hop for a
 * click made as the timer hits zero. Speed scoring still clamps to the window.
 */
export const SUBMIT_GRACE_MS = 500

type QuestionState = Doc<"questionStates">

export const listStates = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    return await ctx.db
      .query("questionStates")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .take(MAX_STATES)
  },
})

/**
 * Presenter sees every answer; guests only see their own rows.
 */
export const listSubmissions = query({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) return []
    const isPresenter = session.presenterId === user.uid
    if (args.questionKey) {
      if (isPresenter) {
        return await ctx.db
          .query("questionSubmissions")
          .withIndex("by_sessionId_and_questionKey", (q) =>
            q
              .eq("sessionId", args.sessionId)
              .eq("questionKey", args.questionKey!)
          )
          .take(MAX_SUBMISSIONS)
      }
      return await ctx.db
        .query("questionSubmissions")
        .withIndex("by_sessionId_and_uid_and_questionKey", (q) =>
          q
            .eq("sessionId", args.sessionId)
            .eq("uid", user.uid)
            .eq("questionKey", args.questionKey!)
        )
        .take(MAX_SUBMISSIONS)
    }
    if (isPresenter) {
      return await ctx.db
        .query("questionSubmissions")
        .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
        .take(MAX_SUBMISSIONS)
    }
    return await ctx.db
      .query("questionSubmissions")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", user.uid)
      )
      .take(MAX_SUBMISSIONS)
  },
})

export const listResults = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    return await ctx.db
      .query("questionResults")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .take(MAX_STATES)
  },
})

export async function getState(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string
): Promise<QuestionState | null> {
  return await ctx.db
    .query("questionStates")
    .withIndex("by_sessionId_and_questionKey", (q) =>
      q.eq("sessionId", sessionId).eq("questionKey", questionKey)
    )
    .first()
}

async function readSubmissions(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string
): Promise<Doc<"questionSubmissions">[]> {
  return await ctx.db
    .query("questionSubmissions")
    .withIndex("by_sessionId_and_questionKey", (q) =>
      q.eq("sessionId", sessionId).eq("questionKey", questionKey)
    )
    .take(MAX_SUBMISSIONS)
}

async function scheduleExpiry(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string,
  deadlineMs: number | null
): Promise<Id<"_scheduled_functions"> | undefined> {
  if (deadlineMs == null) return undefined
  return await ctx.scheduler.runAt(
    deadlineMs,
    internal.questions.expireScheduled,
    { sessionId, questionKey }
  )
}

async function cancelExpiry(
  ctx: MutationCtx,
  state: QuestionState
): Promise<void> {
  if (state.expiryJobId) await ctx.scheduler.cancel(state.expiryJobId)
}

/** Kahoot speed points for each correct uid (first answer per uid wins). */
async function settleAwards(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string,
  state: QuestionState,
  correctOptionIndex: number | null,
  revealAtMs: number
): Promise<number> {
  if (correctOptionIndex == null) return 0
  const submissions = await readSubmissions(ctx, sessionId, questionKey)
  const durationMs = questionSpeedWindowMs({
    openedAtMs: state.openedAtMs,
    deadlineMs: state.deadlineMs,
    durationSec: state.durationSec,
    revealedAtMs: revealAtMs,
  })
  const firstByUid = new Map<string, Doc<"questionSubmissions">>()
  for (const submission of submissions) {
    if (submission.optionIndex !== correctOptionIndex) continue
    if (!submission.uid) continue
    if (!firstByUid.has(submission.uid)) firstByUid.set(submission.uid, submission)
  }
  if (firstByUid.size === 0) return 0
  const players = await ctx.db
    .query("players")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(MAX_PLAYERS)
  const playerByUid = new Map(players.map((player) => [player.uid, player]))
  let awardedCount = 0
  for (const [uid, submission] of firstByUid) {
    const player = playerByUid.get(uid)
    if (!player) continue
    const elapsedMs =
      submission.submittedAtMs != null && state.openedAtMs != null
        ? submission.submittedAtMs - state.openedAtMs
        : null
    const points = scoreKahootAnswer({
      correct: true,
      elapsedMs,
      durationMs,
    })
    if (points <= 0) continue
    await ctx.db.patch("players", player._id, {
      playPoints: player.playPoints + points,
    })
    awardedCount++
  }
  return awardedCount
}

/**
 * Game-mode settle: speed points + streak bonus for correct answers, streak
 * reset for everyone else, and a pre-round rank snapshot for ▲/▼ deltas.
 * Touches every player row (one write each), never a shared document.
 */
async function settleGameRound(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string,
  state: QuestionState,
  correctOptionIndex: number | null,
  revealAtMs: number
): Promise<number> {
  const submissions = await readSubmissions(ctx, sessionId, questionKey)
  const durationMs = questionSpeedWindowMs({
    openedAtMs: state.openedAtMs,
    deadlineMs: state.deadlineMs,
    durationSec: state.durationSec,
    revealedAtMs: revealAtMs,
  })
  const firstByUid = new Map<string, Doc<"questionSubmissions">>()
  for (const submission of submissions) {
    if (!firstByUid.has(submission.uid)) firstByUid.set(submission.uid, submission)
  }
  const players = await ctx.db
    .query("players")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(MAX_PLAYERS)
  const ranksBefore = rankPlayers(players)
  let awardedCount = 0
  for (const player of players) {
    const submission = firstByUid.get(player.uid)
    const correct =
      correctOptionIndex != null && submission?.optionIndex === correctOptionIndex
    const streak = correct ? (player.streak ?? 0) + 1 : 0
    let points = 0
    if (correct) {
      const elapsedMs =
        submission.submittedAtMs != null && state.openedAtMs != null
          ? submission.submittedAtMs - state.openedAtMs
          : null
      points =
        scoreKahootAnswer({ correct: true, elapsedMs, durationMs }) +
        kahootStreakBonus(streak)
      awardedCount++
    }
    await ctx.db.patch("players", player._id, {
      playPoints: player.playPoints + points,
      streak,
      lastQuestionPoints: points,
      prevRank: ranksBefore.get(player.uid),
    })
  }
  return awardedCount
}

/** Room-readable reveal aggregates (counts only, never answer rows). */
async function publishResult(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string,
  correctOptionIndex: number | null
): Promise<void> {
  const submissions = await readSubmissions(ctx, sessionId, questionKey)
  const maxIdx = submissions.reduce(
    (max, submission) => Math.max(max, submission.optionIndex),
    -1
  )
  const counts = Array.from({ length: Math.max(maxIdx + 1, 1) }, () => 0)
  const voters = new Set<string>()
  for (const submission of submissions) {
    if (submission.optionIndex >= 0 && submission.optionIndex < counts.length) {
      counts[submission.optionIndex]! += 1
    }
    if (submission.uid) voters.add(submission.uid)
  }
  const existing = await ctx.db
    .query("questionResults")
    .withIndex("by_sessionId_and_questionKey", (q) =>
      q.eq("sessionId", sessionId).eq("questionKey", questionKey)
    )
    .first()
  if (existing) {
    await ctx.db.patch("questionResults", existing._id, {
      counts,
      answeredCount: voters.size,
      correctOptionIndex: correctOptionIndex ?? undefined,
    })
    return
  }
  await ctx.db.insert("questionResults", {
    sessionId,
    questionKey,
    counts,
    answeredCount: voters.size,
    correctOptionIndex: correctOptionIndex ?? undefined,
  })
}

/**
 * Reveal + settle awards + publish aggregates in one transaction.
 * Idempotence is the caller's job: only call once per unsettled state.
 */
export async function revealAndSettle(
  ctx: MutationCtx,
  session: Doc<"liveSessions">,
  state: QuestionState,
  correctOptionIndexOverride?: number | null
): Promise<number> {
  const correct =
    correctOptionIndexOverride ?? state.correctOptionIndex ?? null
  const revealAtMs = Date.now()
  await cancelExpiry(ctx, state)
  await ctx.db.patch("questionStates", state._id, {
    status: "revealed",
    awardsSettled: true,
    revealedAtMs: revealAtMs,
    expiryJobId: undefined,
  })
  const isGameRound =
    session.mode === "game" && session.gameQuestionKey === state.questionKey
  if (session.openQuestionKey === state.questionKey || isGameRound) {
    await ctx.db.patch("liveSessions", session._id, {
      openQuestionKey: undefined,
      ...(isGameRound
        ? { gamePhase: "reveal" as const, phaseEndsAtMs: undefined }
        : {}),
    })
  }
  const settle = isGameRound ? settleGameRound : settleAwards
  const awardedCount = await settle(
    ctx,
    session._id,
    state.questionKey,
    state,
    correct,
    revealAtMs
  )
  await publishResult(ctx, session._id, state.questionKey, correct)
  return awardedCount
}

export const start = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    durationSec: v.optional(v.number()),
    correctOptionIndex: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    if (!args.questionKey) fail("Missing question.")
    failIfGameMode(session)
    let durationSec: number | null = null
    if (args.durationSec != null) {
      const check = validateQuestionDuration(args.durationSec)
      if (!check.ok) fail(check.error)
      durationSec = check.durationSec
    }
    const correctOptionIndex = args.correctOptionIndex ?? null
    if (correctOptionIndex != null && !isValidCorrectOptionIndex(correctOptionIndex)) {
      fail("Invalid correct option.")
    }
    await openQuestion(ctx, session, {
      questionKey: args.questionKey,
      durationSec,
      correctOptionIndex,
    })
    return null
  },
})

/** Game sessions open questions only through the phase machine (convex/game.ts). */
function failIfGameMode(session: Doc<"liveSessions">): void {
  if (session.mode === "game") {
    fail("This session is in game mode. Use the game controls instead.")
  }
}

export function isValidCorrectOptionIndex(index: number): boolean {
  return Number.isInteger(index) && index >= 0 && index <= 20
}

/**
 * Open (or re-open an idle) question: one open question per session,
 * revealed questions stay closed. Shared by `start` and the game countdown.
 * Returns the deadline (null = untimed).
 */
export async function openQuestion(
  ctx: MutationCtx,
  session: Doc<"liveSessions">,
  args: {
    questionKey: string
    durationSec: number | null
    correctOptionIndex: number | null
  }
): Promise<{ deadlineMs: number | null }> {
  const sessionId = session._id
  const { questionKey, durationSec, correctOptionIndex } = args
  const openStates = await ctx.db
    .query("questionStates")
    .withIndex("by_sessionId_and_status", (q) =>
      q.eq("sessionId", sessionId).eq("status", "open")
    )
    .take(MAX_STATES)
  if (openStates.some((state) => state.questionKey !== questionKey)) {
    fail("Another question is already open. Stop it before starting a new one.")
  }
  const state = await getState(ctx, sessionId, questionKey)
  if (state?.status === "revealed") {
    fail("This question has already been revealed.")
  }
  if (state?.status === "open" && session.openQuestionKey === questionKey) {
    return { deadlineMs: state.deadlineMs ?? null }
  }
  const openedAtMs = Date.now()
  const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000
  const expiryJobId = await scheduleExpiry(ctx, sessionId, questionKey, deadlineMs)
  const fields = {
    status: "open" as const,
    openedAtMs,
    deadlineMs: deadlineMs ?? undefined,
    durationSec: durationSec ?? undefined,
    correctOptionIndex: correctOptionIndex ?? undefined,
    awardsSettled: false,
    expiryJobId,
  }
  if (state) {
    await cancelExpiry(ctx, state)
    await ctx.db.patch("questionStates", state._id, fields)
  } else {
    await ctx.db.insert("questionStates", { sessionId, questionKey, ...fields })
  }
  await ctx.db.patch("liveSessions", sessionId, { openQuestionKey: questionKey })
  return { deadlineMs }
}

export const stop = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    correctOptionIndex: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) fail("This question has not been started yet.")
    if (state.status === "revealed" && state.awardsSettled === true) {
      return { awardedCount: 0 }
    }
    const awardedCount = await revealAndSettle(
      ctx,
      session,
      state,
      args.correctOptionIndex
    )
    return { awardedCount }
  },
})

async function expireInternal(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">,
  questionKey: string,
  nowMs: number,
  correctOptionIndexOverride?: number
): Promise<{ awardedCount: number; expired: boolean }> {
  const state = await getState(ctx, sessionId, questionKey)
  if (!state) fail("This question has not been started yet.")
  const settled = state.awardsSettled === true
  if (state.status === "revealed" && settled) {
    return { awardedCount: 0, expired: false }
  }
  if (!(state.status === "revealed" && !settled)) {
    if (state.status !== "open") fail("This question is not open.")
    if (state.deadlineMs == null || Number.isNaN(state.deadlineMs)) {
      fail("This question has no deadline yet.")
    }
    if (nowMs < state.deadlineMs) {
      fail("not-expired: deadline has not passed yet.")
    }
  }
  const session = await ctx.db.get("liveSessions", sessionId)
  if (!session) fail("Session not found.")
  const awardedCount = await revealAndSettle(
    ctx,
    session,
    state,
    correctOptionIndexOverride
  )
  return { awardedCount, expired: true }
}

/** Presenter-path auto-expiry: full reveal + awards + session cleanup. */
export const expire = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    correctOptionIndex: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    return await expireInternal(
      ctx,
      args.sessionId,
      args.questionKey,
      Date.now(),
      args.correctOptionIndex
    )
  },
})

/**
 * Scheduled deadline expiry. No-ops unless the question is still awaiting
 * settlement, so a presenter stop/restart always wins.
 */
export const expireScheduled = internalMutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
  },
  handler: async (ctx, args) => {
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) return null
    if (state.status === "revealed" && state.awardsSettled === true) return null
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) return null
    await revealAndSettle(ctx, session, state)
    return null
  },
})

/**
 * Audience fallback: any client may flip open -> revealed once the stored
 * deadline has passed. Status-only; the presenter (or the scheduled job)
 * settles awards later.
 */
export const closeExpired = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
  },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) fail("This question has not been started yet.")
    if (state.status === "revealed") return { closed: false }
    if (state.status !== "open") fail("This question is not open.")
    if (state.deadlineMs == null || Number.isNaN(state.deadlineMs)) {
      fail("This question has no deadline yet.")
    }
    if (Date.now() < state.deadlineMs) {
      fail("not-expired: deadline has not passed yet.")
    }
    await ctx.db.patch("questionStates", state._id, { status: "revealed" })
    return { closed: true }
  },
})

/**
 * Bump an open question's deadlineMs by extraSec (default +10s), clamped so
 * the total open time never exceeds MAX_QUESTION_DURATION_SEC from openedAtMs.
 */
export const extendDeadline = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    extraSec: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    if (!args.questionKey) fail("Missing question.")
    const extraSec = args.extraSec ?? QUESTION_EXTEND_DEFAULT_SEC
    if (
      !Number.isInteger(extraSec) ||
      extraSec <= 0 ||
      extraSec > MAX_QUESTION_DURATION_SEC
    ) {
      fail(`Extension must be 1-${MAX_QUESTION_DURATION_SEC}s.`)
    }
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) fail("This question has not been started yet.")
    if (state.status !== "open") fail("Only an open question can be extended.")
    const computed = computeExtendedDeadline({
      openedAtMs: state.openedAtMs,
      deadlineMs: state.deadlineMs,
      extraSec,
    })
    if (!computed.ok) fail(computed.error)
    const expiryJobId = await scheduleExpiry(
      ctx,
      args.sessionId,
      args.questionKey,
      computed.deadlineMs
    )
    await cancelExpiry(ctx, state)
    await ctx.db.patch("questionStates", state._id, {
      deadlineMs: computed.deadlineMs,
      expiryJobId,
    })
    return { deadlineMs: computed.deadlineMs, clamped: computed.clamped }
  },
})

/**
 * Start a countdown on an already-open untimed question. Rejects if a
 * deadline already exists — use extendDeadline (+10s) instead.
 */
export const setDeadline = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    durationSec: v.number(),
  },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    if (!args.questionKey) fail("Missing question.")
    const check = validateQuestionDuration(args.durationSec)
    if (!check.ok) fail(check.error)
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) fail("This question has not been started yet.")
    if (state.status !== "open") fail("Only an open question can get a timer.")
    if (state.deadlineMs != null) {
      fail("This question already has a timer. Use +10s to add time.")
    }
    const openedAtMs = Date.now()
    const deadlineMs = openedAtMs + check.durationSec * 1000
    const expiryJobId = await scheduleExpiry(
      ctx,
      args.sessionId,
      args.questionKey,
      deadlineMs
    )
    await cancelExpiry(ctx, state)
    await ctx.db.patch("questionStates", state._id, {
      openedAtMs,
      deadlineMs,
      durationSec: check.durationSec,
      expiryJobId,
    })
    return { deadlineMs }
  },
})

/**
 * Reopen a question with a fresh window and clear its previous answers and
 * reveal aggregates so the next round starts clean.
 */
export const restart = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    durationSec: v.optional(v.number()),
    correctOptionIndex: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    if (!args.questionKey) fail("Missing question.")
    failIfGameMode(session)
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state) fail("This question has not been started yet.")
    if (state.status !== "open" && state.status !== "revealed") {
      fail("This question has not been started yet.")
    }
    const openStates = await ctx.db
      .query("questionStates")
      .withIndex("by_sessionId_and_status", (q) =>
        q.eq("sessionId", args.sessionId).eq("status", "open")
      )
      .take(MAX_STATES)
    if (openStates.some((open) => open.questionKey !== args.questionKey)) {
      fail(
        "Another question is already open. Stop it before restarting this one."
      )
    }
    const wantedDuration = args.durationSec ?? state.durationSec
    let durationSec: number | null = null
    if (wantedDuration != null) {
      const check = validateQuestionDuration(wantedDuration)
      if (!check.ok) fail(check.error)
      durationSec = check.durationSec
    }
    if (args.correctOptionIndex != null) {
      if (
        !Number.isInteger(args.correctOptionIndex) ||
        args.correctOptionIndex < 0 ||
        args.correctOptionIndex > 20
      ) {
        fail("Invalid correct option.")
      }
      if (
        state.correctOptionIndex != null &&
        args.correctOptionIndex !== state.correctOptionIndex
      ) {
        fail("The correct answer is locked once set.")
      }
    }
    const correctOptionIndex =
      args.correctOptionIndex ?? state.correctOptionIndex ?? null

    const submissions = await readSubmissions(
      ctx,
      args.sessionId,
      args.questionKey
    )
    for (const submission of submissions) {
      await ctx.db.delete("questionSubmissions", submission._id)
    }
    const result = await ctx.db
      .query("questionResults")
      .withIndex("by_sessionId_and_questionKey", (q) =>
        q.eq("sessionId", args.sessionId).eq("questionKey", args.questionKey)
      )
      .first()
    if (result) await ctx.db.delete("questionResults", result._id)

    const openedAtMs = Date.now()
    const deadlineMs = durationSec == null ? null : openedAtMs + durationSec * 1000
    const expiryJobId = await scheduleExpiry(
      ctx,
      args.sessionId,
      args.questionKey,
      deadlineMs
    )
    await cancelExpiry(ctx, state)
    await ctx.db.patch("questionStates", state._id, {
      status: "open",
      openedAtMs,
      deadlineMs: deadlineMs ?? undefined,
      durationSec: durationSec ?? undefined,
      correctOptionIndex: correctOptionIndex ?? undefined,
      awardsSettled: false,
      revealedAtMs: undefined,
      expiryJobId,
    })
    await ctx.db.patch("liveSessions", session._id, {
      openQuestionKey: args.questionKey,
    })
    return { deadlineMs, clearedSubmissions: submissions.length }
  },
})

export const submit = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    optionIndex: v.number(),
    optionCount: v.number(),
    answerLatex: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const valid = validatePollVote(args)
    if (!valid.ok) fail(valid.error)
    if (
      args.answerLatex != null &&
      (args.answerLatex.trim() === "" ||
        args.answerLatex.length > MAX_ANSWER_LATEX_LENGTH)
    ) {
      fail("That answer is empty or too long.")
    }
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) fail("Session not found.")
    if (session.presenterId === user.uid) {
      fail("Presenters cannot answer their own questions.")
    }
    const state = await getState(ctx, args.sessionId, args.questionKey)
    if (!state || state.status !== "open") {
      fail("This question is not accepting answers right now.")
    }
    // The expiry job can lag the deadline; don't let answers slip into that gap.
    if (
      state.deadlineMs != null &&
      Date.now() > state.deadlineMs + SUBMIT_GRACE_MS
    ) {
      fail("Time's up — this question is no longer accepting answers.")
    }
    const existing = await ctx.db
      .query("questionSubmissions")
      .withIndex("by_sessionId_and_uid_and_questionKey", (q) =>
        q
          .eq("sessionId", args.sessionId)
          .eq("uid", user.uid)
          .eq("questionKey", args.questionKey)
      )
      .first()
    if (existing) fail("You have already answered this question.")
    await ctx.db.insert("questionSubmissions", {
      sessionId: args.sessionId,
      uid: user.uid,
      questionKey: args.questionKey,
      optionIndex: args.optionIndex,
      submittedAtMs: Date.now(),
      ...(args.answerLatex != null ? { answerLatex: args.answerLatex } : {}),
    })
    return null
  },
})
