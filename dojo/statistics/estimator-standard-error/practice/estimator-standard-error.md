:: id=estimator-standard-error-01 kp=estimator-standard-error d=1 section=estimator-standard-error-sec1
? A population has standard deviation $\sigma = 12$ and a sample of $n = 36$ values is taken. Find $\mathrm{SE}(\overline{X})$.

**Answer:** 2

**Solution:**
**Step:** The standard error of the sample mean is $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$. It is the standard deviation of $\overline{X}$ itself, which is smaller than the spread of single values.

**Step:** Here $\sqrt{36} = 6$, so $\mathrm{SE} = 12/6$.

**Step:** $12/6 = 2$. We divide by $\sqrt n = 6$, not by $n = 36$.

---

:: id=estimator-standard-error-02 kp=estimator-standard-error d=1 section=estimator-standard-error-sec1
? A sample of $n = 25$ values has sample standard deviation $s = 20$. Find the estimated standard error of $\overline{X}$.

**Answer:** 4

**Solution:**
**Step:** The true $\sigma$ is unknown, so we substitute the sample standard deviation: $\widehat{\mathrm{SE}}(\overline{X}) = s/\sqrt n$.

**Step:** With $\sqrt{25} = 5$, the estimated standard error is $20/5$.

**Step:** Divide to get $20/5 = 4$, the typical distance between $\overline{X}$ and $\mu$.

---

:: id=estimator-standard-error-03 kp=estimator-standard-error d=2 section=estimator-standard-error-sec1
? A sample of $n = 81$ values has sample standard deviation $s = 18$. Find the estimated standard error of $\overline{X}$.

**Answer:** 2

**Solution:**
**Step:** The estimated standard error of the sample mean is $s/\sqrt n$. The population standard deviation is unknown, and $s$ stands in for it.

**Step:** The square root of the sample size is $\sqrt{81} = 9$.

**Step:** $\widehat{\mathrm{SE}} = 18/9 = 2$.

---

:: id=estimator-standard-error-04 kp=estimator-standard-error d=2 section=estimator-standard-error-sec1
? A population has variance $\sigma^2 = 36$ and a sample of $n = 9$ values is taken. Find $V(\overline{X})$ and $\mathrm{SE}(\overline{X})$.

**Input:** variance:
**Answer:** 4
**Input:** standard error:
**Answer:** 2

**Solution:**
**Step:** The variance of the sample mean of independent values is $V(\overline{X}) = \sigma^2/n$, and the standard error is its square root. We have the variance $\sigma^2$ directly, so we do not square anything.

**Step:** $V(\overline{X}) = 36/9 = 4$.

**Step:** $\mathrm{SE}(\overline{X}) = \sqrt{4} = 2$. Check: $\sigma/\sqrt n = 6/3 = 2$ gives the same value.

---

:: id=estimator-standard-error-05 kp=estimator-standard-error d=3 section=estimator-standard-error-sec1
? A sample of $n = 64$ weld-strength measurements has sample standard deviation $s = 12$ psi, and $\sigma$ is unknown. Which value is the estimated standard error of $\overline{X}$?

1. $0.1875$
2. $1.5$
3. $6$
4. $12$
5. $96$

**Correct:** 2

**Solution:**
**Step:** With $\sigma$ unknown the estimated standard error is $s/\sqrt n$. It measures how far the sample mean typically falls from $\mu$.

**Step:** $\sqrt{64} = 8$, so $\widehat{\mathrm{SE}} = 12/8 = 1.5$ psi.

**Step:** Option 1 is $s/n = 12/64$, dividing by $n$ instead of $\sqrt n$. Option 4 is $s$ itself, the spread of single values rather than of the mean.

**Step:** Option 5 multiplies by $\sqrt n$ instead of dividing, and option 3 uses $\sqrt{16}$ by mistake. The only correct value is $1.5$.

---

:: id=estimator-standard-error-06 kp=estimator-standard-error d=3 section=estimator-standard-error-sec1
? The sample mean of $n = 64$ values has $\mathrm{SE}(\overline{X}) = 1.5$. Find the population standard deviation $\sigma$.

