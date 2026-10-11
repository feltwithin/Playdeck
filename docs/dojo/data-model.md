# Dojo data model (Convex)

All tables are prefixed with `dojo`. Add them to `convex/schema.ts` in a clearly
fenced `// ── Dojo ──` section. Follow `convex/_generated/ai/guidelines.md`:
index names list every field, queries are bounded (`.take` / paginate), no
`.filter` where an index fits, and no wall-clock reads in queries (pass `nowMs`
as an argument).

Conventions copied from the existing schema: `uid` is the caller's
`tokenIdentifier`, and human-facing timestamps are ISO strings. **Engine timestamps
are `number` ms** (`…Ms`) because FSRS and replay do arithmetic on them.

## 1. Content (admin-owned)

```ts
dojoCourses: defineTable({
  slug: v.string(),                 // url segment, unique
  title: v.string(),
  description: v.string(),
  status: v.union(v.literal("draft"), v.literal("published"), v.literal("archived")),
  isPublic: v.boolean(),
  settings: courseSettingsValidator, // content-format.md §5
  publishedVersion: v.number(),      // 0 = never published
  fork: v.optional(v.object({        // forks.md: parent read live, minus these
    parentCourseId: v.id("dojoCourses"),
    disabledTopicIds, disabledKpIds, disabledLessonIds, disabledItemIds,
  })),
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
  publishedHash: v.optional(v.string()), // hash of markdown at last publish
}).index("by_courseId_and_topicKey", ["courseId", "topicKey"]),

dojoTopics: defineTable({
  courseId: v.id("dojoCourses"),
  key: v.string(),
  title: v.string(),
  order: v.number(),
  contentHash: v.string(),              // publish diff (all content rows carry one)
  retired: v.boolean(),
}).index("by_courseId_and_order", ["courseId", "order"])
  .index("by_courseId_and_key", ["courseId", "key"]),

dojoKps: defineTable({
  courseId: v.id("dojoCourses"),
  topicId: v.id("dojoTopics"),
  key: v.string(),
  title: v.string(),
  order: v.number(),                    // within topic
  prerequisiteKpIds: v.array(v.id("dojoKps")),
  entryB: v.number(),                   // 25th pct of active item b (engine §5 rule C)
  passB: v.number(),                    // engine §3
  contentHash: v.string(),
  retired: v.boolean(),
}).index("by_courseId_and_key", ["courseId", "key"])
  .index("by_topicId_and_order", ["topicId", "order"]),

dojoLessons: defineTable({
  courseId: v.id("dojoCourses"),
  topicId: v.id("dojoTopics"),
  key: v.string(),
  kind: v.union(v.literal("full"), v.literal("recap"), v.literal("alternative")),
  title: v.string(),
  estMinutes: v.number(),
  /** Compiled blocks. Lesson checks are client-graded so answers may ship. */
  blocks: v.array(v.object({
    role: v.union(v.literal("tutorial"), v.literal("example"), v.literal("check")),
    kpId: v.optional(v.id("dojoKps")),
    checkKey: v.optional(v.string()),
    block: lessonBlockValidator,        // mirrors LessonBlock union
  })),
  contentHash: v.string(),
  retired: v.boolean(),
}).index("by_topicId_and_kind", ["topicId", "kind"])
  .index("by_courseId_and_key", ["courseId", "key"]),

dojoItems: defineTable({
  courseId: v.id("dojoCourses"),
  kpId: v.id("dojoKps"),
  key: v.string(),
  difficulty: v.number(),               // 1..5 author-set
  b: v.number(),                        // derived from difficulty
  format: v.union(v.literal("input"), v.literal("mcq")),
  title: v.optional(v.string()),        // optional `## Title` of the block
  prompt: v.string(),
  /** mcq only, canonical order. The client shuffles for display. */
  options: v.optional(v.array(v.object({ markdown: v.string(), mistake: v.optional(v.string()) }))),
  // ── answer key: shipped with the served item; the client grades (SPEC decision 6) ──
  correctIndex: v.optional(v.number()),
  answerSpec: v.optional(mathAnswerSpecValidator),
  explanation: v.string(),
  solutionSteps: v.optional(v.array(v.string())),
  status: v.union(v.literal("active"), v.literal("paused"), v.literal("retired")),
  pausedReason: v.optional(v.union(v.literal("author"), v.literal("reports"))),
  contentHash: v.string(),
  answerHash: v.string(),               // hash of correctIndex/answerSpec only
}).index("by_kpId_and_status", ["kpId", "status"])
  .index("by_kpId_and_courseId_and_status", ["kpId", "courseId", "status"]) // fork leak guard
  .index("by_courseId_and_key", ["courseId", "key"]),

