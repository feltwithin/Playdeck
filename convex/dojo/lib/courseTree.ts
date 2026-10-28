import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import { contentCourseIdsOf } from "./access"
import { courseGraph, type ModelKp, type ModelTopic } from "./courseModel"

/** Same bounds as `courseModel.ts` (+1 so overflow is detectable). */
const MAX_TOPICS = 301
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

export type CourseOutline = { topics: ModelTopic[]; kps: ModelKp[] }

/**
 * `loadCourseTree`'s topics and KPs, from the course graphs: one row per
 * content course instead of every row, for readers that need no lesson or
 * full-row fields (catalog, heatmap).
 */
export async function loadCourseOutline(
  ctx: AppCtx,
  courseId: Id<"dojoCourses">
): Promise<CourseOutline> {
  const course = await ctx.db.get("dojoCourses", courseId)
  if (!course) return { topics: [], kps: [] }
  const off = new Set<string>([
    ...(course.fork?.disabledTopicIds ?? []),
    ...(course.fork?.disabledKpIds ?? []),
  ])
  const topics: ModelTopic[] = []
  const kps: ModelKp[] = []
  for (const id of contentCourseIdsOf(course)) {
    const graph = await courseGraph(ctx, id)
    for (const { id: _id, ...t } of graph.topics) {
      if (!off.has(_id)) topics.push({ _id, ...t })
    }
    for (const { id: _id, ...k } of graph.kps) kps.push({ _id, ...k })
  }
  topics.sort((a, b) => a.order - b.order)
  const topicIds = new Set<string>(topics.map((t) => t._id))
  return {
    topics,
    kps: kps.filter((k) => !off.has(k._id) && topicIds.has(k.topicId)),
  }
}

/** KPs a class's overlay leaves enabled: not disabled directly or via topic. */
export function enabledKpIds(
  tree: { kps: readonly Pick<ModelKp, "_id" | "topicId">[] },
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
