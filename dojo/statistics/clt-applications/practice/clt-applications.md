:: id=clt-applications-01 kp=clt-applications d=1 section=clt-applications-sec1
? $X_1, \dots, X_{75}$ is an i.i.d. sample from the continuous uniform distribution on $[1, 7]$. The sample mean $\overline{X}$ is approximately normal. Find the mean and the variance of this approximate distribution.

**Input:** mean:
**Answer:** 4
**Input:** variance:
**Answer:** 0.04

**Solution:**
**Step:** The central limit theorem says that for i.i.d. values with mean $\mu$ and variance $\sigma^2$ and a large sample size $n$, $\overline{X} \approx N(\mu,\ \sigma^2/n)$. So we first need $\mu$ and $\sigma^2$ of one uniform value.

**Step:** For $U[a, b]$ the facts are $\mu = \dfrac{a + b}{2}$ and $\sigma^2 = \dfrac{(b - a)^2}{12}$. With $a = 1$ and $b = 7$: $\mu = 8/2 = 4$ and $\sigma^2 = 6^2/12 = 3$.

**Step:** The sample size is $n = 75 \ge 30$, so the CLT applies. The mean of $\overline{X}$ is $\mu = 4$ and its variance is $\sigma^2/n = 3/75 = 0.04$.

---

:: id=clt-applications-02 kp=clt-applications d=2 section=clt-applications-sec1
? $X_1, \dots, X_{57}$ is an i.i.d. sample from the continuous uniform distribution on $[2, 4]$. Let $X = X_1 + \dots + X_{57}$. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 171
**Input:** variance:
**Answer:** 19

**Solution:**
**Step:** The question is about the **sum**, not the mean. For i.i.d. values with mean $\mu$ and variance $\sigma^2$, the CLT gives $X \approx N(n\mu,\ n\sigma^2)$ for large $n$. We need $\mu$ and $\sigma^2$ of one value first.

**Step:** For $U[a, b]$, $\mu = (a + b)/2 = 6/2 = 3$ and $\sigma^2 = (b - a)^2/12 = 4/12 = 1/3$.

**Step:** With $n = 57 \ge 30$ the mean of the sum is $n\mu = 57 \times 3 = 171$.

**Step:** The variance of the sum is $n\sigma^2 = 57 \times \dfrac13 = 19$. So $X \approx N(171,\ 19)$. A common slip is dividing by $n$ as for the mean, which would give $1/3 \div 57$.

---

:: id=clt-applications-03 kp=clt-applications d=1 section=clt-applications-sec1
? A random sample of size $n = 40$ is taken from the continuous uniform distribution on $[3, 9]$. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 6
**Input:** variance:
**Answer:** 0.075

**Solution:**
**Step:** By the CLT, for a large sample $\overline{X} \approx N(\mu,\ \sigma^2/n)$, where $\mu$ and $\sigma^2$ belong to a single observation.

**Step:** For $U[3, 9]$: $\mu = (3 + 9)/2 = 6$ and $\sigma^2 = (9 - 3)^2/12 = 36/12 = 3$.

**Step:** Since $n = 40 \ge 30$, $\overline{X} \approx N(6,\ 3/40)$. The mean is $6$ and the variance is $3/40 = 0.075$.

---

:: id=clt-applications-04 kp=clt-applications d=2 section=clt-applications-sec1
? A random sample of size $n = 100$ is taken from the continuous uniform distribution on $[0, 12]$, and $X$ is the sum of the $100$ values. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 600
**Input:** variance:
**Answer:** 1200

**Solution:**
**Step:** For a sum of $n$ i.i.d. values the CLT gives $X \approx N(n\mu,\ n\sigma^2)$, where $\mu$ and $\sigma^2$ describe one value.

**Step:** For $U[0, 12]$: $\mu = 12/2 = 6$ and $\sigma^2 = 12^2/12 = 12$.

**Step:** The mean of the sum is $n\mu = 100 \times 6 = 600$, and the variance is $n\sigma^2 = 100 \times 12 = 1200$, so $X \approx N(600,\ 1200)$. The standard deviation is about $34.6$, small next to the mean of $600$, as we expect for a sum of $100$ values.

---

