import { v } from "convex/values"

import { mutation } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { loadCourseModel } from "../lib/courseModel"
import { focusRow, resolveGroups } from "../lib/focusGroups"

/**
 * "Change focus" (student-experience.md §2): a focus group, or null for
 * Auto. Saved per student and course, so it holds across visits. An
 * unanswered item is dropped (it never became an attempt), so the next serve
 * picks for the new focus; an answered one stays until Continue.
 */
export const setFocus = mutation({
  args: { courseId: v.id("dojoCourses"), groupKey: v.union(v.string(), v.null()) },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) fail("Course not found.")
    if (args.groupKey !== null) {
      const groups = resolveGroups(view, await loadCourseModel(ctx, view))
      if (!groups.some((g) => g.key === args.groupKey)) {
        fail("That focus isn't available.")
      }
    }

    const row = await focusRow(ctx, user.uid, args.courseId)
    if ((row?.groupKey ?? null) === args.groupKey) return null
    if (args.groupKey === null) {
      if (row) await ctx.db.delete("dojoFocus", row._id)
    } else if (row) {
      await ctx.db.patch("dojoFocus", row._id, {
        groupKey: args.groupKey,
        updatedAt: nowIso(),
      })
    } else {
      await ctx.db.insert("dojoFocus", {
        uid: user.uid,
        courseId: args.courseId,
        groupKey: args.groupKey,
        updatedAt: nowIso(),
      })
    }

    const served = await ctx.db
      .query("dojoServed")
      .withIndex("by_uid_and_courseId", (q) =>
        q.eq("uid", user.uid).eq("courseId", args.courseId)
      )
      .first()
    if (served && !served.answered) await ctx.db.delete("dojoServed", served._id)
    return null
  },
})
