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
import type { ReplayEvent } from "./engine/replay"
import { initialModel } from "./engine/update"
import { modelToFields, toEngineItem } from "./lib/courseModel"

const modules = import.meta.glob("/convex/**/*.ts")

const T0 = Date.UTC(2026, 9, 10, 12, 0, 0)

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

/**
 * The binomial fixture with section links: each KP's full-lesson example gets
 * an id, and every item names its KP's example with `section=`.
 */
const binomialWithSections = binomialMd
  .replace(/^:: role=example kp=(binom-[a-z]+)$/gm, (line, kp: string, offset: number) =>
    offset < binomialMd.indexOf("# Lesson: recap") ? `${line} id=${kp}-ex` : line
  )
  .replace(/^(:: id=\S+ kp=(binom-[a-z]+) d=\d.*)$/gm, "$1 section=$2-ex")

async function setup(binomial = binomialMd) {
  const t = convexTest(schema, modules)
  rateLimiterTest.register(t)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const { courseId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
    title: "Statistics",
    slug: "statistics",
    description: "",
  })
  for (const [topicKey, markdown] of [
    ["binomial", binomial],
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

/** A class owned by "teacher" with the given students, linked to the course. */
async function classWith(
  s: Setup,
  name: string,
  joinCode: string,
  students: string[],
  link = true
) {
  const classId = await s.t.run(async (ctx) => {
    const id = await ctx.db.insert("classes", {
      ownerId: "teacher",
      name,
      joinCode,
      createdAt: "2026-10-10T00:00:00.000Z",
      updatedAt: "2026-10-10T00:00:00.000Z",
    })
    for (const uid of students) {
      await ctx.db.insert("classMembers", {
        classId: id,
        uid,
        name: uid,
        joinedAt: "2026-10-10T00:00:00.000Z",
      })
    }
    return id
  })
  if (link) {
    await s.asAdmin.mutation(api.dojo.studio.classLinks.linkClass, {
      courseId: s.courseId,
      joinCode,
    })
  }
  return classId
}

function correctResponse(item: {
  format: "input" | "mcq"
  correctIndex?: number
}) {
  return item.format === "mcq"
    ? { kind: "option" as const, index: item.correctIndex! }
    : { kind: "math" as const, value: [{ kind: "expression" as const, latex: "x" }] }
}

/** Serve and answer correctly until the KP passes (or `max` attempts). */
async function practiseToPass(
  s: Setup,
  student: string,
  kpId: Id<"dojoKps">,
  max = 20
) {
  const as = s.t.withIdentity({ tokenIdentifier: student })
  const base = Date.now()
  for (let i = 0; i < max; i++) {
    vi.setSystemTime(base + (i + 1) * 3000)
    const served = await next(as, { courseId: s.courseId, kpId })
    if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
    const { item } = served
    const result = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: item.itemId,
      responseType: "answer",
      response: correctResponse(item),
      correct: true,
      answerHash: item.answerHash,
    })
    if (result.passedNow) return { result, attempts: i + 1 }
  }
  throw new Error("Never passed")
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


async function dontKnow(s: Setup, student: string, kp: Id<"dojoKps">) {
  const as = s.t.withIdentity({ tokenIdentifier: student })
  vi.setSystemTime(Date.now() + 3000)
  const served = await next(as, { courseId: s.courseId, kpId: kp })
  if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
  return await as.mutation(api.dojo.student.practice.submitAttempt, {
    courseId: s.courseId,
    itemId: served.item.itemId,
    responseType: "dont_know",
    answerHash: served.item.answerHash,
  })
}

/** Prerequisites the student has already passed (no card, so no recall check). */
async function seedPassed(s: Setup, student: string, kps: Id<"dojoKps">[]) {
  await s.t.run(async (ctx) => {
    for (const id of kps) {
      await ctx.db.insert("dojoKpStates", {
        uid: student,
        courseId: s.courseId,
        kpId: id,
        replayVersion: 0,
        ...modelToFields({ ...initialModel(), status: "passed", passedAtMs: T0 }),
      })
    }
  })
}

async function lessonRows(s: Setup, student: string, kp: Id<"dojoKps">) {
  return await s.t.run(async (ctx) =>
    ctx.db
      .query("dojoLessonProgress")
      .withIndex("by_uid_and_kpId_and_offeredAtMs", (q) => q.eq("uid", student).eq("kpId", kp))
      .collect()
  )
}

describe("Learn First (engine.md §4c)", () => {
  async function answer(
    as: ReturnType<Setup["t"]["withIdentity"]>,
    s: Setup,
    item: { itemId: Id<"dojoItems">; answerHash: string; format: "input" | "mcq"; correctIndex?: number }
  ) {
    vi.setSystemTime(Date.now() + 3000)
    return await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: item.itemId,
      responseType: "answer",
      response: correctResponse(item),
      correct: true,
      answerHash: item.answerHash,
    })
  }

  test("a new KP opens with its lesson, then its easier items in a row", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["learner"])
    const as = s.t.withIdentity({ tokenIdentifier: "learner" })

    const card = await next(as, { courseId: s.courseId })
    if (card.kind !== "lesson") throw new Error(`Expected a lesson, got ${card.kind}`)
    expect(card.examples).toBeGreaterThan(0)
    expect(card.estMinutes).toBeGreaterThan(0)
    // Nothing is served, so Continue shows the same card until the student acts.
    expect(await as.query(api.dojo.student.practice.getCurrent, { courseId: s.courseId })).toBeNull()
    expect(await next(as, { courseId: s.courseId })).toEqual(card)
    const map = await as.query(api.dojo.student.course.getCourse, { slug: "statistics", nowMs: Date.now() })
    expect(map!.learnFirst).toBe(true)
    expect(map!.next.label).toBe(`Lesson: ${card.kpTitle}`)

    const slice = await as.query(api.dojo.student.lessons.getLessonSlice, {
      slug: "statistics",
      lessonKey: card.lessonKey,
      kpId: card.kpId,
    })
    const lesson = { courseId: s.courseId, lessonId: slice!.lessonId, kpId: card.kpId }
    await as.mutation(api.dojo.student.lessons.startLesson, { ...lesson, learnFirst: true })
    await as.mutation(api.dojo.student.lessons.completeLesson, lesson)
    const rows = await lessonRows(s, "learner", card.kpId)
    expect(rows).toEqual([
      expect.objectContaining({ status: "completed", triggerReason: "learn_first" }),
    ])

    // settings.postLessonEasyCount (3) items on the lesson's KP, from plain Continue.
    for (let i = 0; i < 3; i++) {
      const served = await next(as, { courseId: s.courseId })
      if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
      expect(served.item.kpId).toBe(card.kpId)
      await answer(as, s, served.item)
    }
  })

  test("Questions first skips the lesson, and the KP's card doesn't come back", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["skipper"])
    const as = s.t.withIdentity({ tokenIdentifier: "skipper" })

    const card = await next(as, { courseId: s.courseId })
    if (card.kind !== "lesson") throw new Error(`Expected a lesson, got ${card.kind}`)
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: card.kpId,
    })
    if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
    await answer(as, s, served.item)

    const after = await next(as, { courseId: s.courseId })
    expect(after).not.toMatchObject({ kind: "lesson", kpId: card.kpId })
  })

  test("turned off, a new KP opens with practice", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await as.mutation(api.dojo.student.focus.setLearnFirst, { on: false })
    expect(await next(as, { courseId: s.courseId })).toMatchObject({ kind: "item" })
    const map = await as.query(api.dojo.student.course.getCourse, { slug: "statistics", nowMs: Date.now() })
    expect(map!.learnFirst).toBe(false)
  })

  test("switched on over a new KP's unanswered question, the lesson card replaces it", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await as.mutation(api.dojo.student.focus.setLearnFirst, { on: false })
    expect(await next(as, { courseId: s.courseId })).toMatchObject({ kind: "item" })

    await as.mutation(api.dojo.student.focus.setLearnFirst, { on: true, courseId: s.courseId })
    expect(await as.query(api.dojo.student.practice.getCurrent, { courseId: s.courseId })).toBeNull()
    expect(await next(as, { courseId: s.courseId })).toMatchObject({ kind: "lesson" })
  })
})

