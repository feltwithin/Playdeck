import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"

/** Same bounds as `courseModel.ts` (+1 so overflow is detectable). */
const MAX_TOPICS = 61
const MAX_KPS = 401
const MAX_LESSONS = 501

export type CourseTree = {
  topics: Doc<"dojoTopics">[]
  kps: Doc<"dojoKps">[]
  lessons: Doc<"dojoLessons">[]
}

/**
 * The non-retired structure of a course, regardless of any student's view.
 * Teachers use it for the overlay, the heatmap columns and validation of ids.
 */
export async function loadCourseTree(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<CourseTree> {
  const topics = (
    await ctx.db
      .query("dojoTopics")
      .withIndex("by_courseId_and_order", (q) => q.eq("courseId", courseId))
      .take(MAX_TOPICS)
  ).filter((t) => !t.retired)
  const topicIds = new Set<string>(topics.map((t) => t._id))
  const kps = (
    await ctx.db
      .query("dojoKps")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
      .take(MAX_KPS)
  ).filter((k) => !k.retired && topicIds.has(k.topicId))
  const lessons = (
    await ctx.db
      .query("dojoLessons")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
      .take(MAX_LESSONS)
  ).filter((l) => !l.retired && topicIds.has(l.topicId))
  return { topics, kps, lessons }
}

/** KPs a class's overlay leaves enabled: not disabled directly or via topic. */
export function enabledKpIds(
  tree: CourseTree,
  link: Pick<Doc<"dojoClassLinks">, "disabledKpIds" | "disabledTopicIds">
): Set<Id<"dojoKps">> {
  const noKp = new Set<string>(link.disabledKpIds)
  const noTopic = new Set<string>(link.disabledTopicIds)
  return new Set(
    tree.kps
      .filter((k) => !noKp.has(k._id) && !noTopic.has(k.topicId))
      .map((k) => k._id)
  )
}
