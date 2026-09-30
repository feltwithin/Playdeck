import { v } from "convex/values"

import { mutation, query } from "./_generated/server"
import { fullNameError, normalizeFullName } from "./lib/fullName"
import { fail, requireUser } from "./lib/identity"
import { nowIso } from "./lib/time"

export const getMine = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const row = await ctx.db
      .query("studentNames")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .unique()
    return row ? { fullName: row.fullName } : null
  },
})

/** Save (or replace) the caller's full name. */
export const setMine = mutation({
  args: { fullName: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const fullName = normalizeFullName(args.fullName)
    const error = fullNameError(fullName)
    if (error) fail(error)
    const existing = await ctx.db
      .query("studentNames")
      .withIndex("by_uid", (q) => q.eq("uid", user.uid))
      .unique()
    if (existing) {
      await ctx.db.patch("studentNames", existing._id, {
        fullName,
        updatedAt: nowIso(),
      })
    } else {
      await ctx.db.insert("studentNames", {
        uid: user.uid,
        fullName,
        updatedAt: nowIso(),
      })
    }
    return null
  },
})
