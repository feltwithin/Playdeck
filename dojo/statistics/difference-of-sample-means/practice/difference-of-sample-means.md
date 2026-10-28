:: id=difference-of-sample-means-01 kp=difference-of-sample-means d=1 section=difference-of-sample-means-sec1
? Population $1$ has $\mu_1 = 40$ and $\sigma_1 = 6$, and population $2$ has $\mu_2 = 32$ and $\sigma_2 = 4$. Independent samples of $n_1 = 36$ and $n_2 = 64$ are taken. Find the mean and the variance of the approximate distribution of $\overline{X}_1 - \overline{X}_2$.

**Input:** mean:
**Answer:** 8
**Input:** variance:
**Answer:** 1.25

**Solution:**
**Step:** Both sample sizes are at least $30$, so by the CLT $\overline{X}_1 - \overline{X}_2 \approx N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$. The means subtract and the variances add.

**Step:** The mean is $\mu_1 - \mu_2 = 40 - 32 = 8$.

**Step:** The variance is $\dfrac{6^2}{36} + \dfrac{4^2}{64} = 1 + 0.25 = 1.25$.

---

:: id=difference-of-sample-means-02 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec1
? Independent samples of $n_1 = 54$ and $n_2 = 48$ are taken from two populations with standard deviations $\sigma_1 = 9$ and $\sigma_2 = 6$. Find the standard error of $\overline{X}_1 - \overline{X}_2$.

**Answer:** 1.5

**Solution:**
**Step:** The variance of the difference of two independent sample means is $\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}$, and the standard error is its square root. The population means are not needed.

**Step:** Compute each part: $\dfrac{81}{54} = 1.5$ and $\dfrac{36}{48} = 0.75$.

**Step:** The variances add: $1.5 + 0.75 = 2.25$.

**Step:** Take the square root: the standard error is $\sqrt{2.25} = 1.5$.

---

:: id=difference-of-sample-means-03 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec1
? Population $1$ has mean $20$ and variance $64$, and population $2$ has mean $27$ and variance $36$. Independent samples of $n_1 = 32$ and $n_2 = 36$ are taken. Find the mean and the variance of the approximate distribution of $\overline{X}_1 - \overline{X}_2$.

**Input:** mean:
**Answer:** -7
**Input:** variance:
**Answer:** 3

**Solution:**
**Step:** The difference is approximately $N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$, with both sample sizes at least $30$. Here the variances $\sigma_1^2 = 64$ and $\sigma_2^2 = 36$ are given directly, so we do not square anything.

**Step:** The mean keeps the order of the difference: $20 - 27 = -7$. It is negative because population $1$ has the smaller mean.

**Step:** The variance is $\dfrac{64}{32} + \dfrac{36}{36} = 2 + 1 = 3$, which is positive whatever the order.

---

:: id=difference-of-sample-means-04 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec1
? Two populations have standard deviations $\sigma_1 = 5$ and $\sigma_2 = 12$. Independent samples of the same size $n_1 = n_2 = 100$ are taken. Find the standard error of $\overline{X}_1 - \overline{X}_2$.

**Answer:** 1.3

**Solution:**
**Step:** The standard error of the difference is $\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}$. Do not subtract the two standard errors: it is the *variances* that add.

**Step:** Here $\dfrac{25}{100} + \dfrac{144}{100} = 0.25 + 1.44 = 1.69$.

**Step:** The standard error is $\sqrt{1.69} = 1.3$.

**Step:** Check: adding the two standard errors $0.5$ and $1.2$ would give $1.7$, which is too big. Variances add, so the combined spread is less than the sum of the spreads.

---

:: id=difference-of-sample-means-05 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec1
? Machine $1$ fills bags with mean $12.4$ g and standard deviation $1.2$ g, and machine $2$ with mean $12.1$ g and standard deviation $1.5$ g. Shapes are unknown. Independent samples of $36$ bags from machine $1$ and $45$ bags from machine $2$ are weighed. Find the mean and the standard error of $\overline{X}_1 - \overline{X}_2$.

**Input:** mean:
**Answer:** 0.3
**Input:** standard error:
**Answer:** 0.3

