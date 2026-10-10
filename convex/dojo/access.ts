import { v } from "convex/values"

import { query } from "../_generated/server"
import { dojoAdminUid, isDojoEnabled } from "./lib/access"

/** Gates every Dojo entry point in the UI; server functions check on their own. */
export const whoAmI = query({
  args: {},
  returns: v.object({ isAdmin: v.boolean(), dojoEnabled: v.boolean() }),
  handler: async (ctx) => {
    const isAdmin = (await dojoAdminUid(ctx)) != null
    return { isAdmin, dojoEnabled: isAdmin || isDojoEnabled() }
  },
})
