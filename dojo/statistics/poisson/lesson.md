---
topic: poisson
title: The Poisson Distribution
order: 230
kps:
  - key: poisson-pmf
    title: "The Poisson PMF: counting events in an interval"
    prerequisites: [discrete-random-variables/pmf]
  - key: poisson-cumulative
    title: Cumulative Poisson probabilities and CDF tables
    prerequisites: [poisson-pmf, discrete-random-variables/cdf]
  - key: poisson-mean-variance
    title: Mean and variance of a Poisson variable
    prerequisites: [poisson-pmf, mean-and-variance-of-rv/variance-of-rv]
---

# Lesson: full
:: id=poisson-lesson minutes=90 title="The Poisson Distribution"

## Counting events in an interval
:: role=tutorial kp=poisson-pmf

Some counts have no fixed number of trials behind them. A help desk receives tickets, a stretch of road collects potholes, a wafer picks up scratches. We can only say how many events happen **on average** in a stretch of time or space, and the actual count can be $0, 1, 2, \dots$ with no upper limit.

The **Poisson distribution** models this. Let $X$ be the number of events in one interval (a minute, a day, a metre, a wafer), and let $\lambda$ be the average number of events per interval. Then

$$P(X = x) = f(x) = \frac{\lambda^x e^{-\lambda}}{x!}, \qquad x = 0, 1, 2, \dots$$

Here $\lambda > 0$ is the **rate**, $e \approx 2.71828$, and $x!$ is the factorial. We write $X \sim \text{Po}(\lambda)$.

For example, suppose a help desk receives $4$ tickets an hour on average. The count of tickets in the next hour is $X \sim \text{Po}(4)$, so the probability of exactly $3$ tickets is

$$P(X = 3) = \frac{4^3 e^{-4}}{3!} = \frac{64 \cdot 0.018316}{6} \approx 0.1954.$$

---

## Example: a probability at one value
:: role=example kp=poisson-pmf id=poisson-pmf-sec1

Let $X \sim \text{Po}(6)$. Find $P(X = 4)$ to $4$ decimal places.

**Step 1: recall the PMF.** For $X \sim \text{Po}(\lambda)$ the probability of exactly $x$ events is

$$f(x) = \frac{\lambda^x e^{-\lambda}}{x!}.$$

So we need three things: $\lambda$, the value $x$ we want, and a calculator for $e^{-\lambda}$.

**Step 2: read off the numbers.** The notation $\text{Po}(6)$ gives $\lambda = 6$, and the question asks for $x = 4$.

**Step 3: substitute.** Put $\lambda = 6$ and $x = 4$ into the formula:

$$P(X = 4) = \frac{6^4 e^{-6}}{4!}.$$

**Step 4: evaluate.** We have $6^4 = 1296$ and $4! = 24$, so $\dfrac{1296}{24} = 54$. With $e^{-6} \approx 0.002479$,

$$P(X = 4) \approx 54 \times 0.002479 \approx 0.1339.$$

**Step 5: sanity check.** The average count is $6$, so a count of $4$ is fairly typical and a probability near $0.13$ is believable. A tiny value here would signal a slip.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-1
? Let $X \sim \text{Po}(2.5)$. Find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.2138
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ with $\lambda = 2.5$ and $x = 3$, so $P(X = 3) = \dfrac{2.5^3 e^{-2.5}}{3!}$.
**Step:** $2.5^3 = 15.625$ and $3! = 6$, so the fraction part is $\dfrac{15.625}{6} \approx 2.6042$. With $e^{-2.5} \approx 0.082085$ the product is $2.6042 \times 0.082085 \approx 0.2138$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-1b
? Let $X \sim \text{Po}(7)$. Find $P(X = 5)$, to $4$ decimal places.

**Answer:** 0.1277
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. Here $\lambda = 7$ and $x = 5$, so $P(X = 5) = \dfrac{7^5 e^{-7}}{5!}$.
**Step:** $7^5 = 16807$ and $5! = 120$, so $\dfrac{16807}{120} \approx 140.06$. With $e^{-7} \approx 0.00091188$ the product is $140.06 \times 0.00091188 \approx 0.1277$.

---

## When is a count Poisson?
:: role=tutorial kp=poisson-pmf

Before using the formula, check that the story fits. A count follows a Poisson distribution when:

- it counts **events** in a fixed **interval of time or space**,
- the events happen **independently** of one another,
- they happen at a **constant average rate**, and
- there is no fixed number of chances: the count could in principle be any whole number from $0$ up.

Compare this with the binomial. A binomial count is the number of successes in a **fixed number** $n$ of trials, so it can never exceed $n$. The number of heads in $20$ tosses is binomial. The number of cars passing a toll booth in an hour is Poisson, because there is no "$n$" of cars that could have passed.

Measurements such as a height, a temperature or a total weight are not counts of events at all, so they are not Poisson.

---

## Example: which counts are Poisson?
:: role=example kp=poisson-pmf id=poisson-pmf-sec2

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

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-2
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

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-2b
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
:: role=tutorial kp=poisson-pmf

Two facts make the Poisson formula a proper PMF. Every value $f(x)$ is positive, because $\lambda^x$, $e^{-\lambda}$ and $x!$ are all positive. And the values add to $1$, because

