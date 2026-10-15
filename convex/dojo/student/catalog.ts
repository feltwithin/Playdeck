import { v } from "convex/values"

import type { Doc } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import {
  dojoAdminUid,
  effectiveCourseView,
  isDojoEnabled,
  progressCourseIdOf,
  requireDojoStudent,
} from "../lib/access"
import { loadCatalog, MAX_LINKS_PER_CLASS } from "../lib/catalog"
import { loadCourseOutline } from "../lib/courseTree"

/** `loadCourseOutline` bounds a fork's KPs per content course, so allow both. */
const MAX_KPS = 802

/**
 * Catalog (student-experience.md §1): courses linked to the student's classes
 * plus public ones they enrolled in ("mine"), and the public rest ("explore").
 */
export const listCourses = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)
    const { mine, explore } = await loadCatalog(ctx, user.uid)

    async function summarise(course: Doc<"dojoCourses">) {
      const tree = await loadCourseOutline(ctx, course._id)
      const kpIds = new Set<string>(tree.kps.map((k) => k._id))
      return { kpIds, topics: tree.topics.length }
    }

    async function passedCount(course: Doc<"dojoCourses">, kpIds: Set<string>) {
      return (
        await ctx.db
          .query("dojoKpStates")
          .withIndex("by_uid_and_courseId_and_status", (q) =>
            q
              .eq("uid", user.uid)
              .eq("courseId", progressCourseIdOf(course))
              .eq("status", "passed")
          )
          .take(MAX_KPS)
      ).filter((row) => kpIds.has(row.kpId)).length
    }

    const mineOut = []
    for (const { course, basedOn, classNames } of mine) {
      const { kpIds, topics } = await summarise(course)
      const passed = await passedCount(course, kpIds)
      mineOut.push({
        id: course._id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        basedOn,
        topics,
        total: kpIds.size,
        passed,
        classNames,
        // Listed only through an enrolment, so leaving takes it off the list.
        canLeave: course.isPublic && classNames.length === 0,
      })
    }

    const exploreOut = []
    for (const { course, basedOn } of explore) {
      const { kpIds, topics } = await summarise(course)
      exploreOut.push({
        id: course._id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        basedOn,
        topics,
        total: kpIds.size,
        // Progress kept from a course the student left.
        passed: await passedCount(course, kpIds),
      })
    }

    return { mine: mineOut, explore: exploreOut }
  },
})

/** "Start" on a public course in Explore. Class access needs no enrolment. */
export const enroll = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) fail("Course not found.")
    const existing = await ctx.db
      .query("dojoEnrollments")
      .withIndex("by_uid_and_courseId", (q) =>
        q.eq("uid", user.uid).eq("courseId", args.courseId)
      )
      .first()
    if (existing) return view.course.slug
    await ctx.db.insert("dojoEnrollments", {
      uid: user.uid,
      courseId: args.courseId,
      startedAt: nowIso(),
      lastActiveMs: Date.now(),
    })
    return view.course.slug
  },
})

/**
 * "Leave course" on a public course under "Your courses". Only the enrolment
 * goes; progress stays, so `enroll` later picks up where they left off.
 */
export const leave = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const existing = await ctx.db
      .query("dojoEnrollments")
      .withIndex("by_uid_and_courseId", (q) =>
        q.eq("uid", user.uid).eq("courseId", args.courseId)
      )
      .first()
    if (existing) await ctx.db.delete("dojoEnrollments", existing._id)
    return null
  },
})

/**
 * Published courses linked to one of the student's classes, for the
 * "Practice in Dojo" section of the TakeAway class page. Empty (not an error)
 * while Dojo is hidden from them, so the class page never breaks.
 */
export const listClassCourses = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) return []
    const isAdmin = (await dojoAdminUid(ctx)) != null
    if (!isAdmin && !isDojoEnabled()) return []

    const membership = await ctx.db
      .query("classMembers")
      .withIndex("by_classId_and_uid", (q) =>
        q.eq("classId", args.classId).eq("uid", identity.tokenIdentifier)
      )
      .first()
    if (!membership) return []

    const links = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .take(MAX_LINKS_PER_CLASS)
    const courses = []
    for (const link of links) {
      const course = await ctx.db.get("dojoCourses", link.courseId)
      if (!course || course.status !== "published" || course.publishedVersion < 1) {
        continue
      }
      courses.push({ id: course._id, slug: course.slug, title: course.title })
    }
    return courses
  },
})
