import { v } from "convex/values"

import { DEFAULT_COURSE_SETTINGS } from "../../features/dojo/content/settings"
import { internal } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import { internalAction, internalMutation, internalQuery } from "../_generated/server"
import { fail } from "../lib/identity"
import { nowIso } from "../lib/time"

import { discreteNormal } from "./engine/grid"
import { initCard } from "./engine/fsrs"
import { loadCourseTree } from "./lib/courseTree"

import { runPublish } from "./studio/publish"

/**
 * One-command test course for dev (`pnpm dojo:seed`). Internal functions run
 * through the Convex CLI's deploy key, so there is no Clerk identity to check:
 * keep these internal.
 */

const SEED_UID = "dojo-seed-script"

const topicArg = v.object({ key: v.string(), markdown: v.string() })

export const upsertCourse = internalMutation({
  args: {
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    topics: v.array(topicArg),
  },
  handler: async (ctx, args) => {
    const now = nowIso()
    let course = await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
    const courseId =
      course?._id ??
      (await ctx.db.insert("dojoCourses", {
        slug: args.slug,
        title: args.title,
        description: args.description,
        status: "draft",
        isPublic: false,
        settings: DEFAULT_COURSE_SETTINGS,
        publishedVersion: 0,
        createdAt: now,
        updatedAt: now,
      }))
    course = course ?? (await ctx.db.get("dojoCourses", courseId))
    if (!course) fail("Could not create the course.")
    if (course.title !== args.title || course.description !== args.description) {
      await ctx.db.patch("dojoCourses", courseId, {
        title: args.title,
        description: args.description,
        updatedAt: now,
      })
    }

    // Drop topics from an earlier seed so the course is exactly `args.topics`.
    const keep = new Set(args.topics.map((t) => t.key))
    const sources = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", courseId))
      .take(100)
    for (const source of sources) {
      if (!keep.has(source.topicKey)) await ctx.db.delete("dojoTopicSources", source._id)
    }

    for (const topic of args.topics) {
      const source = await ctx.db
        .query("dojoTopicSources")
        .withIndex("by_courseId_and_topicKey", (q) =>
          q.eq("courseId", courseId).eq("topicKey", topic.key)
        )
        .first()
      if (!source) {
        await ctx.db.insert("dojoTopicSources", {
          courseId,
          topicKey: topic.key,
          markdown: topic.markdown,
          updatedAt: now,
        })
      } else if (source.markdown !== topic.markdown) {
        await ctx.db.patch("dojoTopicSources", source._id, {
          markdown: topic.markdown,
          updatedAt: now,
        })
      }
    }
    return courseId
  },
})

export const makePublic = internalMutation({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course || course.status !== "published") {
      fail("Only a published course can be public.")
    }
    await ctx.db.patch("dojoCourses", course._id, { isPublic: true, updatedAt: nowIso() })
    return null
  },
})

/** Create or update the course, publish it, and make it public. Safe to re-run. */
export const seedCourse = internalAction({
  args: {
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    topics: v.array(topicArg),
  },
  handler: async (
    ctx,
    args
  ): Promise<{ slug: string; courseId: Id<"dojoCourses">; version: number; changed: boolean }> => {
    const courseId: Id<"dojoCourses"> = await ctx.runMutation(
      internal.dojo.seed.upsertCourse,
      args
    )
    const published = await runPublish(ctx, courseId, SEED_UID, null)
    await ctx.runMutation(internal.dojo.seed.makePublic, { courseId })
    return { slug: args.slug, courseId, version: published.version, changed: published.changed }
  },
})

// ── Catalog scenarios (`pnpm dojo:seed`) ──────────────────────────────────

const progressArg = v.union(
  v.literal("none"),
  v.literal("thin"),
  v.literal("low"),
  v.literal("mid"),
  v.literal("all")
)

/** Fixture KPs: how many are passed (`status`) and how much evidence there is. */
function kpPlan(progress: "none" | "thin" | "low" | "mid" | "all", index: number, count: number) {
  switch (progress) {
    case "none":
      return null
    // Too little evidence for a reading: readiness shows "???".
    case "thin":
      return index < Math.ceil(count / 4) ? { passed: false, attempts: 3 } : null
    case "low":
      return { passed: false, attempts: 6 }
    case "mid":
      return index % 2 === 0 ? { passed: true, attempts: 8 } : { passed: false, attempts: 6 }
    case "all":
      return { passed: true, attempts: 10 }
  }
}

const DAY_MS = 24 * 60 * 60 * 1000

/**
 * Enrol `uid` in a seeded course, give them `progress` on its KPs and add its
 * exams (days from now). Replaces any earlier seeded state, so re-runs converge.
 */
