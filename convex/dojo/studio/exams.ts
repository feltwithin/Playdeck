import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { type MutationCtx, mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { requireDojoAdmin } from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"
import { examFields, MAX_EXAMS, toExamDto, validateExam } from "../lib/exams"

/**
 * Course-level exams (no class): set by the admin, seen by every student who
 * can reach the course, public-only students included.
 */

async function courseExams(ctx: MutationCtx, courseId: Id<"dojoCourses">) {
  return await ctx.db
    .query("dojoExams")
    .withIndex("by_courseId_and_classId_and_dateMs", (q) =>
      q.eq("courseId", courseId).eq("classId", undefined)
    )
    .take(MAX_EXAMS)
}

/** The course's exams plus the topics an exam can cover. */
export const listCourseExams = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const rows = await ctx.db
      .query("dojoExams")
      .withIndex("by_courseId_and_classId_and_dateMs", (q) =>
        q.eq("courseId", args.courseId).eq("classId", undefined)
      )
      .take(MAX_EXAMS)
    const tree = await loadCourseTree(ctx, args.courseId)
    return {
      exams: rows.map(toExamDto),
      topics: tree.topics.map((t) => ({ id: t._id, title: t.title })),
    }
  },
})

export const createCourseExam = mutation({
  args: { courseId: v.id("dojoCourses"), ...examFields },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    if ((await courseExams(ctx, args.courseId)).length >= MAX_EXAMS) {
      fail("This course has too many exams.")
    }
    const { courseId, ...input } = args
    const exam = await validateExam(ctx, courseId, input)
    return await ctx.db.insert("dojoExams", { courseId, ...exam })
  },
})

export const updateCourseExam = mutation({
  args: { examId: v.id("dojoExams"), ...examFields },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const row = await ctx.db.get("dojoExams", args.examId)
    if (!row || row.classId) fail("Exam not found.")
    const { examId, ...input } = args
    const exam = await validateExam(ctx, row.courseId, input)
    await ctx.db.patch("dojoExams", examId, exam)
    return null
  },
})

export const deleteCourseExam = mutation({
  args: { examId: v.id("dojoExams") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const row = await ctx.db.get("dojoExams", args.examId)
    if (!row || row.classId) fail("Exam not found.")
    await ctx.db.delete("dojoExams", args.examId)
    return null
  },
})
