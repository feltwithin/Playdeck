---
topic: poisson-modeling
title: Modeling With the Poisson Distribution
order: 231
kps:
  - key: poisson-modeling
    title: Recognising Poisson situations and computing their probabilities in context
    prerequisites: [poisson/poisson-pmf, binomial-modeling/binomial-modeling]
    from: [poisson-pmf]
---

# Lesson: full
:: id=poisson-modeling-lesson minutes=35 title="Modeling With the Poisson Distribution"

## When is a count Poisson?
:: role=tutorial kp=poisson-modeling

Before using the formula, check that the story fits. A count follows a Poisson distribution when:

- it counts **events** in a fixed **interval of time or space**,
- the events happen **independently** of one another,
- they happen at a **constant average rate**, and
- there is no fixed number of chances: the count could in principle be any whole number from $0$ up.

Compare this with the binomial. A binomial count is the number of successes in a **fixed number** $n$ of trials, so it can never exceed $n$. The number of heads in $20$ tosses is binomial. The number of cars passing a toll booth in an hour is Poisson, because there is no "$n$" of cars that could have passed.

Measurements such as a height, a temperature or a total weight are not counts of events at all, so they are not Poisson.

---

## Example: which counts are Poisson?
:: role=example kp=poisson-modeling id=poisson-modeling-sec1

Which of these counts could be modelled by a Poisson distribution?

I. The number of cracks along a $100$ m stretch of pipeline.

II. The number of heads in $20$ tosses of a fair coin.

III. The number of cars that pass a toll booth in an hour.

**Step 1: recall the conditions.** A Poisson count is a number of independent events in a fixed interval of time or space, at a constant average rate, with no fixed maximum.

**Step 2: test I.** Cracks are events, the interval is a length of pipe, and we can reasonably treat cracks as independent with a steady average per metre. No fixed maximum exists. So I fits.

**Step 3: test II.** There is a fixed number of trials, $n = 20$, and the count cannot exceed $20$. That is a binomial count, not Poisson. So II does not fit.

**Step 4: test III.** Cars are events, the interval is an hour, and cars arrive independently at roughly a constant average rate. So III fits.

**Step 5: combine.** Statements I and III fit, so the answer is "I and III only".

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-2
? Which of these counts could be modelled by a Poisson distribution?

I. The number of meteors seen in an hour on a clear night.

II. The height of a randomly chosen tree.

III. The number of scratches on a one-square-metre steel sheet.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** A Poisson count is a number of independent events in a fixed interval of time or space, at a constant average rate. Statement I is events (meteors) in an interval of time, so it fits.
**Step:** Statement II is a measurement, not a count of events, so it does not fit. Statement III is events (scratches) in an interval of space (one square metre), so it fits. The answer is I and III only.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-2b
? Which of these counts could be modelled by a Poisson distribution?

I. The number of earthquakes in a region in one year.

II. The total weight of a delivered shipment.

III. The number of correct answers when a student guesses on a $10$-question quiz.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Recall that a Poisson count has events in a fixed interval, independent, at a constant average rate, and no fixed maximum.
**Step:** Statement I fits: earthquakes are events in an interval of time. Statement II is a weight, not a count, so it does not fit. Statement III has a fixed number of trials ($10$) and a maximum score of $10$, so it is binomial, not Poisson. Only I fits.

---

## Shape and total probability
:: role=tutorial kp=poisson-modeling

Two facts make the Poisson formula a proper PMF. Every value $f(x)$ is positive, because $\lambda^x$, $e^{-\lambda}$ and $x!$ are all positive. And the values add to $1$, because

$$\sum_{x=0}^{\infty} \frac{\lambda^x e^{-\lambda}}{x!} = e^{-\lambda} \sum_{x=0}^{\infty} \frac{\lambda^x}{x!} = e^{-\lambda} \cdot e^{\lambda} = 1.$$

(We use the series $e^{\lambda} = 1 + \lambda + \frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \cdots$, which you will meet in calculus.)

The picture depends on $\lambda$. When $\lambda$ is small the probability piles up near $0$. As $\lambda$ grows the peak moves right, sits near $\lambda$, and flattens and spreads.

![Stem plots of the Poisson PMFs for x = 0 to 16: lambda = 1 (blue) is highest at 0 and 1 and dies out by 5, lambda = 4 (orange) peaks at 3 and 4, lambda = 9 (green) is low and spread out with its peak near 8 and 9](https://posh-nightingale-269.convex.site/dojo/figures/778afb9aacdbbc0c.svg)

---

## Example: a probability from a story
:: role=example kp=poisson-modeling id=poisson-modeling-sec2

A bakery finds on average $5$ cracked loaves per batch, and cracks occur independently at a steady rate. What is the probability that the next batch has exactly $3$ cracked loaves? Give $4$ decimal places.

**Step 1: model the count.** The cracked loaves are independent events counted over a fixed interval (one batch) at a constant average rate. So the count $X$ is Poisson, and the mean count per batch is the rate: $X \sim \text{Po}(5)$.

**Step 2: recall the PMF.**

$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!}.$$

