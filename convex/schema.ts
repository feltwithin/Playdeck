import { defineSchema, defineTable } from "convex/server"
import { v } from "convex/values"

import {
  attemptResponseValidator,
  courseSettingsValidator,
  courseStatusValidator,
  focusGroupsValidator,
  itemOptionValidator,
  lessonBlockValidator,
  mathAnswerSpecValidator,
  reportCategoryValidator,
  reportStatusValidator,
  reportTargetValidator,
  responseTypeValidator,
  servedProbeValidator,
  submitResultValidator,
  triggerReasonValidator,
} from "./dojo/validators"

const lessonBlocksValidator = v.array(
  v.object({
    role: v.union(v.literal("tutorial"), v.literal("example"), v.literal("check")),
    kpId: v.optional(v.id("dojoKps")),
    checkKey: v.optional(v.string()),
    /** A worked example's id: the section an item's `sectionKey` names. */
    exampleKey: v.optional(v.string()),
    block: lessonBlockValidator,
  })
)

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
    /**
     * Sessions from before `liveSessionDecks` only. Every live query reads
     * this row, so the deck lives in its own table to keep those reads small.
     */
    markdown: v.optional(v.string()),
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

  /** Deck markdown frozen at go-live, one per session. */
  liveSessionDecks: defineTable({
    sessionId: v.id("liveSessions"),
    markdown: v.string(),
  }).index("by_sessionId", ["sessionId"]),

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
    /** Rows from before `takeawayBodies` only; lists read these rows, so the lesson lives apart. */
    markdown: v.optional(v.string()),
    /** The folder it sits in; none means the class's top level. */
    folderId: v.optional(v.id("takeawayFolders")),
    /** A section id from its folder's `sections`; none means above the sections. */
    sectionId: v.optional(v.string()),
    /** Teacher-set order within its folder/section; unset rows follow, oldest first. */
    position: v.optional(v.number()),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_classId_and_updatedAt", ["classId", "updatedAt"])
    .index("by_ownerId", ["ownerId"]),

  /** A folder of TakeAways in a class, split into ordered sections. */
  takeawayFolders: defineTable({
    classId: v.id("classes"),
    ownerId: v.string(),
    name: v.string(),
    position: v.number(),
    sections: v.array(v.object({ id: v.string(), title: v.string() })),
    createdAt: v.string(),
    updatedAt: v.string(),
  }).index("by_classId_and_position", ["classId", "position"]),

  /** A TakeAway's lesson markdown. */
  takeawayBodies: defineTable({
    takeawayId: v.id("takeaways"),
    markdown: v.string(),
  }).index("by_takeawayId", ["takeawayId"]),

  /** A student's "Saved" TakeAway for one deck: questions saved in live sessions. */
  savedTakeaways: defineTable({
    uid: v.string(),
    /** Session `deckId` (snapshot string, like `liveSessions.deckId`). */
    deckId: v.string(),
    deckTitle: v.string(),
    questionCount: v.number(),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_uid_and_updatedAt", ["uid", "updatedAt"])
    .index("by_uid_and_deckId", ["uid", "deckId"]),

  /** One saved question: the slide's Markdown as the teacher wrote it (notes stripped). */
  savedQuestions: defineTable({
    savedTakeawayId: v.id("savedTakeaways"),
    questionKey: v.string(),
    slideIndex: v.number(),
    title: v.string(),
    body: v.string(),
    savedAt: v.string(),
  })
    .index("by_savedTakeawayId_and_slideIndex", ["savedTakeawayId", "slideIndex"])
    .index("by_savedTakeawayId_and_questionKey", [
      "savedTakeawayId",
      "questionKey",
    ]),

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
    /**
     * Set on a fork (docs/dojo/forks.md): the parent's published content is
     * read live, minus these, plus the fork's own rows. Progress is shared.
     */
    fork: v.optional(
      v.object({
        parentCourseId: v.id("dojoCourses"),
        disabledTopicIds: v.array(v.id("dojoTopics")),
        disabledKpIds: v.array(v.id("dojoKps")),
        disabledLessonIds: v.array(v.id("dojoLessons")),
        disabledItemIds: v.array(v.id("dojoItems")),
      })
    ),
    /** "Change focus" groups; a fork without its own uses its parent's. */
    focusGroups: v.optional(focusGroupsValidator),
    createdAt: v.string(),
    updatedAt: v.string(),
  })
    .index("by_slug", ["slug"])
    .index("by_status_and_isPublic", ["status", "isPublic"])
    .index("by_fork_parentCourseId", ["fork.parentCourseId"]),

  /** Draft source, one per topic. Edited in Studio; compiled on publish. */
  dojoTopicSources: defineTable({
    courseId: v.id("dojoCourses"),
    topicKey: v.string(),
    markdown: v.string(),
    updatedAt: v.string(),
    /** Hash of `markdown` at last publish. */
    publishedHash: v.optional(v.string()),
  }).index("by_courseId_and_topicKey", ["courseId", "topicKey"]),

  /**
   * A topic source written outside Studio (the playdeck-dojo skill) and parked
   * for review. Accepting copies it into `dojoTopicSources` and publishes the course.
   */
  dojoDrafts: defineTable({
    /** The course it's meant for; the admin can change it before committing. */
    courseId: v.optional(v.id("dojoCourses")),
    /** From the front matter (`topic:` or `extends:`), refreshed on save. */
    topicKey: v.string(),
    title: v.string(),
    markdown: v.string(),
    /** Counts for the drafts list, refreshed on save. */
    kpCount: v.number(),
    lessonCount: v.number(),
    itemCount: v.number(),
    /** What the draft was written from, for the reviewer. */
    sourceNotes: v.optional(v.string()),
    /**
     * Drafts uploaded together (a topic split): accepting one accepts every
     * open draft of the group in the course, in one publish.
     */
    group: v.optional(v.string()),
    status: v.union(v.literal("draft"), v.literal("committed"), v.literal("discarded")),
    createdAt: v.string(),
    updatedAt: v.string(),
    committedAt: v.optional(v.string()),
    committedBy: v.optional(v.string()),
  })
    .index("by_status", ["status"])
    .index("by_courseId_and_status", ["courseId", "status"]),

  /**
   * Lesson/practice figures (SVG) the playdeck-dojo skill uploads. Content
   * addressed: served at `<site>/dojo/figures/<hash>.svg` and linked from
   * topic Markdown, so a figure never changes under a published lesson.
   */
  dojoFigures: defineTable({
    /** sha256 of the SVG, first 16 hex chars. */
    hash: v.string(),
    storageId: v.id("_storage"),
    /** The figure script it was rendered from, for re-rendering later. */
    source: v.optional(v.string()),
    createdAt: v.string(),
  })
    .index("by_hash", ["hash"])
    .index("by_storageId", ["storageId"]),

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
    /**
     * KPs this one was split from (`from:` in the topic). Replay reads their
     * logs as part of this KP's, so a student's progress carries over.
     */
    fromKpIds: v.optional(v.array(v.id("dojoKps"))),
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
    /**
     * Rows published before `dojoLessonBodies` only (read via `lessonBlocks`).
     * The course model reads every lesson row, so the content lives apart.
     */
    blocks: v.optional(lessonBlocksValidator),
    contentHash: v.string(),
    retired: v.boolean(),
  })
    .index("by_topicId_and_kind", ["topicId", "kind"])
    .index("by_courseId_and_key", ["courseId", "key"]),

  /**
   * One course's live (non-retired) topics, KPs and lessons, with only the
   * fields the engine and course map read. Rebuilt at the end of each
   * publish, so a practice click reads this one row instead of every row.
   */
  dojoCourseGraphs: defineTable({
    courseId: v.id("dojoCourses"),
    topics: v.array(
      v.object({
        id: v.id("dojoTopics"),
        key: v.string(),
        title: v.string(),
        order: v.number(),
      })
    ),
    kps: v.array(
      v.object({
        id: v.id("dojoKps"),
        topicId: v.id("dojoTopics"),
        title: v.string(),
        order: v.number(),
        prerequisiteKpIds: v.array(v.id("dojoKps")),
        entryB: v.number(),
        passB: v.number(),
      })
    ),
    lessons: v.array(
      v.object({
        id: v.id("dojoLessons"),
        topicId: v.id("dojoTopics"),
        kind: v.union(v.literal("full"), v.literal("recap"), v.literal("alternative")),
      })
    ),
  }).index("by_courseId", ["courseId"]),

  /** A lesson's compiled blocks. Lesson checks are client-graded, so answers may ship. */
  dojoLessonBodies: defineTable({
    lessonId: v.id("dojoLessons"),
    blocks: lessonBlocksValidator,
  }).index("by_lessonId", ["lessonId"]),

  dojoItems: defineTable({
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    key: v.string(),
    /** The full lesson's worked example this item practises (`ex=`). */
    sectionKey: v.optional(v.string()),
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
    /** mcq "select all that apply": every correct option (2+); correctIndex is the first. */
    correctIndices: v.optional(v.array(v.number())),
    answerSpec: v.optional(mathAnswerSpecValidator),
    explanation: v.string(),
    solutionSteps: v.optional(v.array(v.string())),
    status: v.union(v.literal("active"), v.literal("paused"), v.literal("retired")),
    pausedReason: v.optional(v.union(v.literal("author"), v.literal("reports"))),
    contentHash: v.string(),
    /** Hash of correctIndex/correctIndices/answerSpec only. */
    answerHash: v.string(),
  })
    .index("by_kpId_and_status", ["kpId", "status"])
    .index("by_kpId_and_courseId_and_status", ["kpId", "courseId", "status"])
    .index("by_courseId_and_key", ["courseId", "key"]),

  /**
   * Active items per KP and item course (a fork can add items to a parent
   * KP), kept in step with every item status write. Weighted exam readiness
   * reads these instead of the items.
   */
  dojoKpItemCounts: defineTable({
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    active: v.number(),
  }).index("by_kpId_and_courseId", ["kpId", "courseId"]),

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

  // ── Dojo ── class links and overlays (data-model.md §2: teacher-owned)

  dojoClassLinks: defineTable({
    classId: v.id("classes"),
    courseId: v.id("dojoCourses"),
    linkedBy: v.string(),
    linkedAt: v.string(),
    disabledTopicIds: v.array(v.id("dojoTopics")),
    disabledKpIds: v.array(v.id("dojoKps")),
    disabledLessonIds: v.array(v.id("dojoLessons")),
    settingsOverride: v.object({
      targetSuccess: v.optional(v.number()),
      fsrsRequestRetention: v.optional(v.number()),
    }),
  })
    .index("by_classId", ["classId"])
    .index("by_courseId_and_classId", ["courseId", "classId"]),

  dojoExams: defineTable({
    /** Unset = a course-level exam (admin-set), seen by everyone on the course. */
    classId: v.optional(v.id("classes")),
    courseId: v.id("dojoCourses"),
    title: v.string(),
    dateMs: v.number(),
    topics: v.array(v.object({ topicId: v.id("dojoTopics"), weight: v.number() })),
    aggregation: v.union(v.literal("min"), v.literal("weighted")),
  })
    .index("by_classId_and_dateMs", ["classId", "dateMs"])
    .index("by_courseId_and_classId_and_dateMs", ["courseId", "classId", "dateMs"]),

  // ── Dojo ── student state (data-model.md §3)

  /** The focus group a student picked in "Change focus"; no row = Auto. */
  dojoFocus: defineTable({
    uid: v.string(),
    /** The course the student is on (a fork's own id, since groups are per course). */
    courseId: v.id("dojoCourses"),
    groupKey: v.string(),
    updatedAt: v.string(),
  }).index("by_uid_and_courseId", ["uid", "courseId"]),

  /** A student opted into a public course (class access is implicit). */
  dojoEnrollments: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    startedAt: v.string(),
    lastActiveMs: v.number(),
  })
    .index("by_uid_and_courseId", ["uid", "courseId"])
    .index("by_courseId", ["courseId"]),

  /** A missing row means not started, with the prior posterior. */
  dojoKpStates: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    status: v.union(
      v.literal("learning"),
      v.literal("needs_lesson"),
      v.literal("passed"),
      v.literal("relearning")
    ),
    /** GRID_SIZE (41) probabilities. */
    posterior: v.array(v.number()),
    /** Practice + review, excluding skips. */
    nAttempts: v.number(),
    consecutiveDontKnow: v.number(),
    easyRemaining: v.number(),
    consecutiveReviewIncorrect: v.number(),
    lastLessonCompletedMs: v.optional(v.number()),
    /** Passed by implicit credit, not yet answered directly (engine.md §4a). */
    inferred: v.optional(v.boolean()),
    pendingLessonId: v.optional(v.id("dojoLessons")),
    pendingTriggerReason: v.optional(triggerReasonValidator),
    /** The section of the pending lesson to open: the missed item's example. */
    pendingSectionKey: v.optional(v.string()),
    lastAttemptMs: v.optional(v.number()),
    /** Last graded answer (skips excluded): the drift clock. */
    lastGradedMs: v.optional(v.number()),
    passedAtMs: v.optional(v.number()),
    /** Bumped by each replay. */
    replayVersion: v.number(),
  })
    .index("by_uid_and_kpId", ["uid", "kpId"])
    .index("by_uid_and_courseId_and_status", ["uid", "courseId", "status"])
    .index("by_kpId_and_status", ["kpId", "status"]),

  /** FSRS memory state, one per passed KP. */
  dojoCards: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    dueMs: v.number(),
    stability: v.number(),
    difficulty: v.number(),
    elapsedDays: v.number(),
    scheduledDays: v.number(),
    learningSteps: v.number(),
    reps: v.number(),
    lapses: v.number(),
    /** ts-fsrs State: 0 New, 1 Learning, 2 Review, 3 Relearning. */
    state: v.number(),
    lastReviewMs: v.optional(v.number()),
  })
    .index("by_uid_and_courseId_and_dueMs", ["uid", "courseId", "dueMs"])
    .index("by_uid_and_kpId", ["uid", "kpId"]),

  /**
   * The one item on a student's screen in a course. The server picks it, and
   * it stays (answered, with its result) until the student moves on, so
   * nothing but `advance` or a focus change replaces it.
   */
  dojoServed: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    itemId: v.id("dojoItems"),
    mode: v.union(v.literal("practice"), v.literal("review")),
    targetP: v.number(),
    servedAtMs: v.number(),
    /** A foundation question for `probe.targetKpId`. */
    probe: v.optional(servedProbeValidator),
    /** Review mode: the header count and skip cap, as of serving. */
    review: v.optional(v.object({ left: v.number(), skipsLeft: v.number() })),
    /** Exam prep on a passed KP (engine.md §11a): the header's prep chip. */
    examPrep: v.optional(v.boolean()),
    /** Set by `submitAttempt`; the student is reading the result. */
    answered: v.optional(
      v.object({
        responseType: responseTypeValidator,
        response: v.optional(attemptResponseValidator),
        correct: v.optional(v.boolean()),
        result: submitResultValidator,
      })
    ),
    /** A foundation question already picked: `advance` serves it next. */
    next: v.optional(
      v.object({
        kpId: v.id("dojoKps"),
        itemId: v.id("dojoItems"),
        probe: servedProbeValidator,
      })
    ),
  }).index("by_uid_and_courseId", ["uid", "courseId"]),

  dojoAttempts: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    itemId: v.id("dojoItems"),
    mode: v.union(v.literal("practice"), v.literal("review")),
    responseType: v.union(v.literal("answer"), v.literal("skip"), v.literal("dont_know")),
    /** Raw response: canonical option index (or indices, multi-select), or the typed math fields. */
    response: v.optional(attemptResponseValidator),
    /** Client-graded; undefined for skip. */
    correct: v.optional(v.boolean()),
    /** Server-derived from the chosen mcq option. */
    mistake: v.optional(v.string()),
    /** The answerHash the client graded against. */
    answerHash: v.string(),
    afterLessonId: v.optional(v.id("dojoLessons")),
    /** A foundation question asked by routing (engine.md §7). */
    probe: v.optional(v.boolean()),
    servedAtMs: v.number(),
    answeredAtMs: v.number(),
    /** Student filed a wrong_answer_key report. */
    disputed: v.boolean(),
    /** Excluded from replay (admin). */
    voided: v.boolean(),
    /** Earned when answered (engine/xp.ts); rows before XP have none. */
    xp: v.optional(v.number()),
  })
    .index("by_uid_and_kpId_and_answeredAtMs", ["uid", "kpId", "answeredAtMs"])
    .index("by_itemId", ["itemId"])
    .index("by_courseId_and_answeredAtMs", ["courseId", "answeredAtMs"])
    .index("by_afterLessonId", ["afterLessonId"]),

  /**
   * One row per student per local day: the daily goal, its quests and the
   * streak read these instead of scanning attempts.
   */
  dojoDailyActivity: defineTable({
    uid: v.string(),
    /** Student-local "YYYY-MM-DD" (engine/xp.ts `trustedDay`). */
    day: v.string(),
    xp: v.number(),
    goalXp: v.number(),
    /** Set from /dojo's first visit of the day; until then `goalXp` is the floor. */
    goalLocked: v.boolean(),
    /** XP by progress course, for each exam quest. */
    courseXp: v.record(v.id("dojoCourses"), v.number()),
    /** Correct reviews of fading topics. */
    reviews: v.number(),
    /** Topics passed. */
    passes: v.number(),
    /**
     * Today's quests as /dojo first set them (`lockGoal`), and which have
     * paid their bonus (engine/xp.ts `QUEST_XP`).
     */
    quests: v.optional(
      v.object({
        /** `reviews` that finishes the refresh quest. */
        freshReviews: v.optional(v.number()),
        exam: v.optional(v.object({ courseId: v.id("dojoCourses"), target: v.number() })),
        paid: v.array(v.union(v.literal("fresh"), v.literal("exam"))),
      })
    ),
  })
    .index("by_uid_and_day", ["uid", "day"])
    /** Studio's date-range XP leaderboard. */
    .index("by_day", ["day"]),

  /**
   * A student's public Dojo leaderboard name (full names stay private).
   * Unique by `usernameKey`, the lowercased username.
   */
  dojoUsernames: defineTable({
    uid: v.string(),
    username: v.string(),
    usernameKey: v.string(),
  })
    .index("by_uid", ["uid"])
    .index("by_usernameKey", ["usernameKey"]),

  /** A student's Dojo preferences. A missing row means the defaults. */
  dojoStudentSettings: defineTable({
    uid: v.string(),
    /** The daily goal they set; unset means Auto (sized each day). */
    dailyGoalXp: v.optional(v.number()),
    /** All XP ever earned: daily XP plus quest bonuses. */
    totalXp: v.optional(v.number()),
    /** Learn First (engine.md §4c): new topics open with their lesson. Unset = on. */
    learnFirst: v.optional(v.boolean()),
  }).index("by_uid", ["uid"]),

  /** Lesson-check / lesson-viewed exposure. Never holds correctness. */
  dojoExposures: defineTable({
    uid: v.string(),
    itemOrCheckKey: v.string(),
    courseId: v.id("dojoCourses"),
    atMs: v.number(),
  }).index("by_uid_and_courseId", ["uid", "courseId"]),

  dojoLessonProgress: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    lessonId: v.id("dojoLessons"),
    /** The slice that was served. */
    kpId: v.id("dojoKps"),
    status: v.union(
      v.literal("offered"),
      v.literal("started"),
      v.literal("completed"),
      v.literal("not_completed")
    ),
    triggerReason: triggerReasonValidator,
    offeredAtMs: v.number(),
    completedAtMs: v.optional(v.number()),
    /** Earned on completion (engine/xp.ts). */
    xp: v.optional(v.number()),
  })
    .index("by_uid_and_kpId_and_offeredAtMs", ["uid", "kpId", "offeredAtMs"])
    .index("by_uid_and_lessonId", ["uid", "lessonId"])
    .index("by_lessonId_and_status", ["lessonId", "status"]),

  /** TA-inbox entries (M5 reads them). At most one open per (uid, kpId). */
  dojoFlags: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kpId: v.id("dojoKps"),
    reason: v.union(v.literal("stuck_after_lesson"), v.literal("teacher_manual")),
    status: v.union(v.literal("open"), v.literal("resolved")),
    createdAtMs: v.number(),
    /** Bumped when it fires again while open. */
    lastTriggerMs: v.number(),
    triggerCount: v.number(),
    resolvedAtMs: v.optional(v.number()),
    resolvedBy: v.optional(v.string()),
    note: v.optional(v.string()),
  })
    .index("by_courseId_and_status_and_createdAtMs", [
      "courseId",
      "status",
      "createdAtMs",
    ])
    .index("by_uid_and_kpId_and_status", ["uid", "kpId", "status"])
    .index("by_kpId_and_status", ["kpId", "status"]),

  /** A student's claim that some content is wrong or unclear (M6). */
  dojoReports: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    target: reportTargetValidator,
    /** Denormalised from an item target, for the auto-pause count. */
    itemId: v.optional(v.id("dojoItems")),
    category: reportCategoryValidator,
    /** ≤ 1000 chars. */
    message: v.string(),
    publishedVersion: v.number(),
    status: reportStatusValidator,
    adminNote: v.optional(v.string()),
    createdAtMs: v.number(),
    resolvedAtMs: v.optional(v.number()),
    /** An accepted report is closed by the first publish that changes its target. */
    fixedInVersion: v.optional(v.number()),
    studentSeenResolution: v.boolean(),
  })
    .index("by_courseId_and_status_and_createdAtMs", [
      "courseId",
      "status",
      "createdAtMs",
    ])
    .index("by_uid_and_createdAtMs", ["uid", "createdAtMs"])
    .index("by_itemId_and_status", ["itemId", "status"]),

  /** Who changed what: overrides, pauses, report and flag resolutions, re-grades. */
  dojoAuditLog: defineTable({
    actorUid: v.string(),
    /** e.g. `override.mark_passed`, `report.accept`, `item.pause`, `regrade`. */
    action: v.string(),
    courseId: v.optional(v.id("dojoCourses")),
    subjectUid: v.optional(v.string()),
    /** JSON, ≤ 4 KB. */
    details: v.string(),
    atMs: v.number(),
  })
    .index("by_courseId_and_atMs", ["courseId", "atMs"])
    .index("by_subjectUid_and_atMs", ["subjectUid", "atMs"]),

  /** In-app notes to a student that aren't a report's own resolution. */
  dojoNotices: defineTable({
    uid: v.string(),
    courseId: v.id("dojoCourses"),
    kind: v.literal("regrade_correct"),
    itemId: v.id("dojoItems"),
    attemptId: v.id("dojoAttempts"),
    atMs: v.number(),
    seen: v.boolean(),
  }).index("by_uid_and_seen_and_atMs", ["uid", "seen", "atMs"]),

  /**
   * An answer-key fix (M6): re-grade the item's stale attempts in the admin's
   * browser, then replay every affected (uid, kpId). A row so it survives a
   * closed tab and the scheduled replay can report progress.
   */
  dojoRegrades: defineTable({
    courseId: v.id("dojoCourses"),
    itemId: v.id("dojoItems"),
    status: v.union(
      v.literal("pending"),
      v.literal("replaying"),
      v.literal("done")
    ),
    /** Attempts re-graded so far, and how many went wrong → right. */
    regraded: v.number(),
    flipped: v.number(),
    /** Student-KP logs replayed so far. */
    replayed: v.number(),
    startedBy: v.string(),
    createdAtMs: v.number(),
    doneAtMs: v.optional(v.number()),
  })
    .index("by_courseId_and_status", ["courseId", "status"])
    .index("by_itemId", ["itemId"]),

  /** Teacher/admin manual overrides: events in the replay log. */
  dojoOverrides: defineTable({
    uid: v.string(),
    kpId: v.id("dojoKps"),
    courseId: v.id("dojoCourses"),
    kind: v.union(
      v.literal("mark_passed"),
      v.literal("reset"),
      v.literal("dismiss_lesson"),
      v.literal("inferred_pass"),
      v.literal("implicit_review")
    ),
    /** The student themself for `inferred_pass` / `implicit_review`. */
    actorUid: v.string(),
    atMs: v.number(),
  }).index("by_uid_and_kpId_and_atMs", ["uid", "kpId", "atMs"]),

})