:: id=clt-applications-05 kp=clt-applications d=3 section=clt-applications-sec1
? The waiting time for a bus is uniformly distributed between $5$ and $11$ minutes. The waits on $48$ independent days are recorded. Find the mean and the variance of the approximate distribution of the average wait $\overline{X}$ over these $48$ days.

**Input:** mean:
**Answer:** 8
**Input:** variance:
**Answer:** 0.0625

**Solution:**
**Step:** Each day's wait is one observation $X_i \sim U[5, 11]$, and we want the distribution of the mean of $n = 48$ of them. The CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$ because $n \ge 30$.

**Step:** For $U[a, b]$, $\mu = (a + b)/2 = 16/2 = 8$ minutes and $\sigma^2 = (b - a)^2/12 = 36/12 = 3$ minutes$^2$.

**Step:** The variance of the average is $\sigma^2/n = 3/48 = 0.0625$, so $\overline{X} \approx N(8,\ 0.0625)$.

**Step:** Check: the standard error is $\sqrt{0.0625} = 0.25$ minutes, much smaller than the standard deviation of one wait ($\sqrt 3 \approx 1.73$), as averaging $48$ values should give.

---

:: id=clt-applications-06 kp=clt-applications d=1 section=clt-applications-sec2
? $X_i \sim B(30, 0.25)$ for $i = 1, \dots, 100$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 7.5
**Input:** variance:
**Answer:** 0.05625

**Solution:**
**Step:** For one observation $X_i \sim B(m, p)$ the mean is $\mu = mp$ and the variance is $\sigma^2 = mp(1 - p)$. The CLT then gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** Here $m = 30$ and $p = 0.25$, so $\mu = 30 \times 0.25 = 7.5$ and $\sigma^2 = 30 \times 0.25 \times 0.75 = 5.625$.

**Step:** The sample size is the number of observations, $n = 100$. So the mean of $\overline{X}$ is $7.5$ and its variance is $5.625/100 = 0.05625$.

---

:: id=clt-applications-07 kp=clt-applications d=2 section=clt-applications-sec2
? $X_i \sim B(15, 0.6)$ for $i = 1, \dots, 60$ are independent, and $X = X_1 + \dots + X_{60}$. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 540
**Input:** variance:
**Answer:** 216

**Solution:**
**Step:** For a sum of $n$ i.i.d. values, $X \approx N(n\mu,\ n\sigma^2)$. For $B(m, p)$ the single-value facts are $\mu = mp$ and $\sigma^2 = mp(1 - p)$.

**Step:** With $m = 15$ and $p = 0.6$: $\mu = 15 \times 0.6 = 9$ and $\sigma^2 = 15 \times 0.6 \times 0.4 = 3.6$.

**Step:** There are $n = 60$ observations, so the mean of the sum is $60 \times 9 = 540$.

**Step:** The variance is $60 \times 3.6 = 216$, so $X \approx N(540,\ 216)$. (As a check, $X$ counts all $60 \times 15 = 900$ trials, and $900 \times 0.6 = 540$.)

---

:: id=clt-applications-08 kp=clt-applications d=2 section=clt-applications-sec2
? A random sample of $n = 80$ independent values is taken from a $B(20, 0.5)$ distribution. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 10
**Input:** variance:
**Answer:** 0.0625

**Solution:**
**Step:** The CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$ with $\mu$ and $\sigma^2$ taken from one $B(m, p)$ value: $\mu = mp$ and $\sigma^2 = mp(1 - p)$.

**Step:** With $m = 20$ and $p = 0.5$: $\mu = 10$ and $\sigma^2 = 20 \times 0.5 \times 0.5 = 5$.

**Step:** The number of observations is $n = 80$ (not $20$, which is the number of trials in one observation). So the variance of $\overline{X}$ is $5/80 = 0.0625$.

---

:: id=clt-applications-09 kp=clt-applications d=3 section=clt-applications-sec2
? A factory packs items in boxes of $12$. Each item is defective with probability $0.1$, independently, and $X_i$ is the number of defective items in box $i$. For $40$ boxes, let $X$ be the total number of defective items. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 48
**Input:** variance:
**Answer:** 43.2

