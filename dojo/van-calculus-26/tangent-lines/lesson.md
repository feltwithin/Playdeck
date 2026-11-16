---
topic: tangent-lines
title: Tangent lines, normal lines and horizontal tangents
order: 585
kps:
  - key: tangent-lines
    title: "Finding tangent and normal lines, horizontal tangents and tangents with a given slope"
    prerequisites: [trig-derivatives/trig-derivatives, lines-and-linear-models/lines-and-linear-models]
---

# Lesson: full
:: id=tangent-lines-lesson minutes=14 title="Tangent lines, normal lines and horizontal tangents"

## The tangent and the normal
:: role=tutorial kp=tangent-lines

The tangent to $y = f(x)$ at $x = a$ passes through $(a, f(a))$ with slope $f'(a)$:

$$y = f(a) + f'(a)(x - a).$$

The **normal line** is perpendicular to the tangent at the same point. Perpendicular slopes multiply to $-1$, so the normal has slope $-\frac{1}{f'(a)}$ (when $f'(a) \ne 0$).

Recipe: compute $f'(x)$, evaluate it at $a$ for the slope, evaluate $f(a)$ for the point, and use point-slope form.

---

## Example: tangent and normal
:: role=example kp=tangent-lines id=tangent-lines-sec1

Find the tangent and normal to $y = x + \sqrt{x}$ at $(1, 2)$.

**Step 1: the derivative.** $y' = 1 + \dfrac{1}{2\sqrt x}$.

**Step 2: the slope.** At $x = 1$: $y' = 1 + \frac12 = \frac32$.

**Step 3: the tangent.** $y = 2 + \frac32(x - 1) = \frac32 x + \frac12$.

**Step 4: the normal.** Slope $-\frac{1}{3/2} = -\frac23$: $y = 2 - \frac23(x - 1) = -\frac23 x + \frac83$.

---

:: role=check kp=tangent-lines id=tangent-lines-check-1a
? Find the tangent line to $y = x^3 - 3x + 1$ at $(2, 3)$. Enter the right-hand side of $y = \dots$

**Answer:** 9x-15

**Solution:**
**Step:** $y' = 3x^2 - 3$, so the slope at $2$ is $9$. The tangent is $y = 3 + 9(x - 2) = 9x - 15$.

---

:: role=check kp=tangent-lines id=tangent-lines-check-1b
? The tangent to $y = f(x)$ at $x = 2$ has slope $4$. What is the slope of the normal line there?

**Answer:** -\frac{1}{4}

**Solution:**
**Step:** The normal is perpendicular to the tangent, so its slope is $-\frac{1}{4}$: the two slopes multiply to $-1$.

---

## Tangents with a required slope
:: role=tutorial kp=tangent-lines

To find where the tangent has a **given slope** $m$, solve the equation $f'(x) = m$:

- **horizontal tangents**: $f'(x) = 0$;
- tangents **parallel** to a line: use that line's slope (rewrite it as $y = mx + b$ first);
- tangents **perpendicular** to a line: use $-\frac1m$.

Each solution $x$ gives a point $(x, f(x))$ and then a tangent line. There may be several solutions, or none.

---

## Example: horizontal tangents
:: role=example kp=tangent-lines id=tangent-lines-sec2

Find the points on $y = 2x^3 + 3x^2 - 12x + 1$ where the tangent is horizontal.

**Step 1: the derivative.** $y' = 6x^2 + 6x - 12 = 6(x^2 + x - 2)$.

**Step 2: set it to $0$.** $x^2 + x - 2 = (x + 2)(x - 1) = 0$, so $x = -2$ or $x = 1$.

**Step 3: the points.** $y(-2) = -16 + 12 + 24 + 1 = 21$ and $y(1) = 2 + 3 - 12 + 1 = -6$.

**Step 4: answer.** Horizontal tangents at $(-2, 21)$ and $(1, -6)$: a local top and a local bottom of the cubic.

---

:: role=check kp=tangent-lines id=tangent-lines-check-2a
? Find the $x$-coordinate where $y = x^2 - 6x + 4$ has a horizontal tangent.

**Answer:** 3

**Solution:**
**Step:** $y' = 2x - 6 = 0$ gives $x = 3$, the vertex of the parabola.

---

:: role=check kp=tangent-lines id=tangent-lines-check-2b
? **From Stewart §2.3 #80.** Find the tangent to $y = x^4 + 1$ that is parallel to the line $32x - y = 15$. Enter the right-hand side of $y = \dots$

**Answer:** 32x-47

**Solution:**
**Step:** The line is $y = 32x - 15$, slope $32$. Solve $4x^3 = 32$: $x = 2$, point $(2, 17)$. Tangent: $y = 17 + 32(x - 2) = 32x - 47$.

---

# Lesson: recap
:: id=tangent-lines-recap minutes=2

## Method
:: role=tutorial kp=tangent-lines

Tangent at $a$: $y = f(a) + f'(a)(x - a)$. Normal: slope $-\frac{1}{f'(a)}$. Given slope $m$: solve $f'(x) = m$ ($m = 0$ for horizontal tangents), then find the points and lines.

Example: for $y = \frac{x}{x + 1}$ at $(0, 0)$, $y' = \frac{1}{(x + 1)^2} = 1$, so the tangent is $y = x$.
