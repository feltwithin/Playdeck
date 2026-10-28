:: id=point-estimates-01 kp=point-estimates d=1 section=point-estimates-sec1
? A random sample $X_1, X_2, \dots, X_6$ is drawn from a population whose mean $\mu$ and standard deviation $\sigma$ are both unknown. Which of these are statistics?

I. $\dfrac{1}{6}\sum_{i=1}^{6} X_i$

II. $\sum_{i=1}^{6} (X_i - \mu)^2$

III. $X_1 + 3X_2 - X_3$

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A statistic is a function of the sample alone. It may use the observations $X_1, \dots, X_6$ and known numbers, but it may not contain an unknown parameter. Here $\mu$ and $\sigma$ are both unknown, so neither may appear.

**Step:** Expression I uses only the observations and the number $\frac16$, so it is a statistic (it is the sample mean $\overline{X}$).

**Step:** Expression II contains $\mu$. We cannot evaluate it from the data, so it is **not** a statistic.

**Step:** Expression III uses only $X_1$, $X_2$, $X_3$ and the constants $1$ and $3$. Ignoring the other observations is allowed, so it is a statistic.

**Step:** I and III are statistics and II is not, so the answer is **I and III only**.

---

:: id=point-estimates-02 kp=point-estimates d=1 section=point-estimates-sec1
? Eight tyre pressures $X_1, \dots, X_8$ form a random sample from a population whose mean $\mu$ and standard deviation $\sigma$ are both unknown. Which of these are statistics?

I. $\max(X_1, \dots, X_8)$

II. $\dfrac{1}{\sigma}\sum_{i=1}^{8} X_i$

III. $\sum_{i=1}^{8} (X_i - \mu)^2$

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall the test: a statistic can be computed from the sample alone. It may contain observations, the sample size and known constants, but no unknown parameter. Both $\mu$ and $\sigma$ are unknown here.

**Step:** Expression I is the largest of the eight pressures. It uses only the data, so it is a statistic.

**Step:** Expression II divides by $\sigma$. Since $\sigma$ is unknown, we cannot get a number from the data, so it is not a statistic.

**Step:** Expression III contains the unknown $\mu$, so it is not a statistic either.

**Step:** Only I passes the test, so the answer is **I only**.

---

:: id=point-estimates-03 kp=point-estimates d=2 section=point-estimates-sec1
? A random sample $X_1, \dots, X_7$ is drawn from a population whose mean $\mu$ is **known** and whose standard deviation $\sigma$ is **unknown**. Which of these are statistics?

I. $\sum_{i=1}^{7} (X_i - \mu)^2$

II. $\dfrac{1}{\sigma}\sum_{i=1}^{7} X_i$

III. $\min(X_1, \dots, X_7) - \mu$

1. II only
2. I only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** A statistic may contain the observations and any *known* numbers. Here $\mu$ is known, so it is allowed in a formula, while $\sigma$ is unknown, so it is not.

**Step:** Expression I uses the observations and the known $\mu$, so we can evaluate it from the data. It is a statistic.

**Step:** Expression II divides by the unknown $\sigma$, so it is not a statistic.

**Step:** Expression III subtracts the known $\mu$ from the smallest observation. Everything in it is known after sampling, so it is a statistic.

**Step:** I and III qualify and II does not, so the answer is **I and III only**.

---

:: id=point-estimates-04 kp=point-estimates d=3 section=point-estimates-sec1
? A random sample $X_1, \dots, X_4$ is drawn from a population whose mean $\mu$ and standard deviation $\sigma$ are **both known**. Let $S$ be the sample standard deviation. Which of these are statistics?

I. $\sum_{i=1}^{4} \left(\dfrac{X_i - \mu}{\sigma}\right)^2$

II. $\dfrac{\overline{X} - \mu}{\sigma / 2}$

III. $\dfrac{\overline{X} - \mu}{S / 2}$

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** The rule is that a statistic contains no *unknown* parameter. When $\mu$ and $\sigma$ are known, they behave like any other constants, so writing them in a formula does not stop it being a statistic.

**Step:** Expression I contains $\mu$, $\sigma$ and the observations. After sampling, every symbol is a known number, so it is a statistic.

**Step:** Expression II uses $\overline{X}$, which is a statistic, and the known $\mu$, $\sigma$ and $n = 4$. It is a statistic.

**Step:** Expression III replaces $\sigma$ by $S$, which is computed from the data. It is also a statistic.

