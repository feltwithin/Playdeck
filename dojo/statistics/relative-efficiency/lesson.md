---
topic: relative-efficiency
title: Relative Efficiency
order: 403
kps:
  - key: relative-efficiency
    title: "RE(Θ̂₁, Θ̂₂) = MSE₁/MSE₂: comparing unbiased estimators, the mean against the median, the sample-size reading, and biased estimators"
    prerequisites: [mean-squared-error]
---

# Lesson: full
:: id=relative-efficiency-lesson minutes=20 title="Relative efficiency"

## One number that says which estimator is better
:: role=tutorial kp=relative-efficiency

Two estimators of the same parameter $\theta$ are rarely equally good. **Relative efficiency** compares them with a single ratio of their mean squared errors:

$$\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \frac{\mathrm{MSE}(\hat\Theta_1)}{\mathrm{MSE}(\hat\Theta_2)}.$$

When both estimators are **unbiased**, each MSE is just a variance, so

$$\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \frac{V(\hat\Theta_1)}{V(\hat\Theta_2)}.$$

Read the number like this:

$\mathrm{RE} < 1$: $\hat\Theta_1$ has the smaller MSE, so $\hat\Theta_1$ is the **more efficient** estimator.

$\mathrm{RE} > 1$: $\hat\Theta_2$ is the more efficient one.

$\mathrm{RE} = 1$: they are equally good.

Always check which estimator sits on top, because some books write the ratio the other way round. Swapping the two estimators inverts the ratio: $\mathrm{RE}(\hat\Theta_2, \hat\Theta_1) = 1/\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$.

---

## Example: the sample mean against a lopsided linear estimator
:: role=example kp=relative-efficiency id=relative-efficiency-sec1

A sample $X_1, \dots, X_5$ comes from a population with mean $\mu$ and variance $\sigma^2$. Compare $\hat\Theta_1 = \overline{X}$ with $\hat\Theta_2 = \dfrac{X_1 + 3X_2}{4}$. Both are unbiased. Find $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$ and say which estimator is better.

**Step 1: the plan.** Both are unbiased, so $\mathrm{RE} = V(\hat\Theta_1)/V(\hat\Theta_2)$. We need the two variances.

**Step 2: $V(\hat\Theta_1)$.** For the sample mean, $V(\overline{X}) = \sigma^2/5 = 0.2\sigma^2$.

**Step 3: $V(\hat\Theta_2)$.** The observations are independent, so a constant multiplies as its square:

$$V\!\left(\frac{X_1 + 3X_2}{4}\right) = \frac{1^2 + 3^2}{16}\,\sigma^2 = \frac{10}{16}\,\sigma^2 = 0.625\,\sigma^2.$$

**Step 4: the ratio.** $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \dfrac{0.2\sigma^2}{0.625\sigma^2} = 0.32$.

**Step 5: interpret.** $0.32 < 1$, so $\overline{X}$ is more efficient. Its variance is only $32\%$ of the other estimator's, because it uses all five observations instead of two.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-1a
? A sample $X_1, \dots, X_4$ has variance $\sigma^2$. Both $\overline{X}$ and $\hat\Theta = \dfrac{X_1 + X_2}{2}$ are unbiased for $\mu$. Find $\mathrm{RE}(\overline{X}, \hat\Theta)$.

**Answer:** 0.5

**Solution:**
**Step:** For unbiased estimators $\mathrm{RE} = V(\overline{X})/V(\hat\Theta)$. Here $V(\overline{X}) = \sigma^2/4$ and $V(\hat\Theta) = (1 + 1)\sigma^2/4 = \sigma^2/2$.

**Step:** $\mathrm{RE} = \dfrac{\sigma^2/4}{\sigma^2/2} = 0.5$, so $\overline{X}$ has half the variance of $\hat\Theta$.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-1b
? A sample $X_1, \dots, X_{10}$ has variance $\sigma^2$. Both $\overline{X}$ and $\hat\Theta = \dfrac{X_1 + X_2 + X_3}{3}$ are unbiased for $\mu$. Find $\mathrm{RE}(\overline{X}, \hat\Theta)$.

**Answer:** 0.3

**Solution:**
**Step:** $V(\overline{X}) = \sigma^2/10$, and $V(\hat\Theta) = 3\sigma^2/9 = \sigma^2/3$ because three independent terms each carry $(1/3)^2\sigma^2$.

**Step:** $\mathrm{RE} = \dfrac{\sigma^2/10}{\sigma^2/3} = \dfrac{3}{10} = 0.3$.

---

## The mean, a single observation and the median
:: role=tutorial kp=relative-efficiency

Three natural unbiased estimators of the centre $\mu$ of a **normal** population are the sample mean, a single observation, and the sample median $\tilde X$. Their variances are

