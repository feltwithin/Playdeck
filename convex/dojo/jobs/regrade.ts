import { v } from "convex/values"

import { internal } from "../../_generated/api"
import type { Id } from "../../_generated/dataModel"
import { internalMutation } from "../../_generated/server"
import { logAudit } from "../lib/audit"
import { replayKpRow } from "../lib/replay"

/** Student-KP logs per run: each replay reads a whole log (≤ 2000 attempts). */
const BATCH = 20

/**
 * Replays every `(uid, kpId)` that answered the job's item, a page of attempts
 * at a time, continuing itself until done (convex guidelines: continuation
 * pattern). Replay is idempotent, so a retried run is harmless.
 */
export const replayBatch = internalMutation({
  args: { jobId: v.id("dojoRegrades"), cursor: v.union(v.string(), v.null()) },
  handler: async (ctx, args) => {
    const job = await ctx.db.get("dojoRegrades", args.jobId)
    if (!job || job.status !== "replaying") return null

    const page = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_itemId", (q) => q.eq("itemId", job.itemId))
      .paginate({ numItems: BATCH, cursor: args.cursor })

    const seen = new Set<string>()
    let replayed = 0
    for (const a of page.page) {
      const key = `${a.uid}:${a.kpId}`
      if (seen.has(key)) continue
      seen.add(key)
      await replayKpRow(ctx, a.uid, a.kpId as Id<"dojoKps">)
      replayed++
    }

    if (page.isDone) {
      await ctx.db.patch("dojoRegrades", job._id, {
        status: "done",
        replayed: job.replayed + replayed,
        doneAtMs: Date.now(),
      })
      await logAudit(ctx, {
        actorUid: job.startedBy,
        action: "regrade",
        courseId: job.courseId,
        details: {
          itemId: job.itemId,
          regraded: job.regraded,
          flipped: job.flipped,
          replayed: job.replayed + replayed,
        },
      })
      return null
    }
    await ctx.db.patch("dojoRegrades", job._id, {
      replayed: job.replayed + replayed,
    })
    await ctx.scheduler.runAfter(0, internal.dojo.jobs.regrade.replayBatch, {
      jobId: job._id,
      cursor: page.continueCursor,
    })
    return null
  },
})
