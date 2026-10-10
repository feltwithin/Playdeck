import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import { mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import {
  contentCourseIdsOf,
  progressCourseIdOf,
  requireClassOwner,
  requireClassStudent,
} from "../lib/access"
import { logAudit } from "../lib/audit"
import { posteriorTrend } from "../lib/kpLog"

const MAX_LINKS = 20
const MAX_MEMBERS = 501
const MAX_FLAGS_PER_COURSE = 200
const MAX_LIST = 100
const TAG_SAMPLE = 10
const HOT_SPOT_MIN = 3
const MAX_NOTE = 500

/** A flag plus the class's linked course it shows under (a fork's flags live on the parent). */
type OpenFlag = Doc<"dojoFlags"> & { linkCourseId: Id<"dojoCourses"> }
type Ctx = Parameters<typeof requireClassOwner>[0]

/**
 * The class's linked course a flag belongs to: flags carry the progress course
 * (the parent, for a fork), so match on that and on the KP being in the course.
 */
async function linkedCourseFor(
  ctx: Ctx,
  links: Doc<"dojoClassLinks">[],
  flag: Doc<"dojoFlags">,
  kpCourseId: Id<"dojoCourses">
): Promise<Doc<"dojoCourses"> | null> {
  for (const link of links) {
    const course = await ctx.db.get("dojoCourses", link.courseId)
    if (
      course &&
      progressCourseIdOf(course) === flag.courseId &&
      contentCourseIdsOf(course).includes(kpCourseId)
    ) {
      return course
    }
  }
  return null
}

/** The caller owns the class, the flag's student is in it, and it links the flag's course. */
async function flagAccess(ctx: Ctx, classId: Id<"classes">, flag: Doc<"dojoFlags">) {
  await requireClassOwner(ctx, classId)
  const kp = await ctx.db.get("dojoKps", flag.kpId)
  const links = await ctx.db
    .query("dojoClassLinks")
    .withIndex("by_classId", (q) => q.eq("classId", classId))
    .take(MAX_LINKS)
  const course = kp ? await linkedCourseFor(ctx, links, flag, kp.courseId) : null
  if (!kp || !course) fail("Flag not found.")
  const access = await requireClassStudent(ctx, classId, course._id, flag.uid)
  return { ...access, kp, course }
}

/** Open flags of this class's students on courses linked to it. */
async function openClassFlags(
  ctx: Ctx,
  classId: Id<"classes">
): Promise<{ flags: OpenFlag[]; names: Map<string, string> }> {
  const links = await ctx.db
    .query("dojoClassLinks")
    .withIndex("by_classId", (q) => q.eq("classId", classId))
    .take(MAX_LINKS)
  const members = await ctx.db
    .query("classMembers")
    .withIndex("by_classId", (q) => q.eq("classId", classId))
    .take(MAX_MEMBERS)
  const names = new Map(members.map((m) => [m.uid, m.name]))
  const flags: OpenFlag[] = []
  const seen = new Set<string>()
  const kpCourse = new Map<string, Id<"dojoCourses"> | null>()
  for (const link of links) {
    const course = await ctx.db.get("dojoCourses", link.courseId)
    if (!course) continue
    const contentIds = contentCourseIdsOf(course)
    const rows = await ctx.db
      .query("dojoFlags")
      .withIndex("by_courseId_and_status_and_createdAtMs", (q) =>
        q.eq("courseId", progressCourseIdOf(course)).eq("status", "open")
      )
      .take(MAX_FLAGS_PER_COURSE)
    for (const f of rows) {
      if (!names.has(f.uid) || seen.has(f._id)) continue
      if (!kpCourse.has(f.kpId)) {
        kpCourse.set(f.kpId, (await ctx.db.get("dojoKps", f.kpId))?.courseId ?? null)
      }
      const owner = kpCourse.get(f.kpId)
      // A parent's flag can be on a sibling fork's KP, which this course lacks.
      if (!owner || !contentIds.includes(owner)) continue
      seen.add(f._id)
      flags.push({ ...f, linkCourseId: link.courseId })
    }
  }
  flags.sort((a, b) => a.createdAtMs - b.createdAtMs)
  return { flags, names }
}

export const listFlags = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    await requireClassOwner(ctx, args.classId)
    const { flags, names } = await openClassFlags(ctx, args.classId)
    const out = []
    for (const f of flags.slice(0, MAX_LIST)) {
      const kp = await ctx.db.get("dojoKps", f.kpId)
      const recent = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
          q.eq("uid", f.uid).eq("kpId", f.kpId)
        )
        .order("desc")
        .take(TAG_SAMPLE)
      const tags = new Map<string, number>()
      for (const a of recent) {
        if (a.mistake) tags.set(a.mistake, (tags.get(a.mistake) ?? 0) + 1)
      }
      out.push({
        id: f._id,
        courseId: f.linkCourseId,
        uid: f.uid,
        studentName: names.get(f.uid) ?? "Student",
        kpId: f.kpId,
        kpTitle: kp?.title ?? "Skill",
        createdAtMs: f.createdAtMs,
        lastTriggerMs: f.lastTriggerMs,
        triggerCount: f.triggerCount,
        lastAttemptMs: recent[0]?.answeredAtMs ?? null,
        topMistakes: [...tags]
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([tag, count]) => ({ tag, count })),
      })
    }
    return out
  },
})

