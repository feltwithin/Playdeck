---
topic: poisson
title: The Poisson Distribution
order: 230
kps:
  - key: poisson-pmf
    title: "The Poisson PMF: counting events in an interval"
    prerequisites: [discrete-random-variables/pmf]
---

# Lesson: full
:: id=poisson-lesson minutes=25 title="The Poisson Distribution"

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

# Lesson: recap
:: id=poisson-recap minutes=3 title="Poisson recap"

## The PMF and its probabilities
:: role=tutorial kp=poisson-pmf

For counts of independent events in an interval at a constant average rate, $X \sim \text{Po}(\lambda)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, where $\lambda$ is the average count in the interval. A range is a sum of $f$ over whole values (strict ends drop the end value), and an upper tail uses $P(X \ge a) = 1 - P(X \le a - 1)$.

Example: for $X \sim \text{Po}(2)$, $P(X = 2) = \dfrac{2^2 e^{-2}}{2!} \approx 0.2707$ and $P(X \ge 1) = 1 - f(0) = 1 - e^{-2} \approx 0.8647$.
