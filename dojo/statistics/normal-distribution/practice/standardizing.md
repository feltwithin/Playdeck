:: id=standardizing-01 kp=standardizing d=1 section=normal-distribution-sec1
? For $X \sim N(10, 2^2)$, find $P(X < 12.7)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.2$ | 0.8925 | 0.8944 | 0.8962 |
| $1.3$ | 0.9099 | 0.9115 | 0.9131 |
| $1.4$ | 0.9251 | 0.9265 | 0.9279 |

**Answer:** 0.9115
**Tolerance:** 0.00005

**Solution:**
**Step:** For $X \sim N(\mu, \sigma^2)$, standardizing gives $$P(X < x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$ Here $\mu = 10$ and $\sigma = 2$.
**Step:** Compute the z-value: $\dfrac{12.7 - 10}{2} = \dfrac{2.7}{2} = 1.35$, so $P(X < 12.7) = \Phi(1.35)$.
**Step:** Row $1.3$ and column $0.05$ give $0.9115$. Check: $12.7$ is above the mean, so the answer is above $0.5$.

---

:: id=standardizing-02 kp=standardizing d=1 section=normal-distribution-sec1
? For $X \sim N(50, 10^2)$, find $P(X < 41.6)$, using the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.9$ | 0.1762 | 0.1736 | 0.1711 |
| $-0.8$ | 0.2033 | 0.2005 | 0.1977 |
| $-0.7$ | 0.2327 | 0.2296 | 0.2266 |

**Answer:** 0.2005
**Tolerance:** 0.00005

**Solution:**
**Step:** Standardizing gives $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. The notation $N(50, 10^2)$ says $\mu = 50$ and $\sigma = 10$.
**Step:** The z-value is $\dfrac{41.6 - 50}{10} = \dfrac{-8.4}{10} = -0.84$, so we need $\Phi(-0.84)$.
**Step:** Row $-0.8$ and column $0.04$ give $0.2005$. Check: $41.6$ is below the mean, so less than half of the probability is to its left.

---

:: id=standardizing-03 kp=standardizing d=1 section=normal-distribution-sec1
? For $X \sim N(3, 4)$, find $P(X \le 4.24)$, using the table below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.5$ | 0.6950 | 0.6985 | 0.7019 |
| $0.6$ | 0.7291 | 0.7324 | 0.7357 |
| $0.7$ | 0.7611 | 0.7642 | 0.7673 |

**Answer:** 0.7324
**Tolerance:** 0.00005

**Solution:**
**Step:** The second number in $N(3, 4)$ is the **variance**, so $\sigma^2 = 4$ and $\sigma = 2$. The mean is $\mu = 3$.
**Step:** Standardize: $P(X \le 4.24) = \Phi\!\left(\dfrac{4.24 - 3}{2}\right) = \Phi(0.62)$.
**Step:** Row $0.6$ and column $0.02$ give $0.7324$. Check: $4.24$ is above the mean $3$, so more than half is to its left.

---

:: id=standardizing-04 kp=standardizing d=1 section=normal-distribution-sec1
? For $X \sim N(100, 20^2)$, find $P(X < 122.6)$, using the table below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.0$ | 0.8461 | 0.8485 | 0.8508 |
| $1.1$ | 0.8686 | 0.8708 | 0.8729 |
| $1.2$ | 0.8888 | 0.8907 | 0.8925 |

**Answer:** 0.8708
**Tolerance:** 0.00005

**Solution:**
**Step:** The rule is $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$, with $\mu = 100$ and $\sigma = 20$ read from $N(100, 20^2)$.
**Step:** The z-value is $\dfrac{122.6 - 100}{20} = \dfrac{22.6}{20} = 1.13$.
**Step:** Row $1.1$ and column $0.03$ give $\Phi(1.13) = 0.8708$. Check: above $0.5$, matching a point above the mean.

---

:: id=standardizing-05 kp=standardizing d=2 section=normal-distribution-sec1
? Adult heights in a town are normally distributed with mean $170$ cm and standard deviation $8$ cm. Find the probability that a randomly chosen adult is shorter than $157.2$ cm, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.7$ | 0.0446 | 0.0436 | 0.0427 |
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |

**Answer:** 0.0548
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be a height, so $X \sim N(170, 8^2)$. Standardizing, $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.
**Step:** The z-value is $\dfrac{157.2 - 170}{8} = \dfrac{-12.8}{8} = -1.60$.
**Step:** Row $-1.6$ and column $0.00$ give $\Phi(-1.60) = 0.0548$.
**Step:** Check: $157.2$ is $1.6$ standard deviations below the mean, a thin tail. About $5\%$ is reasonable.

---

:: id=standardizing-06 kp=standardizing d=2 section=normal-distribution-sec1
? For $X \sim N(-4, 9)$, find $P(X < -7.9)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |
| $-1.3$ | 0.0968 | 0.0951 | 0.0934 |
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |

**Answer:** 0.0968
**Tolerance:** 0.00005

**Solution:**
**Step:** In $N(-4, 9)$ the mean is $\mu = -4$ and the variance is $9$, so $\sigma = \sqrt{9} = 3$. A negative mean changes nothing in the formula.
**Step:** Standardize: $\dfrac{-7.9 - (-4)}{3} = \dfrac{-3.9}{3} = -1.30$, so $P(X < -7.9) = \Phi(-1.30)$.
**Step:** Row $-1.3$ and column $0.00$ give $0.0968$. Check: $-7.9$ is below the mean $-4$, so a small left tail is expected.

---

:: id=standardizing-07 kp=standardizing d=2 section=normal-distribution-sec1
? For $X \sim N(0.5, 0.04)$, find $P(X < 0.72)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 0.8643
**Tolerance:** 0.00005

**Solution:**
**Step:** The second number is the variance, $0.04$, so $\sigma = \sqrt{0.04} = 0.2$. The mean is $\mu = 0.5$.
**Step:** Standardize: $\dfrac{0.72 - 0.5}{0.2} = \dfrac{0.22}{0.2} = 1.10$, so $P(X < 0.72) = \Phi(1.10)$.
**Step:** Row $1.1$ and column $0.00$ give $0.8643$. Check: the value is above the mean, so the probability exceeds $0.5$.

---

:: id=standardizing-08 kp=standardizing d=2 section=normal-distribution-sec1
? Let $X \sim N(12, 25)$. Which expression equals $P(X < 17)$?

1. $\Phi(1)$
2. $\Phi(0.2)$
3. $\Phi(5)$
4. $\Phi(-1)$
5. $\Phi(3.4)$

**Correct:** 1

**Solution:**
**Step:** For $X \sim N(\mu, \sigma^2)$, $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. We must subtract the mean and divide by the **standard deviation**.
**Step:** The second number, $25$, is the variance, so $\sigma = \sqrt{25} = 5$. With $\mu = 12$ and $x = 17$ we get $\dfrac{17 - 12}{5} = 1$, so the answer is $\Phi(1)$.
**Step:** Why the others fail: option 2 divides by the variance $25$ instead of $\sigma$. Option 3 forgets to divide by anything. Option 4 subtracts in the wrong order, $12 - 17$. Option 5 divides $17$ by $5$ without subtracting the mean.

---

:: id=standardizing-09 kp=standardizing d=1 section=normal-distribution-sec2
? For $X \sim N(5, 4^2)$, find $P(X > 8.2)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Answer:** 0.2119
**Tolerance:** 0.00005

**Solution:**
**Step:** For an upper tail, standardize and use the complement: $$P(X > x) = 1 - \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$ Here $\mu = 5$ and $\sigma = 4$.
**Step:** The z-value is $\dfrac{8.2 - 5}{4} = 0.80$, and the table gives $\Phi(0.80) = 0.7881$.
**Step:** $P(X > 8.2) = 1 - 0.7881 = 0.2119$. Check: above the mean, so under half the probability lies to the right.

---

:: id=standardizing-10 kp=standardizing d=1 section=normal-distribution-sec2
? For $X \sim N(60, 5^2)$, find $P(X \ge 52.5)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |

**Answer:** 0.9332
**Tolerance:** 0.00005

**Solution:**
**Step:** $X$ is continuous, so $P(X \ge 52.5) = P(X > 52.5) = 1 - \Phi\!\left(\dfrac{52.5 - \mu}{\sigma}\right)$ with $\mu = 60$ and $\sigma = 5$.
**Step:** The z-value is $\dfrac{52.5 - 60}{5} = -1.50$, and the table gives $\Phi(-1.50) = 0.0668$.
**Step:** $P = 1 - 0.0668 = 0.9332$. Check: $52.5$ is well below the mean, so most of the probability lies to its right.

---

:: id=standardizing-11 kp=standardizing d=2 section=normal-distribution-sec2
? For $X \sim N(2, 9)$, find $P(X > -1.27)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |
| $-0.9$ | 0.1660 | 0.1635 | 0.1611 |

**Answer:** 0.8621
**Tolerance:** 0.00005

**Solution:**
**Step:** The variance is $9$, so $\sigma = 3$, and $\mu = 2$. For an upper tail, $P(X > x) = 1 - \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.
**Step:** The z-value is $\dfrac{-1.27 - 2}{3} = \dfrac{-3.27}{3} = -1.09$.
**Step:** Row $-1.0$ and column $0.09$ give $\Phi(-1.09) = 0.1379$, so $P = 1 - 0.1379 = 0.8621$.
**Step:** Check: $-1.27$ is below the mean $2$, so the area to its right is large.

---

:: id=standardizing-12 kp=standardizing d=2 section=normal-distribution-sec2
? For $X \sim N(40, 6^2)$, find $P(X > 47.38)$, using the table below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.1$ | 0.8686 | 0.8708 | 0.8729 |
| $1.2$ | 0.8888 | 0.8907 | 0.8925 |
| $1.3$ | 0.9066 | 0.9082 | 0.9099 |

**Answer:** 0.1093
**Tolerance:** 0.00005

**Solution:**
**Step:** Standardize and take the complement: $P(X > x) = 1 - \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$, with $\mu = 40$ and $\sigma = 6$.
**Step:** The z-value is $\dfrac{47.38 - 40}{6} = \dfrac{7.38}{6} = 1.23$.
**Step:** Row $1.2$ and column $0.03$ give $\Phi(1.23) = 0.8907$, so $P = 1 - 0.8907 = 0.1093$.
**Step:** Check: a small upper tail, as $47.38$ is over one standard deviation above the mean.

---

:: id=standardizing-13 kp=standardizing d=2 section=normal-distribution-sec2
? The waiting time at a clinic is normally distributed with mean $8$ minutes and standard deviation $2.5$ minutes. Find the probability that a patient waits more than $11.5$ minutes, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |

**Answer:** 0.0808
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X \sim N(8, 2.5^2)$ be the waiting time. For an upper tail $P(X > x) = 1 - \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.
**Step:** The z-value is $\dfrac{11.5 - 8}{2.5} = \dfrac{3.5}{2.5} = 1.40$, and the table gives $\Phi(1.40) = 0.9192$.
**Step:** $P(X > 11.5) = 1 - 0.9192 = 0.0808$.
**Step:** Check: waiting $1.4$ standard deviations longer than average is unusual, so about $8\%$ makes sense.

---

:: id=standardizing-14 kp=standardizing d=3 section=normal-distribution-sec2
? For $X \sim N(75, 64)$, find $P(X \ge 61.16)$, using the table below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-1.8$ | 0.0344 | 0.0336 | 0.0329 |
| $-1.7$ | 0.0427 | 0.0418 | 0.0409 |
| $-1.6$ | 0.0526 | 0.0516 | 0.0505 |

**Answer:** 0.9582
**Tolerance:** 0.00005

**Solution:**
**Step:** The variance is $64$, so $\sigma = \sqrt{64} = 8$, and $\mu = 75$. Because $X$ is continuous, $P(X \ge 61.16) = P(X > 61.16)$.
**Step:** Standardize: $\dfrac{61.16 - 75}{8} = \dfrac{-13.84}{8} = -1.73$.
**Step:** The table gives $\Phi(-1.73) = 0.0418$ (row $-1.7$, column $0.03$). The upper tail is the complement: $1 - 0.0418 = 0.9582$.
**Step:** Check: $61.16$ is far below the mean, so nearly all of the probability lies to its right.

---

:: id=standardizing-15 kp=standardizing d=3 section=normal-distribution-sec2
? For $X \sim N(-2, 0.25)$, find $P(X > -1.4)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

**Answer:** 0.1151
**Tolerance:** 0.00005

**Solution:**
**Step:** The variance is $0.25$, so $\sigma = \sqrt{0.25} = 0.5$, and the mean is $\mu = -2$. Subtracting a negative mean means adding: $x - \mu = -1.4 - (-2) = 0.6$.
**Step:** Standardize: $\dfrac{0.6}{0.5} = 1.20$, so $P(X > -1.4) = P(Z > 1.20)$.
**Step:** The table gives $\Phi(1.20) = 0.8849$, so the upper tail is $1 - 0.8849 = 0.1151$.
**Step:** Check: $-1.4$ is $1.2$ standard deviations above the mean, a thin upper tail.

---

:: id=standardizing-16 kp=standardizing d=2 section=normal-distribution-sec3
? For $X \sim N(20, 4^2)$, find $P(18 < X < 26)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.6$ | 0.2743 | 0.2709 | 0.2676 |
| $-0.5$ | 0.3085 | 0.3050 | 0.3015 |
| $-0.4$ | 0.3446 | 0.3409 | 0.3372 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.6247
**Tolerance:** 0.0001

**Solution:**
**Step:** For an interval, standardize both ends and subtract: $$P(a < X < b) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right).$$ Here $\mu = 20$ and $\sigma = 4$.
**Step:** The ends become $\dfrac{18 - 20}{4} = -0.50$ and $\dfrac{26 - 20}{4} = 1.50$.
**Step:** From the tables, $\Phi(1.50) = 0.9332$ and $\Phi(-0.50) = 0.3085$. Then $P = 0.9332 - 0.3085 = 0.6247$.
**Step:** Check: positive and below $1$, and the interval covers the middle, so a share above half is right.

