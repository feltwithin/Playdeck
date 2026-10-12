import { v } from "convex/values"

import type { MutationCtx } from "../../_generated/server"
import { mutation, query } from "../../_generated/server"
import { requireDojoStudent } from "../lib/access"
import { addTotalXp, dailyRow, loadDaily, questBonus, savedGoal, settingsRow } from "../lib/daily"
import {
  clampCustomGoal,
  clampSuggestedGoal,
  DAY_KEY,
  examQuestTarget,
  trustedDay,
} from "../engine/xp"

/**
 * The student's day: XP against the goal, and the goal they saved (null for Auto).
 * Cheap (two index lookups), so the practice screen can watch it too.
 * `day` is the student-local "YYYY-MM-DD".
 */
export const getDaily = query({
  args: { day: v.string() },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    if (!DAY_KEY.test(args.day)) return null
    return await loadDaily(ctx, user.uid, args.day)
  },
})

/** Fixes `day`'s goal, creating its row if there's none yet. */
async function writeGoal(
  ctx: MutationCtx,
  uid: string,
  day: string,
  goalXp: number
): Promise<void> {
  const row = await dailyRow(ctx, uid, day)
  if (row) {
    await ctx.db.patch("dojoDailyActivity", row._id, { goalXp, goalLocked: true })
  } else {
    await ctx.db.insert("dojoDailyActivity", {
      uid,
      day,
      xp: 0,
      goalXp,
      goalLocked: true,
      courseXp: {},
      reviews: 0,
      passes: 0,
    })
  }
}

/** Most fading topics one refresh quest asks for. */
const MAX_FRESH_QUEST = 100

/**
 * Fixes today's goal on the first /dojo visit of the day: the goal the
 * student set, else the suggestion from `getStatus`. Locked so it can't
 * shrink as fading topics get refreshed. `quests` (from `getStatus`) fixes
 * what finishes today's refresh and exam quests, so each pays its bonus once.
 */
export const lockGoal = mutation({
  args: {
    day: v.string(),
    goalXp: v.number(),
    quests: v.optional(
      v.object({
        dueToday: v.number(),
        exam: v.optional(
          v.object({ courseId: v.id("dojoCourses"), minutesPerDay: v.number() })
        ),
      })
    ),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    if (trustedDay(args.day, Date.now()) !== args.day) return null
    let row = await dailyRow(ctx, user.uid, args.day)
    if (!row?.goalLocked) {
      const goalXp = (await savedGoal(ctx, user.uid)) ?? clampSuggestedGoal(args.goalXp)
      await writeGoal(ctx, user.uid, args.day, goalXp)
      row = await dailyRow(ctx, user.uid, args.day)
    }
    if (!row || row.quests || !args.quests) return null

    const due = Math.min(MAX_FRESH_QUEST, Math.max(0, Math.round(args.quests.dueToday)))
    const exam = args.quests.exam
    const quests = {
      freshReviews: due > 0 ? row.reviews + due : undefined,
      exam: exam
        ? { courseId: exam.courseId, target: examQuestTarget(exam.minutesPerDay, row.goalXp) }
        : undefined,
      paid: [],
    }
    // One already finished (e.g. practice before this visit) pays now.
    const bonus = questBonus({ ...row, quests })
    await ctx.db.patch("dojoDailyActivity", row._id, {
      quests: bonus.quests ?? quests,
      xp: row.xp + bonus.xp,
    })
    await addTotalXp(ctx, user.uid, bonus.xp)
    return null
  },
})

/**
 * Sets the student's daily goal from now on, today included. `goalXp` null
 * goes back to Auto, and today takes `suggestedGoalXp` (from `getStatus`).
 */
export const setDailyGoal = mutation({
  args: {
    day: v.string(),
    goalXp: v.union(v.number(), v.null()),
    suggestedGoalXp: v.number(),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const goalXp = args.goalXp === null ? null : clampCustomGoal(args.goalXp)

    const settings = await settingsRow(ctx, user.uid)
    if (settings) {
      await ctx.db.patch("dojoStudentSettings", settings._id, {
        dailyGoalXp: goalXp ?? undefined,
      })
    } else if (goalXp !== null) {
      await ctx.db.insert("dojoStudentSettings", { uid: user.uid, dailyGoalXp: goalXp })
    }

    if (trustedDay(args.day, Date.now()) === args.day) {
      await writeGoal(
        ctx,
        user.uid,
        args.day,
        goalXp ?? clampSuggestedGoal(args.suggestedGoalXp)
      )
    }
    return null
  },
})
