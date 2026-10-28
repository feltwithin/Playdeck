:: id=mean-squared-error-01 kp=mean-squared-error d=1 section=mean-squared-error-sec1
? An estimator has bias $3$ and variance $4$. Find its mean squared error.

**Answer:** 13

**Solution:**
**Step:** The mean squared error combines the two sources of error: $\mathrm{MSE} = V + \mathrm{Bias}^2$. The bias is squared so that overshooting and undershooting both count.

**Step:** Here $V = 4$ and $\mathrm{Bias}^2 = 3^2 = 9$.

**Step:** Add them: $\mathrm{MSE} = 4 + 9 = 13$.

---

:: id=mean-squared-error-02 kp=mean-squared-error d=1 section=mean-squared-error-sec1
? An unbiased estimator has variance $7$. Find its mean squared error.

**Answer:** 7

**Solution:**
**Step:** The formula is $\mathrm{MSE} = V + \mathrm{Bias}^2$. We look at what is given about the bias.

**Step:** The estimator is unbiased, so $\mathrm{Bias} = 0$ and the second term vanishes.

**Step:** So $\mathrm{MSE} = 7 + 0 = 7$: for an unbiased estimator the MSE is just the variance.

---

:: id=mean-squared-error-03 kp=mean-squared-error d=2 section=mean-squared-error-sec1
? An estimator has bias $-2$ and variance $0.5$. Find its mean squared error.

**Answer:** 4.5

**Solution:**
**Step:** Use $\mathrm{MSE} = V + \mathrm{Bias}^2$. A negative bias means the estimator is biased low, but the squaring removes the sign.

**Step:** The squared bias is $\mathrm{Bias}^2 = (-2)^2 = 4$, not $-4$, because a square is never negative.

**Step:** Add the variance to get $\mathrm{MSE} = 0.5 + 4 = 4.5$.

---

:: id=mean-squared-error-04 kp=mean-squared-error d=2 section=mean-squared-error-sec1
? An estimator has standard error $2$ and bias $1.5$. Find its mean squared error.

**Answer:** 6.25

**Solution:**
**Step:** The MSE uses the **variance**, but we were given the standard error. The variance is the square of the standard error: $V = \mathrm{SE}^2 = 2^2 = 4$.

**Step:** The squared bias is $1.5^2 = 2.25$.

**Step:** $\mathrm{MSE} = V + \mathrm{Bias}^2 = 4 + 2.25 = 6.25$.

---

:: id=mean-squared-error-05 kp=mean-squared-error d=2 section=mean-squared-error-sec1
? Estimator $\hat\Theta_A$ is unbiased with $V(\hat\Theta_A) = 4$. Estimator $\hat\Theta_B$ has $\mathrm{Bias}(\hat\Theta_B) = 1$ and $V(\hat\Theta_B) = 1$. Which statement is correct?

1. $\hat\Theta_A$ is better, because it is unbiased.
2. $\hat\Theta_B$ is better, because its MSE is $2$ and $\hat\Theta_A$ has MSE $4$.
3. They are equally good, because both have a bias that is small.
4. $\hat\Theta_A$ is better, because its bias is smaller.
5. We cannot compare them without knowing $\theta$.

**Correct:** 2

**Solution:**
**Step:** Compare estimators by $\mathrm{MSE} = V + \mathrm{Bias}^2$, the typical squared distance from $\theta$. The estimator with the smaller MSE is better.

**Step:** $\mathrm{MSE}_A = 4 + 0 = 4$ and $\mathrm{MSE}_B = 1 + 1^2 = 2$.

**Step:** Since $2 < 4$, $\hat\Theta_B$ is better. Option 1 confuses unbiased with best, and option 4 looks at bias alone. Option 5 is false because the MSE here depends only on the bias and the variance.

---

