:: id=normal-approx-poisson-01 kp=normal-approx-poisson d=1 section=normal-approx-poisson-sec1
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a switchboard gets exactly $8$ calls in a minute, when it averages $6$ calls per minute.

II. The probability that a shop sells more than $40$ phone cases in a day, when it averages $45$ per day.

III. The probability that a river gauge records at least $12$ boats in an hour, when it averages $14$ boats per hour.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** For $X \sim \text{Po}(\lambda)$ the normal approximation is allowed when $\lambda \ge 10$. Here $\lambda$ is the average count for the interval in the question. The particular count being asked about does not matter for the test.
**Step:** I: the average is $6$, so $\lambda = 6 < 10$. I is not allowed, even though the count $8$ is above $6$.
**Step:** II: $\lambda = 45 \ge 10$, so II is allowed.
**Step:** III: $\lambda = 14 \ge 10$, so III is allowed. The answer is "II and III only".

---

:: id=normal-approx-poisson-02 kp=normal-approx-poisson d=1 section=normal-approx-poisson-sec1
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a stadium sells exactly $140$ programmes in a match, when it averages $150$ per match.

II. The probability that a lighthouse sees $2$ ships in a night, when it averages $3$ ships per night.

III. The probability that a bank gets fewer than $18$ transfers in an hour, when it averages $20$ per hour.

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** The rule of thumb is $\lambda \ge 10$, where $\lambda$ is the stated average for the interval.
**Step:** I: $\lambda = 150 \ge 10$, so I is allowed. II: $\lambda = 3 < 10$, so II is not allowed. The bars of a Poisson with such a small rate are lopsided, which a symmetric bell cannot imitate.
**Step:** III: $\lambda = 20 \ge 10$, so III is allowed. The answer is "I and III only".

---

:: id=normal-approx-poisson-03 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec1
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a phone line gets at most $11$ calls in a quarter hour, when it averages $10$ calls per quarter hour.

II. The probability that an orchard drops exactly $9$ apples in a minute, when it averages $9.5$ apples per minute.

III. The probability that a gym has more than $20$ visitors in an hour, when it averages $25$ visitors per hour.

1. I only
2. III only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The test is $\lambda \ge 10$ with $\lambda$ the average for the interval. The inequality is not strict, so $\lambda = 10$ passes.
**Step:** I: $\lambda = 10$, which meets the rule exactly, so I is allowed.
**Step:** II: $\lambda = 9.5 < 10$, so II just misses and is not allowed. Note that the count $9$ in the question is irrelevant to the test.
**Step:** III: $\lambda = 25 \ge 10$, so III is allowed. The answer is "I and III only".

---

:: id=normal-approx-poisson-04 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec1
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a call centre gets exactly $9$ complaints in $3$ hours, when it averages $4$ complaints per hour.

II. The probability that a bridge sees at least $20$ cyclists in a week, when it averages $2.5$ cyclists per day.

III. The probability that a printer jams at least $5$ times in $8$ hours, when it averages $0.8$ jams per hour.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The test is $\lambda \ge 10$. The Poisson rate scales with the length of the interval, so $\lambda$ must be the average over the whole interval in the question, not the per-hour or per-day average.
**Step:** I: the interval is $3$ hours at $4$ per hour, so $\lambda = 3 \cdot 4 = 12 \ge 10$. I is allowed.
**Step:** II: the interval is a week, which is $7$ days at $2.5$ per day, so $\lambda = 7 \cdot 2.5 = 17.5 \ge 10$. II is allowed.
**Step:** III: the interval is $8$ hours at $0.8$ per hour, so $\lambda = 8 \cdot 0.8 = 6.4 < 10$. III is not allowed, although $0.8$ and $8$ hide that. The answer is "I and II only".

---

:: id=normal-approx-poisson-05 kp=normal-approx-poisson d=1 section=normal-approx-poisson-sec2
? $X \sim \text{Po}(36)$. Since $\lambda \ge 10$, $X$ is approximated by $Y \sim N(\mu, \sigma^2)$. Find $\mu$ and $\sigma^2$.

**Input:** $\mu$:
**Answer:** 36
**Input:** $\sigma^2$:
**Answer:** 36