**Answer:** 12

**Solution:**
**Step:** The standard error satisfies $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$. We know the SE and $n$, so we solve for $\sigma$.

**Step:** Multiply both sides by $\sqrt n$: $\sigma = \mathrm{SE} \times \sqrt n$.

**Step:** $\sqrt{64} = 8$, so $\sigma = 1.5 \times 8 = 12$.

**Step:** Check: $12/\sqrt{64} = 12/8 = 1.5$.

---

:: id=estimator-standard-error-07 kp=estimator-standard-error d=4 section=estimator-standard-error-sec1
? A sample of $n = 5$ readings is $4, 6, 8, 10, 12$. Find the estimated standard error of $\overline{X}$. Round to two decimal places.

**Answer:** 1.41
**Tolerance:** 0.005

**Solution:**
**Step:** We need the sample standard deviation first, because the estimated standard error is $s/\sqrt n$. The sample mean is $\bar x = (4 + 6 + 8 + 10 + 12)/5 = 8$.

**Step:** The squared deviations from $8$ are $16, 4, 0, 4, 16$, which sum to $40$.

**Step:** The sample variance divides by $n - 1 = 4$, so $s^2 = 40/4 = 10$ and $s = \sqrt{10}$.

**Step:** Then $\widehat{\mathrm{SE}} = s/\sqrt n = \sqrt{10}/\sqrt5 = \sqrt2 \approx 1.41$.

**Step:** A common slip is dividing the squared deviations by $n = 5$ for $s^2$, or forgetting the final $\sqrt n$. The estimated SE is much smaller than $s \approx 3.16$.

---

:: id=estimator-standard-error-08 kp=estimator-standard-error d=4 section=estimator-standard-error-sec1
? A manufacturer measures $n = 40$ sensors and finds $\bar x = 0.38$ and $s = 0.09$. Find the estimated standard error of $\overline{X}$. Round to four decimal places.

**Answer:** 0.0142
**Tolerance:** 0.0001

**Solution:**
**Step:** The estimated standard error of the sample mean is $s/\sqrt n$. The value $\bar x = 0.38$ is the estimate of $\mu$ and is not needed for the SE.

**Step:** Here $\sqrt{40} \approx 6.3246$.

**Step:** $\widehat{\mathrm{SE}} = 0.09/6.3246 \approx 0.01423$, which rounds to $0.0142$.

**Step:** Interpret: the sample mean $0.38$ is typically within about $0.014$ of the true mean. Since $n = 40 \ge 30$, the CLT gives $\overline{X} \approx N(0.38,\ 0.01423^2)$.

---

:: id=estimator-standard-error-09 kp=estimator-standard-error d=1 section=estimator-standard-error-sec2
? The values $X_1, X_2$ are independent with variance $\sigma^2 = 20$. Find $V(\hat\Theta)$ for $\hat\Theta = \dfrac{X_1 + X_2}{2}$.

**Answer:** 10

**Solution:**
**Step:** For independent values with common variance, $V(\sum a_iX_i) = \sigma^2\sum a_i^2$. The coefficients are squared.

**Step:** Here $a_1 = a_2 = \tfrac12$, so $\sum a_i^2 = \tfrac14 + \tfrac14 = \tfrac12$.

**Step:** $V(\hat\Theta) = 20 \times \tfrac12 = 10$. This is the sample mean of two values, whose variance is $\sigma^2/2$.

---

:: id=estimator-standard-error-10 kp=estimator-standard-error d=2 section=estimator-standard-error-sec2
? The value $X_1$ has variance $\sigma^2 = 9$. Find $V(\hat\Theta)$ and $\mathrm{SE}(\hat\Theta)$ for $\hat\Theta = 2X_1$.

**Input:** variance:
**Answer:** 36
**Input:** standard error:
**Answer:** 6

**Solution:**
**Step:** A constant multiplies the standard deviation but is squared in the variance: $V(aX) = a^2V(X)$.

