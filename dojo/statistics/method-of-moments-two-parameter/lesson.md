---
topic: method-of-moments-two-parameter
title: Method of Moments for Uniform, Binomial and Normal Models
order: 411
kps:
  - key: method-of-moments-two-parameter
    title: "Method of moments with a shifted uniform, a binomial with known n, a normal (μ and σ²), and a uniform(a, b) with two unknowns"
    prerequisites: [method-of-moments, continuous-uniform-mean-variance/continuous-uniform-mean-variance, binomial-mean-variance/binomial-mean-variance]
---

# Lesson: full
:: id=method-of-moments-two-parameter-lesson minutes=22 title="Method of moments: uniform, binomial and normal"

## A uniform model whose window is shifted
:: role=tutorial kp=method-of-moments-two-parameter

The recipe is unchanged: equate sample moments $m_k = \frac1n\sum x_i^k$ to theoretical moments $E[X^k]$ and solve. With $k$ unknown parameters we need $k$ equations, using the first $k$ moments.

For $X \sim \text{Uniform}(a, b)$,

$$E[X] = \frac{a+b}{2}, \qquad V(X) = \frac{(b-a)^2}{12}, \qquad E[X^2] = \frac{(b-a)^2}{12} + \left(\frac{a+b}{2}\right)^2.$$

Take a window of **known width** $w$ whose position $\theta$ is unknown, $X \sim \text{Uniform}(\theta, \theta + w)$. Then $E[X] = \theta + w/2$ and $E[X^2] = \dfrac{w^2}{12} + \left(\theta + \dfrac w2\right)^2$. A given $\sum x_i$ gives a linear equation in $\theta$. A given $\sum x_i^2$ gives an equation with a square, so there may be two roots and we keep the one allowed by the problem.

---

## Example: where does the window start?
:: role=example kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-sec1

A sample of $n = 4$ values from $X \sim \text{Uniform}(\theta, \theta + 6)$, with $\theta > 0$, has $\sum x_i^2 = 76$. Find $\hat\theta$.

**Step 1: the sample moment.** $m_2 = 76/4 = 19$.

**Step 2: the theoretical moment.** With $w = 6$:

$$E[X^2] = \frac{36}{12} + (\theta + 3)^2 = 3 + (\theta + 3)^2.$$

**Step 3: the equation.** $3 + (\hat\theta + 3)^2 = 19$, so $(\hat\theta + 3)^2 = 16$ and $\hat\theta + 3 = \pm 4$.

**Step 4: choose.** The roots are $\hat\theta = 1$ and $\hat\theta = -7$. The problem says $\theta > 0$, so $\hat\theta = 1$.

**Step 5: check.** The window $[1, 7]$ has mean $4$ and $E[X^2] = 3 + 16 = 19$. ✓

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-1a
? A sample of $n = 3$ values from $X \sim \text{Uniform}(\theta, \theta + 2)$, with $\theta > 0$, has $\sum x_i^2 = 49$. Find $\hat\theta$.

**Answer:** 3

**Solution:**
**Step:** With $w = 2$, $E[X^2] = \dfrac{4}{12} + (\theta + 1)^2 = \dfrac13 + (\theta + 1)^2$, and $m_2 = 49/3 = 16\tfrac13$.

**Step:** So $(\hat\theta + 1)^2 = 16$ and $\hat\theta + 1 = \pm 4$. The roots are $3$ and $-5$, and $\theta > 0$ leaves $\hat\theta = 3$.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-1b
? A sample of $n = 5$ values from $X \sim \text{Uniform}(\theta, \theta + 8)$ has $\sum x_i = 30$. Find $\hat\theta$.

**Answer:** 2

**Solution:**
**Step:** The first moment is $E[X] = \theta + 4$, and $m_1 = 30/5 = 6$.

**Step:** Solving $\hat\theta + 4 = 6$ gives $\hat\theta = 2$.

---

## A binomial with a known number of trials
:: role=tutorial kp=method-of-moments-two-parameter

Let $X \sim B(m, \theta)$ with $m$ known and $\theta$ unknown. Then $E[X] = m\theta$ and $V(X) = m\theta(1-\theta)$, so

$$E[X^2] = m\theta(1-\theta) + m^2\theta^2.$$

