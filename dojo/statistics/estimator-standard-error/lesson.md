---
topic: estimator-standard-error
title: Standard Error of an Estimator
order: 401
kps:
  - key: estimator-standard-error
    title: "SE(Θ̂) = √V(Θ̂): SE of X̄ and of linear estimators, the estimated SE s/√n, the sample size for a target SE, and X̄ ≈ N(x̄, SE²)"
    prerequisites: [estimator-bias, variance-of-independent-sums/variance-of-independent-sums, variance-of-sample-mean/variance-of-sample-mean, central-limit-theorem]
---

# Lesson: full
:: id=estimator-standard-error-lesson minutes=20 title="Standard error of an estimator"

## How far can the estimate wander?
:: role=tutorial kp=estimator-standard-error

Unbiasedness says an estimator is right **on average**. It does not say how far a single estimate can land from the target. That is measured by the estimator's own standard deviation, called its **standard error**:

$$\mathrm{SE}(\hat\Theta) = \sqrt{V(\hat\Theta)}.$$

For the sample mean of $n$ independent values with standard deviation $\sigma$, we know $V(\overline{X}) = \sigma^2/n$, so

$$\mathrm{SE}(\overline{X}) = \frac{\sigma}{\sqrt n}.$$

In practice $\sigma$ is unknown, so we replace it by the sample standard deviation $s$. This gives the **estimated standard error** $\widehat{\mathrm{SE}}(\overline{X}) = \dfrac{s}{\sqrt n}$.

---

## Example: the standard error of a sample mean
:: role=example kp=estimator-standard-error id=estimator-standard-error-sec1

(a) Fill weights have $\sigma = 10$ g. Find $\mathrm{SE}(\overline{X})$ for $n = 25$.

(b) Weld strengths are measured $n = 36$ times, giving $s = 15$ psi. Find the estimated standard error of $\overline{X}$.

**Step 1: the formula.** $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$, and when $\sigma$ is unknown we use $s/\sqrt n$.

**Step 2: part (a).** $\sigma$ is given, so $\mathrm{SE} = 10/\sqrt{25} = 10/5 = 2$ g.

**Step 3: part (b).** $\sigma$ is not given, only $s$, so the estimated standard error is $15/\sqrt{36} = 15/6 = 2.5$ psi.

**Step 4: interpret.** A typical sample mean misses its target $\mu$ by about $2$ g in (a) and about $2.5$ psi in (b). Notice we divide by $\sqrt n$, not by $n$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-1a
? A sample of $n = 64$ values has sample standard deviation $s = 16$. Find the estimated standard error of $\overline{X}$.

**Answer:** 2

**Solution:**
**Step:** $\sigma$ is unknown, so the estimated standard error is $s/\sqrt n = 16/\sqrt{64}$.

**Step:** The square root of the sample size is $\sqrt{64} = 8$, so the estimated standard error is $16/8 = 2$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-1b
? A population has variance $\sigma^2 = 81$ and a sample of $n = 81$ values is taken. Find $\mathrm{SE}(\overline{X})$.

**Answer:** 1

**Solution:**
**Step:** The formula uses the standard deviation, so first $\sigma = \sqrt{81} = 9$.

**Step:** $\mathrm{SE}(\overline{X}) = 9/\sqrt{81} = 9/9 = 1$.

---

## Other estimators of the mean
:: role=tutorial kp=estimator-standard-error

The sample mean is not the only estimator of $\mu$. For a linear estimator $\hat\Theta = a_1X_1 + \cdots + a_nX_n$ of **independent** values with common variance $\sigma^2$, the constants come out of the variance **squared**:

$$V(\hat\Theta) = a_1^2\sigma^2 + \cdots + a_n^2\sigma^2 = \sigma^2 \sum a_i^2.$$

A negative coefficient still adds $a_i^2 \sigma^2 > 0$. Two estimators that are both unbiased can have very different standard errors, and the smaller one is the more reliable.

---

## Example: variance of a linear estimator
:: role=example kp=estimator-standard-error id=estimator-standard-error-sec2

