---
topic: point-estimates
title: Statistics, Estimators and Point Estimates
order: 380
kps:
  - key: point-estimates
    title: "Statistics, estimators Θ̂ and point estimates θ̂: telling a statistic from a formula that needs an unknown parameter, and computing x̄, s² and p̂ from data"
    prerequisites: [mean-and-variance/sample-mean, sample-variance/variance-sd-range, sample-proportion/sample-proportion]
---

# Lesson: full
:: id=point-estimates-lesson minutes=18 title="Statistics, estimators and point estimates"

## Parameters, samples and statistics
:: role=tutorial kp=point-estimates

A **population parameter** is a fixed number that describes a whole population: the mean $\mu$, the variance $\sigma^2$, the proportion $p$ of items with some property. We almost never know it, because measuring every item is too slow or too costly. So we draw a **random sample** of $n$ items and learn about the parameter from them.

There are two stages, and the notation keeps them apart:

- **Before** the sample is drawn, each observation is uncertain. We write it $X_i$ (capital), a random variable.
- **After** the sample is drawn, we hold actual numbers. We write them $x_i$ (lowercase).

A **statistic** is any quantity computed from the sample $X_1, \dots, X_n$ **alone**. The sample mean $\overline{X}$, the largest observation $\max(X_1, \dots, X_n)$, the sum $\sum X_i^2$ and even a single observation $X_1$ are all statistics. A statistic does not have to use every observation.

The word *alone* is the test. A statistic is something we can compute once the data arrive, so its formula may contain the observations, the sample size and known constants, but **no unknown parameter**. The formula $\sum (X_i - \mu)^2$ is not a statistic when $\mu$ is unknown, because we cannot evaluate it. If $\mu$ is known, the very same formula is a statistic.

Because the $X_i$ are random, every statistic is a random variable too. A new sample gives a new value.

---

## Example: is it a statistic?
:: role=example kp=point-estimates id=point-estimates-sec1

A random sample $X_1, X_2, \dots, X_7$ is drawn from a population whose mean $\mu$ and standard deviation $\sigma$ are both unknown. Which of these are statistics?

I. $\max(X_1, \dots, X_7) - \min(X_1, \dots, X_7)$

II. $X_1^2 + X_3^2 + X_5^2$

III. $\sum_{i=1}^{7} (X_i - \mu)^2$

**Step 1: recall the test.** A statistic is a function of the sample alone. It may use the observations and known numbers, but not an unknown parameter. Here $\mu$ and $\sigma$ are both unknown, so neither may appear.

**Step 2: expression I.** It uses only the observations: the largest and the smallest. Nothing unknown appears, so it is a statistic (it is the sample range).

**Step 3: expression II.** It uses only $X_1$, $X_3$ and $X_5$. Skipping some observations is allowed, so it is a statistic.

**Step 4: expression III.** It contains $\mu$, and $\mu$ is unknown. We could not evaluate it from the data, so it is **not** a statistic.

**Step 5: combine.** Expressions I and II are statistics and III is not, so the answer is **I and II only**.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-1a
? A random sample $X_1, \dots, X_5$ comes from a population with known mean $\mu$ and unknown standard deviation $\sigma$. Which of these are statistics?

I. $\frac{1}{5}\sum_{i=1}^{5} (X_i - \mu)^2$

II. $\dfrac{X_1 + \dots + X_5}{\sigma}$

III. $X_5 - X_1$

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A statistic may use the observations and known numbers, but no unknown parameter. Here $\mu$ is known and $\sigma$ is unknown.

**Step:** I uses only the observations and the known $\mu$, so it is a statistic. II divides by the unknown $\sigma$, so it is not. III uses only observations, so it is a statistic. The answer is I and III only.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-1b
? A random sample $X_1, \dots, X_{10}$ comes from a population with unknown mean $\mu$ and known variance $\sigma^2 = 9$. Which of these are statistics?

I. $\frac{1}{9}\sum_{i=1}^{10} (X_i - \overline{X})^2$

II. $\frac{1}{9}\sum_{i=1}^{10} (X_i - \mu)^2$

III. $\overline{X} + 3$

1. I only
2. III only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The variance $9$ is a known number, so it may appear in a statistic. The mean $\mu$ is unknown, so it may not.

**Step:** I uses $\overline{X}$ (itself a statistic) and the known $9$, so it is a statistic. II contains the unknown $\mu$, so it is not. III is the sample mean plus a constant, so it is a statistic. The answer is I and III only.

---

## Example: computing a statistic from a sample
:: role=example kp=point-estimates id=point-estimates-sec2

Five customers, picked at random, waited $4.5,\ 6.0,\ 3.5,\ 7.0,\ 5.0$ minutes. Compute the value of the statistic $\sum_{i=1}^{n} X_i^2$ for this sample.

