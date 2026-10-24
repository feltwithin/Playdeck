import { v } from "convex/values"

import { stripSpeakerNotes } from "../features/presenter-view/speaker-notes"
import { parseMarkdownDocumentToSlides } from "../features/decks/split-slide-markdown"
import type { Doc, Id } from "./_generated/dataModel"
import { mutation, query } from "./_generated/server"
import { type AppCtx, fail, requireUser } from "./lib/identity"
import { nowIso } from "./lib/time"

const MAX_SAVED_TAKEAWAYS = 100
const MAX_SAVED_QUESTIONS = 200

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function deckMarkdown(ctx: AppCtx, session: Doc<"liveSessions">) {
  const deck = await ctx.db
    .query("liveSessionDecks")
    .withIndex("by_sessionId", (q) => q.eq("sessionId", session._id))
    .unique()
  return deck?.markdown ?? session.markdown ?? ""
}

async function findSavedTakeaway(ctx: AppCtx, uid: string, deckId: string) {
  return await ctx.db
    .query("savedTakeaways")
    .withIndex("by_uid_and_deckId", (q) => q.eq("uid", uid).eq("deckId", deckId))
    .unique()
}

async function findSavedQuestion(
  ctx: AppCtx,
  savedTakeawayId: Id<"savedTakeaways">,
  questionKey: string
) {
  return await ctx.db
    .query("savedQuestions")
    .withIndex("by_savedTakeawayId_and_questionKey", (q) =>
      q.eq("savedTakeawayId", savedTakeawayId).eq("questionKey", questionKey)
    )
    .first()
}

// ---------------------------------------------------------------------------
// Reads
// ---------------------------------------------------------------------------

/** The student's saved TakeAways, newest first. */
export const listMine = query({
  args: {},
  handler: async (ctx) => {
    const user = await requireUser(ctx)
    const rows = await ctx.db
      .query("savedTakeaways")
      .withIndex("by_uid_and_updatedAt", (q) => q.eq("uid", user.uid))
      .order("desc")
      .take(MAX_SAVED_TAKEAWAYS)
    return rows.map((row) => ({
      id: row._id,
      deckTitle: row.deckTitle,
      questionCount: row.questionCount,
      updatedAt: row.updatedAt,
    }))
  },
})

/** One saved TakeAway with its questions in deck order. Owner only. */
export const getMine = query({
  args: { savedTakeawayId: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const id = ctx.db.normalizeId("savedTakeaways", args.savedTakeawayId)
    const saved = id ? await ctx.db.get("savedTakeaways", id) : null
    if (!saved || saved.uid !== user.uid) return null
    const questions = await ctx.db
      .query("savedQuestions")
      .withIndex("by_savedTakeawayId_and_slideIndex", (q) =>
        q.eq("savedTakeawayId", saved._id)
      )
      .take(MAX_SAVED_QUESTIONS)
    return {
      id: saved._id,
      deckTitle: saved.deckTitle,
      questions: questions.map((row) => ({
        questionKey: row.questionKey,
        slideIndex: row.slideIndex,
        title: row.title,
        body: row.body,
      })),
    }
  },
})

/** Question keys this student saved from the session's deck. */
export const savedKeysForSession = query({
  args: { sessionId: v.id("liveSessions") },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) return []
    const saved = await findSavedTakeaway(ctx, user.uid, session.deckId)
    if (!saved) return []
    const questions = await ctx.db
      .query("savedQuestions")
      .withIndex("by_savedTakeawayId_and_slideIndex", (q) =>
        q.eq("savedTakeawayId", saved._id)
      )
      .take(MAX_SAVED_QUESTIONS)
    return questions.map((row) => row.questionKey)
  },
})

// ---------------------------------------------------------------------------
// Writes
// ---------------------------------------------------------------------------

/**
 * Save a question slide the student has seen into their TakeAway for the
 * deck. The slide is read from the session's frozen deck, never from the
 * client, and only once the question is no longer open.
 */
export const saveQuestion = mutation({
  args: {
    sessionId: v.id("liveSessions"),
    slideIndex: v.number(),
    questionKey: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) fail("Session not found.")
    const player = await ctx.db
      .query("players")
      .withIndex("by_sessionId_and_uid", (q) =>
        q.eq("sessionId", session._id).eq("uid", user.uid)
      )
      .first()
    if (!player) fail("Join the session to save questions.")
    if (
      !Number.isInteger(args.slideIndex) ||
      args.slideIndex < 0 ||
      args.slideIndex > session.activeSlideIndex
    ) {
      fail("That slide isn't available yet.")
    }
    const state = await ctx.db
      .query("questionStates")
      .withIndex("by_sessionId_and_questionKey", (q) =>
        q.eq("sessionId", session._id).eq("questionKey", args.questionKey)
      )
      .first()
    if (state?.status === "open") fail("Save this question after it ends.")

    const slide = parseMarkdownDocumentToSlides(await deckMarkdown(ctx, session))[
      args.slideIndex
    ]
    if (!slide) fail("Slide not found.")

    const now = nowIso()
    let saved = await findSavedTakeaway(ctx, user.uid, session.deckId)
    if (saved) {
      const existing = await findSavedQuestion(ctx, saved._id, args.questionKey)
      if (existing) return { savedTakeawayId: saved._id }
      if (saved.questionCount >= MAX_SAVED_QUESTIONS) {
        fail("This TakeAway is full.")
      }
      await ctx.db.patch("savedTakeaways", saved._id, {
        deckTitle: session.deckTitle,
        questionCount: saved.questionCount + 1,
        updatedAt: now,
      })
    } else {
      const id = await ctx.db.insert("savedTakeaways", {
        uid: user.uid,
        deckId: session.deckId,
        deckTitle: session.deckTitle,
        questionCount: 1,
        createdAt: now,
        updatedAt: now,
      })
      saved = (await ctx.db.get("savedTakeaways", id))!
    }
    await ctx.db.insert("savedQuestions", {
      savedTakeawayId: saved._id,
      questionKey: args.questionKey,
      slideIndex: args.slideIndex,
      title: slide.title,
      body: stripSpeakerNotes(slide.body),
      savedAt: now,
    })
    return { savedTakeawayId: saved._id }
  },
})

/** Remove a saved question; an emptied TakeAway goes too. */
export const unsaveQuestion = mutation({
  args: { sessionId: v.id("liveSessions"), questionKey: v.string() },
  handler: async (ctx, args) => {
    const user = await requireUser(ctx)
    const session = await ctx.db.get("liveSessions", args.sessionId)
    if (!session) fail("Session not found.")
    const saved = await findSavedTakeaway(ctx, user.uid, session.deckId)
    if (!saved) return null
    const row = await findSavedQuestion(ctx, saved._id, args.questionKey)
    if (!row) return null
    await ctx.db.delete("savedQuestions", row._id)
    if (saved.questionCount <= 1) {
      await ctx.db.delete("savedTakeaways", saved._id)
    } else {
      await ctx.db.patch("savedTakeaways", saved._id, {
        questionCount: saved.questionCount - 1,
        updatedAt: nowIso(),
      })
    }
    return null
  },
})
