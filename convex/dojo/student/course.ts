import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { query } from "../../_generated/server"
import { pPass } from "../engine/pass"
import { nextActivity } from "../engine/select"
import type { KpStatus } from "../engine/types"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { loadCourseModel, rowToCard, rowToModel } from "../lib/courseModel"

import { loadStudentState } from "./state"

/** Accuracy window for the focus header ("4/4 correct"). */
const RECENT_WINDOW = 10

export type MapKpStatus = "not_started" | KpStatus

export type ContinueTarget =
  | { kind: "practice"; kpId: Id<"dojoKps">; label: string }
  | { kind: "review"; kpId: Id<"dojoKps">; label: string; due: number }
  | { kind: "caught_up"; label: string; nextReviewMs?: number }

/**
 * The course map and Continue for the practice screen's "Change focus"
 * sheet (student-experience.md §2). `nowMs` comes from the client (queries
 * can't read the clock); it is only used to rank reviews and rest windows.
 */
export const getCourse = query({
  args: { slug: v.string(), nowMs: v.number() },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const course = await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
    if (!course) return null
    const view = await effectiveCourseView(ctx, user.uid, course._id)
    if (!view) return null

    const model = await loadCourseModel(ctx, view)
    const { states, cards } = await loadStudentState(ctx, user.uid, course._id)
    const engineStates = new Map(
      [...states].map(([id, row]) => [id as string, rowToModel(row)])
    )
    const engineCards = new Map(
      [...cards].map(([id, row]) => [id as string, rowToCard(row)!])
    )
    const kpTitle = new Map(model.kps.map((k) => [k._id as string, k.title]))
    const lessonKeyById = new Map<string, string>()
    for (const row of states.values()) {
      if (!row.pendingLessonId || lessonKeyById.has(row.pendingLessonId)) continue
      const lesson = await ctx.db.get("dojoLessons", row.pendingLessonId)
      if (lesson) lessonKeyById.set(lesson._id, lesson.key)
    }

    const activity = nextActivity({
      kps: model.engineKps,
      states: engineStates,
      cards: engineCards,
      exams: view.exams,
      nowMs: args.nowMs,
      settings: view.settings,
    })
    const dueCount = model.engineKps.filter(
      (k) => k.enabled && (engineCards.get(k.id)?.dueMs ?? Infinity) <= args.nowMs
    ).length

    let next: ContinueTarget
    if (activity.kind === "review") {
      next = {
        kind: "review",
        kpId: activity.kpId as Id<"dojoKps">,
        due: dueCount,
        label: dueCount === 1 ? "1 review due" : `${dueCount} reviews due`,
      }
    } else if (activity.kind === "practice") {
      const title = kpTitle.get(activity.kpId) ?? "this topic"
      next = {
        kind: "practice",
        kpId: activity.kpId as Id<"dojoKps">,
        label:
          activity.why === "frontier"
            ? `Start: ${title}`
            : activity.why === "relearning"
              ? `Refresh: ${title}`
              : `Keep going: ${title}`,
      }
    } else if (activity.kind === "caught_up") {
      next = {
        kind: "caught_up",
        label: "All caught up",
        ...(activity.nextReviewMs != null
          ? { nextReviewMs: activity.nextReviewMs }
          : {}),
      }
    } else {
      next = {
        kind: "practice",
        kpId: activity.kpId as Id<"dojoKps">,
        label: `Keep going: ${kpTitle.get(activity.kpId) ?? "this topic"}`,
      }
    }

    const enabledKps = model.engineKps.filter((k) => k.enabled)
    const passedCount = enabledKps.filter(
      (k) => engineStates.get(k.id)?.status === "passed"
    ).length

    const topics = model.topics
      .filter((t) => !view.disabledTopicIds.has(t._id))
      .map((topic) => ({
        id: topic._id,
        key: topic.key,
        title: topic.title,
        kps: model.kps
          .filter(
            (k) => k.topicId === topic._id && !view.disabledKpIds.has(k._id)
          )
          .sort((a, b) => a.order - b.order)
          .map((kp) => {
            const state = engineStates.get(kp._id)
            const row = states.get(kp._id)
            const unmet = kp.prerequisiteKpIds
              .filter((p) => engineStates.get(p)?.status !== "passed")
              .map((p) => ({ id: p, title: kpTitle.get(p) ?? "a prerequisite" }))
            return {
              id: kp._id,
              title: kp.title,
              status: (state?.status ?? "not_started") as MapKpStatus,
              /** The progress ring: P(θ ≥ passB). Raw θ is never sent. */
              pPass: state ? pPass(state, kp) : 0,
              pendingLesson: row?.pendingLessonId != null,
              pendingLessonKey: row?.pendingLessonId
                ? (lessonKeyById.get(row.pendingLessonId) ?? null)
                : null,
              unmetPrerequisites: unmet,
            }
          }),
      }))
      .filter((t) => t.kps.length > 0)

    const served = await ctx.db
      .query("dojoServed")
      .withIndex("by_uid_and_courseId", (q) =>
        q.eq("uid", user.uid).eq("courseId", course._id)
      )
      .first()

    return {
      course: {
        id: course._id,
        slug: course.slug,
        title: course.title,
        passRingTarget: view.settings.passProbability,
      },
      totals: { passed: passedCount, total: enabledKps.length },
      next,
      servedKpId: served?.kpId ?? null,
      topics,
      exams: view.exams
        .map((e) => ({ title: e.title, dateMs: e.dateMs }))
        .sort((a, b) => a.dateMs - b.dateMs),
    }
  },
})

/** The last attempts on a KP: the "n/m correct" chip in the focus header. */
export const recentAccuracy = query({
  args: { courseId: v.id("dojoCourses"), kpId: v.id("dojoKps") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) return null
    const rows = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
        q.eq("uid", user.uid).eq("kpId", args.kpId)
      )
      .order("desc")
      .take(RECENT_WINDOW * 3)
    const graded = rows
      .filter((r) => r.responseType !== "skip" && !r.voided)
      .slice(0, RECENT_WINDOW)
    return {
      total: graded.length,
      correct: graded.filter((r) => r.correct === true).length,
    }
  },
})
