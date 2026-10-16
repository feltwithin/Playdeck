---
topic: rv-correlation
title: The correlation coefficient of two random variables
order: 343
kps:
  - key: rv-correlation
    title: "ρ = Cov(X, Y) / (SD(X) SD(Y)) for tables and pdfs, its range, its strength, and why ρ = 0 does not mean independent"
    prerequisites: [covariance/covariance, correlation/sample-correlation]
---

# Lesson: full
:: id=rv-correlation-lesson minutes=20 title="The correlation coefficient of two random variables"

## From covariance to correlation
:: role=tutorial kp=rv-correlation

The covariance says whether two variables rise together (positive) or oppose each other (negative), but its size is hard to read. It depends on the units: measure a height in centimetres instead of metres and the covariance with weight is multiplied by $100$, though nothing about the relationship has changed.

The fix is to divide out the spread of each variable. The **correlation coefficient** of $X$ and $Y$, written $\rho$ (the Greek letter rho), is

$$\rho = \frac{\mathrm{Cov}(X, Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)},$$

where $\mathrm{SD}(X) = \sqrt{\mathrm{Var}(X)}$ is the standard deviation. You may recognise this as the population version of the sample correlation coefficient $r$ from the data lessons: the same idea, computed from a distribution instead of from a list of points.

So the work is three numbers: the covariance, and the two standard deviations. The covariance comes from the previous lesson, $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$, and each standard deviation is the square root of a variance.

---

## Example: from a covariance and two variances
:: role=example kp=rv-correlation id=rv-correlation-sec1

$X$ and $Y$ have $\mathrm{Var}(X) = 16$, $\mathrm{Var}(Y) = 25$ and $\mathrm{Cov}(X, Y) = -12$. Find $\rho$.

**Step 1: recall the formula.** $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$. The covariance is given. The formula needs standard deviations, but we were given variances.

**Step 2: take square roots.** $\mathrm{SD}(X) = \sqrt{16} = 4$ and $\mathrm{SD}(Y) = \sqrt{25} = 5$.

**Step 3: substitute.**

$$\rho = \frac{-12}{4 \times 5} = \frac{-12}{20} = -0.6.$$

**Step 4: check the sign.** The sign of $\rho$ is always the sign of the covariance, because the standard deviations are positive. A negative covariance gives a negative $\rho$.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-1a
? $\mathrm{Cov}(X, Y) = 7.5$, $\mathrm{SD}(X) = 3$ and $\mathrm{SD}(Y) = 5$. Find $\rho$.

**Answer:** 0.5

**Solution:**
**Step:** The formula is $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$, and all three numbers are given. The denominator is $3 \times 5 = 15$.

**Step:** So $\rho = 7.5 / 15 = 0.5$.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-1b
? $\mathrm{Var}(X) = 2$, $\mathrm{Var}(Y) = 8$ and $\mathrm{Cov}(X, Y) = -3$. Find $\rho$. Give an exact fraction.

**Answer:** -\frac{3}{4}

**Solution:**
**Step:** The formula needs standard deviations, so we first take square roots: $\mathrm{SD}(X) = \sqrt2$ and $\mathrm{SD}(Y) = \sqrt8 = 2\sqrt2$.

**Step:** Their product is $\sqrt2 \cdot 2\sqrt2 = 2 \cdot 2 = 4$, so $\rho = -3/4$.

---

## What $\rho$ tells us
:: role=tutorial kp=rv-correlation

Because the spreads are divided out, $\rho$ has useful properties that the covariance lacks.

