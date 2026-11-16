---
topic: quadratic-functions
title: Quadratic functions and the catalog of basic functions
order: 140
kps:
  - key: quadratic-functions
    title: "Vertex, intercepts and formula of a parabola, and naming the type of a basic function"
    prerequisites: [lines-and-linear-models/lines-and-linear-models]
---

# Lesson: full
:: id=quadratic-functions-lesson minutes=15 title="Quadratic functions and the catalog of basic functions"

## The shape of a parabola
:: role=tutorial kp=quadratic-functions

A **quadratic function** is $f(x) = ax^2 + bx + c$ with $a \ne 0$. Its graph is a **parabola**, symmetric about a vertical line through its **vertex**.

- If $a > 0$ it opens **upward** and the vertex is the lowest point; if $a < 0$ it opens **downward** and the vertex is the highest point.
- **Vertex:** $x_v = -\dfrac{b}{2a}$, and $y_v = f(x_v)$.
- **$x$-intercepts:** solve $ax^2 + bx + c = 0$, by factoring or with

$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$

If $b^2 - 4ac < 0$ there are none.
- **$y$-intercept:** $f(0) = c$.

A nonlinear graph needs more than two points. The vertex plus the intercepts are the efficient choice for a sketch.

---

## Example: sketching a parabola
:: role=example kp=quadratic-functions id=quadratic-functions-sec1

Find the vertex and intercepts of $f(x) = 3x^2 + 2x - 1$.

**Step 1: read the coefficients.** $a = 3$, $b = 2$, $c = -1$. Since $a > 0$, it opens upward.

**Step 2: vertex.** $x_v = -\frac{2}{2 \cdot 3} = -\frac13$, and

$$y_v = 3 \cdot \tfrac19 - \tfrac23 - 1 = \tfrac13 - \tfrac23 - 1 = -\tfrac43.$$

**Step 3: $x$-intercepts.** $x = \dfrac{-2 \pm \sqrt{4 + 12}}{6} = \dfrac{-2 \pm 4}{6}$, so $x = -1$ or $x = \frac13$.

**Step 4: $y$-intercept.** $f(0) = -1$.

**Step 5: check the symmetry.** The intercepts $-1$ and $\frac13$ are both $\frac23$ away from the axis $x = -\frac13$ ✓. The sketch is a U through these four points.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-1a
? Find the $y$-coordinate of the vertex of $f(x) = 2x^2 - 8x + 3$.

**Answer:** -5

**Solution:**
**Step:** $x_v = -\frac{b}{2a} = -\frac{-8}{4} = 2$, so $y_v = f(2) = 8 - 16 + 3 = -5$. Dropping the minus sign gives $x_v = -2$ and the wrong value $27$.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-1b
? Which description fits the graph of $f(x) = -x^2 + 4x + 5$?

1. Opens upward, vertex $(2, 9)$, $x$-intercepts $-1$ and $5$.
2. Opens downward, vertex $(2, 9)$, $x$-intercepts $-1$ and $5$.
3. Opens downward, vertex $(-2, -7)$, $x$-intercepts $1$ and $-5$.
4. Opens downward, vertex $(2, 9)$, no $x$-intercepts.
5. Opens upward, vertex $(-2, 1)$, $x$-intercepts $1$ and $-5$.

**Correct:** 2

**Solution:**
**Step:** $a = -1 < 0$, so it opens downward, with $x_v = -\frac{4}{-2} = 2$ and $f(2) = 9$. The intercepts solve $x^2 - 4x - 5 = (x - 5)(x + 1) = 0$, so $x = 5$ or $-1$.

---

## Finding a quadratic from its graph
:: role=tutorial kp=quadratic-functions

To recover a formula from facts read off a graph, choose the form that uses those facts:

- **vertex $(h, k)$ known:** $f(x) = a(x - h)^2 + k$, then find $a$ from one more point;
- **$x$-intercepts $r$ and $s$ known:** $f(x) = a(x - r)(x - s)$, then find $a$ from one more point;
- **three points known:** $f(x) = ax^2 + bx + c$; the $y$-intercept gives $c$ at once, and the other two points give two equations in $a$ and $b$.

The same idea works for a cubic with known zeros: $f(x) = a(x - r)(x - s)(x - t)$.

---

## Example: vertex and one point
:: role=example kp=quadratic-functions id=quadratic-functions-sec2

A parabola has vertex $(1, -4)$ and passes through $(3, 4)$. Find its formula.

**Step 1: the form.** The vertex is known, so write $f(x) = a(x - 1)^2 - 4$.

