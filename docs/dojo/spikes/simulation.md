# M2 simulation: default settings vs engine.md §13 targets

Date: 2026-10-10 · Run: `pnpm dojo:simulate` (`scripts/dojo-simulate.ts` over
`convex/dojo/engine/simulate.ts`) · Verdict: **2 of 8 cells miss. Defaults unchanged;
two proposals below need Josh's decision.**

## Setup

- Bank: synthetic, 25 items (5 per difficulty 1–5, 2 of each 5 MCQ). `entryB = −1`, `passB = 0`.
- 2000 students per band, a cap of 40 graded attempts, seed 1, one attempt per simulated minute
  (so the 30-day no-repeat window never expires inside a run).
- Lesson effect: the first trigger completes a lesson and adds Δ ~ U(0.3, 1.2) to θ\*;
  later triggers take the "didn't help" path with no effect.
- False passes are measured over all bands plus a "typical class" with θ\* ~ N(0, 1.5),
  using θ\* at the moment of the pass.

## Results (DEFAULT_COURSE_SETTINGS)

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
