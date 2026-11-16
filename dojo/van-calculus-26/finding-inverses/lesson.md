---
topic: finding-inverses
title: Finding the formula of an inverse function
order: 240
kps:
  - key: finding-inverses
    title: "Finding a formula for the inverse of a one-to-one function by solving y = f(x) for x"
    prerequisites: [one-to-one-functions/one-to-one-and-inverse-values]
---

# Lesson: full
:: id=finding-inverses-lesson minutes=14 title="Finding the formula of an inverse function"

## Three steps to an inverse
:: role=tutorial kp=finding-inverses

To find $f^{-1}$ for a one-to-one $f$:

1. Write $y = f(x)$.
2. **Solve** this equation for $x$ in terms of $y$, if possible.
3. **Swap** the letters: replace $x$ by $f^{-1}(x)$ and $y$ by $x$, so the inverse is written with input $x$ as usual.

Then state the domain of $f^{-1}$: it is the **range** of $f$. And check: $f(f^{-1}(x))$ should simplify to $x$.

The graph of $f^{-1}$ is the graph of $f$ **reflected in the line $y = x$**, because each point $(a, b)$ becomes $(b, a)$.

---

## Example: a linear function
:: role=example kp=finding-inverses id=finding-inverses-sec1

Find the inverse of $f(x) = 2x + 3$.

**Step 1: write $y = f(x)$.** $y = 2x + 3$.

**Step 2: solve for $x$.** Subtract $3$: $y - 3 = 2x$. Divide by $2$: $x = \frac{y - 3}{2}$.

**Step 3: swap the letters.** $f^{-1}(x) = \dfrac{x - 3}{2}$.

**Step 4: check.** $f(f^{-1}(x)) = 2 \cdot \frac{x - 3}{2} + 3 = x$ ✓. The inverse undoes the steps of $f$ in reverse order: $f$ doubles then adds $3$; $f^{-1}$ subtracts $3$ then halves.

---

:: role=check kp=finding-inverses id=finding-inverses-check-1a
? Find the inverse of $f(x) = 5 - 4x$.

**Answer:** \frac{5-x}{4}

**Solution:**
**Step:** $y = 5 - 4x$ gives $4x = 5 - y$, so $x = \frac{5 - y}{4}$. Swapping: $f^{-1}(x) = \frac{5 - x}{4}$. Check: $5 - 4 \cdot \frac{5 - x}{4} = x$ ✓.

---

:: role=check kp=finding-inverses id=finding-inverses-check-1b
? **From Stewart §6.1 #21.** The formula $C = \frac59(F - 32)$ converts Fahrenheit to Celsius. Find the inverse: $F$ in terms of $C$.

**Answer:** \frac{9}{5}C+32

**Solution:**
**Step:** Multiply by $\frac95$: $\frac95 C = F - 32$, so $F = \frac95 C + 32$. In a formula with named quantities, no letters are swapped: the inverse just expresses $F$ in terms of $C$.

---

## Rational and root functions
:: role=tutorial kp=finding-inverses

For a **rational** function such as $y = \frac{ax + b}{cx + d}$: multiply by the denominator, collect the $x$-terms on one side, factor out $x$, and divide.

For a **root**, isolate the root and square both sides. Squaring can introduce extra values, so record the range of $f$: it becomes the domain of $f^{-1}$. For example $f(x) = \sqrt{4x + 3}$ has range $[0, \infty)$, so its inverse $\frac{x^2 - 3}{4}$ comes with the restriction $x \ge 0$.

---

## Example: a rational function
:: role=example kp=finding-inverses id=finding-inverses-sec2

Find the inverse of $f(x) = \dfrac{4x - 1}{2x + 3}$.

**Step 1: clear the fraction.** $y(2x + 3) = 4x - 1$, that is $2xy + 3y = 4x - 1$.

**Step 2: collect the $x$-terms.** $2xy - 4x = -1 - 3y$, so $x(2y - 4) = -(1 + 3y)$.

**Step 3: divide and tidy.** $x = \dfrac{-(1 + 3y)}{2y - 4} = \dfrac{3y + 1}{4 - 2y}$.

**Step 4: swap and check.** $f^{-1}(x) = \dfrac{3x + 1}{4 - 2x}$. Check at one point: $f(0) = -\frac13$, and $f^{-1}\left(-\frac13\right) = \frac{0}{4 + \frac23} = 0$ ✓.

---

:: role=check kp=finding-inverses id=finding-inverses-check-2a
? Find the inverse of $f(x) = \dfrac{x + 2}{x - 1}$.

**Answer:** \frac{x+2}{x-1}

**Solution:**
**Step:** $y(x - 1) = x + 2$ gives $xy - x = y + 2$, so $x(y - 1) = y + 2$ and $x = \frac{y + 2}{y - 1}$. Swapping, $f^{-1}(x) = \frac{x + 2}{x - 1}$: this $f$ is its own inverse.

---

:: role=check kp=finding-inverses id=finding-inverses-check-2b
? **From Stewart §6.1 #29.** Find the inverse of $f(x) = \sqrt{4x + 3}$ (its domain will be $x \ge 0$).

**Answer:** \frac{x^2-3}{4}

**Solution:**
**Step:** Square $y = \sqrt{4x + 3}$: $y^2 = 4x + 3$, so $x = \frac{y^2 - 3}{4}$. The range of $f$ is $[0, \infty)$, so $f^{-1}(x) = \frac{x^2 - 3}{4}$ for $x \ge 0$.

---

# Lesson: recap
:: id=finding-inverses-recap minutes=3

## Method
:: role=tutorial kp=finding-inverses

Write $y = f(x)$, solve for $x$, swap $x$ and $y$. Domain of $f^{-1}$ = range of $f$. Check $f(f^{-1}(x)) = x$. The graph of $f^{-1}$ is $f$'s graph reflected in $y = x$.

Rational: clear the denominator, collect the $x$-terms, factor, divide. Root: isolate and square, then restrict to the range of $f$.

Example: $f(x) = 2 - x^4$, $x \ge 0$: $x^4 = 2 - y$, so $f^{-1}(x) = \sqrt[4]{2 - x}$, $x \le 2$.
