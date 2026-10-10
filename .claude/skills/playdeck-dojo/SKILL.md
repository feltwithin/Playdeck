---
name: playdeck-dojo
description: Turn a lesson and a few sample exercises into PlayDeck Dojo content — rewrites the lesson in new words with the same flow, writes a large pool of derivative practice items (difficulty-spread, mistake-tagged, keys computed with Compute Engine), wires the knowledge points into the target course's prerequisite graph, validates against the app's real Dojo parser and compiler, and uploads the topic as a draft to PROD for review in Studio → Drafts. Use when the user gives lesson content and/or sample exercises for Dojo, asks for a Dojo topic, practice pool or derivative exercises, or wants to "dojo-ify" a TakeAway.
---

# PlayDeck Dojo topics

The user (the Dojo admin) gives you **lesson content** and **sample exercises**. You produce **one
topic file**: a reworded lesson with the same flow, a recap, and **≥ 15 derivative practice items
per knowledge point (KP)**, fitted into an existing course's skill tree. You upload it as a
**draft on prod**. Nothing goes live until the admin commits the draft in Studio and publishes.

- Format (source of truth is `features/dojo/content/parse-topic.ts`): `references/format.md`
- A complete, valid topic to copy patterns from: `references/example-binomial.md`
- Difficulty rubric: `references/difficulty.md` · Mistake tags: `references/mistakes.md`
- All commands run from the repo root. They target **prod** unless you add `--dev`.

## Workflow

### 1. Pick the course and read its skill tree

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs courses
node .claude/skills/playdeck-dojo/scripts/dojo.mjs outline <course-slug> --out /tmp/outline.json
```

If the user didn't name a course, show the list and ask. The outline prints every topic, KP key,
title and prerequisite, the unpublished sources and the drafts still in review. Read
`/tmp/outline.json` when you need the existing Markdown (to merge, or to avoid id clashes).

### 2. Plan the KPs and their dependencies (confirm before writing)

- A KP is **one method** a student can have or lack, about one worked example's worth. Split the
  lesson into 1–5 KPs.
- **Reuse before adding.** If the lesson teaches something an existing KP covers, don't create a
  duplicate: either write items for that KP (see "Adding to an existing topic") or make it a
  prerequisite.
- **Prerequisites** are the KPs a student must have *passed* first. Point at existing KPs as
  `topic-key/kp-key` (or a bare key within this topic). Keep edges minimal: only direct
  prerequisites, no transitive ones. No cycles.
- Topic key: lowercase-dashed, new and unique in the course (unless you are replacing a topic).
  `order`: after the topics it depends on.
- Ids (lesson ids, check ids, item ids) share **one namespace per course** and are permanent.
  Prefix them with the topic key (e.g. `perms-L1`, `perms-001`).

Show the plan as a small table (KP key · title · prerequisites) and **wait for the user's OK**.

### 3. Rewrite the lesson: same flow, new words

- Keep the **same sequence** of ideas, the same block roles and the same worked-example structure as the
  user's lesson. Change the wording, examples' numbers and contexts. Don't copy sentences.
- `# Lesson: full`: tutorial blocks, then for each KP at least one `role=example kp=…` block
  (worked example first) and 1–3 `role=check kp=… id=…` blocks (same form as the example).
- `# Lesson: recap`: per KP, a short method summary plus one fresh example.
- Use the user's sample exercises as **lesson checks only if** they fit; practice items are separate.

### 4. Write the derivative practice pool

For each KP, from the user's sample exercises:

1. Classify each sample by difficulty (`references/difficulty.md`).
2. Write **seeds**: 1–2 items per difficulty band that match the samples' style.
3. Write **variants** of each seed: new numbers, new contexts, reversed questions (given the answer,
   find a parameter), different forms of the same method. Stop at **≥ 15 active items per KP**
   (aim for 18–24), with **≥ 3 at d ≤ 2** and **≥ 3 at d ≥ 4**.
4. Prefer `input` items (typed math). Use 5-option MCQ only where typing is awkward (choosing a
   method, a sign, a direction). Every MCQ distractor gets `{mistake=tag}` from the front-matter
   `mistakes:` map (`references/mistakes.md`), so a wrong pick explains itself.
5. Every item has `**Explain:**`. Items at d ≥ 3 also get `**Solution:**` with `**Step:**` lines.
6. Avoid near-duplicates: two items differing only in one number are fine; ten are not.

### 5. Compute every key (never guess a number)

Put each numeric answer (and MCQ option values) in a JSON file and run:

```bash
node .claude/skills/playdeck-dojo/scripts/check-answers.mjs /tmp/keys.json
```

```json
[{ "id": "perms-007", "expr": "\\frac{8!}{3!}", "key": "6720" },
 { "id": "perms-012", "expr": "\\binom{10}{3}0.3^3 0.7^7", "round": 4, "key": "0.2668",
   "options": ["0.2668", "0.0090", "0.3", "0.7", "0.1"], "correct": 1 }]
```

It evaluates with Compute Engine (the student grader's CAS) and fails on a wrong key, an MCQ whose
correct option isn't the value, or equal options. For a rounded key, also set `**Tolerance:**`
in the item (e.g. `0.0005` for 4 d.p.). Symbolic answers (expressions, matrices) are checked by
the validator, which grades each item's own answer with the real grader.

### 6. Validate against the course

```bash
node .claude/skills/playdeck-dojo/scripts/validate.mjs dojo/<course-slug>/<topic-key>.md --course <course-slug>
```

This runs the real `parseTopic` and `compileCourse` with the course's other sources. It checks
prerequisites into other topics, cycles, id clashes (including drafts in review), KaTeX, answer parsing,
self-grading and the pool shape (≥ 15, ≥ 3 easy, ≥ 3 hard). **Fix until it prints `OK`.**

### 7. Save and upload the draft

Save the file to `dojo/<course-slug>/<topic-key>.md` (the source archive), then:

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs upload dojo/<course-slug>/<topic-key>.md \
  --course <course-slug> --notes "<one line: what it was written from>"
```

To revise a draft that is still in review, add `--draft <draftId>` (it replaces that draft's text).
Report the draft URL, the KP table with prerequisites, and item counts per KP and difficulty.

Then the admin opens **Studio → Drafts**, edits if needed, checks the skill-tree panel, and presses
**Commit and review publish**. Commit writes the topic source, and publishing is the normal review.

## Adding to an existing topic

If the new material belongs in a topic the course already has, take that topic's Markdown from the
outline, **append** your KPs, lesson blocks and items (keep every existing id unchanged), and
upload the whole topic. The draft then *replaces* that topic's source on commit; Studio says so.
Never edit or renumber existing items' ids or answer keys. Answer-key changes on attempted items
are blocked at publish.

## Dojo-ifying a TakeAway

Map its cards to tutorial and example blocks and its checks to lesson checks, infer KPs from the
examples, then **write new practice items** (TakeAway checks never become practice items).

## Output checklist

- [ ] Course outline read; KP plan and prerequisites confirmed by the user
- [ ] Lesson reworded with the same flow; every KP has an example; recap written
- [ ] ≥ 15 items per KP, ≥ 3 at d ≤ 2, ≥ 3 at d ≥ 4; distractors mistake-tagged
- [ ] Every numeric key from `check-answers.mjs`
- [ ] `validate.mjs --course` prints OK
- [ ] Saved under `dojo/<course>/`, uploaded, and draft URL reported
