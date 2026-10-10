import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import {
  requireClassOwner,
  requireLinkedClass,
} from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"

const MAX_COURSES = 100
const MAX_LINKS = 20

/** Bounded pacing overrides (studio.md §3.2). The effective value is the minimum. */
export const TARGET_SUCCESS_RANGE = { min: 0.5, max: 0.9 }
export const RETENTION_RANGE = { min: 0.7, max: 0.97 }

function inRange(n: number, r: { min: number; max: number }) {
  return Number.isFinite(n) && n >= r.min && n <= r.max
}

/** Published courses a teacher can link, minus the ones already linked. */
export const listLinkable = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    await requireClassOwner(ctx, args.classId)
    const linked = new Set<string>(
      (
        await ctx.db
          .query("dojoClassLinks")
          .withIndex("by_classId", (q) => q.eq("classId", args.classId))
          .take(MAX_LINKS)
      ).map((l) => l.courseId)
    )
    const published = await ctx.db
      .query("dojoCourses")
      .withIndex("by_status_and_isPublic", (q) => q.eq("status", "published"))
      .take(MAX_COURSES)
    return published
      .filter((c) => c.publishedVersion >= 1 && !linked.has(c._id))
      .map((c) => ({ id: c._id, title: c.title, description: c.description }))
  },
})

export const listLinks = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    await requireClassOwner(ctx, args.classId)
    const links = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .take(MAX_LINKS)
    const rows = []
    for (const link of links) {
      const course = await ctx.db.get("dojoCourses", link.courseId)
      if (!course) continue
      rows.push({
        courseId: course._id,
        title: course.title,
        slug: course.slug,
        archived: course.status !== "published",
        linkedAt: link.linkedAt,
        disabledCount:
          link.disabledTopicIds.length +
          link.disabledKpIds.length +
          link.disabledLessonIds.length,
      })
    }
    return rows
  },
})

export const linkCourse = mutation({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const { uid } = await requireClassOwner(ctx, args.classId)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course || course.status !== "published" || course.publishedVersion < 1) {
      fail("That course isn't available.")
    }
    const existing = await ctx.db
      .query("dojoClassLinks")
      .withIndex("by_courseId_and_classId", (q) =>
        q.eq("courseId", args.courseId).eq("classId", args.classId)
      )
      .first()
    if (existing) return existing._id
    const count = (
      await ctx.db
        .query("dojoClassLinks")
        .withIndex("by_classId", (q) => q.eq("classId", args.classId))
        .take(MAX_LINKS)
    ).length
    if (count >= MAX_LINKS) fail("This class has too many linked courses.")
    return await ctx.db.insert("dojoClassLinks", {
      classId: args.classId,
      courseId: args.courseId,
      linkedBy: uid,
      linkedAt: nowIso(),
      disabledTopicIds: [],
      disabledKpIds: [],
      disabledLessonIds: [],
      settingsOverride: {},
    })
  },
})

/** Students keep their progress; the course disappears for them unless public. */
export const unlinkCourse = mutation({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const { link } = await requireLinkedClass(ctx, args.classId, args.courseId)
    await ctx.db.delete("dojoClassLinks", link._id)
    return null
  },
})

/** The course structure with this class's toggles, for the overlay editor. */
export const getOverlay = query({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const { link } = await requireLinkedClass(ctx, args.classId, args.courseId)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) return null
    const tree = await loadCourseTree(ctx, args.courseId)
    return {
      courseTitle: course.title,
      defaults: {
        targetSuccess: course.settings.targetSuccess,
        fsrsRequestRetention: course.settings.fsrsRequestRetention,
      },
      ranges: { targetSuccess: TARGET_SUCCESS_RANGE, fsrsRequestRetention: RETENTION_RANGE },
      override: link.settingsOverride,
      disabledTopicIds: link.disabledTopicIds,
      disabledKpIds: link.disabledKpIds,
      disabledLessonIds: link.disabledLessonIds,
      topics: tree.topics.map((t) => ({
        id: t._id,
        title: t.title,
        kps: tree.kps
          .filter((k) => k.topicId === t._id)
          .sort((a, b) => a.order - b.order)
          .map((k) => ({
            id: k._id,
            title: k.title,
            prerequisiteKpIds: k.prerequisiteKpIds,
          })),
        lessons: tree.lessons
          .filter((l) => l.topicId === t._id)
          .map((l) => ({ id: l._id, title: l.title, kind: l.kind })),
      })),
    }
  },
})

export const updateOverlay = mutation({
  args: {
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    disabledTopicIds: v.array(v.id("dojoTopics")),
    disabledKpIds: v.array(v.id("dojoKps")),
    disabledLessonIds: v.array(v.id("dojoLessons")),
    targetSuccess: v.optional(v.number()),
    fsrsRequestRetention: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const { link } = await requireLinkedClass(ctx, args.classId, args.courseId)
    if (args.targetSuccess != null && !inRange(args.targetSuccess, TARGET_SUCCESS_RANGE)) {
      fail("Practice difficulty is out of range.")
    }
    if (
      args.fsrsRequestRetention != null &&
      !inRange(args.fsrsRequestRetention, RETENTION_RANGE)
    ) {
      fail("Review frequency is out of range.")
    }
    const tree = await loadCourseTree(ctx, args.courseId)
    const topicIds = new Set<string>(tree.topics.map((t) => t._id))
    const kpIds = new Set<string>(tree.kps.map((k) => k._id))
    const lessonIds = new Set<string>(tree.lessons.map((l) => l._id))
    const unique = <T extends string>(ids: T[]) => [...new Set(ids)]
    const topics = unique(args.disabledTopicIds)
    const kps = unique(args.disabledKpIds)
    const lessons = unique(args.disabledLessonIds)
    if (
      !topics.every((id) => topicIds.has(id)) ||
      !kps.every((id) => kpIds.has(id)) ||
      !lessons.every((id) => lessonIds.has(id))
    ) {
      fail("That item isn't part of this course.")
    }
    await ctx.db.patch("dojoClassLinks", link._id, {
      disabledTopicIds: topics as Id<"dojoTopics">[],
      disabledKpIds: kps as Id<"dojoKps">[],
      disabledLessonIds: lessons as Id<"dojoLessons">[],
      settingsOverride: {
        targetSuccess: args.targetSuccess,
        fsrsRequestRetention: args.fsrsRequestRetention,
      },
    })
    return null
  },
})
