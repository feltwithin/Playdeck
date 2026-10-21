import { DAY, RateLimiter } from "@convex-dev/rate-limiter"
import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { components } from "../../_generated/api"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { effectiveCourseView, requireDojoStudent } from "../lib/access"
import { logAudit } from "../lib/audit"
import { adjustActiveItemCount, lessonBlocks } from "../lib/courseModel"
import { reportCategoryValidator } from "../validators"

/** data-model.md §6: ≤ 20 reports a day per student. */
const rateLimiter = new RateLimiter(components.rateLimiter, {
  dojoReport: { kind: "fixed window", rate: 20, period: DAY },
})

const MAX_MESSAGE = 1000
const MAX_MY_REPORTS = 100
const MAX_NOTICES = 50
const MAX_OPEN_FOR_ITEM = 100

/** The student-facing targets (the teacher's `kp` target is filed elsewhere). */
const studentTargetValidator = v.union(
  v.object({
    kind: v.literal("item"),
    itemId: v.id("dojoItems"),
    attemptId: v.optional(v.id("dojoAttempts")),
  }),
  v.object({
    kind: v.literal("lessonBlock"),
    lessonId: v.id("dojoLessons"),
    blockIndex: v.number(),
  })
)

/**
 * student-experience.md §6. The report is a claim, not a correction: it marks
 * the attempt `disputed` and never touches the student's model. The author
 * fixes the key; the re-grade (M6c) then changes `correct`.
 */
