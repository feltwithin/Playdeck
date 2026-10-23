import { v } from "convex/values"

import type { Doc, Id } from "./_generated/dataModel"
import type { MutationCtx } from "./_generated/server"
import { mutation, query } from "./_generated/server"
import { type AppCtx, fail, requireUser } from "./lib/identity"
import { nowIso } from "./lib/time"

const MAX_FOLDERS = 100
const MAX_SECTIONS = 50
const MAX_TAKEAWAYS = 200

const sectionValidator = v.object({ id: v.string(), title: v.string() })

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function canReadClass(ctx: AppCtx, classId: Id<"classes">, uid: string) {
  const klass = await ctx.db.get("classes", classId)
  if (!klass) return false
  if (klass.ownerId === uid) return true
  const membership = await ctx.db
    .query("classMembers")
    .withIndex("by_classId_and_uid", (q) =>
      q.eq("classId", classId).eq("uid", uid)
    )
    .first()
  return membership !== null
}

async function requireOwnedClass(
  ctx: MutationCtx,
  classId: Id<"classes">,
  uid: string
) {
  const klass = await ctx.db.get("classes", classId)
  if (!klass || klass.ownerId !== uid) fail("Class not found.")
  return klass
}

async function requireOwnedFolder(
  ctx: MutationCtx,
  folderId: Id<"takeawayFolders">,
  uid: string
) {
  const folder = await ctx.db.get("takeawayFolders", folderId)
  if (!folder) fail("Folder not found.")
  await requireOwnedClass(ctx, folder.classId, uid)
  return folder
}

async function classFolders(ctx: AppCtx, classId: Id<"classes">) {
  return await ctx.db
    .query("takeawayFolders")
    .withIndex("by_classId_and_position", (q) => q.eq("classId", classId))
    .take(MAX_FOLDERS)
}

async function classTakeaways(ctx: AppCtx, classId: Id<"classes">) {
  return await ctx.db
    .query("takeaways")
    .withIndex("by_classId_and_updatedAt", (q) => q.eq("classId", classId))
    .take(MAX_TAKEAWAYS)
}

/** Next position at the end of a folder/section (or the class top level). */
function nextPosition(
  rows: Doc<"takeaways">[],
  folderId: Id<"takeawayFolders"> | undefined,
  sectionId: string | undefined
) {
  let max = -1
  for (const row of rows) {
    if (row.folderId !== folderId || row.sectionId !== sectionId) continue
    max = Math.max(max, row.position ?? -1)
  }
  return max + 1
}

function cleanSections(sections: { id: string; title: string }[]) {
  if (sections.length > MAX_SECTIONS) fail("Too many sections.")
  const seen = new Set<string>()
  return sections.map((section) => {
    const id = section.id.trim()
    const title = section.title.trim()
    if (!id || seen.has(id)) fail("Section ids must be unique.")
    if (!title) fail("Section title is required.")
    seen.add(id)
    return { id, title }
  })
}

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

/** Owner or class members may list a class's folders, in teacher order. */
export const listFolders = query({
  args: { classId: v.id("classes") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    if (!(await canReadClass(ctx, args.classId, user.uid))) return []
    return await classFolders(ctx, args.classId)
  },
})

// ---------------------------------------------------------------------------
// Mutations (class owner only)
// ---------------------------------------------------------------------------

export const createFolder = mutation({
  args: { classId: v.id("classes"), name: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    const name = args.name.trim()
    if (!name) fail("Name is required.")
    const folders = await classFolders(ctx, args.classId)
    if (folders.length >= MAX_FOLDERS) fail("Too many folders.")
    const now = nowIso()
    const folderId = await ctx.db.insert("takeawayFolders", {
      classId: args.classId,
      ownerId: user.uid,
      name,
      position: (folders.at(-1)?.position ?? -1) + 1,
      sections: [],
      createdAt: now,
      updatedAt: now,
    })
    return { folderId }
  },
})

/**
 * Rename a folder and/or replace its sections. Lessons in a section that is
 * gone move above the sections, so nothing is lost.
 */
