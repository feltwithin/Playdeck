:: id=sample-mean-unbiased-01 kp=sample-mean-unbiased d=1 section=sample-mean-unbiased-sec1
? A random sample from a population gives the values $14,\ 9,\ 11,\ 16,\ 10$. Compute an estimate of the population mean.

**Answer:** 12

**Solution:**
**Step:** The sample mean $\overline{X} = \frac{1}{n}\sum X_i$ is the estimator of the population mean $\mu$, and its value on our data, $\hat\mu = \bar x = \frac{1}{n}\sum x_i$, is the estimate. Here $n = 5$.

**Step:** Add the observations: $14 + 9 + 11 + 16 + 10 = 60$.

**Step:** Divide by $n$: $\hat\mu = 60/5 = 12$.

---

:: id=sample-mean-unbiased-02 kp=sample-mean-unbiased d=1 section=sample-mean-unbiased-sec1
? The heights (cm) of six randomly chosen seedlings are $5.2,\ 6.1,\ 4.8,\ 5.9,\ 5.5,\ 6.1$. Estimate the population mean height.

**Answer:** 5.6

**Solution:**
**Step:** The mean of a population is estimated by the sample mean, $\hat\mu = \bar x = \frac{1}{n}\sum x_i$. We have $n = 6$ seedlings.

**Step:** Add the heights: $5.2 + 6.1 = 11.3$, then $11.3 + 4.8 = 16.1$, then $16.1 + 5.9 = 22.0$, then $22.0 + 5.5 = 27.5$, then $27.5 + 6.1 = 33.6$.

**Step:** Divide by $6$: $\bar x = 33.6/6 = 5.6$ cm.

---

:: id=sample-mean-unbiased-03 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec1
? A random sample from a population gives the values $-6,\ 4,\ -1,\ 9,\ 2,\ 4$. Compute an estimate of the population mean.

**Answer:** 2

**Solution:**
**Step:** The estimate of $\mu$ is the sample mean $\bar x = \frac{1}{n}\sum x_i$. With six values, $n = 6$.

**Step:** Add carefully, keeping the sign of each value: $-6 + 4 = -2$, then $-2 + (-1) = -3$, then $-3 + 9 = 6$, then $6 + 2 = 8$, then $8 + 4 = 12$.

**Step:** Divide the total by $n$: $\bar x = 12/6 = 2$.

**Step:** The estimate is $2$. It lies between the smallest value $-6$ and the largest $9$, as a mean must.

---

:: id=sample-mean-unbiased-04 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec1
? A random sample from a population gives the values $0.5,\ -1.5,\ 2.0,\ 3.5$. Compute an estimate of the population mean.

**Answer:** 1.125

**Solution:**
**Step:** The sample mean $\bar x = \frac{1}{n}\sum x_i$ is the estimate of the population mean $\mu$. There are $n = 4$ values.

**Step:** The total is $0.5 + (-1.5) + 2.0 + 3.5$. First, $0.5 - 1.5 = -1.0$, then $-1.0 + 2.0 = 1.0$, then $1.0 + 3.5 = 4.5$.

**Step:** Divide by $n = 4$: $\bar x = 4.5/4 = 1.125$.

---

:: id=sample-mean-unbiased-05 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec1
? A random sample of $10$ households reports the number of cars they own. The value $1$ occurs $4$ times, the value $2$ occurs $3$ times and the value $5$ occurs $3$ times. Compute an estimate of the mean number of cars per household.

**Answer:** 2.5

**Solution:**
**Step:** The estimate of $\mu$ is $\bar x = \frac{1}{n}\sum x_i$ with $n = 10$. The data are listed as counts, so we add by multiplying each value by how often it occurs.

**Step:** The total is $1 \cdot 4 + 2 \cdot 3 + 5 \cdot 3 = 4 + 6 + 15 = 25$. This is the same as writing out all ten values and adding them.

**Step:** Divide by $n = 10$ (the total number of households, not the number of distinct values): $\bar x = 25/10 = 2.5$.

**Step:** Check: the estimate $2.5$ lies between $1$ and $5$. Dividing by $3$ (the number of distinct values) would be a common slip.

---

:: id=sample-mean-unbiased-06 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec1
? Seven machine cycle times (seconds) are sampled at random: $14.5,\ 12.0,\ 15.5,\ 13.0,\ 16.0,\ 12.5,\ 14.5$. Compute an estimate of the population mean cycle time.

