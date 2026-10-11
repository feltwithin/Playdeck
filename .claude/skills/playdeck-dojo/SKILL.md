---
name: playdeck-dojo
description: Turn a lesson and a few sample exercises into PlayDeck Dojo content — rewrites the lesson in new words with the same flow, writes a large pool of derivative practice items (difficulty-spread, fully explained, keys computed with Compute Engine), redraws any graphs (pasted TikZ, images) as minimal PlayDeck-style SVG figures hosted on Convex, wires the knowledge points into the target course's prerequisite graph, validates against the app's real Dojo parser and compiler, and uploads the topic as a draft to PROD for review in Studio → Drafts. Can pull its own source lessons from the user's Math Academy account (by topic id, URL or name) so the user only has to name them. Use when the user gives lesson content, sample exercises or a Math Academy lesson/topic for Dojo, asks for a Dojo topic, practice pool or derivative exercises, wants to "dojo-ify" a TakeAway, or wants a graph/figure for a Dojo lesson.
---

# PlayDeck Dojo topics

The user (the Dojo admin) gives you **lesson content** and **sample exercises**. You produce **one
topic**: a reworded lesson with the same flow, a recap, and **≥ 15 derivative practice items
per knowledge point (KP)**, fitted into an existing course's skill tree. You upload it as a
**draft on prod**. Nothing goes live until the admin accepts the draft in Studio, which publishes it.

A topic is a **directory of small files**, so you never read or write one huge file:

```
dojo/<course>/<topic-key>/
  lesson.md               front matter (kps) + # Lesson: full + # Lesson: recap
  practice/<kp-key>.md    that KP's practice items only, separated by ---
```

`dojo.mjs check` and `upload` take the directory and join it into the one Markdown source the
app stores. Check errors name the file and line (`practice/ratio-test.md:42`). Open only that
file.

- **Fidelity to the Math Academy lesson (same content and asks, better form, linked):
  `references/ma-fidelity.md`**
- Sources, originality and tree design: `references/originality.md`
- **How to teach in solutions and explanations: `references/instruction.md`**
- Syntax and layout: `references/format.md` · Difficulty rubric: `references/difficulty.md`
- All commands run from the repo root. They target **prod** unless you add `--dev`.

## Token budget: spend it on the content

Most of the work is **reading the MA source and writing the lesson and items**. Everything else
should be cheap.

- **The model is the MA material you fetched**, not anything in this skill. Its tutorials, worked
  examples and worked solutions set the depth and the walkthrough. Match or exceed them in your
  own words.
- Read each reference above **once**. Don't read app code, other topics' files or old drafts
  unless a check error points there. The outline is enough context for the tree.
- One `Write` for `lesson.md`, then one `Write` per `practice/<kp>.md`. Fix check errors with
  targeted `Edit`s in the file the error names. Don't re-read what you just wrote, and never
  read the whole topic to fix one item.
- Run **one** check command (`dojo.mjs check`, step 6) and fix only what it prints.
- In chat: the KP plan (step 2) and the final report (step 7). No narration, no pasting content.
- **Never save tokens on teaching.** Every Solution and worked example walks the student
  through the problem so they understand it (`instruction.md`). The savings come from cutting
  overhead, never from the explanations.
- **No `**Explain:**`.** The `**Solution:**` is the one walkthrough. The student sees it after
  every answer, right or wrong. The validator rejects an Explain.
- No mistake tags and no `mistakes:` map. A wrong answer is simply wrong, and the Solution teaches.

## Generator mode (Freebuff and other non-Claude agents)

Topics are usually written by a cheaper generator agent and reviewed by Claude. If you are that
generator (anything other than Claude Code):

- Do steps 1–6 as written, including the KP plan confirmation (step 2). Stop when `dojo.mjs check`
  prints OK for every check, then report the file path and item counts.
- **Never run `upload` or `figure`.** Don't draw figures. Where a figure belongs, leave
  `<!-- FIGURE: what it shows, with the key points and labels from the source -->`.
- Teaching quality is what the review judges. Write every Solution in full; the reviewer
  rewrites thin ones, which defeats the point of generating.

## Review a generated topic (Claude)

When asked to review a topic someone else generated, don't regenerate it. Read the references
once, then `lesson.md`, then **one `practice/<kp>.md` at a time** next to its brief in
`dojo/<course>/.sources/`.

1. Run `dojo.mjs check` (step 6). Fix any failures.
2. Read every lesson block and item and check:
   - the math in each Solution and worked example is right, and each key matches it;
   - each one walks the student through (`instruction.md`), not a bare derivation;
   - every MA ask is covered, no ask kind is invented, and ≥ 70% of items are typed (`ma-fidelity.md`).