**Solution:**
**Step:** The normal approximation matches the mean and variance of the Poisson. A Poisson variable has mean $\lambda$ and variance $\lambda$, so $\mu = \lambda$ and $\sigma^2 = \lambda$.
**Step:** With $\lambda = 36$: $\mu = 36$ and $\sigma^2 = 36$, so $Y \sim N(36, 36)$.
**Step:** Check: $\lambda = 36 \ge 10$, so the approximation is allowed. The second number in $N(\mu, \sigma^2)$ is the variance. The standard deviation here is $\sigma = \sqrt{36} = 6$.

---

:: id=normal-approx-poisson-06 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec2
? $X \sim \text{Po}(75)$ is approximated by a normal variable $Y$. Find the standard deviation $\sigma$ of $Y$. Give the answer to $2$ decimal places.

**Answer:** 8.66
**Tolerance:** 0.005

**Solution:**
**Step:** $\lambda = 75 \ge 10$, so the approximation applies. The normal variable takes the Poisson's mean and variance: $\mu = \lambda$ and $\sigma^2 = \lambda$.
**Step:** So $\sigma^2 = 75$ and $Y \sim N(75, 75)$.
**Step:** The standard deviation is the square root of the variance: $\sigma = \sqrt{75} \approx 8.66$.
**Step:** Check: $8.66^2 \approx 75$, and $\sigma$ is much smaller than $\mu = 75$, as it should be for a bell curve centred on $75$.

---

:: id=normal-approx-poisson-07 kp=normal-approx-poisson d=1 section=normal-approx-poisson-sec2
? Given that $X \sim \text{Po}(40)$, use the normal approximation to the Poisson to estimate $P(X = 42)$. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.1$ | 0.5517 | 0.5557 | 0.5596 |
| $0.2$ | 0.5910 | 0.5948 | 0.5987 |
| $0.3$ | 0.6293 | 0.6331 | 0.6368 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.3$ | 0.6179 | 0.6217 | 0.6255 |
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |

**Answer:** 0.061
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 40 \ge 10$, $X \approx Y \sim N(\lambda, \lambda) = N(40, 40)$, with $\sigma = \sqrt{40} \approx 6.325$.
**Step:** The continuity correction for a single value gives $P(X = 42) \approx P(41.5 \le Y \le 42.5)$.
**Step:** Standardize each end: $z_1 = \dfrac{41.5 - 40}{6.325} \approx 0.24$ and $z_2 = \dfrac{42.5 - 40}{6.325} \approx 0.40$.
**Step:** From the tables, $\Phi(0.24) = 0.5948$ (row $0.2$, column $0.04$) and $\Phi(0.40) = 0.6554$ (row $0.4$, column $0.00$).
**Step:** Subtract: $0.6554 - 0.5948 = 0.0606$, so $P(X = 42) \approx 0.061$. Check: $42$ is under half a standard deviation above the mean, so it sits near the top of the bell, and a few percent is right.

---

:: id=normal-approx-poisson-08 kp=normal-approx-poisson d=1 section=normal-approx-poisson-sec2
? Given that $X \sim \text{Po}(70)$, use the normal approximation to the Poisson to estimate $P(X = 66)$. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.6$ | 0.2643 | 0.2611 | 0.2578 |
| $-0.5$ | 0.2981 | 0.2946 | 0.2912 |
| $-0.4$ | 0.3336 | 0.3300 | 0.3264 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.5$ | 0.3050 | 0.3015 | 0.2981 |
| $-0.4$ | 0.3409 | 0.3372 | 0.3336 |
| $-0.3$ | 0.3783 | 0.3745 | 0.3707 |

**Answer:** 0.043
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 70 \ge 10$, $X \approx Y \sim N(70, 70)$, with $\sigma = \sqrt{70} \approx 8.367$.
**Step:** The continuity correction gives $P(X = 66) \approx P(65.5 \le Y \le 66.5)$.
**Step:** Standardize: $z_1 = \dfrac{65.5 - 70}{8.367} \approx -0.54$ and $z_2 = \dfrac{66.5 - 70}{8.367} \approx -0.42$. Both are negative because $66$ is below the mean.
**Step:** From the tables, $\Phi(-0.54) = 0.2946$ (row $-0.5$, column $0.04$) and $\Phi(-0.42) = 0.3372$ (row $-0.4$, column $0.02$).
**Step:** Subtract the left value from the right one: $0.3372 - 0.2946 = 0.0426$, so $P(X = 66) \approx 0.043$. Check: $66$ is about half a standard deviation below the mean, so a few percent is right.

