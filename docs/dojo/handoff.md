# Dojo handoff

Last updated: 2026-10-10 (M6d + prod rollout) · Written for the next implementing agent

Read `SPEC.md` first, then `build-plan.md`, then this file. This file covers what is
done, what is uncommitted, the gotchas found so far, and the exact next steps.

## 1. Where things stand

| Stage | State |
|---|---|
| Spikes S1–S3 | Done (`spikes/`). S1 dropped; S2 now backs the skill's `check-answers`; S3 pins `ts-fsrs@5.4.2`. |
| **M1 Content pipeline** | Committed on branch `dojo/m1-content-pipeline` (63ddaec). Josh's browser check passed (2026-10-10). |
| **M2 Engine + simulation** | Done on branch `dojo/m2-engine` (on top of M1). All 8 simulation cells pass after the A + B decision (`spikes/simulation.md`). |
| **M3 Practice loop** | Done on branch `dojo/m3-practice` (uncommitted). Browser check with a real class student is Josh's to do (see §4). |
| **M4 Lessons + routing + flags** | Done on branch `dojo/m3-practice` (uncommitted, on top of M3). Browser check is Josh's (see §4). |
| **M5 Teacher class tab + TA inbox** | Done on branch `dojo/m3-practice` (uncommitted, on top of M4). Browser check is Josh's (see §4). |
| **M6 Reviews, readiness, reports, re-grade** | Done on branch `dojo/m3-practice` (committed in three stages, M6a–c). Browser check is Josh's (see §4, step 3d). |
| **M6d Forks + course exams** | Done on branch `dojo/m3-practice` (committed M6d-1 to M6d-3). Browser check is Josh's (see §4, step 3e). |
| **Prod rollout** | Done (2026-10-10): Dojo is **on prod for all students** (`DOJO_ENABLED=true`), and Studio is admin-only. Includes the drafts pipeline, the `playdeck-dojo` skill and the new `/dojo` landing. See §2h. |
| M7–M8 | Not started (except the skill, which shipped early). |

### Decisions made during M1 (already written into the spec)

- **Templates are dropped (2026-10-10).** Every practice item is concrete Markdown.
  The `playdeck-dojo` skill (M8) grows pools by writing variants of 1–2 seed items and
  computing each key with `check-answers`. The **author provides every answer key**.
  Compute Engine is only (a) the student-side equivalence grader (`gradeInput`) and (b)
  the skill's authoring aid. It never runs at publish or in Convex.
- Course settings are **read-only** in Studio until the M7 tuning page (the spec requires a
  simulation run before saving them).
- A topic whose front-matter `topic:` doesn't match its source key saves fine and fails
  at **publish** (so autosave never fails mid-edit).
- Answer-key changes are **listed** on the publish review but **not blocked**. Blocking
  ("item has attempts → require re-grade") lands in **M3** when `dojoAttempts` exists.
- Schema additions beyond data-model.md's first draft (doc already updated):
  `contentHash` on `dojoTopics` / `dojoKps` / `dojoLessons`, optional `title` on `dojoItems`.
- Lesson meta accepts optional `title="…"` (defaults to the topic title).
- Ids (lessons, check ids, items) share **one namespace per course**.

## 2. Files added or changed in M1