**Solution:**
**Step:** Both samples have at least $30$ bags, so $\overline{X}_1 - \overline{X}_2$ is approximately normal with mean $\mu_1 - \mu_2$ and variance $\sigma_1^2/n_1 + \sigma_2^2/n_2$.

**Step:** The mean is $12.4 - 12.1 = 0.3$ g.

**Step:** The two variance parts are $\dfrac{1.2^2}{36} = \dfrac{1.44}{36} = 0.04$ and $\dfrac{1.5^2}{45} = \dfrac{2.25}{45} = 0.05$. The variance is $0.04 + 0.05 = 0.09$.

**Step:** The standard error is $\sqrt{0.09} = 0.3$ g. By coincidence it equals the mean here.

---

:: id=difference-of-sample-means-06 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec1
? Brand A has mean life $18$ h and standard deviation $6$ h, and brand B has mean life $25$ h and standard deviation $8$ h. Independent samples of $45$ batteries of brand A and $80$ of brand B are tested. Find the mean and the variance of the approximate distribution of $\overline{X}_B - \overline{X}_A$ (B minus A).

**Input:** mean:
**Answer:** 7
**Input:** variance:
**Answer:** 1.6

**Solution:**
**Step:** The difference is taken as B minus A. Its approximate distribution is $N\!\left(\mu_B - \mu_A,\ \dfrac{\sigma_B^2}{n_B} + \dfrac{\sigma_A^2}{n_A}\right)$, because the means subtract in the stated order and the variances add.

**Step:** The mean is $\mu_B - \mu_A = 25 - 18 = 7$.

**Step:** The variance parts are $\dfrac{64}{80} = 0.8$ and $\dfrac{36}{45} = 0.8$, so the variance is $0.8 + 0.8 = 1.6$.

**Step:** Reversing the order of the difference flips the sign of the mean but does not change the variance. For A minus B the mean would be $-7$ and the variance still $1.6$.

---

:: id=difference-of-sample-means-07 kp=difference-of-sample-means d=4 section=difference-of-sample-means-sec1
? Two populations have standard deviations $\sigma_1 = 6$ and $\sigma_2 = 8$. Independent samples of the same size $n$ are taken from each, and the standard error of $\overline{X}_1 - \overline{X}_2$ is $1$. Find $n$.

**Answer:** 100

**Solution:**
**Step:** With equal sample sizes $n$, the variance of the difference is $\dfrac{\sigma_1^2}{n} + \dfrac{\sigma_2^2}{n} = \dfrac{\sigma_1^2 + \sigma_2^2}{n}$, and the standard error is the square root of this.

**Step:** Substitute: $\sigma_1^2 + \sigma_2^2 = 36 + 64 = 100$, so the standard error is $\sqrt{100/n}$.

**Step:** Set it equal to $1$. Squaring both sides gives $\dfrac{100}{n} = 1$.

**Step:** Solving gives $n = 100$ for each sample, and this is a legitimate sample size because it is at least $30$.

**Step:** Check: with $n = 100$, both sample sizes are at least $30$, and the variance is $36/100 + 64/100 = 1$, so the standard error is $1$.

---

:: id=difference-of-sample-means-08 kp=difference-of-sample-means d=1 section=difference-of-sample-means-sec2
? Population $1$ has $\mu_1 = 15$ and $\sigma_1 = 6$, and population $2$ has $\mu_2 = 12$ and $\sigma_2 = 12$. Independent samples of $n_1 = 36$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 > 7$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** Both sample sizes are at least $30$, so $D = \overline{X}_1 - \overline{X}_2 \approx N(\mu_1 - \mu_2,\ \sigma_1^2/n_1 + \sigma_2^2/n_2)$. The mean is $15 - 12 = 3$.

**Step:** The variance is $\dfrac{36}{36} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** Standardize, centred at $3$: $z = (7 - 3)/2 = 2$.

**Step:** The event is an upper tail, so $P(D > 7) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: id=difference-of-sample-means-09 kp=difference-of-sample-means d=1 section=difference-of-sample-means-sec2
? Population $1$ has $\mu_1 = 30$ and $\sigma_1 = 4$, and population $2$ has $\mu_2 = 29$ and $\sigma_2 = 6$. Independent samples of $n_1 = 64$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 < 2$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** Both samples are large, so $D = \overline{X}_1 - \overline{X}_2$ is approximately normal. Its mean is $30 - 29 = 1$.

