/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import rateLimiterTest from "@convex-dev/rate-limiter/test"
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import binomialMd from "../../features/dojo/content/fixtures/binomial.md?raw"
import combinationsMd from "../../features/dojo/content/fixtures/combinations.md?raw"
import { api } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import schema from "../schema"

import { replayKp } from "./engine/replay"
import { toEngineItem } from "./lib/courseModel"
import { loadKpEvents } from "./lib/kpLog"

const modules = import.meta.glob("/convex/**/*.ts")

const T0 = Date.UTC(2026, 9, 10, 12, 0, 0)
const ISO = "2026-10-10T00:00:00.000Z"

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(T0)
  vi.stubEnv("DOJO_ADMIN_UIDS", "admin")
  vi.stubEnv("DOJO_ENABLED", "true")
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllEnvs()
})

async function setup() {
  const t = convexTest(schema, modules)
  rateLimiterTest.register(t)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const { courseId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
    title: "Statistics",
    slug: "statistics",
    description: "",
  })
  for (const [topicKey, markdown] of [
    ["binomial", binomialMd],
    ["combinations", combinationsMd],
  ] as const) {
    await asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey, title: topicKey })
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey })
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, { sourceId: source!._id, markdown })
  }
  const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
  await asAdmin.action(api.dojo.studio.publish.publish, {
    courseId,
    expectedSourceHashes: preview.sourceHashes,
  })
  return { t, asAdmin, courseId }
}
type Setup = Awaited<ReturnType<typeof setup>>

/** The practice screen's Continue: move past an answered item, else serve (or resume) one. */
async function next(
  as: ReturnType<Setup["t"]["withIdentity"]>,
  args: { courseId: Id<"dojoCourses">; kpId?: Id<"dojoKps"> }
) {
  const current = await as.query(api.dojo.student.practice.getCurrent, {
    courseId: args.courseId,
  })
  const moved = current?.answered
    ? await as.mutation(api.dojo.student.practice.advance, {
        ...args,
        servedAtMs: current.item.servedAtMs,
      })
    : null
  return moved ?? (await as.mutation(api.dojo.student.practice.serveNext, args))
}

async function makeClass(s: Setup, ownerId: string, name: string, students: string[]) {
  return await s.t.run(async (ctx) => {
    const id = await ctx.db.insert("classes", {
      ownerId,
      name,
      joinCode: name.slice(0, 6).toUpperCase().padEnd(6, "X"),
      createdAt: ISO,
      updatedAt: ISO,
    })
    for (const uid of students) {
      await ctx.db.insert("classMembers", { classId: id, uid, name: `Name ${uid}`, joinedAt: ISO })
    }
    return id
  })
}

async function kpId(s: Setup, key: string): Promise<Id<"dojoKps">> {
  return await s.t.run(async (ctx) => {
    const kp = await ctx.db
      .query("dojoKps")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId).eq("key", key))
      .first()
    return kp!._id
  })
}

async function topicId(s: Setup, key: string): Promise<Id<"dojoTopics">> {
  return await s.t.run(async (ctx) => {
    const topic = await ctx.db
      .query("dojoTopics")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId).eq("key", key))
      .first()
    return topic!._id
  })
}

async function practise(s: Setup, student: string, kp: Id<"dojoKps">, n: number) {
  const as = s.t.withIdentity({ tokenIdentifier: student })
  for (let i = 0; i < n; i++) {
    vi.setSystemTime(Date.now() + 3000)
    const served = await next(as, { courseId: s.courseId, kpId: kp })
    if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
    const { item } = served
    await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: item.itemId,
      responseType: "answer",
      response:
        item.format === "mcq"
          ? { kind: "option", index: item.correctIndex! }
          : { kind: "math", value: [{ kind: "expression", latex: "x" }] },
      correct: true,
      answerHash: item.answerHash,
    })
  }
}

async function insertFlag(s: Setup, uid: string, kp: Id<"dojoKps">) {
  return await s.t.run(async (ctx) =>
    ctx.db.insert("dojoFlags", {
      uid,
      courseId: s.courseId,
      kpId: kp,
      reason: "stuck_after_lesson",
      status: "open",
      createdAtMs: Date.now(),
      lastTriggerMs: Date.now(),
      triggerCount: 1,
    })
  )
}

