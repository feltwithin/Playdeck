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
import { GRID_SIZE } from "./engine/grid"
import { toEngineItem } from "./lib/courseModel"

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
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.courseId,
      kpId,
    })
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

  test("Don't know and skip are recorded without a response", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "999999", ["student"])
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const point = await kpId(s, "binom-point")
    const serve = async (at: number) => {
      vi.setSystemTime(T0 + at)
      const r = await as.mutation(api.dojo.student.practice.serveNext, {
        courseId: s.courseId,
        kpId: point,
      })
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
      const served = await as.mutation(api.dojo.student.practice.serveNext, {
        courseId: s.courseId,
        kpId: point,
      })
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

describe("publish guard", () => {
  test("a changed answer key is blocked once students have attempted the item", async () => {
    const s = await setup()
    await classWith(s, "Period 3", "787878", ["student"])
    const point = await kpId(s, "binom-point")
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    // Attempt every item of the KP so the changed one is certainly attempted.
    for (let i = 0; i < 12; i++) {
      vi.setSystemTime(T0 + (i + 1) * 3000)
      const served = await as.mutation(api.dojo.student.practice.serveNext, {
        courseId: s.courseId,
        kpId: point,
      })
      if (served.kind !== "item") break
      await as.mutation(api.dojo.student.practice.submitAttempt, {
        courseId: s.courseId,
        itemId: served.item.itemId,
        responseType: "dont_know",
        answerHash: served.item.answerHash,
      })
    }
    const attempted = await s.t.run(async (ctx) => {
      const rows = await ctx.db.query("dojoAttempts").collect()
      const item = await ctx.db.get("dojoItems", rows[0].itemId)
      return item!.key
    })

    // Change that item's answer key in the source.
    const source = await s.asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId: s.courseId,
      topicKey: "binomial",
    })
    const lines = source!.markdown.split("\n")
    const at = lines.findIndex((l) => l.startsWith(`:: id=${attempted} `))
    const answerLine = lines.findIndex((l, i) => i > at && l.startsWith("**Answer:**"))
    const correctLine = lines.findIndex((l, i) => i > at && l.startsWith("**Correct:**"))
    const idx = [answerLine, correctLine].filter((n) => n > at).sort((a, b) => a - b)[0]
    expect(idx).toBeGreaterThan(at)
    lines[idx] = lines[idx].startsWith("**Answer:**")
      ? "**Answer:** \\frac{99}{100}"
      : lines[idx].includes("1")
        ? "**Correct:** 2"
        : "**Correct:** 1"
    await s.asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: source!._id,
      markdown: lines.join("\n"),
    })

    const preview = await s.asAdmin.action(api.dojo.studio.publish.previewPublish, {
      courseId: s.courseId,
    })
    expect(preview.blockedAnswerKeys).toEqual([attempted])
    await expect(
      s.asAdmin.action(api.dojo.studio.publish.publish, {
        courseId: s.courseId,
        expectedSourceHashes: preview.sourceHashes,
      })
    ).rejects.toThrow(/already attempted/)
  })
})
