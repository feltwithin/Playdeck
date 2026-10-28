---
name: playdeck-dojo
description: Turn a lesson and a few sample exercises into PlayDeck Dojo content — rewrites the lesson in new words with the same flow, writes a large pool of derivative practice items (difficulty-spread, fully explained, keys computed with Compute Engine), redraws any graphs (pasted TikZ, images) as minimal PlayDeck-style SVG figures hosted on Convex, wires the knowledge points into the target course's prerequisite graph, validates against the app's real Dojo parser and compiler, and uploads the topic as a draft to PROD for review in Studio → Drafts. Can pull its own source lessons from the user's Math Academy account (by topic id, URL or name) so the user only has to name them. Use when the user gives lesson content, sample exercises or a Math Academy lesson/topic for Dojo, asks for a Dojo topic, practice pool or derivative exercises, wants to "dojo-ify" a TakeAway, or wants a graph/figure for a Dojo lesson. Also covers conceptual courses (Networking / Kurose & Ross): lessons from lecture transcripts, cited K&R Knowledge Check questions, high-quality single- and multi-select conceptual MCQs, and exercises brainstormed for approval.
---

# PlayDeck Dojo topics

The user (the Dojo admin) gives you **lesson content** and **sample exercises**. You produce **one
topic**: a reworded lesson with the same flow, a recap, and **20–25 derivative practice items
per knowledge point (KP)** (see "Pool size and question types" below), fitted into an existing course's skill tree. You upload it as a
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

## Writing style: consult the explain skill

Before writing any lesson text, worked example or Solution, **consult the `explain` skill** (when
one is installed) and let it set the writing style: plain words, one idea per sentence, the
reason for each move, nothing the student has to decode. Clear and readable beats compact.
`references/instruction.md` still sets the structure of a Solution; the explain skill sets how
each sentence reads.

## Size: one topic = one Math Academy lesson

**A topic is one MA lesson**: its 3–4 worked examples, about 15–20 minutes, usually **one KP**
(two only when the MA lesson teaches two separate methods). Never bundle several MA lessons into
one topic or one KP: a student who misses a question is sent to a lesson, and it must be short.
Five MA lessons make five topics, linked by prerequisites. Set `minutes` honestly: about 4 per
worked example with its checks.

