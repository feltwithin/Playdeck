import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { loadCourseTree } from "./courseTree"

/**
 * Exam rows shared by class exams (teacher) and course exams (admin). Matches
 * `MAX_EXAMS_PER_SCOPE` in `access.ts`, which bounds what students see.
 */
export const MAX_EXAMS = 20
const MAX_TITLE = 80

export const examFields = {
  title: v.string(),
  dateMs: v.number(),
  topics: v.array(v.object({ topicId: v.id("dojoTopics"), weight: v.number() })),
  aggregation: v.union(v.literal("min"), v.literal("weighted")),
}

export type ExamInput = {
  title: string
  dateMs: number
  topics: { topicId: Id<"dojoTopics">; weight: number }[]
  aggregation: "min" | "weighted"
}

export async function validateExam(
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

export function toExamDto(e: Doc<"dojoExams">) {
  return {
    id: e._id,
    title: e.title,
    dateMs: e.dateMs,
    topics: e.topics,
    aggregation: e.aggregation,
  }
}