describe("lessons, routing and flags (M4)", () => {
  test("routed lesson → complete → practise → pass → back, then the didn't-help path flags", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const [formula, point, upper, complement] = await Promise.all([
      kpId(s, "comb-formula"),
      kpId(s, "binom-point"),
      kpId(s, "binom-upper"),
      kpId(s, "binom-complement"),
    ])
    await seedPassed(s, "student", [formula, point])

    // Don't know on the complement with binom-upper unpassed → one question on binom-upper.
    const probe = await dontKnow(s, "student", complement)
    expect(probe.offer).toEqual({ kind: "probe", kpId: upper, thenKpId: complement })
    // Missing it (the complement still in focus) → routed to binom-upper's slice.
    const first = await dontKnow(s, "student", complement)
    expect(first.kpId).toBe(upper)
    expect(first.offer).toMatchObject({
      kind: "lesson",
      kpId: upper,
      lessonKey: "binom-L1",
      reason: "routed_prereq",
    })
    const pendingOnUpper = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", upper))
        .first()
    )
    expect(pendingOnUpper).toMatchObject({ status: "needs_lesson" })
    expect(pendingOnUpper!.pendingLessonId).toBeDefined()
    // A known gap isn't asked about again, and doesn't stack a second offer.
    const second = await dontKnow(s, "student", complement)
    expect(second.offer).toMatchObject({ kind: "lesson", kpId: upper })
    const offered = (await lessonRows(s, "student", upper)).filter((r) => r.status === "offered")
    expect(offered).toHaveLength(1)

    // The slice: tutorial first, then only binom-upper's blocks.
    const slice = await as.query(api.dojo.student.lessons.getLessonSlice, {
      slug: "statistics",
      lessonKey: "binom-L1",
      kpId: upper,
    })
    expect(slice!.blocks[0].type).toBe("content")
    expect(slice!.checkKeys).toContain("binom-L1-c2")
    expect(slice!.checkKeys).not.toContain("binom-L1-c4")
    const lessonId = slice!.lessonId

    await as.mutation(api.dojo.student.lessons.startLesson, { courseId: s.courseId, lessonId, kpId: upper })
    await as.mutation(api.dojo.student.lessons.completeLesson, { courseId: s.courseId, lessonId, kpId: upper })
    // Idempotent: a double submit doesn't widen twice.
    await as.mutation(api.dojo.student.lessons.completeLesson, { courseId: s.courseId, lessonId, kpId: upper })

    const rows = await lessonRows(s, "student", upper)
    expect(rows.filter((r) => r.status === "completed")).toHaveLength(1)
    const exposures = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoExposures")
        .withIndex("by_uid_and_courseId", (q) => q.eq("uid", "student").eq("courseId", s.courseId))
        .collect()
    )
    expect(exposures.map((e) => e.itemOrCheckKey)).toEqual(["binom-L1-c2"])

    // Second slice of the same lesson no longer repeats the tutorial.
    const again = await as.query(api.dojo.student.lessons.getLessonSlice, {
      slug: "statistics",
      lessonKey: "binom-L1",
      kpId: complement,
    })
    expect(again!.blocks).toHaveLength(slice!.blocks.length - 1)

    // The whole lesson is one choice away, and the part's size is reported.
    const full = await as.query(api.dojo.student.lessons.getLessonSlice, {
      slug: "statistics",
      lessonKey: "binom-L1",
      kpId: complement,
      scope: "full",
    })
    expect(full!.scope).toBe("full")
    expect(full!.blocks).toHaveLength(full!.fullSize)
    expect(full!.checkKeys).toContain("binom-L1-c4")
    expect(full!.partSize).toBe(again!.blocks.length)
    expect(again!.scope).toBe("part")

    // Practise binom-upper to passed; post-lesson attempts are tagged.
    const { result } = await practiseToPass(s, "student", upper)
    expect(result.status).toBe("passed")
    const upperState = await s.t.run(async (ctx) => {
      const state = await ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", upper))
        .first()
      const attempts = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) => q.eq("uid", "student").eq("kpId", upper))
        .collect()
      const items = await ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_status", (q) => q.eq("kpId", upper))
        .collect()
      return {
        state: state!,
        attempts,
        items,
        kp: (await ctx.db.get("dojoKps", upper))!,
        course: (await ctx.db.get("dojoCourses", s.courseId))!,
      }
    })
    // The first attempt was the foundation question, before the lesson.
    expect(upperState.attempts[0]).toMatchObject({ probe: true })
    expect(upperState.attempts[0].afterLessonId).toBeUndefined()
    expect(upperState.attempts[1].afterLessonId).toBe(lessonId)
    expect(upperState.state.pendingLessonId).toBeUndefined()
    expect(upperState.state.lastLessonCompletedMs).toBeDefined()

    // Replay equality across attempts and the lesson completion.
    const events: ReplayEvent[] = [
      ...upperState.attempts.map((a, seq): ReplayEvent => ({
        kind: "attempt",
        seq,
        atMs: a.answeredAtMs,
        itemId: a.itemId,
        mode: a.mode,
        responseType: a.responseType,
        correct: a.correct,
        probe: a.probe,
      })),
      {
        kind: "lesson_completed",
        seq: 1000,
        atMs: rows.find((r) => r.status === "completed")!.completedAtMs!,
      },
    ]
    const replayed = replayKp(
      events,
      upperState.kp,
      new Map(upperState.items.map((i) => [i._id as string, toEngineItem(i)])),
      upperState.course.settings
    )
    expect(replayed.model.status).toBe(upperState.state.status)
    expect(replayed.model.nAttempts).toBe(upperState.state.nAttempts)
    replayed.model.posterior.forEach((p, i) =>
      expect(p).toBeCloseTo(upperState.state.posterior[i], 9)
    )

    // Back on the complement: its own lesson is offered, completed, then it fails again.
    const third = await dontKnow(s, "student", complement)
    expect(third.offer).toMatchObject({ kind: "lesson", kpId: complement, lessonKey: "binom-L1" })
    await as.mutation(api.dojo.student.lessons.completeLesson, {
      courseId: s.courseId,
      lessonId,
      kpId: complement,
    })

    let offer: Awaited<ReturnType<typeof dontKnow>>["offer"] = null
    for (let i = 0; i < 4 && offer?.kind !== "didnt_help"; i++) {
      offer = (await dontKnow(s, "student", complement)).offer
    }
    expect(offer).toMatchObject({
      kind: "didnt_help",
      kpId: complement,
      alternativeLessonKey: "binom-A1",
      hasClass: true,
    })
    const flags = await s.t.run(async (ctx) => ctx.db.query("dojoFlags").collect())
    expect(flags).toHaveLength(1)
    expect(flags[0]).toMatchObject({
      uid: "student",
      kpId: complement,
      status: "open",
      reason: "stuck_after_lesson",
    })

    // Firing again bumps the same flag (invariant 4).
    const before = flags[0].triggerCount
    await dontKnow(s, "student", complement)
    await dontKnow(s, "student", complement)
    const after = await s.t.run(async (ctx) => ctx.db.query("dojoFlags").collect())
    expect(after).toHaveLength(1)
    expect(after[0].triggerCount).toBeGreaterThan(before)

    // The alternative is now the pending offer on the map.
    const map = await as.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: Date.now(),
    })
    const kp = map!.topics.flatMap((t) => t.kps).find((k) => k.id === complement)!
    expect(kp.pendingLessonKey).toBe("binom-A1")

    // Each KP's slice of binom-L1 paid its minutes once; taking one again pays nothing.
    await as.mutation(api.dojo.student.lessons.startLesson, { courseId: s.courseId, lessonId, kpId: upper })
    await as.mutation(api.dojo.student.lessons.completeLesson, { courseId: s.courseId, lessonId, kpId: upper })
    const paid = async (point: Id<"dojoKps">) =>
      (await lessonRows(s, "student", point))
        .filter((r) => r.lessonId === lessonId && r.status === "completed")
        .map((r) => r.xp!)
        .sort((a, b) => b - a)
    const upperPaid = await paid(upper)
    expect(upperPaid).toHaveLength(2)
    expect(upperPaid[0]).toBeGreaterThan(0)
    expect(upperPaid[1]).toBe(0)
    expect((await paid(complement))[0]).toBeGreaterThan(0)
  })

  test("a missed item's offer opens its worked example's section, the whole lesson one choice away", async () => {
    const s = await setup(binomialWithSections)
    await classWith(s, "Period 3", "444444", ["student", "student2"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const [formula, point, upper, complement] = await Promise.all([
      kpId(s, "comb-formula"),
      kpId(s, "binom-point"),
      kpId(s, "binom-upper"),
      kpId(s, "binom-complement"),
    ])
    await seedPassed(s, "student", [formula, point])

    // The probe on binom-upper is missed: the lesson there opens on that
    // foundation item's example.
    await dontKnow(s, "student", complement)
    const missed = await dontKnow(s, "student", complement)
    expect(missed.offer).toMatchObject({
      kind: "lesson",
      kpId: upper,
      sectionKey: "binom-upper-ex",
    })
    const pending = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", upper))
        .first()
    )
    expect(pending!.pendingSectionKey).toBe("binom-upper-ex")

    const args = { slug: "statistics", lessonKey: "binom-L1", kpId: upper }
    const section = await as.query(api.dojo.student.lessons.getLessonSlice, {
      ...args,
      scope: "section",
      section: "binom-upper-ex",
    })
    expect(section!.scope).toBe("section")
    // The untagged intro tutorial isn't part of the section: example + its check.
    expect(section!.blocks).toHaveLength(2)
    expect(section!.sectionSize).toBe(2)
    expect(section!.sectionTitle).toBe("Example: at least $k$ successes")
    expect(section!.checkKeys).toEqual([null, "binom-L1-c2"])
    expect(section!.fullSize).toBeGreaterThan(section!.partSize)
    // A section the lesson doesn't have opens the KP's part instead.
    const stale = await as.query(api.dojo.student.lessons.getLessonSlice, {
      ...args,
      scope: "section",
      section: "gone",
    })
    expect(stale!.scope).toBe("part")
    expect(stale!.blocks).toHaveLength(stale!.partSize)

    const lessonId = section!.lessonId
    await as.mutation(api.dojo.student.lessons.startLesson, { courseId: s.courseId, lessonId, kpId: upper })
    await as.mutation(api.dojo.student.lessons.completeLesson, {
      courseId: s.courseId,
      lessonId,
      kpId: upper,
      section: "binom-upper-ex",
    })
    const after = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", upper))
        .first()
    )
    expect(after).toMatchObject({ status: "learning" })
    expect(after!.pendingSectionKey).toBeUndefined()

    // A foundation question answered right sends the lesson back to the KP
    // asked about, opened on the item that started it.
    const as2 = s.t.withIdentity({ tokenIdentifier: "student2" })
    await seedPassed(s, "student2", [formula, point])
    await dontKnow(s, "student2", complement)
    const probe = await next(as2, { courseId: s.courseId, kpId: complement })
    if (probe.kind !== "item") throw new Error(`Expected an item, got ${probe.kind}`)
    expect(probe.item.kpId).toBe(upper)
    const right = await as2.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: probe.item.itemId,
      responseType: "answer",
      response: correctResponse(probe.item),
      correct: true,
      answerHash: probe.item.answerHash,
    })
    expect(right.offer).toMatchObject({
      kind: "lesson",
      kpId: complement,
      sectionKey: "binom-complement-ex",
    })
  })

  test("a foundation question answered right moves on to the KP's own lesson", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "555555", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const [formula, point, upper, complement] = await Promise.all([
      kpId(s, "comb-formula"),
      kpId(s, "binom-point"),
      kpId(s, "binom-upper"),
      kpId(s, "binom-complement"),
    ])
    await seedPassed(s, "student", [formula, point])

    const probe = await dontKnow(s, "student", complement)
    expect(probe.offer).toMatchObject({ kind: "probe", kpId: upper })

    // Still on the answered item: a re-serve (a reload, a re-render) keeps it.
    vi.setSystemTime(Date.now() + 3000)
    const resumed = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: complement,
    })
    if (resumed.kind !== "item") throw new Error(`Expected an item, got ${resumed.kind}`)
    expect(resumed.item.kpId).toBe(complement)

    // Continue, on the complement's focus, serves the question on binom-upper.
    const served = await next(as, { courseId: s.courseId, kpId: complement })
    if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
    expect(served.item.kpId).toBe(upper)
    expect(served.item.probe).toEqual({ forKpId: complement })

    const right = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: served.item.itemId,
      responseType: "answer",
      response: correctResponse(served.item),
      correct: true,
      answerHash: served.item.answerHash,
    })
    expect(right.offer).toMatchObject({
      kind: "lesson",
      kpId: complement,
      reason: "new_topic",
    })
    const attempt = await s.t.run(async (ctx) =>
      ctx.db.get("dojoAttempts", right.attemptId)
    )
    expect(attempt).toMatchObject({ kpId: upper, mode: "practice", probe: true })
  })

  test("lessons are closed to students without access, and a not-completed offer stays pending", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "666666", ["student"])
    const upper = await kpId(s, "binom-upper")
    const lessonId = await s.t.run(async (ctx) => {
      const lesson = await ctx.db
        .query("dojoLessons")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId).eq("key", "binom-L1"))
        .first()
      return lesson!._id
    })

    const outsider = s.t.withIdentity({ tokenIdentifier: "outsider" })
    expect(
      await outsider.query(api.dojo.student.lessons.getLessonSlice, {
        slug: "statistics",
        lessonKey: "binom-L1",
        kpId: upper,
      })
    ).toBeNull()
    await expect(
      outsider.mutation(api.dojo.student.lessons.completeLesson, { courseId: s.courseId, lessonId, kpId: upper })
    ).rejects.toThrow(/Course not found/)

    // A KP from another topic doesn't belong to the lesson.
    const formula = await kpId(s, "comb-formula")
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await expect(
      as.mutation(api.dojo.student.lessons.startLesson, { courseId: s.courseId, lessonId, kpId: formula })
    ).rejects.toThrow(/isn't available/)

    // Start, then walk away: the offer is kept for the map banner.
    await as.mutation(api.dojo.student.lessons.startLesson, { courseId: s.courseId, lessonId, kpId: upper })
    await as.mutation(api.dojo.student.lessons.abandonLesson, { courseId: s.courseId, lessonId, kpId: upper })
    const rows = await lessonRows(s, "student", upper)
    expect(rows.map((r) => r.status).sort()).toEqual(["not_completed", "offered"])
  })
})
