import { v } from "convex/values"

import { internal } from "./_generated/api"
import type { Doc, Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { internalMutation, mutation, query } from "./_generated/server"
import type { AppCtx } from "./lib/identity"
import { fail, requireUser } from "./lib/identity"
import { nowIso } from "./lib/time"
import schema from "./schema"
import { STUDENT_ID_PATTERN } from "./studentProfiles"

const MAX_SETS = 200
const MAX_REVIEWS_PER_SET = 500

/** A result as sent by the importer: a review minus the fields the server owns. */
const importedResult = schema.tables.reviews.validator.omit(
  "reviewSetId",
  "classId"
)

async function requireOwnedClass(
  ctx: AppCtx,
  classId: Id<"classes">,
  uid: string
): Promise<Doc<"classes">> {
  const klass = await ctx.db.get("classes", classId)
  if (!klass || klass.ownerId !== uid) fail("Class not found.")
  return klass
}

async function requireOwnedSet(
  ctx: AppCtx,
  reviewSetId: Id<"reviewSets">,
  uid: string
): Promise<Doc<"reviewSets">> {
  const set = await ctx.db.get("reviewSets", reviewSetId)
  if (!set) fail("Review set not found.")
  await requireOwnedClass(ctx, set.classId, uid)
  return set
}

/** The set a Gradrr assignment lands in: its own set, or the one it was merged into. */
async function findSetForAssignment(
  ctx: AppCtx,
  classId: Id<"classes">,
  sourceAssignmentId: number
): Promise<Doc<"reviewSets"> | null> {
  const direct = await ctx.db
    .query("reviewSets")
    .withIndex("by_classId_and_sourceAssignmentId", (q) =>
      q.eq("classId", classId).eq("sourceAssignmentId", sourceAssignmentId)
    )
    .first()
  if (direct) return direct
  const sets = await ctx.db
    .query("reviewSets")
    .withIndex("by_classId_and_updatedAt", (q) => q.eq("classId", classId))
    .take(MAX_SETS)
  return (
    sets.find((s) => s.mergedAssignmentIds?.includes(sourceAssignmentId)) ??
    null
  )
}

/** The caller's student ID, if they're a member of the class and have one. */
async function memberStudentId(
  ctx: AppCtx,
  classId: Id<"classes">,
  uid: string
): Promise<string | null> {
  const membership = await ctx.db
    .query("classMembers")
    .withIndex("by_classId_and_uid", (q) =>
      q.eq("classId", classId).eq("uid", uid)
    )
    .first()
  if (!membership) return null
  const profile = await ctx.db
    .query("studentProfiles")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .unique()
  return profile?.studentId ?? null
}

async function setReviews(ctx: AppCtx, reviewSetId: Id<"reviewSets">) {
  return await ctx.db
    .query("reviews")
    .withIndex("by_reviewSetId_and_studentId", (q) =>
      q.eq("reviewSetId", reviewSetId)
    )
    .take(MAX_REVIEWS_PER_SET)
}

async function deleteReviews(
  ctx: MutationCtx,
  reviews: Doc<"reviews">[],
  keepImages: Set<Id<"_storage">> = new Set()
) {
  for (const review of reviews) {
    for (const page of review.pages) {
      for (const imageId of [page.full, page.thumb]) {
        if (!keepImages.has(imageId)) await ctx.storage.delete(imageId)
      }
    }
    await ctx.db.delete("reviews", review._id)
  }
}

/** Remove every review set in a class (used when the class is deleted). */
export async function deleteClassReviews(
  ctx: MutationCtx,
  classId: Id<"classes">
) {
  const sets = await ctx.db
    .query("reviewSets")
    .withIndex("by_classId_and_updatedAt", (q) => q.eq("classId", classId))
    .take(MAX_SETS)
  for (const set of sets) {
    await deleteReviews(ctx, await setReviews(ctx, set._id))
    await ctx.db.delete("reviewSets", set._id)
  }
}

// ---------------------------------------------------------------------------
// Teacher
// ---------------------------------------------------------------------------

export const generateUploadUrl = mutation({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    return await ctx.storage.generateUploadUrl()
  },
})