**Step:** All three pass, so the answer is **I, II and III**. The trap is to reject I and II just because they contain parameters. Check whether the parameter is known, not whether it appears.

---

:: id=point-estimates-05 kp=point-estimates d=3 section=point-estimates-sec1
? A random sample $X_1, \dots, X_{50}$ comes from a Bernoulli population whose success probability $p$ is unknown. Which of these are statistics?

I. $\overline{X}\,(1 - \overline{X})$

II. $\overline{X} - p$

III. $\overline{X}\,(1 - p)$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** Recall that a statistic is computed from the sample alone, so it may not contain an unknown parameter. The only parameter here is $p$, and it is unknown.

**Step:** Expression I is built from $\overline{X}$ only. Once the sample is in, $\overline{X}$ is a number, so $\overline{X}(1 - \overline{X})$ is a number too. It is a statistic.

**Step:** Expression II subtracts $p$. We cannot evaluate it without knowing $p$, so it is not a statistic.

**Step:** Expression III multiplies by $1 - p$. It again needs the unknown $p$, so it is not a statistic.

**Step:** Only I qualifies. Note how I and III look alike: replacing $\overline{X}$ by $p$ in one place is exactly what turns a statistic into a non-statistic.

---

:: id=point-estimates-06 kp=point-estimates d=4 section=point-estimates-sec1
? A random sample $X_1, \dots, X_{10}$ comes from a Poisson population whose mean $\lambda$ is unknown. Which of these are statistics?

1. $\overline{X}$
2. $\overline{X} / \lambda$
3. $\sum_{i=1}^{10} X_i^2 - 10\,\overline{X}^{\,2}$
4. $\max(X_1, \dots, X_{10}) - \lambda$
5. $e^{-\overline{X}}$

**Correct:** 1, 3, 5

**Solution:**
**Step:** A statistic is a function of the observations and known constants. The only parameter in this problem is $\lambda$, and it is unknown, so any option containing $\lambda$ fails. We check each option for $\lambda$.

**Step:** Option 1 is the sample mean. It contains no parameter, so it is a statistic.

**Step:** Option 2 divides by $\lambda$, so it is not a statistic. Option 4 subtracts $\lambda$, so it is not a statistic either.

**Step:** Option 3 uses only the observations, the sample size $10$ and $\overline{X}$, which is itself computed from the data. It is a statistic (it equals $\sum (X_i - \overline{X})^2$).

**Step:** Option 5 applies a function to $\overline{X}$ and has no $\lambda$. A function of a statistic is a statistic, so it qualifies.

**Step:** The statistics are options **1, 3 and 5**.

---

:: id=point-estimates-07 kp=point-estimates d=4 section=point-estimates-sec1
? A random sample $X_1, \dots, X_9$ is drawn from a population whose mean $\mu$ and variance $\sigma^2$ are both unknown. Which of these are statistics?

1. $X_1$
2. $\sum_{i=1}^{9} (X_i - \overline{X})^2$
3. $\dfrac{1}{\sigma^2}\sum_{i=1}^{9} (X_i - \overline{X})^2$
4. $\overline{X} - \mu$
5. $\dfrac{X_2 + X_4 + X_6}{3}$

**Correct:** 1, 2, 5

**Solution:**
**Step:** The test for each option is the same: can we compute it from the data, with no unknown parameter? The unknown parameters here are $\mu$ and $\sigma^2$.

**Step:** Option 1 is a single observation. A statistic does not have to use the whole sample, so $X_1$ is a statistic.

**Step:** Option 2 uses the observations and $\overline{X}$, a statistic. No parameter appears, so it is a statistic. It is the sum of squares behind the sample variance.

**Step:** Option 3 is option 2 divided by $\sigma^2$. The unknown $\sigma^2$ makes it a non-statistic. Option 4 contains the unknown $\mu$, so it is not a statistic either.

**Step:** Option 5 averages three of the observations and uses no parameter, so it is a statistic.

**Step:** The statistics are options **1, 2 and 5**. Options 3 and 4 are the tempting ones, because they look like standardising formulas, but a standardised quantity needs the parameters.

---

:: id=point-estimates-08 kp=point-estimates d=4 section=point-estimates-sec1
? A random sample $X_1, \dots, X_{10}$ is drawn from a normal population with unknown mean $\mu$ and **known** variance $\sigma^2 = 4$. Which of these are statistics?

I. $\dfrac{1}{4}\sum_{i=1}^{10} (X_i - \overline{X})^2$

II. $\dfrac{1}{4}\sum_{i=1}^{10} (X_i - \mu)^2$

