import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { type QueryCtx, mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { requireDojoAdmin } from "../lib/access"
import { logAudit } from "../lib/audit"
import { adjustActiveItemCount } from "../lib/courseModel"

/** Admin Studio: the report queue (docs/dojo/studio.md §2.6). */

const MAX_REPORTS = 500
const MAX_RESOLVE = 100
const MAX_NOTE = 500
const PROMPT_PREVIEW = 300

const queueStatus = v.union(v.literal("open"), v.literal("accepted"))

type Target = Doc<"dojoReports">["target"]

function groupKey(t: Target): string {
  switch (t.kind) {
    case "item":
      return `item:${t.itemId}`
    case "lessonBlock":
      return `block:${t.lessonId}:${t.blockIndex}`
    case "kp":
      return `kp:${t.kpId}`
  }
}

async function topicKeyOfKp(ctx: QueryCtx, kpId: Id<"dojoKps">) {
  const kp = await ctx.db.get("dojoKps", kpId)
  if (!kp) return { kpTitle: "Skill", topicKey: null as string | null }
  const topic = await ctx.db.get("dojoTopics", kp.topicId)
  return { kpTitle: kp.title, topicKey: topic?.key ?? null }
}

/** Reports of one status, grouped by what they're about; auto-paused first. */
export const listReportGroups = query({
  args: { courseId: v.id("dojoCourses"), status: queueStatus },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const rows = await ctx.db
      .query("dojoReports")
      .withIndex("by_courseId_and_status_and_createdAtMs", (q) =>
        q.eq("courseId", args.courseId).eq("status", args.status)
      )
      .take(MAX_REPORTS)

    const groups = new Map<string, Doc<"dojoReports">[]>()
    for (const r of rows) {
      const key = groupKey(r.target)
      groups.set(key, [...(groups.get(key) ?? []), r])
    }

    const out = []
    for (const [key, reports] of groups) {
      const target = reports[0].target
      let subject: {
        kind: Target["kind"]
        title: string
        topicKey: string | null
        preview: string
        paused: boolean
        pausedByReports: boolean
        itemId: Id<"dojoItems"> | null
        stats: { attempts: number; correct: number; dontKnow: number } | null
      }
      if (target.kind === "item") {
        const item = await ctx.db.get("dojoItems", target.itemId)
        const { kpTitle, topicKey } = item
          ? await topicKeyOfKp(ctx, item.kpId)
          : { kpTitle: "Skill", topicKey: null }
        const stats = await ctx.db
          .query("dojoItemStats")
          .withIndex("by_itemId", (q) => q.eq("itemId", target.itemId))
          .first()
        subject = {
          kind: "item",
          title: `${item?.title ?? item?.key ?? "Question"} · ${kpTitle}`,
          topicKey,
          preview: (item?.prompt ?? "").slice(0, PROMPT_PREVIEW),
          paused: item?.status === "paused",
          pausedByReports: item?.status === "paused" && item.pausedReason === "reports",
          itemId: target.itemId,
          stats: stats
            ? {
                attempts: stats.attempts,
                correct: stats.correct,
                dontKnow: stats.dontKnow,
              }
            : null,
        }
      } else if (target.kind === "lessonBlock") {
        const lesson = await ctx.db.get("dojoLessons", target.lessonId)
        const topic = lesson ? await ctx.db.get("dojoTopics", lesson.topicId) : null
        subject = {
          kind: "lessonBlock",
          title: `${lesson?.title ?? "Lesson"}, step ${target.blockIndex + 1}`,
          topicKey: topic?.key ?? null,
          preview: "",
          paused: false,
          pausedByReports: false,
          itemId: null,
          stats: null,
        }
      } else {
        const { kpTitle, topicKey } = await topicKeyOfKp(ctx, target.kpId)
        subject = {
          kind: "kp",
          title: kpTitle,
          topicKey,
          preview: "",
          paused: false,
          pausedByReports: false,
          itemId: null,
          stats: null,
        }
      }

      const detail = []
      for (const r of reports) {
        let response: Doc<"dojoAttempts">["response"] | null = null
        let attemptCorrect: boolean | null = null
        if (r.target.kind === "item" && r.target.attemptId) {
          const attempt = await ctx.db.get("dojoAttempts", r.target.attemptId)
          response = attempt?.response ?? null
          attemptCorrect = attempt?.correct ?? null
        }
        detail.push({
          id: r._id,
          category: r.category,
          message: r.message,
          createdAtMs: r.createdAtMs,
          publishedVersion: r.publishedVersion,
          response,
          attemptCorrect,
        })
      }
      detail.sort((a, b) => a.createdAtMs - b.createdAtMs)
      out.push({
        key,
        subject,
        reports: detail,
        count: detail.length,
        oldestMs: detail[0].createdAtMs,
      })
    }
    return out.sort(
      (a, b) =>
        Number(b.subject.pausedByReports) - Number(a.subject.pausedByReports) ||
        b.count - a.count ||
        a.oldestMs - b.oldestMs
    )
  },
})

