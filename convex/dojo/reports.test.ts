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
  // Public, so any student can reach it; classes are added per test.
  await asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId, isPublic: true })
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

/** Student answers one item wrongly; returns the item and the attempt. */
async function answerOne(s: Setup, student: string, atMs: number) {
  const as = s.t.withIdentity({ tokenIdentifier: student })
  vi.setSystemTime(atMs)
  // Questions before lessons (Learn First would open with a lesson card).
  await as.mutation(api.dojo.student.focus.setLearnFirst, { on: false })
  const served = await as.mutation(api.dojo.student.practice.serveNext, {
    courseId: s.courseId,
  })
  if (served.kind !== "item") throw new Error("Expected an item")
  const { item } = served
  await as.mutation(api.dojo.student.practice.submitAttempt, {
    courseId: s.courseId,
    itemId: item.itemId,
    responseType: "answer",
    response:
      item.format === "mcq"
        ? { kind: "option", index: (item.correctIndex! + 1) % item.options!.length }
        : { kind: "math", value: [{ kind: "expression", latex: "0" }] },
    correct: false,
    answerHash: item.answerHash,
  })
  const attempt = await s.t.run(async (ctx) =>
    (
      await ctx.db
        .query("dojoAttempts")
        .withIndex("by_itemId", (q) => q.eq("itemId", item.itemId))
        .collect()
    ).find((a) => a.uid === student)!
  )
  return { as, itemId: item.itemId, attemptId: attempt._id }
}

describe("fileReport", () => {
  test("marks the attempt disputed and leaves the model alone", async () => {
    const s = await setup()
    const { as, itemId, attemptId } = await answerOne(s, "alice", T0 + 1000)
    const before = await s.t.run((ctx) => ctx.db.query("dojoKpStates").collect())

    await as.mutation(api.dojo.student.reports.fileReport, {
      courseId: s.courseId,
      target: { kind: "item", itemId, attemptId },
      category: "wrong_answer_key",
      message: "I think 0.6723 is right.",
    })
    const { attempt, after } = await s.t.run(async (ctx) => ({
      attempt: await ctx.db.get("dojoAttempts", attemptId),
      after: await ctx.db.query("dojoKpStates").collect(),
    }))
    expect(attempt!.disputed).toBe(true)
    expect(attempt!.correct).toBe(false)
    expect(after).toEqual(before)

    const mine = await as.query(api.dojo.student.reports.listMyReports, {})
    expect(mine.reports).toHaveLength(1)
    expect(mine.reports[0]).toMatchObject({ status: "open", category: "wrong_answer_key" })

    // One open report per student per target.
    await expect(
      as.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId },
        category: "typo",
        message: "",
      })
    ).rejects.toThrow(/already reported/)
  })

  test("refuses someone else's attempt, a foreign target and an empty Other", async () => {
    const s = await setup()
    const alice = await answerOne(s, "alice", T0 + 1000)
    const bob = s.t.withIdentity({ tokenIdentifier: "bob" })
    await expect(
      bob.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId: alice.itemId, attemptId: alice.attemptId },
        category: "wrong_answer_key",
        message: "",
      })
    ).rejects.toThrow(/isn't yours/)
    await expect(
      bob.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId: alice.itemId },
        category: "other",
        message: "  ",
      })
    ).rejects.toThrow(/what's wrong/)
    // Anonymous callers and students without access.
    await expect(
      s.t.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId: alice.itemId },
        category: "typo",
        message: "",
      })
    ).rejects.toThrow(/Not authenticated/)
    await s.asAdmin.mutation(api.dojo.studio.courses.setPublic, {
      courseId: s.courseId,
      isPublic: false,
    })
    await expect(
      bob.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId: alice.itemId },
        category: "typo",
        message: "",
      })
    ).rejects.toThrow(/Course not found/)
  })
})

describe("auto-pause", () => {
  async function reportKey(s: Setup, student: string, itemId: Id<"dojoItems">) {
    const as = s.t.withIdentity({ tokenIdentifier: student })
    return await as.mutation(api.dojo.student.reports.fileReport, {
      courseId: s.courseId,
      target: { kind: "item", itemId },
      category: "wrong_answer_key",
      message: "",
    })
  }

  test("three different students pause the item", async () => {
    const s = await setup()
    const a = await answerOne(s, "a", T0 + 1000)
    expect((await reportKey(s, "a", a.itemId)).autoPaused).toBe(false)
    expect((await reportKey(s, "b", a.itemId)).autoPaused).toBe(false)
    expect((await reportKey(s, "c", a.itemId)).autoPaused).toBe(true)
    const item = await s.t.run((ctx) => ctx.db.get("dojoItems", a.itemId))
    expect(item).toMatchObject({ status: "paused", pausedReason: "reports" })
    const audit = await s.t.run((ctx) => ctx.db.query("dojoAuditLog").collect())
    expect(audit.map((r) => r.action)).toContain("item.pause")

    // A paused item is not served again.
    const served = await next(s.t.withIdentity({ tokenIdentifier: "a" }), {
      courseId: s.courseId,
    })
    if (served.kind === "item") expect(served.item.itemId).not.toBe(a.itemId)
  })

  test("one student reporting different things doesn't count three times", async () => {
    const s = await setup()
    const a = await answerOne(s, "a", T0 + 1000)
    await reportKey(s, "a", a.itemId)
    await s.t.run(async (ctx) => {
      // Two more open reports from the same student on the same item.
      for (const m of ["x", "y"]) {
        await ctx.db.insert("dojoReports", {
          uid: "a",
          courseId: s.courseId,
          target: { kind: "item", itemId: a.itemId },
          itemId: a.itemId,
          category: "wrong_answer_key",
          message: m,
          publishedVersion: 1,
          status: "open",
          createdAtMs: T0,
          studentSeenResolution: true,
        })
      }
    })
    expect((await reportKey(s, "b", a.itemId)).autoPaused).toBe(false)
    const item = await s.t.run((ctx) => ctx.db.get("dojoItems", a.itemId))
    expect(item!.status).toBe("active")
  })
})

