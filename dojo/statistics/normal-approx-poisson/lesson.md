---
topic: normal-approx-poisson
title: Normal approximation to the Poisson
order: 282
kps:
  - key: normal-approx-poisson
    title: "Normal approximation to the Poisson: check λ ≥ 10, then use Y ~ N(λ, λ) with a continuity correction and Φ"
    prerequisites: [continuity-correction/continuity-correction, normal-distribution/standardizing, poisson-mean-variance/poisson-mean-variance]
---

# Lesson: full
:: id=normal-approx-poisson-lesson minutes=18 title="Normal approximation to the Poisson"

## When a Poisson looks normal
:: role=tutorial kp=normal-approx-poisson

Take $X \sim \text{Po}(\lambda)$, with probabilities

$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!}, \qquad x = 0, 1, 2, \dots$$

When $\lambda$ is large this formula is awkward. $e^{-\lambda}$ is tiny, $\lambda^x$ and $x!$ are enormous, and a calculator can lose digits in the division. A range such as $P(X \ge 85)$ would also mean adding up dozens of terms.

The way out is the shape. Plot a Poisson with a big rate and it is a smooth, nearly symmetric hill, so a normal curve fits it well. We pick the normal variable $Y$ with the **same mean and variance** as $X$. For a Poisson both are $\lambda$, so

$$Y \sim N(\mu, \sigma^2), \qquad \mu = \lambda, \qquad \sigma^2 = \lambda, \qquad \sigma = \sqrt{\lambda}.$$

How large is large? There is no sharp line. We use the rule of thumb

$$\lambda \ge 10.$$

For a small $\lambda$ such as $2$ the bars pile up against $0$ and trail off to the right, which a symmetric bell cannot copy. The bigger $\lambda$ is, the better the fit.

---

## Example: is the approximation allowed?
:: role=example kp=normal-approx-poisson id=normal-approx-poisson-sec1

Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a bus stop sees $11$ riders in a morning hour, when it averages $7.5$ riders per morning hour.

II. The probability that a website gets more than $30$ sign-ups in an hour, when it averages $36$ sign-ups per hour.

III. The probability that a lab counts at most $8$ particles in a minute, when it averages $10$ particles per minute.

**Step 1: recall the test.** For $X \sim \text{Po}(\lambda)$ we use the normal approximation when $\lambda \ge 10$. The rate $\lambda$ is the **average** number of events in the interval being asked about. The particular count in the question (the $11$, the $30$, the $8$) plays no part in the test.

**Step 2: read $\lambda$ in situation I.** The average is $7.5$, so $\lambda = 7.5 < 10$. The approximation is not allowed.

**Step 3: read $\lambda$ in situation II.** The average is $36$, so $\lambda = 36 \ge 10$. Allowed.

**Step 4: read $\lambda$ in situation III.** The average is $10$, so $\lambda = 10 \ge 10$. The rule says "at least $10$", so $10$ itself passes. Allowed.

**Step 5: answer.** Situations II and III only.

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-1a
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a clinic sees exactly $14$ patients in a day, when it averages $12$ patients per day.

II. The probability that a farm finds $2$ or more broken eggs in a crate, when it averages $4$ broken eggs per crate.

III. The probability that a radio station gets over $240$ texts in an hour, when it averages $250$ texts per hour.

1. I only
2. III only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The test is $\lambda \ge 10$, where $\lambda$ is the average count for the interval in question, not the count the question asks about.
**Step:** I: $\lambda = 12 \ge 10$, so I is allowed. II: $\lambda = 4 < 10$, so II is not allowed, even though "$2$ or more" sounds like a loose condition.
**Step:** III: $\lambda = 250 \ge 10$, so III is allowed. The answer is "I and III only".

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-1b
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a repair shop gets at most $9$ calls in an hour, when it averages $9.5$ calls per hour.

II. The probability that a tollbooth serves exactly $20$ cars in a minute, when it averages $22$ cars per minute.