/** Uploads younger than this may belong to an import still in progress. */
const ORPHAN_GRACE_MS = 60 * 60 * 1000
const MAX_DISCARD = 1000
const SWEEP_BATCH = 200
/** How far back each hourly sweep looks; the overlap covers a missed run. */
const SWEEP_WINDOW_MS = 3 * 60 * 60 * 1000

async function referencedImages(ctx: AppCtx, classId?: Id<"classes">) {
  const refs = new Set<Id<"_storage">>()
  const reviews = classId
    ? ctx.db
        .query("reviews")
        .withIndex("by_classId_and_studentId", (q) => q.eq("classId", classId))
    : ctx.db.query("reviews")
  for await (const review of reviews) {
    for (const page of review.pages) {
      refs.add(page.full)
      refs.add(page.thumb)
    }
  }
  return refs
}

/**
 * Delete photos uploaded for an import that then failed. Only recent files no
 * review points to are removed, so this can't touch photos in use.
 */
export const discardUploads = mutation({
  args: { classId: v.id("classes"), storageIds: v.array(v.id("_storage")) },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    if (args.storageIds.length > MAX_DISCARD) fail("Too many files.")
    const inUse = await referencedImages(ctx)
    const cutoff = Date.now() - ORPHAN_GRACE_MS
    for (const id of new Set(args.storageIds)) {
      if (inUse.has(id)) continue
      const figure = await ctx.db
        .query("dojoFigures")
        .withIndex("by_storageId", (q) => q.eq("storageId", id))
        .first()
      if (figure) continue
      const file = await ctx.db.system.get("_storage", id)
      if (file && file._creationTime > cutoff) await ctx.storage.delete(id)
    }
    return null
  },
})

/**
 * Hourly safety net for uploads that outlived their import (closed tab, lost
 * connection): delete stored files that no review references.
 */
export const sweepOrphanUploads = internalMutation({
  args: { after: v.optional(v.number()) },
  handler: async (ctx, args) => {
    const cutoff = Date.now() - ORPHAN_GRACE_MS
    // Earlier runs checked everything older, so only the last few hours count.
    const from = Math.max(args.after ?? 0, cutoff - SWEEP_WINDOW_MS)
    const files = await ctx.db.system
      .query("_storage")
      .withIndex("by_creation_time", (q) =>
        q.gt("_creationTime", from).lt("_creationTime", cutoff)
      )
      .take(SWEEP_BATCH)
    if (files.length === 0) return null
    const inUse = await referencedImages(ctx)
    for (const file of files) {
      if (inUse.has(file._id)) continue
      // Dojo figures share file storage; they are never orphans.
      const figure = await ctx.db
        .query("dojoFigures")
        .withIndex("by_storageId", (q) => q.eq("storageId", file._id))
        .first()
      if (!figure) await ctx.storage.delete(file._id)
    }
    if (files.length === SWEEP_BATCH) {
      await ctx.scheduler.runAfter(0, internal.reviews.sweepOrphanUploads, {
        after: files[files.length - 1]._creationTime,
      })
    }
    return null
  },
})

/**
 * Everything that can make an import fail, checked without writing. The
 * client asks first (`checkImport`) so it never uploads photos for an import
 * that will be refused; `importSet` runs the same checks again as the
 * source of truth.
 */
