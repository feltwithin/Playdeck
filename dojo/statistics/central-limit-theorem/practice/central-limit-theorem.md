:: id=central-limit-theorem-01 kp=central-limit-theorem d=1 section=central-limit-theorem-sec1
? A random sample of size $n = 100$ is drawn from a population with mean $\mu = 200$ and standard deviation $\sigma = 50$, whose shape is unknown. Find an approximation for the probability that the sample mean is between $190$ and $210$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9544
**Tolerance:** 0.001

**Solution:**
**Step:** The central limit theorem says that for large $n$, whatever the population shape, $\overline{X} \approx N(\mu,\ \sigma^2/n)$. Here $n = 100 \ge 30$, so we may use it.

**Step:** The standard error is $\sigma/\sqrt n = 50/10 = 5$, so $\overline{X} \approx N(200,\ 25)$.

**Step:** The limits standardize to $z = (190 - 200)/5 = -2$ and $z = (210 - 200)/5 = 2$.

**Step:** $P(190 < \overline{X} < 210) \approx \Phi(2) - \Phi(-2) = 2\Phi(2) - 1 = 2(0.9772) - 1 = 0.9544$.

---

:: id=central-limit-theorem-02 kp=central-limit-theorem d=1 section=central-limit-theorem-sec1
? A random sample of size $n = 100$ is drawn from a population with mean $\mu = 40$ and standard deviation $\sigma = 30$. Find an approximation for $P(\overline{X} > 43)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** With $n = 100 \ge 30$, the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$, and for an upper tail $P(\overline{X} > c) = 1 - \Phi(z)$.

**Step:** The standard error is $30/\sqrt{100} = 3$, so $\overline{X} \approx N(40,\ 9)$.

**Step:** Standardize: $z = (43 - 40)/3 = 1$.

**Step:** $P(\overline{X} > 43) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=central-limit-theorem-03 kp=central-limit-theorem d=2 section=central-limit-theorem-sec1
? A random sample of size $n = 144$ is drawn from a population with mean $\mu = 10$ and standard deviation $\sigma = 24$, of unknown shape. Find an approximation for $P(\overline{X} < 7)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The sample is large ($n = 144 \ge 30$), so by the CLT $\overline{X} \approx N(\mu,\ \sigma^2/n)$ even though the population shape is unknown.

**Step:** The standard error is $24/\sqrt{144} = 24/12 = 2$, so $\overline{X} \approx N(10,\ 4)$.

**Step:** Standardize: $z = (7 - 10)/2 = -1.5$, so $P(\overline{X} < 7) \approx \Phi(-1.5)$.

**Step:** By symmetry $\Phi(-1.5) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: id=central-limit-theorem-04 kp=central-limit-theorem d=3 section=central-limit-theorem-sec1
? A random sample of size $n = 100$ is drawn from a population with mean $\mu = 6$ and standard deviation $\sigma = 40$. Find an approximation for $P(|\overline{X}| > 2)$. Use $\Phi(1) = 0.8413$ and $\Phi(2) = 0.9772$.

**Answer:** 0.8641
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|\overline{X}| > 2$ means $\overline{X} > 2$ or $\overline{X} < -2$. The CLT gives $\overline{X} \approx N(6,\ 1600/100) = N(6,\ 16)$, so the standard error is $4$.

**Step:** The upper piece: $z = (2 - 6)/4 = -1$, so $P(\overline{X} > 2) = 1 - \Phi(-1) = \Phi(1) = 0.8413$.

**Step:** The lower piece: $z = (-2 - 6)/4 = -2$, so $P(\overline{X} < -2) = \Phi(-2) = 1 - 0.9772 = 0.0228$.

**Step:** The two pieces do not overlap, so we add them: $0.8413 + 0.0228 = 0.8641$.

**Step:** Check: the mean $6$ is already inside the region $|x| > 2$, so the probability had to be large, and it is.

---

:: id=central-limit-theorem-05 kp=central-limit-theorem d=2 section=central-limit-theorem-sec1
? A random sample of size $n = 49$ is drawn from a population with mean $\mu = 100$ and standard deviation $\sigma = 7$. Find an approximation for $P(\overline{X} < 99.2)$. Use $\Phi(0.8) = 0.7881$.