---

:: id=normal-approx-poisson-09 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec2
? A web server receives $64$ requests per minute on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it receives exactly $60$ requests in the next minute. Give the answer to $3$ decimal places.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $-0.6$ | 0.2578 | 0.2546 | 0.2514 |
| $-0.5$ | 0.2912 | 0.2877 | 0.2843 |
| $-0.4$ | 0.3264 | 0.3228 | 0.3192 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.5$ | 0.2981 | 0.2946 | 0.2912 |
| $-0.4$ | 0.3336 | 0.3300 | 0.3264 |
| $-0.3$ | 0.3707 | 0.3669 | 0.3632 |

**Answer:** 0.042
**Tolerance:** 0.001

**Solution:**
**Step:** Requests at a constant average rate, independent of each other, are Poisson with $\lambda = 64 \ge 10$. So $X \approx Y \sim N(64, 64)$ with $\sigma = \sqrt{64} = 8$.
**Step:** The continuity correction gives $P(X = 60) \approx P(59.5 \le Y \le 60.5)$.
**Step:** Standardize: $z_1 = \dfrac{59.5 - 64}{8} = -0.5625 \approx -0.56$ and $z_2 = \dfrac{60.5 - 64}{8} = -0.4375 \approx -0.44$.
**Step:** From the tables, $\Phi(-0.56) = 0.2877$ and $\Phi(-0.44) = 0.3300$.
**Step:** Subtract: $0.3300 - 0.2877 = 0.0423$, so the probability is about $0.042$. Check: $60$ is half a standard deviation below the mean, so a few percent is right.

---

:: id=normal-approx-poisson-10 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec2
? A café serves $36$ customers per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it serves exactly $40$ customers in the next hour. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.4$ | 0.6808 | 0.6844 | 0.6879 |
| $0.5$ | 0.7157 | 0.7190 | 0.7224 |
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.6$ | 0.7389 | 0.7422 | 0.7454 |
| $0.7$ | 0.7704 | 0.7734 | 0.7764 |
| $0.8$ | 0.7995 | 0.8023 | 0.8051 |

**Answer:** 0.054
**Tolerance:** 0.001

**Solution:**
**Step:** The counts are Poisson with $\lambda = 36 \ge 10$, so $X \approx Y \sim N(36, 36)$ with $\sigma = 6$.
**Step:** The continuity correction gives $P(X = 40) \approx P(39.5 \le Y \le 40.5)$.
**Step:** Standardize: $z_1 = \dfrac{39.5 - 36}{6} \approx 0.58$ and $z_2 = \dfrac{40.5 - 36}{6} = 0.75$.
**Step:** From the tables, $\Phi(0.58) = 0.7190$ (row $0.5$, column $0.08$) and $\Phi(0.75) = 0.7734$ (row $0.7$, column $0.05$).
**Step:** Subtract: $0.7734 - 0.7190 = 0.0544$, so the probability is about $0.054$. Check: $40$ is under one standard deviation above the mean, so a few percent is right.

---

:: id=normal-approx-poisson-11 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec2
? A stream receives $5.5$ salmon per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that exactly $47$ salmon arrive over the next $8$ hours. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.2$ | 0.6064 | 0.6103 | 0.6141 |
| $0.3$ | 0.6443 | 0.6480 | 0.6517 |
| $0.4$ | 0.6808 | 0.6844 | 0.6879 |

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $0.4$ | 0.6628 | 0.6664 | 0.6700 |
| $0.5$ | 0.6985 | 0.7019 | 0.7054 |
| $0.6$ | 0.7324 | 0.7357 | 0.7389 |

**Answer:** 0.054
**Tolerance:** 0.001