A given $\sum x_i$ gives $\hat\theta = m_1/m$ directly. A given $\sum x_i^2$ gives a quadratic in $\hat\theta$; expand the right side first, because the $\theta^2$ terms combine: $m\theta - m\theta^2 + m^2\theta^2 = m\theta + (m^2 - m)\theta^2$.

---

## Example: a binomial from a sum of squares
:: role=example kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-sec2

A sample of $n = 10$ values from $X \sim B(5, \theta)$ has $\sum x_i^2 = 33$. Find $\hat\theta$.

**Step 1: the sample moment.** $m_2 = 33/10 = 3.3$.

**Step 2: the theoretical moment.** With $m = 5$:

$$E[X^2] = 5\theta(1-\theta) + 25\theta^2 = 5\theta + 20\theta^2.$$

**Step 3: the equation.** $20\hat\theta^2 + 5\hat\theta = 3.3$. Multiply by $10$ to clear the decimal: $200\hat\theta^2 + 50\hat\theta - 33 = 0$.

**Step 4: solve.** The discriminant is $50^2 + 4(200)(33) = 2500 + 26400 = 28900 = 170^2$, so

$$\hat\theta = \frac{-50 \pm 170}{400},$$

which gives $0.3$ or $-0.55$.

**Step 5: choose.** A probability is positive, so $\hat\theta = 0.3$.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-2a
? A sample of $n = 5$ values from $X \sim B(6, \theta)$ has $\sum x_i = 15$. Find $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** The first moment is $E[X] = 6\theta$ and $m_1 = 15/5 = 3$, so $6\hat\theta = 3$ and $\hat\theta = 0.5$.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-2b
? A sample of $n = 4$ values from $X \sim B(2, \theta)$ has $\sum x_i^2 = 6$. Find $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** With $m = 2$, $E[X^2] = 2\theta(1-\theta) + 4\theta^2 = 2\theta + 2\theta^2$, and $m_2 = 6/4 = 1.5$.

**Step:** So $2\hat\theta^2 + 2\hat\theta - 1.5 = 0$, i.e. $4\hat\theta^2 + 4\hat\theta - 3 = 0$, which factors as $(2\hat\theta - 1)(2\hat\theta + 3) = 0$. The positive root is $\hat\theta = 0.5$.

---

## The normal distribution: two unknowns
:: role=tutorial kp=method-of-moments-two-parameter

A normal model $N(\mu, \sigma^2)$ has two unknown parameters, so we need two equations: the first and second moments. They are

$$E[X] = \mu, \qquad E[X^2] = V(X) + (E[X])^2 = \sigma^2 + \mu^2.$$

Equating to $m_1$ and $m_2$ gives $\hat\mu = m_1$ at once. Substituting into the second equation, $\hat\sigma^2 + \hat\mu^2 = m_2$, so

$$\hat\sigma^2 = m_2 - m_1^2.$$

This is the average squared value minus the squared average: the **divide-by-$n$** variance of the sample, not the $n-1$ version $s^2$.

---

## Example: both normal parameters from two sums
:: role=example kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-sec3

A sample of $n = 8$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 48$ and $\sum x_i^2 = 320$. Find $\hat\mu$ and $\hat\sigma^2$.

**Step 1: the sample moments.** $m_1 = 48/8 = 6$ and $m_2 = 320/8 = 40$.

**Step 2: the mean.** $\hat\mu = m_1 = 6$.

**Step 3: the variance.** From $\hat\sigma^2 + \hat\mu^2 = m_2$,

$$\hat\sigma^2 = 40 - 6^2 = 4.$$

**Step 4: check.** The variance came out positive, as it must. If $m_2 - m_1^2$ were negative, we would have made an arithmetic slip, because a variance cannot be negative.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-3a
? A sample of $n = 5$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 15$ and $\sum x_i^2 = 55$.

**Input:** $\hat\mu$:
**Answer:** 3
**Input:** $\hat\sigma^2$:
**Answer:** 2

**Solution:**
**Step:** $m_1 = 15/5 = 3$ so $\hat\mu = 3$. Also $m_2 = 55/5 = 11$.

**Step:** $\hat\sigma^2 = m_2 - \hat\mu^2 = 11 - 9 = 2$.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-3b
? A sample of $n = 10$ values from $N(\mu, \sigma^2)$ has $\sum x_i = 25$ and $\sum x_i^2 = 100$.

