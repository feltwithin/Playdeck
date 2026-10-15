import { v } from "convex/values"

import { mutation, query } from "./_generated/server"
import { fail, requirePresenterSession, requireUser } from "./lib/identity"
import { validatePollVote } from "./lib/validation"

const MAX_VOTES = 1000

export const listVotes = query({
  args: {
    sessionId: v.id("liveSessions"),
    pollKey: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    if (args.pollKey) {
      return await ctx.db
        .query("pollVotes")
        .withIndex("by_sessionId_and_pollKey", (q) =>
          q.eq("sessionId", args.sessionId).eq("pollKey", args.pollKey!)
        )
        .take(MAX_VOTES)
    }
    return await ctx.db
      .query("pollVotes")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .order("desc")
      .take(MAX_VOTES)
  },
})

/** One vote row per voter+poll; re-votes overwrite in place. */
export const upsertVote = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    pollKey: v.string(),
    optionIndex: v.number(),
    optionCount: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const valid = validatePollVote(args)
    if (!valid.ok) fail(valid.error)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) fail("Session not found.")
    if (session.presenterId === user.uid) {
      fail("Presenters cannot vote on their own polls.")
    }
    if (session.closedPollKeys.includes(args.pollKey)) {
      fail("This poll is closed.")
    }
    const existing = await ctx.db
      .query("pollVotes")
      .withIndex("by_sessionId_and_uid_and_pollKey", (q) =>
        q
          .eq("sessionId", args.sessionId)
          .eq("uid", user.uid)
          .eq("pollKey", args.pollKey)
      )
      .first()
    if (existing) {
      await ctx.db.patch("pollVotes", existing._id, {
        optionIndex: args.optionIndex,
      })
      return null
    }
    await ctx.db.insert("pollVotes", {
      sessionId: args.sessionId,
      uid: user.uid,
      pollKey: args.pollKey,
      optionIndex: args.optionIndex,
    })
    return null
  },
})

export const closePoll = mutation({
  args: { sessionId: v.id("liveSessions"), pollKey: v.string() },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    if (session.closedPollKeys.includes(args.pollKey)) return null
    await ctx.db.patch("liveSessions", session._id, {
      closedPollKeys: [...session.closedPollKeys, args.pollKey],
    })
    return null
  },
})
