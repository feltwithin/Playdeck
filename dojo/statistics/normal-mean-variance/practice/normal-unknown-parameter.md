:: id=normal-unknown-parameter-01 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, 2^2)$ and $P(X < 7) = 0.8849$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

**Answer:** 4.6

**Solution:**
**Step:** For $X \sim N(\mu, \sigma^2)$, $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. Here $\sigma = 2$, so $\Phi\!\left(\dfrac{7 - \mu}{2}\right) = 0.8849$. The probability is already a left-hand area.
**Step:** Find $0.8849$ in the table: row $1.2$, column $0.00$. So $\Phi(1.20) = 0.8849$ and $\dfrac{7 - \mu}{2} = 1.20$.
**Step:** Solve: $7 - \mu = 2.4$, so $\mu = 4.6$. Check: $7$ is $1.2$ standard deviations above $4.6$, which leaves about $88\%$ to its left.

---

:: id=normal-unknown-parameter-02 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, 3^2)$ and $P(X < -1) = 0.1587$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

**Answer:** 2

**Solution:**
**Step:** Standardizing, $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. With $\sigma = 3$ and $x = -1$ this reads $\Phi\!\left(\dfrac{-1 - \mu}{3}\right) = 0.1587$.
**Step:** The table has $\Phi(-1.00) = 0.1587$, so $\dfrac{-1 - \mu}{3} = -1$.
**Step:** Solve: $-1 - \mu = -3$, so $\mu = 2$. Check: $-1$ is one standard deviation ($3$ units) below $2$, so about $16\%$ lies to its left.

---

:: id=normal-unknown-parameter-03 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, 5^2)$ and $P(X > 2) = 0.3085$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |

**Answer:** -0.5

**Solution:**
**Step:** The table gives left-hand areas, so take the complement of the upper tail: $P(X \le 2) = 1 - 0.3085 = 0.6915$.
**Step:** Standardize with $\sigma = 5$: $\Phi\!\left(\dfrac{2 - \mu}{5}\right) = 0.6915$. The table shows $\Phi(0.50) = 0.6915$, so $\dfrac{2 - \mu}{5} = 0.5$.
**Step:** Solve: $2 - \mu = 2.5$, so $\mu = -0.5$. Check: only $31\%$ lies above $2$, so $2$ must be above the mean. It is: $2 > -0.5$.

---

:: id=normal-unknown-parameter-04 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, 8^2)$ and $P(X \ge 10) = 0.0808$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |

**Answer:** -1.2

**Solution:**
**Step:** For a continuous variable $P(X \ge 10) = P(X > 10)$, so the left-hand area is $P(X < 10) = 1 - 0.0808 = 0.9192$.
**Step:** Standardize with $\sigma = 8$: $\Phi\!\left(\dfrac{10 - \mu}{8}\right) = 0.9192$. The table shows $\Phi(1.40) = 0.9192$, so $\dfrac{10 - \mu}{8} = 1.4$.
**Step:** Solve: $10 - \mu = 11.2$, so $\mu = -1.2$. Check: $10$ is $1.4$ standard deviations above the mean, so only a small upper tail remains.

---

:: id=normal-unknown-parameter-05 kp=normal-unknown-parameter d=3 section=normal-unknown-parameter-sec1
? A machine fills bottles so that the volume $X$ in ml is normally distributed with standard deviation $4$ ml and unknown mean $\mu$. The machine is set so that $2.28\%$ of bottles hold less than $492$ ml. Find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-2.1$ | 0.0179 | 0.0174 | 0.0170 |
| $-2.0$ | 0.0228 | 0.0222 | 0.0217 |
| $-1.9$ | 0.0287 | 0.0281 | 0.0274 |

**Answer:** 500

**Solution:**
**Step:** The model is $X \sim N(\mu, 4^2)$. "$2.28\%$ of bottles hold less than $492$" is the probability $P(X < 492) = 0.0228$. It is already a left-hand area, so we can standardize straight away.
**Step:** The rule is $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$, so $\Phi\!\left(\dfrac{492 - \mu}{4}\right) = 0.0228$.
**Step:** The table shows $\Phi(-2.00) = 0.0228$, so $\dfrac{492 - \mu}{4} = -2$.
**Step:** Solve: $492 - \mu = -8$, so $\mu = 500$.
**Step:** Check: a small left tail means $492$ is well below the mean. It is $8$ ml, which is $2$ standard deviations, below $500$.

