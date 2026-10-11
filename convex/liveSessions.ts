import { v } from "convex/values"

import type { Doc, Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { mutation, query } from "./_generated/server"
import {
  type AppCtx,
  fail,
  requirePresenterSession,
  requireUser,
} from "./lib/identity"
import {
  generateJoinCode,
  JOIN_CODE_TTL_SECONDS,
  normalizeJoinCode,
} from "./lib/joinCodes"
import { replaceImportedSlideSource } from "./lib/slideSource"
import { nowIso } from "./lib/time"
import { clampSlideIndex } from "./lib/validation"

async function readDeck(ctx: AppCtx, sessionId: Id<"liveSessions">) {
  return await ctx.db
    .query("liveSessionDecks")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .unique()
}

/** Write the session's deck, and drop a pre-`liveSessionDecks` copy from the row. */
async function writeDeck(
  ctx: MutationCtx,
  session: Pick<Doc<"liveSessions">, "_id" | "markdown">,
  markdown: string
) {
  const deck = await readDeck(ctx, session._id)
  if (deck) await ctx.db.patch("liveSessionDecks", deck._id, { markdown })
  else await ctx.db.insert("liveSessionDecks", { sessionId: session._id, markdown })
  if (session.markdown !== undefined) {
    await ctx.db.patch("liveSessions", session._id, { markdown: undefined })
  }
}

/**
 * Session row (the deck markdown lives in `liveSessionDecks`). Slide
 * changes and picks patch this row often, so it stays small.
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
 * Deck markdown frozen at go-live. Reads only `liveSessionDecks`, so slide
 * changes on the session row don't re-run it.
 */
export const getMarkdown = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const deck = await readDeck(ctx, args.sessionId)
    if (deck) return deck.markdown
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
      await ctx.db.patch("liveSessions", existing._id, {
        deckTitle: args.deckTitle,
        activeSlideIndex: idx,
        joinCode: code,
        updatedAt: now,
      })
      await writeDeck(ctx, existing, args.markdown)
      return { sessionId: existing._id, code }
    }

    const code = await mintJoinCode(ctx)
    const sessionId = await ctx.db.insert("liveSessions", {
      presenterId: user.uid,
      deckId: args.deckId,
      deckTitle: args.deckTitle,
      activeSlideIndex: idx,
      status: "live",
      isLobbyVisible: true,
      closedPollKeys: [],
      joinCode: code,
      createdAt: now,
      updatedAt: now,
    })
    await ctx.db.insert("liveSessionDecks", { sessionId, markdown: args.markdown })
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
    await writeDeck(ctx, session, next)
    await ctx.db.patch("liveSessions", session._id, { updatedAt: nowIso() })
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
    await ctx.db.patch("liveSessions", session._id, {
      status: "ended",
      joinCode: undefined,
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