**Step:** Its variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** Standardize the limit, centred at the mean $1$: $z = (2 - 1)/1 = 1$, one standard error above the mean.

**Step:** The event is a lower tail, so $P(D < 2) \approx \Phi(1) = 0.8413$.

---

:: id=difference-of-sample-means-10 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec2
? Population $1$ has $\mu_1 = 22$ and $\sigma_1 = 8$, and population $2$ has $\mu_2 = 20$ and $\sigma_2 = 12$. Independent samples of $n_1 = 64$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 > 1$. Use $\Phi(0.5) = 0.6915$.

**Answer:** 0.6915
**Tolerance:** 0.001

**Solution:**
**Step:** For large independent samples, $D = \overline{X}_1 - \overline{X}_2 \approx N(\mu_1 - \mu_2,\ \sigma_1^2/n_1 + \sigma_2^2/n_2)$. The mean is $22 - 20 = 2$.

**Step:** The variance is $\dfrac{64}{64} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** $z = (1 - 2)/2 = -0.5$. The limit is *below* the mean, so the upper tail will be bigger than half.

**Step:** $P(D > 1) \approx 1 - \Phi(-0.5) = \Phi(0.5) = 0.6915$, using the symmetry of the normal curve.

---

:: id=difference-of-sample-means-11 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec2
? Population $1$ has $\mu_1 = 21.5$ and $\sigma_1 = 4$, and population $2$ has $\mu_2 = 20$ and $\sigma_2 = 6$. Independent samples of $n_1 = 64$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 > 3$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The difference $D$ is approximately normal. Its mean is $21.5 - 20 = 1.5$.

**Step:** Its variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** Standardize the limit, centred at the mean $1.5$: $z = (3 - 1.5)/1 = 1.5$, and the event is an upper tail.

**Step:** $P(D > 3) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: id=difference-of-sample-means-12 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec2
? Supplier $1$ delivers in $4.8$ days on average and supplier $2$ in $4.2$ days, and each has a standard deviation of $1.5$ days. Shapes are unknown. A sample of $50$ deliveries is recorded for each supplier, independently. Find the approximate probability that the sample mean for supplier $1$ exceeds that for supplier $2$ by more than $0.9$ days. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** We want $P(\overline{X}_1 - \overline{X}_2 > 0.9)$. Both samples have $50 \ge 30$ values, so $D$ is approximately normal with mean $\mu_1 - \mu_2 = 4.8 - 4.2 = 0.6$.

**Step:** The variance is $\dfrac{1.5^2}{50} + \dfrac{1.5^2}{50} = 0.045 + 0.045 = 0.09$, so the standard error is $0.3$.

**Step:** $z = (0.9 - 0.6)/0.3 = 1$.

**Step:** $P(D > 0.9) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

**Step:** Check: the true gap is $0.6$ days, and a gap bigger than $0.9$ days is one standard error above it, which should be rarer than half. It is.

---

:: id=difference-of-sample-means-13 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec3
? Population A has mean $50$ and standard deviation $6$, and population B has mean $48$ and standard deviation $4$. Independent samples of $48$ values from A and $64$ values from B are taken. Find the approximate probability that the sample mean of A is smaller than the sample mean of B. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The event $\overline{X}_A < \overline{X}_B$ is the same as $\overline{X}_A - \overline{X}_B < 0$, so we use the distribution of $D = \overline{X}_A - \overline{X}_B$ and the limit $0$.

**Step:** The mean of $D$ is $50 - 48 = 2$. Its variance is $\dfrac{36}{48} + \dfrac{16}{64} = 0.75 + 0.25 = 1$, so the standard error is $1$.

**Step:** Standardize the limit $0$, centred at the mean $2$: $z = (0 - 2)/1 = -2$, so the limit lies two standard errors below the mean.

