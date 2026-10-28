---
topic: difference-of-sample-means
title: The difference of two sample means
order: 395
kps:
  - key: difference-of-sample-means
    title: "X̄₁ − X̄₂ ≈ N(μ₁ − μ₂, σ₁²/n₁ + σ₂²/n₂): means subtract, variances add; probabilities for the difference"
    prerequisites: [central-limit-theorem, combining-two-normals]
---

# Lesson: full
:: id=difference-of-sample-means-lesson minutes=20 title="The difference of two sample means"

## Comparing two samples
:: role=tutorial kp=difference-of-sample-means

Often we do not study one population but compare two: two production lines, two suppliers, two battery brands. We take an independent random sample from each and compare the sample means $\overline{X}_1$ and $\overline{X}_2$. The natural question is how far apart they are likely to be, so we need the distribution of the **difference** $\overline{X}_1 - \overline{X}_2$.

Population $1$ has mean $\mu_1$ and variance $\sigma_1^2$, and we draw $n_1$ values. Population $2$ has mean $\mu_2$ and variance $\sigma_2^2$, and we draw $n_2$ values. The two samples are **independent**. If $n_1 \ge 30$ and $n_2 \ge 30$, then by the CLT each sample mean is approximately normal, and so

$$\boxed{\overline{X}_1 - \overline{X}_2 \approx N\!\left(\mu_1 - \mu_2,\ \frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}\right)}$$

The **standard error** of the difference is the square root of the variance, $\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}$.

---

## Where the formula comes from
:: role=tutorial kp=difference-of-sample-means

Each part of the formula comes from a rule you already know.

- **The mean subtracts.** $E(\overline{X}_1 - \overline{X}_2) = E(\overline{X}_1) - E(\overline{X}_2) = \mu_1 - \mu_2$.
- **The variances add.** For independent variables, $\mathrm{Var}(\overline{X}_1 - \overline{X}_2) = \mathrm{Var}(\overline{X}_1) + (-1)^2\,\mathrm{Var}(\overline{X}_2) = \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}$. The minus sign is squared, so it disappears: taking a difference makes the result *less* certain, never more.
- **The shape is normal.** Each mean is approximately normal and a difference of independent normals is normal.

If both populations are themselves normal, the result is **exact** for every $n_1$ and $n_2$, so the condition $n \ge 30$ is only needed when the populations are not normal.

---

## Example: the mean and the spread of the difference
:: role=example kp=difference-of-sample-means id=difference-of-sample-means-sec1

Population $1$ has $\mu_1 = 30$ and $\sigma_1 = 10$, and population $2$ has $\mu_2 = 24$ and $\sigma_2 = 6$. Shapes are unknown. Independent samples of $n_1 = 50$ and $n_2 = 36$ are taken. Find the mean and the variance of the approximate distribution of $\overline{X}_1 - \overline{X}_2$.

**Step 1: check the CLT applies.** Both $n_1 = 50$ and $n_2 = 36$ are at least $30$, so $\overline{X}_1 - \overline{X}_2$ is approximately normal.

**Step 2: the mean.** The means subtract, in the order of the difference: $\mu_1 - \mu_2 = 30 - 24 = 6$.

**Step 3: the variance.** The variances of the two sample means add:

$$\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2} = \frac{100}{50} + \frac{36}{36} = 2 + 1 = 3.$$

**Step 4: state it.** $\overline{X}_1 - \overline{X}_2 \approx N(6,\ 3)$, with standard error $\sqrt 3 \approx 1.73$. Notice the variance $3$ is larger than either part ($2$ and $1$), because the variances add.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-1a
? Population $1$ has $\mu_1 = 20$ and $\sigma_1 = 3$, and population $2$ has $\mu_2 = 15$ and $\sigma_2 = 4$. Independent samples of $n_1 = 45$ and $n_2 = 80$ are taken. Find the mean and the variance of the approximate distribution of $\overline{X}_1 - \overline{X}_2$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 0.4

**Solution:**
**Step:** Both sample sizes are at least $30$, so $\overline{X}_1 - \overline{X}_2 \approx N\!\left(\mu_1 - \mu_2,\ \sigma_1^2/n_1 + \sigma_2^2/n_2\right)$. The mean is $20 - 15 = 5$.

**Step:** The variance is $9/45 + 16/80 = 0.2 + 0.2 = 0.4$. The variances add; they are not subtracted.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-1b
? Population $1$ has $\mu_1 = 70$ and $\sigma_1 = 6$, and population $2$ has $\mu_2 = 64$ and $\sigma_2 = 12$. Independent samples of $n_1 = 36$ and $n_2 = 48$ are taken. Find the standard error of $\overline{X}_1 - \overline{X}_2$.

**Answer:** 2

**Solution:**
**Step:** The variance of the difference is $\sigma_1^2/n_1 + \sigma_2^2/n_2 = 36/36 + 144/48 = 1 + 3 = 4$.

