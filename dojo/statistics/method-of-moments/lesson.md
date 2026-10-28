---
topic: method-of-moments
title: The Method of Moments
order: 410
kps:
  - key: method-of-moments
    title: "Method of moments for one parameter: equate a sample moment to E[X^k] and solve (Bernoulli, Poisson, geometric, exponential, Uniform(0, θ))"
    prerequisites: [point-estimates, bernoulli-mean-variance/bernoulli-mean-variance, poisson-mean-variance/poisson-mean-variance, geometric-mean-variance/geometric-mean-variance, exponential-mean-variance/exponential-mean-variance]
---

# Lesson: full
:: id=method-of-moments-lesson minutes=22 title="The method of moments"

## Matching the sample to the model
:: role=tutorial kp=method-of-moments

A distribution's unknown parameter shows up in its **moments**. The $k$th **theoretical moment** of $X$ is $\mu_k = E[X^k]$: $\mu_1$ is the mean, and $\mu_2 = E[X^2]$ is the average squared value. From a sample $x_1, \dots, x_n$ we can compute the $k$th **sample moment**

$$m_k = \frac{1}{n}\sum_{i=1}^{n} x_i^k.$$

So $m_1$ is the sample mean $\bar x$, and $m_2$ is the average of the squares. The **method of moments** says: set the sample moment equal to the theoretical moment, with $\hat\theta$ in place of $\theta$, and solve:

$$E[X^k]\Big|_{\theta = \hat\theta} = m_k.$$

With one unknown parameter we need one equation, so we use the **lowest moment that contains $\theta$**. The theoretical second moment is not always listed, but it follows from the variance:

$$E[X^2] = V(X) + \big(E[X]\big)^2.$$

---

## Example: a Bernoulli parameter from a sum of squares
:: role=example kp=method-of-moments id=method-of-moments-sec1

A sample of $n = 20$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i^2 = 13$. Find the method of moments estimate $\hat\theta$.

**Step 1: the sample moment.** We are given the sum of squares, so we use the second moment: $m_2 = \dfrac{13}{20} = 0.65$.

**Step 2: the theoretical moment.** For a Bernoulli variable $E[X] = \theta$ and $V(X) = \theta(1-\theta)$. Then

$$E[X^2] = \theta(1-\theta) + \theta^2 = \theta - \theta^2 + \theta^2 = \theta.$$

This makes sense: $X$ is $0$ or $1$, so $X^2 = X$ and the two moments agree.

**Step 3: equate and solve.** $\hat\theta = m_2 = 0.65$.

**Step 4: interpret.** About $65\%$ of the trials were successes, which is the natural guess for the success probability.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-1a
? A sample of $n = 10$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i^2 = 4$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.4

**Solution:**
**Step:** For a Bernoulli variable $X^2 = X$, so $E[X^2] = \theta$. Equating this to $m_2 = 4/10 = 0.4$ gives $\hat\theta = 0.4$.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-1b
? A sample of $n = 40$ independent $\text{Bernoulli}(\theta)$ values has $\sum x_i = 34$. Find the method of moments estimate $\hat\theta$.

**Answer:** 0.85

**Solution:**
**Step:** Here the first moment is available: $m_1 = 34/40 = 0.85$, and $E[X] = \theta$ for a Bernoulli variable.

**Step:** Equating them gives $\hat\theta = 0.85$.

---

## When the second moment is needed: the Poisson rate
:: role=tutorial kp=method-of-moments

For a Poisson variable with rate $\theta$ the mean and the variance are both $\theta$. The first moment is $E[X] = \theta$, so a given $\sum x_i$ leads at once to $\hat\theta = \bar x$.

If we are given $\sum x_i^2$ instead, we need the second moment:

$$E[X^2] = V(X) + \big(E[X]\big)^2 = \theta + \theta^2.$$

Equating to $m_2$ gives the quadratic $\hat\theta^2 + \hat\theta = m_2$. It has one positive root, and we discard the negative one because a rate must be positive.

---

## Example: a Poisson rate from a sum of squares
:: role=example kp=method-of-moments id=method-of-moments-sec2

A sample of $n = 4$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 288$. Find $\hat\theta$.