/** Teacher A owns class A (with `sA`), teacher B owns class B (with `sB`); both linked. */
async function twoClasses(s: Setup) {
  const classA = await makeClass(s, "teacherA", "Class A", ["sA", "shared"])
  const classB = await makeClass(s, "teacherB", "Class B", ["sB", "shared"])
  const asA = s.t.withIdentity({ tokenIdentifier: "teacherA" })
  const asB = s.t.withIdentity({ tokenIdentifier: "teacherB" })
  await asA.mutation(api.dojo.teacher.links.linkCourse, { classId: classA, courseId: s.courseId })
  await asB.mutation(api.dojo.teacher.links.linkCourse, { classId: classB, courseId: s.courseId })
  return { classA, classB, asA, asB }
}

describe("teacher authz (M5)", () => {
  test("teacher B can't see or touch class A's links, overlay, exams, progress, flags or overrides", async () => {
    const s = await setup()
    const { classA, asB } = await twoClasses(s)
    const upper = await kpId(s, "binom-upper")
    const topic = await topicId(s, "binomial")
    const flagId = await insertFlag(s, "sA", upper)
    const ids = { classId: classA, courseId: s.courseId }

    await expect(asB.query(api.dojo.teacher.links.listLinks, { classId: classA })).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.links.listLinkable, { classId: classA })).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.links.getOverlay, ids)).rejects.toThrow()
    await expect(
      asB.mutation(api.dojo.teacher.links.updateOverlay, {
        ...ids,
        disabledTopicIds: [topic],
        disabledKpIds: [],
        disabledLessonIds: [],
      })
    ).rejects.toThrow()
    await expect(asB.mutation(api.dojo.teacher.links.unlinkCourse, ids)).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.exams.listExams, ids)).rejects.toThrow()
    await expect(
      asB.mutation(api.dojo.teacher.exams.createExam, {
        ...ids,
        title: "Final",
        dateMs: T0,
        topics: [{ topicId: topic, weight: 1 }],
        aggregation: "min",
      })
    ).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.progress.heatmapColumns, ids)).rejects.toThrow()
    await expect(
      asB.query(api.dojo.teacher.progress.classHeatmap, {
        ...ids,
        paginationOpts: { numItems: 10, cursor: null },
      })
    ).rejects.toThrow()
    await expect(
      asB.query(api.dojo.teacher.progress.studentDetail, { ...ids, studentUid: "sA" })
    ).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.inbox.listFlags, { classId: classA })).rejects.toThrow()
    await expect(asB.query(api.dojo.teacher.inbox.hotSpots, { classId: classA })).rejects.toThrow()
    await expect(
      asB.query(api.dojo.teacher.inbox.getFlag, { classId: classA, flagId })
    ).rejects.toThrow()
    await expect(
      asB.mutation(api.dojo.teacher.inbox.resolveFlag, { classId: classA, flagId })
    ).rejects.toThrow()
    for (const fn of [
      api.dojo.teacher.overrides.markPassed,
      api.dojo.teacher.overrides.resetKp,
      api.dojo.teacher.overrides.dismissLesson,
    ]) {
      await expect(asB.mutation(fn, { ...ids, studentUid: "sA", kpId: upper })).rejects.toThrow()
    }
  })

  test("a teacher can't reach students outside the class, unlinked courses, or content", async () => {
    const s = await setup()
    const { classA, classB, asA } = await twoClasses(s)
    const upper = await kpId(s, "binom-upper")
    const ids = { classId: classA, courseId: s.courseId }

    // sB is in class B only.
    await expect(
      asA.query(api.dojo.teacher.progress.studentDetail, { ...ids, studentUid: "sB" })
    ).rejects.toThrow()
    await expect(
      asA.mutation(api.dojo.teacher.overrides.markPassed, { ...ids, studentUid: "sB", kpId: upper })
    ).rejects.toThrow()
    // A flag for a student outside the class can't be read or resolved through it.
    const foreign = await insertFlag(s, "sB", upper)
    await expect(
      asA.query(api.dojo.teacher.inbox.getFlag, { classId: classA, flagId: foreign })
    ).rejects.toThrow()
    expect(await asA.query(api.dojo.teacher.inbox.listFlags, { classId: classA })).toEqual([])

    // Unlinked: unlink A, then everything course-scoped refuses.
    await asA.mutation(api.dojo.teacher.links.unlinkCourse, ids)
    await expect(asA.query(api.dojo.teacher.links.getOverlay, ids)).rejects.toThrow()
    await expect(
      asA.mutation(api.dojo.teacher.overrides.markPassed, { ...ids, studentUid: "sA", kpId: upper })
    ).rejects.toThrow()
    expect(classB).toBeDefined()

    // Content stays admin-only.
    const source = await s.asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId: s.courseId,
      topicKey: "binomial",
    })
    await expect(
      asA.mutation(api.dojo.studio.content.saveTopicSource, { sourceId: source!._id, markdown: "x" })
    ).rejects.toThrow()
    await expect(asA.action(api.dojo.studio.publish.previewPublish, { courseId: s.courseId })).rejects.toThrow()
  })

  test("a student can't call teacher functions", async () => {
    const s = await setup()
    const { classA } = await twoClasses(s)
    const asStudent = s.t.withIdentity({ tokenIdentifier: "sA" })
    await expect(asStudent.query(api.dojo.teacher.links.listLinks, { classId: classA })).rejects.toThrow()
    await expect(
      asStudent.query(api.dojo.teacher.inbox.listFlags, { classId: classA })
    ).rejects.toThrow()
  })
})