$$V(\overline{X}) = \frac{\sigma^2}{n}, \qquad V(X_1) = \sigma^2, \qquad V(\tilde X) \approx \frac{\pi\sigma^2}{2n}.$$

So $\mathrm{RE}(\overline{X}, X_1) = 1/n$ and $\mathrm{RE}(\overline{X}, \tilde X) = 2/\pi \approx 0.637$, whatever $n$ and $\sigma$ are.

The **MVUE** (minimum variance unbiased estimator) is the unbiased estimator with the smallest variance of all. For the mean of a normal population that estimator is $\overline{X}$. Efficiency always refers to a stated population model: for heavy-tailed data the median can beat the mean.

---

## Example: comparing three estimators
:: role=example kp=relative-efficiency id=relative-efficiency-sec2

A normal population has $\sigma = 8$, and we draw $n = 16$ values. Find $V(\overline{X})$, $V(X_1)$ and $V(\tilde X)$, then $\mathrm{RE}(\overline{X}, X_1)$ and $\mathrm{RE}(\overline{X}, \tilde X)$.

**Step 1: the variances.** With $\sigma^2 = 64$:

$$V(\overline{X}) = \frac{64}{16} = 4, \qquad V(X_1) = 64, \qquad V(\tilde X) \approx \frac{\pi \cdot 64}{2 \cdot 16} = 2\pi \approx 6.283.$$

**Step 2: against a single observation.** $\mathrm{RE}(\overline{X}, X_1) = 4/64 = 0.0625 = 1/16$, as the rule $1/n$ predicts.

**Step 3: against the median.** $\mathrm{RE}(\overline{X}, \tilde X) = 4/6.283 \approx 0.637$, which is $2/\pi$.

**Step 4: interpret.** Both ratios are below $1$, so $\overline{X}$ is the most efficient of the three. Using one observation throws away $15$ of the $16$ measurements. The median is much better than that, yet still about $1.57$ times as variable as the mean.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-2a
? A normal population has $\sigma = 4$ and a sample has $n = 10$. Find $\mathrm{RE}(\overline{X}, X_1)$.

**Answer:** 0.1

**Solution:**
**Step:** $V(\overline{X}) = 16/10 = 1.6$ and $V(X_1) = \sigma^2 = 16$, so $\mathrm{RE} = 1.6/16 = 0.1$.

**Step:** This equals $1/n$, and it does not depend on $\sigma$: the $\sigma^2$ cancels in the ratio.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-2b
? A normal population has $\sigma = 10$ and a sample has $n = 20$. Find the approximate variance of the sample median. Give your answer to three decimal places.

**Answer:** 7.854
**Tolerance:** 0.001

**Solution:**
**Step:** For normal data $V(\tilde X) \approx \pi\sigma^2/(2n)$, with $\sigma^2 = 100$ and $n = 20$.

**Step:** $V(\tilde X) = \dfrac{\pi \cdot 100}{40} = 2.5\pi \approx 7.854$. For comparison $V(\overline{X}) = 5$.

---

## Reading efficiency as sample size
:: role=tutorial kp=relative-efficiency

Suppose each variance shrinks like a constant over $n$, so $V(\hat\Theta_1) = c_1/n$ and $V(\hat\Theta_2) = c_2/n$. To reach the **same precision** the two estimators need sample sizes $n_1$ and $n_2$ with $c_1/n_1 = c_2/n_2$, so

$$\frac{n_2}{n_1} = \frac{c_2}{c_1} = \frac{1}{\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)}.$$

A relative efficiency of $0.5$ means the second estimator needs **twice** as many observations as the first. A sample size is a whole number, so round it **up**.

---

## Example: how many more observations does the median need?
:: role=example kp=relative-efficiency id=relative-efficiency-sec3

A normal sample of $n = 50$ values is summarised by $\overline{X}$. How large a sample would we need if we used the median instead, to get the same variance?

**Step 1: the efficiency.** $\mathrm{RE}(\overline{X}, \tilde X) = 2/\pi \approx 0.6366$.

**Step 2: the factor.** The median needs $1/\mathrm{RE} = \pi/2 \approx 1.571$ times as many observations as the mean.

**Step 3: the size.** $n_{\tilde X} = 50 \times 1.571 = 78.54$. We cannot take part of an observation, and $78$ would fall short, so we round **up** to $79$.

**Step 4: interpret.** Choosing the median instead of the mean costs about $29$ extra measurements for the same precision.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-3a
? Two unbiased estimators have $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = 0.25$, and both variances shrink like $c/n$. How many times as many observations does $\hat\Theta_2$ need to match $\hat\Theta_1$?

**Answer:** 4

