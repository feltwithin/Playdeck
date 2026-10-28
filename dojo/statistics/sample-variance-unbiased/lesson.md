---
topic: sample-variance-unbiased
title: The Sample Variance as an Unbiased Estimator
order: 382
kps:
  - key: sample-variance-unbiased
    title: "The sample variance S² (divide by n − 1) as an unbiased estimator of σ², its shortcut formula, and why dividing by n is too small"
    prerequisites: [sample-mean-unbiased, variance-of-sample-mean/variance-of-sample-mean]
---

# Lesson: full
:: id=sample-variance-unbiased-lesson minutes=20 title="The sample variance as an unbiased estimator"

## Why not divide by n?
:: role=tutorial kp=sample-variance-unbiased

The population variance $\sigma^2 = E[(X - \mu)^2]$ is an average squared distance from the **population mean**. We do not know $\mu$, so the obvious plan is to use the sample mean $\overline{X}$ in its place and average the squared deviations:

$$\frac{1}{n}\sum_{i=1}^{n} (X_i - \overline{X})^2.$$

This looks right, but it is a **biased** estimator. On average it comes out *smaller* than $\sigma^2$. The fix is to divide by $n - 1$ instead of $n$. The result is the **sample variance**

$$S^2 = \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X})^2,$$

which is an **unbiased** estimator of $\sigma^2$, that is, $E[S^2] = \sigma^2$. The change from $n$ to $n - 1$ is called Bessel's correction.

For one observed sample, the **estimate** of the variance is $\hat\sigma^2 = s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$, and the estimate of the standard deviation is $\hat\sigma = s = \sqrt{s^2}$. Often a problem hands you the sum of squared deviations $\sum (x_i - \bar x)^2$ directly, and you only need to divide.

---

## Example: from the sum of squares to an estimate
:: role=example kp=sample-variance-unbiased id=sample-variance-unbiased-sec1

A random sample of size $n = 41$ has $\sum_{i=1}^{41} (x_i - \bar x)^2 = 160$. Find the unbiased estimates of the population variance and of the population standard deviation.

**Step 1: recall the estimator.** The sample variance is $S^2 = \frac{1}{n-1}\sum (X_i - \overline{X})^2$, so the estimate is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$. The divisor is $n - 1$, not $n$.

**Step 2: substitute.** Here $n - 1 = 40$, so

$$\hat\sigma^2 = s^2 = \frac{160}{40} = 4.$$

**Step 3: the standard deviation.** The standard deviation is the square root of the variance, so $\hat\sigma = \sqrt{4} = 2$.

**Step 4: check.** Dividing by $41$ instead would give $3.90$, a little too small. That gap is exactly the bias that $n - 1$ removes.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-1a
? A random sample of size $n = 21$ has $\sum_{i=1}^{21} (x_i - \bar x)^2 = 100$. Compute an unbiased estimate of the population variance.

**Answer:** 5

**Solution:**
**Step:** The unbiased estimate divides the sum of squared deviations by $n - 1$: $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$.

**Step:** With $n - 1 = 20$, we get $s^2 = 100/20 = 5$.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-1b
? A random sample of size $n = 17$ has $\sum_{i=1}^{17} (x_i - \bar x)^2 = 144$. Compute an unbiased estimate of the population standard deviation.

**Answer:** 3

**Solution:**
**Step:** First find the variance estimate: $s^2 = \frac{144}{n-1} = \frac{144}{16} = 9$.

**Step:** The standard deviation estimate is the square root: $s = \sqrt{9} = 3$.

---

## A shortcut formula
:: role=tutorial kp=sample-variance-unbiased

Computing every deviation $x_i - \bar x$ is slow. There is an equivalent formula that uses only the mean of the data and the mean of the squared data. Write $\overline{X^2} = \frac{1}{n}\sum X_i^2$ for the average of the squares. Then

$$S^2 = \frac{n}{n-1}\left[\overline{X^2} - \left(\overline{X}\right)^2\right].$$

Here is where it comes from. Expand each square, $(X_i - \overline{X})^2 = X_i^2 - 2X_i\overline{X} + \overline{X}^2$, and add over all $i$:

$$\sum (X_i - \overline{X})^2 = \sum X_i^2 - 2\overline{X}\sum X_i + n\overline{X}^2.$$

Since $\sum X_i = n\overline{X}$, the middle term is $-2n\overline{X}^2$, and the last two terms combine to $-n\overline{X}^2$. So

