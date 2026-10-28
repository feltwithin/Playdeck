---
name: playdeck-slides
description: Convert notes, PDFs, screenshots, problem sets, textbook sections or a plain topic into PlayDeck Markdown — live practice decks in the teacher's style (numbered sections of practice problems only, `Back · Section n` slides for switching to the iPad) using every question type (5-option MCQs, Roman-numeral "which of the following", typed values and matrices, several inputs, any-order inputs, fill-in-the-formula templates, box plots, plot-the-points, Venn shading, probability trees, polls) or TakeAway lessons — and validate it against the app's real parsers. Use when the user asks to make/convert/turn something into slides, a deck, a quiz, practice problems, a lesson or a takeaway for PlayDeck.
---

# PlayDeck slides

Turn source material into a `.md` file the PlayDeck editor accepts on the first paste.
Two formats exist and they are **not interchangeable**:

| Request sounds like | Format | Read |
|---|---|---|
| "slides", "deck", "practice", "quiz", "poll", "for class" | **Live deck** | `references/my-style.md`, `references/deck-format.md`, `references/example-ea3-determinants.md` |
| "lesson", "takeaway", "study", "homework", "worked solutions", self-paced | **TakeAway lesson** | use the `playdeck-takeaway` skill (`references/lesson-format.md` is its syntax reference) |

If it genuinely isn't clear, ask one question (deck or lesson?).

## The teacher's decks, in one paragraph
The teacher teaches on an iPad and opens PlayDeck only for practice. A deck is **practice
problems only** — no content slides — in numbered sections that follow the iPad lesson:
a title slide with the numbered section map, then `# Question 1.1`, `# Question 1.2`, then
`# Back · Section 2` (the cue to switch back to the iPad), `# Question 2.1`, … Usually two
questions per section, 5-option MCQs, typed answers with an `Enter the …` line, and
explanations that walk through the steps (`We are given the system` → coloured givens →
`align*` steps). `references/my-style.md` has every rule; follow it unless the user asks otherwise.

## Workflow
1. **Read the input completely** — PDFs (Read with `pages`), images, pasted text. Keep the
   source's notation and wording. Never invent facts or answers the source doesn't support; if
   an answer isn't given, solve it and double-check it (compute determinants, sums, etc.).
2. **Plan the sections**: one section per idea the teacher teaches separately, in the source's
   order. For each, list its questions and their type. Choose the type by what the student
   would write on paper (`deck-format.md` → "Question types at a glance"): a number or
   expression → typed; a matrix → typed matrix; several unknowns → several inputs; "find all"
   → `**Order:** any`; a formula with gaps → template; "which form/statement is right" → MCQ or
   Roman-numeral MCQ; blanks with a few fixed choices (truth-table T/F cells, is/isn't, ≡/≢)
   → `**Choose:**`; a drawing → box plot / plot / Venn / tree. Show the plan only if the
   request was ambiguous or the source is huge.
3. **Write** following `my-style.md` and `deck-format.md` exactly. Copy shapes from the example deck.
4. **Validate** — always, before reporting done:
   ```
   node .claude/skills/playdeck-slides/scripts/validate.mjs <file.md> --deck
   ```
   It runs the app's real parsers (via vitest; `pnpm install` must have been done) and KaTeX,
   and exits non-zero with slide numbers for every problem. Counts are reported per type
   (mcq, typed, matrix, multi-input, template, boxplot, plot, venn, tree, poll). Fix and re-run
   until `OK`; fix warnings too unless intentional.
5. **Save** in `takeaways/` as `<course-code>-<topic>-deck.md`. Don't overwrite an existing file
   without asking.
6. **Report**: path, the section list with question counts, counts by type, and anything you
   assumed or couldn't extract (e.g. an illegible figure). Tell the user to paste it into the
   deck editor. Do not write to Convex.

## Writing good questions
- Wrong answers are mistakes a student would really make (wrong column replaced, numerator
  and denominator swapped, sign error, wrong right-hand side) — never absurd.
- No "all/none of the above"; keep options similar in length and form; vary the correct position.
- Every question gets a fully spelled-out explanation: full sentences, the rule being used,
  and every step shown, never a one-line summary (`my-style.md` → "Explanations").
- Never label explanations with their source (no "Official solution from Math Academy") —
  just give the solution.
- Math: `$…$` / `$$…$$` only, never `\[ \]`; escape money as `\$`; display math on its own lines.
- Don't put `---` inside content; never put `{correct}` on a slide that isn't a question.

## Troubleshooting
- Validator says "did not produce a report": run `pnpm vitest --version` to confirm dependencies
  are installed, and check the printed runner output.
- The parsers are the source of truth. If a reference disagrees with
  `features/decks/parse-slide-question.ts`, `features/math-input/answer.ts` (and its widget
  files), `parse-slide-poll.ts` or `features/takeaway/parse-lesson-blocks.ts`, trust the code
  and update the reference.
