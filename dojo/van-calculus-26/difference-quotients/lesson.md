---
topic: difference-quotients
title: Difference quotients
order: 125
kps:
  - key: difference-quotient
    title: "Simplifying difference quotients of polynomial and rational functions"
    prerequisites: [functions-and-evaluation/evaluate-function]
---

# Lesson: full
:: id=difference-quotient-lesson minutes=12 title="Difference quotients"

## Change in output over change in input
:: role=tutorial kp=difference-quotient

For a function $f$ and a number $h \ne 0$, the expression

$$\frac{f(a + h) - f(a)}{h}$$

is a **difference quotient**. Its top is the change in output and its bottom the change in input, so it is the **average rate of change** of $f$ from $x = a$ to $x = a + h$: the slope of the line through $(a, f(a))$ and $(a + h, f(a + h))$. In Chapter 3 we let $h \to 0$, and it becomes the **derivative**.

The recipe for a polynomial $f$:

1. compute $f(a + h)$ and **expand** it;
2. subtract $f(a)$: every term without $h$ cancels;
3. every term left contains $h$: factor it out and **cancel** it with the denominator.

---

## Example: a quadratic
:: role=example kp=difference-quotient id=difference-quotient-sec1

Let $f(x) = 4 + 3x - x^2$. Simplify $\dfrac{f(3 + h) - f(3)}{h}$.

**Step 1: the two outputs.** $f(3) = 4 + 9 - 9 = 4$. For $f(3 + h)$, replace $x$ by $(3 + h)$:

$$f(3 + h) = 4 + 3(3 + h) - (3 + h)^2 = 4 + 9 + 3h - (9 + 6h + h^2) = 4 - 3h - h^2.$$

**Step 2: subtract.** $f(3 + h) - f(3) = (4 - 3h - h^2) - 4 = -3h - h^2$. The constant cancelled, as the recipe promised.

**Step 3: factor and cancel.** $-3h - h^2 = h(-3 - h)$, so

$$\frac{f(3 + h) - f(3)}{h} = \frac{h(-3 - h)}{h} = -3 - h.$$

**Step 4: check.** With $h = 1$: $\frac{f(4) - f(3)}{1} = (4 + 12 - 16) - 4 = -4$, and $-3 - 1 = -4$ ✓. As $h \to 0$ this tends to $-3$, the slope of the curve at $x = 3$.

---

:: role=check kp=difference-quotient id=difference-quotient-check-1a
? Let $f(x) = x^2 - 4x$. Simplify $\dfrac{f(2 + h) - f(2)}{h}$.

**Answer:** h

**Solution:**
**Step:** $f(2 + h) = 4 + 4h + h^2 - 8 - 4h = h^2 - 4$ and $f(2) = -4$. The top is $h^2 - 4 - (-4) = h^2$, and $\frac{h^2}{h} = h$.

---

:: role=check kp=difference-quotient id=difference-quotient-check-1b
? Let $f(x) = 3x^2 + x$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** 6a+3h+1

**Solution:**
**Step:** $f(a + h) = 3(a^2 + 2ah + h^2) + a + h = 3a^2 + 6ah + 3h^2 + a + h$. Subtract $f(a) = 3a^2 + a$ to get $6ah + 3h^2 + h = h(6a + 3h + 1)$, then cancel $h$. Writing $3(a + h)^2 = 3a^2 + 3h^2$ loses the $6ah$ term.

---

## The second form, and functions with fractions
:: role=tutorial kp=difference-quotient

A second form compares any input $x$ with a fixed $a$:

$$\frac{f(x) - f(a)}{x - a}.$$

Here the factor to cancel is $x - a$ instead of $h$.

When $f$ is a fraction, first combine the top over a **common denominator**. Then look for the factor $x - a$. It often appears as $a - x$, which equals $-(x - a)$: it still cancels, and leaves a minus sign behind.

---

## Example: a reciprocal
:: role=example kp=difference-quotient id=difference-quotient-sec2

Let $f(x) = \dfrac{2}{x}$. Simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Step 1: write it out.** The quotient is $\dfrac{\frac2x - \frac2a}{x - a}$.

**Step 2: combine the top.** Over the common denominator $ax$:

$$\frac2x - \frac2a = \frac{2a - 2x}{ax} = \frac{2(a - x)}{ax}.$$

**Step 3: divide by $x - a$.** Dividing is multiplying by $\frac{1}{x - a}$, and $a - x = -(x - a)$:

$$\frac{-2(x - a)}{ax} \cdot \frac{1}{x - a} = -\frac{2}{ax}.$$

**Step 4: check.** With $a = 1$, $x = 2$: $\frac{f(2) - f(1)}{2 - 1} = 1 - 2 = -1$, and $-\frac{2}{1 \cdot 2} = -1$ ✓.

---

:: role=check kp=difference-quotient id=difference-quotient-check-2a
? Let $f(x) = \dfrac{1}{x}$. Simplify $\dfrac{f(x) - f(3)}{x - 3}$.

**Answer:** -\frac{1}{3x}

**Solution:**
**Step:** $\frac1x - \frac13 = \frac{3 - x}{3x} = \frac{-(x - 3)}{3x}$. Dividing by $x - 3$ cancels that factor and leaves $-\frac{1}{3x}$.

---

:: role=check kp=difference-quotient id=difference-quotient-check-2b
? Let $f(x) = \dfrac{1}{x + 1}$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** -\frac{1}{(a+h+1)(a+1)}

**Solution:**
**Step:** $\frac{1}{a + h + 1} - \frac{1}{a + 1} = \frac{(a + 1) - (a + h + 1)}{(a + h + 1)(a + 1)} = \frac{-h}{(a + h + 1)(a + 1)}$. Dividing by $h$ cancels it: $-\frac{1}{(a + h + 1)(a + 1)}$.

---

# Lesson: recap
:: id=difference-quotient-recap minutes=3

## Method
:: role=tutorial kp=difference-quotient

$\dfrac{f(a + h) - f(a)}{h}$ is the average rate of change of $f$ over $[a, a + h]$. Expand $f(a + h)$, subtract $f(a)$ (the $h$-free terms cancel), factor out $h$ and cancel it.

For $\dfrac{f(x) - f(a)}{x - a}$ with a fractional $f$: combine the top over a common denominator, write $a - x$ as $-(x - a)$, and cancel.

Example: $f(x) = x^2$ gives $\dfrac{(a + h)^2 - a^2}{h} = \dfrac{2ah + h^2}{h} = 2a + h$.
