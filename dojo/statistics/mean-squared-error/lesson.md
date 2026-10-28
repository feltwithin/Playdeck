---
topic: mean-squared-error
title: Mean Squared Error
order: 402
kps:
  - key: mean-squared-error
    title: "MSE(Θ̂) = V(Θ̂) + Bias(Θ̂)²: comparing biased and unbiased estimators, the shrunken mean, and the break-even bias"
    prerequisites: [estimator-standard-error]
---

# Lesson: full
:: id=mean-squared-error-lesson minutes=20 title="Mean squared error"

## One number for bias and variance together
:: role=tutorial kp=mean-squared-error

An estimator can be wrong in two ways. It can be **off-centre** (bias) or **jumpy** (variance). To judge it as one number we measure the typical squared distance from the target:

$$\mathrm{MSE}(\hat\Theta) = E\big[(\hat\Theta - \theta)^2\big] = V(\hat\Theta) + \big[\mathrm{Bias}(\hat\Theta)\big]^2.$$

The two pieces add: the variance is the jumpiness and the squared bias is the off-centre part. For an unbiased estimator the bias is $0$ and $\mathrm{MSE} = V$. A **smaller MSE is better**. Remember to **square** the bias, so a bias of $-3$ contributes $9$.

---

## Example: computing and comparing MSE
:: role=example kp=mean-squared-error id=mean-squared-error-sec1

Estimator $\hat\Theta_A$ is unbiased with $V(\hat\Theta_A) = 9$. Estimator $\hat\Theta_B$ has $\mathrm{Bias}(\hat\Theta_B) = 2$ and $V(\hat\Theta_B) = 3$. Find both MSEs and say which estimator is better.

**Step 1: the formula.** $\mathrm{MSE} = V + \mathrm{Bias}^2$.

**Step 2: $\hat\Theta_A$.** It is unbiased, so $\mathrm{MSE}_A = 9 + 0 = 9$.

**Step 3: $\hat\Theta_B$.** $\mathrm{MSE}_B = 3 + 2^2 = 3 + 4 = 7$.

**Step 4: compare.** $7 < 9$, so $\hat\Theta_B$ is better even though it is biased. Its small variance more than pays for its bias. Unbiasedness alone does not decide.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-1a
? An estimator has bias $3$ and variance $7$. Find its MSE.

**Answer:** 16

**Solution:**
**Step:** The mean squared error is $\mathrm{MSE} = V + \mathrm{Bias}^2$, and the bias must be squared.

**Step:** $\mathrm{MSE} = 7 + 3^2 = 7 + 9 = 16$.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-1b
? An estimator has bias $0.3$ and variance $0.05$. Find its MSE.

**Answer:** 0.14

**Solution:**
**Step:** Square the bias first: $0.3^2 = 0.09$. The bias contributes $0.09$, not $0.3$.

**Step:** Add the variance: $\mathrm{MSE} = 0.05 + 0.09 = 0.14$.

---

## The shrunken mean
:: role=tutorial kp=mean-squared-error

A classic biased estimator shrinks the sample mean: $\hat\Theta = a\overline{X}$ with $0 < a < 1$. Here $\overline{X}$ has mean $\mu$ and variance $\sigma^2/n$, so

$$\mathrm{Bias} = (a - 1)\mu, \qquad V(\hat\Theta) = a^2\,\frac{\sigma^2}{n}, \qquad \mathrm{MSE} = a^2\frac{\sigma^2}{n} + (a - 1)^2\mu^2.$$

Shrinking reduces the variance (by the factor $a^2$) but creates a bias that **grows with $\mu$**. The unshrunken $\overline{X}$ has $\mathrm{MSE} = \sigma^2/n$ for every $\mu$.

---

## Example: when shrinking helps
:: role=example kp=mean-squared-error id=mean-squared-error-sec2

A sample of $n = 16$ values has $\sigma^2 = 100$. Compare $\overline{X}$ with the shrunken mean $0.9\overline{X}$ when (a) $\mu = 10$ and (b) $\mu = 20$.

