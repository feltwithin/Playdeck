---
topic: erlang-probabilities
title: Erlang probabilities from Poisson counts
order: 302
kps:
  - key: erlang-probabilities
    title: "Erlang probabilities without integrating: P(T > x) = P(N ≤ r − 1) for N ~ Poisson(λx), then P(T ≤ x) and P(a < T < b)"
    prerequisites: [gamma-distribution/gamma-distribution, poisson-cdf/poisson-cumulative, exponential-distribution/exponential-probabilities]
---

# Lesson: full
:: id=erlang-probabilities-lesson minutes=20 title="Erlang probabilities from Poisson counts"

## Waiting for the rth event is the same as counting
:: role=tutorial kp=erlang-probabilities

When the shape $r$ of a gamma distribution is a whole number, the distribution is called an **Erlang distribution**: $T \sim \Gamma(r, \lambda)$ is the time until the $r$th event of a stream with rate $\lambda$. In the last lesson we found probabilities by integrating $x^{r-1}e^{-\lambda x}$, which needs integration by parts $r - 1$ times. There is a far shorter way, because the same story can be told by **counting**.

Let $N$ be the number of events in the time interval $[0, x]$. For a steady random stream, $N \sim \text{Poisson}(\mu)$ with $\mu = \lambda x$. Now compare the two descriptions:

- The $r$th event has **not yet** happened by time $x$ ($T > x$)
- exactly when fewer than $r$ events have happened in $[0, x]$ ($N \le r - 1$).

So $\{T > x\} = \{N \le r-1\}$, and the Poisson pmf $P(N = k) = \dfrac{e^{-\mu}\mu^k}{k!}$ gives

$$P(T > x) = \sum_{k=0}^{r-1}\frac{e^{-\lambda x}(\lambda x)^k}{k!}.$$

For $r = 1$ this is $e^{-\lambda x}$, the exponential survival probability. Everything else follows from this one equality: $P(T \le x) = 1 - P(T > x)$, and for an interval $P(a < T < b) = P(T > a) - P(T > b)$.

---

## Example: the probability of waiting longer
:: role=example kp=erlang-probabilities id=erlang-probabilities-sec1

Events arrive at a rate of $2$ per hour. Let $T$ be the time in hours until the $3$rd event. Find $P(T > 1.5)$.

**Step 1: turn the wait into a count.** $T > 1.5$ means the $3$rd event has not arrived by $1.5$ hours, so at most $2$ events arrived in $[0, 1.5]$. Let $N$ be the number of events in that interval. Then $\{T > 1.5\} = \{N \le 2\}$.

**Step 2: find the Poisson mean.** $\mu = \lambda x = 2 \times 1.5 = 3$, so $N \sim \text{Poisson}(3)$.

**Step 3: add the three probabilities.** Using $P(N = k) = \dfrac{e^{-3}3^k}{k!}$:

$$P(N \le 2) = e^{-3}\left(1 + 3 + \frac{3^2}{2}\right) = 8.5\,e^{-3}.$$

**Step 4: evaluate.** $e^{-3} \approx 0.049787$, so $P(T > 1.5) \approx 8.5 \times 0.049787 \approx 0.4232$.

**Step 5: check.** The mean wait for $3$ events is $\tfrac32 = 1.5$ hours, which is exactly the cutoff. A probability near one half is sensible, a bit below because the Erlang density is skewed to the right.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-1a
? Events arrive at a rate of $4$ per hour. Let $T$ be the time in hours until the $2$nd event. Find $P(T > 0.5)$. Round to 4 decimal places.

**Answer:** 0.4060
**Tolerance:** 0.0005

**Solution:**
**Step:** $T > 0.5$ means fewer than $2$ events in $[0, 0.5]$, i.e. $N \le 1$ with $N \sim \text{Poisson}(\mu)$, $\mu = 4 \times 0.5 = 2$.
**Step:** $P(N \le 1) = e^{-2}(1 + 2) = 3e^{-2} \approx 3 \times 0.135335 = 0.4060$.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-1b
? Events arrive at a rate of $1.5$ per minute. Let $T$ be the time in minutes until the $4$th event. Find $P(T > 2)$. Round to 4 decimal places.

**Answer:** 0.6472
**Tolerance:** 0.0005

**Solution:**
**Step:** The $4$th event has not happened by time $2$ exactly when at most $3$ events happened in $[0, 2]$. The count is $N \sim \text{Poisson}(\mu)$ with $\mu = 1.5 \times 2 = 3$.
**Step:** $P(N \le 3) = e^{-3}\left(1 + 3 + \tfrac{9}{2} + \tfrac{27}{6}\right) = 13\,e^{-3} \approx 13\times0.049787 = 0.6472$.

---

## Example: the probability of waiting less
:: role=example kp=erlang-probabilities id=erlang-probabilities-sec2

A help desk receives $12$ calls per hour. Find the probability that the $3$rd call arrives within $15$ minutes of opening.

**Step 1: set up.** Use hours, so the rate is $\lambda = 12$ per hour and $x = 0.25$ hours. We want $P(T \le 0.25)$ for $T$ Erlang with $r = 3$.

**Step 2: use the complement.** $T \le x$ is the opposite of $T > x$, so $P(T \le 0.25) = 1 - P(T > 0.25)$. In words, the $3$rd call arrived by $0.25$ hours when **at least** $3$ calls came in $[0, 0.25]$, and that is the complement of "at most $2$".

