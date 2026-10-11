import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { type MutationCtx, mutation } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { inferredCredit } from "../engine/credit"
import {
  nextProbe,
  PLACEMENT_MAX_ITEMS,
  pickPlacementItem,
  resolvePlacement,
  TEST_OUT_ITEMS,
} from "../engine/placement"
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
 * Placement and "I know this" (engine.md §4a). Answers live on the
 * `dojoPlacements` row, not in `dojoAttempts`: they decide which KPs get an
 * `inferred_pass` and leave the KP models alone.
 */

export type PlacementServe =
  | {
      kind: "item"
      item: ServedItemPayload
      /** "Question n of up to m". */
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

/** A few rows per KP, not its whole pool: placement scans every KP. */
async function hasActiveItem(
  ctx: MutationCtx,
  kpId: Id<"dojoKps">,
  view: CourseView
): Promise<boolean> {
  for (const courseId of view.contentCourseIds) {
    const active = () =>
      ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_courseId_and_status", (q) =>
          q.eq("kpId", kpId).eq("courseId", courseId).eq("status", "active")
        )
    const first = await active().first()
    if (!first) continue
    if (!view.disabledItemIds.has(first._id)) return true
    // Only forks disable items; look a little further.
    const rows = await active().take(5)
    if (rows.some((r) => !view.disabledItemIds.has(r._id))) return true
  }
  return false
}

/**
 * Starts (or restarts) a placement. With `kpId` it's a test-out of that KP:
 * TEST_OUT_ITEMS hard items, all correct places it and what it builds on.
 */
export const startPlacement = mutation({
  args: { courseId: v.id("dojoCourses"), kpId: v.optional(v.id("dojoKps")) },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    if (args.kpId) {
      const model = await loadCourseModel(ctx, view)
      const kp = model.engineKpById.get(args.kpId)
      if (!kp || !kp.enabled) fail("That topic isn't available.")
    }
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
    // placement would serve a KP the student may have just placed out of.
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

/**
 * "Start from the beginning" (don't offer placement again), or "Stop here"
 * during one.
 */
export const declinePlacement = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await placementRow(ctx, user.uid, view)
    const nowMs = Date.now()
    if (row) {
      if (row.status !== "active") return null
      // "Stop here": what's answered so far still counts.
      if (row.answers.length > 0) await finish(ctx, user.uid, view, row)
      else {
        await ctx.db.patch("dojoPlacements", row._id, {
          status: "declined",
          served: undefined,
          finishedAtMs: nowMs,
        })
      }
    } else {
      await ctx.db.insert("dojoPlacements", {
        uid: user.uid,
        courseId: view.progressCourseId,
        status: "declined",
        answers: [],
        startedAtMs: nowMs,
        finishedAtMs: nowMs,
      })
    }
    return null
  },
})

/** The next placement item (resumes the served one), or the result. */
export const servePlacement = mutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args): Promise<PlacementServe> => {
    const user = await requireDojoStudent(ctx)
    const view = await requireView(ctx, user.uid, args.courseId)
    const row = await placementRow(ctx, user.uid, view)
    if (!row) fail("No placement in progress.")
    const testOut = row.targetKpId !== undefined
    if (row.status !== "active") {
      return { kind: "done", placedCount: row.placedCount ?? 0, testOut }
    }
    const max = testOut ? TEST_OUT_ITEMS : PLACEMENT_MAX_ITEMS
    const progress = { answered: row.answers.length, max }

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
    let kpId: Id<"dojoKps"> | null
    if (testOut) {
      kpId = row.targetKpId!
    } else {
      // Probe only KPs that have items to ask; resolution covers them all.
      const probeable = new Set<string>()
      for (const kp of model.engineKps) {
        if (kp.enabled && (await hasActiveItem(ctx, kp.id as Id<"dojoKps">, view))) {
          probeable.add(kp.id)
        }
      }
      kpId = nextProbe(model.engineKpById, probeable, row.answers) as Id<"dojoKps"> | null
    }
    if (kpId === null) {
      return { kind: "done", placedCount: await finish(ctx, user.uid, view, row), testOut }
    }

    const kp = model.engineKpById.get(kpId)!
    const items = await loadActiveItems(ctx, kpId, view)
    const picked = pickPlacementItem(
      items.map(toEngineItem),
      kp.passB,
      new Set(row.answers.map((a) => a.itemId)),
      testOut,
      `${user.uid}:${nowMs}`
    )
    if (!picked) {
      return { kind: "done", placedCount: await finish(ctx, user.uid, view, row), testOut }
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
 * Records a placement answer (client-graded, like practice). `correct: false`
 * also covers "I don't know". A wrong test-out answer ends it at once.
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
    if (
      row.targetKpId !== undefined &&
      (!args.correct || answers.length >= TEST_OUT_ITEMS)
    ) {
      await finish(ctx, user.uid, view, { ...row, answers })
    }
    return null
  },
})

/** Writes the inferred passes and closes the placement. */
async function finish(
  ctx: MutationCtx,
  uid: string,
  view: CourseView,
  row: Doc<"dojoPlacements">
): Promise<number> {
  const nowMs = Date.now()
  const model = await loadCourseModel(ctx, view)
  const { states, cards } = await loadStudentState(ctx, uid, view.progressCourseId)
  let placed: string[]
  if (row.targetKpId !== undefined) {
    const passedAll =
      row.answers.length >= TEST_OUT_ITEMS && row.answers.every((a) => a.correct)
    placed = passedAll ? [row.targetKpId] : []
  } else {
    placed = [...resolvePlacement(model.engineKpById, row.answers).known]
  }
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
