# Dojo handoff

Last updated: 2026-10-10 · Written for the next implementing agent

Read `SPEC.md` first, then `build-plan.md`, then this file. This file covers what is
done, what is uncommitted, the gotchas found so far, and the exact next steps.

## 1. Where things stand

| Stage | State |
|---|---|
| Spikes S1–S3 | Done (`spikes/`). S1 dropped; S2 now backs the skill's `check-answers`; S3 pins `ts-fsrs@5.4.2`. |
| **M1 Content pipeline** | Committed on branch `dojo/m1-content-pipeline` (63ddaec). **Josh's browser check is still pending** (Step 1 below). |
| **M2 Engine + simulation** | Built and tested on branch `dojo/m2-engine` (on top of M1). **The simulation misses 2 of 8 cells. Josh must decide on proposals A and B** (`spikes/simulation.md`). |
| M3–M8 | Not started. |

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
  Nothing Dojo goes to prod before M8 (`DOJO_ENABLED` stays unset).

## 4. Next steps, in order

### Step 1: close out M1 (waiting on Josh)

1. Josh runs the manual check (it needs his Clerk sign-in, so an agent can't do it):
   `pnpm dev` → `/studio/dojo` → New course "Statistics" → New topic `combinations`, paste
   `features/dojo/content/fixtures/combinations.md` → New topic `binomial`, paste
   `binomial.md` → break a line and check the error marker and preview → fix it → Review &
   publish → Publish → check the tables in the Convex dashboard → Publish again (expect
   "Nothing changed"). Fix anything he finds on `dojo/m1-content-pipeline` and rebase M2.
2. Open PRs only if Josh asks.

### Step 2: settle the M2 simulation proposals (Josh)

- **A:** a picker spec change that allows repeats when every unseen item is > 0.25 off target.
  It fixes the honest near band (58.6% → 6.3%).
- **B:** `triggerC.pBelow` 0.80 → 0.65. It fixes the stubborn low band (6 → 4 attempts).
If he accepts either, implement it in `select.ts` / `settings.ts` + content-format §5, rerun
`pnpm dojo:simulate --out docs/dojo/spikes/simulation.md`, and keep the proposal text.

### Step 3: M3 onwards (after Step 2)

Follow `build-plan.md`. Carry these into M3:
- Add `dojoAttempts` (and the other student-state tables from data-model.md §3, including
  the M2 fields `consecutiveReviewIncorrect` and `lastLessonCompletedMs`).
- Replay events need a `seq` tie-breaker: use the row's `_creationTime`.
- **Then make publish block answer-key changes on items that have attempts**
  (`convex/dojo/studio/publish.ts`: check `by_itemId` before writing; the review page
  copy in `features/dojo/studio/publish-review.tsx` says "nothing needs re-grading" and must change).
- Hide every student entry point behind `whoAmI.dojoEnabled` (admins always see Dojo).
- The shared client grader goes in `features/dojo/grade.ts` (SPEC §4).

## 5. Open questions for Josh

- Simulation proposals A and B (§4 Step 2, `spikes/simulation.md`).
- Admin uid confirmed; no extra admins for now.
