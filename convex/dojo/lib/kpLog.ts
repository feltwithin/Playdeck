import type { Doc, Id } from "../../_generated/dataModel"
import type { AppCtx } from "../../lib/identity"
import { mean } from "../engine/grid"
import { applyEvent, compareEvents } from "../engine/replay"
import type { ReplayEvent } from "../engine/replay"
import type { KpSnapshot, StepSettings } from "../engine/step"
import { initialModel } from "../engine/update"

import { toEngineItem } from "./courseModel"

const MAX_LOG_ATTEMPTS = 100
const MAX_LOG_PROGRESS = 50
const MAX_LOG_OVERRIDES = 30

/**
 * The `(uid, kpId)` replay log from its rows (engine.md §10). Bounded to the
 * most recent rows, so it is for evidence views, not for repairing state.
 */
export async function loadKpEvents(
  ctx: AppCtx,
  uid: string,
  kpId: Id<"dojoKps">
): Promise<{ events: ReplayEvent[]; attempts: Doc<"dojoAttempts">[] }> {
  const attempts = (
    await ctx.db
      .query("dojoAttempts")
      .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
        q.eq("uid", uid).eq("kpId", kpId)
      )
      .order("desc")
      .take(MAX_LOG_ATTEMPTS)
  ).reverse()
  const progress = await ctx.db
    .query("dojoLessonProgress")
    .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .take(MAX_LOG_PROGRESS)
  const overrides = await ctx.db
    .query("dojoOverrides")
    .withIndex("by_uid_and_kpId_and_atMs", (q) =>
      q.eq("uid", uid).eq("kpId", kpId)
    )
    .take(MAX_LOG_OVERRIDES)

  const events: ReplayEvent[] = []
  let seq = 0
  for (const a of attempts) {
    events.push({
      kind: "attempt",
      seq: seq++,
      atMs: a.answeredAtMs,
      itemId: a.itemId,
      mode: a.mode,
      responseType: a.responseType,
      correct: a.correct,
      voided: a.voided,
    })
  }
  for (const p of progress) {
    if (p.status === "completed") {
      events.push({
        kind: "lesson_completed",
        seq: seq++,
        atMs: p.completedAtMs ?? p.offeredAtMs,
      })
    }
  }
  for (const o of overrides) {
    events.push({ kind: "override", seq: seq++, atMs: o.atMs, override: o.kind })
  }
  return { events, attempts }
}

/** Posterior mean θ after each non-voided attempt, oldest first. */
export async function posteriorTrend(
  ctx: AppCtx,
  uid: string,
  kp: Pick<Doc<"dojoKps">, "_id" | "entryB" | "passB">,
  settings: StepSettings
): Promise<number[]> {
  const { events, attempts } = await loadKpEvents(ctx, uid, kp._id)
  const items = new Map<string, ReturnType<typeof toEngineItem>>()
  for (const a of attempts) {
    if (items.has(a.itemId)) continue
    const row = await ctx.db.get("dojoItems", a.itemId)
    if (row) items.set(a.itemId, toEngineItem(row))
  }
  const trend: number[] = []
  let snapshot: KpSnapshot = { model: initialModel() }
  for (const event of [...events].sort(compareEvents)) {
    if (event.kind === "attempt" && (event.voided || !items.has(event.itemId))) continue
    snapshot = applyEvent(snapshot, event, kp, items, settings)
    if (event.kind === "attempt") trend.push(mean(snapshot.model.posterior))
  }
  return trend
}