**Step 1: separate the two notations.** $X_i$ is the random wait of the $i$th customer before we sample. $x_i$ is the number we actually recorded. To evaluate a statistic on a sample, we replace each $X_i$ by its $x_i$. Here $n = 5$.

**Step 2: write the statistic as a sum.** The statistic is $\sum_{i=1}^{5} x_i^2 = x_1^2 + x_2^2 + x_3^2 + x_4^2 + x_5^2$. It asks for the sum of the *squares*, not the square of the sum.

**Step 3: square each value.**

$$4.5^2 = 20.25,\quad 6.0^2 = 36,\quad 3.5^2 = 12.25,\quad 7.0^2 = 49,\quad 5.0^2 = 25$$

**Step 4: add.** $20.25 + 36 + 12.25 + 49 + 25 = 142.5$. So for this sample the statistic takes the value $142.5$ (in minutes squared). A different sample would give a different value.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-2a
? Six values are sampled from a population: $12,\ 15,\ 9,\ 18,\ 11,\ 14$. Compute the value of the statistic $\max(X_1, \dots, X_n) - \min(X_1, \dots, X_n)$ for this sample.

**Answer:** 9

**Solution:**
**Step:** The statistic is the largest value minus the smallest value, so we scan the data for both: the largest is $18$ and the smallest is $9$.

**Step:** The value of the statistic is $18 - 9 = 9$.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-2b
? A random sample gives $x_1 = 3,\ x_2 = 5,\ x_3 = 8,\ x_4 = 2$. Compute the value of $\sum_{i=1}^{4} X_i^2$ for this sample.

**Answer:** 102

**Solution:**
**Step:** Replace each $X_i$ by $x_i$ and square before adding: $3^2 + 5^2 + 8^2 + 2^2 = 9 + 25 + 64 + 4$.

**Step:** The sum is $102$. (Adding first would give $18^2 = 324$, which is the square of the sum, a different statistic.)

---

## Estimators and estimates
:: role=tutorial kp=point-estimates

We use statistics to guess parameters. A statistic used to guess a parameter $\theta$ is an **estimator**, written $\widehat{\Theta}$ (capital). Because it is built from random data, $\widehat{\Theta}$ is a random variable with its own mean, variance and distribution.

Once we plug in one observed sample, the result is a single number, the **point estimate**, written $\hat{\theta}$ (lowercase). The estimator is the rule; the estimate is what the rule returns for this sample.

The three standard pairs are:

| Parameter | Estimator (random) | Estimate (number) |
|---|---|---|
| mean $\mu$ | $\overline{X} = \dfrac{1}{n}\sum X_i$ | $\hat\mu = \bar x$ |
| variance $\sigma^2$ | $S^2 = \dfrac{1}{n-1}\sum (X_i - \overline{X})^2$ | $\hat\sigma^2 = s^2$ |
| proportion $p$ | $\widehat{P} = \dfrac{X}{n}$ | $\hat p = \dfrac{x}{n}$ |

In the last row, $X$ is the **count** of items with the property in a sample of size $n$. The sample variance divides by $n-1$ and not $n$; a later lesson explains why.

The parameter is a fixed number. The estimate changes from sample to sample, and so does its error.

---

## Example: estimates from a sample
:: role=example kp=point-estimates id=point-estimates-sec3

Six response times (ms) are recorded from a server: $46,\ 52,\ 41,\ 49,\ 44,\ 50$. Find the point estimates of the mean and the variance.

**Step 1: choose the estimators.** The mean $\mu$ is estimated by $\overline{X}$, and the variance $\sigma^2$ by

$$S^2 = \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X})^2.$$

The estimates are the values of these two rules on our data: $\bar x$ and $s^2$. Here $n = 6$.

**Step 2: the mean.** The data add to $46 + 52 + 41 + 49 + 44 + 50 = 282$, so $\hat\mu = \bar x = 282/6 = 47$ ms.

**Step 3: the deviations.** Subtract $47$ from each value: $-1,\ 5,\ -6,\ 2,\ -3,\ 3$. They add to $0$, which confirms the mean.

**Step 4: the sum of squares.** $1 + 25 + 36 + 4 + 9 + 9 = 84$.

**Step 5: divide by $n-1$.** $\hat\sigma^2 = s^2 = 84/5 = 16.8\ \text{ms}^2$.

**Step 6: interpret.** The numbers $47$ and $16.8$ are *one realisation* of the random variables $\overline{X}$ and $S^2$. Another sample of six requests would give different numbers.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-3a
? Five battery lifetimes (hours) are measured: $40,\ 44,\ 38,\ 42,\ 41$. Find the point estimate $\bar x$ of the population mean.

**Answer:** 41

**Solution:**
**Step:** The estimator of $\mu$ is the sample mean, and the estimate is its value on the data: $\bar x = \frac{1}{n}\sum x_i$ with $n = 5$.

