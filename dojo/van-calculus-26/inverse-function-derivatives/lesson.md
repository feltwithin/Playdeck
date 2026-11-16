---
topic: inverse-function-derivatives
title: Derivatives of Inverse Functions
order: 660
kps:
  - key: inverse-function-derivatives
    title: "Finding the slope of an inverse function at a point, with or without a formula for the inverse"
    prerequisites: [chain-rule/chain-rule, finding-inverses/finding-inverses]
---

# Lesson: full
:: id=inverse-function-derivatives-lesson minutes=13 title="Derivatives of Inverse Functions"

## The reciprocal slope
:: role=tutorial kp=inverse-function-derivatives

If $f$ is one-to-one, it has an inverse $f^{-1}$, and $f(a) = b$ exactly when $f^{-1}(b) = a$.

**Theorem.** If $f$ is one-to-one and differentiable, $f(a) = b$ and $f'(a) \neq 0$, then

$$(f^{-1})'(b) = \frac{1}{f'(a)} = \frac{1}{f'\big(f^{-1}(b)\big)}.$$

**Why.** Differentiate $f\big(f^{-1}(x)\big) = x$ with the Chain Rule: $f'\big(f^{-1}(x)\big)\cdot(f^{-1})'(x) = 1$, then divide.

**Picture.** The graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y = x$. The point $(a, b)$ becomes $(b, a)$, and a tangent of slope $m$ becomes one of slope $\frac1m$.

**The trap.** $f'$ is evaluated at $a = f^{-1}(b)$, **not** at $b$.

---

## Example: from values, and a check with a formula
:: role=example kp=inverse-function-derivatives id=inverse-function-derivatives-sec1

Let $f(x) = x^2 + 1$ for $x \ge 0$. Find $(f^{-1})'(5)$.

**Step 1: find $a$ with $f(a) = 5$.** $a^2 + 1 = 5$ with $a \ge 0$, so $a = 2$.

**Step 2: the slope of $f$ there.** $f'(x) = 2x$, so $f'(2) = 4$.

**Step 3: take the reciprocal.** $(f^{-1})'(5) = \frac{1}{f'(2)} = \frac14$.

**Step 4: check with the formula.** $f^{-1}(x) = \sqrt{x - 1}$, so $(f^{-1})'(x) = \frac{1}{2\sqrt{x - 1}}$, and at $x = 5$ this is $\frac{1}{2\cdot 2} = \frac14$ ✓.

---

:: role=check kp=inverse-function-derivatives id=inverse-function-derivatives-check-1a
? A one-to-one function $f$ has $f(3) = 10$ and $f'(3) = -2$. Find $(f^{-1})'(10)$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Since $f(3) = 10$, the inverse sends $10$ back to $3$: $f^{-1}(10) = 3$, so the slope of $f$ is needed at $3$.
**Step:** Take the reciprocal: $(f^{-1})'(10) = \frac{1}{f'(3)} = \frac{1}{-2} = -\frac12$. A decreasing function has a decreasing inverse.

---

:: role=check kp=inverse-function-derivatives id=inverse-function-derivatives-check-1b
? Let $f(x) = e^{2x}$. Find $(f^{-1})'\big(e^2\big)$.

**Answer:** \frac{1}{2e^2}

**Solution:**
**Step:** Solve $f(a) = e^2$: $e^{2a} = e^2$ gives $a = 1$. The Chain Rule gives $f'(x) = 2e^{2x}$, so $f'(1) = 2e^2$.
**Step:** So $(f^{-1})'(e^2) = \frac{1}{2e^2}$. Check: $f^{-1}(x) = \frac12\ln x$ has derivative $\frac{1}{2x}$, which is $\frac{1}{2e^2}$ at $x = e^2$ ✓.

---

## When the inverse has no formula
:: role=tutorial kp=inverse-function-derivatives

Often we cannot solve $y = f(x)$ for $x$, so there is no formula for $f^{-1}$. We do not need one. To find $(f^{-1})'(b)$:

1. **Solve $f(a) = b$** for $a$, usually by trying simple values such as $0$, $1$, $-1$, $2$.
2. **Compute $f'(a)$** with the usual rules.
3. **Invert:** $(f^{-1})'(b) = \frac{1}{f'(a)}$.

The equation in step 1 is chosen so that a simple value works. If you find yourself solving a hard equation, try $x = 0$ and $x = 1$ first.

---

## Example: an inverse with no formula
:: role=example kp=inverse-function-derivatives id=inverse-function-derivatives-sec2

Find $(f^{-1})'\left(\frac13\right)$ for $f(x) = \dfrac{x^{11}}{x^{10} + 2}$.

**Step 1: solve $f(a) = \frac13$.** We need $3a^{11} = a^{10} + 2$. Trying $a = 1$: $3 = 1 + 2$ ✓. So $f^{-1}\left(\frac13\right) = 1$.

**Step 2: differentiate.** Quotient Rule: $f'(x) = \frac{11x^{10}(x^{10} + 2) - x^{11}\cdot 10x^9}{(x^{10} + 2)^2}$.

**Step 3: at $a = 1$.** $f'(1) = \frac{11\cdot 3 - 10}{9} = \frac{23}{9}$.

**Step 4: invert.** $(f^{-1})'\left(\frac13\right) = \frac{9}{23}$. We never needed a formula for $f^{-1}$.

---

:: role=check kp=inverse-function-derivatives id=inverse-function-derivatives-check-2a
? Let $f(x) = x^3 + x + 1$. Find $(f^{-1})'(3)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Solve $x^3 + x + 1 = 3$: trying $x = 1$ gives $1 + 1 + 1 = 3$ ✓, so $f^{-1}(3) = 1$.
**Step:** $f'(x) = 3x^2 + 1$, so $f'(1) = 4$ and $(f^{-1})'(3) = \frac14$. The slip $\frac{1}{f'(3)} = \frac{1}{28}$ evaluates $f'$ at the wrong point.

---

:: role=check kp=inverse-function-derivatives id=inverse-function-derivatives-check-2b
? Let $f(x) = \sqrt{x^3 + x^2 + x + 1}$. Find $(f^{-1})'(1)$.

**Answer:** 2

**Solution:**
**Step:** Solve $f(x) = 1$: then $x^3 + x^2 + x + 1 = 1$, so $x(x^2 + x + 1) = 0$, and $x = 0$ (the quadratic has no real roots).
**Step:** By the Chain Rule, $f'(x) = \frac{3x^2 + 2x + 1}{2\sqrt{x^3 + x^2 + x + 1}}$, so $f'(0) = \frac12$ and $(f^{-1})'(1) = \frac{1}{1/2} = 2$.

---

# Lesson: recap
:: id=inverse-function-derivatives-recap minutes=2

## Method
:: role=tutorial kp=inverse-function-derivatives

$(f^{-1})'(b) = \frac{1}{f'(a)}$ where $f(a) = b$. Find $a$ first (try simple values), then $f'(a)$, then the reciprocal. Never use $f'(b)$.

Example: $f(x) = x^5 + x$ has $f(1) = 2$ and $f'(1) = 6$, so $(f^{-1})'(2) = \frac16$.
