import { v } from "convex/values"

import { internal } from "../../_generated/api"
import type { Id } from "../../_generated/dataModel"
import {
  env,
  internalAction,
  internalMutation,
  internalQuery,
} from "../../_generated/server"
import { fail } from "../../lib/identity"
import { nowIso } from "../../lib/time"

/**
 * Figures for Dojo lessons and practice: SVGs rendered by the playdeck-dojo
 * skill's figure kit, uploaded with `dojo.mjs figure` (via `npx convex run`)
 * and served by `convex/http.ts` at a content-addressed URL.
 */

const MAX_SVG_BYTES = 512 * 1024
const MAX_SOURCE_BYTES = 32 * 1024
export const FIGURE_PATH_PREFIX = "/dojo/figures/"
export const FIGURE_HASH_RE = /^[0-9a-f]{16}$/

/** The public URL a figure is served at. */
export function figureUrl(hash: string): string {
  return `${env.CONVEX_SITE_URL}${FIGURE_PATH_PREFIX}${hash}.svg`
}

async function sha256Prefix(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))
  return Array.from(new Uint8Array(digest).slice(0, 8), (b) =>
    b.toString(16).padStart(2, "0")
  ).join("")
}

/** A static drawing only: no scripts, handlers or external references. */
function checkSvg(svg: string) {
  if (new TextEncoder().encode(svg).length > MAX_SVG_BYTES) fail("The SVG is over 512 KB.")
  if (!/^\s*(<\?xml[^>]*>\s*)?(<!DOCTYPE[^>]*>\s*)?(<!--[\s\S]*?-->\s*)*<svg[\s>]/i.test(svg)) {
    fail("That is not an SVG file.")
  }
  if (/<script|<foreignObject|\son[a-z]+\s*=|javascript:/i.test(svg)) {
    fail("The SVG has scripts or event handlers.")
  }
  if (/(xlink:)?href\s*=\s*["'](?!#)/i.test(svg)) {
    fail("The SVG references external resources; only #fragment links are allowed.")
  }
}

export const byHash = internalQuery({
  args: { hash: v.string() },
  handler: async (ctx, { hash }) => {
    const row = await ctx.db
      .query("dojoFigures")
      .withIndex("by_hash", (q) => q.eq("hash", hash))
      .unique()
    return row ? { storageId: row.storageId } : null
  },
})

export const record = internalMutation({
  args: {
    hash: v.string(),
    storageId: v.id("_storage"),
    source: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("dojoFigures")
      .withIndex("by_hash", (q) => q.eq("hash", args.hash))
      .unique()
    if (existing) {
      if (await ctx.db.system.get("_storage", existing.storageId)) {
        // Lost a race with an identical upload: keep the first copy.
        await ctx.storage.delete(args.storageId)
      } else {
        // The stored file was lost: the re-upload restores it.
        await ctx.db.patch("dojoFigures", existing._id, { storageId: args.storageId })
      }
      return null
    }
    await ctx.db.insert("dojoFigures", { ...args, createdAt: nowIso() })
    return null
  },
})

/** Store an SVG (or find the identical one already stored) and return its URL. */
export const uploadFigure = internalAction({
  args: { svg: v.string(), source: v.optional(v.string()) },
  handler: async (ctx, { svg, source }): Promise<{ url: string; hash: string; reused: boolean }> => {
    checkSvg(svg)
    if (source && new TextEncoder().encode(source).length > MAX_SOURCE_BYTES) {
      fail("The figure source is over 32 KB.")
    }
    const hash = await sha256Prefix(svg)
    const existing: { storageId: Id<"_storage"> } | null = await ctx.runQuery(
      internal.dojo.studio.figures.byHash,
      { hash }
    )
    if (existing && (await ctx.storage.getUrl(existing.storageId))) {
      return { url: figureUrl(hash), hash, reused: true }
    }
    const storageId = await ctx.storage.store(new Blob([svg], { type: "image/svg+xml" }))
    await ctx.runMutation(internal.dojo.studio.figures.record, { hash, storageId, source })
    return { url: figureUrl(hash), hash, reused: false }
  },
})