/** Running counters for Studio. One row per item; updated in submit. */
dojoItemStats: defineTable({
  itemId: v.id("dojoItems"),
  attempts: v.number(), correct: v.number(), dontKnow: v.number(), skips: v.number(),
  optionCounts: v.optional(v.array(v.number())),   // by canonical option index
  mistakeCounts: v.record(v.string(), v.number()),
}).index("by_itemId", ["itemId"]),

dojoPublishes: defineTable({
  courseId: v.id("dojoCourses"),
  version: v.number(),
  publishedBy: v.string(),
  publishedAt: v.string(),
  summary: v.object({ added: v.number(), changed: v.number(), retired: v.number(),
                      answerKeyChanges: v.array(v.id("dojoItems")) }),
}).index("by_courseId_and_version", ["courseId", "version"]),
```

`mathAnswerSpecValidator` and `lessonBlockValidator` live in
`convex/dojo/validators.ts` and must mirror `MathAnswerSpec` / `LessonBlock`.
Add a type-level test asserting `Infer<…>` equals the TS types.

## 2. Class links and overlays (teacher-owned)

```ts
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
}).index("by_classId", ["classId"])
  .index("by_courseId_and_classId", ["courseId", "classId"]),

dojoExams: defineTable({
  classId: v.optional(v.id("classes")), // unset = course-level exam (admin, Studio)
  courseId: v.id("dojoCourses"),
  title: v.string(),
  dateMs: v.number(),
  topics: v.array(v.object({ topicId: v.id("dojoTopics"), weight: v.number() })),
  aggregation: v.union(v.literal("min"), v.literal("weighted")),
}).index("by_classId_and_dateMs", ["classId", "dateMs"])
  .index("by_courseId_and_classId_and_dateMs", ["courseId", "classId", "dateMs"]),
```

**Effective overlay for a student** = intersection over all of their linked
classes for that course. A KP is hidden only if **every** linking class disables it.
Public-only access has no overlay. Exams are the course's own exams (no `classId`, set by
the admin in Studio, seen by everyone who can reach the course) plus the union over their classes. The
effective `targetSuccess` is the minimum override, or the course setting if there is none.
Implement this once in `convex/dojo/lib/access.ts → effectiveCourseView(ctx, uid, courseId)`.

Disabled content: not served, not counted in readiness, and never a routing target.
**Exception:** if a disabled KP is an unmet prerequisite of an enabled KP, routing
still sends the student to it (correctness beats configuration). Studio warns the
teacher when they disable a KP that enabled KPs depend on.

## 3. Student state

**Forks (forks.md §4):** every student-state row below, plus `dojoOverrides` and `dojoFlags`,
carries the **progress course** (`CourseView.progressCourseId`, the parent for a fork), so
progress is shared between a course and its forks. `dojoServed` and `dojoEnrollments`
carry the course being viewed.

```ts
/** A student opted into a public course (class access is implicit). */
dojoEnrollments: defineTable({
  uid: v.string(), courseId: v.id("dojoCourses"),
  startedAt: v.string(), lastActiveMs: v.number(),
}).index("by_uid_and_courseId", ["uid", "courseId"])
  .index("by_courseId", ["courseId"]),

