/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import binomialMd from "../../features/dojo/content/fixtures/binomial.md?raw"
import combinationsMd from "../../features/dojo/content/fixtures/combinations.md?raw"
import { api } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import schema from "../schema"
import { buildCourseGraph } from "./lib/courseModel"

const modules = import.meta.glob("/convex/**/*.ts")

beforeEach(() => {
  vi.stubEnv("DOJO_ADMIN_UIDS", "other-admin, admin")
  vi.stubEnv("DOJO_ENABLED", "")
})
afterEach(() => {
  vi.unstubAllEnvs()
})

async function setup() {
  const t = convexTest(schema, modules)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const asStudent = t.withIdentity({ tokenIdentifier: "student" })
  const { courseId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
    title: "Statistics",
    slug: "statistics",
    description: "",
  })
  return { t, asAdmin, asStudent, courseId }
}

async function addTopic(
  asAdmin: Awaited<ReturnType<typeof setup>>["asAdmin"],
  courseId: Id<"dojoCourses">,
  topicKey: string,
  markdown: string
) {
  await asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey, title: topicKey })
  const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey })
  await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, { sourceId: source!._id, markdown })
  return source!._id
}

async function previewAndPublish(
  asAdmin: Awaited<ReturnType<typeof setup>>["asAdmin"],
  courseId: Id<"dojoCourses">
) {
  const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
  const result = await asAdmin.action(api.dojo.studio.publish.publish, {
    courseId,
    expectedSourceHashes: preview.sourceHashes,
  })
  return { preview, result }
}

describe("dojo access", () => {
  test("whoAmI reports admin and the enabled flag", async () => {
    const { t, asAdmin, asStudent } = await setup()
    expect(await asAdmin.query(api.dojo.access.whoAmI, {})).toEqual({ isAdmin: true, dojoEnabled: true })
    expect(await asStudent.query(api.dojo.access.whoAmI, {})).toEqual({ isAdmin: false, dojoEnabled: false })
    expect(await t.query(api.dojo.access.whoAmI, {})).toEqual({ isAdmin: false, dojoEnabled: false })
    vi.stubEnv("DOJO_ENABLED", "true")
    expect(await asStudent.query(api.dojo.access.whoAmI, {})).toEqual({ isAdmin: false, dojoEnabled: true })
  })

  test("every Studio function rejects non-admins and anonymous callers", async () => {
    const { t, asAdmin, asStudent, courseId } = await setup()
    const sourceId = await addTopic(asAdmin, courseId, "combinations", combinationsMd)
    const callers = [asStudent, t]
    const message = /Only Dojo admins|Not authenticated/
    for (const caller of callers) {
      await expect(caller.query(api.dojo.studio.courses.list, {})).rejects.toThrow(message)
      await expect(caller.query(api.dojo.studio.courses.getBySlug, { slug: "statistics" })).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.courses.create, { title: "X", slug: "x", description: "" })
      ).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.courses.update, { courseId, title: "X", description: "" })
      ).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.courses.setArchived, { courseId, archived: true })
      ).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.courses.setPublic, { courseId, isPublic: true })
      ).rejects.toThrow(message)
      await expect(caller.query(api.dojo.studio.content.listTopicSources, { courseId })).rejects.toThrow(message)
      await expect(
        caller.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey: "combinations" })
      ).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey: "y", title: "Y" })
      ).rejects.toThrow(message)
      await expect(
        caller.mutation(api.dojo.studio.content.saveTopicSource, { sourceId, markdown: "x" })
      ).rejects.toThrow(message)
      await expect(caller.mutation(api.dojo.studio.content.deleteTopicSource, { sourceId })).rejects.toThrow(message)
      await expect(caller.action(api.dojo.studio.publish.previewPublish, { courseId })).rejects.toThrow(message)
      await expect(
        caller.action(api.dojo.studio.publish.publish, { courseId, expectedSourceHashes: {} })
      ).rejects.toThrow(message)
    }
    // Nothing changed.
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey: "combinations" })
    expect(source!.markdown).toBe(combinationsMd)
  })
})

describe("dojo courses", () => {
  test("create validates the slug and rejects duplicates", async () => {
    const { asAdmin } = await setup()
    await expect(
      asAdmin.mutation(api.dojo.studio.courses.create, { title: "A", slug: "Bad Slug", description: "" })
    ).rejects.toThrow(/Slug must be/)
    await expect(
      asAdmin.mutation(api.dojo.studio.courses.create, { title: "A", slug: "statistics", description: "" })
    ).rejects.toThrow(/already exists/)
    const course = await asAdmin.query(api.dojo.studio.courses.getBySlug, { slug: "statistics" })
    expect(course).toMatchObject({ status: "draft", isPublic: false, publishedVersion: 0 })
    expect(course!.settings.targetSuccess).toBe(0.7)
  })

  test("only a published course can be public; archiving clears public", async () => {
    const { asAdmin, courseId } = await setup()
    await expect(
      asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId, isPublic: true })
    ).rejects.toThrow(/Only a published course/)
    await addTopic(asAdmin, courseId, "combinations", combinationsMd)
    await previewAndPublish(asAdmin, courseId)
    await asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId, isPublic: true })
    await asAdmin.mutation(api.dojo.studio.courses.setArchived, { courseId, archived: true })
    expect(await asAdmin.query(api.dojo.studio.courses.getBySlug, { slug: "statistics" })).toMatchObject({
      status: "archived",
      isPublic: false,
    })
    await asAdmin.mutation(api.dojo.studio.courses.setArchived, { courseId, archived: false })
    expect((await asAdmin.query(api.dojo.studio.courses.getBySlug, { slug: "statistics" }))!.status).toBe("published")
  })
})

