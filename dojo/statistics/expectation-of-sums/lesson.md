---
topic: expectation-of-sums
title: Expected values of sums and products
order: 360
kps:
  - key: expectation-of-sums
    title: "E[aX + bY] = aE[X] + bE[Y] for any X and Y, and E[XY] = E[X]E[Y] when X and Y are independent"
    prerequisites: [lotus-two-variables/lotus-two-variables, expectation-properties/linear-expectation]
---

# Lesson: full
:: id=expectation-of-sums-lesson minutes=16 title="Expected values of sums and products"

## The mean of a combination
:: role=tutorial kp=expectation-of-sums

You already know that $E[aX + b] = aE[X] + b$ for one variable. With two variables the same linearity holds. For any random variables $X$ and $Y$ and any constants $a$ and $b$,

$$E[aX + bY] = aE[X] + bE[Y].$$

A minus sign is just a negative constant: $E[5X - 2Y] = 5E[X] - 2E[Y]$. The rule extends to any number of terms:

$$E[a_1X_1 + a_2X_2 + \dots + a_nX_n] = a_1E[X_1] + a_2E[X_2] + \dots + a_nE[X_n].$$

**No independence is needed.** The reason is that expectation is a weighted sum over the joint pmf, and a weighted sum of a sum splits into two sums, each of which collapses to the mean of one variable. Whether $X$ and $Y$ move together or apart, it does not matter: the mean of the total is the total of the means.

---

## Example: from the means
:: role=example kp=expectation-of-sums id=expectation-of-sums-sec1

$X$ and $Y$ are random variables, not necessarily independent, with $E[X] = 5$ and $E[Y] = 2$. Find $E[3X - 4Y]$.

**Step 1: recall the rule.** $E[aX + bY] = aE[X] + bE[Y]$ for any $X$ and $Y$ and any constants $a$ and $b$. We have $a = 3$ and $b = -4$.

**Step 2: check what is needed.** The rule needs only the two means, which we have. The word "independent" does not appear in the rule, so it does not matter that we are not told whether $X$ and $Y$ are independent.

**Step 3: substitute.** $E[3X - 4Y] = 3E[X] - 4E[Y] = 3(5) - 4(2) = 15 - 8 = 7$.

**Step 4: check.** Both means are positive, so a result between $-8$ and $15$ is plausible. A sign slip on the second term would give $23$, which is too large, since $3X$ contributes only $15$.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-1a
? $E[X] = 4$ and $E[Y] = 1$. Find $E[2X + 3Y]$.

**Answer:** 11

**Solution:**
**Step:** The rule is $E[aX + bY] = aE[X] + bE[Y]$, with $a = 2$ and $b = 3$. It holds for any $X$ and $Y$.

**Step:** $E[2X + 3Y] = 2(4) + 3(1) = 8 + 3 = 11$.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-1b
? $E[X] = 7$, $E[Y] = 3$ and $E[Z] = 2$. Find $E[X - 2Y + Z]$.

**Answer:** 3

**Solution:**
**Step:** The rule extends to three variables: $E[a_1X + a_2Y + a_3Z] = a_1E[X] + a_2E[Y] + a_3E[Z]$. Here the constants are $1$, $-2$ and $1$.

**Step:** $E[X - 2Y + Z] = 7 - 2(3) + 2 = 7 - 6 + 2 = 3$.

---

## Sums in context
:: role=tutorial kp=expectation-of-sums

Word problems often add several quantities of the same kind: three machines of one type and two of another, several rolls of a die. Give each quantity a letter. If a quantity appears $m$ times with the same distribution, then its mean appears $m$ times as well, so $m$ copies of $X$ contribute $m\,E[X]$. Because no independence is needed, you may add the means even when the copies depend on each other.

First find each mean from its pmf, $E[X] = \sum x\,f(x)$. Then combine them with the rule.

---

## Example: counting copies
:: role=example kp=expectation-of-sums id=expectation-of-sums-sec2

A café has $3$ espresso machines and $2$ filter machines. The number of breakdowns per week of one espresso machine is $X$ and of one filter machine is $Y$, with these pmfs. Find the expected number of breakdowns per week for the whole café.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.6 & 0.3 & 0.1 \end{array} \qquad \begin{array}{c|ccc} y & 0 & 1 & 2 \\ \hline f(y) & 0.5 & 0.3 & 0.2 \end{array}$$

**Step 1: write the total.** Let $X_1, X_2, X_3$ be the espresso machines and $Y_1, Y_2$ the filter machines. We want $E[X_1 + X_2 + X_3 + Y_1 + Y_2]$.

**Step 2: apply the rule.** The expectation of a sum is the sum of the expectations, so this is $3E[X] + 2E[Y]$, because each $X_i$ has the same mean as $X$ and each $Y_j$ the same mean as $Y$.

**Step 3: find each mean.** $E[X] = 0(0.6) + 1(0.3) + 2(0.1) = 0.5$ and $E[Y] = 0(0.5) + 1(0.3) + 2(0.2) = 0.7$.

**Step 4: combine.** $3(0.5) + 2(0.7) = 1.5 + 1.4 = 2.9$ breakdowns per week.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-2a
? A bakery has $4$ ovens of type A and $2$ ovens of type B. The number of burnt batches per day is $X$ for one type A oven and $Y$ for one type B oven, with the pmfs below. Find the expected number of burnt batches per day over all six ovens.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.7 & 0.2 & 0.1 \end{array} \qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f(y) & 0.5 & 0.5 \end{array}$$

