import { v } from "convex/values"

import type { AppCtx } from "./lib/identity"
import { mutation, query } from "./_generated/server"
import { fail, requireUser } from "./lib/identity"
import { nowIso } from "./lib/time"

/** School email domains whose local part is the student ID (lower-case). */
const STUDENT_EMAIL_DOMAINS = ["student.vgu.edu.vn"]
export const STUDENT_ID_PATTERN =/^\d{5,12}$/

/** `10425072@student.vgu.edu.vn` → `10425072`; anything else → null. */
export function studentIdFromEmail(email: string | null): string | null {
  if (!email) return null
  const at = email.lastIndexOf("@")
  if (at < 1) return null
  const local = email.slice(0, at).trim()
  const domain = email.slice(at + 1).trim().toLowerCase()
  if (!STUDENT_EMAIL_DOMAINS.includes(domain)) return null
  return STUDENT_ID_PATTERN.test(local) ? local : null
}

async function profileFor(ctx: AppCtx, uid: string) {
  return await ctx.db
    .query("studentProfiles")
    .withIndex("by_uid", (q) => q.eq("uid", uid))
    .unique()
}

async function holderOf(ctx: AppCtx, studentId: string) {
  return await ctx.db
    .query("studentProfiles")
    .withIndex("by_studentId", (q) => q.eq("studentId", studentId))
    .first()
}

export const getMine = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const profile = await profileFor(ctx, user.uid)
    return {
      profile,
      derivable: studentIdFromEmail(user.email) !== null,
    }
  },
})

/**
 * Link the student ID in the caller's school email. Idempotent. A verified
 * email outranks a typed-in claim, so it takes over the ID from whoever
 * claimed it by hand.
 */
export const ensureFromEmail = mutation({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const existing = await profileFor(ctx, user.uid)
    if (existing) return existing.studentId
    const studentId = studentIdFromEmail(user.email)
    if (!studentId) return null
    const holder = await holderOf(ctx, studentId)
    if (holder) {
      if (holder.source === "email") {
        fail("This student ID is already linked to another account.")
      }
      await ctx.db.delete("studentProfiles", holder._id)
    }
    await ctx.db.insert("studentProfiles", {
      uid: user.uid,
      studentId,
      source: "email",
      createdAt: nowIso(),
    })
    return studentId
  },
})

/** Type in a student ID. Allowed once; it can't be changed afterwards. */
export const claimManual = mutation({
  args: { studentId: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    if (await profileFor(ctx, user.uid)) {
      fail("Your student ID is already set.")
    }
    const studentId = args.studentId.trim()
    if (!STUDENT_ID_PATTERN.test(studentId)) {
      fail("Enter your student ID as digits only.")
    }
    if (await holderOf(ctx, studentId)) {
      fail(
        "This student ID is already linked to another account. Contact your teacher."
      )
    }
    await ctx.db.insert("studentProfiles", {
      uid: user.uid,
      studentId,
      source: "manual",
      createdAt: nowIso(),
    })
    return studentId
  },
})
