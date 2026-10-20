import { v } from "convex/values"

import { query } from "../../_generated/server"
import { type AppCtx, fail } from "../../lib/identity"
import { DAY_KEY, shiftDay } from "../engine/xp"
import { progressCourseIdFor, requireDojoAdmin } from "../lib/access"
import { rankCourseXp } from "../lib/leaderboard"

/** Admin Studio: students ranked by a course's XP over a range of days. */

/** Longest range, in days. */
const MAX_SPAN_DAYS = 366

export const xpLeaderboard = query({
  args: { courseId: v.id("dojoCourses"), from: v.string(), till: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    if (!DAY_KEY.test(args.from) || !DAY_KEY.test(args.till)) fail("Dates must be YYYY-MM-DD.")
    if (args.from > args.till) fail("From must be on or before Till.")
    if (shiftDay(args.from, MAX_SPAN_DAYS) <= args.till) {
      fail(`Pick at most ${MAX_SPAN_DAYS} days.`)
    }
    // A fork's XP is stored under its parent, where progress lives.
    const progressCourseId = await progressCourseIdFor(ctx, args.courseId)

    const { ranked, truncated } = await rankCourseXp(ctx, progressCourseId, args.from, args.till)
    const rows = []
    for (const { rank, uid, xp, activeDays } of ranked) {
      rows.push({ rank, uid, name: await studentName(ctx, uid), xp, activeDays })
    }
    return { rows, truncated }
  },
})

/** Their full name, else a class roster name, else a short id. */
async function studentName(ctx: AppCtx, uid: string): Promise<string> {
  const named = await ctx.db
    .query("studentNames")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .unique()
  if (named) return named.fullName
  const member = await ctx.db
    .query("classMembers")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .first()
  return member?.name ?? `Student ${uid.slice(-6)}`
}