:: id=mean-squared-error-06 kp=mean-squared-error d=3 section=mean-squared-error-sec1
? Two estimators of a resistance $\theta$ are proposed. $\hat\Theta_1$ is unbiased with $V(\hat\Theta_1) = 0.09$. $\hat\Theta_2$ has $\mathrm{Bias}(\hat\Theta_2) = 0.3$ and $V(\hat\Theta_2) = 0.02$. Which would you recommend?

1. $\hat\Theta_2$, because its variance $0.02$ is smaller.
2. $\hat\Theta_2$, because its MSE is $0.02 + 0.3 = 0.32$.
3. $\hat\Theta_1$, because its MSE $0.09$ is smaller than $0.11$.
4. $\hat\Theta_1$, because unbiased estimators always have the smaller MSE.
5. They tie, with MSE $0.09$ each.

**Correct:** 3

**Solution:**
**Step:** Both estimators are compared by $\mathrm{MSE} = V + \mathrm{Bias}^2$. The unbiased one has $\mathrm{MSE}_1 = 0.09$.

**Step:** For $\hat\Theta_2$ we square the bias first: $0.3^2 = 0.09$, so $\mathrm{MSE}_2 = 0.02 + 0.09 = 0.11$.

**Step:** $0.09 < 0.11$, so $\hat\Theta_1$ is better. Here the small variance of $\hat\Theta_2$ does not pay for its bias.

**Step:** Option 2 forgets to square the bias, and option 1 looks only at variance. Option 4 is false in general, since a biased estimator can win when the saved variance exceeds the squared bias.

---

:: id=mean-squared-error-07 kp=mean-squared-error d=3 section=mean-squared-error-sec1
? An estimator has bias $2$ and mean squared error $10$. Find its variance.

**Answer:** 6

**Solution:**
**Step:** The decomposition $\mathrm{MSE} = V + \mathrm{Bias}^2$ can be read backwards to find a missing piece: $V = \mathrm{MSE} - \mathrm{Bias}^2$.

**Step:** Compute the squared bias first: the bias is $2$, so $\mathrm{Bias}^2 = 2^2 = 4$.

**Step:** Subtract it from the MSE to leave the variance: $V = 10 - 4 = 6$.

**Step:** Check by adding back: $6 + 4 = 10$, which is the MSE we were given.

---

:: id=mean-squared-error-08 kp=mean-squared-error d=4 section=mean-squared-error-sec1
? An estimator has mean squared error $25$ and standard error $4$. Find the absolute value of its bias.

**Answer:** 3

**Solution:**
**Step:** The decomposition is $\mathrm{MSE} = V + \mathrm{Bias}^2$. We have the MSE and the standard error, and want the bias.

**Step:** The variance is the square of the standard error: $V = 4^2 = 16$.

**Step:** The squared bias is what is left: $\mathrm{Bias}^2 = 25 - 16 = 9$.

**Step:** Take the square root: $|\mathrm{Bias}| = 3$. We can only recover the size, because the sign is lost when squaring.

---

:: id=mean-squared-error-09 kp=mean-squared-error d=1 section=mean-squared-error-sec2
? A sample of $n = 25$ values has $\sigma^2 = 100$. Find $V(\hat\Theta)$ for the shrunken mean $\hat\Theta = 0.9\overline{X}$.

**Answer:** 3.24

**Solution:**
**Step:** The sample mean has $V(\overline{X}) = \sigma^2/n$, and a constant factor is squared in the variance: $V(a\overline{X}) = a^2\sigma^2/n$.

**Step:** $V(\overline{X}) = 100/25 = 4$.

**Step:** $V(0.9\overline{X}) = 0.9^2 \times 4 = 0.81 \times 4 = 3.24$.

---

:: id=mean-squared-error-10 kp=mean-squared-error d=2 section=mean-squared-error-sec2
? A sample of $n = 16$ values has $\sigma^2 = 64$ and true mean $\mu = 4$. Find the MSE of $\hat\Theta = 0.5\overline{X}$.

**Answer:** 5

