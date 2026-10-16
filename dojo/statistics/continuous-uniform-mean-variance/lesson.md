---
topic: continuous-uniform-mean-variance
title: Mean and variance of the continuous uniform distribution
order: 262
kps:
  - key: continuous-uniform-mean-variance
    title: "Mean, variance and standard deviation of X ~ U[a, b], and where the formulas come from"
    prerequisites: [continuous-uniform/continuous-uniform, continuous-variance/continuous-variance]
---

# Lesson: full
:: id=continuous-uniform-mean-variance-lesson minutes=20 title="Mean and variance of the continuous uniform distribution"

## Two formulas for one flat density
:: role=tutorial kp=continuous-uniform-mean-variance

Take $X \sim U[a, b]$. Its density is flat at height $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ everywhere else. Because the shape is so simple, its mean and variance have short closed forms:

$$E[X] = \frac{a+b}{2}, \qquad \operatorname{Var}[X] = \frac{(b-a)^2}{12}.$$

The mean is the midpoint of the interval. That is no surprise: a flat block of material balances exactly at its middle. The variance depends only on the **width** $b - a$, not on where the interval sits, and the width is squared.

First we use the formulas as tools. At the end of the lesson we derive both from the definitions $E[X] = \int x f(x)\,dx$ and $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, so you can see where $\tfrac12$ and $\tfrac1{12}$ come from.

---

## Example: the mean
:: role=example kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-sec1

A random number generator returns a value $X$ that is uniformly distributed on $[6, 16]$. Find $E[X]$.

**Step 1: recall the formula.** For $X \sim U[a, b]$ the mean is the midpoint of the two ends,

$$E[X] = \frac{a+b}{2}.$$

**Step 2: read off the ends.** Here $a = 6$ and $b = 16$.

**Step 3: substitute.**

$$E[X] = \frac{6 + 16}{2} = \frac{22}{2} = 11.$$

**Step 4: check.** $11$ lies between $6$ and $16$ and is exactly $5$ away from each end, as a midpoint must be.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-1a
? Given $X \sim U[10, 24]$, find $E[X]$.

**Answer:** 17

**Solution:**
**Step:** The mean of $X \sim U[a, b]$ is the midpoint, $E[X] = \dfrac{a+b}{2}$, with $a = 10$ and $b = 24$.
**Step:** $E[X] = \dfrac{10 + 24}{2} = \dfrac{34}{2} = 17$, which is $7$ from each end.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-1b
? Given $X \sim U[-14, -2]$, find $E[X]$.

**Answer:** -8

**Solution:**
**Step:** The mean of $X \sim U[a, b]$ is $E[X] = \dfrac{a+b}{2}$. Both ends are negative here, so the midpoint is negative too.
**Step:** $E[X] = \dfrac{-14 + (-2)}{2} = \dfrac{-16}{2} = -8$, which lies between $-14$ and $-2$.

---

## From the width to the variance
:: role=tutorial kp=continuous-uniform-mean-variance

For the variance, find the **width** $b - a$ first, square it, then divide by $12$:

$$\operatorname{Var}[X] = \frac{(b-a)^2}{12}.$$

When an end is negative, $b - a$ subtracts a negative, so it adds: for $U[-3, 5]$ the width is $5 - (-3) = 8$. The standard deviation is the square root of the variance, $\sigma = \sqrt{\operatorname{Var}[X]}$, and it is in the same unit as $X$. Notice that moving the interval without changing its width does not change the variance at all.

---

## Example: the variance
:: role=example kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-sec2

Given $X \sim U[1, 10]$, find $\operatorname{Var}[X]$.

**Step 1: recall the formula.** For $X \sim U[a, b]$,

$$\operatorname{Var}[X] = \frac{(b-a)^2}{12}.$$

**Step 2: find the width.** With $a = 1$ and $b = 10$, the width is $b - a = 9$.

**Step 3: square it and divide by $12$.**

$$\operatorname{Var}[X] = \frac{9^2}{12} = \frac{81}{12} = \frac{27}{4}.$$

**Step 4: check.** $\dfrac{27}{4} = 6.75$ is a modest number for values spread over a width of $9$, and the answer does not depend on where the interval starts, only on its width.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-2a
? Given $X \sim U[-6, 0]$, find $\operatorname{Var}[X]$.

**Answer:** 3

**Solution:**
**Step:** For $X \sim U[a, b]$, $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, so we need the width first. Here it is $0 - (-6) = 6$.
**Step:** $\operatorname{Var}[X] = \dfrac{6^2}{12} = \dfrac{36}{12} = 3$.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-2b
? Given $X \sim U[8, 20]$, find $\operatorname{Var}[X]$.

**Answer:** 12

