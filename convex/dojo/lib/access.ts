import type { Auth } from "convex/server"

import { env } from "../../_generated/server"
import { fail } from "../../lib/identity"

/**
 * Dojo roles (docs/dojo/SPEC.md §2). Admins are listed by `tokenIdentifier` in
 * `DOJO_ADMIN_UIDS`. Deliberately not `lib/admin/guard.ts` (Clerk-dev only).
 */

function adminUids(): Set<string> {
  return new Set(
    (env.DOJO_ADMIN_UIDS ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  )
}

export function isDojoEnabled(): boolean {
  return env.DOJO_ENABLED === "true"
}

/** The caller's uid if they are a Dojo admin, else null. Works in any ctx. */
export async function dojoAdminUid(ctx: { auth: Auth }): Promise<string | null> {
  const identity = await ctx.auth.getUserIdentity()
  if (!identity) return null
  return adminUids().has(identity.tokenIdentifier) ? identity.tokenIdentifier : null
}

export async function requireDojoAdmin(ctx: { auth: Auth }): Promise<string> {
  const uid = await dojoAdminUid(ctx)
  if (!uid) fail("Only Dojo admins can do that.")
  return uid
}