describe("report queue", () => {
  test("only admins resolve; the student then sees the resolution", async () => {
    const s = await setup()
    const a = await answerOne(s, "a", T0 + 1000)
    await a.as.mutation(api.dojo.student.reports.fileReport, {
      courseId: s.courseId,
      target: { kind: "item", itemId: a.itemId },
      category: "unclear",
      message: "What does k mean?",
    })

    await expect(
      a.as.query(api.dojo.studio.reports.listReportGroups, {
        courseId: s.courseId,
        status: "open",
      })
    ).rejects.toThrow(/Only Dojo admins/)

    const groups = await s.asAdmin.query(api.dojo.studio.reports.listReportGroups, {
      courseId: s.courseId,
      status: "open",
    })
    expect(groups).toHaveLength(1)
    expect(groups[0].count).toBe(1)
    const reportId = groups[0].reports[0].id as Id<"dojoReports">

    await expect(
      a.as.mutation(api.dojo.studio.reports.resolveReports, {
        courseId: s.courseId,
        reportIds: [reportId],
        resolution: "accepted",
      })
    ).rejects.toThrow(/Only Dojo admins/)
    await expect(
      s.asAdmin.mutation(api.dojo.studio.reports.resolveReports, {
        courseId: s.courseId,
        reportIds: [reportId],
        resolution: "rejected",
      })
    ).rejects.toThrow(/Say why/)
    await s.asAdmin.mutation(api.dojo.studio.reports.resolveReports, {
      courseId: s.courseId,
      reportIds: [reportId],
      resolution: "accepted",
      note: "Good catch, rewording.",
    })

    expect(
      await a.as.query(api.dojo.student.reports.unseenCount, {})
    ).toBe(1)
    const mine = await a.as.query(api.dojo.student.reports.listMyReports, {})
    expect(mine.reports[0]).toMatchObject({
      status: "accepted",
      adminNote: "Good catch, rewording.",
      unseen: true,
      fixed: false,
    })
    await a.as.mutation(api.dojo.student.reports.markAllSeen, {})
    expect(await a.as.query(api.dojo.student.reports.unseenCount, {})).toBe(0)
  })

  test("an accepted report is closed by the publish that changes its item", async () => {
    const s = await setup()
    const a = await answerOne(s, "a", T0 + 1000)
    await a.as.mutation(api.dojo.student.reports.fileReport, {
      courseId: s.courseId,
      target: { kind: "item", itemId: a.itemId },
      category: "typo",
      message: "",
    })
    const [group] = await s.asAdmin.query(api.dojo.studio.reports.listReportGroups, {
      courseId: s.courseId,
      status: "open",
    })
    await s.asAdmin.mutation(api.dojo.studio.reports.resolveReports, {
      courseId: s.courseId,
      reportIds: [group.reports[0].id as Id<"dojoReports">],
      resolution: "accepted",
    })

    // Edit that item's prompt (not its key) and publish.
    const item = await s.t.run((ctx) => ctx.db.get("dojoItems", a.itemId))
    const marker = `:: id=${item!.key} `
    let edited = false
    for (const topicKey of ["binomial", "combinations"]) {
      const source = await s.asAdmin.query(api.dojo.studio.content.getTopicSource, {
        courseId: s.courseId,
        topicKey,
      })
      const markdown = source!.markdown
      const at = markdown.indexOf(marker)
      if (at === -1) continue
      // The prompt is the "? " line after the item header.
      const promptAt = markdown.indexOf("\n? ", at) + 3
      expect(promptAt).toBeGreaterThan(2)
      await s.asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
        sourceId: source!._id,
        markdown:
          markdown.slice(0, promptAt) +
          "(Reworded for clarity.) " +
          markdown.slice(promptAt),
      })
      edited = true
    }
    expect(edited).toBe(true)
    const preview = await s.asAdmin.action(api.dojo.studio.publish.previewPublish, {
      courseId: s.courseId,
    })
    await s.asAdmin.action(api.dojo.studio.publish.publish, {
      courseId: s.courseId,
      expectedSourceHashes: preview.sourceHashes,
    })
    const mine = await a.as.query(api.dojo.student.reports.listMyReports, {})
    expect(mine.reports[0]).toMatchObject({ status: "accepted", fixed: true })
  })

  test("setItemStatus is admin-only and logged", async () => {
    const s = await setup()
    const a = await answerOne(s, "a", T0 + 1000)
    await expect(
      a.as.mutation(api.dojo.studio.reports.setItemStatus, {
        itemId: a.itemId,
        status: "paused",
      })
    ).rejects.toThrow(/Only Dojo admins/)
    await s.asAdmin.mutation(api.dojo.studio.reports.setItemStatus, {
      itemId: a.itemId,
      status: "paused",
    })
    await s.asAdmin.mutation(api.dojo.studio.reports.setItemStatus, {
      itemId: a.itemId,
      status: "active",
    })
    const item = await s.t.run((ctx) => ctx.db.get("dojoItems", a.itemId))
    expect(item).toMatchObject({ status: "active" })
    const audit = await s.t.run((ctx) => ctx.db.query("dojoAuditLog").collect())
    expect(audit.map((r) => r.action)).toEqual(["item.pause", "item.unpause"])
  })
})

