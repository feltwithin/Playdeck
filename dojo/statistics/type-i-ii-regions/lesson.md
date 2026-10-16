---
topic: type-i-ii-regions
title: Type I and type II regions
order: 322
kps:
  - key: type-i-ii-regions
    title: "Describing a region in the plane as type I (bounds on y depend on x) or type II (bounds on x depend on y), or neither"
    prerequisites: [rectangular-double-integrals/rectangular-double-integrals]
---

# Lesson: full
:: id=type-i-ii-regions-lesson minutes=18 title="Type I and type II regions"

## Type I regions: bounded above and below
:: role=tutorial kp=type-i-ii-regions

A rectangle has constant limits for both variables. Most regions you meet are not rectangles: one of their sides is a curve. To integrate over such a region we first have to **describe** it with inequalities, and the description depends on which variable we let run first.

A **type I region** sits between two vertical lines $x = a$ and $x = b$, and between two curves $y = g(x)$ below and $y = f(x)$ above, where $f$ and $g$ are continuous:

$$D = \big\{(x, y) : a \le x \le b,\ g(x) \le y \le f(x)\big\}.$$

The limits of $x$ are **numbers**. The limits of $y$ are **functions of $x$**.

There is a quick test. Draw a vertical line through the region. In a type I region the line enters through the lower curve $y = g(x)$, travels through the region in **one piece**, and leaves through the upper curve $y = f(x)$.

To describe a region as type I, follow three moves:

- write every boundary curve as $y = \dots$ (a function of $x$);
- read off the smallest and largest $x$;
- draw a vertical arrow upward and note the curve it enters through and the curve it leaves through.

---

## Example: describing a type I region
:: role=example kp=type-i-ii-regions id=type-i-ii-regions-sec1

![Region between y = x squared below and y = x + 2 above, for x from 0 to 1, with an arrow going up through it](https://posh-nightingale-269.convex.site/dojo/figures/ed12532957d1da6e.svg)

The shaded region is bounded on the left by the $y$-axis, on the right by the line $x = 1$, below by the parabola $y = x^2$ and above by the line $y - x = 2$. Describe it as a type I region.

**Step 1: recall the form.** A type I region is $\{a \le x \le b,\ g(x) \le y \le f(x)\}$, so we need $a$, $b$, $g$ and $f$.

**Step 2: write the curves as functions of $x$.** The parabola is already $y = x^2$. The line $y - x = 2$ becomes $y = x + 2$.

**Step 3: read the $x$ limits.** The region lies between the $y$-axis, $x = 0$, and the line $x = 1$. So $0 \le x \le 1$.

**Step 4: draw a vertical arrow.** An upward arrow enters the region through the parabola $y = x^2$ and leaves through the line $y = x + 2$. So $g(x) = x^2$ and $f(x) = x + 2$.

**Step 5: put it together.**

$$D = \big\{(x, y) : 0 \le x \le 1,\ x^2 \le y \le x + 2\big\}.$$

**Step 6: sanity check.** At $x = 0$ the region runs from $y = 0$ to $y = 2$, and at $x = 1$ from $y = 1$ to $y = 3$. The upper curve is above the lower one all the way, as it should be.

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-1a
? A region is bounded by the lines $x = 1$ and $x = 3$, below by the curve $y = x^2$ and above by the line $y = 4x$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{1} \le x \le \blank{3},\ \blank{x^2} \le y \le \blank{4x}\big\}$

**Solution:**
**Step:** A type I region has the form $\{a \le x \le b,\ g(x) \le y \le f(x)\}$. The limits of $x$ are numbers and the limits of $y$ are functions of $x$.

**Step:** The vertical lines give the numbers $x = 1$ and $x = 3$, so $1 \le x \le 3$.

**Step:** A vertical arrow enters through the lower curve $y = x^2$ and leaves through the upper curve $y = 4x$. On $[1, 3]$ we have $x^2 \le 4x$, because $x \le 4$ there, so these are the right way round. The region is $\{1 \le x \le 3,\ x^2 \le y \le 4x\}$.

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-1b
? A region is bounded by the lines $x = 0$ and $x = 2$, below by the line $2y = x$ and above by the line $x + y = 3$. Fill in its description as a type I region.

**Template:** $D = \big\{(x, y) : \blank{0} \le x \le \blank{2},\ \blank{x/2} \le y \le \blank{3-x} \big\}$

**Solution:**
**Step:** A type I region has the form $\{a \le x \le b,\ g(x) \le y \le f(x)\}$, so the curves must be written as $y = \dots$ first.

**Step:** The line $2y = x$ becomes $y = \dfrac{x}{2}$, and the line $x + y = 3$ becomes $y = 3 - x$.

**Step:** The vertical lines give $0 \le x \le 2$. A vertical arrow enters through $y = \dfrac{x}{2}$ and leaves through $y = 3 - x$. At $x = 2$ these are $1$ and $1$, so the two lines meet there, and for smaller $x$ the line $y = 3 - x$ is higher. The region is $\{0 \le x \le 2,\ \tfrac{x}{2} \le y \le 3 - x\}$.