---

:: id=normal-unknown-parameter-06 kp=normal-unknown-parameter d=3 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, 6^2)$ and $P(X > -3) = 0.7881$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |
| $-0.8$ | 0.2119 | 0.2090 | 0.2061 |
| $-0.7$ | 0.2420 | 0.2389 | 0.2358 |

**Answer:** 1.8

**Solution:**
**Step:** The table gives left-hand areas, so use the complement: $P(X \le -3) = 1 - 0.7881 = 0.2119$. This is well below $0.5$, so $-3$ lies below the mean.
**Step:** Standardize with $\sigma = 6$: $\Phi\!\left(\dfrac{-3 - \mu}{6}\right) = 0.2119$. The table has $\Phi(-0.80) = 0.2119$, so the $z$-value is $-0.8$.
**Step:** Set the two equal: $\dfrac{-3 - \mu}{6} = -0.8$, so $-3 - \mu = -4.8$.
**Step:** Solve: $\mu = 4.8 - 3 = 1.8$.
**Step:** Check: $-3$ is $4.8$ below $1.8$, which is $0.8$ standard deviations below the mean, so the area to the right of $-3$ is about $79\%$. It matches.

---

:: id=normal-unknown-parameter-07 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec2
? Given $X \sim N(0, \sigma^2)$ and $P(X \le -9) = 0.0668$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |

**Answer:** 6

**Solution:**
**Step:** Standardizing with $\mu = 0$: $P(X \le -9) = \Phi\!\left(\dfrac{-9 - 0}{\sigma}\right) = \Phi\!\left(\dfrac{-9}{\sigma}\right) = 0.0668$.
**Step:** The table shows $\Phi(-1.50) = 0.0668$, so $\dfrac{-9}{\sigma} = -1.5$.
**Step:** Solve for $\sigma$: $\sigma = \dfrac{-9}{-1.5} = 6$. Check: $-9$ is $1.5$ standard deviations below the mean, matching a left tail of about $6.7\%$.

---

:: id=normal-unknown-parameter-08 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec2
? Given $X \sim N(7, \sigma^2)$ and $P(X < 10) = 0.8413$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 3

**Solution:**
**Step:** Standardize with $\mu = 7$: $P(X < 10) = \Phi\!\left(\dfrac{10 - 7}{\sigma}\right) = \Phi\!\left(\dfrac{3}{\sigma}\right) = 0.8413$.
**Step:** The table has $\Phi(1.00) = 0.8413$, so $\dfrac{3}{\sigma} = 1$.
**Step:** Solve: $\sigma = 3$. Check: $10$ is exactly one standard deviation above the mean $7$.

---

:: id=normal-unknown-parameter-09 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec2
? Given $X \sim N(-4, \sigma^2)$ and $P(X > 2) = 0.0668$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 4

**Solution:**
**Step:** Take the complement to get a left-hand area: $P(X \le 2) = 1 - 0.0668 = 0.9332$.
**Step:** Standardize with $\mu = -4$: $\Phi\!\left(\dfrac{2 - (-4)}{\sigma}\right) = \Phi\!\left(\dfrac{6}{\sigma}\right) = 0.9332$. A negative mean changes nothing in the method; it just makes the numerator $2 + 4$.
**Step:** The table has $\Phi(1.50) = 0.9332$, so $\dfrac{6}{\sigma} = 1.5$ and $\sigma = 4$.

---

:: id=normal-unknown-parameter-10 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec2
? Given $X \sim N(3, \sigma^2)$ and $P(X < -1.4) = 0.0139$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-2.3$ | 0.0107 | 0.0104 | 0.0102 |
| $-2.2$ | 0.0139 | 0.0136 | 0.0132 |
| $-2.1$ | 0.0179 | 0.0174 | 0.0170 |

**Answer:** 2

