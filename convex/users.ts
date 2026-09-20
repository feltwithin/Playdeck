import { query } from "./_generated/server"

/**
 * Current authenticated identity, or null while signed out.
 * The client keeps `user.uid` in sync with the server's `tokenIdentifier`
 * so ownership comparisons in the UI match stored `uid` fields.
 */
export const me = query({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity()
    if (!identity) return null
    return {
      uid: identity.tokenIdentifier,
      subject: identity.subject,
      name: identity.name ?? null,
      email: identity.email ?? null,
    }
  },
})