dojoKpStates: defineTable({
  uid: v.string(),
  courseId: v.id("dojoCourses"),
  kpId: v.id("dojoKps"),
  status: v.union(v.literal("learning"), v.literal("needs_lesson"),
                  v.literal("passed"), v.literal("relearning")),
  posterior: v.array(v.number()),        // GRID_SIZE (41) probabilities
  nAttempts: v.number(),                 // practice+review, excl. skips
  consecutiveDontKnow: v.number(),
  easyRemaining: v.number(),             // post-lesson easier items left
  consecutiveReviewIncorrect: v.number(), // rule R (engine §6); added in M2
  lastLessonCompletedMs: v.optional(v.number()), // rule A + "didn't help"; added in M2
  pendingLessonId: v.optional(v.id("dojoLessons")),
  pendingTriggerReason: v.optional(triggerReasonValidator),
  lastAttemptMs: v.optional(v.number()),
  passedAtMs: v.optional(v.number()),
  replayVersion: v.number(),             // bumped by each replay
}).index("by_uid_and_kpId", ["uid", "kpId"])
  .index("by_uid_and_courseId_and_status", ["uid", "courseId", "status"])
  .index("by_kpId_and_status", ["kpId", "status"]),
```
A missing row means `not_started`, with the prior posterior.

```ts
dojoCards: defineTable({                 // FSRS, one per passed KP
  uid: v.string(), courseId: v.id("dojoCourses"), kpId: v.id("dojoKps"),
  dueMs: v.number(), stability: v.number(), difficulty: v.number(),
  elapsedDays: v.number(), scheduledDays: v.number(),
  learningSteps: v.number(),             // ts-fsrs 5 short-term step index
  reps: v.number(), lapses: v.number(),
  state: v.number(),                     // ts-fsrs State: 0 New, 1 Learning, 2 Review, 3 Relearning
  lastReviewMs: v.optional(v.number()),
}).index("by_uid_and_courseId_and_dueMs", ["uid", "courseId", "dueMs"])
  .index("by_uid_and_kpId", ["uid", "kpId"]),

/** The one item currently served to a student in a course. Server picks it. */
dojoServed: defineTable({
  uid: v.string(), courseId: v.id("dojoCourses"),
  kpId: v.id("dojoKps"), itemId: v.id("dojoItems"),
  mode: v.union(v.literal("practice"), v.literal("review")),
  targetP: v.number(),
  servedAtMs: v.number(),
}).index("by_uid_and_courseId", ["uid", "courseId"]),

dojoAttempts: defineTable({
  uid: v.string(),
  courseId: v.id("dojoCourses"),
  kpId: v.id("dojoKps"),
  itemId: v.id("dojoItems"),
  mode: v.union(v.literal("practice"), v.literal("review")),
  responseType: v.union(v.literal("answer"), v.literal("skip"), v.literal("dont_know")),
  response: v.optional(v.union(
    v.object({ kind: v.literal("option"), index: v.number() }),  // canonical index
    v.object({ kind: v.literal("math"), value: inputResponseValidator }),
  )),
  correct: v.optional(v.boolean()),      // client-graded; undefined for skip
  mistake: v.optional(v.string()),       // server-derived from the mcq option
  answerHash: v.string(),                // answerHash the client graded against
  afterLessonId: v.optional(v.id("dojoLessons")),
  servedAtMs: v.number(),
  answeredAtMs: v.number(),
  disputed: v.boolean(),                 // student filed wrong_answer_key report
  voided: v.boolean(),                   // excluded from replay (admin)
}).index("by_uid_and_kpId_and_answeredAtMs", ["uid", "kpId", "answeredAtMs"])
  .index("by_itemId", ["itemId"])
  .index("by_courseId_and_answeredAtMs", ["courseId", "answeredAtMs"])
  .index("by_afterLessonId", ["afterLessonId"]),