III. $\dfrac{\overline{X} - 5}{2 / \sqrt{10}}$

1. I only
2. III only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** A statistic may contain known numbers and no unknown parameter. In this problem $\sigma^2 = 4$ is known, so the number $4$ may appear, while $\mu$ is unknown, so it may not.

**Step:** Expression I uses the observations, $\overline{X}$ and the known variance $4$, so it is a statistic.

**Step:** Expression II contains the unknown $\mu$, so it is not a statistic. Dividing by the known $4$ does not rescue it.

**Step:** Expression III uses $\overline{X}$, the constant $5$, the known $\sigma = 2$ and $\sqrt{10}$ from $n = 10$. Nothing is unknown, so it is a statistic.

**Step:** I and III are statistics, so the answer is **I and III only**. The point to remember is that "known" and "unknown" are what matter, not whether a Greek letter appears.

---

:: id=point-estimates-09 kp=point-estimates d=1 section=point-estimates-sec2
? Five rods are sampled and measured (cm): $31.5,\ 29.8,\ 34.2,\ 30.6,\ 33.1$. Compute the value of the statistic $\max(X_1, \dots, X_n) - \min(X_1, \dots, X_n)$ for this sample.

**Answer:** 4.4

**Solution:**
**Step:** The statistic is the sample range: the largest observation minus the smallest. To evaluate a statistic on a sample, we replace each $X_i$ by the recorded $x_i$.

**Step:** Scan the data. The largest value is $34.2$ and the smallest is $29.8$.

**Step:** Subtract: $34.2 - 29.8 = 4.4$.

**Step:** The value of the statistic for this sample is $4.4$ cm. A different sample of five rods would give a different range.

---

:: id=point-estimates-10 kp=point-estimates d=2 section=point-estimates-sec2
? The masses (kg) of six randomly chosen parcels are $2.4,\ 3.1,\ 2.8,\ 3.5,\ 2.9,\ 3.3$. Compute the value of the statistic $\sum_{i=1}^{n} X_i$ for this sample.

**Answer:** 18

**Solution:**
**Step:** The statistic is the plain sum of the observations. Evaluating it on a sample means adding the recorded values $x_1, \dots, x_6$, with $n = 6$.

**Step:** Add in pairs to keep the arithmetic easy: $2.4 + 3.1 = 5.5$ and $2.8 + 3.5 = 6.3$ and $2.9 + 3.3 = 6.2$.

**Step:** Then $5.5 + 6.3 + 6.2 = 18.0$.

**Step:** The statistic takes the value $18$ kg. As a check, six parcels near $3$ kg should total close to $18$ kg.

---

:: id=point-estimates-11 kp=point-estimates d=2 section=point-estimates-sec2
? Five phone calls, picked at random, last $3,\ 5,\ 2,\ 6,\ 4$ minutes. Compute the value of the statistic $\sum_{i=1}^{n} X_i^2$ for this sample.

**Answer:** 90

**Solution:**
**Step:** The statistic is the sum of the *squares* of the observations, $x_1^2 + x_2^2 + \dots + x_n^2$ with $n = 5$. Squaring comes first, then adding.

**Step:** Square each value: $3^2 = 9$, $5^2 = 25$, $2^2 = 4$, $6^2 = 36$, $4^2 = 16$.

**Step:** Add: $9 + 25 + 4 + 36 + 16 = 90$.

**Step:** The value is $90$ (minutes squared). Squaring the total instead, $20^2 = 400$, would be the square of the sum, which is a different statistic.

---

:: id=point-estimates-12 kp=point-estimates d=3 section=point-estimates-sec2
? A random sample gives the values $4,\ 7,\ 9,\ 12$. Compute the value of the statistic $\sum_{i=1}^{n} (X_i - \overline{X})^2$ for this sample.

**Answer:** 34

**Solution:**
**Step:** The statistic is the sum of squared deviations from the sample mean: $\sum (x_i - \bar x)^2$. It needs two passes, first the mean $\bar x$, then the deviations.

**Step:** The mean is $\bar x = (4 + 7 + 9 + 12)/4 = 32/4 = 8$.

**Step:** The deviations $x_i - 8$ are $-4,\ -1,\ 1,\ 4$. They sum to $0$, as deviations from the mean always do.

**Step:** Square and add: $16 + 1 + 1 + 16 = 34$.

**Step:** The statistic equals $34$ for this sample. Because $\bar x$ is computed from the same data, this is a statistic even though it contains an average.

---

