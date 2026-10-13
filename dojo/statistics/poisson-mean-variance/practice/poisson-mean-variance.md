:: id=poisson-mean-variance-01 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec1
? Let $X \sim \text{Po}(6)$. Find $E[X]$.

**Answer:** 6

**Solution:**
**Step:** Recall that for a Poisson variable $X \sim \text{Po}(\lambda)$ the mean equals the rate parameter: $E[X] = \lambda$. This makes sense, because $\lambda$ is defined as the average count per interval.
**Step:** Read the parameter from the notation: $X \sim \text{Po}(6)$ means $\lambda = 6$.
**Step:** Substitute into the rule, $E[X] = \lambda$, to get $E[X] = 6$ events per interval on average.

---

:: id=poisson-mean-variance-02 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec1
? Let $X \sim \text{Po}(12.5)$. Find $E[X]$.

**Answer:** 12.5

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the mean is $E[X] = \lambda$, since $\lambda$ is the average count per interval.
**Step:** The parameter does not have to be a whole number even though the count is: here $\lambda = 12.5$.
**Step:** So $E[X] = \lambda = 12.5$ events per interval on average.

---

:: id=poisson-mean-variance-03 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec1
? Let $X \sim \text{Po}(0.8)$. Find $E[X]$.

**Answer:** 0.8

**Solution:**
**Step:** Recall that a Poisson variable $X \sim \text{Po}(\lambda)$ has mean $E[X] = \lambda$.
**Step:** The notation gives $\lambda = 0.8$.
**Step:** So $E[X] = 0.8$. An average below $1$ is fine: it means most intervals have no events at all.

---

:: id=poisson-mean-variance-04 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(7)$. Find $\text{Var}[X]$.

**Answer:** 7

**Solution:**
**Step:** Recall the special property of the Poisson distribution: the variance equals the mean, and both equal the rate parameter. For $X \sim \text{Po}(\lambda)$,
$$E[X] = \text{Var}[X] = \lambda.$$
**Step:** Read the parameter from the notation: $X \sim \text{Po}(7)$ means $\lambda = 7$.
**Step:** The variance equals $\lambda$, so $\text{Var}[X] = 7$. The standard deviation would be $\sqrt{7}$, but only the variance was asked for.

---

:: id=poisson-mean-variance-05 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(2.5)$. Find $\text{Var}[X]$.

**Answer:** 2.5

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ both the mean and the variance equal $\lambda$: $E[X] = \text{Var}[X] = \lambda$.
**Step:** Read the parameter from the notation: $X \sim \text{Po}(2.5)$ means $\lambda = 2.5$.
**Step:** So $\text{Var}[X] = \lambda = 2.5$, with no further calculation needed.

---

:: id=poisson-mean-variance-06 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(11)$. Find $\text{Var}[X]$.

**Answer:** 11

**Solution:**
**Step:** Recall that a Poisson variable has $E[X] = \text{Var}[X] = \lambda$. One parameter controls both the centre and the spread.
**Step:** The notation $X \sim \text{Po}(11)$ gives the rate $\lambda = 11$.
**Step:** So $\text{Var}[X] = \lambda = 11$. The variance of a Poisson count is never a different number from its mean.

---

:: id=poisson-mean-variance-07 kp=poisson-mean-variance d=1 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(16)$. Find $\text{SD}[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall that $\text{Var}[X] = \lambda$ for a Poisson variable, and that the standard deviation is the square root of the variance: $\text{SD}[X] = \sqrt{\text{Var}[X]} = \sqrt{\lambda}$.
**Step:** Here $\lambda = 16$, so $\text{Var}[X] = 16$.
**Step:** $\text{SD}[X] = \sqrt{16} = 4$.

---

:: id=poisson-mean-variance-08 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(2.25)$. Find $\text{SD}[X]$.

**Answer:** 1.5

**Solution:**
**Step:** Recall that for a Poisson variable $\text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\text{Var}[X]} = \sqrt{\lambda}$.
**Step:** Here $\lambda = 2.25$, so $\text{Var}[X] = 2.25$.
**Step:** $\text{SD}[X] = \sqrt{2.25} = 1.5$, because $1.5^2 = 2.25$.
**Step:** The standard deviation is $\sqrt{\lambda}$, not $\lambda$. Answering $2.25$ would be the variance.

---

