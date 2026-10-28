:: id=sample-mean-normal-population-01 kp=sample-mean-normal-population d=1 section=sample-mean-normal-population-sec1
? $X_1, \dots, X_9$ is a random sample of size $n = 9$ from a normal population $N(12,\ 6^2)$. Find the mean and the variance of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 12
**Input:** variance:
**Answer:** 4

**Solution:**
**Step:** For a random sample of size $n$ from a normal population $N(\mu, \sigma^2)$, the sample mean is exactly normal: $\overline{X} \sim N(\mu,\ \sigma^2/n)$. Here $\mu = 12$, $\sigma = 6$ and $n = 9$.

**Step:** The mean of $\overline{X}$ is the population mean, $12$.

**Step:** The variance is $\sigma^2/n = 6^2/9 = 36/9 = 4$. So $\overline{X} \sim N(12,\ 4)$, with standard error $2$.

---

:: id=sample-mean-normal-population-02 kp=sample-mean-normal-population d=1 section=sample-mean-normal-population-sec1
? $X_1, \dots, X_{25}$ is a random sample of size $n = 25$ from a normal population $N(-8,\ 15^2)$. Find the mean and the variance of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** -8
**Input:** variance:
**Answer:** 9

**Solution:**
**Step:** The sample mean of a normal sample is $\overline{X} \sim N(\mu,\ \sigma^2/n)$, with $\mu = -8$, $\sigma = 15$ and $n = 25$.

**Step:** The mean is the population mean, $-8$. Averaging does not shift the centre.

**Step:** The variance is $15^2/25 = 225/25 = 9$. So $\overline{X} \sim N(-8,\ 9)$, and the standard error is $3$.

---

:: id=sample-mean-normal-population-03 kp=sample-mean-normal-population d=1 section=sample-mean-normal-population-sec1
? A random sample of size $n = 9$ is drawn from a normal population $N(40,\ 36)$, where the second number is the variance. Find the mean and the variance of $\overline{X}$.

**Input:** mean:
**Answer:** 40
**Input:** variance:
**Answer:** 4

**Solution:**
**Step:** We use $\overline{X} \sim N(\mu,\ \sigma^2/n)$. Here $\mu = 40$ and $n = 9$.

**Step:** The second parameter of the population is already the variance, $\sigma^2 = 36$, so we must not square it again.

**Step:** The mean is $40$ and the variance is $36/9 = 4$, so $\overline{X} \sim N(40,\ 4)$.

---

:: id=sample-mean-normal-population-04 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec1
? A random sample of size $n = 25$ is drawn from a normal population $N(100,\ 15^2)$. Find the standard error of the sample mean, that is, the standard deviation of $\overline{X}$.

**Answer:** 3

**Solution:**
**Step:** The sample mean has variance $\sigma^2/n$, so its standard deviation, the standard error, is $\sigma/\sqrt{n}$. Here $\sigma = 15$ and $n = 25$.

**Step:** The variance of $\overline{X}$ is $15^2/25 = 225/25 = 9$.

**Step:** The standard error is $\sqrt{9} = 3$. Equivalently $15/\sqrt{25} = 15/5 = 3$. Dividing by $n = 25$ instead of $\sqrt{n}$ would wrongly give $0.6$.

---

:: id=sample-mean-normal-population-05 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec1
? The weight of an adult in a population is normal with mean $70$ kg and standard deviation $12$ kg. A sample of $16$ adults is chosen at random. Find the mean and the variance of the sample mean weight $\overline{X}$.

**Input:** mean:
**Answer:** 70
**Input:** variance:
**Answer:** 9

**Solution:**
**Step:** The population is $N(70,\ 12^2)$ and the sample size is $n = 16$, so $\overline{X} \sim N(\mu,\ \sigma^2/n)$ with $\mu = 70$ and $\sigma = 12$.

**Step:** The mean of $\overline{X}$ is $\mu = 70$ kg.

**Step:** The variance is $12^2/16 = 144/16 = 9$ kg$^2$. The sample mean weight is $N(70,\ 9)$, with standard error $3$ kg.

---

