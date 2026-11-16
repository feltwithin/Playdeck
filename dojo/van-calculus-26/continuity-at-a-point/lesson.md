---
topic: continuity-at-a-point
title: Continuity at a point
order: 380
kps:
  - key: continuity-at-a-point
    title: "Checking the three conditions for continuity at a point, including for piecewise functions"
    prerequisites: [one-sided-limits/one-sided-limits, limit-laws/limit-laws]
---

# Lesson: full
:: id=continuity-point-lesson minutes=12 title="Continuity at a point"

## Three conditions
:: role=tutorial kp=continuity-at-a-point

A function $f$ is **continuous at $a$** if

$$\lim_{x \to a} f(x) = f(a).$$

This one equation packs **three conditions**:

1. $f(a)$ is defined;
2. $\lim_{x \to a} f(x)$ exists (both one-sided limits exist and agree);
3. the two are equal.

If any condition fails, $f$ is **discontinuous** at $a$. Intuitively, a continuous function's graph can be drawn near $a$ without lifting the pen: no hole, no jump, no blow-up.

For a piecewise function, the only suspicious points are the **break points**; there, check the three conditions using the correct piece for each side and for $f(a)$.

---

## Example: a piecewise function
:: role=example kp=continuity-at-a-point id=continuity-point-sec1

Let $f(x) = \begin{cases} x^2, & x < -1, \\ x, & -1 \le x \le 1. \end{cases}$ Is $f$ continuous at $x = -1$?

**Step 1: condition 1.** $f(-1)$ uses the second piece ($-1 \le -1$): $f(-1) = -1$. Defined.

**Step 2: condition 2, left side.** For $x < -1$, $f(x) = x^2 \to 1$.

**Step 3: condition 2, right side.** For $x > -1$, $f(x) = x \to -1$. The sides differ ($1 \ne -1$), so the limit does not exist.

**Step 4: verdict.** Condition 2 fails, so $f$ is discontinuous at $-1$: the graph jumps there.

---

:: role=check kp=continuity-at-a-point id=continuity-point-check-1a
? Let $f(x) = \begin{cases} 1 - x^2, & x \le 1, \\ \sqrt{x - 1}, & x > 1. \end{cases}$ What is $\lim_{x \to 1} f(x)$, and is $f$ continuous at $1$?

1. The limit is $0$, and $f$ is continuous at $1$.
2. The limit is $0$, but $f$ is not continuous at $1$.
3. The limit does not exist.
4. The limit is $1$, and $f$ is continuous at $1$.
5. $f(1)$ is undefined.

**Correct:** 1

**Solution:**
**Step:** Left: $1 - x^2 \to 0$. Right: $\sqrt{x - 1} \to 0$. So the limit is $0$, and $f(1) = 1 - 1 = 0$ (first piece). All three conditions hold.

---

:: role=check kp=continuity-at-a-point id=continuity-point-check-1b
? **From Stewart §1.8 #17.** Why is $f(x) = \dfrac{1}{x + 2}$ discontinuous at $x = -2$?

1. Because $\lim_{x \to -2} f(x) = 0$.
2. Because $f(-2)$ is not defined.
3. Because $f(-2) = 1$.
4. Because $f$ is a rational function.
5. Because the one-sided limits are both $\infty$.

**Correct:** 2

**Solution:**
**Step:** Condition 1 fails first: $f(-2)$ would divide by $0$, so it is undefined. (The limit fails too, but one failed condition is enough.)

---

## Continuity by the definition
:: role=tutorial kp=continuity-at-a-point

To **show** that a function is continuous at $a$ by the definition, compute the limit with the limit laws and compare it with the value. For polynomials, rational functions, roots and their combinations at points of their domains, the limit laws give $\lim_{x \to a} f(x) = f(a)$ immediately.

When a value $f(a)$ has been **assigned separately** (as in "$f(x) = \dots$ for $x \ne a$ and $f(a) = c$"), condition 3 is the real test: is $c$ equal to the limit?

---

## Example: an assigned value
:: role=example kp=continuity-at-a-point id=continuity-point-sec2

Let $f(x) = \dfrac{x^2 - x}{x^2 - 1}$ for $x \ne 1$, and $f(1) = 1$. Is $f$ continuous at $1$?

**Step 1: condition 1.** $f(1) = 1$ is defined.

**Step 2: condition 2.** $\frac{x(x - 1)}{(x - 1)(x + 1)} = \frac{x}{x + 1}$ for $x \ne 1$, so the limit is $\frac12$. It exists.

**Step 3: condition 3.** $\frac12 \ne 1$, so the limit and the value differ.

**Step 4: verdict.** Discontinuous at $1$: the graph has a hole at $\left(1, \frac12\right)$ and a stray dot at $(1, 1)$.

---

:: role=check kp=continuity-at-a-point id=continuity-point-check-2a
? **From Stewart §1.8 #22.** Let $f(x) = \dfrac{2x^2 - 5x - 3}{x - 3}$ for $x \ne 3$, and $f(3) = 6$. Find $\lim_{x \to 3} f(x)$.

**Answer:** 7

**Solution:**
**Step:** $2x^2 - 5x - 3 = (2x + 1)(x - 3)$, so $f(x) = 2x + 1$ for $x \ne 3$, which tends to $7$. Since $7 \ne f(3) = 6$, $f$ is discontinuous at $3$.

---

:: role=check kp=continuity-at-a-point id=continuity-point-check-2b
? **From Stewart §1.8 #12.** Let $g(t) = \dfrac{t^2 + 5t}{2t + 1}$. Find $\lim_{t \to 2} g(t)$, which equals $g(2)$.

**Answer:** \frac{14}{5}

**Solution:**
**Step:** The denominator at $2$ is $5 \ne 0$, so by the limit laws $\lim g = \frac{4 + 10}{5} = \frac{14}{5} = g(2)$: $g$ is continuous at $2$.

---

# Lesson: recap
:: id=continuity-point-recap minutes=2

## Method
:: role=tutorial kp=continuity-at-a-point

Continuous at $a$: $f(a)$ defined, $\lim_{x \to a} f(x)$ exists, and they are equal. Check at break points of piecewise functions and at points where a value was assigned separately.

Example: $f(x) = \cos x$ for $x < 0$, $f(0) = 0$, $1 - x^2$ for $x > 0$: the limit at $0$ is $1$, but $f(0) = 0$, so $f$ is discontinuous at $0$.
