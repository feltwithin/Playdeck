import { ConvexError } from "convex/values"

import type { Doc, Id } from "../_generated/dataModel"
import type { MutationCtx, QueryCtx } from "../_generated/server"

export type AppCtx = QueryCtx | MutationCtx

export type AppUser = {
  /** Canonical identity key (`tokenIdentifier`), stored in `uid` fields. */
  uid: string
  subject: string
  name: string | null
  email: string | null
}

/** Throw a client-visible error (survives production error redaction). */
export function fail(message: string): never {
  throw new ConvexError(message)
}

export async function requireUser(ctx: AppCtx): Promise<AppUser> {
  const identity = await ctx.auth.getUserIdentity()
  if (!identity) fail("Not authenticated.")
  return {
    uid: identity.tokenIdentifier,
    subject: identity.subject,
    name: identity.name ?? null,
    email: identity.email ?? null,
  }
}

export async function readSession(
  ctx: AppCtx,
  sessionId: Id<"liveSessions">
): Promise<Doc<"liveSessions"> | null> {
  return await ctx.db.get("liveSessions", sessionId)
}

/** Session + presenter check. Fails with the audience-safe message. */
export async function requirePresenterSession(
  ctx: AppCtx,
  sessionId: Id<"liveSessions">
): Promise<Doc<"liveSessions">> {
  const user = await requireUser(ctx)
  const session = await readSession(ctx, sessionId)
  if (!session) fail("Session not found.")
  if (session.presenterId !== user.uid) fail("Only the presenter can do that.")
  return session
}