**Solution:**
**Step:** The question is about $8$ hours, but the average is given per hour. A Poisson rate scales with the interval, so $\lambda = 8 \cdot 5.5 = 44$. Since $44 \ge 10$, $X \approx Y \sim N(44, 44)$ with $\sigma = \sqrt{44} \approx 6.633$.
**Step:** The continuity correction gives $P(X = 47) \approx P(46.5 \le Y \le 47.5)$.
**Step:** Standardize: $z_1 = \dfrac{46.5 - 44}{6.633} \approx 0.38$ and $z_2 = \dfrac{47.5 - 44}{6.633} \approx 0.53$.
**Step:** From the tables, $\Phi(0.38) = 0.6480$ (row $0.3$, column $0.08$) and $\Phi(0.53) = 0.7019$ (row $0.5$, column $0.03$).
**Step:** Subtract: $0.7019 - 0.6480 = 0.0539$, so the probability is about $0.054$. Check: $47$ is about half a standard deviation above the mean, and a few percent for a single value is right. Using the hourly $5.5$ as $\lambda$ would be the trap here.

---

:: id=normal-approx-poisson-12 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec2
? A weather station records $3$ lightning strikes per $10$-minute period on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it records exactly $30$ strikes in the next $2$ hours. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |
| $-0.9$ | 0.1660 | 0.1635 | 0.1611 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-1.0$ | 0.1562 | 0.1539 | 0.1515 |
| $-0.9$ | 0.1814 | 0.1788 | 0.1762 |
| $-0.8$ | 0.2090 | 0.2061 | 0.2033 |

**Answer:** 0.039
**Tolerance:** 0.001

**Solution:**
**Step:** Two hours contain twelve $10$-minute periods, so the rate for the interval is $\lambda = 12 \cdot 3 = 36 \ge 10$. Then $X \approx Y \sim N(36, 36)$ with $\sigma = 6$.
**Step:** The continuity correction gives $P(X = 30) \approx P(29.5 \le Y \le 30.5)$.
**Step:** Standardize: $z_1 = \dfrac{29.5 - 36}{6} \approx -1.08$ and $z_2 = \dfrac{30.5 - 36}{6} \approx -0.92$.
**Step:** From the tables, $\Phi(-1.08) = 0.1401$ (row $-1.0$, column $0.08$) and $\Phi(-0.92) = 0.1788$ (row $-0.9$, column $0.02$).
**Step:** Subtract: $0.1788 - 0.1401 = 0.0387$, so the probability is about $0.039$. Check: $30$ is one standard deviation below the mean, where the bell is lower than at the peak, so a probability under $5\%$ is right.

---

:: id=normal-approx-poisson-13 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(80)$, use the normal approximation to the Poisson to estimate $P(X \ge 85)$. Give the answer to $3$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |

**Answer:** 0.309
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 80 \ge 10$, $X \approx Y \sim N(80, 80)$ with $\sigma = \sqrt{80} \approx 8.944$.
**Step:** "$X \ge 85$" is an upper tail. Its bar starts at $84.5$, so the continuity correction gives $P(X \ge 85) \approx P(Y > 84.5)$.
**Step:** Standardize: $z = \dfrac{84.5 - 80}{8.944} \approx 0.50$.
**Step:** The table gives area to the left, so flip: $P(Z > 0.50) = 1 - \Phi(0.50) = 1 - 0.6915 = 0.3085$. So $P(X \ge 85) \approx 0.309$.
**Step:** Check: $85$ is a bit over half a standard deviation above the mean, so a bit under half of the probability lies above it. $0.309$ fits.

---

:: id=normal-approx-poisson-14 kp=normal-approx-poisson d=2 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(55)$, use the normal approximation to the Poisson to estimate $P(X > 60)$. Give the answer to $3$ decimal places.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.6$ | 0.7357 | 0.7389 | 0.7422 |
| $0.7$ | 0.7673 | 0.7704 | 0.7734 |
| $0.8$ | 0.7967 | 0.7995 | 0.8023 |

**Answer:** 0.230
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 55 \ge 10$, $X \approx Y \sim N(55, 55)$ with $\sigma = \sqrt{55} \approx 7.416$.
**Step:** The sign is strict, so first move to whole numbers: $X > 60$ means $X \ge 61$. The bar for $61$ starts at $60.5$, so $P(X > 60) \approx P(Y > 60.5)$.
**Step:** Standardize: $z = \dfrac{60.5 - 55}{7.416} \approx 0.74$.
**Step:** Flip to the left: $P(Z > 0.74) = 1 - \Phi(0.74) = 1 - 0.7704 = 0.2296$. So $P(X > 60) \approx 0.230$.
**Step:** Check: $60.5$ is about $0.74$ standard deviations above the mean, so under a quarter of the probability lies beyond it. $0.230$ fits.