**Answer:** 0.2119
**Tolerance:** 0.001

**Solution:**
**Step:** Since $n = 49 \ge 30$, the CLT applies: $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** The standard error is $7/\sqrt{49} = 1$, so $\overline{X} \approx N(100,\ 1)$.

**Step:** Standardize: $z = (99.2 - 100)/1 = -0.8$, so $P(\overline{X} < 99.2) \approx \Phi(-0.8)$.

**Step:** By symmetry $\Phi(-0.8) = 1 - \Phi(0.8) = 1 - 0.7881 = 0.2119$.

---

:: id=central-limit-theorem-06 kp=central-limit-theorem d=3 section=central-limit-theorem-sec1
? The lifetime of a chip, in hours, has mean $900$ and standard deviation $80$, with unknown shape. A random sample of $64$ chips is taken. Find an approximation for $P(885 < \overline{X} < 925)$. Use $\Phi(2.5) = 0.9938$ and $\Phi(1.5) = 0.9332$.

**Answer:** 0.927
**Tolerance:** 0.001

**Solution:**
**Step:** The shape is unknown, but $n = 64 \ge 30$, so the CLT gives $\overline{X} \approx N(900,\ 80^2/64) = N(900,\ 100)$, with standard error $10$.

**Step:** The limits standardize to $z = (885 - 900)/10 = -1.5$ and $z = (925 - 900)/10 = 2.5$.

**Step:** $P \approx \Phi(2.5) - \Phi(-1.5)$, and $\Phi(-1.5) = 1 - 0.9332 = 0.0668$.

**Step:** $0.9938 - 0.0668 = 0.927$. The upper limit is far from the mean in standard-error units, so most of the probability is already inside the range.

---

:: id=central-limit-theorem-07 kp=central-limit-theorem d=2 section=central-limit-theorem-sec1
? The waiting time at a clinic, in minutes, is strongly right-skewed with mean $12$ and standard deviation $8$. A random sample of $64$ patients is taken. Find an approximation for the probability that the mean wait is more than $11.2$ minutes. Use $\Phi(0.8) = 0.7881$.

**Answer:** 0.7881
**Tolerance:** 0.001

**Solution:**
**Step:** The population is skewed, but $n = 64 \ge 30$, so the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step:** The standard error is $8/\sqrt{64} = 1$, so $\overline{X} \approx N(12,\ 1)$.

**Step:** Standardize: $z = (11.2 - 12)/1 = -0.8$, so $P(\overline{X} > 11.2) \approx 1 - \Phi(-0.8)$.

**Step:** By symmetry $1 - \Phi(-0.8) = \Phi(0.8) = 0.7881$. The limit is below the mean, so the answer exceeds one half.

---

:: id=central-limit-theorem-08 kp=central-limit-theorem d=3 section=central-limit-theorem-sec1
? A random sample of size $n = 40$ is drawn from a population with mean $\mu = 50$ and standard deviation $\sigma = 15$. Find an approximation for $P(\overline{X} > 54)$. Round the $z$-value to two decimal places and use $\Phi(1.69) = 0.9545$.

**Answer:** 0.0455
**Tolerance:** 0.001

**Solution:**
**Step:** Since $n = 40 \ge 30$, the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$. This time the standard error is not a round number.

**Step:** The standard error is $15/\sqrt{40} \approx 15/6.3246 \approx 2.3717$.

**Step:** Standardize: $z = (54 - 50)/2.3717 \approx 1.686$, which rounds to $1.69$.

**Step:** $P(\overline{X} > 54) \approx 1 - \Phi(1.69) = 1 - 0.9545 = 0.0455$.

**Step:** Check: $54$ is a bit under two standard errors above the mean, so a tail slightly above $2.3\%$ is reasonable.

---

:: id=central-limit-theorem-09 kp=central-limit-theorem d=2 section=central-limit-theorem-sec2
? A random variable has the pmf below, and a random sample of $n = 65$ values is drawn. Find an approximation for the probability that $\overline{X} > 2.6$. Use $\Phi(1) = 0.8413$.

