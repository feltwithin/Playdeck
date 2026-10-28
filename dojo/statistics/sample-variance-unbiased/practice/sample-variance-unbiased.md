:: id=sample-variance-unbiased-01 kp=sample-variance-unbiased d=1 section=sample-variance-unbiased-sec1
? A random sample of size $n = 30$ has $\sum_{i=1}^{30} (x_i - \bar x)^2 = 232$. Compute an unbiased estimate of the population variance.

**Answer:** 8

**Solution:**
**Step:** The sample variance $S^2 = \frac{1}{n-1}\sum (X_i - \overline{X})^2$ is an unbiased estimator of $\sigma^2$. Its value on our sample is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$. The divisor is $n - 1$, not $n$.

**Step:** Here $n - 1 = 29$ and the sum of squared deviations is $232$.

**Step:** Divide: $s^2 = 232/29 = 8$.

---

:: id=sample-variance-unbiased-02 kp=sample-variance-unbiased d=1 section=sample-variance-unbiased-sec1
? A random sample of size $n = 26$ has $\sum_{i=1}^{26} (x_i - \bar x)^2 = 150$. Compute an unbiased estimate of the population variance.

**Answer:** 6

**Solution:**
**Step:** An unbiased estimate of $\sigma^2$ divides the sum of squared deviations from the sample mean by $n - 1$: $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$.

**Step:** With $n = 26$ we have $n - 1 = 25$, so $s^2 = 150/25 = 6$.

**Step:** Dividing by $26$ instead would give about $5.77$, which is slightly too small on average. That is the bias that the $n - 1$ removes.

---

:: id=sample-variance-unbiased-03 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec1
? A random sample of size $n = 50$ has $\sum_{i=1}^{50} (x_i - \bar x)^2 = 392$. Compute an unbiased estimate of the population standard deviation. Round to two decimal places.

**Answer:** 2.83
**Tolerance:** 0.005

**Solution:**
**Step:** We estimate the standard deviation $\sigma$ in two moves: first the variance with the unbiased formula $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$, then its square root, because $\sigma = \sqrt{\sigma^2}$.

**Step:** Here $n - 1 = 49$, so $s^2 = 392/49 = 8$.

**Step:** Take the square root: $s = \sqrt{8} \approx 2.828$.

**Step:** Round to two decimal places: $s \approx 2.83$. Taking the root before dividing, or forgetting the root altogether and answering $8$, are the usual slips.

---

:: id=sample-variance-unbiased-04 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec1
? A random sample of size $n = 37$ has $\sum_{i=1}^{37} (x_i - \bar x)^2 = 324$. Compute an unbiased estimate of the population standard deviation.

**Answer:** 3

**Solution:**
**Step:** The unbiased estimate of the variance is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$, and the estimate of the standard deviation is its square root.

**Step:** With $n - 1 = 36$, $s^2 = 324/36 = 9$.

**Step:** The square root is $s = \sqrt{9} = 3$.

---

:: id=sample-variance-unbiased-05 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec1
? A random sample of size $n = 82$ has $\sum_{i=1}^{82} (x_i - \bar x)^2 = 405$. Compute an unbiased estimate of the population standard deviation. Round to three decimal places.

**Answer:** 2.236
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the unbiased variance estimate is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ and that the standard deviation estimate is $s = \sqrt{s^2}$.

**Step:** Here $n - 1 = 81$, so $s^2 = 405/81 = 5$.

**Step:** Take the root: $s = \sqrt{5} \approx 2.2360$.

**Step:** Round to three decimals: $s \approx 2.236$.

**Step:** Check: $2.236^2 = 4.9997 \approx 5$, so the root is right. Note that we square-rooted the *estimated variance* and not the sum of squares, which would give a number about $9$ times too large.

---

