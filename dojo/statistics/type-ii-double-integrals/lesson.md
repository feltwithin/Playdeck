---
topic: type-ii-double-integrals
title: Double integrals over type II regions
order: 324
kps:
  - key: type-ii-double-integrals
    title: "Double integrals over a type II region: write them as a repeated integral with x limits that depend on y, then evaluate from the inside out"
    prerequisites: [type-i-ii-regions/type-i-ii-regions, antiderivatives/antiderivatives, rectangular-double-integrals/rectangular-double-integrals]
---

# Lesson: full
:: id=type-ii-double-integrals-lesson minutes=22 title="Double integrals over type II regions"

## From a region to a repeated integral, the other way round
:: role=tutorial kp=type-ii-double-integrals

In the last lesson the inner integral ran in $y$. For a **type II region**,

$$D = \big\{(x, y) : c \le y \le d,\ g(y) \le x \le f(y)\big\},$$

the roles are swapped and the double integral is the repeated integral

$$\iint\limits_D h(x, y)\,dA = \int_c^d\int_{g(y)}^{f(y)} h(x, y)\,dx\,dy.$$

Compare it with a type I region.

- The **inner** integral is now in $x$, and its limits are the left and right functions $g(y)$ and $f(y)$.
- The **outer** integral is in $y$, and its limits are the numbers $c$ and $d$.
- The variable inside is always the one whose limits are **numbers on the outside**. The inner integral may only contain the outer variable in its limits.

To set it up, first describe the region as a type II region: write every curve as $x = \dots$, read off the smallest and largest $y$, and draw a horizontal arrow from left to right to find the left and the right curve. Then copy those pieces into the repeated integral with $dx$ first and $dy$ last.

A region that is both type I and type II can be integrated in either order. Type II is the better choice when the sides are simple in terms of $y$, for example when a side is a sideways parabola $x = y^2$.

---

## Example: setting up the integral when the limits are given
:: role=example kp=type-ii-double-integrals id=type-ii-double-integrals-sec1

Let $D$ be the finite region enclosed by the curves $y = \sqrt{x - 3}$ and $y = 2 - x$, from $y = 0$ to $y = 2$. Write $\displaystyle\iint\limits_D x\,y^2\,dA$ as a repeated integral.

**Step 1: write the curves as functions of $y$.** For the first curve, square both sides of $y = \sqrt{x - 3}$ to get $y^2 = x - 3$, so $x = y^2 + 3$. This is right, since $y \ge 0$ on this curve. The line $y = 2 - x$ gives $x = 2 - y$.

**Step 2: read the $y$ limits.** The problem gives them: $0 \le y \le 2$.

**Step 3: draw a horizontal arrow.** Test $y = 1$: the line gives $x = 1$ and the curve gives $x = 4$. In general $y^2 + 3 \ge 3$ while $2 - y \le 2$, so the line is always to the left. A horizontal arrow enters through $x = 2 - y$ and leaves through $x = y^2 + 3$:

$$D = \big\{0 \le y \le 2,\ 2 - y \le x \le y^2 + 3\big\}.$$

**Step 4: copy the pieces.** The inner integral is in $x$ with the left and right functions as limits. The outer integral is in $y$ with the numbers $0$ and $2$:

$$\iint\limits_D x\,y^2\,dA = \int_0^2\int_{2-y}^{y^2+3} x\,y^2\,dx\,dy.$$

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-1a
? Let $D$ be the finite region enclosed by the lines $y = 4x$ and $y = -x$, from $y = 0$ to $y = 8$. Write $\displaystyle\iint\limits_D (x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x + y)\,dA = \int_{\blank{0}}^{\blank{8}}\int_{\blank{-y}}^{\blank{y/4}} (x + y)\,dx\,dy$

**Solution:**
**Step:** On a type II region the double integral is $\displaystyle\int_c^d\int_{g(y)}^{f(y)} h\,dx\,dy$: numbers for $y$ on the outside, and the left and right functions for $x$ on the inside.

**Step:** Write the lines as functions of $y$. The line $y = 4x$ gives $x = \dfrac{y}{4}$, and the line $y = -x$ gives $x = -y$. The $y$ limits are given: $0 \le y \le 8$.

**Step:** To find which is on the left, test $y = 4$: the first line gives $x = 1$ and the second gives $x = -4$. So $x = -y$ is on the left, and $D = \{0 \le y \le 8,\ -y \le x \le \tfrac{y}{4}\}$. The integral is $\displaystyle\int_0^8\int_{-y}^{y/4}(x + y)\,dx\,dy$.

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-1b
? Let $D$ be the finite region enclosed by the curves $x = y^2$ and $x = 12 - y$ and the line $y = 0$, up to the point where the curves meet, $y = 3$. Write $\displaystyle\iint\limits_D 2x\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D 2x\,dA = \int_{\blank{0}}^{\blank{3}}\int_{\blank{y^2}}^{\blank{12-y}} 2x\,dx\,dy$

