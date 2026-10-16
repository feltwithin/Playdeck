---
topic: joint-continuous
title: Joint distributions of two continuous random variables
order: 331
kps:
  - key: joint-continuous
    title: "Joint pdf of two continuous random variables: check that a function is a valid joint pdf, find an unknown constant by integrating over the support, and integrate to get a probability"
    prerequisites: [joint-discrete/joint-discrete, pdf-infinite-domains/pdf-infinite-domains, type-i-double-integrals/type-i-double-integrals, type-ii-double-integrals/type-ii-double-integrals]
---

# Lesson: full
:: id=joint-continuous-lesson minutes=18 title="Joint distributions of two continuous random variables"

## From a table to a surface
:: role=tutorial kp=joint-continuous

For two discrete variables we added cells of a table. When $X$ and $Y$ are continuous, say the position $(X, Y)$ where a drill hits a metal plate, there are no cells. Instead there is a **joint probability density function** $f(x, y)$, a surface above the $xy$-plane. Probability is the volume under the surface above a region.

A function $f(x, y)$ is a joint pdf when it meets three conditions:

- $f(x, y) \ge 0$ for every point $(x, y)$.
- $\displaystyle\iint_{\mathbb{R}^2} f(x, y)\,dx\,dy = 1$: the total volume under the surface is $1$.
- $\displaystyle P\big((X, Y) \in A\big) = \iint_A f(x, y)\,dx\,dy$ for any region $A$.

These are the double-sum rules of the discrete table with sums replaced by integrals, and the one-variable pdf rules with one more variable. The density is $0$ outside its **support**, the region $D$ where the formula applies, so in practice the second condition only integrates over $D$:

$$\iint_D f(x, y)\,dA = 1.$$

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-0
? A drill position has joint pdf $f(x, y) = c$ for $1 \le x \le 3$ and $0 \le y \le 4$, and $0$ elsewhere. Find $c$.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** The total volume under a joint pdf is $1$: $\displaystyle\iint_D f(x,y)\,dA = 1$. Here $f$ is the constant $c$ over a rectangle, so the volume is $c$ times the area of the rectangle.

**Step:** The rectangle is $2$ wide and $4$ tall, so its area is $2 \times 4 = 8$ and the volume is $8c$.

**Step:** Setting $8c = 1$ gives $c = \tfrac{1}{8}$. This is positive, so the first condition holds too.

---

## Example: a constant on a rectangle
:: role=example kp=joint-continuous id=joint-continuous-sec1

The width $X$ and height $Y$ (in mm) of a micro-chip have joint pdf $f(x, y) = c\,(x + y)$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Step 1: write the conditions.** Since $c > 0$ and $x + y \ge 0$ on the support, $f \ge 0$ everywhere. The remaining condition is that the volume is $1$:

$$\iint_D f(x, y)\,dA = \int_0^2\int_0^1 c\,(x + y)\,dy\,dx = 1.$$

**Step 2: inner integral.** Integrate in $y$ and treat $x$ as a constant:

$$\int_0^1 (x + y)\,dy = \Big[xy + \tfrac{y^2}{2}\Big]_{y=0}^{y=1} = x + \tfrac12.$$

**Step 3: outer integral.** Now integrate in $x$:

$$\int_0^2 \Big(x + \tfrac12\Big)\,dx = \Big[\tfrac{x^2}{2} + \tfrac{x}{2}\Big]_0^2 = 2 + 1 = 3.$$

**Step 4: solve for $c$.** The volume is $3c$, so $3c = 1$ and $c = \tfrac13$.

**Step 5: check.** The density is then $\tfrac13(x + y)$, which is never negative, and the volume is $1$ by construction. Because $c$ multiplies the whole integral, we can also integrate without $c$ first and divide.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-1a
? $X$ and $Y$ have joint pdf $f(x, y) = c\,x\,y$ for $0 \le x \le 3$ and $0 \le y \le 2$, and $0$ elsewhere. Find $c$.

**Answer:** \frac{1}{9}

**Solution:**
**Step:** The conditions are $f \ge 0$ and $\displaystyle\iint_D f\,dA = 1$. Since $c > 0$ and $xy \ge 0$ on the support, only the volume condition needs work: $\displaystyle\int_0^3\int_0^2 c\,x\,y\,dy\,dx = 1$.

**Step:** The inner integral is $\displaystyle\int_0^2 xy\,dy = x\cdot\tfrac{y^2}{2}\Big|_0^2 = 2x$.

**Step:** The outer integral is $\displaystyle\int_0^3 2x\,dx = \big[x^2\big]_0^3 = 9$, so the volume is $9c$.

**Step:** $9c = 1$, so $c = \tfrac19$.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-1b
? On $D = [0, 1] \times [0, 2]$, consider three functions that are $0$ outside $D$:

$f(x, y) = xy$

$g(x, y) = x - y$

$h(x, y) = \tfrac13(x + y)$

Which of them are valid joint pdfs?

