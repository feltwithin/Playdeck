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
function permsTopic(prerequisite: string) {
  return `---
topic: perms
title: Permutations
order: 8
kps:
  - key: perm-count
    title: Counting arrangements
    prerequisites: [${prerequisite}]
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
    await expect(asStudent.query(api.dojo.studio.drafts.list, { status: "draft" })).rejects.toThrow(refused)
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
    const list = await asAdmin.query(api.dojo.studio.drafts.list, { status: "draft" })
    expect(list).toMatchObject([{ topicKey: "perms", kpCount: 1, itemCount: 1, lessonCount: 1 }])
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(1)

    const bad = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(bad.errors.map((e) => e.message).join("\n")).toMatch(/no-such-kp/)
    await expect(
      asAdmin.action(api.dojo.studio.drafts.commit, { draftId, courseId, expectedHash: bad.markdownHash })
    ).rejects.toThrow(/before committing/)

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
    expect(done).toEqual({ slug: "statistics", topicKey: "perms" })
    const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId,
      topicKey: "perms",
    })
    expect(source?.markdown).toContain("perm-count")
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(0)

    // The committed topic publishes like any other.
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    expect(preview.errors).toEqual([])
    expect(preview.diff?.kps.added).toEqual(["perm-count"])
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
})