:: id=sample-variance-unbiased-06 kp=sample-variance-unbiased d=4 section=sample-variance-unbiased-sec1
? Thicknesses (in cm) of $n = 39$ randomly chosen plates have $\sum_{i=1}^{39} (x_i - \bar x)^2 = 0.0342$. Compute an unbiased estimate of the population standard deviation.

**Answer:** 0.03

**Solution:**
**Step:** The unbiased estimate of the variance is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$, and the estimate of the standard deviation is $s = \sqrt{s^2}$. The numbers are small decimals, so we keep the arithmetic exact.

**Step:** With $n - 1 = 38$: $s^2 = \dfrac{0.0342}{38}$. Since $38 \times 0.0009 = 0.0342$, we get $s^2 = 0.0009$.

**Step:** Take the square root: $\sqrt{0.0009} = 0.03$, because $0.03^2 = 0.0009$.

**Step:** So the estimate of the standard deviation is $0.03$ cm. A good check is that this is small compared with typical thicknesses, which makes sense when the sum of squared deviations is only $0.0342$.

---

:: id=sample-variance-unbiased-07 kp=sample-variance-unbiased d=1 section=sample-variance-unbiased-sec2
? A random sample of size $n = 9$ has $\overline{x^2} - \bar x^{\,2} = 6$. Compute an unbiased estimate of the population variance.

**Answer:** 6.75

**Solution:**
**Step:** The shortcut formula for the unbiased estimate is
$$s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right],$$
where $\overline{x^2}$ is the mean of the squared data and $\bar x^{\,2}$ is the square of the sample mean.

**Step:** The bracket is given as $6$, and $\frac{n}{n-1} = \frac{9}{8}$.

**Step:** Multiply: $s^2 = \frac98 \cdot 6 = \frac{54}{8} = 6.75$.

---

:: id=sample-variance-unbiased-08 kp=sample-variance-unbiased d=1 section=sample-variance-unbiased-sec2
? A random sample of size $n = 6$ has $\overline{x^2} - \bar x^{\,2} = 1.6$. Compute an unbiased estimate of the population variance.

**Answer:** 1.92

**Solution:**
**Step:** The unbiased variance estimate satisfies $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$, where the bracket is the mean of squares minus the square of the mean.

**Step:** Here $\frac{n}{n-1} = \frac65 = 1.2$ and the bracket is $1.6$.

**Step:** $s^2 = 1.2 \times 1.6 = 1.92$.

---

:: id=sample-variance-unbiased-09 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec2
? A random sample of size $n = 26$ has $\overline{x^2} - \bar x^{\,2} = 2.5$. Compute an unbiased estimate of the population variance.

**Answer:** 2.6

**Solution:**
**Step:** Use the shortcut $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$. The bracket on its own is the "divide by $n$" variance, and the factor $\frac{n}{n-1}$ corrects it.

**Step:** The factor is $\frac{26}{25} = 1.04$ and the bracket is $2.5$.

**Step:** $s^2 = 1.04 \times 2.5 = 2.6$.

**Step:** The correction is small, only $4\%$, because $n = 26$ is a fairly large sample.

---

:: id=sample-variance-unbiased-10 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec2
? A random sample of size $n = 21$ has mean $\bar x = 6$ and $\overline{x^2} = 40$, where $\overline{x^2}$ is the mean of the squared data. Compute an unbiased estimate of the population variance.

**Answer:** 4.2

**Solution:**
**Step:** The shortcut formula is $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$. The bracket is not given directly, so we first build it from the mean and the mean of squares.

**Step:** The square of the mean is $\bar x^{\,2} = 6^2 = 36$, so the bracket is $40 - 36 = 4$.

**Step:** The factor is $\frac{n}{n-1} = \frac{21}{20} = 1.05$.

**Step:** $s^2 = 1.05 \times 4 = 4.2$.

**Step:** Check: the bracket must be positive, because the mean of squares is never below the square of the mean. It is, so the data are consistent.

---

