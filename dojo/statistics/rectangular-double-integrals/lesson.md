---
topic: rectangular-double-integrals
title: Double integrals over a rectangle
order: 321
kps:
  - key: rectangular-double-integrals
    title: "Double integrals over a rectangle: write them as a repeated integral, work from the inside out, and swap the order freely"
    prerequisites: [definite-integral-rules/definite-integral-rules, ftc-exponentials/ftc-exponentials]
---

# Lesson: full
:: id=rectangular-double-integrals-lesson minutes=15 title="Double integrals over a rectangle"

## Repeated integrals: one variable at a time
:: role=tutorial kp=rectangular-double-integrals

A function of two variables, such as $f(x, y) = x\,y^2$, can be integrated one variable at a time. A **repeated integral** (also called an iterated integral) does exactly that:

$$\int_c^d\int_a^b f(x, y)\,dx\,dy.$$

Read it from the inside out. The inner integral, $\int_a^b f(x, y)\,dx$, comes first, and it is the one that goes with the inner $dx$. While you integrate with respect to $x$, the letter $y$ is only a **constant**, just like a number. The limits $a$ and $b$ are values of $x$.

After the inner integral is done, the $x$ is gone. What remains is a function of $y$ alone, and the outer integral, with the limits $c$ and $d$ and the $dy$, is an ordinary single-variable integral.

For example,

$$\int_0^1\int_0^2 x\,y\,dx\,dy = \int_0^1 y\left[\frac{x^2}{2}\right]_{x=0}^{x=2} dy = \int_0^1 2y\,dy = \Big[y^2\Big]_0^1 = 1.$$

---

## Example: a repeated integral
:: role=example kp=rectangular-double-integrals id=rectangular-double-integrals-sec1

Evaluate $\displaystyle\int_1^2\int_0^3 \frac{x^2}{y^3}\,dx\,dy$.

**Step 1: find the inner integral.** The inner integral goes with the inner $dx$, so $x$ runs from $0$ to $3$ and $y$ is a constant.

**Step 2: integrate in $x$.** The factor $\dfrac{1}{y^3}$ does not contain $x$, so it waits outside:

$$\int_0^3 \frac{x^2}{y^3}\,dx = \frac{1}{y^3}\left[\frac{x^3}{3}\right]_0^3 = \frac{1}{y^3}\cdot\frac{27 - 0}{3} = \frac{9}{y^3}.$$

**Step 3: the outer integral.** The $x$ has disappeared, so what is left is a single-variable integral with $y$ from $1$ to $2$:

$$\int_1^2 \frac{9}{y^3}\,dy = 9\int_1^2 y^{-3}\,dy = 9\left[-\frac{1}{2y^2}\right]_1^2.$$

**Step 4: top minus bottom.**

$$9\left(-\frac{1}{8} - \left(-\frac{1}{2}\right)\right) = 9\cdot\frac{3}{8} = \frac{27}{8}.$$

**Step 5: sanity check.** The integrand $\dfrac{x^2}{y^3}$ is positive on this rectangle, so the answer must be positive. It is.

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-1a
? Evaluate $\displaystyle\int_0^2\int_0^1 6x\,y^2\,dx\,dy$.

**Answer:** 8

**Solution:**
**Step:** A repeated integral is worked from the inside out. The inner integral goes with $dx$, so $x$ runs from $0$ to $1$ and $y$ is a constant. Since $6y^2$ does not contain $x$, it can wait outside:

$$\int_0^1 6x\,y^2\,dx = 6y^2\left[\frac{x^2}{2}\right]_0^1 = 3y^2.$$

**Step:** Now only $y$ is left, running from $0$ to $2$:

$$\int_0^2 3y^2\,dy = \Big[y^3\Big]_0^2 = 8 - 0 = 8.$$

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-1b
? Evaluate $\displaystyle\int_0^1\int_0^2 e^{x+y}\,dx\,dy$.

**Answer:** (e^2-1)(e-1)

**Solution:**
**Step:** The inner integral goes with $dx$, so $x$ runs from $0$ to $2$ and $y$ is a constant. Because $e^{x+y} = e^x e^y$, the factor $e^y$ waits outside:

$$\int_0^2 e^{x+y}\,dx = e^y\Big[e^x\Big]_0^2 = e^y\,(e^2 - 1).$$

**Step:** The factor $e^2 - 1$ is now a plain number, so the outer integral is

$$(e^2-1)\int_0^1 e^y\,dy = (e^2-1)\Big[e^y\Big]_0^1 = (e^2-1)(e-1).$$

---

## Double integrals and volume
:: role=tutorial kp=rectangular-double-integrals

The **double integral** of $f(x, y)$ over a region $D$ is written

$$\iint\limits_D f(x, y)\,dA.$$

It measures the **signed volume** between the surface $z = f(x, y)$ and the $xy$-plane above $D$. Volume under the surface counts as positive and volume above it counts as negative, in the same way that single-variable area above or below the axis does.