**Answer:** 14

**Solution:**
**Step:** The sample mean $\bar x = \frac{1}{n}\sum x_i$ estimates $\mu$, with $n = 7$ here. To keep the arithmetic safe, add in a running total.

**Step:** The running totals are $14.5$, then $26.5$, then $42.0$, then $55.0$, then $71.0$, then $83.5$, then $98.0$.

**Step:** Divide by $7$: $\bar x = 98/7 = 14$ seconds.

**Step:** Check: the values cluster around $14$ (three below, three above, and one value of $14.5$ close to it), so $14$ is plausible.

---

:: id=sample-mean-unbiased-07 kp=sample-mean-unbiased d=4 section=sample-mean-unbiased-sec1
? The weights (kg) of eight randomly chosen parcels are $1.8,\ 2.4,\ 2.1,\ 3.0,\ 2.7,\ 1.5,\ 2.4,\ 2.1$. Compute an estimate of the population mean weight.

**Answer:** 2.25

**Solution:**
**Step:** The estimator of the population mean $\mu$ is $\overline{X} = \frac{1}{n}\sum X_i$ and the estimate is $\hat\mu = \bar x = \frac{1}{n}\sum x_i$. There are eight parcels, so $n = 8$.

**Step:** Pair up the values so each pair is easy to add: $1.8 + 2.4 = 4.2$ and $2.1 + 3.0 = 5.1$ and $2.7 + 1.5 = 4.2$ and $2.4 + 2.1 = 4.5$.

**Step:** The total is $4.2 + 5.1 + 4.2 + 4.5 = 18.0$.

**Step:** Divide by $n = 8$: $\bar x = 18.0/8 = 2.25$ kg.

**Step:** Check: the smallest weight is $1.5$ and the largest is $3.0$, and $2.25$ is the exact midpoint of these. The mean must lie between them, so the answer is plausible.

---

:: id=sample-mean-unbiased-08 kp=sample-mean-unbiased d=1 section=sample-mean-unbiased-sec2
? A random sample of size $n = 40$ is drawn from a population with mean $\mu = 25$ and variance $\sigma^2 = 16$. Find $E[\overline{X}]$.

**Answer:** 25

**Solution:**
**Step:** The sample mean is an unbiased estimator of the population mean, which means that $E[\overline{X}] = \mu$. Unbiasedness holds for every sample size and every variance.

**Step:** The population mean is $\mu = 25$, so $E[\overline{X}] = 25$.

**Step:** The values $n = 40$ and $\sigma^2 = 16$ are not needed here. They matter for how spread out $\overline{X}$ is, not for where it is centred.

---

:: id=sample-mean-unbiased-09 kp=sample-mean-unbiased d=1 section=sample-mean-unbiased-sec2
? A random sample of size $n = 64$ is drawn from a population with mean $\mu = 8.5$ and variance $\sigma^2 = 2$. Find $E[\overline{X}]$.

**Answer:** 8.5

**Solution:**
**Step:** Recall that $\overline{X} = \frac{1}{n}\sum X_i$ is an unbiased estimator of $\mu$, so $E[\overline{X}] = \frac{1}{n}\cdot n\mu = \mu$.

**Step:** Here $\mu = 8.5$, so $E[\overline{X}] = 8.5$.

**Step:** The sample size $64$ cancels out in the calculation $\frac{1}{64} \cdot 64\mu$, which is why $n$ never appears in the answer.

---

:: id=sample-mean-unbiased-10 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec2
? A population of tiles has lengths $10$ cm and $15$ cm in the ratio $3:2$. A random sample of $2$ tiles is drawn. Find $E[\overline{X}]$.

**Answer:** 12

**Solution:**
**Step:** The sample mean is unbiased, so $E[\overline{X}] = \mu$. We therefore need the mean of the population, and the sample size $2$ will not be used.

**Step:** A ratio of $3:2$ means that in every $5$ tiles, $3$ are $10$ cm and $2$ are $15$ cm.

**Step:** Average this group of five:
$$\mu = \frac{3(10) + 2(15)}{5} = \frac{60}{5} = 12.$$

**Step:** So $E[\overline{X}] = 12$ cm.