:: id=sample-variance-unbiased-11 kp=sample-variance-unbiased d=4 section=sample-variance-unbiased-sec2
? A random sample of size $n = 16$ has mean $\bar x = 10$ and mean of squares $\overline{x^2} = 109$. Compute an unbiased estimate of the population standard deviation. Round to two decimal places.

**Answer:** 3.10
**Tolerance:** 0.005

**Solution:**
**Step:** Estimating the standard deviation takes two stages: first the unbiased variance from $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$, then the square root.

**Step:** The bracket is $109 - 10^2 = 109 - 100 = 9$.

**Step:** The factor is $\frac{16}{15}$, so $s^2 = \frac{16}{15}\cdot 9 = \frac{144}{15} = 9.6$.

**Step:** Take the square root: $s = \sqrt{9.6} \approx 3.098$.

**Step:** Round to two decimals: $s \approx 3.10$. A common slip is to take the root of the bracket $9$ and answer $3$, forgetting the $\frac{n}{n-1}$ correction first.

---

:: id=sample-variance-unbiased-12 kp=sample-variance-unbiased d=5 section=sample-variance-unbiased-sec2
? A random sample of size $n = 8$ has $\sum_{i=1}^{8} x_i = 40$ and $\sum_{i=1}^{8} x_i^2 = 240$. Compute an unbiased estimate of the population variance as an exact fraction.

**Answer:** \frac{40}{7}

**Solution:**
**Step:** The shortcut formula works with the *means* $\bar x$ and $\overline{x^2}$, but here we are given the *sums*. So first convert them by dividing by $n = 8$. The formula is $s^2 = \frac{n}{n-1}\left[\overline{x^2} - \bar x^{\,2}\right]$.

**Step:** The mean is $\bar x = 40/8 = 5$, so $\bar x^{\,2} = 25$.

**Step:** The mean of squares is $\overline{x^2} = 240/8 = 30$.

**Step:** The bracket is $30 - 25 = 5$.

**Step:** Apply the factor $\frac{8}{7}$: $s^2 = \frac87 \cdot 5 = \frac{40}{7}$.

**Step:** Check with the sum form $\sum (x_i - \bar x)^2 = \sum x_i^2 - n\bar x^2 = 240 - 8 \cdot 25 = 40$, and $40/(n-1) = 40/7$. The two routes agree.

---

:: id=sample-variance-unbiased-13 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec3
? Suppose the following data are sampled from a population. Compute an unbiased estimate of the population variance.

$$9,\quad 5,\quad 7,\quad 8,\quad 6$$

**Answer:** 2.5

**Solution:**
**Step:** The unbiased estimate is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ with $n = 5$, so the divisor is $4$. We need the mean first, then the squared deviations.

**Step:** The mean is $\bar x = (9 + 5 + 7 + 8 + 6)/5 = 35/5 = 7$.

**Step:** The deviations from $7$ are $2,\ -2,\ 0,\ 1,\ -1$, and they sum to $0$, which checks the mean. Their squares are $4,\ 4,\ 0,\ 1,\ 1$, adding to $10$.

**Step:** Divide by $n - 1 = 4$: $s^2 = 10/4 = 2.5$.

---

:: id=sample-variance-unbiased-14 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec3
? Suppose the following data are sampled from a population. Compute an unbiased estimate of the population variance.

$$-6,\quad 12,\quad -18,\quad 24$$

**Answer:** 348

**Solution:**
**Step:** Use $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ with $n = 4$, so the divisor is $3$. We start with the mean.

**Step:** The mean is $\bar x = (-6 + 12 - 18 + 24)/4 = 12/4 = 3$.

**Step:** The deviations from $3$ are $-9,\ 9,\ -21,\ 21$, with squares $81,\ 81,\ 441,\ 441$. They add to $1044$.

**Step:** Divide by $n - 1 = 3$: $s^2 = 1044/3 = 348$.

**Step:** The variance is large because the data are spread over a range of $42$. Note that the negative signs vanish when squared.

