# M2 simulation: default settings vs engine.md §13 targets

Date: 2026-10-10 · Run: `pnpm dojo:simulate` (`scripts/dojo-simulate.ts` over
`convex/dojo/engine/simulate.ts`) · Verdict: **all 8 cells pass after the decision below.**

## Decision (Josh, 2026-10-10)

A and B each fix their own cell, but applied together (A at 0.25, `pBelow` 0.65) the honest
near band rose to 13.7%: a lower `pBelow` makes rule C fire for near-pass students too. No
swept combination of `pBelow` ∈ {0.6, 0.65, 0.7}, `minAttempts` ∈ {3, 4} and repeat cutoff
∈ {0.15, 0.25} hit both the near-band and the stubborn-low-band targets. Adopted:

- **Proposal A with a 0.15 cutoff** (`select.ts`, engine.md §5). Repeats exclude the 5
  most recently attempted items in the KP.
- **`triggerC.pBelow` 0.80 → 0.70** (`settings.ts`, content-format §5).
- **Target relaxed:** the stubborn low band's median attempts to a trigger is now ≤ 5 (was ≤ 4). Stubborn
  students never press Don't know, so they are the worst case.

| Metric | Target | honest | stubborn |
|---|---|---|---|
| θ* < entryB − 0.5: median attempts to a trigger | ≤ 5 | 1 ✅ | 5 ✅ |
| θ* ∈ [passB − 0.3, passB): share that ever trigger | ≤ 10.0% | 6.5% ✅ | 5.3% ✅ |
| θ* ≥ passB + 0.5: median attempts to pass | ≤ 7 | 6 ✅ | 6 ✅ |
| False passes (θ* < passB − 0.5) | ≤ 5.0% | 1.1% ✅ | 1.6% ✅ |

## Course simulation (2026-10-14)

Run: `pnpm dojo:simulate-course --students 600 --seed 2` (engine.md §13a): synthetic 6 × 4
course, 90 days, 15 items per study day. "HEAD" is the engine before the 2026-10-14 changes,
run under the same simulated students.

| Metric | HEAD | Now |
|---|---|---|
| Finished the course in 90 days | 46.3% | **82.3%** |
| Median day finished (finishers) | 49 | 54 |
| Graded items per KP passed | 38.7 | **31.0** |
| Review items per study day | 1.23 | **1.14** |
| False passes (θ\* < passB − 0.5) | 1.8% | 2.2% |
| Lessons offered to a student already at passB | 13.6% | **8.4%** |
| Students stranded by "All caught up" with KPs unpassed | 28.0% | **0%** |
| Knowledge on the last day (every KP) | 66.8% | **71.5%** |
| Retention on the last day (passed KPs only) | 81.0% | 73.5% |
| True skill above passB at the pass | 1.44 | 0.99 |

The median day rises only because nearly twice as many students finish: the new finishers
are the slower ones. Retention over *passed* KPs falls for the same reason, and because HEAD
over-drilled: its students passed 1.44 above the bar. Knowledge over every KP, which doesn't
depend on who passes, rose 4.7 points.

What each change did (600 students unless noted, cumulative):

| Change | Effect |
|---|---|
| Stale learning KPs come back (select.ts) | stranded 26% → 0%, finished 48% → 62% (300 students) |
| Drift `learnSd` 0.15, `daySd` 0.06 (update.ts) | finished 61% → 80%, items per pass 38.7 → 31.8 (200 students) |
| Predictive pick + decision information + section penalty | unneeded lessons 11% → 9%; §13 near band 9.1% → 6.0% |
| Review order by coverage | reviews per day 1.46 → 1.14, retention 74.8 → 73.5% |

Drift sweep (200 students; § = the §13 near-band share, target ≤ 10%):

| learnSd / daySd | finished | items per pass | false passes | honest § | stubborn § |
|---|---|---|---|---|---|
| 0 / 0 | 61% | 38.7 | 1.7% | 5.3% | 5.8% |
| 0.10 / 0.03 | 75% | 33.1 | 2.1% | 8.5% | 5.4% |
| **0.15 / 0.06** | 80% | 31.8 | 2.1% | 9.1% | 6.2% |
| 0.20 / 0.06 | 87% | 29.7 | 2.3% | 10.4% ❌ | 9.3% |
| 0.30 / 0.10 | 90% | 27.5 | 2.5% | 16.2% ❌ | 15.0% ❌ |

Tried and not adopted:

- **Informed priors** (a new KP's prior from the student's offset on their other KPs,
  prerequisites double, shrunk): 800 students, seed 2. With full carry, false passes rose
  2.0% → 3.2%, with no gain in finishing (81% → 80%) or items per pass (31.5 → 31.5).
  Discounting the carry only removed the effect. A passed KP's posterior measures the
  *practised* skill, which says little about a fresh one.
