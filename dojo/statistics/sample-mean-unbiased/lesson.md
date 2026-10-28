---
topic: sample-mean-unbiased
title: The Sample Mean as an Unbiased Estimator
order: 381
kps:
  - key: sample-mean-unbiased
    title: "The sample mean x̄ as the estimate of μ, and E[X̄] = μ: why the sample mean is an unbiased estimator"
    prerequisites: [point-estimates, expectation-of-sums/expectation-of-sums]
---

# Lesson: full
:: id=sample-mean-unbiased-lesson minutes=18 title="The sample mean as an unbiased estimator"

## Random samples and the sample mean
:: role=tutorial kp=sample-mean-unbiased

We want the population mean $\mu$, but we can only measure a sample. A **random sample of size $n$** is a list of random variables $X_1, X_2, \dots, X_n$ with three properties:

- they are **independent**,
- they all have the **same distribution** as the population,
- so each one has mean $E[X_i] = \mu$ and variance $\mathrm{Var}[X_i] = \sigma^2$.

Remember the two notations. $X_i$ (capital) is the $i$th observation *before* sampling, a random variable. $x_i$ (lowercase) is the number we actually record.

The natural estimator of $\mu$ is the **sample mean**

$$\overline{X} = \frac{1}{n}\sum_{i=1}^{n} X_i.$$

For one observed sample, the **estimate** is the same formula on the recorded numbers:

$$\hat\mu = \bar x = \frac{1}{n}\sum_{i=1}^{n} x_i.$$

A different sample gives a different $\bar x$, but the target $\mu$ never changes.

---

## Example: estimating the mean from a sample
:: role=example kp=sample-mean-unbiased id=sample-mean-unbiased-sec1

Six commuters, chosen at random, report these journey times in minutes: $22,\ 31,\ 18,\ 27,\ 35,\ 29$. Estimate the population mean journey time.

**Step 1: choose the estimator.** The mean $\mu$ is estimated by the sample mean $\overline{X} = \frac{1}{n}\sum X_i$. The estimate is its value on our data, $\hat\mu = \bar x = \frac{1}{n}\sum x_i$, with $n = 6$.

**Step 2: add the observations.** $22 + 31 = 53$, then $53 + 18 = 71$, then $71 + 27 = 98$, then $98 + 35 = 133$, then $133 + 29 = 162$.

**Step 3: divide by $n$.** $\hat\mu = 162/6 = 27$.

**Step 4: interpret.** We estimate that the average journey in the population takes $27$ minutes. A different group of six commuters would give a different estimate.

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-1a
? A random sample from a population gives the values $12,\ 7,\ 15,\ 9,\ 12$. Compute an estimate of the population mean.

**Answer:** 11

**Solution:**
**Step:** The estimate of $\mu$ is the sample mean $\bar x = \frac{1}{n}\sum x_i$, with $n = 5$ here.

**Step:** The values add to $12 + 7 + 15 + 9 + 12 = 55$, so $\hat\mu = 55/5 = 11$.

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-1b
? A random sample gives the values $-4,\ 6,\ 1,\ -2,\ 9,\ 2$. Compute an estimate of the population mean.

**Answer:** 2

**Solution:**
**Step:** Use $\bar x = \frac{1}{n}\sum x_i$ with $n = 6$. Keep the signs: negative values pull the total down.

**Step:** The total is $-4 + 6 + 1 - 2 + 9 + 2 = 12$, so $\hat\mu = 12/6 = 2$.

---

## Unbiased estimators
:: role=tutorial kp=sample-mean-unbiased

An estimator is not a single guess, it is a rule, and a rule can be judged by what it does *on average over all possible samples*. An estimator $\widehat{\Theta}$ of a parameter $\theta$ is **unbiased** if

$$E[\widehat{\Theta}] = \theta.$$

Some samples overshoot and some undershoot, but the overshoots and undershoots balance out around the true value.

The sample mean is unbiased. Here is the argument, one step at a time. Expectation of a sum is the sum of the expectations, and a constant factor comes out:

$$E[\overline{X}] = E\!\left[\frac{1}{n}(X_1 + \dots + X_n)\right] = \frac{1}{n}\big(E[X_1] + \dots + E[X_n]\big).$$

Every $X_i$ has mean $\mu$, so the bracket holds $n$ copies of $\mu$:

$$E[\overline{X}] = \frac{1}{n}\cdot n\mu = \mu.$$

Two things to notice. First, the answer does not depend on the sample size $n$ or on the variance $\sigma^2$: an average of $5$ values and an average of $500$ values are both centred on $\mu$. (The sample size controls how *spread out* $\overline{X}$ is, not where it is centred.) Second, to find $\mu$ for a population described by its values and ratios, list the items in the ratio and average them.

---

## Example: the expected value of the sample mean
:: role=example kp=sample-mean-unbiased id=sample-mean-unbiased-sec2

A population of washers has two thicknesses, $2.0$ mm and $3.5$ mm, in the ratio $2:3$. A random sample of $3$ washers is taken. Find $E[\overline{X}]$.

**Step 1: recall the result.** The sample mean is an unbiased estimator of $\mu$, so $E[\overline{X}] = \mu$ for every sample size. We therefore need the population mean $\mu$.