- **It always lies between $-1$ and $1$:** $-1 \le \rho \le 1$. If you ever compute a value outside this range, there is a mistake.
- **It has no units.** Changing the units of $X$ or $Y$ (metres to centimetres, dollars to cents) multiplies the covariance and the standard deviation by the same factor, which cancels. So $\rho$ is the same whatever the units.
- **Its size shows the strength of the linear relationship.** A common rule of thumb: $|\rho| > 0.7$ is **strong** (the points lie close to a straight line), $0.3 \le |\rho| \le 0.7$ is **weak**, and $|\rho| < 0.3$ is **negligible**. The sign gives the direction. $\rho = 1$ or $-1$ means the points lie exactly on a line.
- **Independent variables have $\rho = 0$**, because their covariance is $0$. But $\rho = 0$ does **not** prove independence: $\rho$ only detects *linear* dependence. We see an example at the end of the lesson.

For a table, the three numbers come from the marginals and the table itself: $E(X)$ and $E(Y)$ from row and column totals, $E(XY) = \sum xy\,f(x, y)$, and each variance from $E(X^2) - E(X)^2$.

---

## Example: a joint pmf
:: role=example kp=rv-correlation id=rv-correlation-sec2

$X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below, with $E(X) = E(Y) = 0.4$ and $\mathrm{SD}(X) = \mathrm{SD}(Y) \approx 0.4899$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.5 & 0.1 \\ x=1 & 0.1 & 0.3 \end{array}$$

**Step 1: recall the formula.** $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$ with $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. The means and standard deviations are given, so the missing piece is $E(XY)$.

**Step 2: $E(XY)$.** Only the cell $(1, 1)$ has $xy \ne 0$, so $E(XY) = (1)(1)(0.3) = 0.3$.

**Step 3: the covariance.**

$$\mathrm{Cov}(X, Y) = 0.3 - (0.4)(0.4) = 0.3 - 0.16 = 0.14.$$

**Step 4: divide by the standard deviations.**

$$\rho \approx \frac{0.14}{0.4899 \times 0.4899} = \frac{0.14}{0.24} \approx 0.58.$$

**Step 5: interpret.** $\rho \approx 0.58$ is positive and between $0.3$ and $0.7$, so the variables show a weak positive linear relationship.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-2a
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below, with $E(X) = 1$, $E(Y) = 0.5$, $\mathrm{SD}(X) \approx 0.7746$ and $\mathrm{SD}(Y) = 0.5$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.2 & 0.1 \\ x=1 & 0.2 & 0.2 \\ x=2 & 0.1 & 0.2 \end{array}$$

**Answer:** 0.26
**Tolerance:** 0.005

**Solution:**
**Step:** The formula is $\rho = (E(XY) - E(X)E(Y)) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$. Only the column $y = 1$ has $xy \ne 0$, so $E(XY) = 0(0.1) + 1(0.2) + 2(0.2) = 0.6$.

**Step:** The covariance is $0.6 - (1)(0.5) = 0.1$, and $\rho \approx 0.1 / (0.7746 \times 0.5) = 0.1 / 0.3873 \approx 0.26$.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-2b
? Two random variables have $\rho = -0.82$. Which description fits?

1. A strong positive linear relationship
2. A strong negative linear relationship
3. A weak negative linear relationship
4. A negligible linear relationship
5. They must be dependent but not linearly related

**Correct:** 2

**Solution:**
**Step:** The sign of $\rho$ gives the direction and its absolute value gives the strength. Here the sign is negative, and $|\rho| = 0.82 > 0.7$, which the rule of thumb calls strong.

**Step:** So the description is a strong negative linear relationship. Option 1 has the wrong sign, option 3 is the wrong strength, and options 4 and 5 describe values of $\rho$ near $0$.

---

## Continuous variables
:: role=tutorial kp=rv-correlation

For a pdf, nothing changes in the formula. $E(XY) = \iint xy\,f(x, y)\,dx\,dy$ gives the covariance, and the standard deviations come from the marginal means and second moments, $\mathrm{Var}(X) = E(X^2) - E(X)^2$ with $E(X^2) = \iint x^2 f\,dx\,dy$.

If the pdf factors on a rectangle, the variables are independent and $\rho = 0$ without any integral. Otherwise we integrate over the support, with inner limits that depend on the outer variable when the support is a triangle.

---

