:: id=mle-properties-01 kp=mle-properties d=1 section=mle-properties-sec1
? For a normal sample the maximum likelihood estimate of the variance is $\hat\sigma^2 = 2.25$. Find the maximum likelihood estimate of the standard deviation $\sigma$.

**Answer:** 1.5

**Solution:**
**Step:** The invariance property says that if $\hat\theta$ is the MLE of $\theta$, then the MLE of $h(\theta)$ is $h(\hat\theta)$.
**Step:** The standard deviation is $\sigma = \sqrt{\sigma^2}$, so $\hat\sigma = \sqrt{\hat\sigma^2}$.
**Step:** $\hat\sigma = \sqrt{2.25} = 1.5$.

---

:: id=mle-properties-02 kp=mle-properties d=1 section=mle-properties-sec1
? A sample of measurement errors is modeled as normal and the MLE of the variance is $\hat\sigma^2 = 0.09$ (in mm$^2$). Find the maximum likelihood estimate of $\sigma$ in mm.

**Answer:** 0.3

**Solution:**
**Step:** By invariance the MLE of a function $h(\theta)$ is $h(\hat\theta)$, so we apply the square root to the MLE of the variance.
**Step:** Take the square root of the given value: $\hat\sigma = \sqrt{0.09}$. Since $0.3 \cdot 0.3 = 0.09$, the root is $0.3$.
**Step:** So $\hat\sigma = 0.3$ mm. The units fit: a variance in mm$^2$ gives a standard deviation in mm.

---

:: id=mle-properties-03 kp=mle-properties d=1 section=mle-properties-sec1
? Times between arrivals are modeled as exponential, and the MLE of the rate is $\hat\lambda = 0.25$ arrivals per minute. Find the maximum likelihood estimate of the mean time between arrivals, $1/\lambda$, in minutes.

**Answer:** 4

**Solution:**
**Step:** The mean of an exponential variable with rate $\lambda$ is $1/\lambda$. By invariance, the MLE of $1/\lambda$ is $1/\hat\lambda$.
**Step:** Substitute the given rate: $\dfrac{1}{0.25} = 4$.
**Step:** So the estimated mean time between arrivals is $4$ minutes, which is also the sample mean $\bar{x}$ because $\hat\lambda = 1/\bar{x}$.

---

:: id=mle-properties-04 kp=mle-properties d=2 section=mle-properties-sec1
? A Bernoulli sample has MLE $\hat p = 0.3$. Find the maximum likelihood estimate of $p^2$, the probability that two independent trials both succeed.

**Answer:** 0.09

**Solution:**
**Step:** By invariance, the MLE of $h(p) = p^2$ is $h(\hat p) = \hat p^{\,2}$. We do not need to re-derive anything from a likelihood in terms of $p^2$.
**Step:** $\hat p^{\,2} = 0.3^2 = 0.09$.
**Step:** Note that this is $\hat p$ squared, not the MLE of a new Bernoulli parameter: $p^2$ is a function of $p$ and the rule handles it.

---

:: id=mle-properties-05 kp=mle-properties d=2 section=mle-properties-sec1
? A Poisson sample has MLE $\hat\lambda = 2$. The probability of no events in a period is $P(X = 0) = e^{-\lambda}$. Find the maximum likelihood estimate of $P(X=0)$, rounded to four decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0005

**Solution:**
**Step:** The parameter of interest is $h(\lambda) = e^{-\lambda}$. By invariance, its MLE is $h(\hat\lambda) = e^{-\hat\lambda}$.
**Step:** Substitute $\hat\lambda = 2$: $e^{-2} \approx 0.1353$.
**Step:** Sanity check: a probability must lie in $[0,1]$, and $0.135$ does. A rate of $2$ events per period makes zero events fairly unlikely, which matches.

---

:: id=mle-properties-06 kp=mle-properties d=2 section=mle-properties-sec1
? A Bernoulli sample has MLE $\hat p = 0.2$. The odds of success are $\dfrac{p}{1-p}$. Find the maximum likelihood estimate of the odds.

**Answer:** 0.25

**Solution:**
**Step:** The odds are the function $h(p) = \dfrac{p}{1-p}$ of the parameter. By invariance, the MLE of the odds is $h(\hat p) = \dfrac{\hat p}{1-\hat p}$.
**Step:** Substituting $\hat p = 0.2$: $\dfrac{0.2}{0.8} = 0.25$.
**Step:** That means one success for every four failures, which matches a success probability of $0.2$.

---