$$\begin{array}{c|cccc} x & 1 & 2 & 3 & 4 \\ \hline f(x) & 0.1 & 0.4 & 0.4 & 0.1 \end{array}$$

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The CLT needs $\mu$ and $\sigma^2$ of the population. For a pmf, $\mu = \sum x f(x)$ and $\sigma^2 = \sum x^2 f(x) - \mu^2$. The mean is $\mu = 0.1 + 0.8 + 1.2 + 0.4 = 2.5$.

**Step:** Next $E[X^2] = 0.1 + 4(0.4) + 9(0.4) + 16(0.1) = 0.1 + 1.6 + 3.6 + 1.6 = 6.9$, so $\sigma^2 = 6.9 - 2.5^2 = 6.9 - 6.25 = 0.65$.

**Step:** With $n = 65$, $\overline{X} \approx N(2.5,\ 0.65/65) = N(2.5,\ 0.01)$, so the standard error is $0.1$.

**Step:** $z = (2.6 - 2.5)/0.1 = 1$, so $P(\overline{X} > 2.6) \approx 1 - \Phi(1) = 0.1587$.

---

:: id=central-limit-theorem-10 kp=central-limit-theorem d=2 section=central-limit-theorem-sec2
? A random variable has the pmf below, and a random sample of $n = 61$ values is drawn. Find an approximation for $P(\overline{X} < 1.1)$. Use $\Phi(1.5) = 0.9332$.

$$\begin{array}{c|ccc} x & 0 & 2 & 4 \\ \hline f(x) & 0.5 & 0.3 & 0.2 \end{array}$$

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** For a discrete population, $\mu = \sum x f(x)$ and $\sigma^2 = \sum x^2 f(x) - \mu^2$. The mean is $\mu = 0 + 0.6 + 0.8 = 1.4$.

**Step:** Also $E[X^2] = 0 + 4(0.3) + 16(0.2) = 1.2 + 3.2 = 4.4$, so $\sigma^2 = 4.4 - 1.96 = 2.44$.

**Step:** By the CLT, $\overline{X} \approx N(1.4,\ 2.44/61) = N(1.4,\ 0.04)$, so the standard error is $0.2$.

**Step:** $z = (1.1 - 1.4)/0.2 = -1.5$, so $P(\overline{X} < 1.1) \approx \Phi(-1.5) = 1 - 0.9332 = 0.0668$.

---

:: id=central-limit-theorem-11 kp=central-limit-theorem d=3 section=central-limit-theorem-sec2
? A random variable has the pmf below, and a random sample of $n = 145$ values is drawn. Find an approximation for $P(|\overline{X}| > 0.3)$. Use $\Phi(1.5) = 0.9332$.

$$\begin{array}{c|cccc} x & -3 & -1 & 1 & 3 \\ \hline f(x) & 0.3 & 0.2 & 0.2 & 0.3 \end{array}$$

**Answer:** 0.1336
**Tolerance:** 0.001

**Solution:**
**Step:** First the population mean. The pmf is symmetric about $0$, and indeed $\mu = -0.9 - 0.2 + 0.2 + 0.9 = 0$.

**Step:** Next the variance: $E[X^2] = 9(0.3) + 1(0.2) + 1(0.2) + 9(0.3) = 2.7 + 0.2 + 0.2 + 2.7 = 5.8$, so $\sigma^2 = 5.8 - 0 = 5.8$.

**Step:** By the CLT, $\overline{X} \approx N(0,\ 5.8/145) = N(0,\ 0.04)$, with standard error $0.2$.

**Step:** The event $|\overline{X}| > 0.3$ has two tails, with limits $z = \pm 0.3/0.2 = \pm 1.5$. Each tail is $1 - 0.9332 = 0.0668$.

**Step:** The total is $2 \times 0.0668 = 0.1336$.

---

:: id=central-limit-theorem-12 kp=central-limit-theorem d=3 section=central-limit-theorem-sec2
? A random variable has the pmf below, and a random sample of $n = 161$ values is drawn. Find an approximation for $P(0.6 < \overline{X} < 0.9)$. Use $\Phi(2) = 0.9772$ and $\Phi(1) = 0.8413$.

