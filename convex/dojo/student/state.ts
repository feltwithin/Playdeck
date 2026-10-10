import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import type { MutationCtx } from "../../_generated/server"
import type { CourseView } from "../lib/access"

/** ≤ 400 KPs per course (data-model.md §6). */
const MAX_STATES = 401

/** A student's rows for one course, keyed by KP. */
export async function loadStudentState(
  ctx: AppCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<{
  states: Map<Id<"dojoKps">, Doc<"dojoKpStates">>
  cards: Map<Id<"dojoKps">, Doc<"dojoCards">>
}> {
  const stateRows = await ctx.db
    .query("dojoKpStates")
    .withIndex("by_uid_and_courseId_and_status", (q) =>
      q.eq("uid", uid).eq("courseId", courseId)
    )
    .take(MAX_STATES)
  const cardRows = await ctx.db
    .query("dojoCards")
    .withIndex("by_uid_and_courseId_and_dueMs", (q) =>
      q.eq("uid", uid).eq("courseId", courseId)
    )
    .take(MAX_STATES)
  return {
    states: new Map(stateRows.map((r) => [r.kpId, r])),
    cards: new Map(cardRows.map((r) => [r.kpId, r])),
  }
}

/**
 * Public-only students get an enrolment row on first use so the course shows
 * under "Your courses"; class students don't need one.
 */
export async function touchEnrollment(
  ctx: MutationCtx,
  uid: string,
  view: CourseView,
  nowMs: number
) {
  const courseId = view.course._id
  const row = await ctx.db
    .query("dojoEnrollments")
    .withIndex("by_uid_and_courseId", (q) =>
      q.eq("uid", uid).eq("courseId", courseId)
    )
    .first()
  if (row) {
    await ctx.db.patch("dojoEnrollments", row._id, { lastActiveMs: nowMs })
  } else if (view.classIds.length === 0) {
    await ctx.db.insert("dojoEnrollments", {
      uid,
      courseId,
      startedAt: new Date(nowMs).toISOString(),
      lastActiveMs: nowMs,
    })
  }
}