**Solution:**
**Step:** For $\hat\Theta = a\overline{X}$ we use $\mathrm{MSE} = a^2\sigma^2/n + (a - 1)^2\mu^2$, the variance plus the squared bias.

**Step:** The variance is $0.25 \times 64/16 = 0.25 \times 4 = 1$.

**Step:** The bias is $(0.5 - 1)(4) = -2$, so the squared bias is $4$.

**Step:** $\mathrm{MSE} = 1 + 4 = 5$. This is worse than $\overline{X}$, whose MSE is $64/16 = 4$.

---

:: id=mean-squared-error-11 kp=mean-squared-error d=3 section=mean-squared-error-sec2
? A sample of $n = 25$ values has $\sigma^2 = 100$ and true mean $\mu = 5$. Find the MSE of $\overline{X}$ and of the shrunken mean $0.9\overline{X}$.

**Input:** MSE of the sample mean:
**Answer:** 4
**Input:** MSE of the shrunken mean:
**Answer:** 3.49
**Tolerance:** 0.005

**Solution:**
**Step:** $\overline{X}$ is unbiased, so its MSE is its variance, $\sigma^2/n = 100/25 = 4$.

**Step:** For $0.9\overline{X}$ the variance is $0.81 \times 4 = 3.24$ and the bias is $(0.9 - 1)(5) = -0.5$, so the squared bias is $0.25$.

**Step:** $\mathrm{MSE} = 3.24 + 0.25 = 3.49$.

**Step:** Since $3.49 < 4$, shrinking helps at this small $\mu$: the variance saved ($0.76$) exceeds the squared bias ($0.25$).

---

:: id=mean-squared-error-12 kp=mean-squared-error d=3 section=mean-squared-error-sec2
? A sample of $n = 25$ values has $\sigma^2 = 100$ and true mean $\mu = 20$. Which estimator has the smaller MSE: $\overline{X}$ or $0.9\overline{X}$?

1. $\overline{X}$, with MSE $4$ against $7.24$.
2. $0.9\overline{X}$, with MSE $3.24$ against $4$.
3. $0.9\overline{X}$, with MSE $7.24$ against $4$.
4. They tie at $4$.
5. $\overline{X}$, with MSE $4$ against $3.24$.

**Correct:** 1

**Solution:**
**Step:** The unshrunken mean is unbiased, so $\mathrm{MSE}(\overline{X}) = \sigma^2/n = 100/25 = 4$, whatever $\mu$ is.

**Step:** For $0.9\overline{X}$ the variance is $0.81 \times 4 = 3.24$ and the bias is $(0.9 - 1)(20) = -2$, so the squared bias is $4$.

**Step:** $\mathrm{MSE}(0.9\overline{X}) = 3.24 + 4 = 7.24$, which is larger than $4$.

**Step:** So $\overline{X}$ wins at $\mu = 20$. At $\mu = 5$ the shrunken mean won, so the winner flips as $\mu$ grows, because the bias grows with $\mu$. Option 2 forgets the bias term.

---

:: id=mean-squared-error-13 kp=mean-squared-error d=3 section=mean-squared-error-sec2
? A sample of $n = 16$ values has $\sigma^2 = 100$ and true mean $\mu = 10$. Find the MSE of $\hat\Theta = 0.9\overline{X}$. Give your answer to four decimal places.

**Answer:** 6.0625
**Tolerance:** 0.0005

**Solution:**
**Step:** $\mathrm{MSE} = a^2\sigma^2/n + (a - 1)^2\mu^2$ with $a = 0.9$, the variance plus the squared bias.

**Step:** The variance is $0.81 \times 100/16 = 0.81 \times 6.25 = 5.0625$.

**Step:** The bias is $(0.9 - 1)(10) = -1$, so the squared bias is $1$.

**Step:** $\mathrm{MSE} = 5.0625 + 1 = 6.0625$, just below $\overline{X}$'s $6.25$.

---

