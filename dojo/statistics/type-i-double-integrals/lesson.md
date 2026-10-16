---
topic: type-i-double-integrals
title: Double integrals over type I regions
order: 323
kps:
  - key: type-i-double-integrals
    title: "Double integrals over a type I region: write them as a repeated integral with y limits that depend on x, then evaluate from the inside out"
    prerequisites: [type-i-ii-regions/type-i-ii-regions, antiderivatives/antiderivatives, rectangular-double-integrals/rectangular-double-integrals]
---

# Lesson: full
:: id=type-i-double-integrals-lesson minutes=22 title="Double integrals over type I regions"

## From a region to a repeated integral
:: role=tutorial kp=type-i-double-integrals

On a rectangle the limits of a repeated integral are all numbers. On a type I region they are not. If

$$D = \big\{(x, y) : a \le x \le b,\ g(x) \le y \le f(x)\big\},$$

then the double integral is the repeated integral

$$\iint\limits_D h(x, y)\,dA = \int_a^b\int_{g(x)}^{f(x)} h(x, y)\,dy\,dx.$$

Three things are worth noticing.

- The **inner** integral is in $y$, and its limits are the lower and upper functions $g(x)$ and $f(x)$.
- The **outer** integral is in $x$, and its limits are the numbers $a$ and $b$.
- The inner integral has to be the one in $y$. If you put $dx$ on the inside, the limits $g(x)$ and $f(x)$ would not make sense, because the inner variable would then appear in its own limits.

So the recipe has two halves. First **describe the region** as a type I region, exactly as in the previous lesson: write the curves as $y = \dots$, read the $x$ range, and draw a vertical arrow to find the lower and the upper curve. Then **copy those pieces into the repeated integral**, with $dy$ first and $dx$ last.

---

## Example: setting up the integral when the limits are given
:: role=example kp=type-i-double-integrals id=type-i-double-integrals-sec1

Let $D$ be the finite region enclosed by the lines $x = 0$ and $x = 2$ and the curves $y = x$ and $y = x^2 + 1$. Write $\displaystyle\iint\limits_D (x + 2y)\,dA$ as a repeated integral.

**Step 1: describe $D$ as a type I region.** The vertical lines give $0 \le x \le 2$. Both curves are already functions of $x$.

**Step 2: find the lower and upper curve.** Test $x = 1$: the line gives $y = 1$ and the parabola gives $y = 2$. In fact $x^2 + 1 - x = \left(x - \tfrac12\right)^2 + \tfrac34 > 0$ for every $x$, so the parabola is above the line on the whole interval. A vertical arrow enters through $y = x$ and leaves through $y = x^2 + 1$:

$$D = \big\{0 \le x \le 2,\ x \le y \le x^2 + 1\big\}.$$

**Step 3: copy the pieces.** The inner integral is in $y$ with the lower and upper functions as limits. The outer integral is in $x$ with the numbers $0$ and $2$:

$$\iint\limits_D (x + 2y)\,dA = \int_0^2\int_{x}^{x^2+1} (x + 2y)\,dy\,dx.$$

**Step 4: sanity check.** In the inner integral the variable $y$ runs between two functions of $x$, and the outer limits are plain numbers. After the inner integral is done no $y$ is left, so the outer integral is an ordinary integral in $x$.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-1a
? Let $D$ be the finite region enclosed by the lines $x = 1$ and $x = 4$ and the curves $y = \sqrt{x}$ and $y = x$. Write $\displaystyle\iint\limits_D x\,y\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D x\,y\,dA = \int_{\blank{1}}^{\blank{4}}\int_{\blank{\sqrt{x}}}^{\blank{x}} x\,y\,dy\,dx$

**Solution:**
**Step:** On a type I region the integral is $\displaystyle\int_a^b\int_{g(x)}^{f(x)} h\,dy\,dx$: numbers for $x$ on the outside, and the lower and upper functions for $y$ on the inside.

**Step:** The vertical lines give $1 \le x \le 4$. For $x \ge 1$ we have $\sqrt{x} \le x$ (at $x = 4$ the values are $2$ and $4$), so the lower function is $\sqrt{x}$ and the upper function is $x$.