**Solution:**
**Step:** The variance formula is $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, and the width is $20 - 8 = 12$.
**Step:** $\operatorname{Var}[X] = \dfrac{12^2}{12} = 12$. The width $12$ happens to equal the variance, because $12^2 / 12 = 12$.

---

## Standard deviation
:: role=tutorial kp=continuous-uniform-mean-variance

The standard deviation brings the spread back to the unit of $X$. For $X \sim U[a, b]$ there is no new formula: compute the variance, then take the square root.

$$\sigma = \sqrt{\frac{(b-a)^2}{12}} = \frac{b-a}{\sqrt{12}}.$$

Most variances are not perfect squares, so the problem usually asks you to round, for example to three decimal places. Keep the exact value until the last step and round once.

---

## Example: the standard deviation
:: role=example kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-sec3

Given $X \sim U[2, 9]$, find the standard deviation of $X$, rounded to three decimal places.

**Step 1: recall the formulas.** The standard deviation is the square root of the variance, and $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$ for $X \sim U[a, b]$.

**Step 2: find the variance.** The width is $9 - 2 = 7$, so

$$\operatorname{Var}[X] = \frac{7^2}{12} = \frac{49}{12}.$$

**Step 3: take the square root and round once.**

$$\sigma = \sqrt{\frac{49}{12}} = \frac{7}{\sqrt{12}} \approx 2.021.$$

**Step 4: check.** The width is $7$ and the standard deviation is about $0.29$ of it. For every uniform variable $\sigma$ is $\dfrac{1}{\sqrt{12}} \approx 0.289$ times the width, so $2.021$ is right.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-3a
? Given $X \sim U[-3, 6]$, find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 2.598
**Tolerance:** 0.0005

**Solution:**
**Step:** The standard deviation is $\sqrt{\operatorname{Var}[X]}$ with $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$. The width is $6 - (-3) = 9$.
**Step:** $\operatorname{Var}[X] = \dfrac{81}{12} = 6.75$, so $\sigma = \sqrt{6.75} \approx 2.598$.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-3b
? Given $X \sim U[10, 14]$, find $\operatorname{SD}[X]$, rounded to three decimal places.

**Answer:** 1.155
**Tolerance:** 0.0005

**Solution:**
**Step:** For $X \sim U[a, b]$ we have $\sigma = \sqrt{\dfrac{(b-a)^2}{12}}$. The width is $14 - 10 = 4$.
**Step:** $\operatorname{Var}[X] = \dfrac{16}{12} = \dfrac43$, so $\sigma = \sqrt{4/3} \approx 1.155$.

---

## Where the mean comes from
:: role=tutorial kp=continuous-uniform-mean-variance

The definition of the mean of a continuous variable is $E[X] = \int x\,f(x)\,dx$. For $X \sim U[a, b]$ the density is the constant $\dfrac{1}{b-a}$ on $[a, b]$, so the constant comes out of the integral and only $x$ is left to integrate:

$$E[X] = \int_a^b x \cdot \frac{1}{b-a}\,dx = \frac{1}{b-a}\cdot\frac{b^2 - a^2}{2}.$$

Now $b^2 - a^2 = (b-a)(b+a)$, so the factor $b - a$ cancels, leaving $\dfrac{a+b}{2}$.

---

## Example: deriving the mean
:: role=example kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-sec4

For $X \sim U[3, 9]$, compute $E[X]$ straight from the definition, and confirm it with the midpoint formula.

**Step 1: recall the definition.** For a continuous variable with density $f$, $E[X] = \displaystyle\int x f(x)\,dx$, taken over the values where $f > 0$.

**Step 2: write the density.** The width is $9 - 3 = 6$, so $f(x) = \dfrac16$ on $[3, 9]$.

**Step 3: integrate.**

$$E[X] = \int_3^9 \frac{x}{6}\,dx = \frac{1}{6}\cdot\frac{9^2 - 3^2}{2} = \frac{1}{6}\cdot\frac{72}{2} = \frac{36}{6} = 6.$$

**Step 4: confirm.** The midpoint formula gives $\dfrac{3 + 9}{2} = 6$, the same value.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-4a
? For $X \sim U[2, 8]$, evaluate $E[X] = \displaystyle\int_2^8 \frac{x}{6}\,dx$.

**Answer:** 5

**Solution:**
**Step:** An antiderivative of $\dfrac{x}{6}$ is $\dfrac{x^2}{12}$, so the integral is $\dfrac{x^2}{12}$ evaluated from $2$ to $8$.
**Step:** $\dfrac{8^2}{12} - \dfrac{2^2}{12} = \dfrac{64 - 4}{12} = 5$, which is the midpoint of $[2, 8]$.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-4b
? For $X \sim U[-2, 6]$, evaluate $E[X] = \displaystyle\int_{-2}^{6} \frac{x}{8}\,dx$.