:: id=sample-mean-normal-population-06 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec1
? A measuring device gives readings that are normal with mean $120$ and standard deviation $9$. The device is used $81$ times independently, and $\overline{X}$ is the mean of the $81$ readings. Find the mean and the variance of $\overline{X}$.

**Input:** mean:
**Answer:** 120
**Input:** variance:
**Answer:** 1

**Solution:**
**Step:** The readings form a random sample of size $n = 81$ from $N(120,\ 9^2)$, so $\overline{X} \sim N(\mu,\ \sigma^2/n)$.

**Step:** The mean of $\overline{X}$ is the population mean, $\mu = 120$.

**Step:** The variance is $\sigma^2/n = 81/81 = 1$. So the mean of $81$ readings is $N(120,\ 1)$: its standard error is $1$, nine times smaller than the standard deviation of one reading.

---

:: id=sample-mean-normal-population-07 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec2
? A random sample of size $9$ is drawn from a normal population $N(8,\ 3^2)$. Find $P(\overline{X} > 9)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean is $\overline{X} \sim N(\mu,\ \sigma^2/n)$, and a probability is found by standardizing with $z = (x - \mu)/(\sigma/\sqrt n)$. For an upper tail, $P(\overline{X} > c) = 1 - \Phi(z)$.

**Step:** Here $\overline{X} \sim N(8,\ 9/9) = N(8,\ 1)$, so the standard error is $1$.

**Step:** Standardize: $z = (9 - 8)/1 = 1$.

**Step:** $P(\overline{X} > 9) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=sample-mean-normal-population-08 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec2
? A random sample of size $100$ is drawn from a normal population $N(50,\ 10^2)$. Find $P(\overline{X} < 51.5)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.9332
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean is $N(\mu,\ \sigma^2/n)$, and a lower tail is $P(\overline{X} < c) = \Phi(z)$ with $z = (c - \mu)/(\sigma/\sqrt n)$.

**Step:** The standard error is $\sigma/\sqrt n = 10/\sqrt{100} = 1$, so $\overline{X} \sim N(50,\ 1)$.

**Step:** Standardize: $z = (51.5 - 50)/1 = 1.5$.

**Step:** $P(\overline{X} < 51.5) = \Phi(1.5) = 0.9332$. The limit is above the mean, so the probability exceeds one half.

---

:: id=sample-mean-normal-population-09 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec2
? A random sample of size $16$ is drawn from a normal population $N(30,\ 8^2)$. Find $P(29 < \overline{X} < 33)$. Use $\Phi(1.5) = 0.9332$ and $\Phi(0.5) = 0.6915$.

**Answer:** 0.6247
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean is $N(\mu,\ \sigma^2/n)$, and for a range $P(a < \overline{X} < b) = \Phi(z_b) - \Phi(z_a)$, where each $z = (x - \mu)/(\sigma/\sqrt n)$.

**Step:** The standard error is $8/\sqrt{16} = 2$, so $\overline{X} \sim N(30,\ 4)$.

**Step:** The limits standardize to $z_{29} = (29 - 30)/2 = -0.5$ and $z_{33} = (33 - 30)/2 = 1.5$.

**Step:** Then $P = \Phi(1.5) - \Phi(-0.5)$, and by symmetry $\Phi(-0.5) = 1 - 0.6915 = 0.3085$.

**Step:** $0.9332 - 0.3085 = 0.6247$. The interval reaches farther above the mean than below, so it holds more than half of the distribution.

---

:: id=sample-mean-normal-population-10 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec2
? A random sample of size $16$ is drawn from a normal population $N(0,\ 12^2)$. Find $P(|\overline{X}| > 4.5)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.1336
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|\overline{X}| > 4.5$ means $\overline{X} > 4.5$ or $\overline{X} < -4.5$, so it has two tails.

**Step:** The standard error is $12/\sqrt{16} = 3$, so $\overline{X} \sim N(0,\ 9)$, and the limits standardize to $z = \pm 4.5/3 = \pm 1.5$.

**Step:** Each tail has probability $1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$, and the two tails are equal by symmetry.

**Step:** The total is $2 \times 0.0668 = 0.1336$. Counting only one tail is the usual slip here.

---