The values $X_1, \dots, X_8$ are independent with variance $\sigma^2 = 32$. Compare $\hat\Theta = \dfrac{X_1 + X_2}{2}$ with $\overline{X}$ (all eight values): find $V$ and $\mathrm{SE}$ for each.

**Step 1: the rule.** $V(\sum a_iX_i) = \sigma^2 \sum a_i^2$ for independent values.

**Step 2: $\hat\Theta$.** The coefficients are $\tfrac12, \tfrac12$, so $\sum a_i^2 = \tfrac14 + \tfrac14 = \tfrac12$ and $V(\hat\Theta) = \tfrac12 \times 32 = 16$, giving $\mathrm{SE} = 4$.

**Step 3: $\overline{X}$.** $V(\overline{X}) = \sigma^2/n = 32/8 = 4$, giving $\mathrm{SE} = 2$.

**Step 4: compare.** Both are unbiased, but $\overline{X}$ has a quarter of the variance because it uses all eight values. Throwing away data makes the estimate less reliable.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-2a
? The values $X_1, X_2$ are independent with variance $\sigma^2 = 16$. Find $V(\hat\Theta)$ for $\hat\Theta = \dfrac{X_1 + 3X_2}{4}$.

**Answer:** 10

**Solution:**
**Step:** The coefficients are $\tfrac14$ and $\tfrac34$, so $\sum a_i^2 = \tfrac1{16} + \tfrac9{16} = \tfrac{10}{16}$.

**Step:** $V(\hat\Theta) = \sigma^2 \sum a_i^2 = 16 \times \tfrac{10}{16} = 10$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-2b
? The values $X_1, X_2, X_3$ are independent with variance $\sigma^2 = 32$. Find $V(\hat\Theta)$ for $\hat\Theta = \dfrac{2X_1 + X_2 + X_3}{4}$.

**Answer:** 12

**Solution:**
**Step:** The coefficients are $\tfrac24, \tfrac14, \tfrac14$, so $\sum a_i^2 = \tfrac{4 + 1 + 1}{16} = \tfrac6{16}$.

**Step:** $V(\hat\Theta) = 32 \times \tfrac6{16} = 12$.

---

## How large a sample do we need?
:: role=tutorial kp=estimator-standard-error

Because $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$, the sample size controls the precision, but only through its **square root**:

- Multiplying $n$ by $k$ divides the standard error by $\sqrt k$. Four times the data halves the SE, and nine times the data cuts it to a third.
- To reach a target SE, solve $\sigma/\sqrt n = \text{SE}_{\text{target}}$ for $n$, which gives $n = (\sigma/\text{SE}_{\text{target}})^2$.

The square root is why precision is expensive: to make the standard error ten times smaller we need a hundred times as many observations.

---

## Example: choosing the sample size
:: role=example kp=estimator-standard-error id=estimator-standard-error-sec3

A process has $\sigma = 20$. With $n = 25$ the standard error is $\mathrm{SE} = 20/5 = 4$. (a) What factor multiplies the SE if $n$ is quadrupled? (b) What $n$ gives $\mathrm{SE} = 1$?

**Step 1: part (a).** Multiplying $n$ by $k = 4$ divides the SE by $\sqrt 4 = 2$. The new SE is $4/2 = 2$, so the factor is $\tfrac12$.

**Step 2: part (b), set up.** We need $\dfrac{20}{\sqrt n} = 1$.

**Step 3: solve.** $\sqrt n = 20$, so $n = 400$.

**Step 4: check.** $n = 400$ is sixteen times $25$, so the SE should drop by $\sqrt{16} = 4$, from $4$ to $1$. It does.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-3a
? A process has $\sigma = 30$. What sample size $n$ makes $\mathrm{SE}(\overline{X}) = 2$?

**Answer:** 225

**Solution:**
**Step:** Set $30/\sqrt n = 2$ and solve for $\sqrt n$ first, which gives $\sqrt n = 30/2 = 15$.

