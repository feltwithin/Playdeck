import { v } from "convex/values"

import type { Doc, Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { mutation, query } from "./_generated/server"
import { fail, requireUser } from "./lib/identity"
import { generateJoinCode, normalizeJoinCode } from "./lib/joinCodes"
import { nowIso } from "./lib/time"
import { deleteClassReviews } from "./reviews"

const MAX_CLASSES = 100
const MAX_MEMBERS = 500
const MAX_TAKEAWAYS = 200

const DEFAULT_TAKEAWAY_MARKDOWN = `## Welcome

Write your TakeAway here. Split cards with \`---\` on its own line.

---

## Check

? What is $2 + 2$?

1. 3
2. 4
3. 5
4. 6
5. 7

**Correct:** 2
**Explain:** $2+2=4$.
`

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

export const listOwnedClasses = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    return await ctx.db
      .query("classes")
      .withIndex("by_ownerId_and_updatedAt", (q) => q.eq("ownerId", user.uid))
      .order("desc")
      .take(MAX_CLASSES)
  },
})

export const getClass = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    return await ctx.db.get("classes", args.classId)
  },
})

/** Owner sees every member; members see only their own row. */
export const listMembers = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass) return []
    if (klass.ownerId === user.uid) {
      return await ctx.db
        .query("classMembers")
        .withIndex("by_classId", (q) => q.eq("classId", args.classId))
        .take(MAX_MEMBERS)
    }
    return await ctx.db
      .query("classMembers")
      .withIndex("by_classId_and_uid", (q) =>
        q.eq("classId", args.classId).eq("uid", user.uid)
      )
      .take(1)
  },
})

/** Owner or class members may list takeaways (without their markdown). */
export const listTakeaways = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass) return []
    if (klass.ownerId !== user.uid) {
      const membership = await ctx.db
        .query("classMembers")
        .withIndex("by_classId_and_uid", (q) =>
          q.eq("classId", args.classId).eq("uid", user.uid)
        )
        .first()
      if (!membership) return []
    }
    const takeaways = await ctx.db
      .query("takeaways")
      .withIndex("by_classId_and_updatedAt", (q) =>
        q.eq("classId", args.classId)
      )
      .order("desc")
      .take(MAX_TAKEAWAYS)
    // Lists show titles only; lessons load their markdown via getTakeaway.
    return takeaways.map((takeaway) => ({
      _id: takeaway._id,
      classId: takeaway.classId,
      ownerId: takeaway.ownerId,
      title: takeaway.title,
      createdAt: takeaway.createdAt,
      updatedAt: takeaway.updatedAt,
    }))
  },
})

export const getTakeaway = query({
  args: { takeawayId: v.id("takeaways") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const takeaway = await ctx.db.get("takeaways", args.takeawayId)
    if (!takeaway) return null
    if (takeaway.ownerId === user.uid) return takeaway
    const klass = await ctx.db.get("classes", takeaway.classId)
    if (!klass) return null
    if (klass.ownerId === user.uid) return takeaway
    const membership = await ctx.db
      .query("classMembers")
      .withIndex("by_classId_and_uid", (q) =>
        q.eq("classId", takeaway.classId).eq("uid", user.uid)
      )
      .first()
    return membership ? takeaway : null
  },
})

export const listMemberships = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    return await ctx.db
      .query("classMembers")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .take(MAX_CLASSES)
  },
})

/** The caller's joined classes, newest join first, in one round trip. */
export const listJoinedClasses = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const memberships = await ctx.db
      .query("classMembers")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .take(MAX_CLASSES)
    memberships.sort((a, b) => Date.parse(b.joinedAt) - Date.parse(a.joinedAt))
    const seen = new Set<string>()
    const classes = []
    for (const m of memberships) {
      if (seen.has(m.classId)) continue
      seen.add(m.classId)
      const klass = await ctx.db.get("classes", m.classId)
      if (klass) classes.push(klass)
    }
    return classes
  },
})

export const getMembership = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    return await ctx.db
      .query("classMembers")
      .withIndex("by_classId_and_uid", (q) =>
        q.eq("classId", args.classId).eq("uid", user.uid)
      )
      .first()
  },
})

/** Resolve a class join code (no TTL — classes are persistent). */
export const resolveClassCode = query({
  args: { code: v.string() },
  handler: async (ctx, args) => {
    await requireUser(ctx)
    const code = normalizeJoinCode(args.code)
    if (!code) return null
    const klass = await ctx.db
      .query("classes")
      .withIndex("by_joinCode", (q) => q.eq("joinCode", code))
      .first()
    if (!klass) return null
    return { classId: klass._id }
  },
})

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

