import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"
import type { AppCtx } from "../../lib/identity"
import { MIN_GOAL_XP, QUEST_XP } from "../engine/xp"

export async function settingsRow(
  ctx: AppCtx,
  uid: string
): Promise<Doc<"dojoStudentSettings"> | null> {
  return await ctx.db
    .query("dojoStudentSettings")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .unique()
}

/** Adds to the student's all-time XP. */
export async function addTotalXp(ctx: MutationCtx, uid: string, xp: number): Promise<void> {
  if (xp <= 0) return
  const row = await settingsRow(ctx, uid)
  if (row) {
    await ctx.db.patch("dojoStudentSettings", row._id, { totalXp: (row.totalXp ?? 0) + xp })
  } else {
    await ctx.db.insert("dojoStudentSettings", { uid, totalXp: xp })
  }
}

/** The daily goal the student set, or null for Auto. */
export async function savedGoal(ctx: AppCtx, uid: string): Promise<number | null> {
  return (await settingsRow(ctx, uid))?.dailyGoalXp ?? null
}

export async function dailyRow(
  ctx: AppCtx,
  uid: string,
  day: string
): Promise<Doc<"dojoDailyActivity"> | null> {
  return await ctx.db
    .query("dojoDailyActivity")
    .withIndex("by_uid_and_day", (q) => q.eq("uid", uid).eq("day", day))
    .unique()
}

/** Adds what one answer or lesson earned to the student's day. */
export async function addDaily(
  ctx: MutationCtx,
  input: {
    uid: string
    day: string
    courseId: Id<"dojoCourses">
    xp: number
    review?: boolean
    passed?: boolean
  }
): Promise<void> {
  if (input.xp <= 0 && !input.review && !input.passed) return
  const row = await dailyRow(ctx, input.uid, input.day)
  const reviews = input.review ? 1 : 0
  const passes = input.passed ? 1 : 0
  if (row) {
    const next = {
      courseXp: {
        ...row.courseXp,
        [input.courseId]: (row.courseXp[input.courseId] ?? 0) + input.xp,
      },
      reviews: row.reviews + reviews,
      passes: row.passes + passes,
    }
    const bonus = questBonus({ ...row, ...next })
    await ctx.db.patch("dojoDailyActivity", row._id, {
      ...next,
      xp: row.xp + input.xp + bonus.xp,
      ...(bonus.quests ? { quests: bonus.quests } : {}),
    })
    await addTotalXp(ctx, input.uid, input.xp + bonus.xp)
  } else {
    // A goal the student set holds from the day's first answer.
    const saved = await savedGoal(ctx, input.uid)
    await ctx.db.insert("dojoDailyActivity", {
      uid: input.uid,
      day: input.day,
      xp: input.xp,
      goalXp: saved ?? MIN_GOAL_XP,
      goalLocked: saved !== null,
      courseXp: { [input.courseId]: input.xp },
      reviews,
      passes,
    })
    await addTotalXp(ctx, input.uid, input.xp)
  }
}

type DailyProgress = Pick<Doc<"dojoDailyActivity">, "courseXp" | "reviews" | "quests">

/**
 * Quests just finished and not yet paid: their bonus (to the day's XP, not
 * any course's, so it can't advance the exam quest) and the quests marked paid.
 */
export function questBonus(day: DailyProgress): {
  xp: number
  quests: Doc<"dojoDailyActivity">["quests"] | null
} {
  const quests = day.quests
  if (!quests) return { xp: 0, quests: null }
  const paid = [...quests.paid]
  if (
    !paid.includes("fresh") &&
    quests.freshReviews !== undefined &&
    day.reviews >= quests.freshReviews
  ) {
    paid.push("fresh")
  }
  if (
    !paid.includes("exam") &&
    quests.exam &&
    (day.courseXp[quests.exam.courseId] ?? 0) >= quests.exam.target
  ) {
    paid.push("exam")
  }
  const added = paid.length - quests.paid.length
  return added > 0
    ? { xp: added * QUEST_XP, quests: { ...quests, paid } }
    : { xp: 0, quests: null }
}

/** Today's XP against the goal, whether the goal is Auto, and all-time XP. */
export async function loadDaily(ctx: AppCtx, uid: string, today: string) {
  const todayRow = await dailyRow(ctx, uid, today)
  const settings = await settingsRow(ctx, uid)
  const saved = settings?.dailyGoalXp ?? null
  return {
    totalXp: settings?.totalXp ?? 0,
    day: today,
    xp: todayRow?.xp ?? 0,
    goalXp: todayRow?.goalXp ?? saved ?? MIN_GOAL_XP,
    goalLocked: todayRow?.goalLocked ?? false,
    savedGoalXp: saved,
    courseXp: (todayRow?.courseXp ?? {}) as Record<string, number>,
    reviews: todayRow?.reviews ?? 0,
    passes: todayRow?.passes ?? 0,
    quests: todayRow?.quests ?? null,
  }
}
