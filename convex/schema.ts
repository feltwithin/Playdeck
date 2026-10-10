import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

import {
  courseSettingsValidator,
  courseStatusValidator,
  itemOptionValidator,
  lessonBlockValidator,
  mathAnswerSpecValidator,
} from "./dojo/validators"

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
    /** Server clock at submit; used for speed scoring on reveal. */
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

  // ── Dojo ── (docs/dojo/data-model.md §1: admin-owned content)

  dojoCourses: defineTable({
    slug: v.string(),
    title: v.string(),
    description: v.string(),
    status: courseStatusValidator,
    isPublic: v.boolean(),
    settings: courseSettingsValidator,
    /** 0 = never published. Bumped last, so students never see a half-published course. */
    publishedVersion: v.number(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_status_and_isPublic", ["status", "isPublic"]),

  /** Draft source, one per topic. Edited in Studio; compiled on publish. */
  dojoTopicSources: defineTable({
    courseId: v.id("dojoCourses"),
    topicKey: v.string(),
    markdown: v.string(),
    updatedAt: v.string(),
    /** Hash of `markdown` at last publish. */
    publishedHash: v.optional(v.string()),
  }).index("by_courseId_and_topicKey", ["courseId", "topicKey"]),

  dojoTopics: defineTable({
    courseId: v.id("dojoCourses"),
    key: v.string(),
    title: v.string(),
    order: v.number(),
    contentHash: v.string(),
    retired: v.boolean(),
  })
    .index("by_courseId_and_order", ["courseId", "order"])
    .index("by_courseId_and_key", ["courseId", "key"]),

  dojoKps: defineTable({
    courseId: v.id("dojoCourses"),
    topicId: v.id("dojoTopics"),
    key: v.string(),
    title: v.string(),
    /** Within the topic. */
    order: v.number(),
    prerequisiteKpIds: v.array(v.id("dojoKps")),
    /** 25th percentile of active item b (engine §5 rule C). */
    entryB: v.number(),
    /** 50th percentile of active item b (engine §3). */
    passB: v.number(),
    contentHash: v.string(),
    retired: v.boolean(),
  })
    .index("by_courseId_and_key", ["courseId", "key"])
    .index("by_topicId_and_order", ["topicId", "order"]),

  dojoLessons: defineTable({
    courseId: v.id("dojoCourses"),
    topicId: v.id("dojoTopics"),
    key: v.string(),
    kind: v.union(v.literal("full"), v.literal("recap"), v.literal("alternative")),
    title: v.string(),
    estMinutes: v.number(),
    /** Compiled blocks. Lesson checks are client-graded, so answers may ship. */
    blocks: v.array(
      v.object({
        role: v.union(v.literal("tutorial"), v.literal("example"), v.literal("check")),
        kpId: v.optional(v.id("dojoKps")),
        checkKey: v.optional(v.string()),
        block: lessonBlockValidator,
      })
    ),
    contentHash: v.string(),
    retired: v.boolean(),
  })
    .index("by_topicId_and_kind", ["topicId", "kind"])
    .index("by_courseId_and_key", ["courseId", "key"]),

  dojoItems: defineTable({
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    key: v.string(),
    /** 1..5, author-set. */
    difficulty: v.number(),
    /** Derived from difficulty. */
    b: v.number(),
    format: v.union(v.literal("input"), v.literal("mcq")),
    title: v.optional(v.string()),
    prompt: v.string(),
    /** mcq only, canonical order. The client shuffles for display. */
    options: v.optional(v.array(itemOptionValidator)),
    // Answer key: shipped with the served item; the client grades (SPEC decision 6).
    correctIndex: v.optional(v.number()),
    answerSpec: v.optional(mathAnswerSpecValidator),
    explanation: v.string(),
    solutionSteps: v.optional(v.array(v.string())),
    status: v.union(v.literal("active"), v.literal("paused"), v.literal("retired")),
    pausedReason: v.optional(v.union(v.literal("author"), v.literal("reports"))),
    contentHash: v.string(),
    /** Hash of correctIndex/answerSpec only. */
    answerHash: v.string(),
  })
    .index("by_kpId_and_status", ["kpId", "status"])
    .index("by_courseId_and_key", ["courseId", "key"]),

  /** Running counters for Studio. One row per item; updated in submit. */
  dojoItemStats: defineTable({
    itemId: v.id("dojoItems"),
    attempts: v.number(),
    correct: v.number(),
    dontKnow: v.number(),
    skips: v.number(),
    /** By canonical option index. */
    optionCounts: v.optional(v.array(v.number())),
    mistakeCounts: v.record(v.string(), v.number()),
  }).index("by_itemId", ["itemId"]),

  dojoPublishes: defineTable({
    courseId: v.id("dojoCourses"),
    version: v.number(),
    publishedBy: v.string(),
    publishedAt: v.string(),
    summary: v.object({
      added: v.number(),
      changed: v.number(),
      retired: v.number(),
      answerKeyChanges: v.array(v.id("dojoItems")),
    }),
  }).index("by_courseId_and_version", ["courseId", "version"]),
})