:: id=point-estimates-13 kp=point-estimates d=4 section=point-estimates-sec2
? The population mean is known to be $\mu = 10$ and the population standard deviation is known to be $\sigma = 2$. A random sample gives $9,\ 12,\ 13,\ 8,\ 10$. Compute the value of the statistic $\dfrac{1}{n}\sum_{i=1}^{n}\left(\dfrac{X_i - \mu}{\sigma}\right)^2$ for this sample.

**Answer:** 0.9

**Solution:**
**Step:** With $\mu$ and $\sigma$ known, this is a statistic, since every symbol is a known number once the data arrive. To evaluate it we replace each $X_i$ by $x_i$ and use $\mu = 10$, $\sigma = 2$, $n = 5$.

**Step:** Standardise each value, $(x_i - 10)/2$. This gives $-0.5,\ 1,\ 1.5,\ -1,\ 0$.

**Step:** Square them to get $0.25,\ 1,\ 2.25,\ 1,\ 0$. Their sum is $0.25 + 1 + 2.25 + 1 + 0 = 4.5$.

**Step:** The statistic divides this sum by $n = 5$, so its value is $4.5/5 = 0.9$.

**Step:** Check by another route. The squared deviations from $10$ are $1,\ 4,\ 9,\ 4,\ 0$, which add to $18$. Dividing by $\sigma^2 = 4$ gives $4.5$, and then by $n = 5$ gives $0.9$, the same value.

---

:: id=point-estimates-14 kp=point-estimates d=4 section=point-estimates-sec2
? A random sample gives the values $2,\ 3,\ 7,\ 8$. Compute the value of the statistic $\sum_{i=1}^{n} X_i^2 - n\,\overline{X}^{\,2}$ for this sample.

**Answer:** 26

**Solution:**
**Step:** To evaluate the statistic we need three ingredients from the sample: the sum of squares $\sum x_i^2$, the sample size $n$, and the sample mean $\bar x$. Then we compute $\sum x_i^2 - n\bar x^2$.

**Step:** The sum of squares is $2^2 + 3^2 + 7^2 + 8^2 = 4 + 9 + 49 + 64 = 126$.

**Step:** The mean is $\bar x = (2 + 3 + 7 + 8)/4 = 20/4 = 5$, so $n\bar x^2 = 4 \cdot 25 = 100$.

**Step:** Subtract: $126 - 100 = 26$.

**Step:** Check: the deviations from $5$ are $-3,\ -2,\ 2,\ 3$, and their squares $9 + 4 + 4 + 9$ also add to $26$. This statistic is a shortcut for $\sum (x_i - \bar x)^2$.

---

:: id=point-estimates-15 kp=point-estimates d=5 section=point-estimates-sec2
? The population variance is known to be $\sigma^2 = 4$, while the mean is unknown. A random sample gives $3,\ 5,\ 7,\ 9$. Compute the value of the statistic $\dfrac{1}{\sigma^2}\sum_{i=1}^{n}(X_i - \overline{X})^2$ for this sample.

**Answer:** 5

**Solution:**
**Step:** First decide whether this is a statistic at all. The formula contains $\sigma^2$, but $\sigma^2 = 4$ is known, and the unknown $\mu$ does not appear (the sample mean $\overline{X}$ stands in for it). So it is a statistic and we can evaluate it from the data.

**Step:** Write the plan: find $\bar x$, then the sum of squared deviations $\sum (x_i - \bar x)^2$, then divide by $\sigma^2 = 4$.

**Step:** The mean is $\bar x = (3 + 5 + 7 + 9)/4 = 24/4 = 6$.

**Step:** The deviations are $-3,\ -1,\ 1,\ 3$, with squares $9,\ 1,\ 1,\ 9$. They add to $20$.

**Step:** Divide by the known variance: $20/4 = 5$.

**Step:** The value of the statistic is $5$. Notice that the divisor is the known $\sigma^2 = 4$ and not $n - 1 = 3$. Here $\sigma^2$ happens to equal $n$, but the two play different roles.

---

:: id=point-estimates-16 kp=point-estimates d=2 section=point-estimates-sec3
? Five battery lifetimes (hours) are measured: $41.2,\ 39.8,\ 40.6,\ 42.1,\ 39.3$. Find the point estimate $\bar x$ of the population mean lifetime.

**Answer:** 40.6

**Solution:**
**Step:** The estimator of a population mean $\mu$ is the sample mean $\overline{X} = \frac{1}{n}\sum X_i$. The point estimate is its value on our data, $\hat\mu = \bar x = \frac{1}{n}\sum x_i$, with $n = 5$.

