---
name: playdeck-slides
description: Convert notes, PDFs, screenshots, problem sets, textbook sections or a plain topic into PlayDeck Markdown — live deck slides (content, questions with {correct} or typed math/matrix answers, polls, code, columns, speaker notes; also game-mode quizzes) or TakeAway lessons (content cards, 5-option MCQs, typed math/matrix answers, stepped reveal solutions) — and validate it against the app's real parsers. Use when the user asks to make/convert/turn something into slides, a deck, a quiz, game questions, a lesson or a takeaway for PlayDeck.
---

# PlayDeck slides

Turn source material into a `.md` file the PlayDeck editor accepts on the first paste.
Two formats exist and they are **not interchangeable** — read the matching reference before writing:

| Request sounds like | Format | Read |
|---|---|---|
| "slides", "deck", "present", "quiz", "poll", "game", "Kahoot" | **Live deck** | `references/deck-format.md` |
| "lesson", "takeaway", "study", "homework", "worked solutions", self-paced | **TakeAway lesson** | `references/lesson-format.md` |

**For TakeAway lessons, use the `playdeck-takeaway` skill** — it plans large sources into a series
of cohesive lessons before writing. This file's `references/lesson-format.md` and `validate.mjs`
remain the shared syntax reference and validator.

If it genuinely isn't clear, ask one question (deck or lesson?). If the user wants game-mode
questions, that's a deck made almost entirely of question slides.

## Workflow
1. **Read the input completely** — PDFs (Read with `pages`), images, pasted text. Extract concepts,
   worked examples and any existing problems. Keep the source's notation, numbering and wording
   (e.g. `# Exercise 39` per problem). Never invent facts or answers the source doesn't support;
   if a problem's answer isn't given, solve it and double-check it.
2. **Outline first**, in a few lines: list each slide/card with its type. Show it to the user only
   if the request was ambiguous or the source is huge.
   - Deck: one idea per slide; a question every 2–4 content slides; a title on every slide.
   - Lesson: concept card → same-form MCQ or typed-answer input card → next concept; reveal blocks for multi-step solutions.
   - Game/quiz decks: a short title slide then questions only.
3. **Write** following the reference exactly (marker syntax, option counts, `---` separators).
4. **Validate** — always, before reporting done:
   ```
   node .claude/skills/playdeck-slides/scripts/validate.mjs <file.md> [--deck|--lesson]
   ```
   It runs the app's real parsers (via vitest, so `pnpm install` must have been done) and KaTeX,
   and exits non-zero with slide/card numbers for every problem. Fix and re-run until `OK`.
   Warnings (missing explanation/title) should be fixed too unless intentional.
5. **Save** in `takeaways/`: lessons as `takeaway-<topic>[-n].md`, decks as `takeaway-<topic>-game.md`
   (or `<topic>-deck.md` for presentation decks). Don't overwrite an existing file without asking.
6. **Report**: path, format, counts by type (from the validator output), anything you assumed or
   couldn't extract (e.g. an illegible figure). Tell the user to paste it into the deck editor or
   the TakeAway lesson editor. Do not write to Convex.

## Writing good questions
- Wrong answers are plausible mistakes a student would really make (sign error, forgot to
  simplify, wrong theorem) — not silly or obviously absurd.
- Avoid "all/none of the above"; keep options similar in length and form.
- Vary which position is correct across a set.
- Every question gets an explanation that says *why* the answer is right and, when useful, why the
  common wrong one is wrong.
- Math: `$…$` / `$$…$$` only, never `\[ \]`; escape money as `\$`; put display math on its own lines.
- Don't put `---` inside content, and never put `{correct}` in deck content that isn't a question.

## Troubleshooting
- Validator says "did not produce a report": run `pnpm vitest --version` to confirm dependencies
  are installed, and check the printed runner output.
- The parsers are the source of truth. If this skill's reference disagrees with
  `features/decks/parse-slide-question.ts`, `parse-slide-poll.ts` or
  `features/takeaway/parse-lesson-blocks.ts`, trust the code and update the reference.
