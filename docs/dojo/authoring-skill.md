# The `playdeck-dojo` authoring skill

A new project skill at `.claude/skills/playdeck-dojo/`, a sibling of
`playdeck-takeaway`. Copy that skill's structure (`SKILL.md`, `references/`,
`scripts/`) and reuse its validation approach. It is a **separate skill** because
Dojo content has different goals: a KP graph, item pools of 15–30 per KP,
calibrated difficulty, mistake-tagged distractors, and lesson slices. TakeAway, by contrast, produces
linear lessons.

## Trigger description (for SKILL.md front matter)

> Turn source material (lecture notes, textbook chapters, PDFs, screenshots,
> problem sets, past exams, existing TakeAway lessons) into PlayDeck **Dojo**
> course content: a topic file with a prerequisite graph of knowledge points,
> a lesson with per-KP worked examples and checks, recap/alternative lessons,
> and a practice pool of difficulty-tagged items, validated
> against the app's real Dojo parser. Use when the user asks for Dojo content,
> a Dojo topic/course, practice pools, or to "dojo-ify" a TakeAway.

## What the skill does

1. **Plan the topic**: read the source and propose the KP list. Each KP should
   be one method a student can have or lack, roughly one worked example's worth.
   Propose prerequisite edges (within the course; ask for the keys of earlier
   topics if needed). Show the plan as a small table plus a graph, and get the user's
   confirmation before writing.
2. **Write the full lesson**, one KP at a time, alternating text and practice: the KP's
   `tutorial kp=…`, then one `example` (or two, the second a variant case), then 2–4 `check`
   blocks. Never leave a long run of text without a check. Follow the "Math Academy" style
   already used in `playdeck-takeaway` (worked example first, then same-form practice).
3. **Write a recap lesson**: per KP, a short method summary plus one example.
   Optionally an alternative lesson using a different approach.
4. **Write the practice pool** for every KP:
   - ≥ 15 concrete items. Write 1–2 seed items per difficulty band, then
     generate variants (new numbers, contexts, forms). There are no templates,
     so every item is written out in full;
   - difficulty spread: at least 3 items at d ≤ 2 and 3 at d ≥ 4; difficulty
     rubric in `references/difficulty.md` (number of steps, traps,
     non-standard forms, and needing a prerequisite KP inside);
   - prefer `input` items. Use MCQ only where a typed answer is awkward (concept
     choices, sign or direction decisions);
   - MCQ distractors come from **named mistakes**. Every wrong option carries a
     `{mistake=…}` tag that exists in the front-matter `mistakes:` map, with a
     specific, kind message;
   - every item has `**Explain:**`. Items at d ≥ 3 also have `**Solution:**` steps;
   - **compute every answer**. Use the bundled `scripts/check-answers.ts`
     (Compute Engine) to evaluate numeric answers and distractors and confirm
     the key is correct and unique. Never invent a number.
5. **Validate** with `scripts/validate-topic.ts <file>`, which imports the real
   `features/dojo/content/parse-topic.ts` and `compile-course.ts`, and prints
   errors and warnings in the format Studio uses. Fix until clean.
6. **Save** to `dojo/<course-slug>/<topic-key>.md` in the repo (the source
   archive), and tell the user to paste it into Studio's topic editor, or run
   `pnpm dojo:push <file>` (an admin-only CLI that calls `saveTopicSource`;
   optional, milestone M7).

## References to include

- `references/format.md`: a copy of content-format.md, kept in sync (the
  validate script is the real guard).
- `references/difficulty.md`: the 1–5 rubric with examples.
- `references/mistakes.md`: how to name and phrase mistake tags, with examples per
  subject (sign errors, off-by-one in sums, swapped parameters, forgot to
  complement, wrong rule applied).
- `references/example-binomial.md`: a complete worked topic, built from the
  binomial lesson in the original design chat (KPs `binom-point`,
  `binom-upper`, `binom-interval`, `binom-complement`), with the answer keys
  verified by the script.

## Dojo-ifying an existing TakeAway

Given a file from `takeaways/`, the skill maps its cards to tutorials and examples,
its checks to lesson checks, infers KPs from the examples, and then **writes new
practice items**. Existing TakeAway checks become lesson checks, never practice
items, because the pools are separate.
