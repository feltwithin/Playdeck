---
topic: one-sided-limits
title: Limits and one-sided limits
order: 300
kps:
  - key: one-sided-limits
    title: "Finding one-sided limits and deciding whether a limit exists, for piecewise and absolute-value functions"
    prerequisites: [piecewise-functions/piecewise-functions]
---

# Lesson: full
:: id=one-sided-limits-lesson minutes=15 title="Limits and one-sided limits"

## What a limit means
:: role=tutorial kp=one-sided-limits

We write

$$\lim_{x \to a} f(x) = L$$

if the values $f(x)$ get as close to $L$ as we like when $x$ is close enough to $a$, **but not equal to $a$**. The limit describes the approach, not the arrival: $f(a)$ may be different from $L$, or not defined at all.

For example, $f(x) = \dfrac{x^2 - 4}{x - 2}$ is undefined at $2$, but for $x \ne 2$ it equals $x + 2$, so $\lim_{x \to 2} f(x) = 4$.

**One-sided limits** let $x$ approach from one side only:

- $\lim_{x \to a^-} f(x)$: $x < a$, from the **left**;
- $\lim_{x \to a^+} f(x)$: $x > a$, from the **right**.

The two-sided limit exists **exactly when both one-sided limits exist and are equal**; then it is their common value. If they differ, we write "does not exist" (DNE).

---

## Example: a piecewise limit
:: role=example kp=one-sided-limits id=one-sided-limits-sec1

Let $f(x) = \begin{cases} x^2 - 3, & x \le 1, \\ 8, & x > 1. \end{cases}$ Find $\lim_{x \to 1} f(x)$.

**Step 1: why sides.** The formula changes at $x = 1$, so the two sides must be checked separately.

**Step 2: from the left.** For $x < 1$, $f(x) = x^2 - 3$, which approaches $1 - 3 = -2$. So $\lim_{x \to 1^-} f(x) = -2$.

**Step 3: from the right.** For $x > 1$, $f(x) = 8$. So $\lim_{x \to 1^+} f(x) = 8$.

**Step 4: compare.** $-2 \ne 8$, so $\lim_{x \to 1} f(x)$ **does not exist**. The value $f(1) = -2$ does not change this: the limit never looks at $f(a)$ itself.

---

:: role=check kp=one-sided-limits id=one-sided-limits-check-1a
? Let $g(x) = \begin{cases} 2x + 1, & x < 2, \\ x^2 + 1, & x \ge 2. \end{cases}$ Find $\lim_{x \to 2} g(x)$.

**Answer:** 5

**Solution:**
**Step:** From the left, $2x + 1 \to 5$; from the right, $x^2 + 1 \to 5$. Both sides agree, so the limit exists and equals $5$.

---

:: role=check kp=one-sided-limits id=one-sided-limits-check-1b
? **From Stewart §1.5 #2.** Suppose $\lim_{x \to 1^-} f(x) = 3$ and $\lim_{x \to 1^+} f(x) = 7$. Which statement is true?

1. $\lim_{x \to 1} f(x) = 5$, the average of the two.
2. $\lim_{x \to 1} f(x) = 7$.
3. $\lim_{x \to 1} f(x)$ does not exist, because the one-sided limits differ.
4. $\lim_{x \to 1} f(x)$ exists only if $f(1)$ is defined.
5. $\lim_{x \to 1} f(x) = 3$.

**Correct:** 3

**Solution:**
**Step:** A two-sided limit needs both one-sided limits to be equal. Here $3 \ne 7$, so it does not exist. Averaging (option 1) is not a rule, and $f(1)$ plays no role (option 4).

---

## Absolute values split the approach
:: role=tutorial kp=one-sided-limits

An absolute value $\lvert u \rvert$ behaves differently on the two sides of the point where $u = 0$: it equals $u$ on one side and $-u$ on the other. So a limit at such a point is a one-sided problem.

Remove the bars on each side separately, cancel what you can, and compare the two results. The classic case is

$$\frac{\lvert x \rvert}{x} = \begin{cases} 1, & x > 0, \\ -1, & x < 0, \end{cases}$$

so $\lim_{x \to 0^+} \frac{\lvert x \rvert}{x} = 1$, $\lim_{x \to 0^-} \frac{\lvert x \rvert}{x} = -1$, and the two-sided limit does not exist.

---

## Example: a quotient with an absolute value
:: role=example kp=one-sided-limits id=one-sided-limits-sec2

Find $\lim_{x \to -6^-} \dfrac{2x + 12}{\lvert x + 6 \rvert}$ and $\lim_{x \to -6^+} \dfrac{2x + 12}{\lvert x + 6 \rvert}$.

**Step 1: where the bars switch.** The inside $x + 6$ is $0$ at $x = -6$, so treat the sides separately. Note $2x + 12 = 2(x + 6)$.

**Step 2: from the right** ($x > -6$). $x + 6 > 0$, so $\lvert x + 6 \rvert = x + 6$ and the quotient is $\frac{2(x + 6)}{x + 6} = 2$. The limit is $2$.

**Step 3: from the left** ($x < -6$). $x + 6 < 0$, so $\lvert x + 6 \rvert = -(x + 6)$ and the quotient is $-2$. The limit is $-2$.

**Step 4: conclude.** The one-sided limits are $-2$ and $2$, so the two-sided limit at $-6$ does not exist.

---

:: role=check kp=one-sided-limits id=one-sided-limits-check-2a
? Find $\lim_{x \to 3} \big(2x + \lvert x - 3 \rvert\big)$.

**Answer:** 6

**Solution:**
**Step:** Both $2x$ and $\lvert x - 3 \rvert$ approach their values at $3$ from either side: $2x \to 6$ and $\lvert x - 3 \rvert \to 0$. So the limit is $6$; here the bars cause no split, because nothing is divided by them.

---

:: role=check kp=one-sided-limits id=one-sided-limits-check-2b
? Find $\lim_{x \to 4^-} \dfrac{4 - x}{\lvert 4 - x \rvert}$.

**Answer:** 1

**Solution:**
**Step:** For $x < 4$, $4 - x > 0$, so $\lvert 4 - x \rvert = 4 - x$ and the quotient is $1$. From the right it would be $-1$.

---

# Lesson: recap
:: id=one-sided-limits-recap minutes=3

## Method
:: role=tutorial kp=one-sided-limits

$\lim_{x \to a} f(x)$ describes $f$ near $a$, not at $a$. The limit exists exactly when $\lim_{x \to a^-}$ and $\lim_{x \to a^+}$ exist and agree.

At a break point of a piecewise function, or where the inside of $\lvert \cdot \rvert$ is $0$, compute each side with its own formula, then compare.

Example: $\lfloor x \rfloor$ at $x = 2$: from the left the value is $1$, from the right $2$, so the limit does not exist.