$$\sum_{x=0}^{\infty} \frac{\lambda^x e^{-\lambda}}{x!} = e^{-\lambda} \sum_{x=0}^{\infty} \frac{\lambda^x}{x!} = e^{-\lambda} \cdot e^{\lambda} = 1.$$

(We use the series $e^{\lambda} = 1 + \lambda + \frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \cdots$, which you will meet in calculus.)

The picture depends on $\lambda$. When $\lambda$ is small the probability piles up near $0$. As $\lambda$ grows the peak moves right, sits near $\lambda$, and flattens and spreads.

![Stem plots of the Poisson PMFs for x = 0 to 16: lambda = 1 (blue) is highest at 0 and 1 and dies out by 5, lambda = 4 (orange) peaks at 3 and 4, lambda = 9 (green) is low and spread out with its peak near 8 and 9](https://posh-nightingale-269.convex.site/dojo/figures/778afb9aacdbbc0c.svg)

---

## Example: a probability from a story
:: role=example kp=poisson-pmf id=poisson-pmf-sec3

A bakery finds on average $5$ cracked loaves per batch, and cracks occur independently at a steady rate. What is the probability that the next batch has exactly $3$ cracked loaves? Give $4$ decimal places.

**Step 1: model the count.** The cracked loaves are independent events counted over a fixed interval (one batch) at a constant average rate. So the count $X$ is Poisson, and the mean count per batch is the rate: $X \sim \text{Po}(5)$.

**Step 2: recall the PMF.**

$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!}.$$

**Step 3: substitute $\lambda = 5$ and $x = 3$.**

$$P(X = 3) = \frac{5^3 e^{-5}}{3!} = \frac{125}{6}\, e^{-5}.$$

**Step 4: evaluate.** $\dfrac{125}{6} \approx 20.833$ and $e^{-5} \approx 0.0067379$, so $P(X = 3) \approx 0.1404$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-3
? A router drops on average $2$ packets per minute, independently and at a steady rate. What is the probability that exactly $4$ packets are dropped in the next minute? Give $4$ decimal places.

**Answer:** 0.0902
**Tolerance:** 0.00005

**Solution:**
**Step:** Dropped packets are independent events counted over one minute at a constant average rate, so the count is Poisson with $\lambda = 2$. Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** With $x = 4$: $P(X = 4) = \dfrac{2^4 e^{-2}}{4!} = \dfrac{16}{24}\, e^{-2} \approx 0.6667 \times 0.135335 \approx 0.0902$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-3b
? A lab sees on average $8$ equipment faults per month, occurring independently at a steady rate. What is the probability of exactly $6$ faults next month? Give $4$ decimal places.

**Answer:** 0.1221
**Tolerance:** 0.00005

**Solution:**
**Step:** Faults are independent events counted over one month at a constant average rate, so the count is Poisson with $\lambda = 8$. Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** With $x = 6$: $P(X = 6) = \dfrac{8^6 e^{-8}}{6!} = \dfrac{262144}{720}\, e^{-8} \approx 364.09 \times 0.00033546 \approx 0.1221$.

---

## Adding up several values
:: role=tutorial kp=poisson-pmf

Different counts are different outcomes, so their probabilities add. To find the probability that $X$ lands in a set of values, list the whole numbers in the set and add their PMF values:

$$P(X \in S) = \sum_{x \in S} f(x).$$

Read the inequality carefully, because the count starts at $0$ and only takes whole values:

- $X < 3$ means $X \in \{0, 1, 2\}$, but $X \le 3$ means $X \in \{0, 1, 2, 3\}$.
- "At most $2$" and "no more than $2$" mean $X \le 2$.
- $2 < X < 5$ means $X \in \{3, 4\}$, while $2 \le X \le 5$ means $X \in \{2, 3, 4, 5\}$.

---

## Example: a range from a given distribution
:: role=example kp=poisson-pmf id=poisson-pmf-sec4

Let $X \sim \text{Po}(4.5)$. Find $P(X \le 2)$ to $4$ decimal places.

**Step 1: recall.** The PMF is $f(x) = \dfrac{4.5^x e^{-4.5}}{x!}$, and the probability of several values is the sum of their PMF values.

**Step 2: list the values.** $X \le 2$ includes $2$, and the count starts at $0$, so $X \in \{0, 1, 2\}$.

**Step 3: compute each term.** With $e^{-4.5} \approx 0.011109$:

$$f(0) \approx 0.01111, \quad f(1) = 4.5\,e^{-4.5} \approx 0.04999, \quad f(2) = \frac{4.5^2}{2}\,e^{-4.5} \approx 0.11248.$$

**Step 4: add.** $P(X \le 2) \approx 0.01111 + 0.04999 + 0.11248 = 0.17358 \approx 0.1736$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-4c
? Let $X \sim \text{Po}(2)$. Find $P(X \le 2)$, to $4$ decimal places.

**Answer:** 0.6767
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of several values is the sum of $f(x) = \dfrac{2^x e^{-2}}{x!}$ over them. "At most $2$" gives $X \in \{0, 1, 2\}$.
**Step:** $f(0) \approx 0.13534$, $f(1) \approx 0.27067$ and $f(2) \approx 0.27067$. Their sum is $0.67668 \approx 0.6767$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-4d
? Let $X \sim \text{Po}(6)$. Find $P(X < 2)$, to $4$ decimal places.

