import { v } from "convex/values"

import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { requireClassOwner, requireLinkedClass } from "../lib/access"
import { examFields, MAX_EXAMS, toExamDto, validateExam } from "../lib/exams"

export const listExams = query({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireLinkedClass(ctx, args.classId, args.courseId)
    const rows = await ctx.db
      .query("dojoExams")
      .withIndex("by_classId_and_dateMs", (q) => q.eq("classId", args.classId))
      .take(MAX_EXAMS)
    return rows.filter((e) => e.courseId === args.courseId).map(toExamDto)
  },
})

export const createExam = mutation({
  args: {
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    ...examFields,
  },
  handler: async (ctx, args) => {
    await requireLinkedClass(ctx, args.classId, args.courseId)
    const existing = await ctx.db
      .query("dojoExams")
      .withIndex("by_classId_and_dateMs", (q) => q.eq("classId", args.classId))
      .take(MAX_EXAMS)
    if (existing.length >= MAX_EXAMS) fail("This class has too many exams.")
    const { classId, courseId, ...input } = args
    const exam = await validateExam(ctx, courseId, input)
    return await ctx.db.insert("dojoExams", { classId, courseId, ...exam })
  },
})

export const updateExam = mutation({
  args: { examId: v.id("dojoExams"), ...examFields },
  handler: async (ctx, args) => {
    const row = await ctx.db.get("dojoExams", args.examId)
    // Course-level exams (no class) are the admin's, edited in Studio.
    if (!row || !row.classId) fail("Exam not found.")
    await requireLinkedClass(ctx, row.classId, row.courseId)
    const { examId, ...input } = args
    const exam = await validateExam(ctx, row.courseId, input)
    await ctx.db.patch("dojoExams", examId, exam)
    return null
  },
})

export const deleteExam = mutation({
  args: { examId: v.id("dojoExams") },
  handler: async (ctx, args) => {
    const row = await ctx.db.get("dojoExams", args.examId)
    if (!row || !row.classId) fail("Exam not found.")
    await requireClassOwner(ctx, row.classId)
    await ctx.db.delete("dojoExams", args.examId)
    return null
  },
})