**Solution:**
**Step:** Standardize with $\mu = 3$: $\Phi\!\left(\dfrac{-1.4 - 3}{\sigma}\right) = \Phi\!\left(\dfrac{-4.4}{\sigma}\right) = 0.0139$.
**Step:** The table shows $\Phi(-2.20) = 0.0139$, so $\dfrac{-4.4}{\sigma} = -2.2$.
**Step:** Solve: $\sigma = \dfrac{4.4}{2.2} = 2$. Check: $-1.4$ is $4.4$ below the mean, which is $2.2$ standard deviations, so a tiny left tail fits.

---

:: id=normal-unknown-parameter-11 kp=normal-unknown-parameter d=4 section=normal-unknown-parameter-sec2
? Given $X \sim N(50, \sigma^2)$ and $P(X \ge 56.4) = 0.0548$, find $\sigma^2$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |
| $1.7$ | 0.9554 | 0.9564 | 0.9573 |

**Answer:** 16

**Solution:**
**Step:** The rule is $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$ with $\mu = 50$. For a continuous variable $P(X \ge 56.4) = P(X > 56.4)$, so the left-hand area is $P(X < 56.4) = 1 - 0.0548 = 0.9452$.
**Step:** Standardize: $\Phi\!\left(\dfrac{56.4 - 50}{\sigma}\right) = \Phi\!\left(\dfrac{6.4}{\sigma}\right) = 0.9452$.
**Step:** The table shows $\Phi(1.60) = 0.9452$, so $\dfrac{6.4}{\sigma} = 1.6$ and $\sigma = \dfrac{6.4}{1.6} = 4$.
**Step:** The question asks for the **variance**, so square the standard deviation: $\sigma^2 = 4^2 = 16$.
**Step:** Check: $56.4$ is $6.4$ above the mean, which is $1.6$ standard deviations, so a right tail of about $5.5\%$ fits.

---

:: id=normal-unknown-parameter-12 kp=normal-unknown-parameter d=3 section=normal-unknown-parameter-sec2
? The lifetime of a battery, in hours, is normally distributed with mean $120$ and unknown variance $\sigma^2$. It is known that $15.87\%$ of batteries last less than $108$ hours. Find $\sigma^2$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

**Answer:** 144

**Solution:**
**Step:** The model is $X \sim N(120, \sigma^2)$, and "$15.87\%$ last less than $108$ hours" is $P(X < 108) = 0.1587$, a left-hand area.
**Step:** Standardize: $\Phi\!\left(\dfrac{108 - 120}{\sigma}\right) = \Phi\!\left(\dfrac{-12}{\sigma}\right) = 0.1587$. The table has $\Phi(-1.00) = 0.1587$, so $\dfrac{-12}{\sigma} = -1$.
**Step:** Solve: $\sigma = 12$ hours. The question asks for the variance, so $\sigma^2 = 12^2 = 144$.
**Step:** Check: $108$ is $12$ hours below the mean, exactly one standard deviation, and about $16\%$ of a normal lies below one standard deviation under the mean.

---

:: id=normal-unknown-parameter-13 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec3
? Given $X \sim N(0, \sigma^2)$ and $P(-4 < X < 4) = 0.5762$, find $\sigma^2$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Answer:** 25

**Solution:**
**Step:** The interval $(-4, 4)$ is symmetric about the mean $0$, with half-width $c = 4$. For such an interval, $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$, because the two outside tails split $1 - P$ evenly.
**Step:** Substitute: $\Phi\!\left(\dfrac{4}{\sigma}\right) = \dfrac{1 + 0.5762}{2} = 0.7881$.
**Step:** The table shows $\Phi(0.80) = 0.7881$, so $\dfrac{4}{\sigma} = 0.8$ and $\sigma = 5$. Then $\sigma^2 = 25$.

---

:: id=normal-unknown-parameter-14 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec3
? Given $X \sim N(0, \sigma^2)$ and $P(-9 < X < 9) = 0.8664$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 6

**Solution:**
**Step:** The interval $(-9, 9)$ is symmetric about the mean $0$ with half-width $c = 9$. The rule for a symmetric interval is $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.
**Step:** So $\Phi\!\left(\dfrac{9}{\sigma}\right) = \dfrac{1 + 0.8664}{2} = 0.9332$, and the table gives $\Phi(1.50) = 0.9332$.
**Step:** Hence $\dfrac{9}{\sigma} = 1.5$ and $\sigma = 6$.