:: id=mean-squared-error-14 kp=mean-squared-error d=4 section=mean-squared-error-sec2
? Let $\overline{X}$ be a sample mean with variance $\sigma^2/n$ and consider the shrunken mean $0.9\overline{X}$ as the true mean $\mu$ varies. Which statements are true?

I. $V(0.9\overline{X})$ does not depend on $\mu$.

II. $\mathrm{MSE}(0.9\overline{X})$ increases as $|\mu|$ increases.

III. $\mathrm{MSE}(\overline{X})$ increases as $|\mu|$ increases.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall $V(0.9\overline{X}) = 0.81\sigma^2/n$, $\mathrm{Bias} = -0.1\mu$, and $\mathrm{MSE}(0.9\overline{X}) = 0.81\sigma^2/n + 0.01\mu^2$.

**Step:** Statement I: the variance $0.81\sigma^2/n$ has no $\mu$ in it. True.

**Step:** Statement II: the squared bias $0.01\mu^2$ grows with $|\mu|$, so the MSE does too. True.

**Step:** Statement III: $\overline{X}$ is unbiased, so its MSE is $\sigma^2/n$, the same for every $\mu$. False. The answer is I and II only.

---

:: id=mean-squared-error-15 kp=mean-squared-error d=2 section=mean-squared-error-sec3
? An unbiased estimator has variance $13$. A competitor has variance $4$ and a bias $b$. Find the largest $|b|$ for which the competitor's MSE is no larger than $13$.

**Answer:** 3

**Solution:**
**Step:** The competitor's MSE is $4 + b^2$, and the unbiased estimator's is $13$. The competitor is at least as good when $4 + b^2 \le 13$.

**Step:** Subtract $4$: $b^2 \le 9$, which is the variance the competitor saves.

**Step:** Take square roots: $|b| \le 3$, so the largest bias is $3$.

---

:: id=mean-squared-error-16 kp=mean-squared-error d=3 section=mean-squared-error-sec3
? An unbiased estimator has variance $25$. A competitor has variance $9$ and bias $b$. Find the largest $|b|$ for which the competitor's MSE is no larger than that of the unbiased estimator.

**Answer:** 4

**Solution:**
**Step:** The biased estimator wins or ties when $V_{\text{unb}} - V_b \ge \mathrm{Bias}^2$: the variance it saves must cover the squared bias.

**Step:** The saving is $25 - 9 = 16$.

**Step:** So the condition is $b^2 \le 16$, and taking square roots gives $|b| \le \sqrt{16} = 4$.

**Step:** Check at $b = 4$: $9 + 16 = 25$, which ties the unbiased MSE of $25$.

---

:: id=mean-squared-error-17 kp=mean-squared-error d=3 section=mean-squared-error-sec3
? An unbiased estimator has variance $10$. A competitor has bias $2$ and variance $1$. By how much is the competitor's MSE smaller than the unbiased estimator's?

**Answer:** 5

**Solution:**
**Step:** Find both MSEs with $\mathrm{MSE} = V + \mathrm{Bias}^2$. The unbiased one has $\mathrm{MSE} = 10$.

**Step:** The competitor has $\mathrm{MSE} = 1 + 2^2 = 5$.

**Step:** The difference is $10 - 5 = 5$, so the biased estimator is clearly better here.

**Step:** The reason is the break-even rule: it saves $10 - 1 = 9$ of variance and pays only $2^2 = 4$ in squared bias, a net gain of $5$.

---

:: id=mean-squared-error-18 kp=mean-squared-error d=3 section=mean-squared-error-sec3
? An unbiased estimator has variance $8$. A competitor has bias $2$ and variance $5$. Which statement is correct?

1. The unbiased estimator is better, because its MSE $8$ is smaller than $9$.
2. The competitor is better, because its variance $5$ is smaller than $8$.
3. The competitor is better, because its MSE is $5 + 2 = 7$.
4. They have equal MSE.
5. The competitor is better, because biased estimators always have smaller MSE.

**Correct:** 1