:: id=mle-properties-07 kp=mle-properties d=3 section=mle-properties-sec1
? A Bernoulli sample has MLE $\hat p = 0.4$. The variance of a single Bernoulli trial is $p(1-p)$. Find the maximum likelihood estimate of this variance.

**Answer:** 0.24

**Solution:**
**Step:** The variance is the function $h(p) = p(1-p)$ of the unknown parameter. The invariance property says its MLE is $h(\hat p)$.
**Step:** So we substitute the MLE directly: $\hat p(1-\hat p) = 0.4\cdot 0.6$.
**Step:** Multiplying gives $0.4 \cdot 0.6 = 0.24$, which is the estimate.
**Step:** Check: the function $p(1-p)$ has maximum $0.25$ at $p = 0.5$, so the estimate $0.24$ is close to the largest possible value, consistent with $\hat p = 0.4$ being near $0.5$.

---

:: id=mle-properties-08 kp=mle-properties d=3 section=mle-properties-sec1
? An exponential sample of five lifetimes has $\sum x_i = 20$. Find the maximum likelihood estimate of $P(X > 2) = e^{-2\lambda}$, rounded to four decimal places.

**Answer:** 0.6065
**Tolerance:** 0.0005

**Solution:**
**Step:** First find the MLE of the parameter. For an exponential sample $\hat\lambda = \dfrac{n}{\sum x_i} = \dfrac{1}{\bar{x}}$.
**Step:** With $n = 5$ and $\sum x_i = 20$ we get $\hat\lambda = \dfrac{5}{20} = 0.25$.
**Step:** The quantity of interest is $h(\lambda) = e^{-2\lambda}$. By invariance, its MLE is $e^{-2\hat\lambda}$.
**Step:** $e^{-2\cdot 0.25} = e^{-0.5} \approx 0.6065$.
**Step:** Check: the mean lifetime is $\bar{x} = 4$, so surviving beyond $2$ (half the mean) should be fairly likely, and $0.61$ is.

---

:: id=mle-properties-09 kp=mle-properties d=3 section=mle-properties-sec1
? A normal sample has $\hat\mu = 10$ and $\hat\sigma^2 = 4.84$. The coefficient of variation is $\sigma/\mu$. Find its maximum likelihood estimate.

**Answer:** 0.22

**Solution:**
**Step:** The quantity $h(\mu,\sigma^2) = \sqrt{\sigma^2}/\mu$ is a function of the two parameters. The invariance property extends to such functions: its MLE is $h(\hat\mu,\hat\sigma^2)$.
**Step:** First take the square root: $\hat\sigma = \sqrt{4.84} = 2.2$.
**Step:** Then divide by the MLE of the mean: $\dfrac{\hat\sigma}{\hat\mu} = \dfrac{2.2}{10} = 0.22$.
**Step:** Check the scale: the spread is about a fifth of the mean, which is a $22\%$ coefficient of variation.

---

:: id=mle-properties-10 kp=mle-properties d=4 section=mle-properties-sec1
? A normal sample of $n = 10$ values has mean $\bar{x} = 5$ and $\sum(x_i-\bar{x})^2 = 36$. Find the maximum likelihood estimate of the coefficient of variation $\sigma/\mu$, rounded to four decimal places.

**Answer:** 0.3795
**Tolerance:** 0.0005

**Solution:**
**Step:** We need the MLEs of $\mu$ and $\sigma^2$ first. They are $\hat\mu = \bar{x}$ and $\hat\sigma^2 = \dfrac1n\sum(x_i-\bar{x})^2$, with division by $n$.
**Step:** So $\hat\mu = 5$ and $\hat\sigma^2 = \dfrac{36}{10} = 3.6$.
**Step:** By invariance, $\widehat{\sigma/\mu} = \dfrac{\sqrt{\hat\sigma^2}}{\hat\mu}$. We have $\sqrt{3.6} \approx 1.8974$.
**Step:** Then $\dfrac{1.8974}{5} \approx 0.3795$.
**Step:** Watch the denominator: using $s^2 = 36/9 = 4$ would give $0.4$, which is not the MLE-based answer.

---

:: id=mle-properties-11 kp=mle-properties d=1 section=mle-properties-sec2
? A normal sample has size $n = 10$ and the population variance is $\sigma^2 = 25$. Find $E(\hat\sigma^2)$ for the maximum likelihood estimator of the variance.

**Answer:** 22.5