III. The probability that a library lends $15$ books or fewer in a day, when it averages $10$ books per day.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Test each situation with $\lambda \ge 10$, using the stated average.
**Step:** I: $\lambda = 9.5 < 10$. It just misses, so I is not allowed. II: $\lambda = 22 \ge 10$, so II is allowed.
**Step:** III: $\lambda = 10$ meets the rule exactly, so III is allowed. The answer is "II and III only".

---

## Computing an approximate probability
:: role=tutorial kp=normal-approx-poisson

Once the test passes, the work follows the same four stages as in the binomial lesson:

1. **Find the normal.** $Y \sim N(\lambda, \lambda)$, so $\mu = \lambda$ and $\sigma = \sqrt{\lambda}$. The second number in $N(\mu, \sigma^2)$ is the variance, so it is $\lambda$ and not $\sqrt{\lambda}$.
2. **Correct for continuity.** Rewrite the event with $\le$ on whole numbers, then move each end $0.5$ outward. A single value becomes a width-one interval: $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$.
3. **Standardize.** Turn each boundary $y$ into $z = \dfrac{y - \mu}{\sigma}$ and round to $2$ decimals.
4. **Read $\Phi$** from the table. An interval is $\Phi(z_2) - \Phi(z_1)$.

A note on rounding. The table only has $z$ to two decimals, so a table answer can differ from a calculator's by a few thousandths. That is normal. The approximation is not exact either, so we quote $3$ decimals.

---

## Example: a single value
:: role=example kp=normal-approx-poisson id=normal-approx-poisson-sec2

A parcel hub receives $60$ parcels per hour on average. Parcels arrive at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that exactly $64$ parcels arrive in the next hour. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.3$ | 0.6331 | 0.6368 | 0.6406 |
| $0.4$ | 0.6700 | 0.6736 | 0.6772 |
| $0.5$ | 0.7054 | 0.7088 | 0.7123 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.4$ | 0.6808 | 0.6844 | 0.6879 |
| $0.5$ | 0.7157 | 0.7190 | 0.7224 |
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |

**Step 1: model and test.** Arrivals at a constant average rate, independent of each other, mean a Poisson count: $X \sim \text{Po}(60)$. Since $\lambda = 60 \ge 10$, the approximation is allowed.

**Step 2: find the normal.**

$$\mu = \lambda = 60, \qquad \sigma^2 = \lambda = 60, \qquad \sigma = \sqrt{60} \approx 7.746.$$

So $X \approx Y \sim N(60, 60)$.

**Step 3: continuity correction.** The value $64$ is the bar from $63.5$ to $64.5$:

$$P(X = 64) \approx P(63.5 \le Y \le 64.5).$$

**Step 4: standardize each end.**

$$z_1 = \frac{63.5 - 60}{7.746} \approx 0.45, \qquad z_2 = \frac{64.5 - 60}{7.746} \approx 0.58.$$

**Step 5: read $\Phi$.** Row $0.4$, column $0.05$ gives $\Phi(0.45) = 0.6736$. Row $0.5$, column $0.08$ gives $\Phi(0.58) = 0.7190$.

**Step 6: subtract.**

$$P(63.5 \le Y \le 64.5) = \Phi(0.58) - \Phi(0.45) = 0.7190 - 0.6736 = 0.0454.$$

So $P(X = 64) \approx 0.045$.

**Step 7: check.** $64$ is a little over half a standard deviation above the mean of $60$, so we are near the top of the bell. A single value there, with $\sigma \approx 7.7$, should be a few percent. $0.045$ fits.

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-2a
? A help desk receives $45$ tickets per day on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it receives exactly $50$ tickets tomorrow. Give the answer to $3$ decimal places.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.5$ | 0.7123 | 0.7157 | 0.7190 |
| $0.6$ | 0.7454 | 0.7486 | 0.7517 |
| $0.7$ | 0.7764 | 0.7794 | 0.7823 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.7$ | 0.7611 | 0.7642 | 0.7673 |
| $0.8$ | 0.7910 | 0.7939 | 0.7967 |
| $0.9$ | 0.8186 | 0.8212 | 0.8238 |

**Answer:** 0.045
**Tolerance:** 0.001