**Step:** Add the data: $41.2 + 39.8 = 81.0$, then $81.0 + 40.6 = 121.6$, then $121.6 + 42.1 = 163.7$, then $163.7 + 39.3 = 203.0$.

**Step:** Divide by $n$: $\bar x = 203.0/5 = 40.6$.

**Step:** The estimate is $40.6$ hours. It sits between the smallest ($39.3$) and the largest ($42.1$) value, as a mean must.

---

:: id=point-estimates-17 kp=point-estimates d=3 section=point-estimates-sec3
? For the same battery lifetimes, $41.2,\ 39.8,\ 40.6,\ 42.1,\ 39.3$ hours (mean $\bar x = 40.6$), find the point estimate $s^2$ of the population variance.

**Answer:** 1.235

**Solution:**
**Step:** The estimator of the population variance is the sample variance
$$S^2 = \frac{1}{n-1}\sum_{i=1}^{n} (X_i - \overline{X})^2,$$
and the point estimate $s^2$ is its value on the data. Here $n = 5$, so we divide by $n - 1 = 4$.

**Step:** The deviations $x_i - 40.6$ are $0.6,\ -0.8,\ 0,\ 1.5,\ -1.3$. They sum to $0$, which checks the mean.

**Step:** Their squares are $0.36,\ 0.64,\ 0,\ 2.25,\ 1.69$, and the sum of squares is $4.94$.

**Step:** Divide by $n - 1 = 4$: $s^2 = 4.94/4 = 1.235$.

**Step:** The estimate is $s^2 = 1.235$ hours squared. Dividing by $n = 5$ instead would give $0.988$, which is the common slip with this formula.

---

:: id=point-estimates-18 kp=point-estimates d=2 section=point-estimates-sec3
? Three cycle times (seconds) are recorded: $10,\ 12,\ 14$. Find the point estimate $s$ of the population standard deviation.

**Answer:** 2

**Solution:**
**Step:** The standard deviation is the square root of the variance, so the estimate is $s = \sqrt{s^2}$, where $s^2 = \frac{1}{n-1}\sum (x_i - \bar x)^2$ and $n = 3$.

**Step:** The mean is $\bar x = (10 + 12 + 14)/3 = 12$, so the deviations are $-2,\ 0,\ 2$.

**Step:** The sum of squares is $4 + 0 + 4 = 8$, and dividing by $n - 1 = 2$ gives $s^2 = 4$.

**Step:** Take the square root: $s = \sqrt{4} = 2$ seconds.

---

:: id=point-estimates-19 kp=point-estimates d=3 section=point-estimates-sec3
? A quality engineer computes $\bar x = 47$ ms and $s^2 = 16.8\ \text{ms}^2$ from one sample of server response times. Which description is correct?

1. They are the values that the random variables $\overline{X}$ and $S^2$ took on this one sample
2. They are the population mean $\mu$ and the population variance $\sigma^2$
3. They are the random variables $\overline{X}$ and $S^2$ themselves, which change before the data are collected
4. They are estimators, and tomorrow's sample will give the same two numbers
5. They are the parameters $\hat\mu$ and $\hat\sigma^2$, which are fixed for the server

**Correct:** 1

**Solution:**
**Step:** Recall the vocabulary. An *estimator* ($\overline{X}$, $S^2$) is a random variable, a rule applied to random data. A *point estimate* ($\bar x$, $s^2$) is the number the rule returns for one observed sample. A *parameter* ($\mu$, $\sigma^2$) is a fixed number about the whole population.

**Step:** The numbers $47$ and $16.8$ come from one particular sample, so they are point estimates: the realised values of $\overline{X}$ and $S^2$.

**Step:** The second statement mixes up an estimate with a parameter. The third calls the numbers random variables, but a number computed from observed data is no longer random. The fourth is wrong because a new sample gives new estimates. The fifth calls estimates parameters, but the hat marks an estimate.

**Step:** The correct choice is the first.

---

:: id=point-estimates-20 kp=point-estimates d=3 section=point-estimates-sec3
? Let $\widehat{\Theta}$ be an estimator of a parameter $\theta$ and let $\hat\theta$ be the point estimate from one sample. Which statements are true?

I. $\widehat{\Theta}$ is a random variable with its own mean and variance.

II. $\hat\theta$ is a number computed from the observed sample.