$$\sum (X_i - \overline{X})^2 = \sum X_i^2 - n\overline{X}^2 = n\left[\overline{X^2} - \overline{X}^2\right].$$

Dividing by $n - 1$ gives the shortcut. The bracket is "mean of squares minus square of the mean". Mind the order: square first, then average, for the first term; average first, then square, for the second.

---

## Example: using the shortcut formula
:: role=example kp=sample-variance-unbiased id=sample-variance-unbiased-sec2

A random sample of size $n = 12$ has $\overline{x^2} - \bar x^{\,2} = 5.5$. Compute an unbiased estimate of the population variance.

**Step 1: recall the formula.** $s^2 = \dfrac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$, where $\overline{x^2}$ is the mean of the squared data and $\bar x^{\,2}$ is the square of the mean.

**Step 2: identify the pieces.** The whole bracket is given: it equals $5.5$. And $n = 12$, so $\frac{n}{n-1} = \frac{12}{11}$.

**Step 3: multiply.**

$$s^2 = \frac{12}{11}\cdot 5.5 = \frac{66}{11} = 6.$$

**Step 4: check.** The factor $\frac{12}{11}$ is a little above $1$, so $s^2$ is a little above the bracket $5.5$. It is, as it must be: the bracket on its own is the biased "divide by $n$" version.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-2a
? A random sample of size $n = 5$ has $\overline{x^2} - \bar x^{\,2} = 3.2$. Compute an unbiased estimate of the population variance.

**Answer:** 4

**Solution:**
**Step:** Use $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$ with $n = 5$, so the factor is $\frac{5}{4}$.

**Step:** $s^2 = \frac54 \cdot 3.2 = 4$.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-2b
? A random sample of size $n = 21$ has $\overline{x^2} - \bar x^{\,2} = 2$. Compute an unbiased estimate of the population variance.

**Answer:** 2.1

**Solution:**
**Step:** The shortcut is $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$, and here $\frac{n}{n-1} = \frac{21}{20} = 1.05$.

**Step:** $s^2 = 1.05 \times 2 = 2.1$.

---

## Example: an estimate from raw data
:: role=example kp=sample-variance-unbiased id=sample-variance-unbiased-sec3

A random sample gives the values $3,\ 7,\ 4,\ 6,\ 10$. Compute an unbiased estimate of the population variance.

**Step 1: choose the formula.** We have raw data, so we can use the shortcut $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$ with $n = 5$. The plan is: the mean, the mean of squares, the bracket, then the factor.

**Step 2: the mean.** $\bar x = (3 + 7 + 4 + 6 + 10)/5 = 30/5 = 6$.

**Step 3: the mean of squares.** $\overline{x^2} = (9 + 49 + 16 + 36 + 100)/5 = 210/5 = 42$.

**Step 4: the bracket.** $\overline{x^2} - \bar x^{\,2} = 42 - 6^2 = 42 - 36 = 6$.

**Step 5: apply the factor.**

$$s^2 = \frac{5}{4}\cdot 6 = 7.5.$$

**Step 6: check by the definition.** The deviations from $6$ are $-3,\ 1,\ -2,\ 0,\ 4$. Their squares add to $9 + 1 + 4 + 0 + 16 = 30$, and $30/(n-1) = 30/4 = 7.5$. The two routes agree.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-3a
? A random sample gives the values $4,\ 6,\ 8,\ 10,\ 12$. Compute an unbiased estimate of the population variance.

**Answer:** 10

**Solution:**
**Step:** The mean is $\bar x = 40/5 = 8$, so the deviations are $-4,\ -2,\ 0,\ 2,\ 4$ and their squares add to $16 + 4 + 0 + 4 + 16 = 40$.

**Step:** Divide by $n - 1 = 4$: $s^2 = 40/4 = 10$.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-3b
? A random sample gives the values $-2,\ 2,\ 6,\ 10,\ 14$. Compute an unbiased estimate of the population variance.

**Answer:** 40

**Solution:**
**Step:** The mean is $\bar x = 30/5 = 6$. The deviations are $-8,\ -4,\ 0,\ 4,\ 8$, with squares $64,\ 16,\ 0,\ 16,\ 64$ that add to $160$.

**Step:** Divide by $n - 1 = 4$: $s^2 = 160/4 = 40$.

---

## Why $n - 1$?
:: role=tutorial kp=sample-variance-unbiased

The sample mean $\overline{X}$ is the point that sits *closest* to the data: the sum of squared distances to $\overline{X}$ is smaller than the sum to any other point, including the true $\mu$. So measuring from $\overline{X}$ makes the data look tighter than they really are. The exact gap is

