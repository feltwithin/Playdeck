/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import rateLimiterTest from "@convex-dev/rate-limiter/test"
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import binomialMd from "../../features/dojo/content/fixtures/binomial.md?raw"
import combinationsMd from "../../features/dojo/content/fixtures/combinations.md?raw"
import { api, internal } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import schema from "../schema"

import { replayKp } from "./engine/replay"
import type { ReplayEvent } from "./engine/replay"
import { GRID_SIZE } from "./engine/grid"
import { QUEST_XP } from "./engine/xp"
import { loadActiveItemCounts, loadActiveItems, toEngineItem } from "./lib/courseModel"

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
  // These tests drive the practice loop: "student" answers before lessons.
  // Learn First is tested on its own student ("learner").
  await t.run(async (ctx) => {
    for (const uid of ["student", "admin"]) {
      await ctx.db.insert("dojoStudentSettings", { uid, learnFirst: false })
    }
  })
  return { t, asAdmin, courseId }
}

type Setup = Awaited<ReturnType<typeof setup>>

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

/** Serve and answer correctly until the KP passes (or `max` attempts). */
async function practiseToPass(
  s: Setup,
  student: string,
  kpId: Id<"dojoKps">,
  max = 20
) {
  const as = s.t.withIdentity({ tokenIdentifier: student })
  for (let i = 0; i < max; i++) {
    vi.setSystemTime(T0 + (i + 1) * 3000)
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

describe("student access", () => {
  test("a student with no link to a non-public course can't reach it", async () => {
    const s = await setup()
    await classWith(s, "Other class", "111111", ["someone-else"], true)
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    await expect(
      asStudent.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    ).rejects.toThrow(/Course not found/)
    const view = await asStudent.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0,
    })
    expect(view).toBeNull()
    const catalog = await asStudent.query(api.dojo.student.catalog.listCourses, {})
    expect(catalog.mine).toEqual([])
    expect(catalog.explore).toEqual([])
  })

  test("class members reach a linked course; public courses reach everyone", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "222222", ["student"])
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    const catalog = await asStudent.query(api.dojo.student.catalog.listCourses, {})
    expect(catalog.mine.map((c) => [c.slug, c.classNames])).toEqual([["statistics", ["Period 3"]]])
    expect(catalog.mine[0].total).toBeGreaterThan(0)

    const asOutsider = s.t.withIdentity({ tokenIdentifier: "outsider" })
    await expect(
      asOutsider.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    ).rejects.toThrow(/Course not found/)
    await s.asAdmin.mutation(api.dojo.studio.courses.setPublic, {
      courseId: s.courseId,
      isPublic: true,
    })
    const explore = await asOutsider.query(api.dojo.student.catalog.listCourses, {})
    expect(explore.explore.map((c) => c.slug)).toEqual(["statistics"])
    await asOutsider.mutation(api.dojo.student.catalog.enroll, { courseId: s.courseId })
    const after = await asOutsider.query(api.dojo.student.catalog.listCourses, {})
    expect(after.mine.map((c) => c.slug)).toEqual(["statistics"])
  })

  test("leaving a public course keeps progress; rejoining restores it", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "666666", ["student"])
    await s.asAdmin.mutation(api.dojo.studio.courses.setPublic, {
      courseId: s.courseId,
      isPublic: true,
    })
    // A class-linked course can't be left.
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    const linked = await asStudent.query(api.dojo.student.catalog.listCourses, {})
    expect(linked.mine[0].canLeave).toBe(false)

    const asOutsider = s.t.withIdentity({ tokenIdentifier: "outsider" })
    await asOutsider.mutation(api.dojo.student.catalog.enroll, { courseId: s.courseId })
    const complement = await kpId(s, "binom-complement")
    await s.t.run(async (ctx) => {
      await ctx.db.insert("dojoKpStates", {
        uid: "outsider",
        courseId: s.courseId,
        kpId: complement,
        status: "passed",
        posterior: Array<number>(GRID_SIZE).fill(1 / GRID_SIZE),
        nAttempts: 5,
        consecutiveDontKnow: 0,
        easyRemaining: 0,
        consecutiveReviewIncorrect: 0,
        lastAttemptMs: T0,
        passedAtMs: T0,
        replayVersion: 0,
      })
    })
    const enrolled = await asOutsider.query(api.dojo.student.catalog.listCourses, {})
    expect(enrolled.mine.map((c) => [c.slug, c.canLeave, c.passed])).toEqual([
      ["statistics", true, 1],
    ])

    await asOutsider.mutation(api.dojo.student.catalog.leave, { courseId: s.courseId })
    const left = await asOutsider.query(api.dojo.student.catalog.listCourses, {})
    expect(left.mine).toEqual([])
    expect(left.explore.map((c) => [c.slug, c.passed])).toEqual([["statistics", 1]])

    await asOutsider.mutation(api.dojo.student.catalog.enroll, { courseId: s.courseId })
    const back = await asOutsider.query(api.dojo.student.catalog.listCourses, {})
    expect(back.mine.map((c) => [c.slug, c.passed])).toEqual([["statistics", 1]])
  })

  test("Dojo stays hidden from students until it is enabled", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "333333", ["student"])
    vi.stubEnv("DOJO_ENABLED", "")
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    await expect(
      asStudent.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    ).rejects.toThrow(/isn't available/)
    // Admins always see it, even for a course no class links.
    await expect(
      s.asAdmin.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    ).resolves.toMatchObject({ kind: "item" })
  })

  test("anonymous callers are rejected", async () => {
    const s = await setup()
    await expect(
      s.t.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    ).rejects.toThrow(/Not authenticated/)
    await expect(
      s.t.query(api.dojo.student.catalog.listCourses, {})
    ).rejects.toThrow(/Not authenticated/)
  })

  test("only admins can link classes", async () => {
    const s = await setup()
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    await expect(
      asStudent.mutation(api.dojo.studio.classLinks.linkClass, {
        courseId: s.courseId,
        joinCode: "123456",
      })
    ).rejects.toThrow(/Only Dojo admins/)
  })
})