A **rectangle** is the simplest region. If $D = \{(x, y) : a \le x \le b,\ c \le y \le d\}$, the double integral is evaluated as a repeated integral, with $dA$ replaced by $dx\,dy$ or $dy\,dx$:

$$\iint\limits_D f(x, y)\,dA = \int_c^d\int_a^b f(x, y)\,dx\,dy.$$

The one thing to get right is the **matching of limits**. The inner integral is the one that matches the inner differential, so the limits of $x$ go on the integral sign next to $dx$, and the limits of $y$ go with $dy$.

---

## Example: a double integral over a rectangle
:: role=example kp=rectangular-double-integrals id=rectangular-double-integrals-sec2

Evaluate $\displaystyle\iint\limits_D \frac{x}{y^2}\,dA$, where $D = \{(x, y) : 0 \le x \le 2,\ 1 \le y \le 3\}$.

**Step 1: write it as a repeated integral.** The variable $x$ runs from $0$ to $2$ and $y$ runs from $1$ to $3$. Putting $dx$ first makes $x$ the inner variable:

$$\iint\limits_D \frac{x}{y^2}\,dA = \int_1^3\int_0^2 \frac{x}{y^2}\,dx\,dy.$$

**Step 2: inner integral.** The letter $y$ is a constant, so $\dfrac{1}{y^2}$ waits outside:

$$\int_0^2 \frac{x}{y^2}\,dx = \frac{1}{y^2}\left[\frac{x^2}{2}\right]_0^2 = \frac{2}{y^2}.$$

**Step 3: outer integral.** Now $y$ runs from $1$ to $3$:

$$\int_1^3 2y^{-2}\,dy = 2\left[-\frac{1}{y}\right]_1^3 = 2\left(-\frac13 + 1\right) = \frac{4}{3}.$$

**Step 4: sanity check.** The integrand is positive on $D$, so the volume is positive. The rectangle has area $2 \cdot 2 = 4$, and the height $\dfrac{x}{y^2}$ is at most $2$, so an answer of $\dfrac43$ is believable.

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-2a
? Evaluate $\displaystyle\iint\limits_D (x + y)\,dA$, where $D = \{(x, y) : 0 \le x \le 2,\ 0 \le y \le 1\}$.

**Answer:** 3

**Solution:**
**Step:** The region is a rectangle, so the double integral is a repeated integral with $dA = dx\,dy$. The limits of $x$ go with $dx$, and the limits of $y$ go with $dy$:

$$\iint\limits_D (x + y)\,dA = \int_0^1\int_0^2 (x + y)\,dx\,dy.$$

**Step:** For the inner integral $y$ is a constant, so $\displaystyle\int_0^2 (x + y)\,dx = \left[\frac{x^2}{2} + xy\right]_0^2 = 2 + 2y$.

**Step:** The outer integral is $\displaystyle\int_0^1 (2 + 2y)\,dy = \Big[2y + y^2\Big]_0^1 = 3$.

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-2b
? Evaluate $\displaystyle\iint\limits_D y\sqrt{x}\,dA$, where $D = \{(x, y) : 0 \le x \le 4,\ 1 \le y \le 3\}$.

**Answer:** \frac{64}{3}

**Solution:**
**Step:** Write it as a repeated integral with $x$ from $0$ to $4$ inside and $y$ from $1$ to $3$ outside:

$$\iint\limits_D y\sqrt{x}\,dA = \int_1^3\int_0^4 y\,x^{1/2}\,dx\,dy.$$

**Step:** Inner integral, with $y$ as a constant. The power rule gives $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$, so

$$\int_0^4 y\,x^{1/2}\,dx = y\cdot\frac23\left[x^{3/2}\right]_0^4 = y\cdot\frac23\cdot 8 = \frac{16}{3}\,y.$$

**Step:** Outer integral:

$$\int_1^3 \frac{16}{3}\,y\,dy = \frac{16}{3}\left[\frac{y^2}{2}\right]_1^3 = \frac{16}{3}\cdot 4 = \frac{64}{3}.$$

---

## Swapping the order
:: role=tutorial kp=rectangular-double-integrals

The double integral does not care which variable you integrate first. On a rectangle $D = \{(x, y) : a \le x \le b,\ c \le y \le d\}$ both repeated integrals give the same number:

$$\iint\limits_D f(x, y)\,dA = \int_c^d\int_a^b f(x, y)\,dx\,dy = \int_a^b\int_c^d f(x, y)\,dy\,dx.$$

Whichever differential sits next to the integrand is the inner one, and its limits are the integral sign closest to the integrand. In both versions $x$ keeps the limits $a$ and $b$, and $y$ keeps $c$ and $d$. Only the order of the two integral signs changes.

