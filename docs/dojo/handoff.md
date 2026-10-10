# Dojo handoff

Last updated: 2026-10-10 · Written for the next implementing agent

Read `SPEC.md` first, then `build-plan.md`, then this file. This file covers what is
done, what is uncommitted, the gotchas found so far, and the exact next steps.

## 1. Where things stand

| Stage | State |
|---|---|
| Spikes S1–S3 | Done (`spikes/`). S1 dropped; S2 now backs the skill's `check-answers`; S3 pins `ts-fsrs@5.4.2`. |
| **M1 Content pipeline** | **Built, tested, pushed to Convex dev. Not committed. Not yet clicked through in a browser.** |
| M2 Engine + simulation | Next. Nothing started. |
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
- `convex/dojo/spikes.ts` (+ test) is spike code. **Delete it in M2** once
  `convex/dojo/engine/fsrs.ts` replaces it (its header says so).
- Deploys: push doesn't deploy. Production is `npx convex deploy` + `vercel --prod` by CLI.
  Nothing Dojo goes to prod before M8 (`DOJO_ENABLED` stays unset).

## 4. Next steps, in order

### Step 1: close out M1

1. Ask Josh to confirm the dev admin uid above, then to run the manual check (it needs his
   Clerk sign-in, which an agent can't do):
   `pnpm dev` → `/studio/dojo` → New course "Statistics" → New topic `combinations`, paste
   `features/dojo/content/fixtures/combinations.md` → New topic `binomial`, paste
   `binomial.md` → break a line and check the error marker and preview → fix it → Review &
   publish → Publish → check the tables in the Convex dashboard → Publish again (expect
   "Nothing changed"). Fix anything he finds.
2. Run `pnpm typecheck && pnpm lint && pnpm test`. All must pass (628 tests at handoff).
3. Commit on a branch, not `main` (e.g. `dojo/m1-content-pipeline`). Include the
   generated `convex/_generated/*` changes. Open a PR only if Josh asks.

### Step 2: M2, the engine and simulation (build-plan.md §M2)

Everything goes in `convex/dojo/engine/` as **pure TS with no `ctx` and no Convex imports**
(SPEC §4). Follow `engine.md` section by section; suggested files:

| File | engine.md | Notes |
|---|---|---|
| `grid.ts` | §1–2 | `GRID_SIZE = 41`, θ grid, prior, 2PL + MCQ guessing floor, `update`, normalise |
| `widen.ts` | §2 "Widen" | keeps the mean within ±0.05, increases the spread |
| `pass.ts` | §3 | uses `kp.passB`, `passProbability`, `passMinAttempts` from settings |
| `next.ts` | §4 | "Continue" ordering |
| `pick.ts` | §5 | item pick toward `targetSuccess`; post-lesson easier items |
| `triggers.ts` | §6 | rules A / B / C / R; C uses `kp.entryB` |
| `routing.ts` | §7 | prerequisite routing, recall cutoff, disabled KPs, lesson slice, "lesson didn't help" |
| `fsrs.ts` | §9 | wrap `ts-fsrs@5.4.2`; **always pass `now` explicitly**; don't use `elapsed_days`. Port from `convex/dojo/spikes.ts`, then delete the spike |
| `replay.ts` | §10 | fold attempts + lesson completions + overrides → KP state + card |
| `readiness.ts` | §11 | readiness + daily plan |

- Inputs come from M1's compiled shapes: item `b` = `difficulty − 3` (`difficultyToB` in
  `features/dojo/content/settings.ts`), and KP `entryB` / `passB` are already computed at publish.
  Settings come from `CourseSettings` / `DEFAULT_COURSE_SETTINGS`. Reuse them; don't redefine.
- Unit tests (build-plan M2 list): posterior normalisation, update direction, MCQ guessing
  floor, widen keeps the mean (±0.05), pass rule, triggers A/B/C/R, routing (deep chains,
  recall cutoff, disabled KPs), item pick target behaviour, FSRS wrapper, readiness.
- **Replay property test** (data-model.md §5 invariant 5): random event logs → applying the
  incremental updates must equal a full `replay`. Use a seeded PRNG so failures reproduce.
- `scripts/dojo-simulate.ts` (engine.md §13, run with `pnpm tsx`; check that `tsx` is installed
  and add it as a dev dep if not). **Accept:** the default settings meet all four simulation
  targets on a synthetic 25-item bank. Write the results to `docs/dojo/spikes/simulation.md`.
  If a target misses, record it and propose a settings change. Don't silently change the
  defaults in `settings.ts` / content-format §5.
- Gate: `pnpm typecheck && pnpm lint && pnpm test`.

### Step 3: M3 onwards

Follow `build-plan.md`. Carry these into M3:
- Add `dojoAttempts` (and the other student-state tables from data-model.md §3).
- **Then make publish block answer-key changes on items that have attempts**
  (`convex/dojo/studio/publish.ts`: check `by_itemId` before writing; the review page
  copy in `features/dojo/studio/publish-review.tsx` says "nothing needs re-grading" and must change).
- Hide every student entry point behind `whoAmI.dojoEnabled` (admins always see Dojo).
- The shared client grader goes in `features/dojo/grade.ts` (SPEC §4).

## 5. Open questions for Josh

- None open. (Admin uid confirmed; no extra admins for now.)