**Answer:** 0.0174
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of several values is the sum of $f(x) = \dfrac{6^x e^{-6}}{x!}$ over them. "Fewer than $2$" is strict, so $X \in \{0, 1\}$.
**Step:** $f(0) \approx 0.00248$ and $f(1) = 6e^{-6} \approx 0.01487$. Their sum is $0.01735 \approx 0.0174$.

---

## Example: a range from a story
:: role=example kp=poisson-pmf id=poisson-pmf-sec5

A semiconductor wafer has on average $2.5$ scratches, appearing independently at a steady rate. What is the probability that a wafer has at most $2$ scratches? Give $4$ decimal places.

**Step 1: model and restate.** The scratch count is $X \sim \text{Po}(2.5)$, with $f(x) = \dfrac{2.5^x e^{-2.5}}{x!}$. Probabilities of separate values add.

**Step 2: list the values.** "At most $2$" means $X \le 2$, and the count cannot be negative, so $X \in \{0, 1, 2\}$.

**Step 3: compute each term.** With $e^{-2.5} \approx 0.082085$:

$$f(0) = e^{-2.5} \approx 0.08208, \quad f(1) = 2.5\, e^{-2.5} \approx 0.20521, \quad f(2) = \frac{2.5^2}{2}\, e^{-2.5} \approx 0.25652.$$

**Step 4: add them.**

$$P(X \le 2) \approx 0.08208 + 0.20521 + 0.25652 = 0.54381 \approx 0.5438.$$

**Step 5: check.** The mean count is $2.5$, so about half of the probability should lie at $2$ or below. $0.54$ fits.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-4
? On average a sheet of film has $3$ blemishes, independent and at a steady rate. What is the probability that a sheet has fewer than $3$ blemishes? Give $4$ decimal places.

**Answer:** 0.4232
**Tolerance:** 0.00005

**Solution:**
**Step:** The blemish count is $X \sim \text{Po}(3)$, with $f(x) = \dfrac{3^x e^{-3}}{x!}$. "Fewer than $3$" is a strict inequality, so $X \in \{0, 1, 2\}$ and the three values add.
**Step:** $f(0) \approx 0.04979$, $f(1) = 3 e^{-3} \approx 0.14936$ and $f(2) = 4.5\, e^{-3} \approx 0.22404$. Their sum is $0.42319 \approx 0.4232$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-4b
? A call centre receives on average $4$ complaints per hour, independently and at a steady rate. What is the probability of no more than $3$ complaints in the next hour? Give $4$ decimal places.

**Answer:** 0.4335
**Tolerance:** 0.00005

**Solution:**
**Step:** The complaint count is $X \sim \text{Po}(4)$, with $f(x) = \dfrac{4^x e^{-4}}{x!}$. "No more than $3$" is $X \le 3$, so $X \in \{0, 1, 2, 3\}$ and the four values add.
**Step:** $f(0) \approx 0.01832$, $f(1) \approx 0.07326$, $f(2) \approx 0.14653$ and $f(3) \approx 0.19537$. Their sum is $0.43347 \approx 0.4335$.

---

## Example: a range that does not start at zero
:: role=example kp=poisson-pmf id=poisson-pmf-sec6

The number of defects on a roll of tape is $X \sim \text{Po}(3.5)$. Find $P(1 < X < 5)$ to $4$ decimal places.

**Step 1: restate.** The PMF is $f(x) = \dfrac{3.5^x e^{-3.5}}{x!}$, and a range probability is the sum of $f$ over the whole numbers in the range.

**Step 2: list the values.** Both ends are strict, so $1$ and $5$ are left out: $X \in \{2, 3, 4\}$.

**Step 3: compute the terms.**

$$f(2) \approx 0.18496, \quad f(3) \approx 0.21579, \quad f(4) \approx 0.18881.$$

**Step 4: add.** $P(1 < X < 5) \approx 0.18496 + 0.21579 + 0.18881 = 0.58956 \approx 0.5896$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-5
? Let $X \sim \text{Po}(5)$. Find $P(3 \le X \le 5)$, to $4$ decimal places.

**Answer:** 0.4913
**Tolerance:** 0.00005

**Solution:**
**Step:** Both ends are included, so $X \in \{3, 4, 5\}$ and we add $f(3) + f(4) + f(5)$ with $f(x) = \dfrac{5^x e^{-5}}{x!}$.
**Step:** $f(3) \approx 0.14037$, $f(4) \approx 0.17547$ and $f(5) \approx 0.17547$. The sum is $0.49131 \approx 0.4913$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-5b
? Let $X \sim \text{Po}(2)$. Find $P(0 < X \le 3)$, to $4$ decimal places.

**Answer:** 0.7218
**Tolerance:** 0.00005

**Solution:**
**Step:** The lower end is strict, so $0$ is left out, and the upper end is included. Hence $X \in \{1, 2, 3\}$ and we add $f(1) + f(2) + f(3)$ with $f(x) = \dfrac{2^x e^{-2}}{x!}$.
**Step:** $f(1) \approx 0.27067$, $f(2) \approx 0.27067$ and $f(3) \approx 0.18045$. The sum is $0.72179 \approx 0.7218$.