3. Fix with targeted `Edit`s. Rewrite an item only when it is wrong or doesn't teach, never for style.
   If you change a numeric key, re-run `check-answers.mjs` for it.
4. Draw each `<!-- FIGURE: … -->` placeholder (Figures, step 3), then re-run the check.
5. Upload (step 7). Report the draft URL, item counts, and a short list of **what you fixed by kind**
   (e.g. "4 Solutions skipped the why", "1 wrong key"), so the generator instructions can be tightened.

## Getting the source yourself (Math Academy)

When the user names a Math Academy lesson (a topic id, a URL, or just its title), **fetch it
yourself**; don't ask them to paste it. The tool lives in `~/Projects/math academy` and uses the
user's own logged-in session (`~/.ma-session.json`).

```bash
MA="$HOME/Projects/math academy"
# a read-only source brief, fetched by its name (or an id or URL):
# tutorials, worked examples, sample questions, TikZ sources
(cd "$MA" && python3 ma.py brief "The Ratio Test" --course 106 --out "$PWD/dojo/<course>/.sources/")
# browse names when you don't know the exact one
(cd "$MA" && python3 ma.py find "ratio" --course 106)
```

- **Fetch by name.** A name matches exactly (any case), or as the only topic containing it. If
  several topics match, `brief` lists them (id, name, course) and stops. Pick one and re-run.
- Name search covers the user's **enrolled** MA courses unless you pass `--course <id>`. The
  course's MA id is `maCourse` in `.sources/manifest.json` (Calculus II is 106).
- Briefs are kept in **`dojo/<course>/.sources/<name-slug>-<id>.md`** (gitignored), e.g.
  `the-ratio-test-746.md`, with the name in the heading. Later sessions revise a topic from the same
  source, so check there before fetching again. Never copy a brief anywhere else (topic files,
  drafts, commits).
- Record which MA lessons feed which topic in `dojo/<course>/.sources/manifest.json`
  (`{"maCourse": 106, "topics": {"<topic-key>": [{"id": 746, "name": "The Ratio Test"}]}}`), and
  link the topic's examples and items in `<topic-key>.links.json` (`ma-fidelity.md` §1).
- Several lessons: pass several names or ids (`brief "The Ratio Test" "The Root Test" --out <dir>/`).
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

- From Math Academy: follow `ma-fidelity.md` §2. MA's tutorials in order, **one worked example
  per MA worked example** (same kind, method and outline), each linked in `links.json`.
- Keep the **sequence of ideas** and the block roles of the user's lesson unless our pedagogy is
  better served by another order (then say so in the plan). Change the wording, every example's
  numbers, contexts and notation choices. **Never copy sentences, examples, figures or answer
  choices**, including "lightly edited" ones: write from the idea, not from the text. The
  originality check in step 6 enforces this.
- Write it to **`dojo/<course>/<topic-key>/lesson.md`**: the front matter, then `# Lesson: full`
  and `# Lesson: recap`. Practice items go in their own files (step 4).
- `# Lesson: full`: tutorial blocks, then for each KP at least one `role=example kp=…` block
  (worked example first) and 1–3 `role=check kp=… id=…` blocks (same form as the example). A
  check ends with a `**Solution:**` of one or more `**Step:**` lines, like a practice item, and no
  Explain.
- **Be instructional, not concise.** Worked examples and every solution are narrated like a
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

For each KP, from the samples (MA's, or the user's pasted ones), write
**`dojo/<course>/<topic-key>/practice/<kp-key>.md`**: that KP's items only, separated by `---`,
with no front matter and no `# Practice` heading (the join adds it). Write one KP file, then move
on to the next.

1. Classify each sample by difficulty (`references/difficulty.md`).
2. **Every item repeats the ask of one sample** (`ma-fidelity.md` §3): the same givens, the same
   thing to find and the same method, in our own words with new numbers. Cover every sample;
   link each item to its sample in `links.json`. Never invent a kind of question the source
   doesn't ask ("smallest integer $p$ such that…", "how many integers $k$…").
3. Write **variants** of each ask (new numbers, functions and settings) until there are **≥ 15
   active items per KP** (aim for 18–24), with **≥ 3 at d ≤ 2** and **≥ 3 at d ≥ 4**.
4. **Type, don't choose.** When the sample's answer is a value (a sum, a limit, a term, a
   boundary), write an `input` item even though MA used MC: options prime the student. Keep a
   5-option MCQ only for verdicts, "which of I/II/III" and "which statements are true", with MA's
   option structure and our own statements. Aim for ≥ 70% typed. Each statement and each
   given goes on its own line (`format.md` §5).
