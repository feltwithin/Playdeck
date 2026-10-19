import { v } from "convex/values"

import { DEFAULT_COURSE_SETTINGS } from "../../../features/dojo/content/settings"
import { type MutationCtx, internalMutation, mutation, query } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"

/** Admin Studio: courses (docs/dojo/studio.md §2.1). */

const MAX_COURSES = 200
/** Fixed routes (`/dojo/reports`, `/studio/dojo/drafts`) a course can't shadow. */
const RESERVED_SLUGS = new Set(["reports", "drafts"])
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function cleanText(value: string, field: string, max: number): string {
  const text = value.trim()
  if (!text) fail(`${field} is required.`)
  if (text.length > max) fail(`${field} must be at most ${max} characters.`)
  return text
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    await requireDojoAdmin(ctx)
    const courses = await ctx.db.query("dojoCourses").order("desc").take(MAX_COURSES)
    return courses
  },
})

export const getBySlug = query({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    return await ctx.db
      .query("dojoCourses")
      .withIndex("by_slug", (q) => q.eq("slug", args.slug))
      .unique()
  },
})

/** A free, well-formed slug (trimmed). */
export async function checkSlug(ctx: MutationCtx, raw: string): Promise<string> {
  const slug = raw.trim()
  if (!SLUG_RE.test(slug) || slug.length > 64) {
    fail("Slug must be lowercase letters, digits and dashes (at most 64).")
  }
  if (RESERVED_SLUGS.has(slug)) fail(`"${slug}" is reserved. Pick another slug.`)
  const existing = await ctx.db
    .query("dojoCourses")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique()
  if (existing) fail(`A course with slug "${slug}" already exists.`)
  return slug
}

export const create = mutation({
  args: { title: v.string(), slug: v.string(), description: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const slug = await checkSlug(ctx, args.slug)
    const now = nowIso()
    const courseId = await ctx.db.insert("dojoCourses", {
      slug,
      title: cleanText(args.title, "Title", 120),
      description: args.description.trim().slice(0, 2000),
      status: "draft",
      isPublic: false,
      settings: DEFAULT_COURSE_SETTINGS,
      publishedVersion: 0,
      createdAt: now,
      updatedAt: now,
    })
    return { courseId, slug }
  },
})

/** Title and description. Settings change on the tuning page (studio.md §2.7, M7). */
export const update = mutation({
  args: { courseId: v.id("dojoCourses"), title: v.string(), description: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    await ctx.db.patch("dojoCourses", course._id, {
      title: cleanText(args.title, "Title", 120),
      description: args.description.trim().slice(0, 2000),
      updatedAt: nowIso(),
    })
    return null
  },
})

export const setArchived = mutation({
  args: { courseId: v.id("dojoCourses"), archived: v.boolean() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    if (args.archived) {
      // Forks read the parent's rows live; archive them first.
      const forks = await ctx.db
        .query("dojoCourses")
        .withIndex("by_fork_parentCourseId", (q) => q.eq("fork.parentCourseId", course._id))
        .take(MAX_COURSES)
      const live = forks.filter((f) => f.status !== "archived")
      if (live.length > 0) {
        fail(`Archive its forks first: ${live.map((f) => f.title).join(", ")}.`)
      }
    }
    const status = args.archived ? "archived" : course.publishedVersion > 0 ? "published" : "draft"
    await ctx.db.patch("dojoCourses", course._id, {
      status,
      ...(args.archived ? { isPublic: false } : {}),
      updatedAt: nowIso(),
    })
    return null
  },
})

export const setPublic = mutation({
  args: { courseId: v.id("dojoCourses"), isPublic: v.boolean() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    if (args.isPublic && course.status !== "published") {
      fail("Only a published course can be public.")
    }
    await ctx.db.patch("dojoCourses", course._id, { isPublic: args.isPublic, updatedAt: nowIso() })
    return null
  },
})

/** Rename a course by slug, for the playdeck-dojo skill's CLI (no admin session). */
export const renameFromSkill = internalMutation({
  args: { slug: v.string(), title: v.string() },
  handler: async (ctx, args) => {
    const course = await ctx.db
      .query("dojoCourses")
      .filter((q) => q.eq(q.field("slug"), args.slug))
      .unique()
    if (!course) fail("Course not found.")
    await ctx.db.patch("dojoCourses", course._id, {
      title: cleanText(args.title, "Title", 120),
      updatedAt: nowIso(),
    })
    return null
  },
})