describe("overlay intersection", () => {
  test("a KP is hidden only when every linking class disables it", async () => {
    const s = await setup()
    const classA = await classWith(s, "A", "444444", ["student"])
    const classB = await classWith(s, "B", "555555", ["student"])
    const complement = await kpId(s, "binom-complement")
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    const kpIds = async () => {
      const view = await asStudent.query(api.dojo.student.course.getCourse, {
        slug: "statistics",
        nowMs: T0,
      })
      return view!.topics.flatMap((t) => t.kps.map((k) => k.id))
    }
    expect(await kpIds()).toContain(complement)

    const disable = async (classId: Id<"classes">) =>
      s.t.run(async (ctx) => {
        const link = await ctx.db
          .query("dojoClassLinks")
          .withIndex("by_courseId_and_classId", (q) =>
            q.eq("courseId", s.courseId).eq("classId", classId)
          )
          .first()
        await ctx.db.patch("dojoClassLinks", link!._id, { disabledKpIds: [complement] })
      })
    await disable(classA)
    expect(await kpIds()).toContain(complement)
    await disable(classB)
    expect(await kpIds()).not.toContain(complement)
    await expect(
      asStudent.mutation(api.dojo.student.practice.serveNext, {
        courseId: s.courseId,
        kpId: complement,
      })
    ).rejects.toThrow(/isn't available/)
  })
})

describe("practice loop", () => {
  test("serveNext resumes the same item and ships the answer key", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "666666", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const first = await as.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    expect(first.kind).toBe("item")
    if (first.kind !== "item") return
    expect(first.item.answerHash).toBeTruthy()
    expect(
      first.item.format === "mcq" ? first.item.correctIndex : first.item.answerSpec
    ).toBeDefined()

    vi.setSystemTime(T0 + 5000)
    const again = await as.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    expect(again).toEqual(first)
    const servedRows = await s.t.run((ctx) => ctx.db.query("dojoServed").collect())
    expect(servedRows).toHaveLength(1)
  })

  test("a multi-select item takes distinct option picks and counts each one", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "656565", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const first = await as.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId })
    if (first.kind !== "item") throw new Error("expected item")
    // Make the served item a "select all that apply" MCQ.
    await s.t.run((ctx) =>
      ctx.db.patch("dojoItems", first.item.itemId, {
        format: "mcq",
        options: ["A", "B", "C", "D", "E"].map((markdown) => ({ markdown })),
        correctIndex: 0,
        correctIndices: [0, 2],
        answerSpec: undefined,
      })
    )
    const submit = (response: { kind: "option"; index: number } | { kind: "options"; indices: number[] }) =>
      as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: first.item.itemId,
        responseType: "answer",
        response,
        correct: true,
        answerHash: first.item.answerHash,
      })
    await expect(submit({ kind: "option", index: 0 })).rejects.toThrow(/Invalid option/)
    await expect(submit({ kind: "options", indices: [0, 0] })).rejects.toThrow(/Invalid options/)
    await expect(submit({ kind: "options", indices: [0, 5] })).rejects.toThrow(/Invalid options/)
    await expect(submit({ kind: "options", indices: [] })).rejects.toThrow(/Invalid options/)

    vi.setSystemTime(T0 + 3000)
    await submit({ kind: "options", indices: [2, 0] })
    const [attempt] = await s.t.run((ctx) => ctx.db.query("dojoAttempts").collect())
    expect(attempt.response).toEqual({ kind: "options", indices: [2, 0] })
    expect(attempt.mistake).toBeUndefined()
    const stats = await s.t.run((ctx) => ctx.db.query("dojoItemStats").first())
    expect(stats?.optionCounts).toEqual([1, 0, 1, 0, 0])
  })

  test("an answered item stays on screen until advance, which moves once", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "676767", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const first = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: point,
    })
    if (first.kind !== "item") throw new Error("expected item")
    vi.setSystemTime(T0 + 3000)
    const result = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: first.item.itemId,
      responseType: "answer",
      response: correctResponse(first.item),
      correct: true,
      answerHash: first.item.answerHash,
    })

    // A re-serve (a reload, a reconnect, a re-render) keeps the answered item.
    vi.setSystemTime(T0 + 60_000)
    for (const kpArg of [undefined, point]) {
      const again = await as.mutation(api.dojo.student.practice.serveNext, {
        courseId: s.courseId,
        kpId: kpArg,
      })
      expect(again).toEqual(first)
    }
    const current = await as.query(api.dojo.student.practice.getCurrent, {
      courseId: s.courseId,
    })
    expect(current?.item).toEqual(first.item)
    expect(current?.answered).toMatchObject({
      responseType: "answer",
      correct: true,
      result: { attemptId: result.attemptId, passedNow: result.passedNow },
    })
    await expect(
      as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: first.item.itemId,
        responseType: "dont_know",
        answerHash: first.item.answerHash,
      })
    ).rejects.toThrow(/already answered/)

    // Only advance for this item moves on, and only once.
    const stale = await as.mutation(api.dojo.student.practice.advance, {
      courseId: s.courseId,
      servedAtMs: first.item.servedAtMs - 1,
      kpId: point,
    })
    expect(stale).toBeNull()
    const moved = await as.mutation(api.dojo.student.practice.advance, {
      courseId: s.courseId,
      servedAtMs: first.item.servedAtMs,
      kpId: point,
    })
    if (moved?.kind !== "item") throw new Error("expected item")
    expect(moved.item.servedAtMs).toBe(T0 + 60_000)
    const twice = await as.mutation(api.dojo.student.practice.advance, {
      courseId: s.courseId,
      servedAtMs: first.item.servedAtMs,
      kpId: point,
    })
    expect(twice).toBeNull()
    const after = await as.query(api.dojo.student.practice.getCurrent, {
      courseId: s.courseId,
    })
    expect(after).toEqual({ item: moved.item, answered: null })
    const rows = await s.t.run((ctx) => ctx.db.query("dojoServed").collect())
    expect(rows).toHaveLength(1)
  })

  test("changing focus replaces the answered item too", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "787878", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const upper = await kpId(s, "binom-upper")
    const a = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: point,
    })
    if (a.kind !== "item") throw new Error("expected item")
    vi.setSystemTime(T0 + 3000)
    await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: a.item.itemId,
      responseType: "dont_know",
      answerHash: a.item.answerHash,
    })
    const b = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: upper,
    })
    if (b.kind !== "item") throw new Error("expected item")
    expect(b.item.kpId).toBe(upper)
    const current = await as.query(api.dojo.student.practice.getCurrent, {
      courseId: s.courseId,
    })
    expect(current).toEqual({ item: b.item, answered: null })
  })

  test("changing focus replaces the unanswered item without an attempt", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const upper = await kpId(s, "binom-upper")
    const a = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: point,
    })
    vi.setSystemTime(T0 + 5000)
    const b = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: upper,
    })
    if (a.kind !== "item" || b.kind !== "item") throw new Error("expected items")
    expect(a.item.kpId).toBe(point)
    expect(b.item.kpId).toBe(upper)
    const rows = await s.t.run(async (ctx) => ({
      served: await ctx.db.query("dojoServed").collect(),
      attempts: await ctx.db.query("dojoAttempts").collect(),
    }))
    expect(rows.served).toHaveLength(1)
    expect(rows.attempts).toHaveLength(0)
  })

  test("a student practises a KP to passed, and state equals a full replay", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "888888", ["student"])
    const point = await kpId(s, "binom-point")
    const { result } = await practiseToPass(s, "student", point)
    expect(result.status).toBe("passed")
    expect(result.pPass).toBeGreaterThanOrEqual(0.8)

    const stored = await s.t.run(async (ctx) => {
      const state = await ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", point))
        .first()
      const card = await ctx.db
        .query("dojoCards")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", point))
        .first()
      const attempts = await ctx.db
        .query("dojoAttempts")
        .withIndex("by_uid_and_kpId_and_answeredAtMs", (q) =>
          q.eq("uid", "student").eq("kpId", point)
        )
        .collect()
      const items = await ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_status", (q) => q.eq("kpId", point))
        .collect()
      const kp = await ctx.db.get("dojoKps", point)
      const course = await ctx.db.get("dojoCourses", s.courseId)
      return { state, card, attempts, items, kp, course }
    })
    expect(stored.card).not.toBeNull()
    expect(stored.state!.posterior).toHaveLength(GRID_SIZE)
    expect(stored.state!.posterior.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 9)
    // Invariant 1: raw response and the graded key hash are kept.
    for (const a of stored.attempts) {
      expect(a.response).toBeDefined()
      expect(a.correct).toBe(true)
      expect(a.answerHash).toBeTruthy()
    }

    // Invariant 5: incremental == replay of the stored log.
    const events: ReplayEvent[] = stored.attempts.map((a, seq) => ({
      kind: "attempt",
      seq,
      atMs: a.answeredAtMs,
      itemId: a.itemId,
      mode: a.mode,
      responseType: a.responseType,
      correct: a.correct,
    }))
    const replayed = replayKp(
      events,
      stored.kp!,
      new Map(stored.items.map((i) => [i._id as string, toEngineItem(i)])),
      stored.course!.settings
    )
    expect(replayed.model.status).toBe(stored.state!.status)
    expect(replayed.model.nAttempts).toBe(stored.state!.nAttempts)
    replayed.model.posterior.forEach((p, i) =>
      expect(p).toBeCloseTo(stored.state!.posterior[i], 9)
    )
  })

  test("Continue interleaves: two items on a KP, then another open KP", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "888888", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    let clock = T0
    const answer = async (kpId?: Id<"dojoKps">) => {
      clock += 3000
      vi.setSystemTime(clock)
      const served = await next(as, { courseId: s.courseId, kpId })
      if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
      const result = await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: served.item.itemId,
        responseType: "answer",
        response: correctResponse(served.item),
        correct: true,
        answerHash: served.item.answerHash,
      })
      return { kpId: served.item.kpId, passedNow: result.passedNow }
    }
    // Pass the chain to binom-point; binom-upper and binom-interval then open together.
    for (const key of ["comb-formula", "binom-point"]) {
      const id = await kpId(s, key)
      for (let i = 0; i < 20 && !(await answer(id)).passedNow; i++);
    }
    const seq: string[] = []
    for (let i = 0; i < 6; i++) seq.push((await answer()).kpId)
    const upper = await kpId(s, "binom-upper")
    const interval = await kpId(s, "binom-interval")
    expect(new Set(seq)).toEqual(new Set([upper, interval]))
    // Runs of exactly two before switching.
    expect(seq[0]).toBe(seq[1])
    expect(seq[2]).toBe(seq[3])
    expect(seq[2]).not.toBe(seq[1])
    expect(seq[4]).not.toBe(seq[3])
  })

  test("Don't know and skip are recorded without a response", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "999999", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const serve = async (at: number) => {
      vi.setSystemTime(T0 + at)
      const r = await next(as, { courseId: s.courseId, kpId: point })
      if (r.kind !== "item") throw new Error("expected item")
      return r.item
    }
    const first = await serve(0)
    vi.setSystemTime(T0 + 3000)
    const skipped = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: first.itemId,
      responseType: "skip",
      answerHash: first.answerHash,
    })
    expect(skipped.nAttempts).toBe(0)

    const second = await serve(6000)
    vi.setSystemTime(T0 + 9000)
    const dk = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: second.itemId,
      responseType: "dont_know",
      answerHash: second.answerHash,
    })
    expect(dk.nAttempts).toBe(1)

    const rows = await s.t.run((ctx) => ctx.db.query("dojoAttempts").collect())
    expect(rows.map((r) => [r.responseType, r.response, r.correct])).toEqual([
      ["skip", undefined, undefined],
      ["dont_know", undefined, false],
    ])
  })

  test("submitting the wrong item, or with nothing served, is rejected", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "121212", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: point,
    })
    if (served.kind !== "item") throw new Error("expected item")
    const other = await s.t.run(async (ctx) => {
      const items = await ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_status", (q) => q.eq("kpId", point))
        .collect()
      return items.find((i) => i._id !== served.item.itemId)!
    })
    vi.setSystemTime(T0 + 3000)
    await expect(
      as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: other._id,
        responseType: "dont_know",
        answerHash: other.answerHash,
      })
    ).rejects.toThrow(/no longer current/)

    // A different student has nothing served at all.
    await classWith(s, "Period 4", "343434", ["intruder"], false)
    const intruder = s.t.withIdentity({ tokenIdentifier: "intruder" })
    await expect(
      intruder.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: served.item.itemId,
        responseType: "dont_know",
        answerHash: served.item.answerHash,
      })
    ).rejects.toThrow(/Course not found/)
  })

  test("submits are rate limited", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "565656", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    let limited = false
    for (let i = 0; i < 6 && !limited; i++) {
      // Same millisecond: no time passes between submits.
      const served = await next(as, { courseId: s.courseId, kpId: point })
      if (served.kind !== "item") throw new Error("expected item")
      try {
        await as.mutation(api.dojo.student.practice.submitAttempt, {
          courseId: s.courseId,
          itemId: served.item.itemId,
          responseType: "skip",
          answerHash: served.item.answerHash,
        })
      } catch (e) {
        limited = /Slow down|Too many/.test(String(e))
        if (!limited) throw e
      }
    }
    expect(limited).toBe(true)
  })
})

