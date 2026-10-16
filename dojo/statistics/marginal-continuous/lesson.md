---
topic: marginal-continuous
title: Marginal distributions of two continuous random variables
order: 333
kps:
  - key: marginal-continuous
    title: "Marginal pdf from a joint pdf: integrate out the other variable (over its limits, which may depend on x or y), use the margin for probabilities, and integrate it to get a marginal cdf"
    prerequisites: [joint-continuous/joint-continuous, marginal-discrete/marginal-discrete, continuous-cdf/continuous-cdf]
---

# Lesson: full
:: id=marginal-continuous-lesson minutes=22 title="Marginal distributions of two continuous random variables"

## From sums to integrals
:: role=tutorial kp=marginal-continuous

For a discrete table, the marginal pmf of $X$ adds the row of each $x$ over all values of $y$. For continuous variables the sum becomes an integral. The **marginal pdf** of $X$ integrates the joint pdf over all values of $y$, and the marginal pdf of $Y$ integrates over all values of $x$:

$$f_X(x) = \int_{-\infty}^{\infty} f(x, y)\,dy, \qquad f_Y(y) = \int_{-\infty}^{\infty} f(x, y)\,dx.$$

Three points make this reliable.

- **Integrate out the other variable.** To get $f_X$, fix $x$ and integrate in $y$. The result is a function of $x$ alone.
- **The limits come from the support.** The density is $0$ outside the support, so the integral only runs over the values of $y$ that are possible for that $x$. On a rectangle these are numbers. On a triangle or a curved region they can contain $x$.
- **State where the answer holds.** The marginal is $0$ outside the range of $x$ in the support, so we give the formula together with that range.

A marginal pdf is a genuine pdf: it is non-negative and integrates to $1$.

---

## Example: a marginal pdf on a rectangle
:: role=example kp=marginal-continuous id=marginal-continuous-sec1

The width $X$ and height $Y$ (in cm) of a part have joint pdf $f(x, y) = \tfrac13(x + y)$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find the marginal pdf $f_X(x)$.

**Step 1: choose the rule.** To get $f_X$ we integrate out $y$:

$$f_X(x) = \int_{-\infty}^{\infty} f(x, y)\,dy.$$

**Step 2: find the limits.** For a value of $x$ between $0$ and $2$, the density is non-zero only for $0 \le y \le 1$, so these are the limits. Outside $0 \le x \le 2$ the density is $0$ for every $y$, so $f_X(x) = 0$ there.

**Step 3: integrate.** Treat $x$ as a constant:

$$f_X(x) = \int_0^1 \tfrac13(x + y)\,dy = \tfrac13\Big[xy + \tfrac{y^2}{2}\Big]_{y=0}^{y=1} = \tfrac13\Big(x + \tfrac12\Big) = \frac{2x + 1}{6}.$$

**Step 4: state it with its range.** $f_X(x) = \dfrac{2x+1}{6}$ for $0 \le x \le 2$, and $0$ otherwise.

**Step 5: check.** The margin must integrate to $1$: $\displaystyle\int_0^2 \frac{2x+1}{6}\,dx = \frac{1}{6}\big[x^2 + x\big]_0^2 = \frac{6}{6} = 1$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-1a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac23\,x\,y^2$ for $0 \le x \le 3$ and $0 \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 3$.

**Answer:** \frac{2x}{9}

**Solution:**
**Step:** The marginal pdf of $X$ is $f_X(x) = \int f(x, y)\,dy$, so we fix $x$ and integrate in $y$ over the values of $y$ in the support: $0 \le y \le 1$.

**Step:** The factor $\tfrac23 x$ does not depend on $y$, so $\displaystyle f_X(x) = \tfrac23 x\int_0^1 y^2\,dy = \tfrac23 x\cdot\tfrac13$.

