---
topic: piecewise-definite-integrals
title: Definite integrals of piecewise functions
order: 228
kps:
  - key: piecewise-definite-integrals
    title: "Integrating a piecewise function: split at the break points and use the right piece on each part, from a formula or from a graph"
    prerequisites: [definite-integral-limits/definite-integral-limits]
---

# Lesson: full
:: id=piecewise-definite-integrals-lesson minutes=14 title="Definite integrals of piecewise functions"

## One interval, several formulas
:: role=tutorial kp=piecewise-definite-integrals

A **piecewise function** uses one formula on part of the number line and a different formula on another part, for example

$$f(x) = \begin{cases} 2, & x < 0 \\ 3x^2 + 2, & x \ge 0. \end{cases}$$

There is no single antiderivative of $f$ that works everywhere, so we cannot just write "top minus bottom" over a limit that crosses the break at $x = 0$. The adjacent intervals rule from the last topic fixes this. For any number $c$,

$$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx.$$

Choose $c$ to be the **break point**, the number where the formula changes. On the left piece, $f$ is the first formula, and on the right piece it is the second, so each of the two integrals is an ordinary integral of one formula.

The method has three moves:

1. Find the break points that lie **between the limits**. A break outside the interval is irrelevant.
2. Cut the interval at each of them, and write one integral per piece.
3. Replace $f$ by the formula that is valid on each piece, integrate, and add.

It does not matter which side the break point itself belongs to ($x < 0$ or $x \le 0$). A single point has width zero, so it adds no area.

---

## Example: a piecewise function given by a formula
:: role=example kp=piecewise-definite-integrals id=piecewise-definite-integrals-sec1

The function $f$ is defined by

$$f(x) = \begin{cases} 2, & x < 0 \\ 3x^2 + 2, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{-3}^{2} f(x)\,dx$.

**Step 1: recall the rule.** If the formula for $f$ changes at $c$ and $a < c < b$, then $\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$, using on each piece the formula that holds there.

**Step 2: find the break.** The formula changes at $x = 0$, and $0$ lies between the limits $-3$ and $2$, so we must cut there.

**Step 3: write one integral per piece.** For $x$ from $-3$ to $0$ we have $x < 0$, so $f(x) = 2$. For $x$ from $0$ to $2$ we have $x \ge 0$, so $f(x) = 3x^2 + 2$:

$$\int_{-3}^{2} f(x)\,dx = \int_{-3}^{0} 2\,dx + \int_{0}^{2} (3x^2 + 2)\,dx.$$

**Step 4: the left piece.** An antiderivative of $2$ is $2x$, so

$$\int_{-3}^{0} 2\,dx = 2x\Big|_{-3}^{0} = 0 - (-6) = 6.$$

**Step 5: the right piece.** An antiderivative of $3x^2 + 2$ is $x^3 + 2x$, so

$$\int_{0}^{2} (3x^2 + 2)\,dx = \left(x^3 + 2x\right)\Big|_{0}^{2} = (8 + 4) - 0 = 12.$$

**Step 6: add.** $6 + 12 = 18$.

**Step 7: sanity check.** The left piece is a rectangle $3$ wide and $2$ tall, which has area $6$, and that matches Step 4. Both formulas stay positive on their pieces, so the total must be positive too.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-1a
? The function $f$ is defined by

$$f(x) = \begin{cases} 1, & x < 0 \\ 4 - x, & x \ge 0. \end{cases}$$

Find $\displaystyle\int_{-2}^{3} f(x)\,dx$.

**Answer:** \frac{19}{2}

**Solution:**
**Step:** The formula changes at $x = 0$, which lies between the limits $-2$ and $3$, so we split there: $\int_{-2}^{3} f\,dx = \int_{-2}^{0} 1\,dx + \int_{0}^{3} (4 - x)\,dx$, with $f = 1$ on the left piece and $f = 4 - x$ on the right.
**Step:** The left piece is $x\Big|_{-2}^{0} = 0 - (-2) = 2$. The right piece is $\left(4x - \tfrac12 x^2\right)\Big|_{0}^{3} = 12 - \tfrac92 = \tfrac{15}{2}$.
**Step:** Add the pieces: $2 + \tfrac{15}{2} = \tfrac{19}{2}$.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-1b
? The function $f$ is defined by