describe("reviews", () => {
  const DAY = 24 * 60 * 60 * 1000
  /** Past the FSRS due of a card built from five quick correct answers (~2–3 d). */
  const REVIEW_AT = 5 * DAY

  function wrongResponse(item: {
    format: "input" | "mcq"
    correctIndex?: number
    options?: unknown[]
  }) {
    return item.format === "mcq"
      ? { kind: "option" as const, index: (item.correctIndex! + 1) % item.options!.length }
      : { kind: "math" as const, value: [{ kind: "expression" as const, latex: "0" }] }
  }

  /** A student who passed `binom-point`, days later: the card is due. */
  async function dueStudent(s: Setup, student: string) {
    await classWith(s, "Period 3", "777777", [student])
    const point = await kpId(s, "binom-point")
    await practiseToPass(s, student, point)
    vi.setSystemTime(T0 + REVIEW_AT)
    return { as: s.t.withIdentity({ tokenIdentifier: student }), point }
  }

  test("a due card is served in review mode with the header data", async () => {
    const s = await setup()
    const { as, point } = await dueStudent(s, "student")
    const served = await next(as, { courseId: s.courseId })
    if (served.kind !== "item") throw new Error("Expected an item")
    expect(served.item.mode).toBe("review")
    expect(served.item.kpId).toBe(point)
    expect(served.item.review?.skipsLeft).toBe(2)

    const map = await as.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0 + REVIEW_AT,
    })
    // binom-point plus the prerequisites it credited (engine.md §4a).
    expect(map!.reviews.due).toBeGreaterThanOrEqual(1)
    expect(served.item.review?.left).toBe(map!.reviews.due)
    expect(map!.next.kind).toBe("review")
  })

  test("status counts fading topics for today and sizes the daily goal", async () => {
    const s = await setup()
    const { as } = await dueStudent(s, "student")
    const { today } = await as.query(api.dojo.student.status.getStatus, {
      nowMs: T0 + REVIEW_AT,
      dayEndMs: T0 + REVIEW_AT + DAY / 2,
    })
    expect(today.dueToday).toBeGreaterThanOrEqual(1)
    expect(today.suggestedGoalXp).toBeGreaterThanOrEqual(10)
    expect(today.suggestedGoalXp % 5).toBe(0)

    // Right after passing nothing is fading yet; the next due says when to come back.
    const soon = T0 + 120_000
    const fresh = await as.query(api.dojo.student.status.getStatus, {
      nowMs: soon,
      dayEndMs: soon + DAY / 4,
    })
    expect(fresh.today.dueToday).toBe(0)
    expect(fresh.today.nextDueMs).toBeGreaterThan(soon)
  })

  test("review_first serves an early review without touching the card", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const point = await kpId(s, "binom-point")
    await practiseToPass(s, "student", point)
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const cardDue = () =>
      s.t.run(async (ctx) =>
        (
          await ctx.db
            .query("dojoCards")
            .withIndex("by_uid_and_kpId", (q) =>
              q.eq("uid", "student").eq("kpId", point)
            )
            .unique()
        )?.dueMs
      )
    const before = await cardDue()
    expect(before).toBeGreaterThan(Date.now())
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: point,
      review: true,
    })
    if (served.kind !== "item") throw new Error("Expected an item")
    expect(served.item.mode).toBe("review")
    expect(await cardDue()).toBe(before)
  })

  test("a missed review gets a follow-up item; the second miss lapses the KP", async () => {
    const s = await setup()
    const { as, point } = await dueStudent(s, "student")
    const first = await next(as, { courseId: s.courseId })
    if (first.kind !== "item") throw new Error("Expected an item")
    vi.setSystemTime(T0 + REVIEW_AT + 3000)
    const miss1 = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: first.item.itemId,
      responseType: "answer",
      response: wrongResponse(first.item),
      correct: false,
      answerHash: first.item.answerHash,
    })
    expect(miss1.status).toBe("passed")
    expect(miss1.offer).toBeNull()

    // Right after the miss the card isn't due for FSRS, but a follow-up is owed.
    vi.setSystemTime(T0 + REVIEW_AT + 6000)
    const second = await next(as, { courseId: s.courseId })
    if (second.kind !== "item") throw new Error("Expected a follow-up item")
    expect(second.item.mode).toBe("review")
    expect(second.item.kpId).toBe(point)

    vi.setSystemTime(T0 + REVIEW_AT + 9000)
    const miss2 = await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: second.item.itemId,
      responseType: "answer",
      response: wrongResponse(second.item),
      correct: false,
      answerHash: second.item.answerHash,
    })
    expect(miss2.status).toBe("relearning")
    expect(miss2.offer).not.toBeNull()
  })

  test("passing a relearned KP again pays no second pass bonus", async () => {
    const s = await setup()
    const { as, point } = await dueStudent(s, "student")
    let at = T0 + REVIEW_AT
    // The lapse comes from the due review; after it, practise the KP directly.
    const answer = async (right: boolean, kpId?: Id<"dojoKps">) => {
      at += 3000
      vi.setSystemTime(at)
      const served = await next(as, { courseId: s.courseId, ...(kpId ? { kpId } : {}) })
      if (served.kind !== "item") throw new Error(`Expected an item, got ${served.kind}`)
      return await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: served.item.itemId,
        responseType: "answer",
        response: right ? correctResponse(served.item) : wrongResponse(served.item),
        correct: right,
        answerHash: served.item.answerHash,
      })
    }
    // Lapse it on purpose, then answer right until it passes again.
    await answer(false)
    expect((await answer(false)).status).toBe("relearning")
    for (let i = 0; i < 30; i++) {
      const result = await answer(true, point)
      // 1 XP for the right answer, and no second pass bonus.
      expect(result.xp).toBe(1)
      if (result.passedNow) return
    }
    throw new Error("Never passed again")
  })

  test("a review can be skipped twice, not three times", async () => {
    const s = await setup()
    const { as } = await dueStudent(s, "student")
    for (let i = 0; i < 2; i++) {
      vi.setSystemTime(T0 + REVIEW_AT + (i + 1) * 3000)
      const served = await next(as, { courseId: s.courseId })
      if (served.kind !== "item") throw new Error("Expected an item")
      expect(served.item.review?.skipsLeft).toBe(2 - i)
      await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: served.item.itemId,
        responseType: "skip",
        answerHash: served.item.answerHash,
      })
    }
    vi.setSystemTime(T0 + REVIEW_AT + 9000)
    const third = await next(as, { courseId: s.courseId })
    if (third.kind !== "item") throw new Error("Expected an item")
    expect(third.item.review?.skipsLeft).toBe(0)
    await expect(
      as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: third.item.itemId,
        responseType: "skip",
        answerHash: third.item.answerHash,
      })
    ).rejects.toThrow(/can't be skipped/)
  })

  test("exam readiness and the daily plan reach the map", async () => {
    const s = await setup()
    const classId = await classWith(s, "Period 3", "666666", ["student"])
    const topic = await s.t.run(async (ctx) =>
      (
        await ctx.db
          .query("dojoTopics")
          .withIndex("by_courseId_and_key", (q) =>
            q.eq("courseId", s.courseId).eq("key", "binomial")
          )
          .first()
      )!._id
    )
    await s.t.run(async (ctx) => {
      await ctx.db.insert("dojoExams", {
        classId,
        courseId: s.courseId,
        title: "Midterm",
        dateMs: T0 + 10 * DAY,
        topics: [{ topicId: topic, weight: 1 }],
        aggregation: "min",
      })
    })
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const map = await as.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0,
    })
    const [exam] = map!.exams
    expect(exam).toMatchObject({ title: "Midterm", daysLeft: 10, readiness: 0 })
    expect(exam.weakest).toHaveLength(3)
    expect(exam.minutesPerDay).toBeGreaterThan(0)
  })

  test("course exams reach public-only students and add to class exams", async () => {
    const s = await setup()
    const topicId = await s.t.run(async (ctx) =>
      (
        await ctx.db
          .query("dojoTopics")
          .withIndex("by_courseId_and_key", (q) =>
            q.eq("courseId", s.courseId).eq("key", "binomial")
          )
          .first()
      )!._id
    )
    const exam = { dateMs: T0 + 5 * DAY, topics: [{ topicId, weight: 1 }], aggregation: "min" as const }
    await s.asAdmin.mutation(api.dojo.studio.exams.createCourseExam, {
      courseId: s.courseId,
      title: "Final",
      ...exam,
    })
    await s.asAdmin.mutation(api.dojo.studio.courses.setPublic, {
      courseId: s.courseId,
      isPublic: true,
    })

    const asOutsider = s.t.withIdentity({ tokenIdentifier: "outsider" })
    const publicMap = await asOutsider.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0,
    })
    expect(publicMap!.exams.map((e) => e.title)).toEqual(["Final"])

    const classId = await classWith(s, "Period 3", "777777", ["student"])
    const asTeacher = s.t.withIdentity({ tokenIdentifier: "teacher" })
    await asTeacher.mutation(api.dojo.teacher.exams.createExam, {
      classId,
      courseId: s.courseId,
      title: "Quiz",
      ...exam,
    })
    const asStudent = s.t.withIdentity({ tokenIdentifier: "student" })
    const classMap = await asStudent.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0,
    })
    expect(classMap!.exams.map((e) => e.title).sort()).toEqual(["Final", "Quiz"])

    // Teachers see only their class's exams and can't touch the course's.
    const classExams = await asTeacher.query(api.dojo.teacher.exams.listExams, {
      classId,
      courseId: s.courseId,
    })
    expect(classExams.map((e) => e.title)).toEqual(["Quiz"])
    const { exams } = await s.asAdmin.query(api.dojo.studio.exams.listCourseExams, {
      courseId: s.courseId,
    })
    await expect(
      asTeacher.mutation(api.dojo.teacher.exams.deleteExam, { examId: exams[0].id })
    ).rejects.toThrow(/Exam not found/)
    await expect(
      asTeacher.mutation(api.dojo.studio.exams.deleteCourseExam, { examId: exams[0].id })
    ).rejects.toThrow()
  })
  test("status lists upcoming exams once, unsure without evidence", async () => {
    const s = await setup()
    const classId = await classWith(s, "Period 3", "888888", ["student"])
    const topicId = await s.t.run(async (ctx) =>
      (
        await ctx.db
          .query("dojoTopics")
          .withIndex("by_courseId_and_key", (q) =>
            q.eq("courseId", s.courseId).eq("key", "binomial")
          )
          .first()
      )!._id
    )
    await s.t.run(async (ctx) => {
      const exam = {
        courseId: s.courseId,
        title: "Midterm",
        dateMs: T0 + 10 * DAY,
        topics: [{ topicId, weight: 1 }],
        aggregation: "min" as const,
      }
      // The same exam set by the class and the course, plus a past one.
      await ctx.db.insert("dojoExams", { ...exam, classId })
      await ctx.db.insert("dojoExams", exam)
      await ctx.db.insert("dojoExams", { ...exam, title: "Old quiz", dateMs: T0 - DAY })
    })
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const { exams } = await as.query(api.dojo.student.status.getStatus, { nowMs: T0 })
    expect(exams).toHaveLength(1)
    expect(exams[0]).toMatchObject({
      courseSlug: "statistics",
      examTitle: "Midterm",
      daysLeft: 10,
      readiness: null,
    })
    // The quest's action: a KP from the exam's topic.
    const focusKp = await s.t.run(async (ctx) => ctx.db.get("dojoKps", exams[0].focus!.kpId))
    expect(focusKp?.topicId).toBe(topicId)
    expect(exams[0].focus!.title).toBe(focusKp?.title)

    const asOutsider = s.t.withIdentity({ tokenIdentifier: "outsider" })
    expect(
      (await asOutsider.query(api.dojo.student.status.getStatus, { nowMs: T0 })).exams
    ).toEqual([])
  })
})