**Step:** This gives $f_X(x) = \tfrac{2x}{9}$ for $0 \le x \le 3$. Check: $\displaystyle\int_0^3 \tfrac{2x}{9}\,dx = \tfrac{9}{9} = 1$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-1b
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac{1}{12}(x + y)$ for $0 \le x \le 2$ and $1 \le y \le 3$, and $0$ elsewhere. Find $f_Y(y)$ for $1 \le y \le 3$.

**Answer:** \frac{1+y}{6}

**Solution:**
**Step:** The marginal pdf of $Y$ is $f_Y(y) = \int f(x, y)\,dx$, so we fix $y$ and integrate in $x$ over the values of $x$ in the support: $0 \le x \le 2$.

**Step:** $\displaystyle f_Y(y) = \tfrac{1}{12}\int_0^2 (x + y)\,dx = \tfrac{1}{12}\Big[\tfrac{x^2}{2} + xy\Big]_0^2 = \tfrac{1}{12}(2 + 2y)$.

**Step:** So $f_Y(y) = \tfrac{1 + y}{6}$ for $1 \le y \le 3$. Check: $\displaystyle\int_1^3 \tfrac{1+y}{6}\,dy = \tfrac{1}{6}\big[y + \tfrac{y^2}{2}\big]_1^3 = \tfrac{1}{6}(7.5 - 1.5) = 1$.

---

## Example: a probability from the marginal
:: role=example kp=marginal-continuous id=marginal-continuous-sec2

$X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P(X \ge 0.4)$.

**Step 1: reduce to one variable.** The event involves only $X$, so we need the marginal pdf of $X$ and then integrate it, as for any one-variable density:

$$P(X \ge 0.4) = \int_{0.4}^{1} f_X(x)\,dx.$$

**Step 2: find the margin.** Integrating out $y$ over $0 \le y \le 1$:

$$f_X(x) = \int_0^1 (x + y)\,dy = x + \tfrac12, \qquad 0 \le x \le 1.$$

**Step 3: integrate over the event.**

$$P(X \ge 0.4) = \int_{0.4}^{1}\Big(x + \tfrac12\Big)\,dx = \Big[\tfrac{x^2}{2} + \tfrac{x}{2}\Big]_{0.4}^{1} = 1 - (0.08 + 0.20) = 0.72.$$

**Step 4: check.** The complement is $P(X < 0.4) = \int_0^{0.4}(x + \tfrac12)\,dx = 0.08 + 0.20 = 0.28$, and $1 - 0.28 = 0.72$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-2a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14(x + 2y)$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find $P(X \le 1)$.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The event is about $X$ only, so first find the marginal: $f_X(x) = \int f(x, y)\,dy$ over $0 \le y \le 1$, then integrate it over $0 \le x \le 1$.

**Step:** $\displaystyle f_X(x) = \tfrac14\int_0^1 (x + 2y)\,dy = \tfrac14\big[xy + y^2\big]_0^1 = \tfrac{x + 1}{4}$.

**Step:** $\displaystyle P(X \le 1) = \int_0^1 \tfrac{x+1}{4}\,dx = \tfrac14\Big[\tfrac{x^2}{2} + x\Big]_0^1 = \tfrac14\cdot\tfrac32 = \tfrac38$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-2b
? Two stage times $X$ and $Y$ have joint pdf $f(x, y) = 6\,e^{-(2x + 3y)}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. Find $P(Y \le 1)$, rounded to $4$ decimal places.

**Answer:** 0.9502

**Tolerance:** 0.0005

**Solution:**
**Step:** The event is about $Y$ only, so find $f_Y(y) = \int f(x, y)\,dx$ over $x \ge 0$, and then integrate it from $0$ to $1$.

**Step:** $\displaystyle f_Y(y) = 6e^{-3y}\int_0^\infty e^{-2x}\,dx = 6e^{-3y}\cdot\tfrac12 = 3e^{-3y}$ for $y \ge 0$.

**Step:** $\displaystyle P(Y \le 1) = \int_0^1 3e^{-3y}\,dy = \big[-e^{-3y}\big]_0^1 = 1 - e^{-3} \approx 0.9502$.