---

:: id=normal-approx-poisson-15 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(120)$, use the normal approximation to the Poisson to estimate $P(X \le 110)$. Give the answer to $3$ decimal places.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.9$ | 0.1685 | 0.1660 | 0.1635 |
| $-0.8$ | 0.1949 | 0.1922 | 0.1894 |
| $-0.7$ | 0.2236 | 0.2206 | 0.2177 |

**Answer:** 0.192
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 120 \ge 10$, $X \approx Y \sim N(120, 120)$ with $\sigma = \sqrt{120} \approx 10.954$.
**Step:** "$X \le 110$" is a lower tail. The bar for $110$ ends at $110.5$, so the continuity correction gives $P(X \le 110) \approx P(Y < 110.5)$.
**Step:** Standardize: $z = \dfrac{110.5 - 120}{10.954} \approx -0.87$.
**Step:** A lower tail is already the area to the left, so no flip: $\Phi(-0.87) = 0.1922$ (row $-0.8$, column $0.07$). So $P(X \le 110) \approx 0.192$.
**Step:** Check: $110.5$ is under one standard deviation below the mean, so a bit under a fifth of the probability lies below it. Rounding $z$ to $-0.9$ instead of $-0.87$ would give $0.184$, so keep two decimals.

---

:: id=normal-approx-poisson-16 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(45)$, use the normal approximation to the Poisson to estimate $P(X < 40)$. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.9$ | 0.1814 | 0.1788 | 0.1762 |
| $-0.8$ | 0.2090 | 0.2061 | 0.2033 |
| $-0.7$ | 0.2389 | 0.2358 | 0.2327 |

**Answer:** 0.206
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 45 \ge 10$, $X \approx Y \sim N(45, 45)$ with $\sigma = \sqrt{45} \approx 6.708$.
**Step:** The sign is strict, so move to whole numbers first: $X < 40$ means $X \le 39$. The bar for $39$ ends at $39.5$, so $P(X < 40) \approx P(Y < 39.5)$.
**Step:** Standardize: $z = \dfrac{39.5 - 45}{6.708} \approx -0.82$.
**Step:** The lower tail is the area to the left: $\Phi(-0.82) = 0.2061$ (row $-0.8$, column $0.02$). So $P(X < 40) \approx 0.206$.
**Step:** Check: $39.5$ is about $0.8$ standard deviations below the mean, so about a fifth of the probability lies below it. Using the boundary $40.5$ by mistake would include the value $40$, which the question does not ask for.

---

:: id=normal-approx-poisson-17 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(75)$, use the normal approximation to the Poisson to estimate $P(70 < X \le 82)$. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.6$ | 0.2709 | 0.2676 | 0.2643 |
| $-0.5$ | 0.3050 | 0.3015 | 0.2981 |
| $-0.4$ | 0.3409 | 0.3372 | 0.3336 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.7$ | 0.7764 | 0.7794 | 0.7823 |
| $0.8$ | 0.8051 | 0.8078 | 0.8106 |
| $0.9$ | 0.8315 | 0.8340 | 0.8365 |

**Answer:** 0.506
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 75 \ge 10$, $X \approx Y \sim N(75, 75)$ with $\sigma = \sqrt{75} \approx 8.660$.
**Step:** Remove the strict sign: $70 < X$ means $X \ge 71$, so the event is $71 \le X \le 82$. The continuity correction moves each end out by $0.5$: $P(70.5 \le Y \le 82.5)$.
**Step:** Standardize: $z_1 = \dfrac{70.5 - 75}{8.660} \approx -0.52$ and $z_2 = \dfrac{82.5 - 75}{8.660} \approx 0.87$.
**Step:** From the tables, $\Phi(-0.52) = 0.3015$ (row $-0.5$, column $0.02$) and $\Phi(0.87) = 0.8078$ (row $0.8$, column $0.07$).
**Step:** An interval is the right value minus the left one: $0.8078 - 0.3015 = 0.5063$, so the probability is about $0.506$. Check: the interval runs from about half a standard deviation below the mean to about $0.9$ above, so about half the probability is right.

---

