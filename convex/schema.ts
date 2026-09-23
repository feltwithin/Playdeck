import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

/**
 * PlayDeck data model on Convex.
 *
 * - `uid` / `ownerId` / `presenterId` store the authenticated identity's
 *   `tokenIdentifier` (Clerk today).
 * - ISO timestamp strings are preserved from the Jazz schema so UI mappers
 *   and relative-time formatting keep working unchanged.
 * - One-per-user rows (players, votes, submissions) are enforced by
 *   transactional read-then-write inside mutations.
 */
export default defineSchema({
  decks: defineTable({
    ownerId: v.string(),
    title: v.string(),
    /** Raw lesson markdown — the source of truth. Slides are derived on read. */
    markdown: v.optional(v.string()),
    updatedAt: v.string(),
    createdAt: v.optional(v.string()),
  }).index("by_ownerId_and_updatedAt", ["ownerId", "updatedAt"]),

  liveSessions: defineTable({
    presenterId: v.string(),
    /** Deck this session was started from (snapshot; not a FK). */
    deckId: v.string(),
    deckTitle: v.string(),
    markdown: v.string(),
    activeSlideIndex: v.number(),
    status: v.union(v.literal("live"), v.literal("ended")),
    isLobbyVisible: v.boolean(),
    closedPollKeys: v.array(v.string()),
    /** At most one open question per session. */
    openQuestionKey: v.optional(v.string()),
    /** Short human join code. Source of truth; capability for /join. */
    joinCode: v.optional(v.string()),
    /** "game" = Kahoot-style question-only mode; absent = slides. */
    mode: v.optional(v.union(v.literal("slides"), v.literal("game"))),
    /** Server-owned game phase; every screen change is decided here. */
    gamePhase: v.optional(
      v.union(
        v.literal("lobby"),
        v.literal("countdown"),
        v.literal("question"),
        v.literal("reveal"),
        v.literal("leaderboard"),
        v.literal("podium")
      )
    ),
    /** Question the countdown/question/reveal phases refer to. */
    gameQuestionKey: v.optional(v.string()),
    /** Server clock when the current phase auto-advances (countdown/question). */
    phaseEndsAtMs: v.optional(v.number()),
    /** Scheduled countdown → question job; cancelled on skip/finish/end. */
    phaseJobId: v.optional(v.id("_scheduled_functions")),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_presenterId_and_deckId_and_status", [
      "presenterId",
      "deckId",
      "status",
    ])
    .index("by_joinCode_and_status", ["joinCode", "status"])
    .index("by_status_and_updatedAt", ["status", "updatedAt"]),

  players: defineTable({
    sessionId: v.id("liveSessions"),
    uid: v.string(),
    name: v.string(),
    playPoints: v.number(),
    /** Game mode: consecutive correct answers (reset on a miss). */
    streak: v.optional(v.number()),
    /** Game mode: points (incl. streak bonus) from the last revealed question. */
    lastQuestionPoints: v.optional(v.number()),
    /** Game mode: rank before the last revealed question, for ▲/▼ deltas. */
    prevRank: v.optional(v.number()),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_uid", ["sessionId", "uid"]),

  pollVotes: defineTable({
    sessionId: v.id("liveSessions"),
    uid: v.string(),
    pollKey: v.string(),
    optionIndex: v.number(),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_pollKey", ["sessionId", "pollKey"])
    .index("by_sessionId_and_uid", ["sessionId", "uid"])
    .index("by_sessionId_and_uid_and_pollKey", [
      "sessionId",
      "uid",
      "pollKey",
    ]),

  questionStates: defineTable({
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    status: v.union(v.literal("idle"), v.literal("open"), v.literal("revealed")),
    openedAtMs: v.optional(v.number()),
    deadlineMs: v.optional(v.number()),
    durationSec: v.optional(v.number()),
    /** Server clock at settle; untimed speed window ends here. */
    revealedAtMs: v.optional(v.number()),
    correctOptionIndex: v.optional(v.number()),
    awardsSettled: v.optional(v.boolean()),
    /** Scheduled auto-expiry job; cancelled when the question closes. */
    expiryJobId: v.optional(v.id("_scheduled_functions")),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_questionKey", ["sessionId", "questionKey"])
    .index("by_sessionId_and_status", ["sessionId", "status"]),

  questionSubmissions: defineTable({
    sessionId: v.id("liveSessions"),
    uid: v.string(),
    questionKey: v.string(),
    optionIndex: v.number(),
    /** Server clock at submit; used for Kahoot speed scoring on reveal. */
    submittedAtMs: v.optional(v.number()),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_questionKey", ["sessionId", "questionKey"])
    .index("by_sessionId_and_uid", ["sessionId", "uid"])
    .index("by_sessionId_and_uid_and_questionKey", [
      "sessionId",
      "uid",
      "questionKey",
    ]),

  questionResults: defineTable({
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    counts: v.array(v.number()),
    answeredCount: v.number(),
    correctOptionIndex: v.optional(v.number()),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_questionKey", ["sessionId", "questionKey"]),

  /** Persistent TakeAway class. `joinCode` is the capability for students. */
  classes: defineTable({
    ownerId: v.string(),
    name: v.string(),
    joinCode: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_ownerId_and_updatedAt", ["ownerId", "updatedAt"])
    .index("by_joinCode", ["joinCode"]),

  classMembers: defineTable({
    classId: v.id("classes"),
    uid: v.string(),
    name: v.string(),
    joinedAt: v.string(),
  })
    .index("by_classId", ["classId"])
    .index("by_classId_and_uid", ["classId", "uid"])
    .index("by_uid", ["uid"]),

  takeaways: defineTable({
    classId: v.id("classes"),
    ownerId: v.string(),
    title: v.string(),
    markdown: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_classId_and_updatedAt", ["classId", "updatedAt"])
    .index("by_ownerId", ["ownerId"]),
})