**Solution:**
**Step:** The MLE $\hat\sigma^2$ divides by $n$ instead of $n-1$, which gives $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$.
**Step:** With $n = 10$ and $\sigma^2 = 25$: $E(\hat\sigma^2) = \dfrac{9}{10}\cdot 25 = 22.5$.
**Step:** This is below the true value $25$, so the MLE underestimates the variance on average.

---

:: id=mle-properties-12 kp=mle-properties d=1 section=mle-properties-sec2
? A normal sample has size $n = 5$ and the population variance is $\sigma^2 = 10$. Find $E(\hat\sigma^2)$ for the MLE of the variance.

**Answer:** 8

**Solution:**
**Step:** For the normal variance MLE, $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$.
**Step:** With $n = 5$ and $\sigma^2 = 10$: $\dfrac{4}{5}\cdot 10 = 8$.
**Step:** The result is smaller than $\sigma^2 = 10$, since dividing by $n$ rather than $n-1$ makes the estimator too small on average.

---

:: id=mle-properties-13 kp=mle-properties d=2 section=mle-properties-sec2
? A normal sample has size $n = 20$ and the population variance is $\sigma^2 = 40$. Find the bias of the maximum likelihood estimator $\hat\sigma^2$, that is $E(\hat\sigma^2) - \sigma^2$.

**Answer:** -2

**Solution:**
**Step:** The bias is $\text{Bias}(\hat\sigma^2) = E(\hat\sigma^2) - \sigma^2$. For the MLE, $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$, so the bias simplifies to $-\dfrac{\sigma^2}{n}$.
**Step:** With $\sigma^2 = 40$ and $n = 20$: the bias is $-\dfrac{40}{20} = -2$.
**Step:** Check by the long route: $E(\hat\sigma^2) = \dfrac{19}{20}\cdot 40 = 38$, and $38 - 40 = -2$. The negative sign means it underestimates.

---

:: id=mle-properties-14 kp=mle-properties d=2 section=mle-properties-sec2
? A normal sample has size $n = 8$ and the population variance is $\sigma^2 = 20$. Find the bias of the maximum likelihood estimator $\hat\sigma^2$.

**Answer:** -2.5

**Solution:**
**Step:** The bias of the MLE of a normal variance is $E(\hat\sigma^2) - \sigma^2 = -\dfrac{\sigma^2}{n}$.
**Step:** With $\sigma^2 = 20$ and $n = 8$: $-\dfrac{20}{8} = -2.5$.
**Step:** The negative sign means the estimator is biased low: on average it underestimates the variance by $2.5$, because it divides by $n$ rather than $n-1$.

---

:: id=mle-properties-15 kp=mle-properties d=2 section=mle-properties-sec2
? A normal sample of four values is $3, 5, 6, 10$. Find the MLE $\hat\sigma^2$ and the sample variance $s^2$, rounding each to three decimal places.

**Input:** $\hat\sigma^2$:
**Answer:** 6.5
**Input:** $s^2$:
**Answer:** 8.667
**Tolerance:** 0.001

**Solution:**
**Step:** Both estimators use the sum of squared deviations $\sum(x_i-\bar{x})^2$. The MLE divides it by $n$ and the sample variance divides it by $n-1$.
**Step:** The mean is $\bar{x} = \dfrac{3+5+6+10}{4} = 6$. The squared deviations are $9, 1, 0, 16$, which add up to $26$.
**Step:** The MLE is $\hat\sigma^2 = \dfrac{26}{4} = 6.5$.
**Step:** The sample variance is $s^2 = \dfrac{26}{3} \approx 8.667$.
**Step:** Check: $\hat\sigma^2 = \dfrac{n-1}{n}s^2 = \dfrac34\cdot 8.667 = 6.5$, so the two are consistent.

---

:: id=mle-properties-16 kp=mle-properties d=3 section=mle-properties-sec2
? A normal sample of size $n = 10$ has MLE $\hat\sigma^2 = 7.2$. Find the sample variance $s^2$ of the same data.

**Answer:** 8

**Solution:**
**Step:** Both estimators come from the same sum of squared deviations $Q = \sum(x_i-\bar{x})^2$: $\hat\sigma^2 = Q/n$ and $s^2 = Q/(n-1)$. So $s^2 = \dfrac{n}{n-1}\hat\sigma^2$.
**Step:** Recover $Q$ first: $Q = n\hat\sigma^2 = 10\cdot 7.2 = 72$.
**Step:** Then divide by $n - 1 = 9$: $s^2 = \dfrac{72}{9} = 8$.
**Step:** Check: $s^2$ must be larger than $\hat\sigma^2$ since it divides by a smaller number, and $8 > 7.2$.

---