async function importProblem(
  ctx: AppCtx,
  args: {
    classId: Id<"classes">
    sourceAssignmentId: number
    title: string
    studentIds: string[]
  },
  existing: Doc<"reviewSets"> | null
): Promise<string | null> {
  if (!args.title.trim()) return "Title is required."
  if (args.studentIds.length > MAX_REVIEWS_PER_SET) {
    return `At most ${MAX_REVIEWS_PER_SET} results per import.`
  }
  const seen = new Set<string>()
  for (const raw of args.studentIds) {
    const studentId = raw.trim()
    if (!studentId) return "Every result needs a student ID."
    if (seen.has(studentId)) {
      return `Student ${studentId} appears twice in this export.`
    }
    seen.add(studentId)
  }
  if (existing?.mergedAssignmentIds?.length) {
    const current = await setReviews(ctx, existing._id)
    const kept = current.filter((r) => !seen.has(r.studentId)).length
    if (kept + args.studentIds.length > MAX_REVIEWS_PER_SET) {
      return `At most ${MAX_REVIEWS_PER_SET} results per set.`
    }
  }
  return null
}

/** Pre-flight for `importSet`: the refusal message, or null if it would go through. */
export const checkImport = query({
  args: {
    classId: v.id("classes"),
    sourceAssignmentId: v.number(),
    title: v.string(),
    studentIds: v.array(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    const existing = await findSetForAssignment(
      ctx,
      args.classId,
      args.sourceAssignmentId
    )
    return { error: await importProblem(ctx, args, existing) }
  },
})

/**
 * Import one Gradrr assignment. Re-importing the same assignment replaces its
 * results and deletes page photos the new import no longer uses.
 */
export const importSet = mutation({
  args: {
    classId: v.id("classes"),
    sourceAssignmentId: v.number(),
    title: v.string(),
    results: v.array(importedResult),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    const title = args.title.trim()
    const existing = await findSetForAssignment(
      ctx,
      args.classId,
      args.sourceAssignmentId
    )
    const problem = await importProblem(
      ctx,
      {
        ...args,
        studentIds: args.results.map((r) => r.studentId),
      },
      existing
    )
    if (problem) fail(problem)
    const seen = new Set(args.results.map((r) => r.studentId.trim()))

    const now = nowIso()
    let reviewSetId: Id<"reviewSets">
    if (existing) {
      reviewSetId = existing._id
      const keep = new Set(
        args.results.flatMap((r) => r.pages.flatMap((p) => [p.full, p.thumb]))
      )
      const current = await setReviews(ctx, reviewSetId)
      if (existing.mergedAssignmentIds?.length) {
        // A merged set mixes several assignments, so replace only the
        // students in this export and leave everyone else alone.
        const incoming = new Set(seen)
        const replaced = current.filter((r) => incoming.has(r.studentId))
        await deleteReviews(ctx, replaced, keep)
        await ctx.db.patch("reviewSets", reviewSetId, { updatedAt: now })
      } else {
        await deleteReviews(ctx, current, keep)
        await ctx.db.patch("reviewSets", reviewSetId, { title, updatedAt: now })
      }
    } else {
      reviewSetId = await ctx.db.insert("reviewSets", {
        classId: args.classId,
        ownerId: user.uid,
        sourceAssignmentId: args.sourceAssignmentId,
        published: false,
        title,
        importedAt: now,
        updatedAt: now,
      })
    }
    for (const result of args.results) {
      await ctx.db.insert("reviews", {
        ...result,
        studentId: result.studentId.trim(),
        reviewSetId,
        classId: args.classId,
      })
    }
    return { reviewSetId, replaced: existing !== null }
  },
})

export const deleteSet = mutation({
  args: { reviewSetId: v.id("reviewSets") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const set = await ctx.db.get("reviewSets", args.reviewSetId)
    if (!set) fail("Review set not found.")
    await requireOwnedClass(ctx, set.classId, user.uid)
    await deleteReviews(ctx, await setReviews(ctx, set._id))
    await ctx.db.delete("reviewSets", set._id)
    return null
  },
})

export const renameSet = mutation({
  args: { reviewSetId: v.id("reviewSets"), title: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const set = await requireOwnedSet(ctx, args.reviewSetId, user.uid)
    const title = args.title.trim()
    if (!title) fail("Title is required.")
    await ctx.db.patch("reviewSets", set._id, { title })
    return null
  },
})

/** Show or hide a set to students. New imports start hidden. */
export const setPublished = mutation({
  args: { reviewSetId: v.id("reviewSets"), published: v.boolean() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const set = await requireOwnedSet(ctx, args.reviewSetId, user.uid)
    await ctx.db.patch("reviewSets", set._id, { published: args.published })
    return null
  },
})

async function requireMergeable(
  ctx: AppCtx,
  targetId: Id<"reviewSets">,
  sourceId: Id<"reviewSets">,
  uid: string
) {
  if (targetId === sourceId) fail("Pick two different sets.")
  const target = await requireOwnedSet(ctx, targetId, uid)
  const source = await requireOwnedSet(ctx, sourceId, uid)
  if (target.classId !== source.classId) fail("Sets are in different classes.")
  return { target, source }
}

/** How many students appear in both sets, before merging. */
export const previewMerge = query({
  args: { targetId: v.id("reviewSets"), sourceId: v.id("reviewSets") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    if (args.targetId === args.sourceId) return null
    const target = await ctx.db.get("reviewSets", args.targetId)
    const source = await ctx.db.get("reviewSets", args.sourceId)
    if (!target || !source || target.classId !== source.classId) return null
    const klass = await ctx.db.get("classes", target.classId)
    if (!klass || klass.ownerId !== user.uid) return null
    const inTarget = new Set(
      (await setReviews(ctx, target._id)).map((r) => r.studentId)
    )
    const sourceReviews = await setReviews(ctx, source._id)
    const conflicts = sourceReviews.filter((r) =>
      inTarget.has(r.studentId)
    ).length
    return {
      conflicts,
      total: inTarget.size + sourceReviews.length - conflicts,
    }
  },
})

/**
 * Fold `sourceId` into `targetId`: its results move over and the source set
 * is removed. Students in both sets keep one result, chosen by `onConflict`.
 * Re-importing either Gradrr assignment later updates the merged set.
 */
export const mergeSets = mutation({
  args: {
    targetId: v.id("reviewSets"),
    sourceId: v.id("reviewSets"),
    onConflict: v.union(v.literal("keep_target"), v.literal("keep_source")),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const { target, source } = await requireMergeable(
      ctx,
      args.targetId,
      args.sourceId,
      user.uid
    )
    const targetReviews = await setReviews(ctx, target._id)
    const sourceReviews = await setReviews(ctx, source._id)
    const byStudent = new Map(targetReviews.map((r) => [r.studentId, r]))
    const conflicts = sourceReviews.filter((r) => byStudent.has(r.studentId))
    if (
      targetReviews.length + sourceReviews.length - conflicts.length >
      MAX_REVIEWS_PER_SET
    ) {
      fail(`A set can hold at most ${MAX_REVIEWS_PER_SET} results.`)
    }

    for (const review of sourceReviews) {
      const clash = byStudent.get(review.studentId)
      if (clash) {
        if (args.onConflict === "keep_target") {
          await deleteReviews(ctx, [review])
          continue
        }
        await deleteReviews(ctx, [clash])
      }
      await ctx.db.patch("reviews", review._id, { reviewSetId: target._id })
    }

    const merged = new Set([
      ...(target.mergedAssignmentIds ?? []),
      source.sourceAssignmentId,
      ...(source.mergedAssignmentIds ?? []),
    ])
    merged.delete(target.sourceAssignmentId)
    await ctx.db.patch("reviewSets", target._id, {
      mergedAssignmentIds: [...merged],
      updatedAt: nowIso(),
    })
    await ctx.db.delete("reviewSets", source._id)
    return {
      moved: sourceReviews.length - conflicts.length,
      conflicts: conflicts.length,
    }
  },
})

/** Correct the student ID on one result (e.g. an OCR typo) so it reaches the right member. */
export const relinkReview = mutation({
  args: { reviewId: v.id("reviews"), studentId: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const review = await ctx.db.get("reviews", args.reviewId)
    if (!review) fail("Review not found.")
    await requireOwnedClass(ctx, review.classId, user.uid)
    const studentId = args.studentId.trim()
    if (!STUDENT_ID_PATTERN.test(studentId)) {
      fail("Enter a student ID as digits only.")
    }
    const clash = await ctx.db
      .query("reviews")
      .withIndex("by_reviewSetId_and_studentId", (q) =>
        q.eq("reviewSetId", review.reviewSetId).eq("studentId", studentId)
      )
      .first()
    if (clash && clash._id !== review._id) {
      fail(`Student ${studentId} already has a result in this set.`)
    }
    await ctx.db.patch("reviews", review._id, { studentId })
    return null
  },
})

export const listSets = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass || klass.ownerId !== user.uid) return []
    return await ctx.db
      .query("reviewSets")
      .withIndex("by_classId_and_updatedAt", (q) =>
        q.eq("classId", args.classId)
      )
      .order("desc")
      .take(MAX_SETS)
  },
})