---

:: id=sample-mean-unbiased-11 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec2
? A population of rods has lengths $6$ cm and $11$ cm in the ratio $1:4$. A random sample of $3$ rods is drawn. Find $E[\overline{X}]$.

**Answer:** 10

**Solution:**
**Step:** For a random sample, $E[\overline{X}] = \mu$, so the task is to find the population mean from the ratio.

**Step:** A ratio of $1:4$ means that in every $5$ rods, $1$ is $6$ cm and $4$ are $11$ cm.

**Step:** Average the five:
$$\mu = \frac{1(6) + 4(11)}{5} = \frac{50}{5} = 10.$$

**Step:** So $E[\overline{X}] = 10$ cm. The mean is much nearer $11$ than $6$ because four out of five rods are $11$ cm long.

---

:: id=sample-mean-unbiased-12 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec2
? A researcher samples $n = 50$ values from a population with mean $\mu$, then repeats the study with a larger sample of $n = 100$. What happens to $E[\overline{X}]$?

1. It stays equal to $\mu$
2. It doubles to $2\mu$
3. It halves to $\mu/2$
4. It becomes $\mu/\sqrt{2}$
5. It becomes exactly the number observed in the new sample

**Correct:** 1

**Solution:**
**Step:** Recall that $E[\overline{X}] = \frac{1}{n}\big(E[X_1] + \dots + E[X_n]\big) = \frac{1}{n}\cdot n\mu = \mu$. The $n$ in the front cancels the $n$ copies of $\mu$ inside.

**Step:** Because the $n$ cancels, the result is $\mu$ for $n = 50$ and for $n = 100$. The expected value of the sample mean does not move.

**Step:** The doubling and halving options confuse the average with the sum: $E[\sum X_i] = n\mu$ does grow with $n$, but the mean divides by $n$. The $\mu/\sqrt{2}$ option borrows the $\sqrt{n}$ that shows up in the standard error, which is a different quantity. The last option confuses the estimator $\overline{X}$ with one realised value.

**Step:** The correct choice is the first.

---

:: id=sample-mean-unbiased-13 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec2
? A population has the values $2$, $5$ and $8$ in the ratio $1:2:1$. A random sample of $4$ items is drawn. Find $E[\overline{X}]$.

**Answer:** 5

**Solution:**
**Step:** The sample mean is unbiased, so $E[\overline{X}] = \mu$, and we only need the population mean.

**Step:** A ratio of $1:2:1$ means that in every $1 + 2 + 1 = 4$ items, one is $2$, two are $5$ and one is $8$.

**Step:** Average the group of four:
$$\mu = \frac{1(2) + 2(5) + 1(8)}{4} = \frac{20}{4} = 5.$$

**Step:** So $E[\overline{X}] = 5$. The sample size $4$ coincides with the size of the group, but it plays no role. We would get the same answer for any sample size.

---

:: id=sample-mean-unbiased-14 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec2
? A population has the probability mass function below. A random sample of size $n = 5$ is drawn. Find $E[\overline{X}]$.

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline P(X = x) & 0.2 & 0.5 & 0.3 \end{array}$$

**Answer:** 2.1

**Solution:**
**Step:** The sample mean is unbiased, so $E[\overline{X}] = \mu = E[X]$, and the population mean of a discrete distribution is $E[X] = \sum x \, P(X = x)$.

**Step:** Multiply each value by its probability: $1(0.2) = 0.2$, $2(0.5) = 1.0$ and $3(0.3) = 0.9$.

**Step:** Add them: $\mu = 0.2 + 1.0 + 0.9 = 2.1$.

**Step:** So $E[\overline{X}] = 2.1$. The sample size $5$ does not change it.

---

:: id=sample-mean-unbiased-15 kp=sample-mean-unbiased d=4 section=sample-mean-unbiased-sec2
? A population has the probability mass function below. A random sample of size $n = 25$ is drawn. Find $E[\overline{X}]$.

$$\begin{array}{c|cccc} x & 0 & 1 & 2 & 5 \\ \hline P(X = x) & 0.1 & 0.4 & 0.3 & 0.2 \end{array}$$

**Answer:** 2