:: id=mle-properties-17 kp=mle-properties d=3 section=mle-properties-sec2
? A normal sample of size $n = 6$ has sample variance $s^2 = 12$. Find the maximum likelihood estimate $\hat\sigma^2$ of the same data.

**Answer:** 10

**Solution:**
**Step:** The two estimators share the sum of squared deviations $Q$: $s^2 = Q/(n-1)$ and $\hat\sigma^2 = Q/n$. Hence $\hat\sigma^2 = \dfrac{n-1}{n}s^2$.
**Step:** Recover $Q$: $Q = (n-1)s^2 = 5\cdot 12 = 60$.
**Step:** Divide by $n = 6$: $\hat\sigma^2 = \dfrac{60}{6} = 10$.
**Step:** Check: the MLE must be smaller than $s^2 = 12$, and $10 < 12$.

---

:: id=mle-properties-19 kp=mle-properties d=4 section=mle-properties-sec2
? For a normal population with $\sigma^2 = 25$, the bias of the MLE $\hat\sigma^2$ is $-0.5$. Find the sample size $n$.

**Answer:** 50

**Solution:**
**Step:** The bias of the normal variance MLE is $-\dfrac{\sigma^2}{n}$. We are given the bias and $\sigma^2$, so we solve for $n$.
**Step:** Set $-\dfrac{25}{n} = -0.5$, which gives $\dfrac{25}{n} = 0.5$.
**Step:** Multiply both sides by $n$ and divide by $0.5$: $n = \dfrac{25}{0.5} = 50$.
**Step:** Check: with $n = 50$ the bias is $-25/50 = -0.5$. Halving $n$ would double the size of the bias, because the bias is proportional to $1/n$.

---

:: id=mle-properties-18 kp=mle-properties d=3 section=mle-properties-sec3
? A Poisson sample of size $n$ has rate $\lambda$. The MLE is $\hat\lambda = \bar{x}$ with variance $V(\hat\lambda) = \lambda/n$, and the Cramér–Rao lower bound for $\lambda$ is also $\lambda/n$. Which statement is correct?

1. $\hat\lambda$ is unbiased and its variance equals the bound, so no unbiased estimator of $\lambda$ has a smaller variance.
2. $\hat\lambda$ is unbiased, but some other unbiased estimator has a variance below $\lambda/n$.
3. $\hat\lambda$ is biased low, like the MLE of a normal variance.
4. The bound does not apply to a Poisson sample, so nothing can be said about $\hat\lambda$.
5. The variance of $\hat\lambda$ is $\lambda^2/n$, which is above the bound.

**Correct:** 1

**Solution:**
**Step:** The Cramér–Rao lower bound is the smallest variance that any unbiased estimator can have. An unbiased estimator whose variance equals the bound cannot be beaten.
**Step:** Here $E(\bar{X}) = \lambda$, so $\hat\lambda$ is unbiased, and $V(\bar{X}) = \dfrac{\lambda}{n}$ equals the bound. So statement 1 is true.
**Step:** Statement 2 contradicts the meaning of the bound. Statement 3 is false because $E(\bar X) = \lambda$ exactly, so there is no bias. Statement 4 is false because the Poisson bound is exactly $\lambda/n$.
**Step:** Statement 5 is false because the variance of a Poisson variable is $\lambda$, not $\lambda^2$, so $V(\bar{X}) = \lambda/n$.

---

:: id=mle-properties-20 kp=mle-properties d=1 section=mle-properties-sec3
? A Bernoulli sample of size $n = 100$ has true success probability $p = 0.3$. Find the Cramér–Rao lower bound for estimating $p$.

**Answer:** 0.0021

**Solution:**
**Step:** For a Bernoulli sample the Cramér–Rao lower bound is $\text{CRLB} = \dfrac{p(1-p)}{n}$.
**Step:** Here $p = 0.3$, so $1 - p = 0.7$, and $n = 100$. The numerator is $0.3\cdot 0.7 = 0.21$.
**Step:** Divide by $n$: $\dfrac{0.21}{100} = 0.0021$. This is the smallest variance any unbiased estimator of $p$ can have.

---

:: id=mle-properties-21 kp=mle-properties d=2 section=mle-properties-sec3
? A Poisson sample of size $n = 50$ has true rate $\lambda = 4$. Find the Cramér–Rao lower bound for estimating $\lambda$.

**Answer:** 0.08