**Solution:**
**Step:** Both curves are already functions of $y$, so no rewriting is needed. The $y$ limits are $0 \le y \le 3$.

**Step:** At $y = 3$ the curves give $x = 9$ and $x = 9$, so they meet there, as stated. To find which is on the left, test $y = 1$: the parabola gives $x = 1$ and the line gives $x = 11$. So $x = y^2$ is on the left.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = 12 - y$, so the integral is $\displaystyle\int_0^3\int_{y^2}^{12-y}2x\,dx\,dy$.

---

## When the limits are not given
:: role=tutorial kp=type-ii-double-integrals

If the region is described only by its curves, the $y$ limits are found from the **crossing points**. First write both curves as $x = \dots$. Then set them equal and solve for $y$:

$$g(y) = f(y).$$

Keep only the solutions that fit the part of the plane the problem describes. Then test one value of $y$ between the crossing points to see which curve is on the left.

Be careful: the crossing points you need are values of $y$, not of $x$. If you find them by solving the original equations for $x$, put each solution back into one of the curves to get its $y$.

---

## Example: setting up the integral when the limits are not given
:: role=example kp=type-ii-double-integrals id=type-ii-double-integrals-sec2

Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^3$ and $y = 4x$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Step 1: write the curves as functions of $y$.** The curve $y = x^3$ gives $x = \sqrt[3]{y}$. The line $y = 4x$ gives $x = \dfrac{y}{4}$.

**Step 2: find the crossing points.** The curves cross where $x^3 = 4x$, so $x(x^2 - 4) = 0$. In the first quadrant $x \ge 0$, so $x = 0$ or $x = 2$. The matching $y$ values come from $y = 4x$: $y = 0$ and $y = 8$. So $0 \le y \le 8$.

**Step 3: decide which curve is on the left.** Test $y = 1$: the line gives $x = \tfrac14$ and the cube root gives $x = 1$. So the line $x = \dfrac{y}{4}$ is on the left, and a horizontal arrow enters through it and leaves through $x = \sqrt[3]{y}$:

$$D = \Big\{0 \le y \le 8,\ \tfrac{y}{4} \le x \le \sqrt[3]{y}\Big\}.$$

**Step 4: write the repeated integral.**

$$\iint\limits_D f(x, y)\,dA = \int_0^8\int_{y/4}^{\sqrt[3]{y}} f(x, y)\,dx\,dy.$$

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-2a
? Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^3$ and $y = 9x$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D f(x, y)\,dA = \int_{\blank{0}}^{\blank{27}}\int_{\blank{y/9}}^{\blank{\sqrt[3]{y}}} f(x, y)\,dx\,dy$

**Solution:**
**Step:** Write the curves as functions of $y$: the cubic gives $x = \sqrt[3]{y}$ and the line gives $x = \dfrac{y}{9}$.

**Step:** The curves cross where $x^3 = 9x$, so $x(x^2 - 9) = 0$. In the first quadrant $x = 0$ or $x = 3$, and the matching $y$ values are $y = 9x = 0$ and $y = 27$. So $0 \le y \le 27$.

**Step:** To find the left curve, test $y = 1$: the line gives $x = \tfrac19$ and the cube root gives $x = 1$. So the line is on the left, and the integral is $\displaystyle\int_0^{27}\int_{y/9}^{\sqrt[3]{y}} f(x, y)\,dx\,dy$.

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-2b
? Let $D$ be the finite region enclosed by the curves $x = y^2$ and $x = y + 6$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D f(x, y)\,dA = \int_{\blank{-2}}^{\blank{3}}\int_{\blank{y^2}}^{\blank{y+6}} f(x, y)\,dx\,dy$

**Solution:**
**Step:** Both curves are already functions of $y$. The crossing points satisfy $y^2 = y + 6$, so $y^2 - y - 6 = 0$ and $(y - 3)(y + 2) = 0$. Nothing restricts the region further, so $-2 \le y \le 3$.

**Step:** To find the left curve, test $y = 0$: the parabola gives $x = 0$ and the line gives $x = 6$. So the parabola is on the left.

**Step:** A horizontal arrow enters through $x = y^2$ and leaves through $x = y + 6$, so the integral is $\displaystyle\int_{-2}^{3}\int_{y^2}^{y+6} f(x, y)\,dx\,dy$.

---

## Evaluating a repeated integral with variable limits
:: role=tutorial kp=type-ii-double-integrals

To evaluate $\displaystyle\int_c^d\int_{g(y)}^{f(y)} h(x, y)\,dx\,dy$, work from the inside out.