**Solution:**
**Step:** Each box gives one observation $X_i \sim B(12, 0.1)$, and $n = 40$ boxes are summed. The CLT gives $X \approx N(n\mu,\ n\sigma^2)$ with $\mu = mp$ and $\sigma^2 = mp(1 - p)$ for one box.

**Step:** For one box: $\mu = 12 \times 0.1 = 1.2$ and $\sigma^2 = 12 \times 0.1 \times 0.9 = 1.08$.

**Step:** The CLT's $n$ is the number of **boxes**, $40$. The mean of the total is $40 \times 1.2 = 48$.

**Step:** The variance is $40 \times 1.08 = 43.2$, so $X \approx N(48,\ 43.2)$. Check: this is the same as a single $B(480, 0.1)$, with mean $48$ and variance $480 \times 0.1 \times 0.9 = 43.2$.

---

:: id=clt-applications-10 kp=clt-applications d=1 section=clt-applications-sec3
? $X_i \sim \mathrm{Geom}(0.2)$ for $i = 1, \dots, 80$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 0.25

**Solution:**
**Step:** For $\mathrm{Geom}(p)$ one value has $\mu = 1/p$ and $\sigma^2 = (1 - p)/p^2$. The CLT then gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** With $p = 0.2$: $\mu = 1/0.2 = 5$ and $\sigma^2 = 0.8/0.04 = 20$.

**Step:** With $n = 80$, the mean of $\overline{X}$ is $5$ and its variance is $20/80 = 0.25$.

---

:: id=clt-applications-11 kp=clt-applications d=2 section=clt-applications-sec3
? $X_i \sim \mathrm{Geom}\!\left(\dfrac13\right)$ for $i = 1, \dots, 60$ are independent, and $X = X_1 + \dots + X_{60}$. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 180
**Input:** variance:
**Answer:** 360

**Solution:**
**Step:** For a sum of $n$ i.i.d. values the CLT gives $X \approx N(n\mu,\ n\sigma^2)$. For $\mathrm{Geom}(p)$, $\mu = 1/p$ and $\sigma^2 = (1 - p)/p^2$.

**Step:** With $p = 1/3$: $\mu = 3$ and $\sigma^2 = \dfrac{2/3}{1/9} = \dfrac23 \times 9 = 6$.

**Step:** With $n = 60$, the mean of the sum is $60 \times 3 = 180$ and the variance is $60 \times 6 = 360$, so $X \approx N(180,\ 360)$.

---

:: id=clt-applications-12 kp=clt-applications d=2 section=clt-applications-sec3
? A random sample of size $n = 50$ is taken from a $\mathrm{Geom}(0.4)$ distribution. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 2.5
**Input:** variance:
**Answer:** 0.075

**Solution:**
**Step:** For $\mathrm{Geom}(p)$, $\mu = 1/p$ and $\sigma^2 = (1 - p)/p^2$. By the CLT, with $n = 50 \ge 30$, $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** With $p = 0.4$: $\mu = 1/0.4 = 2.5$, and $\sigma^2 = 0.6/0.16 = 3.75$. Notice the denominator is $p^2 = 0.16$.

**Step:** The variance of the mean is $\sigma^2/n = 3.75/50 = 0.075$. So $\overline{X} \approx N(2.5,\ 0.075)$.

---

:: id=clt-applications-13 kp=clt-applications d=3 section=clt-applications-sec3
? On each call, a salesperson makes a sale with probability $0.2$, independently. Let $X_i$ be the number of calls needed in session $i$ to get the first sale (so $X_i \sim \mathrm{Geom}(0.2)$). For $64$ independent sessions, let $X$ be the total number of calls. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 320
**Input:** variance:
**Answer:** 1280

**Solution:**
**Step:** Each session is one geometric observation, and we add $n = 64$ of them. The CLT gives $X \approx N(n\mu,\ n\sigma^2)$ with $\mu = 1/p$ and $\sigma^2 = (1 - p)/p^2$ for one session.

**Step:** With $p = 0.2$: $\mu = 5$ calls and $\sigma^2 = 0.8/0.04 = 20$.

**Step:** The mean of the total is $64 \times 5 = 320$ calls and the variance is $64 \times 20 = 1280$, so $X \approx N(320,\ 1280)$.

**Step:** Check: on average $5$ calls are needed per sale, so $64$ sales need about $320$ calls. This matches the mean.