---

## Type II regions: bounded left and right
:: role=tutorial kp=type-i-ii-regions

A **type II region** is the same idea with the roles of $x$ and $y$ swapped. It lies between two horizontal lines $y = c$ and $y = d$, and between two curves $x = g(y)$ on the left and $x = f(y)$ on the right:

$$D = \big\{(x, y) : c \le y \le d,\ g(y) \le x \le f(y)\big\}.$$

Now the limits of $y$ are **numbers** and the limits of $x$ are **functions of $y$**.

The test uses a horizontal line. In a type II region it enters through the left curve, travels in **one piece**, and leaves through the right curve.

The three moves change in the same way. Write every curve as $x = \dots$, read off the smallest and largest $y$, then draw a horizontal arrow from left to right and note where it enters and leaves.

Rewriting a curve as $x = \dots$ can need a square root. The parabola $y = x^2$ gives $x = \pm\sqrt{y}$, and we pick the sign that matches the part of the parabola that bounds the region. For the right half of the parabola, where $x \ge 0$, we take $x = +\sqrt{y}$.

---

## Example: describing a type II region
:: role=example kp=type-i-ii-regions id=type-i-ii-regions-sec2

![Region between the parabola y = x squared on the left and the line x = 2 on the right, from y = 0 to y = 4, with an arrow going right through it](https://posh-nightingale-269.convex.site/dojo/figures/489d11798cabb225.svg)

The shaded region is bounded by the $x$-axis, the line $x = 2$ and the right half of the parabola $y = x^2$. The parabola meets the line $x = 2$ at the point $(2, 4)$. Describe the region as a type II region.

**Step 1: recall the form.** A type II region is $\{c \le y \le d,\ g(y) \le x \le f(y)\}$, so we need $c$, $d$, $g$ and $f$.

**Step 2: write the curves as functions of $y$.** The line $x = 2$ is already a function of $y$ (the constant $2$). The parabola $y = x^2$ becomes $x = \pm\sqrt{y}$. The region uses the right half, where $x \ge 0$, so we keep $x = \sqrt{y}$.

**Step 3: read the $y$ limits.** The region starts at the $x$-axis, $y = 0$, and reaches up to the point $(2, 4)$. So $0 \le y \le 4$.

**Step 4: draw a horizontal arrow.** An arrow going right enters the region through the parabola $x = \sqrt{y}$ and leaves through the line $x = 2$. So $g(y) = \sqrt{y}$ and $f(y) = 2$.

**Step 5: put it together.**

$$D = \big\{(x, y) : 0 \le y \le 4,\ \sqrt{y} \le x \le 2\big\}.$$

**Step 6: sanity check.** At $y = 4$ the interval of $x$ shrinks to $\sqrt4 \le x \le 2$, a single point. That matches the picture, where the parabola meets the line at $(2, 4)$.

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-2a
? A region is bounded by the lines $y = 1$ and $y = 3$, on the left by the line $x = y$ and on the right by the curve $x = y^2$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{1} \le y \le \blank{3},\ \blank{y} \le x \le \blank{y^2} \big\}$

**Solution:**
**Step:** A type II region has the form $\{c \le y \le d,\ g(y) \le x \le f(y)\}$. Now the limits of $y$ are numbers and the limits of $x$ are functions of $y$.

**Step:** The horizontal lines give $1 \le y \le 3$.

**Step:** A horizontal arrow enters through the left curve $x = y$ and leaves through the right curve $x = y^2$. For $y \ge 1$ we have $y \le y^2$, so the curves are the right way round. The region is $\{1 \le y \le 3,\ y \le x \le y^2\}$.

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-2b
? A region is bounded on the left by the line $y = 3x$ and on the right by the parabola $y = x^2$ with $x \ge 0$. The two curves meet at the points $(0, 0)$ and $(3, 9)$. Fill in its description as a type II region.

**Template:** $D = \big\{(x, y) : \blank{0} \le y \le \blank{9},\ \blank{y/3} \le x \le \blank{\sqrt{y}} \big\}$

**Solution:**
**Step:** A type II region has the form $\{c \le y \le d,\ g(y) \le x \le f(y)\}$, so every curve must be written as $x = \dots$ first.

**Step:** The line $y = 3x$ becomes $x = \dfrac{y}{3}$. The parabola $y = x^2$ with $x \ge 0$ becomes $x = \sqrt{y}$.

**Step:** The curves meet at $(0, 0)$ and $(3, 9)$, so $0 \le y \le 9$. To see which curve is on the left, test $y = 4$: the line gives $x = \dfrac43$ and the parabola gives $x = 2$. The line is on the left.

**Step:** The region is $\{0 \le y \le 9,\ \tfrac{y}{3} \le x \le \sqrt{y}\}$.

---

## Type I, type II, both or neither
:: role=tutorial kp=type-i-ii-regions