---

:: id=standardizing-17 kp=standardizing d=2 section=normal-distribution-sec3
? IQ scores are normally distributed with mean $100$ and standard deviation $15$. Find the probability that a score lies between $85$ and $115$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |

**Answer:** 0.6826
**Tolerance:** 0.0001

**Solution:**
**Step:** Let $X \sim N(100, 15^2)$. The interval rule is $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$ with each end standardized by $z = \dfrac{x - 100}{15}$.
**Step:** The ends are $z_a = \dfrac{85 - 100}{15} = -1.00$ and $z_b = \dfrac{115 - 100}{15} = 1.00$.
**Step:** From the tables, $\Phi(1.00) = 0.8413$ and $\Phi(-1.00) = 0.1587$, so $P = 0.8413 - 0.1587 = 0.6826$.
**Step:** Check: the interval is one standard deviation either side of the mean, and the share is about $68\%$.

---

:: id=standardizing-18 kp=standardizing d=3 section=normal-distribution-sec3
? For $X \sim N(7, 9)$, find $P(5.5 < X < 11.2)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.6$ | 0.2743 | 0.2709 | 0.2676 |
| $-0.5$ | 0.3085 | 0.3050 | 0.3015 |
| $-0.4$ | 0.3446 | 0.3409 | 0.3372 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |

