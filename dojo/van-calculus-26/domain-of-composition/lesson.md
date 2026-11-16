---
topic: domain-of-composition
title: The domain of a composition
order: 200
kps:
  - key: domain-of-composition
    title: "Finding the domain of f(g(x)) from the domains of g and f"
    prerequisites: [combining-and-composing/combining-and-composing]
---

# Lesson: full
:: id=domain-of-composition-lesson minutes=12 title="The domain of a composition"

## Two conditions, not one
:: role=tutorial kp=domain-of-composition

The domain of $f \circ g$ is the set of $x$ for which **both steps** work:

$$D(f \circ g) = \{\, x \in D(g) \mid g(x) \in D(f) \,\}.$$

1. $x$ must be a legal input of the **inner** function $g$;
2. the output $g(x)$ must be a legal input of the **outer** function $f$.

Do not read the domain only off the simplified formula. Simplifying can hide the first condition, as the second example below shows.

---

## Example: a root of a line
:: role=example kp=domain-of-composition id=domain-of-composition-sec1

Let $f(x) = \sqrt{x + 1}$ and $g(x) = 4x - 3$. Find $f \circ g$ and its domain.

**Step 1: the formula.** $f(g(x)) = \sqrt{(4x - 3) + 1} = \sqrt{4x - 2}$.

**Step 2: condition 1.** $g$ is a line, defined for every $x$: no restriction.

**Step 3: condition 2.** The output $g(x)$ must be in $D(f) = [-1, \infty)$: $4x - 3 \ge -1$, so $4x \ge 2$ and $x \ge \frac12$.

**Step 4: the domain.** $D(f \circ g) = \left[\frac12, \infty\right)$, which matches what the root $\sqrt{4x - 2}$ needs ✓.

---

:: role=check kp=domain-of-composition id=domain-of-composition-check-1a
? With $f(x) = \sqrt{x + 1}$ and $g(x) = 4x - 3$ as in the example, the domain of $g \circ f$ is $[c, \infty)$. Find $c$.

**Answer:** -1

**Solution:**
**Step:** $g(f(x)) = 4\sqrt{x + 1} - 3$. The inner $f$ needs $x \ge -1$, and the outer $g$ accepts every output. So the domain is $[-1, \infty)$ and $c = -1$.

---

:: role=check kp=domain-of-composition id=domain-of-composition-check-1b
? Let $f(x) = \dfrac{1}{x}$ and $g(x) = x - 5$. Which single number is not in the domain of $f \circ g$?

**Answer:** 5

**Solution:**
**Step:** $g$ accepts every $x$; then $g(x)$ must be in $D(f)$, so $x - 5 \ne 0$, that is $x \ne 5$. Indeed $f(g(x)) = \frac{1}{x - 5}$.

---

## When the formula hides a condition
:: role=tutorial kp=domain-of-composition

Sometimes the composed formula, once simplified, looks defined for more $x$ than it really is. The inner function's restriction is still there, because the machine runs $g$ **first**.

For instance, $f(x) = x^2 - 1$ and $g(x) = \sqrt{x - 1}$ give

$$f(g(x)) = \big(\sqrt{x - 1}\big)^2 - 1 = x - 2.$$

The line $x - 2$ alone would accept every $x$, but $g$ needs $x \ge 1$ first. So the domain is $[1, \infty)$, and the graph of $f \circ g$ is only a half-line.

---

## Example: a fraction inside a fraction
:: role=example kp=domain-of-composition id=domain-of-composition-sec2

Let $f(x) = x + \dfrac1x$ and $g(x) = \dfrac{x + 1}{x + 2}$. Find the values excluded from the domain of $f \circ g$.

**Step 1: condition 1.** $g$ divides by $x + 2$, so $x \ne -2$.

**Step 2: condition 2.** $f$ divides by its input, so $g(x) \ne 0$: $\frac{x + 1}{x + 2} \ne 0$ means $x \ne -1$.

**Step 3: the formula.** $f(g(x)) = \dfrac{x + 1}{x + 2} + \dfrac{x + 2}{x + 1}$, which indeed divides by both $x + 2$ and $x + 1$.

**Step 4: the domain.** All real $x$ except $-2$ and $-1$.

---

:: role=check kp=domain-of-composition id=domain-of-composition-check-2a
? Let $f(x) = x^2 - 1$ and $g(x) = \sqrt{x - 1}$. The domain of $f \circ g$ is $[c, \infty)$. Find $c$.

**Answer:** 1

**Solution:**
**Step:** $f(g(x)) = x - 2$ looks defined everywhere, but $g$ runs first and needs $x - 1 \ge 0$. So the domain is $[1, \infty)$ and $c = 1$.

---

:: role=check kp=domain-of-composition id=domain-of-composition-check-2b
? Let $f(x) = \sqrt{x}$ and $g(x) = x^2 - 4$. What is the domain of $f \circ g$?

1. $[2, \infty)$
2. $[-2, 2]$
3. $(-\infty, -2] \cup [2, \infty)$
4. $[0, \infty)$
5. $\mathbb{R}$

**Correct:** 3

**Solution:**
**Step:** $g$ accepts all $x$, and $f$ needs $g(x) \ge 0$: $x^2 \ge 4$, so $x \le -2$ or $x \ge 2$. Option 2 is where $x^2 - 4$ is **negative**.

---

# Lesson: recap
:: id=domain-of-composition-recap minutes=3

## Method
:: role=tutorial kp=domain-of-composition

$D(f \circ g)$: $x$ must be in $D(g)$, **and** $g(x)$ must be in $D(f)$. Check both, even if the simplified formula looks friendlier.

Example: $f(x) = \frac{x}{1 + x}$, $g(x) = \frac{x}{1 + x}$: $g$ needs $x \ne -1$, and $f$ needs $g(x) \ne -1$, that is $x \ne -\frac12$. So $f \circ f$ excludes $-1$ and $-\frac12$.