A region can be type I, type II, both, or neither. Use the two line tests.

- **Type I:** every vertical line meets the region in one piece (or not at all).
- **Type II:** every horizontal line meets the region in one piece (or not at all).

Many familiar regions pass both tests. A rectangle, a triangle and the region between a parabola and a line all do, and each can be described in two ways. The same double integral can then be set up in either order.

A region fails a test when some line crosses it in **two separate pieces**. The classic case is a ring with a hole in the middle. The $y$-axis meets the ring between two circles of radius $1$ and $2$ in two pieces, one above the hole and one below it:

![A ring between circles of radius 1 and radius 2; the y-axis crosses it in two separate pieces, from -2 to -1 and from 1 to 2](https://posh-nightingale-269.convex.site/dojo/figures/0e37218928b8f7eb.svg)

So the ring is not type I. The $x$-axis crosses it in two pieces as well, so it is not type II either. The ring is **neither**.

---

## Example: classifying a region
:: role=example kp=type-i-ii-regions id=type-i-ii-regions-sec3

Which statements are true about the finite region between the parabola $y = x^2$ and the line $y = 2x$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

**Step 1: find the corners.** The curves meet where $x^2 = 2x$, which gives $x = 0$ and $x = 2$. So the corners are $(0, 0)$ and $(2, 4)$. Between them the line is above the parabola, because at $x = 1$ the line gives $2$ and the parabola gives $1$.

**Step 2: vertical test.** A vertical line at any $x$ between $0$ and $2$ enters through the parabola and leaves through the line, in one piece. So the region is type I:

$$D = \big\{0 \le x \le 2,\ x^2 \le y \le 2x\big\}.$$

**Step 3: horizontal test.** A horizontal line at any height $y$ between $0$ and $4$ enters through the line $x = \dfrac{y}{2}$ and leaves through the parabola $x = \sqrt{y}$, in one piece. So the region is type II:

$$D = \big\{0 \le y \le 4,\ \tfrac{y}{2} \le x \le \sqrt{y}\big\}.$$

**Step 4: conclude.** The region is both type I and type II, so statement III is false. The answer is "I and II only".

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-3a
? Which statements are true about the finite region between the circles $x^2 + y^2 = 1$ and $x^2 + y^2 = 9$?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** The region is a ring: all points between a circle of radius $1$ and a circle of radius $3$, with a hole in the middle.

**Step:** Vertical test. The $y$-axis meets the ring in two pieces, $-3 \le y \le -1$ and $1 \le y \le 3$, with the hole between them. So the ring is not type I.

**Step:** Horizontal test. The $x$-axis meets the ring in two pieces, $-3 \le x \le -1$ and $1 \le x \le 3$. So the ring is not type II.

**Step:** It fails both tests, so only statement III is true.

---

:: role=check kp=type-i-ii-regions id=type-i-ii-regions-lesson-check-3b
? Which statements are true about the finite region between the parabola $y = 4 - x^2$ and the $x$-axis?

I. It is a type I region.

II. It is a type II region.

III. It is neither type I nor type II.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The parabola meets the $x$-axis where $4 - x^2 = 0$, so at $x = -2$ and $x = 2$. The region is the arch between them, with its top at $(0, 4)$.

**Step:** Vertical test. A vertical line at $x$ between $-2$ and $2$ enters at the $x$-axis and leaves through the parabola, in one piece. So it is type I: $\{-2 \le x \le 2,\ 0 \le y \le 4 - x^2\}$.

**Step:** Horizontal test. A horizontal line at height $y$ between $0$ and $4$ enters through the left half of the parabola, $x = -\sqrt{4 - y}$, and leaves through the right half, $x = \sqrt{4 - y}$, in one piece. So it is type II: $\{0 \le y \le 4,\ -\sqrt{4-y} \le x \le \sqrt{4-y}\}$.

**Step:** The region is both, so statements I and II are true.

---

# Lesson: recap
:: id=type-i-ii-regions-recap minutes=4 title="Recap: type I and type II regions"

## Type I and type II regions
:: role=tutorial kp=type-i-ii-regions

A **type I** region is $\{a \le x \le b,\ g(x) \le y \le f(x)\}$: numbers for $x$, functions of $x$ for $y$. A vertical line crosses it in one piece. Write the curves as $y = \dots$, then read the $x$ range and the lower and upper curve.

A **type II** region is $\{c \le y \le d,\ g(y) \le x \le f(y)\}$: numbers for $y$, functions of $y$ for $x$. A horizontal line crosses it in one piece. Write the curves as $x = \dots$, then read the $y$ range and the left and right curve.

A region can be both (a triangle) or neither (a ring with a hole). For example, the triangle with corners $(0, 0)$, $(2, 0)$ and $(0, 2)$ is

$$\{0 \le x \le 2,\ 0 \le y \le 2 - x\} \quad\text{and also}\quad \{0 \le y \le 2,\ 0 \le x \le 2 - y\}.$$
