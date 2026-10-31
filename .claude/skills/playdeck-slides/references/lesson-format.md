# TakeAway lesson format

Self-paced lesson cards. Source of truth: `features/takeaway/parse-lesson-blocks.ts`.
Real examples: `takeaways/takeaway-sequences-1.md` (content + MCQ),
`takeaways/takeaway-sequences-exam.md` (reveal).

## Structure
- Cards are separated by a line containing only `---` (blank line above and below).
- Each card may begin with `## Card title`. There is **no** `#` slide title and no speaker notes.
- Anything that is not an MCQ, reveal or input card is a **content** card (Markdown + KaTeX).
- A card that *looks* like an MCQ (has `**Correct:**`, or `1.` list + `**Explain:**`) or an input card
  (has `**Answer:**` but no `**Step:**`) but is malformed **fails the whole lesson**, so validate.

## MCQ — exactly 5 options
```
## Check: the limit

? What is $\lim_{n\to\infty} \dfrac{3n+1}{n}$?

1. $0$
2. $1$
3. $3$
4. $\infty$
5. Does not exist

**Correct:** 3

**Explain:** Divide top and bottom by $n$: $3 + \tfrac 1 n \to 3.$
```
- `?` prompt (may continue on more lines) before `1.`.
- **Exactly 5** options `1.`…`5.`, one line each (no blank lines, no multi-line options).
- `**Correct:**` then `1`–`5` or `A`–`E`.
- `**Explain:**` is **required** and may span many lines.
- Need fewer distinct answers? Pad with plausible distractors ("None of these", a sign-flipped value…).

## Reveal — stepped worked solution (open question)
```
## Worked example

? Find $\lim_{n\to\infty} \dfrac{2n+1}{n}$.

**Step:** Divide top and bottom by $n$:

$$\dfrac{2 + 1/n}{1}$$

**Step:** As $n\to\infty$, $1/n \to 0.$

**Answer:** The limit is $2.$
```
- `?` prompt, then one or more `**Step:**` at the start of a line; steps are revealed one by one and
  may span lines (display math, lists).
- Optional final `**Answer:**`, shown as the last step. Must come after at least one step.
- No empty steps.

## Input — typed answer (Khan Academy style)
The student types the answer in a math editor and it's graded by **equivalence**: `0.75`, `3/4`,
`\frac68` and `x=0.75` all match `\frac34`; `2(x+1)` matches `2x+2`.
```
## Check: simplify

? Simplify $\dfrac{6}{8}$.

**Answer:** $\frac{3}{4}$

**Explain:** Divide top and bottom by $2$.
```
Matrix answer — the student chooses the rows × columns themselves (getting the size right is part of it):
```
## Check: the product

? Compute $AB$ for $A=\begin{pmatrix}1&0\\0&2\end{pmatrix}$, $B=\begin{pmatrix}1&2\\3&4\end{pmatrix}$.

**Answer:** $\begin{pmatrix}1 & 2\\ 6 & 8\end{pmatrix}$

**Explain:** Row $2$ of $A$ doubles row $2$ of $B$.
```
- `?` prompt, then one or more `**Answer:**` (any one matching is correct), optional
  `**Tolerance:** 0.01`, then required `**Explain:**` (rest of card). **No** `**Step:**` — that makes it a reveal.
- Answer is LaTeX, `$…$` optional. A `pmatrix` / `bmatrix` / `matrix` answer makes a matrix input
  (rows split on `\\`, cells on `&`, no ragged rows); anything else is a single expression. Don't mix kinds.
- Answers must be a single **value or expression** — numbers, fractions, roots, `\pi`, powers,
  polynomials in a variable. Not words, sets, intervals, `\pm`, or equations/inequalities.
- Grading is exact (to 1e-9) unless `**Tolerance:**` is given — add one when the prompt says
  "to 2 decimal places", otherwise `0.33` is wrong for $\frac13$.
- Prefer input cards over MCQs when the answer is a computed value; MCQs suit conceptual choices.
- **Fill in from choices**: put a `**Choose:**` block (Markdown, tables OK) in place of the
  `**Answer:**` lines, with each blank written `[[a / b {correct}]]` (2–6 options, max 12 blanks),
  then the required `**Explain:**`. The student picks an option per blank; graded all or nothing.
  Syntax and rules are the same as in decks (`deck-format.md` → "Fill in the blanks from choices").
- **Boolean logic**: a `**Logic:**` (typed expression, optional `minimal sop|pos`), `**TruthTable:**`
  (tap the output cells) or `**KMap:**` (tap cells; `group` = loop a minimal cover) line before the
  `**Answer:**` line(s), then the required `**Explain:**`. Rules: `deck-format.md` → "Boolean logic".
  The other widgets (`**Input:**`, `**Template:**`, `**Venn:**`, `**Tree:**`, `**Plot:**`, `**Boxplot:**`)
  work in lessons too, exactly as in decks.

## Content card
```
## What is a sequence?

A **sequence** $\{a_n\}$ is a list of numbers in a definite order:

$$a_1,\ a_2,\ a_3,\ \ldots$$
```
Use lists, bold key terms, GFM tables, fenced code, KaTeX. Keep cards short — one idea each.

## Lesson shape (Math Academy style)
1. `## Welcome` card: what the lesson covers, as a short bulleted "you will learn to" list.
2. Repeat per concept: content card (idea + a worked example) → MCQ check of the *same form* → next.
3. For multi-step problems, use a reveal block for the worked solution before the MCQ practice.
4. Close with mixed MCQs.

## Differences from decks (easy to mix up)
| | Deck | Lesson |
|---|---|---|
| Correct marker | `{correct}` on the answer | `**Correct:** N` line |
| Answers | 2–6 | exactly 5 |
| Explanation | optional | required |
| Slide title | `# Title` | `## Title` |
| Polls / code / image / cols / notes | yes | no (content Markdown only) |
| Stepped solution | no | `**Step:**` reveal |
| Typed (math) answer | no | `**Answer:**` input card |

## Math
Same KaTeX rules as decks: `$…$`, `$$…$$`, no `\[ \]`, `$20` stays literal, escape `\$`.
