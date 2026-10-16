---
topic: variance-of-sums
title: Variance of sums of dependent random variables
order: 362
kps:
  - key: variance-of-sums
    title: "Var[aX + bY] = a²Var[X] + b²Var[Y] + 2ab·Cov(X, Y), from variances and covariances, from a pmf, and for three variables"
    prerequisites: [variance-of-independent-sums/variance-of-independent-sums, covariance/covariance]
---

# Lesson: full
:: id=variance-of-sums-lesson minutes=18 title="Variance of sums of dependent random variables"

## The cross term
:: role=tutorial kp=variance-of-sums

When $X$ and $Y$ are independent, variances simply add. If they move together or against each other, the spread of $X + Y$ changes. The general rule has one extra term:

$$\mathrm{Var}[X \pm Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] \pm 2\,\mathrm{Cov}(X, Y).$$

Here is where the extra term comes from. Write $\mu_X = E[X]$ and $\mu_Y = E[Y]$. The mean of $X + Y$ is $\mu_X + \mu_Y$, so

$$\mathrm{Var}[X + Y] = E\big[((X - \mu_X) + (Y - \mu_Y))^2\big].$$

Expand the square. The two squared terms give $\mathrm{Var}[X]$ and $\mathrm{Var}[Y]$. The middle term gives $2E[(X - \mu_X)(Y - \mu_Y)]$, which is exactly $2\,\mathrm{Cov}(X, Y)$. For a difference the middle term has a minus sign.

The sign of the covariance now matters. Positive covariance means the variables rise together, so adding them stretches the spread and subtracting them shrinks it. Negative covariance does the reverse. If $\mathrm{Cov}(X, Y) = 0$, the cross term vanishes and you get the independent rule back.

---

## Example: a difference with covariance
:: role=example kp=variance-of-sums id=variance-of-sums-sec1

$\mathrm{Var}[X] = 6$, $\mathrm{Var}[Y] = 2$ and $\mathrm{Cov}(X, Y) = 1.5$. Find $\mathrm{Var}[X - Y]$.

**Step 1: recall the rule.** For two random variables, $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$. The variances still add. The covariance term is subtracted because the combination is a difference.

**Step 2: substitute.** $\mathrm{Var}[X - Y] = 6 + 2 - 2(1.5) = 8 - 3$.

**Step 3: finish.** $\mathrm{Var}[X - Y] = 5$.

**Step 4: check.** The two variables move together (positive covariance), so their difference varies less than it would if they were independent, where the answer would be $8$. A result below $8$ fits.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-1a
? $\mathrm{Var}[X] = 8$, $\mathrm{Var}[Y] = 5$ and $\mathrm{Cov}(X, Y) = 2$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 17

**Solution:**
**Step:** For any two random variables, $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$. The combination is a sum, so the covariance term is added.

**Step:** $\mathrm{Var}[X + Y] = 8 + 5 + 2(2) = 17$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-1b
? $\mathrm{Var}[X] = 4$, $\mathrm{Var}[Y] = 9$ and $\mathrm{Cov}(X, Y) = -3$. Find $\mathrm{Var}[X - Y]$.

**Answer:** 19

**Solution:**
**Step:** The rule for a difference is $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$. The covariance here is negative, so subtracting it adds to the result.

**Step:** $\mathrm{Var}[X - Y] = 4 + 9 - 2(-3) = 13 + 6 = 19$. The variables move in opposite directions, so their difference is more spread out than the independent value $13$.

---

## Scaled variables
:: role=tutorial kp=variance-of-sums

Now put constants in front. Each variable's variance is multiplied by the square of its constant. The cross term is multiplied by the product of the two constants:

$$\mathrm{Var}[aX + bY] = a^2\,\mathrm{Var}[X] + b^2\,\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y).$$

Keep the signs of $a$ and $b$ in $2ab$. The squares $a^2$ and $b^2$ are always positive, but the product $ab$ is negative when one constant is negative, and this is what turns the covariance term into a subtraction. A constant added to the combination does not change the variance.

---

## Example: scaled variables
:: role=example kp=variance-of-sums id=variance-of-sums-sec2

$\mathrm{Var}[X] = 4$, $\mathrm{Var}[Y] = 3$ and $\mathrm{Cov}(X, Y) = 2$. Find $\mathrm{Var}[3X - 2Y]$.

**Step 1: read off the constants.** $3X - 2Y = aX + bY$ with $a = 3$ and $b = -2$.

**Step 2: apply the rule.** $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$. The squares are $a^2 = 9$ and $b^2 = 4$, and the product is $2ab = 2(3)(-2) = -12$.

**Step 3: substitute.** $\mathrm{Var}[3X - 2Y] = 9(4) + 4(3) + (-12)(2) = 36 + 12 - 24$.

**Step 4: finish.** $\mathrm{Var}[3X - 2Y] = 24$. The positive covariance pulls the difference's spread down from $48$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-2a
? $\mathrm{Var}[X] = 3$, $\mathrm{Var}[Y] = 5$ and $\mathrm{Cov}(X, Y) = 1$. Find $\mathrm{Var}[4X + Y]$.