describe("exam prep (engine.md §11a)", () => {
  const DAY = 24 * 60 * 60 * 1000

  /** Marks KPs passed at T0 with cards due long after the exam. */
  async function seedPassed(s: Setup, student: string, kpIds: Id<"dojoKps">[]) {
    await s.t.run(async (ctx) => {
      for (const kpId of kpIds) {
        for (const row of await ctx.db
          .query("dojoKpStates")
          .withIndex("by_uid_and_kpId", (q) => q.eq("uid", student).eq("kpId", kpId))
          .take(1)) {
          await ctx.db.delete("dojoKpStates", row._id)
        }
        for (const row of await ctx.db
          .query("dojoCards")
          .withIndex("by_uid_and_kpId", (q) => q.eq("uid", student).eq("kpId", kpId))
          .take(1)) {
          await ctx.db.delete("dojoCards", row._id)
        }
        await ctx.db.insert("dojoKpStates", {
          uid: student,
          courseId: s.courseId,
          kpId,
          status: "passed",
          posterior: Array<number>(GRID_SIZE).fill(1 / GRID_SIZE),
          nAttempts: 5,
          consecutiveDontKnow: 0,
          easyRemaining: 0,
          consecutiveReviewIncorrect: 0,
          lastAttemptMs: T0,
          passedAtMs: T0,
          replayVersion: 0,
        })
        await ctx.db.insert("dojoCards", {
          uid: student,
          courseId: s.courseId,
          kpId,
          dueMs: T0 + 90 * DAY,
          stability: 90,
          difficulty: 5,
          elapsedDays: 0,
          scheduledDays: 90,
          learningSteps: 0,
          reps: 3,
          lapses: 0,
          state: 2,
          lastReviewMs: T0,
        })
      }
    })
  }

  async function topicKps(s: Setup, key: string) {
    return await s.t.run(async (ctx) => {
      const topic = await ctx.db
        .query("dojoTopics")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId).eq("key", key))
        .first()
      const kps = await ctx.db
        .query("dojoKps")
        .withIndex("by_topicId_and_order", (q) => q.eq("topicId", topic!._id))
        .take(50)
      return { topicId: topic!._id, kpIds: kps.map((k) => k._id) }
    })
  }

  test("before other new topics, then Ready, then Keep practising", async () => {
    const s = await setup()
    const classId = await classWith(s, "Period 3", "555555", ["student"])
    const binomial = await topicKps(s, "binomial")
    const combinations = await topicKps(s, "combinations")
    // Mid-course: the exam's topic is passed, the other topic isn't started.
    await seedPassed(s, "student", binomial.kpIds)
    await s.t.run(async (ctx) => {
      await ctx.db.insert("dojoExams", {
        classId,
        courseId: s.courseId,
        title: "Midterm",
        dateMs: T0 + 20 * DAY,
        topics: [{ topicId: binomial.topicId, weight: 1 }],
        aggregation: "min",
      })
    })
    const as = s.t.withIdentity({ tokenIdentifier: "student" })

    const map = await as.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0 + 1000,
    })
    expect(map!.examPrep).toMatchObject({
      examTitle: "Midterm",
      done: 0,
      allPassed: true,
    })
    expect(map!.next.label).toMatch(/^Exam prep: /)

    // Prep until something else is served: every prep item is on the exam's
    // topic, served harder, and mixed (never the same KP twice in a row).
    let served = 0
    let lastKp: string | null = null
    let after: Awaited<ReturnType<typeof next>> | null = null
    for (let i = 0; i < 200; i++) {
      vi.setSystemTime(T0 + (i + 1) * 3000)
      const res = await next(as, { courseId: s.courseId })
      if (res.kind !== "item" || !res.item.examPrep) {
        after = res
        break
      }
      expect(binomial.kpIds).toContain(res.item.kpId)
      if (binomial.kpIds.length > 1) expect(res.item.kpId).not.toBe(lastKp)
      lastKp = res.item.kpId
      const row = await s.t.run(async (ctx) =>
        ctx.db
          .query("dojoServed")
          .withIndex("by_uid_and_courseId", (q) =>
            q.eq("uid", "student").eq("courseId", s.courseId)
          )
          .first()
      )
      expect(row?.targetP).toBe(0.65)
      const result = await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: res.item.itemId,
        responseType: "answer",
        response: correctResponse(res.item),
        correct: true,
        answerHash: res.item.answerHash,
      })
      expect(result.status).toBe("passed")
      expect(result.passedNow).toBe(false)
      served++
    }
    expect(served).toBeGreaterThan(0)
    // Prep done: now the topic outside the exam.
    if (after?.kind !== "item") throw new Error(`Expected an item, got ${after?.kind}`)
    expect(combinations.kpIds).toContain(after.item.kpId)
    expect(after.item.mode).toBe("practice")

    // Everything passed: Ready for the Midterm instead of a plain caught-up.
    await seedPassed(s, "student", combinations.kpIds)
    await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: after.item.itemId,
      responseType: "skip",
      answerHash: after.item.answerHash,
    })
    const ready = await next(as, { courseId: s.courseId })
    expect(ready).toMatchObject({
      kind: "caught_up",
      examReady: { title: "Midterm", examMs: T0 + 20 * DAY },
    })
    const status = await as.query(api.dojo.student.status.getStatus, {
      nowMs: Date.now(),
    })
    expect(status.exams[0].focus).toBeNull()
    expect(status.exams[0].prep?.done).toBe(status.exams[0].prep?.total)

    // Keep practising: more exam prep past the target.
    const more = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      extraPrep: true,
    })
    if (more.kind !== "item") throw new Error("Expected an item")
    expect(more.item.examPrep).toBe(true)
  })

  test("a passed focus in the exam's window is served as exam prep", async () => {
    const s = await setup()
    const classId = await classWith(s, "Period 3", "444444", ["student"])
    const binomial = await topicKps(s, "binomial")
    await seedPassed(s, "student", binomial.kpIds)
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const plain = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: binomial.kpIds[0],
    })
    if (plain.kind !== "item") throw new Error("Expected an item")
    expect(plain.item.examPrep).toBeUndefined()

    await s.t.run(async (ctx) => {
      await ctx.db.insert("dojoExams", {
        classId,
        courseId: s.courseId,
        title: "Midterm",
        dateMs: T0 + 20 * DAY,
        topics: [{ topicId: binomial.topicId, weight: 1 }],
        aggregation: "min",
      })
    })
    const prep = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: binomial.kpIds[1] ?? binomial.kpIds[0],
    })
    if (prep.kind !== "item") throw new Error("Expected an item")
    expect(prep.item.examPrep).toBe(true)
  })
})