**Answer:** 2.6

**Solution:**
**Step:** The total is four copies of $X$ and two copies of $Y$, so its mean is $4E[X] + 2E[Y]$, whatever the dependence between ovens. The means are $E[X] = 0(0.7) + 1(0.2) + 2(0.1) = 0.4$ and $E[Y] = 0(0.5) + 1(0.5) = 0.5$.

**Step:** $4(0.4) + 2(0.5) = 1.6 + 1.0 = 2.6$.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-2b
? A stall sells $X$ cups of tea per hour and $Y$ snacks per hour, with the pmfs below. It earns $2$ dollars per cup and $4$ dollars per snack. Find its expected earnings over $3$ hours.

$$\begin{array}{c|cc} x & 10 & 20 \\ \hline f(x) & 0.5 & 0.5 \end{array} \qquad \begin{array}{c|cc} y & 0 & 5 \\ \hline f(y) & 0.4 & 0.6 \end{array}$$

**Answer:** 126

**Solution:**
**Step:** The means are $E[X] = 10(0.5) + 20(0.5) = 15$ and $E[Y] = 0(0.4) + 5(0.6) = 3$.

**Step:** One hour earns $2X + 4Y$, with mean $2(15) + 4(3) = 42$. Three hours are three copies of that, so the expected earnings are $3 \times 42 = 126$ dollars.

---

## The mean of a product
:: role=tutorial kp=expectation-of-sums

Products are different. In general $E[XY] \ne E[X]E[Y]$, and the gap is exactly the covariance: $E[XY] = E[X]E[Y] + \mathrm{Cov}(X, Y)$. When $X$ and $Y$ are **independent** the covariance is $0$, so

$$E[XY] = E[X]\,E[Y].$$

For mutually independent $X_1, \dots, X_n$, $E[X_1X_2\cdots X_n] = E[X_1]E[X_2]\cdots E[X_n]$.

Before using this, check that independence is given. If the problem does not say so and the joint pmf is not given, the product's mean cannot be determined from the means alone.

---

## Example: a product of independent variables
:: role=example kp=expectation-of-sums id=expectation-of-sums-sec3

$X$ and $Y$ are independent with the pmfs below. Find $E[XY]$.

$$\begin{array}{c|ccc} x & 1 & 2 & 4 \\ \hline f(x) & 0.5 & 0.25 & 0.25 \end{array} \qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f(y) & 0.2 & 0.8 \end{array}$$

**Step 1: check the condition.** The problem says $X$ and $Y$ are independent, so $E[XY] = E[X]E[Y]$ applies.

**Step 2: first mean.** $E[X] = 1(0.5) + 2(0.25) + 4(0.25) = 0.5 + 0.5 + 1 = 2$.

**Step 3: second mean.** $E[Y] = 1(0.2) + 3(0.8) = 0.2 + 2.4 = 2.6$.

**Step 4: multiply.** $E[XY] = 2 \times 2.6 = 5.2$.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-3a
? $X$ and $Y$ are independent with $E[X] = 5$ and $E[Y] = -4$. Find $E[XY]$.

**Answer:** -20

**Solution:**
**Step:** The problem says $X$ and $Y$ are independent, so the product rule $E[XY] = E[X]E[Y]$ applies.

**Step:** Substitute the two means: $E[XY] = 5 \times (-4) = -20$, negative because the factors have opposite signs.

---

:: role=check kp=expectation-of-sums id=expectation-of-sums-lesson-check-3b
? $X$ and $Y$ are independent with the pmfs below. Find $E[XY]$.

$$\begin{array}{c|ccc} x & 0 & 1 & 3 \\ \hline f(x) & 0.4 & 0.4 & 0.2 \end{array} \qquad \begin{array}{c|cc} y & 2 & 5 \\ \hline f(y) & 0.5 & 0.5 \end{array}$$

**Answer:** 3.5

**Solution:**
**Step:** Independence is given, so $E[XY] = E[X]E[Y]$. The means are $E[X] = 0(0.4) + 1(0.4) + 3(0.2) = 1$ and $E[Y] = 2(0.5) + 5(0.5) = 3.5$.

**Step:** $E[XY] = 1 \times 3.5 = 3.5$.

---

# Lesson: recap
:: id=expectation-of-sums-recap minutes=3 title="Recap: expected values of sums and products"

## Sums and products
:: role=tutorial kp=expectation-of-sums

- **Sums, always:** $E[a_1X_1 + \dots + a_nX_n] = a_1E[X_1] + \dots + a_nE[X_n]$. No independence needed. $m$ copies of $X$ contribute $m\,E[X]$.
- **Products, only if independent:** $E[XY] = E[X]E[Y]$ and $E[X_1\cdots X_n] = E[X_1]\cdots E[X_n]$. Without independence, $E[XY] = E[X]E[Y] + \mathrm{Cov}(X, Y)$.

For example, with $E[X] = 2$ and $E[Y] = 3$: $E[5X - Y] = 7$, and if $X$ and $Y$ are independent, $E[XY] = 6$.