---

:: id=clt-applications-14 kp=clt-applications d=1 section=clt-applications-sec4
? $X_i \sim \mathrm{Po}(2)$ for $i = 1, \dots, 50$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 2
**Input:** variance:
**Answer:** 0.04

**Solution:**
**Step:** For $\mathrm{Po}(\lambda)$ one value has $\mu = \lambda$ and $\sigma^2 = \lambda$. The CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** With $\lambda = 2$: $\mu = 2$ and $\sigma^2 = 2$.

**Step:** With $n = 50$, the mean of $\overline{X}$ is $2$ and its variance is $2/50 = 0.04$.

---

:: id=clt-applications-15 kp=clt-applications d=2 section=clt-applications-sec4
? $X_i \sim \mathrm{Po}(3)$ for $i = 1, \dots, 120$ are independent, and $X = X_1 + \dots + X_{120}$. Find the mean and the variance of the approximate distribution of $X$.

**Input:** mean:
**Answer:** 360
**Input:** variance:
**Answer:** 360

**Solution:**
**Step:** For a sum of $n$ i.i.d. values, $X \approx N(n\mu,\ n\sigma^2)$. For $\mathrm{Po}(\lambda)$ the mean and the variance are both $\lambda$.

**Step:** With $\lambda = 3$: $\mu = 3$ and $\sigma^2 = 3$.

**Step:** The mean of the sum is $n\mu = 120 \times 3 = 360$, and the variance is $n\sigma^2 = 120 \times 3 = 360$. So $X \approx N(360,\ 360)$. The two numbers are equal because a sum of Poisson values is again Poisson, with rate $360$.

---

:: id=clt-applications-16 kp=clt-applications d=2 section=clt-applications-sec4
? A random sample of size $n = 80$ is taken from a $\mathrm{Po}(5)$ distribution. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 0.0625

**Solution:**
**Step:** For $\mathrm{Po}(\lambda)$, $\mu = \sigma^2 = \lambda$, and the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$ when $n$ is large.

**Step:** With $\lambda = 5$ we have $\mu = 5$ and $\sigma^2 = 5$.

**Step:** With $n = 80 \ge 30$, the variance of $\overline{X}$ is $5/80 = 0.0625$. So $\overline{X} \approx N(5,\ 0.0625)$.

---

:: id=clt-applications-17 kp=clt-applications d=3 section=clt-applications-sec4
? A help desk receives a Poisson number of calls each day, with mean $8$ calls. The daily counts over $200$ independent days are averaged. Find the mean and the variance of the approximate distribution of this average $\overline{X}$.

**Input:** mean:
**Answer:** 8
**Input:** variance:
**Answer:** 0.04

**Solution:**
**Step:** Each day's count is one observation $X_i \sim \mathrm{Po}(8)$, and we average $n = 200$ of them. For a Poisson value, $\mu = \sigma^2 = \lambda$.

**Step:** So $\mu = 8$ and $\sigma^2 = 8$ for a single day.

**Step:** The CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n) = N(8,\ 8/200)$, so the variance is $8/200 = 0.04$.

**Step:** Check: the standard error is $\sqrt{0.04} = 0.2$ calls, so an average over $200$ days almost always lies within about $0.4$ of $8$.

---

:: id=clt-applications-18 kp=clt-applications d=3 section=clt-applications-sec1
? A random sample of $n = 75$ values is taken from the continuous uniform distribution on $[0, 6]$. Find an approximation for $P(\overline{X} > 3.2)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** For $U[a, b]$, $\mu = (a + b)/2 = 3$ and $\sigma^2 = (b - a)^2/12 = 36/12 = 3$. With $n = 75 \ge 30$ the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n) = N(3,\ 0.04)$.

**Step:** The standard error is $\sqrt{0.04} = 0.2$.

**Step:** Standardize: $z = (3.2 - 3)/0.2 = 1$.

**Step:** The event is an upper tail, so $P(\overline{X} > 3.2) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=clt-applications-19 kp=clt-applications d=3 section=clt-applications-sec4
? $X_i \sim \mathrm{Po}(4)$ for $i = 1, \dots, 100$ are independent, and $X = X_1 + \dots + X_{100}$. Find an approximation for $P(X < 430)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.9332
**Tolerance:** 0.001