$$f(x) = \begin{cases} x^2, & x < 1 \\ 2x, & x \ge 1. \end{cases}$$

Find $\displaystyle\int_{0}^{3} f(x)\,dx$.

**Answer:** \frac{25}{3}

**Solution:**
**Step:** The break is at $x = 1$, which lies between the limits $0$ and $3$. So $\int_0^3 f\,dx = \int_0^1 x^2\,dx + \int_1^3 2x\,dx$, using $x^2$ left of the break and $2x$ right of it.
**Step:** The left piece is $\tfrac13 x^3\Big|_0^1 = \tfrac13$. The right piece is $x^2\Big|_1^3 = 9 - 1 = 8$.
**Step:** The total is $\tfrac13 + 8 = \tfrac{25}{3}$.

---

## Reading a graph piece by piece
:: role=tutorial kp=piecewise-definite-integrals

Sometimes the function arrives as a **graph** made of straight pieces, with no formula at all. Then every piece of the graph is a shape whose area you can read off, and the definite integral is the **signed area** between the graph and the $x$-axis: area above the axis counts as positive, area below counts as negative.

$$\int_a^b f(x)\,dx = (\text{area above the axis}) - (\text{area below the axis}).$$

The break points are now the places where the graph changes direction or jumps, and also any point where it crosses the $x$-axis, because the area switches sign there. Cut the interval at each of those points and name the shape over each part:

- a rectangle of width $b$ and height $h$ has area $bh$;
- a triangle with base $b$ and height $h$ has area $\tfrac12 bh$;
- a trapezoid with parallel sides $p$ and $q$ and width $w$ has area $\tfrac12(p + q)w$.

Give each area its sign from the side of the axis it lies on, then add.

---

## Example: a graph made of line segments
:: role=example kp=piecewise-definite-integrals id=piecewise-definite-integrals-sec2