---

:: id=normal-unknown-parameter-15 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec3
? Given $X \sim N(0, \sigma^2)$ and $P(|X| < 7) = 0.8384$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |

**Answer:** 5

**Solution:**
**Step:** $|X| < 7$ means $-7 < X < 7$, which is symmetric about the mean $0$ with half-width $c = 7$. The rule is $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.
**Step:** Substitute: $\Phi\!\left(\dfrac{7}{\sigma}\right) = \dfrac{1 + 0.8384}{2} = 0.9192$.
**Step:** The table has $\Phi(1.40) = 0.9192$, so $\dfrac{7}{\sigma} = 1.4$ and $\sigma = 5$.

---

:: id=normal-unknown-parameter-16 kp=normal-unknown-parameter d=3 section=normal-unknown-parameter-sec3
? Given $X \sim N(0, \sigma^2)$ and $P(|X| > 5) = 0.2112$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |

**Answer:** 4

**Solution:**
**Step:** $P(|X| > 5)$ is the area **outside** the interval $(-5, 5)$, which is the two tails together. The area inside is the complement: $P(-5 < X < 5) = 1 - 0.2112 = 0.7888$.
**Step:** The interval is symmetric about $0$ with half-width $c = 5$, so $\Phi\!\left(\dfrac{5}{\sigma}\right) = \dfrac{1 + 0.7888}{2} = 0.8944$.
**Step:** The table has $\Phi(1.25) = 0.8944$ (row $1.2$, column $0.05$), so $\dfrac{5}{\sigma} = 1.25$.
**Step:** Solve: $\sigma = \dfrac{5}{1.25} = 4$.
**Step:** Check: $\pm 5$ is $\pm 1.25$ standard deviations, and the area outside that band is about $21\%$, matching the given probability.

---

:: id=normal-unknown-parameter-17 kp=normal-unknown-parameter d=3 section=normal-unknown-parameter-sec3
? A scale's measurement error $E$ (in grams) is normally distributed with mean $0$ and unknown standard deviation $\sigma$. It is known that $P(|E| < 0.35) = 0.9198$. Find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.6$ | 0.9495 | 0.9505 | 0.9515 |
| $1.7$ | 0.9591 | 0.9599 | 0.9608 |
| $1.8$ | 0.9671 | 0.9678 | 0.9686 |

**Answer:** 0.2

**Solution:**
**Step:** The model is $E \sim N(0, \sigma^2)$, and $|E| < 0.35$ is the interval $-0.35 < E < 0.35$. It is symmetric about the mean $0$ with half-width $c = 0.35$.
**Step:** The symmetric-interval rule gives $\Phi\!\left(\dfrac{0.35}{\sigma}\right) = \dfrac{1 + 0.9198}{2} = 0.9599$.
**Step:** The table shows $\Phi(1.75) = 0.9599$ (row $1.7$, column $0.05$), so $\dfrac{0.35}{\sigma} = 1.75$.
**Step:** Solve: $\sigma = \dfrac{0.35}{1.75} = 0.2$ grams.
**Step:** Check: $0.35$ is $1.75$ standard deviations, and about $92\%$ of a normal lies within that distance of the mean.

---

:: id=normal-unknown-parameter-18 kp=normal-unknown-parameter d=1 section=normal-unknown-parameter-sec4
? Given $X \sim N(5, \sigma^2)$ and $P(1 < X < 9) = 0.6826$, find $\sigma^2$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 16

**Solution:**
**Step:** The mean is $5$ and the endpoints $1$ and $9$ are both $4$ away from it, so the interval is symmetric about $\mu$ with half-width $c = 4$. The rule is $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.
**Step:** So $\Phi\!\left(\dfrac{4}{\sigma}\right) = \dfrac{1 + 0.6826}{2} = 0.8413$, and the table gives $\Phi(1.00) = 0.8413$.
**Step:** Then $\dfrac{4}{\sigma} = 1$, so $\sigma = 4$. The question asks for the variance: $\sigma^2 = 16$.

---

:: id=normal-unknown-parameter-19 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec4
? Given $X \sim N(2, \sigma^2)$ and $P(-4 < X < 8) = 0.8664$, find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 4