---

## Probabilities that have no upper end
:: role=tutorial kp=poisson-pmf

The count has no maximum, so a question like "at least $3$" would need infinitely many terms: $f(3) + f(4) + f(5) + \cdots$. Avoid that with the complement. The values $0, 1, 2, \dots$ cover every possible outcome and their probabilities add to $1$, so

$$P(X \ge a) = 1 - P(X \le a - 1).$$

The complement is a short sum that starts at $0$. For example $P(X \ge 3) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$, and $P(X > 3)$ is $1 - P(X \le 3)$.

---

## Example: an upper tail from a given distribution
:: role=example kp=poisson-pmf id=poisson-pmf-sec7

Let $X \sim \text{Po}(3.5)$. Find $P(X > 1)$ to $4$ decimal places.

**Step 1: recall.** There is no upper limit on the count, so $P(X > 1)$ would need infinitely many terms. Use the complement instead: the outcomes $0, 1, 2, \dots$ cover everything, so $P(X > 1) = 1 - P(X \le 1)$.

**Step 2: compute the short sum.** With $f(x) = \dfrac{3.5^x e^{-3.5}}{x!}$ and $e^{-3.5} \approx 0.030197$:

$$f(0) \approx 0.03020, \qquad f(1) = 3.5\,e^{-3.5} \approx 0.10569.$$

**Step 3: subtract from $1$.** $P(X \le 1) \approx 0.13589$, so $P(X > 1) \approx 1 - 0.13589 = 0.86411 \approx 0.8641$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-6c
? Let $X \sim \text{Po}(5)$. Find $P(X \ge 3)$, to $4$ decimal places.

**Answer:** 0.8753
**Tolerance:** 0.0001

**Solution:**
**Step:** The event $X \ge 3$ has no upper end, so use the complement $P(X \ge 3) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$ with $f(x) = \dfrac{5^x e^{-5}}{x!}$.
**Step:** $f(0) \approx 0.00674$, $f(1) \approx 0.03369$ and $f(2) \approx 0.08422$, which add to $0.12465$. So $P(X \ge 3) \approx 1 - 0.12465 = 0.87535 \approx 0.8753$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-6d
? Let $X \sim \text{Po}(1.5)$. Find $P(X > 2)$, to $4$ decimal places.

**Answer:** 0.1912
**Tolerance:** 0.00005

**Solution:**
**Step:** The event $X > 2$ is open ended, so use the complement $P(X > 2) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$ with $f(x) = \dfrac{1.5^x e^{-1.5}}{x!}$.
**Step:** $f(0) \approx 0.22313$, $f(1) \approx 0.33470$ and $f(2) \approx 0.25102$, which add to $0.80885$. So $P(X > 2) \approx 1 - 0.80885 = 0.19115 \approx 0.1912$.

---

## Example: at least some number
:: role=example kp=poisson-pmf id=poisson-pmf-sec8

A plant has on average $6$ machine faults per week, independent and at a steady rate. What is the probability of at least $3$ faults next week? Give $4$ decimal places.

**Step 1: model and restate.** The count is $X \sim \text{Po}(6)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$. We want $P(X \ge 3)$, which has no upper end.

**Step 2: use the complement.** Since $P(X \ge 3) = 1 - P(X \le 2)$, we only need $f(0), f(1), f(2)$.

**Step 3: compute those terms.**

$$f(0) \approx 0.00248, \quad f(1) \approx 0.01487, \quad f(2) \approx 0.04462.$$

Their sum is $P(X \le 2) \approx 0.06197$.

**Step 4: subtract from $1$.** $P(X \ge 3) \approx 1 - 0.06197 = 0.93803 \approx 0.9380$.

**Step 5: check.** The average is $6$, far above $3$, so a probability close to $1$ makes sense.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-6
? Let $X \sim \text{Po}(4)$. Find $P(X > 2)$, to $4$ decimal places.

**Answer:** 0.7619
**Tolerance:** 0.00005

**Solution:**
**Step:** $X > 2$ has no upper end, so use the complement: $P(X > 2) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$ with $f(x) = \dfrac{4^x e^{-4}}{x!}$.
**Step:** $f(0) \approx 0.01832$, $f(1) \approx 0.07326$ and $f(2) \approx 0.14653$, which add to $0.23811$. So $P(X > 2) \approx 1 - 0.23811 = 0.76189 \approx 0.7619$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-6b
? A line has on average $5$ stoppages per day, independent and at a steady rate. What is the probability of at least $2$ stoppages tomorrow? Give $4$ decimal places.

**Answer:** 0.9596
**Tolerance:** 0.00005

**Solution:**
**Step:** The count is $X \sim \text{Po}(5)$. "At least $2$" has no upper end, so $P(X \ge 2) = 1 - P(X \le 1) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = e^{-5} \approx 0.00674$ and $f(1) = 5 e^{-5} \approx 0.03369$, which add to $0.04043$. So $P(X \ge 2) \approx 1 - 0.04043 = 0.95957 \approx 0.9596$.

---

## Matching the rate to the interval
:: role=tutorial kp=poisson-pmf

