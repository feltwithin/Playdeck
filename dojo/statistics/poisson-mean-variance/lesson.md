---
topic: poisson-mean-variance
title: Mean and Variance of the Poisson Distribution
order: 233
kps:
  - key: poisson-mean-variance
    title: Mean and variance of a Poisson variable
    prerequisites: [poisson-modeling/poisson-modeling, variance-of-rv/variance-of-rv]
---

# Lesson: full
:: id=poisson-mean-variance-lesson minutes=20 title="Mean and Variance of the Poisson Distribution"

## The mean and variance are both $\lambda$
:: role=tutorial kp=poisson-mean-variance

Remember that $\lambda$ is the average number of events per interval. That is exactly the mean of the distribution. What is less obvious is that the **variance** has the same value. For $X \sim \text{Po}(\lambda)$,

$$E[X] = \lambda, \qquad \text{Var}[X] = \lambda, \qquad \text{SD}[X] = \sqrt{\lambda}.$$

So for $X \sim \text{Po}(5)$ the mean and the variance are both $5$, and the standard deviation is $\sqrt{5} \approx 2.236$. Nothing else needs computing: a Poisson distribution has **one** parameter, and it controls both the centre and the spread.

The mean of a count over a longer or shorter interval scales with the length, exactly as $\lambda$ does. If a week has average count $30$, then $52$ weeks have average count $30 \times 52$.

---

## Example: the mean count over a longer period
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec1

A web server logs failed logins as a Poisson count with $\lambda = 18$ per day. On average, how many failed logins occur in $30$ days?

**Step 1: recall.** For $X \sim \text{Po}(\lambda)$, the mean is $E[X] = \lambda$. So $\lambda$ is the average per interval.

**Step 2: read the daily mean.** With $X \sim \text{Po}(18)$ for one day, $E[X] = 18$ failed logins per day.

**Step 3: scale up.** Averages add over days, so $30$ days give $30 \times 18 = 540$ failed logins on average.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-1
? Let $X \sim \text{Po}(2.5)$. Find $E[X]$.

**Answer:** 2.5

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the mean is $E[X] = \lambda$.
**Step:** Here $\lambda = 2.5$, so $E[X] = 2.5$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-1b
? An emergency room receives patients as a Poisson count with $\lambda = 12$ per hour. On average, how many patients arrive during an $8$-hour shift?

**Answer:** 96

**Solution:**
**Step:** Recall that for a Poisson count $E[X] = \lambda$, so the average per hour is $12$.
**Step:** Averages add over hours, so an $8$-hour shift averages $8 \times 12 = 96$ patients.

---

## Example: variance and standard deviation
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec2

Let $X \sim \text{Po}\!\left(\dfrac{25}{4}\right)$. Find $\text{SD}[X]$.

**Step 1: recall.** For $X \sim \text{Po}(\lambda)$ the variance equals the mean, $\text{Var}[X] = \lambda$, and the standard deviation is its square root, $\text{SD}[X] = \sqrt{\text{Var}[X]}$.

**Step 2: variance.** Here $\lambda = \dfrac{25}{4}$, so $\text{Var}[X] = \dfrac{25}{4}$.

**Step 3: square root.** $\text{SD}[X] = \sqrt{\dfrac{25}{4}} = \dfrac{5}{2}$.

**Step 4: warn.** The SD is $\sqrt{\lambda}$, not $\lambda$. Mixing them up is the usual slip.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-2
? Let $X \sim \text{Po}\!\left(\dfrac{49}{9}\right)$. Find $\text{SD}[X]$. Give an exact fraction.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** For $X \sim \text{Po}(\lambda)$, $\text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$.
**Step:** With $\lambda = \dfrac{49}{9}$ we get $\text{SD}[X] = \sqrt{\dfrac{49}{9}} = \dfrac{7}{3}$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-2b
? The number of emails arriving per hour is modelled as $\text{Po}(15)$. What is the variance of the number arriving in one hour?

**Answer:** 15

**Solution:**
**Step:** For a Poisson count the variance equals the parameter: $\text{Var}[X] = \lambda$.
**Step:** Here $\lambda = 15$, so the variance is $15$. It is not $\sqrt{15}$, which would be the standard deviation.

---

## Why the mean equals $\lambda$
:: role=tutorial kp=poisson-mean-variance

The definition of the mean is $E[X] = \sum x \cdot f(x)$. The $x = 0$ term vanishes, and for $x \ge 1$ the factor $x$ cancels one factor of $x!$:

$$E[X] = \sum_{x=1}^{\infty} x\, \frac{\lambda^x e^{-\lambda}}{x!} = \sum_{x=1}^{\infty} \frac{\lambda^x e^{-\lambda}}{(x-1)!} = \lambda e^{-\lambda} \sum_{x=1}^{\infty} \frac{\lambda^{x-1}}{(x-1)!}.$$

The last sum is $1 + \lambda + \frac{\lambda^2}{2!} + \cdots = e^{\lambda}$, so $E[X] = \lambda e^{-\lambda} e^{\lambda} = \lambda$.

The same idea, applied to $E[X^2]$, gives $E[X^2] = \lambda^2 + \lambda$. Then $\text{Var}[X] = E[X^2] - (E[X])^2 = \lambda$, which is why the variance equals the mean. Knowing either one gives $\lambda$, which in turn gives every probability.

---

## Example: working back to the rate
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec3

The number of weekly breakdowns of a machine is Poisson with variance $2.5$. Find the probability of exactly $1$ breakdown next week, to $4$ decimal places.

**Step 1: recall.** For a Poisson variable, $\text{Var}[X] = \lambda$, and the PMF is $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.

**Step 2: find $\lambda$.** The variance is $2.5$, so $\lambda = 2.5$ and $X \sim \text{Po}(2.5)$.

**Step 3: use the PMF.** $P(X = 1) = \dfrac{2.5^1 e^{-2.5}}{1!} = 2.5\, e^{-2.5}$.

**Step 4: evaluate.** With $e^{-2.5} \approx 0.082085$ this is $2.5 \times 0.082085 \approx 0.2052$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-3
? A Poisson count has standard deviation $2$. Find the probability that it equals $2$, to $4$ decimal places.

**Answer:** 0.1465
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\lambda}$. An SD of $2$ gives $\sqrt{\lambda} = 2$, so $\lambda = 4$ and $X \sim \text{Po}(4)$.
**Step:** Then $P(X = 2) = \dfrac{4^2 e^{-4}}{2!} = 8\, e^{-4} \approx 8 \times 0.018316 \approx 0.1465$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-3b
? A Poisson count has variance $6$. Find the probability that it equals $3$, to $4$ decimal places.

**Answer:** 0.0892
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = \lambda$. A variance of $6$ gives $\lambda = 6$, so $X \sim \text{Po}(6)$.
**Step:** Then $P(X = 3) = \dfrac{6^3 e^{-6}}{3!} = 36\, e^{-6} \approx 36 \times 0.0024788 \approx 0.0892$.

---

# Lesson: recap
:: id=poisson-mean-variance-recap minutes=3 title="Mean and variance of the Poisson distribution: recap"

## Mean and variance
:: role=tutorial kp=poisson-mean-variance

$E[X] = \text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$. Means scale with the length of the interval. Either the mean or the variance tells you $\lambda$.

Example: if a count has variance $9$ then $\lambda = 9$, the mean is $9$ and $\text{SD}[X] = 3$.