**Solution:**
**Step:** For a random sample, $E[\overline{X}] = \mu = E[X]$, with $E[X] = \sum x\,P(X = x)$ for a discrete population. First check the probabilities: $0.1 + 0.4 + 0.3 + 0.2 = 1$, so the table is a valid distribution.

**Step:** Multiply each value by its probability: $0(0.1) = 0$, $1(0.4) = 0.4$, $2(0.3) = 0.6$ and $5(0.2) = 1.0$.

**Step:** Add them: $\mu = 0 + 0.4 + 0.6 + 1.0 = 2.0$.

**Step:** So $E[\overline{X}] = 2$. The large value $5$ pulls the mean above the most likely value $1$, but only a little, since it has probability $0.2$.

---

:: id=sample-mean-unbiased-16 kp=sample-mean-unbiased d=4 section=sample-mean-unbiased-sec2
? A population of cables has lengths $12$ m and $20$ m in the ratio $7:3$. A random sample of $10$ cables is drawn. Find $E[\overline{X}]$.

**Answer:** 14.4

**Solution:**
**Step:** The sample mean is unbiased, so $E[\overline{X}] = \mu$. We find $\mu$ from the ratio and ignore the sample size $10$.

**Step:** A ratio of $7:3$ means that in every $10$ cables, $7$ are $12$ m long and $3$ are $20$ m long. (The total is $7 + 3 = 10$, which only happens to equal the sample size.)

**Step:** Average the group:
$$\mu = \frac{7(12) + 3(20)}{10} = \frac{84 + 60}{10} = 14.4.$$

**Step:** So $E[\overline{X}] = 14.4$ m. Check: the answer lies between $12$ and $20$ and is closer to $12$, because most cables are $12$ m long.

---

:: id=sample-mean-unbiased-17 kp=sample-mean-unbiased d=5 section=sample-mean-unbiased-sec2
? A warehouse holds pallets from two suppliers in the ratio $3:2$. Supplier A's pallets all weigh $400$ kg and supplier B's all weigh $550$ kg. A random sample of $12$ pallets is drawn from the warehouse. Find $E[\overline{X}]$.

**Answer:** 460

**Solution:**
**Step:** The sample mean is an unbiased estimator of the population mean, so $E[\overline{X}] = \mu$, the average weight of a pallet in the warehouse. The sample size $12$ will not be needed.

**Step:** The ratio $3:2$ is about how many pallets come from each supplier. So in every $5$ pallets, $3$ weigh $400$ kg and $2$ weigh $550$ kg.

**Step:** Average the group of five:
$$\mu = \frac{3(400) + 2(550)}{5} = \frac{1200 + 1100}{5} = \frac{2300}{5} = 460.$$

**Step:** So $E[\overline{X}] = 460$ kg. Averaging the two suppliers' weights without the ratio, $(400 + 550)/2 = 475$, is the common slip.

**Step:** Check: $460$ is between $400$ and $550$, and nearer $400$, since supplier A supplies more of the pallets.

---

:: id=sample-mean-unbiased-18 kp=sample-mean-unbiased d=5 section=sample-mean-unbiased-sec2
? A population has the probability mass function $P(X = x) = kx$ for $x = 1, 2, 3$, where $k$ is a constant. A random sample of size $n = 10$ is drawn. Find $E[\overline{X}]$ as an exact fraction.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** The sample mean is unbiased, so $E[\overline{X}] = \mu = E[X] = \sum x\,P(X = x)$. We first need $k$, because the probabilities must add to $1$.

**Step:** The probabilities are $k$, $2k$ and $3k$. Setting their sum equal to $1$ gives $6k = 1$, so $k = \frac{1}{6}$ and the probabilities are $\frac16$, $\frac26$ and $\frac36$.

**Step:** Now the mean:
$$\mu = 1\cdot\frac{1}{6} + 2\cdot\frac{2}{6} + 3\cdot\frac{3}{6} = \frac{1 + 4 + 9}{6} = \frac{14}{6}.$$

**Step:** Simplify: $\mu = \frac{7}{3}$, so $E[\overline{X}] = \frac{7}{3}$.

**Step:** Check: $\frac73 \approx 2.33$ lies between $1$ and $3$, and above $2$ because the larger values are more likely.

---

:: id=sample-mean-unbiased-19 kp=sample-mean-unbiased d=2 section=sample-mean-unbiased-sec3
? Which sentence best describes what it means for $\overline{X}$ to be an unbiased estimator of $\mu$?