**Step:** With $a = 2$ and $V(X_1) = 9$, we get $V(\hat\Theta) = 4 \times 9 = 36$, not $2 \times 9$.

**Step:** The standard error is the square root, $\sqrt{36} = 6$. This is exactly twice $\sigma = 3$, as expected when the estimator is doubled.

---

:: id=estimator-standard-error-11 kp=estimator-standard-error d=2 section=estimator-standard-error-sec2
? The values $X_1, X_2$ are independent with variance $\sigma^2 = 8$. Find $V(X_1 - X_2)$.

**Answer:** 16

**Solution:**
**Step:** Write $X_1 - X_2 = 1\cdot X_1 + (-1)\cdot X_2$. Then $V = \sigma^2 \sum a_i^2$, with the coefficients squared.

**Step:** The coefficients are $1$ and $-1$, so $\sum a_i^2 = 1 + 1 = 2$. The minus sign disappears when squared.

**Step:** $V(X_1 - X_2) = 8 \times 2 = 16$. The variances add, so subtracting does not reduce the variance, it doubles it.

---

:: id=estimator-standard-error-12 kp=estimator-standard-error d=3 section=estimator-standard-error-sec2
? The values $X_1, \dots, X_{10}$ are independent with variance $\sigma^2 = 40$. Find $V(\hat\Theta)$ for $\hat\Theta = \dfrac{X_1 + X_2}{2}$ and $V(\overline{X})$ for the sample mean of all ten values.

**Input:** V of the two-value mean:
**Answer:** 20
**Input:** V of the ten-value mean:
**Answer:** 4

**Solution:**
**Step:** Both estimators are averages of independent values, so each has variance $\sigma^2$ divided by the number of values used: $V = \sigma^2 \sum a_i^2 = \sigma^2/m$ for $m$ equal weights.

**Step:** For $\hat\Theta$, $m = 2$, so $V(\hat\Theta) = 40/2 = 20$.

**Step:** For $\overline{X}$, $m = 10$, so $V(\overline{X}) = 40/10 = 4$.

**Step:** The ten-value mean has one fifth of the variance. Both are unbiased for $\mu$, but $\overline{X}$ is much more precise because it uses more data.

---

:: id=estimator-standard-error-13 kp=estimator-standard-error d=3 section=estimator-standard-error-sec2
? Both $\hat\Theta_1 = \dfrac{X_1 + X_2}{2}$ and $\hat\Theta_2 = \overline{X}$ (all $n = 10$ values) are unbiased for $\mu$. Which is the better estimator, and why?

1. Neither, because both are unbiased so they are equally good.
2. $\hat\Theta_1$, because it is simpler to compute.
3. $\hat\Theta_2$, because its variance $\sigma^2/10$ is smaller than $\sigma^2/2$.
4. $\hat\Theta_2$, because it has zero bias while $\hat\Theta_1$ does not.
5. $\hat\Theta_1$, because its variance $\sigma^2/2$ is smaller than $\sigma^2/10$.

**Correct:** 3

**Solution:**
**Step:** When two estimators are both unbiased, they hit the target equally well on average, so the comparison is by variance: the one with the smaller standard error gives estimates that stay closer to $\mu$.

**Step:** $V(\hat\Theta_1) = \sigma^2(\tfrac14 + \tfrac14) = \sigma^2/2$ and $V(\hat\Theta_2) = \sigma^2/10$. The mean of ten values has the smaller variance.

**Step:** Option 1 ignores variance. Option 4 is false because the coefficients of $\hat\Theta_1$ also add to $1$, so it is unbiased too. Options 2 and 5 reverse the comparison.

**Step:** So $\hat\Theta_2$ is better because its variance is five times smaller.

---

:: id=estimator-standard-error-14 kp=estimator-standard-error d=4 section=estimator-standard-error-sec2
? The values $X_1, X_2, X_4$ are independent with variance $\sigma^2 = 8$. Find $V(\hat\Theta)$ for $\hat\Theta = \dfrac{2X_1 - X_2 + X_4}{2}$.