## Example: a pdf on a triangle
:: role=example kp=rv-correlation id=rv-correlation-sec3

$X$ and $Y$ have joint pdf $f(x, y) = 6(1 - x)$ for $0 \le y \le x \le 1$, and $0$ elsewhere. It is given that $E(X) = \tfrac12$, $E(Y) = \tfrac14$, $\mathrm{SD}(X) \approx 0.2236$ and $\mathrm{SD}(Y) \approx 0.1936$. Find $\rho$ to $2$ decimal places.

**Step 1: recall the formula.** $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$. The pdf lives on a triangle, so it is not a product on a rectangle and we must compute the covariance. We need $E(XY)$.

**Step 2: describe the region.** For each $x$ in $[0, 1]$, $y$ runs from $0$ to $x$. So $E(XY) = \displaystyle\int_0^1\!\!\int_0^x xy \cdot 6(1 - x)\,dy\,dx$.

**Step 3: inner integral over $y$.** Treat $x$ as constant: $\displaystyle\int_0^x 6x(1 - x)\,y\,dy = 6x(1 - x)\cdot\frac{x^2}{2} = 3x^3(1 - x)$.

**Step 4: outer integral over $x$.**

$$E(XY) = \int_0^1 \big(3x^3 - 3x^4\big)\,dx = \frac34 - \frac35 = \frac{3}{20}.$$

**Step 5: covariance and correlation.** $\mathrm{Cov}(X, Y) = \tfrac{3}{20} - \tfrac12\cdot\tfrac14 = \tfrac{3}{20} - \tfrac18 = \tfrac1{40} = 0.025$, so

$$\rho \approx \frac{0.025}{0.2236 \times 0.1936} \approx 0.58.$$

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-3a
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere, with $E(X) = \tfrac23$, $E(Y) = \tfrac13$ and $\mathrm{SD}(X) = \mathrm{SD}(Y) \approx 0.2357$. Find $\rho$ to $2$ decimal places.

**Answer:** 0.5
**Tolerance:** 0.005

**Solution:**
**Step:** The support is a triangle, so we compute $E(XY) = \displaystyle\int_0^1\!\!\int_0^x 2xy\,dy\,dx = \int_0^1 x\cdot x^2\,dx = \tfrac14$.

**Step:** The covariance is $\tfrac14 - \tfrac23\cdot\tfrac13 = \tfrac14 - \tfrac29 = \tfrac1{36} \approx 0.02778$. Dividing by $0.2357 \times 0.2357 \approx 0.05556$ gives $\rho = 0.5$.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-3b
? $X$ and $Y$ have joint pdf $f(x, y) = 4xy$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $\rho$.

**Answer:** 0

**Solution:**
**Step:** The support is a rectangle and $f(x, y) = (2x)(2y)$ is a product of an $x$-part and a $y$-part, so $X$ and $Y$ are independent. Independent variables have covariance $0$.

**Step:** With $\mathrm{Cov}(X, Y) = 0$ the numerator of $\rho$ is $0$ (the standard deviations are positive), so $\rho = 0$.

---

## Zero correlation is not independence
:: role=tutorial kp=rv-correlation

If $X$ and $Y$ are independent then $\rho = 0$. It is tempting to read this backwards, but the reverse is false. $\rho$ measures only how well the points follow a **straight line**. A perfect curved relationship can have $\rho = 0$.

The classic example: take four equally likely points on a circle, $(1, 0)$, $(-1, 0)$, $(0, 1)$ and $(0, -1)$. Knowing $X$ tells us a lot about $Y$ (if $X = 1$ then $Y$ must be $0$), yet the correlation is $0$.

---

## Example: four points on a circle
:: role=example kp=rv-correlation id=rv-correlation-sec4

$(X, Y)$ is equally likely to be any of $(1, 0)$, $(-1, 0)$, $(0, 1)$, $(0, -1)$. Find $\rho$ and decide whether $X$ and $Y$ are independent.

