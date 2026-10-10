import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { contentCourseIdsOf, requireLinkedClass } from "../lib/access"

const MAX_MEMBERS = 501
const PER_STATUS = 100
const MAX_LIST = 100
const MAX_OPEN_FLAGS = 200
const MAX_NOTE = 300
const STATUSES = ["open", "accepted", "rejected", "duplicate"] as const

/**
 * Reports filed by this class's students for a linked course, read-only
 * (studio.md §3.6). Teachers see status and the admin's note, never act.
 */
export const listClassReports = query({
  args: { classId: v.id("classes"), courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireLinkedClass(ctx, args.classId, args.courseId)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    const members = await ctx.db
      .query("classMembers")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .take(MAX_MEMBERS)
    const names = new Map(members.map((m) => [m.uid, m.name]))

    const rows: Doc<"dojoReports">[] = []
    // A fork's students also report on the parent's content (filed there).
    for (const courseId of contentCourseIdsOf(course)) {
      for (const status of STATUSES) {
        const page = await ctx.db
          .query("dojoReports")
          .withIndex("by_courseId_and_status_and_createdAtMs", (q) =>
            q.eq("courseId", courseId).eq("status", status)
          )
          .order("desc")
          .take(PER_STATUS)
        rows.push(...page.filter((r) => names.has(r.uid)))
      }
    }
    rows.sort((a, b) => b.createdAtMs - a.createdAtMs)

    const out = []
    for (const r of rows.slice(0, MAX_LIST)) {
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
      out.push({
        id: r._id,
        studentName: names.get(r.uid) ?? "Student",
        subject,
        category: r.category,
        message: r.message,
        status: r.status,
        adminNote: r.adminNote ?? null,
        fixed: r.fixedInVersion !== undefined,
        createdAtMs: r.createdAtMs,
      })
    }
    return out
  },
})

/**
 * The hot-spot action (studio.md §3.5): a skill many of this class's students
 * are stuck on is usually a content problem, so the teacher can say so to the
 * course admin. The counts travel in the message.
 */
export const tellAdmin = mutation({
  args: {
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { uid, klass } = await requireLinkedClass(ctx, args.classId, args.courseId)
    const [kp, course] = await Promise.all([
      ctx.db.get("dojoKps", args.kpId),
      ctx.db.get("dojoCourses", args.courseId),
    ])
    if (!course) fail("Course not found.")
    if (!kp || !contentCourseIdsOf(course).includes(kp.courseId) || kp.retired) {
      fail("Skill not found.")
    }
    const owner = await ctx.db.get("dojoCourses", kp.courseId)
    if (!owner) fail("Course not found.")
    const note = args.note?.trim()
    if (note && note.length > MAX_NOTE) fail(`Keep the note under ${MAX_NOTE} characters.`)

    const mine = await ctx.db
      .query("dojoReports")
      .withIndex("by_uid_and_createdAtMs", (q) => q.eq("uid", uid))
      .order("desc")
      .take(50)
    if (
      mine.some(
        (r) =>
          r.status === "open" &&
          r.target.kind === "kp" &&
          r.target.kpId === args.kpId
      )
    ) {
      fail("You've already told the course admin about this.")
    }

    const members = await ctx.db
      .query("classMembers")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .take(MAX_MEMBERS)
    const inClass = new Set(members.map((m) => m.uid))
    const flags = await ctx.db
      .query("dojoFlags")
      .withIndex("by_kpId_and_status", (q) =>
        q.eq("kpId", args.kpId).eq("status", "open")
      )
      .take(MAX_OPEN_FLAGS)
    const stuck = flags.filter((f) => inClass.has(f.uid))
    const triggers = stuck.reduce((s, f) => s + f.triggerCount, 0)

    const message =
      `${klass.name}: ${stuck.length} ${stuck.length === 1 ? "student is" : "students are"} ` +
      `stuck on "${kp.title}" after the lesson (${triggers} triggers).` +
      (note ? ` ${note}` : "")
    // Filed with the KP's owner: the parent's admin queue for an inherited KP.
    await ctx.db.insert("dojoReports", {
      uid,
      courseId: kp.courseId,
      target: { kind: "kp", kpId: kp._id as Id<"dojoKps"> },
      category: "other",
      message: course.fork ? `${course.title} · ${message}` : message,
      publishedVersion: owner.publishedVersion,
      status: "open",
      createdAtMs: Date.now(),
      studentSeenResolution: true,
    })
    return null
  },
})