**Answer:** 12

**Solution:**
**Step:** For independent values the variance of a linear combination is $V(\sum a_iX_i) = \sigma^2\sum a_i^2$. Negative coefficients still contribute a positive amount.

**Step:** The coefficients are $\tfrac22 = 1$, $-\tfrac12$ and $\tfrac12$.

**Step:** $\sum a_i^2 = 1 + \tfrac14 + \tfrac14 = \tfrac32$.

**Step:** $V(\hat\Theta) = 8 \times \tfrac32 = 12$.

**Step:** Sanity check: the coefficients add to $1 - \tfrac12 + \tfrac12 = 1$, so this estimator is unbiased, yet its variance $12$ is bigger than $\sigma^2 = 8$ of one observation. Unbiased estimators can be worse than a single value.

---

:: id=estimator-standard-error-15 kp=estimator-standard-error d=4 section=estimator-standard-error-sec2
? The values $X_1, X_2$ are independent with variance $\sigma^2 = 10$. Find $V(\hat\Theta)$ for $\hat\Theta = 0.25X_1 + 0.75X_2$.

**Answer:** 6.25

**Solution:**
**Step:** The variance of the linear estimator is $\sigma^2(a_1^2 + a_2^2)$, because independent variances add after each coefficient is squared.

**Step:** $a_1^2 = 0.0625$ and $a_2^2 = 0.5625$, so $\sum a_i^2 = 0.625$.

**Step:** $V(\hat\Theta) = 10 \times 0.625 = 6.25$.

**Step:** The coefficients add to $1$, so this is unbiased. Its variance lies between $\sigma^2/2 = 5$ (equal weights) and $\sigma^2 = 10$ (all weight on one value), because uneven weights waste information.

---

:: id=estimator-standard-error-16 kp=estimator-standard-error d=5 section=estimator-standard-error-sec2
? The values $X_1, X_2$ are independent with variance $\sigma^2 = 10$, and $\hat\Theta = aX_1 + (1 - a)X_2$ is unbiased for every $a$. Find the value of $a$ that gives the smallest variance.

**Answer:** 0.5

**Solution:**
**Step:** The coefficients $a$ and $1 - a$ add to $1$ for every $a$, so all these estimators are unbiased and we compare them by variance. $V(\hat\Theta) = \sigma^2\left(a^2 + (1 - a)^2\right)$.

**Step:** Expand: $a^2 + (1 - a)^2 = 2a^2 - 2a + 1$, so $V = 10(2a^2 - 2a + 1)$.

**Step:** The quadratic $2a^2 - 2a + 1$ has its minimum where the derivative $4a - 2$ is zero, so $a = 0.5$.

**Step:** At $a = 0.5$ the variance is $10(0.5 - 1 + 1) = 5$, which is the variance of the equal-weight sample mean $\overline{X}$. Giving the two values equal weight is the best possible choice.

**Step:** Check: at $a = 0.25$ the variance is $6.25$ and at $a = 1$ it is $10$, both larger than $5$.

---

:: id=estimator-standard-error-17 kp=estimator-standard-error d=1 section=estimator-standard-error-sec3
? The sample size is multiplied by $4$. By what factor is the standard error of $\overline{X}$ multiplied? Give an exact fraction.

**Answer:** \frac{1}{2}
**Tolerance:** 0.0005

**Solution:**
**Step:** Since $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$, replacing $n$ by $kn$ divides the SE by $\sqrt k$.

**Step:** Here $k = 4$ and $\sqrt 4 = 2$, so the SE is multiplied by $\tfrac12$.

**Step:** Quadrupling the data only halves the error. That is why precision is expensive.

---

:: id=estimator-standard-error-18 kp=estimator-standard-error d=3 section=estimator-standard-error-sec3
? A process has $\sigma = 40$. What sample size $n$ makes $\mathrm{SE}(\overline{X}) = 2.5$?

**Answer:** 256

