import { MINUTE, RateLimiter } from "@convex-dev/rate-limiter"
import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { components } from "../../_generated/api"
import {
  type MutationCtx,
  type QueryCtx,
  mutation,
  query,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { contentCourseIdsOf, effectiveCourseView, requireDojoStudent } from "../lib/access"
import type { CourseView } from "../lib/access"
import { lessonBlocks, modelToFields, rowToCard, rowToModel } from "../lib/courseModel"
import { addDaily } from "../lib/daily"
import { lessonSection, lessonSlice } from "../engine/routing"
import { stepLessonCompleted } from "../engine/step"
import { lessonXp, trustedDay } from "../engine/xp"

import { loadStudentState } from "./state"

const rateLimiter = new RateLimiter(components.rateLimiter, {
  dojoLesson: { kind: "token bucket", rate: 20, period: MINUTE, capacity: 5 },
})

const MAX_PROGRESS_ROWS = 20

type LessonAccess = {
  view: CourseView
  lesson: Doc<"dojoLessons">
  kp: Doc<"dojoKps">
}

/**
 * One gate for the slice query and all three lifecycle mutations: the lesson
 * and KP belong to the course, aren't retired, aren't disabled by the overlay,
 * and the KP sits in the lesson's topic.
 */
async function lessonAccess(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">,
  lessonId: Id<"dojoLessons">,
  kpId: Id<"dojoKps">
): Promise<LessonAccess> {
  const view = await effectiveCourseView(ctx, uid, courseId)
  if (!view) fail("Course not found.")
  const lesson = await ctx.db.get("dojoLessons", lessonId)
  const kp = await ctx.db.get("dojoKps", kpId)
  if (
    !lesson ||
    !kp ||
    !view.contentCourseIds.includes(lesson.courseId) ||
    !view.contentCourseIds.includes(kp.courseId) ||
    lesson.retired ||
    kp.retired ||
    kp.topicId !== lesson.topicId ||
    view.disabledLessonIds.has(lesson._id) ||
    view.disabledTopicIds.has(lesson.topicId) ||
    view.disabledKpIds.has(kp._id)
  ) {
    fail("That lesson isn't available.")
  }
  return { view, lesson, kp }
}

async function progressFor(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  lessonId: Id<"dojoLessons">,
  kpId: Id<"dojoKps">
) {
  const rows = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .order("desc")
    .take(MAX_PROGRESS_ROWS)
  return rows.filter((r) => r.lessonId === lessonId)
}

export async function hasCompletedAnySlice(
  ctx: QueryCtx | MutationCtx,
  uid: string,
  lessonId: Id<"dojoLessons">
): Promise<boolean> {
  const rows = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_lessonId", (q) =>
      q.eq("uid", uid).eq("lessonId", lessonId)
    )
    .take(MAX_PROGRESS_ROWS)
  return rows.some((r) => r.status === "completed")
}

/**
 * The KP slice of a lesson (engine.md §7): the part that helps with one KP.
 * With `scope: "section"` it is narrower, the one worked example (`section`)
 * a missed item practises; with `scope: "full"` it is the whole lesson in
 * source order, for a student who wants every idea. Checks grade in the
 * browser exactly as TakeAway does; `checkKeys` is parallel to `blocks` so
 * the page needn't know the roles.
 */
