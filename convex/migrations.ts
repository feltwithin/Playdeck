import { v } from "convex/values"

import { internal } from "./_generated/api"
import { internalMutation } from "./_generated/server"

const BATCH = 50

/**
 * One-off backfills that move big fields off rows every query reads. Run once
 * per deployment; each pages through its table and reschedules itself.
 *   npx convex run migrations:lessonBodies --prod
 *   npx convex run migrations:sessionDecks --prod
 *   npx convex run migrations:takeawayBodies --prod
 */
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