describe("dojo topic sources", () => {
  test("createTopic seeds a starter that compiles, and rejects bad or duplicate keys", async () => {
    const { asAdmin, courseId } = await setup()
    await asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey: "limits", title: "Limits: intro" })
    await expect(
      asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey: "limits", title: "Again" })
    ).rejects.toThrow(/already exists/)
    await expect(
      asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey: "Bad Key", title: "X" })
    ).rejects.toThrow(/Topic key must be/)
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    expect(preview.errors).toEqual([])
  })

  test("delete is allowed only before the first publish", async () => {
    const { asAdmin, courseId } = await setup()
    const draft = await addTopic(asAdmin, courseId, "scratch", "draft")
    await asAdmin.mutation(api.dojo.studio.content.deleteTopicSource, { sourceId: draft })
    const sourceId = await addTopic(asAdmin, courseId, "combinations", combinationsMd)
    await previewAndPublish(asAdmin, courseId)
    await expect(asAdmin.mutation(api.dojo.studio.content.deleteTopicSource, { sourceId })).rejects.toThrow(
      /can't be deleted/
    )
  })

  test("listTopicSources flags unpublished changes", async () => {
    const { asAdmin, courseId } = await setup()
    const sourceId = await addTopic(asAdmin, courseId, "combinations", combinationsMd)
    const list = () => asAdmin.query(api.dojo.studio.content.listTopicSources, { courseId })
    expect(await list()).toMatchObject([{ topicKey: "combinations", published: false, unpublishedChanges: true }])
    await previewAndPublish(asAdmin, courseId)
    expect(await list()).toMatchObject([{ published: true, unpublishedChanges: false }])
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId,
      markdown: combinationsMd + "\n",
    })
    expect(await list()).toMatchObject([{ unpublishedChanges: true }])
  })
})