$$\begin{array}{c|cccc} x & -1 & 0 & 1 & 2 \\ \hline f(x) & 0.3 & 0.1 & 0.2 & 0.4 \end{array}$$

**Answer:** 0.8185
**Tolerance:** 0.001

**Solution:**
**Step:** The mean is $\mu = -0.3 + 0 + 0.2 + 0.8 = 0.7$.

**Step:** The second moment is $E[X^2] = 0.3 + 0 + 0.2 + 1.6 = 2.1$, so $\sigma^2 = 2.1 - 0.7^2 = 2.1 - 0.49 = 1.61$.

**Step:** By the CLT, $\overline{X} \approx N(0.7,\ 1.61/161) = N(0.7,\ 0.01)$, so the standard error is $0.1$.

**Step:** The limits standardize to $z = (0.6 - 0.7)/0.1 = -1$ and $z = (0.9 - 0.7)/0.1 = 2$.

**Step:** $P \approx \Phi(2) - \Phi(-1) = 0.9772 - (1 - 0.8413) = 0.9772 - 0.1587 = 0.8185$.

---

:: id=central-limit-theorem-13 kp=central-limit-theorem d=3 section=central-limit-theorem-sec2
? A random variable has the pmf below, and a random sample of $n = 61$ values is drawn. The probability $P(\overline{X} > 3.7)$ is approximately $1 - \Phi(z)$. Find $z$.

$$\begin{array}{c|ccc} x & 2 & 4 & 6 \\ \hline f(x) & 0.5 & 0.3 & 0.2 \end{array}$$

**Answer:** 1.5
**Tolerance:** 0.01

**Solution:**
**Step:** An upper tail of a normal is $1 - \Phi(z)$ with $z = (c - \mu)/(\sigma/\sqrt n)$ for $\overline{X}$. So we need the mean and variance of the population.

**Step:** The mean is $\mu = 1 + 1.2 + 1.2 = 3.4$. Also $E[X^2] = 4(0.5) + 16(0.3) + 36(0.2) = 2 + 4.8 + 7.2 = 14$, so $\sigma^2 = 14 - 3.4^2 = 14 - 11.56 = 2.44$.

**Step:** By the CLT, $\overline{X} \approx N(3.4,\ 2.44/61) = N(3.4,\ 0.04)$, so the standard error is $0.2$.

**Step:** Then $z = (3.7 - 3.4)/0.2 = 1.5$. So $P(\overline{X} > 3.7) \approx 1 - \Phi(1.5)$.

---

:: id=central-limit-theorem-14 kp=central-limit-theorem d=2 section=central-limit-theorem-sec3
? A random variable has pdf $f(x) = 2x$ for $0 \le x \le 1$ and $0$ otherwise. Its mean is $\mu = \tfrac23$ and its variance is $\sigma^2 = \tfrac1{18}$. A random sample of $n = 72$ values is drawn. Find an approximation for $P(\overline{X} > 0.7)$. Use $\Phi(1.2) = 0.8849$.

**Answer:** 0.1151
**Tolerance:** 0.001

**Solution:**
**Step:** Both $\mu$ and $\sigma^2$ are given, so we go straight to the CLT: $\overline{X} \approx N(\mu,\ \sigma^2/n)$ since $n = 72 \ge 30$.

**Step:** The variance of $\overline{X}$ is $\tfrac{1}{18 \cdot 72} = \tfrac1{1296}$, so the standard error is $\tfrac1{36}$.

**Step:** Standardize: $z = (0.7 - \tfrac23) \times 36 = 25.2 - 24 = 1.2$.

**Step:** $P(\overline{X} > 0.7) \approx 1 - \Phi(1.2) = 1 - 0.8849 = 0.1151$.

---

:: id=central-limit-theorem-15 kp=central-limit-theorem d=3 section=central-limit-theorem-sec3
? A random variable has pdf $f(x) = 3x^2$ for $0 \le x \le 1$ and $0$ otherwise, with variance $\sigma^2 = 0.0375$. A random sample of $n = 60$ values is drawn. Find an approximation for $P(0.7 < \overline{X} < 0.75)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.4772
**Tolerance:** 0.001