**Step 1: the unshrunken mean.** $\mathrm{MSE}(\overline{X}) = \sigma^2/n = 100/16 = 6.25$, for any $\mu$.

**Step 2: the variance of $0.9\overline{X}$.** $V = 0.9^2 \times 6.25 = 0.81 \times 6.25 = 5.0625$.

**Step 3: part (a).** The bias is $(0.9 - 1)(10) = -1$, so $\mathrm{MSE} = 5.0625 + 1 = 6.0625$, slightly less than $6.25$. Shrinking wins.

**Step 4: part (b).** The bias is $(0.9 - 1)(20) = -2$, so $\mathrm{MSE} = 5.0625 + 4 = 9.0625 > 6.25$. Now the unshrunken mean wins. The bias grows with $\mu$ while the variance saving stays the same, so the winner flips.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-2a
? A sample of $n = 25$ values has $\sigma^2 = 100$ and true mean $\mu = 10$. Find the MSE of $\hat\Theta = 0.8\overline{X}$.

**Answer:** 6.56
**Tolerance:** 0.005

**Solution:**
**Step:** The variance is $0.8^2 \times 100/25 = 0.64 \times 4 = 2.56$, and the bias is $(0.8 - 1)(10) = -2$.

**Step:** $\mathrm{MSE} = 2.56 + (-2)^2 = 2.56 + 4 = 6.56$. This is worse than $\overline{X}$, whose MSE is $4$.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-2b
? A sample of $n = 9$ values has $\sigma^2 = 36$ and true mean $\mu = 2$. Find the MSE of $\hat\Theta = 0.5\overline{X}$.

**Answer:** 2

**Solution:**
**Step:** $V(\overline{X}) = 36/9 = 4$, so $V(0.5\overline{X}) = 0.25 \times 4 = 1$. The bias is $(0.5 - 1)(2) = -1$.

**Step:** $\mathrm{MSE} = 1 + (-1)^2 = 2$, which beats $\overline{X}$ (MSE $4$) because $\mu$ is small.

---

## When does a biased estimator win?
:: role=tutorial kp=mean-squared-error

Compare an unbiased estimator ($\mathrm{MSE} = V_{\text{unb}}$) with a biased one ($\mathrm{MSE} = V_b + \mathrm{Bias}^2$). The biased one wins exactly when

$$V_{\text{unb}} - V_b > \mathrm{Bias}^2.$$

In words: **the variance it saves must exceed the squared bias it adds**. The break-even bias is $|\mathrm{Bias}| = \sqrt{V_{\text{unb}} - V_b}$. Bias does not average out when you collect more data, but variance does, so with a large sample the variance is already small and unbiased estimators are hard to beat.

---

## Example: the break-even bias
:: role=example kp=mean-squared-error id=mean-squared-error-sec3

An unbiased estimator has variance $13$. A competitor has variance $4$ and a bias $b$. How large can $|b|$ be before the competitor is no better than the unbiased estimator?

**Step 1: the rule.** The biased estimator wins when $V_{\text{unb}} - V_b > \mathrm{Bias}^2$.

**Step 2: the variance saved.** $13 - 4 = 9$.

**Step 3: solve.** We need $b^2 < 9$, so $|b| < 3$. At $|b| = 3$ the MSEs tie: $4 + 9 = 13$.

**Step 4: interpret.** The competitor wins for any bias up to $3$ in size and loses for a larger one. Notice the answer is $\sqrt 9$, not $9$.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-3a
? An unbiased estimator has variance $20$. A competitor has variance $4$ and a bias $b$. Find the largest $|b|$ for which the competitor still has an MSE no larger than $20$.

**Answer:** 4

**Solution:**
**Step:** The variance saved is $20 - 4 = 16$, and the competitor ties when $b^2 = 16$.

**Step:** So the largest bias is $|b| = \sqrt{16} = 4$.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-3b
? An unbiased estimator has variance $10$. A competitor has variance $1$ and a bias $b$. Find the largest $|b|$ for which the competitor still has an MSE no larger than $10$.

**Answer:** 3

**Solution:**
**Step:** The variance saved is $10 - 1 = 9$, and the competitor ties when $b^2 = 9$.

