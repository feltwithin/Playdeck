import { httpRouter } from "convex/server"

import { internal } from "./_generated/api"
import { httpAction } from "./_generated/server"
import { FIGURE_HASH_RE, FIGURE_PATH_PREFIX } from "./dojo/studio/figures"

const http = httpRouter()

/** Dojo figures: `/dojo/figures/<hash>.svg`. Content addressed, so cached forever. */
http.route({
  pathPrefix: FIGURE_PATH_PREFIX,
  method: "GET",
  handler: httpAction(async (ctx, req) => {
    const name = new URL(req.url).pathname.slice(FIGURE_PATH_PREFIX.length)
    const hash = name.endsWith(".svg") ? name.slice(0, -4) : ""
    if (!FIGURE_HASH_RE.test(hash)) return new Response("Not found", { status: 404 })
    const row = await ctx.runQuery(internal.dojo.studio.figures.byHash, { hash })
    const blob = row ? await ctx.storage.get(row.storageId) : null
    if (!blob) return new Response("Not found", { status: 404 })
    return new Response(blob, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
        // Opened directly, an SVG is a document: never let it run anything.
        "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'",
        "X-Content-Type-Options": "nosniff",
      },
    })
  }),
})

export default http