**Solution:**
**Step:** The condition is $\sigma/\sqrt n = \mathrm{SE}$, so $40/\sqrt n = 2.5$. We isolate $n$ by solving for $\sqrt n$ first.

**Step:** Divide $40$ by $2.5$ to get $\sqrt n = 16$.

**Step:** Square both sides to recover $n$ itself: $n = 16^2 = 256$.

**Step:** Check: $40/\sqrt{256} = 40/16 = 2.5$. Note the answer is $(\sigma/\mathrm{SE})^2$, not $\sigma/\mathrm{SE}$.

---

:: id=estimator-standard-error-19 kp=estimator-standard-error d=3 section=estimator-standard-error-sec3
? Why does $\mathrm{SE}(\overline{X}) = \sigma/\sqrt n$ shrink as $n$ grows, and why does it shrink slowly?

1. It is proportional to $1/n$, so doubling $n$ halves it.
2. Averaging more values cancels more random error, but the SE falls like $1/\sqrt n$, so quadrupling $n$ only halves it.
3. It does not depend on $n$, so extra data cannot help.
4. The population $\sigma$ grows with $n$, which offsets the extra data.
5. It is proportional to $1/n^2$, so doubling $n$ quarters it.

**Correct:** 2

**Solution:**
**Step:** Each extra observation adds independent random error that partly cancels the errors already in the average, so $\overline{X}$ becomes more stable as $n$ grows. The variance is $\sigma^2/n$, so the standard error is the square root of that.

**Step:** The square root gives $\mathrm{SE} = \sigma/\sqrt n$, which falls like $1/\sqrt n$. Quadrupling $n$ makes $\sqrt n$ twice as large, so the SE halves.

**Step:** Option 1 confuses the variance $\sigma^2/n$ with the SE. Option 5 has the wrong power. Option 3 ignores the formula, and option 4 is false because $\sigma$ is a fixed property of the population.

**Step:** So a confidence interval built on this SE narrows with more data, but each halving of its width costs four times as much sampling.

---

:: id=estimator-standard-error-20 kp=estimator-standard-error d=4 section=estimator-standard-error-sec3
? With $n = 25$ the standard error of $\overline{X}$ is $3$. What sample size gives a standard error of $1.5$?

**Answer:** 100

**Solution:**
**Step:** The SE is $\sigma/\sqrt n$. The SE must be halved, from $3$ to $1.5$, and we are not given $\sigma$, so we use the scaling rule instead.

**Step:** Halving the SE needs $\sqrt n$ to double, so $n$ must be multiplied by $2^2 = 4$.

**Step:** Apply the factor to the old sample size: $n = 4 \times 25 = 100$.

**Step:** Check by finding $\sigma$: $3 = \sigma/5$ gives $\sigma = 15$, and then $15/\sqrt{100} = 1.5$.

---

:: id=estimator-standard-error-21 kp=estimator-standard-error d=4 section=estimator-standard-error-sec3
? A pilot study shows a sample standard deviation $s = 40$. How large must $n$ be so that the estimated standard error of $\overline{X}$ is at most $2$?

**Answer:** 400

**Solution:**
**Step:** The estimated standard error is $s/\sqrt n$, and we want it to be at most $2$, so the condition is $40/\sqrt n \le 2$.

**Step:** Multiply by $\sqrt n$ and divide by $2$: $\sqrt n \ge 20$.

**Step:** Squaring both sides (both are positive) gives $n \ge 400$, so the smallest sample is $n = 400$.

**Step:** Check: $40/\sqrt{400} = 40/20 = 2$, exactly on target. A larger sample would give a smaller SE.

---

:: id=estimator-standard-error-22 kp=estimator-standard-error d=3 section=estimator-standard-error-sec4
? A sensor is read $n = 49$ times, giving $\bar x = 1.20$ and $s = 0.14$. Find the estimated standard error of $\overline{X}$.

**Answer:** 0.02

