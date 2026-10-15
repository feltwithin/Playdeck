import { v } from "convex/values"

import { query } from "../../_generated/server"
import { type AppCtx, fail } from "../../lib/identity"
import { DAY_KEY, shiftDay } from "../engine/xp"
import { progressCourseIdFor, requireDojoAdmin } from "../lib/access"

/** Admin Studio: students ranked by a course's XP over a range of days. */

/** Longest range, in days. */
const MAX_SPAN_DAYS = 366
/** Daily rows read per range (one per active student per day). */
const MAX_ROWS = 10_000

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

    const days = await ctx.db
      .query("dojoDailyActivity")
      .withIndex("by_day", (q) => q.gte("day", args.from).lte("day", args.till))
      .take(MAX_ROWS + 1)
    const truncated = days.length > MAX_ROWS

    const totals = new Map<string, { xp: number; activeDays: number }>()
    for (const day of days.slice(0, MAX_ROWS)) {
      const xp = day.courseXp[progressCourseId] ?? 0
      if (xp <= 0) continue
      const total = totals.get(day.uid) ?? { xp: 0, activeDays: 0 }
      total.xp += xp
      total.activeDays += 1
      totals.set(day.uid, total)
    }

    const sorted = [...totals].sort((a, b) => b[1].xp - a[1].xp)
    const rows = []
    for (const [i, [uid, total]] of sorted.entries()) {
      // Ties share a rank: 1, 2, 2, 4.
      const rank: number = i > 0 && sorted[i - 1][1].xp === total.xp ? rows[i - 1].rank : i + 1
      rows.push({ rank, uid, name: await studentName(ctx, uid), ...total })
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
