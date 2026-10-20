import type { Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"

/** Daily rows read per range (one per active student per day). */
const MAX_ROWS = 10_000

/**
 * Students ranked by a progress course's XP over `from`..`till` (inclusive
 * day keys). Ties share a rank: 1, 2, 2, 4.
 */
export async function rankCourseXp(
  ctx: AppCtx,
  progressCourseId: Id<"dojoCourses">,
  from: string,
  till: string
) {
  const days = await ctx.db
    .query("dojoDailyActivity")
    .withIndex("by_day", (q) => q.gte("day", from).lte("day", till))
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
  const ranked: { rank: number; uid: string; xp: number; activeDays: number }[] = []
  for (const [i, [uid, total]] of sorted.entries()) {
    const rank = i > 0 && sorted[i - 1][1].xp === total.xp ? ranked[i - 1].rank : i + 1
    ranked.push({ rank, uid, ...total })
  }
  return { ranked, truncated }
}