**Solution:**
**Step:** The mean is $2$. The endpoint $-4$ is $6$ below it and $8$ is $6$ above it, so the interval is symmetric about $\mu$ with half-width $c = 6$.
**Step:** The rule $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$ gives $\Phi\!\left(\dfrac{6}{\sigma}\right) = \dfrac{1 + 0.8664}{2} = 0.9332$.
**Step:** The table has $\Phi(1.50) = 0.9332$, so $\dfrac{6}{\sigma} = 1.5$ and $\sigma = 4$.

---

:: id=normal-unknown-parameter-20 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec4
? Given $X \sim N(-3, \sigma^2)$ and $P(-8 < X < 2) = 0.7888$, find $\sigma^2$, using the table of $\Phi(z)$ below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |

**Answer:** 16

**Solution:**
**Step:** The mean is $-3$. The endpoint $-8$ is $5$ below it and $2$ is $5$ above it, so the interval is symmetric about $\mu$ with half-width $c = 5$.
**Step:** Apply $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$: $\Phi\!\left(\dfrac{5}{\sigma}\right) = \dfrac{1 + 0.7888}{2} = 0.8944$.
**Step:** The table shows $\Phi(1.25) = 0.8944$, so $\dfrac{5}{\sigma} = 1.25$ and $\sigma = 4$. The variance is $\sigma^2 = 16$.

---

:: id=normal-unknown-parameter-21 kp=normal-unknown-parameter d=2 section=normal-unknown-parameter-sec4
? Given $X \sim N(\mu, 3^2)$ and $P(-0.5\mu < X < 2.5\mu) = 0.7286$ for some $\mu > 0$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 2.2

**Solution:**
**Step:** Write the endpoints relative to the mean: $-0.5\mu = \mu - 1.5\mu$ and $2.5\mu = \mu + 1.5\mu$. Both are $1.5\mu$ from $\mu$, so the interval is symmetric with half-width $c = 1.5\mu$.
**Step:** The rule $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$ with $\sigma = 3$ gives $\Phi\!\left(\dfrac{1.5\mu}{3}\right) = \Phi(0.5\mu) = \dfrac{1 + 0.7286}{2} = 0.8643$.
**Step:** The table has $\Phi(1.10) = 0.8643$, so $0.5\mu = 1.1$.
**Step:** Solve for $\mu$ by doubling: $0.5\mu = 1.1$ gives $\mu = 2.2$, which is positive as the problem requires.

---

:: id=normal-unknown-parameter-22 kp=normal-unknown-parameter d=4 section=normal-unknown-parameter-sec4
? A machine fills bags with a mean of $250$ g and an unknown standard deviation $\sigma$. It is known that $95.44\%$ of the bags weigh between $244$ g and $256$ g. Find $\sigma$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |
| $2.0$ | 0.9772 | 0.9778 | 0.9783 |
| $2.1$ | 0.9821 | 0.9826 | 0.9830 |

**Answer:** 3

**Solution:**
**Step:** The model is $X \sim N(250, \sigma^2)$ and the given fact is $P(244 < X < 256) = 0.9544$.
**Step:** Both endpoints are $6$ g from the mean ($250 - 6 = 244$ and $250 + 6 = 256$), so the interval is symmetric about $\mu$ with half-width $c = 6$.
**Step:** The rule $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$ gives $\Phi\!\left(\dfrac{6}{\sigma}\right) = \dfrac{1 + 0.9544}{2} = 0.9772$.
**Step:** The table shows $\Phi(2.00) = 0.9772$, so $\dfrac{6}{\sigma} = 2$ and $\sigma = 3$ g.
**Step:** Check: $\pm 6$ g is $\pm 2$ standard deviations, which holds about $95\%$ of a normal distribution.

---

:: id=normal-unknown-parameter-23 kp=normal-unknown-parameter d=4 section=normal-unknown-parameter-sec4
? Given $X \sim N(\mu, 2^2)$ and $P(-1.5\mu < X < 3.5\mu) = 0.6826$ for some $\mu > 0$, find $\mu$, using the table of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |

**Answer:** 0.8