**Step 1: the sample moment.** $m_2 = \dfrac{288}{4} = 72$.

**Step 2: the theoretical moment.** $E[X^2] = \theta + \theta^2$, as derived above.

**Step 3: the equation.** Set $\hat\theta + \hat\theta^2 = 72$, which rearranges to

$$\hat\theta^2 + \hat\theta - 72 = 0.$$

**Step 4: solve.** Two numbers that multiply to $-72$ and add to $1$ are $9$ and $-8$, so $(\hat\theta + 9)(\hat\theta - 8) = 0$ and $\hat\theta = 8$ or $\hat\theta = -9$.

**Step 5: choose.** A Poisson rate is positive, so $\hat\theta = 8$.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-2a
? A sample of $n = 3$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 168$. Find $\hat\theta$.

**Answer:** 7

**Solution:**
**Step:** The sample moment is $m_2 = 168/3 = 56$. Setting $\hat\theta^2 + \hat\theta = 56$ gives $\hat\theta^2 + \hat\theta - 56 = 0$.

**Step:** Factor as $(\hat\theta + 8)(\hat\theta - 7) = 0$, and keep the positive root $\hat\theta = 7$.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-2b
? A sample of $n = 4$ independent $\text{Poisson}(\theta)$ counts has $\sum x_i^2 = 360$. Find $\hat\theta$.

**Answer:** 9

**Solution:**
**Step:** The sample moment is $m_2 = 360/4 = 90$, so $\hat\theta^2 + \hat\theta = 90$, i.e. $\hat\theta^2 + \hat\theta - 90 = 0$.

**Step:** Factor as $(\hat\theta + 10)(\hat\theta - 9) = 0$, and keep the positive root $\hat\theta = 9$.

---

## The geometric distribution
:: role=tutorial kp=method-of-moments

Let $X \sim \text{Geom}(\theta)$ count the trials up to and including the first success. Then $E[X] = 1/\theta$ and $V(X) = (1-\theta)/\theta^2$.

With a given $\sum x_i$, the first moment gives $1/\hat\theta = \bar x$, so $\hat\theta = 1/\bar x$.

With a given $\sum x_i^2$ we need

$$E[X^2] = \frac{1-\theta}{\theta^2} + \frac{1}{\theta^2} = \frac{2-\theta}{\theta^2}.$$

Setting $\dfrac{2 - \hat\theta}{\hat\theta^2} = m_2$ and multiplying by $\hat\theta^2$ gives $m_2\hat\theta^2 + \hat\theta - 2 = 0$, a quadratic with one root in $(0, 1]$.

---

## Example: a geometric parameter from a sum of squares
:: role=example kp=method-of-moments id=method-of-moments-sec3

A sample of $n = 6$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 60$. Find $\hat\theta$.

**Step 1: the sample moment.** $m_2 = 60/6 = 10$.

**Step 2: the equation.** $\dfrac{2 - \hat\theta}{\hat\theta^2} = 10$. Multiply by $\hat\theta^2$: $2 - \hat\theta = 10\hat\theta^2$, so

$$10\hat\theta^2 + \hat\theta - 2 = 0.$$

**Step 3: solve with the quadratic formula.**

$$\hat\theta = \frac{-1 \pm \sqrt{1 + 80}}{20} = \frac{-1 \pm 9}{20},$$

which gives $0.4$ and $-0.5$.

**Step 4: choose.** A probability must be positive, so $\hat\theta = 0.4$. Check: $(2 - 0.4)/0.16 = 10$. ✓

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-3a
? A sample of $n = 16$ independent $\text{Geom}(\theta)$ values has $\sum x_i = 24$. Find $\hat\theta$ to three decimal places.

**Answer:** 0.667
**Tolerance:** 0.001

**Solution:**
**Step:** With a sum of values we use the first moment: $m_1 = 24/16 = 1.5$ and $E[X] = 1/\theta$.

**Step:** $1/\hat\theta = 1.5$ gives $\hat\theta = 2/3 \approx 0.667$.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-3b
? A sample of $n = 4$ independent $\text{Geom}(\theta)$ values has $\sum x_i^2 = 24$. Find $\hat\theta$.