export const getLessonSlice = query({
  args: {
    slug: v.string(),
    lessonKey: v.string(),
    kpId: v.id("dojoKps"),
    scope: v.optional(
      v.union(v.literal("section"), v.literal("part"), v.literal("full"))
    ),
    /** A worked example's key: the section this offer opens on. */
    section: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const course = await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
    if (!course) return null
    // A fork's lesson can be the parent's (keys are unique across both).
    let lessonRow: Doc<"dojoLessons"> | null = null
    for (const courseId of contentCourseIdsOf(course)) {
      lessonRow ??= await ctx.db
        .query("dojoLessons")
        .withIndex("by_courseId_and_key", (q) =>
          q.eq("courseId", courseId).eq("key", args.lessonKey)
        )
        .unique()
    }
    if (!lessonRow) return null
    let access: LessonAccess
    try {
      access = await lessonAccess(
        ctx,
        user.uid,
        course._id,
        lessonRow._id,
        args.kpId
      )
    } catch {
      return null
    }
    const { lesson, kp } = access
    const completedAny = await hasCompletedAnySlice(ctx, user.uid, lesson._id)
    const all = (await lessonBlocks(ctx, lesson)).map((b, index) => ({
      ...b,
      index,
      kpId: b.kpId as string | undefined,
    }))
    const part = lessonSlice(all, kp._id, completedAny)
    const section = args.section ? lessonSection(part, args.section) : []
    // A section the lesson no longer has (edited, or a recap) opens the part.
    const scope =
      args.scope === "full"
        ? ("full" as const)
        : args.scope === "section" && section.length > 0
          ? ("section" as const)
          : ("part" as const)
    const slice = scope === "full" ? all : scope === "section" ? section : part
    const example = section.find((b) => b.role === "example")
    return {
      scope,
      /** How many cards each scope holds, so the chooser can say how long each is. */
      sectionSize: section.length,
      partSize: part.length,
      fullSize: all.length,
      /** The worked example's heading, naming the section. */
      sectionTitle: example?.block.title ?? null,
      courseId: course._id,
      courseTitle: course.title,
      lessonId: lesson._id,
      lessonTitle: lesson.title,
      kpId: kp._id,
      kpTitle: kp.title,
      blocks: slice.map((b) => b.block),
      checkKeys: slice.map((b) => b.checkKey ?? null),
      /** Positions in the full lesson, so a report names a stable block. */
      blockIndexes: slice.map((b) => b.index),
    }
  },
})

const lessonArgs = {
  courseId: v.id("dojoCourses"),
  lessonId: v.id("dojoLessons"),
  kpId: v.id("dojoKps"),
}

/** `offered → started`; inserts a `started` row when opened from the map. */
export const startLesson = mutation({
  args: {
    ...lessonArgs,
    /** Opened from the Learn First card (engine.md §4c). */
    learnFirst: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const { view } = await lessonAccess(ctx, user.uid, args.courseId, args.lessonId, args.kpId)
    const limited = await rateLimiter.limit(ctx, "dojoLesson", {
      key: user.uid,
    })
    if (!limited.ok) fail("Slow down a little.")

    const rows = await progressFor(ctx, user.uid, args.lessonId, args.kpId)
    const open = rows.find(
      (r) => r.status === "offered" || r.status === "started"
    )
    if (open) {
      if (open.status === "offered") {
        await ctx.db.patch("dojoLessonProgress", open._id, {
          status: "started",
        })
      }
      return null
    }
    const state = await ctx.db
      .query("dojoKpStates")
      .withIndex("by_uid_and_courseId_and_status", (q) =>
        q.eq("uid", user.uid).eq("courseId", view.progressCourseId)
      )
      .take(401)
    const reason =
      state.find((s) => s.kpId === args.kpId)?.pendingTriggerReason ??
      (args.learnFirst ? "learn_first" : "manual")
    await ctx.db.insert("dojoLessonProgress", {
      uid: user.uid,
      courseId: view.progressCourseId,
      lessonId: args.lessonId,
      kpId: args.kpId,
      status: "started",
      triggerReason: reason,
      offeredAtMs: Date.now(),
    })
    return null
  },
})

/**
 * engine.md §8: widen, queue easier items, clear the offer, record exposures
 * for the slice's checks. Nothing about check answers is sent or stored.
 */