**Step:** The data add to $40 + 44 + 38 + 42 + 41 = 205$, so $\bar x = 205/5 = 41$ hours.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-3b
? A sample gives $\bar x = 41$ and $s^2 = 5$. Which statement describes these two numbers correctly?

1. They are realised values of the random variables $\overline{X}$ and $S^2$
2. They are the population mean and the population variance
3. They are random variables that change before the sample is drawn
4. They are the values of the parameters $\mu$ and $\sigma^2$
5. They are the estimators $\overline{X}$ and $S^2$

**Correct:** 1

**Solution:**
**Step:** $\bar x$ and $s^2$ are numbers computed from one particular sample, so they are point estimates: the values that the estimators $\overline{X}$ and $S^2$ took on this sample.

**Step:** The population mean and variance are the fixed parameters, not computed from a sample. The estimators are the random variables (the rules), and $\bar x$ and $s^2$ are their realised values. So only the first statement is correct.

---

## Parameter or estimate?
:: role=tutorial kp=point-estimates

A tiny example shows the difference between the two. Suppose a population has only $N = 4$ items, with values $2, 4, 6, 8$. Because we can see all of them, we find the parameter exactly:

$$\mu = \frac{2 + 4 + 6 + 8}{4} = 5.$$

Now take a sample of $2$ items, say $4$ and $8$. Its mean is $\bar x = 6$. This is an estimate of $\mu$, and it is off by $\bar x - \mu = 1$. A second sample, say $2$ and $6$, gives $\bar x = 4$, off by $-1$. The parameter stayed at $5$; only the estimates moved.

For a proportion, let $X$ be the number of sample items that have the property. Then $\widehat{P} = X/n$ is the estimator, and after observing $X = x$ the estimate is $\hat p = x/n$.

---

## Example: estimating a proportion
:: role=example kp=point-estimates id=point-estimates-sec4

An inspector checks $n = 80$ sensors from a delivery and finds $x = 6$ that fail. Estimate the proportion $p$ of failing sensors in the whole delivery, and say which estimator and which parameter are involved.

**Step 1: name the pair.** We want the proportion $p$ of items with a property, so the estimator is $\widehat{P} = X/n$, where $X$ is the number of failing sensors in the sample.

**Step 2: substitute.** The observed count is $x = 6$ and $n = 80$, so

$$\hat p = \frac{x}{n} = \frac{6}{80} = 0.075.$$

**Step 3: interpret.** About $7.5\%$ of the delivery is estimated to fail. This is one estimate, the value of $\widehat{P}$ on this sample.

**Step 4: what would change.** A second sample of $80$ with $4$ failures would give $\hat p = 0.05$. The true $p$ did not move; the estimate did.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-4a
? In a sample of $n = 200$ bolts, $x = 14$ are out of tolerance. Find the point estimate $\hat p$ of the proportion out of tolerance in the whole production.

**Answer:** 0.07

**Solution:**
**Step:** The estimator of a proportion is $\widehat{P} = X/n$, so the estimate is $\hat p = x/n$.

**Step:** $\hat p = 14/200 = 0.07$.

---

:: role=check kp=point-estimates id=point-estimates-lesson-check-4b
? A population has $N = 5$ items with values $1,\ 3,\ 5,\ 7,\ 9$. A sample of two items has mean $\bar x = 4$. What is $\bar x - \mu$?

**Answer:** -1

**Solution:**
**Step:** We see the whole population, so $\mu$ is a parameter we can compute: $\mu = (1 + 3 + 5 + 7 + 9)/5 = 25/5 = 5$.

**Step:** The estimate is $\bar x = 4$, so the error is $\bar x - \mu = 4 - 5 = -1$. The sample mean is $1$ below the parameter.

---

# Lesson: recap
:: id=point-estimates-recap minutes=4 title="Recap: statistics and estimates"

## Statistics, estimators, estimates
:: role=tutorial kp=point-estimates

- A **parameter** ($\mu$, $\sigma^2$, $p$) is a fixed unknown number about the population.
- A **statistic** is a function of the sample alone. It may use observations and known numbers, **never an unknown parameter**. It need not use every observation. A formula with $\mu$ is a statistic only if $\mu$ is known.
- An **estimator** $\widehat{\Theta}$ is a statistic used to guess $\theta$. It is a random variable. A **point estimate** $\hat\theta$ is its value on one sample.
- Standard pairs: $\overline{X} \to \mu$, $S^2 \to \sigma^2$ (divide by $n-1$), $\widehat{P} = X/n \to p$.

For example, $x = 9$ defects in $n = 120$ boards gives $\hat p = 9/120 = 0.075$. And $\sum (X_i - \mu)^2$ with $\mu$ unknown is not a statistic, but $\sum (X_i - \overline{X})^2$ is.
