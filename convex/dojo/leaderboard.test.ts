/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { api } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import schema from "../schema"

const modules = import.meta.glob("/convex/**/*.ts")

beforeEach(() => {
  vi.stubEnv("DOJO_ADMIN_UIDS", "admin")
})
afterEach(() => {
  vi.unstubAllEnvs()
})

async function setup() {
  const t = convexTest(schema, modules)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const asStudent = t.withIdentity({ tokenIdentifier: "student" })
  const create = (slug: string) =>
    asAdmin.mutation(api.dojo.studio.courses.create, { title: slug, slug, description: "" })
  const { courseId } = await create("statistics")
  const { courseId: otherId } = await create("calculus")
  const { courseId: forkId } = await create("statistics-fork")
  await t.run(async (ctx) => {
    await ctx.db.patch("dojoCourses", forkId, {
      fork: {
        parentCourseId: courseId,
        disabledTopicIds: [],
        disabledKpIds: [],
        disabledLessonIds: [],
        disabledItemIds: [],
      },
    })
  })
  const day = (uid: string, d: string, courseXp: Record<Id<"dojoCourses">, number>) =>
    t.run(async (ctx) => {
      const xp = Object.values(courseXp).reduce((a, b) => a + b, 0)
      await ctx.db.insert("dojoDailyActivity", {
        uid,
        day: d,
        xp,
        goalXp: 10,
        goalLocked: false,
        courseXp,
        reviews: 0,
        passes: 0,
      })
    })
  await day("ann", "2026-10-01", { [courseId]: 10 })
  await day("ann", "2026-10-03", { [courseId]: 5, [otherId]: 50 })
  await day("bob", "2026-10-02", { [courseId]: 15 })
  await day("cat", "2026-10-02", { [courseId]: 4 })
  await day("cat", "2026-10-09", { [courseId]: 40 })
  await day("dan", "2026-10-02", { [otherId]: 30 })
  await t.run(async (ctx) => {
    await ctx.db.insert("studentNames", { uid: "ann", fullName: "Ann Lee", updatedAt: "" })
  })
  return { asAdmin, asStudent, courseId, otherId, forkId }
}

describe("xpLeaderboard", () => {
  test("ranks by the course's XP in the range, ties sharing a rank", async () => {
    const { asAdmin, courseId } = await setup()
    const board = await asAdmin.query(api.dojo.studio.leaderboard.xpLeaderboard, {
      courseId,
      from: "2026-10-01",
      till: "2026-10-03",
    })
    expect(board.truncated).toBe(false)
    expect(board.rows).toEqual([
      { rank: 1, uid: "ann", name: "Ann Lee", xp: 15, activeDays: 2 },
      { rank: 1, uid: "bob", name: "Student bob", xp: 15, activeDays: 1 },
      { rank: 3, uid: "cat", name: "Student cat", xp: 4, activeDays: 1 },
    ])
  })

  test("bounds are inclusive and other courses' XP is left out", async () => {
    const { asAdmin, courseId, otherId } = await setup()
    const one = await asAdmin.query(api.dojo.studio.leaderboard.xpLeaderboard, {
      courseId,
      from: "2026-10-09",
      till: "2026-10-09",
    })
    expect(one.rows.map((r) => [r.uid, r.xp])).toEqual([["cat", 40]])
    const other = await asAdmin.query(api.dojo.studio.leaderboard.xpLeaderboard, {
      courseId: otherId,
      from: "2026-10-01",
      till: "2026-10-31",
    })
    expect(other.rows.map((r) => [r.uid, r.xp])).toEqual([["ann", 50], ["dan", 30]])
  })

  test("a fork ranks by its parent's progress", async () => {
    const { asAdmin, forkId } = await setup()
    const board = await asAdmin.query(api.dojo.studio.leaderboard.xpLeaderboard, {
      courseId: forkId,
      from: "2026-10-01",
      till: "2026-10-31",
    })
    expect(board.rows.map((r) => [r.uid, r.xp])).toEqual([["cat", 44], ["ann", 15], ["bob", 15]])
  })

  test("rejects bad ranges and non-admins", async () => {
    const { asAdmin, asStudent, courseId } = await setup()
    const q = api.dojo.studio.leaderboard.xpLeaderboard
    await expect(asAdmin.query(q, { courseId, from: "2026-10-05", till: "2026-10-01" })).rejects.toThrow(
      "on or before"
    )
    await expect(asAdmin.query(q, { courseId, from: "2025-01-01", till: "2026-10-01" })).rejects.toThrow(
      "at most"
    )
    await expect(asAdmin.query(q, { courseId, from: "Oct 1", till: "2026-10-01" })).rejects.toThrow(
      "YYYY-MM-DD"
    )
    await expect(asStudent.query(q, { courseId, from: "2026-10-01", till: "2026-10-03" })).rejects.toThrow(
      "Dojo admins"
    )
  })
})
