import { defineApp } from "convex/server"
import { v } from "convex/values"

const app = defineApp({
  env: {
    /** Comma-separated `tokenIdentifier`s of Dojo admins (docs/dojo/SPEC.md §2). */
    DOJO_ADMIN_UIDS: v.optional(v.string()),
    /** "true" shows Dojo to everyone; admins always see it (build-plan.md). */
    DOJO_ENABLED: v.optional(v.string()),
  },
})

export default app