**Solution:**
**Step:** The counts are Poisson with $\lambda = 45 \ge 10$, so $X \approx Y \sim N(45, 45)$ with $\sigma = \sqrt{45} \approx 6.708$.
**Step:** The continuity correction gives $P(X = 50) \approx P(49.5 \le Y \le 50.5)$. Standardize: $z_1 = \dfrac{49.5 - 45}{6.708} \approx 0.67$ and $z_2 = \dfrac{50.5 - 45}{6.708} \approx 0.82$.
**Step:** From the tables, $\Phi(0.67) = 0.7486$ and $\Phi(0.82) = 0.7939$. Subtract: $0.7939 - 0.7486 = 0.0453$, so $P(X = 50) \approx 0.045$. Check: $50$ is under one standard deviation above the mean, so a few percent is right.

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-2b
? A shop sells $100$ sandwiches per day on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it sells exactly $96$ tomorrow. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.5$ | 0.2946 | 0.2912 | 0.2877 |
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |
| $-0.2$ | 0.4052 | 0.4013 | 0.3974 |

**Answer:** 0.037
**Tolerance:** 0.001

**Solution:**
**Step:** $\lambda = 100 \ge 10$, so $X \approx Y \sim N(100, 100)$ with $\sigma = 10$. The event $X = 96$ becomes $P(95.5 \le Y \le 96.5)$.
**Step:** Standardize: $z_1 = \dfrac{95.5 - 100}{10} = -0.45$ and $z_2 = \dfrac{96.5 - 100}{10} = -0.35$. Both are negative because $96$ is below the mean.
**Step:** From the tables, $\Phi(-0.45) = 0.3264$ (row $-0.4$, column $0.05$) and $\Phi(-0.35) = 0.3632$ (row $-0.3$, column $0.05$). Subtract the left one from the right one: $0.3632 - 0.3264 = 0.0368$, so the probability is about $0.037$.

---

## Ranges and tails
:: role=tutorial kp=normal-approx-poisson

A range is handled exactly as a single value is, except that the two corrected ends are now far apart. Three shapes come up:

- **An interval**, $P(a \le X \le b)$: correct both ends, standardize both, subtract: $\Phi(z_2) - \Phi(z_1)$.
- **A lower tail**, $P(X \le b)$: only the right end matters, so the answer is $\Phi(z)$ for the corrected boundary $b + 0.5$.
- **An upper tail**, $P(X \ge a)$: the answer is $1 - \Phi(z)$ for the corrected boundary $a - 0.5$, because the table gives the area to the *left*.

Strict signs are dealt with first, using whole numbers: $X > m$ means $X \ge m + 1$ and $X < n$ means $X \le n - 1$. So "at least $70$" is $X \ge 70$, "more than $70$" is $X \ge 71$, "at most $70$" is $X \le 70$ and "fewer than $70$" is $X \le 69$.

---

## Example: a tail
:: role=example kp=normal-approx-poisson id=normal-approx-poisson-sec3

A call line receives $65$ calls per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it receives at least $70$ calls in the next hour. Give the answer to $3$ decimal places.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.4$ | 0.6736 | 0.6772 | 0.6808 |
| $0.5$ | 0.7088 | 0.7123 | 0.7157 |
| $0.6$ | 0.7422 | 0.7454 | 0.7486 |

**Step 1: model and test.** The call count is $X \sim \text{Po}(65)$, and $\lambda = 65 \ge 10$, so the approximation is allowed. The normal variable is $Y \sim N(65, 65)$ with $\sigma = \sqrt{65} \approx 8.062$.

**Step 2: write the event on whole numbers.** "At least $70$" is $X \ge 70$. There is no strict sign to fix.

**Step 3: continuity correction.** The bar for $70$ starts at $69.5$, and an upper tail takes that bar and everything above it:

$$P(X \ge 70) \approx P(Y > 69.5).$$

**Step 4: standardize.**

$$z = \frac{69.5 - 65}{8.062} \approx 0.56.$$

**Step 5: flip to the left.** The table gives area to the left, and we want the area to the right:

$$P(Y > 69.5) = P(Z > 0.56) = 1 - \Phi(0.56).$$