/** Lesson-check / lesson-viewed exposure. No correctness, ever. */
dojoExposures: defineTable({
  uid: v.string(), itemOrCheckKey: v.string(), courseId: v.id("dojoCourses"), atMs: v.number(),
}).index("by_uid_and_courseId", ["uid", "courseId"]),

dojoLessonProgress: defineTable({
  uid: v.string(),
  courseId: v.id("dojoCourses"),
  lessonId: v.id("dojoLessons"),
  kpId: v.id("dojoKps"),                 // the slice that was served
  status: v.union(v.literal("offered"), v.literal("started"),
                  v.literal("completed"), v.literal("not_completed")),
  triggerReason: triggerReasonValidator, // new_topic | repeated_dont_know | model | review_lapse | routed_prereq | manual
  offeredAtMs: v.number(),
  completedAtMs: v.optional(v.number()),
}).index("by_uid_and_kpId_and_offeredAtMs", ["uid", "kpId", "offeredAtMs"])
  .index("by_lessonId_and_status", ["lessonId", "status"]),
```

`dojoLessonProgress` rows with `status="completed"` are **events in the replay
log** (engine.md §10). They widen the posterior.

## 4. Inbox, reports, audit

```ts
dojoFlags: defineTable({
  uid: v.string(),
  courseId: v.id("dojoCourses"),
  kpId: v.id("dojoKps"),
  reason: v.union(v.literal("stuck_after_lesson"), v.literal("teacher_manual")),
  status: v.union(v.literal("open"), v.literal("resolved")),
  createdAtMs: v.number(),
  lastTriggerMs: v.number(),              // bumped if it fires again while open
  triggerCount: v.number(),
  resolvedAtMs: v.optional(v.number()),
  resolvedBy: v.optional(v.string()),
  note: v.optional(v.string()),
}).index("by_courseId_and_status_and_createdAtMs", ["courseId", "status", "createdAtMs"])
  .index("by_uid_and_kpId_and_status", ["uid", "kpId", "status"])
  .index("by_kpId_and_status", ["kpId", "status"]),

dojoReports: defineTable({
  uid: v.string(),
  courseId: v.id("dojoCourses"),
  target: v.union(
    v.object({ kind: v.literal("item"), itemId: v.id("dojoItems"), attemptId: v.optional(v.id("dojoAttempts")) }),
    v.object({ kind: v.literal("lessonBlock"), lessonId: v.id("dojoLessons"), blockIndex: v.number() }),
  ),
  category: v.union(v.literal("wrong_answer_key"), v.literal("typo"),
                    v.literal("unclear"), v.literal("broken_display"), v.literal("other")),
  message: v.string(),                    // ≤ 1000 chars
  publishedVersion: v.number(),
  status: v.union(v.literal("open"), v.literal("accepted"), v.literal("rejected"),
                  v.literal("duplicate")),
  adminNote: v.optional(v.string()),
  createdAtMs: v.number(),
  resolvedAtMs: v.optional(v.number()),
  studentSeenResolution: v.boolean(),
}).index("by_courseId_and_status_and_createdAtMs", ["courseId", "status", "createdAtMs"])
  .index("by_uid_and_createdAtMs", ["uid", "createdAtMs"]),
  // M6 additions: `itemId: v.optional(v.id("dojoItems"))` (denormalised from an
  // item target, index by_itemId_and_status, for the auto-pause count),
  // `fixedInVersion: v.optional(v.number())` (set by the publish that changes the
  // target of an accepted report), and a third target `{ kind: "kp", kpId }` used by
  // the teacher's hot-spot "Tell the course admin".

dojoAuditLog: defineTable({
  actorUid: v.string(),
  action: v.string(),                     // "override.pass", "override.reset", "regrade", "flag.resolve", …
  courseId: v.optional(v.id("dojoCourses")),
  subjectUid: v.optional(v.string()),
  details: v.string(),                    // JSON, ≤ 4 KB
  atMs: v.number(),
}).index("by_courseId_and_atMs", ["courseId", "atMs"])
  .index("by_subjectUid_and_atMs", ["subjectUid", "atMs"]),