1. $f$ and $g$ only
2. $f$ and $h$ only
3. $g$ and $h$ only
4. $h$ only
5. $f$, $g$ and $h$

**Correct:** 2

**Solution:**
**Step:** A valid joint pdf must be non-negative and its integral over $D$ must equal $1$. Test both conditions for each function.

**Step:** For $f = xy$: it is non-negative on $D$, and $\displaystyle\int_0^1\int_0^2 xy\,dy\,dx = \int_0^1 2x\,dx = 1$. So $f$ is valid.

**Step:** For $g = x - y$: at the point $(0, 1)$ in $D$ it equals $-1 < 0$, so the first condition fails. $g$ is not valid, whatever its integral is.

**Step:** For $h = \tfrac13(x + y)$: it is non-negative, and $\displaystyle\int_0^1\int_0^2 (x + y)\,dy\,dx = \int_0^1 (2x + 2)\,dx = 3$, so the integral of $h$ is $\tfrac13 \cdot 3 = 1$. So $h$ is valid. The valid ones are $f$ and $h$.

---

## When the support is not a rectangle
:: role=tutorial kp=joint-continuous

Often the support is a triangle or a region between curves, such as $0 \le x \le y \le 1$. The second condition still integrates over the support only, but now the limits of the inner integral depend on the outer variable. Three habits keep this reliable.

- **Sketch the support** and mark the boundary lines or curves.
- **Pick one order.** If $x$ runs from $0$ to $y$ for each $y$, integrate $dx$ first with $y$ from $0$ to $1$ (a type II description). If $y$ runs between two functions of $x$, integrate $dy$ first (type I).
- **The outer limits are numbers**, and the inner limits may contain the outer variable.

When the support reaches out to infinity, such as $0 \le x \le y < \infty$, the same method works, and the limit at infinity is $0$ for a decaying exponential like $e^{-y}$.

---

## Example: a triangular support
:: role=example kp=joint-continuous id=joint-continuous-sec2

$X$ and $Y$ have joint pdf $f(x, y) = c\,(x + y)$ for $0 \le x \le y \le 1$, and $0$ elsewhere, where $c > 0$. Find $c$.

**Step 1: sketch the support.** The conditions $0 \le x \le y \le 1$ describe a triangle with corners $(0, 0)$, $(0, 1)$ and $(1, 1)$: it lies above the line $y = x$ and below the line $y = 1$. The function is non-negative there because $c > 0$.

**Step 2: choose the order.** For a fixed $y$, $x$ runs from $0$ to $y$, and then $y$ runs from $0$ to $1$. So the volume is

$$\int_0^1\int_0^y c\,(x + y)\,dx\,dy = 1.$$

**Step 3: inner integral.** In $x$, with $y$ constant:

$$\int_0^y (x + y)\,dx = \Big[\tfrac{x^2}{2} + xy\Big]_{x=0}^{x=y} = \tfrac{y^2}{2} + y^2 = \tfrac{3y^2}{2}.$$

**Step 4: outer integral.**

$$\int_0^1 \tfrac{3y^2}{2}\,dy = \Big[\tfrac{y^3}{2}\Big]_0^1 = \tfrac12.$$

**Step 5: solve.** The volume is $\tfrac{c}{2}$, so $\tfrac{c}{2} = 1$ and $c = 2$.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-2a
? $X$ and $Y$ have joint pdf $f(x, y) = c\,y$ for $0 \le x \le y \le 2$, and $0$ elsewhere. Find $c$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The support is the triangle $0 \le x \le y \le 2$. For each $y$, $x$ runs from $0$ to $y$, so the condition is $\displaystyle\int_0^2\int_0^y c\,y\,dx\,dy = 1$.

**Step:** The inner integral treats $y$ as a constant: $\displaystyle\int_0^y y\,dx = y\cdot y = y^2$.

**Step:** The outer integral is $\displaystyle\int_0^2 y^2\,dy = \tfrac{y^3}{3}\Big|_0^2 = \tfrac83$, so the volume is $\tfrac{8c}{3}$.

**Step:** $\tfrac{8c}{3} = 1$ gives $c = \tfrac38$.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-2b
? $X$ and $Y$ have joint pdf $f(x, y) = c\,e^{-2x - y}$ for $0 \le x \le y < \infty$, and $0$ elsewhere. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The volume must be $1$: $\displaystyle\int_0^\infty\int_x^\infty c\,e^{-2x-y}\,dy\,dx = 1$. For each $x$, $y$ runs from $x$ to infinity, so $dy$ goes inside.

**Step:** The inner integral treats $e^{-2x}$ as a constant: $\displaystyle\int_x^\infty e^{-2x}e^{-y}\,dy = e^{-2x}\big[-e^{-y}\big]_x^\infty = e^{-2x}\cdot e^{-x} = e^{-3x}$.

**Step:** The outer integral is $\displaystyle\int_0^\infty e^{-3x}\,dx = \tfrac13$, so the volume is $\tfrac{c}{3}$.