The rate $\lambda$ is the average count **in the interval you are asking about**. If the rate is given for a different length of time or space, scale it first. When events occur at a constant rate, doubling the interval doubles the average count:

$$\lambda_{\text{interval}} = (\text{rate per unit}) \times (\text{length of interval}).$$

For $9$ calls an hour, the number of calls in $10$ minutes has $\lambda = 9 \times \frac{10}{60} = 1.5$. The unit must match: hours with hours, minutes with minutes.

---

## Example: asking about a different interval
:: role=example kp=poisson-pmf id=poisson-pmf-sec9

A sensor logs on average $9$ glitches per hour, independently at a steady rate. What is the probability of exactly $2$ glitches in the next $10$ minutes? Give $4$ decimal places.

**Step 1: match the interval.** The rate is per hour but the question is about $10$ minutes, which is $\frac{1}{6}$ of an hour. So the average count in the window is

$$\lambda = 9 \times \frac{10}{60} = 1.5,$$

and $X \sim \text{Po}(1.5)$.

**Step 2: recall the PMF.** $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, and we want $x = 2$.

**Step 3: substitute.** $P(X = 2) = \dfrac{1.5^2 e^{-1.5}}{2!} = \dfrac{2.25}{2}\, e^{-1.5} = 1.125\, e^{-1.5}$.

**Step 4: evaluate.** With $e^{-1.5} \approx 0.22313$ we get $P(X = 2) \approx 0.2510$.

**Step 5: warn.** Using $\lambda = 9$ would answer a question about a whole hour, not $10$ minutes.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-7
? A server crashes on average $12$ times per hour, independently at a steady rate. Find the probability of exactly $1$ crash in the next $15$ minutes, to $4$ decimal places.

**Answer:** 0.1494
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale the rate to the interval: $15$ minutes is $\frac{1}{4}$ of an hour, so $\lambda = 12 \times \frac{15}{60} = 3$ and $X \sim \text{Po}(3)$.
**Step:** Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. With $x = 1$: $P(X = 1) = 3\, e^{-3} \approx 3 \times 0.049787 \approx 0.1494$.

---

:: role=check kp=poisson-pmf id=poisson-pmf-lesson-check-7b
? A cable has on average $0.8$ faults per kilometre, independently at a steady rate. Find the probability of exactly $2$ faults along $5$ km, to $4$ decimal places.

**Answer:** 0.1465
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale the rate to the interval: $5$ km at $0.8$ per km gives $\lambda = 0.8 \times 5 = 4$, so $X \sim \text{Po}(4)$.
**Step:** Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. With $x = 2$: $P(X = 2) = \dfrac{4^2}{2}\, e^{-4} = 8 \times 0.018316 \approx 0.1465$.

---

## Reading the CDF
:: role=tutorial kp=poisson-cumulative

Adding PMF values every time is slow when we need many probabilities of the same Poisson variable. So we do the adding once and keep the results. The **cumulative distribution function** (CDF) is

$$F(x) = P(X \le x).$$

For $X \sim \text{Po}(3)$ we get, from $f(x) = \dfrac{3^x e^{-3}}{x!}$,

$$F(0) = f(0) \approx 0.0498, \qquad F(1) = f(0) + f(1) \approx 0.1991.$$

Each next entry only needs one new PMF value, $F(x) = F(x-1) + f(x)$. A **CDF table** lists these:

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0498 | 0.1991 | 0.4232 | 0.6472 | 0.8153 | 0.9161 | 0.9665 |

The entries increase, and every one is below $1$, because a Poisson count can always be larger. They creep towards $1$ as $x$ grows.

---

## Example: filling a gap in a CDF table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec1

For $X \sim \text{Po}(4)$ part of the CDF table is below. Find the missing $F(5)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | ? | 0.8893 | 0.9489 |

**Step 1: recall the link between neighbours.** $F(5) = P(X \le 5)$ is everything up to $4$ plus the single value $5$:

$$F(5) = F(4) + f(5), \qquad f(x) = \frac{4^x e^{-4}}{x!}.$$

**Step 2: find the PMF value.** $f(5) = \dfrac{4^5 e^{-4}}{5!} = \dfrac{1024}{120}\, e^{-4} \approx 8.5333 \times 0.018316 \approx 0.1563$.

**Step 3: add.** $F(5) = 0.6288 + 0.1563 = 0.7851$.