:: id=poisson-mean-variance-09 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}\!\left(\dfrac{81}{25}\right)$. Find $\text{SD}[X]$. Give an exact fraction.

**Answer:** \frac{9}{5}

**Solution:**
**Step:** Recall $\text{Var}[X] = \lambda$ for $X \sim \text{Po}(\lambda)$, and $\text{SD}[X] = \sqrt{\text{Var}[X]}$.
**Step:** Here $\lambda = \dfrac{81}{25}$, so $\text{Var}[X] = \dfrac{81}{25}$.
**Step:** Both the numerator and the denominator are perfect squares, so $\text{SD}[X] = \sqrt{\dfrac{81}{25}} = \dfrac{\sqrt{81}}{\sqrt{25}} = \dfrac{9}{5}$.

---

:: id=poisson-mean-variance-10 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}\!\left(\dfrac{121}{4}\right)$. Find $\text{SD}[X]$. Give an exact fraction.

**Answer:** \frac{11}{2}

**Solution:**
**Step:** Recall that for a Poisson variable $\text{Var}[X] = \lambda$, so $\text{SD}[X] = \sqrt{\lambda}$.
**Step:** Here $\lambda = \dfrac{121}{4}$, which is a ratio of two perfect squares.
**Step:** $\text{SD}[X] = \sqrt{\dfrac{121}{4}} = \dfrac{11}{2}$.

---

:: id=poisson-mean-variance-11 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(10)$. Find $\text{SD}[X]$, to $4$ decimal places.

**Answer:** 3.1623
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the variance is $\lambda$, so the standard deviation is $\sqrt{\lambda}$.
**Step:** Here $\lambda = 10$, so $\text{Var}[X] = 10$.
**Step:** $\text{SD}[X] = \sqrt{10} \approx 3.1623$.
**Step:** Check: $3^2 = 9$ and $4^2 = 16$, so $\sqrt{10}$ lies between $3$ and $4$, and a bit above $3$.

---

:: id=poisson-mean-variance-12 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}\!\left(\dfrac{5}{9}\right)$. Find $\text{SD}[X]$, to $4$ decimal places.

**Answer:** 0.7454
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $\text{Var}[X] = \lambda$ for a Poisson variable, and $\text{SD}[X] = \sqrt{\lambda}$.
**Step:** Here $\lambda = \dfrac{5}{9}$, so $\text{SD}[X] = \sqrt{\dfrac{5}{9}} = \dfrac{\sqrt{5}}{3}$.
**Step:** $\sqrt{5} \approx 2.2361$, so $\text{SD}[X] \approx \dfrac{2.2361}{3} \approx 0.7454$.

---

:: id=poisson-mean-variance-13 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec1
? The number of tourists arriving at a viewpoint each day is modelled as $\text{Po}(35)$. On average, how many tourists arrive each day?

**Answer:** 35

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the mean is $E[X] = \lambda$.
**Step:** The daily count is $\text{Po}(35)$, so the parameter is $\lambda = 35$.
**Step:** Substitute into the rule: $E[X] = \lambda = 35$, so on average $35$ tourists arrive each day.

---

:: id=poisson-mean-variance-14 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec1
? A plumber receives job requests as a Poisson count with $\lambda = 14$ per week. On average, how many requests does the plumber receive in a year of $52$ weeks?

**Answer:** 728

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the mean is $E[X] = \lambda$. So the average per week is $14$.
**Step:** Averages add over intervals, so the average over $52$ weeks is $52$ times the weekly average.
**Step:** $52 \times 14 = 728$ requests per year on average.

---

:: id=poisson-mean-variance-15 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec1
? A call centre receives calls as a Poisson count with $\lambda = 3.5$ per hour. On average, how many calls arrive during an $8$-hour shift?

**Answer:** 28

**Solution:**
**Step:** Recall that for a Poisson count $E[X] = \lambda$, so the average per hour is $3.5$.
**Step:** The average over several hours is the number of hours times the hourly average, since the rate is constant.
**Step:** $8 \times 3.5 = 28$ calls per shift.

---

:: id=poisson-mean-variance-16 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec1
? A cable has flaws that occur as a Poisson count with $\lambda = 0.4$ per metre. On average, how many flaws are there along a $250$ m reel?

**Answer:** 100

**Solution:**
**Step:** Recall that for a Poisson count the mean is $\lambda$, so the average per metre is $0.4$.
**Step:** The rate is constant, so the average over $250$ m is $250$ times the average per metre.
**Step:** $250 \times 0.4 = 100$ flaws on average.

