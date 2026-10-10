---
name: playdeck-dojo
description: Turn a lesson and a few sample exercises into PlayDeck Dojo content — rewrites the lesson in new words with the same flow, writes a large pool of derivative practice items (difficulty-spread, mistake-tagged, keys computed with Compute Engine), redraws any graphs (pasted TikZ, images) as minimal PlayDeck-style SVG figures hosted on Convex, wires the knowledge points into the target course's prerequisite graph, validates against the app's real Dojo parser and compiler, and uploads the topic as a draft to PROD for review in Studio → Drafts. Can pull its own source lessons from the user's Math Academy account (by topic id, URL or name) so the user only has to name them. Use when the user gives lesson content, sample exercises or a Math Academy lesson/topic for Dojo, asks for a Dojo topic, practice pool or derivative exercises, wants to "dojo-ify" a TakeAway, or wants a graph/figure for a Dojo lesson.
---

# PlayDeck Dojo topics

The user (the Dojo admin) gives you **lesson content** and **sample exercises**. You produce **one
topic file**: a reworded lesson with the same flow, a recap, and **≥ 15 derivative practice items
per knowledge point (KP)**, fitted into an existing course's skill tree. You upload it as a
**draft on prod**. Nothing goes live until the admin commits the draft in Studio and publishes.

- Sources, originality and tree design (read before writing): `references/originality.md`
- **How to write solutions and explanations (instructional, never terse): `references/instruction.md`**
- Format (source of truth is `features/dojo/content/parse-topic.ts`): `references/format.md`
- A complete, valid topic to copy patterns from: `references/example-binomial.md` (copy its
  *format*; its worked example and `bp-001` show the required depth, and most other solutions
  in it predate `instruction.md` and are far too terse to imitate)
- Difficulty rubric: `references/difficulty.md` · Mistake tags: `references/mistakes.md`
- All commands run from the repo root. They target **prod** unless you add `--dev`.

## Getting the source yourself (Math Academy)

When the user names a Math Academy lesson (a topic id, a URL, or just its title), **fetch it
yourself**; don't ask them to paste it. The tool lives in `~/Projects/math academy` and uses the
user's own logged-in session (`~/.ma-session.json`).

```bash
MA="$HOME/Projects/math academy"
# id from a name (searches enrolled courses; add --course <id> to narrow)
(cd "$MA" && python3 ma.py find "augmented matri")
# a read-only source brief: tutorials, worked examples, sample questions, TikZ sources
(cd "$MA" && python3 ma.py brief 148 --out <scratchpad>/ma-briefs/)
```

- Write briefs to the **session scratchpad** (or `/tmp`), **never** into the repo, `dojo/` or a draft.
- Several lessons: pass several ids (`brief 148 149 150 --out <dir>/`).
- If a command prints `Not logged in` or a session-expired error, ask the user to run
  `! cd ~/Projects/math\ academy && python3 ma.py login` (interactive), then retry.
- The brief omits Math Academy's own prerequisites and placement **on purpose**. Don't go looking
  for them (`course`, `data/course-*-graph.json`); the tree is designed by us (step 2).
- The user's pasted samples still work exactly as before. A brief just replaces the pasting.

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

**Design the tree from our course, not from the source.** Read our outline first, then the brief
(`references/originality.md` §3 has the criteria). The source's topic boundaries, order and
prerequisite links are not an input. Where our tree can be better, make it better: split a KP
that hides two methods, merge two that always travel together, link to a prerequisite in another
topic that the source never mentions, drop an edge that is only transitive.

Show the plan as a small table (KP key · title · prerequisites · **why each prerequisite**,
one clause naming where the dependent method uses it) and **wait for the user's OK**.

### 3. Rewrite the lesson: same flow, new words

- Keep the **sequence of ideas** and the block roles of the user's lesson unless our pedagogy is
  better served by another order (then say so in the plan). Change the wording, every example's
  numbers, contexts and notation choices. **Never copy sentences, examples, figures or answer
  choices**, including "lightly edited" ones: write from the idea, not from the text. The
  originality check in step 6 enforces this.
- `# Lesson: full`: tutorial blocks, then for each KP at least one `role=example kp=…` block
  (worked example first) and 1–3 `role=check kp=… id=…` blocks (same form as the example).
- **Be instructional, not concise.** Worked examples and every explanation are narrated like a
  tutor at a whiteboard: say what is being asked, name the method and the cue that calls for
  it, show each move and say *why*, then interpret and check. Read `references/instruction.md`.
- `# Lesson: recap`: per KP, a short method summary plus one fresh example.
- Use the user's sample exercises as **lesson checks only if** they fit; practice items are separate.

#### Figures

When the source has a graph (TikZ from the brief's "Figure source" blocks or pasted via Math
Academy's **Copy TikZ**, an image, or a description), redraw it in PlayDeck style rather than reusing it. Keep only the details the text
refers to: the key points, ticks and labels, no grid, no decoration.

1. Write a short script `dojo/<course-slug>/figures/<topic-key>-<name>.py` using the kit (see the
   docstring in `figures/playdeck_fig.py` and `figures/examples/`):

   ```python
   from playdeck_fig import Plot
   p = Plot(xlim=(-0.25, 6.5), ylim=(-0.04, 0.47), xticks=[1, 2, 3, 4, 5, 6],
            yticks={1/3: r"\frac{1}{3}"}, xlabel="t", ylabel="f(t)")
   p.points([0, 1, 2, 3, 4, 5, 6], [0, 1/3, 1/3, 0, 1/3, 0, 0], stems=True)
   p.save()
   ```

2. Preview it: `python3 .claude/skills/playdeck-dojo/figures/render.py <fig.py> --png`, then **Read the
   PNG** and compare it with the source. Fix it until the numbers and labels match.
3. Upload it (prod by default, `--dev` for dev, the same target as the draft):
   `node .claude/skills/playdeck-dojo/scripts/dojo.mjs figure <fig.py> --alt "<what it shows>"`.
   It prints `![alt](url)`. Paste that into the block. Re-uploading an identical SVG returns the same URL.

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
5. Every item has an instructional `**Explain:**` **and** a full `**Solution:**` with `**Step:**`
   lines, at every difficulty. A solution teaches: read the problem, set up, work in small moves
   with the reason for each, interpret, and check (`references/instruction.md`). A bare
   derivation or a one-line explain is wrong even when the answer is right; the validator
   rejects it.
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

If you wrote from a Math Academy brief, also run the overlap check against **every** brief used:

```bash
node .claude/skills/playdeck-dojo/scripts/originality.mjs dojo/<course-slug>/<topic-key>.md <brief.md>...
```

It fails on any 6-word run of prose shared with a brief and warns on identical long math
expressions. **Reword until it prints `OK`**, and change the numbers behind every math warning.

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
- [ ] Every source graph redrawn with the figure kit, previewed, uploaded, with alt text
- [ ] Every item (all d) has a narrated, instructional Solution and Explain; examples narrated too
- [ ] ≥ 15 items per KP, ≥ 3 at d ≤ 2, ≥ 3 at d ≥ 4; distractors mistake-tagged
- [ ] Every numeric key from `check-answers.mjs`
- [ ] `validate.mjs --course` prints OK
- [ ] From a Math Academy brief: `originality.mjs` prints OK, and the tree was planned from our
      outline (not the source's order or prerequisites)
- [ ] Saved under `dojo/<course>/`, uploaded, and draft URL reported
