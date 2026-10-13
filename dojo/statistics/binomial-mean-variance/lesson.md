---
topic: binomial-mean-variance
title: Mean and Variance of the Binomial Distribution
order: 206
kps:
  - key: binomial-mean-variance
    title: Mean, variance and standard deviation of a binomial variable
    prerequisites: [binomial/binomial-pmf, bernoulli-mean-variance/bernoulli-mean-variance]
---

# Lesson: full
:: id=binomial-mean-variance-lesson minutes=16 title="Mean and Variance of the Binomial Distribution"

## The mean and variance of a binomial variable
:: role=tutorial kp=binomial-mean-variance

A binomial variable is the sum of $n$ independent Bernoulli variables, each with mean $p$ and variance $p(1-p)$. Means add, and the variances of independent variables add, so for $X \sim B(n, p)$:

$$E[X] = np, \qquad \text{Var}[X] = np(1-p), \qquad \text{SD}[X] = \sqrt{np(1-p)}.$$

The mean has an easy reading: in $n$ trials, a fraction $p$ of them succeed on average.

---

## Example: the mean number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec1

A biased coin lands heads with probability $0.35$. It is tossed $9$ times. What is the mean number of heads?

**Step 1: model it.** Let $X$ be the number of heads. There are $n = 9$ independent tosses with $p = 0.35$, so $X \sim B(9, 0.35)$.

**Step 2: use the mean formula.** For a binomial variable $E[X] = np$.

**Step 3: compute.** $E[X] = 9 \times 0.35 = 3.15$.

**Step 4: interpret.** We cannot see $3.15$ heads in one run. It is the average over many runs of nine tosses.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-3
? Each of $20$ transmissions fails independently with probability $0.15$. What is the mean number of failures?

**Answer:** 3

**Solution:**
**Step:** Let $X$ be the number of failures, $X \sim B(20, 0.15)$. Recall that for a binomial variable $E[X] = np$.
**Step:** $E[X] = 20 \times 0.15 = 3$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-3b
? A fair die is rolled $12$ times. What is the mean number of rolls that show $5$ or $6$?

**Answer:** 4

**Solution:**
**Step:** Let $X$ count the rolls showing $5$ or $6$. Each roll succeeds with $p = \dfrac26 = \dfrac13$, so $X \sim B\left(12, \tfrac13\right)$. Recall $E[X] = np$.
**Step:** $E[X] = 12 \times \dfrac13 = 4$.

---

## Example: the variance of the number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec2

A batch of $15$ boards is tested and each fails independently with probability $0.2$. What is the variance of the number of failed boards?

**Step 1: model it.** Let $X$ be the number of failures, $X \sim B(15, 0.2)$.

**Step 2: use the variance formula.** For a binomial variable $\text{Var}[X] = np(1-p)$.

**Step 3: compute.**

$$\text{Var}[X] = 15 \times 0.2 \times 0.8 = 2.4.$$

**Step 4: link to the mean.** The mean is $np = 3$, and the variance $2.4$ is smaller. It is always $np$ times the factor $(1-p)$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-4
? A fair coin is tossed $40$ times. Find the variance of the number of heads.

**Answer:** 10

**Solution:**
**Step:** Recall that for $X \sim B(n, p)$, $\text{Var}[X] = np(1-p)$. Here $n = 40$ and $p = 0.5$, so $\text{Var}[X] = 40 \times 0.5 \times 0.5 = 10$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-4b
? A fair die is rolled $18$ times. Find the variance of the number of rolls that show $1$ or $2$.

**Answer:** 4

**Solution:**
**Step:** The success probability is $p = \dfrac26 = \dfrac13$, so $X \sim B\left(18, \tfrac13\right)$. Recall $\text{Var}[X] = np(1-p)$.
**Step:** $\text{Var}[X] = 18 \times \dfrac13 \times \dfrac23 = 4$.

---

## Example: the standard deviation of the number of successes
:: role=example kp=binomial-mean-variance id=binomial-mean-variance-sec3

A fair die is rolled $10$ times. Find the standard deviation of the number of rolls showing an even number, to $3$ decimal places.

**Step 1: model it.** Three of the six faces are even, so $p = 0.5$ and $X \sim B(10, 0.5)$.

**Step 2: recall the formula.** The standard deviation is the square root of the variance: $\text{SD}[X] = \sqrt{np(1-p)}$.

**Step 3: compute the variance.** $np(1-p) = 10 \times 0.5 \times 0.5 = 2.5$.

**Step 4: take the square root.** $\text{SD}[X] = \sqrt{2.5} \approx 1.581$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-5
? A line produces cracked tiles with probability $0.2$. In a box of $25$ tiles, find the standard deviation of the number of cracked tiles.

**Answer:** 2

**Solution:**
**Step:** Let $X$ be the number of cracked tiles, $X \sim B(25, 0.2)$. Recall $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** The variance is $25 \times 0.2 \times 0.8 = 4$, so $\text{SD}[X] = \sqrt{4} = 2$.

---

:: role=check kp=binomial-mean-variance id=binomial-mean-variance-lesson-check-5b
? A fair die is rolled $12$ times. Find the standard deviation of the number of rolls that show a multiple of $3$, to $3$ decimal places.

**Answer:** 1.633
**Tolerance:** 0.0005

**Solution:**
**Step:** The multiples of $3$ are $3$ and $6$, so $p = \dfrac13$ and $X \sim B\left(12, \tfrac13\right)$. Recall $\text{SD}[X] = \sqrt{np(1-p)}$.
**Step:** The variance is $12 \times \dfrac13 \times \dfrac23 = \dfrac83$, so $\text{SD}[X] = \sqrt{\tfrac83} \approx 1.633$.

---

# Lesson: recap
:: id=binomial-mean-variance-recap minutes=3 title="Mean and variance of the binomial distribution: recap"

## Mean and variance of $B(n, p)$
:: role=tutorial kp=binomial-mean-variance

A binomial variable is a sum of $n$ independent Bernoulli variables, so for $X \sim B(n, p)$:

$$E[X] = np, \qquad \text{Var}[X] = np(1-p), \qquad \text{SD}[X] = \sqrt{np(1-p)}.$$

Read $n$ and $p$ from the story first; $p$ may need working out (a die showing "$5$ or $6$" has $p = \tfrac13$). The variance is always the mean times $(1 - p)$, so it is smaller than the mean.

---

## Example: mean and standard deviation
:: role=example kp=binomial-mean-variance

$X \sim B(16, 0.5)$. Then $E[X] = 16 \times 0.5 = 8$ and $\text{SD}[X] = \sqrt{16 \times 0.5 \times 0.5} = 2$.
