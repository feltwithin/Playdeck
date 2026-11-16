---
topic: types-of-discontinuity
title: Types of discontinuity
order: 390
kps:
  - key: types-of-discontinuity
    title: "Classifying a discontinuity as removable, jump or infinite, and removing a removable one"
    prerequisites: [continuity-at-a-point/continuity-at-a-point, limits-by-factoring/limits-by-factoring]
---

# Lesson: full
:: id=discontinuity-types-lesson minutes=12 title="Types of discontinuity"

## Three kinds
:: role=tutorial kp=types-of-discontinuity

When $f$ is discontinuous at $a$, the way it fails tells us its kind:

- **removable**: $\lim_{x \to a} f(x) = L$ exists, but $f(a)$ is undefined or $\ne L$. The graph has a **hole**. Redefining $f(a) = L$ removes the discontinuity.
- **jump**: both one-sided limits exist but are **different**. The graph jumps from one height to another.
- **infinite**: at least one one-sided limit is $\pm\infty$. The graph has a vertical asymptote.

To classify: compute the two one-sided limits. Equal and finite → removable; finite but different → jump; infinite → infinite. Then compare with $f(a)$ if needed.

---

## Example: classifying three points
:: role=example kp=types-of-discontinuity id=discontinuity-types-sec1

Classify the discontinuities of $f(x) = \dfrac{x^2 - 4}{x^2 - 3x + 2}$.

**Step 1: where.** The bottom $(x - 1)(x - 2)$ is $0$ at $x = 1$ and $x = 2$; $f$ is undefined at both.

**Step 2: simplify.** $f(x) = \dfrac{(x - 2)(x + 2)}{(x - 1)(x - 2)} = \dfrac{x + 2}{x - 1}$ for $x \ne 2$.

**Step 3: at $x = 2$.** The limit is $\frac{4}{1} = 4$, finite: a **removable** discontinuity (a hole at $(2, 4)$).

**Step 4: at $x = 1$.** The simplified form gives $\frac{3}{0}$: non-zero over zero, so the limits are infinite: an **infinite** discontinuity (asymptote $x = 1$).

---

:: role=check kp=types-of-discontinuity id=discontinuity-types-check-1a
? What kind of discontinuity does $g(x) = \dfrac{\lvert x \rvert}{x}$ have at $x = 0$?

1. Removable
2. Jump
3. Infinite
4. None: $g$ is continuous at $0$.
5. Removable, with $g(0) = 0$.

**Correct:** 2

**Solution:**
**Step:** From the right $g = 1$, from the left $g = -1$. Both one-sided limits exist but differ, so it is a jump of height $2$.

---

:: role=check kp=types-of-discontinuity id=discontinuity-types-check-1b
? The function $f(x) = \dfrac{x^2 - 9}{x - 3}$ has a removable discontinuity at $3$. What value should $f(3)$ get to remove it?

**Answer:** 6

**Solution:**
**Step:** $f(x) = x + 3$ for $x \ne 3$, so $\lim_{x \to 3} f(x) = 6$. Defining $f(3) = 6$ fills the hole.

---

## Jumps in real-life staircases
:: role=tutorial kp=types-of-discontinuity

Prices that change in steps (per started minute, per started kilogram, a toll that changes at rush hour) are **piecewise constant**. Their graphs are staircases, and every step edge is a **jump discontinuity**: both one-sided limits exist, but they differ by the step height.

To find the jumps: write the function piece by piece, then list the break points where the price changes. Between break points the function is constant, hence continuous.

---

## Example: a telephone charge
:: role=example kp=types-of-discontinuity id=discontinuity-types-sec2

A call costs $\$0.08$ for the first minute or part of it, and $\$0.04$ for each further minute or part of one. Where is the charge $f(t)$ discontinuous, for $0 < t \le 3.5$?

**Step 1: the pieces.** $f(t) = 0.08$ on $(0, 1]$, $0.12$ on $(1, 2]$, $0.16$ on $(2, 3]$, $0.20$ on $(3, 3.5]$.

**Step 2: at $t = 1$.** From the left the charge is $0.08$, from the right $0.12$: a jump.

**Step 3: the other break points.** The same happens at $t = 2$ and $t = 3$.

**Step 4: conclude.** Jump discontinuities at $t = 1, 2, 3$; continuous elsewhere in $(0, 3.5]$.

---

:: role=check kp=types-of-discontinuity id=discontinuity-types-check-2a
? In the telephone example, what is the height of each jump, in dollars?

**Answer:** 0.04

**Solution:**
**Step:** Each step edge raises the charge by one further minute's price, $0.04$ dollars: for example from $0.08$ to $0.12$ at $t = 1$.

---

:: role=check kp=types-of-discontinuity id=discontinuity-types-check-2b
? **From Stewart §1.8 #9.** A toll road charges $\$7$ between 7:00 and 10:00 am and between 4:00 and 7:00 pm, and $\$5$ at other times. As a function of the time $t$ (hours after midnight), how many discontinuities does the toll have during one day?

**Answer:** 4

**Solution:**
**Step:** The toll changes price at $t = 7, 10, 16, 19$; each change is a jump. Between them it is constant, so there are $4$ jump discontinuities.

---

# Lesson: recap
:: id=discontinuity-types-recap minutes=2

## Method
:: role=tutorial kp=types-of-discontinuity

Compute the one-sided limits. Equal and finite → **removable** (redefine $f(a)$ as the limit). Finite but different → **jump**. Infinite → **infinite** (vertical asymptote).

Staircase prices jump at every price change.

Example: $\frac{x^4 - 1}{x - 1}$ at $1$ is removable: $\lim = 1 + 1 + 1 + 1 = 4$.
