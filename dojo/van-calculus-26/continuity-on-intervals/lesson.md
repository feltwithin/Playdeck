---
topic: continuity-on-intervals
title: Continuity on intervals and where a function is continuous
order: 400
kps:
  - key: continuity-on-intervals
    title: "Finding where a function is continuous, one-sided continuity at break points, and limits by continuity"
    prerequisites: [types-of-discontinuity/types-of-discontinuity, domain-and-range/domain-and-range]
---

# Lesson: full
:: id=continuity-intervals-lesson minutes=14 title="Continuity on intervals and where a function is continuous"

## Continuous functions and their domains
:: role=tutorial kp=continuity-on-intervals

$f$ is **continuous from the right** at $a$ if $\lim_{x \to a^+} f(x) = f(a)$, and **from the left** if $\lim_{x \to a^-} f(x) = f(a)$. $f$ is continuous **on an interval** if it is continuous at every point of it (one-sided at an included end point).

The basic facts:

- polynomials, rational functions, roots, exponentials, logarithms and trigonometric functions are continuous **on their domains**;
- sums, differences, products, quotients (where the bottom is not $0$) and compositions of continuous functions are continuous.

So for a formula built from these, "where is $f$ continuous?" has the same answer as "what is its domain?". And at any point of continuity, a limit is found by **substitution**: $\lim_{x \to a} f(x) = f(a)$.

---

## Example: where is it continuous?
:: role=example kp=continuity-on-intervals id=continuity-intervals-sec1

Where is $f(x) = \dfrac{\tan x}{\sqrt{4 - x^2}}$ continuous?

**Step 1: the principle.** $f$ is built from continuous functions, so it is continuous exactly on its domain.

**Step 2: the root.** $\sqrt{4 - x^2}$ needs $4 - x^2 \ge 0$, and in the denominator it must be non-zero: $4 - x^2 > 0$, so $-2 < x < 2$.

**Step 3: the tangent.** $\tan x$ is undefined at $x = \pm\frac{\pi}{2}$, which lie in $(-2, 2)$ since $\frac{\pi}{2} \approx 1.57$.

**Step 4: answer.** $f$ is continuous on $\left(-2, -\frac{\pi}{2}\right) \cup \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, 2\right)$.

---

:: role=check kp=continuity-on-intervals id=continuity-intervals-check-1a
? **From Stewart §1.8 #36.** Find $\lim_{x \to \pi} \sin(x + \sin x)$.

**Answer:** 0

**Solution:**
**Step:** The function is a composition of continuous functions, defined at $\pi$, so substitute: $\sin(\pi + \sin\pi) = \sin(\pi + 0) = 0$.

---

:: role=check kp=continuity-on-intervals id=continuity-intervals-check-1b
? **From Stewart §1.8 #26.** At which two numbers is $f(x) = \dfrac{x^2 + 1}{2x^2 - x - 1}$ discontinuous? Enter them.

**Input:**
**Answer:** 1
**Input:**
**Answer:** -\frac{1}{2}
**Order:** any

**Solution:**
**Step:** A rational function is continuous on its domain. The bottom $2x^2 - x - 1 = (2x + 1)(x - 1)$ is $0$ at $x = -\frac12$ and $x = 1$; those are the discontinuities.

---

## Break points of piecewise functions
:: role=tutorial kp=continuity-on-intervals

For a piecewise function whose pieces are continuous on their own intervals, the only possible discontinuities are the **break points**. At each break point $a$:

1. compute $f(a)$ with the piece that contains $a$;
2. compute the left and right limits with their pieces;
3. if they all agree, $f$ is continuous at $a$; if not, say from which side (if any) $f$ is continuous: the side whose limit equals $f(a)$.

---

## Example: one-sided continuity
:: role=example kp=continuity-on-intervals id=continuity-intervals-sec2

Let $f(x) = x^2$ for $x < -1$, $f(x) = x$ for $-1 \le x \le 1$, $f(x) = \frac1x + 1$ for $x > 1$. Where is $f$ discontinuous, and from which side is it continuous there?

**Step 1: the pieces.** Each piece is continuous on its interval ($\frac1x + 1$ is fine for $x > 1$). Check the break points $-1$ and $1$.

**Step 2: at $-1$.** Left: $x^2 \to 1$. Right: $x \to -1$. Value $f(-1) = -1$. A jump; the value matches the right side, so $f$ is continuous **from the right** at $-1$.

**Step 3: at $1$.** Left: $x \to 1$. Right: $\frac1x + 1 \to 2$. Value $f(1) = 1$. A jump; continuous **from the left** at $1$.

**Step 4: answer.** Discontinuous at $-1$ (right-continuous) and at $1$ (left-continuous); continuous everywhere else.

---

:: role=check kp=continuity-on-intervals id=continuity-intervals-check-2a
? **From Stewart §1.8 #42.** Let $f(x) = x^2 + 1$ for $x \le 1$, $f(x) = 3 - x$ for $1 < x \le 4$, $f(x) = \sqrt{x}$ for $x > 4$. At which number is $f$ discontinuous?

**Answer:** 4

**Solution:**
**Step:** At $1$: left $2$, right $2$, value $2$: continuous. At $4$: left $3 - 4 = -1$, right $\sqrt4 = 2$: a jump. $f(4) = -1$, so $f$ is continuous from the left there.

---

:: role=check kp=continuity-on-intervals id=continuity-intervals-check-2b
? In the previous question, from which side is $f$ continuous at its discontinuity?

1. From the left only.
2. From the right only.
3. From both sides.
4. From neither side.
5. It depends on the value of $\sqrt{4}$.

**Correct:** 1

**Solution:**
**Step:** $f(4) = 3 - 4 = -1$ (middle piece, since $\le 4$), which equals the left limit $-1$ but not the right limit $2$. So $f$ is continuous from the left only.

---

# Lesson: recap
:: id=continuity-intervals-recap minutes=3

## Method
:: role=tutorial kp=continuity-on-intervals

Formulas built from standard functions are continuous on their domains, so find the domain. At points of continuity, limits are values: substitute.

Piecewise: check only the break points. Continuous from the side whose limit equals $f(a)$.

Example: $\sqrt{1 + \frac1x}$ is continuous on $(-\infty, -1] \cup (0, \infty)$.