$$\sum_{i=1}^{n} (X_i - \mu)^2 = \sum_{i=1}^{n} (X_i - \overline{X})^2 + n(\overline{X} - \mu)^2.$$

The deviations from $\overline{X}$ fall short by $n(\overline{X} - \mu)^2$. Take expectations. Each $E[(X_i - \mu)^2] = \sigma^2$, and $E[(\overline{X} - \mu)^2] = \mathrm{Var}[\overline{X}] = \sigma^2/n$. Hence

$$E\!\left[\sum (X_i - \overline{X})^2\right] = n\sigma^2 - n\cdot\frac{\sigma^2}{n} = (n-1)\sigma^2.$$

So the sum of squared deviations averages $(n-1)\sigma^2$, not $n\sigma^2$. Dividing by $n$ gives an average of $\frac{n-1}{n}\sigma^2$, too small. Dividing by $n - 1$ gives exactly $\sigma^2$.

---

## Example: the missing term
:: role=example kp=sample-variance-unbiased id=sample-variance-unbiased-sec4

A population has known mean $\mu = 8$. A sample of $n = 5$ gives $4,\ 6,\ 9,\ 11,\ 5$. Check that $\sum(x_i - \mu)^2 = \sum(x_i - \bar x)^2 + n(\bar x - \mu)^2$, and compare the two variance estimates.

**Step 1: the sample mean.** $\bar x = 35/5 = 7$, which is $1$ below $\mu = 8$.

**Step 2: squared distances from $\mu$.** The deviations from $8$ are $-4,\ -2,\ 1,\ 3,\ -3$, with squares $16 + 4 + 1 + 9 + 9 = 39$.

**Step 3: squared distances from $\bar x$.** The deviations from $7$ are $-3,\ -1,\ 2,\ 4,\ -2$, with squares $9 + 1 + 4 + 16 + 4 = 34$.

**Step 4: the missing term.** $n(\bar x - \mu)^2 = 5 \cdot (-1)^2 = 5$. And $34 + 5 = 39$, so the identity holds.

**Step 5: the two estimates.** Dividing by $n$ gives $34/5 = 6.8$. Dividing by $n - 1$ gives $34/4 = 8.5$. The corrected estimate is larger, pulling back toward the value we would have got by measuring from $\mu$.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-4a
? A sample of size $n = 10$ has $\sum (x_i - \bar x)^2 = 50$, and its mean is $\bar x = 4.5$ while the population mean is $\mu = 3$. Find $\sum (x_i - \mu)^2$.

**Answer:** 72.5

**Solution:**
**Step:** The identity is $\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2$, so distances from $\mu$ are larger by the missing term.

**Step:** The missing term is $10 \cdot (4.5 - 3)^2 = 10 \cdot 2.25 = 22.5$, so $\sum (x_i - \mu)^2 = 50 + 22.5 = 72.5$.

---

:: role=check kp=sample-variance-unbiased id=sample-variance-unbiased-lesson-check-4b
? The variance of a population is $\sigma^2 = 20$. A researcher uses the biased estimator that divides by $n$, with samples of size $n = 5$. What is the expected value of this estimator?

**Answer:** 16

**Solution:**
**Step:** The sum of squared deviations has expectation $(n-1)\sigma^2$, so dividing by $n$ gives an expected value of $\frac{n-1}{n}\sigma^2$.

**Step:** With $n = 5$ and $\sigma^2 = 20$: $\frac{4}{5}\cdot 20 = 16$. On average the estimator is $4$ too low.

---

# Lesson: recap
:: id=sample-variance-unbiased-recap minutes=4 title="Recap: the sample variance"

## The sample variance
:: role=tutorial kp=sample-variance-unbiased

- The estimator $S^2 = \dfrac{1}{n-1}\sum (X_i - \overline{X})^2$ is **unbiased**: $E[S^2] = \sigma^2$. The estimate is $s^2$; the standard deviation estimate is $s = \sqrt{s^2}$.
- Shortcut: $s^2 = \dfrac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$, "mean of squares minus square of the mean", times $\frac{n}{n-1}$.
- Dividing by $n$ is biased low: $E\!\left[\frac1n\sum (X_i - \overline{X})^2\right] = \frac{n-1}{n}\sigma^2$. The reason is the missing term $\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2$.

For example, $n = 8$ with $\overline{x^2} - \bar x^{\,2} = 3.5$ gives $s^2 = \frac{8}{7}\cdot 3.5 = 4$.