---

:: id=poisson-mean-variance-17 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec2
? The number of patients arriving at a clinic per hour is modelled as $\text{Po}(13)$. What is the variance of the number of patients arriving in one hour?

**Answer:** 13

**Solution:**
**Step:** Recall the property of the Poisson distribution: the variance equals the mean, $\text{Var}[X] = E[X] = \lambda$.
**Step:** The hourly count is $\text{Po}(13)$, so $\lambda = 13$.
**Step:** $\text{Var}[X] = 13$. Note that this is the variance, which has no square root. The standard deviation would be $\sqrt{13}$.
**Step:** The unit of the variance is "patients squared", so it is not directly an average count, but numerically it matches the average.

---

:: id=poisson-mean-variance-18 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec2
? The number of breakdowns per shift is modelled as $\text{Po}(9)$. What is the standard deviation of the number of breakdowns in one shift?

**Answer:** 3

**Solution:**
**Step:** Recall that for a Poisson variable $\text{Var}[X] = \lambda$, and the standard deviation is the square root of the variance: $\text{SD}[X] = \sqrt{\lambda}$.
**Step:** The count per shift is $\text{Po}(9)$, so $\lambda = 9$ and $\text{Var}[X] = 9$.
**Step:** $\text{SD}[X] = \sqrt{9} = 3$ breakdowns.
**Step:** Check: with a mean of $9$ and a standard deviation of $3$, typical counts fall roughly between $6$ and $12$.

---

:: id=poisson-mean-variance-19 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec1
? Calls arrive at a switchboard as a Poisson count with $\lambda = 3$ per hour. What is the variance of the number of calls in $24$ hours?

**Answer:** 72

**Solution:**
**Step:** Recall that a Poisson count over an interval has $\text{Var}[X] = \lambda$, where $\lambda$ is the average count **in that interval**. Over a longer interval of constant rate, $\lambda$ grows in proportion to the length.
**Step:** The hourly rate is $3$, and $24$ hours is $24$ times as long, so the average count over $24$ hours is $\lambda = 3 \times 24 = 72$. The count is $\text{Po}(72)$.
**Step:** The variance equals the parameter of that count, so $\text{Var}[X] = \lambda = 72$.
**Step:** Check: the hourly variance is $3$, and the count over $24$ hours is $24$ times as long, so the variance grows by the same factor: $24 \times 3 = 72$.

---

:: id=poisson-mean-variance-20 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec1
? Defects on a roll of fabric occur as a Poisson count with $\lambda = 2.25$ per roll. What is the standard deviation of the number of defects on $4$ rolls?

**Answer:** 3

**Solution:**
**Step:** Recall that for a Poisson count $\text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$, where $\lambda$ is the average count over the whole stretch we look at.
**Step:** Four rolls at a constant rate give $\lambda = 4 \times 2.25 = 9$, so the count is $\text{Po}(9)$.
**Step:** $\text{SD}[X] = \sqrt{9} = 3$.
**Step:** The SD is not $4 \times \sqrt{2.25} = 6$: it is the variance that scales with the length of the stretch, and the SD is the square root of the scaled variance.

---

:: id=poisson-mean-variance-21 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec3
? A Poisson count has a standard deviation of $2.5$. What is its mean?

**Answer:** 6.25

**Solution:**
**Step:** Recall that for a Poisson variable $E[X] = \text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$. So the SD determines $\lambda$ once we square it.
**Step:** Set up the equation from the standard deviation: $\sqrt{\lambda} = 2.5$.
**Step:** Square both sides to undo the square root: $\lambda = 2.5^2 = 6.25$.
**Step:** The mean equals $\lambda$, so $E[X] = 6.25$. Check: $\sqrt{6.25} = 2.5$, which matches the given SD.

---

:: id=poisson-mean-variance-22 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec3
? The number of orders a shop gets per day is Poisson with variance $4.2$. On average, how many orders does the shop get in $5$ days?

**Answer:** 21

**Solution:**
**Step:** Recall that for a Poisson variable the variance equals the mean: $\text{Var}[X] = E[X] = \lambda$.
**Step:** The daily variance is $4.2$, so $\lambda = 4.2$, and the average number of orders per day is also $4.2$.
**Step:** Averages add over days at a constant rate, so over $5$ days the average is $5 \times 4.2$.
**Step:** $5 \times 4.2 = 21$ orders on average. Check: over $5$ days the count is $\text{Po}(21)$, and its mean $21$ equals $5$ times the daily mean.

