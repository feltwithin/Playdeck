import { v } from "convex/values"

import type { Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { mutation, query } from "./_generated/server"
import { resetGameData } from "./lib/gameState"
import { fail, requirePresenterSession, requireUser } from "./lib/identity"
import {
  generateJoinCode,
  JOIN_CODE_TTL_SECONDS,
  normalizeJoinCode,
} from "./lib/joinCodes"
import { replaceImportedSlideSource } from "./lib/slideSource"
import { nowIso } from "./lib/time"
import { clampSlideIndex } from "./lib/validation"

/**
 * Full session row, markdown included. Kept for clients loaded before
 * `getState` + `getMarkdown`; new code subscribes to those instead.
 */
export const get = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    return await ctx.db.get("liveSessions", args.sessionId)
  },
})

/**
 * Session row without the deck markdown. Slide changes, game phases and
 * picks patch this row often; leaving the markdown out keeps each update
 * pushed to every follower small.
 */
export const getState = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) return null
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { markdown, ...state } = session
    return state
  },
})

/**
 * Deck markdown frozen at go-live. Re-runs whenever the row changes, but
 * Convex only pushes a result that differs, so followers receive the deck
 * again only when the markdown itself changes.
 */
export const getMarkdown = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    return session?.markdown ?? null
  },
})

/**
 * Presenter's live session id and join code for a deck (durable
 * re-attach). Only these fields, so slide changes don't re-push it.
 */
export const getForDeck = query({
  args: { deckId: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db
      .query("liveSessions")
      .withIndex("by_presenterId_and_deckId_and_status", (q) =>
        q
          .eq("presenterId", user.uid)
          .eq("deckId", args.deckId)
          .eq("status", "live")
      )
      .first()
    if (!session) return null
    return { _id: session._id, joinCode: session.joinCode ?? null }
  },
})

/** Public lookup: short human code -> live session (24h TTL). */
export const resolveJoinCode = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const code = normalizeJoinCode(args.code)
    if (!code) return null
    const session = await ctx.db
      .query("liveSessions")
      .withIndex("by_joinCode_and_status", (q) =>
        q.eq("joinCode", code).eq("status", "live")
      )
      .first()
    if (!session) return null
    const updatedAt = Date.parse(session.updatedAt)
    if (
      Number.isFinite(updatedAt) &&
      Date.now() - updatedAt > JOIN_CODE_TTL_SECONDS * 1000
    ) {
      return null
    }
    return { sessionId: session._id }
  },
})

async function mintJoinCode(
  ctx: MutationCtx,
  excludeSessionId?: Id<"liveSessions">
): Promise<string> {
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = generateJoinCode()
    const taken = await ctx.db
      .query("liveSessions")
      .withIndex("by_joinCode_and_status", (q) =>
        q.eq("joinCode", code).eq("status", "live")
      )
      .first()
    if (!taken || taken._id === excludeSessionId) return code
  }
  fail("Could not allocate a code")
}

/**
 * Start or resume a live session for this presenter+deck. Existing live
 * sessions are updated in place; a missing join code is re-minted.
 */
export const goLive = mutation({
  args: {
    deckId: v.string(),
    deckTitle: v.string(),
    markdown: v.string(),
    slideCount: v.number(),
    activeSlideIndex: v.number(),
    /** Omitted = keep the existing session's mode (slides for new ones). */
    mode: v.optional(v.union(v.literal("slides"), v.literal("game"))),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    if (!args.deckId.trim()) fail("deckId is required")
    if (args.slideCount < 1 || !args.markdown.trim()) {
      fail("No slides to broadcast.")
    }
    const deckId = ctx.db.normalizeId("decks", args.deckId)
    const deck = deckId ? await ctx.db.get("decks", deckId) : null
    if (!deck || deck.ownerId !== user.uid) fail("Deck not found.")

    const idx = clampSlideIndex(args.activeSlideIndex, args.slideCount)
    const now = nowIso()
    const existing = await ctx.db
      .query("liveSessions")
      .withIndex("by_presenterId_and_deckId_and_status", (q) =>
        q
          .eq("presenterId", user.uid)
          .eq("deckId", args.deckId)
          .eq("status", "live")
      )
      .first()

    if (existing) {
      const code =
        existing.joinCode && existing.joinCode.length > 0
          ? existing.joinCode
          : await mintJoinCode(ctx, existing._id)
      const currentMode = existing.mode ?? "slides"
      const switchingMode = args.mode != null && args.mode !== currentMode
      if (switchingMode && existing.phaseJobId) {
        await ctx.scheduler.cancel(existing.phaseJobId)
      }
      if (switchingMode && args.mode === "game") {
        // A game starts from a clean slate: no leftover rounds or scores.
        await resetGameData(ctx, existing._id)
      }
      await ctx.db.patch("liveSessions", existing._id, {
        deckTitle: args.deckTitle,
        markdown: args.markdown,
        activeSlideIndex: idx,
        joinCode: code,
        updatedAt: now,
        ...(switchingMode
          ? {
              mode: args.mode,
              openQuestionKey: undefined,
              gamePhase: args.mode === "game" ? ("lobby" as const) : undefined,
              gameQuestionKey: undefined,
              phaseEndsAtMs: undefined,
              phaseJobId: undefined,
              isLobbyVisible: true,
            }
          : {}),
      })
      return { sessionId: existing._id, code }
    }

    const code = await mintJoinCode(ctx)
    const sessionId = await ctx.db.insert("liveSessions", {
      presenterId: user.uid,
      deckId: args.deckId,
      deckTitle: args.deckTitle,
      markdown: args.markdown,
      activeSlideIndex: idx,
      status: "live",
      isLobbyVisible: true,
      closedPollKeys: [],
      joinCode: code,
      ...(args.mode === "game"
        ? { mode: "game" as const, gamePhase: "lobby" as const }
        : {}),
      createdAt: now,
      updatedAt: now,
    })
    return { sessionId, code }
  },
})

