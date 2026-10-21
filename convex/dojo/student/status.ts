import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { query } from "../../_generated/server"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { loadCatalog } from "../lib/catalog"
import { loadCourseModel, rowToCard, rowToModel } from "../lib/courseModel"
import {
  loadExamItemCounts,
  loadPendingLessons,
  studentExamReadiness,
} from "../lib/examReadiness"
import { examPrepProgress } from "../engine/select"
import { dailyGoalXp } from "../engine/xp"

import { loadExamExposure, loadStudentState, reviewDueFn } from "./state"

/** Courses scanned for exams, and exams shown on the landing page. */
const MAX_STATUS_COURSES = 20
const MAX_STATUS_EXAMS = 6
const DAY_MS = 24 * 60 * 60 * 1000
/** "Skip N days → readiness drops to…" */
const SKIP_DAYS = 3

/**
 * The "Status" strip on /dojo: every upcoming exam across the student's
 * courses with its readiness. `readiness` is null while the evidence is too
 * thin to trust ("Unsure", `examConfidence`). `nowMs` comes from the client.
 */
export const getStatus = query({
  args: {
    nowMs: v.number(),
    /** End of the student's local day: what's "due today". */
    dayEndMs: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const { mine } = await loadCatalog(ctx, user.uid)
    const dayEndMs = args.dayEndMs ?? args.nowMs + DAY_MS

    const exams = []
    // Reviews across every course, spoken of as topics (the SRS stays out of sight).
    let dueToday = 0
    let dueTomorrow = 0
    let nextDueMs: number | null = null
    let examMinutesPerDay = 0
    // The course with the most fading topics: where the refresh quest leads.
    let reviewCourse: { slug: string | null; due: number } = { slug: null, due: 0 }
    for (const { course } of mine.slice(0, MAX_STATUS_COURSES)) {
      const view = await effectiveCourseView(ctx, user.uid, course._id)
      if (!view) continue
      const model = await loadCourseModel(ctx, view)
      const { states, cards } = await loadStudentState(ctx, user.uid, view.progressCourseId)

      const dueOf = reviewDueFn(view, model.engineKpById, states, cards, args.nowMs)
      let courseDue = 0
      for (const kpId of states.keys()) {
        const due = dueOf(kpId)
        if (due === undefined) continue
        if (due <= dayEndMs) courseDue++
        else if (due <= dayEndMs + DAY_MS) dueTomorrow++
        if (due > args.nowMs && (nextDueMs === null || due < nextDueMs)) nextDueMs = due
      }
      dueToday += courseDue
      if (courseDue > reviewCourse.due) reviewCourse = { slug: course.slug, due: courseDue }

      if (view.exams.every((e) => e.dateMs < args.nowMs)) continue
      const { lessonMinutesByKp } = await loadPendingLessons(ctx, model, states)
      const engineStates = new Map(
        [...states].map(([id, row]) => [id as string, rowToModel(row)])
      )
      const readinessInput = {
        view,
        model,
        states: engineStates,
        cards: new Map([...cards].map(([id, row]) => [id as string, rowToCard(row)!])),
        lessonMinutesByKp,
        // Loaded once: both readiness runs weight by the same items.
        itemCounts: await loadExamItemCounts(ctx, view, model),
      }
      const readiness = await studentExamReadiness(ctx, {
        ...readinessInput,
        nowMs: args.nowMs,
      })
      // The same exams if the student stays away: what skipping costs.
      const skipped = await studentExamReadiness(ctx, {
        ...readinessInput,
        nowMs: args.nowMs + SKIP_DAYS * DAY_MS,
      })
      examMinutesPerDay += Math.max(0, ...readiness.map((e) => e.minutesPerDay))
      // Exam prep progress (engine.md §11a), for the nearest exam in its window.
      const prep = examPrepProgress(
        model.engineKps,
        engineStates,
        view.exams,
        await loadExamExposure(ctx, user.uid, view, model.engineKps, states, args.nowMs),
        args.nowMs
      )

      // A class exam and a course exam can be the same exam; show it once.
      const seen = new Set<string>()
      for (const exam of readiness) {
        const key = `${exam.title.trim().toLowerCase()}|${exam.dateMs}`
        if (seen.has(key)) continue
        seen.add(key)
        // The weakest KP is the quest's action: practise it next. Once it's
        // passed, Continue (exam prep) knows better than one fixed KP.
        const weakest = exam.weakest[0]
        const weakestPassed =
          weakest !== undefined && engineStates.get(weakest.kpId)?.status === "passed"
        const examPrep = prep && prep.examMs === exam.dateMs ? prep : null
        const later = skipped.find(
          (e) => e.title === exam.title && e.dateMs === exam.dateMs
        )
        exams.push({
          courseSlug: course.slug,
          courseTitle: course.title,
          progressCourseId: view.progressCourseId,
          examTitle: exam.title,
          dateMs: exam.dateMs,
          daysLeft: exam.daysLeft,
          readiness: exam.confident ? exam.readiness : null,
          minutesPerDay: exam.minutesPerDay,
          focus:
            weakest && !weakestPassed
              ? { kpId: weakest.kpId as Id<"dojoKps">, title: weakest.title }
              : null,
          prep: examPrep ? { done: examPrep.done, total: examPrep.total } : null,
          // Only while the exam is further off than the skip, and both are trusted.
          skipReadiness:
            exam.confident && later?.confident && exam.daysLeft > SKIP_DAYS
              ? later.readiness
              : null,
        })
      }
    }

    exams.sort((a, b) => a.dateMs - b.dateMs)
    return {
      exams: exams.slice(0, MAX_STATUS_EXAMS),
      today: {
        dueToday,
        dueTomorrow,
        reviewSlug: reviewCourse.slug,
        nextDueMs,
        skipDays: SKIP_DAYS,
        suggestedGoalXp: dailyGoalXp({ dueTopics: dueToday, examMinutesPerDay }),
      },
    }
  },
})
