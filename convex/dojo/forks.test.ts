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

import { effectiveCourseView } from "./lib/access"
import { loadActiveItems } from "./lib/courseModel"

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

/** Extra items for the parent's comb-formula KP. */
const EXTENSION = `---
extends: combinations
---

# Practice

:: id=huong-cf-1 kp=comb-formula d=2
? Compute $\\binom{6}{2}$.

**Answer:** 15
**Explain:** $\\frac{6 \\cdot 5}{2} = 15$.
`

/** A fork-only topic whose KP requires a parent KP. */
const PERMS = `---
topic: perms
title: Permutations
order: 8
kps:
  - key: perm-count
    title: Counting arrangements
    prerequisites: [combinations/comb-formula]
---

# Lesson: full
:: id=perm-L1 minutes=5

## Arrangements
:: role=example kp=perm-count

There are $n!$ ways to arrange $n$ items.

---

# Practice

:: id=perm-001 kp=perm-count d=1
? How many ways can 3 books be arranged?

**Answer:** 6
**Explain:** $3! = 6$.
`

type Admin = ReturnType<ReturnType<typeof convexTest>["withIdentity"]>

async function writeTopic(
  asAdmin: Admin,
  courseId: Id<"dojoCourses">,
  topicKey: string,
  markdown: string,
  kind: "topic" | "extension" = "topic"
) {
  const existing = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey })
  if (!existing) {
    if (kind === "extension") {
      await asAdmin.mutation(api.dojo.studio.content.createExtension, { courseId, topicKey })
    } else {
      await asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey, title: topicKey })
    }
  }
  const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey })
  await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, { sourceId: source!._id, markdown })
}

async function publish(asAdmin: Admin, courseId: Id<"dojoCourses">) {
  const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
  expect(preview.errors).toEqual([])
  await asAdmin.action(api.dojo.studio.publish.publish, {
    courseId,
    expectedSourceHashes: preview.sourceHashes,
  })
  return preview
}

/** Statistics (binomial + combinations) and a public fork that adds and hides content. */
async function setup() {
  const t = convexTest(schema, modules)
  rateLimiterTest.register(t)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const { courseId: parentId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
    title: "Statistics",
    slug: "statistics",
    description: "",
  })
  await writeTopic(asAdmin, parentId, "binomial", binomialMd)
  await writeTopic(asAdmin, parentId, "combinations", combinationsMd)
  await publish(asAdmin, parentId)
  await asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId: parentId, isPublic: true })

  const { courseId: forkId } = await asAdmin.mutation(api.dojo.studio.forks.createFork, {
    parentCourseId: parentId,
    title: "Huong's Statistics",
    slug: "huong-stats",
  })
  await writeTopic(asAdmin, forkId, "combinations", EXTENSION, "extension")
  await writeTopic(asAdmin, forkId, "perms", PERMS)
  const kpId = (key: string) =>
    t.run(async (ctx) =>
      (await ctx.db
        .query("dojoKps")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", parentId).eq("key", key))
        .unique())!._id
    )
  const interval = await kpId("binom-interval")
  await asAdmin.mutation(api.dojo.studio.forks.updateInherited, {
    courseId: forkId,
    disabledTopicIds: [],
    disabledKpIds: [interval],
    disabledLessonIds: [],
  })
  await publish(asAdmin, forkId)
  await asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId: forkId, isPublic: true })
  return { t, asAdmin, parentId, forkId, kpId }
}

const mapOf = async (s: Awaited<ReturnType<typeof setup>>, slug: string, uid = "student") =>
  (await s.t.withIdentity({ tokenIdentifier: uid }).query(api.dojo.student.course.getCourse, {
    slug,
    nowMs: T0,
  }))!

