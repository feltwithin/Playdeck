---
topic: infinite-limits
title: Infinite limits and vertical asymptotes
order: 310
kps:
  - key: infinite-limits
    title: "Deciding the sign of an infinite limit and locating vertical asymptotes"
    prerequisites: [one-sided-limits/one-sided-limits]
---

# Lesson: full
:: id=infinite-limits-lesson minutes=13 title="Infinite limits and vertical asymptotes"

## Non-zero over zero
:: role=tutorial kp=infinite-limits

We write $\lim_{x \to a} f(x) = \infty$ if $f(x)$ becomes **arbitrarily large** as $x$ approaches $a$, and $-\infty$ if it becomes arbitrarily large and negative. An infinite limit is a way of saying *how* the limit fails to exist.

The line $x = a$ is a **vertical asymptote** of $f$ if at least one one-sided limit at $a$ is $\infty$ or $-\infty$.

The cue: substituting gives **a non-zero number over $0$**. Then the limit is infinite, and only the **sign** is left to find:

1. find the sign of the numerator near $a$;
2. find the sign of the small denominator on the side you approach from;
3. combine the signs.

(If substituting gives $\frac00$ instead, it is a different problem: simplify first.)

---

## Example: signs near an asymptote
:: role=example kp=infinite-limits id=infinite-limits-sec1

Find $\lim_{x \to 3^+} \dfrac{2x}{x - 3}$ and $\lim_{x \to 3^-} \dfrac{2x}{x - 3}$.

**Step 1: substitute.** At $x = 3$ we get $\frac{6}{0}$: non-zero over zero, so both limits are infinite.

**Step 2: the numerator.** Near $3$, $2x \approx 6 > 0$.

**Step 3: from the right.** For $x > 3$, $x - 3$ is a small positive number, and positive over small positive is large positive: the limit is $\infty$.

**Step 4: from the left.** For $x < 3$, $x - 3$ is small and negative: the limit is $-\infty$. So $x = 3$ is a vertical asymptote, approached upward on one side and downward on the other.

---

:: role=check kp=infinite-limits id=infinite-limits-check-1a
? Find $\lim_{x \to 5^-} \dfrac{x + 1}{x - 5}$.

1. $\infty$
2. $-\infty$
3. $0$
4. $\frac65$
5. $1$

**Correct:** 2

**Solution:**
**Step:** At $x = 5$ the top is $6 > 0$ and the bottom is $0$, so the limit is infinite. From the left, $x - 5 < 0$, so positive over small negative gives $-\infty$.

---

:: role=check kp=infinite-limits id=infinite-limits-check-1b
? Find $\lim_{x \to 1} \dfrac{2 - x}{(x - 1)^2}$.

1. $\infty$
2. $-\infty$
3. It does not exist, because the sides have opposite signs.
4. $1$
5. $0$

**Correct:** 1

**Solution:**
**Step:** The top approaches $1 > 0$. The bottom $(x - 1)^2$ is positive on **both** sides, since it is a square. So both one-sided limits are $\infty$, and the two-sided limit is $\infty$.

---

## Finding vertical asymptotes
:: role=tutorial kp=infinite-limits

For a rational function, vertical asymptotes can only occur where the **denominator is $0$**. But not every such point is an asymptote:

1. factor the numerator and the denominator;
2. cancel any common factor; a cancelled factor gives a **hole**, not an asymptote;
3. the zeros of the denominator that remain are the vertical asymptotes.

For $\tan x = \frac{\sin x}{\cos x}$ and similar trigonometric functions, look for the zeros of the denominator in the same way.

---

## Example: asymptote or hole?
:: role=example kp=infinite-limits id=infinite-limits-sec2

Find the vertical asymptotes of $f(x) = \dfrac{x^2 - 3x}{x^2 - 9}$.

**Step 1: factor.** $f(x) = \dfrac{x(x - 3)}{(x - 3)(x + 3)}$.

**Step 2: cancel.** For $x \ne 3$, $f(x) = \dfrac{x}{x + 3}$. At $x = 3$ the limit is $\frac{3}{6} = \frac12$: a **hole**, not an asymptote.

**Step 3: what remains.** The denominator $x + 3$ is $0$ at $x = -3$, where the top is $-3 \ne 0$: non-zero over zero.

**Step 4: conclude.** The only vertical asymptote is $x = -3$. From the right of $-3$ the quotient is negative over small positive, so $f \to -\infty$; from the left it tends to $\infty$.

---

:: role=check kp=infinite-limits id=infinite-limits-check-2a
? Find the vertical asymptote of $f(x) = \dfrac{x^2 - 4}{x^2 - x - 2}$.

**Answer:** -1

**Solution:**
**Step:** $\frac{(x - 2)(x + 2)}{(x - 2)(x + 1)} = \frac{x + 2}{x + 1}$ for $x \ne 2$. The factor $x - 2$ cancels (a hole at $x = 2$), so the asymptote is $x = -1$.

---

:: role=check kp=infinite-limits id=infinite-limits-check-2b
? **From Stewart §1.5 #40.** The function $f(x) = \dfrac{x^2 + 1}{3x - 2x^2}$ has two vertical asymptotes. Enter them.

**Input:**
**Answer:** 0
**Input:**
**Answer:** \frac{3}{2}
**Order:** any

**Solution:**
**Step:** The denominator $x(3 - 2x)$ is $0$ at $x = 0$ and $x = \frac32$. The top $x^2 + 1$ is never $0$, so nothing cancels and both are asymptotes.

---

# Lesson: recap
:: id=infinite-limits-recap minutes=3

## Method
:: role=tutorial kp=infinite-limits

Non-zero over zero means an infinite limit. Find its sign from the sign of the top and the sign of the small bottom on the chosen side. A squared denominator is positive on both sides.

Vertical asymptotes of a rational function: factor, cancel common factors (those give holes), and take the remaining zeros of the denominator.

Example: $\lim_{x \to 2^-} \frac{1}{x - 2} = -\infty$ and $\lim_{x \to 2^+} \frac{1}{x - 2} = \infty$.
