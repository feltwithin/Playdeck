---
topic: combining-and-composing
title: Combining and composing functions
order: 190
kps:
  - key: combining-and-composing
    title: "Forming f + g, fg, f/g and compositions such as f(g(x)), and evaluating them from formulas and tables"
    prerequisites: [domain-and-range/domain-and-range]
---

# Lesson: full
:: id=combining-and-composing-lesson minutes=14 title="Combining and composing functions"

## Arithmetic on functions
:: role=tutorial kp=combining-and-composing

Two functions $f$ and $g$ combine like numbers:

$$(f + g)(x) = f(x) + g(x), \quad (f - g)(x) = f(x) - g(x), \quad (fg)(x) = f(x)g(x), \quad \Big(\frac fg\Big)(x) = \frac{f(x)}{g(x)}.$$

The domain of $f + g$, $f - g$ and $fg$ is $D(f) \cap D(g)$: $x$ must be allowed in **both**. For $\frac fg$, also remove every $x$ with $g(x) = 0$.

---

## Example: a sum, a product and a quotient
:: role=example kp=combining-and-composing id=combining-and-composing-sec1

Let $f(x) = x^3 + 2x^2$ and $g(x) = 3x^2 - 1$. Find $f + g$, $fg$ and the domain of $\frac fg$.

**Step 1: the sum.** Add like terms: $(f + g)(x) = x^3 + 5x^2 - 1$.

**Step 2: the product.** Multiply every term by every term:

$$(fg)(x) = (x^3 + 2x^2)(3x^2 - 1) = 3x^5 + 6x^4 - x^3 - 2x^2.$$

**Step 3: the quotient's domain.** Both are polynomials, defined everywhere, so only $g(x) = 0$ is excluded: $3x^2 = 1$, $x = \pm\frac{1}{\sqrt3}$.

**Step 4: summary.** $f + g$ and $fg$ have domain $\mathbb{R}$; $\frac fg$ has domain $\{x \mid x \ne \pm\frac{1}{\sqrt3}\}$.

---

:: role=check kp=combining-and-composing id=combining-and-composing-check-1a
? Let $f(x) = 2x + 1$ and $g(x) = x^2 - 3$. Find $(f - g)(2)$.

**Answer:** 4

**Solution:**
**Step:** $(f - g)(2) = f(2) - g(2) = 5 - 1 = 4$. Evaluate each function first, then subtract.

---

:: role=check kp=combining-and-composing id=combining-and-composing-check-1b
? Let $f(x) = \sqrt{x}$ and $g(x) = x - 4$. At which $x \ge 0$ is $\frac fg$ undefined?

**Answer:** 4

**Solution:**
**Step:** $\frac fg$ needs $x$ in both domains ($x \ge 0$ for the root) and $g(x) \ne 0$. Since $g(4) = 0$, the quotient is undefined at $x = 4$.

---

## Composition: one function inside another
:: role=tutorial kp=combining-and-composing

The **composition** $f \circ g$ feeds the output of $g$ into $f$:

$$(f \circ g)(x) = f\big(g(x)\big).$$

Read it **right to left**: first $g$, then $f$. To find a formula, take the formula of $f$ and replace every $x$ by the whole expression $g(x)$, in brackets.

Order matters: in general $f \circ g \ne g \circ f$. For $f(x) = x^2$ and $g(x) = x + 1$: $f(g(x)) = (x + 1)^2$, but $g(f(x)) = x^2 + 1$.

From a **table**, work from the inside out: look up $g(1)$ first, then look up $f$ of that number.

---

## Example: both orders
:: role=example kp=combining-and-composing id=combining-and-composing-sec2

Let $f(x) = 3x + 5$ and $g(x) = x^2 + x$. Find $f \circ g$ and $g \circ f$.

**Step 1: $f \circ g$.** Put $g(x)$ into $f$: $f(x^2 + x) = 3(x^2 + x) + 5 = 3x^2 + 3x + 5$.

**Step 2: $g \circ f$.** Put $f(x)$ into $g$: $g(3x + 5) = (3x + 5)^2 + (3x + 5)$.

**Step 3: expand.** $(3x + 5)^2 = 9x^2 + 30x + 25$, so $g(f(x)) = 9x^2 + 33x + 30$.

**Step 4: compare.** The two results differ, so the order matters. Check at $x = 0$: $f(g(0)) = f(0) = 5$ ✓ and $g(f(0)) = g(5) = 30$ ✓.

---

:: role=check kp=combining-and-composing id=combining-and-composing-check-2a
? Let $f(x) = x^2$ and $g(x) = x - 3$. Find $(f \circ g)(1)$.

**Answer:** 4

**Solution:**
**Step:** Inside first: $g(1) = -2$. Then $f(-2) = 4$. Going the other way, $g(f(1)) = 1 - 3 = -2$, which is a different number.

---

:: role=check kp=combining-and-composing id=combining-and-composing-check-2b
? Let $f(x) = 3x + 5$. Find $(f \circ f)(x)$.

**Answer:** 9x+20

**Solution:**
**Step:** $f(f(x)) = 3(3x + 5) + 5 = 9x + 15 + 5 = 9x + 20$. Squaring $f$ instead, $(3x + 5)^2$, is a product, not a composition.

---

# Lesson: recap
:: id=combining-and-composing-recap minutes=3

## Method
:: role=tutorial kp=combining-and-composing

$f \pm g$, $fg$: combine the outputs; domain $D(f) \cap D(g)$. $\frac fg$: also remove the zeros of $g$.

$(f \circ g)(x) = f(g(x))$: replace every $x$ in $f$ by $(g(x))$. Inside first; order matters. From a table, look up the inner value first.

Example: $f(x) = x^3 - 2$, $g(x) = 1 - 4x$: $(g \circ f)(x) = 1 - 4(x^3 - 2) = 9 - 4x^3$.