**Input:** $\hat\mu$:
**Answer:** 2.5
**Input:** $\hat\sigma^2$:
**Answer:** 3.75

**Solution:**
**Step:** $m_1 = 25/10 = 2.5$, so $\hat\mu = 2.5$, and $m_2 = 100/10 = 10$.

**Step:** $\hat\sigma^2 = 10 - 2.5^2 = 10 - 6.25 = 3.75$.

---

## A uniform with both ends unknown
:: role=tutorial kp=method-of-moments-two-parameter

For $X \sim \text{Uniform}(a, b)$ with **both** ends unknown, the mean and the variance give two equations:

$$\frac{a+b}{2} = m_1, \qquad \frac{(b-a)^2}{12} = m_2 - m_1^2.$$

The second comes from $E[X^2] - (E[X])^2 = V(X)$. The window is centred at $m_1$ and has half-width $\dfrac{b-a}{2} = \sqrt{3\,(m_2 - m_1^2)}$, so

$$\hat a = m_1 - \sqrt{3(m_2 - m_1^2)}, \qquad \hat b = m_1 + \sqrt{3(m_2 - m_1^2)}.$$

---

## Example: both ends of a uniform window
:: role=example kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-sec4

A sample of $n = 5$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 40$ and $\sum x_i^2 = 380$. Find $\hat a$ and $\hat b$.

**Step 1: the sample moments.** $m_1 = 40/5 = 8$ and $m_2 = 380/5 = 76$.

**Step 2: the spread.** $m_2 - m_1^2 = 76 - 64 = 12$, the estimated variance.

**Step 3: the half-width.** $\sqrt{3 \times 12} = \sqrt{36} = 6$.

**Step 4: the ends.** $\hat a = 8 - 6 = 2$ and $\hat b = 8 + 6 = 14$.

**Step 5: check.** The variance of $\text{Uniform}(2, 14)$ is $12^2/12 = 12$. ✓

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-4a
? A sample of $n = 4$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 40$ and $\sum x_i^2 = 412$.

**Input:** $\hat a$:
**Answer:** 7
**Input:** $\hat b$:
**Answer:** 13

**Solution:**
**Step:** $m_1 = 10$ and $m_2 = 103$, so $m_2 - m_1^2 = 3$ and the half-width is $\sqrt{9} = 3$.

**Step:** $\hat a = 10 - 3 = 7$ and $\hat b = 10 + 3 = 13$.

---

:: role=check kp=method-of-moments-two-parameter id=method-of-moments-two-parameter-lesson-check-4b
? A sample of $n = 6$ values from $\text{Uniform}(a, b)$ has $\sum x_i = 18$ and $\sum x_i^2 = 86$.

**Input:** $\hat a$:
**Answer:** -1
**Input:** $\hat b$:
**Answer:** 7

**Solution:**
**Step:** $m_1 = 3$ and $m_2 = 86/6 = 43/3$, so $m_2 - m_1^2 = 43/3 - 9 = 16/3$.

**Step:** The half-width is $\sqrt{3 \times 16/3} = \sqrt{16} = 4$, so $\hat a = 3 - 4 = -1$ and $\hat b = 3 + 4 = 7$.

---

# Lesson: recap
:: id=method-of-moments-two-parameter-recap minutes=4 title="Method of moments: recap"

## Two moments for two parameters
:: role=tutorial kp=method-of-moments-two-parameter

Match as many moments as there are unknowns. Shifted $\text{Uniform}(\theta, \theta+w)$: $E[X] = \theta + w/2$ and $E[X^2] = w^2/12 + (\theta + w/2)^2$. $B(m, \theta)$: $E[X] = m\theta$ and $E[X^2] = m\theta + (m^2 - m)\theta^2$. $N(\mu, \sigma^2)$: $\hat\mu = m_1$ and $\hat\sigma^2 = m_2 - m_1^2$. $\text{Uniform}(a, b)$: $\hat a, \hat b = m_1 \mp \sqrt{3(m_2 - m_1^2)}$. Keep the root that is valid.

Fresh example: $m_1 = 5$ and $m_2 = 29$ for a normal model give $\hat\mu = 5$ and $\hat\sigma^2 = 29 - 25 = 4$.