---

:: id=sample-variance-unbiased-15 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec3
? The numbers of items packed per minute in six randomly chosen minutes are $12,\ 15,\ 11,\ 17,\ 14,\ 15$. Compute an unbiased estimate of the population variance.

**Answer:** 4.8

**Solution:**
**Step:** The unbiased estimate is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$, with $n = 6$ and so a divisor of $5$.

**Step:** The mean is $\bar x = (12 + 15 + 11 + 17 + 14 + 15)/6 = 84/6 = 14$.

**Step:** The deviations from $14$ are $-2,\ 1,\ -3,\ 3,\ 0,\ 1$. Their squares are $4,\ 1,\ 9,\ 9,\ 0,\ 1$, and the sum of squares is $24$.

**Step:** Divide by $n - 1 = 5$: $s^2 = 24/5 = 4.8$.

**Step:** Check with the shortcut: $\overline{x^2} = (144 + 225 + 121 + 289 + 196 + 225)/6 = 1200/6 = 200$, and $200 - 14^2 = 4$. Then $\frac{6}{5} \cdot 4 = 4.8$, the same value.

---

:: id=sample-variance-unbiased-16 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec3
? Four randomly chosen rods have lengths (m) $1.2,\ 1.5,\ 0.9,\ 1.4$. Compute an unbiased estimate of the population variance.

**Answer:** 0.07

**Solution:**
**Step:** Use $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ with $n = 4$, so the divisor is $3$.

**Step:** The mean is $\bar x = (1.2 + 1.5 + 0.9 + 1.4)/4 = 5.0/4 = 1.25$.

**Step:** The deviations from $1.25$ are $-0.05,\ 0.25,\ -0.35,\ 0.15$. Their squares are $0.0025,\ 0.0625,\ 0.1225,\ 0.0225$, which add to $0.21$.

**Step:** Divide by $n - 1 = 3$: $s^2 = 0.21/3 = 0.07$.

**Step:** The unit is square metres. The estimate of the standard deviation would be $\sqrt{0.07} \approx 0.26$ m, which is plausible for lengths that range from $0.9$ to $1.5$.

---

:: id=sample-variance-unbiased-17 kp=sample-variance-unbiased d=4 section=sample-variance-unbiased-sec3
? Eight randomly chosen batteries last $20,\ 23,\ 18,\ 25,\ 19,\ 21,\ 22,\ 20$ hours. Compute an unbiased estimate of the population standard deviation. Round to two decimal places.

**Answer:** 2.27
**Tolerance:** 0.005

**Solution:**
**Step:** We estimate the variance with $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ ($n = 8$, divisor $7$) and then take the square root to get the standard deviation.

**Step:** The total is $20 + 23 + 18 + 25 + 19 + 21 + 22 + 20 = 168$, so $\bar x = 168/8 = 21$.

**Step:** The deviations from $21$ are $-1,\ 2,\ -3,\ 4,\ -2,\ 0,\ 1,\ -1$. They sum to $0$, which checks the mean. Their squares are $1,\ 4,\ 9,\ 16,\ 4,\ 0,\ 1,\ 1$, adding to $36$.

**Step:** The variance estimate is $s^2 = 36/7 \approx 5.143$.

**Step:** The standard deviation is $s = \sqrt{5.143} \approx 2.268$, which rounds to $2.27$ hours.

**Step:** Check: the data lie within about $\pm 4$ hours of the mean, and a standard deviation of $2.27$ is consistent with that.

---

:: id=sample-variance-unbiased-18 kp=sample-variance-unbiased d=5 section=sample-variance-unbiased-sec3
? A random sample of $8$ values contains the value $1$ twice, the value $3$ four times and the value $7$ twice. Compute an unbiased estimate of the population variance as an exact fraction.

**Answer:** \frac{38}{7}