1. **Inner integral.** Integrate in $x$ and treat $y$ as a constant. Substitute the limits $f(y)$ and $g(y)$ as you would numbers.
2. **Check.** After that substitution there must be no $x$ left. What remains is an expression in $y$ alone.
3. **Outer integral.** Integrate that expression in $y$ from $c$ to $d$.

For example, $\displaystyle\int_0^1\int_0^{y} 6x\,dx\,dy$ starts with the inner integral:

$$\int_0^{y} 6x\,dx = \Big[3x^2\Big]_{x=0}^{x=y} = 3y^2.$$

The outer integral is then $\displaystyle\int_0^1 3y^2\,dy = 1$.

---

## Example: evaluating a repeated integral
:: role=example kp=type-ii-double-integrals id=type-ii-double-integrals-sec3

Evaluate $\displaystyle\int_0^2\int_0^{y^2} 6x\,y\,dx\,dy$.

**Step 1: identify the order.** The inner integral is in $x$, from $0$ to $y^2$, so its upper limit depends on $y$. The outer integral is in $y$, from $0$ to $2$.

**Step 2: inner integral.** Treat $y$ as a constant, so $6y$ waits outside:

$$\int_0^{y^2} 6x\,y\,dx = 6y\left[\frac{x^2}{2}\right]_{x=0}^{x=y^2} = 6y\cdot\frac{y^4}{2} = 3y^5.$$

**Step 3: check.** No $x$ is left, so we can go on to the outer integral.

**Step 4: outer integral.**

$$\int_0^2 3y^5\,dy = \left[\frac{y^6}{2}\right]_0^2 = \frac{64}{2} = 32.$$

**Step 5: sanity check.** The integrand $6xy$ is positive on this region, so the answer must be positive. It is.

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-3a
? Evaluate $\displaystyle\int_0^1\int_0^{2y} (x + y)\,dx\,dy$.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** The inner integral is in $x$, from $0$ to $2y$, with $y$ as a constant. The antiderivative of $x + y$ in $x$ is $\dfrac{x^2}{2} + xy$:

$$\int_0^{2y} (x + y)\,dx = \left[\frac{x^2}{2} + xy\right]_{x=0}^{x=2y} = 2y^2 + 2y^2 = 4y^2.$$

**Step:** No $x$ is left. The outer integral is $\displaystyle\int_0^1 4y^2\,dy = \left[\frac{4y^3}{3}\right]_0^1 = \frac43$.

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-3b
? Evaluate $\displaystyle\int_1^2\int_y^{2y} 12\,x\,dx\,dy$.

**Answer:** 42

**Solution:**
**Step:** The inner integral is in $x$, from $y$ to $2y$. The antiderivative of $12x$ is $6x^2$:

$$\int_y^{2y} 12x\,dx = \Big[6x^2\Big]_{x=y}^{x=2y} = 6\cdot 4y^2 - 6y^2 = 18y^2.$$

**Step:** No $x$ is left. The outer integral is

$$\int_1^2 18y^2\,dy = \Big[6y^3\Big]_1^2 = 48 - 6 = 42.$$

---

## Calculating a double integral over a region
:: role=tutorial kp=type-ii-double-integrals

Now put the two halves together: describe $D$ as a type II region, write the repeated integral with $dx$ inside and $dy$ outside, and evaluate it from the inside out.

When the region is bounded by a circle, solve the circle for $x$. For $x^2 + y^2 = r^2$ this gives $x = \pm\sqrt{r^2 - y^2}$. The **right** half is $x = +\sqrt{r^2 - y^2}$ and the **left** half is $x = -\sqrt{r^2 - y^2}$. A region between the $y$-axis and the right half of the circle has $0 \le x \le \sqrt{r^2 - y^2}$, and its $y$ limits are the points where the circle meets the $y$-axis, $-r \le y \le r$.

When the inner integral is $\int x\,dx$ with such an upper limit, the square root disappears, because $\left(\sqrt{r^2 - y^2}\right)^2 = r^2 - y^2$.

---

## Example: calculating a double integral
:: role=example kp=type-ii-double-integrals id=type-ii-double-integrals-sec4

Evaluate $\displaystyle\iint\limits_D x\,y^2\,dA$, where $D$ is the region between the $y$-axis and the circle $x^2 + y^2 = 4$, with $x \ge 0$.

**Step 1: describe $D$.** Solving the circle for $x$ gives $x = \pm\sqrt{4 - y^2}$. The region has $x \ge 0$, so the right half applies. The circle meets the $y$-axis at $y = \pm 2$. A horizontal arrow enters at $x = 0$ and leaves through the circle:

$$D = \big\{-2 \le y \le 2,\ 0 \le x \le \sqrt{4 - y^2}\big\}.$$

