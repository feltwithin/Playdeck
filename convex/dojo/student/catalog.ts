import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import {
  dojoAdminUid,
  effectiveCourseView,
  isDojoEnabled,
  memberClassIds,
  requireDojoStudent,
} from "../lib/access"

const MAX_COURSES = 50
const MAX_LINKS_PER_CLASS = 30
const MAX_KPS = 401

/**
 * Catalog (student-experience.md §1): courses linked to the student's classes
 * plus public ones they enrolled in ("mine"), and the public rest ("explore").
 */
export const listCourses = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)

    const classIds = await memberClassIds(ctx, user.uid)
    const classNames = new Map<string, string>()
    const viaClass = new Map<Id<"dojoCourses">, string[]>()
    for (const classId of classIds) {
      const klass = await ctx.db.get("classes", classId)
      if (!klass) continue
      classNames.set(classId, klass.name)
      const links = await ctx.db
        .query("dojoClassLinks")
        .withIndex("by_classId", (q) => q.eq("classId", classId))
        .take(MAX_LINKS_PER_CLASS)
      for (const link of links) {
        const names = viaClass.get(link.courseId) ?? []
        names.push(klass.name)
        viaClass.set(link.courseId, names)
      }
    }

    const enrolled = await ctx.db
      .query("dojoEnrollments")
      .withIndex("by_uid_and_courseId", (q) => q.eq("uid", user.uid))
      .take(MAX_COURSES)
    const enrolledIds = new Set(enrolled.map((e) => e.courseId))

    const publicCourses = await ctx.db
      .query("dojoCourses")
      .withIndex("by_status_and_isPublic", (q) =>
        q.eq("status", "published").eq("isPublic", true)
      )
      .take(MAX_COURSES)

    const mineIds = new Set<Id<"dojoCourses">>([
      ...viaClass.keys(),
      ...enrolledIds,
    ])

    async function summarise(course: Doc<"dojoCourses">) {
      const kps = await ctx.db
        .query("dojoKps")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", course._id))
        .take(MAX_KPS)
      const total = kps.filter((k) => !k.retired).length
      const passed = (
        await ctx.db
          .query("dojoKpStates")
          .withIndex("by_uid_and_courseId_and_status", (q) =>
            q.eq("uid", user.uid).eq("courseId", course._id).eq("status", "passed")
          )
          .take(MAX_KPS)
      ).length
      return {
        id: course._id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        total,
        passed,
        classNames: viaClass.get(course._id) ?? [],
      }
    }

    const mine = []
    for (const id of mineIds) {
      const course = await ctx.db.get("dojoCourses", id)
      if (!course || course.status !== "published" || course.publishedVersion < 1) {
        continue
      }
      // A class link alone is enough; an enrolment only counts for public courses.
      if (!viaClass.has(id) && !course.isPublic) continue
      mine.push(await summarise(course))
    }

    const explore = publicCourses
      .filter((c) => c.publishedVersion > 0 && !mineIds.has(c._id))
      .map((c) => ({
        id: c._id,
        slug: c.slug,
        title: c.title,
        description: c.description,
      }))

    return { mine, explore }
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
