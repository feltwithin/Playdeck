# Dojo handoff: Calculus series topics (for a generator agent via Freebuff)

You are the **generator agent**. Claude reviews, draws figures and uploads afterwards.
Read this file, then `.claude/skills/playdeck-dojo/SKILL.md` ("Generator mode") and its
`references/` (`ma-fidelity.md`, `instruction.md`, `format.md`, `difficulty.md`, `originality.md`) once each.

## Progress so far (2026-10-11)

| Topic key (file) | Title | Status | `dojo.mjs check` |
|---|---|---|---|
| `infinite-series-basics` | Infinite Series, Partial Sums and Telescoping | **revised this run** | validate OK · originality OK · fidelity OK |
| `geometric-series` | Infinite Geometric Series | **revised this run** | validate OK · originality OK · fidelity OK |
| `divergence-and-p-series` | The nth-Term Test and p-Series | **rewritten (2 KPs, 50 items)**; `convergence-parameters` moved out to its own topic (below) | validate OK · originality OK · fidelity OK |
| `convergence-parameters` | Convergence Parameters for Infinite Series | **split out of divergence-and-p-series 2026-10-11** (order 30; 24 items, MA 860 ex4/q7/q8 + 3858). Its alternating p-series content needs `alternating-series`, and alternating-series needs divergence-and-p-series, so keeping it there made the two drafts uncommittable | validate OK · originality OK · fidelity OK |
| `comparison-tests` | The Direct and Limit Comparison Tests | **rewritten (45 items: 23 direct, 22 limit)** | validate OK · originality OK · fidelity OK |
| `ratio-and-root-tests` | The Ratio Test and the Root Test | **rewritten (20 ratio + 18 root items, 27 typed)** | validate OK · originality OK · fidelity OK |
| `absolute-and-conditional-convergence` | Absolute and Conditional Convergence | **rewritten (18 + 18 items, all MCQ: MA's asks are all "which statements are true")**; one `FIGURE` placeholder (decision flow chart) left in the first tutorial | validate OK · originality OK · fidelity OK |
| `finite-series` | Finite Series and Sigma Notation | **rewritten (87 items: 25 sigma / 20 arithmetic / 25 geometric / 17 rules; 25 lesson examples × 2 checks; 100% typed)**; ids `-01..` reused with new content | validate OK · originality OK · fidelity OK |
| `limits-of-sequences` | Limits of Sequences | **rewritten (79 items: 22 rational / 21 growth / 18 factorials / 18 squeeze; 12 examples × 2 checks; ~72% typed, rest are MA's verdict asks)**; **new KP `limit-with-factorials`** (MA 1089, prereq `limit-of-rational-sequence`) split out of growth rates | validate OK · originality OK · fidelity OK |
| `geometric-and-monotonic-sequences` | Geometric and monotonic sequences | **rewritten (5 KPs, 106 items: 26 + 20 geometric, 16 + 26 + 18 monotonic; 15 examples × 2 checks)**; new KPs `geometric-sequence-parameter` and `monotonic-from-terms`; old ids `-01..` reused with new content. 16 `FIGURE` placeholders left (7 in the lesson, 9 in `practice/monotonic-from-terms.md`) | validate OK · originality OK · fidelity OK |
| `alternating-series` | Alternating series | finished reference — **do not touch** | — |

Done this run, in full:

- `infinite-series-basics`: 70 items (26/24/20 over its 3 KPs), 51 typed, links file written,
  every limit step re-spelled out, all even/odd "subsequence" phrasing removed.
- `geometric-series`: lesson now **derives** `S_\infty = a_1/(1-r)` by taking
  `lim_{n→∞} S_n` of the finite sum; 72 items (18/20/18/16 over its 4 KPs), 60 typed (83%),
  links file written, keys verified with `check-answers.mjs` (60 entries, all ok).

## THE NEW RULE: show how the limit is taken (this is why the last submission was rejected)

The reviewer's complaint: *"It needs to show how to take the limits! Spelled out, step by step,
even with the divide both the numerator and denominator by n^2 or something!"* Every limit in a
lesson example, a check and a practice solution must be **performed**, not asserted.

- Write the limit, then the move that makes it evaluable, then the value. For a rational
  expression that is the divide-by-the-highest-power move, said out loud:
  `lim_{n→∞} (3n+1)/(n+2)` → "putting `n = ∞` gives `∞/∞`, which is meaningless, so divide the top
  and the bottom by `n`" → `(3 + 1/n)/(1 + 2/n)` → "`1/n → 0` because a fixed number over an
  ever-growing denominator shrinks" → `3/1 = 3`. **That is the depth wanted, at every difficulty.**
- For geometric series, show the finite sum `S_n = a_1(1-r^n)/(1-r)` and *then* the limit:
  `r^n → 0` because `|r| < 1`, so `S_n → a_1/(1-r)`; when `|r| ≥ 1`, `|r|^n` never drops below `1`,
  so the terms do not tend to `0` and the series diverges.
- Model each one on **MA's own worked solution in the brief** (it divides top and bottom
  explicitly), then go fuller. Never leave a bare `→ 1` or `→ 0` with no reason.
- **Never write** the subsequence / "the even partial sums head to $1$ while the odd ones head to
  $-1$ … every subsequence would share the limit" argument, or any "head to"/"heads to" wording.
  Argue divergence from the definition instead: "a sequence has a limit only if, past some point,
  all its values stay close to one fixed number; here the totals keep returning to two values
  $2$ apart, so `lim S_n` does not exist". (Removed everywhere in topics 1 and 2.)
- **Vocabulary:** keep plain **"first term" / "second term" / "common ratio"** language; do not
  rename them ("series opens with", "starting term") — the reviewer asked for the plain terms.

## Next up: `divergence-and-p-series` (briefs 743, 860, 3858)

Its lesson and pool are still the old draft. Rewrite it under the rules above. Concretely:

- Brief 743 = the `n`th-term test. Its worked solution for `a_n = n/(n+1)` divides top and bottom
  by `n` before taking the limit — the current file's items just say "`n/(n+1) → 1`". Fix all of them.
- Brief 860/3858 = p-series (check which samples each holds before linking).
- **Banned asks are present and must go** (they have no MA counterpart): `nth-term-test-10`
  ("smallest integer `k` for which the nth-term test proves divergence"), `p-series-test-05`,
  `-09`, `-12`, `-15`, `-16` ("smallest integer `p` …", "for how many integers `k` …"). Replace them
  with variants of MA's real asks (apply the test to a series; read `p` off a series; decide
  convergence), and retire the old ids only if the old ask cannot be repaired.