```
docs/dojo/*                         spec edits (templates removed), this handoff
features/dojo/content/
  parse-topic.ts (+ .test.ts)       topic Markdown → ParsedTopic, line-numbered errors/warnings
  compile-course.ts (+ .test.ts)    all topics → CompiledCourse (prereqs, cycles, b/passB/entryB, hashes)
  diff.ts                           compiled vs published snapshot → added/changed/retired
  hash.ts                           sync cyrb53 + stable JSON (no async crypto needed)
  settings.ts                       CourseSettings + defaults + difficultyToB
  fixtures/binomial.md              4 KPs, 3 lessons, 63 items (keys computed, not guessed)
  fixtures/combinations.md          stub topic so `combinations/comb-formula` resolves
  compute-engine.spike.test.ts      renamed from template-eval.spike.test.ts
features/dojo/studio/               Studio UI (gate, courses, overview, topic editor, publish review)
app/studio/dojo/…                   routes: /, /[slug], /[slug]/content/[topic], /[slug]/publish
convex/convex.config.ts             typed env: DOJO_ADMIN_UIDS, DOJO_ENABLED
convex/schema.ts                    // ── Dojo ── content tables
convex/dojo/validators.ts (+ test)  validators mirroring MathAnswerSpec / LessonBlock / CourseSettings
convex/dojo/lib/access.ts           requireDojoAdmin, dojoAdminUid, isDojoEnabled
convex/dojo/access.ts               whoAmI
convex/dojo/studio/courses.ts       list, getBySlug, create, update, setArchived, setPublic
convex/dojo/studio/content.ts       listTopicSources, getTopicSource, createTopic, saveTopicSource, deleteTopicSource
convex/dojo/studio/publish.ts       previewPublish, publish (actions) + internal batched writes
convex/dojo/studio.test.ts          authz + M1 acceptance (convex-test)
proxy.ts                            /studio(.*) now requires sign-in
package.json                        + yaml@2.9.1 (exact), ts-fsrs@5.4.2 from S3
```