**Solution:**
**Step:** A biased estimator wins only when the variance it saves exceeds its squared bias: $V_{\text{unb}} - V_b > \mathrm{Bias}^2$. We compare MSEs directly.

**Step:** The unbiased one has $\mathrm{MSE} = 8$, and the competitor has $5 + 2^2 = 9$.

**Step:** Since $9 > 8$, the unbiased estimator is better. Equivalently, the variance saved is only $3$, which is less than the squared bias $4$.

**Step:** Option 3 forgets to square the bias, option 2 looks only at variance, and option 5 is false in general.

---

:: id=mean-squared-error-19 kp=mean-squared-error d=5 section=mean-squared-error-sec3
? A sample of $n = 16$ values has $\sigma^2 = 100$. The shrunken mean $0.9\overline{X}$ and $\overline{X}$ have the same MSE at one positive value of $\mu$. Find it. Round to one decimal place.

**Answer:** 10.9
**Tolerance:** 0.05

**Solution:**
**Step:** $\mathrm{MSE}(\overline{X}) = \sigma^2/n = 6.25$ for every $\mu$, and $\mathrm{MSE}(0.9\overline{X}) = 0.81 \times 6.25 + (0.1\mu)^2 = 5.0625 + 0.01\mu^2$.

**Step:** Set them equal: $5.0625 + 0.01\mu^2 = 6.25$, so $0.01\mu^2 = 1.1875$.

**Step:** Then $\mu^2 = 118.75$ and $\mu = \sqrt{118.75} \approx 10.9$.

**Step:** For $\mu$ below $10.9$ the shrunken mean wins, and above it $\overline{X}$ wins. This matches the earlier comparison: at $\mu = 10$ the shrunken mean is slightly better ($6.0625$), and at $\mu = 20$ it loses.

**Step:** The saved variance ($6.25 - 5.0625 = 1.1875$) equals the squared bias $0.01\mu^2$ at exactly the break-even point.

---

:: id=mean-squared-error-20 kp=mean-squared-error d=4 section=mean-squared-error-sec3
? An unbiased estimator has variance $5$. A competitor has bias $1$ and the same MSE as the unbiased estimator. Find the competitor's variance.

**Answer:** 4

**Solution:**
**Step:** The unbiased estimator has $\mathrm{MSE} = V = 5$. The competitor must have $V_b + \mathrm{Bias}^2 = 5$.

**Step:** The squared bias of the competitor is $1^2 = 1$.

**Step:** Solve for the variance: $V_b = 5 - 1 = 4$.

**Step:** Check: the variance saved is $5 - 4 = 1$, which equals the squared bias, the break-even condition.

---

:: id=mean-squared-error-21 kp=mean-squared-error d=2 section=mean-squared-error-sec3
? Five estimates of the same $\theta$ land in a tight cluster, but the whole cluster sits about $3$ units below $\theta$. Which description fits this estimator?

1. Low bias and low variance
2. Low bias and high variance
3. High bias and low variance
4. High bias and high variance
5. Unbiased with a large MSE

**Correct:** 3

**Solution:**
**Step:** The bias describes where the cluster is centred relative to $\theta$, and the variance describes how spread out the cluster is.

**Step:** The estimates sit close together, so the variance is low. They are centred well away from $\theta$ (about $3$ below), so the bias is high.

**Step:** So the estimator has high bias and low variance. Its MSE is roughly $3^2 = 9$ plus a small variance, which comes almost entirely from the bias.

**Step:** Taking more samples and averaging would not fix this: averaging shrinks variance but leaves the bias.

---

:: id=mean-squared-error-22 kp=mean-squared-error d=4 section=mean-squared-error-sec3
? Each of $100$ independent estimators has bias $-2$ and variance $25$. Find the bias and the variance of their average.

**Input:** bias of the average:
**Answer:** -2
**Input:** variance of the average:
**Answer:** 0.25

