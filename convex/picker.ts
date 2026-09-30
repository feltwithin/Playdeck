import { v } from "convex/values"

import type { Doc } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { mutation, query } from "./_generated/server"
import { requirePresenterSession } from "./lib/identity"
import { nowIso } from "./lib/time"

const MAX_PLAYERS = 500

async function loadPlayers(ctx: MutationCtx, session: Doc<"liveSessions">) {
  return await ctx.db
    .query("players")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", session._id))
    .take(MAX_PLAYERS)
}

async function countFor(
  ctx: MutationCtx,
  presenterId: string,
  uid: string
): Promise<number> {
  const row = await ctx.db
    .query("pickCounts")
    .withIndex("by_presenterId_and_uid", (q) =>
      q.eq("presenterId", presenterId).eq("uid", uid)
    )
    .unique()
  return row?.count ?? 0
}

/** Presenter-only: players with their private full name and call count. */
export const roster = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const players = await ctx.db
      .query("players")
      .withIndex("by_sessionId", (q) => q.eq("sessionId", args.sessionId))
      .take(MAX_PLAYERS)
    return await Promise.all(
      players.map(async (p) => {
        const name = await ctx.db
          .query("studentNames")
          .withIndex("by_uid", (q) => q.eq("uid", p.uid))
          .unique()
        const count = await ctx.db
          .query("pickCounts")
          .withIndex("by_presenterId_and_uid", (q) =>
            q.eq("presenterId", session.presenterId).eq("uid", p.uid)
          )
          .unique()
        return {
          uid: p.uid,
          username: p.name,
          fullName: name?.fullName ?? null,
          count: count?.count ?? 0,
        }
      })
    )
  },
})

/**
 * Draw a student from those called the fewest times (across all of this
 * presenter's sessions), skipping this round's "didn't pick" students.
 */
export const draw = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const players = await loadPlayers(ctx, session)
    if (players.length === 0) return null

    const current = session.pick?.uid
    let skipped = session.pick?.skippedUids ?? []
    let pool = players.filter(
      (p) => p.uid !== current && !skipped.includes(p.uid)
    )
    if (pool.length === 0) {
      // Everyone was skipped: start a fresh round.
      skipped = []
      pool = players.filter((p) => p.uid !== current)
      if (pool.length === 0) pool = players
    }

    const counted = await Promise.all(
      pool.map(async (p) => ({
        uid: p.uid,
        count: await countFor(ctx, session.presenterId, p.uid),
      }))
    )
    const min = Math.min(...counted.map((c) => c.count))
    const lowest = counted.filter((c) => c.count === min)
    const chosen = lowest[Math.floor(Math.random() * lowest.length)]

    await ctx.db.patch("liveSessions", session._id, {
      pick: { uid: chosen.uid, drawnAtMs: Date.now(), skippedUids: skipped },
    })
    return chosen.uid
  },
})

/** Picked → counts toward fairness and ends the round. Otherwise skip them. */
export const resolve = mutation({
  args: { sessionId: v.id("liveSessions"), picked: v.boolean() },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const uid = session.pick?.uid
    if (!session.pick || !uid) return null

    if (args.picked) {
      const existing = await ctx.db
        .query("pickCounts")
        .withIndex("by_presenterId_and_uid", (q) =>
          q.eq("presenterId", session.presenterId).eq("uid", uid)
        )
        .unique()
      if (existing) {
        await ctx.db.patch("pickCounts", existing._id, {
          count: existing.count + 1,
          lastPickedAt: nowIso(),
        })
      } else {
        await ctx.db.insert("pickCounts", {
          presenterId: session.presenterId,
          uid,
          count: 1,
          lastPickedAt: nowIso(),
        })
      }
      await ctx.db.patch("liveSessions", session._id, { pick: undefined })
    } else {
      await ctx.db.patch("liveSessions", session._id, {
        pick: {
          drawnAtMs: session.pick.drawnAtMs,
          skippedUids: [...session.pick.skippedUids, uid],
        },
      })
    }
    return null
  },
})

/** Dismiss the current draw without resolving it (also ends the round). */
export const clear = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    await requirePresenterSession(ctx, args.sessionId)
    await ctx.db.patch("liveSessions", args.sessionId, { pick: undefined })
    return null
  },
})

/** Forget every call count this presenter has recorded. */
export const resetCounts = mutation({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const session = await requirePresenterSession(ctx, args.sessionId)
    const rows = await ctx.db
      .query("pickCounts")
      .withIndex("by_presenterId", (q) => q.eq("presenterId", session.presenterId))
      .take(MAX_PLAYERS * 4)
    for (const row of rows) await ctx.db.delete("pickCounts", row._id)
    return null
  },
})