**Solution:**
**Step:** The unbiased estimate is $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ with $n = 8$ (the total number of values, not the three distinct ones), so the divisor is $7$. Because values repeat, we weight each squared deviation by how often it occurs.

**Step:** The mean is $\bar x = \dfrac{2(1) + 4(3) + 2(7)}{8} = \dfrac{2 + 12 + 14}{8} = \dfrac{28}{8} = 3.5$.

**Step:** The squared deviations from $3.5$ are $(1 - 3.5)^2 = 6.25$, $(3 - 3.5)^2 = 0.25$ and $(7 - 3.5)^2 = 12.25$.

**Step:** Weight them by the counts: $2(6.25) + 4(0.25) + 2(12.25) = 12.5 + 1 + 24.5 = 38$.

**Step:** Divide by $n - 1 = 7$: $s^2 = \frac{38}{7} \approx 5.43$.

**Step:** Check with the shortcut: $\overline{x^2} = (2 + 36 + 98)/8 = 17$, the bracket is $17 - 12.25 = 4.75$, and $\frac87 \cdot 4.75 = \frac{38}{7}$. The two routes agree.

---

:: id=sample-variance-unbiased-19 kp=sample-variance-unbiased d=2 section=sample-variance-unbiased-sec4
? A student computes the variance of a sample of size $n = 8$ by dividing the sum of squared deviations from $\bar x$ by $n$, and gets $5.25$. What is the unbiased estimate $s^2$ from the same sample?

**Answer:** 6

**Solution:**
**Step:** Both versions share the same numerator $\sum (x_i - \bar x)^2$. The student's value is $\frac{1}{n}\sum (x_i - \bar x)^2 = 5.25$, and the unbiased one is $\frac{1}{n-1}\sum (x_i - \bar x)^2$.

**Step:** Recover the numerator: $\sum (x_i - \bar x)^2 = 8 \times 5.25 = 42$.

**Step:** Divide by $n - 1 = 7$ instead: $s^2 = 42/7 = 6$.

**Step:** Equivalently, $s^2 = \frac{n}{n-1}\times 5.25 = \frac87 \times 5.25 = 6$. The unbiased value is larger, as it should be.

---

:: id=sample-variance-unbiased-20 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec4
? A population has variance $\sigma^2 = 40$. A researcher estimates it with $V = \frac{1}{n}\sum (X_i - \overline{X})^2$ from samples of size $n = 8$. What is $E[V]$?

**Answer:** 35

**Solution:**
**Step:** The sum of squared deviations from the sample mean has expectation $E\!\left[\sum (X_i - \overline{X})^2\right] = (n-1)\sigma^2$. This comes from $n\sigma^2$ for the deviations from $\mu$, minus $n \cdot \frac{\sigma^2}{n} = \sigma^2$ for the missing term.

**Step:** Dividing by $n$ gives $E[V] = \frac{n-1}{n}\,\sigma^2$.

**Step:** With $n = 8$ and $\sigma^2 = 40$: $E[V] = \frac78 \cdot 40 = 35$.

**Step:** On average the estimator is $5$ below the true variance. Dividing by $n - 1 = 7$ instead would give $\frac{1}{7}\cdot 7 \cdot 40 = 40$, exactly on target.

---

:: id=sample-variance-unbiased-21 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec4
? A sample of size $n = 10$ has mean $\bar x = 14$ and $\sum (x_i - \bar x)^2 = 90$. The population mean is $\mu = 12$. Find $\sum (x_i - \mu)^2$.

**Answer:** 130

**Solution:**
**Step:** The identity linking the two sums of squares is
$$\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2.$$
Distances measured from $\mu$ are larger by the "missing term" $n(\bar x - \mu)^2$.

**Step:** Compute the missing term: $n(\bar x - \mu)^2 = 10 \cdot (14 - 12)^2 = 10 \cdot 4 = 40$.

**Step:** Add: $\sum (x_i - \mu)^2 = 90 + 40 = 130$.

