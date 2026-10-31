# Live deck format

Used by presenter decks and the audience view. Sources of truth:
`features/decks/slide-markdown-document.ts` (`buildRevealModel` picks the slide type),
`features/decks/parse-slide-question.ts` (questions) and `features/math-input/answer.ts`
(every typed-answer kind; widgets in `boxplot.ts`, `plot.ts`, `venn.ts`, `tree.ts`).
If this file disagrees with the code, trust the code and fix this file.

## Slide structure
- Slides are separated by a line containing only `---`. Never put a bare `---` inside
  a code fence or a slide body.
- The first `#` or `##` line of a chunk is the slide title. A slide with no heading has an
  empty title (warned by the validator; give every slide a title).
- Markdown is GFM with `breaks: true` — a single newline is a line break.
- Slide type is detected in this order: notes stripped → `#image` → question → code → poll → content.
- A title starting with `Question` forces strict question validation (a typo is an error, not
  a silent content slide). Use it for every question.

## Question types at a glance

| Type | Body after the `?` prompt | Student does |
|---|---|---|
| MCQ | `1.` … `n.` (2–6), exactly one `{correct}` | taps one option |
| Typed value | one or more `**Answer:**` | types an expression; any equivalent form is right |
| Typed matrix | `**Answer:**` with a `pmatrix`/`bmatrix`/`matrix` | picks the size, fills cells |
| Several inputs | `**Input:** label` + its `**Answer:**`, repeated (max 6) | fills each labelled box |
| Find all values | several inputs + `**Order:** any` | fills boxes in any order |
| Fill in the formula | `**Template:**` with `\blank{…}` (max 12) | types into blanks inside a formula |
| Box plot | `**Boxplot:**` axis + one `**Answer:**` | drags whiskers/quartiles/median |
| Plot the points | `**Plot:**` grid + one `**Answer:**` | taps the missing points |
| Shade a Venn | `**Venn:**` sets + one `**Answer:**` | taps regions |
| Fill in a tree | `**Tree:**` branches with `\blank{…}` | types into branch/node blanks |
| Fill in from choices | `**Choose:**` Markdown with `[[a / b {correct}]]` blanks (max 12) | picks an option in each blank |
| Boolean expression | `**Logic:**` variables (+ `minimal sop`/`pos`) + one `**Answer:**` | types e.g. `A'B + CD` |
| Truth table | `**TruthTable:** x, y -> F, G` + one `**Answer:**` per output | taps output cells 0/1(/X) |
| K-map | `**KMap:**` variables (+ `dontcare`, `group`) + one `**Answer:**` | taps cells, or loops groups |
| Poll (ungraded) | `1.` … `n.` (2–5), no `{correct}`, nothing after | votes |

There is **no multi-select** in decks (exactly one `{correct}`). For "which statements are
true", use the Roman-numeral MCQ (see `my-style.md`). Every graded type takes an optional
`**Explain:**` — always write one; it must be the last thing on the slide.

## MCQ
```
# Question 1.1

? Prompt text, may continue
on more lines, with display math.

1. First answer
2. Correct answer {correct}
3. Third answer
4. Fourth answer
5. Fifth answer

**Explain:** Why the correct answer is right. May span many lines.
```
- `?` prompt line, then answers numbered from `1.` — **2 to 6** answers, sequential.
- **Exactly one** `{correct}` (any line of that answer).
- A blank line ends an answer; multi-line answers (e.g. a matrix) must have no blank lines.
- Optional `## kicker` line before the `?`. Nothing else between kicker, prompt, answers, explain.
- Identical questions (same title/prompt/answers/explain) collide on `questionKey` — the
  validator errors; section-numbered titles (`Question 2.1`) prevent this.

## Typed value
```
# Question 1.2

? Calculate the minor of $y_{13}$.

Enter the minor of $y_{13}$.

**Answer:** $-7$

**Explain:** …
```
- `**Answer:**` lines **replace** the numbered answers (never both on one slide).
- Students type in a math editor; any equivalent form is correct (`0.75`, `3/4`, `\frac68`).
- Several `**Answer:**` lines = any one is accepted.
- `**Tolerance:** 0.01` (absolute) for rounded decimals.
- An answer is one value/expression/matrix — not words, sets, intervals or equations.
  For a set of values use **Find all values**; for words use an MCQ.

## Typed matrix
`**Answer:** $\begin{pmatrix} -6 & -46 \\ 6 & 20 \end{pmatrix}$` — `pmatrix`, `bmatrix`,
`Bmatrix`, `vmatrix`, `Vmatrix` or `matrix`; rows equal length, no empty cells. All answers of
one input must be matrices or none. The student chooses the size, so the size is part of the
answer. For "write $D_y$" questions the answer is the matrix whose determinant is $D_y$.

## Several inputs
```
**Input:** $x =$
**Answer:** 2
**Input:** $y =$
**Answer:** -1
```
Each input's label is inline Markdown (may be empty: `**Input:**`). Graded in place, one box
per input, at most 6. Every `**Answer:**` must sit under an `**Input:**` once you use one.

## Find all values (any order)
```
**Input:** $\lambda_1 =$
**Answer:** 2
**Input:** $\lambda_2 =$
**Answer:** 5
**Order:** any
```
The prompt should say how many values there are.

## Fill in the formula
```
**Template:** \det A = (\blank{3})(\blank{4}) - (\blank{-1})(\blank{2})
```
Each `\blank{key}` becomes a box inside the formula; `\blank{a|b}` accepts either. Blanks
can't be matrices. No `**Answer:**`/`**Input:**`/`**Order:**` with a template.