**Answer:** 61

**Solution:**
**Step:** Use $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$ with $a = 4$ and $b = 1$.

**Step:** $\mathrm{Var}[4X + Y] = 16(3) + 1(5) + 2(4)(1)(1) = 48 + 5 + 8 = 61$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-2b
? $\mathrm{Var}[X] = 2$, $\mathrm{Var}[Y] = 6$ and $\mathrm{Cov}(X, Y) = -1$. Find $\mathrm{Var}[X - 3Y - 5]$.

**Answer:** 62

**Solution:**
**Step:** The constant $-5$ shifts every value equally and does not change the spread, so we need $\mathrm{Var}[X - 3Y]$ with $a = 1$ and $b = -3$.

**Step:** $\mathrm{Var}[X - 3Y] = 1(2) + 9(6) + 2(1)(-3)(-1) = 2 + 54 + 6 = 62$. The two minus signs multiply to a plus in the cross term.

---

## Variances and covariance from a table
:: role=tutorial kp=variance-of-sums

Often the problem gives a joint pmf or raw moments instead of the three numbers. Find them first, then use the rule:

$$\mathrm{Var}[W] = E[W^2] - E[W]^2, \qquad \mathrm{Cov}(X, Y) = E[XY] - E[X]E[Y].$$

For a joint pmf, add the rows for the pmf of $X$ and the columns for the pmf of $Y$ to get $E[X]$, $E[X^2]$, $E[Y]$ and $E[Y^2]$. Then $E[XY] = \sum xy\,f(x, y)$ runs over every cell of the table. Work out $\mathrm{Var}[X]$, $\mathrm{Var}[Y]$ and $\mathrm{Cov}(X, Y)$ before you touch the constants.

---

## Example: from a joint pmf
:: role=example kp=variance-of-sums id=variance-of-sums-sec3

The joint pmf of $X$ and $Y$ is below. Find $\mathrm{Var}[3X - Y]$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=4 \\ \hline x=0 & 0.3 & 0.1 \\ x=2 & 0.2 & 0.4 \end{array}$$

**Step 1: marginals.** The row totals give $f_X(0) = 0.4$ and $f_X(2) = 0.6$. The column totals give $f_Y(1) = 0.5$ and $f_Y(4) = 0.5$.

**Step 2: variance of $X$.** $E[X] = 2(0.6) = 1.2$ and $E[X^2] = 4(0.6) = 2.4$, so $\mathrm{Var}[X] = 2.4 - 1.44 = 0.96$.

**Step 3: variance of $Y$.** $E[Y] = 1(0.5) + 4(0.5) = 2.5$ and $E[Y^2] = 1(0.5) + 16(0.5) = 8.5$, so $\mathrm{Var}[Y] = 8.5 - 6.25 = 2.25$.

**Step 4: covariance.** Only the cells with both $x$ and $y$ nonzero contribute: $E[XY] = 2(1)(0.2) + 2(4)(0.4) = 0.4 + 3.2 = 3.6$. Then $\mathrm{Cov}(X, Y) = 3.6 - 1.2(2.5) = 0.6$.

**Step 5: combine.** With $a = 3$ and $b = -1$, $\mathrm{Var}[3X - Y] = 9(0.96) + 1(2.25) + 2(3)(-1)(0.6) = 8.64 + 2.25 - 3.6 = 7.29$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-3a
? $E[X] = 2$, $E[X^2] = 7$, $E[Y] = 3$, $E[Y^2] = 10$ and $E[XY] = 7$. Find $\mathrm{Var}[X + 3Y]$.

**Answer:** 18

**Solution:**
**Step:** Convert the moments: $\mathrm{Var}[X] = 7 - 2^2 = 3$, $\mathrm{Var}[Y] = 10 - 3^2 = 1$ and $\mathrm{Cov}(X, Y) = 7 - 2(3) = 1$.

**Step:** With $a = 1$ and $b = 3$, $\mathrm{Var}[X + 3Y] = 3 + 9(1) + 2(1)(3)(1) = 3 + 9 + 6 = 18$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-3b
? The joint pmf of $X$ and $Y$ is below. Find $\mathrm{Var}[2X - 5Y]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.2 & 0.3 \\ x=3 & 0.4 & 0.1 \end{array}$$

**Answer:** 14

**Solution:**
**Step:** Marginals: $f_X(1) = f_X(3) = 0.5$ and $f_Y(0) = 0.6$, $f_Y(1) = 0.4$. So $E[X] = 2$, $E[X^2] = 5$, $\mathrm{Var}[X] = 1$, and $E[Y] = 0.4$, $E[Y^2] = 0.4$, $\mathrm{Var}[Y] = 0.4 - 0.16 = 0.24$.

**Step:** $E[XY] = 1(1)(0.3) + 3(1)(0.1) = 0.6$, so $\mathrm{Cov}(X, Y) = 0.6 - 2(0.4) = -0.2$. Then $\mathrm{Var}[2X - 5Y] = 4(1) + 25(0.24) + 2(2)(-5)(-0.2) = 4 + 6 + 4 = 14$.