describe("implicit credit (engine.md §4a)", () => {
  async function statusOf(s: Setup, uid: string, key: string) {
    const id = await kpId(s, key)
    return await s.t.run(async (ctx) => {
      const state = await ctx.db
        .query("dojoKpStates")
        .withIndex("by_uid_and_kpId", (q) => q.eq("uid", uid).eq("kpId", id))
        .first()
      return state ? { status: state.status, inferred: state.inferred === true } : null
    })
  }

  test("passing a KP passes what it builds on, as inferred", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "888888", ["student"])
    await practiseToPass(s, "student", await kpId(s, "binom-upper"))

    expect(await statusOf(s, "student", "binom-upper")).toEqual({ status: "passed", inferred: false })
    expect(await statusOf(s, "student", "binom-point")).toEqual({ status: "passed", inferred: true })
    expect(await statusOf(s, "student", "comb-formula")).toEqual({ status: "passed", inferred: true })
    // Not an ancestor: untouched.
    expect(await statusOf(s, "student", "binom-interval")).toBeNull()

    // Replayable: the override log reproduces the inferred pass.
    const overrides = await s.t.run(async (ctx) =>
      ctx.db
        .query("dojoOverrides")
        .withIndex("by_uid_and_kpId_and_atMs", (q) => q.eq("uid", "student"))
        .collect()
    )
    expect(overrides.map((o) => o.kind)).toEqual(["inferred_pass", "inferred_pass"])
  })

  test("a correct answer stands in for the due review of a KP below it", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "888888", ["student"])
    const comb = await kpId(s, "comb-formula")
    await practiseToPass(s, "student", comb)
    const cardOf = () =>
      s.t.run(async (ctx) =>
        ctx.db
          .query("dojoCards")
          .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", comb))
          .first()
      )
    const before = (await cardOf())!

    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    vi.setSystemTime(before.dueMs + 1000)
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId: await kpId(s, "binom-point"),
    })
    if (served.kind !== "item") throw new Error("Expected an item")
    await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.courseId,
      itemId: served.item.itemId,
      responseType: "answer",
      response: correctResponse(served.item),
      correct: true,
      answerHash: served.item.answerHash,
    })
    const after = (await cardOf())!
    expect(after.reps).toBe(before.reps + 1)
    expect(after.dueMs).toBeGreaterThan(before.dueMs + 1000)
  })

  test("a new student starts at the roots, with nothing credited", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "888888", ["student"])
    expect(await statusOf(s, "student", "binom-upper")).toBeNull()
  })
})