III. $\hat\theta$ has the same value in every sample of size $n$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the vocabulary. The estimator $\widehat{\Theta}$ (capital) is a rule built from the random sample $X_1, \dots, X_n$. The estimate $\hat\theta$ (lowercase) is the value of that rule on one observed sample $x_1, \dots, x_n$.

**Step:** Statement I is true. Because $\widehat{\Theta}$ is built from random data, it is a random variable, with its own mean, variance and distribution.

**Step:** Statement II is true. Substituting the observed values into the rule gives a single number, the estimate.

**Step:** Statement III is false. Each new sample gives new observations and so a new estimate. It is the parameter $\theta$ that stays fixed.

**Step:** I and II are true and III is false, so the answer is **I and II only**.

---

:: id=point-estimates-21 kp=point-estimates d=1 section=point-estimates-sec4
? In a sample of $n = 150$ light bulbs, $x = 12$ are defective. Find the point estimate $\hat p$ of the proportion of defective bulbs in the whole production.

**Answer:** 0.08

**Solution:**
**Step:** A proportion is estimated by the sample fraction. The estimator is $\widehat{P} = X/n$, where $X$ counts the bulbs with the property in a sample of size $n$, and the estimate after observing $X = x$ is $\hat p = x/n$.

**Step:** Substitute $x = 12$ and $n = 150$: $\hat p = 12/150$.

**Step:** Simplify: $12/150 = 0.08$. So we estimate that $8\%$ of the bulbs are defective.

---

:: id=point-estimates-22 kp=point-estimates d=2 section=point-estimates-sec4
? A survey of $n = 400$ voters finds $x = 168$ who support a proposal. The number $\hat p = 168/400 = 0.42$ is the value of which estimator, estimating which parameter?

1. $\widehat{P} = X/n$ estimating the population proportion $p$
2. $\overline{X}$ estimating the population mean $\mu$
3. $S^2$ estimating the population variance $\sigma^2$
4. $\widehat{P} = X/n$ estimating the sample size $n$
5. $S^2$ estimating the population proportion $p$

**Correct:** 1

**Solution:**
**Step:** The three standard pairs are: $\overline{X}$ for $\mu$, $S^2$ for $\sigma^2$, and $\widehat{P} = X/n$ for the proportion $p$. We match the number to its pair by asking what was counted.

**Step:** The survey *counts* the voters who support the proposal, $x = 168$, and divides by the sample size. That is the sample fraction $X/n$, so the estimator is $\widehat{P}$ and the parameter is the population proportion $p$ of supporters.

**Step:** The second and third choices name the estimators of a mean and a variance, which this calculation is not. The fourth is wrong because $n$ is chosen by the surveyor, not estimated. The fifth is wrong because $S^2$ estimates a variance, not a proportion.

**Step:** The correct choice is the first.

---

:: id=point-estimates-23 kp=point-estimates d=3 section=point-estimates-sec4
? A small population has $N = 6$ items with values $4,\ 6,\ 7,\ 9,\ 10,\ 12$. Because we can see every item, the mean is a parameter. Find $\mu$.

**Answer:** 8

**Solution:**
**Step:** When we know every value in the population, the population mean is just the average of all $N$ values: $\mu = \frac{1}{N}\sum x_i$. It is a parameter, a fixed number, not an estimate.

**Step:** Add the six values: $4 + 6 + 7 + 9 + 10 + 12 = 48$.

**Step:** Divide by $N = 6$: $\mu = 48/6 = 8$.

**Step:** The parameter is $8$. Any sample mean we later take from this population will be an *estimate* of this number, and it may differ from it.

---

:: id=point-estimates-24 kp=point-estimates d=3 section=point-estimates-sec4
? A population has $N = 6$ items with values $4,\ 6,\ 7,\ 9,\ 10,\ 12$, so $\mu = 8$. A random sample of three items is $6,\ 9,\ 12$. By how much does the estimate $\bar x$ differ from the parameter, that is, what is $\bar x - \mu$?

**Answer:** 1

**Solution:**
**Step:** The parameter is the fixed population mean, $\mu = 8$. The estimate is the sample mean $\bar x = \frac{1}{n}\sum x_i$ of the three items we drew, with $n = 3$.

**Step:** Compute the estimate: $\bar x = (6 + 9 + 12)/3 = 27/3 = 9$.

**Step:** Subtract the parameter: $\bar x - \mu = 9 - 8 = 1$.

**Step:** The estimate overshoots the parameter by $1$. A different sample, say $4,\ 7,\ 10$, would give $\bar x = 7$ and an error of $-1$, while $\mu$ stays at $8$ throughout.
