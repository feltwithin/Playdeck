---
topic: even-and-odd-functions
title: Even and odd functions
order: 155
kps:
  - key: even-and-odd
    title: "Testing a function for symmetry, and the even/odd rules for sums, products and compositions"
    prerequisites: [functions-and-evaluation/evaluate-function]
---

# Lesson: full
:: id=even-and-odd-lesson minutes=12 title="Even and odd functions"

## Two kinds of symmetry
:: role=tutorial kp=even-and-odd

A function is **even** if

$$f(-x) = f(x) \quad \text{for every } x \text{ in its domain.}$$

Its graph is symmetric about the **$y$-axis**: the left half mirrors the right half. Examples: $x^2$, $\lvert x \rvert$, $\cos x$, and the standard normal density $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$ of statistics.

A function is **odd** if

$$f(-x) = -f(x) \quad \text{for every } x.$$

Its graph is symmetric about the **origin**: turning it by $180°$ gives the same graph. Examples: $x$, $x^3$, $\frac1x$, $\sin x$. An odd function defined at $0$ has $f(0) = 0$.

**To test**, compute $f(-x)$, simplify, and compare it with $f(x)$ and with $-f(x)$. For polynomials: only even powers means even, only odd powers means odd. A constant counts as an even power ($x^0$).

---

## Example: three tests
:: role=example kp=even-and-odd id=even-and-odd-sec1

Decide whether each is even, odd or neither: (a) $x^4 - 2x^2$, (b) $x^3 + x$, (c) $x^2 + x$.

**Step 1: the method.** Replace $x$ by $-x$, simplify, then compare with $f(x)$ and $-f(x)$.

**Step 2: (a).** $(-x)^4 - 2(-x)^2 = x^4 - 2x^2 = f(x)$: **even**. Even powers swallow the minus sign.

**Step 3: (b).** $(-x)^3 + (-x) = -x^3 - x = -(x^3 + x) = -f(x)$: **odd**.

**Step 4: (c).** $(-x)^2 + (-x) = x^2 - x$. This is not $f(x) = x^2 + x$, and not $-f(x) = -x^2 - x$: **neither**. Mixing an even and an odd power breaks both symmetries.

---

:: role=check kp=even-and-odd id=even-and-odd-check-1a
? Is $f(x) = x^2 + \cos x$ even, odd or neither?

1. Odd, because $\cos x$ is odd.
2. Neither, because it mixes a polynomial and a trigonometric function.
3. Odd, because $f(0) = 1$.
4. Neither, because $f(-x) = x^2 - \cos x$.
5. Even, because $f(-x) = (-x)^2 + \cos(-x) = x^2 + \cos x$.

**Correct:** 5

**Solution:**
**Step:** $(-x)^2 = x^2$ and $\cos(-x) = \cos x$, so $f(-x) = f(x)$: even. A sum of even functions is even, whatever their types. Option 4 confuses $\cos(-x)$ with $-\cos x$.

---

:: role=check kp=even-and-odd id=even-and-odd-check-1b
? Is $f(x) = x^3 - 2$ even, odd or neither?

1. Even
2. Odd
3. Neither
4. Both even and odd
5. Odd for $x > 0$ and even for $x < 0$

**Correct:** 3

**Solution:**
**Step:** $f(-x) = -x^3 - 2$, while $f(x) = x^3 - 2$ and $-f(x) = -x^3 + 2$: it matches neither. Quick test: an odd function has $f(0) = 0$, but here $f(0) = -2$.

---

## Combining even and odd functions
:: role=tutorial kp=even-and-odd

Think of even as the sign $+1$ and odd as $-1$. In **products and quotients** the signs multiply:

- even · even = even, odd · odd = **even**, even · odd = odd.

For **sums**: even + even = even and odd + odd = odd, but even + odd is **neither** in general (as in $x^2 + x$).

For **compositions** $h = f \circ g$: if $g$ is even, then $h(-x) = f(g(-x)) = f(g(x)) = h(x)$, so $h$ is even whatever $f$ is.

Points on symmetric graphs: if $(a, b)$ is on the graph of an even function, so is $(-a, b)$; for an odd function, so is $(-a, -b)$.

---

## Example: a product
:: role=example kp=even-and-odd id=even-and-odd-sec2

Is $f(x) = x \sin x$ even, odd or neither?

**Step 1: the pieces.** $x$ is odd and $\sin x$ is odd.

**Step 2: the rule.** odd · odd = even, because the two minus signs cancel.

**Step 3: verify directly.** $f(-x) = (-x)\sin(-x) = (-x)(-\sin x) = x \sin x = f(x)$ ✓. So $f$ is **even**.

**Step 4: the contrast.** $x^3\cos x$ is odd · even, so it is odd: $(-x)^3\cos(-x) = -x^3\cos x$.

---

:: role=check kp=even-and-odd id=even-and-odd-check-2a
? A function $f$ is odd and $f(3) = 7$. Find $f(-3)$.

**Answer:** -7

**Solution:**
**Step:** Odd means $f(-x) = -f(x)$, so $f(-3) = -f(3) = -7$. If $f$ were even, the answer would be $7$.

---

:: role=check kp=even-and-odd id=even-and-odd-check-2b
? Which function is **even**?

1. $f(x) = x^3 \cos x$
2. $f(x) = x^2 \sin x$
3. $f(x) = \sin^2 x$
4. $f(x) = (x + 1)^2$
5. $f(x) = \sin x + 1$

**Correct:** 3

**Solution:**
**Step:** $\sin^2 x = \sin x \cdot \sin x$ is odd · odd, so even. Options 1 and 2 are odd · even and even · odd, so odd. Options 4 and 5 are neither: $(x + 1)^2$ is $x^2$ shifted left, and $\sin x + 1$ adds an even constant to an odd function.

---

# Lesson: recap
:: id=even-and-odd-recap minutes=3

## Method
:: role=tutorial kp=even-and-odd

Even: $f(-x) = f(x)$, mirror in the $y$-axis. Odd: $f(-x) = -f(x)$, symmetric about the origin. Test by simplifying $f(-x)$.

Products: signs multiply (odd · odd = even). Sums: even + odd = neither. Composition with an even inside function is even.

Example: $\dfrac{x}{x^2 + 1}$ is odd / even = odd.
