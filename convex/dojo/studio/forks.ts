import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"
import { checkSlug, cleanText } from "./courses"

/**
 * Admin Studio: forks (docs/dojo/forks.md). A fork reads its parent's
 * published content live, hides what it disables here, and adds its own
 * topics and extension sources (edited like any topic).
 */

const MAX_FORKS = 50
/** Under Convex's 8192-entry array limit. */
const MAX_DISABLED = 4000
const MAX_ITEMS_PER_KP = 201

export const createFork = mutation({
  args: { parentCourseId: v.id("dojoCourses"), title: v.string(), slug: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const parent = await ctx.db.get("dojoCourses", args.parentCourseId)
    if (!parent) fail("Course not found.")
    if (parent.fork) fail("A fork can't be forked. Fork its parent instead.")
    if (parent.status === "archived") fail("Unarchive the course before forking it.")
    const slug = await checkSlug(ctx, args.slug)
    const now = nowIso()
    const courseId = await ctx.db.insert("dojoCourses", {
      slug,
      title: cleanText(args.title, "Title", 120),
      description: parent.description,
      status: "draft",
      isPublic: false,
      settings: parent.settings,
      publishedVersion: 0,
      fork: {
        parentCourseId: parent._id,
        disabledTopicIds: [],
        disabledKpIds: [],
        disabledLessonIds: [],
        disabledItemIds: [],
      },
      createdAt: now,
      updatedAt: now,
    })
    return { courseId, slug }
  },
})

export const listForks = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const forks = await ctx.db
      .query("dojoCourses")
      .withIndex("by_fork_parentCourseId", (q) => q.eq("fork.parentCourseId", args.courseId))
      .take(MAX_FORKS)
    return forks.map((f) => ({
      id: f._id,
      slug: f.slug,
      title: f.title,
      status: f.status,
      publishedVersion: f.publishedVersion,
    }))
  },
})

/** The parent's published structure with the fork's toggles, for the inherited-content editor. */
export const getInherited = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course?.fork) return null
    const parent = await ctx.db.get("dojoCourses", course.fork.parentCourseId)
    if (!parent) return null
    const tree = await loadCourseTree(ctx, parent._id)
    return {
      parent: {
        slug: parent.slug,
        title: parent.title,
        publishedVersion: parent.publishedVersion,
      },
      disabledTopicIds: course.fork.disabledTopicIds,
      disabledKpIds: course.fork.disabledKpIds,
      disabledLessonIds: course.fork.disabledLessonIds,
      disabledItemIds: course.fork.disabledItemIds,
      topics: tree.topics.map((t) => ({
        id: t._id,
        key: t.key,
        title: t.title,
        kps: tree.kps
          .filter((k) => k.topicId === t._id)
          .sort((a, b) => a.order - b.order)
          .map((k) => ({ id: k._id, title: k.title, prerequisiteKpIds: k.prerequisiteKpIds })),
        lessons: tree.lessons
          .filter((l) => l.topicId === t._id)
          .map((l) => ({ id: l._id, title: l.title, kind: l.kind })),
      })),
    }
  },
})

/** A parent KP's live items, for per-item toggles (loaded when a KP is opened). */
export const listParentItems = query({
  args: { courseId: v.id("dojoCourses"), kpId: v.id("dojoKps") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course?.fork) return []
    const parentId = course.fork.parentCourseId
    const items = []
    for (const status of ["active", "paused"] as const) {
      items.push(
        ...(await ctx.db
          .query("dojoItems")
          .withIndex("by_kpId_and_courseId_and_status", (q) =>
            q.eq("kpId", args.kpId).eq("courseId", parentId).eq("status", status)
          )
          .take(MAX_ITEMS_PER_KP))
      )
    }
    return items
      .sort((a, b) => a.difficulty - b.difficulty || (a.key < b.key ? -1 : 1))
      .map((i) => ({
        id: i._id,
        key: i.key,
        title: i.title ?? null,
        prompt: i.prompt.slice(0, 160),
        difficulty: i.difficulty,
        paused: i.status === "paused",
      }))
  },
})

/** Replaces the fork's disabled topics, KPs and lessons (all must be the parent's). */
export const updateInherited = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    disabledTopicIds: v.array(v.id("dojoTopics")),
    disabledKpIds: v.array(v.id("dojoKps")),
    disabledLessonIds: v.array(v.id("dojoLessons")),
  },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course?.fork) fail("That course isn't a fork.")
    const tree = await loadCourseTree(ctx, course.fork.parentCourseId)
    const unique = <T extends string>(ids: T[]) => [...new Set(ids)]
    const topics = unique(args.disabledTopicIds)
    const kps = unique(args.disabledKpIds)
    const lessons = unique(args.disabledLessonIds)
    const has = (rows: { _id: string }[]) => {
      const ids = new Set(rows.map((r) => r._id))
      return (id: string) => ids.has(id)
    }
    if (
      !topics.every(has(tree.topics)) ||
      !kps.every(has(tree.kps)) ||
      !lessons.every(has(tree.lessons))
    ) {
      fail("That isn't part of the parent course.")
    }
    await ctx.db.patch("dojoCourses", course._id, {
      fork: {
        ...course.fork,
        disabledTopicIds: topics,
        disabledKpIds: kps,
        disabledLessonIds: lessons,
      },
      updatedAt: nowIso(),
    })
    return null
  },
})

export const setItemDisabled = mutation({
  args: { courseId: v.id("dojoCourses"), itemId: v.id("dojoItems"), disabled: v.boolean() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course?.fork) fail("That course isn't a fork.")
    const item = await ctx.db.get("dojoItems", args.itemId)
    if (!item || item.courseId !== course.fork.parentCourseId) {
      fail("That item isn't part of the parent course.")
    }
    const rest = course.fork.disabledItemIds.filter((id) => id !== item._id)
    const disabledItemIds: Id<"dojoItems">[] = args.disabled ? [...rest, item._id] : rest
    if (disabledItemIds.length > MAX_DISABLED) fail("Too many items are turned off.")
    await ctx.db.patch("dojoCourses", course._id, {
      fork: { ...course.fork, disabledItemIds },
      updatedAt: nowIso(),
    })
    return null
  },
})