---

## Three variables
:: role=tutorial kp=variance-of-sums

For three variables the rule keeps the same shape. Every variable contributes its squared constant times its variance, and **every pair** contributes a cross term:

$$\mathrm{Var}[a_1X_1 + a_2X_2 + a_3X_3] = \sum_{i=1}^3 a_i^2\,\mathrm{Var}[X_i] + 2\sum_{i<j} a_ia_j\,\mathrm{Cov}(X_i, X_j).$$

The pairs are $(1,2)$, $(1,3)$ and $(2,3)$, so there are three cross terms. A pair that is independent has covariance $0$ and drops out. For $n$ variables the same formula holds, with $\binom{n}{2}$ cross terms.

---

## Example: three variables
:: role=example kp=variance-of-sums id=variance-of-sums-sec4

$\mathrm{Var}[X_1] = 2$, $\mathrm{Var}[X_2] = 5$, $\mathrm{Var}[X_3] = 3$, and $\mathrm{Cov}(X_1, X_2) = 1$, $\mathrm{Cov}(X_1, X_3) = -2$, $\mathrm{Cov}(X_2, X_3) = 2$. Find $\mathrm{Var}[3X_1 + X_2 - 2X_3]$.

**Step 1: constants.** $a_1 = 3$, $a_2 = 1$ and $a_3 = -2$.

**Step 2: variance terms.** $a_1^2\mathrm{Var}[X_1] + a_2^2\mathrm{Var}[X_2] + a_3^2\mathrm{Var}[X_3] = 9(2) + 1(5) + 4(3) = 18 + 5 + 12 = 35$.

**Step 3: cross terms, one per pair.** $2(3)(1)(1) = 6$ for $(1,2)$, $2(3)(-2)(-2) = 24$ for $(1,3)$, and $2(1)(-2)(2) = -8$ for $(2,3)$. Together they are $6 + 24 - 8 = 22$.

**Step 4: add.** $\mathrm{Var}[3X_1 + X_2 - 2X_3] = 35 + 22 = 57$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-4a
? $\mathrm{Var}[X_1] = 4$, $\mathrm{Var}[X_2] = 1$, $\mathrm{Var}[X_3] = 2$, and $\mathrm{Cov}(X_1, X_2) = 1$, $\mathrm{Cov}(X_1, X_3) = 2$, $\mathrm{Cov}(X_2, X_3) = 0$. Find $\mathrm{Var}[X_1 + X_2 + X_3]$.

**Answer:** 13

**Solution:**
**Step:** All constants are $1$, so the variance part is $4 + 1 + 2 = 7$ and each cross term is twice its covariance.

**Step:** The cross terms are $2(1) + 2(2) + 2(0) = 6$, so $\mathrm{Var}[X_1 + X_2 + X_3] = 7 + 6 = 13$.

---

:: role=check kp=variance-of-sums id=variance-of-sums-lesson-check-4b
? $X_1$ and $X_2$ are independent, $\mathrm{Var}[X_1] = 5$, $\mathrm{Var}[X_2] = 2$ and $\mathrm{Var}[X_3] = 4$, with $\mathrm{Cov}(X_1, X_3) = 3$ and $\mathrm{Cov}(X_2, X_3) = -1$. Find $\mathrm{Var}[X_1 + 2X_2 + X_3]$.

**Answer:** 19

**Solution:**
**Step:** The variance part is $5 + 4(2) + 4 = 17$. Independence gives $\mathrm{Cov}(X_1, X_2) = 0$, so that pair adds nothing.

**Step:** The pair $(1,3)$ gives $2(1)(1)(3) = 6$ and the pair $(2,3)$ gives $2(2)(1)(-1) = -4$. So $\mathrm{Var}[X_1 + 2X_2 + X_3] = 17 + 6 - 4 = 19$.

---

# Lesson: recap
:: id=variance-of-sums-recap minutes=3 title="Recap: variance of sums"

## Variance of a combination
:: role=tutorial kp=variance-of-sums

For any random variables:

$$\mathrm{Var}\Big[\sum a_iX_i\Big] = \sum a_i^2\,\mathrm{Var}[X_i] + 2\sum_{i<j} a_ia_j\,\mathrm{Cov}(X_i, X_j).$$

- Square the constants for the variance terms. Keep their signs in the cross terms $2a_ia_j\mathrm{Cov}$.
- One cross term per pair. Independent pairs have covariance $0$ and add nothing.
- From a pmf or moments, first find each $\mathrm{Var}$ with $E[W^2] - E[W]^2$ and $\mathrm{Cov}$ with $E[XY] - E[X]E[Y]$.

For example, $\mathrm{Var}[X] = 3$, $\mathrm{Var}[Y] = 2$ and $\mathrm{Cov}(X, Y) = 1$ give $\mathrm{Var}[2X - Y] = 12 + 2 - 4 = 10$.
