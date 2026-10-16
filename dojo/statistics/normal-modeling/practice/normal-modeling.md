:: id=normal-modeling-01 kp=normal-modeling d=1 section=normal-modeling-sec1
? Which of the five histograms might be normally distributed?

![Five histograms labelled A to E: one is a symmetric bell shape, the others are flat, skewed, U-shaped or two-peaked](https://posh-nightingale-269.convex.site/dojo/figures/14c1001a5b4c14bc.svg)

1. A
2. B
3. C
4. D
5. E

**Correct:** 2

**Solution:**
**Step:** A normal distribution has a bell-shaped density: one peak at the mean, two mirror-image sides, and tails that thin out smoothly. So a data set might be normal when its histogram has that shape.
**Step:** Check each histogram. A is flat, with no peak. C leans to the right with a long tail on that side. D has two separate peaks. E starts at its tallest bar and only decays, so it has no central peak.
**Step:** B has one peak in the middle, its two halves mirror each other, and the bars shrink smoothly on both sides. So the answer is **B**. (The shape only says B *might* be normal. Other bell-shaped distributions exist, so a normality test would still be needed.)

---

:: id=normal-modeling-02 kp=normal-modeling d=1 section=normal-modeling-sec1
? Which of these data sets could reasonably be modeled by a normal distribution, judging from its histogram?

![Five histograms labelled A to E: one is a symmetric bell shape, the others are flat, skewed, U-shaped or two-peaked](https://posh-nightingale-269.convex.site/dojo/figures/6093e52a92eab670.svg)

1. A
2. B
3. C
4. D
5. E

**Correct:** 3

**Solution:**
**Step:** The first thing to check for a normal model is the shape of the histogram. A normal density has one central peak, mirror-image sides and thin tails, with the mean, median and mode all at the centre.
**Step:** A leans to the left, with a long tail on the left. B is U-shaped, with its tallest bars at the two ends. D is flat. E leans to the right with a long right tail. None of these is symmetric around one central peak.
**Step:** C is the only histogram with one central peak, two mirror-image sides and thin tails, so the answer is **C**. It is a candidate for a normal model, not a proof of one.

---

:: id=normal-modeling-03 kp=normal-modeling d=1 section=normal-modeling-sec1
? Five large data sets are summarized by the histograms below. Which one might be normally distributed?

![Five histograms labelled A to E: one is a symmetric bell shape, the others are flat, skewed, U-shaped or two-peaked](https://posh-nightingale-269.convex.site/dojo/figures/ccd2766fed6ab7d1.svg)

1. A
2. B
3. C
4. D
5. E

**Correct:** 5

**Solution:**
**Step:** A normal model is only plausible when the histogram is roughly bell-shaped: a single peak in the middle, the left and right halves mirroring each other, and thin tails.
**Step:** A has two peaks. B and D are lopsided, with a long tail to the right in B and to the left in D. C is flat, so it has no peak at all.
**Step:** E has one peak in the middle, mirror-image sides and thin tails. So the answer is **E**. Because other distributions can also look like this, E only *might* be normal.

---

:: id=normal-modeling-04 kp=normal-modeling d=2 section=normal-modeling-sec1
? A lab measures one steel rod $400$ times. Which description of the histogram of these measurements suggests that a normal model might be reasonable?

1. Every interval holds about the same number of measurements, so the histogram is flat.
2. There is a tall bar at the smallest values and a long tail trailing off to the right.
3. There are two separate peaks, one near each end of the range.
4. There is one peak at the centre, the two halves mirror each other, and the tails are thin.
5. The peak sits at the right end and a long tail trails off to the left.

**Correct:** 4

**Solution:**
**Step:** A normal density is symmetric about its mean: one peak at the centre, mirror-image sides, thin tails. We test each description against that picture.
**Step:** Option 1 is flat, so there is no peak. Option 2 is skewed to the right. Option 3 has two peaks. Option 5 is skewed to the left. Each of these breaks the symmetry or the single peak, so a normal model would fit badly.
**Step:** Option 4 describes a single central peak with mirror-image sides and thin tails, so it is the only one that **might** be normal. Rod measurement errors are a classic example.

---

:: id=normal-modeling-05 kp=normal-modeling d=3 section=normal-modeling-sec1
? A statistician is deciding whether to model a data set with a normal distribution $N(\mu, \sigma^2)$. Which statements are true?

1. A bell-shaped histogram proves that the data are normal.
2. For a normal distribution, the mean, the median and the mode are all equal to $\mu$.
3. A strongly right-skewed histogram is a good reason not to use a normal model.
4. A normal model gives probability exactly zero to every value more than $3\sigma$ away from the mean.
5. Because other distributions can also be bell-shaped, statisticians run normality tests as well as looking at the shape.

**Correct:** 2, 3, 5

**Solution:**
**Step:** The normal density is bell-shaped and symmetric about $\mu$. A shape check can rule a normal model out, but it cannot prove one in.
**Step:** Statement 1 is false: other distributions are bell-shaped too, so the shape alone does not prove normality. Statement 2 is true, because a symmetric single-peaked density has its mean, median and mode at the centre $\mu$.
**Step:** Statement 3 is true, since a normal model is symmetric and a strong right skew breaks that. Statement 4 is false: the normal density is positive everywhere, and the area beyond $3\sigma$ is small but not zero. Statement 5 is true, which is exactly why normality tests exist.
**Step:** So the true statements are 2, 3 and 5.

---

:: id=normal-modeling-06 kp=normal-modeling d=1 section=normal-modeling-sec2
? The resting heart rates of a team's athletes (in beats per minute) are normally distributed with mean $62$ and standard deviation $7$. What is the probability that a randomly chosen athlete has a heart rate below $68$? Use the table below and round to $2$ decimal places.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.7$ | 0.7734 | 0.7764 | 0.7794 |
| $0.8$ | 0.8023 | 0.8051 | 0.8078 |
| $0.9$ | 0.8289 | 0.8315 | 0.8340 |

**Answer:** 0.81
**Tolerance:** 0.005

**Solution:**
**Step:** Let $X$ be an athlete's heart rate, so $X \sim N(62, 7^2)$. To find $P(X < x)$ for a normal variable we standardize with
$$z = \frac{x - \mu}{\sigma},$$
where $\mu$ is the mean and $\sigma$ the standard deviation, and then use $P(X < x) = \Phi(z)$, the area to the left of $z$.
**Step:** Here $z = \dfrac{68 - 62}{7} = 0.857\ldots$, which rounds to $0.86$ so that we can use the table.
**Step:** The table gives $\Phi(0.86)$ in row $0.8$, column $0.06$: $0.8051$. So $P(X < 68) \approx 0.81$. Check: $68$ is a bit under one standard deviation above the mean, so a bit more than $0.8$ should lie to its left.

---

:: id=normal-modeling-07 kp=normal-modeling d=1 section=normal-modeling-sec2
? The masses of ripe apples (in grams) are normally distributed with mean $150$ and standard deviation $12$. What is the probability that a randomly chosen apple weighs $135$ g or more? Use the table below and round to $2$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |
| $-1.2$ | 0.1075 | 0.1056 | 0.1038 |
| $-1.1$ | 0.1271 | 0.1251 | 0.1230 |

**Answer:** 0.89
**Tolerance:** 0.005

**Solution:**
**Step:** With $X \sim N(150, 12^2)$ we want $P(X \ge 135)$. The table gives left-hand areas $\Phi(z)$, so an upper-tail probability needs the complement:
$$P(X \ge x) = 1 - \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$
**Step:** Standardize: $z = \dfrac{135 - 150}{12} = -1.25$.
**Step:** The table gives $\Phi(-1.25) = 0.1056$ (row $-1.2$, column $0.05$). So $P(X \ge 135) = 1 - 0.1056 = 0.8944 \approx 0.89$. Check: $135$ is more than one standard deviation below the mean, so most apples are heavier than that.

---

:: id=normal-modeling-08 kp=normal-modeling d=2 section=normal-modeling-sec2
? The waiting times at a clinic (in minutes) are normally distributed with mean $18$ and standard deviation $4$. What is the probability that a randomly chosen patient waits more than $14$ but less than $25$ minutes? Use the two tables below and round to $2$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $1.6$ | 0.9495 | 0.9505 | 0.9515 |
| $1.7$ | 0.9591 | 0.9599 | 0.9608 |
| $1.8$ | 0.9671 | 0.9678 | 0.9686 |

**Answer:** 0.80
**Tolerance:** 0.005

**Solution:**
**Step:** Let $X$ be the waiting time, so $X \sim N(18, 4^2)$ and we want $P(14 < X < 25)$. For a normal variable, each endpoint is standardized with $z = \dfrac{x - \mu}{\sigma}$, and the area between two $z$-values is a difference of left-hand areas:
$$P(a < Z < b) = \Phi(b) - \Phi(a).$$
**Step:** Standardize both endpoints: $z_1 = \dfrac{14 - 18}{4} = -1$ and $z_2 = \dfrac{25 - 18}{4} = 1.75$.
**Step:** From the tables, $\Phi(-1) = 0.1587$ and $\Phi(1.75) = 0.9599$.
**Step:** Subtract: $0.9599 - 0.1587 = 0.8012 \approx 0.80$. Check: the interval runs from one standard deviation below the mean to nearly two above, which should hold most of the area.

---

:: id=normal-modeling-09 kp=normal-modeling d=3 section=normal-modeling-sec2
? Bolts are made with lengths (in mm) that are normally distributed with mean $50$ and standard deviation $0.4$. A bolt is accepted only if its length is between $49.5$ and $50.6$ mm. What is the probability that a randomly chosen bolt is **rejected**? Use the two tables below and round to $2$ decimal places.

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

**Answer:** 0.17
**Tolerance:** 0.005

**Solution:**
**Step:** A bolt is rejected when it is outside the accepted range, so the rejection probability is the complement of the acceptance probability. For $X \sim N(50, 0.4^2)$:
$$P(\text{rejected}) = 1 - P(49.5 < X < 50.6) = 1 - \bigl[\Phi(z_2) - \Phi(z_1)\bigr],$$
where $z = \dfrac{x - \mu}{\sigma}$ at each endpoint.
**Step:** Standardize: $z_1 = \dfrac{49.5 - 50}{0.4} = -1.25$ and $z_2 = \dfrac{50.6 - 50}{0.4} = 1.5$.
**Step:** The tables give $\Phi(-1.25) = 0.1056$ and $\Phi(1.5) = 0.9332$. So the acceptance probability is $0.9332 - 0.1056 = 0.8276$.
**Step:** The rejection probability is $1 - 0.8276 = 0.1724 \approx 0.17$. Check: it is the sum of the two tails, $0.1056$ below $49.5$ and $1 - 0.9332 = 0.0668$ above $50.6$, which gives the same $0.1724$.

---

:: id=normal-modeling-10 kp=normal-modeling d=3 section=normal-modeling-sec2
? The volume of juice in a carton (in litres) is normally distributed with mean $3.2$ and standard deviation $0.45$. Find the percentage of cartons that contain more than $3.9$ litres, to $1$ decimal place. Use the table below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $1.4$ | 0.9265 | 0.9279 | 0.9292 |
| $1.5$ | 0.9394 | 0.9406 | 0.9418 |
| $1.6$ | 0.9505 | 0.9515 | 0.9525 |

**Answer:** 5.9
**Tolerance:** 0.05

**Solution:**
**Step:** With $X \sim N(3.2, 0.45^2)$, the upper-tail probability is $P(X > x) = 1 - \Phi(z)$ with $z = \dfrac{x - \mu}{\sigma}$. The answer is asked as a percentage, so we multiply the final probability by $100$.
**Step:** Standardize: $z = \dfrac{3.9 - 3.2}{0.45} = 1.5556$, which rounds to $1.56$.
**Step:** From the table, $\Phi(1.56) = 0.9406$ (row $1.5$, column $0.06$). So $P(X > 3.9) = 1 - 0.9406 = 0.0594$.
**Step:** As a percentage this is $5.94\% \approx 5.9\%$. Check: $3.9$ is more than one and a half standard deviations above the mean, so only a small share of cartons are that full.

---

:: id=normal-modeling-11 kp=normal-modeling d=3 section=normal-modeling-sec2
? The charge time of a tablet's battery (in hours) is normally distributed with mean $9.5$ and standard deviation $1.2$. What is the probability that a randomly chosen charge lasts between $8$ and $10$ hours? Use the two tables below and round to $2$ decimal places.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |
| $-1.2$ | 0.1075 | 0.1056 | 0.1038 |
| $-1.1$ | 0.1271 | 0.1251 | 0.1230 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $0.3$ | 0.6217 | 0.6255 | 0.6293 |
| $0.4$ | 0.6591 | 0.6628 | 0.6664 |
| $0.5$ | 0.6950 | 0.6985 | 0.7019 |

**Answer:** 0.56
**Tolerance:** 0.005

**Solution:**
**Step:** For $X \sim N(9.5, 1.2^2)$ and an interval, standardize both endpoints with $z = \dfrac{x - \mu}{\sigma}$ and subtract the left-hand areas: $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$.
**Step:** The lower endpoint gives $z_a = \dfrac{8 - 9.5}{1.2} = -1.25$ and the upper endpoint gives $z_b = \dfrac{10 - 9.5}{1.2} = 0.4167 \approx 0.42$.
**Step:** From the tables, $\Phi(-1.25) = 0.1056$ and $\Phi(0.42) = 0.6628$.
**Step:** So the probability is $0.6628 - 0.1056 = 0.5572 \approx 0.56$. Check: the interval stretches $1.25$ standard deviations below the mean but only $0.42$ above it, and it holds a bit over half of the values.

---

:: id=normal-modeling-12 kp=normal-modeling d=2 section=normal-modeling-sec3
? The waiting times at a counter have a mean of $35$ minutes, and $15\%$ of the waiting times are shorter than $29$ minutes. Assuming the waiting times are normally distributed, find the standard deviation, to $1$ decimal place. Use the table below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Answer:** 5.8
**Tolerance:** 0.05

**Solution:**
**Step:** Let $X \sim N(35, \sigma^2)$ with $\sigma$ unknown. When $P(X \le x) = p$, standardizing gives $\Phi\!\left(\dfrac{x - \mu}{\sigma}\right) = p$, so
$$\frac{x - \mu}{\sigma} = \Phi^{-1}(p).$$
**Step:** Here $P(X < 29) = 0.15$, which is already a left-hand probability. So $\dfrac{29 - 35}{\sigma} = \Phi^{-1}(0.15) = -1.0364$.
**Step:** Both sides are negative, so the signs cancel: $\dfrac{6}{\sigma} = 1.0364$, and $\sigma = \dfrac{6}{1.0364} = 5.789 \approx 5.8$ minutes.
**Step:** Check: $29$ is $1.04$ standard deviations below the mean $35$, which leaves about $15\%$ to its left.

---

:: id=normal-modeling-13 kp=normal-modeling d=2 section=normal-modeling-sec3
? The scores on an aptitude test are normally distributed with a standard deviation of $8$, and $10\%$ of the scores are below $40$. Find the mean score, to $1$ decimal place. Use the table below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Answer:** 50.3
**Tolerance:** 0.05

**Solution:**
**Step:** With $X \sim N(\mu, 8^2)$ and $P(X \le x) = p$, we have $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$. This is an equation in which $\mu$ is the only unknown.
**Step:** Here $P(X < 40) = 0.10$, so $\dfrac{40 - \mu}{8} = \Phi^{-1}(0.10) = -1.2816$.
**Step:** Multiply by $8$: $40 - \mu = -10.2528$. Then $\mu = 40 + 10.2528 = 50.2528 \approx 50.3$.
**Step:** Check: only $10\%$ of the scores are below $40$, so $40$ must lie well below the mean, and $50.3 - 40$ is about $1.28$ standard deviations.

---

:: id=normal-modeling-14 kp=normal-modeling d=3 section=normal-modeling-sec3
? The IQ-style scores of a group are normally distributed with a mean of $100$, and $5\%$ of the scores are above $118$. Find the standard deviation, to $1$ decimal place. Use the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 10.9
**Tolerance:** 0.05

**Solution:**
**Step:** The inverse table needs a left-hand probability. "$5\%$ are above $118$" means $P(X \le 118) = 1 - 0.05 = 0.95$.
**Step:** For $X \sim N(100, \sigma^2)$ the standardized equation is
$$\frac{118 - 100}{\sigma} = \Phi^{-1}(0.95) = 1.6449.$$
**Step:** Solve for $\sigma$: $\sigma = \dfrac{18}{1.6449} = 10.94 \approx 10.9$.
**Step:** Check: $118$ is $1.64$ standard deviations above the mean $100$, and about $5\%$ of a normal distribution lies that far above the mean.

---

:: id=normal-modeling-15 kp=normal-modeling d=3 section=normal-modeling-sec3
? The lengths of a type of fish (in cm) are normally distributed with a standard deviation of $3.5$, and $1\%$ of the fish are longer than $27$ cm. Find the mean length, to $1$ decimal place. Use the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 18.9
**Tolerance:** 0.05

**Solution:**
**Step:** The table works with left-hand probabilities, so $P(X > 27) = 0.01$ becomes $P(X \le 27) = 0.99$.
**Step:** For $X \sim N(\mu, 3.5^2)$, the standardized equation is $\dfrac{27 - \mu}{3.5} = \Phi^{-1}(0.99) = 2.3263$.
**Step:** Multiply by $3.5$: $27 - \mu = 8.142$. Rearranging, $\mu = 27 - 8.142 = 18.858 \approx 18.9$ cm.
**Step:** Check: only $1\%$ of the fish are longer than $27$, so $27$ is far above the mean. It is $2.33$ standard deviations above $18.9$, which matches.

---

:: id=normal-modeling-16 kp=normal-modeling d=4 section=normal-modeling-sec3
? A machine fills packets with a mean of $500$ g. Exactly $90\%$ of the packets contain more than $480$ g. Assuming the masses are normally distributed, find the standard deviation, to $1$ decimal place. Use the table below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Answer:** 15.6
**Tolerance:** 0.05

**Solution:**
**Step:** The condition "$90\%$ contain more than $480$ g" is an upper-tail statement. The inverse table needs a left-hand probability, so we turn it around: $P(X > 480) = 0.90$ means $P(X \le 480) = 0.10$.
**Step:** For $X \sim N(500, \sigma^2)$, standardizing gives $\dfrac{480 - 500}{\sigma} = \Phi^{-1}(0.10) = -1.2816$. Sanity check on the sign: $480$ is below the mean and $\Phi^{-1}(0.10)$ is negative, so the signs agree.
**Step:** The signs cancel: $\dfrac{20}{\sigma} = 1.2816$, so $\sigma = \dfrac{20}{1.2816} = 15.6$.
**Step:** Check: with $\sigma = 15.6$, the value $480$ is $1.28$ standard deviations below the mean, which leaves about $10\%$ of the packets under $480$ and so $90\%$ above it.

---

:: id=normal-modeling-17 kp=normal-modeling d=4 section=normal-modeling-sec3
? The thickness of a sheet of plastic (in micrometres) is normally distributed with a standard deviation of $2.4$, and $75\%$ of the sheets are thicker than $20$. Find the mean thickness, to $1$ decimal place. Use the table below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Answer:** 21.6
**Tolerance:** 0.05

**Solution:**
**Step:** We need a left-hand probability. "$75\%$ are thicker than $20$" means $P(X > 20) = 0.75$, so $P(X \le 20) = 0.25$.
**Step:** For $X \sim N(\mu, 2.4^2)$ this gives $\dfrac{20 - \mu}{2.4} = \Phi^{-1}(0.25) = -0.6745$.
**Step:** Multiply by $2.4$: $20 - \mu = -1.6188$.
**Step:** So $\mu = 20 + 1.6188 = 21.6188 \approx 21.6$.
**Step:** Check: three quarters of the sheets are thicker than $20$, so $20$ must lie below the mean, and $21.6 > 20$.

---

:: id=normal-modeling-18 kp=normal-modeling d=2 section=normal-modeling-sec4
? The heights of sunflowers are normally distributed with a mean of $160$ cm, and $10\%$ of the sunflowers are shorter than $140$ cm. Find the percentage of sunflowers taller than $175$ cm, to $1$ decimal place. Use the two tables below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.8$ | 0.8023 | 0.8051 | 0.8078 |
| $0.9$ | 0.8289 | 0.8315 | 0.8340 |
| $1.0$ | 0.8531 | 0.8554 | 0.8577 |

**Answer:** 16.9
**Tolerance:** 0.1

**Solution:**
**Step:** The standard deviation is not given, so we work in two stages. Stage 1 finds $\sigma$ from the percentage, using $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$ when $P(X \le x) = p$. Stage 2 then finds the asked probability with $z = \dfrac{x - \mu}{\sigma}$ and $\Phi$.
**Step:** Stage 1: for $X \sim N(160, \sigma^2)$ and $P(X < 140) = 0.10$, we get $\dfrac{140 - 160}{\sigma} = \Phi^{-1}(0.10) = -1.2816$. So $\sigma = \dfrac{20}{1.2816} = 15.605$.
**Step:** Stage 2: standardize $175$: $z = \dfrac{175 - 160}{15.605} = 0.961 \approx 0.96$. We want $P(X > 175) = 1 - \Phi(0.96)$.
**Step:** The table gives $\Phi(0.96) = 0.8315$, so $P(X > 175) = 1 - 0.8315 = 0.1685$. So about $16.9\%$ of the sunflowers are taller than $175$ cm.

---

:: id=normal-modeling-19 kp=normal-modeling d=3 section=normal-modeling-sec4
? The diameters of pizzas (in cm) are normally distributed with a mean of $30$, and $5\%$ of the pizzas are wider than $33.4$ cm. Find the percentage of pizzas narrower than $28$ cm, to $1$ decimal place. Use the two tables below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-1.0$ | 0.1446 | 0.1423 | 0.1401 |
| $-0.9$ | 0.1685 | 0.1660 | 0.1635 |
| $-0.8$ | 0.1949 | 0.1922 | 0.1894 |

**Answer:** 16.6
**Tolerance:** 0.1

**Solution:**
**Step:** The standard deviation is unknown, so stage 1 finds $\sigma$ with $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$, where $p = P(X \le x)$ must be a left-hand probability. Stage 2 then standardizes and uses $\Phi$.
**Step:** Stage 1: "$5\%$ are wider than $33.4$" means $P(X \le 33.4) = 0.95$. So $\dfrac{33.4 - 30}{\sigma} = \Phi^{-1}(0.95) = 1.6449$, and $\sigma = \dfrac{3.4}{1.6449} = 2.067$.
**Step:** Stage 2: standardize $28$: $z = \dfrac{28 - 30}{2.067} = -0.9676 \approx -0.97$. We want $P(X < 28) = \Phi(-0.97)$.
**Step:** The table gives $\Phi(-0.97) = 0.1660$ (row $-0.9$, column $0.07$), so about $16.6\%$ of the pizzas are narrower than $28$ cm. Check: $28$ is a bit under one standard deviation below the mean, so roughly one sixth lies below it.

---

:: id=normal-modeling-20 kp=normal-modeling d=3 section=normal-modeling-sec4
? The marks in a statistics exam are normally distributed with a mean of $72$, and $25\%$ of the students scored below $65$. Find the percentage of students who scored above $80$, to $1$ decimal place. Use the two tables below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.6$ | 0.7454 | 0.7486 | 0.7517 |
| $0.7$ | 0.7764 | 0.7794 | 0.7823 |
| $0.8$ | 0.8051 | 0.8078 | 0.8106 |

**Answer:** 22.1
**Tolerance:** 0.1

**Solution:**
**Step:** With $\sigma$ unknown we first recover it from the given percentage using $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$ for $p = P(X \le x)$, and then answer the question with $z = \dfrac{x - \mu}{\sigma}$ and $\Phi$.
**Step:** Stage 1: $P(X < 65) = 0.25$ gives $\dfrac{65 - 72}{\sigma} = \Phi^{-1}(0.25) = -0.6745$. So $\sigma = \dfrac{7}{0.6745} = 10.378$.
**Step:** Stage 2: standardize $80$: $z = \dfrac{80 - 72}{10.378} = 0.7709 \approx 0.77$. The question asks for an upper tail, so $P(X > 80) = 1 - \Phi(0.77)$.
**Step:** The table gives $\Phi(0.77) = 0.7794$, so $P(X > 80) = 1 - 0.7794 = 0.2206$, which is about $22.1\%$. Check: $80$ is about $0.77$ standard deviations above the mean, so a bit over a fifth of the students are above it.

---

:: id=normal-modeling-21 kp=normal-modeling d=4 section=normal-modeling-sec4
? The masses of peaches are normally distributed with mean $\mu$ grams and standard deviation $6$ grams. Also, $80\%$ of the peaches have a mass between $0.85\mu$ and $1.15\mu$ grams (take $\mu > 0$). Find the percentage of peaches that weigh less than $45$ g, to $1$ decimal place. Use the two tables below.

| $p$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.97 | 0.99 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.8808 | 2.3263 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.1$ | 0.1292 | 0.1271 | 0.1251 |
| $-1.0$ | 0.1515 | 0.1492 | 0.1469 |
| $-0.9$ | 0.1762 | 0.1736 | 0.1711 |

**Answer:** 14.9
**Tolerance:** 0.1

**Solution:**
**Step:** The unknown mean sits inside the endpoints, so we solve in two stages. For an interval symmetric about $\mu$, $P(\mu - c < X < \mu + c) = P$ leaves $\dfrac{1 - P}{2}$ in each tail, so
$$P(X < \mu + c) = \frac{1 + P}{2} \quad\text{and}\quad \Phi\!\left(\frac{c}{\sigma}\right) = \frac{1 + P}{2}.$$
**Step:** Stage 1: the endpoints $0.85\mu$ and $1.15\mu$ are both $0.15\mu$ from $\mu$, so $c = 0.15\mu$. The left area is $\dfrac{1 + 0.8}{2} = 0.9$, so $\dfrac{0.15\mu}{6} = \Phi^{-1}(0.9) = 1.2816$.
**Step:** Solve for $\mu$: $0.15\mu = 7.6896$, so $\mu = 51.264$.
**Step:** Stage 2: with $X \sim N(51.264, 6^2)$, standardize $45$: $z = \dfrac{45 - 51.264}{6} = -1.044 \approx -1.04$. Then $P(X < 45) = \Phi(-1.04)$.
**Step:** The table gives $\Phi(-1.04) = 0.1492$, so about $14.9\%$ of the peaches weigh less than $45$ g. Check: $45$ is just over one standard deviation below the mean, and about $15\%$ lies below that.

---

:: id=normal-modeling-22 kp=normal-modeling d=5 section=normal-modeling-sec4
? The lifetimes of a type of lamp (in thousands of hours) are normally distributed with mean $\mu$ and standard deviation $4$. Also, $50\%$ of the lamps last between $0.94\mu$ and $1.06\mu$ thousand hours (take $\mu > 0$). Find the percentage of lamps that last more than $42$ thousand hours, to $1$ decimal place. Use the two tables below.

| $p$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.97 | 0.99 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.8808 | 2.3263 |

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-0.8$ | 0.2033 | 0.2005 | 0.1977 |
| $-0.7$ | 0.2327 | 0.2296 | 0.2266 |
| $-0.6$ | 0.2643 | 0.2611 | 0.2578 |

**Answer:** 77.0
**Tolerance:** 0.1

**Solution:**
**Step:** For an interval $\mu - c < X < \mu + c$ symmetric about the mean with probability $P$, the area to the left of $\mu + c$ is $\dfrac{1 + P}{2}$, because the two outer tails are equal. Standardizing, $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.
**Step:** Stage 1: the endpoints $0.94\mu$ and $1.06\mu$ are both $0.06\mu$ from $\mu$, so $c = 0.06\mu$. With $P = 0.5$ the left area is $\dfrac{1 + 0.5}{2} = 0.75$. Hence $\dfrac{0.06\mu}{4} = \Phi^{-1}(0.75) = 0.6745$.
**Step:** Solve for $\mu$: $0.06\mu = 2.698$, so $\mu = 44.97$.
**Step:** Stage 2: standardize $42$ with $X \sim N(44.97, 4^2)$: $z = \dfrac{42 - 44.97}{4} = -0.7425 \approx -0.74$. The question asks for the upper tail, so $P(X > 42) = 1 - \Phi(-0.74)$.
**Step:** The table gives $\Phi(-0.74) = 0.2296$, so $P(X > 42) = 1 - 0.2296 = 0.7704$, about $77.0\%$.
**Step:** Check: $42$ is below the mean $44.97$, so more than half of the lamps last longer than that, and $77\%$ is sensible.

---

:: id=normal-modeling-23 kp=normal-modeling d=5 section=normal-modeling-sec4
? The daily sales of a shop (in hundreds of dollars) are normally distributed with mean $\mu$ and standard deviation $10$. Also, $95\%$ of the days have sales between $0.8\mu$ and $1.2\mu$ (take $\mu > 0$). Find the percentage of days with sales below $90$, to $1$ decimal place. Use the two tables below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |
| $-0.8$ | 0.2119 | 0.2090 | 0.2061 |
| $-0.7$ | 0.2420 | 0.2389 | 0.2358 |

**Answer:** 21.2
**Tolerance:** 0.1

**Solution:**
**Step:** The mean is hidden in the interval endpoints. If $P(\mu - c < X < \mu + c) = P$, the two tails outside are equal, so $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.
**Step:** Stage 1: both endpoints are $0.2\mu$ from $\mu$, so $c = 0.2\mu$. The left area is $\dfrac{1 + 0.95}{2} = 0.975$, so $\dfrac{0.2\mu}{10} = \Phi^{-1}(0.975) = 1.96$.
**Step:** That is $0.02\mu = 1.96$, so $\mu = 98$.
**Step:** Stage 2: $X \sim N(98, 10^2)$, so $z = \dfrac{90 - 98}{10} = -0.8$ and $P(X < 90) = \Phi(-0.8)$.
**Step:** The table gives $\Phi(-0.80) = 0.2119$ (row $-0.8$, column $0.00$), so about $21.2\%$ of the days have sales below $90$.
**Step:** Check: $90$ is $0.8$ standard deviations below the mean $98$, and a bit over a fifth of a normal distribution lies below that.

---

:: id=normal-modeling-24 kp=normal-modeling d=4 section=normal-modeling-sec4
? The lengths of a species of lizard (in cm) are normally distributed with a mean of $50$. Also, $80\%$ of the lizards have a length between $42$ and $58$ cm. Find the percentage of lizards longer than $55$ cm, to $1$ decimal place. Use the two tables below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Answer:** 21.2
**Tolerance:** 0.1

**Solution:**
**Step:** The standard deviation is unknown. The interval $42$ to $58$ is symmetric about the mean $50$ (each end is $8$ away), and for such an interval with probability $P$ we have $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$, where $c$ is the half-width.
**Step:** Stage 1: here $c = 8$ and $P = 0.8$, so the left area is $\dfrac{1 + 0.8}{2} = 0.9$. Then $\dfrac{8}{\sigma} = \Phi^{-1}(0.9) = 1.2816$, so $\sigma = \dfrac{8}{1.2816} = 6.242$.
**Step:** Stage 2: with $X \sim N(50, 6.242^2)$, standardize $55$: $z = \dfrac{55 - 50}{6.242} = 0.801 \approx 0.80$. The question asks for the upper tail, so $P(X > 55) = 1 - \Phi(0.80)$.
**Step:** The table gives $\Phi(0.80) = 0.7881$, so $P(X > 55) = 1 - 0.7881 = 0.2119$, about $21.2\%$.
**Step:** Check: $55$ is $0.8$ standard deviations above the mean, so a bit over a fifth of the lizards are longer than that.