/** M6: in-app note that isn't a report's own resolution. */
dojoNotices: defineTable({
  uid: v.string(), courseId: v.id("dojoCourses"),
  kind: v.literal("regrade_correct"),     // an attempt flipped incorrect → correct
  itemId: v.id("dojoItems"), attemptId: v.id("dojoAttempts"),
  atMs: v.number(), seen: v.boolean(),
}).index("by_uid_and_seen_and_atMs", ["uid", "seen", "atMs"]),

/** M6: one answer-key fix. Publish files it; the admin's browser re-grades; a
 *  scheduled mutation replays every student who answered the item. */
dojoRegrades: defineTable({
  courseId: v.id("dojoCourses"), itemId: v.id("dojoItems"),
  status: v.union(v.literal("pending"), v.literal("replaying"), v.literal("done")),
  regraded: v.number(), flipped: v.number(), replayed: v.number(),
  startedBy: v.string(), createdAtMs: v.number(), doneAtMs: v.optional(v.number()),
}).index("by_courseId_and_status", ["courseId", "status"])
  .index("by_itemId", ["itemId"]),

/** Teacher/admin overrides and implicit credit (engine.md §4a) — events in the replay log. */
dojoOverrides: defineTable({
  uid: v.string(), kpId: v.id("dojoKps"), courseId: v.id("dojoCourses"),
  kind: v.union(v.literal("mark_passed"), v.literal("reset"), v.literal("dismiss_lesson"),
                v.literal("inferred_pass"), v.literal("implicit_review")),
  actorUid: v.string(), atMs: v.number(),
}).index("by_uid_and_kpId_and_atMs", ["uid", "kpId", "atMs"]),

/** Placement / "I know this" test-out, one per (uid, progress course) (engine.md §4a). */
dojoPlacements: defineTable({
  uid: v.string(), courseId: v.id("dojoCourses"),
  status: v.union(v.literal("active"), v.literal("done"), v.literal("declined")),
  targetKpId: v.optional(v.id("dojoKps")),          // set = test-out
  answers: v.array(v.object({ kpId, itemId, correct: v.boolean() })),  // ≤ 12
  served: v.optional(v.object({ kpId, itemId, servedAtMs: v.number() })),
  placedCount: v.optional(v.number()),
  startedAtMs: v.number(), finishedAtMs: v.optional(v.number()),
}).index("by_uid_and_courseId", ["uid", "courseId"]),
```

## 5. Invariants (write tests for each)

1. Every `answer` attempt stores its raw `response`, `correct` and the `answerHash`
   it was graded against, so audits and re-grades never need the student again.
   (Answer keys are not secret, see SPEC decision 6.)
2. At most one `dojoServed` row per `(uid, courseId)`. Submitting requires the
   submitted `itemId` to equal the served row's.
3. `dojoKpStates.posterior` always sums to 1 (±1e-9) and has length `GRID_SIZE`.
4. At most one open `dojoFlags` per `(uid, kpId)`.
5. `dojoKpStates` and `dojoCards` equal `replay(attempts, lessonCompletions,
   overrides)` for that `(uid, kpId)`. Property test: random logs → incremental
   updates == full replay.
6. Teachers can only read state for uids that are members of a class they own and that is
   linked to the course.
7. Lesson-check results never appear in any table.

## 6. Bounds

- Class size ≤ 500 (`MAX_REVIEWS_PER_SET` precedent), course ≤ 60 topics,
  ≤ 400 KPs, ≤ 20 000 items. The progress heatmap reads `dojoKpStates` per
  class with pagination by student.
- Item stats are counter documents. They are expected to have low contention at class scale. If
  `convex-advisor` shows OCC conflicts, switch to `@convex-dev/aggregate`.
- Rate-limit `submitAttempt` (≤ 1 per 2 s per user) and `fileReport` (≤ 20/day per
  user) with `@convex-dev/rate-limiter`, as the guidelines require.