**Step:** The standard error is the square root of the variance, $\sqrt 4 = 2$. (The means $70$ and $64$ do not affect the spread, only the centre.)

---

## Probabilities for the difference
:: role=tutorial kp=difference-of-sample-means

Once the distribution of $D = \overline{X}_1 - \overline{X}_2$ is written down, a probability is an ordinary normal calculation:

$$z = \frac{d - (\mu_1 - \mu_2)}{\sqrt{\sigma_1^2/n_1 + \sigma_2^2/n_2}}.$$

Take care to **centre at $\mu_1 - \mu_2$**, not at $0$, and to use the standard error of the *difference*, not of one mean. Then read the tail or the interval from $\Phi$.

---

## Example: a probability for the difference
:: role=example kp=difference-of-sample-means id=difference-of-sample-means-sec2

Line A fills a container in $20$ s on average with standard deviation $4$ s, and Line B in $18$ s with standard deviation $6$ s. Shapes are unknown. A sample of $64$ fills from Line A and an independent sample of $48$ fills from Line B are timed. Find the approximate probability that $\overline{X}_A - \overline{X}_B > 3.5$. Use $\Phi(1.5) = 0.9332$.

**Step 1: the distribution.** Both samples have at least $30$ values, so $D = \overline{X}_A - \overline{X}_B$ is approximately normal. Its mean is $20 - 18 = 2$ and its variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step 2: standardize.** Centre at the mean $2$:

$$z = \frac{3.5 - 2}{1} = 1.5.$$

**Step 3: finish.** The event is an upper tail, so $P(D > 3.5) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. The true difference is only $2$ s, but sample means can differ by more than $3.5$ s about $6.7\%$ of the time.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-2a
? Population $1$ has $\mu_1 = 10$ and $\sigma_1 = 6$, and population $2$ has $\mu_2 = 7$ and $\sigma_2 = 12$. Independent samples of $n_1 = 36$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 > 5$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** $D = \overline{X}_1 - \overline{X}_2$ has mean $10 - 7 = 3$ and variance $36/36 + 144/48 = 1 + 3 = 4$, so the standard error is $2$.

**Step:** $z = (5 - 3)/2 = 1$, so $P(D > 5) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-2b
? Population $1$ has $\mu_1 = 9$ and $\sigma_1 = 4$, and population $2$ has $\mu_2 = 8$ and $\sigma_2 = 6$. Independent samples of $n_1 = 64$ and $n_2 = 48$ are taken. Find the approximate probability that $\overline{X}_1 - \overline{X}_2 < 2.5$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.9332
**Tolerance:** 0.001

**Solution:**
**Step:** $D$ has mean $9 - 8 = 1$ and variance $16/64 + 36/48 = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** $z = (2.5 - 1)/1 = 1.5$, and the event is a lower tail, so $P(D < 2.5) \approx \Phi(1.5) = 0.9332$.

---

## Which sample mean is larger?
:: role=tutorial kp=difference-of-sample-means

A common question is "what is the probability that sample A has a smaller mean than sample B?". Turn the comparison into a statement about the difference by moving everything to one side:

$$\overline{X}_A < \overline{X}_B \quad\Longleftrightarrow\quad \overline{X}_A - \overline{X}_B < 0.$$

So the limit is $d = 0$, and the $z$-score is $z = \dfrac{0 - (\mu_A - \mu_B)}{\text{SE}}$. If the population with the larger mean is the one that comes out smaller, the sample is "misleading", and the probability is small when the true gap is large compared with the standard error.

---

## Example: a comparison of two sample means
:: role=example kp=difference-of-sample-means id=difference-of-sample-means-sec3

Brand A has mean life $45$ h with standard deviation $6$ h, and brand B has mean life $44$ h with standard deviation $4$ h. Shapes are unknown. Independent samples of $48$ batteries of brand A and $64$ of brand B are tested. Find the approximate probability that the sample mean of A is smaller than the sample mean of B. Use $\Phi(1) = 0.8413$.

**Step 1: turn it into a difference.** We want $P(\overline{X}_A < \overline{X}_B) = P(\overline{X}_A - \overline{X}_B < 0)$.

**Step 2: the distribution of the difference.** Both sample sizes are at least $30$. The mean is $45 - 44 = 1$ and the variance is $\dfrac{36}{48} + \dfrac{16}{64} = 0.75 + 0.25 = 1$, so the standard error is $1$.

**Step 3: standardize.** The limit is $0$:

$$z = \frac{0 - 1}{1} = -1.$$

**Step 4: finish.** $P(D < 0) \approx \Phi(-1) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$. Brand A really lasts one hour longer, yet about $16\%$ of the time its sample mean is the smaller one.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-3a
? Machine A has mean output $33$ and standard deviation $6$, and machine B has mean output $30$ and standard deviation $12$. Independent samples of $36$ values from A and $48$ values from B are taken. Find the approximate probability that the sample mean of A is smaller than that of B. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** We want $P(\overline{X}_A - \overline{X}_B < 0)$. The difference has mean $33 - 30 = 3$ and variance $36/36 + 144/48 = 1 + 3 = 4$, so the standard error is $2$.