---

:: id=poisson-mean-variance-23 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec3
? The weekly number of breakdowns of a machine is Poisson with variance $3$. Find the probability of exactly $2$ breakdowns next week, to $4$ decimal places.

**Answer:** 0.224
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for a Poisson variable $\text{Var}[X] = \lambda$, and that the PMF is $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. The variance gives the one parameter we need.
**Step:** The variance is $3$, so $\lambda = 3$ and $X \sim \text{Po}(3)$.
**Step:** $P(X = 2) = \dfrac{3^2 e^{-3}}{2!} = 4.5\, e^{-3}$.
**Step:** With $e^{-3} \approx 0.049787$, $P(X = 2) \approx 4.5 \times 0.049787 \approx 0.2240$.

---

:: id=poisson-mean-variance-24 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec3
? A Poisson count has standard deviation $\sqrt{2}$. Find the probability that the count is $0$, to $4$ decimal places.

**Answer:** 0.1353
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\lambda}$ for a Poisson variable, and $P(X = 0) = \dfrac{\lambda^0 e^{-\lambda}}{0!} = e^{-\lambda}$.
**Step:** $\sqrt{\lambda} = \sqrt{2}$ gives $\lambda = 2$.
**Step:** $P(X = 0) = e^{-2} \approx 0.1353$.
**Step:** Check: the mean is $2$, so seeing no events is not rare, and a probability of about $0.14$ makes sense.

---

:: id=poisson-mean-variance-25 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec3
? A Poisson count has variance $1.5$. Find the probability that the count is at least $1$, to $4$ decimal places.

**Answer:** 0.7769
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for a Poisson variable $\text{Var}[X] = \lambda$, and that "at least $1$" is the complement of "none": $P(X \ge 1) = 1 - P(X = 0) = 1 - e^{-\lambda}$.
**Step:** The variance is $1.5$, so $\lambda = 1.5$.
**Step:** $P(X = 0) = e^{-1.5} \approx 0.22313$.
**Step:** $P(X \ge 1) \approx 1 - 0.22313 = 0.77687 \approx 0.7769$.

---

:: id=poisson-mean-variance-26 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec3
? For a Poisson variable $X$ we know $P(X = 0) = e^{-6}$. Find $\text{SD}[X]$, to $4$ decimal places.

**Answer:** 2.4495
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ we have $P(X = 0) = e^{-\lambda}$, and $\text{SD}[X] = \sqrt{\lambda}$. So the probability of zero tells us $\lambda$, and then we take a square root.
**Step:** Comparing $e^{-\lambda}$ with the given $e^{-6}$ gives $\lambda = 6$.
**Step:** The variance equals $\lambda$, so $\text{Var}[X] = 6$.
**Step:** The standard deviation is the square root: $\text{SD}[X] = \sqrt{6} \approx 2.4495$.

---

:: id=poisson-mean-variance-27 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(5)$ and $Y = 3X + 2$. Find $\text{Var}[Y]$.

**Answer:** 45

**Solution:**
**Step:** Recall the rule for a linear function of a random variable: $\text{Var}[aX + b] = a^2\,\text{Var}[X]$. Adding the constant $b$ only shifts the values, so it does not change the spread, while the factor $a$ is squared.
**Step:** For a Poisson variable, $\text{Var}[X] = \lambda = 5$.
**Step:** Here $a = 3$ and $b = 2$, so $\text{Var}[Y] = 3^2 \times 5 = 45$.
**Step:** The "$+2$" plays no role, and the factor is $9$, not $3$.

---

:: id=poisson-mean-variance-28 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec1
? Let $X \sim \text{Po}(4.5)$ and $Y = 2X + 3$. Find $E[Y]$.

**Answer:** 12

**Solution:**
**Step:** Recall the rule for a linear function: $E[aX + b] = a\,E[X] + b$. Both the scaling and the shift act on the mean.
**Step:** For a Poisson variable, $E[X] = \lambda = 4.5$.
**Step:** Here $a = 2$ and $b = 3$, so $E[Y] = 2 \times 4.5 + 3$.
**Step:** $2 \times 4.5 = 9$ and $9 + 3 = 12$, so $E[Y] = 12$. Unlike the variance, the mean is shifted by the constant $3$.