describe("overlay and exams (M5)", () => {
  test("disabling a KP hides it from the student; bad ids and ranges are rejected", async () => {
    const s = await setup()
    const { classA, asA } = await twoClasses(s)
    const complement = await kpId(s, "binom-complement")
    const ids = { classId: classA, courseId: s.courseId }

    const overlay = await asA.query(api.dojo.teacher.links.getOverlay, ids)
    const allKps = overlay!.topics.flatMap((t) => t.kps.map((k) => k.id))
    expect(allKps).toContain(complement)

    await asA.mutation(api.dojo.teacher.links.updateOverlay, {
      ...ids,
      disabledTopicIds: [],
      disabledKpIds: [complement],
      disabledLessonIds: [],
      targetSuccess: 0.6,
    })
    const after = await asA.query(api.dojo.teacher.links.getOverlay, ids)
    expect(after!.disabledKpIds).toEqual([complement])
    expect(after!.override.targetSuccess).toBe(0.6)

    const course = await s.t
      .withIdentity({ tokenIdentifier: "sA" })
      .query(api.dojo.student.course.getCourse, { slug: "statistics", nowMs: Date.now() })
    const shown = course!.topics.flatMap((t) => t.kps.map((k) => k.id))
    expect(shown).not.toContain(complement)

    await expect(
      asA.mutation(api.dojo.teacher.links.updateOverlay, {
        ...ids,
        disabledTopicIds: [],
        disabledKpIds: [],
        disabledLessonIds: [],
        targetSuccess: 0.99,
      })
    ).rejects.toThrow(/out of range/)
    const foreignTopic = await s.t.run(async (ctx) => {
      const other = await ctx.db.insert("dojoCourses", {
        slug: "other",
        title: "Other",
        description: "",
        status: "draft",
        isPublic: false,
        settings: (await ctx.db.get("dojoCourses", s.courseId))!.settings,
        publishedVersion: 0,
        createdAt: ISO,
        updatedAt: ISO,
      })
      return await ctx.db.insert("dojoTopics", {
        courseId: other,
        key: "t",
        title: "T",
        order: 0,
        contentHash: "h",
        retired: false,
      })
    })
    await expect(
      asA.mutation(api.dojo.teacher.links.updateOverlay, {
        ...ids,
        disabledTopicIds: [foreignTopic],
        disabledKpIds: [],
        disabledLessonIds: [],
      })
    ).rejects.toThrow()
  })

  test("exams: create, list, update, delete; topics must belong to the course", async () => {
    const s = await setup()
    const { classA, asA } = await twoClasses(s)
    const topic = await topicId(s, "binomial")
    const ids = { classId: classA, courseId: s.courseId }

    const examId = await asA.mutation(api.dojo.teacher.exams.createExam, {
      ...ids,
      title: "  Unit test ",
      dateMs: T0 + 7 * 86_400_000,
      topics: [{ topicId: topic, weight: 1 }],
      aggregation: "weighted",
    })
    const list = await asA.query(api.dojo.teacher.exams.listExams, ids)
    expect(list).toHaveLength(1)
    expect(list[0].title).toBe("Unit test")

    // The student sees it through the effective view.
    const course = await s.t
      .withIdentity({ tokenIdentifier: "sA" })
      .query(api.dojo.student.course.getCourse, { slug: "statistics", nowMs: Date.now() })
    expect(course).not.toBeNull()

    await asA.mutation(api.dojo.teacher.exams.updateExam, {
      examId,
      title: "Unit test 2",
      dateMs: T0 + 8 * 86_400_000,
      topics: [{ topicId: topic, weight: 2 }],
      aggregation: "min",
    })
    expect((await asA.query(api.dojo.teacher.exams.listExams, ids))[0].title).toBe("Unit test 2")

    await expect(
      asA.mutation(api.dojo.teacher.exams.createExam, {
        ...ids,
        title: "Bad",
        dateMs: T0,
        topics: [],
        aggregation: "min",
      })
    ).rejects.toThrow()

    await asA.mutation(api.dojo.teacher.exams.deleteExam, { examId })
    expect(await asA.query(api.dojo.teacher.exams.listExams, ids)).toEqual([])
  })
})

