import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import { contentCourseIdsOf } from "./access"

/** Same bounds as `courseModel.ts` (+1 so overflow is detectable). */
const MAX_TOPICS = 151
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
 * A fork's tree is its parent's plus its own, minus what the fork disables.
 */
export async function loadCourseTree(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<CourseTree> {
  const course = await ctx.db.get("dojoCourses", courseId)
  if (!course) return { topics: [], kps: [], lessons: [] }
  const off = new Set<string>([
    ...(course.fork?.disabledTopicIds ?? []),
    ...(course.fork?.disabledKpIds ?? []),
    ...(course.fork?.disabledLessonIds ?? []),
  ])
  const topics: Doc<"dojoTopics">[] = []
  const kps: Doc<"dojoKps">[] = []
  const lessons: Doc<"dojoLessons">[] = []
  for (const id of contentCourseIdsOf(course)) {
    topics.push(
      ...(
        await ctx.db
          .query("dojoTopics")
          .withIndex("by_courseId_and_order", (q) => q.eq("courseId", id))
          .take(MAX_TOPICS)
      ).filter((t) => !t.retired && !off.has(t._id))
    )
  }
  topics.sort((a, b) => a.order - b.order)
  const topicIds = new Set<string>(topics.map((t) => t._id))
  for (const id of contentCourseIdsOf(course)) {
    kps.push(
      ...(
        await ctx.db
          .query("dojoKps")
          .withIndex("by_courseId_and_key", (q) => q.eq("courseId", id))
          .take(MAX_KPS)
      ).filter((k) => !k.retired && !off.has(k._id) && topicIds.has(k.topicId))
    )
    lessons.push(
      ...(
        await ctx.db
          .query("dojoLessons")
          .withIndex("by_courseId_and_key", (q) => q.eq("courseId", id))
          .take(MAX_LESSONS)
      ).filter((l) => !l.retired && !off.has(l._id) && topicIds.has(l.topicId))
    )
  }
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