**Step 6: read and subtract.** Row $0.5$, column $0.06$ gives $\Phi(0.56) = 0.7123$, so

$$1 - 0.7123 = 0.2877.$$

So $P(X \ge 70) \approx 0.288$.

**Step 7: check.** $70$ is about half a standard deviation above the mean, so a bit under half of the probability lies beyond it. $0.288$ fits.

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-3a
? A bakery sells $56$ loaves per morning on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it sells at least $50$ but at most $60$ loaves tomorrow morning. Give the answer to $3$ decimal places.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.9$ | 0.1685 | 0.1660 | 0.1635 |
| $-0.8$ | 0.1949 | 0.1922 | 0.1894 |
| $-0.7$ | 0.2236 | 0.2206 | 0.2177 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |

**Answer:** 0.534
**Tolerance:** 0.001

**Solution:**
**Step:** $\lambda = 56 \ge 10$, so $X \approx Y \sim N(56, 56)$ with $\sigma = \sqrt{56} \approx 7.483$. The event is $50 \le X \le 60$, and the continuity correction moves each end out by $0.5$: $P(49.5 \le Y \le 60.5)$.
**Step:** Standardize: $z_1 = \dfrac{49.5 - 56}{7.483} \approx -0.87$ and $z_2 = \dfrac{60.5 - 56}{7.483} \approx 0.60$.
**Step:** From the tables, $\Phi(-0.87) = 0.1922$ and $\Phi(0.60) = 0.7257$. An interval is the right value minus the left one: $0.7257 - 0.1922 = 0.5335$, so the probability is about $0.534$. Check: the interval runs from about $0.9$ standard deviations below the mean to $0.6$ above, so a bit over half is right.

---

:: role=check kp=normal-approx-poisson id=normal-approx-poisson-lesson-check-3b
? A cinema sells $95$ tickets per evening on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it sells fewer than $88$ tickets tomorrow evening. Give the answer to $3$ decimal places.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.8$ | 0.1949 | 0.1922 | 0.1894 |
| $-0.7$ | 0.2236 | 0.2206 | 0.2177 |
| $-0.6$ | 0.2546 | 0.2514 | 0.2483 |

**Answer:** 0.221
**Tolerance:** 0.001

**Solution:**
**Step:** $\lambda = 95 \ge 10$, so $X \approx Y \sim N(95, 95)$ with $\sigma = \sqrt{95} \approx 9.747$. "Fewer than $88$" is $X \le 87$ on whole numbers, and a lower tail's corrected boundary is $87.5$: $P(Y < 87.5)$.
**Step:** Standardize: $z = \dfrac{87.5 - 95}{9.747} \approx -0.77$. A lower tail is already the area to the left, so no flip is needed.
**Step:** Row $-0.7$, column $0.07$ gives $\Phi(-0.77) = 0.2206$, so the probability is about $0.221$. Check: $87.5$ is about $0.77$ standard deviations below the mean, so a little over a fifth of the probability lies below it.

# Lesson: recap
:: id=normal-approx-poisson-recap minutes=3 title="Recap: normal approximation to the Poisson"

## Normal approximation to the Poisson
:: role=tutorial kp=normal-approx-poisson

For $X \sim \text{Po}(\lambda)$ the approximation is allowed when $\lambda \ge 10$. Then

$$X \approx Y \sim N(\lambda, \lambda).$$

1. **Test** $\lambda \ge 10$, using the average for the interval asked about.
2. **Find** $\mu = \lambda$ and $\sigma = \sqrt{\lambda}$.
3. **Correct for continuity**: rewrite on whole numbers with $\le$, then move each end $0.5$ outward.
4. **Standardize** with $z = \dfrac{y - \mu}{\sigma}$ to $2$ decimals, and read $\Phi$. An interval is $\Phi(z_2) - \Phi(z_1)$, a lower tail is $\Phi(z)$ and an upper tail is $1 - \Phi(z)$.

Fresh example: $X \sim \text{Po}(100)$, $P(X \le 108)$: $\mu = 100$, $\sigma = 10$, boundary $108.5$, $z = 0.85$, so $P \approx \Phi(0.85) = 0.8023$.