describe("progress and overrides (M5)", () => {
  test("heatmap + detail show a practising student; overrides are logged and match a replay", async () => {
    const s = await setup()
    const { classA, asA } = await twoClasses(s)
    const formula = await kpId(s, "comb-formula")
    const ids = { classId: classA, courseId: s.courseId }
    await practise(s, "sA", formula, 4)

    const columns = await asA.query(api.dojo.teacher.progress.heatmapColumns, ids)
    expect(columns.flatMap((t) => t.kps.map((k) => k.id))).toContain(formula)
    const heat = await asA.query(api.dojo.teacher.progress.classHeatmap, {
      ...ids,
      paginationOpts: { numItems: 10, cursor: null },
    })
    expect(heat.page.map((r) => r.uid).sort()).toEqual(["sA", "shared"])
    const row = heat.page.find((r) => r.uid === "sA")!
    expect(row.cells[formula].pPass).toBeGreaterThan(0)

    const detail = await asA.query(api.dojo.teacher.progress.studentDetail, {
      ...ids,
      studentUid: "sA",
      kpId: formula,
    })
    expect(detail!.attempts).toHaveLength(4)

    // Mark passed: state passed, card created, log row written.
    await asA.mutation(api.dojo.teacher.overrides.markPassed, {
      ...ids,
      studentUid: "sA",
      kpId: formula,
    })
    const afterPass = await s.t.run(async (ctx) => ({
      state: await ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "sA").eq("kpId", formula))
        .first(),
      card: await ctx.db
        .query("dojoCards")
        .withIndex("by_uid_and_courseId_and_dueMs", (q) => q.eq("uid", "sA").eq("courseId", s.courseId))
        .first(),
      log: await ctx.db
        .query("dojoOverrides")
        .withIndex("by_uid_and_kpId_and_atMs", (q) => q.eq("uid", "sA").eq("kpId", formula))
        .collect(),
    }))
    expect(afterPass.state!.status).toBe("passed")
    expect(afterPass.card).not.toBeNull()
    expect(afterPass.log.map((o) => [o.kind, o.actorUid])).toEqual([["mark_passed", "teacherA"]])

    // Replay equality including the override event.
    const check = async () =>
      await s.t.run(async (ctx) => {
        const kp = (await ctx.db.get("dojoKps", formula))!
        const course = (await ctx.db.get("dojoCourses", s.courseId))!
        const items = await ctx.db
          .query("dojoItems")
          .withIndex("by_kpId_and_status", (q) => q.eq("kpId", formula))
          .collect()
        const { events } = await loadKpEvents(ctx, "sA", formula)
        const replayed = replayKp(
          events,
          kp,
          new Map(items.map((i) => [i._id as string, toEngineItem(i)])),
          course.settings
        )
        const state = await ctx.db
          .query("dojoKpStates")
          .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "sA").eq("kpId", formula))
          .first()
        return { replayed, state: state! }
      })
    const passed = await check()
    expect(passed.replayed.model.status).toBe(passed.state.status)
    passed.replayed.model.posterior.forEach((p, i) =>
      expect(p).toBeCloseTo(passed.state.posterior[i], 9)
    )

    // Reset: back to learning, card deleted, replay still equal.
    await asA.mutation(api.dojo.teacher.overrides.resetKp, { ...ids, studentUid: "sA", kpId: formula })
    const reset = await check()
    expect(reset.state.status).toBe("learning")
    expect(reset.replayed.model.status).toBe("learning")
    expect(reset.replayed.model.nAttempts).toBe(reset.state.nAttempts)
    reset.replayed.model.posterior.forEach((p, i) =>
      expect(p).toBeCloseTo(reset.state.posterior[i], 9)
    )
    const cards = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoCards")
        .withIndex("by_uid_and_courseId_and_dueMs", (q) => q.eq("uid", "sA").eq("courseId", s.courseId))
        .collect()
    )
    expect(cards).toEqual([])
  })

  test("dismiss lesson clears the pending offer", async () => {
    const s = await setup()
    const { classA, asA } = await twoClasses(s)
    const complement = await kpId(s, "binom-complement")
    const lessonId = await s.t.run(async (ctx) => {
      const lesson = await ctx.db
        .query("dojoLessons")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId).eq("key", "binom-L1"))
        .first()
      await ctx.db.insert("dojoKpStates", {
        uid: "sA",
        courseId: s.courseId,
        kpId: complement,
        replayVersion: 0,
        status: "needs_lesson",
        posterior: (await ctx.db.query("dojoKpStates").first())?.posterior ?? Array(41).fill(1 / 41),
        nAttempts: 2,
        consecutiveDontKnow: 2,
        easyRemaining: 0,
        consecutiveReviewIncorrect: 0,
        pendingLessonId: lesson!._id,
        pendingTriggerReason: "manual",
      })
      await ctx.db.insert("dojoLessonProgress", {
        uid: "sA",
        courseId: s.courseId,
        lessonId: lesson!._id,
        kpId: complement,
        status: "offered",
        triggerReason: "manual",
        offeredAtMs: Date.now(),
      })
      return lesson!._id
    })
    await asA.mutation(api.dojo.teacher.overrides.dismissLesson, {
      classId: classA,
      courseId: s.courseId,
      studentUid: "sA",
      kpId: complement,
    })
    const after = await s.t.run(async (ctx) => ({
      state: await ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "sA").eq("kpId", complement))
        .first(),
      progress: await ctx.db
        .query("dojoLessonProgress")
        .withIndex("by_uid_and_lessonId", (q) => q.eq("uid", "sA").eq("lessonId", lessonId))
        .collect(),
    }))
    expect(after.state!.status).toBe("learning")
    expect(after.state!.pendingLessonId).toBeUndefined()
    expect(after.progress.map((p) => p.status)).toEqual(["not_completed"])
  })
})

