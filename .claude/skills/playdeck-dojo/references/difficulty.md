# Difficulty rubric (`d=1..5`)

Difficulty maps to the item's IRT `b` (`features/dojo/content/settings.ts` `difficultyToB`), so it
drives which items the engine serves as a student improves. Rate by **what the student must do**,
not by how big the numbers are.

| d | What it takes | Binomial example |
|---|---|---|
| 1 | One direct application of the method; every quantity given in standard form. | $X \sim B(8, 0.5)$. Find $P(X = 4)$. |
| 2 | Direct application with one small step: read the parameters from a short context, or one extra arithmetic step. | A fair coin is tossed 8 times. Find P(exactly 4 heads). |
| 3 | Two steps, or a mild trap (inclusive vs exclusive bound, "at most" wording, rounding). | Find $P(3 \le X < 6)$ for $X \sim B(10, 0.3)$. |
| 4 | Several steps, a non-standard form, or reversing the method (find a parameter from a probability); may use a prerequisite KP inside. | Find the least $n$ with $P(X \ge 1) > 0.95$ for $X \sim B(n, 0.2)$. |
| 5 | Combines the KP with another KP or needs insight about which method to use; multi-part reasoning in one answer. | Two independent binomial counts; find P(their sum equals 3). |

Rules of thumb:

- Spread the pool: ≥ 3 items at d ≤ 2 and ≥ 3 at d ≥ 4 per KP, the rest at 2–4.
- A **variant** keeps its seed's difficulty unless the change adds a step or a trap.
- Bigger or uglier numbers don't raise difficulty by themselves; a calculator handles them.
- Reverse questions ("given P, find n or p") are usually one level above the forward version.
