# TakeAway lesson format

Self-paced lesson cards. Source of truth: `features/takeaway/parse-lesson-blocks.ts`.
Real examples: `takeaways/takeaway-sequences-1.md` (content + MCQ),
`takeaways/takeaway-sequences-exam.md` (reveal).

## Structure
- Cards are separated by a line containing only `---` (blank line above and below).
- Each card may begin with `## Card title`. There is **no** `#` slide title and no speaker notes.
- Anything that is not an MCQ or reveal is a **content** card (Markdown + KaTeX).
- A card that *looks* like an MCQ (has `**Correct:**`, or `1.` list + `**Explain:**`) but is malformed
  **fails the whole lesson**, so validate.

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

## Math
Same KaTeX rules as decks: `$…$`, `$$…$$`, no `\[ \]`, `$20` stays literal, escape `\$`.