describe("TA inbox (M5)", () => {
  test("lists a class's open flags, shows hot spots at 3, and resolves for everyone", async () => {
    const s = await setup()
    const classA = await makeClass(s, "teacherA", "Class A", ["s1", "s2", "s3", "shared"])
    const classB = await makeClass(s, "teacherB", "Class B", ["shared"])
    const asA = s.t.withIdentity({ tokenIdentifier: "teacherA" })
    const asB = s.t.withIdentity({ tokenIdentifier: "teacherB" })
    await asA.mutation(api.dojo.teacher.links.linkCourse, { classId: classA, courseId: s.courseId })
    await asB.mutation(api.dojo.teacher.links.linkCourse, { classId: classB, courseId: s.courseId })
    const upper = await kpId(s, "binom-upper")
    const complement = await kpId(s, "binom-complement")

    const f1 = await insertFlag(s, "s1", upper)
    await insertFlag(s, "s2", upper)
    await insertFlag(s, "s3", upper)
    const shared = await insertFlag(s, "shared", complement)

    const listA = await asA.query(api.dojo.teacher.inbox.listFlags, { classId: classA })
    expect(listA).toHaveLength(4)
    expect(await asA.query(api.dojo.teacher.inbox.hotSpots, { classId: classA })).toEqual([
      expect.objectContaining({ kpId: upper, openFlags: 3 }),
    ])

    // Teacher B only sees the shared student's flag, once.
    const listB = await asB.query(api.dojo.teacher.inbox.listFlags, { classId: classB })
    expect(listB.map((f) => f.id)).toEqual([shared])
    expect(await asB.query(api.dojo.teacher.inbox.hotSpots, { classId: classB })).toEqual([])

    const detail = await asA.query(api.dojo.teacher.inbox.getFlag, { classId: classA, flagId: f1 })
    expect(detail).toMatchObject({ kpTitle: expect.any(String), studentName: "Name s1", status: "open" })

    // Resolving from one class resolves it for the other teacher too.
    await asA.mutation(api.dojo.teacher.inbox.resolveFlag, {
      classId: classA,
      flagId: shared,
      note: "Walked through the complement",
    })
    expect(await asB.query(api.dojo.teacher.inbox.listFlags, { classId: classB })).toEqual([])
    const resolved = await asB.query(api.dojo.teacher.inbox.getFlag, { classId: classB, flagId: shared })
    expect(resolved).toMatchObject({
      status: "resolved",
      note: "Walked through the complement",
      resolvedByYou: false,
    })
    await expect(
      asA.mutation(api.dojo.teacher.inbox.resolveFlag, {
        classId: classA,
        flagId: f1,
        note: "x".repeat(501),
      })
    ).rejects.toThrow()
  })
})
