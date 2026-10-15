import { v } from "convex/values"

import { mutation, query } from "./_generated/server"
import { fail, requirePresenterSession, requireUser } from "./lib/identity"
import { JOIN_CODE_TTL_SECONDS } from "./lib/joinCodes"

const MAX_PLAYERS = 500
/** Matches the /join input cap; enforced here so leaderboards stay tidy. */
const MAX_NAME_LENGTH = 20

export const list = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    return await ctx.db
      .query("players")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .take(MAX_PLAYERS)
  },
})

/**
 * The caller's own player row. Students follow this instead of `list`, so a
 * classmate joining or the points update at a reveal re-runs only the rows
 * that changed for them, not the whole class for everyone.
 */
export const me = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    return await ctx.db
      .query("players")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", user.uid)
      )
      .first()
  },
})

/** Whether another player in the session already uses this name. */
export const nameTaken = query({
  args: { sessionId: v.id("liveSessions"), name: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const wanted = args.name.trim().toLowerCase()
    const rows = await ctx.db
      .query("players")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .take(MAX_PLAYERS)
    return rows.some(
      (p) => p.uid !== user.uid && p.name.trim().toLowerCase() === wanted
    )
  },
})

/** Recent player rows checked when looking for a session to rejoin. */
const RESUME_LOOKBACK = 20

/**
 * The live session this student is still a player in, so /join can put
 * them back in after a reload. Kicked players have no row and ended or
 * stale sessions (same 24h window as join codes) are skipped.
 */
export const myActiveSession = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const rows = await ctx.db
      .query("players")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(RESUME_LOOKBACK)
    for (const row of rows) {
      const session = await ctx.db.get("liveSessions", row.sessionId)
      if (!session || session.status !== "live") continue
      const updatedAt = Date.parse(session.updatedAt)
      if (
        Number.isFinite(updatedAt) &&
        Date.now() - updatedAt > JOIN_CODE_TTL_SECONDS * 1000
      ) {
        continue
      }
      return { sessionId: session._id, name: row.name }
    }
    return null
  },
})

/** Join (or rename in) a live session. Idempotent per identity. */
export const join = mutation({
  args: { sessionId: v.id("liveSessions"), name: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) fail("Session not found.")
    if (session.presenterId === user.uid) return null
    const existing = await ctx.db
      .query("players")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", user.uid)
      )
      .first()
    if (session.requireFullNames && !existing) {
      const fullName = await ctx.db
        .query("studentNames")
        .withIndex("by_uid", (q) => q.eq("uid", user.uid))
        .unique()
      if (!fullName) fail("Enter your full name to join this session.")
    }
    const trimmed = args.name.trim().slice(0, MAX_NAME_LENGTH)
    if (existing) {
      if (trimmed && existing.name !== trimmed) {
        await ctx.db.patch("players", existing._id, { name: trimmed })
      }
      return null
    }
    await ctx.db.insert("players", {
      sessionId: args.sessionId,
      uid: user.uid,
      name: trimmed || "Player",
      playPoints: 0,
    })
    return null
  },
})

/** Presenter moderation: remove a player and their votes/answers. */
export const kick = mutation({
  args: { sessionId: v.id("liveSessions"), targetUid: v.string() },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    const votes = await ctx.db
      .query("pollVotes")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", args.targetUid)
      )
      .take(MAX_PLAYERS)
    for (const vote of votes) await ctx.db.delete("pollVotes", vote._id)
    const submissions = await ctx.db
      .query("questionSubmissions")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", args.targetUid)
      )
      .take(MAX_PLAYERS)
    for (const submission of submissions) {
      await ctx.db.delete("questionSubmissions", submission._id)
    }
    const player = await ctx.db
      .query("players")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", args.sessionId).eq("uid", args.targetUid)
      )
      .first()
    if (player) await ctx.db.delete("players", player._id)
    return null
  },
})
