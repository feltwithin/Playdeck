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
  progressCourseIdOf,
  requireDojoStudent,
} from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"

const MAX_COURSES = 50
const MAX_LINKS_PER_CLASS = 30
/** `loadCourseTree` bounds a fork's KPs per content course, so allow both. */
const MAX_KPS = 802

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

    // A fork is listed only while its parent is published, labelled "Based on …".
    const parentTitles = new Map<string, string | null>()
    async function basedOn(course: Doc<"dojoCourses">): Promise<string | null | false> {
      if (!course.fork) return null
      const parentId = course.fork.parentCourseId
      if (!parentTitles.has(parentId)) {
        const parent = await ctx.db.get("dojoCourses", parentId)
        parentTitles.set(parentId, parent && parent.publishedVersion > 0 ? parent.title : null)
      }
      return parentTitles.get(parentId) ?? false
    }

    async function summarise(course: Doc<"dojoCourses">, parentTitle: string | null) {
      const kpIds = new Set<string>((await loadCourseTree(ctx, course._id)).kps.map((k) => k._id))
      const passed = (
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
      return {
        id: course._id,
        slug: course.slug,
        title: course.title,
        description: course.description,
        basedOn: parentTitle,
        total: kpIds.size,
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
      const parentTitle = await basedOn(course)
      if (parentTitle === false) continue
      mine.push(await summarise(course, parentTitle))
    }

    const explore = []
    for (const c of publicCourses) {
      if (c.publishedVersion < 1 || mineIds.has(c._id)) continue
      const parentTitle = await basedOn(c)
      if (parentTitle === false) continue
      explore.push({
        id: c._id,
        slug: c.slug,
        title: c.title,
        description: c.description,
        basedOn: parentTitle,
      })
    }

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
