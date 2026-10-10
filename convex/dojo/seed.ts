import { v } from "convex/values"

import { DEFAULT_COURSE_SETTINGS } from "../../features/dojo/content/settings"
import { internal } from "../_generated/api"
import type { Id } from "../_generated/dataModel"
import { internalAction, internalMutation } from "../_generated/server"
import { fail } from "../lib/identity"
import { nowIso } from "../lib/time"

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
