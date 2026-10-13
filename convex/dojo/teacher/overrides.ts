import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { type MutationCtx, mutation } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { contentCourseIdsOf, progressCourseIdOf, requireClassStudent } from "../lib/access"
import { logAudit } from "../lib/audit"
import {
  modelToFields,
  rowToCard,
  rowToModel,
  writeCard,
} from "../lib/courseModel"
import { stepOverride } from "../engine/step"
import type { OverrideKind } from "../engine/types"
import { loadStudentState } from "../student/state"

const overrideArgs = {
  classId: v.id("classes"),
  courseId: v.id("dojoCourses"),
  studentUid: v.string(),
  kpId: v.id("dojoKps"),
}

/**
 * One override: logged in `dojoOverrides` (a replay event, engine.md §10), then
 * applied through `stepOverride` so the incremental write path is the replay's.
 */
async function applyOverride(
  ctx: MutationCtx,
  args: {
    classId: Id<"classes">
    courseId: Id<"dojoCourses">
    studentUid: string
    kpId: Id<"dojoKps">
  },
  kind: OverrideKind
) {
  const { uid: actorUid } = await requireClassStudent(
    ctx,
    args.classId,
    args.courseId,
    args.studentUid
  )
  const [kp, course] = await Promise.all([
    ctx.db.get("dojoKps", args.kpId),
    ctx.db.get("dojoCourses", args.courseId),
  ])
  if (!course) fail("Course not found.")
  if (!kp || !contentCourseIdsOf(course).includes(kp.courseId) || kp.retired) {
    fail("Skill not found.")
  }
  const progressCourseId = progressCourseIdOf(course)

  const nowMs = Date.now()
  const uid = args.studentUid
  const { states, cards } = await loadStudentState(ctx, uid, progressCourseId)
  const stateRow: Doc<"dojoKpStates"> | null = states.get(kp._id) ?? null
  const cardRow: Doc<"dojoCards"> | null = cards.get(kp._id) ?? null

  await ctx.db.insert("dojoOverrides", {
    uid,
    kpId: kp._id,
    courseId: progressCourseId,
    kind,
    actorUid,
    atMs: nowMs,
  })

  const next = stepOverride(
    { model: rowToModel(stateRow), card: rowToCard(cardRow) },
    kind,
    nowMs,
    course.settings
  )
  const fields = {
    ...modelToFields(next.model),
    pendingLessonId: undefined,
    pendingTriggerReason: undefined,
    pendingSectionKey: undefined,
  }
  if (stateRow) {
    await ctx.db.patch("dojoKpStates", stateRow._id, fields)
  } else {
    await ctx.db.insert("dojoKpStates", {
      uid,
      courseId: progressCourseId,
      kpId: kp._id,
      replayVersion: 0,
      ...fields,
    })
  }

  if (next.card) await writeCard(ctx, uid, progressCourseId, kp._id, cardRow, next.card)
  else if (cardRow) await ctx.db.delete("dojoCards", cardRow._id)

  await logAudit(ctx, {
    actorUid,
    action: `override.${kind}`,
    courseId: args.courseId,
    subjectUid: uid,
    details: { kpId: kp._id, kpKey: kp.key, classId: args.classId },
  })

  // An offer the teacher dismissed (or made moot) shouldn't linger.
  const open = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kp._id)
    )
    .order("desc")
    .take(20)
  for (const p of open) {
    if (p.status === "offered" || p.status === "started") {
      await ctx.db.patch("dojoLessonProgress", p._id, { status: "not_completed" })
    }
  }
  return null
}

export const markPassed = mutation({
  args: overrideArgs,
  handler: (ctx, args) => applyOverride(ctx, args, "mark_passed"),
})

export const resetKp = mutation({
  args: overrideArgs,
  handler: (ctx, args) => applyOverride(ctx, args, "reset"),
})

export const dismissLesson = mutation({
  args: overrideArgs,
  handler: (ctx, args) => applyOverride(ctx, args, "dismiss_lesson"),
})
