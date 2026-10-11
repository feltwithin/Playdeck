import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { query } from "../../_generated/server"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { loadCatalog } from "../lib/catalog"
import { loadCourseModel, rowToCard, rowToModel } from "../lib/courseModel"
import { loadPendingLessons, studentExamReadiness } from "../lib/examReadiness"
import { examPrepProgress } from "../engine/select"

import { loadExamExposure, loadStudentState } from "./state"

/** Courses scanned for exams, and exams shown on the landing page. */
const MAX_STATUS_COURSES = 20
const MAX_STATUS_EXAMS = 6

/**
 * The "Status" strip on /dojo: every upcoming exam across the student's
 * courses with its readiness. `readiness` is null while the evidence is too
 * thin to trust ("Unsure", `examConfidence`). `nowMs` comes from the client.
 */
export const getStatus = query({
  args: { nowMs: v.number() },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const { mine } = await loadCatalog(ctx, user.uid)

    const exams = []
    for (const { course } of mine.slice(0, MAX_STATUS_COURSES)) {
      const view = await effectiveCourseView(ctx, user.uid, course._id)
      if (!view || view.exams.every((e) => e.dateMs < args.nowMs)) continue

      const model = await loadCourseModel(ctx, view)
      const { states, cards } = await loadStudentState(ctx, user.uid, view.progressCourseId)
      const { lessonMinutesByKp } = await loadPendingLessons(ctx, model, states)
      const engineStates = new Map(
        [...states].map(([id, row]) => [id as string, rowToModel(row)])
      )
      const readiness = await studentExamReadiness(ctx, {
        view,
        model,
        states: engineStates,
        cards: new Map([...cards].map(([id, row]) => [id as string, rowToCard(row)!])),
        lessonMinutesByKp,
        nowMs: args.nowMs,
      })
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
        exams.push({
          courseSlug: course.slug,
          courseTitle: course.title,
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
        })
      }
    }

    exams.sort((a, b) => a.dateMs - b.dateMs)
    return { exams: exams.slice(0, MAX_STATUS_EXAMS) }
  },
})
