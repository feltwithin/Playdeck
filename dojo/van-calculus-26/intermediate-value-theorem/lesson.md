---
topic: intermediate-value-theorem
title: The Intermediate Value Theorem
order: 420
kps:
  - key: intermediate-value-theorem
    title: "Using the Intermediate Value Theorem to show that an equation has a root in an interval"
    prerequisites: [continuity-on-intervals/continuity-on-intervals]
---

# Lesson: full
:: id=ivt-lesson minutes=13 title="The Intermediate Value Theorem"

## No value can be skipped
:: role=tutorial kp=intermediate-value-theorem

**The Intermediate Value Theorem (IVT).** Suppose

1. $f$ is **continuous on the closed interval** $[a, b]$, and
2. $N$ is any number strictly between $f(a)$ and $f(b)$.

Then there is at least one $c$ in $(a, b)$ with $f(c) = N$.

A continuous graph cannot get from height $f(a)$ to height $f(b)$ without passing every height in between. The theorem says a $c$ **exists**; it does not say where, or how many.

The main use is with $N = 0$: if $f$ is continuous on $[a, b]$ and $f(a)$ and $f(b)$ have **opposite signs**, then $f(c) = 0$ for some $c$ in $(a, b)$. To show that an equation has a solution, move everything to one side, call it $f(x)$, and look for a sign change.

Both hypotheses matter: $\frac1x$ has $f(-1) < 0 < f(1)$ but no zero, because it is not continuous on $[-1, 1]$.

---

## Example: locating a root
:: role=example kp=intermediate-value-theorem id=ivt-sec1

Show that $x^3 - x - 2 = 0$ has a root between $1$ and $2$.

**Step 1: the function.** Let $f(x) = x^3 - x - 2$. It is a polynomial, so it is continuous on $[1, 2]$: hypothesis 1 holds.

**Step 2: the end values.** $f(1) = 1 - 1 - 2 = -2$ and $f(2) = 8 - 2 - 2 = 4$.

**Step 3: the sign change.** $f(1) < 0 < f(2)$, so $N = 0$ lies between them: hypothesis 2 holds.

**Step 4: conclude.** By the IVT there is a $c$ in $(1, 2)$ with $f(c) = 0$: the equation has a root there.

---

:: role=check kp=intermediate-value-theorem id=ivt-check-1a
? **From Stewart §1.8 #53.** To show $x^4 + x - 3 = 0$ has a root in $(1, 2)$, compute $f(1)$ and $f(2)$ for $f(x) = x^4 + x - 3$.

**Input:** $f(1) =$
**Answer:** -1
**Input:** $f(2) =$
**Answer:** 15

**Solution:**
**Step:** $f(1) = 1 + 1 - 3 = -1$ and $f(2) = 16 + 2 - 3 = 15$. The polynomial is continuous and changes sign, so by the IVT it has a root in $(1, 2)$.

---

:: role=check kp=intermediate-value-theorem id=ivt-check-1b
? The function $f(x) = \dfrac{1}{x}$ satisfies $f(-1) = -1 < 0$ and $f(1) = 1 > 0$. Why does the IVT not give a zero in $(-1, 1)$?

1. Because $f$ has no zero at all, so the IVT is wrong here.
2. Because $f$ is not continuous on $[-1, 1]$: it is undefined at $0$.
3. Because $f(-1)$ and $f(1)$ are not opposite.
4. Because the interval is too long.
5. Because $f$ is odd.

**Correct:** 2

**Solution:**
**Step:** The IVT needs continuity on the whole closed interval. $\frac1x$ is undefined at $0$, so the hypothesis fails and the theorem says nothing; indeed $\frac1x$ is never $0$.

---

## Two roots, and preparing the equation
:: role=tutorial kp=intermediate-value-theorem

To show **two** roots, find two separate sign changes: $f(a)$, $f(b)$, $f(c)$ with alternating signs give one root in $(a, b)$ and another in $(b, c)$.

If the equation has **denominators**, the function is not continuous where they vanish. Multiply out the denominators first to get a polynomial, which is continuous everywhere, and check at the end that the roots found are not where a denominator was zero.

To show an equation such as $\cos x = x$ has a solution, rewrite it as $f(x) = \cos x - x = 0$.

---

## Example: an equation with fractions
:: role=example kp=intermediate-value-theorem id=ivt-sec2

Show that $\dfrac{1}{1 - x} + \dfrac{2}{2 - x} + \dfrac{3}{3 - x} = 0$ has a root in $(1, 2)$ and one in $(2, 3)$.

**Step 1: clear the denominators.** For $x \ne 1, 2, 3$, multiplying by $(1 - x)(2 - x)(3 - x)$ gives the equivalent equation $f(x) = 0$ with

$$f(x) = (2 - x)(3 - x) + 2(1 - x)(3 - x) + 3(1 - x)(2 - x),$$

a polynomial, continuous everywhere.

**Step 2: evaluate.** At each of $1, 2, 3$ two terms vanish: $f(1) = 2$, $f(2) = -2$, $f(3) = 6$.

**Step 3: two sign changes.** $f(1) > 0 > f(2)$ gives a root in $(1, 2)$; $f(2) < 0 < f(3)$ gives a root in $(2, 3)$.

**Step 4: check.** Neither root is $1$, $2$ or $3$ (they lie strictly inside the intervals), so both solve the original equation.

---

:: role=check kp=intermediate-value-theorem id=ivt-check-2a
? To show $\cos x = x$ has a solution in $(0, 1)$, which function should we apply the IVT to, and what are the signs at the ends?

1. $f(x) = \cos x$; $f(0) > 0$, $f(1) > 0$.
2. $f(x) = \cos x - x$; $f(0) = 1 > 0$ and $f(1) \approx -0.46 < 0$.
3. $f(x) = x$; $f(0) = 0$, $f(1) = 1$.
4. $f(x) = \cos x + x$; both ends positive.
5. $f(x) = \cos x - x$; both ends positive.

**Correct:** 2

**Solution:**
**Step:** Move everything to one side: $f(x) = \cos x - x$, continuous everywhere. $f(0) = 1$ and $f(1) = \cos 1 - 1 \approx -0.46$, a sign change, so the IVT gives a solution in $(0, 1)$.

---

:: role=check kp=intermediate-value-theorem id=ivt-check-2b
? **From Stewart §1.8 #62.** For $f(x) = x^2 - 3 + \frac1x$, compute $f(1)$. (With $f(0.1) > 0$ and $f(2) > 0$, this shows two zeros in $(0, 2)$.)

**Answer:** -1

**Solution:**
**Step:** $f(1) = 1 - 3 + 1 = -1 < 0$. So $f$ changes sign on $(0.1, 1)$ and on $(1, 2)$, and it is continuous on $[0.1, 2]$: two zeros by the IVT.

---

# Lesson: recap
:: id=ivt-recap minutes=2

## Method
:: role=tutorial kp=intermediate-value-theorem

IVT: $f$ continuous on $[a, b]$ and $N$ between $f(a)$ and $f(b)$ → some $c \in (a, b)$ has $f(c) = N$. For roots: write the equation as $f(x) = 0$, check continuity, find a sign change. Two sign changes, two roots. Clear denominators first.

Example: $x^5 - x^2 - 4$: $f(1) = -4 < 0 < 24 = f(2)$, so a root lies in $(1, 2)$.