**Solution:**
**Step:** The sample-size factor is $1/\mathrm{RE}$, and $\hat\Theta_2$ is the less efficient estimator since $\mathrm{RE} < 1$.

**Step:** $1/0.25 = 4$, so $\hat\Theta_2$ needs four times as many observations.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-3b
? A normal sample of $n = 20$ values is summarised by $\overline{X}$. How many observations would the median need for the same variance? Round up to a whole number.

**Answer:** 32

**Solution:**
**Step:** The factor is $1/\mathrm{RE}(\overline{X}, \tilde X) = \pi/2 \approx 1.5708$.

**Step:** $20 \times 1.5708 = 31.4$, and rounding up gives $32$ observations.

---

## Efficiency when an estimator is biased
:: role=tutorial kp=relative-efficiency

The definition uses MSE so that **biased** estimators can enter the comparison. For a normal population the three variance estimators with the same sum of squares are

$$S^2 \ (\div(n-1)), \qquad \hat\sigma_n^2 \ (\div n), \qquad \hat\sigma_{n+1}^2 \ (\div(n+1)),$$

with MSEs (in units of $\sigma^4$)

$$\frac{2}{n-1}, \qquad \frac{2n-1}{n^2}, \qquad \frac{2}{n+1}.$$

The MSE is $V + \mathrm{Bias}^2$, so the biased ones trade a small bias for a bigger drop in variance. Then $\mathrm{RE}$ is a ratio of these MSEs, not of variances.

---

## Example: dividing by n against dividing by n − 1
:: role=example kp=relative-efficiency id=relative-efficiency-sec4

A sample of $n = 5$ values comes from a normal population. Find $\mathrm{RE}(\hat\sigma_n^2, S^2)$ and say which estimator is more efficient.

**Step 1: the MSE of $S^2$.** It is unbiased, so $\mathrm{MSE} = \dfrac{2}{n-1}\sigma^4 = \dfrac{2}{4}\sigma^4 = 0.5\sigma^4$.

**Step 2: the MSE of $\hat\sigma_n^2$.** The formula gives $\dfrac{2n-1}{n^2}\sigma^4 = \dfrac{9}{25}\sigma^4 = 0.36\sigma^4$. This already includes its bias, so no further adjustment is needed.

**Step 3: the ratio.** $\mathrm{RE}(\hat\sigma_n^2, S^2) = \dfrac{0.36}{0.5} = 0.72$.

**Step 4: interpret.** $0.72 < 1$, so the biased estimator $\hat\sigma_n^2$ is the more efficient one at $n = 5$. Its bias shrinks as $n$ grows, which is one reason $S^2$ is still the standard choice.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-4a
? A normal sample has $n = 8$. Find the MSE of the divide-by-$n$ estimator $\hat\sigma_n^2$ in units of $\sigma^4$, to four decimal places.

**Answer:** 0.2344
**Tolerance:** 0.0001

**Solution:**
**Step:** $\mathrm{MSE}(\hat\sigma_n^2) = \dfrac{2n-1}{n^2}\sigma^4$, with $2n - 1 = 15$ and $n^2 = 64$.

**Step:** $15/64 = 0.234375 \approx 0.2344$, in units of $\sigma^4$.

---

:: role=check kp=relative-efficiency id=relative-efficiency-lesson-check-4b
? A normal sample has $n = 7$. Find the MSE of the divide-by-$(n+1)$ estimator $\hat\sigma_{n+1}^2$ in units of $\sigma^4$.

**Answer:** 0.25

**Solution:**
**Step:** $\mathrm{MSE}(\hat\sigma_{n+1}^2) = \dfrac{2}{n+1}\sigma^4$.

**Step:** With $n = 7$ this is $2/8 = 0.25$, in units of $\sigma^4$.

---

# Lesson: recap
:: id=relative-efficiency-recap minutes=4 title="Relative efficiency: recap"

## Relative efficiency in four moves
:: role=tutorial kp=relative-efficiency

$\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \mathrm{MSE}_1/\mathrm{MSE}_2$, which is $V_1/V_2$ for two unbiased estimators. $\mathrm{RE} < 1$ means $\hat\Theta_1$ is better, and swapping the estimators inverts the ratio. For normal data $\mathrm{RE}(\overline{X}, X_1) = 1/n$ and $\mathrm{RE}(\overline{X}, \tilde X) = 2/\pi \approx 0.637$, and $\overline{X}$ is the MVUE. The less efficient estimator needs $1/\mathrm{RE}$ times as many observations, rounded up. A biased estimator is compared through its MSE.

Fresh example: two unbiased estimators with variances $3$ and $12$ give $\mathrm{RE} = 3/12 = 0.25$, so the second needs four times the data.