**Step:** The sum from $\mu$ ($130$) exceeds the sum from $\bar x$ ($90$), as it always does unless $\bar x = \mu$.

---

:: id=sample-variance-unbiased-22 kp=sample-variance-unbiased d=4 section=sample-variance-unbiased-sec4
? A sample of size $n = 4$ has $\sum (x_i - \mu)^2 = 130$ and $\sum (x_i - \bar x)^2 = 114$. The sample mean is above the population mean. Find $\bar x - \mu$.

**Answer:** 2

**Solution:**
**Step:** The identity is $\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2$. Here the missing term is the unknown, and we solve for it.

**Step:** Rearrange: $n(\bar x - \mu)^2 = 130 - 114 = 16$.

**Step:** Divide by $n = 4$: $(\bar x - \mu)^2 = 4$, so $\bar x - \mu = \pm 2$.

**Step:** The problem says the sample mean is above the population mean, so $\bar x - \mu$ is positive and equals $2$.

**Step:** Check: $4 \cdot 2^2 = 16$ and $114 + 16 = 130$.

---

:: id=sample-variance-unbiased-23 kp=sample-variance-unbiased d=3 section=sample-variance-unbiased-sec4
? Let $V = \frac{1}{n}\sum (X_i - \overline{X})^2$ for a random sample from a population with variance $\sigma^2$. Which description of $V$ is correct?

1. It is biased low, with $E[V] = \dfrac{n-1}{n}\sigma^2$
2. It is biased high, with $E[V] = \dfrac{n}{n-1}\sigma^2$
3. It is unbiased, because it averages the squared deviations
4. It is unbiased only if the population is normal
5. It is biased low, with $E[V] = \dfrac{\sigma^2}{n}$

**Correct:** 1

**Solution:**
**Step:** Start from the sum of squares. Measured from the sample mean, $E\!\left[\sum (X_i - \overline{X})^2\right] = (n-1)\sigma^2$, because the data sit closer to $\overline{X}$ than to $\mu$. Dividing by $n$ gives $E[V] = \frac{n-1}{n}\sigma^2$.

**Step:** Since $\frac{n-1}{n} < 1$, we have $E[V] < \sigma^2$, so $V$ is biased low. The first option says exactly this.

**Step:** The second option has the factor upside down, which is the factor $\frac{n}{n-1}$ that *corrects* $V$ into $S^2$. The third option confuses "averaging" with "unbiased". The fourth is wrong because the bias comes from using $\overline{X}$ in place of $\mu$, whatever the population. The fifth has $\sigma^2/n$, which is the variance of $\overline{X}$, not the mean of $V$.

**Step:** The correct choice is the first.

---

:: id=sample-variance-unbiased-24 kp=sample-variance-unbiased d=5 section=sample-variance-unbiased-sec4
? A sample of size $n = 6$ has $\sum (x_i - \mu)^2 = 54$, where $\mu$ is the population mean, and its sample mean is $\bar x = \mu + 1$. Compute the unbiased estimate $s^2$ of the population variance.

**Answer:** 9.6

**Solution:**
**Step:** The estimate $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ needs the sum of squares about the sample mean, but we are given the sum about $\mu$. The two are linked by
$$\sum (x_i - \mu)^2 = \sum (x_i - \bar x)^2 + n(\bar x - \mu)^2.$$

**Step:** The missing term is $n(\bar x - \mu)^2 = 6 \cdot 1^2 = 6$, since $\bar x - \mu = 1$.

**Step:** Solve for the sum we need: $\sum (x_i - \bar x)^2 = 54 - 6 = 48$.

**Step:** Divide by $n - 1 = 5$: $s^2 = 48/5 = 9.6$.

**Step:** Check: dividing the given $54$ by $n - 1$ would give $10.8$, and dividing it by $n$ would give $9$. Neither is the unbiased estimate, because the sum about $\mu$ is not the sum about $\bar x$.