**Step:** So the region is $\{1 \le x \le 4,\ \sqrt{x} \le y \le x\}$ and the integral is $\displaystyle\int_1^4\int_{\sqrt{x}}^{x} x\,y\,dy\,dx$.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-1b
? Let $D$ be the finite region enclosed by the lines $x = 0$ and $x = 3$, below by the $x$-axis and above by the line $y = 6 - 2x$. Write $\displaystyle\iint\limits_D (x + y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D (x + y)\,dA = \int_{\blank{0}}^{\blank{3}}\int_{\blank{0}}^{\blank{6-2x}} (x + y)\,dy\,dx$

**Solution:**
**Step:** The inner integral is in $y$, with limits that are functions of $x$, and the outer integral is in $x$, with numbers as limits.

**Step:** The vertical lines give $0 \le x \le 3$. The $x$-axis is the curve $y = 0$.

**Step:** A vertical arrow enters at $y = 0$ and leaves through the line $y = 6 - 2x$, which is above the axis for $x < 3$. So $D = \{0 \le x \le 3,\ 0 \le y \le 6 - 2x\}$ and the integral is $\displaystyle\int_0^3\int_0^{6-2x}(x + y)\,dy\,dx$.

---

## When the limits are not given
:: role=tutorial kp=type-i-double-integrals

Often the region is described only by its curves, such as "the finite region enclosed by $y = x^3$ and $y = 4x$ in the first quadrant". Then the $x$ limits are not written down, and we find them ourselves.

The region is bounded by the places where the curves **cross**. To find them, set the two functions equal and solve for $x$:

$$g(x) = f(x).$$

Keep only the solutions that lie in the part of the plane the question describes. "In the first quadrant" means $x \ge 0$, so a negative solution is dropped.

Then sketch the curves, or test one value of $x$ between the crossing points, to decide which curve is above. After that the repeated integral is built as before.

---

## Example: setting up the integral when the limits are not given
:: role=example kp=type-i-double-integrals id=type-i-double-integrals-sec2

Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^3$ and $y = 4x$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Step 1: find where the curves cross.** Set $x^3 = 4x$:

$$x^3 - 4x = 0 \quad\Longrightarrow\quad x(x^2 - 4) = 0 \quad\Longrightarrow\quad x = 0,\ \pm 2.$$

**Step 2: keep the right solutions.** The region lies in the first quadrant, so $x \ge 0$. We drop $x = -2$ and keep $0 \le x \le 2$.

**Step 3: decide which curve is on top.** Test $x = 1$: the cubic gives $1$ and the line gives $4$. So the line $y = 4x$ is above the cubic, and a vertical arrow enters through $y = x^3$ and leaves through $y = 4x$:

$$D = \big\{0 \le x \le 2,\ x^3 \le y \le 4x\big\}.$$

**Step 4: write the repeated integral.**

$$\iint\limits_D f(x, y)\,dA = \int_0^2\int_{x^3}^{4x} f(x, y)\,dy\,dx.$$

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-2a
? Let $D$ be the finite region in the first quadrant enclosed by the curves $y = x^3$ and $y = 9x$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D f(x, y)\,dA = \int_{\blank{0}}^{\blank{3}}\int_{\blank{x^3}}^{\blank{9x}} f(x, y)\,dy\,dx$

**Solution:**
**Step:** The curves cross where $x^3 = 9x$, so $x(x^2 - 9) = 0$ and $x = 0,\ \pm 3$. The region is in the first quadrant, so $x \ge 0$ and we keep $0 \le x \le 3$.

**Step:** To decide which curve is on top, test $x = 1$: the cubic gives $1$ and the line gives $9$. So the line is above the cubic.

**Step:** A vertical arrow enters through $y = x^3$ and leaves through $y = 9x$, so the integral is $\displaystyle\int_0^3\int_{x^3}^{9x} f(x, y)\,dy\,dx$.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-2b
? Let $D$ be the finite region enclosed by the curves $y = x^2$ and $y = 6 - x$. Write $\displaystyle\iint\limits_D f(x, y)\,dA$ as a repeated integral.

**Template:** $\displaystyle\iint\limits_D f(x, y)\,dA = \int_{\blank{-3}}^{\blank{2}}\int_{\blank{x^2}}^{\blank{6-x}} f(x, y)\,dy\,dx$

**Solution:**
**Step:** The curves cross where $x^2 = 6 - x$, so $x^2 + x - 6 = 0$ and $(x + 3)(x - 2) = 0$. The crossing points are at $x = -3$ and $x = 2$. Nothing restricts the quadrant this time, so both are kept and $-3 \le x \le 2$.

**Step:** To decide which curve is on top, test $x = 0$: the parabola gives $0$ and the line gives $6$. So the line is above the parabola.

**Step:** A vertical arrow enters through $y = x^2$ and leaves through $y = 6 - x$, so the integral is $\displaystyle\int_{-3}^{2}\int_{x^2}^{6-x} f(x, y)\,dy\,dx$.

---

## Evaluating a repeated integral with variable limits
:: role=tutorial kp=type-i-double-integrals

To evaluate $\displaystyle\int_a^b\int_{g(x)}^{f(x)} h(x, y)\,dy\,dx$, work from the inside out.

1. **Inner integral.** Integrate in $y$ and treat $x$ as a constant. Substitute the limits $f(x)$ and $g(x)$ as you would numbers.
2. **Check.** After that substitution there must be no $y$ left. What remains is an expression in $x$ alone.
3. **Outer integral.** Integrate that expression in $x$ from $a$ to $b$.

For example, $\displaystyle\int_0^1\int_x^{2x} (y - x)\,dy\,dx$ starts with the inner integral:

$$\int_x^{2x} (y - x)\,dy = \left[\frac{y^2}{2} - xy\right]_{y=x}^{y=2x} = (2x^2 - 2x^2) - \left(\frac{x^2}{2} - x^2\right) = \frac{x^2}{2}.$$

The outer integral is then $\displaystyle\int_0^1 \frac{x^2}{2}\,dx = \frac16$.

---

## Example: evaluating a repeated integral
:: role=example kp=type-i-double-integrals id=type-i-double-integrals-sec3

Evaluate $\displaystyle\int_0^2\int_0^{x} 3x\,y^2\,dy\,dx$.

**Step 1: identify the order.** The inner integral is in $y$, from $0$ to $x$, so the limits depend on $x$. The outer integral is in $x$, from $0$ to $2$.

**Step 2: inner integral.** Treat $x$ as a constant, so $3x$ waits outside:

$$\int_0^x 3x\,y^2\,dy = 3x\left[\frac{y^3}{3}\right]_{y=0}^{y=x} = 3x\cdot\frac{x^3}{3} = x^4.$$

**Step 3: check.** No $y$ is left, so we can go on to the outer integral.

**Step 4: outer integral.**

$$\int_0^2 x^4\,dx = \left[\frac{x^5}{5}\right]_0^2 = \frac{32}{5}.$$

**Step 5: sanity check.** The integrand $3xy^2$ is positive on this region, so the answer must be positive. It is.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-3a
? Evaluate $\displaystyle\int_0^2\int_0^{x} 2y\,dy\,dx$.

**Answer:** \frac{8}{3}

**Solution:**
**Step:** The inner integral is in $y$, from $0$ to $x$, so we integrate $2y$ and substitute the limits:

$$\int_0^x 2y\,dy = \Big[y^2\Big]_{y=0}^{y=x} = x^2.$$

**Step:** No $y$ is left. The outer integral is $\displaystyle\int_0^2 x^2\,dx = \left[\frac{x^3}{3}\right]_0^2 = \frac{8}{3}$.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-3b
? Evaluate $\displaystyle\int_0^1\int_{x^2}^{x} 12\,x\,y\,dy\,dx$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The inner integral is in $y$, from $x^2$ to $x$. The factor $12x$ is a constant for the inner integral:

$$\int_{x^2}^{x} 12x\,y\,dy = 12x\left[\frac{y^2}{2}\right]_{y=x^2}^{y=x} = 6x\left(x^2 - x^4\right) = 6x^3 - 6x^5.$$

**Step:** No $y$ is left. The outer integral is

$$\int_0^1 \left(6x^3 - 6x^5\right)dx = \left[\frac{3x^4}{2} - x^6\right]_0^1 = \frac32 - 1 = \frac12.$$

---

## Calculating a double integral over a region
:: role=tutorial kp=type-i-double-integrals

Now put the two halves together. A typical question gives a function and a region, and asks for the value of $\displaystyle\iint\limits_D h\,dA$. The steps are:

1. describe $D$ as a type I region (limits, lower and upper curve);
2. write the repeated integral, with $dy$ inside and $dx$ outside;
3. evaluate it from the inside out.

When the region is bounded by a circle, solve the circle's equation for $y$. For $x^2 + y^2 = r^2$ this gives $y = \pm\sqrt{r^2 - x^2}$. The **upper** half of the circle is $y = +\sqrt{r^2 - x^2}$, and the **lower** half is $y = -\sqrt{r^2 - x^2}$. The $x$ limits are the points where the circle meets the $x$-axis, so $-r \le x \le r$ for a half-disc.

When the inner integral is $\int y\,dy$ over such a limit, the square root disappears, because $\left(\sqrt{r^2 - x^2}\right)^2 = r^2 - x^2$.

---

## Example: calculating a double integral
:: role=example kp=type-i-double-integrals id=type-i-double-integrals-sec4

Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the region above the $x$-axis enclosed by the circle $x^2 + y^2 = 4$.

**Step 1: describe $D$.** Solving the circle for $y$ gives $y = \pm\sqrt{4 - x^2}$. The region is above the axis, so the upper half applies. The circle meets the $x$-axis at $x = \pm 2$. A vertical arrow enters at $y = 0$ and leaves through the circle:

$$D = \big\{-2 \le x \le 2,\ 0 \le y \le \sqrt{4 - x^2}\big\}.$$

**Step 2: write the repeated integral.**

$$\iint\limits_D y\,dA = \int_{-2}^{2}\int_0^{\sqrt{4-x^2}} y\,dy\,dx.$$

**Step 3: inner integral.** The square root disappears when we substitute:

$$\int_0^{\sqrt{4-x^2}} y\,dy = \left[\frac{y^2}{2}\right]_{y=0}^{y=\sqrt{4-x^2}} = \frac{4 - x^2}{2}.$$

**Step 4: outer integral.**

$$\int_{-2}^{2} \frac{4 - x^2}{2}\,dx = \frac12\left[4x - \frac{x^3}{3}\right]_{-2}^{2} = \frac12\left(\frac{16}{3} + \frac{16}{3}\right) = \frac{16}{3}.$$

**Step 5: sanity check.** The integrand $y$ is positive on the upper half-disc, so the answer must be positive. It is.

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-4a
? Evaluate $\displaystyle\iint\limits_D 6xy\,dA$, where $D$ is the triangle enclosed by the lines $x = 0$, $y = 0$ and $y = 1 - x$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Describe $D$ as a type I region. The triangle has corners $(0, 0)$, $(1, 0)$ and $(0, 1)$, so $0 \le x \le 1$. A vertical arrow enters at $y = 0$ and leaves through $y = 1 - x$:

$$\iint\limits_D 6xy\,dA = \int_0^1\int_0^{1-x} 6xy\,dy\,dx.$$

**Step:** Inner integral, with $6x$ as a constant:

$$\int_0^{1-x} 6xy\,dy = 6x\left[\frac{y^2}{2}\right]_0^{1-x} = 3x(1 - x)^2 = 3x - 6x^2 + 3x^3.$$

**Step:** Outer integral:

$$\int_0^1 \left(3x - 6x^2 + 3x^3\right)dx = \left[\frac{3x^2}{2} - 2x^3 + \frac{3x^4}{4}\right]_0^1 = \frac32 - 2 + \frac34 = \frac14.$$

---

:: role=check kp=type-i-double-integrals id=type-i-double-integrals-lesson-check-4b
? Evaluate $\displaystyle\iint\limits_D y\,dA$, where $D$ is the region in the first quadrant enclosed by the circle $x^2 + y^2 = 4$.

**Answer:** \frac{8}{3}

**Solution:**
**Step:** The first quadrant means $x \ge 0$ and $y \ge 0$. The circle gives $y = \sqrt{4 - x^2}$ for the upper part, and it meets the $x$-axis at $x = 2$. So

$$D = \big\{0 \le x \le 2,\ 0 \le y \le \sqrt{4 - x^2}\big\}.$$

**Step:** Inner integral. The square root disappears when we substitute the limits, because $\left(\sqrt{4 - x^2}\right)^2 = 4 - x^2$:

$$\int_0^{\sqrt{4-x^2}} y\,dy = \left[\frac{y^2}{2}\right]_0^{\sqrt{4-x^2}} = \frac{4 - x^2}{2}.$$

**Step:** Outer integral:

$$\int_0^2 \frac{4 - x^2}{2}\,dx = \frac12\left[4x - \frac{x^3}{3}\right]_0^{2} = \frac12\left(8 - \frac83\right) = \frac83.$$

---

# Lesson: recap
:: id=type-i-double-integrals-recap minutes=5 title="Recap: double integrals over type I regions"

## Double integrals over type I regions
:: role=tutorial kp=type-i-double-integrals

For a type I region $D = \{a \le x \le b,\ g(x) \le y \le f(x)\}$,

$$\iint\limits_D h\,dA = \int_a^b\int_{g(x)}^{f(x)} h(x, y)\,dy\,dx.$$

Describe the region first. If the $x$ limits are not given, find them by solving $g(x) = f(x)$ and keeping the solutions that fit the region, and test a value of $x$ to see which curve is on top. Then evaluate from the inside out: integrate in $y$ with $x$ constant, substitute the limits, check that no $y$ is left, and integrate in $x$.

For example, with $D = \{0 \le x \le 1,\ 0 \le y \le x\}$,

$$\iint\limits_D 2y\,dA = \int_0^1\left[y^2\right]_0^x dx = \int_0^1 x^2\,dx = \frac13.$$