**Answer:** 0.6107
**Tolerance:** 0.0001

**Solution:**
**Step:** The variance is $9$, so $\sigma = 3$, and $\mu = 7$. An interval is $\Phi(z_b) - \Phi(z_a)$ with each end standardized separately.
**Step:** The lower end is $z_a = \dfrac{5.5 - 7}{3} = -0.50$ and the upper end is $z_b = \dfrac{11.2 - 7}{3} = 1.40$.
**Step:** The tables give $\Phi(1.40) = 0.9192$ and $\Phi(-0.50) = 0.3085$.
**Step:** $P = 0.9192 - 0.3085 = 0.6107$. Check: the larger end gives the larger $\Phi$, so the difference is positive.

---

:: id=standardizing-19 kp=standardizing d=3 section=normal-distribution-sec3
? For $X \sim N(50, 100)$, find $P(38 < X < 62.4)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.3$ | 0.0968 | 0.0951 | 0.0934 |
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |

**Answer:** 0.7774
**Tolerance:** 0.0001

**Solution:**
**Step:** The variance is $100$, so $\sigma = \sqrt{100} = 10$, and $\mu = 50$. We use $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$.
**Step:** Standardize: $z_a = \dfrac{38 - 50}{10} = -1.20$ and $z_b = \dfrac{62.4 - 50}{10} = 1.24$.
**Step:** The tables give $\Phi(1.24) = 0.8925$ (row $1.2$, column $0.04$) and $\Phi(-1.20) = 0.1151$.
**Step:** $P = 0.8925 - 0.1151 = 0.7774$. Check: the strip is slightly more than one standard deviation either side, so roughly three quarters is right.

