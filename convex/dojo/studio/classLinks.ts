import { v } from "convex/values"

import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { normalizeJoinCode } from "../../lib/joinCodes"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"

/**
 * Minimal admin-side class links (build-plan.md M3). Teachers get their own
 * link UI with the overlay in M5; until then the admin links a class by its
 * join code, which only that class's teacher can see.
 */

const MAX_LINKS = 100

export const listLinks = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const links = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_courseId_and_classId", (q) => q.eq("courseId", args.courseId))
      .take(MAX_LINKS)
    const rows = []
    for (const link of links) {
      const klass = await ctx.db.get("classes", link.classId)
      rows.push({
        id: link._id,
        classId: link.classId,
        className: klass?.name ?? "Deleted class",
        linkedAt: link.linkedAt,
      })
    }
    return rows
  },
})

export const linkClass = mutation({
  args: { courseId: v.id("dojoCourses"), joinCode: v.string() },
  handler: async (ctx, args) => {
    const adminUid = await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    const code = normalizeJoinCode(args.joinCode)
    if (!code) fail("Enter the class's 6-character join code.")
    const klass = await ctx.db
      .query("classes")
      .withIndex("by_joinCode", (q) => q.eq("joinCode", code))
      .first()
    if (!klass) fail("No class has that join code.")
    const existing = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_courseId_and_classId", (q) =>
        q.eq("courseId", args.courseId).eq("classId", klass._id)
      )
      .first()
    if (existing) return { id: existing._id, className: klass.name }
    const id = await ctx.db.insert("dojoClassLinks", {
      classId: klass._id,
      courseId: args.courseId,
      linkedBy: adminUid,
      linkedAt: nowIso(),
      disabledTopicIds: [],
      disabledKpIds: [],
      disabledLessonIds: [],
      settingsOverride: {},
    })
    return { id, className: klass.name }
  },
})

export const unlinkClass = mutation({
  args: { linkId: v.id("dojoClassLinks") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const link = await ctx.db.get("dojoClassLinks", args.linkId)
    if (!link) fail("Link not found.")
    await ctx.db.delete("dojoClassLinks", args.linkId)
    return null
  },
})