**Step 3: substitute $\lambda = 5$ and $x = 3$.**

$$P(X = 3) = \frac{5^3 e^{-5}}{3!} = \frac{125}{6}\, e^{-5}.$$

**Step 4: evaluate.** $\dfrac{125}{6} \approx 20.833$ and $e^{-5} \approx 0.0067379$, so $P(X = 3) \approx 0.1404$.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-3
? A router drops on average $2$ packets per minute, independently and at a steady rate. What is the probability that exactly $4$ packets are dropped in the next minute? Give $4$ decimal places.

**Answer:** 0.0902
**Tolerance:** 0.00005

**Solution:**
**Step:** Dropped packets are independent events counted over one minute at a constant average rate, so the count is Poisson with $\lambda = 2$. Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** With $x = 4$: $P(X = 4) = \dfrac{2^4 e^{-2}}{4!} = \dfrac{16}{24}\, e^{-2} \approx 0.6667 \times 0.135335 \approx 0.0902$.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-3b
? A lab sees on average $8$ equipment faults per month, occurring independently at a steady rate. What is the probability of exactly $6$ faults next month? Give $4$ decimal places.

**Answer:** 0.1221
**Tolerance:** 0.00005

**Solution:**
**Step:** Faults are independent events counted over one month at a constant average rate, so the count is Poisson with $\lambda = 8$. Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** With $x = 6$: $P(X = 6) = \dfrac{8^6 e^{-8}}{6!} = \dfrac{262144}{720}\, e^{-8} \approx 364.09 \times 0.00033546 \approx 0.1221$.

---

## Example: a range from a story
:: role=example kp=poisson-modeling id=poisson-modeling-sec3

A semiconductor wafer has on average $2.5$ scratches, appearing independently at a steady rate. What is the probability that a wafer has at most $2$ scratches? Give $4$ decimal places.

**Step 1: model and restate.** The scratch count is $X \sim \text{Po}(2.5)$, with $f(x) = \dfrac{2.5^x e^{-2.5}}{x!}$. Probabilities of separate values add.

**Step 2: list the values.** "At most $2$" means $X \le 2$, and the count cannot be negative, so $X \in \{0, 1, 2\}$.

**Step 3: compute each term.** With $e^{-2.5} \approx 0.082085$:

$$f(0) = e^{-2.5} \approx 0.08208, \quad f(1) = 2.5\, e^{-2.5} \approx 0.20521, \quad f(2) = \frac{2.5^2}{2}\, e^{-2.5} \approx 0.25652.$$

**Step 4: add them.**

$$P(X \le 2) \approx 0.08208 + 0.20521 + 0.25652 = 0.54381 \approx 0.5438.$$

**Step 5: check.** The mean count is $2.5$, so about half of the probability should lie at $2$ or below. $0.54$ fits.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-4
? On average a sheet of film has $3$ blemishes, independent and at a steady rate. What is the probability that a sheet has fewer than $3$ blemishes? Give $4$ decimal places.

**Answer:** 0.4232
**Tolerance:** 0.00005

**Solution:**
**Step:** The blemish count is $X \sim \text{Po}(3)$, with $f(x) = \dfrac{3^x e^{-3}}{x!}$. "Fewer than $3$" is a strict inequality, so $X \in \{0, 1, 2\}$ and the three values add.
**Step:** $f(0) \approx 0.04979$, $f(1) = 3 e^{-3} \approx 0.14936$ and $f(2) = 4.5\, e^{-3} \approx 0.22404$. Their sum is $0.42319 \approx 0.4232$.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-4b
? A call centre receives on average $4$ complaints per hour, independently and at a steady rate. What is the probability of no more than $3$ complaints in the next hour? Give $4$ decimal places.

**Answer:** 0.4335
**Tolerance:** 0.00005

**Solution:**
**Step:** The complaint count is $X \sim \text{Po}(4)$, with $f(x) = \dfrac{4^x e^{-4}}{x!}$. "No more than $3$" is $X \le 3$, so $X \in \{0, 1, 2, 3\}$ and the four values add.
**Step:** $f(0) \approx 0.01832$, $f(1) \approx 0.07326$, $f(2) \approx 0.14653$ and $f(3) \approx 0.19537$. Their sum is $0.43347 \approx 0.4335$.

---

## Example: at least some number
:: role=example kp=poisson-modeling id=poisson-modeling-sec4

A plant has on average $6$ machine faults per week, independent and at a steady rate. What is the probability of at least $3$ faults next week? Give $4$ decimal places.

**Step 1: model and restate.** The count is $X \sim \text{Po}(6)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$. We want $P(X \ge 3)$, which has no upper end.

**Step 2: use the complement.** Since $P(X \ge 3) = 1 - P(X \le 2)$, we only need $f(0), f(1), f(2)$.

**Step 3: compute those terms.**

$$f(0) \approx 0.00248, \quad f(1) \approx 0.01487, \quad f(2) \approx 0.04462.$$

Their sum is $P(X \le 2) \approx 0.06197$.

