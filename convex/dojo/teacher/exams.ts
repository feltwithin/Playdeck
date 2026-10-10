import { v } from "convex/values"

import type { Id } from "../../_generated/dataModel"
import { type MutationCtx, mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { requireClassOwner, requireLinkedClass } from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"

/** Matches `MAX_EXAMS_PER_CLASS` in `lib/access.ts` (what students see). */
const MAX_EXAMS = 20
const MAX_TITLE = 80

const examFields = {
  title: v.string(),
  dateMs: v.number(),
  topics: v.array(v.object({ topicId: v.id("dojoTopics"), weight: v.number() })),
  aggregation: v.union(v.literal("min"), v.literal("weighted")),
}

type ExamInput = {
  title: string
  dateMs: number
  topics: { topicId: Id<"dojoTopics">; weight: number }[]
  aggregation: "min" | "weighted"
}

async function validateExam(
  ctx: MutationCtx,
  courseId: Id<"dojoCourses">,
  input: ExamInput
): Promise<ExamInput> {
  const title = input.title.trim()
  if (!title) fail("Give the exam a title.")
  if (title.length > MAX_TITLE) fail(`Keep the title under ${MAX_TITLE} characters.`)
  if (!Number.isFinite(input.dateMs)) fail("Pick a date.")
  if (input.topics.length === 0) fail("Pick at least one topic.")
  const tree = await loadCourseTree(ctx, courseId)
  const topicIds = new Set<string>(tree.topics.map((t) => t._id))
  const seen = new Set<string>()
  for (const t of input.topics) {
    if (!topicIds.has(t.topicId)) fail("That topic isn't part of this course.")
    if (seen.has(t.topicId)) fail("Each topic can only appear once.")
    seen.add(t.topicId)
    if (!Number.isFinite(t.weight) || t.weight <= 0) fail("Weights must be above zero.")
  }
  return { ...input, title }
}

export const listExams = query({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireLinkedClass(ctx, args.classId, args.courseId)
    const rows = await ctx.db
      .query("dojoExams")
      .withIndex("by_classId_and_dateMs", (q) => q.eq("classId", args.classId))
      .take(MAX_EXAMS)
    return rows
      .filter((e) => e.courseId === args.courseId)
      .map((e) => ({
        id: e._id,
        title: e.title,
        dateMs: e.dateMs,
        topics: e.topics,
        aggregation: e.aggregation,
      }))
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
    if (!row) fail("Exam not found.")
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
    if (!row) fail("Exam not found.")
    await requireClassOwner(ctx, row.classId)
    await ctx.db.delete("dojoExams", args.examId)
    return null
  },
})