The rule fails the moment the limits are swapped between the variables. For example, $\displaystyle\int_a^b\int_c^d f\,dx\,dy$ pairs the limits of $y$ with $dx$, and it describes a different rectangle.

Swapping is also a useful tool, because for some integrands one order is far easier than the other. You will use it in the practice items.

---

## Example: which orders are correct?
:: role=example kp=rectangular-double-integrals id=rectangular-double-integrals-sec3

Let $D = \{(x, y) : 0 \le x \le 3,\ 1 \le y \le 2\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_0^3\int_1^2 f\,dy\,dx$

II. $\displaystyle\iint\limits_D f\,dA = \int_1^2\int_0^3 f\,dy\,dx$

III. $\displaystyle\iint\limits_D f\,dA = \int_1^2\int_0^3 f\,dx\,dy$

**Step 1: list the limits.** The variable $x$ runs from $0$ to $3$ and $y$ runs from $1$ to $2$. A correct repeated integral must give each variable its own limits, whichever variable is inner.

**Step 2: statement I.** The inner integral is $\int_1^2 \dots dy$, so the limits $1$ to $2$ belong to $y$. The outer integral is $\int_0^3 \dots dx$, so $0$ to $3$ belong to $x$. Both match, so I is true.

**Step 3: statement II.** The inner integral is $\int_0^3 \dots dy$, which gives $y$ the limits of $x$, and the outer one gives $x$ the limits of $y$. The limits are swapped between the variables, so II is false.

**Step 4: statement III.** The inner integral is $\int_0^3 \dots dx$ and the outer one is $\int_1^2 \dots dy$. Each variable has its own limits, so III is true.

**Step 5: conclude.** I and III are true, so the answer is "I and III only".

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-3a
? Let $D = \{(x, y) : 1 \le x \le 4,\ 0 \le y \le 2\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_1^4\int_0^2 f\,dx\,dy$

II. $\displaystyle\iint\limits_D f\,dA = \int_0^2\int_1^4 f\,dx\,dy$

III. $\displaystyle\iint\limits_D f\,dA = \int_1^4\int_0^2 f\,dy\,dx$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** The variable $x$ runs from $1$ to $4$ and $y$ runs from $0$ to $2$. A repeated integral is correct when each variable carries its own limits, whichever is inner.

**Step:** Statement I has $dx$ inside with the limits $0$ to $2$, which belong to $y$. The limits are swapped, so I is false.

**Step:** Statement II has $dx$ inside with $x$ from $1$ to $4$ and $dy$ outside with $y$ from $0$ to $2$. Both match, so II is true.

**Step:** Statement III has $dy$ inside with $y$ from $0$ to $2$ and $dx$ outside with $x$ from $1$ to $4$. Both match, so III is true. II and III are true, which is option 5.

---

:: role=check kp=rectangular-double-integrals id=rectangular-double-integrals-lesson-check-3b
? Let $D = \{(x, y) : -1 \le x \le 1,\ 2 \le y \le 5\}$. Which of these equalities are true?

I. $\displaystyle\iint\limits_D f\,dA = \int_{-1}^{1}\int_2^5 f\,dy\,dx$

II. $\displaystyle\iint\limits_D f\,dA = \int_2^5\int_{-1}^{1} f\,dx\,dy$

III. $\displaystyle\iint\limits_D f\,dA = \int_{-1}^{1}\int_2^5 f\,dx\,dy$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The variable $x$ runs from $-1$ to $1$ and $y$ runs from $2$ to $5$.

**Step:** Statement I has $dy$ inside with $y$ from $2$ to $5$ and $dx$ outside with $x$ from $-1$ to $1$. Both match, so I is true.

**Step:** Statement II has $dx$ inside with $x$ from $-1$ to $1$ and $dy$ outside with $y$ from $2$ to $5$. Both match, so II is true.

**Step:** Statement III has $dx$ inside but gives it the limits $2$ to $5$, which belong to $y$. The limits are swapped, so III is false. I and II are true, which is option 4.

---

# Lesson: recap
:: id=rectangular-double-integrals-recap minutes=4 title="Recap: double integrals over a rectangle"

## Double integrals over a rectangle
:: role=tutorial kp=rectangular-double-integrals

On a rectangle $D = \{a \le x \le b,\ c \le y \le d\}$, the double integral is a repeated integral, and either order gives the same number:

$$\iint\limits_D f\,dA = \int_c^d\int_a^b f\,dx\,dy = \int_a^b\int_c^d f\,dy\,dx.$$

Work from the inside out and treat the outer variable as a constant. Each variable keeps its own limits. If the inner integral is in $x$, the limits $a$ and $b$ sit next to $dx$.

For example, with $D = \{0 \le x \le 1,\ 0 \le y \le 3\}$,

$$\iint\limits_D 2xy\,dA = \int_0^3 y\Big[x^2\Big]_0^1\,dy = \int_0^3 y\,dy = \frac{9}{2}.$$