async function mintClassCode(
  ctx: MutationCtx,
  excludeClassId?: Id<"classes">
): Promise<string> {
  for (let attempt = 0; attempt < 24; attempt++) {
    const code = generateJoinCode()
    const taken = await ctx.db
      .query("classes")
      .withIndex("by_joinCode", (q) => q.eq("joinCode", code))
      .first()
    if (!taken || taken._id === excludeClassId) return code
  }
  fail("Could not allocate a code")
}

export const createClass = mutation({
  args: { name: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const name = args.name.trim()
    if (!name) fail("Name is required.")
    const code = await mintClassCode(ctx)
    const now = nowIso()
    const classId = await ctx.db.insert("classes", {
      ownerId: user.uid,
      name,
      joinCode: code,
      createdAt: now,
      updatedAt: now,
    })
    return { classId, code }
  },
})

export const deleteClass = mutation({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass || klass.ownerId !== user.uid) fail("Class not found.")
    const members = await ctx.db
      .query("classMembers")
      .withIndex("by_classId", (q) => q.eq("classId", args.classId))
      .take(MAX_MEMBERS)
    for (const member of members)
      await ctx.db.delete("classMembers", member._id)
    const takeaways = await ctx.db
      .query("takeaways")
      .withIndex("by_classId_and_updatedAt", (q) =>
        q.eq("classId", args.classId)
      )
      .take(MAX_TAKEAWAYS)
    for (const takeaway of takeaways) {
      await ctx.db.delete("takeaways", takeaway._id)
    }
    await deleteClassReviews(ctx, args.classId)
    await ctx.db.delete("classes", args.classId)
    return null
  },
})

/** Mint a fresh code for a class (teacher-only). */
export const changeClassJoinCode = mutation({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass) fail("Class not found.")
    if (klass.ownerId !== user.uid) {
      fail("Only the teacher can change the code.")
    }
    const code = await mintClassCode(ctx, klass._id)
    await ctx.db.patch("classes", klass._id, {
      joinCode: code,
      updatedAt: nowIso(),
    })
    return { code }
  },
})

/** Join a class by id (resolve the code first). Idempotent. */
export const join = mutation({
  args: { classId: v.id("classes"), name: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass) fail("Class not found.")
    // Teachers don't need a membership row to manage the class.
    if (klass.ownerId === user.uid) return null
    const trimmed = args.name.trim() || "Student"
    const existing = await ctx.db
      .query("classMembers")
      .withIndex("by_classId_and_uid", (q) =>
        q.eq("classId", args.classId).eq("uid", user.uid)
      )
      .first()
    if (existing) {
      if (existing.name !== trimmed) {
        await ctx.db.patch("classMembers", existing._id, { name: trimmed })
      }
      return null
    }
    await ctx.db.insert("classMembers", {
      classId: args.classId,
      uid: user.uid,
      name: trimmed,
      joinedAt: nowIso(),
    })
    return null
  },
})

export const createTakeaway = mutation({
  args: { classId: v.id("classes"), title: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const title = args.title.trim()
    if (!title) fail("Title is required.")
    const klass = await ctx.db.get("classes", args.classId)
    if (!klass || klass.ownerId !== user.uid) fail("Class not found.")
    const now = nowIso()
    const takeawayId = await ctx.db.insert("takeaways", {
      classId: args.classId,
      ownerId: user.uid,
      title,
      markdown: DEFAULT_TAKEAWAY_MARKDOWN,
      createdAt: now,
      updatedAt: now,
    })
    return { takeawayId }
  },
})

export const updateTakeaway = mutation({
  args: {
    takeawayId: v.id("takeaways"),
    title: v.optional(v.string()),
    markdown: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const takeaway = await ctx.db.get("takeaways", args.takeawayId)
    if (!takeaway) fail("TakeAway not found.")
    if (!(await canManageTakeaway(ctx, takeaway, user.uid))) {
      fail("TakeAway not found.")
    }
    const patch: { title?: string; markdown?: string; updatedAt: string } = {
      updatedAt: nowIso(),
    }
    if (args.title != null) {
      const title = args.title.trim()
      if (!title) fail("Title is required.")
      patch.title = title
    }
    if (args.markdown != null) patch.markdown = args.markdown
    await ctx.db.patch("takeaways", takeaway._id, patch)
    return null
  },
})

export const removeTakeaway = mutation({
  args: { takeawayId: v.id("takeaways") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const takeaway = await ctx.db.get("takeaways", args.takeawayId)
    if (!takeaway) fail("TakeAway not found.")
    if (!(await canManageTakeaway(ctx, takeaway, user.uid))) {
      fail("TakeAway not found.")
    }
    await ctx.db.delete("takeaways", takeaway._id)
    return null
  },
})

async function canManageTakeaway(
  ctx: MutationCtx,
  takeaway: Doc<"takeaways">,
  uid: string
): Promise<boolean> {
  if (takeaway.ownerId === uid) return true
  const klass = await ctx.db.get("classes", takeaway.classId)
  return !!klass && klass.ownerId === uid
}
