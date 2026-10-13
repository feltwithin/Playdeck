/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import rateLimiterTest from "@convex-dev/rate-limiter/test"
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { api, internal } from "../_generated/api"
import type { Doc, Id } from "../_generated/dataModel"
import schema from "../schema"

import { replayKpRow } from "./lib/replay"

const modules = import.meta.glob("/convex/**/*.ts")
const T0 = Date.UTC(2026, 9, 10, 12, 0, 0)
const MIN = 60_000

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

type Kp = { key: string; from?: string[]; items: string[] }

/** A small topic: one example per KP, and typed items with the given ids. */
function topic(key: string, order: number, kps: Kp[]) {
  const header = kps
    .map(
      (kp) =>
        `  - key: ${kp.key}\n    title: Skill ${kp.key}\n` +
        (kp.from ? `    from: [${kp.from.join(", ")}]\n` : "")
    )
    .join("")
  const examples = kps
    .map((kp) => `## Example ${kp.key}\n:: role=example kp=${kp.key}\n\nThere are $3! = 6$ orders.\n`)
    .join("\n---\n\n")
  const items = kps
    .flatMap((kp) =>
      kp.items.map(
        (id) => `:: id=${id} kp=${kp.key} d=2\n? How many ways can 3 books be arranged?\n\n**Answer:** 6\n**Explain:** $3! = 6$.\n`
      )
    )
    .join("\n---\n\n")
  return `---\ntopic: ${key}\ntitle: Topic ${key}\norder: ${order}\nkps:\n${header}---\n\n# Lesson: full\n:: id=${key}-L1 minutes=5\n\n${examples}\n---\n\n# Practice\n\n${items}`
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
  await asAdmin.mutation(api.dojo.studio.content.createTopic, { courseId, topicKey: "counting", title: "c" })
  const source = await asAdmin.query(api.dojo.studio.content.getTopicSource, { courseId, topicKey: "counting" })
  await asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
    sourceId: source!._id,
    markdown: topic("counting", 1, [{ key: "count-a", items: ["ca-1", "ca-2", "ca-3"] }]),
  })
  const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
  await asAdmin.action(api.dojo.studio.publish.publish, { courseId, expectedSourceHashes: preview.sourceHashes })
  return { t, asAdmin, courseId }
}

type Tester = Awaited<ReturnType<typeof setup>>["t"]

async function kpByKey(t: Tester, courseId: Id<"dojoCourses">, key: string) {
  return await t.run(async (ctx) =>
    ctx.db
      .query("dojoKps")
      .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId).eq("key", key))
      .unique()
  )
}

async function stateOf(t: Tester, uid: string, kpId: Id<"dojoKps">) {
  return await t.run(async (ctx) =>
    ctx.db
      .query("dojoKpStates")
      .withIndex("by_uid_and_kpId", (q) => q.eq("uid", uid).eq("kpId", kpId))
      .unique()
  )
}

/** The fields a replay derives from the log. */
const progress = (s: Doc<"dojoKpStates"> | null) =>
  s && { status: s.status, nAttempts: s.nAttempts, posterior: s.posterior }

/** Six answers by s1 on the old KP (one wrong), and the state they give. */
async function practise(t: Tester, courseId: Id<"dojoCourses">) {
  const kp = (await kpByKey(t, courseId, "count-a"))!
  await t.run(async (ctx) => {
    const items = await ctx.db
      .query("dojoItems")
      .withIndex("by_kpId_and_status", (q) => q.eq("kpId", kp._id).eq("status", "active"))
      .collect()
    for (let i = 0; i < 6; i++) {
      const item = items[i % items.length]
      await ctx.db.insert("dojoAttempts", {
        uid: "s1",
        courseId,
        kpId: kp._id,
        itemId: item._id,
        mode: "practice",
        responseType: "answer",
        correct: i !== 1,
        answerHash: item.answerHash,
        servedAtMs: T0 + i * MIN,
        answeredAtMs: T0 + i * MIN + 5000,
        disputed: false,
        voided: false,
      })
    }
    await replayKpRow(ctx, "s1", kp._id)
  })
  return kp
}

/** count-a split into count-b1 (counting, ca-1 and ca-2) and count-b2 (a new topic, ca-3). */
const SPLIT = [
  topic("counting", 1, [{ key: "count-b1", from: ["count-a"], items: ["ca-1", "ca-2"] }]),
  topic("counting-two", 2, [{ key: "count-b2", from: ["count-a"], items: ["ca-3"] }]),
]

