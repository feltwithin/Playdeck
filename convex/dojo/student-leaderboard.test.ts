/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import { api } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import schema from "../schema"
import { leaderboardWeek } from "./engine/xp"

const modules = import.meta.glob("/convex/**/*.ts")

beforeEach(() => {
  vi.stubEnv("DOJO_ADMIN_UIDS", "admin")
  vi.stubEnv("DOJO_ENABLED", "true")
})
afterEach(() => {
  vi.unstubAllEnvs()
})

async function setup() {
  const t = convexTest(schema, modules)
  const asAdmin = t.withIdentity({ tokenIdentifier: "admin" })
  const as = (uid: string) => t.withIdentity({ tokenIdentifier: uid })
  const create = async (slug: string) => {
    const { courseId } = await asAdmin.mutation(api.dojo.studio.courses.create, {
      title: slug,
      slug,
      description: "",
    })
    await t.run(async (ctx) => {
      await ctx.db.patch("dojoCourses", courseId, {
        status: "published",
        publishedVersion: 1,
        isPublic: true,
      })
    })
    return courseId
  }
  const courseId = await create("statistics")
  const otherId = await create("calculus")
  const day = (uid: string, d: string, courseXp: Record<Id<"dojoCourses">, number>) =>
    t.run(async (ctx) => {
      await ctx.db.insert("dojoDailyActivity", {
        uid,
        day: d,
        xp: Object.values(courseXp).reduce((a, b) => a + b, 0),
        goalXp: 10,
        goalLocked: false,
        courseXp,
        reviews: 0,
        passes: 0,
      })
    })
  // The week of Monday 2026-10-19 to Sunday 2026-10-25.
  await day("ann", "2026-10-19", { [courseId]: 10 })
  await day("ann", "2026-10-25", { [courseId]: 5, [otherId]: 50 })
  await day("bob", "2026-10-21", { [courseId]: 30 })
  await day("bob", "2026-10-18", { [courseId]: 100 })
  await day("cat", "2026-10-26", { [courseId]: 100 })
  await t.run(async (ctx) => {
    await ctx.db.insert("studentNames", { uid: "ann", fullName: "Ann Lee", updatedAt: "" })
  })
  return { t, as, courseId, otherId }
}

describe("leaderboardWeek", () => {
  test("runs Monday to Sunday in UTC+7", () => {
    // Sunday 2026-10-25 23:59 and Monday 2026-10-26 00:00, Vietnam time.
    const sunday = Date.parse("2026-10-25T23:59:00+07:00")
    const monday = Date.parse("2026-10-26T00:00:00+07:00")
    expect(leaderboardWeek(sunday)).toEqual({ from: "2026-10-19", till: "2026-10-25", endsAtMs: monday })
    expect(leaderboardWeek(monday).from).toBe("2026-10-26")
  })
})

describe("weekly leaderboard", () => {
  test("ranks this week's course XP by username only", async () => {
    const { as, courseId } = await setup()
    await as("bob").mutation(api.dojo.student.leaderboard.setUsername, { username: "bobby" })
    const board = await as("ann").query(api.dojo.student.leaderboard.weekly, {
      courseId,
      weekStart: "2026-10-19",
    })
    expect(board).toEqual({
      rows: [
        { rank: 1, username: "bobby", xp: 30, isMe: false },
        { rank: 2, username: "Anonymous learner", xp: 15, isMe: true },
      ],
      me: null,
    })
    expect(JSON.stringify(board)).not.toMatch(/Ann Lee|"ann"|"bob"/)
  })

  test("rejects a week that doesn't start on Monday", async () => {
    const { as, courseId } = await setup()
    await expect(
      as("ann").query(api.dojo.student.leaderboard.weekly, { courseId, weekStart: "2026-10-20" })
    ).rejects.toThrow("Monday")
  })
})

describe("usernames", () => {
  test("are unique regardless of case and can be changed", async () => {
    const { as } = await setup()
    const set = api.dojo.student.leaderboard.setUsername
    const mine = api.dojo.student.leaderboard.myUsername
    expect(await as("ann").query(mine, {})).toBeNull()
    await as("ann").mutation(set, { username: " Annie " })
    expect(await as("ann").query(mine, {})).toBe("Annie")
    await expect(as("bob").mutation(set, { username: "ANNIE" })).rejects.toThrow("taken")
    await as("ann").mutation(set, { username: "annie" })
    await as("ann").mutation(set, { username: "ann_lee" })
    await as("bob").mutation(set, { username: "Annie" })
    expect(await as("bob").query(mine, {})).toBe("Annie")
    await expect(as("cat").mutation(set, { username: "a b" })).rejects.toThrow("letters")
    await expect(as("cat").mutation(set, { username: "ab" })).rejects.toThrow("at least")
  })
})
