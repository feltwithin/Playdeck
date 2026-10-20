import { v } from "convex/values"

import { mutation, query } from "../../_generated/server"
import { type AppCtx, fail } from "../../lib/identity"
import { isMonday, shiftDay } from "../engine/xp"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { rankCourseXp } from "../lib/leaderboard"
import { usernameError } from "../lib/username"

/**
 * The student's weekly leaderboard: a course's XP from Monday to Sunday
 * (engine/xp.ts `leaderboardWeek`), shown by username only.
 */

/** Rows shown; the student's own row is added below when it ranks lower. */
const TOP = 50
export const ANONYMOUS = "Anonymous learner"

export const weekly = query({
  args: { courseId: v.id("dojoCourses"), weekStart: v.string() },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    if (!isMonday(args.weekStart)) fail("The week must start on a Monday.")
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) fail("Course not found.")

    const { ranked } = await rankCourseXp(
      ctx,
      view.progressCourseId,
      args.weekStart,
      shiftDay(args.weekStart, 6)
    )
    const row = async (r: (typeof ranked)[number]) => ({
      rank: r.rank,
      username: (await usernameOf(ctx, r.uid)) ?? ANONYMOUS,
      xp: r.xp,
      isMe: r.uid === user.uid,
    })
    const rows = await Promise.all(ranked.slice(0, TOP).map(row))
    const mine = ranked.findIndex((r) => r.uid === user.uid)
    return {
      rows,
      /** Their own row when it's below the top rows, else null. */
      me: mine >= TOP ? await row(ranked[mine]) : null,
    }
  },
})

/** The caller's leaderboard username, or null until they pick one. */
export const myUsername = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)
    return await usernameOf(ctx, user.uid)
  },
})

/** Pick or change the caller's username. Unique regardless of case. */
export const setUsername = mutation({
  args: { username: v.string() },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const username = args.username.trim()
    const error = usernameError(username)
    if (error) fail(error)
    const usernameKey = username.toLowerCase()

    const holder = await ctx.db
      .query("dojoUsernames")
      .withIndex("by_usernameKey", (q) => q.eq("usernameKey", usernameKey))
      .first()
    if (holder && holder.uid !== user.uid) fail("That username is taken.")

    const existing = await ctx.db
      .query("dojoUsernames")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .unique()
    if (existing) {
      await ctx.db.patch("dojoUsernames", existing._id, { username, usernameKey })
    } else {
      await ctx.db.insert("dojoUsernames", { uid: user.uid, username, usernameKey })
    }
    return null
  },
})

async function usernameOf(ctx: AppCtx, uid: string): Promise<string | null> {
  const row = await ctx.db
    .query("dojoUsernames")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .unique()
  return row?.username ?? null
}
