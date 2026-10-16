---
topic: lotus-two-variables
title: The rule of the lazy statistician for two random variables
order: 341
kps:
  - key: lotus-two-variables
    title: "E[h(X, Y)] = Σ h(x, y) f(x, y) or ∬ h(x, y) f(x, y) dx dy, over a rectangle or a triangle, including E(XY) and its product rule for independent variables"
    prerequisites: [joint-expectation/joint-expectation]
---

# Lesson: full
:: id=lotus-two-variables-lesson minutes=20 title="The rule of the lazy statistician for two random variables"

## Averaging a function of two variables
:: role=tutorial kp=lotus-two-variables

Often we need the mean of a quantity built from both variables: a product $XY$, a squared distance $(X - Y)^2$, a profit $X Y^2$. Call it $W = h(X, Y)$. The slow way is to find the pmf of $W$ and then use $E(W) = \sum w\,P(W = w)$. For two variables this is awkward, because many pairs $(x, y)$ can give the same $w$.

The **rule of the lazy statistician** skips that step. Weight each value of $h$ by the probability of the pair that produced it:

$$E[h(X, Y)] = \sum_{x}\sum_{y} h(x, y)\, f(x, y),$$

where $f(x, y)$ is the joint pmf and the sum runs over every cell of the table. In words: work out $h$ in each cell, multiply by the cell's probability, and add up.

---

## Example: a function of two discrete variables
:: role=example kp=lotus-two-variables id=lotus-two-variables-sec1

$X \in \{1, 2\}$ and $Y \in \{-1, 0, 2\}$ have the joint pmf below. Find $E[XY^2]$.

$$\begin{array}{c|ccc} f(x,y) & y=-1 & y=0 & y=2 \\ \hline x=1 & 0.15 & 0.25 & 0.10 \\ x=2 & 0.20 & 0.10 & 0.20 \end{array}$$

**Step 1: choose the rule.** Here $h(x, y) = x y^2$, and the rule says $E[XY^2] = \sum\sum x y^2 f(x, y)$. We do not need either marginal.

**Step 2: value of $h$ in each cell.** Compute $x y^2$ for each pair:

$$\begin{array}{c|ccc} h(x,y) & y=-1 & y=0 & y=2 \\ \hline x=1 & 1 & 0 & 4 \\ x=2 & 2 & 0 & 8 \end{array}$$

Note that $y^2$ makes the value for $y = -1$ positive.

**Step 3: weight and add.** Multiply each value of $h$ by the probability in the same cell:

$$E[XY^2] = 1(0.15) + 0(0.25) + 4(0.10) + 2(0.20) + 0(0.10) + 8(0.20) = 0.15 + 0.40 + 0.40 + 1.60 = 2.55.$$

**Step 4: check.** The probabilities add to $1$, and $2.55$ lies between the smallest value of $h$ (zero) and the largest ($8$), nearer the small end where most of the probability sits.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-1a
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $E[XY]$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.10 \\ x=1 & 0.30 & 0.20 \\ x=2 & 0.10 & 0.20 \end{array}$$

**Answer:** 1.7

**Solution:**
**Step:** The rule is $E[XY] = \sum\sum xy\,f(x, y)$. The row $x = 0$ contributes nothing because $xy = 0$ there.

**Step:** $E[XY] = 1\cdot1(0.30) + 1\cdot2(0.20) + 2\cdot1(0.10) + 2\cdot2(0.20) = 0.30 + 0.40 + 0.20 + 0.80 = 1.7$.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-1b
? $X \in \{1, 3\}$ and $Y \in \{0, 2\}$ have the joint pmf below. Find $E[X^2 + Y^2]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=2 \\ \hline x=1 & 0.40 & 0.10 \\ x=3 & 0.20 & 0.30 \end{array}$$

**Answer:** 6.6

**Solution:**
**Step:** With $h(x, y) = x^2 + y^2$ the values are $1$ at $(1, 0)$, $5$ at $(1, 2)$, $9$ at $(3, 0)$ and $13$ at $(3, 2)$.

**Step:** Weight each value by its cell: $E[X^2 + Y^2] = 1(0.40) + 5(0.10) + 9(0.20) + 13(0.30) = 0.4 + 0.5 + 1.8 + 3.9 = 6.6$.

---

## Continuous variables
:: role=tutorial kp=lotus-two-variables

For continuous variables, sums become integrals and the joint pmf becomes the joint pdf:

$$E[h(X, Y)] = \iint h(x, y)\, f(x, y)\,dx\,dy,$$

taken over the region where $f$ is not zero. The integrand is $h$ times $f$, with the limits taken from the support.

On a **rectangle** both pairs of limits are numbers, so either order of integration works and the inner integral treats the other variable as a constant.

---

## Example: a rectangle
:: role=example kp=lotus-two-variables id=lotus-two-variables-sec2

$X$ and $Y$ have joint pdf $f(x, y) = \tfrac38(x^2 + y)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Find $E[XY]$.

**Step 1: write the rule.** With $h(x, y) = xy$,

$$E[XY] = \int_0^1\!\!\int_0^2 xy \cdot \tfrac38(x^2 + y)\,dy\,dx.$$

**Step 2: inner integral over $y$.** Treat $x$ as a constant and expand the integrand as $x^3 y + x y^2$:

$$\int_0^2 \big(x^3 y + x y^2\big)\,dy = x^3\cdot 2 + x\cdot\tfrac83 = 2x^3 + \tfrac{8x}{3}.$$

**Step 3: outer integral over $x$.**

$$\int_0^1 \Big(2x^3 + \tfrac{8x}{3}\Big)dx = \tfrac12 + \tfrac43 = \tfrac{11}{6}.$$

**Step 4: put back the constant.** $E[XY] = \tfrac38 \cdot \tfrac{11}{6} = \tfrac{11}{16}$.

**Step 5: check.** On this rectangle $XY$ goes from $0$ to $2$, and $\tfrac{11}{16} \approx 0.69$ is a reasonable average for it.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-2a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac12$ for $0 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The rule is $E[X^2Y] = \iint x^2 y\,f(x, y)\,dx\,dy$, here over the rectangle $0 \le x \le 2$, $0 \le y \le 1$ with $f = \tfrac12$.

**Step:** The integrand separates into an $x$-part and a $y$-part: $\displaystyle \tfrac12\int_0^2 x^2\,dx\int_0^1 y\,dy = \tfrac12\cdot\tfrac83\cdot\tfrac12 = \tfrac23$.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-2b
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E[XY^2]$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** With $h(x, y) = xy^2$ the integrand is $xy^2 \cdot 6xy^2 = 6x^2y^4$, to be integrated over the unit square.

**Step:** $\displaystyle E[XY^2] = 6\int_0^1 x^2\,dx \int_0^1 y^4\,dy = 6\cdot\tfrac13\cdot\tfrac15 = \tfrac25$.

---

## When the region is not a rectangle
:: role=tutorial kp=lotus-two-variables

If $f$ is non-zero only on a triangle or a curved region $D$, then the integral runs over $D$ alone, and the inner limits depend on the outer variable.

1. **Describe $D$.** Pick the outer variable, say $x$, and find its overall range. Then for each $x$ read off the range of $y$ from the region, for example $0 \le y \le x$.
2. **Write the repeated integral** with those limits: the inner integral over $y$ has limits that may contain $x$, and the outer integral over $x$ has numbers.
3. **Integrate** the inner integral first, leaving a function of $x$ alone, then the outer integral.

Sketching $D$ is the quickest way to get the limits right.

---

## Example: a triangle
:: role=example kp=lotus-two-variables id=lotus-two-variables-sec3

$X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $E[XY]$.

**Step 1: describe the region.** The support is the triangle below the line $y = x$ and left of $x = 1$. For each $x$ between $0$ and $1$, $y$ runs from $0$ up to $x$.

**Step 2: write the rule.** With $h(x, y) = xy$,

$$E[XY] = \int_0^1\!\!\int_0^x xy \cdot 2\,dy\,dx.$$

**Step 3: inner integral over $y$.** Treat $x$ as a constant, with limits $0$ and $x$:

$$\int_0^x 2xy\,dy = 2x\cdot\frac{x^2}{2} = x^3.$$

**Step 4: outer integral over $x$.**

$$\int_0^1 x^3\,dx = \frac14.$$

**Step 5: check.** The values of $XY$ lie in $[0, 1]$ and are small when $Y$ is small, so $\tfrac14$ is plausible. (From the previous lesson, $E(X) = \tfrac23$ and $E(Y) = \tfrac13$ for this pdf, so $E(XY) = \tfrac14$ is close to, but not equal to, $E(X)E(Y) = \tfrac29$.)

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-3a
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac12$ for $0 \le y \le x \le 2$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{8}{5}

