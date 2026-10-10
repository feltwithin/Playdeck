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
import { replayKpRow } from "./lib/replay"
import { toEngineItem } from "./lib/courseModel"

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
  await asAdmin.mutation(api.dojo.studio.courses.setPublic, { courseId, isPublic: true })
  return { t, asAdmin, courseId }
}

describe("answer-key fix flow", () => {
  test("re-grades 50 attempts, replays the students and matches a from-scratch replay", async () => {
    const s = await setup()
    const students = ["s1", "s2", "s3", "s4", "s5"]

    // An MCQ item, and a new key that differs from the published one.
    const item = await s.t.run(async (ctx) => {
      const rows = await ctx.db
        .query("dojoItems")
        .withIndex("by_courseId_and_key", (q) => q.eq("courseId", s.courseId))
        .collect()
      return rows.find((r) => r.format === "mcq" && r.status === "active")!
    })
    const oldCorrect = item.correctIndex!
    // The new key must be an option with no mistake tag (the compiler refuses
    // a tagged correct option), and a different one from the old key.
    const newCorrect = item.options!.findIndex(
      (o, i) => i !== oldCorrect && !o.mistake
    )
    expect(newCorrect).toBeGreaterThan(-1)

    // 50 attempts: 7 of each student's 10 picked the old key, 3 the new one.
    await s.t.run(async (ctx) => {
      for (const [u, uid] of students.entries()) {
        for (let i = 0; i < 10; i++) {
          const index = i < 7 ? oldCorrect : newCorrect
          await ctx.db.insert("dojoAttempts", {
            uid,
            courseId: s.courseId,
            kpId: item.kpId,
            itemId: item._id,
            mode: "practice",
            responseType: "answer",
            response: { kind: "option", index },
            correct: index === oldCorrect,
            mistake: item.options![index].mistake,
            answerHash: item.answerHash,
            servedAtMs: T0 + (u * 10 + i) * MIN,
            answeredAtMs: T0 + (u * 10 + i) * MIN + 5000,
            disputed: false,
            voided: false,
          })
        }
      }
      await ctx.db.insert("dojoItemStats", {
        itemId: item._id,
        attempts: 50,
        correct: 35,
        dontKnow: 0,
        skips: 0,
        mistakeCounts: {},
      })
    })
    // Their current state is whatever the old key produced.
    await s.t.run(async (ctx) => {
      for (const uid of students) await replayKpRow(ctx, uid, item.kpId)
    })
    const before = await s.t.run((ctx) => ctx.db.query("dojoKpStates").collect())

    // Edit the source: the item's `**Correct:**` line.
    const topicKey = "binomial"
    const source = await s.asAdmin.query(api.dojo.studio.content.getTopicSource, {
      courseId: s.courseId,
      topicKey,
    })
    const lines = source!.markdown.split("\n")
    const at = lines.findIndex((l) => l.startsWith(`:: id=${item.key} `))
    expect(at).toBeGreaterThan(-1)
    const correctLine = lines.findIndex((l, i) => i > at && l.startsWith("**Correct:**"))
    lines[correctLine] = `**Correct:** ${newCorrect + 1}`
    await s.asAdmin.mutation(api.dojo.studio.content.saveTopicSource, {
      sourceId: source!._id,
      markdown: lines.join("\n"),
    })

    const preview = await s.asAdmin.action(api.dojo.studio.publish.previewPublish, {
      courseId: s.courseId,
    })
    expect(preview.answerKeyChanges).toEqual([{ key: item.key, attempts: 50 }])

    // Not without the admin's confirmation.
    await expect(
      s.asAdmin.action(api.dojo.studio.publish.publish, {
        courseId: s.courseId,
        expectedSourceHashes: preview.sourceHashes,
      })
    ).rejects.toThrow(/Confirm the re-grade/)
    await s.asAdmin.action(api.dojo.studio.publish.publish, {
      courseId: s.courseId,
      expectedSourceHashes: preview.sourceHashes,
      confirmRegradeKeys: [item.key],
    })

    const [job] = await s.asAdmin.query(api.dojo.studio.regrade.listJobs, {
      courseId: s.courseId,
    })
    expect(job).toMatchObject({ status: "pending", regraded: 0 })
    expect(job.item.correctIndex).toBe(newCorrect)
    const jobId = job.id as Id<"dojoRegrades">

    // Only admins re-grade.
    const asStudent = s.t.withIdentity({ tokenIdentifier: "s1" })
    await expect(
      asStudent.query(api.dojo.studio.regrade.listJobs, { courseId: s.courseId })
    ).rejects.toThrow(/Only Dojo admins/)
    await expect(
      asStudent.mutation(api.dojo.studio.regrade.startReplay, { jobId })
    ).rejects.toThrow(/Only Dojo admins/)
    // Replay won't start while stale attempts remain.
    await expect(
      s.asAdmin.mutation(api.dojo.studio.regrade.startReplay, { jobId })
    ).rejects.toThrow(/50 attempts still need re-grading/)

    // The browser's loop: page, grade with the new key, send a batch.
    let cursor: string | null = null
    let firstBatch: { attemptId: Id<"dojoAttempts">; correct: boolean }[] = []
    for (;;) {
      const page: {
        page: { attemptId: Id<"dojoAttempts">; response: { kind: string; index?: number } }[]
        isDone: boolean
        continueCursor: string
      } = await s.asAdmin.query(api.dojo.studio.regrade.listAttemptsForRegrade, {
        jobId,
        paginationOpts: { numItems: 20, cursor },
      })
      const results = page.page.map((a) => ({
        attemptId: a.attemptId,
        correct: a.response.kind === "option" && a.response.index === newCorrect,
      }))
      if (results.length > 0) {
        if (firstBatch.length === 0) firstBatch = results
        await s.asAdmin.mutation(api.dojo.studio.regrade.regradeItemBatch, { jobId, results })
      }
      if (page.isDone) break
      cursor = page.continueCursor
    }
    // A re-sent batch changes nothing.
    const again = await s.asAdmin.mutation(api.dojo.studio.regrade.regradeItemBatch, {
      jobId,
      results: firstBatch,
    })
    expect(again).toEqual({ regraded: 0, flipped: 0 })

    await s.asAdmin.mutation(api.dojo.studio.regrade.startReplay, { jobId })
    await s.t.finishAllScheduledFunctions(vi.runAllTimers)

    const after = await s.t.run(async (ctx) => ({
      job: await ctx.db.get("dojoRegrades", jobId),
      attempts: await ctx.db
        .query("dojoAttempts")
        .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
        .collect(),
      states: await ctx.db.query("dojoKpStates").collect(),
      cards: await ctx.db.query("dojoCards").collect(),
      notices: await ctx.db.query("dojoNotices").collect(),
      stats: await ctx.db
        .query("dojoItemStats")
        .withIndex("by_itemId", (q) => q.eq("itemId", item._id))
        .first(),
      audit: await ctx.db.query("dojoAuditLog").collect(),
      kp: await ctx.db.get("dojoKps", item.kpId),
      course: await ctx.db.get("dojoCourses", s.courseId),
      item: await ctx.db.get("dojoItems", item._id),
    }))

    expect(after.job).toMatchObject({
      status: "done",
      regraded: 50,
      flipped: 15, // the 3 of 10 who picked the new key, five students
      replayed: 5,
    })
    // Every attempt now carries the new key's hash and grade.
    for (const a of after.attempts) {
      expect(a.answerHash).toBe(after.item!.answerHash)
      expect(a.correct).toBe(a.response?.kind === "option" && a.response.index === newCorrect)
    }
    expect(after.stats!.correct).toBe(15)
    expect(after.audit.map((r) => r.action)).toContain("regrade")

    // Students whose answer flipped to correct are told, once per attempt.
    expect(after.notices).toHaveLength(15)
    const noticed = await s.t
      .withIdentity({ tokenIdentifier: "s1" })
      .query(api.dojo.student.reports.listMyReports, {})
    expect(noticed.notices).toHaveLength(3)

    // State and card equal a from-scratch replay of the corrected log.
    const items = new Map([[item._id as string, toEngineItem(after.item!)]])
    for (const uid of students) {
      const events: ReplayEvent[] = after.attempts
        .filter((a) => a.uid === uid)
        .map((a, seq) => ({
          kind: "attempt",
          seq,
          atMs: a.answeredAtMs,
          itemId: a.itemId,
          mode: a.mode,
          responseType: a.responseType,
          correct: a.correct,
        }))
      const expected = replayKp(events, after.kp!, items, after.course!.settings)
      const state = after.states.find((r) => r.uid === uid && r.kpId === item.kpId)!
      expect(state.status).toBe(expected.model.status)
      expect(state.nAttempts).toBe(expected.model.nAttempts)
      expect(state.consecutiveDontKnow).toBe(expected.model.consecutiveDontKnow)
      expected.model.posterior.forEach((p, i) =>
        expect(state.posterior[i]).toBeCloseTo(p, 9)
      )
      const card = after.cards.find((r) => r.uid === uid && r.kpId === item.kpId)
      expect(card?.dueMs).toBe(expected.card?.dueMs)
      expect(card?.stability).toBe(expected.card?.stability)
    }
    // The model actually moved (the old key made these answers look wrong).
    const prev = before.find((r) => r.uid === "s1")!
    const now = after.states.find((r) => r.uid === "s1")!
    expect(now.posterior).not.toEqual(prev.posterior)
    expect(now.replayVersion).toBeGreaterThan(prev.replayVersion)

    // Republishing the same source finds nothing left to re-grade.
    const second = await s.asAdmin.action(api.dojo.studio.publish.previewPublish, {
      courseId: s.courseId,
    })
    expect(second.answerKeyChanges).toEqual([])
  })
})
