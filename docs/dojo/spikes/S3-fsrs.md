# S3: ts-fsrs in the Convex runtime

Date: 2026-10-10 · Verdict: **yes, pin `ts-fsrs@5.4.2`**

- **Version:** `ts-fsrs` **5.4.2** (latest stable), pinned exactly in `package.json`.
  6.0 is still in beta, so don't adopt it until it's stable. 5.x already marks
  `elapsed_days` as deprecated and slated for removal in 6.0, so the engine must not rely on it.
- **Runtime:** works in the default Convex runtime (no `"use node"`). Verified in
  convex-test (`convex/dojo/spikes.test.ts`, 3 tests) and on the dev deployment with
  `npx convex run dojo/spikes:fsrsSpike`.
- **Determinism:** fuzz is on, and its seed is `review_time + reps + D·S`, with no
  `Math.random`. The same inputs give identical cards in tests and in two
  separate runs on dev. This is safe for replay (engine §10), as long as `now`
  is always passed explicitly. ts-fsrs's only wall-clock fallbacks are the
  default `now` arguments.

## Short-term steps: on (decided 2026-10-10)

Default learning steps are `1m, 10m`. Observed on dev, with retention 0.9:

| Step | State | Stability | Next due |
|---|---|---|---|
| First pass (init + Good) | Learning (1) | 2.31 | +10 min |
| Good on that short review | Review (2) | 2.31 | +2 days |
| Again | Relearning (3), lapses 1 | 0.61 | +10 min |

R after 10 days without review: 0.77. With `enable_short_term: false`, a pass
would go straight to Review +3 d, and Good would give +15 d. That option was
rejected in favour of the quick same-session review. Engine §9 is updated.

## Storage shape (data-model.md `dojoCards`)

Dates are stored as epoch ms, because Convex can't store `Date`. `learningSteps` is
**required** by ts-fsrs 5, and it has been added to the data model.

```ts
{ dueMs, stability, difficulty, elapsedDays, scheduledDays, learningSteps,
  reps, lapses, state /* 0 New 1 Learning 2 Review 3 Relearning */, lastReviewMs? }
```

The `toStored` / `fromStored` helpers in `convex/dojo/spikes.ts` move to
`convex/dojo/engine/fsrs.ts` in M2, and the spike file is deleted then.