describe("daily goal", () => {
  const DAY_KEY = "2026-10-10"

  test("answers and passes add up on the student's day", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await practiseToPass(s, "student", await kpId(s, "binom-point"))

    const daily = await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })
    const attemptXp = await s.t.run(async (ctx) =>
      (await ctx.db.query("dojoAttempts").take(100)).reduce((sum, a) => sum + (a.xp ?? 0), 0)
    )
    expect(daily!.passes).toBe(1)
    expect(daily!.xp).toBe(attemptXp)
    expect(daily!.xp).toBeGreaterThanOrEqual(5)
    expect(daily!.courseXp[s.courseId]).toBe(daily!.xp)
    expect(daily!.goalXp).toBe(10)
    expect(daily!.goalLocked).toBe(false)
    expect(daily!.totalXp).toBe(daily!.xp)
  })

  test("the goal locks once a day, within bounds", async () => {
    const s = await setup()
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 99 })
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 10 })
    const daily = await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })
    expect(daily!.goalXp).toBe(40)
    expect(daily!.goalLocked).toBe(true)

    // A day far from the server's clock is ignored.
    await as.mutation(api.dojo.student.today.lockGoal, { day: "2026-12-25", goalXp: 20 })
    const far = await as.query(api.dojo.student.today.getDaily, { day: "2026-12-25" })
    expect(far!.goalLocked).toBe(false)
  })

  test("a finished quest pays its bonus once", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const quests = { dueToday: 1, exam: { courseId: s.courseId, minutesPerDay: 5 } }
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 10, quests })
    await practiseToPass(s, "student", await kpId(s, "binom-point"))
    // A repeat lock neither resets the quests nor pays again.
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 10, quests })

    const daily = await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })
    const attemptXp = await s.t.run(async (ctx) =>
      (await ctx.db.query("dojoAttempts").take(100)).reduce((sum, a) => sum + (a.xp ?? 0), 0)
    )
    expect(daily!.quests).toMatchObject({ freshReviews: 1, exam: { target: 5 }, paid: ["exam"] })
    expect(daily!.xp).toBe(attemptXp + QUEST_XP)
    expect(daily!.courseXp[s.courseId]).toBe(attemptXp)
    expect(daily!.totalXp).toBe(daily!.xp)
  })

  test("all-time XP counts a bonus paid on lock, and the backfill agrees", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await practiseToPass(s, "student", await kpId(s, "binom-point"))
    // Practice came first, so the exam quest pays when /dojo locks the day.
    const quests = { dueToday: 0, exam: { courseId: s.courseId, minutesPerDay: 5 } }
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 10, quests })

    const daily = await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })
    expect(daily!.quests).toMatchObject({ paid: ["exam"] })
    expect(daily!.totalXp).toBe(daily!.xp)

    await s.t.run(async (ctx) => {
      const row = (await ctx.db.query("dojoStudentSettings").take(1))[0]
      await ctx.db.patch("dojoStudentSettings", row._id, { totalXp: undefined })
    })
    await s.t.mutation(internal.migrations.totalXp, {})
    const after = await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })
    expect(after!.totalXp).toBe(daily!.xp)
  })

  test("a goal the student sets holds every day until they pick Auto", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "777777", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await as.mutation(api.dojo.student.today.setDailyGoal, {
      day: "2026-10-09",
      goalXp: 25,
      suggestedGoalXp: 15,
    })
    const yesterday = await as.query(api.dojo.student.today.getDaily, { day: "2026-10-09" })
    expect(yesterday).toMatchObject({ goalXp: 25, goalLocked: true, savedGoalXp: 25 })

    // A new day's first answer and lockGoal both keep the saved goal.
    await practiseToPass(s, "student", await kpId(s, "binom-point"))
    await as.mutation(api.dojo.student.today.lockGoal, { day: DAY_KEY, goalXp: 10 })
    expect(await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })).toMatchObject({
      goalXp: 25,
      goalLocked: true,
    })
    await as.mutation(api.dojo.student.today.lockGoal, { day: "2026-10-11", goalXp: 10 })
    expect(
      (await as.query(api.dojo.student.today.getDaily, { day: "2026-10-11" }))!.goalXp
    ).toBe(25)

    // Out-of-range goals clamp; Auto takes today's suggestion.
    await as.mutation(api.dojo.student.today.setDailyGoal, {
      day: DAY_KEY,
      goalXp: 5000,
      suggestedGoalXp: 15,
    })
    expect((await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY }))!.goalXp).toBe(500)
    await as.mutation(api.dojo.student.today.setDailyGoal, {
      day: DAY_KEY,
      goalXp: null,
      suggestedGoalXp: 15,
    })
    expect(await as.query(api.dojo.student.today.getDaily, { day: DAY_KEY })).toMatchObject({
      goalXp: 15,
      savedGoalXp: null,
    })
  })
})

