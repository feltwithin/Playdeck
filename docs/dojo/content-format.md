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

## 1. Topic file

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
mistakes:
  no-complement: "You computed $P(X<k)$ but did not subtract it from 1."
  swapped-p: "Check which outcome is the success: you used $1-p$ instead of $p$."
  off-by-one: "Watch the endpoint: $>$ and $\\ge$ include different terms."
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
? Given $X \sim B(10, 0.3)$, what is $P(X \ge 2)$?

1. $0.1493$ {mistake=no-complement}
2. $0.8507$
3. $0.9718$ {mistake=swapped-p}
4. $0.6172$ {mistake=off-by-one}
5. $0.2335$

**Correct:** 2

**Solution:**
**Step:** …

```

### Extension sources (forks)

A fork can add items and recap/alternative lessons to a parent topic with an
**extension source**: front matter `extends: <parentTopicKey>` (and optional `mistakes`),
no `kps`, no full lesson, and every `kp=` naming a KP of that parent topic. Ids share the
parent's namespace. See [forks.md §2](forks.md).

## 2. Keys and ids

- **Topic key** (`topic:`): unique within the course, `[a-z0-9-]+`.
- **KP key**: unique within the course. A prerequisite may be written as a bare
  key (same course) or as `topicKey/kpKey` for clarity. Both resolve to the same
  KP, and the parser rejects unknown keys.
- **`from:`** (optional, per KP): bare keys of published KPs this one was split
  from. Replay reads their logs as part of this KP's, and publish replays every
  student with progress on them, so progress carries over to each new KP. Publish
  refuses a key the course never published. Drafts uploaded with one `group`
  are accepted together in one publish, so a split never leaves a KP or item id
  in two topics.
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
  - `role=tutorial`: explanation. `kp=<kp>` is optional: tagged, it is served in
    that KP's slice; untagged, it is general and shows on the lesson's first slice only.
  - `role=example kp=<kp>`: worked example for one KP. In the `full` lesson give
    each one an `id=` (same id namespace as everything else), so practice items
    can point at its section with `section=` (§4).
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

Meta: `id`, `kp`, `d` (difficulty 1–5), and optional `status=paused` and `section=<example id>`.

`section=` names the worked example in the topic's `full` lesson that this item practises
(it must be an example of the same KP). When a miss on the item leads to a lesson,
the lesson opens on that example's **section**: all the KP's teaching since the previous
example's checks (tutorials, and any check between them), the example and its own checks.
The student can take the whole lesson from there. Without `section=`, or when the section
is gone, the lesson opens on the KP's slice as before (engine.md §7).

Allowed formats:

- **input** (TakeAway input block): preferred. No guessing floor. Supports
  `**Tolerance:**`, multiple inputs and matrices, exactly as TakeAway does.
  - **Fill in the formula**: a `**Template:**` line in place of the `**Answer:**`/`**Input:**`
    lines. It's LaTeX with each blank written `\blank{key}` (alternates `\blank{a|b}`), e.g.
    `**Template:** $P(X=2)=\dfrac{\binom{\blank{5}}{\blank{2}}\binom{\blank{15}}{\blank{1}}}{\binom{\blank{20}}{\blank{3}}}$`.
    At most 12 blanks, no matrices, no `**Order:**`. Each blank is graded in place.
  - **Shade a Venn diagram**: `**Venn:** A, B` (or `A, B, C`) and one `**Answer:**` set expression
    such as `A \cap B'`. The student taps regions; graded on exactly the shaded set.
  - **Fill in a tree**: a `**Tree:**` block of `- branch label => node label` lines, indented two
    spaces per level, with `\blank{answer}` in the labels. Graded in place like a template.
    Label the root after the marker (`**Tree:** \text{Unit}`); without one the root is a dot.
    Try every type at `/studio/dojo/preview`.
- **mcq** (TakeAway MCQ block, exactly 5 options). Options may end with
  `{mistake=<tag>}`, where the tag must exist in the front-matter `mistakes:` map.
  Choosing that option logs the tag on the attempt and shows its message.
- **reveal** blocks are **not allowed** in `# Practice`, because they can't be graded.

Additional item sections, both parsed by the Dojo parser before the block is handed to
the TakeAway parser:

- `**Solution:**` followed by `**Step:**` lines: the full worked solution, and the
  only walkthrough. It is shown after every answer (right, wrong or "Don't know") and in
  the "lesson didn't help" path (engine.md §7). It must be the last section.
- `**Explain:**`: retired (2026-10-11). An item needs a Solution or an Explain. Older
  content with an Explain still parses, and its Explain shows only when the item has no
  Solution. When a block has no Explain, the parser stands one in for the TakeAway parser
  and stores an empty `explanation`.
- Lesson checks take a `**Solution:**` too. The parser renders its steps as the block's
  explanation (`**1.** …`), so the lesson player shows them unchanged.

In the repo, the authoring skill keeps each topic as `<topic>/lesson.md` plus one
`<topic>/practice/<kp>.md` per KP, and joins them into this single source on upload
(`.claude/skills/playdeck-dojo/scripts/topic-files.mjs`).

Difficulty mapping (engine.md §1): `d=1..5 → b = −2, −1, 0, 1, 2`.

There are no templates or generated items (decided 2026-10-10). Every item is a
concrete block. To grow a pool, the `playdeck-dojo` skill writes 1–2 seed items per
difficulty band and then variants of them (new numbers, contexts and forms), computing
each key with its `check-answers` script (authoring-skill.md).

Publish validation warnings (non-blocking): a KP with fewer than 15 active
items, a KP with no item at d ≤ 2, or a KP with no item at d ≥ 4.

## 5. Course settings (Studio form, stored on `dojoCourses.settings`)

| Setting | Default | Teacher-overridable |
|---|---|---|
| `targetSuccess` | 0.70 | yes (0.6–0.85) |
| `postLessonTargetSuccess` | 0.80 | no |
| `postLessonEasyCount` | 3 | no |
| `passProbability` | 0.80 | no |
| `passMinAttempts` | 5 | no |
| `triggerC.minAttempts` | 3 | no |
| `triggerC.pBelow` | 0.70 | no |
| `recallThreshold` (prereq R cutoff) | 0.70 | no |
| `fsrsRequestRetention` | 0.90 | yes (0.80–0.95) |
| `lessonRepeatWindowDays` | 7 | no |
| `reportAutoPauseCount` | 3 | no |

Settings that teachers can't override can only be changed by the admin, and only after
running the simulation (studio.md §2.7).

For 95%+ recall at review, raise `passProbability` to 0.85, not `fsrsRequestRetention`.
The defaults already give about 95% in the course simulation. A higher retention mostly adds
reviews, while a deeper pass keeps more students above the bar (spikes/simulation.md,
"Retention, measured the Anki way").