:: id=normal-approx-poisson-18 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec3
? Given that $X \sim \text{Po}(48)$, use the normal approximation to the Poisson to estimate $P(40 \le X < 52)$. Give the answer to $3$ decimal places.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-1.3$ | 0.0934 | 0.0918 | 0.0901 |
| $-1.2$ | 0.1112 | 0.1093 | 0.1075 |
| $-1.1$ | 0.1314 | 0.1292 | 0.1271 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |

**Answer:** 0.586
**Tolerance:** 0.001

**Solution:**
**Step:** Since $\lambda = 48 \ge 10$, $X \approx Y \sim N(48, 48)$ with $\sigma = \sqrt{48} \approx 6.928$.
**Step:** Remove the strict sign: $X < 52$ means $X \le 51$, so the event is $40 \le X \le 51$. The continuity correction gives $P(39.5 \le Y \le 51.5)$.
**Step:** Standardize: $z_1 = \dfrac{39.5 - 48}{6.928} \approx -1.23$ and $z_2 = \dfrac{51.5 - 48}{6.928} \approx 0.51$.
**Step:** From the tables, $\Phi(-1.23) = 0.1093$ (row $-1.2$, column $0.03$) and $\Phi(0.51) = 0.6950$ (row $0.5$, column $0.01$).
**Step:** Subtract: $0.6950 - 0.1093 = 0.5857$, so the probability is about $0.586$. Check: the interval spans from $1.2$ standard deviations below the mean to half a standard deviation above, so a bit under three fifths is right.

---

:: id=normal-approx-poisson-19 kp=normal-approx-poisson d=3 section=normal-approx-poisson-sec3
? A telephone exchange handles $100$ calls per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it handles from $90$ to $105$ calls inclusive in the next hour. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.1$ | 0.1271 | 0.1251 | 0.1230 |
| $-1.0$ | 0.1492 | 0.1469 | 0.1446 |
| $-0.9$ | 0.1736 | 0.1711 | 0.1685 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.4$ | 0.6700 | 0.6736 | 0.6772 |
| $0.5$ | 0.7054 | 0.7088 | 0.7123 |
| $0.6$ | 0.7389 | 0.7422 | 0.7454 |

**Answer:** 0.562
**Tolerance:** 0.001

**Solution:**
**Step:** The counts are Poisson with $\lambda = 100 \ge 10$, so $X \approx Y \sim N(100, 100)$ with $\sigma = 10$.
**Step:** "From $90$ to $105$ inclusive" is $90 \le X \le 105$. The continuity correction moves each end out by $0.5$: $P(89.5 \le Y \le 105.5)$.
**Step:** Standardize: $z_1 = \dfrac{89.5 - 100}{10} = -1.05$ and $z_2 = \dfrac{105.5 - 100}{10} = 0.55$.
**Step:** From the tables, $\Phi(-1.05) = 0.1469$ (row $-1.0$, column $0.05$) and $\Phi(0.55) = 0.7088$ (row $0.5$, column $0.05$).
**Step:** Subtract: $0.7088 - 0.1469 = 0.5619$, so the probability is about $0.562$. Check: the interval runs from about one standard deviation below the mean to about half above, so a bit over half is right.

---

:: id=normal-approx-poisson-20 kp=normal-approx-poisson d=4 section=normal-approx-poisson-sec3
? A pond has $2.5$ frogs jump in per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that at most $25$ frogs jump in over the next $12$ hours. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.9$ | 0.1814 | 0.1788 | 0.1762 |
| $-0.8$ | 0.2090 | 0.2061 | 0.2033 |
| $-0.7$ | 0.2389 | 0.2358 | 0.2327 |

**Answer:** 0.206
**Tolerance:** 0.001

**Solution:**
**Step:** The question covers $12$ hours but the average is per hour, so the rate for the interval is $\lambda = 12 \cdot 2.5 = 30$. Since $30 \ge 10$, $X \approx Y \sim N(30, 30)$ with $\sigma = \sqrt{30} \approx 5.477$.
**Step:** "At most $25$" is a lower tail, $X \le 25$. The bar for $25$ ends at $25.5$, so $P(X \le 25) \approx P(Y < 25.5)$.
**Step:** Standardize: $z = \dfrac{25.5 - 30}{5.477} \approx -0.82$.
**Step:** A lower tail is the area to the left, so no flip: $\Phi(-0.82) = 0.2061$ (row $-0.8$, column $0.02$). So $P(X \le 25) \approx 0.206$.
**Step:** Check: $25.5$ is about $0.8$ standard deviations below the mean, so about a fifth of the probability lies below it. The traps here are using $\lambda = 2.5$ and using the boundary $25$ without the $0.5$.

