import { v } from "convex/values"

import { internal } from "../../_generated/api"
import { internalMutation } from "../../_generated/server"
import { lineageOf, replayKpRow } from "../lib/replay"

/** Student-KP logs per run: each replay reads a whole log (≤ 2000 attempts). */
const BATCH = 20

/**
 * After a publish gives a KP `from:` KPs (a topic split), replays it for every
 * student with progress on any KP in its lineage, so that progress shows up
 * on the new KP straight away. Later replays rebuild it the same way, since
 * replay reads the whole lineage's log. Idempotent: a rerun replays again.
 *   npx convex run dojo/jobs/carryOver:run '{"kpId":"…"}' --prod
 */
export const run = internalMutation({
  args: {
    kpId: v.id("dojoKps"),
    /** Position in the lineage (0 is the KP itself, which needs no carry-over). */
    source: v.optional(v.number()),
    cursor: v.optional(v.union(v.string(), v.null())),
  },
  handler: async (ctx, args) => {
    const kp = await ctx.db.get("dojoKps", args.kpId)
    if (!kp) return null
    const lineage = await lineageOf(ctx, kp)
    const source = args.source ?? 1
    if (source >= lineage.length) return null

    const page = await ctx.db
      .query("dojoKpStates")
      .withIndex("by_kpId_and_status", (q) => q.eq("kpId", lineage[source]))
      .paginate({ numItems: BATCH, cursor: args.cursor ?? null })
    for (const state of page.page) await replayKpRow(ctx, state.uid, kp._id)

    await ctx.scheduler.runAfter(
      0,
      internal.dojo.jobs.carryOver.run,
      page.isDone
        ? { kpId: kp._id, source: source + 1, cursor: null }
        : { kpId: kp._id, source, cursor: page.continueCursor }
    )
    return null
  },
})
