import type { CourseSettings } from "../../../features/dojo/content/settings"
import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx } from "../../_generated/server"
import { stepOverride } from "../engine/step"
import type { OverrideKind } from "../engine/types"

import { modelToFields, rowToCard, rowToModel, writeCard } from "./courseModel"

/**
 * Implicit credit (engine.md §4a): one `dojoOverrides` row per KP (so replay
 * reproduces it), applied through `stepOverride` like a teacher override.
 * The student is the actor. Updates `states` / `cards` in place.
 */
export async function applyCredit(
  ctx: MutationCtx,
  args: {
    uid: string
    courseId: Id<"dojoCourses">
    kind: Extract<OverrideKind, "inferred_pass" | "implicit_review">
    kpIds: readonly string[]
    nowMs: number
    settings: Pick<CourseSettings, "fsrsRequestRetention">
    states: Map<Id<"dojoKps">, Doc<"dojoKpStates">>
    cards: Map<Id<"dojoKps">, Doc<"dojoCards">>
  }
): Promise<number> {
  const { uid, courseId, kind, nowMs, states, cards } = args
  let applied = 0
  for (const id of args.kpIds) {
    const kpId = id as Id<"dojoKps">
    const stateRow = states.get(kpId) ?? null
    const cardRow = cards.get(kpId) ?? null
    const before = { model: rowToModel(stateRow), card: rowToCard(cardRow) }
    const next = stepOverride(before, kind, nowMs, args.settings)
    if (next.model === before.model && next.card === before.card) continue

    await ctx.db.insert("dojoOverrides", {
      uid,
      kpId,
      courseId,
      kind,
      actorUid: uid,
      atMs: nowMs,
    })
    const fields = modelToFields(next.model)
    if (stateRow) {
      await ctx.db.patch("dojoKpStates", stateRow._id, fields)
      states.set(kpId, { ...stateRow, ...fields })
    } else {
      const _id = await ctx.db.insert("dojoKpStates", {
        uid,
        courseId,
        kpId,
        replayVersion: 0,
        ...fields,
      })
      const row = await ctx.db.get("dojoKpStates", _id)
      if (row) states.set(kpId, row)
    }
    if (next.card) {
      await writeCard(ctx, uid, courseId, kpId, cardRow, next.card)
      const row = await ctx.db
        .query("dojoCards")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", uid).eq("kpId", kpId))
        .unique()
      if (row) cards.set(kpId, row)
    }
    applied++
  }
  return applied
}