:: id=sample-mean-normal-population-11 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec2
? A random sample of size $25$ is drawn from a normal population $N(25,\ 5^2)$. Find $P(|\overline{X} - 25| < 1.5)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.8664
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|\overline{X} - 25| < 1.5$ says $\overline{X}$ is within $1.5$ of its mean, that is $23.5 < \overline{X} < 26.5$.

**Step:** The standard error is $5/\sqrt{25} = 1$, so $\overline{X} \sim N(25,\ 1)$. The limits standardize to $z = \pm 1.5/1 = \pm 1.5$.

**Step:** $P(-1.5 < Z < 1.5) = \Phi(1.5) - \Phi(-1.5) = 2\Phi(1.5) - 1$.

**Step:** $2 \times 0.9332 - 1 = 0.8664$. About $87\%$ of the time the sample mean falls within $1.5$ of $25$, even though one observation would do so only about $24\%$ of the time.

---

:: id=sample-mean-normal-population-12 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec2
? A random sample of size $10$ is drawn from a normal population $N(20,\ 7^2)$. Find $P(\overline{X} > 22)$. Round the $z$-value to two decimal places and use $\Phi(0.90) = 0.8159$.

**Answer:** 0.1841
**Tolerance:** 0.001

**Solution:**
**Step:** We standardize with the standard error of the mean. For an upper tail, $P(\overline{X} > c) = 1 - \Phi(z)$.

**Step:** The standard error is $7/\sqrt{10} \approx 7/3.1623 \approx 2.2136$, so $\overline{X} \sim N(20,\ 4.9)$.

**Step:** Standardize: $z = (22 - 20)/2.2136 \approx 0.9035$, which rounds to $0.90$.

**Step:** $P(\overline{X} > 22) = 1 - \Phi(0.90) = 1 - 0.8159 = 0.1841$.

**Step:** Check the size: $22$ is less than one standard error above the mean, so the tail is more than $16\%$ and well below $50\%$.

---

:: id=sample-mean-normal-population-13 kp=sample-mean-normal-population d=2 section=sample-mean-normal-population-sec3
? Intelligence test scores are normal with mean $100$ and standard deviation $15$. Nine people are chosen at random and given the test. Find the probability that their mean score is greater than $105$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The question is about the *mean* of a sample of $n = 9$, so $\overline{X} \sim N(\mu,\ \sigma^2/n)$ with $\mu = 100$ and $\sigma = 15$.

**Step:** The standard error is $15/\sqrt{9} = 5$, so $\overline{X} \sim N(100,\ 25)$.

**Step:** Standardize: $z = (105 - 100)/5 = 1$.

**Step:** $P(\overline{X} > 105) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=sample-mean-normal-population-14 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec3
? The length of a pipe, in metres, is normal with mean $3.2$ and standard deviation $0.4$. Four pipes are chosen at random. Find the probability that their mean length is between $3.0$ and $3.2$ metres. Use $\Phi(1) = 0.8413$.

**Answer:** 0.3413
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean of $n = 4$ observations from $N(3.2,\ 0.4^2)$ is $\overline{X} \sim N(\mu,\ \sigma^2/n)$.

**Step:** The standard error is $0.4/\sqrt 4 = 0.2$, so $\overline{X} \sim N(3.2,\ 0.04)$.

**Step:** The limits standardize to $z = (3.0 - 3.2)/0.2 = -1$ and $z = (3.2 - 3.2)/0.2 = 0$.

**Step:** $P(3.0 < \overline{X} < 3.2) = \Phi(0) - \Phi(-1) = 0.5 - (1 - 0.8413) = 0.5 - 0.1587 = 0.3413$. The upper limit is the mean itself, which is why $\Phi(0) = 0.5$ appears.

---

:: id=sample-mean-normal-population-15 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec3
? The life of a battery, in hours, is normal with mean $200$ and standard deviation $30$. A pack of $25$ batteries is tested. Find the probability that the mean life of the pack is less than $191$ hours. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** We want a probability about the mean of $n = 25$ batteries, so we need the distribution of $\overline{X}$: $N(\mu,\ \sigma^2/n)$ with $\mu = 200$ and $\sigma = 30$.