---

:: id=normal-approx-poisson-21 kp=normal-approx-poisson d=4 section=normal-approx-poisson-sec3
? A radio telescope detects $1.6$ pulses per hour on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it detects more than $42$ but fewer than $55$ pulses over the next $30$ hours. Give the answer to $3$ decimal places.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-0.8$ | 0.1922 | 0.1894 | 0.1867 |
| $-0.7$ | 0.2206 | 0.2177 | 0.2148 |
| $-0.6$ | 0.2514 | 0.2483 | 0.2451 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $0.8$ | 0.7967 | 0.7995 | 0.8023 |
| $0.9$ | 0.8238 | 0.8264 | 0.8289 |
| $1.0$ | 0.8485 | 0.8508 | 0.8531 |

**Answer:** 0.612
**Tolerance:** 0.001

**Solution:**
**Step:** Over $30$ hours the rate is $\lambda = 30 \cdot 1.6 = 48 \ge 10$, so $X \approx Y \sim N(48, 48)$ with $\sigma = \sqrt{48} \approx 6.928$.
**Step:** Both signs are strict, so move to whole numbers: $X > 42$ means $X \ge 43$ and $X < 55$ means $X \le 54$. The event is $43 \le X \le 54$, and the continuity correction gives $P(42.5 \le Y \le 54.5)$.
**Step:** Standardize: $z_1 = \dfrac{42.5 - 48}{6.928} \approx -0.79$ and $z_2 = \dfrac{54.5 - 48}{6.928} \approx 0.94$.
**Step:** From the tables, $\Phi(-0.79) = 0.2148$ (row $-0.7$, column $0.09$) and $\Phi(0.94) = 0.8264$ (row $0.9$, column $0.04$).
**Step:** Subtract: $0.8264 - 0.2148 = 0.6116$, so the probability is about $0.612$. Check: the interval runs from about $0.8$ standard deviations below the mean to about $0.9$ above, which holds a bit under two thirds of a bell curve.

---

:: id=normal-approx-poisson-22 kp=normal-approx-poisson d=4 section=normal-approx-poisson-sec3
? A tower receives $0.45$ texts per minute on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that it receives at least $75$ texts over the next $3$ hours. Give the answer to $3$ decimal places.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-0.8$ | 0.2090 | 0.2061 | 0.2033 |
| $-0.7$ | 0.2389 | 0.2358 | 0.2327 |
| $-0.6$ | 0.2709 | 0.2676 | 0.2643 |

**Answer:** 0.764
**Tolerance:** 0.001

**Solution:**
**Step:** The rate is per minute but the interval is $3$ hours, which is $180$ minutes. So $\lambda = 180 \cdot 0.45 = 81 \ge 10$, and $X \approx Y \sim N(81, 81)$ with $\sigma = 9$.
**Step:** "At least $75$" is an upper tail, $X \ge 75$. The bar for $75$ starts at $74.5$, so $P(X \ge 75) \approx P(Y > 74.5)$.
**Step:** Standardize: $z = \dfrac{74.5 - 81}{9} \approx -0.72$.
**Step:** The table gives area to the left, so flip: $P(Z > -0.72) = 1 - \Phi(-0.72) = 1 - 0.2358 = 0.7642$. So $P(X \ge 75) \approx 0.764$.
**Step:** Check: the boundary is below the mean, so more than half of the probability lies above it, and $0.764$ is more than half. A flip forgotten would give $0.236$, which fails this check.

---

:: id=normal-approx-poisson-23 kp=normal-approx-poisson d=4 section=normal-approx-poisson-sec3
? A harbour sees $7$ ships per day on average, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that more than $55$ ships arrive over the next week. Give the answer to $3$ decimal places.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $0.8$ | 0.7939 | 0.7967 | 0.7995 |
| $0.9$ | 0.8212 | 0.8238 | 0.8264 |
| $1.0$ | 0.8461 | 0.8485 | 0.8508 |

**Answer:** 0.176
**Tolerance:** 0.001

