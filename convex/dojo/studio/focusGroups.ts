import { v } from "convex/values"

import type { Doc, Id } from "../../_generated/dataModel"
import {
  type MutationCtx,
  type QueryCtx,
  internalMutation,
  internalQuery,
  mutation,
  query,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"
import { loadCourseTree } from "../lib/courseTree"
import {
  type FocusGroups,
  type GroupInput,
  knownTopicKeys,
  validateGroups,
} from "../lib/focusGroups"

/**
 * "Change focus" groups (studio.md §2.4): the author's chapters or lectures,
 * each a set of topics students can pick as one focus. Off until enabled.
 */

const groupInputValidator = v.object({
  key: v.optional(v.string()),
  title: v.string(),
  topicKeys: v.array(v.string()),
})

/** The course's own groups, else (for a fork) its parent's, marked inherited. */
async function effectiveGroups(
  ctx: QueryCtx | MutationCtx,
  course: Doc<"dojoCourses">
): Promise<{ focusGroups: FocusGroups | null; inherited: boolean }> {
  if (course.focusGroups) return { focusGroups: course.focusGroups, inherited: false }
  if (!course.fork) return { focusGroups: null, inherited: false }
  const parent = await ctx.db.get("dojoCourses", course.fork.parentCourseId)
  return { focusGroups: parent?.focusGroups ?? null, inherited: parent?.focusGroups != null }
}

async function requireCourse(
  ctx: QueryCtx | MutationCtx,
  courseId: Id<"dojoCourses">
): Promise<Doc<"dojoCourses">> {
  const course = await ctx.db.get("dojoCourses", courseId)
  if (!course) fail("Course not found.")
  return course
}

/** The groups, the topics a group can pick, and any keys not published yet. */
export const get = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await requireCourse(ctx, args.courseId)
    const { focusGroups, inherited } = await effectiveGroups(ctx, course)
    const tree = await loadCourseTree(ctx, course._id)
    const published = new Set(tree.topics.map((t) => t.key))
    const unpublished = [...(await knownTopicKeys(ctx, course))].filter(
      (k) => !published.has(k)
    )
    return {
      enabled: focusGroups?.enabled ?? false,
      inherited,
      groups: focusGroups?.groups ?? [],
      topics: tree.topics.map((t) => ({ key: t.key, title: t.title })),
      unpublishedTopicKeys: unpublished.sort(),
    }
  },
})

async function save(
  ctx: MutationCtx,
  course: Doc<"dojoCourses">,
  next: { enabled?: boolean; groups?: GroupInput[] }
): Promise<FocusGroups> {
  const { focusGroups } = await effectiveGroups(ctx, course)
  const groups =
    next.groups !== undefined
      ? await validateGroups(ctx, course, next.groups)
      : (focusGroups?.groups ?? [])
  const value: FocusGroups = {
    enabled: next.enabled ?? focusGroups?.enabled ?? false,
    groups,
  }
  await ctx.db.patch("dojoCourses", course._id, { focusGroups: value, updatedAt: nowIso() })
  return value
}

export const setEnabled = mutation({
  args: { courseId: v.id("dojoCourses"), enabled: v.boolean() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    await save(ctx, await requireCourse(ctx, args.courseId), { enabled: args.enabled })
    return null
  },
})

/** Replaces the whole list (order = display order). */
export const saveGroups = mutation({
  args: { courseId: v.id("dojoCourses"), groups: v.array(groupInputValidator) },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    await save(ctx, await requireCourse(ctx, args.courseId), { groups: args.groups })
    return null
  },
})

// ---------------------------------------------------------------------------
// For the skill (internal; `npx convex run [--prod] dojo/studio/focusGroups:<fn>`)
// ---------------------------------------------------------------------------

async function courseBySlug(ctx: QueryCtx | MutationCtx, slug: string) {
  const course = await ctx.db
    .query("dojoCourses")
    .withIndex("by_slug", (q) => q.eq("slug", slug))
    .unique()
  if (!course) fail(`No course "${slug}".`)
  return course
}

export const listForSkill = internalQuery({
  args: { slug: v.string() },
  handler: async (ctx, args) => {
    const course = await courseBySlug(ctx, args.slug)
    const { focusGroups, inherited } = await effectiveGroups(ctx, course)
    return { ...(focusGroups ?? { enabled: false, groups: [] }), inherited }
  },
})

/**
 * Replace a course's groups from the agent: `groups` in display order, each
 * naming its topics by key. A group keeps its key (and students' saved
 * choices) when `key` or its title matches an existing one.
 */
export const setFromSkill = internalMutation({
  args: {
    slug: v.string(),
    enabled: v.optional(v.boolean()),
    groups: v.array(
      v.object({
        key: v.optional(v.string()),
        title: v.string(),
        topics: v.array(v.string()),
      })
    ),
  },
  handler: async (ctx, args) => {
    const course = await courseBySlug(ctx, args.slug)
    return await save(ctx, course, {
      ...(args.enabled !== undefined ? { enabled: args.enabled } : {}),
      groups: args.groups.map((g) => ({ key: g.key, title: g.title, topicKeys: g.topics })),
    })
  },
})