---

## Example: a triangular support
:: role=example kp=marginal-continuous id=marginal-continuous-sec3

$X$ and $Y$ have joint pdf $f(x, y) = 8xy$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $f_Y(y)$.

**Step 1: sketch the support.** The conditions $0 \le y \le x \le 1$ describe the triangle with corners $(0,0)$, $(1,0)$ and $(1,1)$, below the line $y = x$.

**Step 2: find the limits for $x$.** To get $f_Y(y)$ we fix $y$ and integrate in $x$. At a height $y$ between $0$ and $1$, the triangle runs from the line $x = y$ on the left to $x = 1$ on the right. So the limits are $x = y$ and $x = 1$, and they contain $y$.

**Step 3: integrate.**

$$f_Y(y) = \int_y^1 8xy\,dx = 8y\Big[\tfrac{x^2}{2}\Big]_{x=y}^{x=1} = 4y\,(1 - y^2).$$

**Step 4: state it with its range.** $f_Y(y) = 4y - 4y^3$ for $0 \le y \le 1$, and $0$ otherwise.

**Step 5: check.** $\displaystyle\int_0^1 (4y - 4y^3)\,dy = 2 - 1 = 1$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-3a
? $X$ and $Y$ have joint pdf $f(x, y) = 3y$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $0 \le x \le 1$.

**Answer:** \frac{3}{2}(1-x^2)

**Solution:**
**Step:** To get $f_X(x)$ fix $x$ and integrate in $y$. In the triangle $0 \le x \le y \le 1$, for a given $x$ the variable $y$ runs from $y = x$ up to $y = 1$.

**Step:** $\displaystyle f_X(x) = \int_x^1 3y\,dy = \tfrac32\big[y^2\big]_x^1 = \tfrac32(1 - x^2)$.

**Step:** So $f_X(x) = \tfrac32(1 - x^2)$ for $0 \le x \le 1$. Check: $\displaystyle\int_0^1 \tfrac32(1 - x^2)\,dx = \tfrac32\cdot\tfrac23 = 1$.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-3b
? $X$ and $Y$ have constant joint pdf $f(x, y) = \tfrac34$ for $-1 \le x \le 1$ and $x^2 \le y \le 1$, and $0$ elsewhere. Find $f_X(x)$ for $-1 \le x \le 1$.

**Answer:** \frac{3}{4}(1-x^2)

**Solution:**
**Step:** The support lies between the parabola $y = x^2$ below and the line $y = 1$ above. To get $f_X(x)$ fix $x$ and integrate in $y$ from $x^2$ to $1$.

**Step:** $\displaystyle f_X(x) = \int_{x^2}^1 \tfrac34\,dy = \tfrac34\,(1 - x^2)$.

**Step:** So $f_X(x) = \tfrac34(1 - x^2)$ for $-1 \le x \le 1$. Check: $\displaystyle\int_{-1}^1 \tfrac34(1 - x^2)\,dx = \tfrac34\cdot\tfrac43 = 1$.

---

## From the marginal pdf to the marginal cdf
:: role=tutorial kp=marginal-continuous

Once we have a marginal pdf, its cumulative distribution function is built exactly as for one variable:

$$F_X(x) = P(X \le x) = \int_{-\infty}^{x} f_X(t)\,dt, \qquad F_Y(y) = \int_{-\infty}^{y} f_Y(t)\,dt.$$

On a bounded support the cdf is $0$ below the support, $1$ above it, and in between it is the area collected so far. Use a dummy variable $t$ inside the integral so that $x$ stays the upper limit.

---

## Example: a marginal cdf
:: role=example kp=marginal-continuous id=marginal-continuous-sec4

$X$ and $Y$ have joint pdf $f(x, y) = \tfrac{3}{10}(x^2 + y^2)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Find the marginal cdf $F_Y(y)$ for $0 \le y \le 2$.