describe("forks", () => {
  test("a fork shows the parent's content plus its own, minus what it disables", async () => {
    const s = await setup()
    const fork = await mapOf(s, "huong-stats")
    const kps = fork.topics.flatMap((t) => t.kps.map((k) => k.title))
    expect(fork.topics.map((t) => t.key)).toEqual(["combinations", "binomial", "perms"])
    expect(kps).toContain("Counting arrangements")
    expect(kps).not.toContain("Probability over a bounded interval")

    const parent = await mapOf(s, "statistics")
    expect(parent.topics.map((t) => t.key)).toEqual(["combinations", "binomial"])
    expect(parent.topics.flatMap((t) => t.kps.map((k) => k.title))).toContain(
      "Probability over a bounded interval"
    )

    // A fork's prerequisite on a parent KP reaches the map.
    const perm = fork.topics.find((t) => t.key === "perms")!.kps[0]
    expect(perm.unmetPrerequisites.map((p) => p.title)).toEqual(["The combination formula"])

    const catalog = await s.t
      .withIdentity({ tokenIdentifier: "student" })
      .query(api.dojo.student.catalog.listCourses, {})
    expect(catalog.explore.map((c) => [c.slug, c.basedOn])).toEqual(
      expect.arrayContaining([
        ["statistics", null],
        ["huong-stats", "Statistics"],
      ])
    )
  })

  test("a fork with no topics of its own publishes and can be public", async () => {
    const s = await setup()
    const { courseId: plainId } = await s.asAdmin.mutation(api.dojo.studio.forks.createFork, {
      parentCourseId: s.parentId,
      title: "Plain Statistics",
      slug: "plain-stats",
    })
    const preview = await publish(s.asAdmin, plainId)
    expect(preview.errors).toEqual([])
    await s.asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId: plainId, isPublic: true })

    const plain = await mapOf(s, "plain-stats")
    const parent = await mapOf(s, "statistics")
    expect(plain.topics.map((t) => t.key)).toEqual(parent.topics.map((t) => t.key))
  })

  test("a fork's extra items are served only in the fork", async () => {
    const s = await setup()
    const comb = await s.kpId("comb-formula")
    const keys = await s.t.run(async (ctx) => {
      const items = async (courseId: Id<"dojoCourses">) => {
        const view = await effectiveCourseView(ctx, "student", courseId)
        return (await loadActiveItems(ctx, comb, view!)).map((i) => i.key)
      }
      return { parent: await items(s.parentId), fork: await items(s.forkId) }
    })
    expect(keys.fork).toContain("huong-cf-1")
    expect(keys.fork.length).toBe(keys.parent.length + 1)
    expect(keys.parent).not.toContain("huong-cf-1")
  })

  test("progress is shared: state written in the fork counts in the parent", async () => {
    const s = await setup()
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    const comb = await s.kpId("comb-formula")
    const served = await as.mutation(api.dojo.student.practice.serveNext, {
      courseId: s.forkId,
      kpId: comb,
    })
    if (served.kind !== "item") throw new Error("expected an item")
    await as.mutation(api.dojo.student.practice.submitAttempt, {
      courseId: s.forkId,
      itemId: served.item.itemId,
      responseType: "dont_know",
      answerHash: served.item.answerHash,
    })
    const rows = await s.t.run(async (ctx) => ({
      states: await ctx.db.query("dojoKpStates").collect(),
      attempts: await ctx.db.query("dojoAttempts").collect(),
    }))
    expect(rows.states.map((r) => r.courseId)).toEqual([s.parentId])
    expect(rows.attempts.map((r) => r.courseId)).toEqual([s.parentId])

    await s.t.run(async (ctx) => {
      await ctx.db.patch("dojoKpStates", rows.states[0]._id, { status: "passed" })
    })
    const status = (map: Awaited<ReturnType<typeof mapOf>>) =>
      map.topics.flatMap((t) => t.kps).find((k) => k.id === comb)!.status
    expect(status(await mapOf(s, "statistics"))).toBe("passed")
    expect(status(await mapOf(s, "huong-stats"))).toBe("passed")
  })

  test("a parent publish reaches the fork without republishing it", async () => {
    const s = await setup()
    await writeTopic(
      s.asAdmin,
      s.parentId,
      "combinations",
      combinationsMd.replace("title: The combination formula", "title: Choosing k of n")
    )
    await publish(s.asAdmin, s.parentId)
    const fork = await mapOf(s, "huong-stats")
    expect(fork.topics.flatMap((t) => t.kps.map((k) => k.title))).toContain("Choosing k of n")
  })

  test("a parent publish can't take a key the fork uses", async () => {
    const s = await setup()
    await writeTopic(
      s.asAdmin,
      s.parentId,
      "combinations",
      combinationsMd.replace(":: id=cf-001 ", ":: id=huong-cf-1 ")
    )
    const preview = await s.asAdmin.action(api.dojo.studio.publish.previewPublish, {
      courseId: s.parentId,
    })
    expect(preview.errors.map((e) => e.message)).toEqual([
      'The fork "Huong\'s Statistics" already uses huong-cf-1. Rename it here or in the fork.',
    ])
  })

  test("a parent with live forks can't be archived; forks can't be forked", async () => {
    const s = await setup()
    await expect(
      s.asAdmin.mutation(api.dojo.studio.courses.setArchived, {
        courseId: s.parentId,
        archived: true,
      })
    ).rejects.toThrow(/Archive its forks first/)
    await expect(
      s.asAdmin.mutation(api.dojo.studio.forks.createFork, {
        parentCourseId: s.forkId,
        title: "Again",
        slug: "again",
      })
    ).rejects.toThrow(/can't be forked/)
  })

  test("only admins manage forks", async () => {
    const s = await setup()
    const asTeacher = s.t.withIdentity({ tokenIdentifier: "teacher" })
    await expect(
      asTeacher.mutation(api.dojo.studio.forks.createFork, {
        parentCourseId: s.parentId,
        title: "Mine",
        slug: "mine",
      })
    ).rejects.toThrow()
    await expect(
      asTeacher.mutation(api.dojo.studio.forks.updateInherited, {
        courseId: s.forkId,
        disabledTopicIds: [],
        disabledKpIds: [],
        disabledLessonIds: [],
      })
    ).rejects.toThrow()
  })

  test("a fork's course exam can cover a parent topic", async () => {
    const s = await setup()
    const topicId = await s.t.run(async (ctx) =>
      (await ctx.db
        .query("dojoTopics")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.parentId).eq("key", "binomial"))
        .unique())!._id
    )
    await s.asAdmin.mutation(api.dojo.studio.exams.createCourseExam, {
      courseId: s.forkId,
      title: "Final",
      dateMs: T0 + 7 * 86_400_000,
      topics: [{ topicId, weight: 1 }],
      aggregation: "min",
    })
    expect((await mapOf(s, "huong-stats")).exams.map((e) => e.title)).toEqual(["Final"])
    expect((await mapOf(s, "statistics")).exams).toEqual([])
  })

  test("a fork class's teacher sees and resolves flags on inherited KPs", async () => {
    const s = await setup()
    const comb = await s.kpId("comb-formula")
    const classId = await s.t.run(async (ctx) => {
      const id = await ctx.db.insert("classes", {
        ownerId: "teacher",
        name: "Period 3",
        joinCode: "424242",
        createdAt: "2026-10-10T00:00:00.000Z",
        updatedAt: "2026-10-10T00:00:00.000Z",
      })
      await ctx.db.insert("classMembers", {
        classId: id,
        uid: "student",
        name: "Student",
        joinedAt: "2026-10-10T00:00:00.000Z",
      })
      await ctx.db.insert("dojoClassLinks", {
        classId: id,
        courseId: s.forkId,
        linkedBy: "teacher",
        linkedAt: "2026-10-10T00:00:00.000Z",
        disabledTopicIds: [],
        disabledKpIds: [],
        disabledLessonIds: [],
        settingsOverride: {},
      })
      // Flags live on the progress course: the parent's, for a fork.
      await ctx.db.insert("dojoFlags", {
        uid: "student",
        courseId: s.parentId,
        kpId: comb,
        reason: "stuck_after_lesson",
        status: "open",
        createdAtMs: T0,
        lastTriggerMs: T0,
        triggerCount: 1,
      })
      return id
    })
    const asTeacher = s.t.withIdentity({ tokenIdentifier: "teacher" })
    const flags = await asTeacher.query(api.dojo.teacher.inbox.listFlags, { classId })
    expect(flags.map((f) => [f.kpTitle, f.courseId])).toEqual([["The combination formula", s.forkId]])
    const detail = await asTeacher.query(api.dojo.teacher.inbox.getFlag, {
      classId,
      flagId: flags[0].id,
    })
    expect(detail).toMatchObject({ courseId: s.forkId, courseTitle: "Huong's Statistics" })
    await asTeacher.mutation(api.dojo.teacher.inbox.resolveFlag, { classId, flagId: flags[0].id })
    expect(await asTeacher.query(api.dojo.teacher.inbox.listFlags, { classId })).toEqual([])
  })

  test("a report on inherited content goes to the parent's queue", async () => {
    const s = await setup()
    const itemId = await s.t.run(async (ctx) =>
      (await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.parentId).eq("key", "cf-001"))
        .unique())!._id
    )
    const as = s.t.withIdentity({ tokenIdentifier: "student" })
    await as.mutation(api.dojo.student.reports.fileReport, {
      courseId: s.forkId,
      target: { kind: "item", itemId },
      category: "typo",
      message: "",
    })
    const reports = await s.t.run((ctx) => ctx.db.query("dojoReports").collect())
    expect(reports.map((r) => r.courseId)).toEqual([s.parentId])
  })
})