/**
 * Teacher overview of one set: each result with the class member it reaches,
 * or `member: null` when no one in the class has that student ID yet.
 */
export const getSetSummary = query({
  args: { reviewSetId: v.id("reviewSets") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const set = await ctx.db.get("reviewSets", args.reviewSetId)
    if (!set) return null
    const klass = await ctx.db.get("classes", set.classId)
    if (!klass || klass.ownerId !== user.uid) return null
    const reviews = await setReviews(ctx, set._id)
    const rows = []
    for (const review of reviews) {
      const profile = await ctx.db
        .query("studentProfiles")
        .withIndex("by_studentId", (q) => q.eq("studentId", review.studentId))
        .first()
      const member = profile
        ? await ctx.db
            .query("classMembers")
            .withIndex("by_classId_and_uid", (q) =>
              q.eq("classId", set.classId).eq("uid", profile.uid)
            )
            .first()
        : null
      rows.push({
        reviewId: review._id,
        studentId: review.studentId,
        score: review.score,
        maxScore: review.maxScore,
        memberName: member?.name ?? null,
      })
    }
    return { set, rows }
  },
})

// ---------------------------------------------------------------------------
// Student (and teacher preview)
// ---------------------------------------------------------------------------

/** The caller's own reviews in a class, newest import first. */
export const listMine = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const studentId = await memberStudentId(ctx, args.classId, user.uid)
    if (!studentId) return []
    const reviews = await ctx.db
      .query("reviews")
      .withIndex("by_classId_and_studentId", (q) =>
        q.eq("classId", args.classId).eq("studentId", studentId)
      )
      .take(MAX_SETS)
    const rows = []
    for (const review of reviews) {
      const set = await ctx.db.get("reviewSets", review.reviewSetId)
      if (!set || set.published === false) continue
      rows.push({
        reviewId: review._id,
        title: set.title,
        updatedAt: set.updatedAt,
        score: review.score,
        maxScore: review.maxScore,
      })
    }
    return rows.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
  },
})

/** Full review with photo URLs, for the student it belongs to or the teacher. */
export const getReview = query({
  args: { reviewId: v.id("reviews") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const review = await ctx.db.get("reviews", args.reviewId)
    if (!review) return null
    const klass = await ctx.db.get("classes", review.classId)
    if (!klass) return null
    if (klass.ownerId !== user.uid) {
      const studentId = await memberStudentId(ctx, review.classId, user.uid)
      if (studentId !== review.studentId) return null
    }
    const set = await ctx.db.get("reviewSets", review.reviewSetId)
    if (klass.ownerId !== user.uid && set?.published === false) return null
    const pages: { fullUrl: string; thumbUrl: string }[] = []
    for (const page of review.pages) {
      const fullUrl = await ctx.storage.getUrl(page.full)
      const thumbUrl = await ctx.storage.getUrl(page.thumb)
      if (fullUrl && thumbUrl) pages.push({ fullUrl, thumbUrl })
    }
    return {
      ...review,
      title: set?.title ?? "Review",
      className: klass.name,
      canEdit: klass.ownerId === user.uid,
      pages,
    }
  },
})