**Step:** $P(D < 0) \approx \Phi(-2) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: id=difference-of-sample-means-14 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec3
? Population $1$ has mean $20$ and standard deviation $4$, and population $2$ has mean $21$ and standard deviation $6$. Independent samples of $64$ and $48$ values are taken. Find the approximate probability that the sample mean of population $1$ is larger than the sample mean of population $2$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The event $\overline{X}_1 > \overline{X}_2$ means $D = \overline{X}_1 - \overline{X}_2 > 0$. The sample sizes are at least $30$, so $D$ is approximately normal.

**Step:** The mean of $D$ is $20 - 21 = -1$, and its variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** Standardize the limit $0$, centred at the mean $-1$: $z = (0 - (-1))/1 = 1$, one standard error above the mean.

**Step:** $P(D > 0) \approx 1 - \Phi(1) = 0.1587$. Population $1$ has the smaller mean, but its sample mean still comes out larger about $16\%$ of the time.

---

:: id=difference-of-sample-means-15 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec3
? Population $1$ has mean $60$ and standard deviation $8$, and population $2$ has mean $63$ and standard deviation $12$. Independent samples of $64$ and $48$ values are taken. Find the approximate probability that the sample mean of population $1$ exceeds that of population $2$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** We need $P(D > 0)$ with $D = \overline{X}_1 - \overline{X}_2$, which is approximately normal because both samples are large.

**Step:** The mean of $D$ is $60 - 63 = -3$. Its variance is $\dfrac{64}{64} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** $z = (0 - (-3))/2 = 1.5$.

**Step:** $P(D > 0) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

**Step:** Check: the limit $0$ lies $1.5$ standard errors above the mean $-3$, so a small upper-tail probability is what we expect.

---

:: id=difference-of-sample-means-16 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec3
? Brand A has mean life $54$ h and standard deviation $6$ h, and brand B has mean life $49$ h and standard deviation $12$ h. Shapes are unknown. Independent samples of $36$ batteries of brand A and $48$ of brand B are tested. Find the approximate probability that the sample mean of A is smaller than that of B. Use $\Phi(2.5) = 0.9938$.

**Answer:** 0.0062
**Tolerance:** 0.001

**Solution:**
**Step:** The event is $\overline{X}_A - \overline{X}_B < 0$. Both samples have at least $30$ values, so the difference is approximately normal.

**Step:** The mean of the difference is $54 - 49 = 5$, and its variance is $\dfrac{36}{36} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** Standardize the limit $0$, centred at the mean $5$: $z = (0 - 5)/2 = -2.5$, far below the mean.

**Step:** $P(D < 0) \approx \Phi(-2.5) = 1 - \Phi(2.5) = 1 - 0.9938 = 0.0062$.

**Step:** Check: a gap of $5$ h is two and a half standard errors, so it is very unlikely that brand A's sample comes out lower.

---

:: id=difference-of-sample-means-17 kp=difference-of-sample-means d=4 section=difference-of-sample-means-sec3
? Independent samples of $64$ and $48$ values are taken from populations with standard deviations $4$ and $6$. The probability that $\overline{X}_1 > \overline{X}_2$ is approximately $0.9772$. Find $\mu_1 - \mu_2$. Use $\Phi(2) = 0.9772$.

**Answer:** 2

**Solution:**
**Step:** We work backwards. The difference $D = \overline{X}_1 - \overline{X}_2$ is approximately $N(\delta,\ \text{variance})$, where $\delta = \mu_1 - \mu_2$. Its variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** The event is $D > 0$, so $z = \dfrac{0 - \delta}{1} = -\delta$ and $P(D > 0) = 1 - \Phi(-\delta) = \Phi(\delta)$.

**Step:** Set $\Phi(\delta) = 0.9772$. From $\Phi(2) = 0.9772$ we get $\delta = 2$.

**Step:** Check: with $\delta = 2$ and standard error $1$, the limit $0$ is two standard errors below the mean, and the probability of exceeding it is $0.9772$.

---

:: id=difference-of-sample-means-18 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec4
? Two populations have equal means $\mu_1 = \mu_2 = 30$, and independent samples of $64$ and $48$ values are taken from populations with standard deviations $4$ and $6$. Find the approximate probability that the sample means differ by less than $1$, that is $\left|\overline{X}_1 - \overline{X}_2\right| < 1$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|D| < 1$ means $-1 < D < 1$. With large independent samples, $D = \overline{X}_1 - \overline{X}_2$ is approximately normal.

