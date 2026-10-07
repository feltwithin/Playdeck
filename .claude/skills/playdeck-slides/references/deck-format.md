# Live deck format

Used by presenter decks, audience view and game mode. Source of truth:
`features/decks/slide-markdown-document.ts` (`buildRevealModel` picks the slide type).

## Slide structure
- Slides are separated by a line containing only `---`. Never put a bare `---` inside
  a code fence or a slide body.
- The first `#` or `##` line of a chunk is the slide title. A slide with no heading has an
  empty title (warned by the validator; give every slide a title).
- Markdown is GFM with `breaks: true` — a single newline is a line break.
- Slide type is detected in this order: notes stripped → `#image` → question → code → poll → content.

## Question (graded, used by live quizzes and game mode)
```
# Question

## Optional kicker

? Prompt text, may continue
on more lines.

1. First answer
2. Correct answer {correct}
3. Third answer
4. Fourth answer

**Explain:** Why the correct answer is right. May span many lines.
```
- `?` prompt line, then answers numbered from `1.` — **2 to 6** answers, sequential.
- **Exactly one** `{correct}` (any line of that answer).
- A blank line ends an answer; multi-line answers (e.g. a matrix) must have no blank lines.
- `**Explain:**` is optional but always write it; it must be the last thing on the slide.
- Nothing else is allowed between kicker, prompt, answers and explain.
- Identical questions (same title/prompt/answers) collide on `questionKey` — vary or drop duplicates.
- The title need not be "Question"; titles starting with "Question" force strict validation.
  Game-mode decks commonly use the source's own label, e.g. `# Exercise 39`.

## Typed-answer question (students type a value or matrix; graded by equivalence)
```
# Question

? Simplify $\dfrac{6}{8}$.

**Answer:** $\frac{3}{4}$

**Explain:** Divide top and bottom by $2$.
```
- Same slide as a question, but `**Answer:**` lines **replace** the numbered answers (never both).
- Students type in a math editor; any equivalent form is correct (`0.75`, `3/4`, `\frac68`, `x=0.75`).
- A `pmatrix`/`bmatrix`/`matrix` answer makes a matrix input (students pick the size):
  `**Answer:** $\begin{pmatrix}1 & 2\\ 3 & 4\end{pmatrix}$`.
- Several `**Answer:**` lines = any one is accepted. Optional `**Tolerance:** 0.01` for rounded answers.
- `**Explain:**` optional (as for MCQs), last on the slide. Works in live mode and game mode.
- Answers must be a single value/expression/matrix — not words, sets, intervals or equations.

## Poll (ungraded audience vote)
```
# Poll

? Which topic should we cover next?

1. Limits
2. Series
3. Sequences
```
2–5 options, one line each, no `{correct}`, nothing after the options.

## Code slide
The whole body is exactly one fenced block:
````
# Example

```python {1,3-4}
def f(x):
    return x
```
````
Optional line highlights after the language: `{1,3-4}` or `data-line-numbers="1|3-4"`.
Any prose beside the fence makes it a plain content slide instead.

## Image slide
```
# Diagram

#image https://example.com/pic.png
```
Only the `#image <url>` line (or `#import`); nothing else in the body.

## Layout blocks (inside content slides)
```
::: cols-2
Left column
|||
Right column
:::
```
Layouts: `cols-2`, `cols-3`, `cols-1-2`, `cols-2-1` (columns split by `|||` on its own line).
Alignment: `::: align-left` / `align-center` / `align-right` … `:::`.
Blocks cannot nest; keep `|||` and `:::` out of code fences.

## Speaker notes (presenter only, never shown to the audience)
```
::: notes
Say this out loud. Watch for the common mistake.
:::
```

## Math (KaTeX)
- Inline `$x^2$`, display `$$ … $$` on their own lines. Not `\( \)` / `\[ \]`.
- An opening `$` must be followed by a non-space; a closing `$` must follow a non-space and
  not precede a digit. `$20` stays literal money. Escape a literal dollar as `\$`.
- Plain-TeX `\matrix{a & b \cr c & d}`, `\pmatrix{…}`, `\bmatrix{…}` etc. work; `\bbox[color]{…}`
  becomes `\colorbox`. Prefer `\begin{pmatrix}…\end{pmatrix}` in new content.
- Use `\dfrac`, `\left( \right)`, `\ldots`. Unsupported commands show as red text — the validator fails on them.
- `_` and `*` inside math are safe (math is extracted before Markdown runs).

## Complete example
```
# Limits, quickly

Today: what happens to $a_n$ as $n\to\infty$?

::: notes
Start by asking for a show of hands.
:::

---

# Two views

::: cols-2
**Formula**

$$a_n = \dfrac{1}{n}$$
|||
**Behaviour**

Terms shrink toward $0$.
:::

---

# Question 1

## Warm-up

? What is $\lim_{n\to\infty} \dfrac{3n+1}{n}$?

1. $0$
2. $1$
3. $3$ {correct}
4. Diverges

**Explain:** Divide top and bottom by $n$: $3 + \frac 1 n \to 3.$

---

# Poll

? How confident are you?

1. Lost
2. Getting there
3. Solid
```