export const completeLesson = mutation({
  args: {
    ...lessonArgs,
    /** Student-local "YYYY-MM-DD", for the daily goal. */
    day: v.optional(v.string()),
    /** Set when the student took only one worked example's section. */
    section: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const { view, lesson, kp } = await lessonAccess(
      ctx,
      user.uid,
      args.courseId,
      args.lessonId,
      args.kpId
    )
    const limited = await rateLimiter.limit(ctx, "dojoLesson", {
      key: user.uid,
    })
    if (!limited.ok) fail("Slow down a little.")
    const nowMs = Date.now()

    const rows = await progressFor(ctx, user.uid, args.lessonId, args.kpId)
    const open = rows.find(
      (r) => r.status === "offered" || r.status === "started"
    )
    // A double submit (second tab, retry) must not widen twice.
    if (!open && rows[0]?.status === "completed") return { kpId: kp._id }

    const completedBefore = await hasCompletedAnySlice(
      ctx,
      user.uid,
      lesson._id
    )
    // A slice paid once (any KP's first slice still pays).
    const xp = lessonXp(
      lesson.estMinutes,
      rows.some((r) => r.status === "completed")
    )
    await addDaily(ctx, {
      uid: user.uid,
      day: trustedDay(args.day, nowMs),
      courseId: view.progressCourseId,
      xp,
    })
    if (open) {
      await ctx.db.patch("dojoLessonProgress", open._id, {
        status: "completed",
        completedAtMs: nowMs,
        xp,
      })
    } else {
      await ctx.db.insert("dojoLessonProgress", {
        uid: user.uid,
        courseId: view.progressCourseId,
        lessonId: args.lessonId,
        kpId: args.kpId,
        status: "completed",
        triggerReason: "manual",
        offeredAtMs: nowMs,
        completedAtMs: nowMs,
        xp,
      })
    }

    const { states, cards } = await loadStudentState(
      ctx,
      user.uid,
      view.progressCourseId
    )
    const stateRow = states.get(kp._id) ?? null
    const snapshot = stepLessonCompleted(
      { model: rowToModel(stateRow), card: rowToCard(cards.get(kp._id) ?? null) },
      nowMs,
      view.settings
    )
    const fields = {
      ...modelToFields(snapshot.model),
      pendingLessonId: undefined,
      pendingTriggerReason: undefined,
      pendingSectionKey: undefined,
    }
    if (stateRow) {
      await ctx.db.patch("dojoKpStates", stateRow._id, fields)
    } else {
      await ctx.db.insert("dojoKpStates", {
        uid: user.uid,
        courseId: view.progressCourseId,
        kpId: kp._id,
        replayVersion: 0,
        ...fields,
      })
    }

    const part = lessonSlice(
      (await lessonBlocks(ctx, lesson)).map((b, index) => ({
        ...b,
        index,
        kpId: b.kpId as string | undefined,
      })),
      kp._id,
      completedBefore
    )
    const section = args.section ? lessonSection(part, args.section) : []
    // Only the checks the student saw count as exposures.
    for (const block of section.length > 0 ? section : part) {
      if (!block.checkKey) continue
      await ctx.db.insert("dojoExposures", {
        uid: user.uid,
        itemOrCheckKey: block.checkKey,
        courseId: view.progressCourseId,
        atMs: nowMs,
      })
    }
    return { kpId: kp._id }
  },
})

/** "Not completed": the offer stays pending and shows as a banner. */
export const abandonLesson = mutation({
  args: lessonArgs,
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const { view } = await lessonAccess(ctx, user.uid, args.courseId, args.lessonId, args.kpId)
    const rows = await progressFor(ctx, user.uid, args.lessonId, args.kpId)
    const open = rows.find((r) => r.status === "started")
    if (open) {
      await ctx.db.patch("dojoLessonProgress", open._id, {
        status: "not_completed",
      })
      // Keep an `offered` row so a later trigger doesn't stack a second offer.
      await ctx.db.insert("dojoLessonProgress", {
        uid: user.uid,
        courseId: view.progressCourseId,
        lessonId: args.lessonId,
        kpId: args.kpId,
        status: "offered",
        triggerReason: open.triggerReason,
        offeredAtMs: Date.now(),
      })
    }
    return null
  },
})