Dev deployment (`perceptive-yak-789`) has the M1 functions and
`DOJO_ADMIN_UIDS=https://unbiased-cub-9250.clerk.accounts.dev|user_3JWtfzX1RGoIWUA9qTQ94BiJw68`
(Josh's account, confirmed 2026-10-10; he is the only admin).

## 2b. Files added in M2

```
convex/dojo/engine/*.ts (+ tests)   pure engine, see engine.md's file list (types, step, simulate added)
convex/dojo/engine/replay.test.ts   invariant 5 property test, 200 seeds, with a DB-shaped round trip
scripts/dojo-simulate.ts            `pnpm dojo:simulate` (tsx@4.23.15 added, exact)
docs/dojo/spikes/simulation.md      results + proposals A/B
convex/dojo/spikes.ts (+ test)      deleted (ported to engine/fsrs.ts)
```
The spec deltas from M2 are listed under engine.md's file layout, and the two new
`dojoKpStates` fields are in data-model.md §3.

## 2c. Files added in M3

```
convex/schema.ts                    student state tables (classLinks, exams, enrollments, kpStates, cards,
                                    served, attempts, exposures, lessonProgress, overrides)
convex/convex.config.ts             + @convex-dev/rate-limiter (0.4.2)
convex/dojo/lib/access.ts           requireDojoStudent, effectiveCourseView (overlay intersection)
convex/dojo/lib/courseModel.ts      rows <-> engine shapes, loadCourseModel (no hyphens in Convex file names)
convex/dojo/student/practice.ts     serveNext, submitAttempt (the one engine transition + routing + offers)
convex/dojo/student/course.ts       getCourse (map + Continue), recentAccuracy
convex/dojo/student/catalog.ts      listCourses, enroll, listClassCourses
convex/dojo/student/state.ts        loadStudentState, touchEnrollment
convex/dojo/seed.ts + scripts/dojo-seed.ts   `pnpm dojo:seed` test course (internal functions, dev only)
convex/dojo/studio/classLinks.ts    admin link/unlink a class by join code (teacher UI is M5)
convex/dojo/student.test.ts         access, overlay, serve/submit, replay equality, rate limit, publish guard
features/dojo/grade.ts (+ test)     client grader + served item -> QuestionBlock mapper
features/dojo/practice-screen.tsx   the main screen (live viewer chrome + Alcumus focus header)
features/dojo/{focus-header,change-focus,solution-steps,catalog,dojo-gate}.tsx
features/slides/frost-stage.tsx     FrostProgress + StageOverlay, extracted from the live follower
app/dojo/{layout,page}.tsx, app/dojo/[slug]/page.tsx
```

M3 decisions:
- **The main screen reuses the live viewer.** `QuestionSlideCard` (variant `audience`, layout
  `overlay`, `instantFeedback`) renders the item; Dojo passes `selfResultFootnote={null}`.
  `/dojo/[slug]` *is* the practice screen; `?kp=` is the explicit focus, no param = Continue.
- **Change focus = the course map.** No separate map route.
- **Mistake messages are compiled onto the option** (`options[].mistakeMessage`), because the
  tag map in front matter wasn't stored anywhere. Existing published items show as "changed"
  once on the next publish.
- Publish now **blocks** answer-key changes on items with attempts (`previewPublish.blockedAnswerKeys`).
  The re-grade flow that unblocks it is M6.
- `submitAttempt` runs triggers and routing and **stores** the offer (`needs_lesson`,
  `pendingLessonId`, an `offered` progress row), but there is no lesson player or flag table yet:
  the map shows "Lesson ready" and practice continues. `didnt_help` returns without a flag (M4).
- No report-a-problem link and no leaderboard/stars on the Dojo screen (reports are M6; SPEC
  says no gamification).
- Review mode is served when a card is due (the same player), because `stepAttempt` already
  handles it. The review header/recap UI is M6.

## 2d. Files added in M4

```
convex/schema.ts                    + dojoFlags; dojoLessonProgress index by_uid_and_lessonId
convex/dojo/student/lessons.ts      getLessonSlice, startLesson, completeLesson, abandonLesson
convex/dojo/student/practice.ts     afterLessonId tagging, flag upsert on didnt_help, alternative
                                    lesson stored as pending, lessonKey/hasClass on offers
convex/dojo/student/course.ts       getCourse returns pendingLessonKey per KP
convex/dojo/lessons.test.ts         acceptance scenario, authz, replay equality incl. lesson events
features/dojo/offer-panel.tsx (+ test)   inline offer panel under the feedback
features/dojo/lesson-slice-player.tsx    slice player (useLessonBlockState + LessonBlockCard)
app/dojo/[slug]/lesson/[lessonKey]/page.tsx
features/dojo/change-focus.tsx      "Start the lesson" link on KPs with a pending lesson
```

M4 decisions:
- **The offer is an inline panel, not a modal**, so the worked solution stays readable. Continue
  doubles as "Keep practicing".
- **`TakeawayLesson` is untouched.** The slice player is its own shell over `useLessonBlockState`,
  `LessonBlockCard` and `isBlockDone`. Checks never reach the server (invariant 7); `completeLesson`
  writes exposures from the slice's own `checkKey`s.
- **"Not completed" keeps the offer**: the started row becomes `not_completed` and a fresh `offered`
  row is inserted so a later trigger doesn't stack a second offer.
- **Flags are created for every `didnt_help`**, class student or not. Only the "your teacher has been
  let know" line depends on `hasClass`. M5's inbox filters by class membership.
- **The alternative lesson becomes the pending offer** (progress row + `pendingLessonId`).
- `review_first`: the primary button drops `?kp=` so Continue serves the due review. The target KP
  stays `needs_lesson` with no pending lesson until it triggers again.
- The acceptance script needs the student to complete `binom-complement`'s own slice before the
  didn't-help step, because "recent completion" is per KP (the test does this).
- Pre-existing lint error: `features/dojo/sketch-loader.tsx:55` (setState in effect, from M3).

## 2e. Files added in M5

```
convex/dojo/lib/access.ts           + requireClassOwner, requireLinkedClass, requireClassStudent
convex/dojo/lib/courseTree.ts       loadCourseTree (non-retired structure), enabledKpIds
convex/dojo/lib/kpLog.ts            loadKpEvents, posteriorTrend (evidence views only)
convex/dojo/lib/courseModel.ts      writeCard moved here from student/practice.ts
convex/dojo/teacher/links.ts        listLinkable, listLinks, linkCourse, unlinkCourse, getOverlay, updateOverlay
convex/dojo/teacher/exams.ts        listExams, createExam, updateExam, deleteExam
convex/dojo/teacher/progress.ts     heatmapColumns, classHeatmap (paginated), studentDetail
convex/dojo/teacher/inbox.ts        listFlags, hotSpots, getFlag, resolveFlag
convex/dojo/teacher/overrides.ts    markPassed, resetKp, dismissLesson (via engine stepOverride)
convex/dojo/teacher.test.ts         negative authz suite, overlay, exams, overrides + replay, inbox
features/dojo/teacher/              dojo-class-tab, linked-courses, overlay-editor, exams-panel,
                                    progress-heatmap (+ student drawer), inbox-panel (+ test), dojo-link
app/presenter/(dashboard)/takeaway/[classId]/dojo/page.tsx
features/takeaway/components/class-detail-client.tsx   + <DojoLink> section
```

M5 decisions:
- **The Dojo "tab" is a sub-page** (`/presenter/takeaway/[classId]/dojo`) with its own tabs
  (Courses · Progress · Inbox); the class page only shows an "Open Dojo" card (with the open-flag
  count) while Dojo is enabled. The class page itself isn't tabbed.
- **Teachers are class owners** (`classes.ownerId`); admins pass the same guards. Every
  student-scoped function checks owner + linked + member (invariant 6).
- **Overrides** insert a `dojoOverrides` row and apply `stepOverride`. They also clear the pending
  lesson and close any `offered`/`started` progress row for that KP. They do **not** resolve the
  flag; the teacher resolves it separately.
- **Pacing sliders** are bounded (`targetSuccess` 0.5–0.9, retention 0.7–0.97). The effective value
  is the minimum of the course default and the override, so a slider above the default has no
  effect; the UI says so.
- **`studentDetail`** loads attempts for one selected KP (the per-KP index has no cross-KP time order).
- **Deferred:** the read-only Reports panel and the hot-spot "Tell the course admin" action (need
  `dojoReports`, M6); the Activity panel and exam readiness preview (M6, need cards/R); admin
  cross-class views `/studio/dojo/[slug]/{classes,progress,inbox}` (M7).

## 2f. Files added in M6

```
convex/schema.ts                    + dojoReports, dojoAuditLog, dojoNotices, dojoRegrades
convex/dojo/engine/select.ts        nextActivity: follow-up review after a missed review
convex/dojo/engine/readiness.ts     + courseReadiness (per-exam readiness, weakest 3, min/day)
convex/dojo/lib/access.ts           CourseView.exams carries topics + aggregation
convex/dojo/lib/audit.ts            logAudit
convex/dojo/lib/replay.ts           replayKpRow: full-log replay writer (≤ 2000 attempts per student-KP)
convex/dojo/student/practice.ts     review header data (review.left / skipsLeft), skip cap, attemptId
convex/dojo/student/course.ts       getCourse: exams[].readiness/weakest/minutesPerDay, reviews, recall
convex/dojo/student/reports.ts      fileReport, listMyReports, unseenCount, markAllSeen
convex/dojo/student/lessons.ts      getLessonSlice returns blockIndexes
convex/dojo/studio/reports.ts       listReportGroups, openCount, resolveReports, setItemStatus
convex/dojo/studio/regrade.ts       listJobs, listAttemptsForRegrade, regradeItemBatch, startReplay
convex/dojo/studio/publish.ts       answerKeyChanges + confirmRegradeKeys, createRegradeJobs, closeFixedReports
convex/dojo/jobs/regrade.ts         replayBatch (scheduled continuation)
convex/dojo/teacher/reports.ts      listClassReports, tellAdmin
convex/dojo/{reports,regrade}.test.ts
features/dojo/report-sheet.tsx, my-reports.tsx, app/dojo/reports/page.tsx
features/dojo/focus-header.tsx, change-focus.tsx    review chip, exams panel, "fading" chip
features/dojo/studio/{report-queue,regrade-panel}.tsx, app/studio/dojo/[slug]/reports/page.tsx
features/dojo/teacher/reports-panel.tsx             + Tell the course admin in inbox-panel.tsx
```

M6 decisions:
- **No `/dojo/[slug]/review` route.** `/dojo/[slug]` already serves reviews; the review state is a
  "Review · N left" chip. The slug `reports` is reserved (`/dojo/reports` is a fixed route).
- **Follow-up review** follows the model (`passed` and `consecutiveReviewIncorrect ≥ 1`), not FSRS
  timing, so it is pure-engine and replay-consistent. A review can be skipped twice, then not.
- **Reports never touch the model.** `wrong_answer_key` with an attempt only sets `disputed`.
  Auto-pause counts distinct students with open key reports (`reportAutoPauseCount`).
- **Accepted reports** stay `accepted` and get `fixedInVersion` when a publish changes the item (or
  lesson, for block reports). Reject needs a note; the student sees it on `/dojo/reports`.
- **Re-grade:** publish refuses an answer-key change under attempts unless `confirmRegradeKeys` equals
  the attempted set, writes the new key, and files a `dojoRegrades` job. The admin's browser pages
  the stale attempts (`answerHash` ≠ the item's), grades them with `gradeServedItem`, sends batches
  (`regradeItemBatch`, idempotent; `mistake` derived server-side), then `startReplay` schedules
  `jobs/regrade.replayBatch`, which refuses to start while stale attempts remain.
- **Replay uses the student's current effective settings** (class overrides included), and clears a
  pending lesson only when the replayed status is `passed`/`learning`. Known gap: a `review_first`
  `card.dueMs = now` isn't a log event, so replay recomputes that due date from FSRS alone.
- **Audit log** is written (re-grade, report resolution, pause/unpause, auto-pause, overrides, flag
  resolve). The viewer is M7.
- Teacher Activity panel and the exam readiness preview on Exams moved to M7.
- Fixed a broken `class-detail-client` test left by M5 (it didn't stub `DojoLink`).

## 2g. Files added in M6d (forks + course exams)

```
docs/dojo/forks.md                  the fork design (read it before touching content or state reads)
convex/schema.ts                    dojoCourses.fork + by_fork_parentCourseId; dojoExams.classId optional,
                                    by_courseId_and_classId_and_dateMs; dojoItems by_kpId_and_courseId_and_status
convex/dojo/lib/access.ts           CourseView.contentCourseIds / progressCourseId / disabledItemIds,
                                    progressCourseIdOf, contentCourseIdsOf, progressCourseIdFor
convex/dojo/lib/exams.ts            examFields, validateExam, toExamDto (shared by teacher + studio)
convex/dojo/lib/{courseModel,courseTree}.ts   union over content courses; loadActiveItems(ctx, kpId, view)
convex/dojo/studio/exams.ts         course-level exams (admin)
convex/dojo/studio/forks.ts         createFork, listForks, getInherited, listParentItems, updateInherited,
                                    setItemDisabled
convex/dojo/studio/content.ts       createExtension; createTopic refuses a parent topic key
convex/dojo/studio/publish.ts       compile against InheritedContent; parent publish checks its forks
features/dojo/content/{parse-topic,compile-course}.ts   `extends:` sources, InheritedContent
features/dojo/studio/fork-panels.tsx                    ForkDialog, ForksSection, ForkBanner,
                                                        AddToParentTopicDialog, InheritedEditor
convex/dojo/forks.test.ts                               fork acceptance suite
```

M6d decisions:
- **Forks are admin-only, one level, and layered, not copied** (forks.md). Josh chose shared
  progress and "topics + items + lessons" additions.
- **The state/content split:** every student-state row uses `view.progressCourseId`, and every
  content read uses `view.contentCourseIds`. New code that queries by `courseId` must pick one
  of the two on purpose. `dojoServed` and enrolments stay on the viewed course.
- **Reports go to the content's owner, and flags to the progress course.** The inbox maps a flag
  back to the class's linked course.
- **Course exams** are `dojoExams` rows without `classId`. Teachers can't see or edit them in the
  class tab (they're the admin's), but students see them added to class exams.
- `features/dojo/catalog.tsx` got the "Based on ⟨parent⟩" label, but it is **left uncommitted**
  because the file also holds Josh's in-progress "My reports" removal.

## 2h. Prod rollout: landing, banners, drafts, skill

```
design-system/banners/                 bannerSpec (pure) + Banner/CourseBanner/ClassBanner (SVG)
features/takeaway/…/student-class-*    ClassBanner replaces StudentClassCover (deleted)
convex/dojo/engine/readiness.ts        examConfidence + ExamReadiness.confident
convex/dojo/lib/{catalog,examReadiness}.ts   shared catalog loader; readiness + pending lessons
convex/dojo/student/status.ts          getStatus: upcoming exams across courses (readiness null = Unsure)
features/dojo/{catalog,readiness-gauge}.tsx  /dojo: Status, Your courses, Available courses
convex/schema.ts                       + dojoDrafts
convex/dojo/studio/drafts.ts           skill: listCoursesForSkill, courseOutline, uploadDraft (internal);
                                       Studio: list, openCount, get, targetCourses, save, setCourse,
                                       setStatus, check, commit
convex/dojo/studio/publish.ts          buildPlan(ctx, courseId, withSource?) exported
features/dojo/studio/drafts.tsx        drafts list, review page, commit panel; TopicWorkbench extracted
app/studio/dojo/drafts/**              routes
.claude/skills/playdeck-dojo/          SKILL.md, references/, scripts/{dojo,check-answers,validate}.mjs
```

Decisions:
- **Unsure rule:** an exam's readiness shows "???" until at least half its enabled KPs have an attempt
  *and* there are at least 20 attempts across them (`examConfidence`).
- **Status de-duplicates** a class exam and a course exam with the same title and date.
- **Accepting a draft publishes.** It writes `dojoTopicSources` and then publishes the course.
  A draft whose topic key exists replaces that source; otherwise it adds a topic.
- **The skill targets prod by default** (`--dev` for dev). It uses the logged-in Convex CLI, so only
  someone with deploy access can upload.

Prod state (posh-nightingale-269, `play.joshing.us`):
- `DOJO_ADMIN_UIDS=https://clerk.play.joshing.us|user_3JanyXbeaNsbGNrj111VKKBxOVQ` (the only class
  owner on prod, assumed to be Josh). If Studio 404s for Josh while signed in, this id is wrong.
- `DOJO_ENABLED=true`. There are no courses on prod yet. Create one in Studio, then use the skill.

## 3. Gotchas learned (read before writing code)

- **Convex guidelines:** read `convex/_generated/ai/guidelines.md` before any Convex work.
  Env vars are declared in `convex/convex.config.ts` and read via `env` from
  `_generated/server` (it is `process.env` underneath, so `vi.stubEnv` works in tests).
  Run `npx convex codegen` after changing the config.
- **convex-test module map in subfolders:** use `import.meta.glob("/convex/**/*.ts")`
  (absolute). A relative `"../**/*.ts"` fails with "Could not find module".
- Identities in tests: `t.withIdentity({ tokenIdentifier: "admin" })`, with
  `vi.stubEnv("DOJO_ADMIN_UIDS", "admin")`.
- Fixtures load in edge-runtime tests via `import md from "…/binomial.md?raw"`.
- **Shared code in Convex:** importing `features/…` from `convex/` works (relative paths),
  and the `@/` alias inside those files resolves in the Convex bundle (verified with
  `npx convex dev --once`). Keep anything Convex imports pure: no DOM or React.
- The TakeAway parser treats any `**Step:**` as a reveal block. That's why `parse-topic.ts`
  cuts `**Solution:**` before delegating. Keep that order if you touch it.
- No sync crypto in Convex's default runtime. Use `hashValue`/`hashString` from
  `features/dojo/content/hash.ts`.
- ESLint warns on unused destructured vars (`_x` is not exempt). The Dojo code is
  warning-free; keep it that way. The 15 warnings elsewhere are older and not ours.
- **Every state change goes through `engine/step.ts`** (`applyEvent` in `replay.ts` wraps
  it). `submitAttempt`, lesson completion and overrides in M3+ must call it rather than
  composing `applyAttempt`/`isPassed`/`evaluateTriggers` themselves. Otherwise the replay
  property test no longer covers the real write path.
- Engine ids are plain strings. Map Convex rows to `EngineKp`/`EngineItem` at the
  function boundary. `pickItem` matches exposures on item `key` (shared namespace with check ids).
- Deploys: push doesn't deploy. Production is `npx convex deploy` + `vercel --prod` by CLI.
  Dojo has been on prod since 2026-10-10. A schema change now needs `npx convex deploy` too.

## 4. Next steps, in order

### Steps 1–2: done (2026-10-10)

M1 browser check passed. Simulation decision: picker repeat fallback at a 0.15 cutoff,
`triggerC.pBelow` 0.70, and the stubborn low-band target relaxed to ≤ 5 (see
`spikes/simulation.md` → Decision). The dev "Statistics" course was created before this
change and still stores `pBelow: 0.8` in `dojoCourses.settings`. Edit it in the dashboard
or recreate the course if it matters.

### Step 3: M3 browser check (Josh)

1. `pnpm dojo:seed` creates, publishes and makes public the Statistics test course on dev
   (from the M1 fixtures; safe to re-run). No class is needed: students find it under Explore.
   To test the class path, link a class by join code in the Studio Classes panel.
2. As a student (class or not): `/dojo` → course → practise a KP to passed on a phone width.
   Check: feedback appears with no wait, Continue unlocks after the ring moves, Change focus
   lists the map, I don't know shows the worked solution.
   (Admins see every published course, so you can also check as yourself.)
3. `DOJO_ENABLED` stays unset in prod. The dev deployment already has the M3 functions.

### Step 3b: M4 browser check (Josh)

`pnpm dojo:seed`, then as a student: press I don't know on a KP with an unpassed prerequisite →
offer panel → Start lesson → Mark complete → easier items → pass. Then trigger again within 7 days
on the same KP to see the solution, the alternative lesson and (class students) the teacher line.
The flag appears in the `dojoFlags` table.

### Step 3c: M5 browser check (Josh)

`pnpm dojo:seed`, then as a teacher who owns a class with a student: class page → **Open Dojo** →
Courses: link the Statistics course, turn a KP off (see the dependency warning), set a slider, add an
exam. As the student, see the KP gone from the map. Trigger a flag (step 3b), then as the teacher:
Inbox → open it → Mark passed / Resolve with a note. Progress: heatmap, open the student drawer,
Export CSV. Needs `DOJO_ENABLED=true` on dev, or be signed in as the admin.

### Step 3d: M6 browser check (Josh)

`pnpm dojo:seed`, then as a student pass a KP. In the Convex dashboard set that card's `dueMs` to
now: `/dojo/statistics` serves a review with the "Review · N left" chip. Miss it (a follow-up item
comes straight after); miss again to see the recap offer; skip twice to see Skip disappear. Add an
exam for the class: Change focus shows readiness and "≈ N min a day". File a report on an item
(check `/dojo/reports`), as admin open `/studio/dojo/statistics/reports`, accept it, edit the item's
key in the topic and publish: tick the re-grade box, press "Re-grade now", then check the student's
`/dojo/reports` for the "You were right" notice.

### Step 3e: M6d browser check (Josh)

`pnpm dojo:seed`, then in Studio open Statistics → **Fork** → "Huong's Statistics" / `huong-stats`.
In the fork: turn off a KP under "From Statistics" (Save), open a KP's **Items** and turn one off,
**Add to a parent topic** → combinations (an extra item), **New topic** (e.g. `perms` with a KP that
requires `combinations/comb-formula`). Publish the fork and make it public. As a student: `/dojo` shows
"Based on Statistics"; the fork's map has the new topic and not the disabled KP; progress on a shared KP
shows in both courses. Edit a KP title in Statistics and publish: the fork shows it. Add an exam on the
fork's overview: Change focus shows readiness without a class.

### Step 4: M7 onwards

Follow `build-plan.md` (M7: Studio depth). Carry-overs from M5/M6: teacher Activity panel, exam
readiness preview on the Exams panel, admin cross-class views, audit-log viewer, item bank with
pause/retire.

## 5. Open questions for Josh

- Admin uid confirmed; no extra admins for now.