5. Every item ends with a full `**Solution:**` of `**Step:**` lines, at every difficulty, and
   **no `**Explain:**`**. Model it on MA's worked solution for that kind of problem and make it
   fuller (`instruction.md`). The student sees it after every answer, so it must teach the
   student who got it wrong and still read well for the one who got it right. A solution
   teaches: read the problem, set up, work in small moves with the reason for each, interpret,
   and check. Put key equations as `$$…$$` on their own lines. A bare derivation is wrong even
   when the answer is right; the validator rejects it.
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

### 6. Check (one command)

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs check dojo/<course-slug>/<topic-key> --course <course-slug>
```

It runs every check and prints only the failures, each with its file and line
(`practice/<kp>.md:42`). **Fix until every line says `OK`.**

- **validate**: the real `parseTopic` and `compileCourse` with the course's other sources. It checks
  prerequisites, cycles, id clashes (drafts in review included), KaTeX, answer parsing, self-grading,
  the pool shape (≥ 15, ≥ 3 easy, ≥ 3 hard), the instructional floors and the layout (`format.md` §5).
- **originality** (when `.sources/manifest.json` lists MA briefs for the topic): warns on identical
  long math. Change the numbers behind every math warning. Prose is not compared mechanically.
- **fidelity** (same condition): fails on an unlinked item or example, an MA ask with nothing
  matching it, and an MCQ whose MA answer was a value.

Errors from other topics in the course (shown as `[other-topic]`) are not yours to fix. Mention
them in the report and move on.

### 7. Save and upload the draft

The topic directory `dojo/<course-slug>/<topic-key>/` is the source archive. Upload it:

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs upload dojo/<course-slug>/<topic-key> \
  --course <course-slug> --notes "MA <ids>: <one line: what it was written from>"
```

Uploading a topic that already has a draft in review replaces that draft (no duplicates). To revise
a specific draft, add `--draft <draftId>`; a committed or discarded draft goes back into review.
Report only these: the draft URL, the KP table with prerequisites, and item counts per KP and
difficulty.

Then the admin opens **Studio → Drafts**, edits if needed, checks the skill-tree panel, and presses
**Accept and publish**. That writes the topic source and publishes the course straight away.

**Drafts commit one at a time, in dependency order.** Studio checks a draft against the committed
topics only, so a prerequisite into another draft shows as "unknown" until that draft is committed.
A prerequisite may only point to an **earlier** topic (lower `order`). Never wire a KP to a later
topic, even in the same series: two drafts that need each other can never be committed. Put such a
KP in a topic after both. `check` errors on such a loop, warns on a forward prerequisite, and prints
the commit order as a `note`. Report that order with the draft URL.

## Adding to an existing topic

If the new material belongs in a topic the course already has, work in its directory under
`dojo/<course>/`. If it only exists in the outline, save its Markdown as `<topic-key>.md` and run
`dojo.mjs split dojo/<course>/<topic-key>.md` first. Then add the new KPs to `lesson.md`'s front
matter and add their lesson blocks. Put new items in a new `practice/<kp>.md`, or append them to
an existing one. Keep every existing id unchanged, and upload the whole directory. The draft then
*replaces* that topic's source on commit; Studio says so. Never edit or renumber existing items'
ids or answer keys. Answer-key changes on attempted items need a re-grade confirmation to accept.

A topic that is still one large `.md` file: run `dojo.mjs split <file> --drop-explain` first. Each
Explain becomes the Solution's steps where the block has no Solution, and is deleted where it has
one. The original file is removed only when every block survived the split.

## Dojo-ifying a TakeAway

Map its cards to tutorial and example blocks and its checks to lesson checks, infer KPs from the
examples, then **write new practice items** (TakeAway checks never become practice items).

## Output checklist

- [ ] Course outline read; KP plan and prerequisites confirmed by the user
- [ ] Lesson reworded with the same flow; every KP has an example; recap written
- [ ] Every source graph redrawn with the figure kit, previewed, uploaded, with alt text
- [ ] Topic written as `lesson.md` + one `practice/<kp>.md` per KP
- [ ] Every item (all d) and every lesson check has a Solution that walks the student through, and
      no Explain; examples narrated too
- [ ] Statements and givens on their own lines; key equations as display math
- [ ] ≥ 15 items per KP, ≥ 3 at d ≤ 2, ≥ 3 at d ≥ 4; no mistake tags
- [ ] Every numeric key from `check-answers.mjs`
- [ ] `dojo.mjs check --course` prints OK for every check
- [ ] From a Math Academy brief: briefs in `.sources/`, manifest updated, `links.json` written;
      every item repeats an MA ask, ≥ 70% typed; the tree was planned from our outline (not the
      source's order or prerequisites)
- [ ] Saved under `dojo/<course>/<topic-key>/`, uploaded, and draft URL reported