**Step:** $z = (0 - 3)/2 = -1.5$, so $P \approx \Phi(-1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-3b
? Population $1$ has mean $50$ and standard deviation $4$, and population $2$ has mean $52$ and standard deviation $6$. Independent samples of $64$ and $48$ values are taken. Find the approximate probability that the sample mean of population $1$ is larger than that of population $2$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** We want $P(\overline{X}_1 - \overline{X}_2 > 0)$. The difference has mean $50 - 52 = -2$ and variance $16/64 + 36/48 = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step:** $z = (0 - (-2))/1 = 2$, so $P(D > 0) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

## An interval for the difference
:: role=tutorial kp=difference-of-sample-means

A two-sided question asks for the difference to lie between two limits, $a < D < b$. Standardize **both** limits with the same mean and standard error, and subtract the cumulative probabilities:

$$P(a < D < b) \approx \Phi(z_b) - \Phi(z_a).$$

If the question is about the size of the gap regardless of direction, such as "the sample means differ by less than $3$", write it as $|D| < 3$, which is the interval $-3 < D < 3$.

---

## Example: a two-sided probability
:: role=example kp=difference-of-sample-means id=difference-of-sample-means-sec4

Population $1$ has mean $40$ and standard deviation $4$, and population $2$ has mean $38$ and standard deviation $6$. Independent samples of $64$ and $48$ are taken. Find the approximate probability that $1 < \overline{X}_1 - \overline{X}_2 < 3.5$. Use $\Phi(1.5) = 0.9332$ and $\Phi(1) = 0.8413$.

**Step 1: the distribution.** Both sample sizes are at least $30$. The mean is $40 - 38 = 2$ and the variance is $\dfrac{16}{64} + \dfrac{36}{48} = 0.25 + 0.75 = 1$, so the standard error is $1$.

**Step 2: standardize both limits.**

$$z_a = \frac{1 - 2}{1} = -1, \qquad z_b = \frac{3.5 - 2}{1} = 1.5.$$

**Step 3: subtract the cumulative probabilities.** $P \approx \Phi(1.5) - \Phi(-1)$, and $\Phi(-1) = 1 - 0.8413 = 0.1587$.

**Step 4: finish.** $P \approx 0.9332 - 0.1587 = 0.7745$. The limits are not symmetric about the mean, so we could not shortcut with $2\Phi - 1$.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-4a
? Two populations have equal means, and independent samples are taken so that $\overline{X}_1 - \overline{X}_2$ has standard error $1$. Find the approximate probability that $-1.5 < \overline{X}_1 - \overline{X}_2 < 1.5$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.8664
**Tolerance:** 0.001

**Solution:**
**Step:** With equal means the difference is centred at $0$ and is approximately $N(0,\ 1)$. The limits standardize to $z = \pm 1.5$.

**Step:** The interval is symmetric, so $P \approx 2\Phi(1.5) - 1 = 2(0.9332) - 1 = 0.8664$.

---

:: role=check kp=difference-of-sample-means id=difference-of-sample-means-lesson-check-4b
? Population $1$ has mean $9$ and standard deviation $8$, and population $2$ has mean $10$ and standard deviation $12$. Independent samples of $64$ and $48$ are taken. Find the approximate probability that $-5 < \overline{X}_1 - \overline{X}_2 < 3$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9544
**Tolerance:** 0.001

**Solution:**
**Step:** The difference has mean $9 - 10 = -1$ and variance $64/64 + 144/48 = 1 + 3 = 4$, so the standard error is $2$.

**Step:** The limits standardize to $z = (-5 - (-1))/2 = -2$ and $z = (3 - (-1))/2 = 2$.

**Step:** $P \approx \Phi(2) - \Phi(-2) = 2(0.9772) - 1 = 0.9544$.

---

# Lesson: recap
:: id=difference-of-sample-means-recap minutes=5 title="Recap: the difference of two sample means"

## The difference of two sample means
:: role=tutorial kp=difference-of-sample-means

- For independent samples with $n_1, n_2 \ge 30$ (or normal populations), $\overline{X}_1 - \overline{X}_2 \approx N\!\left(\mu_1 - \mu_2,\ \dfrac{\sigma_1^2}{n_1} + \dfrac{\sigma_2^2}{n_2}\right)$.
- The means **subtract**, the variances **add**. The standard error is the square root of the variance.
- Standardize with $z = \dfrac{d - (\mu_1 - \mu_2)}{\text{SE}}$, centred at $\mu_1 - \mu_2$, not at $0$.
- "Sample mean of A is smaller than that of B" means $\overline{X}_A - \overline{X}_B < 0$.

For example, $\mu_1 - \mu_2 = 2$ and standard error $1$ give $P(\overline{X}_1 - \overline{X}_2 < 0) \approx \Phi(-2)$.