**Step:** Squaring both sides recovers the sample size itself: $n = 225$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-3b
? The sample size is multiplied by $9$. By what factor is the standard error of $\overline{X}$ multiplied? Give an exact fraction.

**Answer:** \frac{1}{3}
**Tolerance:** 0.0005

**Solution:**
**Step:** Multiplying $n$ by $k$ divides the SE by $\sqrt k$, and here $k = 9$.

**Step:** $\sqrt 9 = 3$, so the SE is multiplied by $\tfrac13$.

---

## What the standard error tells us
:: role=tutorial kp=estimator-standard-error

When $n$ is large enough for the CLT, $\overline{X}$ is approximately normal with mean $\mu$ and standard deviation $\mathrm{SE}$. Since $\mu$ is unknown we centre the picture at the estimate $\bar x$ and use the estimated standard error:

$$\overline{X} \approx N\!\left(\bar x,\ \widehat{\mathrm{SE}}^{\,2}\right).$$

The standard error is the spread of this bell curve. A probability about $\overline{X}$ is an ordinary normal calculation with $z = (a - \bar x)/\mathrm{SE}$.

---

## Example: a sensor study
:: role=example kp=estimator-standard-error id=estimator-standard-error-sec4

A sensor is read $n = 36$ times, giving $\bar x = 0.50$ and $s = 0.12$. Find the estimate of $\mu$, the estimate of $\sigma^2$, the estimated standard error, and then the approximate probability that $\overline{X} > 0.53$ under $\overline{X} \approx N(0.50,\ \mathrm{SE}^2)$. Use $\Phi(1.5) = 0.9332$.

**Step 1: the point estimates.** $\hat\mu = \bar x = 0.50$ and $\hat\sigma^2 = s^2 = 0.12^2 = 0.0144$.

**Step 2: the standard error.** $\widehat{\mathrm{SE}} = s/\sqrt n = 0.12/6 = 0.02$.

**Step 3: standardize.** $z = \dfrac{0.53 - 0.50}{0.02} = 1.5$.

**Step 4: finish.** The event is an upper tail, so $P(\overline{X} > 0.53) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-4a
? A sample of $n = 36$ values has $\bar x = 20$ and $s = 3$. Under $\overline{X} \approx N(20,\ \mathrm{SE}^2)$ with the estimated standard error, find $P(\overline{X} > 21)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The estimated standard error is $s/\sqrt n = 3/6 = 0.5$, so $z = (21 - 20)/0.5 = 2$.

**Step:** $P(\overline{X} > 21) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: role=check kp=estimator-standard-error id=estimator-standard-error-lesson-check-4b
? A sample of $n = 36$ values has $\bar x = 20$ and $s = 3$. Under $\overline{X} \approx N(20,\ \mathrm{SE}^2)$ with the estimated standard error, find $P(\overline{X} < 19.25)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The estimated standard error is $3/6 = 0.5$, so $z = (19.25 - 20)/0.5 = -1.5$.

**Step:** $P(\overline{X} < 19.25) \approx \Phi(-1.5) = 1 - 0.9332 = 0.0668$.

---

# Lesson: recap
:: id=estimator-standard-error-recap minutes=4 title="Standard error: recap"

## Standard error in four moves
:: role=tutorial kp=estimator-standard-error

$\mathrm{SE}(\hat\Theta) = \sqrt{V(\hat\Theta)}$. For the sample mean $\mathrm{SE} = \sigma/\sqrt n$, estimated by $s/\sqrt n$. For a linear estimator $V = \sigma^2\sum a_i^2$. Multiplying $n$ by $k$ divides the SE by $\sqrt k$, and the sample size for a target SE is $n = (\sigma/\mathrm{SE})^2$. Probabilities about $\overline{X}$ use $z = (a - \bar x)/\mathrm{SE}$.

Fresh example: $s = 10$ and $n = 100$ give $\widehat{\mathrm{SE}} = 10/10 = 1$, so $\overline{X}$ is within $\pm 2$ of $\mu$ about $95\%$ of the time.