**Step 1: the means.** $X$ is $1$, $-1$, $0$, $0$ with probability $\tfrac14$ each, so $E(X) = 0$. Likewise $E(Y) = 0$.

**Step 2: $E(XY)$.** In every one of the four points, one of the coordinates is $0$, so $xy = 0$ always and $E(XY) = 0$.

**Step 3: the correlation.** $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0 - 0 = 0$. The standard deviations are not zero ($E(X^2) = \tfrac12$, so $\mathrm{SD}(X) = \tfrac{1}{\sqrt2}$), so $\rho = 0$.

**Step 4: independence.** If they were independent, $P(X = 1, Y = 1)$ would equal $P(X = 1)P(Y = 1) = \tfrac14\cdot\tfrac14 = \tfrac1{16}$. But the point $(1, 1)$ is not on the circle, so $P(X = 1, Y = 1) = 0 \ne \tfrac1{16}$. So $X$ and $Y$ are **dependent**, even though $\rho = 0$.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-4a
? $(X, Y)$ is equally likely to be any of $(2, 0)$, $(-2, 0)$, $(0, 2)$, $(0, -2)$. Find $\rho$.

**Answer:** 0

**Solution:**
**Step:** The means are $E(X) = E(Y) = 0$ by symmetry, and $xy = 0$ at every point, so $E(XY) = 0$. Then $\mathrm{Cov}(X, Y) = 0 - 0 = 0$.

**Step:** The standard deviations are $\sqrt2$ each (not zero), so $\rho = 0 / 2 = 0$, even though $X$ and $Y$ are clearly related.

---

:: role=check kp=rv-correlation id=rv-correlation-lesson-check-4b
? For the four points $(2, 0)$, $(-2, 0)$, $(0, 2)$, $(0, -2)$, each with probability $\tfrac14$, which statement is true?

1. $X$ and $Y$ are independent, because $\rho = 0$
2. $X$ and $Y$ are dependent, because $\rho = 0$
3. $X$ and $Y$ are dependent, even though $\rho = 0$
4. $X$ and $Y$ are independent, because every point has probability $\tfrac14$
5. $\rho$ cannot be computed because $Y$ is $0$ half of the time

**Correct:** 3

**Solution:**
**Step:** Independence would need $f(x, y) = f_X(x)f_Y(y)$ in every cell. Take the cell $(2, 2)$: $f_X(2) = \tfrac14$ and $f_Y(2) = \tfrac14$, so the product is $\tfrac1{16}$, but $f(2, 2) = 0$. So $X$ and $Y$ are dependent.

**Step:** The correlation is $0$, so the dependence is real but not linear. Options 1 and 2 use $\rho = 0$ as a reason for independence or dependence, which it never is. Option 4 mistakes equal probabilities for independence. Option 5 is false because $\rho$ needs only non-zero standard deviations. The answer is option 3.

---

# Lesson: recap
:: id=rv-correlation-recap minutes=3 title="Recap: the correlation coefficient"

## Correlation
:: role=tutorial kp=rv-correlation

$$\rho = \frac{\mathrm{Cov}(X, Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}, \qquad \mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y).$$

- **Range:** $-1 \le \rho \le 1$. No units. The sign is the sign of the covariance.
- **Strength:** $|\rho| > 0.7$ strong, $0.3$ to $0.7$ weak, below $0.3$ negligible. $\rho = \pm1$ means the points lie exactly on a line.
- **From a table or pdf:** $E(XY) = \sum xy\,f$ or $\iint xy\,f$, then the means, then each $\mathrm{SD} = \sqrt{E(X^2) - E(X)^2}$.
- **Independent** gives $\rho = 0$. The reverse is false: $\rho = 0$ only rules out a *linear* relationship.

For example, $\mathrm{Cov} = 6$, $\mathrm{SD}(X) = 3$ and $\mathrm{SD}(Y) = 4$ give $\rho = 6 / 12 = 0.5$.