**Solution:**
**Step:** For a Poisson value $\mu = \sigma^2 = 4$. For a sum of $n = 100$ values, the CLT gives $X \approx N(n\mu,\ n\sigma^2) = N(400,\ 400)$.

**Step:** The standard deviation of the sum is $\sqrt{400} = 20$. (Use the standard deviation of $X$, not of one value.)

**Step:** Standardize: $z = (430 - 400)/20 = 1.5$.

**Step:** $P(X < 430) \approx \Phi(1.5) = 0.9332$.

---

:: id=clt-applications-20 kp=clt-applications d=4 section=clt-applications-sec2
? $X_i \sim B(16, 0.5)$ for $i = 1, \dots, 100$ are independent. Find an approximation for $P(7.6 < \overline{X} < 8.4)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9544
**Tolerance:** 0.001

**Solution:**
**Step:** First describe $\overline{X}$. For $B(m, p)$, $\mu = mp = 16 \times 0.5 = 8$ and $\sigma^2 = mp(1 - p) = 16 \times 0.25 = 4$. With $n = 100$ the CLT gives $\overline{X} \approx N(8,\ 4/100) = N(8,\ 0.04)$.

**Step:** The standard error is $\sqrt{0.04} = 0.2$.

**Step:** Standardize both limits: $z = (7.6 - 8)/0.2 = -2$ and $z = (8.4 - 8)/0.2 = 2$.

**Step:** $P \approx \Phi(2) - \Phi(-2) = 2\Phi(2) - 1 = 2(0.9772) - 1 = 0.9544$.

**Step:** Check: the interval is two standard errors either side of the mean, and about $95\%$ of a normal lies there.

---

:: id=clt-applications-21 kp=clt-applications d=4 section=clt-applications-sec3
? $X_i \sim \mathrm{Geom}(0.2)$ for $i = 1, \dots, 80$ are independent, and $X = X_1 + \dots + X_{80}$. Find an approximation for $P(X > 480)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** For $\mathrm{Geom}(p)$, $\mu = 1/p = 5$ and $\sigma^2 = (1 - p)/p^2 = 0.8/0.04 = 20$. For the sum of $n = 80$ values, the CLT gives $X \approx N(n\mu,\ n\sigma^2)$.

**Step:** The mean of the sum is $80 \times 5 = 400$ and its variance is $80 \times 20 = 1600$, so its standard deviation is $40$.

**Step:** Standardize: $z = (480 - 400)/40 = 2$.

**Step:** The event is an upper tail: $P(X > 480) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

**Step:** Check: $480$ is two standard deviations above the mean $400$, and the upper tail beyond two standard deviations is about $2.3\%$.

---

:: id=clt-applications-22 kp=clt-applications d=4 section=clt-applications-sec4
? $X_i \sim \mathrm{Po}(\lambda)$ for $i = 1, \dots, 200$ are independent, with $\lambda$ unknown. The sample mean $\overline{X}$ is approximately normal with variance $0.025$. Find $\lambda$.

**Answer:** 5

**Solution:**
**Step:** Work backward through the CLT. For $\mathrm{Po}(\lambda)$, $\mu = \sigma^2 = \lambda$, and $\overline{X} \approx N(\mu,\ \sigma^2/n)$, so the variance of $\overline{X}$ is $\lambda/n$.

**Step:** Here $n = 200$, so the given variance means

$$\frac{\lambda}{200} = 0.025.$$

**Step:** Multiply both sides by $200$: $\lambda = 0.025 \times 200 = 5$.

**Step:** Check: with $\lambda = 5$ the mean of $\overline{X}$ is $5$ and its variance is $5/200 = 0.025$, as given.

---

:: id=clt-applications-23 kp=clt-applications d=5 section=clt-applications-sec2
? $X_i \sim B(m, 0.4)$ for $i = 1, \dots, 50$ are independent, where $m$ is an unknown number of trials. The sum $X = X_1 + \dots + X_{50}$ is approximately normal with variance $600$. Find the mean of this approximate distribution.

**Answer:** 1000