**Answer:** 0.5

**Solution:**
**Step:** The second sample moment is $m_2 = 24/4 = 6$, so $(2 - \hat\theta)/\hat\theta^2 = 6$, i.e. $6\hat\theta^2 + \hat\theta - 2 = 0$.

**Step:** The quadratic formula gives $\hat\theta = \dfrac{-1 \pm \sqrt{1 + 48}}{12} = \dfrac{-1 \pm 7}{12}$, so $\hat\theta = 0.5$ or $-\tfrac23$. Keep the positive root, $\hat\theta = 0.5$.

---

## The exponential distribution
:: role=tutorial kp=method-of-moments

For $X \sim \text{Exp}(\theta)$ with rate $\theta$, $E[X] = 1/\theta$ and $V(X) = 1/\theta^2$. The first moment gives $1/\hat\theta = \bar x$, so $\hat\theta = 1/\bar x$.

The second moment is $E[X^2] = V(X) + (E[X])^2 = \dfrac{1}{\theta^2} + \dfrac{1}{\theta^2} = \dfrac{2}{\theta^2}$. Equating it to $m_2$ gives $\hat\theta^2 = 2/m_2$, and a rate is positive, so $\hat\theta = \sqrt{2/m_2}$.

---

## Example: an exponential rate from a sum of squares
:: role=example kp=method-of-moments id=method-of-moments-sec4

A sample of $n = 8$ independent $\text{Exp}(\theta)$ values has $\sum x_i^2 = 1$. Find $\hat\theta$.

**Step 1: the sample moment.** $m_2 = 1/8 = 0.125$.

**Step 2: the theoretical moment.** $E[X^2] = 2/\theta^2$.

**Step 3: the equation.** $\dfrac{2}{\hat\theta^2} = 0.125$.

**Step 4: solve.** $\hat\theta^2 = 2/0.125 = 16$, so $\hat\theta = 4$ (the positive root, since $\theta > 0$).

**Step 5: interpret.** A rate of $4$ means a mean of $1/4$, and the typical square $E[X^2] = 2/16 = 0.125$ agrees with the data.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-4a
? A sample of $n = 4$ independent $\text{Exp}(\theta)$ values has $\sum x_i = 1.6$. Find $\hat\theta$.

**Answer:** 2.5

**Solution:**
**Step:** $m_1 = 1.6/4 = 0.4$ and $E[X] = 1/\theta$, so $1/\hat\theta = 0.4$ and $\hat\theta = 1/0.4 = 2.5$.

---

:: role=check kp=method-of-moments id=method-of-moments-lesson-check-4b
? A sample of $n = 25$ independent $\text{Exp}(\theta)$ values has $\sum x_i^2 = 2$. Find $\hat\theta$.

**Answer:** 5

**Solution:**
**Step:** $m_2 = 2/25 = 0.08$, and $E[X^2] = 2/\theta^2$ gives $2/\hat\theta^2 = 0.08$.

**Step:** $\hat\theta^2 = 2/0.08 = 25$, so $\hat\theta = 5$.

---

# Lesson: recap
:: id=method-of-moments-recap minutes=4 title="The method of moments: recap"

## The method in four moves
:: role=tutorial kp=method-of-moments

Compute the sample moment $m_k = \frac1n\sum x_i^k$ for the moment you are given, write the theoretical $E[X^k]$ in terms of $\theta$ (using $E[X^2] = V + (E[X])^2$ when needed), set them equal, and solve, keeping the root that makes $\theta$ valid.

Bernoulli: $E[X] = E[X^2] = \theta$. Poisson: $E[X] = \theta$, $E[X^2] = \theta + \theta^2$. Geometric: $E[X] = 1/\theta$, $E[X^2] = (2-\theta)/\theta^2$. Exponential: $E[X] = 1/\theta$, $E[X^2] = 2/\theta^2$. Uniform$(0, \theta)$: $E[X] = \theta/2$, so $\hat\theta = 2\bar x$.

Fresh example: $\text{Exp}(\theta)$ with $n = 5$ and $\sum x_i = 4$ has $\bar x = 0.8$, so $\hat\theta = 1/0.8 = 1.25$.