**Solution:**
**Step:** We estimate $\mu$ by $\bar x = 1.20$ and the standard error of $\overline{X}$ by $s/\sqrt n$. By the CLT ($n \ge 30$) we then treat $\overline{X} \approx N(1.20,\ \widehat{\mathrm{SE}}^{\,2})$.

**Step:** $\sqrt{49} = 7$, so $\widehat{\mathrm{SE}} = 0.14/7$.

**Step:** Divide to get $0.14/7 = 0.02$.

**Step:** Check: the SE $0.02$ is much smaller than $s = 0.14$, as it must be for an average of $49$ values.

---

:: id=estimator-standard-error-23 kp=estimator-standard-error d=4 section=estimator-standard-error-sec4
? A sample of $n = 64$ values has $\bar x = 12$ and $s = 4$. Under $\overline{X} \approx N(12,\ \widehat{\mathrm{SE}}^{\,2})$, find $P(\overline{X} > 13)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The estimated standard error is $s/\sqrt n = 4/8 = 0.5$. The sample mean is approximately normal with mean $12$ and standard deviation $0.5$, because $n \ge 30$.

**Step:** Standardize: $z = (13 - 12)/0.5 = 2$.

**Step:** The event is an upper tail, so $P(\overline{X} > 13) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

**Step:** Common slip: dividing by $s = 4$ instead of the SE $0.5$ gives $z = 0.25$. The SE is the right scale because the question is about $\overline{X}$, not about one value.

---

:: id=estimator-standard-error-24 kp=estimator-standard-error d=3 section=estimator-standard-error-sec4
? A statistician wants the standard error of a sample **median**, for which no simple formula exists. Which procedure is the bootstrap standard error?

1. Resample $n$ observations with replacement from the data, recompute the median, repeat thousands of times, and take the standard deviation of the resampled medians.
2. Resample $n$ observations without replacement, compute the median once, and divide by $\sqrt n$.
3. Draw thousands of fresh samples from the population itself and average their medians.
4. Resample with replacement thousands of times and take the mean of the resampled medians.
5. Compute the sample standard deviation $s$ of the data and divide by $\sqrt n$.

**Correct:** 1

**Solution:**
**Step:** The standard error is the standard deviation of the estimator over repeated samples. When no formula gives it, the bootstrap imitates repeated sampling by resampling the data we already have: draw $n$ values **with replacement**, recompute the statistic, and repeat many times.

**Step:** The spread of those many resampled medians estimates the standard error of the median. So option 1 is the full procedure: resample, recompute, repeat, then take the standard deviation.

**Step:** Option 2 resamples without replacement (which would just return the same data) and computes only one median. Option 3 needs the unknown population. Option 4 takes the mean, which estimates the median, not its spread.

**Step:** Option 5 is the formula for the sample mean's SE, not for a median.

---

:: id=estimator-standard-error-25 kp=estimator-standard-error d=5 section=estimator-standard-error-sec4
? A sample of $n = 100$ values has $\bar x = 40$ and $s = 5$. Under $\overline{X} \approx N(40,\ \widehat{\mathrm{SE}}^{\,2})$, find $P(38.5 < \overline{X} < 41.5)$. Use $\Phi(3) = 0.9987$.

**Answer:** 0.9974
**Tolerance:** 0.001

**Solution:**
**Step:** The estimated standard error is $s/\sqrt n = 5/10 = 0.5$, and $\overline{X}$ is approximately normal with mean $40$ and standard deviation $0.5$.

**Step:** Standardize both limits with the same mean and SE: $z_a = (38.5 - 40)/0.5 = -3$ and $z_b = (41.5 - 40)/0.5 = 3$.

**Step:** For an interval, $P \approx \Phi(z_b) - \Phi(z_a) = \Phi(3) - \Phi(-3)$.

**Step:** By symmetry $\Phi(-3) = 1 - \Phi(3)$, so the probability is $2\Phi(3) - 1 = 2(0.9987) - 1 = 0.9974$.

**Step:** Interpret: the limits are $\pm 3$ standard errors from $\bar x$, which is why almost all of the probability, $99.74\%$, lies inside.