describe("focus groups (student-experience.md §2)", () => {
  async function withGroups(s: Setup) {
    await s.asAdmin.mutation(api.dojo.studio.focusGroups.saveGroups, {
      courseId: s.courseId,
      groups: [
        { title: "Chapter 1: Counting", topicKeys: ["combinations"] },
        { title: "Chapter 2: Binomial", topicKeys: ["binomial"] },
      ],
    })
    await s.asAdmin.mutation(api.dojo.studio.focusGroups.setEnabled, {
      courseId: s.courseId,
      enabled: true,
    })
  }

  test("off until enabled; a picked group drops the unanswered item and persists", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "131313", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const map = () =>
      as.query(api.dojo.student.course.getCourse, { slug: "statistics", nowMs: T0 })

    expect((await map())!.focus).toBeNull()
    await expect(
      as.mutation(api.dojo.student.focus.setFocus, { courseId: s.courseId, groupKey: "x" })
    ).rejects.toThrow("That focus isn't available.")

    await withGroups(s)
    const focus = (await map())!.focus!
    expect(focus.current).toBeNull()
    expect(focus.groups).toEqual([
      { key: "chapter-1-counting", title: "Chapter 1: Counting", passed: 0, total: 1 },
      { key: "chapter-2-binomial", title: "Chapter 2: Binomial", passed: 0, total: 4 },
    ])

    // Binomial builds on the formula (Chapter 1), which the student hasn't
    // touched: it's assumed known, so the chapter opens at once.
    const point = await kpId(s, "binom-point")
    await as.mutation(api.dojo.student.practice.serveNext, { courseId: s.courseId, kpId: point })
    await as.mutation(api.dojo.student.focus.setFocus, {
      courseId: s.courseId,
      groupKey: "chapter-2-binomial",
    })
    expect(await as.query(api.dojo.student.practice.getCurrent, { courseId: s.courseId })).toBeNull()
    const served = await next(as, { courseId: s.courseId })
    if (served.kind !== "item") throw new Error("expected an item")
    expect(served.item.kpId).toBe(point)
    expect((await map())!.focus!.current).toBe("chapter-2-binomial")

    await as.mutation(api.dojo.student.focus.setFocus, { courseId: s.courseId, groupKey: null })
    expect((await map())!.focus!.current).toBeNull()
  })

  test("a passed group ends with focus_done until the student picks again", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "141414", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await withGroups(s)
    await as.mutation(api.dojo.student.focus.setFocus, {
      courseId: s.courseId,
      groupKey: "chapter-1-counting",
    })
    await practiseToPass(s, "student", await kpId(s, "comb-formula"))
    expect(await next(as, { courseId: s.courseId })).toEqual({
      kind: "focus_done",
      groupKey: "chapter-1-counting",
      title: "Chapter 1: Counting",
    })
    // Back to Auto: practice goes on.
    await as.mutation(api.dojo.student.focus.setFocus, { courseId: s.courseId, groupKey: null })
    const served = await next(as, { courseId: s.courseId })
    expect(served.kind).toBe("item")
  })

  describe("I'm not ready", () => {
    async function focused(s: Setup) {
      await classWith(s, "Period 3", "161616", ["student"])
      await withGroups(s)
      const as = s.t.withIdentity({ tokenIdentifier: "student" })
      await as.mutation(api.dojo.student.focus.setFocus, {
        courseId: s.courseId,
        groupKey: "chapter-2-binomial",
      })
      return as
    }

    async function answerCurrent(
      s: Setup,
      as: ReturnType<Setup["t"]["withIdentity"]>,
      correct: boolean
    ) {
      const current = await as.query(api.dojo.student.practice.getCurrent, {
        courseId: s.courseId,
      })
      const item = current!.item
      return await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: item.itemId,
        ...(correct
          ? { responseType: "answer" as const, response: correctResponse(item), correct: true }
          : { responseType: "dont_know" as const }),
        answerHash: item.answerHash,
      })
    }

    test("asks a foundation question on the direct prerequisite", async () => {
      const s = await setup()
      const as = await focused(s)
      const point = await kpId(s, "binom-point")
      const formula = await kpId(s, "comb-formula")
      expect(
        await as.mutation(api.dojo.student.practice.notReady, { courseId: s.courseId, kpId: point })
      ).toEqual({ kind: "probe", kpId: formula, thenKpId: point })
      const current = await as.query(api.dojo.student.practice.getCurrent, {
        courseId: s.courseId,
      })
      expect(current!.item).toMatchObject({ kpId: formula, probe: { forKpId: point } })
    })

    test("a miss sends the student to the prerequisite's lesson", async () => {
      const s = await setup()
      const as = await focused(s)
      const point = await kpId(s, "binom-point")
      const formula = await kpId(s, "comb-formula")
      await as.mutation(api.dojo.student.practice.notReady, { courseId: s.courseId, kpId: point })
      const result = await answerCurrent(s, as, false)
      expect(result.offer).toMatchObject({ kind: "lesson", kpId: formula })
      // The gap now blocks the chapter: practice goes to the formula.
      const formulaState = await s.t.run(async (ctx) =>
        ctx.db
          .query("dojoKpStates")
          .withIndex("by_uid_and_kpId", (q) => q.eq("uid", "student").eq("kpId", formula))
          .first()
      )
      expect(formulaState?.status).toBe("needs_lesson")
    })

    test("a right answer goes back to the topic's own lesson", async () => {
      const s = await setup()
      const as = await focused(s)
      const point = await kpId(s, "binom-point")
      await as.mutation(api.dojo.student.practice.notReady, { courseId: s.courseId, kpId: point })
      const result = await answerCurrent(s, as, true)
      expect(result.offer).toMatchObject({ kind: "lesson", kpId: point, reason: "not_ready" })
    })

    test("nothing below: ready, with no offer or flag written", async () => {
      const s = await setup()
      const as = await focused(s)
      const formula = await kpId(s, "comb-formula")
      expect(
        await as.mutation(api.dojo.student.practice.notReady, {
          courseId: s.courseId,
          kpId: formula,
        })
      ).toEqual({ kind: "ready" })
      const rows = await s.t.run(async (ctx) => ctx.db.query("dojoLessonProgress").collect())
      expect(rows).toEqual([])
    })
  })

  test("a deleted group or turning groups off falls back to Auto", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "151515", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await withGroups(s)
    await as.mutation(api.dojo.student.focus.setFocus, {
      courseId: s.courseId,
      groupKey: "chapter-2-binomial",
    })
    await s.asAdmin.mutation(api.dojo.studio.focusGroups.setEnabled, {
      courseId: s.courseId,
      enabled: false,
    })
    const map = await as.query(api.dojo.student.course.getCourse, {
      slug: "statistics",
      nowMs: T0,
    })
    expect(map!.focus).toBeNull()
    expect((await next(as, { courseId: s.courseId })).kind).toBe("item")
  })
})