describe("topic splits", () => {
  test("a group accepts together, and progress carries over to every KP split from the old one", async () => {
    const { t, asAdmin, courseId } = await setup()
    const old = await practise(t, courseId)
    const before = await stateOf(t, "s1", old._id)
    expect(before?.nAttempts).toBe(6)

    // Alone, the new topic clashes with the committed one (ca-3 is in both).
    const alone = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: SPLIT[1],
    })
    const lonely = await asAdmin.action(api.dojo.studio.drafts.check, { draftId: alone.draftId, courseId })
    expect(lonely.errors.map((e) => e.message).join("\n")).toMatch(/ca-3/)

    // As one group, both compile together.
    const drafts = []
    for (const markdown of SPLIT) {
      drafts.push(
        await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
          courseSlug: "statistics",
          markdown,
          group: "split-counting",
        })
      )
    }
    expect(drafts[1].draftId).toBe(alone.draftId)
    const view = await asAdmin.query(api.dojo.studio.drafts.get, { draftId: drafts[0].draftId })
    expect(view?.acceptsWith.map((d) => d.topicKey)).toEqual(["counting-two"])
    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId: drafts[0].draftId, courseId })
    expect(check.errors).toEqual([])
    expect(check.acceptsWith).toEqual(["counting-two"])

    const done = await asAdmin.action(api.dojo.studio.drafts.commit, {
      draftId: drafts[0].draftId,
      courseId,
      expectedHash: check.markdownHash,
      expectedSourceHashes: check.sourceHashes,
    })
    expect(done).toMatchObject({ topicKey: "counting", version: 2, openDrafts: 0 })
    await t.finishAllScheduledFunctions(vi.runAllTimers)

    expect((await kpByKey(t, courseId, "count-a"))?.retired).toBe(true)
    const b1 = (await kpByKey(t, courseId, "count-b1"))!
    const b2 = (await kpByKey(t, courseId, "count-b2"))!
    expect(b1.fromKpIds).toEqual([old._id])
    // The items kept their rows and moved to the new KPs.
    const ca3 = await t.run(async (ctx) =>
      ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", courseId).eq("key", "ca-3"))
        .unique()
    )
    expect(ca3?.kpId).toBe(b2._id)

    // Each new KP has the old KP's six answers behind it.
    const s1 = await stateOf(t, "s1", b1._id)
    const s2 = await stateOf(t, "s1", b2._id)
    expect(s1?.nAttempts).toBe(6)
    expect(s2?.nAttempts).toBe(6)
    expect(s1?.status).toBe(before?.status)

    // A later replay (a regrade, an override) rebuilds the same state, not a blank one.
    await t.run(async (ctx) => {
      await replayKpRow(ctx, "s1", b1._id)
    })
    expect(progress(await stateOf(t, "s1", b1._id))).toEqual(progress(s1))

    // Nothing left to publish, and a rerun of the carry-over changes nothing.
    const preview = await asAdmin.action(api.dojo.studio.publish.previewPublish, { courseId })
    expect(preview.diff?.isEmpty).toBe(true)
    await t.mutation(internal.dojo.jobs.carryOver.run, { kpId: b2._id })
    await t.finishAllScheduledFunctions(vi.runAllTimers)
    expect(progress(await stateOf(t, "s1", b2._id))).toEqual(progress(s2))
  })

  test("`from` must name a KP this course has published", async () => {
    const { asAdmin, t, courseId } = await setup()
    const { draftId } = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: topic("counting-two", 2, [{ key: "count-b2", from: ["no-such-kp"], items: ["cb-1"] }]),
    })
    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId, courseId })
    expect(check.errors.map((e) => e.message).join("\n")).toMatch(/never published/)
  })

  test("a group member edited after the check stops the accept", async () => {
    const { t, asAdmin, courseId } = await setup()
    const first = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: SPLIT[0],
      group: "split-counting",
    })
    const second = await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: SPLIT[1],
      group: "split-counting",
    })
    const check = await asAdmin.action(api.dojo.studio.drafts.check, { draftId: first.draftId, courseId })
    expect(check.errors).toEqual([])
    // Edited after the check: refused, and nothing was committed.
    await t.mutation(internal.dojo.studio.drafts.uploadDraft, {
      courseSlug: "statistics",
      markdown: SPLIT[1].replace("Topic counting-two", "Topic counting two"),
      draftId: second.draftId,
      group: "split-counting",
    })
    await expect(
      asAdmin.action(api.dojo.studio.drafts.commit, {
        draftId: first.draftId,
        courseId,
        expectedHash: check.markdownHash,
        expectedSourceHashes: check.sourceHashes,
      })
    ).rejects.toThrow(/changed since/)
    expect(await asAdmin.query(api.dojo.studio.drafts.openCount, {})).toBe(2)
  })
})
