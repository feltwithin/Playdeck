import type { Id } from "../_generated/dataModel"
import type { MutationCtx } from "../_generated/server"

const RESET_BATCH = 1000

/**
 * Wipe per-question data and zero scores so a game starts clean (entering
 * game mode, or "Play again"). Bounded batches — classroom-scale sessions.
 */
export async function resetGameData(
  ctx: MutationCtx,
  sessionId: Id<"liveSessions">
): Promise<void> {
  const states = await ctx.db
    .query("questionStates")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(RESET_BATCH)
  for (const state of states) {
    if (state.expiryJobId) await ctx.scheduler.cancel(state.expiryJobId)
    await ctx.db.delete("questionStates", state._id)
  }
  const submissions = await ctx.db
    .query("questionSubmissions")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(RESET_BATCH)
  for (const submission of submissions) {
    await ctx.db.delete("questionSubmissions", submission._id)
  }
  const results = await ctx.db
    .query("questionResults")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(RESET_BATCH)
  for (const result of results) {
    await ctx.db.delete("questionResults", result._id)
  }
  const players = await ctx.db
    .query("players")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", sessionId))
    .take(RESET_BATCH)
  for (const player of players) {
    await ctx.db.patch("players", player._id, {
      playPoints: 0,
      streak: 0,
      lastQuestionPoints: undefined,
      prevRank: undefined,
    })
  }
}