![Graph of two line segments: y = 3 from x = 0 to 3 (open dot at x = 3), then a segment from (3, 0) down to (5, -2)](https://posh-nightingale-269.convex.site/dojo/figures/00beaf81807d80d5.svg)

The graph of $y = f(x)$ above consists of two line segments. Find $\displaystyle\int_0^5 f(x)\,dx$.

**Step 1: recall the idea.** $\int_a^b f\,dx$ is the signed area between the graph and the $x$-axis: positive above the axis, negative below. We cut the interval where the graph changes character and add the signed areas.

**Step 2: find the pieces.** The graph changes at $x = 3$. From $0$ to $3$ it is the flat segment at height $3$. From $3$ to $5$ it is the sloped segment, which runs from $(3, 0)$ down to $(5, -2)$. So

$$\int_0^5 f(x)\,dx = \int_0^3 f(x)\,dx + \int_3^5 f(x)\,dx.$$

**Step 3: the first piece.** The region under the flat segment is a rectangle, $3$ wide and $3$ tall, lying above the axis:

$$\int_0^3 f(x)\,dx = 3 \cdot 3 = 9.$$

**Step 4: the second piece.** The region between the sloped segment and the axis is a right triangle with base $2$ (from $x = 3$ to $x = 5$) and height $2$. It lies **below** the axis, so its integral is negative:

$$\int_3^5 f(x)\,dx = -\tfrac12 \cdot 2 \cdot 2 = -2.$$

**Step 5: add.** $9 + (-2) = 7$.

**Step 6: note on the jump.** The open dot at $(3, 3)$ and the closed dot at $(3, 0)$ show that the function jumps at $x = 3$. A jump at one point does not change any area, so we simply cut there.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-2a
? ![Graph of two line segments through (-2, 0), (0, 4) and (4, 0)](https://posh-nightingale-269.convex.site/dojo/figures/adf415e14d687fe0.svg)

The graph of $y = f(x)$ above consists of two line segments. Find $\displaystyle\int_{-2}^{4} f(x)\,dx$.

**Answer:** 12

**Solution:**
**Step:** The graph changes direction at $x = 0$, so cut there: $\int_{-2}^{4} f\,dx = \int_{-2}^{0} f\,dx + \int_{0}^{4} f\,dx$. Both pieces lie above the axis, so both areas are positive.
**Step:** The left piece is a triangle with base $2$ and height $4$, so its area is $\tfrac12 \cdot 2 \cdot 4 = 4$. The right piece is a triangle with base $4$ and height $4$, so its area is $\tfrac12 \cdot 4 \cdot 4 = 8$.
**Step:** The total is $4 + 8 = 12$.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-2b
? ![Graph of two line segments through (0, -2), (2, -2) and (5, 4)](https://posh-nightingale-269.convex.site/dojo/figures/a900b1719b10755e.svg)

The graph of $y = f(x)$ above consists of two line segments. Find $\displaystyle\int_{0}^{5} f(x)\,dx$.

**Answer:** -1

**Solution:**
**Step:** The graph changes at $x = 2$, and the sloped segment crosses the $x$-axis at $x = 3$. The area switches sign at a crossing, so cut at $2$ and at $3$: $\int_0^5 f\,dx = \int_0^2 f\,dx + \int_2^3 f\,dx + \int_3^5 f\,dx$.
**Step:** From $0$ to $2$ the region is a rectangle $2$ wide and $2$ tall below the axis, so the integral is $-4$. From $2$ to $3$ it is a triangle with base $1$ and height $2$ below the axis, so the integral is $-\tfrac12 \cdot 1 \cdot 2 = -1$. From $3$ to $5$ it is a triangle with base $2$ and height $4$ above the axis, so the integral is $+\tfrac12 \cdot 2 \cdot 4 = 4$.
**Step:** Add the signed areas: $-4 - 1 + 4 = -1$. The negative area is slightly larger than the positive area, so a small negative total makes sense.

---

## Curved pieces
:: role=tutorial kp=piecewise-definite-integrals

Some graphs have a curved piece, and the only curves you are expected to cut out are **circular arcs**. A semicircle of radius $r$ is half a disk, so the area between it and the diameter on the axis is

$$A = \tfrac12 \pi r^2.$$

The radius is half the width of the interval it sits over. A semicircle over $[0, 4]$ has radius $2$, and one over $[-2, 0]$ has radius $1$. A quarter of a disk, which you get by cutting a semicircle at its centre, has area $\tfrac14 \pi r^2$.

The method is the same as for line segments: cut where the graph changes, name the shape over each part, give each area a sign by whether it is above or below the axis, and add. The answer will often contain $\pi$, and you should leave it exact, such as $4 + 2\pi$, unless you are told to round.

---

## Example: a graph with a semicircle
:: role=example kp=piecewise-definite-integrals id=piecewise-definite-integrals-sec3

![Graph with a line from (-3, 2) to the origin, an upper semicircle of radius 2 from x = 0 to 4, and a line from (4, 0) to (6, -2)](https://posh-nightingale-269.convex.site/dojo/figures/d52cffffa8590d7f.svg)

The graph of $y = f(x)$ above is a line segment, then a semicircle of radius $2$, then another line segment. Find $\displaystyle\int_{-3}^{6} f(x)\,dx$.

**Step 1: recall the idea.** The integral is the signed area between the graph and the $x$-axis. A semicircle of radius $r$ has area $\tfrac12 \pi r^2$, a triangle has area $\tfrac12 bh$, and a region below the axis counts as negative.

**Step 2: find the pieces.** The graph changes at $x = 0$ and at $x = 4$, so there are three pieces:

$$\int_{-3}^{6} f\,dx = \int_{-3}^{0} f\,dx + \int_{0}^{4} f\,dx + \int_{4}^{6} f\,dx.$$

**Step 3: the left piece.** The segment from $(-3, 2)$ to the origin lies above the axis and encloses a triangle with base $3$ and height $2$:

$$\int_{-3}^{0} f\,dx = \tfrac12 \cdot 3 \cdot 2 = 3.$$

**Step 4: the middle piece.** The semicircle lies above the axis and has radius $2$:

$$\int_{0}^{4} f\,dx = \tfrac12 \pi \cdot 2^2 = 2\pi.$$

**Step 5: the right piece.** The segment from $(4, 0)$ to $(6, -2)$ lies below the axis and encloses a triangle with base $2$ and height $2$, so it counts as negative:

$$\int_{4}^{6} f\,dx = -\tfrac12 \cdot 2 \cdot 2 = -2.$$

**Step 6: add.** $3 + 2\pi - 2 = 1 + 2\pi$.

**Step 7: sanity check.** $1 + 2\pi \approx 7.28$. A semicircle of radius $2$ is about $6.28$, and the two triangles nearly cancel, leaving $+1$ in total, so the answer is believable.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-3a
? ![Graph with a lower semicircle of radius 1 from x = -2 to 0, a line from the origin to (2, 2), and a flat segment to (4, 2)](https://posh-nightingale-269.convex.site/dojo/figures/76b01e424778ef02.svg)

The graph of $y = f(x)$ above is a semicircle of radius $1$, then two line segments. Find $\displaystyle\int_{-2}^{4} f(x)\,dx$, in terms of $\pi$.

**Answer:** 6-\frac{\pi}{2}

**Solution:**
**Step:** The graph changes at $x = 0$ and at $x = 2$, so cut there: $\int_{-2}^{4} f\,dx = \int_{-2}^{0} f\,dx + \int_{0}^{2} f\,dx + \int_{2}^{4} f\,dx$.
**Step:** The semicircle has radius $1$ and lies **below** the axis, so its integral is $-\tfrac12 \pi \cdot 1^2 = -\tfrac{\pi}{2}$. The slanted segment gives a triangle above the axis with base $2$ and height $2$, so $+\tfrac12 \cdot 2 \cdot 2 = 2$. The flat segment gives a rectangle $2$ wide and $2$ tall, so $+4$.
**Step:** Add the signed areas: $-\tfrac{\pi}{2} + 2 + 4 = 6 - \tfrac{\pi}{2}$.

---

:: role=check kp=piecewise-definite-integrals id=piecewise-definite-integrals-lesson-check-3b
? ![Graph with a line from (-2, -2) to the origin, an upper semicircle of radius 1 from x = 0 to 2, and a line from (2, 0) to (5, -3)](https://posh-nightingale-269.convex.site/dojo/figures/c602db470e522d0e.svg)

The graph of $y = f(x)$ above is a line segment, then a semicircle of radius $1$, then another line segment. Find $\displaystyle\int_{-2}^{5} f(x)\,dx$, in terms of $\pi$.

**Answer:** \frac{\pi}{2}-\frac{13}{2}

**Solution:**
**Step:** The graph changes at $x = 0$ and at $x = 2$, so cut there into three pieces. Two of the pieces lie below the axis, so their areas will be negative.
**Step:** The left segment encloses a triangle with base $2$ and height $2$ below the axis, so it gives $-\tfrac12 \cdot 2 \cdot 2 = -2$. The semicircle has radius $1$ and lies above the axis, so it gives $+\tfrac12 \pi \cdot 1^2 = \tfrac{\pi}{2}$. The right segment encloses a triangle with base $3$ and height $3$ below the axis, so it gives $-\tfrac12 \cdot 3 \cdot 3 = -\tfrac92$.
**Step:** Add: $-2 + \tfrac{\pi}{2} - \tfrac92 = \tfrac{\pi}{2} - \tfrac{13}{2}$. This is about $-4.9$, which is negative because the two triangles outweigh the small semicircle.

---

# Lesson: recap
:: id=piecewise-definite-integrals-recap minutes=3 title="Recap: integrals of piecewise functions"

## Splitting at the breaks
:: role=tutorial kp=piecewise-definite-integrals

- Cut the interval at every break point that lies between the limits, and write one integral per piece: $\displaystyle\int_a^b f\,dx = \int_a^c f\,dx + \int_c^b f\,dx$.
- From a formula: on each piece, use the formula that is valid there, integrate, and add.
- From a graph: the integral is the signed area. Cut where the graph changes direction, jumps or crosses the axis, and name a shape on each part: rectangle $bh$, triangle $\tfrac12 bh$, trapezoid $\tfrac12(p+q)w$, semicircle $\tfrac12\pi r^2$. Pieces below the axis count as negative.

Example: for $f(x) = x$ when $x < 1$ and $f(x) = 2$ when $x \ge 1$,

$$\int_0^3 f\,dx = \int_0^1 x\,dx + \int_1^3 2\,dx = \tfrac12 + 4 = \tfrac92.$$