---

:: id=standardizing-20 kp=standardizing d=3 section=normal-distribution-sec3
? A machine fills packets whose weights are normally distributed with mean $250$ g and variance $64$ g$^2$. Find the probability that a packet weighs between $240$ g and $262$ g, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |
| $-1.2$ | 0.1075 | 0.1056 | 0.1038 |
| $-1.1$ | 0.1271 | 0.1251 | 0.1230 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.8276
**Tolerance:** 0.0001

**Solution:**
**Step:** Let $X \sim N(250, 64)$. The variance is $64$, so $\sigma = 8$ g. An interval is $\Phi(z_b) - \Phi(z_a)$.
**Step:** Standardize both ends: $z_a = \dfrac{240 - 250}{8} = -1.25$ and $z_b = \dfrac{262 - 250}{8} = 1.50$.
**Step:** The tables give $\Phi(1.50) = 0.9332$ and $\Phi(-1.25) = 0.1056$ (row $-1.2$, column $0.05$).
**Step:** $P = 0.9332 - 0.1056 = 0.8276$. Check: more than $80\%$ of packets lie within about $1.5$ standard deviations of the mean.

---

:: id=standardizing-21 kp=standardizing d=3 section=normal-distribution-sec3
? For $X \sim N(-3, 16)$, find $P(-9 < X < -1)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |

**Answer:** 0.6247
**Tolerance:** 0.0001

**Solution:**
**Step:** The variance is $16$, so $\sigma = 4$, and $\mu = -3$. Subtracting a negative mean adds $3$, so be careful with signs.
**Step:** Standardize: $z_a = \dfrac{-9 - (-3)}{4} = \dfrac{-6}{4} = -1.50$ and $z_b = \dfrac{-1 - (-3)}{4} = \dfrac{2}{4} = 0.50$.
**Step:** The tables give $\Phi(0.50) = 0.6915$ and $\Phi(-1.50) = 0.0668$.
**Step:** $P = 0.6915 - 0.0668 = 0.6247$. Check: the interval spans $1.5$ standard deviations below the mean up to half a standard deviation above, so about $60\%$ is reasonable.

---

:: id=standardizing-22 kp=standardizing d=4 section=normal-distribution-sec3
? A sensor reading is normally distributed with mean $0.3$ and variance $0.0016$. Find the probability that a reading lies between $0.25$ and $0.37$, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |
| $-1.2$ | 0.1075 | 0.1056 | 0.1038 |
| $-1.1$ | 0.1271 | 0.1251 | 0.1230 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.6$ | 0.9495 | 0.9505 | 0.9515 |
| $1.7$ | 0.9591 | 0.9599 | 0.9608 |
| $1.8$ | 0.9671 | 0.9678 | 0.9686 |

**Answer:** 0.8543
**Tolerance:** 0.0001