**Solution:**
**Step:** For a sum of $n$ i.i.d. values, $X \approx N(n\mu,\ n\sigma^2)$. For $B(m, p)$, $\mu = mp$ and $\sigma^2 = mp(1 - p)$. The variance gives us a way to find $m$, and then the mean follows.

**Step:** With $p = 0.4$, one value has $\sigma^2 = m \times 0.4 \times 0.6 = 0.24m$. The variance of the sum is $n\sigma^2 = 50 \times 0.24m = 12m$.

**Step:** Set $12m = 600$, so $m = 50$ trials per observation.

**Step:** Now one value has $\mu = mp = 50 \times 0.4 = 20$, and the mean of the sum is $n\mu = 50 \times 20 = 1000$.

**Step:** Check: the sum counts $50 \times 50 = 2500$ trials in total, and $2500 \times 0.4 = 1000$. Its variance is $2500 \times 0.24 = 600$, as given.

---

:: id=clt-applications-24 kp=clt-applications d=4 section=clt-applications-sec1
? Which of the following approximations are correct?

I. For $X_i \sim \mathrm{Po}(3)$, $i = 1, \dots, 100$: $\overline{X} \approx N(3,\ 0.03)$.

II. For $X_i \sim \mathrm{Geom}(0.5)$, $i = 1, \dots, 50$: the sum $X \approx N(100,\ 100)$.

III. For $X_i \sim U[0, 2]$, $i = 1, \dots, 60$: $\overline{X} \approx N\!\left(1,\ \dfrac{1}{60}\right)$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The CLT says $\overline{X} \approx N(\mu,\ \sigma^2/n)$ and a sum is approximately $N(n\mu,\ n\sigma^2)$, where $\mu$ and $\sigma^2$ describe one value. We check each statement by finding $\mu$ and $\sigma^2$ ourselves.

**Step:** Statement I: for $\mathrm{Po}(3)$, $\mu = \sigma^2 = 3$. With $n = 100$, $\overline{X} \approx N(3,\ 3/100) = N(3,\ 0.03)$. Statement I is **true**.

**Step:** Statement II: for $\mathrm{Geom}(0.5)$, $\mu = 1/0.5 = 2$ and $\sigma^2 = 0.5/0.25 = 2$. For the sum of $n = 50$: mean $50 \times 2 = 100$, variance $50 \times 2 = 100$. Statement II is **true**.

**Step:** Statement III: for $U[0, 2]$, $\mu = 1$ and $\sigma^2 = 2^2/12 = 1/3$, so the variance of $\overline{X}$ is $\dfrac{1/3}{60} = \dfrac{1}{180}$, not $\dfrac1{60}$. The slip is forgetting the $12$ in $\sigma^2 = (b - a)^2/12$. Statement III is **false**.

**Step:** Statements I and II are true and III is false, so the answer is "I and II only".

---

:: id=clt-applications-25 kp=clt-applications d=2 section=clt-applications-sec1
? $X_1, \dots, X_n$ are i.i.d. with mean $\mu$ and variance $\sigma^2$, and $n$ is large. Which is the approximate distribution of the sum $X = X_1 + \dots + X_n$?

1. $N\!\left(\mu,\ \dfrac{\sigma^2}{n}\right)$
2. $N\!\left(n\mu,\ n^2\sigma^2\right)$
3. $N\!\left(n\mu,\ n\sigma^2\right)$
4. $N\!\left(\mu,\ n\sigma^2\right)$
5. $N\!\left(n\mu,\ \dfrac{\sigma^2}{n}\right)$

**Correct:** 3

**Solution:**
**Step:** A sum is $n$ times the sample mean, $X = n\overline{X}$, and the CLT says $\overline{X} \approx N(\mu,\ \sigma^2/n)$. Multiplying by $n$ scales the mean by $n$ and the variance by $n^2$.

**Step:** The mean of the sum is $n\mu$, and the variance is $n^2 \times \dfrac{\sigma^2}{n} = n\sigma^2$. So $X \approx N(n\mu,\ n\sigma^2)$, option 3.

**Step:** Why the others fail: option 1 is the distribution of the mean, not the sum. Option 2 forgets that the variance of $\overline{X}$ was already divided by $n$. Option 4 does not move the mean. Option 5 shrinks the variance, which is right for a mean but wrong for a sum.