**Step:** So the largest bias is $|b| = \sqrt 9 = 3$.

---

## MSE of the variance estimators
:: role=tutorial kp=mean-squared-error

For a **normal** population the sample variance has $V(S^2) = \dfrac{2\sigma^4}{n-1}$ and is unbiased, so $\mathrm{MSE}(S^2) = \dfrac{2\sigma^4}{n-1}$. The divide-by-$n$ estimator $\hat\sigma^2 = \frac{n-1}{n}S^2$ has bias $-\sigma^2/n$ and variance $\left(\frac{n-1}{n}\right)^2\dfrac{2\sigma^4}{n-1} = \dfrac{2(n-1)\sigma^4}{n^2}$. Adding the squared bias:

$$\mathrm{MSE}(\hat\sigma^2) = \frac{2(n-1)\sigma^4}{n^2} + \frac{\sigma^4}{n^2} = \frac{(2n-1)\,\sigma^4}{n^2}.$$

The biased estimator has the **smaller** MSE, as the break-even rule predicts.

---

## Example: the variance estimators
:: role=example kp=mean-squared-error id=mean-squared-error-sec4

A normal population has $\sigma^2 = 10$ and a sample has $n = 5$. Find $\mathrm{MSE}(S^2)$ and $\mathrm{MSE}(\hat\sigma^2)$ for the divide-by-$n$ estimator.

**Step 1: the constants.** $\sigma^4 = 100$.

**Step 2: $S^2$.** It is unbiased, so $\mathrm{MSE} = \dfrac{2\sigma^4}{n-1} = \dfrac{200}{4} = 50$.

**Step 3: $\hat\sigma^2$.** $\mathrm{MSE} = \dfrac{(2n-1)\sigma^4}{n^2} = \dfrac{9 \times 100}{25} = 36$. As a check, its variance is $\dfrac{2 \times 4 \times 100}{25} = 32$ and its squared bias is $(10/5)^2 = 4$, which add to $36$.

**Step 4: compare.** $36 < 50$, so the divide-by-$n$ estimator is closer to $\sigma^2$ on average, despite its bias.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-4a
? A normal population has $\sigma^2 = 6$ and a sample has $n = 4$. Find $\mathrm{MSE}(\hat\sigma^2)$ for the divide-by-$n$ estimator.

**Answer:** 15.75

**Solution:**
**Step:** $\sigma^4 = 36$, and $\mathrm{MSE}(\hat\sigma^2) = (2n - 1)\sigma^4/n^2$.

**Step:** $\mathrm{MSE} = 7 \times 36/16 = 252/16 = 15.75$.

---

:: role=check kp=mean-squared-error id=mean-squared-error-lesson-check-4b
? A normal population has $\sigma^2 = 3$ and a sample has $n = 3$. Find $\mathrm{MSE}(S^2)$.

**Answer:** 9

**Solution:**
**Step:** $S^2$ is unbiased, so its MSE is its variance $2\sigma^4/(n-1)$, with $\sigma^4 = 9$.

**Step:** $\mathrm{MSE}(S^2) = 2 \times 9/2 = 9$.

---

# Lesson: recap
:: id=mean-squared-error-recap minutes=4 title="Mean squared error: recap"

## MSE in four moves
:: role=tutorial kp=mean-squared-error

$\mathrm{MSE} = V + \mathrm{Bias}^2$, and the smaller MSE wins. A shrunken mean $a\overline{X}$ has $\mathrm{MSE} = a^2\sigma^2/n + (a-1)^2\mu^2$, so the winner depends on $\mu$. A biased estimator beats an unbiased one when $V_{\text{unb}} - V_b > \mathrm{Bias}^2$. For a normal population, $\mathrm{MSE}(S^2) = 2\sigma^4/(n-1)$ and $\mathrm{MSE}(\hat\sigma^2) = (2n-1)\sigma^4/n^2$.

Fresh example: bias $2$ and variance $5$ give $\mathrm{MSE} = 5 + 4 = 9$, which beats an unbiased estimator with variance $10$.