export const fileReport = mutation({
  args: {
    courseId: v.id("dojoCourses"),
    target: studentTargetValidator,
    category: reportCategoryValidator,
    message: v.string(),
  },
  handler: async (ctx, args): Promise<{ autoPaused: boolean }> => {
    const user = await requireDojoStudent(ctx)
    const view = await effectiveCourseView(ctx, user.uid, args.courseId)
    if (!view) fail("Course not found.")
    const limited = await rateLimiter.limit(ctx, "dojoReport", { key: user.uid })
    if (!limited.ok) fail("You've sent a lot of reports today. Try again tomorrow.")

    const message = args.message.trim()
    if (message.length > MAX_MESSAGE) fail(`Keep it under ${MAX_MESSAGE} characters.`)
    if (args.category === "other" && message.length === 0) {
      fail("Tell us what's wrong.")
    }

    // ── The target belongs to this course (and the attempt to this student) ──
    // A fork shows its parent's content too; a report goes to the content's owner.
    let ownerId: Id<"dojoCourses">
    let itemId: Id<"dojoItems"> | undefined
    let attempt: Doc<"dojoAttempts"> | null = null
    if (args.target.kind === "item") {
      const item = await ctx.db.get("dojoItems", args.target.itemId)
      if (!item || !view.contentCourseIds.includes(item.courseId) || item.status === "retired") {
        fail("Question not found.")
      }
      ownerId = item.courseId
      itemId = item._id
      if (args.target.attemptId) {
        attempt = await ctx.db.get("dojoAttempts", args.target.attemptId)
        if (!attempt || attempt.uid !== user.uid || attempt.itemId !== item._id) {
          fail("That answer isn't yours.")
        }
      }
    } else {
      const lesson = await ctx.db.get("dojoLessons", args.target.lessonId)
      if (!lesson || !view.contentCourseIds.includes(lesson.courseId) || lesson.retired) {
        fail("Lesson not found.")
      }
      ownerId = lesson.courseId
      const { blockIndex } = args.target
      if (
        !Number.isInteger(blockIndex) ||
        blockIndex < 0 ||
        blockIndex >= (await lessonBlocks(ctx, lesson)).length
      ) {
        fail("Lesson block not found.")
      }
    }

    // One open report per student per target.
    const mine = await ctx.db
      .query("dojoReports")
      .withIndex("by_uid_and_createdAtMs", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(MAX_MY_REPORTS)
    const t = args.target
    const duplicate = mine.some(
      (r) =>
        r.status === "open" &&
        r.target.kind === t.kind &&
        (t.kind === "item"
          ? r.target.kind === "item" && r.target.itemId === t.itemId
          : r.target.kind === "lessonBlock" &&
            r.target.lessonId === t.lessonId &&
            r.target.blockIndex === t.blockIndex)
    )
    if (duplicate) fail("You've already reported this. We'll let you know.")

    const owner = await ctx.db.get("dojoCourses", ownerId)
    if (!owner) fail("Course not found.")
    const nowMs = Date.now()
    await ctx.db.insert("dojoReports", {
      uid: user.uid,
      courseId: ownerId,
      target: args.target,
      ...(itemId ? { itemId } : {}),
      category: args.category,
      message,
      publishedVersion: owner.publishedVersion,
      status: "open",
      createdAtMs: nowMs,
      studentSeenResolution: true,
    })
    if (attempt && args.category === "wrong_answer_key") {
      await ctx.db.patch("dojoAttempts", attempt._id, { disputed: true })
    }

    // ── Auto-pause: enough different students say the key is wrong ──
    let autoPaused = false
    if (itemId && args.category === "wrong_answer_key") {
      const open = await ctx.db
        .query("dojoReports")
        .withIndex("by_itemId_and_status", (q) =>
          q.eq("itemId", itemId).eq("status", "open")
        )
        .take(MAX_OPEN_FOR_ITEM)
      const students = new Set(
        open.filter((r) => r.category === "wrong_answer_key").map((r) => r.uid)
      )
      const item = await ctx.db.get("dojoItems", itemId)
      if (
        item?.status === "active" &&
        students.size >= owner.settings.reportAutoPauseCount
      ) {
        await ctx.db.patch("dojoItems", item._id, {
          status: "paused",
          pausedReason: "reports",
        })
        await adjustActiveItemCount(ctx, item, { ...item, status: "paused" })
        await logAudit(ctx, {
          actorUid: "system:auto-pause",
          action: "item.pause",
          courseId: ownerId,
          details: { itemId: item._id, key: item.key, reports: students.size },
        })
        autoPaused = true
      }
    }
    return { autoPaused }
  },
})

/** The caller's reports with their status, and unseen re-grade notices. */
export const listMyReports = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)
    const rows = await ctx.db
      .query("dojoReports")
      .withIndex("by_uid_and_createdAtMs", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(MAX_MY_REPORTS)

    const courseTitles = new Map<string, string>()
    const titleOf = async (courseId: Id<"dojoCourses">) => {
      if (!courseTitles.has(courseId)) {
        const course = await ctx.db.get("dojoCourses", courseId)
        courseTitles.set(courseId, course?.title ?? "Course")
      }
      return courseTitles.get(courseId)!
    }

    const reports = []
    for (const r of rows) {
      let subject = "A question"
      if (r.target.kind === "item") {
        const item = await ctx.db.get("dojoItems", r.target.itemId)
        subject = item?.title ?? item?.key ?? subject
      } else if (r.target.kind === "lessonBlock") {
        const lesson = await ctx.db.get("dojoLessons", r.target.lessonId)
        subject = lesson ? `${lesson.title}, step ${r.target.blockIndex + 1}` : "A lesson"
      } else {
        const kp = await ctx.db.get("dojoKps", r.target.kpId)
        subject = kp?.title ?? "A skill"
      }
      reports.push({
        id: r._id,
        courseTitle: await titleOf(r.courseId),
        subject,
        category: r.category,
        message: r.message,
        status: r.status,
        adminNote: r.adminNote ?? null,
        /** An accepted report whose content has since been republished. */
        fixed: r.fixedInVersion !== undefined,
        createdAtMs: r.createdAtMs,
        resolvedAtMs: r.resolvedAtMs ?? null,
        unseen: !r.studentSeenResolution,
      })
    }

    const notices = []
    const unseen = await ctx.db
      .query("dojoNotices")
      .withIndex("by_uid_and_seen_and_atMs", (q) =>
        q.eq("uid", user.uid).eq("seen", false)
      )
      .order("desc")
      .take(MAX_NOTICES)
    for (const n of unseen) {
      const item = await ctx.db.get("dojoItems", n.itemId)
      notices.push({
        id: n._id,
        courseTitle: await titleOf(n.courseId),
        subject: item?.title ?? item?.key ?? "A question",
        atMs: n.atMs,
      })
    }
    return { reports, notices }
  },
})

/** How many resolutions or notices the student hasn't looked at yet. */
export const unseenCount = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)
    const rows = await ctx.db
      .query("dojoReports")
      .withIndex("by_uid_and_createdAtMs", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(MAX_MY_REPORTS)
    const notices = await ctx.db
      .query("dojoNotices")
      .withIndex("by_uid_and_seen_and_atMs", (q) =>
        q.eq("uid", user.uid).eq("seen", false)
      )
      .take(MAX_NOTICES)
    return rows.filter((r) => !r.studentSeenResolution).length + notices.length
  },
})

/** Called when the reports page has been looked at. */
export const markAllSeen = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await requireDojoStudent(ctx)
    const rows = await ctx.db
      .query("dojoReports")
      .withIndex("by_uid_and_createdAtMs", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(MAX_MY_REPORTS)
    for (const r of rows) {
      if (!r.studentSeenResolution) {
        await ctx.db.patch("dojoReports", r._id, { studentSeenResolution: true })
      }
    }
    const notices = await ctx.db
      .query("dojoNotices")
      .withIndex("by_uid_and_seen_and_atMs", (q) =>
        q.eq("uid", user.uid).eq("seen", false)
      )
      .take(MAX_NOTICES)
    for (const n of notices) await ctx.db.patch("dojoNotices", n._id, { seen: true })
    return null
  },
})
