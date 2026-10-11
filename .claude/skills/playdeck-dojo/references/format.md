# Dojo content format

A course is stored as **one Markdown source per topic** (`dojoTopicSources`).
Splitting by topic keeps every document well under Convex's 1 MB limit and lets
the admin edit and diff one topic at a time. Course-level metadata (title,
slug, description, public flag, settings) is edited in Studio forms, not in
Markdown.

The body reuses the **TakeAway block format** unchanged: blocks are separated by
`---` lines, and each block is a content card, MCQ, input or reveal block as
documented at the top of `features/takeaway/parse-lesson-blocks.ts`. Dojo adds
three things:

1. YAML front matter: topic metadata and the KP list.
2. `# Lesson: <kind>` and `# Practice` section headings.
3. A **meta line** as the first line of each block: `:: key=value key=value`.

The Dojo parser (`features/dojo/content/parse-topic.ts`, shared by client and
Convex) splits sections, strips and parses meta lines, then hands each block body
to the existing TakeAway segment parser. Errors carry line numbers.

**On disk the skill keeps a topic as a directory**: `<topic>/lesson.md` (front
matter and the lessons) and `<topic>/practice/<kp>.md` (one KP's items, no heading).
`dojo.mjs check` and `upload` join them, in the front matter's KP order, into the one
source below. The `# Practice` heading is added by the join.

## 1. Topic file (as joined)

```markdown
---
topic: binomial
title: The Binomial Distribution
order: 7
kps:
  - key: binom-point
    title: Probability at a point
    prerequisites: [combinations/comb-formula]
  - key: binom-upper
    title: Probability over an unbounded interval
    prerequisites: [binom-point]
  - key: binom-interval
    title: Probability over a bounded interval
    prerequisites: [binom-point]
  - key: binom-complement
    title: Using the complement
    prerequisites: [binom-upper]
---

# Lesson: full
:: id=binom-L1 minutes=12

## What is a binomial random variable?
:: role=tutorial
…TakeAway content block…

---

## Example: probability at a point
:: role=example kp=binom-point
…worked example…

---

:: role=check kp=binom-point
? Given $X \sim B(4, 0.2)$, compute $P(X = 3)$.

**Answer:** 0.0256
**Tolerance:** 0.00005

**Solution:**
**Step:** …

---

# Lesson: recap
:: id=binom-R1 minutes=4
…

---

# Lesson: alternative
:: id=binom-A1 minutes=10
…

---

# Practice

:: id=bp-001 kp=binom-point d=1
? Given $X \sim B(3, 0.5)$, compute $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Write the pmf …
**Step:** Substitute …

---

:: id=bc-014 kp=binom-complement d=3
? Let $X \sim B(10, 0.3)$. Which statements are true?

I. $P(X \ge 2) = 1 - P(X \le 1)$.

II. $P(X = 0) = 0.3^{10}$.

III. $P(X \ge 2) > 0.8$.

1. I only
2. I and III only
3. II only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I: …its method, work and verdict…
**Step:** Statement II: …
**Step:** Statement III: …with the key equation on its own line:

$$P(X \ge 2) = 1 - (0.7^{10} + 10 \cdot 0.3 \cdot 0.7^{9}) \approx 0.8507$$
**Step:** …combine the verdicts into the answer.

```

### Extension sources (forks)

A fork can add items and recap/alternative lessons to a parent topic with an
**extension source**: front matter `extends: <parentTopicKey>`,
no `kps`, no full lesson, and every `kp=` naming a KP of that parent topic. Ids share the
parent's namespace. See [forks.md §2](forks.md).

## 2. Keys and ids

- **Topic key** (`topic:`): unique within the course, `[a-z0-9-]+`.
- **KP key**: unique within the course. A prerequisite may be written as a bare
  key (same course) or as `topicKey/kpKey` for clarity. Both resolve to the same
  KP, and the parser rejects unknown keys.
- **Lesson id** and **item id**: unique within the course, and **stable forever**.
  Attempts and progress reference them. Renaming an id means retiring the
  old one and creating a new one. Publish shows this to the admin as
  "retire X / add Y".

## 3. Lessons

- One topic may have at most one `full` lesson, any number of `recap` lessons
  (the first one is used), and any number of `alternative` lessons.
- Lesson meta: `id` (required), `minutes` (required integer, the estimate), and
  optional `title="…"` (defaults to the topic title).
- Block meta inside a lesson:
  - `role=tutorial`: general explanation, no `kp`.
  - `role=example kp=<kp>`: worked example for one KP.
  - `role=check kp=<kp>`: a self-check (mcq, input or reveal). Graded **in the
    browser only**. It never produces an attempt.
- Validation: every KP in the topic must have at least one `example` block in the
  `full` lesson. A block with no meta line defaults to `role=tutorial`.
- Check blocks may carry `id=` so that **exposure** can be recorded. Checks
  without ids are not tracked. Practice items must never be reused as lesson
  checks: the pools are separate by design.

### Figures

Any block (tutorial, example, check, practice prompt, explanation or step) may
show a graph with a Markdown image:

```markdown
![Stem plot of f(t): value 1/3 at t = 1, 2 and 4, zero elsewhere](https://<deployment>.convex.site/dojo/figures/2e5de1cc85f14371.svg)
```

- Figures are SVGs drawn with the skill's figure kit
  (`.claude/skills/playdeck-dojo/figures/playdeck_fig.py`) and uploaded with
  `dojo.mjs figure`, which stores them in Convex (`dojoFigures`) and serves them
  at `<site>/dojo/figures/<hash>.svg`. The URL is content addressed, so a
  published lesson's figure never changes; a redraw is a new URL.
- Alt text is required: say what the graph shows, not "figure".
- Upload to the same deployment as the topic (prod figures for prod drafts).

## 4. Practice items

Meta: `id`, `kp`, `d` (difficulty 1–5), and optional `status=paused`.

Allowed formats:

- **input** (TakeAway input block): preferred. No guessing floor. Supports
  `**Tolerance:**`, multiple inputs and matrices, exactly as TakeAway does.
- **mcq** (TakeAway MCQ block, exactly 5 options). No `{mistake=…}` tags and no
  `mistakes:` front matter: a wrong pick is simply wrong, and the Solution teaches.
- **reveal** blocks are **not allowed** in `# Practice`, because they can't be graded.

Every item (and every lesson check) ends with **`**Solution:**`** followed by `**Step:**`
lines: the one worked walkthrough, shown after every answer (right, wrong or "Don't know").
The Dojo parser cuts it off before handing the block to the TakeAway parser.

- **No `**Explain:**`.** The parser still accepts one on older content (it is shown only
  when an item has no Solution), but the skill never writes it, and the validator fails on it.
- A step is a short instructional paragraph, not a bare formula. It may span several lines
  and contain display math. See `instruction.md`.

Difficulty mapping (engine.md §1): `d=1..5 → b = −2, −1, 0, 1, 2`.

There are no templates or generated items (decided 2026-10-10). Every item is a
concrete block. To grow a pool, the `playdeck-dojo` skill writes 1–2 seed items per
difficulty band and then variants of them (new numbers, contexts and forms), computing
each key with its `check-answers` script (authoring-skill.md).

## 5. Layout: let it breathe

A single newline renders as a line break and a blank line starts a new paragraph. Use both,
because a wall of text with inline fractions is hard to read on a phone.

- **Prompts:** each statement (`I.`, `II.`, `III.`), each series and each given goes on
  **its own line, with a blank line between them**. Never write `I. … II. … III.` on one line.
- **Steps:** one move per step. A fraction or key equation that the reasoning turns on
  goes on its own line as `$$…$$`, not as an inline `\frac` in the middle of a sentence.
- The validator fails on statements that share a line.