**Step 2: write the repeated integral.**

$$\iint\limits_D x\,y^2\,dA = \int_{-2}^{2}\int_0^{\sqrt{4-y^2}} x\,y^2\,dx\,dy.$$

**Step 3: inner integral.** Treat $y$ as a constant. The square root disappears when we substitute the limit:

$$\int_0^{\sqrt{4-y^2}} x\,y^2\,dx = y^2\left[\frac{x^2}{2}\right]_0^{\sqrt{4-y^2}} = \frac{y^2\left(4 - y^2\right)}{2} = 2y^2 - \frac{y^4}{2}.$$

**Step 4: outer integral.** The integrand is even, so the integral over $[-2, 2]$ is twice the integral over $[0, 2]$:

$$\int_{-2}^{2}\left(2y^2 - \frac{y^4}{2}\right)dy = 2\left[\frac{2y^3}{3} - \frac{y^5}{10}\right]_0^{2} = 2\left(\frac{16}{3} - \frac{16}{5}\right) = \frac{64}{15}.$$

**Step 5: sanity check.** The integrand $xy^2$ is non-negative on this region, so the answer must be positive. It is.

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-4a
? Evaluate $\displaystyle\iint\limits_D x\,dA$, where $D$ is the triangle with corners $(0, 0)$, $(0, 2)$ and $(4, 0)$.

**Answer:** \frac{16}{3}

**Solution:**
**Step:** Describe $D$ as a type II region. The slanted side joins $(4, 0)$ and $(0, 2)$, so it is the line $y = 2 - \dfrac{x}{2}$, which gives $x = 4 - 2y$. A horizontal arrow enters at the $y$-axis, $x = 0$, and leaves through this line, for $0 \le y \le 2$:

$$\iint\limits_D x\,dA = \int_0^2\int_0^{4-2y} x\,dx\,dy.$$

**Step:** Inner integral:

$$\int_0^{4-2y} x\,dx = \left[\frac{x^2}{2}\right]_0^{4-2y} = \frac{(4 - 2y)^2}{2} = 2(2 - y)^2.$$

**Step:** No $x$ is left. The outer integral is

$$\int_0^2 2(2 - y)^2\,dy = \left[-\frac{2(2 - y)^3}{3}\right]_0^2 = 0 + \frac{2\cdot 8}{3} = \frac{16}{3}.$$

---

:: role=check kp=type-ii-double-integrals id=type-ii-double-integrals-lesson-check-4b
? Evaluate $\displaystyle\iint\limits_D y^2\,dA$, where $D$ is the finite region enclosed by the curve $x = y^2$ and the line $x = 4$.

**Answer:** \frac{128}{15}

**Solution:**
**Step:** The curve and the line meet where $y^2 = 4$, at $y = \pm 2$. A horizontal arrow enters through the parabola $x = y^2$ and leaves through the line $x = 4$, so

$$D = \big\{-2 \le y \le 2,\ y^2 \le x \le 4\big\},\qquad \iint\limits_D y^2\,dA = \int_{-2}^{2}\int_{y^2}^{4} y^2\,dx\,dy.$$

**Step:** Inner integral. The factor $y^2$ is a constant, so we multiply it by the length of the $x$ interval:

$$\int_{y^2}^{4} y^2\,dx = y^2\left(4 - y^2\right) = 4y^2 - y^4.$$

**Step:** No $x$ is left. The integrand is even, so the outer integral is twice the integral over $[0, 2]$:

$$2\int_0^2 \left(4y^2 - y^4\right)dy = 2\left[\frac{4y^3}{3} - \frac{y^5}{5}\right]_0^2 = 2\left(\frac{32}{3} - \frac{32}{5}\right) = \frac{128}{15}.$$

---

# Lesson: recap
:: id=type-ii-double-integrals-recap minutes=5 title="Recap: double integrals over type II regions"

## Double integrals over type II regions
:: role=tutorial kp=type-ii-double-integrals

For a type II region $D = \{c \le y \le d,\ g(y) \le x \le f(y)\}$,

$$\iint\limits_D h\,dA = \int_c^d\int_{g(y)}^{f(y)} h(x, y)\,dx\,dy.$$

Describe the region first. Write the curves as $x = \dots$, find the $y$ limits (given, or from the crossing points), and test a value of $y$ to see which curve is on the left. Then evaluate from the inside out: integrate in $x$ with $y$ constant, substitute the limits, check that no $x$ is left, and integrate in $y$.

For example, with $D = \{0 \le y \le 1,\ 0 \le x \le y\}$,

$$\iint\limits_D 2x\,dA = \int_0^1\left[x^2\right]_0^y dy = \int_0^1 y^2\,dy = \frac13.$$