export const updateFolder = mutation({
  args: {
    folderId: v.id("takeawayFolders"),
    name: v.optional(v.string()),
    sections: v.optional(v.array(sectionValidator)),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const folder = await requireOwnedFolder(ctx, args.folderId, user.uid)
    const patch: Partial<Doc<"takeawayFolders">> = { updatedAt: nowIso() }
    if (args.name != null) {
      const name = args.name.trim()
      if (!name) fail("Name is required.")
      patch.name = name
    }
    if (args.sections != null) {
      const sections = cleanSections(args.sections)
      const kept = new Set(sections.map((section) => section.id))
      const rows = await classTakeaways(ctx, folder.classId)
      for (const row of rows) {
        if (row.folderId !== folder._id || row.sectionId === undefined) continue
        if (kept.has(row.sectionId)) continue
        const position = nextPosition(rows, folder._id, undefined)
        await ctx.db.patch("takeaways", row._id, {
          sectionId: undefined,
          position,
        })
        row.sectionId = undefined
        row.position = position
      }
      patch.sections = sections
    }
    await ctx.db.patch("takeawayFolders", folder._id, patch)
    return null
  },
})

/** Delete a folder; its lessons move to the class's top level. */
export const deleteFolder = mutation({
  args: { folderId: v.id("takeawayFolders") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const folder = await requireOwnedFolder(ctx, args.folderId, user.uid)
    const rows = await classTakeaways(ctx, folder.classId)
    for (const row of rows) {
      if (row.folderId !== folder._id) continue
      const position = nextPosition(rows, undefined, undefined)
      await ctx.db.patch("takeaways", row._id, {
        folderId: undefined,
        sectionId: undefined,
        position,
      })
      row.folderId = undefined
      row.sectionId = undefined
      row.position = position
    }
    await ctx.db.delete("takeawayFolders", folder._id)
    return null
  },
})

/** Set the folder order of a class: `folderIds` top to bottom. */
export const reorderFolders = mutation({
  args: {
    classId: v.id("classes"),
    folderIds: v.array(v.id("takeawayFolders")),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    for (const [index, folderId] of args.folderIds.entries()) {
      const folder = await ctx.db.get("takeawayFolders", folderId)
      if (!folder || folder.classId !== args.classId) fail("Folder not found.")
      await ctx.db.patch("takeawayFolders", folderId, { position: index })
    }
    return null
  },
})

/**
 * Move a TakeAway into a folder (and optional section), or to the top level
 * with `folderId: null`. It lands at the end of its new group.
 */
export const placeTakeaway = mutation({
  args: {
    takeawayId: v.id("takeaways"),
    folderId: v.union(v.id("takeawayFolders"), v.null()),
    sectionId: v.union(v.string(), v.null()),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const takeaway = await ctx.db.get("takeaways", args.takeawayId)
    if (!takeaway) fail("TakeAway not found.")
    await requireOwnedClass(ctx, takeaway.classId, user.uid)
    let folderId: Id<"takeawayFolders"> | undefined
    let sectionId: string | undefined
    if (args.folderId) {
      const folder = await ctx.db.get("takeawayFolders", args.folderId)
      if (!folder || folder.classId !== takeaway.classId) {
        fail("Folder not found.")
      }
      folderId = folder._id
      if (args.sectionId != null) {
        if (!folder.sections.some((section) => section.id === args.sectionId)) {
          fail("Section not found.")
        }
        sectionId = args.sectionId
      }
    }
    if (takeaway.folderId === folderId && takeaway.sectionId === sectionId) {
      return null
    }
    const rows = await classTakeaways(ctx, takeaway.classId)
    await ctx.db.patch("takeaways", takeaway._id, {
      folderId,
      sectionId,
      position: nextPosition(rows, folderId, sectionId),
    })
    return null
  },
})

/** Set the order of the lessons in one group: `takeawayIds` top to bottom. */
export const reorderTakeaways = mutation({
  args: {
    classId: v.id("classes"),
    takeawayIds: v.array(v.id("takeaways")),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    await requireOwnedClass(ctx, args.classId, user.uid)
    for (const [index, takeawayId] of args.takeawayIds.entries()) {
      const takeaway = await ctx.db.get("takeaways", takeawayId)
      if (!takeaway || takeaway.classId !== args.classId) {
        fail("TakeAway not found.")
      }
      await ctx.db.patch("takeaways", takeawayId, { position: index })
    }
    return null
  },
})

/** Remove every folder of a class (used when the class is deleted). */
export async function deleteClassFolders(
  ctx: MutationCtx,
  classId: Id<"classes">
) {
  for (const folder of await classFolders(ctx, classId)) {
    await ctx.db.delete("takeawayFolders", folder._id)
  }
}
