# The teacher's deck style (default for every deck)

The teacher teaches the content on an iPad and switches to PlayDeck only for practice. A deck is
therefore **practice problems only**, grouped into numbered sections that follow the order of
the lesson on the iPad. The numbers tell the teacher when to switch back and forth.
`example-ea3-determinants.md` is a complete deck in this style — copy its shapes.

## Deck skeleton
```
# EA3 - Determinants                  ← title slide: course code - topic

1. Cramer's rule: building $D_x$ and $D_y$
2. Cramer's rule as a quotient          ← numbered section map (what the iPad covers, in order)
3. Finding a parameter
4. Minors
---
# Question 1.1                        ← section 1, question 1
…
---
# Question 1.2
…
---
# Back · Section 2                    ← back to the iPad; names what to teach next

Cramer's rule as a quotient
---
# Question 2.1
…
```
- **No content slides.** No definitions, theorems or worked examples — those are on the iPad.
  The only non-question slides are the title slide and the `Back · Section n` slides.
- Questions are titled `# Question <section>.<n>`. Numbering restarts at `.1` in each section.
- Between sections put `# Back · Section <next>` with the next section's name as the body
  (the same wording as the title-slide map). No `Back` slide after the last section.
- Usually **2 questions per section** on the same skill (the second a variation with new
  numbers, often the other variable or the other form). Go up to 3–4 when the source has them.
- Never use `## kickers`, polls, columns or speaker notes unless asked.
- Sections come from the source: one section per idea the teacher will teach separately.
  If the source already has headings or a numbered order, keep it.

## Prompts
- Start with the setup sentence the source uses: "Consider the system of linear equations",
  "Calculate the minor of the entry …", "Let $\langle x,3 \rangle$ be the solution of …".
- Systems as display math with `cases`:
  ```
  $$
  \begin{cases}
  -6x+8y=-46 \\
  6x+5y=20.
  \end{cases}
  $$
  ```
  The final equation ends with a period inside the math.
- Typed answers end with a separate instruction line after a blank line, saying exactly what
  to enter: `Enter the matrix whose determinant is $D_y$.` / `Enter the minor of $y_{13}$.`
- Matrices in prompts: `\begin{pmatrix}…\end{pmatrix}` or `\left[\begin{array}{ccc}…\end{array}\right]`;
  determinants with `vmatrix`. Ordered pairs as `\langle x, y \rangle`.

## Answers
- **MCQ: always 5 options**, one `{correct}`, correct position varied across the deck.
  Distractors are the real mistakes: swapped column, wrong column replaced, numerator and
  denominator swapped, a sign dropped, wrong right-hand side.
- Fraction-of-determinants options: `$\dfrac{\begin{vmatrix} … \end{vmatrix}}{\begin{vmatrix} … \end{vmatrix}}$`.
- **"Which of the following" (Roman numerals)** — the multi-select substitute:
  ```
  Which of the following equations could be solved to find the value of $k?$

  - **I.** $…$
  - **II.** $…$
  - **III.** $…$

  1. II and III only
  2. I only {correct}
  3. I and II only
  4. III only
  5. II only
  ```
  Label each statement `**I.**`, `**II.**`, `**III.**` — a plain `-` list renders as bullets,
  so students would not see which is I. Options are "I only", "I and II only", … ;
  the explanation ends with `So, the correct answer is "I only".`
- Typed answers: matrix answers when the question asks for a matrix/determinant form; a number
  otherwise. Pick the typed kind by what the student writes on paper (see `deck-format.md`).
- Mix within a section is fine: typed for "write/compute", MCQ for "which form is right".

## Explanations
Walk the student through it in full, the way the teacher would say it out loud — a complete
worked solution, never a summary. A student who got it wrong should be able to follow every
step without the iPad.
- **Spell it out; never be terse.** One-line explanations like `Row 2 is $-2\times$ row 1, so
  $x_1=2x_2-3x_3$.` are not acceptable. Write full sentences, state the rule or definition being
  used, then apply it step by step, showing each intermediate result as displayed math.
  Several paragraphs is normal.
- Give the answer, then show why it is right (`From the given options, the correct answer is` +
  the answer as display math, then `To see why, notice that …`), or build up to it and finish
  with `Therefore:`.
- **No source attribution.** Never write `Official solution from Math Academy`, `Source: …` or
  similar — just give the explanation. When the source has a worked solution, use its content
  directly, without a label.
- Open by restating the given: `We are given the system` + the system again, with the parts
  that matter coloured: `{\color{blue}-46}` (wrap negatives in braces so the colour covers the sign).
- Name each object before computing it: `The determinant of the coefficient matrix is`,
  `Now, to construct $D_y$, we replace the second column of the coefficient matrix by the
  right-hand side column of the given system:`, `Finally, according to Cramer's rule, we have`,
  `Therefore:`.
- Each displayed step in `$$ \begin{align*} … \end{align*} $$`, aligned on `&=`, lines separated
  by `\\[5pt]`, ending with a period.
- Arithmetic shown in full: `&= 7 \cdot (-1) - 1 \cdot 0 \\[5pt] &= -7 - 0 \\[5pt] &= -7.`
- For minors/cofactors, show the deleted row and column:
  ```
  $$
  Y = \left\lbrack \matrix{
  {\color{gray}\ast} & {\color{gray}\ast} & \bbox[lightgray, 2pt]{\color{gray}9} \\
  7 & 1 & {\color{gray}\ast} \\
  0 & -1 & {\color{gray}\ast}
  } \right\rbrack
  $$
  ```
- MCQs end with `So, the correct answer is "…".` when the option is words (Roman-numeral sets).
- No "common mistake" commentary unless the source has it.

## File
Save as `takeaways/<course-code>-<topic>-deck.md` (e.g. `ea3-determinants-deck.md`).