/** KPs with at least three open flags in this class. */
export const hotSpots = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    await requireClassOwner(ctx, args.classId)
    const { flags } = await openClassFlags(ctx, args.classId)
    const counts = new Map<Id<"dojoKps">, number>()
    const courseOf = new Map<Id<"dojoKps">, Id<"dojoCourses">>()
    for (const f of flags) {
      counts.set(f.kpId, (counts.get(f.kpId) ?? 0) + 1)
      courseOf.set(f.kpId, f.linkCourseId)
    }
    const out = []
    for (const [kpId, count] of counts) {
      if (count < HOT_SPOT_MIN) continue
      const kp = await ctx.db.get("dojoKps", kpId)
      if (!kp) continue
      out.push({
        kpId,
        courseId: courseOf.get(kpId)!,
        kpTitle: kp.title,
        openFlags: count,
      })
    }
    return out.sort((a, b) => b.openFlags - a.openFlags)
  },
})

export const getFlag = query({
  args: { classId: v.id("classes"), flagId: v.id("dojoFlags") },
  handler: async (ctx, args) => {
    const flag = await ctx.db.get("dojoFlags", args.flagId)
    if (!flag) return null
    const { member, uid: callerUid, kp, course } = await flagAccess(ctx, args.classId, flag)

    const attempts = await ctx.db
      .query("dojoAttempts")
      .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
        q.eq("uid", flag.uid).eq("kpId", flag.kpId)
      )
      .order("desc")
      .take(10)
    const recent = []
    for (const a of attempts) {
      const item = await ctx.db.get("dojoItems", a.itemId)
      recent.push({
        itemTitle: item?.title ?? item?.key ?? "Item",
        prompt: (item?.prompt ?? "").slice(0, 200),
        responseType: a.responseType,
        response: a.response,
        correct: a.correct ?? null,
        mistake: a.mistake ?? null,
        answeredAtMs: a.answeredAtMs,
      })
    }

    const progress = await ctx.db
      .query("dojoLessonProgress")
      .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) =>
        q.eq("uid", flag.uid).eq("kpId", flag.kpId)
      )
      .order("desc")
      .take(10)
    const lessons = []
    for (const p of progress) {
      const lesson = await ctx.db.get("dojoLessons", p.lessonId)
      lessons.push({
        title: lesson?.title ?? "Lesson",
        status: p.status,
        offeredAtMs: p.offeredAtMs,
        completedAtMs: p.completedAtMs ?? null,
      })
    }

    return {
      id: flag._id,
      courseId: course._id,
      courseTitle: course.title,
      uid: flag.uid,
      studentName: member.name,
      kpId: kp._id,
      kpTitle: kp.title,
      reason: flag.reason,
      status: flag.status,
      createdAtMs: flag.createdAtMs,
      lastTriggerMs: flag.lastTriggerMs,
      triggerCount: flag.triggerCount,
      resolvedAtMs: flag.resolvedAtMs ?? null,
      resolvedByYou: flag.resolvedBy != null && flag.resolvedBy === callerUid,
      note: flag.note ?? null,
      attempts: recent,
      lessons,
      trend: await posteriorTrend(ctx, flag.uid, kp, course.settings),
    }
  },
})

/**
 * Resolves for every teacher (one flag per student × KP). The caller must own
 * a class the student is in that is linked to the course.
 */
export const resolveFlag = mutation({
  args: {
    classId: v.id("classes"),
    flagId: v.id("dojoFlags"),
    note: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const flag = await ctx.db.get("dojoFlags", args.flagId)
    if (!flag) fail("Flag not found.")
    const { uid, course } = await flagAccess(ctx, args.classId, flag)
    const note = args.note?.trim()
    if (note && note.length > MAX_NOTE) fail(`Keep the note under ${MAX_NOTE} characters.`)
    if (flag.status === "resolved") return null
    await ctx.db.patch("dojoFlags", flag._id, {
      status: "resolved",
      resolvedAtMs: Date.now(),
      resolvedBy: uid,
      ...(note ? { note } : {}),
    })
    await logAudit(ctx, {
      actorUid: uid,
      action: "flag.resolve",
      courseId: course._id,
      subjectUid: flag.uid,
      details: { flagId: flag._id, kpId: flag.kpId, ...(note ? { note } : {}) },
    })
    return null
  },
})