**Answer:** 2

**Solution:**
**Step:** An antiderivative of $\dfrac{x}{8}$ is $\dfrac{x^2}{16}$, so evaluate it from $-2$ to $6$.
**Step:** $\dfrac{6^2}{16} - \dfrac{(-2)^2}{16} = \dfrac{36 - 4}{16} = 2$, the midpoint of $[-2, 6]$. The negative end is squared, so it contributes a positive amount.

---

## Where the variance comes from
:: role=tutorial kp=continuous-uniform-mean-variance

For the variance we use the shortcut $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. We already have $E[X]$, so we need $E[X^2] = \int x^2 f(x)\,dx$. With $f = \dfrac{1}{b-a}$ this is

$$E[X^2] = \frac{1}{b-a}\cdot\frac{b^3 - a^3}{3} = \frac{b^2 + ab + a^2}{3},$$

because $b^3 - a^3 = (b-a)(b^2 + ab + a^2)$ and again $b - a$ cancels.

---

## Example: deriving the variance
:: role=example kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-sec5

For $X \sim U[a, b]$, subtract $(E[X])^2$ from $E[X^2]$ to get the variance.

**Step 1: recall the two pieces.** From the definitions,

$$E[X^2] = \frac{a^2 + ab + b^2}{3}, \qquad (E[X])^2 = \frac{(a+b)^2}{4} = \frac{a^2 + 2ab + b^2}{4}.$$

**Step 2: put both over $12$.**

$$\operatorname{Var}[X] = \frac{4(a^2 + ab + b^2)}{12} - \frac{3(a^2 + 2ab + b^2)}{12}.$$

**Step 3: subtract.** The numerator is $4a^2 + 4ab + 4b^2 - 3a^2 - 6ab - 3b^2 = a^2 - 2ab + b^2$, which is a perfect square:

$$\operatorname{Var}[X] = \frac{a^2 - 2ab + b^2}{12} = \frac{(b-a)^2}{12}.$$

**Step 4: check with numbers.** For $U[0, 6]$: $E[X^2] = \dfrac{36}{3} = 12$ and $(E[X])^2 = 9$, so $\operatorname{Var}[X] = 3$, and the formula gives $\dfrac{6^2}{12} = 3$.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-5a
? Given $X \sim U[0, 3]$, find $E[X^2]$ using $E[X^2] = \dfrac{a^2 + ab + b^2}{3}$.

**Answer:** 3

**Solution:**
**Step:** For $X \sim U[a, b]$, $E[X^2] = \dfrac{a^2 + ab + b^2}{3}$, with $a = 0$ and $b = 3$.
**Step:** $E[X^2] = \dfrac{0 + 0 + 9}{3} = 3$.

---

:: role=check kp=continuous-uniform-mean-variance id=continuous-uniform-mean-variance-lesson-check-5b
? For $X \sim U[2, 5]$ we have $E[X^2] = 13$ and $E[X] = \dfrac72$. Use $\operatorname{Var}[X] = E[X^2] - (E[X])^2$ to find $\operatorname{Var}[X]$, as a decimal.

**Answer:** 0.75
**Tolerance:** 0.0005

**Solution:**
**Step:** The shortcut is $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, the mean of the squares minus the square of the mean.
**Step:** $(E[X])^2 = \left(\dfrac72\right)^2 = 12.25$, so $\operatorname{Var}[X] = 13 - 12.25 = 0.75$, which matches $\dfrac{3^2}{12} = 0.75$.

---

# Lesson: recap
:: id=continuous-uniform-mean-variance-recap minutes=3 title="Recap: mean and variance of the continuous uniform distribution"

## Mean, variance and standard deviation of $U[a, b]$
:: role=tutorial kp=continuous-uniform-mean-variance

- Mean: $E[X] = \dfrac{a+b}{2}$, the midpoint. Variance: $\operatorname{Var}[X] = \dfrac{(b-a)^2}{12}$, which depends only on the width $b - a$. Standard deviation: $\sigma = \sqrt{\operatorname{Var}[X]}$.
- Both formulas come from $E[X] = \int_a^b \dfrac{x}{b-a}\,dx$ and $E[X^2] = \int_a^b \dfrac{x^2}{b-a}\,dx = \dfrac{a^2+ab+b^2}{3}$, then $\operatorname{Var}[X] = E[X^2] - (E[X])^2$.

Example: for $U[4, 10]$, $E[X] = 7$, $\operatorname{Var}[X] = \dfrac{36}{12} = 3$ and $\sigma = \sqrt3 \approx 1.732$.