**Solution:**
**Step:** The symmetric-interval rule needs the endpoints to be equally far from the mean. Write them relative to $\mu$: $-1.5\mu = \mu - 2.5\mu$ and $3.5\mu = \mu + 2.5\mu$. Both are $2.5\mu$ away, so the interval is symmetric with half-width $c = 2.5\mu$.
**Step:** The rule is $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$. With $\sigma = 2$ and $P = 0.6826$,
$$\Phi\!\left(\frac{2.5\mu}{2}\right) = \Phi(1.25\mu) = \frac{1 + 0.6826}{2} = 0.8413.$$
**Step:** The table shows $\Phi(1.00) = 0.8413$, so $1.25\mu = 1$.
**Step:** Solve: $\mu = \dfrac{1}{1.25} = 0.8$.
**Step:** Check: then the interval is $-1.2 < X < 2.8$ with half-width $2$, which is exactly one standard deviation ($\sigma = 2$) on each side of $0.8$. One standard deviation either side holds about $68\%$, matching $0.6826$.

---

:: id=normal-unknown-parameter-24 kp=normal-unknown-parameter d=5 section=normal-unknown-parameter-sec2
? Given $X \sim N(\mu, \sigma^2)$ with $P(X < 10) = 0.8413$ and $P(X < 4) = 0.1587$, find $\sigma$, using the tables of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

**Answer:** 3

**Solution:**
**Step:** Both $\mu$ and $\sigma$ are unknown, so we need two equations. Each probability gives one, using $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.
**Step:** First fact: $\Phi\!\left(\dfrac{10 - \mu}{\sigma}\right) = 0.8413$. The table has $\Phi(1.00) = 0.8413$, so $\dfrac{10 - \mu}{\sigma} = 1$, that is $10 - \mu = \sigma$.
**Step:** Second fact: $\Phi\!\left(\dfrac{4 - \mu}{\sigma}\right) = 0.1587$. The table has $\Phi(-1.00) = 0.1587$, so $\dfrac{4 - \mu}{\sigma} = -1$, that is $4 - \mu = -\sigma$.
**Step:** Subtract the second equation from the first. The $\mu$ cancels:
$$(10 - \mu) - (4 - \mu) = \sigma - (-\sigma) \quad\Longrightarrow\quad 6 = 2\sigma.$$
**Step:** So $\sigma = 3$. (Then $\mu = 10 - 3 = 7$, which sits exactly halfway between $4$ and $10$.) Check: $4$ and $10$ are each one standard deviation from $7$.

---

:: id=normal-unknown-parameter-25 kp=normal-unknown-parameter d=5 section=normal-unknown-parameter-sec1
? Given $X \sim N(\mu, \sigma^2)$ with $P(X < 12) = 0.9772$ and $P(X < 4) = 0.0228$, find $\mu$, using the tables of $\Phi(z)$ below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |
| $2.0$ | 0.9772 | 0.9778 | 0.9783 |
| $2.1$ | 0.9821 | 0.9826 | 0.9830 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-2.1$ | 0.0179 | 0.0174 | 0.0170 |
| $-2.0$ | 0.0228 | 0.0222 | 0.0217 |
| $-1.9$ | 0.0287 | 0.0281 | 0.0274 |

**Answer:** 8

**Solution:**
**Step:** Two unknowns need two equations, and each probability gives one through $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.
**Step:** First fact: $\Phi\!\left(\dfrac{12 - \mu}{\sigma}\right) = 0.9772$. The table has $\Phi(2.00) = 0.9772$, so $12 - \mu = 2\sigma$.
**Step:** Second fact: $\Phi\!\left(\dfrac{4 - \mu}{\sigma}\right) = 0.0228$. The table has $\Phi(-2.00) = 0.0228$, so $4 - \mu = -2\sigma$.
**Step:** Add the two equations. The $\sigma$ terms cancel:
$$(12 - \mu) + (4 - \mu) = 2\sigma - 2\sigma \quad\Longrightarrow\quad 16 - 2\mu = 0.$$
**Step:** So $\mu = 8$. (And $\sigma = \dfrac{12 - 8}{2} = 2$.) Check: $12$ and $4$ are each $4$ from $8$, which is $2$ standard deviations, so they cut off tails of equal size, $0.0228$ each.

---

