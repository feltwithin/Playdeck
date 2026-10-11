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

/** A new topic whose KP requires a published one. */
function permsTopic(prerequisite: string, topicKey = "perms", kpKey = "perm-count") {
  return `---
topic: ${topicKey}
title: Permutations
order: 8
kps:
  - key: ${kpKey}
    title: Counting arrangements
    prerequisites: [${prerequisite}]
---

# Lesson: full
:: id=perm-L1 minutes=5

## Arrangements
:: role=example kp=${kpKey}

There are $n!$ ways to arrange $n$ items.

---

# Practice

:: id=perm-001 kp=${kpKey} d=1
? How many ways can 3 books be arranged?

**Answer:** 6
**Explain:** $3! = 6$.
`
}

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

describe("drafts", () => {
  test("only admins reach the Studio functions", async () => {
    const { t, courseId } = await setup()
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("combinations/comb-formula"),
    })
    const asStudent = t.withIdentity({ tokenIdentifier: "student" })
    const refused = /Only Dojo admins/
    await expect(asStudent.query(api.dojo.studio.drafts.list, {})).rejects.toThrow(refused)
    await expect(
      asStudent.mutation(api.dojo.studio.drafts.draftFromTopic, { courseId, topicKey: "combinations" })
    ).rejects.toThrow(refused)
    await expect(asStudent.query(api.dojo.studio.drafts.openCount, {})).rejects.toThrow(refused)
    await expect(asStudent.query(api.dojo.studio.drafts.get, { draftId })).rejects.toThrow(refused)
    await expect(asStudent.query(api.dojo.studio.drafts.targetCourses, {})).rejects.toThrow(refused)
    await expect(
      asStudent.mutation(api.dojo.studio.drafts.save, { draftId, markdown: "x" })
    ).rejects.toThrow(refused)
    await expect(
      asStudent.mutation(api.dojo.studio.drafts.setCourse, { draftId, courseId })
    ).rejects.toThrow(refused)
    await expect(
      asStudent.mutation(api.dojo.studio.drafts.setStatus, { draftId, status: "discarded" })
    ).rejects.toThrow(refused)
    await expect(asStudent.action(api.dojo.studio.drafts.check, { draftId, courseId })).rejects.toThrow(refused)
    await expect(
      asStudent.action(api.dojo.studio.drafts.commit, { draftId, courseId, expectedHash: "" })
    ).rejects.toThrow(refused)
  })

  test("the outline gives the skill the KP graph", async () => {
    const { t } = await setup()
    const outline = await t.query(internal.dojo.studio.drafts.courseOutline, { slug: "statistics" })
    expect(outline.sources.map((s) => s.topicKey).sort()).toEqual(["binomial", "combinations"])
    expect(outline.published.kps.find((k) => k.key === "comb-formula")).toMatchObject({
      topicKey: "combinations",
    })
    expect(outline.parent).toBeNull()
  })

  test("check flags an unknown prerequisite, commit adds the topic", async () => {
    const { t, asAdmin, courseId } = await setup()
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("no-such-kp"),
      sourceNotes: "Lesson 4 from the textbook",
    })
    const list = await asAdmin.query(api.dojo.studio.drafts.list, {})
    expect(list).toMatchObject([{ topicKey: "perms", kpCount: 1, itemCount: 1, lessonCount: 1 }])
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(1)

    const bad = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(bad.errors.map((e) => e.message).join("\n")).toMatch(/no-such-kp/)
    await expect(
      asAdmin.action(api.dojo.studio.drafts.commit, { draftId, courseId, expectedHash: bad.markdownHash })
    ).rejects.toThrow(/before accepting/)

    await asAdmin.mutation(api.dojo.studio.drafts.save, {
      draftId,
      markdown: permsTopic("combinations/comb-formula"),
    })
    const good = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(good.errors).toEqual([])
    expect(good.kps).toMatchObject([
      {
        key: "perm-count",
        isNew: true,
        prerequisites: [{ key: "comb-formula", topicKey: "combinations", inDraft: false }],
      },
    ])
    // A stale hash (edited since the check) is refused.
    await expect(
      asAdmin.action(api.dojo.studio.drafts.commit, { draftId, courseId, expectedHash: bad.markdownHash })
    ).rejects.toThrow(/changed since/)

    const done = await asAdmin.action(api.dojo.studio.drafts.commit, {
      draftId,
      courseId,
      expectedHash: good.markdownHash,
    })
    expect(done).toEqual({ slug: "statistics", topicKey: "perms", version: 2, openDrafts: 0 })
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId,
      topicKey: "perms",
    })
    expect(source?.markdown).toContain("perm-count")
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(0)

    // Accepting published it: nothing left to publish.
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    expect(preview.errors).toEqual([])
    expect(preview.diff?.isEmpty).toBe(true)
    const course = await t.run(async (ctx) => await ctx.db.get("dojoCourses", courseId))
    expect(course?.publishedVersion).toBe(2)
  })

  test("accepting an answer-key change on attempted items needs the re-grade confirmed", async () => {
    const { t, asAdmin, courseId } = await setup()
    const item = await t.run(async (ctx) => {
      const rows = await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId))
        .collect()
      const mcq = rows.find((r) => r.format === "mcq" && r.status === "active")!
      await ctx.db.insert("dojoAttempts", {
        uid: "s1",
        courseId,
        kpId: mcq.kpId,
        itemId: mcq._id,
        mode: "practice",
        responseType: "answer",
        response: { kind: "option", index: mcq.correctIndex! },
        correct: true,
        answerHash: mcq.answerHash,
        servedAtMs: T0,
        answeredAtMs: T0 + 5000,
        disputed: false,
        voided: false,
      })
      return mcq
    })
    const newCorrect = item.options!.findIndex((o, i) => i !== item.correctIndex && !o.mistake)
    const topicKey = [["binomial", binomialMd], ["combinations", combinationsMd]].find(([, md]) =>
      md.includes(`:: id=${item.key} `)
    )![0]
    const draftId = await asAdmin.mutation(api.dojo.studio.drafts.draftFromTopic, { courseId, topicKey })
    const draft = await asAdmin.query(api.dojo.studio.drafts.get, { draftId })
    const lines = draft!.markdown.split("\n")
    const at = lines.findIndex((l) => l.startsWith(`:: id=${item.key} `))
    const correctLine = lines.findIndex((l, i) => i > at && l.startsWith("**Correct:**"))
    lines[correctLine] = `**Correct:** ${newCorrect + 1}`
    await asAdmin.mutation(api.dojo.studio.drafts.save, { draftId, markdown: lines.join("\n") })

    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(check.answerKeyChanges).toEqual([{ key: item.key, attempts: 1 }])
    const args = { draftId, courseId, expectedHash: check.markdownHash, expectedSourceHashes: check.sourceHashes }
    await expect(asAdmin.action(api.dojo.studio.drafts.commit, args)).rejects.toThrow(/Confirm the re-grade/)
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(1)

    const done = await asAdmin.action(api.dojo.studio.drafts.commit, { ...args, confirmRegradeKeys: [item.key] })
    expect(done.version).toBe(2)
    const jobs = await asAdmin.query(api.dojo.studio.regrade.listJobs, { courseId })
    expect(jobs).toHaveLength(1)
  })

  test("accepting publishes other unpublished topics too, and says so", async () => {
    const { t, asAdmin, courseId } = await setup()
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId,
      topicKey: "combinations",
    })
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: source!._id,
      markdown: combinationsMd.replace(/title: .*/, "title: Combinations, reworded"),
    })
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("combinations/comb-formula"),
    })
    await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("combinations/comb-formula", "arrangements", "arr-count"),
    })
    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(check.alsoPublishes).toEqual(["combinations"])
    expect(check.answerKeyChanges).toEqual([])

    // Another topic edited after the check is refused before anything is written.
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: source!._id,
      markdown: combinationsMd.replace(/title: .*/, "title: Combinations, again"),
    })
    await expect(
      asAdmin.action(api.dojo.studio.drafts.commit, {
        draftId,
        courseId,
        expectedHash: check.markdownHash,
        expectedSourceHashes: check.sourceHashes,
      })
    ).rejects.toThrow(/Topics changed/)
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(2)

    const again = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    const done = await asAdmin.action(api.dojo.studio.drafts.commit, {
      draftId,
      courseId,
      expectedHash: again.markdownHash,
      expectedSourceHashes: again.sourceHashes,
    })
    expect(done).toMatchObject({ version: 2, openDrafts: 1 })
    const topics = await asAdmin.query(api.dojo.studio.content.listTopicSources, { courseId })
    expect(topics.every((topic) => !topic.unpublishedChanges)).toBe(true)
  })

  test("a prerequisite in another open draft says to commit that draft first", async () => {
    const { t, asAdmin, courseId } = await setup()
    await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("combinations/comb-formula"),
    })
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: permsTopic("perms/perm-count", "arrangements", "arr-count"),
    })
    const result = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(result.errors.map((e) => e.message)).toEqual([
      'KP "arr-count": unknown prerequisite "perms/perm-count". It\'s in the draft "perms": accept that one first.',
    ])
  })

  test("a draft for an existing topic replaces its source", async () => {
    const { t, asAdmin, courseId } = await setup()
    const edited = combinationsMd.replace(/title: .*/, "title: Combinations, reworded")
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: edited,
    })
    const draft = await asAdmin.query(api.dojo.studio.drafts.get, { draftId })
    expect(draft).toMatchObject({ topicKey: "combinations", replaces: true })
    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(check.errors).toEqual([])
    await asAdmin.action(api.dojo.studio.drafts.commit, {
      draftId,
      courseId,
      expectedHash: check.markdownHash,
    })
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId,
      topicKey: "combinations",
    })
    expect(source?.markdown).toContain("Combinations, reworded")
  })

  test("upload refuses a draft without a topic key, and can replace an open draft", async () => {
    const { t } = await setup()
    await expect(
      t.mutation(internal.dojo.studio.drafts.uploadDraft, { markdown: "# Practice\n" })
    ).rejects.toThrow(/front matter/)
    const first = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      markdown: permsTopic("comb-formula"),
    })
    const second = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      markdown: permsTopic("combinations/comb-formula"),
      draftId: first.draftId as Id<"dojoDrafts">,
    })
    expect(second.draftId).toBe(first.draftId)
  })

  test("a published topic opens as a draft, and a committed draft goes back into review", async () => {
    const { t, asAdmin, courseId } = await setup()
    const draftId = await asAdmin.mutation(api.dojo.studio.drafts.draftFromTopic, {
      courseId,
      topicKey: "combinations",
    })
    expect(
      await asAdmin.mutation(api.dojo.studio.drafts.draftFromTopic, { courseId, topicKey: "combinations" })
    ).toBe(draftId)
    expect(await asAdmin.query(api.dojo.studio.drafts.get, { draftId })).toMatchObject({
      topicKey: "combinations",
      status: "draft",
      replaces: true,
      markdown: combinationsMd,
    })

    // The skill uploading the same topic replaces the open draft.
    const edited = combinationsMd.replace(/title: .*/, "title: Combinations, reworded")
    const upload = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: edited,
    })
    expect(upload.draftId).toBe(draftId)
    expect(await asAdmin.query(api.dojo.studio.drafts.list, {})).toHaveLength(1)

    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    await asAdmin.action(api.dojo.studio.drafts.commit, { draftId, courseId, expectedHash: check.markdownHash })
    expect(await asAdmin.query(api.dojo.studio.drafts.list, {})).toEqual([])

    // Re-uploading with the committed draft's id puts it back in review.
    const again = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: edited.replace("Combinations, reworded", "Combinations, again"),
      draftId,
    })
    expect(again.draftId).toBe(draftId)
    expect(await asAdmin.query(api.dojo.studio.drafts.get, { draftId })).toMatchObject({ status: "draft" })
    await asAdmin.mutation(api.dojo.studio.drafts.setStatus, { draftId, status: "discarded" })

    // Reopening from Studio starts from the course's current source.
    const second = await asAdmin.mutation(api.dojo.studio.drafts.draftFromTopic, {
      courseId,
      topicKey: "binomial",
    })
    const recheck = await asAdmin.action(api.dojo.studio.drafts.check, { draftId: second, courseId })
    await asAdmin.action(api.dojo.studio.drafts.commit, {
      draftId: second,
      courseId,
      expectedHash: recheck.markdownHash,
    })
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey: "binomial" })
    await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: source!._id,
      markdown: `${binomialMd}\n`,
    })
    await asAdmin.mutation(api.dojo.studio.drafts.setStatus, { draftId: second, status: "draft" })
    expect(await asAdmin.query(api.dojo.studio.drafts.get, { draftId: second })).toMatchObject({
      status: "draft",
      markdown: `${binomialMd}\n`,
    })
  })
})