**Solution:**
**Step:** For a continuous population, the mean is $\mu = \int x f(x)\,dx$. Here $\mu = \int_0^1 3x^3\,dx = \left[\tfrac{3x^4}{4}\right]_0^1 = 0.75$.

**Step:** The CLT gives $\overline{X} \approx N(0.75,\ 0.0375/60) = N(0.75,\ 0.000625)$, so the standard error is $0.025$.

**Step:** The limits standardize to $z = (0.7 - 0.75)/0.025 = -2$ and $z = (0.75 - 0.75)/0.025 = 0$.

**Step:** $P \approx \Phi(0) - \Phi(-2) = 0.5 - (1 - 0.9772) = 0.5 - 0.0228 = 0.4772$. The upper limit is the mean itself.

---

:: id=central-limit-theorem-16 kp=central-limit-theorem d=2 section=central-limit-theorem-sec3
? A random variable has pdf $f(x) = \tfrac12 x$ for $0 \le x \le 2$ and $0$ otherwise, with variance $\sigma^2 = \tfrac29$. A random sample of $n = 50$ values is drawn. Find an approximation for $P(\overline{X} > 1.5)$. Use $\Phi(2.5) = 0.9938$.

**Answer:** 0.0062
**Tolerance:** 0.001

**Solution:**
**Step:** The mean of a continuous variable is $\mu = \int x f(x)\,dx = \int_0^2 \tfrac12 x^2\,dx = \left[\tfrac{x^3}{6}\right]_0^2 = \tfrac43$.

**Step:** By the CLT, $\overline{X} \approx N\!\left(\tfrac43,\ \tfrac{2/9}{50}\right) = N\!\left(\tfrac43,\ \tfrac1{225}\right)$, so the standard error is $\tfrac1{15}$.

**Step:** Standardize: $z = (1.5 - \tfrac43) \times 15 = 22.5 - 20 = 2.5$.

**Step:** $P(\overline{X} > 1.5) \approx 1 - \Phi(2.5) = 1 - 0.9938 = 0.0062$. A tiny probability, since $1.5$ is $2.5$ standard errors above the mean.

---

:: id=central-limit-theorem-17 kp=central-limit-theorem d=4 section=central-limit-theorem-sec3
? A random variable has pdf $f(x) = 4x^3$ for $0 \le x \le 1$ and $0$ otherwise. A random sample of $n = 150$ values is drawn. Find an approximation for $P(\overline{X} > 0.81)$. Use $\Phi(0.75) = 0.7734$.

**Answer:** 0.2266
**Tolerance:** 0.001

**Solution:**
**Step:** Here neither $\mu$ nor $\sigma^2$ is given, so we compute both from the pdf. For a continuous variable, $\mu = \int x f(x)\,dx$ and $\sigma^2 = \int x^2 f(x)\,dx - \mu^2$.

**Step:** The mean is $\mu = \int_0^1 4x^4\,dx = \left[\tfrac{4x^5}{5}\right]_0^1 = \tfrac45 = 0.8$.

**Step:** The second moment is $E[X^2] = \int_0^1 4x^5\,dx = \tfrac46 = \tfrac23$, so $\sigma^2 = \tfrac23 - \tfrac{16}{25} = \tfrac{50 - 48}{75} = \tfrac{2}{75}$.

**Step:** By the CLT, $\overline{X} \approx N\!\left(0.8,\ \tfrac{2}{75 \cdot 150}\right) = N\!\left(0.8,\ \tfrac1{5625}\right)$, so the standard error is $\tfrac1{75}$.

**Step:** Standardize: $z = (0.81 - 0.8) \times 75 = 0.75$, so $P(\overline{X} > 0.81) \approx 1 - \Phi(0.75) = 1 - 0.7734 = 0.2266$.

---

:: id=central-limit-theorem-18 kp=central-limit-theorem d=4 section=central-limit-theorem-sec1
? For which of the following can the sample mean $\overline{X}$ be treated as (approximately) normally distributed?

I. $n = 100$ observations from a right-skewed population with finite mean and variance.

