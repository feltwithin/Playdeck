import { paginationOptsValidator } from "convex/server"

import { internal } from "../../_generated/api"
import { internalMutation } from "../../_generated/server"
import { replayKpRow } from "../lib/replay"

/**
 * One-off after the FSRS-native scheduling change (engine.md §9, 2026-10-11):
 * replays every `dojoKpStates` row so its card is rebuilt from the log under
 * the new rules (no fixed learning steps, card from the first graded answer,
 * no hand-set dues). Continues itself until done; replay is idempotent, so a
 * retried or repeated run is harmless. Rows with no logged events (seeded
 * demo state) are left alone, since replay would reset them. Keep pages
 * small (~20): each replay reads a whole log (≤ 2000 attempts).
 *
 *   npx convex run dojo/jobs/reschedule:rescheduleAll '{"paginationOpts":{"numItems":20,"cursor":null}}'
 */
export const rescheduleAll = internalMutation({
  args: { paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    const page = await ctx.db.query("dojoKpStates").paginate(args.paginationOpts)

    let replayed = 0
    for (const row of page.page) {
      const attempt = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
          q.eq("uid", row.uid).eq("kpId", row.kpId)
        )
        .first()
      const override = attempt
        ? null
        : await ctx.db
            .query("dojoOverrides")
            .withIndex("by_uid_and_kpId_and_atMs", (q) =>
              q.eq("uid", row.uid).eq("kpId", row.kpId)
            )
            .first()
      if (!attempt && !override) continue
      await replayKpRow(ctx, row.uid, row.kpId)
      replayed++
    }
    console.log(`reschedule: replayed ${replayed} of ${page.page.length}`)

    if (!page.isDone) {
      await ctx.scheduler.runAfter(0, internal.dojo.jobs.reschedule.rescheduleAll, {
        paginationOpts: {
          numItems: args.paginationOpts.numItems,
          cursor: page.continueCursor,
        },
      })
    }
    return null
  },
})