---

:: id=poisson-mean-variance-29 kp=poisson-mean-variance d=5 section=poisson-mean-variance-sec3
? For a Poisson variable $X$ we know $E[X^2] = 20$. Find $E[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall that the variance can be written as $\text{Var}[X] = E[X^2] - (E[X])^2$. For a Poisson variable $\text{Var}[X] = E[X] = \lambda$.
**Step:** Substitute those into the formula: $\lambda = E[X^2] - \lambda^2$, so $E[X^2] = \lambda^2 + \lambda$.
**Step:** The given value turns this into $\lambda^2 + \lambda = 20$, that is $\lambda^2 + \lambda - 20 = 0$.
**Step:** Factor: $(\lambda + 5)(\lambda - 4) = 0$. A rate must be positive, so $\lambda = 4$ and $E[X] = 4$.
**Step:** Check: $4^2 + 4 = 20$, which matches the given value of $E[X^2]$.

---

:: id=poisson-mean-variance-30 kp=poisson-mean-variance d=5 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(3)$. Find $E[X^2]$.

**Answer:** 12

**Solution:**
**Step:** Recall that $\text{Var}[X] = E[X^2] - (E[X])^2$, so $E[X^2] = \text{Var}[X] + (E[X])^2$.
**Step:** For $X \sim \text{Po}(3)$ both the variance and the mean equal $\lambda = 3$.
**Step:** $E[X^2] = 3 + 3^2 = 3 + 9 = 12$.
**Step:** In general $E[X^2] = \lambda + \lambda^2$ for a Poisson variable, which gives $3 + 9 = 12$ again.
**Step:** Check: $E[X^2]$ cannot be smaller than $(E[X])^2 = 9$, because the variance is never negative. $12 \ge 9$, so the answer is consistent.

---

:: id=poisson-mean-variance-31 kp=poisson-mean-variance d=2 section=poisson-mean-variance-sec2
? Let $X \sim \text{Po}(5)$. Which statements are true?

I. $E[X] = 5$.

II. $\text{Var}[X] = 25$.

III. $\text{SD}[X] = \sqrt{5}$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ we have $E[X] = \lambda$, $\text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$. Here $\lambda = 5$.
**Step:** Statement I: $E[X] = \lambda = 5$. True.
**Step:** Statement II: $\text{Var}[X] = \lambda = 5$, not $25$. The value $25$ would be $\lambda^2$, which is not the variance. False.
**Step:** Statement III: $\text{SD}[X] = \sqrt{\text{Var}[X]} = \sqrt{5}$. True.
**Step:** I and III are true, so the answer is "I and III only".

---

:: id=poisson-mean-variance-32 kp=poisson-mean-variance d=4 section=poisson-mean-variance-sec1
? The number of faults per day is $X \sim \text{Po}(9)$. Which statements are true?

I. The mean and the variance of $X$ are equal.

II. The standard deviation of $X$ is $3$.

III. The standard deviation of the number of faults over $4$ days is $12$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$, $E[X] = \text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$, where $\lambda$ is the average count over the stretch of time considered.
**Step:** Statement I: both equal $\lambda = 9$. True.
**Step:** Statement II: $\text{SD}[X] = \sqrt{9} = 3$. True.
**Step:** Statement III: over $4$ days the count is $\text{Po}(4 \times 9) = \text{Po}(36)$, so its SD is $\sqrt{36} = 6$. The value $12 = 4 \times 3$ wrongly scales the SD instead of the variance. False.
**Step:** I and II are true and III is false, so the answer is "I and II only".

---

:: id=poisson-mean-variance-33 kp=poisson-mean-variance d=3 section=poisson-mean-variance-sec1
? The number of emails per hour is modelled as $\text{Po}(20)$. Find the variance of the number of emails in half an hour.

**Answer:** 10

**Solution:**
**Step:** Recall that the variance of a Poisson count equals its average count over the stretch we consider: $\text{Var}[X] = \lambda$. The rate is constant, so $\lambda$ shrinks and grows in proportion to the length of time.
**Step:** Half an hour is half the unit of time, so $\lambda = 20 \times \tfrac{1}{2} = 10$ and the count over half an hour is $\text{Po}(10)$.
**Step:** The variance equals the parameter of that count, so $\text{Var}[X] = 10$.
**Step:** Check: a shorter interval has fewer events on average and so less spread. $10 < 20$, as expected.