**Step 3: the count.** $N \sim \text{Poisson}(\mu)$ with $\mu = 12\times0.25 = 3$.

**Step 4: compute.** $P(N \le 2) = 8.5\,e^{-3} \approx 0.4232$, so $P(T \le 0.25) = 1 - 0.4232 = 0.5768$.

**Step 5: check.** This is the answer to the same problem from the gamma lesson, but without any integral. The two methods agree.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-2a
? Orders arrive at $2.5$ per hour. Let $T$ be the time in hours until the $2$nd order. Find $P(T \le 1)$. Round to 4 decimal places.

**Answer:** 0.7127
**Tolerance:** 0.0005

**Solution:**
**Step:** The count in $[0, 1]$ is $N \sim \text{Poisson}(2.5)$. The $2$nd order has not arrived when $N \le 1$, and $P(T \le 1) = 1 - P(N \le 1)$.
**Step:** $P(N \le 1) = e^{-2.5}(1 + 2.5) = 3.5e^{-2.5} \approx 0.2873$, so $P(T \le 1) \approx 1 - 0.2873 = 0.7127$.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-2b
? Hits arrive at $3$ per minute. Let $T$ be the time in minutes until the $5$th hit. Find $P(T \le 2)$. Round to 4 decimal places.

**Answer:** 0.7149
**Tolerance:** 0.0005

**Solution:**
**Step:** $\mu = 3 \times 2 = 6$, and $T > 2$ means $N \le 4$ for $N \sim \text{Poisson}(6)$. The probability we want is $1 - P(N \le 4)$.
**Step:** $P(N \le 4) = e^{-6}\left(1 + 6 + 18 + 36 + 54\right) = 115\,e^{-6} \approx 0.2851$, so $P(T \le 2) \approx 1 - 0.2851 = 0.7149$.

---

## Example: waiting between two times
:: role=example kp=erlang-probabilities id=erlang-probabilities-sec3

Events arrive at a rate of $1$ per minute. Find the probability that the $2$nd event occurs between minute $1$ and minute $3$, i.e. $P(1 < T < 3)$.

**Step 1: split the interval.** The event "between $1$ and $3$" is "later than $1$ but not later than $3$", so $P(1 < T < 3) = P(T > 1) - P(T > 3)$. Both terms are of the kind we already know.

**Step 2: first term.** $x = 1$ gives $\mu = 1$, and $P(T > 1) = P(N \le 1) = e^{-1}(1 + 1) = 2e^{-1} \approx 0.7358$.

**Step 3: second term.** $x = 3$ gives $\mu = 3$, and $P(T > 3) = P(N \le 1) = e^{-3}(1 + 3) = 4e^{-3} \approx 0.1991$.

**Step 4: subtract.** $0.7358 - 0.1991 = 0.5366$.

**Step 5: check.** The two survival probabilities decrease with $x$, so the difference is positive, and it is smaller than the first term.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-3a
? Events arrive at $2$ per hour. Let $T$ be the time in hours until the $3$rd event. Find $P(1 < T < 2)$. Round to 4 decimal places.

**Answer:** 0.4386
**Tolerance:** 0.0005

**Solution:**
**Step:** $P(1 < T < 2) = P(T > 1) - P(T > 2)$. For $x = 1$, $\mu = 2$: $P(T > 1) = P(N \le 2) = e^{-2}(1 + 2 + 2) = 5e^{-2} \approx 0.6767$.
**Step:** For $x = 2$, $\mu = 4$: $P(T > 2) = e^{-4}(1 + 4 + 8) = 13e^{-4} \approx 0.2381$. So $P(1 < T < 2) \approx 0.6767 - 0.2381 = 0.4386$.

---

:: role=check kp=erlang-probabilities id=erlang-probabilities-lesson-check-3b
? Events arrive at $0.5$ per minute. Let $T$ be the time in minutes until the $2$nd event. Find $P(4 < T < 10)$. Round to 4 decimal places.

**Answer:** 0.3656
**Tolerance:** 0.0005

**Solution:**
**Step:** $P(4 < T < 10) = P(T > 4) - P(T > 10)$. At $x = 4$, $\mu = 2$: $P(T > 4) = P(N \le 1) = 3e^{-2} \approx 0.4060$.
**Step:** At $x = 10$, $\mu = 5$: $P(T > 10) = P(N \le 1) = 6e^{-5} \approx 0.0404$. The difference is $0.4060 - 0.0404 = 0.3656$.

---

# Lesson: recap
:: id=erlang-probabilities-recap minutes=3 title="Recap: Erlang probabilities"

## Count the events instead of integrating
:: role=tutorial kp=erlang-probabilities

If $T$ is the time until the $r$th event at rate $\lambda$, and $N \sim \text{Poisson}(\lambda x)$ counts the events in $[0, x]$, then

$$P(T > x) = P(N \le r-1),\qquad P(T \le x) = 1 - P(N \le r-1),\qquad P(a < T < b) = P(T > a) - P(T > b).$$

Always compute $\mu = \lambda x$ with the rate and the time in the same unit.

Fresh example: $r = 2$, $\lambda = 3$ per hour, $x = 1$: $\mu = 3$ and $P(T > 1) = 4e^{-3} \approx 0.1991$.
