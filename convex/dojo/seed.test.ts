/// <reference types="vite/client" />
// @vitest-environment edge-runtime
import rateLimiterTest from "@convex-dev/rate-limiter/test"
import { convexTest } from "convex-test"
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest"

import binomialMd from "../../features/dojo/content/fixtures/binomial.md?raw"
import combinationsMd from "../../features/dojo/content/fixtures/combinations.md?raw"
import { api, internal } from "../_generated/api"
import schema from "../schema"

const modules = import.meta.glob("/convex/**/*.ts")

const seedArgs = {
  slug: "statistics",
  title: "Statistics",
  description: "Test course",
  topics: [
    { key: "binomial", markdown: binomialMd },
    { key: "combinations", markdown: combinationsMd },
  ],
}

beforeEach(() => {
  vi.stubEnv("DOJO_ADMIN_UIDS", "admin")
  vi.stubEnv("DOJO_ENABLED", "true")
})
afterEach(() => vi.unstubAllEnvs())

describe("dojo seed", () => {
  test("publishes a public course a student with no class can practise", async () => {
    const t = convexTest(schema, modules)
    rateLimiterTest.register(t)
    const seeded = await t.action(internal.dojo.seed.seedCourse, seedArgs)
    expect(seeded.version).toBe(1)

    const asStudent = t.withIdentity({ tokenIdentifier: "no-class-student" })
    const catalog = await asStudent.query(api.dojo.student.catalog.listCourses, {})
    expect(catalog.explore.map((c) => c.slug)).toEqual(["statistics"])

    await asStudent.mutation(api.dojo.student.catalog.enroll, { courseId: seeded.courseId })
    // Questions before lessons (Learn First would open with a lesson card).
    await asStudent.mutation(api.dojo.student.focus.setLearnFirst, { on: false })
    const served = await asStudent.mutation(api.dojo.student.practice.serveNext, {
      courseId: seeded.courseId,
    })
    expect(served.kind).toBe("item")
  })

  test("re-running changes nothing", async () => {
    const t = convexTest(schema, modules)
    await t.action(internal.dojo.seed.seedCourse, seedArgs)
    const again = await t.action(internal.dojo.seed.seedCourse, seedArgs)
    expect(again).toMatchObject({ version: 1, changed: false })
    const courses = await t.run((ctx) => ctx.db.query("dojoCourses").collect())
    expect(courses).toHaveLength(1)
  })

  test("scenarios cover every catalog variation", async () => {
    const t = convexTest(schema, modules)
    rateLimiterTest.register(t)
    const sc = (
      slug: string,
      rest: Partial<{
        empty: boolean
        enroll: boolean
        progress: "none" | "thin" | "low" | "mid" | "all"
        exams: { title: string; inDays: number }[]
      }> = {}
    ) => ({
      slug,
      title: slug,
      description: "",
      empty: false,
      enroll: true,
      progress: "none" as const,
      exams: [],
      ...rest,
    })
    await t.action(internal.dojo.seed.seedScenarios, {
      uid: "student-1",
      topics: seedArgs.topics,
      scenarios: [
        sc("out", { enroll: false }),
        sc("empty", { empty: true }),
        sc("unsure", { progress: "thin", exams: [{ title: "Mid", inDays: 3 }] }),
        sc("ready", { progress: "all", exams: [{ title: "Final", inDays: 4 }] }),
      ],
    })

    const asStudent = t.withIdentity({ tokenIdentifier: "student-1" })
    const catalog = await asStudent.query(api.dojo.student.catalog.listCourses, {})
    expect(catalog.explore.map((c) => c.slug)).toEqual(["out"])
    const mine = Object.fromEntries(catalog.mine.map((c) => [c.slug, c]))
    expect(mine.empty.total).toBe(0)
    expect(mine.ready.passed).toBe(mine.ready.total)

    const { exams } = await asStudent.query(api.dojo.student.status.getStatus, {
      nowMs: Date.now(),
    })
    const bySlug = Object.fromEntries(exams.map((e) => [e.courseSlug, e]))
    expect(bySlug.unsure.readiness).toBeNull()
    expect(Math.round(bySlug.ready.readiness! * 100)).toBe(100)
  })
})
