import type { Doc, Id } from "../../_generated/dataModel"
import type { MutationCtx, QueryCtx } from "../../_generated/server"
import { replayKp } from "../engine/replay"
import type { ReplayEvent } from "../engine/replay"
import { effectiveCourseView, progressCourseIdOf } from "./access"
import { modelToFields, toEngineItem, writeCard } from "./courseModel"

/** A student's log on one KP; far past this the replay must be redesigned. */
const MAX_REPLAY_ATTEMPTS = 2000
const MAX_REPLAY_PROGRESS = 200
const MAX_REPLAY_OVERRIDES = 200

/** A KP split again and again is still a short chain; this only stops a bad loop. */
const MAX_LINEAGE = 20

/**
 * The KP and every KP it was split from, transitively (`from:` in the topic).
 * Their logs make up this KP's log.
 */
export async function lineageOf(ctx: QueryCtx, kp: Doc<"dojoKps">): Promise<Id<"dojoKps">[]> {
  const out: Id<"dojoKps">[] = [kp._id]
  const queue = [...(kp.fromKpIds ?? [])]
  while (queue.length > 0 && out.length < MAX_LINEAGE) {
    const id = queue.shift()!
    if (out.includes(id)) continue
    out.push(id)
    const row = await ctx.db.get("dojoKps", id)
    queue.push(...(row?.fromKpIds ?? []))
  }
  return out
}

/**
 * Rebuilds `(uid, kpId)`'s state and card from the full log (engine.md §10),
 * through the same `applyEvent` path as `submitAttempt`, and writes them.
 *
 * Replay is history-preserving: offers, flags and lesson-progress rows stay.
 * Only a pending lesson that the replayed status no longer needs is cleared.
 * It uses the student's *current* effective settings (class overrides
 * included), so a slider moved after an attempt applies to the whole log.
 * For a KP inherited by a fork, that is the KP's own (parent) course view.
 */
export async function replayKpRow(
  ctx: MutationCtx,
  uid: string,
  kpId: Id<"dojoKps">
): Promise<{ changed: boolean } | null> {
  const kp = await ctx.db.get("dojoKps", kpId)
  if (!kp) return null
  const course = await ctx.db.get("dojoCourses", kp.courseId)
  if (!course) return null
  const view = await effectiveCourseView(ctx, uid, course._id)
  const settings = view?.settings ?? course.settings
  const progressCourseId = progressCourseIdOf(course)

  // The KP's own log, plus the logs of the KPs it was split from.
  const attempts: Doc<"dojoAttempts">[] = []
  const progress: Doc<"dojoLessonProgress">[] = []
  const overrides: Doc<"dojoOverrides">[] = []
  for (const logKpId of await lineageOf(ctx, kp)) {
    attempts.push(
      ...(await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
          q.eq("uid", uid).eq("kpId", logKpId)
        )
        .take(MAX_REPLAY_ATTEMPTS + 1 - attempts.length))
    )
    if (attempts.length > MAX_REPLAY_ATTEMPTS) {
      throw new Error(`Replay: ${uid} has more than ${MAX_REPLAY_ATTEMPTS} attempts on ${kp.key}.`)
    }
    progress.push(
      ...(await ctx.db
        .query("dojoLessonProgress")
        .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
          q.eq("uid", uid).eq("kpId", logKpId)
        )
        .take(MAX_REPLAY_PROGRESS))
    )
    overrides.push(
      ...(await ctx.db
        .query("dojoOverrides")
        .withIndex("by_uid_and_kpId_and_atMs", (q) =>
          q.eq("uid", uid).eq("kpId", logKpId)
        )
        .take(MAX_REPLAY_OVERRIDES))
    )
  }

  const items = new Map<string, ReturnType<typeof toEngineItem>>()
  for (const a of attempts) {
    if (items.has(a.itemId)) continue
    const row = await ctx.db.get("dojoItems", a.itemId)
    if (row) items.set(a.itemId, toEngineItem(row))
  }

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
      ...(a.probe ? { probe: true } : {}),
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

  const row = await ctx.db
    .query("dojoKpStates")
    .withIndex("by_uid_and_kpId", (q) => q.eq("uid", uid).eq("kpId", kpId))
    .first()
  if (!row && events.length === 0) return { changed: false }

  const replayed = replayKp(events, kp, items, settings)
  const clearPending =
    replayed.model.status === "passed" || replayed.model.status === "learning"
  const fields = {
    ...modelToFields(replayed.model),
    ...(clearPending
      ? {
          pendingLessonId: undefined,
          pendingTriggerReason: undefined,
          pendingSectionKey: undefined,
        }
      : {}),
  }
  if (row) {
    await ctx.db.patch("dojoKpStates", row._id, {
      ...fields,
      replayVersion: row.replayVersion + 1,
    })
  } else {
    await ctx.db.insert("dojoKpStates", {
      uid,
      courseId: progressCourseId,
      kpId,
      replayVersion: 1,
      ...fields,
    })
  }

  const cardRow: Doc<"dojoCards"> | null = await ctx.db
    .query("dojoCards")
    .withIndex("by_uid_and_kpId", (q) => q.eq("uid", uid).eq("kpId", kpId))
    .first()
  if (replayed.card) {
    await writeCard(ctx, uid, progressCourseId, kpId, cardRow, replayed.card)
  } else if (cardRow) {
    await ctx.db.delete("dojoCards", cardRow._id)
  }
  return { changed: true }
}