II. $n = 5$ observations from a strongly skewed population.

III. $n = 10$ observations from a normal population.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Statement I. The CLT applies to any population with finite mean and variance when $n$ is large, and $n = 100 \ge 30$. The skew does not matter, so I is true.

**Step:** Statement II. With only $n = 5$ values from a strongly skewed population, the sample is far too small for the CLT to smooth out the skew. We cannot treat $\overline{X}$ as normal, so II is false.

**Step:** Statement III. For a normal population $\overline{X}$ is exactly normal for every sample size, even $n = 10$. So III is true.

**Step:** I and III are true and II is false, which is option 4.

---

:: id=central-limit-theorem-19 kp=central-limit-theorem d=3 section=central-limit-theorem-sec1
? A random sample of $n = 50$ values is drawn from a right-skewed population with mean $\mu$ and variance $\sigma^2$. Which statement is correct?

1. The histogram of the $50$ observations will look normal, because $n \ge 30$
2. The histogram of the $50$ observations will still look skewed, but the sample mean satisfies $\overline{X} \approx N(\mu,\ \sigma^2/50)$
3. The sample mean satisfies $\overline{X} \approx N(\mu,\ \sigma^2)$, because the CLT leaves the variance unchanged
4. The sample mean is exactly normal, because $n \ge 30$
5. The sample mean is approximately normal, but its mean is below $\mu$ because the population is skewed

**Correct:** 2

**Solution:**
**Step:** The CLT is a statement about the *sample mean*, not about the individual observations. The $50$ values still come from the skewed population, so their histogram stays skewed. Option 1 confuses the two.

**Step:** For large $n$, $\overline{X} \approx N(\mu,\ \sigma^2/n)$. The centre is the population mean $\mu$, and the variance shrinks by a factor $n$, here to $\sigma^2/50$. So option 2 is correct.

**Step:** Option 3 forgets the division by $n$: the variance of $\overline{X}$ is $\sigma^2/n$, not $\sigma^2$. Option 4 is wrong because the result is only approximate unless the population is normal.

**Step:** Option 5 is wrong because $E[\overline{X}] = \mu$ for any population: skew does not bias the sample mean, it only changes how fast the normal approximation becomes good.

---

:: id=central-limit-theorem-20 kp=central-limit-theorem d=5 section=central-limit-theorem-sec1
? A random sample of size $n = 100$ is drawn from a population with mean $\mu = 200$ and standard deviation $\sigma = 30$, of unknown shape. Find the value $c$ such that $P(\overline{X} < c) \approx 0.1587$. Use $\Phi(1) = 0.8413$.

**Answer:** 197

**Solution:**
**Step:** The probability is given and we need the limit. Find the $z$-value for that tail, then convert back with $c = \mu + z \cdot \sigma/\sqrt n$.

**Step:** By the CLT, $\overline{X} \approx N(200,\ 900/100) = N(200,\ 9)$, so the standard error is $3$.

**Step:** A lower tail of $0.1587$ is below one half, so $z$ is negative. Since $\Phi(1) = 0.8413$, we have $\Phi(-1) = 1 - 0.8413 = 0.1587$, so $z = -1$.

**Step:** Convert back: $c = 200 + (-1)(3) = 197$.

**Step:** Check: $197$ is one standard error below the mean, and $P(Z < -1) = 0.1587$.

---

:: id=central-limit-theorem-21 kp=central-limit-theorem d=5 section=central-limit-theorem-sec1
? A population of unknown shape has standard deviation $\sigma = 5$. A random sample of size $n$ is drawn, and it is required that $P(|\overline{X} - \mu| < 1) \approx 0.9544$. Find $n$. Use $\Phi(2) = 0.9772$.

**Answer:** 100

**Solution:**
**Step:** Standardize with the standard error $5/\sqrt n$. The event $|\overline{X} - \mu| < 1$ becomes $|Z| < 1/(5/\sqrt n)$.

**Step:** For a symmetric range, $P(|Z| < z) = 2\Phi(z) - 1$. Setting this equal to $0.9544$ gives $\Phi(z) = 0.9772$, so $z = 2$ from the table.