**Every practice item names its section.** Give each worked example of the full lesson an
`id=<kp>-sec<n>`, and each item `section=<that id>`: the example whose ask it repeats. MA
sample questions sit under a worked example in the brief, so `brief/qN` tells you which
(`links.json` records it). A wrong answer then opens that section (all the teaching since the
previous example's checks, the example and its checks), with the whole lesson one tap away.
So put the teaching an example needs **after** the previous example's checks, never before them.

## Pool size and question types

**A course may set a smaller pool.** If `dojo/<course>/dojo.json` has `"pool": { "items", "easy", "hard" }`, that
floor replaces the numbers below (`dojo.mjs check` enforces it), and the course's `PLAN.md` says what to write.
Linear Algebra uses 10 / 2 / 2: teacher items first, one item per MA ask, variants only to reach the floor.

**Pool per KP: 20–25 active items**, in roughly this spread: **~9 at d1–2, ~9 at d3, ~6 at d4–5**.
The validator's hard floor is still ≥ 15, ≥ 3 easy, ≥ 3 hard, but that is a minimum, not the
target. Extra items are new variants of MA's asks (new numbers, contexts, forms), never new kinds
of question.

**Question types, in order of priority** (the bulk of every pool should look like Math Academy's):

1. **Typed answers and MCQs are the core.** Together they should be about **85–90% of every pool**.
   Use a typed input when the answer is a value, and a 5-option MCQ for verdicts, "which statements
   are true" and "which description fits", as MA does. Keep the MCQ share close to MA's own mix for
   that lesson, but never turn a value ask into an MCQ (`ma-fidelity.md`: fidelity fails it).
2. **Fill in the blanks** (`**Template:**`) are next: use them to set up a formula where seeing the
   structure is the skill (a ratio of binomials, a Bayes numerator). A handful per KP, not a section.
3. **Widgets** (box plot, plot grid, Venn, tree) are rare: use one **only when it is clearly the best
   way to learn that skill**, i.e. when acting on the object teaches more than a number or a choice
   would. Typically 0–3 per KP, and none if typing or an MCQ does the job. "It's fun" is not a reason.

## Conceptual courses (Networking): MCQs first

Some courses teach ideas, not methods: **Networking** (Kurose & Ross, 9th ed.) is the first. The
rest of this skill still applies (directory layout, sections, Solutions, check, upload), with these changes:

- **Sources.** The user's **lecture transcripts** (`dojo/<course>/.sources/transcript-<ch>.<sec>.md`)
  replace the MA brief, and the official **Knowledge Checks** replace MA's sample questions:
  `https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/problem.php?c=<ch>&s=<sec>`, saved as
  `.sources/kc-<ch>.<sec>.md` (question text, options, the right answer(s), our own Solution notes).
  There is no MA fidelity check. The lesson follows the transcript's flow in our own words.
- **One topic = one K&R section** (one Knowledge Check page), 1–2 KPs. Each worked example is a traced
  scenario (what happens, step by step, when a packet meets a full queue), with its two checks.
- **The pool is conceptual MCQs**, single-answer and multi-select (`format.md` §4), 20–25 per KP:
  1. **Every Knowledge Check question for the section comes first**, cited at the start of the prompt:
     `? **From K&R Knowledge Check §1.3 Q5.** …`. Keep the ask and the stem (minus "check all that apply").
     Adapt the form: a multi-select stays multi-select; anything with fewer than 5 options gets
     misconception options added to reach 5; a matching item becomes one MCQ per row; a numeric
     fill-in becomes a typed item, any other fill-in an MCQ. The KC site has no explanations, so every
     KC item gets a full Solution like any other.
  2. **Then our own MCQs**: about 30% "what is" (a definition applied to a concrete case, never bare
     recall), 30% predict what happens, 20% diagnose the cause from symptoms, 20% compare or choose a
     design and say why. Use multi-select where "which of these are true" is the real ask.
- **What makes a good conceptual MCQ:**
  - Every wrong option is a **real misconception** a student holds, e.g. propagation delay grows with
    packet size, or a router stores the whole path. Never filler or a joke.
  - Options are parallel and similar in length; the right one isn't the longest or the most hedged.
  - Settings are concrete and varied (campus Wi-Fi, a home router, a video call, a data centre).
  - No "all/none of the above", no trick negations, exactly one defensible answer (or answer set).
  - Difficulty: d1–2 recognise the idea in a plain case; d3 apply it to one scenario; d4–5 combine
    two ideas or overturn a common assumption.
  - The Solution states the idea, applies it to the scenario, then says **why each tempting wrong
    option fails**, one line per statement.
- **Exercises only after approval.** Don't write typed or template exercises (delays, RTT counts,
  throughput, subnetting) by default. Brainstorm them in `dojo/<course>/<topic-key>/EXERCISES.md`:
  one line per candidate (the ask, typed or template, why it helps), and **stop for the user's
  approval**. Write only the ones they approve, keeping to the grader's limits (numbers and single letters).

## Widgets: brainstorm first, then use them where they teach best

The ready-made exercise types are in `features/dojo/exercise-types/index.ts` (previewed at
`/studio/dojo/preview`). They include interactive widgets, such as **Build a box plot** (drag the
whiskers, quartiles, median, fences and outliers onto a number line; the author sets the scale per
question, see `format.md`), **Shade a Venn diagram** (tap the regions of a set expression) and
**Fill in a tree** (blanks in the branch and node labels of a probability tree).

- **Brainstorm with the user before writing any other content.** If the topic suggests a widget
  that doesn't exist yet (ordering steps, sorting cases, reading or placing values on a graph,
  dragging parts of a diagram), describe the idea in the KP plan (step 2) and **stop for the user's
  input**. Don't write lessons or items until they've answered. Build a new widget only once they
  agree, and never write items in a type that doesn't exist yet.
