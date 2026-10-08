import { v } from "convex/values"

import { mutation, query } from "./_generated/server"
import { fail, requireUser } from "./lib/identity"
import { firstSlideTitle } from "./lib/slideTitle"
import { nowIso } from "./lib/time"

const MAX_DECKS = 200

/**
 * Deck cards for the dashboard: title, timestamp and first slide title.
 * The markdown stays on the server, so the list payload doesn't grow with
 * deck size and an autosave doesn't re-send every deck in full.
 */
export const listByOwner = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const decks = await ctx.db
      .query("decks")
      .withIndex("by_ownerId_and_updatedAt", (q) => q.eq("ownerId", user.uid))
      .order("desc")
      .take(MAX_DECKS)
    return decks.map((deck) => ({
      _id: deck._id,
      title: deck.title,
      updatedAt: deck.updatedAt,
      firstSlideTitle: firstSlideTitle(deck.markdown),
    }))
  },
})

export const get = query({
  args: { deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const deck = await ctx.db.get("decks", args.deckId)
    if (!deck || deck.ownerId !== user.uid) return null
    return deck
  },
})

export const create = mutation({
  args: { title: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const title = args.title.trim()
    if (!title) fail("Title is required.")
    const now = nowIso()
    const deckId = await ctx.db.insert("decks", {
      ownerId: user.uid,
      title,
      markdown: `# ${title}\n\n`,
      updatedAt: now,
      createdAt: now,
    })
    return { deckId }
  },
})

export const updateTitle = mutation({
  args: { deckId: v.id("decks"), title: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const title = args.title.trim()
    if (!title) fail("Title is required.")
    const deck = await ctx.db.get("decks", args.deckId)
    if (!deck || deck.ownerId !== user.uid) fail("Deck not found.")
    await ctx.db.patch("decks", args.deckId, { title, updatedAt: nowIso() })
    return null
  },
})

export const updateMarkdown = mutation({
  args: { deckId: v.id("decks"), markdown: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const deck = await ctx.db.get("decks", args.deckId)
    if (!deck || deck.ownerId !== user.uid) fail("Deck not found.")
    if (!args.markdown.trim()) {
      fail("Add at least one slide (Markdown cannot be empty).")
    }
    await ctx.db.patch("decks", args.deckId, {
      markdown: args.markdown,
      updatedAt: nowIso(),
    })
    return null
  },
})

export const remove = mutation({
  args: { deckId: v.id("decks") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const deck = await ctx.db.get("decks", args.deckId)
    if (!deck || deck.ownerId !== user.uid) fail("Deck not found.")
    await ctx.db.delete("decks", args.deckId)
    return null
  },
})
