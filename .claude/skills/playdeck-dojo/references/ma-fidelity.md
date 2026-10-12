# Fidelity to the Math Academy lesson

A Dojo topic built from Math Academy is **linked to its MA lessons** and teaches and asks the
same things. What MA teaches and asks is the specification. The wording, numbers and setting are
ours, and they should be **better** than MA: clearer stems, typed answers instead of choices,
fuller solutions.

| Keep from MA (content) | Make ours (form) |
|---|---|
| what each tutorial teaches, in MA's order | every sentence: reworded from the idea |
| one worked example per MA worked example: same kind of problem, method and solution outline | the numbers, functions and setting |
| for each practice item, the ask of one MA sample: what is given, what is found, which method | the stem's wording, the numbers, and the answer format (typed where possible) |
| the difficulty spread of MA's samples | our own computed distractors when an MCQ is unavoidable |

`originality.mjs` still applies to **everything**, question stems included. "Same ask" never
means "same sentence".

## 1. Sources and links (required)

- Briefs live in `dojo/<course>/.sources/<name-slug>-<id>.md`, named after the MA topic
  (gitignored; never committed, uploaded or pasted). `dojo/<course>/.sources/manifest.json` maps
  each topic key to the MA lessons it is built from, as `{ "id": …, "name": … }`. Add new ones
  there when you fetch.
- Every topic has a links file, `dojo/<course>/.sources/<topic-key>.links.json`:

  ```json
  {
    "ma": [747],
    "examples": ["747/ex1", "747/ex2", "747/ex3"],
    "items": { "alt-001": "747/q1", "alt-002": "747/q1", "alt-003": "747/q3" }
  }
  ```

  `examples` lists, in order, the MA worked example behind each `role=example` block of
  `# Lesson: full`. `items` maps every practice item to the MA sample whose ask it repeats.
  `exN` / `qN` count worked examples and sample questions in the brief, from 1, in file order.
  Content the course plan marks **ours** (no MA lesson; written from the course's slides or
  textbook) links to `"ours"`, in `examples` and in `items`. Its asks follow the course source.
  When one MA lesson is split across two topics, each topic's links file says which parts it
  takes with `"only": { "860": ["ex4", "q7", "q8"] }`. The other topic lists the rest, and every
  part must belong to exactly one of the two.
- Pass `--notes "MA <ids>: …"` on upload so the draft names its sources in Studio.
- `scripts/fidelity.mjs` checks the links (SKILL.md step 6).

## 2. Lessons

- Keep MA's **sequence of tutorials**, with the same facts, definitions and conditions.
  Re-teach each in our own words, and improve them where MA is thin: add the *why*, a
  picture, a warning about a common mistake.
- Write **one worked example per MA worked example**, of the same kind (MA's "Applying the
  alternating series test to an alternating p-series" becomes our own p-series-style example
  with a different exponent), solved by the same method with the same outline.
- KPs default to MA's worked-example groups (one KP per example, or merge examples that are
  one method). They are still wired into our tree (`originality.md` §3).
- Lesson checks follow the same rules as practice items (§3).

## 3. Practice items: same ask, better form

**Every item repeats the ask of one MA sample question** (recorded in `links.json`). Change the
numbers, the functions and the wording; keep what is given, what must be found and the method.
Cover **every** MA sample. The 30–40 items per KP (~15 at d1–2, ~15 at d3, ~10 at d4–5) come from
more variants of those asks, never from new kinds of question. Typed answers and MCQs make up
~85–90% of the pool, as in MA; fill-in templates and widgets are the exception (SKILL.md, "Pool
size and question types").

**Banned:** asks with no MA counterpart. This includes the contortions that come from forcing a
typed answer:
- "What is the smallest integer $p$ for which … converges?" (MA asks for the *set* of $p$)
- "For how many integers $k$ with $1 \le k \le 10$ …?"
- stems that chain two asks ("Find the limit. Then decide whether …")

**Answer format: typed wherever the answer is a value.** An MCQ shows the answer among the
options, which primes the student and lets them guess. Most MA samples are 5-choice MC, but their
choices are usually just numbers or expressions. Turn those into `input` items with the **same
ask**:

| MA sample | Ours |
|---|---|
| "Compute the sum of the first 6 terms of …" with 5 numeric choices | input: the sum |
| "What is the limit of the sequence …?" with 5 numeric choices | input: the limit |
| "… can be written in sigma notation as" with 5 sigma expressions | input: the closed form of the general term, or the sum's value if that is the ask |
| "Determine whether … converges or diverges. If it converges, find its limit." | input: the limit, **if** every variant converges; otherwise MCQ (below) |
| "For which values of $p$ does … converge?" (choices like $p > -\tfrac12$) | input: the boundary value, with the inequality's form stated neutrally ("The series converges exactly for the $p$ on one side of a number $c$. Find $c$.") or an MCQ when the strictness (> vs ≥) is the point |

Keep an **MCQ only** when the answer is not a value the grader can check:
- a verdict: converges / diverges / inconclusive, increasing / decreasing / neither;
- "Which of the following series converge? I, II, III" and "Which statements are true?";
- choosing a test or a comparison series.

These keep MA's option *structure* (I/II/III combinations, five verdicts), but the statements
and series are ours. `fidelity.mjs` fails an
MCQ whose MA sample had only numeric or expression choices. The typed share follows from MA's
asks: computation topics (sums, limits, sigma notation) should be mostly typed (≥ 70%), while
convergence-test topics, whose asks are verdicts, are mostly MCQ. Never invent a value ask just
to raise the share. Where the "typed" count falls short because the pool has MCQ verdicts, that is
fine; what to avoid is filling the gap with widgets or templates that MA's asks don't call for.

## 4. Solutions

Model each solution on MA's **worked solution for the matching example** (the brief has it),
then go further. `instruction.md` has the rules and the shape.
