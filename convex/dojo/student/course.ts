import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { query } from "../../_generated/server"
import { retrievability } from "../engine/fsrs"
import { pPass } from "../engine/pass"
import {
  type ExamReady,
  examPrepProgress,
  examReadyOf,
  nextActivity,
} from "../engine/select"
import type { KpStatus } from "../engine/types"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { loadPendingLessons, studentExamReadiness } from "../lib/examReadiness"
import { groupProgress, resolveFocus, resolveGroups } from "../lib/focusGroups"
import {
  loadCourseModel,
  rowToCard,
  rowToModel,
} from "../lib/courseModel"

import {
  loadExamExposure,
  loadLearnFirst,
  loadStreak,
  loadStudentState,
  reviewDueFn,
} from "./state"

/** Accuracy window for the focus header ("4/4 correct"). */
const RECENT_WINDOW = 10

export type MapKpStatus = "not_started" | KpStatus

export type ContinueTarget =
  | { kind: "practice"; kpId: Id<"dojoKps">; label: string }
  | { kind: "review"; kpId: Id<"dojoKps">; label: string; due: number }
  | {
      kind: "caught_up"
      label: string
      nextReviewMs?: number
      /** Everything for the nearest exam passed and prepped. */
      examReady?: ExamReady
    }

/**
 * Just the course id for a slug, so the practice screen can start `getCurrent`
 * and `serveNext` without waiting for the whole `getCourse` model. Access is
 * still enforced by the queries and mutations that take the id.
 */
export const courseIdForSlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args): Promise<Id<"dojoCourses"> | null> => {
    await requireDojoStudent(ctx)
    const course = await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
    return course?._id ?? null
  },
})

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
    const { states, cards } = await loadStudentState(ctx, user.uid, view.progressCourseId)
    const engineStates = new Map(
      [...states].map(([id, row]) => [id as string, rowToModel(row)])
    )
    const engineCards = new Map(
      [...cards].map(([id, row]) => [id as string, rowToCard(row)!])
    )
    const kpTitle = new Map(model.kps.map((k) => [k._id as string, k.title]))
    const { lessonKeyById, lessonMinutesByKp } = await loadPendingLessons(ctx, model, states)

    const examExposure = await loadExamExposure(
      ctx,
      user.uid,
      view,
      model.engineKps,
      states,
      args.nowMs
    )
    const learnFirst = await loadLearnFirst(ctx, user.uid, view, model)
    const activity = nextActivity({
      kps: model.engineKps,
      states: engineStates,
      cards: engineCards,
      exams: view.exams,
      nowMs: args.nowMs,
      settings: view.settings,
      examExposure,
      ...learnFirst,
      ...(await loadStreak(ctx, user.uid, states)),
    })
    const examPrep = examPrepProgress(
      model.engineKps,
      engineStates,
      view.exams,
      examExposure,
      args.nowMs
    )
    const enabledIds = model.engineKps.filter((k) => k.enabled)
    const reviewDue = reviewDueFn(view, model.engineKpById, states, cards, args.nowMs)
    const dueCount = enabledIds.filter(
      (k) => (reviewDue(k.id) ?? Infinity) <= args.nowMs
    ).length
    const nextDueMs = enabledIds
      .map((k) => reviewDue(k.id))
      .filter((d): d is number => d !== undefined && d > args.nowMs)
      .sort((a, b) => a - b)[0]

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
    } else if (activity.kind === "lesson") {
      next = {
        kind: "practice",
        kpId: activity.kpId as Id<"dojoKps">,
        label: `Lesson: ${kpTitle.get(activity.kpId) ?? "this topic"}`,
      }
    } else if (activity.kind === "consolidate") {
      next = {
        kind: "practice",
        kpId: activity.kpId as Id<"dojoKps">,
        label: `Exam prep: ${kpTitle.get(activity.kpId) ?? "this topic"}`,
      }
    } else if (activity.kind === "caught_up") {
      const examReady = examReadyOf(examPrep)
      next = {
        kind: "caught_up",
        label: examReady?.title ? `Ready for ${examReady.title}` : "All caught up",
        ...(activity.nextReviewMs != null
          ? { nextReviewMs: activity.nextReviewMs }
          : {}),
        ...(examReady ? { examReady } : {}),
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
            const unmet = (model.engineKpById.get(kp._id)?.prerequisiteIds ?? [])
              .filter((p) => engineStates.get(p)?.status !== "passed")
              .map((p) => ({ id: p, title: kpTitle.get(p) ?? "a prerequisite" }))
            return {
              id: kp._id,
              title: kp.title,
              status: (state?.status ?? "not_started") as MapKpStatus,
              /** Passed by implicit credit, not yet answered (engine.md §4a). */
              inferred: state?.inferred === true,
              /** The progress ring: P(θ ≥ passB). Raw θ is never sent. */
              pPass: state ? pPass(state, kp) : 0,
              /** R now for passed KPs (below 0.7 the map shows "fading"). */
              recall:
                state?.status === "passed"
                  ? retrievability(
                      engineCards.get(kp._id),
                      args.nowMs,
                      view.settings.fsrsRequestRetention
                    )
                  : null,
              pendingLesson: row?.pendingLessonId != null && lessonKeyById.has(row.pendingLessonId),
              pendingLessonKey: row?.pendingLessonId
                ? (lessonKeyById.get(row.pendingLessonId) ?? null)
                : null,
              unmetPrerequisites: unmet,
            }
          }),
      }))
      .filter((t) => t.kps.length > 0)

    // "Change focus" groups; null when the course doesn't offer them.
    const groups = resolveGroups(view, model)
    const current = groups.length > 0 ? await resolveFocus(ctx, user.uid, view, model) : null
    const focus =
      groups.length > 0
        ? {
            current: current?.key ?? null,
            groups: groups.map((g) => ({
              key: g.key,
              title: g.title,
              ...groupProgress(g, states),
            })),
          }
        : null

    const exams = await studentExamReadiness(ctx, {
      view,
      model,
      states: engineStates,
      cards: engineCards,
      lessonMinutesByKp,
      nowMs: args.nowMs,
    })

    return {
      course: {
        id: course._id,
        slug: course.slug,
        title: course.title,
        passRingTarget: view.settings.passProbability,
      },
      totals: { passed: passedCount, total: enabledKps.length },
      next,
      topics,
      reviews: {
        due: dueCount,
        ...(nextDueMs !== undefined ? { nextReviewMs: nextDueMs } : {}),
      },
      exams,
      /** Exam-prep progress (engine.md §11a); null without an upcoming exam. */
      examPrep,
      focus,
      /** Learn First (engine.md §4c): the student's switch in Change focus. */
      learnFirst: learnFirst.learnFirst !== undefined,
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