**Step:** The mean is $30 - 30 = 0$, and the variance is $\dfrac{16}{64} + \dfrac{36}{48} = 1$, so the standard error is $1$.

**Step:** The limits standardize to $z = \pm 1$.

**Step:** $P \approx \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 = 2(0.8413) - 1 = 0.6826$.

---

:: id=difference-of-sample-means-19 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec4
? Population $1$ has mean $25$ and standard deviation $8$, and population $2$ has mean $24$ and standard deviation $12$. Independent samples of $64$ and $48$ values are taken. Find the approximate probability that $\left|\overline{X}_1 - \overline{X}_2\right| < 3$. Use $\Phi(1) = 0.8413$ and $\Phi(2) = 0.9772$.

**Answer:** 0.8185
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|D| < 3$ means $-3 < D < 3$. The difference is approximately normal with mean $25 - 24 = 1$.

**Step:** Its variance is $\dfrac{64}{64} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** Standardize both limits, centred at the mean $1$: $z = (-3 - 1)/2 = -2$ and $z = (3 - 1)/2 = 1$. They are not symmetric, because the interval is centred at $0$ but the difference is centred at $1$.

**Step:** $P \approx \Phi(1) - \Phi(-2) = 0.8413 - (1 - 0.9772) = 0.8413 - 0.0228 = 0.8185$.

---

:: id=difference-of-sample-means-20 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec4
? Two populations have equal means, and independent samples are taken so that $\overline{X}_1 - \overline{X}_2$ has standard error $1$. Find the approximate probability that the sample means differ by more than $2$, that is $\left|\overline{X}_1 - \overline{X}_2\right| > 2$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0456
**Tolerance:** 0.001

**Solution:**
**Step:** With equal means, $D = \overline{X}_1 - \overline{X}_2$ is approximately $N(0,\ 1)$. The event $|D| > 2$ has two parts: $D > 2$ and $D < -2$.

**Step:** The upper tail is $P(D > 2) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

**Step:** By symmetry the lower tail $P(D < -2)$ is also $0.0228$.

**Step:** The two tails together give $0.0228 + 0.0228 = 0.0456$.

**Step:** Check: this is $1 - 0.9544$, the complement of the probability of lying within two standard errors.

---

:: id=difference-of-sample-means-21 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec4
? Population $1$ has mean $12$ and standard deviation $8$, and population $2$ has mean $15$ and standard deviation $12$. Independent samples of $64$ and $48$ values are taken. Find the approximate probability that $-5 < \overline{X}_1 - \overline{X}_2 < -1$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** The difference $D$ is approximately normal with mean $12 - 15 = -3$.

**Step:** Its variance is $\dfrac{64}{64} + \dfrac{144}{48} = 1 + 3 = 4$, so the standard error is $2$.

**Step:** Standardize both limits, centred at $-3$: $z = (-5 - (-3))/2 = -1$ and $z = (-1 - (-3))/2 = 1$.

**Step:** $P \approx \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 = 2(0.8413) - 1 = 0.6826$. The interval is exactly one standard error either side of the mean $-3$.

---

:: id=difference-of-sample-means-22 kp=difference-of-sample-means d=4 section=difference-of-sample-means-sec4
? Independent samples of $54$ and $48$ values are taken from populations with standard deviations $9$ and $6$. Find the value $c$ such that the probability that $\overline{X}_1 - \overline{X}_2$ is within $c$ of the true difference $\mu_1 - \mu_2$ is approximately $0.9544$. Use $\Phi(2) = 0.9772$.

**Answer:** 3

**Solution:**
**Step:** "Within $c$ of the true difference" means $\left|D - (\mu_1 - \mu_2)\right| < c$, a symmetric interval around the mean of $D$. Such an interval has probability $2\Phi(z) - 1$, where $z = c/\text{SE}$.

**Step:** The standard error is $\sqrt{81/54 + 36/48} = \sqrt{1.5 + 0.75} = \sqrt{2.25} = 1.5$.