**Solution:**
**Step:** A week is $7$ days, so the rate for the interval is $\lambda = 7 \cdot 7 = 49$. Since $49 \ge 10$, $X \approx Y \sim N(49, 49)$ with $\sigma = 7$. (The daily $7$ is not $\lambda$ here.)
**Step:** "More than $55$" is strict, so it means $X \ge 56$. The bar for $56$ starts at $55.5$, so $P(X > 55) \approx P(Y > 55.5)$.
**Step:** Standardize: $z = \dfrac{55.5 - 49}{7} \approx 0.93$.
**Step:** Flip to the left: $P(Z > 0.93) = 1 - \Phi(0.93) = 1 - 0.8238 = 0.1762$ (row $0.9$, column $0.03$). So the probability is about $0.176$.
**Step:** Check: the boundary is about $0.9$ standard deviations above the mean, so under a fifth of the probability lies beyond it. $0.176$ fits.

---

:: id=normal-approx-poisson-24 kp=normal-approx-poisson d=4 section=normal-approx-poisson-sec1
? Which of these could be approximated with the normal approximation to the Poisson?

I. The probability that a nurse gets exactly $8$ call-buttons pressed in $6$ hours, when the ward averages $1.5$ presses per hour.

II. The probability that a car park sees at least $5$ arrivals in $40$ minutes, when it averages $0.2$ arrivals per minute.

III. The probability that a post office serves more than $15$ customers in $45$ minutes, when it averages $0.4$ customers per minute.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** The test is $\lambda \ge 10$, with $\lambda$ the average over the whole interval in the question. When the rate and the interval use different units, multiply the rate by the interval length first.
**Step:** I: $6$ hours at $1.5$ per hour gives $\lambda = 6 \cdot 1.5 = 9 < 10$. I just misses and is not allowed.
**Step:** II: $40$ minutes at $0.2$ per minute gives $\lambda = 40 \cdot 0.2 = 8 < 10$, so II is not allowed.
**Step:** III: $45$ minutes at $0.4$ per minute gives $\lambda = 45 \cdot 0.4 = 18 \ge 10$, so III is allowed. The answer is "III only".

---

:: id=normal-approx-poisson-25 kp=normal-approx-poisson d=5 section=normal-approx-poisson-sec3
? A ferry company sees $12.5$ cancellations per day on average across its routes, at a constant rate, randomly in time and independently of one another. Use the normal approximation to the Poisson to estimate the probability that there are at least $145$ but fewer than $160$ cancellations over the next $12$ days. Give the answer to $3$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.5$ | 0.2946 | 0.2912 | 0.2877 |
| $-0.4$ | 0.3300 | 0.3264 | 0.3228 |
| $-0.3$ | 0.3669 | 0.3632 | 0.3594 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |
| $0.7$ | 0.7794 | 0.7823 | 0.7852 |
| $0.8$ | 0.8078 | 0.8106 | 0.8133 |

**Answer:** 0.456
**Tolerance:** 0.001

**Solution:**
**Step:** The question covers $12$ days but the average is per day, so the rate for the interval is $\lambda = 12 \cdot 12.5 = 150 \ge 10$. Then $X \approx Y \sim N(150, 150)$ with $\sigma = \sqrt{150} \approx 12.247$.
**Step:** "At least $145$" is $X \ge 145$, and "fewer than $160$" is $X \le 159$. So the event is $145 \le X \le 159$. The continuity correction moves each end out by $0.5$: $P(144.5 \le Y \le 159.5)$.
**Step:** Standardize: $z_1 = \dfrac{144.5 - 150}{12.247} \approx -0.45$ and $z_2 = \dfrac{159.5 - 150}{12.247} \approx 0.78$.
**Step:** From the tables, $\Phi(-0.45) = 0.3264$ (row $-0.4$, column $0.05$) and $\Phi(0.78) = 0.7823$ (row $0.7$, column $0.08$).
**Step:** An interval is the right value minus the left one: $0.7823 - 0.3264 = 0.4559$, so the probability is about $0.456$.
**Step:** Check: the interval runs from under half a standard deviation below the mean to about $0.8$ above, so it holds a bit under half of the bell. The traps here are using $\lambda = 12.5$ and forgetting that "fewer than $160$" ends at $159$, not $160$.