**Solution:**
**Step:** For each $x$ in $[0, 2]$, $y$ runs from $0$ to $x$, so $E[X^2Y] = \displaystyle\int_0^2\!\!\int_0^x x^2 y\cdot\tfrac12\,dy\,dx$.

**Step:** The inner integral is $\tfrac12 x^2\cdot\tfrac{x^2}{2} = \tfrac{x^4}{4}$, and then $\displaystyle\int_0^2 \tfrac{x^4}{4}\,dx = \tfrac{1}{4}\cdot\tfrac{32}{5} = \tfrac85$.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-3b
? $X$ and $Y$ have joint pdf $f(x, y) = 3$ for $0 \le y \le 1$ and $0 \le x \le y^2$, and $0$ elsewhere. Find $E[XY]$. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Here it is natural to integrate $x$ first: for each $y$ in $[0, 1]$, $x$ runs from $0$ to $y^2$. So $E[XY] = \displaystyle\int_0^1\!\!\int_0^{y^2} xy\cdot 3\,dx\,dy$.

**Step:** The inner integral is $3y\cdot\tfrac{(y^2)^2}{2} = \tfrac{3y^5}{2}$, and $\displaystyle\int_0^1 \tfrac{3y^5}{2}\,dy = \tfrac{3}{2}\cdot\tfrac16 = \tfrac14$.

---

## Two consequences of the rule
:: role=tutorial kp=lotus-two-variables

The rule gives two facts that are used constantly.

**Linearity.** Take $h(x, y) = x + y$. Then $E[X + Y] = \iint (x + y) f\,dx\,dy = \iint x f\,dx\,dy + \iint y f\,dx\,dy$. Integrating $y$ out of the first part leaves $\int x f_X(x)\,dx = E(X)$, and likewise for the second. So

$$E[X + Y] = E(X) + E(Y),$$

whether or not $X$ and $Y$ are independent. Constants come out too, so $E[aX + bY] = aE(X) + bE(Y)$.

**The product rule.** Take $h(x, y) = xy$ and suppose $X$ and $Y$ are **independent**, so $f(x, y) = f_X(x) f_Y(y)$. Then the double integral separates into two single integrals:

$$E[XY] = \int x f_X(x)\,dx \cdot \int y f_Y(y)\,dy = E(X)\,E(Y).$$

This needs independence. In general $E[XY] \ne E(X)E(Y)$, as the triangle example showed.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-4a
? $X$ and $Y$ are independent with $E(X) = 4$ and $E(Y) = -0.5$. Find $E[XY]$.

**Answer:** -2

**Solution:**
**Step:** The variables are independent, so the product rule applies: $E[XY] = E(X)E(Y) = 4 \cdot (-0.5) = -2$.

---

:: role=check kp=lotus-two-variables id=lotus-two-variables-lesson-check-4b
? $X$ and $Y$ are **not** independent, but $E(X) = 2$, $E(Y) = 5$ and $E[XY] = 8$. Find $E[3X + XY - Y]$.

**Answer:** 9

**Solution:**
**Step:** Linearity holds without independence, so $E[3X + XY - Y] = 3E(X) + E[XY] - E(Y)$. The given value $E[XY] = 8$ is used as it is, and we must not replace it with $E(X)E(Y) = 10$, which needs independence.

**Step:** $3(2) + 8 - 5 = 6 + 8 - 5 = 9$.

---

# Lesson: recap
:: id=lotus-two-variables-recap minutes=3 title="Recap: the rule of the lazy statistician for two variables"

## Averaging a function of two variables
:: role=tutorial kp=lotus-two-variables

To find $E[h(X, Y)]$ you do not need the distribution of $h(X, Y)$. Weight $h$ by the joint distribution:

$$E[h(X, Y)] = \sum_x\sum_y h(x, y) f(x, y), \qquad E[h(X, Y)] = \iint h(x, y) f(x, y)\,dx\,dy.$$

- **Table:** compute $h$ in each cell, multiply by the cell probability, add.
- **Rectangle:** numeric limits, inner integral first.
- **Triangle or curve:** describe the region first, so the inner limits contain the outer variable.
- **Linearity:** $E[aX + bY] = aE(X) + bE(Y)$ always. **Product rule:** $E[XY] = E(X)E(Y)$ only when $X$ and $Y$ are independent.

For example, $f = 1$ on the unit square gives $E[XY] = \int_0^1 x\,dx \int_0^1 y\,dy = \tfrac14$.