**Step:** So $1/(5/\sqrt n) = 2$, which means $5/\sqrt n = 0.5$.

**Step:** Then $\sqrt n = 10$ and $n = 100$.

**Step:** Check: $n = 100 \ge 30$, so the CLT is justified, and the standard error is $0.5$, so "within $1$ of $\mu$" is within two standard errors.

---

:: id=central-limit-theorem-22 kp=central-limit-theorem d=2 section=central-limit-theorem-sec4
? The delay of one packet is skewed, with mean $4$ ms and standard deviation $3$ ms. A flow of $100$ independent packets is observed, and $T$ is the total delay. Find the approximate mean and variance of $T$.

**Input:** mean:
**Answer:** 400
**Input:** variance:
**Answer:** 900

**Solution:**
**Step:** For i.i.d. variables, the total has $E[T] = n\mu$ and $\mathrm{Var}[T] = n\sigma^2$, and by the CLT it is approximately normal when $n$ is large. Here $n = 100$, $\mu = 4$ and $\sigma = 3$.

**Step:** The mean is $n\mu = 100 \times 4 = 400$ ms.

**Step:** The variance is $n\sigma^2 = 100 \times 9 = 900$ ms$^2$, so the standard deviation is $30$ ms. Using $n\sigma$ instead would wrongly give $300$.

---

:: id=central-limit-theorem-23 kp=central-limit-theorem d=3 section=central-limit-theorem-sec4
? The delay of one packet is skewed, with mean $4$ ms and standard deviation $3$ ms. A flow of $100$ independent packets is observed, and $T$ is the total delay. Find an approximation for $P(T > 445)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The question is about the total, and $n = 100 \ge 30$, so the CLT gives $T \approx N(n\mu,\ n\sigma^2)$ whatever the shape of one delay.

**Step:** Here $T \approx N(100 \times 4,\ 100 \times 9) = N(400,\ 900)$, so the standard deviation of $T$ is $\sqrt{900} = 30$ ms.

**Step:** Standardize with the mean and standard deviation of $T$: $z = (445 - 400)/30 = 1.5$.

**Step:** The event is an upper tail, so $P(T > 445) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: id=central-limit-theorem-24 kp=central-limit-theorem d=3 section=central-limit-theorem-sec4
? The lifetime of one component is skewed, with mean $6$ months and standard deviation $2$ months. A batch of $49$ components is used one after another, and $T$ is the total lifetime. Find an approximation for $P(280 < T < 308)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** The total of $n = 49 \ge 30$ i.i.d. variables is approximately $N(n\mu,\ n\sigma^2)$ by the CLT.

**Step:** The mean is $49 \times 6 = 294$ and the variance is $49 \times 4 = 196$, so the standard deviation is $14$.

**Step:** The limits standardize to $z = (280 - 294)/14 = -1$ and $z = (308 - 294)/14 = 1$.

**Step:** $P \approx \Phi(1) - \Phi(-1) = 2\Phi(1) - 1 = 2(0.8413) - 1 = 0.6826$.

---

:: id=central-limit-theorem-25 kp=central-limit-theorem d=4 section=central-limit-theorem-sec4
? The delay of one packet is skewed, with mean $4$ ms and standard deviation $3$ ms. A flow of $100$ independent packets is observed, and $T$ is the total delay. Find the value $c$ such that $P(T > c) \approx 0.0228$. Use $\Phi(2) = 0.9772$.

**Answer:** 460

**Solution:**
**Step:** We are given a tail probability and must find the limit. First find $z$ for that tail, then convert back with $c = E[T] + z\,\mathrm{sd}(T)$.

**Step:** By the CLT, $T \approx N(100 \times 4,\ 100 \times 9) = N(400,\ 900)$, so $\mathrm{sd}(T) = 30$.

**Step:** The upper tail $1 - \Phi(z) = 0.0228$ gives $\Phi(z) = 0.9772$, so $z = 2$.

**Step:** Convert: $c = 400 + 2 \times 30 = 460$.

**Step:** Check: $460$ is two standard deviations above the mean $400$, and the tail beyond two standard deviations is $0.0228$.