describe("teacher reports", () => {
  async function twoClasses(s: Setup) {
    const mk = async (owner: string, code: string, students: string[]) =>
      await s.t.run(async (ctx) => {
        const id = await ctx.db.insert("classes", {
          ownerId: owner,
          name: `Class ${code}`,
          joinCode: code,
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
    const a = await mk("teacherA", "111111", ["alice"])
    const b = await mk("teacherB", "222222", ["bob"])
    await s.asAdmin.mutation(api.dojo.studio.classLinks.linkClass, {
      courseId: s.courseId,
      joinCode: "111111",
    })
    await s.asAdmin.mutation(api.dojo.studio.classLinks.linkClass, {
      courseId: s.courseId,
      joinCode: "222222",
    })
    return { a, b }
  }

  test("a teacher sees only their class's reports, and can't act on another's", async () => {
    const s = await setup()
    const { a, b } = await twoClasses(s)
    const alice = await answerOne(s, "alice", T0 + 1000)
    const bob = await answerOne(s, "bob", T0 + 20_000)
    for (const who of [alice, bob]) {
      await who.as.mutation(api.dojo.student.reports.fileReport, {
        courseId: s.courseId,
        target: { kind: "item", itemId: who.itemId },
        category: "typo",
        message: "",
      })
    }
    const asA = s.t.withIdentity({ tokenIdentifier: "teacherA" })
    const reports = await asA.query(api.dojo.teacher.reports.listClassReports, {
      classId: a,
      courseId: s.courseId,
    })
    expect(reports.map((r) => r.studentName)).toEqual(["alice"])
    await expect(
      asA.query(api.dojo.teacher.reports.listClassReports, {
        classId: b,
        courseId: s.courseId,
      })
    ).rejects.toThrow(/Class not found/)
    await expect(
      s.t
        .withIdentity({ tokenIdentifier: "alice" })
        .query(api.dojo.teacher.reports.listClassReports, {
          classId: a,
          courseId: s.courseId,
        })
    ).rejects.toThrow(/Class not found/)
  })

  test("tellAdmin files one kp report with the counts, once", async () => {
    const s = await setup()
    const { a, b } = await twoClasses(s)
    const kpId = await s.t.run(async (ctx) =>
      (
        await ctx.db
          .query("dojoKps")
          .withIndex("by_courseId_and_key", (q) =>
            q.eq("courseId", s.courseId).eq("key", "binom-point")
          )
          .first()
      )!._id
    )
    await s.t.run(async (ctx) => {
      await ctx.db.insert("dojoFlags", {
        uid: "alice",
        courseId: s.courseId,
        kpId,
        reason: "stuck_after_lesson",
        status: "open",
        createdAtMs: T0,
        lastTriggerMs: T0,
        triggerCount: 2,
      })
    })
    const asA = s.t.withIdentity({ tokenIdentifier: "teacherA" })
    await asA.mutation(api.dojo.teacher.reports.tellAdmin, {
      classId: a,
      courseId: s.courseId,
      kpId,
      note: "Maybe the lesson skips a step.",
    })
    await expect(
      asA.mutation(api.dojo.teacher.reports.tellAdmin, {
        classId: a,
        courseId: s.courseId,
        kpId,
      })
    ).rejects.toThrow(/already told/)
    await expect(
      s.t
        .withIdentity({ tokenIdentifier: "teacherA" })
        .mutation(api.dojo.teacher.reports.tellAdmin, {
          classId: b,
          courseId: s.courseId,
          kpId,
        })
    ).rejects.toThrow(/Class not found/)

    const [group] = await s.asAdmin.query(api.dojo.studio.reports.listReportGroups, {
      courseId: s.courseId,
      status: "open",
    })
    expect(group.subject.kind).toBe("kp")
    expect(group.reports[0].message).toMatch(/1 student is stuck/)
  })
})