**Step 4: subtract from $1$.** $P(X \ge 3) \approx 1 - 0.06197 = 0.93803 \approx 0.9380$.

**Step 5: check.** The average is $6$, far above $3$, so a probability close to $1$ makes sense.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-6
? Let $X \sim \text{Po}(4)$. Find $P(X > 2)$, to $4$ decimal places.

**Answer:** 0.7619
**Tolerance:** 0.00005

**Solution:**
**Step:** $X > 2$ has no upper end, so use the complement: $P(X > 2) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$ with $f(x) = \dfrac{4^x e^{-4}}{x!}$.
**Step:** $f(0) \approx 0.01832$, $f(1) \approx 0.07326$ and $f(2) \approx 0.14653$, which add to $0.23811$. So $P(X > 2) \approx 1 - 0.23811 = 0.76189 \approx 0.7619$.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-6b
? A line has on average $5$ stoppages per day, independent and at a steady rate. What is the probability of at least $2$ stoppages tomorrow? Give $4$ decimal places.

**Answer:** 0.9596
**Tolerance:** 0.00005

**Solution:**
**Step:** The count is $X \sim \text{Po}(5)$. "At least $2$" has no upper end, so $P(X \ge 2) = 1 - P(X \le 1) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = e^{-5} \approx 0.00674$ and $f(1) = 5 e^{-5} \approx 0.03369$, which add to $0.04043$. So $P(X \ge 2) \approx 1 - 0.04043 = 0.95957 \approx 0.9596$.

---

## Matching the rate to the interval
:: role=tutorial kp=poisson-modeling

The rate $\lambda$ is the average count **in the interval you are asking about**. If the rate is given for a different length of time or space, scale it first. When events occur at a constant rate, doubling the interval doubles the average count:

$$\lambda_{\text{interval}} = (\text{rate per unit}) \times (\text{length of interval}).$$

For $9$ calls an hour, the number of calls in $10$ minutes has $\lambda = 9 \times \frac{10}{60} = 1.5$. The unit must match: hours with hours, minutes with minutes.

---

## Example: asking about a different interval
:: role=example kp=poisson-modeling id=poisson-modeling-sec5

A sensor logs on average $9$ glitches per hour, independently at a steady rate. What is the probability of exactly $2$ glitches in the next $10$ minutes? Give $4$ decimal places.

**Step 1: match the interval.** The rate is per hour but the question is about $10$ minutes, which is $\frac{1}{6}$ of an hour. So the average count in the window is

$$\lambda = 9 \times \frac{10}{60} = 1.5,$$

and $X \sim \text{Po}(1.5)$.

**Step 2: recall the PMF.** $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, and we want $x = 2$.

**Step 3: substitute.** $P(X = 2) = \dfrac{1.5^2 e^{-1.5}}{2!} = \dfrac{2.25}{2}\, e^{-1.5} = 1.125\, e^{-1.5}$.

**Step 4: evaluate.** With $e^{-1.5} \approx 0.22313$ we get $P(X = 2) \approx 0.2510$.

**Step 5: warn.** Using $\lambda = 9$ would answer a question about a whole hour, not $10$ minutes.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-7
? A server crashes on average $12$ times per hour, independently at a steady rate. Find the probability of exactly $1$ crash in the next $15$ minutes, to $4$ decimal places.

**Answer:** 0.1494
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale the rate to the interval: $15$ minutes is $\frac{1}{4}$ of an hour, so $\lambda = 12 \times \frac{15}{60} = 3$ and $X \sim \text{Po}(3)$.
**Step:** Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. With $x = 1$: $P(X = 1) = 3\, e^{-3} \approx 3 \times 0.049787 \approx 0.1494$.

---

:: role=check kp=poisson-modeling id=poisson-pmf-lesson-check-7b
? A cable has on average $0.8$ faults per kilometre, independently at a steady rate. Find the probability of exactly $2$ faults along $5$ km, to $4$ decimal places.

**Answer:** 0.1465
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale the rate to the interval: $5$ km at $0.8$ per km gives $\lambda = 0.8 \times 5 = 4$, so $X \sim \text{Po}(4)$.
**Step:** Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. With $x = 2$: $P(X = 2) = \dfrac{4^2}{2}\, e^{-4} = 8 \times 0.018316 \approx 0.1465$.

---

# Lesson: recap
:: id=poisson-modeling-recap minutes=3 title="Modeling with the Poisson distribution: recap"

## Spotting a Poisson count
:: role=tutorial kp=poisson-modeling

Poisson: a count of independent **events** in a fixed interval of time or space, at a constant average rate, with no fixed number of chances. A count of successes in $n$ trials is binomial, and a measurement is not a count at all.

Name $X$, find $\lambda$ as the average count **in the interval asked about** (rate $\times$ length, in matching units), then use the PMF, a sum of terms, or the complement for "at least".

Example: calls arrive at $12$ per hour. The chance of exactly $2$ calls in $10$ minutes uses $\lambda = 12 \times \frac{10}{60} = 2$, so $P(X = 2) = \dfrac{2^2 e^{-2}}{2!} \approx 0.2707$.