1. Over all possible samples of size $n$, the sample means average out to exactly $\mu$
2. Every single sample mean is exactly equal to $\mu$
3. A sample mean is never further from $\mu$ than one standard deviation
4. The sample mean gets closer to $\mu$ as $n$ grows because $E[\overline{X}]$ changes with $n$
5. The sample mean equals the median of the population

**Correct:** 1

**Solution:**
**Step:** Unbiased means $E[\overline{X}] = \mu$. An expected value is an average taken over *all possible samples*, so the statement is about the long-run average of the estimator, not about any one sample.

**Step:** The first sentence says exactly that. Some samples give a mean above $\mu$ and some below, and they balance out.

**Step:** The second sentence claims that every sample is exact, which is false. A single sample mean usually misses $\mu$. The third sentence is a claim about the spread of $\overline{X}$, not about bias. The fourth is false because $E[\overline{X}]$ equals $\mu$ for every $n$. The spread shrinks with $n$, but the centre does not move. The fifth confuses two different centres, and in a skewed population the mean and median differ.

**Step:** The correct choice is the first.

---

:: id=sample-mean-unbiased-20 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec3
? A population has three equally likely values $0,\ 3,\ 6$. Samples of size $n = 2$ are drawn with replacement, so there are $9$ equally likely ordered samples. Find the average of the $9$ sample means.

**Answer:** 3

**Solution:**
**Step:** The average of all possible sample means is $E[\overline{X}]$, and the sample mean is unbiased, so this average equals $\mu$. We can verify it by listing the samples.

**Step:** The population mean is $\mu = (0 + 3 + 6)/3 = 3$.

**Step:** The nine sample means (first value, second value) are
$$0,\ 1.5,\ 3,\ 1.5,\ 3,\ 4.5,\ 3,\ 4.5,\ 6.$$

**Step:** Their sum is $27$, so the average is $27/9 = 3$.

**Step:** The average of the sample means is $3 = \mu$, as unbiasedness predicts.

---

:: id=sample-mean-unbiased-21 kp=sample-mean-unbiased d=3 section=sample-mean-unbiased-sec3
? A random sample of size $n$ is drawn from a population with mean $\mu$ and variance $\sigma^2$. Which statements are true?

I. $E[\overline{X}] = \mu$ for every sample size $n$.

II. Two populations with the same $\mu$ but different $\sigma^2$ give the same $E[\overline{X}]$ at the same $n$.

III. The sample mean from one sample is always equal to $E[\overline{X}]$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The key fact is $E[\overline{X}] = \frac{1}{n}\sum E[X_i] = \frac{1}{n}\cdot n\mu = \mu$. Check each statement against it.

**Step:** Statement I is true. The $n$ cancels in the calculation, so the result is $\mu$ for every $n$.

**Step:** Statement II is true. The variance $\sigma^2$ never entered the calculation, so two populations with the same mean have the same $E[\overline{X}]$. Only the *spread* of $\overline{X}$ would differ.

**Step:** Statement III is false. $E[\overline{X}]$ is an average over all possible samples, while one sample mean is a single random outcome and usually misses $\mu$.

**Step:** I and II are true, so the answer is **I and II only**.

---

:: id=sample-mean-unbiased-22 kp=sample-mean-unbiased d=4 section=sample-mean-unbiased-sec3
? A population has four equally likely values $2,\ 4,\ 6,\ 8$. Samples of size $2$ are drawn *without* replacement, so there are $6$ equally likely samples. Find the average of the $6$ sample means.

**Answer:** 5

**Solution:**
**Step:** The average of all possible sample means is $E[\overline{X}]$, which equals $\mu$ for an unbiased estimator. We list the samples to see it happen.

**Step:** The six samples are $\{2,4\}$, $\{2,6\}$, $\{2,8\}$, $\{4,6\}$, $\{4,8\}$ and $\{6,8\}$. Without replacement, a value cannot be paired with itself, and the order does not matter.

**Step:** Their sample means are $3,\ 4,\ 5,\ 5,\ 6,\ 7$, which add to $30$.

**Step:** The average is $30/6 = 5$.

**Step:** Check: the population mean is $\mu = (2 + 4 + 6 + 8)/4 = 5$, so the average of the sample means equals $\mu$.