**Step 1: find the marginal pdf first.** Integrate out $x$ over $0 \le x \le 1$:

$$f_Y(y) = \int_0^1 \tfrac{3}{10}(x^2 + y^2)\,dx = \tfrac{3}{10}\Big(\tfrac13 + y^2\Big) = \frac{1 + 3y^2}{10}, \qquad 0 \le y \le 2.$$

**Step 2: integrate the margin.** For $0 \le y \le 2$ the area collected so far starts at $0$, the left end of the support:

$$F_Y(y) = \int_0^{y} \frac{1 + 3t^2}{10}\,dt = \frac{1}{10}\big[t + t^3\big]_0^{y} = \frac{y + y^3}{10}.$$

**Step 3: write the full cdf.** $F_Y(y) = 0$ for $y < 0$, $\dfrac{y + y^3}{10}$ for $0 \le y \le 2$, and $1$ for $y > 2$.

**Step 4: check.** At the right end, $F_Y(2) = \dfrac{2 + 8}{10} = 1$, so the pieces join, and the cdf is increasing.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-4a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac32\,x^2\,y$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. The marginal cdf of $X$ is $0$ for $x < 0$, $g(x)$ for $0 \le x \le 1$ and $1$ for $x > 1$. Find $g(x)$.

**Answer:** x^3

**Solution:**
**Step:** First find the marginal pdf: $f_X(x) = \int_0^2 \tfrac32 x^2 y\,dy = \tfrac32 x^2\cdot 2 = 3x^2$ for $0 \le x \le 1$.

**Step:** The marginal cdf is the area collected so far: $g(x) = \int_0^x 3t^2\,dt$, where the lower limit $0$ is the left end of the support.

**Step:** $g(x) = \big[t^3\big]_0^x = x^3$. Check: $g(1) = 1$, so the cdf reaches $1$ at the right end of the support.

---

:: role=check kp=marginal-continuous id=marginal-continuous-lesson-check-4b
? Two lifetimes $X$ and $Y$ have joint pdf $f(x, y) = 12\,e^{-(3x + 4y)}$ for $x \ge 0$ and $y \ge 0$, and $0$ elsewhere. The marginal cdf of $X$ is $0$ for $x < 0$ and $g(x)$ for $x \ge 0$. Find $g(x)$.

**Answer:** 1-e^{-3x}

**Solution:**
**Step:** First find the marginal pdf: $f_X(x) = \int_0^\infty 12e^{-3x}e^{-4y}\,dy = 12e^{-3x}\cdot\tfrac14 = 3e^{-3x}$ for $x \ge 0$.

**Step:** The marginal cdf is $g(x) = \int_0^x 3e^{-3t}\,dt$, where the lower limit $0$ is the left end of the support.

**Step:** $g(x) = \big[-e^{-3t}\big]_0^x = 1 - e^{-3x}$. Check: $g(0) = 0$, and $g(x) \to 1$ as $x \to \infty$.

---

# Lesson: recap
:: id=marginal-continuous-recap minutes=4 title="Recap: marginal distributions of two continuous random variables"

## Marginal pdf and cdf from a joint pdf
:: role=tutorial kp=marginal-continuous

The marginal pdf integrates out the other variable over the support:

$$f_X(x) = \int f(x, y)\,dy, \qquad f_Y(y) = \int f(x, y)\,dx.$$

On a rectangle the limits are numbers. On a triangle or a curved region, the limits are the boundaries of the support at that $x$ (or $y$) and may contain it. Give the answer with its range. A probability about one variable integrates the marginal, and the marginal cdf is $F_X(x) = \int_{-\infty}^x f_X(t)\,dt$.

For example, $f(x, y) = 2$ on $0 \le x \le y \le 1$ gives $f_X(x) = \int_x^1 2\,dy = 2(1 - x)$ for $0 \le x \le 1$, and its cdf is $F_X(x) = 2x - x^2$ on that range.
