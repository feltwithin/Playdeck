import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { type MutationCtx, mutation } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { inferredCredit } from "../engine/credit"
import { pickPlacementItem, TEST_OUT_ITEMS } from "../engine/placement"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import type { CourseView } from "../lib/access"
import { applyCredit } from "../lib/credit"
import {
  isServable,
  loadActiveItems,
  loadCourseModel,
  rowToModel,
  toEngineItem,
} from "../lib/courseModel"

import { payload, type ServedItemPayload } from "./practice"
import { loadStudentState, touchEnrollment } from "./state"

/**
 * "I know this" test-out (engine.md §4a). Answers live on the
 * `dojoPlacements` row, not in `dojoAttempts`: they decide whether the KP and
 * what it builds on get an `inferred_pass` and leave the KP models alone.
 */

export type PlacementServe =
  | {
      kind: "item"
      item: ServedItemPayload
      /** "Question n of m". */
      progress: { answered: number; max: number }
    }
  | { kind: "done"; placedCount: number; testOut: boolean }

async function requireView(
  ctx: MutationCtx,
  uid: string,
  courseId: Id<"dojoCourses">
): Promise<CourseView> {
  const view = await effectiveCourseView(ctx, uid, courseId)
  if (!view) fail("Course not found.")
  return view
}

async function placementRow(
  ctx: MutationCtx,
  uid: string,
  view: CourseView
): Promise<Doc<"dojoPlacements"> | null> {
  return await ctx.db
    .query("dojoPlacements")
    .withIndex("by_uid_and_courseId", (q) =>
      q.eq("uid", uid).eq("courseId", view.progressCourseId)
    )
    .unique()
}

/** Starts (or restarts) a test-out of `kpId`: TEST_OUT_ITEMS hard items. */
export const startPlacement = mutation({
  args: { courseId: v.id("dojoCourses"), kpId: v.id("dojoKps") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const model = await loadCourseModel(ctx, view)
    const kp = model.engineKpById.get(args.kpId)
    if (!kp || !kp.enabled) fail("That topic isn't available.")
    const fields = {
      status: "active" as const,
      targetKpId: args.kpId,
      answers: [],
      served: undefined,
      placedCount: undefined,
      startedAtMs: Date.now(),
      finishedAtMs: undefined,
    }
    // The unanswered practice item never became an attempt; resuming it after
    // the test-out would serve a KP the student may have just tested out of.
    const servedRow = await ctx.db
      .query("dojoServed")
      .withIndex("by_uid_and_courseId", (q) =>
        q.eq("uid", user.uid).eq("courseId", args.courseId)
      )
      .first()
    if (servedRow) await ctx.db.delete("dojoServed", servedRow._id)

    const row = await placementRow(ctx, user.uid, view)
    if (row) await ctx.db.patch("dojoPlacements", row._id, fields)
    else {
      await ctx.db.insert("dojoPlacements", {
        uid: user.uid,
        courseId: view.progressCourseId,
        ...fields,
      })
    }
    return null
  },
})

/** "Stop here" during a test-out: nothing is credited. */
export const declinePlacement = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await placementRow(ctx, user.uid, view)
    if (!row || row.status !== "active") return null
    await ctx.db.patch("dojoPlacements", row._id, {
      status: "declined",
      served: undefined,
      finishedAtMs: Date.now(),
    })
    return null
  },
})

/** The next test-out item (resumes the served one), or the result. */
export const servePlacement = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args): Promise<PlacementServe> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await placementRow(ctx, user.uid, view)
    if (!row) fail("No test-out in progress.")
    if (row.status !== "active") {
      return { kind: "done", placedCount: row.placedCount ?? 0, testOut: true }
    }
    // A first-visit placement that was running when placement was removed.
    if (row.targetKpId === undefined) {
      await ctx.db.patch("dojoPlacements", row._id, {
        status: "declined",
        served: undefined,
        finishedAtMs: Date.now(),
      })
      return { kind: "done", placedCount: 0, testOut: true }
    }
    const progress = { answered: row.answers.length, max: TEST_OUT_ITEMS }

    if (row.served) {
      const item = await ctx.db.get("dojoItems", row.served.itemId)
      if (item && isServable(item, view)) {
        return {
          kind: "item",
          item: payload(item, { mode: "practice", servedAtMs: row.served.servedAtMs }),
          progress,
        }
      }
    }

    const model = await loadCourseModel(ctx, view)
    const nowMs = Date.now()
    const kpId = row.targetKpId
    const kp = model.engineKpById.get(kpId)!
    const items = await loadActiveItems(ctx, kpId, view)
    const picked = pickPlacementItem(
      items.map(toEngineItem),
      kp.passB,
      new Set(row.answers.map((a) => a.itemId)),
      true,
      `${user.uid}:${nowMs}`
    )
    if (!picked) {
      return { kind: "done", placedCount: await finish(ctx, user.uid, view, row), testOut: true }
    }
    const item = items.find((i) => i._id === picked.id)!
    await ctx.db.patch("dojoPlacements", row._id, {
      served: { kpId, itemId: item._id, servedAtMs: nowMs },
    })
    await touchEnrollment(ctx, user.uid, view, nowMs)
    return {
      kind: "item",
      item: payload(item, { mode: "practice", servedAtMs: nowMs }),
      progress,
    }
  },
})

/**
 * Records a test-out answer (client-graded, like practice). `correct: false`
 * also covers "I don't know" and ends the test-out at once.
 */
export const submitPlacement = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    itemId: v.id("dojoItems"),
    correct: v.boolean(),
  },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await placementRow(ctx, user.uid, view)
    if (!row || row.status !== "active" || row.served?.itemId !== args.itemId) {
      fail("That question is no longer current.")
    }
    const answers = [
      ...row.answers,
      { kpId: row.served.kpId, itemId: args.itemId, correct: args.correct },
    ]
    await ctx.db.patch("dojoPlacements", row._id, { answers, served: undefined })
    if (!args.correct || answers.length >= TEST_OUT_ITEMS) {
      await finish(ctx, user.uid, view, { ...row, answers })
    }
    return null
  },
})

/** Writes the inferred passes (all test-out answers correct) and closes it. */
async function finish(
  ctx: MutationCtx,
  uid: string,
  view: CourseView,
  row: Doc<"dojoPlacements">
): Promise<number> {
  const nowMs = Date.now()
  const model = await loadCourseModel(ctx, view)
  const { states, cards } = await loadStudentState(ctx, uid, view.progressCourseId)
  const passedAll =
    row.answers.length >= TEST_OUT_ITEMS && row.answers.every((a) => a.correct)
  const placed = passedAll && row.targetKpId !== undefined ? [row.targetKpId] : []
  const engineStates = new Map(
    [...states].map(([id, r]) => [id as string, rowToModel(r)])
  )
  const placedCount = await applyCredit(ctx, {
    uid,
    courseId: view.progressCourseId,
    kind: "inferred_pass",
    kpIds: inferredCredit(placed, model.engineKpById, engineStates, true),
    nowMs,
    settings: view.settings,
    states,
    cards,
  })
  await ctx.db.patch("dojoPlacements", row._id, {
    status: "done",
    served: undefined,
    placedCount,
    finishedAtMs: nowMs,
  })
  return placedCount
}