export const updateSlideIndex = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    index: v.number(),
    slideCount: v.number(),
  },
  handler: async (ctx, args) => {
    if (args.slideCount < 1) return null
    const session = await requirePresenterSession(ctx, args.sessionId)
    await ctx.db.patch("liveSessions", session._id, {
      activeSlideIndex: clampSlideIndex(args.index, args.slideCount),
      updatedAt: nowIso(),
    })
    return null
  },
})

export const replaceImportedSource = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    markdown: v.string(),
    fromSrc: v.string(),
    toSrc: v.string(),
  },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const next = replaceImportedSlideSource(
      args.markdown,
      args.fromSrc,
      args.toSrc
    )
    if (next === args.markdown) return false
    await ctx.db.patch("liveSessions", session._id, {
      markdown: next,
      updatedAt: nowIso(),
    })
    return true
  },
})

/** End a live session and free its join code. Explicit End / Exit only. */
export const end = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const openStates = await ctx.db
      .query("questionStates")
      .withIndex("by_sessionId_and_status", (q) =>
        q.eq("sessionId", args.sessionId).eq("status", "open")
      )
      .take(50)
    for (const state of openStates) {
      if (state.expiryJobId) await ctx.scheduler.cancel(state.expiryJobId)
    }
    if (session.phaseJobId) await ctx.scheduler.cancel(session.phaseJobId)
    await ctx.db.patch("liveSessions", session._id, {
      status: "ended",
      joinCode: undefined,
      phaseJobId: undefined,
      updatedAt: nowIso(),
    })
    return null
  },
})

export const setLobbyVisible = mutation({
  args: { sessionId: v.id("liveSessions"), visible: v.boolean() },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    await ctx.db.patch("liveSessions", session._id, {
      isLobbyVisible: args.visible,
    })
    return null
  },
})

/** Rotate the join code on a live session. Taken = another live row holds it. */
export const changeJoinCode = mutation({
  args: { sessionId: v.id("liveSessions"), newCode: v.string() },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const newCode = normalizeJoinCode(args.newCode)
    if (!newCode) fail("Invalid code format (must be 6 digits)")
    if (session.status !== "live") fail("Session is not live.")
    if (session.joinCode === newCode) return { code: newCode }
    const taken = await ctx.db
      .query("liveSessions")
      .withIndex("by_joinCode_and_status", (q) =>
        q.eq("joinCode", newCode).eq("status", "live")
      )
      .first()
    if (taken && taken._id !== session._id) fail("Code is already in use")
    await ctx.db.patch("liveSessions", session._id, {
      joinCode: newCode,
      updatedAt: nowIso(),
    })
    return { code: newCode }
  },
})

/** Presenter toggle: students see their own result right after answering. */
export const setInstantFeedback = mutation({
  args: { sessionId: v.id("liveSessions"), enabled: v.boolean() },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    await ctx.db.patch("liveSessions", args.sessionId, {
      instantFeedback: args.enabled,
    })
    return null
  },
})

/** Presenter toggle: students must save a full name before joining. */
export const setRequireFullNames = mutation({
  args: { sessionId: v.id("liveSessions"), required: v.boolean() },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    await ctx.db.patch("liveSessions", args.sessionId, {
      requireFullNames: args.required,
    })
    return null
  },
})