**Solution:**
**Step:** For a Poisson sample the Cramér–Rao lower bound is $\text{CRLB} = \dfrac{\lambda}{n}$.
**Step:** With $\lambda = 4$ and $n = 50$: $\dfrac{4}{50} = 0.08$.
**Step:** The MLE $\hat\lambda = \bar{x}$ has exactly this variance, so no unbiased estimator of $\lambda$ can do better.

---

:: id=mle-properties-22 kp=mle-properties d=2 section=mle-properties-sec3
? A Bernoulli sample of size $n = 40$ has true success probability $p = 0.5$. Find the Cramér–Rao lower bound for estimating $p$.

**Answer:** 0.00625
**Tolerance:** 0.000005

**Solution:**
**Step:** For a Bernoulli sample the bound is $\text{CRLB} = \dfrac{p(1-p)}{n}$.
**Step:** With $p = 0.5$ and $n = 40$: $\dfrac{0.5\cdot 0.5}{40} = \dfrac{0.25}{40} = 0.00625$.
**Step:** Note that $p = 0.5$ makes $p(1-p)$ as large as it can be, so for a given $n$ the bound is largest here. A proportion near $0.5$ is the hardest to estimate precisely.

---

:: id=mle-properties-23 kp=mle-properties d=3 section=mle-properties-sec3
? A Poisson sample of size $n = 25$ has true rate $\lambda = 9$. For large samples $\hat\lambda \approx N(\lambda, \text{CRLB})$. Find the standard deviation of $\hat\lambda$ in this approximation.

**Answer:** 0.6

**Solution:**
**Step:** The approximate variance of the MLE is the Cramér–Rao lower bound, which for a Poisson sample is $\dfrac{\lambda}{n}$. The standard deviation is its square root.
**Step:** With $\lambda = 9$ and $n = 25$ the variance is $\dfrac{9}{25} = 0.36$.
**Step:** The standard deviation is $\sqrt{0.36} = 0.6$.
**Step:** Check: with $\lambda = 9$, a single observation has standard deviation $3$. Averaging $25$ of them divides this by $\sqrt{25} = 5$, giving $0.6$. The two routes agree.

---

:: id=mle-properties-24 kp=mle-properties d=4 section=mle-properties-sec3
? A Bernoulli sample of size $n = 500$ has true success probability $p = 0.24$. For large samples $\hat p \approx N(p, \text{CRLB})$. Find the standard deviation of $\hat p$ in this approximation, rounded to four decimal places.

**Answer:** 0.0191
**Tolerance:** 0.00005

**Solution:**
**Step:** For a Bernoulli sample, $\text{CRLB} = \dfrac{p(1-p)}{n}$ is the variance in the normal approximation, and the standard deviation is its square root.
**Step:** The variance is $\dfrac{0.24\cdot 0.76}{500} = \dfrac{0.1824}{500} = 0.0003648$.
**Step:** The standard deviation is $\sqrt{0.0003648} \approx 0.0191$.
**Step:** Interpretation: about $95\%$ of samples of this size give $\hat p$ within roughly $2 \times 0.0191 \approx 0.04$ of $0.24$, that is, between about $0.20$ and $0.28$. Larger $n$ shrinks the spread.

---

:: id=mle-properties-25 kp=mle-properties d=5 section=mle-properties-sec3
? Which statements about maximum likelihood estimators are true?

1. Under mild conditions, $\hat\theta$ gets closer to the true $\theta$ as the sample size grows.
2. $\hat\theta$ is exactly unbiased for every sample size $n$.
3. For large $n$, the variance of $\hat\theta$ is close to the Cramér–Rao lower bound.
4. For large $n$, the distribution of $\hat\theta$ is approximately normal.
5. If $\hat\theta$ is the MLE of $\theta$, then $\hat\theta^{\,2}$ is the MLE of $\theta^2$.

**Correct:** 1, 3, 4, 5

**Solution:**
**Step:** Statement 1 is true. This is **consistency**: with more data the MLE homes in on the true parameter.
**Step:** Statement 2 is false. An MLE is only *asymptotically* unbiased. The normal variance MLE has $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$, which is biased for every finite $n$.
**Step:** Statement 3 is true. This is **asymptotic efficiency**: for large $n$ the variance of the MLE reaches the smallest variance an unbiased estimator can have.
**Step:** Statement 4 is true. This is **asymptotic normality**: $\hat\theta \approx N(\theta, \text{CRLB})$ for large $n$.
**Step:** Statement 5 is true. This is **invariance**: the MLE of $h(\theta)$ is $h(\hat\theta)$, and here $h(\theta) = \theta^2$.
**Step:** The true statements are 1, 3, 4 and 5.