**Step 2: build the population from the ratio.** A ratio $2:3$ means that out of every $5$ washers, $2$ are $2.0$ mm and $3$ are $3.5$ mm. So a typical group of $5$ washers has thicknesses $2.0,\ 2.0,\ 3.5,\ 3.5,\ 3.5$.

**Step 3: average them.**

$$\mu = \frac{2(2.0) + 3(3.5)}{5} = \frac{4 + 10.5}{5} = \frac{14.5}{5} = 2.9.$$

**Step 4: conclude.** $E[\overline{X}] = \mu = 2.9$ mm. The sample size $3$ did not enter the calculation.

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-2a
? A random sample of size $n = 36$ is drawn from a population with mean $\mu = 15$ and variance $\sigma^2 = 16$. Find $E[\overline{X}]$.

**Answer:** 15

**Solution:**
**Step:** The sample mean is an unbiased estimator of $\mu$, so $E[\overline{X}] = \mu$, whatever $n$ and $\sigma^2$ are.

**Step:** Therefore $E[\overline{X}] = 15$. The numbers $36$ and $16$ are distractions for this question.

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-2b
? A population of bolts has lengths $8$ cm and $12$ cm in the ratio $1:3$. A random sample of $2$ bolts is drawn. Find $E[\overline{X}]$.

**Answer:** 11

**Solution:**
**Step:** $E[\overline{X}] = \mu$, so find the population mean. In every $4$ bolts, $1$ is $8$ cm and $3$ are $12$ cm.

**Step:** $\mu = \dfrac{8 + 3(12)}{4} = \dfrac{44}{4} = 11$, so $E[\overline{X}] = 11$ cm.

---

## Seeing unbiasedness
:: role=tutorial kp=sample-mean-unbiased

The result $E[\overline{X}] = \mu$ is about *all possible samples*. We can see it directly in a tiny population by listing every sample of size $2$ (drawn with replacement, so each of the $N^2$ ordered pairs is equally likely), computing each sample mean, and averaging those means. The average of the sample means is exactly $E[\overline{X}]$.

---

## Example: averaging every sample mean
:: role=example kp=sample-mean-unbiased id=sample-mean-unbiased-sec3

A population has three equally likely values, $1,\ 3,\ 5$. Samples of size $n = 2$ are drawn with replacement. List all sample means, average them, and compare with $\mu$.

**Step 1: the parameter.** $\mu = (1 + 3 + 5)/3 = 3$.

**Step 2: list the nine samples.** Each of the $3 \times 3 = 9$ ordered pairs is equally likely. Their means are

$$\begin{array}{c|ccc} & 1 & 3 & 5 \\ \hline 1 & 1 & 2 & 3 \\ 3 & 2 & 3 & 4 \\ 5 & 3 & 4 & 5 \end{array}$$

where the row is the first value and the column is the second.

**Step 3: average the nine means.** $1 + 2 + 3 + 2 + 3 + 4 + 3 + 4 + 5 = 27$, so the average is $27/9 = 3$.

**Step 4: compare.** The average of all possible sample means is $3 = \mu$. Individual samples miss ($1$ and $5$ are far off), but the misses balance. That balance is what unbiased means.

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-3a
? A population has three equally likely values $2,\ 4,\ 6$. Samples of size $2$ are drawn with replacement, so there are $9$ equally likely samples. Find the average of the $9$ sample means.

**Answer:** 4

**Solution:**
**Step:** The average of all possible sample means is $E[\overline{X}]$, and $E[\overline{X}] = \mu$ because the sample mean is unbiased.

**Step:** The population mean is $\mu = (2 + 4 + 6)/3 = 4$, so the average of the nine sample means is $4$. (Listing them gives $2, 3, 4, 3, 4, 5, 4, 5, 6$, which add to $36$, and $36/9 = 4$.)

---

:: role=check kp=sample-mean-unbiased id=sample-mean-unbiased-lesson-check-3b
? A population has three equally likely values $1,\ 4,\ 7$. Samples of size $2$ are drawn *without* replacement, so there are three possible samples. Find the average of the three sample means.

**Answer:** 4

**Solution:**
**Step:** The three samples are $\{1, 4\}$, $\{1, 7\}$ and $\{4, 7\}$, with sample means $2.5$, $4$ and $5.5$.

**Step:** Their average is $(2.5 + 4 + 5.5)/3 = 12/3 = 4$, which equals the population mean $(1 + 4 + 7)/3 = 4$.

---

# Lesson: recap
:: id=sample-mean-unbiased-recap minutes=4 title="Recap: the sample mean is unbiased"

## The sample mean
:: role=tutorial kp=sample-mean-unbiased

- A random sample $X_1, \dots, X_n$ is independent and identically distributed, each with mean $\mu$ and variance $\sigma^2$.
- The estimator of $\mu$ is $\overline{X} = \frac1n \sum X_i$. For recorded data the **estimate** is $\hat\mu = \bar x = \frac1n\sum x_i$.
- An estimator is **unbiased** if $E[\widehat\Theta] = \theta$. The sample mean is unbiased because $E[\overline{X}] = \frac1n(n\mu) = \mu$.
- $E[\overline{X}] = \mu$ for every $n$ and every $\sigma^2$. If the population is given by values and a ratio, build the pool in that ratio and average it to get $\mu$.

For example, values $5$ and $9$ in the ratio $1:1$ give $\mu = 7$, so $E[\overline{X}] = 7$ whether $n = 3$ or $n = 300$.
