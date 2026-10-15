import { paginationOptsValidator } from "convex/server"
import { v } from "convex/values"

import { internal } from "../../_generated/api"
import type { Doc } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { requireDojoAdmin } from "../lib/access"

/**
 * The answer-key fix flow (engine.md §10, studio.md §2.4). Publish changes the
 * key and files a `dojoRegrades` job; these functions let the admin's browser
 * grade the stale attempts with the students' own grader (features/dojo/
 * grade.ts) and then start the scheduled replay.
 */

const MAX_BATCH = 100
const MAX_STALE_CHECK = 2000
const MAX_JOBS = 50

/** Open jobs of a course, with what the browser needs to grade them. */
export const listJobs = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const jobs: Doc<"dojoRegrades">[] = []
    for (const status of ["pending", "replaying"] as const) {
      jobs.push(
        ...(await ctx.db
          .query("dojoRegrades")
          .withIndex("by_courseId_and_status", (q) =>
            q.eq("courseId", args.courseId).eq("status", status)
          )
          .take(MAX_JOBS))
      )
    }
    const out = []
    for (const job of jobs) {
      const item = await ctx.db.get("dojoItems", job.itemId)
      if (!item) continue
      out.push({
        id: job._id,
        status: job.status,
        regraded: job.regraded,
        flipped: job.flipped,
        replayed: job.replayed,
        createdAtMs: job.createdAtMs,
        item: {
          key: item.key,
          title: item.title ?? item.key,
          format: item.format,
          correctIndex: item.correctIndex,
          ...(item.correctIndices ? { correctIndices: item.correctIndices } : {}),
          options: item.options,
          answerSpec: item.answerSpec,
          answerHash: item.answerHash,
        },
      })
    }
    return out
  },
})

/** Answers on the job's item that were graded against a different key. */
export const listAttemptsForRegrade = query({
  args: { jobId: v.id("dojoRegrades"), paginationOpts: paginationOptsValidator },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const job = await ctx.db.get("dojoRegrades", args.jobId)
    if (!job) fail("Re-grade not found.")
    const item = await ctx.db.get("dojoItems", job.itemId)
    if (!item) fail("Question not found.")
    const page = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_itemId", (q) => q.eq("itemId", job.itemId))
      .paginate(args.paginationOpts)
    return {
      ...page,
      page: page.page
        .filter(
          (a) =>
            a.responseType === "answer" &&
            !a.voided &&
            a.response !== undefined &&
            a.answerHash !== item.answerHash
        )
        .map((a) => ({ attemptId: a._id, response: a.response! })),
    }
  },
})

/**
 * Applies the browser's grading. Idempotent: an attempt already graded against
 * the item's current key is left alone, so a re-sent batch changes nothing.
 * `mistake` is derived here from the option, never taken from the client.
 */
export const regradeItemBatch = mutation({
  args: {
    jobId: v.id("dojoRegrades"),
    results: v.array(
      v.object({ attemptId: v.id("dojoAttempts"), correct: v.boolean() })
    ),
  },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    if (args.results.length > MAX_BATCH) fail(`At most ${MAX_BATCH} per batch.`)
    const job = await ctx.db.get("dojoRegrades", args.jobId)
    if (!job) fail("Re-grade not found.")
    if (job.status !== "pending") fail("This re-grade has already moved on.")
    const item = await ctx.db.get("dojoItems", job.itemId)
    if (!item) fail("Question not found.")

    const stats = await ctx.db
      .query("dojoItemStats")
      .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
      .first()
    const mistakeCounts = { ...(stats?.mistakeCounts ?? {}) }
    let correctDelta = 0
    let regraded = 0
    let flipped = 0
    const nowMs = Date.now()

    for (const r of args.results) {
      const attempt = await ctx.db.get("dojoAttempts", r.attemptId)
      if (!attempt || attempt.itemId !== item._id) fail("Attempt not found.")
      if (
        attempt.responseType !== "answer" ||
        attempt.voided ||
        attempt.answerHash === item.answerHash
      ) {
        continue
      }
      const mistake =
        attempt.response?.kind === "option"
          ? item.options?.[attempt.response.index]?.mistake
          : undefined
      if (attempt.mistake !== mistake) {
        if (attempt.mistake) {
          mistakeCounts[attempt.mistake] = Math.max(
            (mistakeCounts[attempt.mistake] ?? 0) - 1,
            0
          )
        }
        if (mistake) mistakeCounts[mistake] = (mistakeCounts[mistake] ?? 0) + 1
      }
      const was = attempt.correct === true
      correctDelta += (r.correct ? 1 : 0) - (was ? 1 : 0)
      await ctx.db.patch("dojoAttempts", attempt._id, {
        correct: r.correct,
        answerHash: item.answerHash,
        mistake,
      })
      regraded++
      if (!was && r.correct) {
        flipped++
        await ctx.db.insert("dojoNotices", {
          uid: attempt.uid,
          courseId: attempt.courseId,
          kind: "regrade_correct",
          itemId: item._id,
          attemptId: attempt._id,
          atMs: nowMs,
          seen: false,
        })
      }
    }

    if (stats && (correctDelta !== 0 || regraded > 0)) {
      await ctx.db.patch("dojoItemStats", stats._id, {
        correct: Math.max(stats.correct + correctDelta, 0),
        mistakeCounts,
      })
    }
    await ctx.db.patch("dojoRegrades", job._id, {
      regraded: job.regraded + regraded,
      flipped: job.flipped + flipped,
    })
    return { regraded, flipped }
  },
})

/**
 * Starts the scheduled replay of every student who answered the item. It
 * refuses while stale attempts remain, so a replay never folds an old `correct`.
 */
export const startReplay = mutation({
  args: { jobId: v.id("dojoRegrades") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const job = await ctx.db.get("dojoRegrades", args.jobId)
    if (!job) fail("Re-grade not found.")
    if (job.status !== "pending") return null
    const item = await ctx.db.get("dojoItems", job.itemId)
    if (!item) fail("Question not found.")
    const rows = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_itemId", (q) => q.eq("itemId", job.itemId))
      .take(MAX_STALE_CHECK)
    const stale = rows.filter(
      (a) =>
        a.responseType === "answer" &&
        !a.voided &&
        a.answerHash !== item.answerHash
    ).length
    if (stale > 0) fail(`${stale} attempts still need re-grading.`)
    await ctx.db.patch("dojoRegrades", job._id, { status: "replaying" })
    await ctx.scheduler.runAfter(0, internal.dojo.jobs.regrade.replayBatch, {
      jobId: job._id,
      cursor: null,
    })
    return null
  },
})
