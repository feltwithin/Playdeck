import { paginationOptsValidator } from "convex/server"
import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { query } from "../../_generated/server"
import {
  effectiveCourseView,
  progressCourseIdFor,
  requireClassStudent,
  requireLinkedClass,
} from "../lib/access"
import { rowToCard, rowToModel } from "../lib/courseModel"
import { enabledKpIds, loadCourseOutline, loadCourseTree } from "../lib/courseTree"
import { pPass } from "../engine/pass"
import { loadKpStates, loadStudentState } from "../student/state"

const MAX_ATTEMPTS = 30
const MAX_PROGRESS_ROWS = 100
const MAX_OPEN_FLAGS = 50
const MAX_OVERRIDES = 30

/** Heatmap columns: enabled KPs grouped by topic (same for every row). */
export const heatmapColumns = query({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const { link } = await requireLinkedClass(ctx, args.classId, args.courseId)
    const tree = await loadCourseOutline(ctx, args.courseId)
    const enabled = enabledKpIds(tree, link)
    const noTopic = new Set<string>(link.disabledTopicIds)
    return tree.topics
      .filter((t) => !noTopic.has(t._id))
      .map((t) => ({
        id: t._id,
        title: t.title,
        kps: tree.kps
          .filter((k) => k.topicId === t._id && enabled.has(k._id))
          .sort((a, b) => a.order - b.order)
          .map((k) => ({ id: k._id, title: k.title })),
      }))
      .filter((t) => t.kps.length > 0)
  },
})

/** One page of students × per-KP status. Cells are `[status, pPass]`. */
export const classHeatmap = query({
  args: {
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    const { link } = await requireLinkedClass(ctx, args.classId, args.courseId)
    const tree = await loadCourseOutline(ctx, args.courseId)
    const enabled = enabledKpIds(tree, link)
    const kpById = new Map(tree.kps.map((k) => [k._id as string, k]))
    const progressCourseId = await progressCourseIdFor(ctx, args.courseId)

    const page = await ctx.db
      .query("classMembers")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .paginate(args.paginationOpts)

    const rows = []
    for (const member of page.page) {
      const states = await loadKpStates(ctx, member.uid, progressCourseId)
      const cells: Record<string, { status: Doc<"dojoKpStates">["status"]; pPass: number }> = {}
      let lastActiveMs = 0
      for (const row of states) {
        lastActiveMs = Math.max(lastActiveMs, row.lastAttemptMs ?? 0)
        const kp = kpById.get(row.kpId)
        if (!kp || !enabled.has(row.kpId)) continue
        cells[row.kpId] = { status: row.status, pPass: pPass(rowToModel(row), kp) }
      }
      rows.push({
        uid: member.uid,
        name: member.name,
        lastActiveMs: lastActiveMs || null,
        passedCount: Object.values(cells).filter((c) => c.status === "passed").length,
        cells,
      })
    }
    return { ...page, page: rows }
  },
})

/**
 * Everything the student drawer shows. `kpId` selects whose attempt history
 * is loaded (per-KP index; there is no cross-KP time order).
 */
export const studentDetail = query({
  args: {
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    studentUid: v.string(),
    kpId: v.optional(v.id("dojoKps")),
  },
  handler: async (ctx, args) => {
    const { link, member } = await requireClassStudent(
      ctx,
      args.classId,
      args.courseId,
      args.studentUid
    )
    const uid = args.studentUid
    const tree = await loadCourseTree(ctx, args.courseId)
    const enabled = enabledKpIds(tree, link)
    const progressCourseId = await progressCourseIdFor(ctx, args.courseId)
    const { states, cards } = await loadStudentState(ctx, uid, progressCourseId)
    const view = await effectiveCourseView(ctx, uid, args.courseId)

    const kps = tree.kps
      .filter((k) => enabled.has(k._id))
      .sort((a, b) => a.order - b.order)
      .map((k) => {
        const row = states.get(k._id) ?? null
        const card = rowToCard(cards.get(k._id) ?? null)
        return {
          id: k._id,
          topicId: k.topicId,
          title: k.title,
          status: row?.status ?? ("not_started" as const),
          pPass: row ? pPass(rowToModel(row), k) : 0,
          nAttempts: row?.nAttempts ?? 0,
          lastAttemptMs: row?.lastAttemptMs ?? null,
          pendingLesson: row?.pendingLessonId != null,
          dueMs: card?.dueMs ?? null,
        }
      })

    const attempts: {
      id: Id<"dojoAttempts">
      itemTitle: string
      prompt: string
      mode: "practice" | "review"
      responseType: "answer" | "skip" | "dont_know"
      response: Doc<"dojoAttempts">["response"]
      correct: boolean | null
      mistake: string | null
      answeredAtMs: number
    }[] = []
    let overrides: { kind: string; atMs: number }[] = []
    if (args.kpId) {
      const kpId = args.kpId
      if (!tree.kps.some((k) => k._id === kpId)) {
        return null
      }
      const rows = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
          q.eq("uid", uid).eq("kpId", kpId)
        )
        .order("desc")
        .take(MAX_ATTEMPTS)
      for (const a of rows) {
        const item = await ctx.db.get("dojoItems", a.itemId)
        attempts.push({
          id: a._id,
          itemTitle: item?.title ?? item?.key ?? "Item",
          prompt: (item?.prompt ?? "").slice(0, 200),
          mode: a.mode,
          responseType: a.responseType,
          response: a.response,
          correct: a.correct ?? null,
          mistake: a.mistake ?? null,
          answeredAtMs: a.answeredAtMs,
        })
      }
      overrides = (
        await ctx.db
          .query("dojoOverrides")
          .withIndex("by_uid_and_kpId_and_atMs", (q) =>
            q.eq("uid", uid).eq("kpId", kpId)
          )
          .order("desc")
          .take(MAX_OVERRIDES)
      )
        // Implicit reviews are bookkeeping, not decisions a teacher reads.
        .filter((o) => o.kind !== "implicit_review")
        .map((o) => ({ kind: o.kind, atMs: o.atMs }))
    }

    const lessonTitle = new Map(tree.lessons.map((l) => [l._id as string, l.title]))
    const progress = await ctx.db
      .query("dojoLessonProgress")
      .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) => q.eq("uid", uid))
      .order("desc")
      .take(MAX_PROGRESS_ROWS)
    const lessons = progress
      .filter((p) => p.courseId === progressCourseId)
      .map((p) => ({
        lessonTitle: lessonTitle.get(p.lessonId) ?? "Lesson",
        kpId: p.kpId,
        status: p.status,
        offeredAtMs: p.offeredAtMs,
        completedAtMs: p.completedAtMs ?? null,
      }))

    const flagRows = await ctx.db
      .query("dojoFlags")
      .withIndex("by_uid_and_kpId_and_status", (q) => q.eq("uid", uid))
      .take(MAX_OPEN_FLAGS)
    const flags = flagRows
      .filter((f) => f.courseId === progressCourseId && f.status === "open")
      .map((f) => ({
        id: f._id,
        kpId: f.kpId,
        createdAtMs: f.createdAtMs,
        triggerCount: f.triggerCount,
      }))

    return {
      student: { uid, name: member.name },
      kps,
      attempts,
      overrides,
      lessons,
      flags,
      /** Disabled for this student in every linked class (the overlay intersection). */
      hiddenForStudentKpIds: view ? [...view.disabledKpIds] : [],
    }
  },
})