/** Open report count for the course overview badge (capped). */
export const openCount = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const rows = await ctx.db
      .query("dojoReports")
      .withIndex("by_courseId_and_status_and_createdAtMs", (q) =>
        q.eq("courseId", args.courseId).eq("status", "open")
      )
      .take(MAX_REPORTS)
    return rows.length
  },
})

/**
 * Accept keeps the report in the queue as `accepted`; the next publish that
 * changes its target closes it (publish.closeFixedReports). Reject and
 * duplicate close it now. The student sees the resolution either way.
 */
export const resolveReports = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    reportIds: v.array(v.id("dojoReports")),
    resolution: v.union(
      v.literal("accepted"),
      v.literal("rejected"),
      v.literal("duplicate")
    ),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const adminUid = await requireDojoAdmin(ctx)
    if (args.reportIds.length === 0 || args.reportIds.length > MAX_RESOLVE) {
      fail(`Resolve between 1 and ${MAX_RESOLVE} reports at a time.`)
    }
    const note = args.note?.trim()
    if (note && note.length > MAX_NOTE) fail(`Keep the note under ${MAX_NOTE} characters.`)
    if (args.resolution === "rejected" && !note) {
      fail("Say why, so the student knows.")
    }
    const nowMs = Date.now()
    let resolved = 0
    for (const id of args.reportIds) {
      const report = await ctx.db.get("dojoReports", id)
      if (!report || report.courseId !== args.courseId) fail("Report not found.")
      if (report.status !== "open") continue
      await ctx.db.patch("dojoReports", id, {
        status: args.resolution,
        resolvedAtMs: nowMs,
        studentSeenResolution: false,
        ...(note ? { adminNote: note } : {}),
      })
      resolved++
    }
    if (resolved > 0) {
      await logAudit(ctx, {
        actorUid: adminUid,
        action: `report.${args.resolution}`,
        courseId: args.courseId,
        details: { reports: resolved, ...(note ? { note } : {}) },
      })
    }
    return { resolved }
  },
})

/**
 * Pause or unpause an item immediately (no publish needed, studio.md §2.5).
 * An author pause survives republishing unchanged items.
 */
export const setItemStatus = mutation({
  args: {
    itemId: v.id("dojoItems"),
    status: v.union(v.literal("active"), v.literal("paused")),
  },
  handler: async (ctx, args) => {
    const adminUid = await requireDojoAdmin(ctx)
    const item = await ctx.db.get("dojoItems", args.itemId)
    if (!item) fail("Question not found.")
    if (item.status === "retired") fail("Retired questions can't be changed.")
    if (item.status === args.status) return null
    await ctx.db.patch("dojoItems", item._id, {
      status: args.status,
      pausedReason: args.status === "paused" ? "author" : undefined,
    })
    await adjustActiveItemCount(ctx, item, { ...item, status: args.status })
    await logAudit(ctx, {
      actorUid: adminUid,
      action: args.status === "paused" ? "item.pause" : "item.unpause",
      courseId: item.courseId,
      details: { itemId: item._id, key: item.key },
    })
    return null
  },
})