**Step:** The standard error is $30/\sqrt{25} = 6$, so $\overline{X} \sim N(200,\ 36)$.

**Step:** Standardize: $z = (191 - 200)/6 = -1.5$, so $P(\overline{X} < 191) = \Phi(-1.5)$.

**Step:** By symmetry $\Phi(-1.5) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: id=sample-mean-normal-population-16 kp=sample-mean-normal-population d=3 section=sample-mean-normal-population-sec3
? The weight of a snack bag, in grams, is normal with mean $250$ and standard deviation $40$. A box holds $16$ bags, chosen at random. Find the probability that the mean weight of the bags in the box is more than $270$ g. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** For a sample of $n = 16$ from $N(250,\ 40^2)$, the sample mean is $N(\mu,\ \sigma^2/n)$, and the standard error is $40/\sqrt{16} = 10$.

**Step:** So $\overline{X} \sim N(250,\ 100)$. The limit $270$ is $20$ above the mean.

**Step:** Standardize: $z = (270 - 250)/10 = 2$.

**Step:** $P(\overline{X} > 270) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$. For comparison, one bag exceeds $270$ g with probability $1 - \Phi(0.5) \approx 0.31$, far more often.

---

:: id=sample-mean-normal-population-17 kp=sample-mean-normal-population d=4 section=sample-mean-normal-population-sec2
? A random sample of size $36$ is drawn from a normal population $N(50,\ 12^2)$. Find the value $c$ such that $P(\overline{X} > c) = 0.0228$. Use $\Phi(2) = 0.9772$.

**Answer:** 54

**Solution:**
**Step:** The probability is given and we must find the limit. First find the $z$-value with that tail, then convert back with $c = \mu + z \cdot (\sigma/\sqrt n)$.

**Step:** The standard error is $12/\sqrt{36} = 2$, so $\overline{X} \sim N(50,\ 4)$.

**Step:** The upper tail $P(\overline{X} > c) = 1 - \Phi(z_c) = 0.0228$ means $\Phi(z_c) = 0.9772$, and the table gives $z_c = 2$.

**Step:** Convert: $c = 50 + 2 \times 2 = 54$.

**Step:** Check: $54$ is two standard errors above $50$, and the tail beyond two standard deviations of a normal is $0.0228$.

---

:: id=sample-mean-normal-population-18 kp=sample-mean-normal-population d=4 section=sample-mean-normal-population-sec2
? A random sample of size $n$ is drawn from a normal population with standard deviation $\sigma = 10$. It is required that $P(|\overline{X} - \mu| < 2) = 0.9544$. Find $n$. Use $\Phi(2) = 0.9772$.

**Answer:** 100

**Solution:**
**Step:** We standardize the event with the standard error $\sigma/\sqrt n = 10/\sqrt n$. The event $|\overline{X} - \mu| < 2$ becomes $|Z| < 2/(10/\sqrt n)$.

**Step:** For a symmetric range, $P(|Z| < z) = 2\Phi(z) - 1$. Setting this equal to $0.9544$ gives $\Phi(z) = 0.9772$, so the table gives $z = 2$.

**Step:** So we need $2/(10/\sqrt n) = 2$, which simplifies to $10/\sqrt n = 1$.

**Step:** Then $\sqrt n = 10$ and $n = 100$.

**Step:** Check: with $n = 100$ the standard error is $1$, and "within $2$ of $\mu$" means within two standard errors, which has probability $0.9544$.

---

:: id=sample-mean-normal-population-19 kp=sample-mean-normal-population d=4 section=sample-mean-normal-population-sec3
? A single observation $X$ comes from a normal population $N(\mu, \sigma^2)$, and $\overline{X}$ is the mean of a random sample of size $n \ge 2$ from the same population. Which statements are true?

I. $E[\overline{X}] = E[X]$.

II. The standard deviation of $\overline{X}$ is smaller than that of $X$.

III. For any $c > \mu$, $P(\overline{X} > c) > P(X > c)$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I. The sample mean is centred at the population mean, $E[\overline{X}] = \mu = E[X]$, so I is true.

**Step:** Statement II. The standard deviation of $\overline{X}$ is $\sigma/\sqrt n$, and for $n \ge 2$ this is smaller than $\sigma$. So II is true.

