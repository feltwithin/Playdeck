import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import type { MutationCtx } from "../../_generated/server"
import type { CourseView } from "../lib/access"
import { INTERLEAVE_RUN } from "../engine/select"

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
 * The KP the student answered last and how many answers in a row it got
 * (skips and voided attempts don't count; a lesson in between resets the
 * run), for interleaving (engine.md §4).
 * The seed depends only on stored attempts, so `getCourse` and `serveNext`
 * rotate to the same KP.
 */
export async function loadStreak(
  ctx: AppCtx,
  uid: string,
  states: ReadonlyMap<Id<"dojoKps">, Doc<"dojoKpStates">>
): Promise<{ streak?: { kpId: string; count: number }; seed: string }> {
  let latest: Doc<"dojoKpStates"> | undefined
  let otherMax = -Infinity
  for (const row of states.values()) {
    const at = row.lastAttemptMs ?? -Infinity
    if (latest === undefined || at > (latest.lastAttemptMs ?? -Infinity)) {
      if (latest) otherMax = Math.max(otherMax, latest.lastAttemptMs ?? -Infinity)
      latest = row
    } else {
      otherMax = Math.max(otherMax, at)
    }
  }
  if (latest?.lastAttemptMs === undefined) return { seed: uid }
  const recent = await ctx.db
    .query("dojoAttempts")
    .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", latest.kpId).gt("answeredAtMs", otherMax)
    )
    .order("desc")
    .take(INTERLEAVE_RUN + 3)
  // A lesson in between starts a new run, so post-lesson practice gets its own items.
  const cut = recent.findIndex((a) => a.afterLessonId !== recent[0].afterLessonId)
  const run = cut === -1 ? recent : recent.slice(0, cut)
  const count = run.filter((a) => !a.voided && a.responseType !== "skip").length
  return {
    streak: { kpId: latest.kpId, count },
    seed: `${uid}:${latest.lastAttemptMs}`,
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