**Step 4: check.** The value lies between its neighbours $0.6288$ and $0.8893$, as an increasing table requires.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-1
? For $X \sim \text{Po}(6)$ part of the CDF table is below. Find the missing $F(6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1512 | 0.2851 | 0.4457 | ? | 0.7440 | 0.8472 | 0.9161 |

**Answer:** 0.6063
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(6) = F(5) + f(6)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$. We know $F(5) = 0.4457$ from the table.
**Step:** $f(6) = \dfrac{6^6 e^{-6}}{6!} = \dfrac{46656}{720}\, e^{-6} = 64.8 \times 0.0024788 \approx 0.1606$, so $F(6) = 0.4457 + 0.1606 = 0.6063$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-1b
? For $X \sim \text{Po}(8)$ part of the CDF table is below. Find the missing $F(5)$ and $F(7)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0424 | 0.0996 | ? | 0.3134 | ? | 0.5925 | 0.7166 |

**Input:** $F(5)$:
**Answer:** 0.1912
**Input:** $F(7)$:
**Answer:** 0.4530
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{8^x e^{-8}}{x!}$. For $F(5)$, add $f(5) = \dfrac{8^5 e^{-8}}{5!} \approx 273.07 \times 0.00033546 \approx 0.0916$ to $F(4) = 0.0996$, giving $0.1912$.
**Step:** For $F(7)$, add $f(7) = \dfrac{8^7 e^{-8}}{7!} \approx 416.2 \times 0.00033546 \approx 0.1396$ to $F(6) = 0.3134$, giving $0.4530$.

---

## Reading one probability from a table
:: role=tutorial kp=poisson-cumulative

A table entry is $P(X \le x)$, so the entry itself answers "at most" questions directly. For a single value, use the step from one entry to the next. Since $F(x) = F(x-1) + f(x)$,

$$P(X = x) = F(x) - F(x - 1).$$

And because the count takes whole values only, a strict inequality is one step lower: $P(X < x) = P(X \le x - 1) = F(x - 1)$.

---

## Example: one probability from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec2

For $X \sim \text{Po}(5)$ use the table to find $P(X = 6)$.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 | 0.9682 |

**Step 1: recall.** $F(x) = P(X \le x)$, so the probability of one value is the gap between two neighbouring entries: $P(X = x) = F(x) - F(x-1)$.

**Step 2: pick the entries.** For $x = 6$ we need $F(6)$ and $F(5)$, both in the table: $F(6) = 0.7622$ and $F(5) = 0.6160$.

**Step 3: subtract.** $P(X = 6) = 0.7622 - 0.6160 = 0.1462$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-2
? For $X \sim \text{Po}(7)$ use the table to find $P(X = 5)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0296 | 0.0818 | 0.1730 | 0.3007 | 0.4497 | 0.5987 | 0.7291 |

**Answer:** 0.1277
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(X = x) = F(x) - F(x-1)$, so $P(X = 5) = F(5) - F(4)$.
**Step:** From the table $F(5) = 0.3007$ and $F(4) = 0.1730$, so $P(X = 5) = 0.3007 - 0.1730 = 0.1277$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-2b
? For $X \sim \text{Po}(8)$ use the table to find $P(X < 8)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0996 | 0.1912 | 0.3134 | 0.4530 | 0.5925 | 0.7166 | 0.8159 |

**Answer:** 0.4530
**Tolerance:** 0.00005

**Solution:**
**Step:** The count takes whole values, so $X < 8$ means $X \le 7$ and $P(X < 8) = F(7)$. This is a direct table read, with no subtraction.
**Step:** The table gives $F(7) = 0.4530$.

---

## Probabilities of a range from a table
:: role=tutorial kp=poisson-cumulative

For the values from $a+1$ up to $b$ we take everything up to $b$ and remove everything up to $a$:

$$P(a < X \le b) = F(b) - F(a).$$

Turn any range into this "above $a$, up to $b$" shape first by moving each end to a whole number: a lower end "$X \ge 2$" becomes "$X > 1$", so $a = 1$, and an upper end "$X < 6$" becomes "$X \le 5$", so $b = 5$.

---

## Example: a range from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec3

For $X \sim \text{Po}(6)$ use the table to find $P(2 \le X \le 5)$.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0174 | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 |

**Step 1: recall.** For whole values, $P(a < X \le b) = F(b) - F(a)$: the probability up to $b$ minus the probability up to $a$.

**Step 2: reshape the range.** $2 \le X \le 5$ is the same as $1 < X \le 5$, because $X$ is a whole number. So $a = 1$ and $b = 5$.

**Step 3: read and subtract.** $F(5) = 0.4457$ and $F(1) = 0.0174$, so $P(2 \le X \le 5) = 0.4457 - 0.0174 = 0.4283$.

**Step 4: warn.** Subtracting $F(2)$ instead would drop the value $2$ from the range.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-3
? For $X \sim \text{Po}(4)$ use the table to find $P(1 < X < 6)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.6935
**Tolerance:** 0.00005

**Solution:**
**Step:** The range $1 < X < 6$ means $X \in \{2, 3, 4, 5\}$, which is $1 < X \le 5$. Recall $P(a < X \le b) = F(b) - F(a)$ with $a = 1$ and $b = 5$.
**Step:** The table gives $F(5) = 0.7851$ and $F(1) = 0.0916$, so $P(1 < X < 6) = 0.7851 - 0.0916 = 0.6935$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-3b
? For $X \sim \text{Po}(9)$ use the table to find $P(5 \le X \le 9)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | 0.3239 | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.5324
**Tolerance:** 0.00005

**Solution:**
**Step:** The range $5 \le X \le 9$ is the same as $4 < X \le 9$. Recall $P(a < X \le b) = F(b) - F(a)$ with $a = 4$ and $b = 9$.
**Step:** The table gives $F(9) = 0.5874$ and $F(4) = 0.0550$, so the probability is $0.5874 - 0.0550 = 0.5324$.

---

## Upper tails from a table
:: role=tutorial kp=poisson-cumulative

The table only ever adds up from $0$, so "greater than" questions use the complement:

$$P(X > a) = 1 - F(a).$$

If the question says "at least $k$", note that $X \ge k$ is the same as $X > k - 1$, so $P(X \ge k) = 1 - F(k - 1)$. Always step down by one when the inequality is not strict.

---

## Example: at least some number, from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec4

For $X \sim \text{Po}(3)$ use the table to find $P(X \ge 5)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0498 | 0.1991 | 0.4232 | 0.6472 | 0.8153 | 0.9161 | 0.9665 |

**Step 1: recall.** The table adds up from $0$, so for an upper tail use the complement: $P(X > a) = 1 - F(a)$.

**Step 2: reshape.** $X \ge 5$ is the same as $X > 4$, so $a = 4$.

**Step 3: read and subtract.** $F(4) = 0.8153$, so $P(X \ge 5) = 1 - 0.8153 = 0.1847$.

**Step 4: check.** The mean count is $3$, so reaching $5$ or more should be fairly unlikely. $0.18$ fits.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-4
? For $X \sim \text{Po}(5)$ use the table to find $P(X > 6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 | 0.9682 |

**Answer:** 0.2378
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. The inequality is strict, so $a = 6$.
**Step:** The table gives $F(6) = 0.7622$, so $P(X > 6) = 1 - 0.7622 = 0.2378$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-4b
? For $X \sim \text{Po}(2)$ use the table to find $P(X \ge 3)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1353 | 0.4060 | 0.6767 | 0.8571 | 0.9473 | 0.9834 | 0.9955 |

**Answer:** 0.3233
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. Here $X \ge 3$ is the same as $X > 2$, so $a = 2$.
**Step:** The table gives $F(2) = 0.6767$, so $P(X \ge 3) = 1 - 0.6767 = 0.3233$.

---

## The mean and variance are both $\lambda$
:: role=tutorial kp=poisson-mean-variance

Remember that $\lambda$ is the average number of events per interval. That is exactly the mean of the distribution. What is less obvious is that the **variance** has the same value. For $X \sim \text{Po}(\lambda)$,

$$E[X] = \lambda, \qquad \text{Var}[X] = \lambda, \qquad \text{SD}[X] = \sqrt{\lambda}.$$

So for $X \sim \text{Po}(5)$ the mean and the variance are both $5$, and the standard deviation is $\sqrt{5} \approx 2.236$. Nothing else needs computing: a Poisson distribution has **one** parameter, and it controls both the centre and the spread.

The mean of a count over a longer or shorter interval scales with the length, exactly as $\lambda$ does. If a week has average count $30$, then $52$ weeks have average count $30 \times 52$.

---

## Example: the mean count over a longer period
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec1

A web server logs failed logins as a Poisson count with $\lambda = 18$ per day. On average, how many failed logins occur in $30$ days?

**Step 1: recall.** For $X \sim \text{Po}(\lambda)$, the mean is $E[X] = \lambda$. So $\lambda$ is the average per interval.

**Step 2: read the daily mean.** With $X \sim \text{Po}(18)$ for one day, $E[X] = 18$ failed logins per day.

**Step 3: scale up.** Averages add over days, so $30$ days give $30 \times 18 = 540$ failed logins on average.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-1
? Let $X \sim \text{Po}(2.5)$. Find $E[X]$.

**Answer:** 2.5

**Solution:**
**Step:** Recall that for $X \sim \text{Po}(\lambda)$ the mean is $E[X] = \lambda$.
**Step:** Here $\lambda = 2.5$, so $E[X] = 2.5$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-1b
? An emergency room receives patients as a Poisson count with $\lambda = 12$ per hour. On average, how many patients arrive during an $8$-hour shift?

**Answer:** 96

**Solution:**
**Step:** Recall that for a Poisson count $E[X] = \lambda$, so the average per hour is $12$.
**Step:** Averages add over hours, so an $8$-hour shift averages $8 \times 12 = 96$ patients.

---

## Example: variance and standard deviation
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec2

Let $X \sim \text{Po}\!\left(\dfrac{25}{4}\right)$. Find $\text{SD}[X]$.

**Step 1: recall.** For $X \sim \text{Po}(\lambda)$ the variance equals the mean, $\text{Var}[X] = \lambda$, and the standard deviation is its square root, $\text{SD}[X] = \sqrt{\text{Var}[X]}$.

**Step 2: variance.** Here $\lambda = \dfrac{25}{4}$, so $\text{Var}[X] = \dfrac{25}{4}$.

**Step 3: square root.** $\text{SD}[X] = \sqrt{\dfrac{25}{4}} = \dfrac{5}{2}$.

**Step 4: warn.** The SD is $\sqrt{\lambda}$, not $\lambda$. Mixing them up is the usual slip.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-2
? Let $X \sim \text{Po}\!\left(\dfrac{49}{9}\right)$. Find $\text{SD}[X]$. Give an exact fraction.

**Answer:** \frac{7}{3}

**Solution:**
**Step:** For $X \sim \text{Po}(\lambda)$, $\text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$.
**Step:** With $\lambda = \dfrac{49}{9}$ we get $\text{SD}[X] = \sqrt{\dfrac{49}{9}} = \dfrac{7}{3}$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-2b
? The number of emails arriving per hour is modelled as $\text{Po}(15)$. What is the variance of the number arriving in one hour?

**Answer:** 15

**Solution:**
**Step:** For a Poisson count the variance equals the parameter: $\text{Var}[X] = \lambda$.
**Step:** Here $\lambda = 15$, so the variance is $15$. It is not $\sqrt{15}$, which would be the standard deviation.

---

## Why the mean equals $\lambda$
:: role=tutorial kp=poisson-mean-variance

The definition of the mean is $E[X] = \sum x \cdot f(x)$. The $x = 0$ term vanishes, and for $x \ge 1$ the factor $x$ cancels one factor of $x!$:

$$E[X] = \sum_{x=1}^{\infty} x\, \frac{\lambda^x e^{-\lambda}}{x!} = \sum_{x=1}^{\infty} \frac{\lambda^x e^{-\lambda}}{(x-1)!} = \lambda e^{-\lambda} \sum_{x=1}^{\infty} \frac{\lambda^{x-1}}{(x-1)!}.$$

The last sum is $1 + \lambda + \frac{\lambda^2}{2!} + \cdots = e^{\lambda}$, so $E[X] = \lambda e^{-\lambda} e^{\lambda} = \lambda$.

The same idea, applied to $E[X^2]$, gives $E[X^2] = \lambda^2 + \lambda$. Then $\text{Var}[X] = E[X^2] - (E[X])^2 = \lambda$, which is why the variance equals the mean. Knowing either one gives $\lambda$, which in turn gives every probability.

---

## Example: working back to the rate
:: role=example kp=poisson-mean-variance id=poisson-mean-variance-sec3

The number of weekly breakdowns of a machine is Poisson with variance $2.5$. Find the probability of exactly $1$ breakdown next week, to $4$ decimal places.

**Step 1: recall.** For a Poisson variable, $\text{Var}[X] = \lambda$, and the PMF is $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.

**Step 2: find $\lambda$.** The variance is $2.5$, so $\lambda = 2.5$ and $X \sim \text{Po}(2.5)$.

**Step 3: use the PMF.** $P(X = 1) = \dfrac{2.5^1 e^{-2.5}}{1!} = 2.5\, e^{-2.5}$.

**Step 4: evaluate.** With $e^{-2.5} \approx 0.082085$ this is $2.5 \times 0.082085 \approx 0.2052$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-3
? A Poisson count has standard deviation $2$. Find the probability that it equals $2$, to $4$ decimal places.

**Answer:** 0.1465
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\lambda}$. An SD of $2$ gives $\sqrt{\lambda} = 2$, so $\lambda = 4$ and $X \sim \text{Po}(4)$.
**Step:** Then $P(X = 2) = \dfrac{4^2 e^{-4}}{2!} = 8\, e^{-4} \approx 8 \times 0.018316 \approx 0.1465$.

---

:: role=check kp=poisson-mean-variance id=poisson-mean-variance-lesson-check-3b
? A Poisson count has variance $6$. Find the probability that it equals $3$, to $4$ decimal places.

**Answer:** 0.0892
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = \lambda$. A variance of $6$ gives $\lambda = 6$, so $X \sim \text{Po}(6)$.
**Step:** Then $P(X = 3) = \dfrac{6^3 e^{-6}}{3!} = 36\, e^{-6} \approx 36 \times 0.0024788 \approx 0.0892$.

---

# Lesson: recap
:: id=poisson-recap minutes=6 title="Poisson recap"

## The PMF and its probabilities
:: role=tutorial kp=poisson-pmf

For counts of independent events in an interval at a constant average rate, $X \sim \text{Po}(\lambda)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, where $\lambda$ is the average count **in the interval asked about** (rate $\times$ length). A range is a sum of $f$ over whole values (strict ends drop the end value), and an upper tail uses $P(X \ge a) = 1 - P(X \le a - 1)$.

Example: calls arrive at $12$ per hour. The chance of exactly $2$ calls in $10$ minutes uses $\lambda = 12 \times \frac{10}{60} = 2$, so $P(X = 2) = \dfrac{2^2 e^{-2}}{2!} \approx 0.2707$.

---

## CDF tables
:: role=tutorial kp=poisson-cumulative

A CDF table lists $F(x) = P(X \le x)$, and each entry is the one before plus $f(x)$. Single value: $P(X = x) = F(x) - F(x-1)$. Range: $P(a < X \le b) = F(b) - F(a)$. Upper tail: $P(X > a) = 1 - F(a)$. Convert strictness first, since the count is a whole number.

Example: with $F(3) = 0.6472$ and $F(5) = 0.9161$ for $\text{Po}(3)$, $P(3 < X \le 5) = 0.9161 - 0.6472 = 0.2689$.

---

## Mean and variance
:: role=tutorial kp=poisson-mean-variance

$E[X] = \text{Var}[X] = \lambda$ and $\text{SD}[X] = \sqrt{\lambda}$. Means scale with the length of the interval. Either the mean or the variance tells you $\lambda$.

Example: if a count has variance $9$ then $\lambda = 9$, the mean is $9$ and $\text{SD}[X] = 3$.