**Step 2: use the other point.** $f(3) = 4$ gives $a(3 - 1)^2 - 4 = 4$, so $4a = 8$ and $a = 2$.

**Step 3: the formula.** $f(x) = 2(x - 1)^2 - 4 = 2x^2 - 4x - 2$.

**Step 4: check.** The vertex of $2x^2 - 4x - 2$ is at $x = \frac{4}{4} = 1$, with $f(1) = 2 - 4 - 2 = -4$ ✓.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-2a
? A parabola has $x$-intercepts $-1$ and $3$ and $y$-intercept $6$. Find its formula, expanded.

**Answer:** -2x^2+4x+6

**Solution:**
**Step:** Write $f(x) = a(x + 1)(x - 3)$. Then $f(0) = a(1)(-3) = -3a = 6$, so $a = -2$ and $f(x) = -2(x^2 - 2x - 3) = -2x^2 + 4x + 6$.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-2b
? A parabola has vertex $(-2, 5)$ and passes through $(0, 1)$. Find the coefficient $a$ in $f(x) = a(x + 2)^2 + 5$.

**Answer:** -1

**Solution:**
**Step:** Substitute $(0, 1)$: $a(0 + 2)^2 + 5 = 1$, so $4a = -4$ and $a = -1$. The parabola opens downward, as it must with its top at height $5$ above the point $(0, 1)$.

---

## A catalog of basic functions
:: role=tutorial kp=quadratic-functions

A few families come up again and again:

- **polynomial:** $a_n x^n + \dots + a_1 x + a_0$, of degree $n$;
- **power function:** $x^a$ with a **constant exponent** ($x^3$, $x^\pi$, $\sqrt[4]{x} = x^{1/4}$);
- **rational:** a ratio of polynomials, such as $\frac1x$ or $\frac{2x^3}{1 - x^2}$;
- **algebraic:** built from polynomials with $+, -, \times, \div$ and roots;
- **exponential:** $a^x$ with a **constant base** ($5^t$, $\pi^x$);
- **logarithmic:** $\log_a x$;
- **trigonometric:** $\sin$, $\cos$, $\tan$, ….

The classic trap: **variable in the base** is a power function ($x^\pi$); **variable in the exponent** is exponential ($\pi^x$).

---

## Example: naming the type
:: role=example kp=quadratic-functions id=quadratic-functions-sec3

Classify (a) $x^{\sqrt2}$, (b) $\sqrt2^{\,x}$, (c) $\dfrac{x^2 + 1}{x - 4}$, (d) $\sqrt{x} + x^3$.

**Step 1: (a).** The variable is in the base and the exponent $\sqrt2$ is a constant: a **power function**.

**Step 2: (b).** The base $\sqrt2$ is constant and the variable is in the exponent: **exponential**.

**Step 3: (c).** A polynomial divided by a polynomial: **rational**.

**Step 4: (d).** A root plus a polynomial is not a polynomial (the root is a power $\frac12$, not a whole number), but it is built from polynomials with roots: **algebraic**.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-3a
? Which of these is an **exponential** function?

1. $f(x) = x^5$
2. $f(x) = \sqrt[3]{x}$
3. $f(x) = \dfrac{x}{1 + x}$
4. $f(x) = 2^x$
5. $f(x) = x^2(2 - x^3)$

**Correct:** 4

**Solution:**
**Step:** In $2^x$ the variable is in the exponent and the base is constant, so it is exponential. Option 1 is a power, option 2 a root, option 3 rational, option 5 a polynomial of degree $5$.

---

:: role=check kp=quadratic-functions id=quadratic-functions-check-3b
? What is the degree of the polynomial $f(x) = x^2(2 - x^3)$?

**Answer:** 5

**Solution:**
**Step:** Expand: $x^2(2 - x^3) = 2x^2 - x^5$. The highest power is $x^5$, so the degree is $5$, not $2$ or $3$.

---

# Lesson: recap
:: id=quadratic-functions-recap minutes=3

## Method
:: role=tutorial kp=quadratic-functions

$f(x) = ax^2 + bx + c$: up if $a > 0$; vertex $x = -\frac{b}{2a}$; $x$-intercepts by factoring or the quadratic formula; $y$-intercept $c$.

From a graph: vertex known → $a(x - h)^2 + k$; zeros known → $a(x - r)(x - s)$; find $a$ from one more point.

Catalog: variable in the base → power; variable in the exponent → exponential; ratio of polynomials → rational.

Example: vertex $(0, 3)$ through $(1, 5)$ gives $f(x) = 2x^2 + 3$.