**Solution:**
**Step:** The expectation of an average is the average of the expectations. Every estimator has expectation $\theta - 2$, so the average has the same expectation and the same bias, $-2$.

**Step:** The variance of an average of $100$ independent values with common variance $25$ is $25/100 = 0.25$.

**Step:** The variance dropped by a factor of $100$, but the bias did not change at all. Bias does not average out, variance does.

**Step:** Consequently the MSE of the average is $0.25 + 4 = 4.25$, which is nearly all bias.

---

:: id=mean-squared-error-23 kp=mean-squared-error d=3 section=mean-squared-error-sec4
? A normal population has $\sigma^2 = 4$ and a sample has $n = 8$. Find $\mathrm{MSE}(\hat\sigma^2)$ for the divide-by-$n$ estimator.

**Answer:** 3.75

**Solution:**
**Step:** For a normal population the divide-by-$n$ estimator has $\mathrm{MSE}(\hat\sigma^2) = \dfrac{(2n-1)\sigma^4}{n^2}$. It combines the variance $2(n-1)\sigma^4/n^2$ and the squared bias $\sigma^4/n^2$.

**Step:** The constants are $\sigma^4 = 4^2 = 16$, $2n - 1 = 15$ and $n^2 = 64$.

**Step:** Substitute: $\mathrm{MSE} = 15 \times 16/64 = 240/64 = 3.75$.

**Step:** Check the pieces: the variance is $2 \times 7 \times 16/64 = 3.5$ and the squared bias is $(4/8)^2 = 0.25$, which add to $3.75$.

---

:: id=mean-squared-error-24 kp=mean-squared-error d=3 section=mean-squared-error-sec4
? A normal population has $\sigma^2 = 6$ and a sample has $n = 6$. Find $\mathrm{MSE}(S^2)$.

**Answer:** 14.4

**Solution:**
**Step:** $S^2$ is unbiased, so its MSE is its variance. For a normal population $V(S^2) = \dfrac{2\sigma^4}{n-1}$.

**Step:** The constants are $\sigma^4 = 6^2 = 36$ and $n - 1 = 5$.

**Step:** Substitute: $\mathrm{MSE}(S^2) = 2 \times 36/5 = 72/5 = 14.4$.

**Step:** For comparison, the divide-by-$n$ estimator has $\mathrm{MSE} = 11 \times 36/36 = 11$, which is smaller, as the break-even rule predicts.

---

:: id=mean-squared-error-25 kp=mean-squared-error d=4 section=mean-squared-error-sec4
? A normal population is sampled with $n = 10$. In units of $\sigma^4$, $\mathrm{MSE}(S^2) = 2/9 \approx 0.2222$. Which statement about the divide-by-$n$ estimator $\hat\sigma^2$ is correct?

1. Its MSE is larger, because it is biased.
2. Its MSE is $0.19\sigma^4$, smaller than that of $S^2$, because the variance it saves exceeds its squared bias.
3. Its MSE equals that of $S^2$, because the bias vanishes for $n = 10$.
4. Its MSE is $0.19\sigma^4$, but $S^2$ is still better because it is unbiased.
5. Its MSE is $0.1\sigma^4$, the squared bias alone.

**Correct:** 2

**Solution:**
**Step:** For a normal population $\mathrm{MSE}(\hat\sigma^2) = (2n-1)\sigma^4/n^2$. With $n = 10$ this is $19\sigma^4/100 = 0.19\sigma^4$.

**Step:** Compare with $\mathrm{MSE}(S^2) = 2\sigma^4/9 \approx 0.2222\sigma^4$. Since $0.19 < 0.2222$, the biased estimator has the smaller MSE.

**Step:** The reason is the break-even rule: the variance saved, $0.2222 - 0.18 = 0.0422$, exceeds the squared bias $\sigma^4/100 = 0.01$.

**Step:** Option 4 treats unbiasedness as decisive, but the MSE decides. Option 5 forgets the variance. We still use $S^2$ in practice because the gain is small and the bias fades as $n$ grows.
