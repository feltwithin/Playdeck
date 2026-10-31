/**
 * Every exercise type a Dojo item can be, with one canonical sample each.
 * /studio/dojo/preview lists these; samples go through the real topic parser,
 * so a sample that stops parsing shows up there (and in index.test.ts).
 *
 * Adding a type: write its parser case, renderer and grader, then add an
 * entry here with a sample item block (from its `::` line, no front matter).
 */

export type ExerciseType = {
  id: string
  label: string
  /** Authoring cheat-sheet (Markdown) shown above the sample. */
  syntax: string
  /** One `# Practice` item block; its `kp=` must be `sample`. */
  sample: string
}

export const EXERCISE_TYPES: readonly ExerciseType[] = [
  {
    id: "mcq",
    label: "Multiple choice",
    syntax: "Five numbered options, then `**Correct:** n`.",
    sample: `:: id=sample-mcq kp=sample d=2
? A lot of 20 sensors holds 5 defective ones. Three are drawn without replacement. Which distribution models the number of defective sensors drawn?

1. Hypergeometric with $N = 20$, $K = 5$, $n = 3$
2. Binomial with $n = 3$, $p = 0.25$
3. Geometric with $p = 0.25$
4. Poisson with $\\lambda = 0.75$
5. Discrete uniform on $\\{0, 1, 2, 3\\}$

**Correct:** 1

**Solution:**
**Step:** The draws are without replacement from a finite lot, so the chance of a defective changes after each draw. That is the hypergeometric setting, with $N = 20$, $K = 5$ and $n = 3$.`,
  },
  {
    id: "expression",
    label: "Typed answer",
    syntax: "`**Answer:**` (LaTeX), optional `**Tolerance:**` for decimals.",
    sample: `:: id=sample-expression kp=sample d=2
? A lot of 20 sensors holds 5 defective ones. Three are drawn without replacement. Find $P(X = 2)$ as an exact fraction.

**Answer:** \\frac{5}{38}

**Solution:**
**Step:** $P(X = 2) = \\dfrac{\\binom{5}{2}\\binom{15}{1}}{\\binom{20}{3}} = \\dfrac{10 \\cdot 15}{1140} = \\dfrac{5}{38}$.`,
  },
  {
    id: "inputs",
    label: "Several labelled inputs",
    syntax: "One `**Input:** label` per box, each followed by its `**Answer:**`. Add `**Order:** any` for \"find all\" questions.",
    sample: `:: id=sample-inputs kp=sample d=3
? For the number of defective sensors $X$ in a draw of 3 from a lot of 20 with 5 defective, find the mean and the variance.

**Input:** $E(X) =$
**Answer:** \\frac{3}{4}
**Input:** $V(X) =$
**Answer:** \\frac{153}{304}

**Solution:**
**Step:** With $p = \\frac{5}{20} = \\frac14$, $E(X) = np = \\frac34$.
**Step:** $V(X) = np(1-p)\\dfrac{N-n}{N-1} = 3 \\cdot \\frac14 \\cdot \\frac34 \\cdot \\frac{17}{19} = \\frac{153}{304}$.`,
  },
  {
    id: "matrix",
    label: "Matrix",
    syntax: "`**Answer:**` with a `pmatrix`/`bmatrix`; the student picks the size.",
    sample: `:: id=sample-matrix kp=sample d=2
? Write the joint counts of (defective, good) sensors in two lots as a $2 \\times 2$ matrix: lot A has 5 defective and 15 good, lot B has 2 defective and 18 good. One row per lot.

**Answer:** \\begin{pmatrix} 5 & 15 \\\\ 2 & 18 \\end{pmatrix}

**Solution:**
**Step:** Row 1 is lot A: $(5, 15)$. Row 2 is lot B: $(2, 18)$.`,
  },
  {
    id: "template",
    label: "Fill in the formula",
    syntax:
      "`**Template:**` with the formula in LaTeX; write each blank as `\\blank{answer}` (alternates `\\blank{a|b}`). No `**Answer:**` lines.",
    sample: `:: id=sample-template kp=sample d=2
? A lot of 20 sensors holds 5 defective ones. Three are drawn without replacement. Fill in the formula for the probability that exactly 2 are defective.

**Template:** $P(X = 2) = \\dfrac{\\binom{\\blank{5}}{\\blank{2}}\\binom{\\blank{15}}{\\blank{1}}}{\\binom{\\blank{20}}{\\blank{3}}}$

**Solution:**
**Step:** Choose the 2 defective sensors from the 5 defective: $\\binom{5}{2}$.
**Step:** Choose the other 1 from the 15 good ones: $\\binom{15}{1}$.
**Step:** Divide by every way to draw 3 from 20: $\\binom{20}{3}$.`,
  },
  {
    id: "boxplot",
    label: "Build a box plot (drag and drop)",
    syntax:
      "`**Boxplot:** 10 to 60 step 1 fences outliers` sets the number line (first to last value, which must include the fences; parts snap to `step`); `fences` and `outliers` are optional and add those parts. `**Answer:**` gives `low q1 median q3 high` (the whisker ends and quartiles), plus `lowfence highfence` with `fences`, and `outliers=60,65` (or `outliers=none`) with `outliers`. Every value must sit on a step.",
    sample: `:: id=sample-boxplot kp=sample d=3
? The numbers of dropped packets in eleven tests were

$$22, \\quad 24, \\quad 25, \\quad 26, \\quad 27, \\quad 28, \\quad 29, \\quad 30, \\quad 31, \\quad 33, \\quad 60.$$

Build the box plot: place the whisker ends, the quartiles and the median, the two fences, and any outliers.

**Boxplot:** 10 to 60 step 1 fences outliers
**Answer:** low=22 q1=25 median=28 q3=31 high=33 lowfence=16 highfence=40 outliers=60

**Solution:**
**Step:** The median is the sixth value, $28$. The quartiles are the medians of the halves, $Q_1 = 25$ and $Q_3 = 31$, so $\\text{IQR} = 6$.
**Step:** The fences are $25 - 1.5 \\cdot 6 = 16$ and $31 + 1.5 \\cdot 6 = 40$. Only $60$ lies outside them, so it is the one outlier.
**Step:** The whiskers stop at the most extreme values inside the fences, $22$ and $33$.`,
  },
  {
    id: "plot",
    label: "Add points to a plot (tap the grid)",
    syntax:
      '`**Plot:** x 0 to 10 step 1 "Hours"; y 0 to 100 step 10 "Score"; given (1,12) (2,18)` sets the grid: each axis is `min to max step s` with an optional quoted label, and `given` points are drawn for the student. `**Answer:**` lists only the points the student must add, like `(7,40) (9,52)`. Every coordinate must sit on a step. The prompt must say how many points to add; the widget also counts them.',
    sample: `:: id=sample-plot kp=sample d=3
? A lab recorded study hours and test scores for six students:

| Hours | 1 | 2 | 4 | 5 | 7 | 9 |
|---|---|---|---|---|---|---|
| Score | 10 | 20 | 30 | 40 | 50 | 60 |

Four points are already on the grid. Add the two missing points, for $7$ hours and $9$ hours.

**Plot:** x 0 to 10 step 1 "Hours"; y 0 to 80 step 10 "Score"; given (1,10) (2,20) (4,30) (5,40)
**Answer:** (7,50) (9,60)

**Solution:**
**Step:** Each student is one point: go right to the hours, then up to the score.
**Step:** For $7$ hours, go to $7$ on the horizontal axis and up to $50$. For $9$ hours, go to $9$ and up to $60$.
**Step:** The points climb from left to right, so hours and score rise together.`,
  },
  {
    id: "cdf",
    label: "Build a CDF (tap the step heights)",
    syntax:
      "A `**Plot:**` line with a bare `steps` piece draws the points as a step function: each point is the closed left end of a flat step that runs to the next point (open dot). Use x for the values of $X$ and y for $F(x)$; give the first step as `given` if you like. `**Answer:**` lists the points to add, one per remaining value of $x$, e.g. `(1,0.3) (2,0.7) (3,1)`. The prompt must say how many points to add.",
    sample: `:: id=sample-cdf kp=sample d=3
? The number of failed solder joints $X$ on a board has this PMF:

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $P(X = x)$ | 0.1 | 0.3 | 0.4 | 0.2 |

The step at $x = 0$ is drawn. Add the points for $x = 1, 2, 3$ to build the CDF $F(x)$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 1 step 0.1 "F(x)"; steps; given (0,0.1)
**Answer:** (1,0.4) (2,0.8) (3,1)

**Solution:**
**Step:** $F(x)$ is the running total of the PMF: $F(0) = 0.1$, $F(1) = 0.1 + 0.3 = 0.4$, $F(2) = 0.4 + 0.4 = 0.8$, $F(3) = 0.8 + 0.2 = 1$.
**Step:** Place a point at each $x$ at that height. $F$ stays flat between the values and jumps at each one, by exactly that value's probability.`,
  },
  {
    id: "venn",
    label: "Shade a Venn diagram (tap regions)",
    syntax:
      "`**Venn:** A, B` (or `A, B, C`) draws the diagram. `**Answer:**` is a set expression over those sets: `\\cap` `\\cup` `\\setminus`, a trailing `'` for the complement, and parentheses (`&`, `|`, `-`, `~` also work). The student taps regions to shade exactly that set.",
    sample: `:: id=sample-venn kp=sample d=2
? Let $A$ be the sensors that fail the heat test and $B$ the sensors that fail the vibration test. Shade the sensors that fail the heat test but pass the vibration test.

**Venn:** A, B
**Answer:** A \\cap B'

**Solution:**
**Step:** Failing heat means inside circle $A$. Passing vibration means outside circle $B$, which is $B'$.
**Step:** "Both at once" is the intersection, $A \\cap B'$: the part of $A$ that does not overlap $B$.`,
  },
  {
    id: "tree",
    label: "Fill in a probability tree",
    syntax:
      "`**Tree:**` then one `- branch label => node label` per line, indented two spaces per level. Put the root's label after `**Tree:**` (e.g. `**Tree:** \\text{Chip}`); without one the root is a dot. Labels are LaTeX; write each blank as `\\blank{answer}` (alternates `\\blank{a|b}`). No `**Answer:**` lines.",
    sample: `:: id=sample-tree kp=sample d=3
? Supplier A provides $30\\%$ of the chips and supplier B the rest. $2\\%$ of A's chips and $5\\%$ of B's chips are defective ($D$). Complete the tree.

**Tree:** \\text{Chip}
- 0.3 => A
  - \\blank{0.02} => A \\cap D = \\blank{0.006}
  - 0.98 => A \\cap D'
- \\blank{0.7} => B
  - 0.05 => B \\cap D
  - 0.95 => B \\cap D'

**Solution:**
**Step:** The two suppliers cover every chip, so $P(B) = 1 - 0.3 = 0.7$.
**Step:** The branch after A is $P(D \\mid A) = 0.02$.
**Step:** Multiply along the path: $P(A \\cap D) = 0.3 \\cdot 0.02 = 0.006$.`,
  },
  {
    id: "logic",
    label: "Type a Boolean expression",
    syntax:
      "`**Logic:** A, B, C, D` lists the variables (2–4 letters, first = MSB); add `minimal sop` or `minimal pos` to require a minimal form (fewest terms, then literals). `**Answer:**` is an expression (`'` for NOT, `+` OR, letters side by side AND, `\\oplus`) or `m(…) d(…)` / `M(…)`. Graded by truth table; don't cares go either way.",
    sample: `:: id=sample-logic kp=sample d=3
? Simplify $F(A, B, C, D) = \\sum m(3, 7, 11, 12, 13, 14, 15)$ to a minimal sum of products.

**Logic:** A, B, C, D minimal sop
**Answer:** AB + CD

**Solution:**
**Step:** On the K-map, $m_{12}, m_{13}, m_{14}, m_{15}$ fill the column $AB = 11$, a quad that gives $AB$.
**Step:** $m_3, m_7, m_{11}, m_{15}$ fill the row $CD = 11$, a quad that gives $CD$.
**Step:** Every 1 is in one of the two quads, so $F = AB + CD$.`,
  },
  {
    id: "truth-table",
    label: "Fill in a truth table (tap cells)",
    syntax:
      "`**TruthTable:** x, y, z -> A, B, C` draws the input rows; the student taps each output cell (add `dontcare` to allow X). One `**Answer:**` per output, in order, e.g. `A = m(2,3,7)` (also `M(…)`, `d(…)` or an expression).",
    sample: `:: id=sample-truth-table kp=sample d=2
? A circuit has inputs $x, y, z$ and output $F$, which is $1$ when at least two of the inputs are $1$. Fill in the truth table.

**TruthTable:** x, y, z -> F
**Answer:** F = m(3, 5, 6, 7)

**Solution:**
**Step:** Count the 1s in each row: rows $011$, $101$, $110$ have two and row $111$ has three.
**Step:** So $F = 1$ in rows $3, 5, 6, 7$ and $0$ elsewhere.`,
  },
  {
    id: "kmap",
    label: "Fill in a K-map (tap cells)",
    syntax:
      "`**KMap:** A, B, C, D` draws the map (rows and columns in Gray order; 4 variables put AB across the top and CD down the side unless `rows=… cols=…` says otherwise; 3 put the first down the side). Add `dontcare` to allow X. `**Answer:**` is the function, e.g. `m(2,8,10,15) d(0,1,3,7)`.",
    sample: `:: id=sample-kmap kp=sample d=2
? Plot $F(A, B, C, D) = \\sum m(2, 8, 10, 15) + \\sum d(0, 1, 3, 7)$ on the K-map.

**KMap:** A, B, C, D dontcare
**Answer:** m(2, 8, 10, 15) d(0, 1, 3, 7)

**Solution:**
**Step:** Each minterm's number in binary is $ABCD$: $m_2 = 0010$ sits in column $AB = 00$, row $CD = 10$.
**Step:** Enter 1 for $m_2, m_8, m_{10}, m_{15}$ and X for $m_0, m_1, m_3, m_7$.`,
  },
  {
    id: "kmap-group",
    label: "Loop the groups of a K-map",
    syntax:
      "`**KMap:** A, B, C, D group` shows the map of the `**Answer:**` function and the student loops the 1s (`group pos`: the 0s). Graded as a minimal cover: every loop a rectangle of 1, 2, 4 or 8 cells, every 1 covered, and as few loops and literals as possible.",
    sample: `:: id=sample-kmap-group kp=sample d=3
? Loop the groups for a minimal sum of products of $F = \\sum m(2, 8, 10, 15) + \\sum d(0, 1, 3, 7)$.

**KMap:** A, B, C, D group
**Answer:** m(2, 8, 10, 15) d(0, 1, 3, 7)

**Solution:**
**Step:** The four corners $m_0, m_2, m_8, m_{10}$ form one quad, using the don't care $m_0$: it gives $\\overline{B}\\,\\overline{D}$.
**Step:** $m_{15}$ pairs with the don't care $m_7$: it gives $BCD$.
**Step:** The other don't cares are not needed, so $F = \\overline{B}\\,\\overline{D} + BCD$.`,
  },
]

/** A one-KP topic around an item block, so `parseTopic` reads it as practice. */
export function sampleTopicMarkdown(itemBlock: string): string {
  return `---
topic: sample
title: Sample
order: 1
kps:
  - key: sample
    title: Sample
---

# Lesson: full
:: id=sample-lesson minutes=1 title="Sample"

## Sample
:: role=tutorial

A stand-in lesson; topics need one.

---

## Example
:: role=example kp=sample

$1 + 1 = 2$.

---

:: role=check kp=sample id=sample-check
? $1 + 1 =$

**Answer:** 2
**Explain:** One and one.

# Practice

${itemBlock.trim()}
`
}

/** Lines `sampleTopicMarkdown` puts before the item block. */
export const SAMPLE_LINE_OFFSET = sampleTopicMarkdown("\u0000").split("\n").indexOf("\u0000")