- **Where a widget exists, use it only where it is the BEST way to learn** (see "Pool size and
  question types"): choose the asks where acting on the object teaches more than typing a number
  (for the box plot: building the plot from data or from a summary, placing fences and outliers).
  Typed answers and MCQs stay the core of the pool.
- Lesson checks may use a widget too, in the same spots where a practice item would.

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
# a course's topics, one `id  name` line each, filtered to a unit or module
(cd "$MA" && python3 ma.py course 106 --module "convergence tests")
# MA's prerequisites (and, with --reverse, what builds on a topic), one line per topic
(cd "$MA" && python3 ma.py prereqs "The Ratio Test" --course 106 --depth 2)
# what our course leaves out: MA prerequisites and same-module topics we don't cover
(cd "$MA" && python3 ma.py coverage "$PWD/dojo/<course>/.sources/")
```

**Save tokens when reading a brief.** A brief is 5–16k chars. Don't read the whole file just to
pick what you need:
- `brief <id> --toc` prints titles, the question mix and section sizes (~300 chars).
- `--only examples,questions` (any of `tutorials`, `examples`, `questions`) prints just those.
- `--no-figures` drops the TikZ sources unless you are redrawing a figure.

Read the full saved file only when you are writing the lesson from it. `--out <dir>/` skips a
brief that's already saved and prints `(cached)`. Catalog, course, graph and lesson reads are cached
in `~/.ma-cache`, so repeat commands are instant. Add `--refresh` to re-fetch.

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
- The brief leaves out MA's prerequisites; `prereqs` and `coverage` show them. We design the
  tree ourselves (step 2), **then check it against MA's**. MA's graph catches dependencies we'd
  miss. It's a checklist, not a tree to copy.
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

**Design the tree from our course, then check it against MA's.** Read our outline first, then the
brief (`references/originality.md` §3 has the criteria). Don't copy the source's topic boundaries,
order or prerequisite links. Where our tree can be better, make it better: split a KP that hides
two methods, merge two that always travel together, link to a prerequisite in another topic that
the source never mentions, drop an edge that is only transitive. Then run `ma.py prereqs` on the
lessons that feed the topic, and `ma.py coverage` on the course's `.sources/`. Add each MA
prerequisite the tree is missing, or put one clause in the plan saying why we don't need it.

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
- `# Lesson: full`: **teach and practise in alternation, one KP at a time**, as Math Academy does.
  A student only absorbs what they have tried, so text never runs on without a question. For each
  KP, in order:
  1. its explanation as `role=tutorial kp=…` (tag **every** tutorial with the KP it teaches; the
     student sees a KP's tutorials only in that KP's slice, so an untagged tutorial is shown once,
     on the first slice, in front of every KP, and must be a short general intro of a few lines);
  2. at least one `role=example kp=… id=<kp>-sec<n>` block (worked example first; the id is what
     items name with `section=`);
  3. then the example's checks, as below.
  - **Every worked example is followed by 1–3 `role=check kp=… id=…` blocks** (two is the norm),
    in the same form as the example, typed answers or MCQs. A check ends with a `**Solution:**` of
    one or more `**Step:**` lines, like a practice item, and no Explain.
  - **Never two text blocks in a row without a check between them** once they add up to more than
    about 300 words: tutorial then tutorial, example then example, or example then tutorial. Split a
    long explanation into two tutorials and put a one-question check between them that tests the
    first half (a number to compute or a choice to make, not recall of a definition).
  - **Do not end a KP, or the lesson, on a text block.** The last block of every KP is a check.
  - A short intro tutorial that teaches nothing testable (a "why we count" paragraph) may sit
    directly in front of the KP's first real tutorial or example, and needs no check of its own.
- **Be instructional, not concise.** Worked examples and every solution are narrated like a
  tutor at a whiteboard: say what is being asked, name the method and the cue that calls for
  it, show each move and say *why*, then interpret and check. Read `references/instruction.md`.
- `# Lesson: recap`: per KP, a short method summary plus one fresh example. Tag each summary with
  `kp=…` like the full lesson's tutorials. A recap is deliberately short, so it needs no checks of
  its own; the practice that follows it is the retrieval.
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
   link each item to its sample in `links.json`, and give it `section=` naming the worked example that
   sample sits under. Never invent a kind of question the source
   doesn't ask ("smallest integer $p$ such that…", "how many integers $k$…").
3. Write **variants** of each ask (new numbers, functions and settings) until there are **20–25
   active items per KP**, about 9 at d ≤ 2, 9 at d3 and 6 at d ≥ 4 (hard floor: ≥ 15 items,
   ≥ 3 at d ≤ 2, ≥ 3 at d ≥ 4).
4. **Type, don't choose.** When the sample's answer is a value (a sum, a limit, a term, a
   boundary), write an `input` item even though MA used MC: options prime the student. Keep a
   5-option MCQ for verdicts, "which of I/II/III" and "which statements are true", with MA's
   option structure and our own statements. Typed + MCQ should be about 85–90% of the pool, with
   fill-in-the-blank templates next and widgets only where clearly best. Each statement and each
   given goes on its own line (`format.md` §5).
   **Pick the question type.** The ready-made types (MCQ, typed answer, several labelled
   inputs, matrix, fill in the formula) are listed with a sample each in
   `features/dojo/exercise-types/index.ts` and previewed at `/studio/dojo/preview`. Always use
   one of them when it fits. If none tests the content well (e.g. reading a value off a plot,
   ordering steps, sorting cases into classes), you may **propose** a new type, even an
   interactive widget, in the KP plan. Propose it only when it is intuitive for the student,
   is plainly the most direct way to test that skill, and is not overengineered (a small parser
   case, renderer and grader). Don't build it until the user agrees, and never write items in
   a type that doesn't exist yet.
5. Every item ends with a full `**Solution:**` of `**Step:**` lines, at every difficulty, and
   **no `**Explain:**`**. Model it on MA's worked solution for that kind of problem and make it
   fuller (`instruction.md`). The student sees it after every answer, so it must teach the
   student who got it wrong and still read well for the one who got it right. A solution
   teaches: read the problem and **restate the theory first** (the formula in general form as
   display math with each symbol named, or a test's conditions and conclusions, or the rule),
   set up, work in small moves with the reason for each, interpret, and check. Put key equations as `$$…$$` on their own lines. A bare derivation is wrong even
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

## Focus groups (chapters, lectures)

Students pick what to practise in **Change focus**: Auto or one *focus group*, never a single
topic. The groups are the course author's: textbook chapters or class lectures, as the user lists
them. Write them to `dojo/<course-slug>/focus-groups.json` (the archive), in display order, each
naming its topics by key:

```json
[
  { "title": "Chapter 4: Continuous random variables", "topics": ["continuous-uniform", "continuous-expected-value"] },
  { "title": "Lecture 5", "topics": ["standard-normal"] }
]
```

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs focus <course-slug>                       # show
node .claude/skills/playdeck-dojo/scripts/dojo.mjs focus <course-slug> --set dojo/<course-slug>/focus-groups.json [--enable]
```

`--set` replaces the whole list. A group keeps its key, and so students' saved choices survive,
when its title is unchanged (or the file gives its `"key"`). Topics in drafts can be listed before
they're published. A topic may sit in several groups. Groups stay off for students until
`--enable` (or the Studio switch). Ask before enabling them on prod.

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

## Splitting a published topic

A long topic becomes several short ones (one MA lesson each). Students keep their progress:

- **Reuse the old topic key** for the first new topic, so no topic is left behind. (A published topic
  can't be deleted; the key just gets a new title and content.)
- **Keep a KP's key** when the KP survives whole: its row, and every student's progress, stay.
- **A new KP that takes over part of an old one names it in `from:`**, as bare KP keys:
  ```yaml
    - key: binomial-cdf-tables
      title: Binomial probabilities from CDF tables
      prerequisites: [binomial-pmf]
      from: [binomial-cumulative]
  ```
  Replay then reads the old KP's answers as this KP's own, and publish replays every student who
  had progress on it. Several new KPs may name the same old KP. Never drop a `from:` once
  published; it is what keeps that progress.
- **Move items by keeping their ids** (attempts and stats stay with the row). New items get new ids.
- Update every other topic whose prerequisites name a KP that moved or was renamed.

Check and upload the whole split together, as one group. Studio accepts the group in one publish,
so moved ids and KPs never sit in two topics at once:

```bash
node .claude/skills/playdeck-dojo/scripts/dojo.mjs check dojo/<course>/<old-key> dojo/<course>/<new-1> … --course <course>
node .claude/skills/playdeck-dojo/scripts/dojo.mjs upload dojo/<course>/<old-key> dojo/<course>/<new-1> … \
  --course <course> --group split-<old-key> --notes "…"
```

Include the topics whose prerequisites you updated in the same group.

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
- [ ] Every Solution, example and check opens by restating its formula, test conditions or rule
      in general form before substituting any number
- [ ] Statements and givens on their own lines; key equations as display math
- [ ] One topic = one MA lesson (3–4 examples, ~15–20 min, honest `minutes`); every example has
      an `id=`, every item a `section=`
- [ ] 20–25 items per KP (~9 at d1–2, ~9 at d3, ~6 at d4–5; floor ≥ 15, ≥ 3 easy, ≥ 3 hard);
      typed + MCQ ≈ 85–90%, templates a few, widgets only where clearly best; no mistake tags
- [ ] Every numeric key from `check-answers.mjs`
- [ ] `dojo.mjs check --course` prints OK for every check
- [ ] From a Math Academy brief: briefs in `.sources/`, manifest updated, `links.json` written;
      every item repeats an MA ask, ≥ 70% typed; the tree was planned from our outline (not the
      source's order or prerequisites)
- [ ] Conceptual course: every Knowledge Check question for the section is in, cited
      `**From K&R Knowledge Check §c.s Qn.**`; distractors are real misconceptions; exercises
      only from an approved `EXERCISES.md`
- [ ] Saved under `dojo/<course>/<topic-key>/`, uploaded, and draft URL reported