- **Fractional implicit review** (a dependent's correct answer counts 0.5ʰ⁻¹ of a review
  for an ancestor h hops down): decay 1 / 0.5 / 0.25 gave reviews 1.46 / 1.56 / 1.64 a
  day and retention 74.8 / 75.3 / 75.6%. More reviews for half a point.
- **Practice stands in for reviews** (`REVIEW_COMPRESSION.practiceCovers`, off): reviews
  1.14 → 0.42–0.65 a day and finishing 82% → 85–88%, but retention −2.5 to −3.5 points,
  for every recall floor tried (0, 0.8, 0.85). A product call between workload and
  retention, so it's left off.

§13 targets with the 2026-10-14 engine (2000 per band): honest 1 / 6.0% / 6 / 2.0%,
stubborn 5 / 6.7% / 6 / 1.9%. All met.

Everything below is the original M2 run (old defaults), kept as history.

## Setup

- Bank: synthetic, 25 items (5 per difficulty 1–5, 2 of each 5 MCQ). `entryB = −1`, `passB = 0`.
- 2000 students per band, a cap of 40 graded attempts, seed 1, one attempt per simulated minute
  (so the 30-day no-repeat window never expires inside a run).
- Lesson effect: the first trigger completes a lesson and adds Δ ~ U(0.3, 1.2) to θ\*;
  later triggers take the "didn't help" path with no effect.
- False passes are measured over all bands plus a "typical class" with θ\* ~ N(0, 1.5),
  using θ\* at the moment of the pass.

## Original results (M2 defaults: no repeats, `pBelow` 0.80)

| Metric | Target | honest | stubborn |
|---|---|---|---|
| θ* < entryB − 0.5: median attempts to a trigger | ≤ 4 | 1 ✅ | 6 ❌ |
| θ* ∈ [passB − 0.3, passB): share that ever trigger | ≤ 10.0% | 58.6% ❌ | 2.5% ✅ |
| θ* ≥ passB + 0.5: median attempts to pass | ≤ 7 | 6 ✅ | 6 ✅ |
| False passes (θ* < passB − 0.5) | ≤ 5.0% | 1.0% ✅ | 1.8% ✅ |

## Miss 1: honest, near band triggers 58.6% (target ≤ 10%)

**Cause: the 25-item pool runs out, not the trigger thresholds.** Near-band students sit just
below `passB`, so they rarely pass and keep practising. After ~15–20 attempts every on-target
item has been seen in the last 30 days, so `pickItem` can only serve the difficulty-4/5 items.
At θ\* ≈ −0.15 a difficulty-4 typed item has P(correct) ≈ 0.24, the honest student presses
Don't know twice in a row, and rule B fires. Diagnostic counts (2000 honest near-band
students): rule B 1097, rule C 50, passed 835.

No setting fixes it:

| Variant | honest near | stubborn low |
|---|---|---|
| defaults | 58.6% | 6 |
| 50-item bank (10 per difficulty) | 28.1% | 6.5 |
| cap 20 attempts instead of 40 | 18.5% | 6 |
| `triggerC.pBelow` 0.7 / 0.65 / 0.6 | 61% / 61% / 60% | 5 / **4** / 3 |
| `triggerC.minAttempts` 2 | 58.4% | 7 |

A picker change does fix it. If every unseen candidate is more than 0.25 away from the
target success rate, allow repeats, which means scoring all active items:

| Max miss before repeats are allowed | honest near |
|---|---|
| ∞ (current §5) | 60.6% |
| 0.25 | **6.3%** |
| 0.15 | 3.8% |

**Proposal A (engine.md §5, spec change):** after the 30-day / exposure / 3-day
fallbacks, if the best candidate's |pCorrect − target| > 0.25, fall back to items not seen in
the student's last ~5 attempts in the KP instead of serving a far-off-target item. The
risk is that students memorise repeated items in small pools. The 15-items-per-KP
authoring floor and skill-generated variants already limit this. The alternative is to
accept the miss as a small-bank artefact and require ≥ 40 items per KP.

## Miss 2: stubborn, low band needs a median of 6 attempts to trigger (target ≤ 4)

Stubborn students never press Don't know, so only rule C can fire. With σ₀ = 1.5 and
items aimed at 70% success, three wrong answers don't push P(θ < entryB) to 0.8.

**Proposal B (setting change, content-format §5):** `triggerC.pBelow` 0.80 → **0.65**.
This gives a stubborn low-band median of 4 ✅ and a stubborn near-band trigger share
of 7.9% ✅ (still ≤ 10%). Honest high band: median 5 attempts to pass. False passes: 1.6% /
2.5%. Not applied: settings that teachers can't override change only by an admin
decision after simulation (studio.md §2.7).

## Reproduce

```
pnpm dojo:simulate                                   # this table
pnpm dojo:simulate --students 5000 --seed 2
pnpm dojo:simulate --bank items.json                 # [{ id, b, format }] from a real KP
pnpm dojo:simulate --out docs/dojo/spikes/simulation-latest.md
```
The command exits with code 1 while any target misses.