**Step:** $\tfrac{c}{3} = 1$, so $c = 3$.

---

## Probabilities from a joint pdf
:: role=tutorial kp=joint-continuous

To find $P\big((X, Y) \in A\big)$ you integrate the density over $A$, but only where the density is not zero, so the region of integration is $A$ **intersected with the support**:

$$P\big((X, Y) \in A\big) = \iint_{A \cap D} f(x, y)\,dA.$$

For a rectangle $A = \{a \le X \le b,\ c \le Y \le d\}$ inside the support this is $\displaystyle\int_c^d\int_a^b f\,dx\,dy$. When the density is a constant $k$, the integral is just $k$ times the area of $A \cap D$, so no integration is needed. A single point has probability $0$, so $<$ and $\le$ give the same answer.

---

## Example: probability over a sub-rectangle
:: role=example kp=joint-continuous id=joint-continuous-sec3

A drill position $(X, Y)$ (in cm) has constant density $f(x, y) = \tfrac{1}{10}$ on $0 \le x \le 5$, $0 \le y \le 2$, and $0$ elsewhere. Find $P(X > 1,\ Y < 1.5)$.

**Step 1: recall the rule.** The probability is $\displaystyle\iint_{A\cap D} f\,dA$, where $A$ is the event and $D$ is the support. The density is a constant, so this is $\tfrac{1}{10}\times\text{area}(A \cap D)$.

**Step 2: find $A \cap D$.** The event $X > 1$ and $Y < 1.5$ intersected with the support gives $1 < x \le 5$ and $0 \le y < 1.5$: a rectangle that is $5 - 1 = 4$ wide and $1.5$ tall.

**Step 3: multiply.** The area is $4 \times 1.5 = 6$, so

$$P(X > 1, Y < 1.5) = \tfrac{1}{10}\cdot 6 = 0.6.$$

**Step 4: check.** The whole support has area $5 \times 2 = 10$ and probability $1$. This rectangle covers $6$ of the $10$ units of area, that is $60\%$.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-3a
? $X$ and $Y$ have constant density $f(x, y) = \tfrac{1}{12}$ on $0 \le x \le 4$, $0 \le y \le 3$, and $0$ elsewhere. Find $P(X < 1,\ Y > 1)$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The probability is $\displaystyle\iint_{A \cap D} f\,dA$. With a constant density it is $\tfrac1{12}$ times the area of $A \cap D$.

**Step:** $X < 1$ inside the support means $0 \le x < 1$, and $Y > 1$ means $1 < y \le 3$. This is a rectangle $1$ wide and $2$ tall, with area $2$.

**Step:** $P = \tfrac{1}{12}\cdot 2 = \tfrac16$.

---

:: role=check kp=joint-continuous id=joint-continuous-lesson-check-3b
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac{1}{4}\,x\,y$ for $0 \le x \le 2$, $0 \le y \le 2$, and $0$ elsewhere. Find $P(X \le 1,\ Y \ge 1)$.

**Answer:** \frac{3}{16}

**Solution:**
**Step:** The event is a rectangle inside the support: $0 \le x \le 1$ and $1 \le y \le 2$. The density is not constant, so integrate: $\displaystyle P = \int_1^2\int_0^1 \tfrac14\,xy\,dx\,dy$.

**Step:** The inner integral is $\displaystyle\int_0^1 \tfrac14 xy\,dx = \tfrac14 y\cdot\tfrac12 = \tfrac{y}{8}$.

**Step:** The outer integral is $\displaystyle\int_1^2 \tfrac{y}{8}\,dy = \tfrac{1}{16}\big[y^2\big]_1^2 = \tfrac{1}{16}(4 - 1) = \tfrac{3}{16}$.

**Step:** Check: because $f$ factors as $\tfrac{x}{2}\cdot\tfrac{y}{2}$, the answer is $\int_0^1\tfrac x2\,dx\cdot\int_1^2\tfrac y2\,dy = \tfrac14\cdot\tfrac34 = \tfrac{3}{16}$.

---

# Lesson: recap
:: id=joint-continuous-recap minutes=4 title="Recap: joint distributions of two continuous random variables"

## Joint pdf of two continuous random variables
:: role=tutorial kp=joint-continuous

A joint pdf $f(x, y)$ is non-negative, and its integral over the support is $1$. Probability is the integral over the event, restricted to the support:

$$P\big((X,Y) \in A\big) = \iint_{A \cap D} f(x, y)\,dA.$$

To find an unknown constant, integrate the formula over the support, set the result equal to $1$ and solve. Sketch the support first, pick the order that gives simple limits, and put the variable with number limits on the outside. A constant density turns a probability into $f$ times an area.

For example, $f(x, y) = c\,x$ on $0 \le x \le y \le 1$ gives $\int_0^1\int_0^y c\,x\,dx\,dy = \tfrac{c}{6}$, so $c = 6$.