- Ids and keys that are already correct stay as they are; add rather than renumber.
- Then write `.sources/divergence-and-p-series.links.json` (same shape as
  `.sources/geometric-series.links.json`), compute every key, and run the check.

## Check gotchas found this run (save yourself a cycle)

1. **KaTeX in lesson blocks:** the validator renders each lesson block through
   `JSON.stringify`, so every `\` becomes `\\`. A subscript/superscript that is a *bare* backslash
   command then breaks: `S_\infty` → "Got function `\\` with no arguments as subscript".
   **Always brace them: `S_{\infty}`, `x_{\frac12}`, `r^{\,n}`.** Practice-item text is not affected.
2. **Pure-math MCQ options leave bare digits** in the prose the originality check sees
   (`… converge 1 2 3 4 5 …`), which collides with MA's identical option list. Give each option a
   few words: `1. The series converges for $k < 2$`.
3. **Prompts collide with MA wording.** "Which of the following geometric series converge" is MA's
   sentence; use "Which of the series below converge?" (and similar rephrasings) throughout.
4. **6-word runs hide in stock phrases.** Recurring offenders: "the first term is … and the …",
   "… is … and the first term is …", "where $a_1$ is the first term and $r$ is the common ratio".
   Keep the terms, change the connective (`;`, `while`) or the order. Re-run and re-read the
   reported grams until `originality: OK`.
5. **Practice files:** each topic is a directory, `<topic-key>/lesson.md` plus one
   `<topic-key>/practice/<kp>.md` per KP. Items within a file are separated by `---`. Check errors
   name the file and line; edit only that file.
6. **No Explain.** Items and lesson checks end with `**Solution:**` / `**Step:**` lines only; any
   `**Explain:**` fails the check. Put key equations as `$$…$$` on their own lines.
7. Everything numeric goes through `check-answers.mjs` first; keys verified this run were written
   to a scratch `.tmp-*.json` (one such file per topic is fine, it is gitignored scratch).

8. **Symbolic answers with a negative base** (`4\cdot(-3)^{n-1}`, `1-(-2)^N`) fail the "grader does not
   accept the item's own answer" check. Ask for a number instead (`c` in `\sum c(-3)^n`) or use a positive ratio.
9. **A space before the closing `$`** (`$\frac{a}{b} $`) breaks KaTeX in lessons ("bad TeX"). Also, solutions
   need ≥ 4 steps at d ≥ 3, each ≥ 25 characters: merge a short closing sentence into the previous step.

**Update 2026-10-11 (later):** all 11 figures are drawn (`dojo/calculus/figures/`), uploaded and pasted in, so no
`FIGURE` placeholders remain, and all 10 topics were uploaded as prod drafts. Prod reported **0 items** for each draft
because prod's Convex parser predates the uncommitted `parse-topic.ts` / `drafts.ts` changes; deploy those before committing.

**Next up (as of the previous run):** nothing left to write. Claude reviews the last two topics, draws the figures (8 distinct drawings, see the
report), re-checks and uploads. Note the new KP `divergence-and-p-series/convergence-parameters` depends on
`alternating-series/alternating-series-test`, whose topic has `order: 27` against this topic's `25`.

## Commands

```bash
# numeric keys (LaTeX expr + the key you intend to write; also checks MCQ options)
node .claude/skills/playdeck-dojo/scripts/check-answers.mjs <keys.json>

# all checks for one topic; prints only failures; a full run takes ~1 minute
node .claude/skills/playdeck-dojo/scripts/dojo.mjs check dojo/calculus/<topic-key> --course calculus
```

## Rules unchanged from the previous handoff

- **Never run `upload` or `figure`.** Where a graph belongs leave
  `<!-- FIGURE: what it shows, key points and labels from the source -->`. Claude draws and uploads.
- Edit files with the Edit/Write tools only; no Python/sed/heredoc edit scripts.
- One worked example per MA worked example, same kind and method, in MA's order; every item repeats
  an MA sample's ask; every MA sample is covered; ≥ 15 items per KP, ≥ 3 at d ≤ 2, ≥ 3 at d ≥ 4.
- Teach, don't just derive: every Solution walks the student through the method and the
  cue, each move and why, the interpretation and a check (`instruction.md`). No mistake tags.
- Prerequisites stay as the front matter has them unless clearly wrong.
- Do not touch the uncommitted app changes (`design-system/*`, `features/dojo/*`) — they are not yours.

## Report format (per topic)

File path · items per KP and per difficulty · typed share · links file written · check result ·
each `FIGURE` placeholder left. Claude then reviews, draws figures, re-checks and uploads.
