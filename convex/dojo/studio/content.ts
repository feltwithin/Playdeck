import { v } from "convex/values"

import { hashSource } from "../../../features/dojo/content/compile-course"
import { KEY_RE } from "../../../features/dojo/content/parse-topic"
import type { Doc } from "../../_generated/dataModel"
import { mutation, query, type QueryCtx } from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"
import { requireDojoAdmin } from "../lib/access"

/** Admin Studio: topic sources (docs/dojo/studio.md §2.4). */

/** data-model.md §6: a course has at most 60 topics. */
export const MAX_TOPICS = 150
/** Leaves headroom under Convex's 1 MB document limit. */
export const MAX_SOURCE_BYTES = 900_000

function starterMarkdown(topicKey: string, title: string, order: number): string {
  return `---
topic: ${topicKey}
title: ${title}
order: ${order}
kps:
  - key: ${topicKey}-first
    title: First knowledge point
mistakes: {}
---

# Lesson: full
:: id=${topicKey}-L1 minutes=10

## Introduction
:: role=tutorial

Explain the topic here.

---

## Example
:: role=example kp=${topicKey}-first

A worked example.

---

# Practice

:: id=${topicKey}-001 kp=${topicKey}-first d=1
? A first practice question.

**Answer:** 1
**Explain:** Why the answer is 1.
`
}

/** A fork's extension source: items and lessons for a parent topic (docs/dojo/forks.md). */
function extensionMarkdown(parentTopicKey: string, kpKey: string, idPrefix: string): string {
  return `---
extends: ${parentTopicKey}
mistakes: {}
---

# Practice

:: id=${idPrefix}-001 kp=${kpKey} d=1
? A first extra practice question.

**Answer:** 1
**Explain:** Why the answer is 1.
`
}

/** `extends:` in a source's front matter, without a full parse. */
function extendsKeyOf(markdown: string): string | null {
  const front = /^\s*---\s*\n([\s\S]*?)\n---\s*$/m.exec(markdown)
  return front ? (/^extends:\s*(\S+)\s*$/m.exec(front[1])?.[1] ?? null) : null
}

/** A parent topic of this fork, by key (non-retired). */
async function parentTopic(
  ctx: QueryCtx,
  course: Doc<"dojoCourses">,
  topicKey: string
): Promise<Doc<"dojoTopics"> | null> {
  if (!course.fork) return null
  const parentId = course.fork.parentCourseId
  const row = await ctx.db
    .query("dojoTopics")
    .withIndex("by_courseId_and_key", (q) => q.eq("courseId", parentId).eq("key", topicKey))
    .unique()
  return row && !row.retired ? row : null
}

export const listTopicSources = query({
  args: { courseId: v.id("dojoCourses") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const rows = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", args.courseId))
      .take(MAX_TOPICS)
    return rows.map((row) => ({
      _id: row._id,
      topicKey: row.topicKey,
      extends: extendsKeyOf(row.markdown) != null,
      updatedAt: row.updatedAt,
      published: row.publishedHash != null,
      unpublishedChanges: row.publishedHash !== hashSource(row.markdown),
    }))
  },
})

export const getTopicSource = query({
  args: { courseId: v.id("dojoCourses"), topicKey: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    return await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) =>
        q.eq("courseId", args.courseId).eq("topicKey", args.topicKey)
      )
      .unique()
  },
})

export const createTopic = mutation({
  args: { courseId: v.id("dojoCourses"), topicKey: v.string(), title: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    const topicKey = args.topicKey.trim()
    if (!KEY_RE.test(topicKey) || topicKey.length > 64) {
      fail("Topic key must be lowercase letters, digits and dashes (at most 64).")
    }
    const title = args.title.trim().replace(/\n/g, " ")
    if (!title) fail("Title is required.")
    const existing = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", course._id))
      .take(MAX_TOPICS + 1)
    if (existing.some((row) => row.topicKey === topicKey)) {
      fail(`Topic "${topicKey}" already exists.`)
    }
    if (existing.length >= MAX_TOPICS) fail(`A course can have at most ${MAX_TOPICS} topics.`)
    if (await parentTopic(ctx, course, topicKey)) {
      fail(`"${topicKey}" is a parent topic. Use "Add to a parent topic" instead.`)
    }
    await ctx.db.insert("dojoTopicSources", {
      courseId: course._id,
      topicKey,
      markdown: starterMarkdown(topicKey, JSON.stringify(title), existing.length + 1),
      updatedAt: nowIso(),
    })
    return { topicKey }
  },
})

/** A fork's extension source for one parent topic (at most one per topic). */
export const createExtension = mutation({
  args: { courseId: v.id("dojoCourses"), topicKey: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const course = await ctx.db.get("dojoCourses", args.courseId)
    if (!course) fail("Course not found.")
    if (!course.fork) fail("Only a fork can add to a parent topic.")
    const topic = await parentTopic(ctx, course, args.topicKey)
    if (!topic) fail("The parent course has no such topic.")
    const existing = await ctx.db
      .query("dojoTopicSources")
      .withIndex("by_courseId_and_topicKey", (q) => q.eq("courseId", course._id))
      .take(MAX_TOPICS + 1)
    if (existing.some((row) => row.topicKey === topic.key)) {
      fail(`This fork already adds to "${topic.key}".`)
    }
    if (existing.length >= MAX_TOPICS) fail(`A course can have at most ${MAX_TOPICS} topics.`)
    const firstKp = await ctx.db
      .query("dojoKps")
      .withIndex("by_topicId_and_order", (q) => q.eq("topicId", topic._id))
      .first()
    await ctx.db.insert("dojoTopicSources", {
      courseId: course._id,
      topicKey: topic.key,
      // Ids share one namespace with the parent, so prefix them with the fork.
      markdown: extensionMarkdown(topic.key, firstKp?.key ?? "kp", `${course.slug}-${topic.key}`),
      updatedAt: nowIso(),
    })
    return { topicKey: topic.key }
  },
})

/**
 * Autosaved draft. Saved even when it doesn't parse; publish reports errors
 * (including a front-matter `topic:` that doesn't match `topicKey`).
 */
export const saveTopicSource = mutation({
  args: { sourceId: v.id("dojoTopicSources"), markdown: v.string() },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const source = await ctx.db.get("dojoTopicSources", args.sourceId)
    if (!source) fail("Topic not found.")
    if (new TextEncoder().encode(args.markdown).length > MAX_SOURCE_BYTES) {
      fail("This topic is too large. Split it into two topics.")
    }
    if (source.markdown === args.markdown) return null
    await ctx.db.patch("dojoTopicSources", source._id, { markdown: args.markdown, updatedAt: nowIso() })
    return null
  },
})

/** Only a never-published topic can be deleted (published content is retired, not removed). */
export const deleteTopicSource = mutation({
  args: { sourceId: v.id("dojoTopicSources") },
  handler: async (ctx, args) => {
    await requireDojoAdmin(ctx)
    const source = await ctx.db.get("dojoTopicSources", args.sourceId)
    if (!source) fail("Topic not found.")
    if (source.publishedHash != null) fail("A published topic can't be deleted.")
    await ctx.db.delete("dojoTopicSources", source._id)
    return null
  },
})