**Solution:**
**Step:** The reading $X$ has $\mu = 0.3$ and variance $0.0016$, so $\sigma = \sqrt{0.0016} = 0.04$. The interval rule is $\Phi(z_b) - \Phi(z_a)$.
**Step:** Standardize the lower end: $z_a = \dfrac{0.25 - 0.3}{0.04} = \dfrac{-0.05}{0.04} = -1.25$.
**Step:** Standardize the upper end: $z_b = \dfrac{0.37 - 0.3}{0.04} = \dfrac{0.07}{0.04} = 1.75$.
**Step:** The tables give $\Phi(1.75) = 0.9599$ and $\Phi(-1.25) = 0.1056$, so $P = 0.9599 - 0.1056 = 0.8543$.
**Step:** Check: the interval is about $1.25$ standard deviations below and $1.75$ above the mean, covering most of the probability.

---

:: id=standardizing-23 kp=standardizing d=4 section=normal-distribution-sec3
? For $X \sim N(80, 12^2)$, find $P(|X - 80| < 18)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.8664
**Tolerance:** 0.0001

**Solution:**
**Step:** The inequality $|X - 80| < 18$ means $X$ is within $18$ of the mean: it is the interval $62 < X < 98$. We turn it into an interval first, then standardize.
**Step:** With $\mu = 80$ and $\sigma = 12$, the ends are $z_a = \dfrac{62 - 80}{12} = -1.50$ and $z_b = \dfrac{98 - 80}{12} = 1.50$.
**Step:** The tables give $\Phi(1.50) = 0.9332$ and $\Phi(-1.50) = 0.0668$.
**Step:** $P = 0.9332 - 0.0668 = 0.8664$. Check: the ends are symmetric about the mean, and indeed the two values of $\Phi$ add to $1$.

---

:: id=standardizing-24 kp=standardizing d=4 section=normal-distribution-sec3
? For $X \sim N(30, 5^2)$, find $P(X < 22 \text{ or } X > 38)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.7$ | 0.0446 | 0.0436 | 0.0427 |
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |
| $1.7$ | 0.9554 | 0.9564 | 0.9573 |

**Answer:** 0.1096
**Tolerance:** 0.0001

**Solution:**
**Step:** The two events are disjoint tails, so their probabilities add: $P = P(X < 22) + P(X > 38)$. Standardize each with $\mu = 30$ and $\sigma = 5$.
**Step:** The lower tail: $\dfrac{22 - 30}{5} = -1.60$, so $P(X < 22) = \Phi(-1.60) = 0.0548$.
**Step:** The upper tail: $\dfrac{38 - 30}{5} = 1.60$, so $P(X > 38) = 1 - \Phi(1.60) = 1 - 0.9452 = 0.0548$.
**Step:** Add the tails: $0.0548 + 0.0548 = 0.1096$.
**Step:** Check: it is the complement of the central interval, $1 - (0.9452 - 0.0548) = 0.1096$.

---

:: id=standardizing-25 kp=standardizing d=5 section=normal-distribution-sec3
? Two machines fill bags. Bag weight $X \sim N(100, 15^2)$ for machine A and $Y \sim N(90, 6^2)$ for machine B. Find $P(X > 118) - P(Y > 99)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.0483
**Tolerance:** 0.0001

**Solution:**
**Step:** Each upper tail is standardized with its own mean and standard deviation: $P(W > w) = 1 - \Phi\!\left(\dfrac{w - \mu}{\sigma}\right)$. The two variables have different $\mu$ and $\sigma$, so they must not share a z-value.
**Step:** For $X$: $\dfrac{118 - 100}{15} = 1.20$, so $P(X > 118) = 1 - 0.8849 = 0.1151$.
**Step:** For $Y$: $\dfrac{99 - 90}{6} = 1.50$, so $P(Y > 99) = 1 - 0.9332 = 0.0668$.
**Step:** Subtract the second probability from the first: $0.1151 - 0.0668 = 0.0483$.
**Step:** Check: both tails are small and positive, and machine A has the slightly larger tail ($1.2$ standard deviations is less extreme than $1.5$, so its tail should be larger). The sign of the answer agrees.
