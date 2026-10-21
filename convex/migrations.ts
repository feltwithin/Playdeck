import { v } from "convex/values"

import { internal } from "./_generated/api"
import { internalMutation } from "./_generated/server"
import { rebuildCourseGraph, writeItemCount } from "./dojo/lib/courseModel"

const BATCH = 50

/**
 * One-off backfills that move big fields off rows every query reads. Run once
 * per deployment; each pages through its table and reschedules itself.
 *   npx convex run migrations:lessonBodies --prod
 *   npx convex run migrations:sessionDecks --prod
 *   npx convex run migrations:takeawayBodies --prod
 *   npx convex run migrations:totalXp --prod
 *   npx convex run migrations:kpItemCounts --prod
 */

/**
 * Sets each student's all-time XP from their daily rows. Pages on
 * by_uid_and_day so a uid's rows come together, and sets (not adds) the
 * total, so it's safe to rerun and to run while students are answering.
 */
export const totalXp = internalMutation({
  args: {
    cursor: v.optional(v.union(v.string(), v.null())),
    lastUid: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("dojoDailyActivity")
      .withIndex("by_uid_and_day")
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    let lastUid = args.lastUid
    for (const day of page.page) {
      if (day.uid === lastUid) continue
      lastUid = day.uid
      let total = 0
      for await (const row of ctx.db
        .query("dojoDailyActivity")
        .withIndex("by_uid_and_day", (q) => q.eq("uid", day.uid))) {
        total += row.xp
      }
      const settings = await ctx.db
        .query("dojoStudentSettings")
        .withIndex("by_uid", (q) => q.eq("uid", day.uid))
        .unique()
      if (settings) {
        await ctx.db.patch("dojoStudentSettings", settings._id, { totalXp: total })
      } else {
        await ctx.db.insert("dojoStudentSettings", { uid: day.uid, totalXp: total })
      }
    }
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.totalXp, {
        cursor: page.continueCursor,
        lastUid,
      })
    }
    return null
  },
})
export const takeawayBodies = internalMutation({
  args: { cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("takeaways")
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    for (const takeaway of page.page) {
      if (takeaway.markdown === undefined) continue
      const body = await ctx.db
        .query("takeawayBodies")
        .withIndex("by_takeawayId", (q) => q.eq("takeawayId", takeaway._id))
        .unique()
      if (!body) {
        await ctx.db.insert("takeawayBodies", {
          takeawayId: takeaway._id,
          markdown: takeaway.markdown,
        })
      }
      await ctx.db.patch("takeaways", takeaway._id, { markdown: undefined })
    }
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.takeawayBodies, {
        cursor: page.continueCursor,
      })
    }
    return null
  },
})

export const lessonBodies = internalMutation({
  args: { cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("dojoLessons")
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    for (const lesson of page.page) {
      if (!lesson.blocks) continue
      const body = await ctx.db
        .query("dojoLessonBodies")
        .withIndex("by_lessonId", (q) => q.eq("lessonId", lesson._id))
        .unique()
      if (!body) {
        await ctx.db.insert("dojoLessonBodies", { lessonId: lesson._id, blocks: lesson.blocks })
      }
      await ctx.db.patch("dojoLessons", lesson._id, { blocks: undefined })
    }
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.lessonBodies, {
        cursor: page.continueCursor,
      })
    }
    return null
  },
})

export const sessionDecks = internalMutation({
  args: { cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("liveSessions")
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    for (const session of page.page) {
      if (session.markdown === undefined) continue
      const deck = await ctx.db
        .query("liveSessionDecks")
        .withIndex("by_sessionId", (q) => q.eq("sessionId", session._id))
        .unique()
      if (!deck) {
        await ctx.db.insert("liveSessionDecks", {
          sessionId: session._id,
          markdown: session.markdown,
        })
      }
      await ctx.db.patch("liveSessions", session._id, { markdown: undefined })
    }
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.sessionDecks, {
        cursor: page.continueCursor,
      })
    }
    return null
  },
})

/**
 * Writes `dojoKpItemCounts` for every KP: one row per course with active
 * items on it, and always one for the KP's own course (0 if none).
 */
export const kpItemCounts = internalMutation({
  args: { cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("dojoKps")
      .paginate({ numItems: 10, cursor: args.cursor ?? null })
    for (const kp of page.page) {
      const items = await ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_status", (q) => q.eq("kpId", kp._id).eq("status", "active"))
        .take(1000)
      const courseIds = new Set([kp.courseId, ...items.map((i) => i.courseId)])
      for (const courseId of courseIds) await writeItemCount(ctx, kp._id, courseId)
    }
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.kpItemCounts, {
        cursor: page.continueCursor,
      })
    }
    return null
  },
})

/** Writes each course's graph row (`dojoCourseGraphs`), one course per run. */
export const courseGraphs = internalMutation({
  args: { cursor: v.optional(v.union(v.string(), v.null())) },
  handler: async (ctx, args) => {
    const page = await ctx.db
      .query("dojoCourses")
      .paginate({ numItems: 1, cursor: args.cursor ?? null })
    for (const course of page.page) await rebuildCourseGraph(ctx, course._id)
    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.migrations.courseGraphs, {
        cursor: page.continueCursor,
      })
    }
    return null
  },
})