**Step:** Set $2\Phi(z) - 1 = 0.9544$, so $\Phi(z) = 0.9772$ and $z = 2$.

**Step:** Convert back: $c = z \times \text{SE} = 2 \times 1.5 = 3$.

**Step:** Check: three units is two standard errors, and about $95.4\%$ of a normal curve lies within two standard deviations of its mean.

---

:: id=difference-of-sample-means-23 kp=difference-of-sample-means d=5 section=difference-of-sample-means-sec2
? Population $1$ is normal with mean $10$ and standard deviation $1.5$, and population $2$ is normal with mean $8$ and standard deviation $3$. Independent samples of $n_1 = 9$ and $n_2 = 12$ are taken. Find the probability that $\overline{X}_1 - \overline{X}_2 > 3.5$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** Both sample sizes are below $30$, so the CLT alone would not justify a normal model. But both populations are normal, so each $\overline{X}_i$ is exactly normal, and the difference of independent normals is exactly normal. The distribution of $D$ is $N(\mu_1 - \mu_2,\ \sigma_1^2/n_1 + \sigma_2^2/n_2)$ for every $n_1, n_2$.

**Step:** The mean is $10 - 8 = 2$. The variance is $\dfrac{2.25}{9} + \dfrac{9}{12} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** Standardize the limit, centred at the mean $2$: $z = (3.5 - 2)/1 = 1.5$, and the event is an upper tail.

**Step:** $P(D > 3.5) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. This is now exact, not approximate.

**Step:** The conclusion is that the "$n \ge 30$" rule is only needed when the populations are not normal.

---

:: id=difference-of-sample-means-24 kp=difference-of-sample-means d=2 section=difference-of-sample-means-sec1
? Independent random samples of sizes $n_1$ and $n_2$ (both large) are taken from populations with means $\mu_1, \mu_2$ and variances $\sigma_1^2, \sigma_2^2$. Which is the approximate distribution of $\overline{X}_1 - \overline{X}_2$?

1. $N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} - \dfrac{\sigma_2^2}{n_2}\right)$
2. $N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$
3. $N\!\left(\mu_1 + \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$
4. $N\!\left(\mu_1 - \mu_2,\ \left(\dfrac{\sigma_1}{\sqrt{n_1}} - \dfrac{\sigma_2}{\sqrt{n_2}}\right)^2\right)$
5. $N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2 + \sigma_2^2}{n_1 + n_2}\right)$

**Correct:** 2

**Solution:**
**Step:** For independent variables the mean of a difference is the difference of the means, and the variance of a difference is the **sum** of the variances, because $\mathrm{Var}(-Y) = \mathrm{Var}(Y)$. Each sample mean has variance $\sigma_i^2/n_i$.

**Step:** So the mean is $\mu_1 - \mu_2$ and the variance is $\dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}$. That is option 2.

**Step:** Why the others fail: option 1 subtracts the variances, which could even be negative. Option 3 adds the means. Option 4 subtracts the standard errors before squaring, which makes the spread of the difference smaller than it should be. Option 5 pools the samples as if they came from one population.

---

:: id=difference-of-sample-means-25 kp=difference-of-sample-means d=3 section=difference-of-sample-means-sec1
? Which of the following are needed for $\overline{X}_1 - \overline{X}_2 \approx N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$ to hold for populations of unknown shape?

I. The two samples are independent of each other.

II. Both sample sizes are large, $n_1 \ge 30$ and $n_2 \ge 30$.

III. The two sample sizes are equal, $n_1 = n_2$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The formula uses two ingredients: that the variances of $\overline{X}_1$ and $\overline{X}_2$ add (which needs independence) and that each mean is approximately normal (which, for populations of unknown shape, needs a large sample by the CLT).

**Step:** Statement I is **needed**. If the samples were dependent, the variance of the difference would include a covariance term and the variances would not simply add.

**Step:** Statement II is **needed**. Without normal populations, the CLT needs both sample sizes to be large for each mean to be approximately normal.

**Step:** Statement III is **not needed**. The sample sizes may differ (they enter the formula as $n_1$ and $n_2$ separately), and so may the variances. So the answer is I and II only.