**Step:** Statement III. For $c > \mu$ the event is in the upper tail. $\overline{X}$ is more tightly packed around $\mu$ than $X$, so it is *less* likely to exceed a limit above $\mu$. The probability is smaller, so III is false (for instance with $c = \mu + \sigma$, $P(X > c) = 0.1587$ but $P(\overline{X} > c)$ is much smaller).

**Step:** Only I and II are true, which is option 3.

---

:: id=sample-mean-normal-population-20 kp=sample-mean-normal-population d=4 section=sample-mean-normal-population-sec1
? Two random samples are drawn from the same normal population $N(\mu, \sigma^2)$, one of size $10$ and one of size $40$. Let $\overline{X}_{10}$ and $\overline{X}_{40}$ be their sample means. Which statements are true?

I. Both $\overline{X}_{10}$ and $\overline{X}_{40}$ are exactly normally distributed.

II. $\overline{X}_{40}$ has a smaller variance than $\overline{X}_{10}$.

III. The distribution of $\overline{X}_{40}$ is centred closer to $\mu$ than that of $\overline{X}_{10}$.

1. I and III only
2. II and III only
3. I, II and III
4. I and II only
5. III only

**Correct:** 4

**Solution:**
**Step:** Statement I. The population is normal, so for every sample size the sample mean is exactly normal, $\overline{X}_n \sim N(\mu,\ \sigma^2/n)$. I is true.

**Step:** Statement II. The variances are $\sigma^2/10$ and $\sigma^2/40$, and the second is four times smaller. II is true.

**Step:** Statement III. Both means have $E[\overline{X}_n] = \mu$, so both distributions are centred at exactly $\mu$. A larger sample makes the distribution *narrower*, not better centred. III is false.

**Step:** I and II are true and III is false, which is option 4.

---

:: id=sample-mean-normal-population-21 kp=sample-mean-normal-population d=5 section=sample-mean-normal-population-sec2
? A random sample of size $9$ is drawn from a normal population $N(\mu,\ 6^2)$, where $\mu$ is unknown. It is known that $P(\overline{X} < 30) = 0.0668$. Find $\mu$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 33

**Solution:**
**Step:** The sample mean is $\overline{X} \sim N(\mu,\ 36/9) = N(\mu,\ 4)$, with standard error $2$. The unknown is the centre of this distribution.

**Step:** Standardize the limit: $P(\overline{X} < 30) = \Phi\big((30 - \mu)/2\big) = 0.0668$.

**Step:** A value below $0.5$ means a negative $z$. Since $\Phi(1.5) = 0.9332$, we have $\Phi(-1.5) = 1 - 0.9332 = 0.0668$, so $(30 - \mu)/2 = -1.5$.

**Step:** Solve: $30 - \mu = -3$, so $\mu = 33$.

**Step:** Check: if $\mu = 33$ then $30$ is $3$ below it, which is $1.5$ standard errors, and $P(Z < -1.5) = 0.0668$.

---

:: id=sample-mean-normal-population-22 kp=sample-mean-normal-population d=5 section=sample-mean-normal-population-sec2
? A random sample of size $n$ is drawn from a normal population with standard deviation $\sigma = 9$. It is required that $P(|\overline{X} - \mu| < 1.5) = 0.8664$. Find $n$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 81

**Solution:**
**Step:** Standardize the event with the standard error $9/\sqrt n$: $|\overline{X} - \mu| < 1.5$ becomes $|Z| < 1.5/(9/\sqrt n)$.

**Step:** For a symmetric range, $P(|Z| < z) = 2\Phi(z) - 1$. Setting $2\Phi(z) - 1 = 0.8664$ gives $\Phi(z) = 0.9332$, so $z = 1.5$ from the table.

**Step:** So $1.5/(9/\sqrt n) = 1.5$, which means $9/\sqrt n = 1$.

**Step:** Then $\sqrt n = 9$ and $n = 81$.

**Step:** Check: with $n = 81$ the standard error is $9/9 = 1$, so "within $1.5$ of $\mu$" is within $1.5$ standard errors, which has probability $0.8664$.