describe("dojo publish (M1 acceptance)", () => {
  async function publishedCourse() {
    const ctx = await setup()
    await addTopic(ctx.asAdmin, ctx.courseId, "combinations", combinationsMd)
    const binomialId = await addTopic(ctx.asAdmin, ctx.courseId, "binomial", binomialMd)
    const first = await previewAndPublish(ctx.asAdmin, ctx.courseId)
    return { ...ctx, binomialId, first }
  }

  test("the binomial topic publishes its KPs, lessons and items", async () => {
    const { t, courseId, first } = await publishedCourse()
    expect(first.preview.errors).toEqual([])
    expect(first.result).toEqual({ version: 1, changed: true })

    await t.run(async (ctx) => {
      const course = await ctx.db.get("dojoCourses", courseId)
      expect(course).toMatchObject({ status: "published", publishedVersion: 1 })

      const kps = await ctx.db
        .query("dojoKps")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
        .collect()
      const kp = new Map(kps.map((k) => [k.key, k]))
      expect(kps).toHaveLength(5)
      expect(kp.get("binom-point")!.prerequisiteKpIds).toEqual([kp.get("comb-formula")!._id])
      expect(kp.get("binom-complement")!.prerequisiteKpIds).toEqual([kp.get("binom-upper")!._id])
      expect(kp.get("binom-point")).toMatchObject({ entryB: -1, passB: 0, order: 0, retired: false })

      const lessons = await ctx.db
        .query("dojoLessons")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
        .collect()
      expect(lessons.map((l) => l.key).sort()).toEqual(["binom-A1", "binom-L1", "binom-R1", "comb-L1"])
      const full = lessons.find((l) => l.key === "binom-L1")!
      expect(full.blocks).toBeUndefined()
      const body = await ctx.db
        .query("dojoLessonBodies")
        .withIndex("by_lessonId", (q) => q.eq("lessonId", full._id))
        .unique()
      const blocks = body!.blocks
      expect(blocks[1]).toMatchObject({ role: "example", kpId: kp.get("binom-point")!._id })
      expect(blocks[2]).toMatchObject({ role: "check", checkKey: "binom-L1-c1", block: { type: "input" } })

      const items = await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
        .collect()
      expect(items).toHaveLength(65)
      const mcq = items.find((i) => i.key === "bc-016")!
      expect(mcq).toMatchObject({
        kpId: kp.get("binom-complement")!._id,
        difficulty: 3,
        b: 0,
        format: "mcq",
        correctIndex: 1,
        status: "active",
      })
      expect(mcq.options![0]).toEqual({
        markdown: "$0.1493$",
        mistake: "no-complement",
        mistakeMessage: "You computed $P(X<k)$ but did not subtract it from 1.",
      })
      expect(mcq.solutionSteps).toHaveLength(3)
      const input = items.find((i) => i.key === "bp-001")!
      expect(input.answerSpec!.fields[0].answers[0]).toEqual({ kind: "expression", latex: "\\frac{3}{8}" })

      const publishes = await ctx.db.query("dojoPublishes").collect()
      expect(publishes).toHaveLength(1)
      expect(publishes[0].summary.answerKeyChanges).toEqual([])
    })
  })

  test("publish writes the course graph the engine reads", async () => {
    const { t, courseId } = await publishedCourse()
    await t.run(async (ctx) => {
      const stored = await ctx.db
        .query("dojoCourseGraphs")
        .withIndex("by_courseId", (q) => q.eq("courseId", courseId))
        .unique()
      expect(stored).toMatchObject(await buildCourseGraph(ctx, courseId))
      expect(stored!.kps).toHaveLength(5)
      expect(stored!.lessons).toHaveLength(4)
    })
  })

  test("republishing unchanged content produces no changes", async () => {
    const { t, asAdmin, courseId } = await publishedCourse()
    const before = await t.run((ctx) => ctx.db.query("dojoItems").collect())
    const { preview, result } = await previewAndPublish(asAdmin, courseId)
    expect(preview.diff!.isEmpty).toBe(true)
    expect(result).toEqual({ version: 1, changed: false })
    const after = await t.run((ctx) => ctx.db.query("dojoItems").collect())
    expect(after).toEqual(before)
    expect(await t.run((ctx) => ctx.db.query("dojoPublishes").collect())).toHaveLength(1)
  })

  test("editing one item rewrites only that item; removing one retires it", async () => {
    const { t, asAdmin, courseId, binomialId } = await publishedCourse()
    const edited = binomialMd
      .replace("**Answer:** \\frac{3}{8}", "**Answer:** 0.375")
      .replace(/:: id=bu-016[\s\S]*$/, "")
      .replace(/\n---\s*$/, "\n")
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, { sourceId: binomialId, markdown: edited })
    const { preview, result } = await previewAndPublish(asAdmin, courseId)
    expect(preview.errors).toEqual([])
    expect(preview.diff!.items).toMatchObject({ added: [], changed: ["bp-001"], retired: ["bu-016"] })
    expect(preview.diff!.answerKeyChanges).toEqual(["bp-001"])
    expect(result).toEqual({ version: 2, changed: true })

    await t.run(async (ctx) => {
      const byKey = async (key: string) =>
        await ctx.db
          .query("dojoItems")
          .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId).eq("key", key))
          .unique()
      expect((await byKey("bu-016"))!.status).toBe("retired")
      expect((await byKey("bp-001"))!.answerSpec!.fields[0].answers[0]).toEqual({ kind: "expression", latex: "0.375" })
      const publishes = await ctx.db.query("dojoPublishes").collect()
      const d = preview.diff!
      const changed = d.topics.changed.length + d.kps.changed.length + d.lessons.changed.length + 1
      expect(publishes[1].summary).toMatchObject({ added: 0, changed, retired: 1 })
      expect(publishes[1].summary.answerKeyChanges).toEqual([(await byKey("bp-001"))!._id])
    })
  })

  test("publish refuses errors and sources edited after the preview", async () => {
    const { asAdmin, courseId, binomialId } = await publishedCourse()
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: binomialId,
      markdown: binomialMd.replace("prerequisites: [binom-upper]", "prerequisites: [nope]"),
    })
    await expect(
      asAdmin.action(api.dojo.studio.publish.publish, { courseId, expectedSourceHashes: preview.sourceHashes })
    ).rejects.toThrow(/changed since you reviewed/)
    const broken = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    expect(broken.errors.map((e) => e.message)).toEqual(['KP "binom-complement": unknown prerequisite "nope".'])
    expect(broken.diff).toBeNull()
    await expect(
      asAdmin.action(api.dojo.studio.publish.publish, { courseId, expectedSourceHashes: broken.sourceHashes })
    ).rejects.toThrow(/Fix the errors/)
  })

  test("a paused item stays paused when unchanged, and an empty course can't publish", async () => {
    const { t, asAdmin, courseId } = await publishedCourse()
    const itemId = await t.run(async (ctx) => {
      const row = await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId).eq("key", "bp-002"))
        .unique()
      await ctx.db.patch("dojoItems", row!._id, { status: "paused", pausedReason: "reports" })
      return row!._id
    })
    await previewAndPublish(asAdmin, courseId)
    expect(await t.run((ctx) => ctx.db.get("dojoItems", itemId))).toMatchObject({ status: "paused" })

    const { courseId: emptyId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
      title: "Empty",
      slug: "empty",
      description: "",
    })
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId: emptyId })
    expect(preview.errors.map((e) => e.message)).toEqual(["The course has no topics yet."])
  })
})