export const applyScenario = internalMutation({
  args: {
    courseId: v.id("dojoCourses"),
    uid: v.string(),
    enroll: v.boolean(),
    progress: progressArg,
    exams: v.array(v.object({ title: v.string(), inDays: v.number() })),
  },
  handler: async (ctx, args) => {
    const now = Date.now()
    const courseId = args.courseId

    const states = await ctx.db
      .query("dojoKpStates")
      .withIndex("by_uid_and_courseId_and_status", (q) =>
        q.eq("uid", args.uid).eq("courseId", courseId)
      )
      .take(200)
    for (const row of states) await ctx.db.delete("dojoKpStates", row._id)
    const cards = await ctx.db
      .query("dojoCards")
      .withIndex("by_uid_and_courseId_and_dueMs", (q) =>
        q.eq("uid", args.uid).eq("courseId", courseId)
      )
      .take(200)
    for (const row of cards) await ctx.db.delete("dojoCards", row._id)
    const exams = await ctx.db
      .query("dojoExams")
      .withIndex("by_courseId_and_classId_and_dateMs", (q) =>
        q.eq("courseId", courseId).eq("classId", undefined)
      )
      .take(20)
    for (const row of exams) await ctx.db.delete("dojoExams", row._id)

    const enrolment = await ctx.db
      .query("dojoEnrollments")
      .withIndex("by_uid_and_courseId", (q) => q.eq("uid", args.uid).eq("courseId", courseId))
      .first()
    if (enrolment && !args.enroll) await ctx.db.delete("dojoEnrollments", enrolment._id)
    if (!enrolment && args.enroll) {
      await ctx.db.insert("dojoEnrollments", {
        uid: args.uid,
        courseId,
        startedAt: nowIso(),
        lastActiveMs: now,
      })
    }
    if (!args.enroll) return null

    const tree = await loadCourseTree(ctx, courseId)
    const retention = DEFAULT_COURSE_SETTINGS.fsrsRequestRetention
    for (const [i, kp] of tree.kps.entries()) {
      const plan = kpPlan(args.progress, i, tree.kps.length)
      if (!plan) continue
      await ctx.db.insert("dojoKpStates", {
        uid: args.uid,
        courseId,
        kpId: kp._id,
        status: plan.passed ? "passed" : "learning",
        posterior: plan.passed ? discreteNormal(2.5, 0.5) : discreteNormal(-0.6, 0.8),
        nAttempts: plan.attempts,
        consecutiveDontKnow: 0,
        easyRemaining: 0,
        consecutiveReviewIncorrect: 0,
        lastAttemptMs: now - DAY_MS,
        passedAtMs: plan.passed ? now - 2 * DAY_MS : undefined,
        replayVersion: 0,
      })
      if (plan.passed) {
        // Fully "all": a long-lived memory so readiness reads 100% at the exam.
        const card =
          args.progress === "all"
            ? {
                ...initCard(now, retention),
                stability: 5000,
                scheduledDays: 5000,
                dueMs: now + 5000 * DAY_MS,
                lastReviewMs: now,
              }
            : initCard(now - 2 * DAY_MS, retention)
        await ctx.db.insert("dojoCards", { uid: args.uid, courseId, kpId: kp._id, ...card })
      }
    }

    for (const exam of args.exams) {
      await ctx.db.insert("dojoExams", {
        courseId,
        title: exam.title,
        dateMs: now + exam.inDays * DAY_MS,
        topics: tree.topics.map((t) => ({ topicId: t._id, weight: 1 })),
        aggregation: "min",
      })
    }
    return null
  },
})

/** Dev convenience: the signed-in student the scenarios should belong to. */
export const guessUid = internalQuery({
  args: {},
  handler: async (ctx) => {
    const enrolled = await ctx.db.query("dojoEnrollments").order("desc").first()
    if (enrolled) return enrolled.uid
    const member = await ctx.db.query("classMembers").order("desc").first()
    return member?.uid ?? null
  },
})

/** A published, public course with no topics: a card with nothing to practise. */
export const upsertEmptyCourse = internalMutation({
  args: { slug: v.string(), title: v.string(), description: v.string() },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
    if (existing) {
      await ctx.db.patch("dojoCourses", existing._id, {
        title: args.title,
        description: args.description,
      })
      return existing._id
    }
    const now = nowIso()
    return await ctx.db.insert("dojoCourses", {
      slug: args.slug,
      title: args.title,
      description: args.description,
      status: "published",
      isPublic: true,
      settings: DEFAULT_COURSE_SETTINGS,
      publishedVersion: 1,
      createdAt: now,
      updatedAt: now,
    })
  },
})

const scenarioArg = v.object({
  slug: v.string(),
  title: v.string(),
  description: v.string(),
  /** No topics at all: nothing to practise yet. */
  empty: v.boolean(),
  enroll: v.boolean(),
  progress: progressArg,
  exams: v.array(v.object({ title: v.string(), inDays: v.number() })),
})

/**
 * Seed one course per catalog variation for `uid` (default: the most recent
 * student on this deployment) so every card state can be seen on /dojo.
 */
export const seedScenarios = internalAction({
  args: {
    uid: v.optional(v.string()),
    topics: v.array(topicArg),
    scenarios: v.array(scenarioArg),
  },
  handler: async (ctx, args): Promise<{ uid: string; slugs: string[] }> => {
    const uid: string | null = args.uid ?? (await ctx.runQuery(internal.dojo.seed.guessUid, {}))
    if (!uid) fail("No student found. Pass a uid, or sign in to Dojo once first.")

    const slugs: string[] = []
    for (const s of args.scenarios) {
      let courseId: Id<"dojoCourses">
      if (s.empty) {
        courseId = await ctx.runMutation(internal.dojo.seed.upsertEmptyCourse, {
          slug: s.slug,
          title: s.title,
          description: s.description,
        })
      } else {
        courseId = await ctx.runMutation(internal.dojo.seed.upsertCourse, {
          slug: s.slug,
          title: s.title,
          description: s.description,
          topics: args.topics,
        })
        await runPublish(ctx, courseId, SEED_UID, null)
        await ctx.runMutation(internal.dojo.seed.makePublic, { courseId })
      }
      await ctx.runMutation(internal.dojo.seed.applyScenario, {
        courseId,
        uid,
        enroll: s.enroll,
        progress: s.progress,
        exams: s.exams,
      })
      slugs.push(s.slug)
    }
    return { uid, slugs }
  },
})