## Box plot
```
**Boxplot:** 0 to 60 step 1 fences outliers
**Answer:** low=22 q1=25 median=28 q3=31 high=33 lowfence=16 highfence=40 outliers=60
```
Axis min to max, parts snap to `step` — every answer value must be a multiple of `step` from
the axis start (the validator errors otherwise). `fences` and `outliers` are optional flags; include the
matching parts in the answer only when the flag is on.

## Plot the points
```
**Plot:** x 0 to 10 step 1 "Hours"; y 0 to 100 step 5 "Score"; given (1,10) (2,20) (3,25)
**Answer:** (7,40) (9,55)
```
`given` points are pre-drawn; the answer lists only the points to add (say how many in the
prompt). Every point, given or answered, must lie on the grid (multiples of each `step`). Add a bare `steps` piece for a CDF step function.

## Shade a Venn diagram
```
**Venn:** A, B, C
**Answer:** (A \cup B) \cap C'
```
Two or three single capital letters. Operators: `\cap` `\cup` `\setminus` `'` / `^c`, parentheses.

## Boolean logic (expression, truth table, K-map)
```
**Logic:** A, B, C, D minimal sop
**Answer:** AB + CD
```
```
**TruthTable:** x, y, z -> A, B, C
**Answer:** A = m(2,3,7)
**Answer:** B = m(0,1,5,6)
**Answer:** C = m(1,3,4,6)
```
```
**KMap:** A, B, C, D dontcare
**Answer:** m(2,8,10,15) d(0,1,3,7)
```
```
**KMap:** A, B, C, D group
**Answer:** m(2,8,10,15) d(0,1,3,7)
```
- Variables: 2–4 single letters, the first is the MSB (row $i$ of the table spells $i$ in binary).
- A function is `m(…)` (minterms), `M(…)` (maxterms), with an optional `d(…)` (don't cares), or an
  expression: `'` or `\overline{…}` NOT, letters side by side (or `\cdot`) AND, `+` OR, `\oplus`.
  Precedence NOT > AND > XOR > OR.
- `**Logic:**` is graded by truth table. `minimal sop` / `minimal pos` also require that form with
  the fewest terms, then literals; a non-minimal key is a parse error (the message gives a minimal one).
- `**TruthTable:**` takes one `**Answer:**` per output, in order (`A = …` names are checked). Add
  `dontcare` to let students enter X; then the key's X cells must be X.
- `**KMap:**` uses Gray order. 4 variables put AB across the top and CD down the side (Lec 5's
  worked examples); `rows=wx cols=yz` overrides. 3 variables put the first down the side.
  `dontcare` allows X. `group` shows the answer's map and the student loops the 1s (`group pos`:
  the 0s); graded as a minimal cover (valid rectangles, every 1 covered, fewest loops and literals).

## Fill in a tree
```
**Tree:** \text{Chip}
- 0.3 => A
  - \blank{0.9} => A \cap B = \blank{0.27}
  - 0.1 => A \cap B'
- \blank{0.7} => A'
  - 0.2 => A' \cap B
  - 0.8 => A' \cap B'
```
`- branch label => node label`, two spaces per level (max depth 4, 24 nodes). Answers live in
`\blank{…}`; no `**Answer:**` lines.

## Fill in the blanks from choices
```
**Choose:**
| $A$ | $B$ | $A \lor B$ |
| --- | --- | --- |
| T | F | [[T {correct} / F]] |
| F | F | [[T / F {correct}]] |

So $\neg(A \land B)$ [[$\equiv$ {correct} / $\not\equiv$]] $\neg A \lor \neg B$.
```
The `**Choose:**` body is Markdown (text, tables, inline math). Each `[[…]]` blank lists 2–6
options separated by ` / `, exactly one marked `{correct}`, shown in author order; up to 12
blanks. The student taps each blank and picks an option; it's graded all or nothing, and the
reveal marks each blank right or wrong. A blank can't sit inside `$…$`: put it between two math
spans. Nothing but `**Explain:**` may follow (no `**Answer:**`/`**Input:**`/`**Order:**`).
Use it for Math Academy "choose" fill-ins: truth-table cells, is / isn't, ≡ / ≢, which law.

## Poll (ungraded audience vote)
```
# Poll

? Which topic should we cover next?

1. Limits
2. Series
3. Sequences
```
2–5 options, one line each, no `{correct}`, nothing after the options.

## Other slide kinds
- **Content**: any Markdown under a `# Title`. `::: cols-2` … `|||` … `:::` (also `cols-3`,
  `cols-1-2`, `cols-2-1`) and `::: align-left|center|right` … `:::`; blocks don't nest.
- **Code**: the body is exactly one fenced block; optional highlights ```` ```python {1,3-4} ````.
- **Image**: the body is only `#image <url>`.
- **Speaker notes** (any slide, presenter only): `::: notes` … `:::`.

## Math (KaTeX)
- Inline `$x^2$`, display `$$ … $$` on their own lines. Not `\( \)` / `\[ \]`.
- An opening `$` must be followed by a non-space; a closing `$` must follow a non-space and
  not precede a digit. Escape a literal dollar as `\$`.
- Works: `\begin{cases}`, `\begin{align*}` with `\\[5pt]`, `vmatrix`/`pmatrix`/`bmatrix`,
  `\left[\begin{array}{ccc}…\end{array}\right]`, `\color{blue}`, `\dfrac`, `\langle \rangle`,
  plain-TeX `\matrix{…}` and `\bbox[lightgray, 2pt]{…}` (becomes `\colorbox`).
- Unsupported commands render red — the validator fails on them.
- `_` and `*` inside math are safe (math is extracted before Markdown runs).