describe("focus groups in Studio", () => {
  test("validation, stable keys on rename, and the skill's setter", async () => {
    const s = await setup()
    const save = (groups: { key?: string; title: string; topicKeys: string[] }[]) =>
      s.asAdmin.mutation(api.dojo.studio.focusGroups.saveGroups, {
        courseId: s.courseId,
        groups,
      })
    await expect(save([{ title: "Ch 1", topicKeys: ["nope"] }])).rejects.toThrow(
      'there\'s no topic "nope"'
    )
    await expect(save([{ title: " ", topicKeys: ["binomial"] }])).rejects.toThrow("title")

    await save([
      { title: "Ch 1", topicKeys: ["combinations"] },
      { title: "Ch 1", topicKeys: ["binomial"] },
    ])
    let got = await s.asAdmin.query(api.dojo.studio.focusGroups.get, { courseId: s.courseId })
    expect(got.groups.map((g) => g.key)).toEqual(["ch-1", "ch-1-2"])
    expect(got.enabled).toBe(false)

    // Renamed and reordered, each keeps its key.
    await save([
      { key: "ch-1-2", title: "Lecture 2", topicKeys: ["binomial"] },
      { key: "ch-1", title: "Lecture 1", topicKeys: ["combinations"] },
    ])
    got = await s.asAdmin.query(api.dojo.studio.focusGroups.get, { courseId: s.courseId })
    expect(got.groups.map((g) => [g.key, g.title])).toEqual([
      ["ch-1-2", "Lecture 2"],
      ["ch-1", "Lecture 1"],
    ])

    // The skill matches by title, so "Lecture 1" keeps its key.
    const saved = await s.t.mutation(internal.dojo.studio.focusGroups.setFromSkill, {
      slug: "statistics",
      enabled: true,
      groups: [
        { title: "Lecture 1", topics: ["combinations", "binomial"] },
        { title: "Review", topics: ["binomial"] },
      ],
    })
    expect(saved).toEqual({
      enabled: true,
      groups: [
        { key: "ch-1", title: "Lecture 1", topicKeys: ["combinations", "binomial"] },
        { key: "review", title: "Review", topicKeys: ["binomial"] },
      ],
    })

    // Students can't edit groups.
    await expect(
      s.t.withIdentity({ tokenIdentifier: "student" }).mutation(
        api.dojo.studio.focusGroups.saveGroups,
        { courseId: s.courseId, groups: [] }
      )
    ).rejects.toThrow()
  })
})

describe("active item counts", () => {
  /** Counts from the rows next to counts from the items, for every KP. */
  async function bothCounts(s: Setup, disabledItemIds: string[] = []) {
    return await s.t.run(async (ctx) => {
      const view = { contentCourseIds: [s.courseId], disabledItemIds: new Set(disabledItemIds) }
      const kps = await ctx.db
        .query("dojoKps")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId))
        .take(100)
      const ids = kps.map((k) => k._id)
      const fromRows = await loadActiveItemCounts(ctx, ids, view)
      const fromItems = new Map<string, number>()
      for (const id of ids) fromItems.set(id, (await loadActiveItems(ctx, id, view)).length)
      return { fromRows: Object.fromEntries(fromRows), fromItems: Object.fromEntries(fromItems) }
    })
  }

  async function firstItem(s: Setup, kp: Id<"dojoKps">) {
    return await s.t.run(async (ctx) =>
      (await ctx.db
        .query("dojoItems")
        .withIndex("by_kpId_and_status", (q) => q.eq("kpId", kp).eq("status", "active"))
        .first())!
    )
  }

  test("publish, pause, unpause, retire and disabling keep counts equal to the items", async () => {
    const s = await setup()
    let counts = await bothCounts(s)
    expect(counts.fromRows).toEqual(counts.fromItems)
    expect(Object.values(counts.fromRows).some((n) => n > 0)).toBe(true)

    const kp = await kpId(s, "binom-point")
    const item = await firstItem(s, kp)
    const before = counts.fromRows[kp]

    await s.asAdmin.mutation(api.dojo.studio.reports.setItemStatus, {
      itemId: item._id,
      status: "paused",
    })
    counts = await bothCounts(s)
    expect(counts.fromRows[kp]).toBe(before - 1)
    expect(counts.fromRows).toEqual(counts.fromItems)

    await s.asAdmin.mutation(api.dojo.studio.reports.setItemStatus, {
      itemId: item._id,
      status: "active",
    })
    expect((await bothCounts(s)).fromRows[kp]).toBe(before)

    const other = await firstItem(s, kp)
    counts = await bothCounts(s, [other._id])
    expect(counts.fromRows[kp]).toBe(before - 1)
    expect(counts.fromRows).toEqual(counts.fromItems)

    await s.t.mutation(internal.dojo.studio.publish.retireItems, {
      courseId: s.courseId,
      keys: [other.key],
    })
    counts = await bothCounts(s)
    expect(counts.fromRows[kp]).toBe(before - 1)
    expect(counts.fromRows).toEqual(counts.fromItems)
  })

  test("without rows a KP falls back to its items; the backfill writes them", async () => {
    const s = await setup()
    const expected = (await bothCounts(s)).fromItems
    await s.t.run(async (ctx) => {
      for (const row of await ctx.db.query("dojoKpItemCounts").take(1000)) {
        await ctx.db.delete("dojoKpItemCounts", row._id)
      }
    })
    expect((await bothCounts(s)).fromRows).toEqual(expected)

    await s.t.mutation(internal.migrations.kpItemCounts, {})
    await s.t.finishAllScheduledFunctions(vi.runAllTimers)
    const rows = await s.t.run(async (ctx) => await ctx.db.query("dojoKpItemCounts").take(1000))
    expect(rows.length).toBeGreaterThanOrEqual(Object.keys(expected).length)
    expect((await bothCounts(s)).fromRows).toEqual(expected)
  })
})
