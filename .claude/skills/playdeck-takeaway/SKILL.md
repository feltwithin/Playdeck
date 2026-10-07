---
name: playdeck-takeaway
description: Generate PlayDeck TakeAway lessons from source materials (lecture notes, textbook chapters, PDFs, screenshots, problem sets, past exams, a topic) — plans the material into cohesive lessons, splitting anything too large into a numbered series at natural prerequisite seams, writes each as validated lesson Markdown (content cards, 5-option MCQs, typed math/matrix answers, stepped reveal solutions) and saves to takeaways/. Use when the user asks for a TakeAway, lesson, study set, practice set or worked solutions for PlayDeck, or hands over a big chapter/PDF to turn into lessons.
---

# PlayDeck TakeAway lessons

Turn source material into one **or several** lesson `.md` files that paste straight into the
TakeAway lesson editor. The hard part is not the syntax — it is deciding **how much belongs in one
lesson**. Plan first, then write, then validate.

- Card/MCQ/reveal syntax: `../playdeck-slides/references/lesson-format.md` (source of truth is
  `features/takeaway/parse-lesson-blocks.ts`; if they disagree, trust the code).
- How to split: `references/splitting.md` — read it whenever the source is more than one
  sitting's worth.
- How to write cards that teach: `references/lesson-craft.md`.
- Deck / game-mode / presentation requests are a different format → use the `playdeck-slides` skill.

## Workflow

1. **Read everything** in the source (PDFs via Read with `pages`, images, pasted text). List the
   concepts, definitions, theorems, worked examples, and any exercises/answers. Keep the source's
   notation, numbering and wording. Never invent facts; if an exercise has no answer, solve it and
   double-check.
2. **Classify the material** into one *kind* per output file (a source often yields several):
   | Kind | Shape | When |
   |---|---|---|
   | **Teaching lesson** | content card → same-form MCQ(s) → next concept | new concepts, theory sections |
   | **Practice set** | `## Exercise N` reveal blocks (+ MCQs) | textbook exercises, problem sets, homework |
   | **Exam/solution set** | one reveal card per question part | past papers |
   Don't mix kinds in one file; a chapter with theory *and* exercises becomes a teaching series
   plus a practice set.
3. **Plan the split** (`references/splitting.md`). Build an outline of concept sections with
   estimated card counts, then group sections into lessons within budget. **Always show the plan
   to the user and wait for a go-ahead when the result is more than one file** (file names, titles,
   what each covers, approximate card counts). A single-lesson result needs no confirmation.
4. **Write** each lesson in order. Each file is self-contained: its own Welcome, its own Wrap-Up
   and final check. Series files link to their neighbours in the prose ("first of a two-part
   series", "Next up: …").
5. **Measure**, then **validate** every file:
   ```
   node .claude/skills/playdeck-takeaway/scripts/analyze.mjs takeaways/<file>.md [more files…]
   node .claude/skills/playdeck-slides/scripts/validate.mjs takeaways/<file>.md --lesson
   ```
   `analyze.mjs` checks budgets and structure (Welcome/Wrap-Up, MCQ density, long runs, answer-position
   spread). `validate.mjs` runs the app's real parser and KaTeX. Fix until both are clean; if
   analyze says a lesson is over budget, split it further rather than ignoring the warning.
6. **Save** to `takeaways/` as `takeaway-<topic>-<n>.md` for a series (`-1`, `-2`, …, numbered in
   teaching order), `takeaway-<topic>.md` for a single lesson, and `takeaway-<topic>-exercises.md` /
   `-exam.md` for practice and exam sets. Never overwrite an existing file without asking.
7. **Report**: the files in reading order with title, card counts by type, and what each covers;
   anything assumed or unreadable in the source; and a reminder to paste each into the TakeAway
   lesson editor (suggest a title per file, e.g. "Sequences, Part 1: Computing Limits"). Do not
   write to Convex.

## Hard rules (parser failures otherwise)
- Cards separated by a lone `---` line; each begins `## Title`; no `#` titles, no `---` inside a card.
- MCQ: `?` prompt, **exactly 5** one-line options `1.`–`5.`, `**Correct:**`, then required `**Explain:**`.
- Reveal: `?` prompt, ≥1 `**Step:**`, optional last `**Answer:**` (never before a step, never empty).
- Input (typed answer, graded by equivalence): `?` prompt, ≥1 `**Answer:**` (LaTeX expression, or a
  `pmatrix` for a matrix), optional `**Tolerance:**`, then required `**Explain:**`; no `**Step:**`.
  Use it instead of an MCQ when the answer is a computed value or matrix.
- Math is `$…$` / `$$…$$` only (no `\[ \]`); escape money as `\$`.
- A malformed MCQ/reveal/input card fails the *whole lesson* — always run the validator.
