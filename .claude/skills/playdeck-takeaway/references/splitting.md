# Splitting source material into cohesive lessons

A TakeAway lesson is one self-paced sitting. Too long and students quit or lose the thread; too
short and the series feels fragmented. Calibrated on the lessons already in `takeaways/`.

## Budgets (per lesson file)

| Measure | Healthy | Split if |
|---|---|---|
| Cards | 35–55 | > 60 |
| Characters | 25k–45k | > 50k |
| Distinct new ideas | 3–6 concept sections | > 7 |
| Time (≈ 45 s/content card, 1–1.5 min/MCQ, 2–3 min/reveal) | 30–45 min | > 60 min |

Reference points:
- `takeaway-sequences-1` 47 cards / 27k and `-2` 41 cards / 27k — comfortable.
- `takeaway-augmented-matrices-1` 46 cards / 32k and `-2` 54 cards / 47k — upper end, fine.
- The original single `takeaway-augmented-matrices` was 97 cards / 77k → **split into two**.
- `takeaway-sequences-exercises` 73 cards / 45k (reveals are text-heavy) — the ceiling for a
  practice set; beyond ~25 exercises, split by *Part*.

Budgets are guidance; **cohesion beats the number**. A 58-card lesson that is one unbroken idea is
better than two 29-card halves that cut a proof in the middle.

## Estimating before you write
A concept section ≈ 1–3 content cards (idea, worked example) + 2 same-form MCQs ≈ **5–8 cards**.
Add 1 Welcome + 1 Wrap-Up + 1 Final check. So:
`cards ≈ 3 + 6.5 × (number of concept sections)` → 6–7 sections ≈ 45–50 cards. Over 8 sections
always means a split. Estimate from the source's headings/subsections, then adjust for how much
worked-example and practice material the source carries.

## Where to cut (in priority order)
1. **Prerequisite seams.** Cut where part 2 *uses* part 1 but part 1 never needs part 2.
   Augmented matrices: part 1 = represent a system, echelon form, back substitution (read/solve);
   part 2 = row operations, Gaussian elimination (produce echelon form). Sequences: part 1 =
   compute limits; part 2 = prove a limit exists (monotone/bounded/induction/recursion).
2. **Change of verb.** Recognise → compute → prove/apply is a natural staircase; cut between
   steps of the staircase.
3. **Source section boundaries** (textbook §, lecture, chapter headings) — prefer cuts that land
   on one when it also satisfies 1–2.
4. **Capstone stays with its tools.** A synthesis example/"recipe" that needs every tool goes at
   the end of the lesson that completes the toolset — never alone in its own tiny lesson.

Never cut:
- between a theorem and its first worked example, or inside a multi-card worked example
  (`Step 1…Step 5` cards stay together);
- between a concept card and the MCQs that check it;
- so that a lesson has fewer than ~25 cards (merge it into a neighbour) or no concept of its own.

## Balance
Aim for sibling lessons within ±30 % of each other's size, but don't break cohesion to hit that.
If the last piece is tiny (< 25 cards), fold it into the previous lesson if that stays under the
split threshold, else rebalance the cut.

## Keep different kinds in different files
Teaching lessons, practice sets (textbook exercises) and exam solutions are separate files even
when they share a topic (see `takeaway-sequences-1/-2`, `-exercises`, `-exam`). Practice sets
that exceed budget split by the source's Part/section (`-exercises-1`, `-exercises-2`), each with
its own Welcome that lists its Parts.

## Wiring a series together
Every file stands alone and is read in order.
- **Welcome** (`## Welcome`): one-paragraph hook; for part n>1 recap what the earlier part gave
  them ("In the first lesson you…"); say "first/second lesson of a N-part series"; then
  "you will learn to:" bullets (one per concept section); end with how the cards work.
- **Wrap-Up** (`## Wrap-Up`): bullet summary of *this* lesson; for non-final parts a
  `Next up: …` line previewing the following lesson; then a closing `## Check: Final` MCQ.
- Part n>1 must not silently assume vocabulary introduced in part n−1 beyond what the Welcome
  recaps — restate a definition in one line the first time it is needed.
- Titles: "Topic, Part 1: Verb phrase" (e.g. "Augmented Matrices, Part 2: Gaussian Elimination").

## Worked plan format (show this to the user before writing)
```
Source: <name> (~N sections, M exercises)
Plan: 3 lessons + 1 practice set

1. takeaway-limits-1.md  "Limits, Part 1: Computing" — §1.1–1.3, ~48 cards (recognise & compute)
2. takeaway-limits-2.md  "Limits, Part 2: Proving" — §1.4–1.6, ~52 cards (prove existence)
3. takeaway-limits-exercises.md "Limits: Practice" — Ex. 1–34, ~60 cards (reveal)
Cut rationale: part 2 uses part 1's limit laws; nothing in part 1 needs part 2.
```
