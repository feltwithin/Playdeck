# Writing cards that teach (Math Academy style)

Syntax lives in `../playdeck-slides/references/lesson-format.md`; this file is about *what* to put
on the cards. Study `takeaways/takeaway-sequences-1.md` and `takeaway-augmented-matrices-1.md`.

## Rhythm
`content (idea + worked example) → MCQ of the same form → MCQ of a slight variation → next`.
Typical concept section: 1–3 content cards, 2 MCQs. Alternate; avoid more than 3 content cards or
4 MCQs in a row except in a deliberate practice block.

## Lesson skeleton
1. `## Welcome` — hook, "you will learn to" bullets, how the cards work. Not an MCQ.
2. Concept sections, easiest/most foundational first (prerequisite order, not source order, if
   they differ).
3. Optional **mixed practice** block (e.g. `## Last Questions: Topic`, 5–12 MCQs titled
   `## Check: Last Questions`; never "Battle Royale") once the tools exist — interleaving old and new, with at least two
   MCQs that need a *choice* of method. Put one before the Wrap-Up in lessons with 4+ sections.
4. `## Wrap-Up` — bullet recap (+ `Next up:` for non-final series parts).
5. `## Check: Final` — one MCQ that exercises the lesson's core skill.

## Content cards
- One idea per card; ≤ ~200 words plus display math. Bold the term at its first definition.
- Theorem/rule → immediately a worked example in the next card, titled `## Worked Example: …`.
- Long derivations: split across cards titled `Step 1…`, `(continued)`; or use a **reveal** block
  so the student advances through the steps.
- Use a reveal block (not a content card) for any open-ended worked solution with ≥ 3 steps that a
  student should try first; give each `**Step:**` one move, `**Answer:**` the boxed result.

## MCQs
- Same form as the example just taught, then one that varies it (new numbers, reversed direction,
  edge case). Don't test something never taught.
- 5 options: the right answer + 4 *plausible mistakes* (sign slip, forgot to simplify, wrong rule,
  off-by-one, answer to a neighbouring question). No "all/none of the above"; similar length/form.
- Vary the correct position across a lesson (check analyze.mjs's position histogram).
- Titles `## Check: <Concept>`; repeat the same title for a concept's two MCQs.
- `**Explain:**` says why the right one is right and names the trap behind the tempting wrong one.
  Never "Option 3 is correct because it is 3".
- Prompts must stand alone (the card appears after the student answers earlier ones, but don't
  depend on earlier answers). Put code/tables in the prompt, not the options.

## Fidelity to source
- Reuse the source's examples and numbers for worked examples; make *new* numbers for the MCQs so
  the practice isn't answered by the card above it. Source exercises go to a practice set.
- Preserve notation, definitions and named theorems exactly. If an illegible figure/equation can't
  be transcribed, leave it out and flag it in the report rather than guessing.
- Every numeric answer must be computed and re-checked; recompute the explanation, not just the
  key.

## Math & Markdown
`$…$`, `$$…$$` on their own lines; `\begin{aligned}` for multi-line; `\$` for money; GFM tables and
fenced code allowed; no raw HTML. Don't put `---` anywhere except as a card separator.
