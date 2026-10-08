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
    /** Students must have a saved full name before joining. */
    requireFullNames: v.optional(v.boolean()),
    instantFeedback: v.optional(v.boolean()),
    /**
     * Fair-picker round. `uid` is the student currently drawn (their device
     * pings); `skippedUids` are those marked "didn't pick" this round.
     * Holds uids only: full names never ride on the public session doc.
     */
    pick: v.optional(
      v.object({
        uid: v.optional(v.string()),
        drawnAtMs: v.number(),
        skippedUids: v.array(v.string()),
      })
    ),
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
    .index("by_sessionId_and_uid", ["sessionId", "uid"])
    .index("by_uid", ["uid"]),

  pollVotes: defineTable({
    sessionId: v.id("liveSessions"),
    uid: v.string(),
    pollKey: v.string(),
    optionIndex: v.number(),
  })
    .index("by_sessionId", ["sessionId"])
    .index("by_sessionId_and_pollKey", ["sessionId", "pollKey"])
    .index("by_sessionId_and_uid", ["sessionId", "uid"])
    .index("by_sessionId_and_uid_and_pollKey", ["sessionId", "uid", "pollKey"]),

  questionStates: defineTable({
    sessionId: v.id("liveSessions"),
    questionKey: v.string(),
    status: v.union(
      v.literal("idle"),
      v.literal("open"),
      v.literal("revealed")
    ),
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
    /**
     * Typed-answer questions: what the student entered (LaTeX). Graded on
     * their device; `optionIndex` holds the outcome (0 correct, 1 incorrect).
     */
    answerLatex: v.optional(v.string()),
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

  /**
   * A student's school ID, set once: derived from their school email, or
   * typed in when the email doesn't carry it. Links Gradrr results to them.
   */
  studentProfiles: defineTable({
    uid: v.string(),
    studentId: v.string(),
    source: v.union(v.literal("email"), v.literal("manual")),
    createdAt: v.string(),
  })
    .index("by_uid", ["uid"])
    .index("by_studentId", ["studentId"]),

  /** A student's full name (with diacritics), saved once and reused. Private. */
  studentNames: defineTable({
    uid: v.string(),
    fullName: v.string(),
    updatedAt: v.string(),
  }).index("by_uid", ["uid"]),

  /** How many times a presenter has called on each student (fair picker). */
  pickCounts: defineTable({
    presenterId: v.string(),
    uid: v.string(),
    count: v.number(),
    lastPickedAt: v.string(),
  })
    .index("by_presenterId", ["presenterId"])
    .index("by_presenterId_and_uid", ["presenterId", "uid"]),

  /** One Gradrr assignment imported into a class. */
  reviewSets: defineTable({
    classId: v.id("classes"),
    ownerId: v.string(),
    sourceAssignmentId: v.number(),
    /** Other Gradrr assignments merged into this set. */
    mergedAssignmentIds: v.optional(v.array(v.number())),
    /** Hidden from students when false. Sets from before this field count as published. */
    published: v.optional(v.boolean()),
    title: v.string(),
    importedAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_classId_and_updatedAt", ["classId", "updatedAt"])
    .index("by_classId_and_sourceAssignmentId", [
      "classId",
      "sourceAssignmentId",
    ]),

  /** One student's approved Gradrr result. Matched to students by `studentId`. */
  reviews: defineTable({
    reviewSetId: v.id("reviewSets"),
    classId: v.id("classes"),
    studentId: v.string(),
    sourceSubmissionId: v.number(),
    examCode: v.union(v.string(), v.null()),
    score: v.number(),
    maxScore: v.union(v.number(), v.null()),
    approvedAt: v.string(),
    generalNote: v.string(),
    questions: v.array(
      v.object({
        label: v.string(),
        awarded: v.number(),
        max: v.number(),
        earnedBecause: v.string(),
        notes: v.array(v.string()),
      })
    ),
    pages: v.array(
      v.object({ full: v.id("_storage"), thumb: v.id("_storage") })
    ),
  })
    .index("by_reviewSetId_and_studentId", ["reviewSetId", "studentId"])
    .index("by_classId_and_studentId", ["classId", "studentId"]),
})
