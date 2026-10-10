# Dojo build plan

The whole design ships as v1 (SPEC decision 1), built in milestones that each leave `main`
green and deployable behind a flag. Hide every Dojo entry point until M8 using a
Convex env `DOJO_ENABLED` checked by `dojo.access.whoAmI`. Admins always see Dojo.

Every task must: follow `convex/_generated/ai/guidelines.md`; add `convex-test`
tests for every new public function, including **negative authz cases** (wrong
student, wrong teacher, non-admin); and pass `pnpm typecheck && pnpm lint && pnpm test`.

## Spikes (do first, in parallel; each produces a short note in `docs/dojo/spikes/`)

| ID | Question | Done when |
|---|---|---|
| ~~S1~~ | *Dropped 2026-10-10:* grading is client-side (SPEC decision 6), so Compute Engine never runs in Convex to grade. | n/a |
| **S2** | Can Compute Engine evaluate the answer forms the skill's `check-answers` script needs (`\sum`, `\binom`, decimals, rounding)? *Templates were dropped 2026-10-10; this now backs `check-answers` only.* | A table of 20 expressions with expected numbers passes. |
| **S3** | Does `ts-fsrs` run in the Convex runtime, and which version should be pinned? | A card init plus a review in a test mutation. |

## Milestones

### M1: Content pipeline
- `features/dojo/content/parse-topic.ts` (front matter, sections, meta lines,
  delegation to the TakeAway segment parser, Solution steps, mistake tags) with
  line-numbered errors, plus exhaustive unit tests.
- Course compile (`features/dojo/content/compile-course.ts`): cross-topic prerequisite
  resolution, cycle detection, derived `b` / `passB` / `entryB`, content warnings, hashes.
- Schema: content tables (data-model.md §1).
- Studio: courses list, create course, topic editor with live preview, publish
  review and publish pipeline (no re-grade yet; block answer-key changes on
  items with attempts until M6).
- **Accept:** the binomial example topic (authoring-skill.md references) publishes,
  and its KPs, lesson and items appear correctly in the tables. Republishing unchanged produces no changes.

### M2: Engine (pure TS) + simulation
- All of `convex/dojo/engine/*` per engine.md, with no Convex dependency.
- Unit tests: posterior normalisation, update direction, MCQ guessing floor,
  widen preserves the mean (±0.05), pass rule, triggers A/B/C/R, routing (deep chains, recall
  cutoff, disabled KPs), item pick target behaviour, FSRS wrapper, readiness.
- The replay property test (invariant 5).
- `scripts/dojo-simulate.ts`. **Accept:** the default settings meet all four
  simulation targets (engine.md §13) on a synthetic 25-item bank. Record the
  results in `docs/dojo/spikes/simulation.md`.

### M3: Practice loop (student)
- Student state tables, `serveNext`, `submitAttempt`, rate limiting, the shared
  client grader `features/dojo/grade.ts` (invariant 1 tests), catalog, course map,
  practice player with instant local feedback, Don't know, and the pass moment.
- Access: class links (a minimal admin-side "link course to class" button is fine
  here; the teacher UI comes in M5) and public enrolment.
- **Accept:** a student practises a KP end to end on a phone and reaches passed.
  Feedback appears with no server round trip, and every answer attempt stores its
  raw response.

### M4: Lessons + routing + flags
- Lesson slice query, lesson player reuse, offer sheet, completion with widen,
  `afterLessonId` tagging, easier post-lesson items, prerequisite routing including
  review-first, the "lesson didn't help" path, and flag creation.
- **Accept:** a scripted convex-test scenario: a student on `binom-complement` with
  unpassed `binom-upper` presses Don't know twice, is routed to `binom-upper`'s
  slice, completes it, practises, passes, returns, triggers again within 7 days,
  and gets the solution, the alternative lesson and a flag.

### M5: Teacher class tab + TA inbox
- Linked courses, overlay (with dependency warnings), exams CRUD, the progress heatmap
  and student drawer, overrides (logged and replayed), the inbox with hot spots and
  resolve, and reports read-only.
- **Accept:** the negative authz suite passes (teacher A can't see class B's students, flags
  or overlays; a teacher can't touch content).

### M6: Reviews, readiness, reports, re-grade
- FSRS cards, review session, rule R / relearning / recap, Continue ordering,
  exam readiness and the daily plan on the course map.
- Student reports + `/dojo/reports`, the admin report queue, auto-pause, and resolution
  notifications.
- The answer-key fix flow: publish detection, confirmation, batched re-grade (graded
  in the admin's browser, written by `regradeItemBatch`), replay, and student notifications.
- **Accept:** changing an MCQ key on an item with 50 attempts re-grades them, replays
  the affected students, and matches a from-scratch replay exactly.

### M7: Studio depth
- The curriculum graph, item bank with suspicious-item badges, lesson analytics, the
  tuning page with the in-browser simulation, the audit log, and the optional
  `pnpm dojo:push` CLI.

### M8: Content + launch
- Build the `playdeck-dojo` skill (authoring-skill.md), with its validate and
  check-answers scripts importing the real parser.
- Author the first real course (at least the topics the current TakeAways cover: sequences,
  series, matrices) with the skill, and publish it.
- Run `convex-reviewer` and `convex-authz` over `convex/dojo/`, fix the findings, turn
  on `DOJO_ENABLED`, and deploy (Convex deploy + `vercel --prod`, see the project's deploy
  notes).

## Risks

| Risk | Mitigation |
|---|---|
| Students forge `correct` (client-side grading) | Accepted by design (SPEC decision 6). They only hurt their own model. Raw responses are stored, so the item bank shows the mismatch if it ever matters. |
| Students memorise items in small pools | Skill-generated variants (≥ 15 concrete items per KP), the 30-day no-repeat window, and separate lesson and practice pools. |
| Thresholds wrong for real students | Simulation gate, the tuning page, and lesson analytics. Revisit after 2 weeks of data. |
| Answer keys wrong (they were missing in the source) | Computed with check-answers in the skill, student reports, auto-pause, and re-grade with replay. |
| Overlay intersection surprises (student in 2 classes) | One function `effectiveCourseView` with dedicated tests. Studio shows a student's effective view in the drawer. |
| Replay drift between incremental and full | Property test (invariant 5), and an admin "Replay student" button for repairs. |

## Open items (decide during implementation, note them in a PR)

- The exact visual design of the course map (graph vs list): start with the list (student-experience.md §2).
- Whether teachers can create `teacher_manual` flags ("watch this student"). The schema allows it, and the UI is
  optional.
- Whether a public-only student who later joins a class keeps their enrolment row (yes; it's harmless).
