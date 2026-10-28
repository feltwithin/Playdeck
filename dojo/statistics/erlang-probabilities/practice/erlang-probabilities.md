:: id=erlang-probabilities-01 kp=erlang-probabilities d=1 section=erlang-probabilities-sec1
? Events arrive as a steady random stream. Let $T$ be the time until the $3$rd event, and let $N$ be the number of events in the interval $[0, x]$. Which event is the same as $\{T > x\}$?

1. $N \le 2$
2. $N \ge 3$
3. $N = 3$
4. $N \le 3$
5. $N \ge 2$

**Correct:** 1

**Solution:**
**Step:** The $3$rd event happens after time $x$ exactly when it has not yet happened by time $x$. The events counted by $N$ are those in $[0, x]$, so "the $3$rd event has not happened yet" means fewer than $3$ events so far.
**Step:** "Fewer than $3$" is $N \le 2$, so option 1 is right.
**Step:** The option $N \ge 3$ is the opposite event, $\{T \le x\}$. The options $N = 3$ and $N \le 3$ allow the $3$rd event to have happened, and $N \ge 2$ mixes up the counts. Check with $r = 1$: $T > x$ means $N = 0$, which is $N \le r - 1$.

---

:: id=erlang-probabilities-02 kp=erlang-probabilities d=1 section=erlang-probabilities-sec1
? Events arrive at a rate of $3$ per hour. Let $T$ be the time in hours until the $2$nd event. Find $P(T > 1)$. Round to 4 decimal places.

**Answer:** 0.1991
**Tolerance:** 0.0005

**Solution:**
**Step:** The $2$nd event comes after time $1$ exactly when at most $1$ event happens in $[0, 1]$: $P(T > x) = P(N \le r - 1)$ with $r = 2$ and $N \sim \text{Poisson}(\lambda x)$.
**Step:** $\mu = 3\times1 = 3$, so $P(N \le 1) = e^{-3}(1 + 3) = 4e^{-3}$.
**Step:** $4\times0.049787 \approx 0.1991$. Check: the mean wait for $2$ events is $\tfrac23$ hour, so waiting more than an hour is not likely.

---

:: id=erlang-probabilities-03 kp=erlang-probabilities d=1 section=erlang-probabilities-sec1
? Events arrive at a rate of $2$ per hour. Let $T$ be the time in hours until the **first** event. Find $P(T > 0.5)$. Round to 4 decimal places.

**Answer:** 0.3679
**Tolerance:** 0.0005

**Solution:**
**Step:** With $r = 1$ the rule $P(T > x) = P(N \le r-1)$ says $P(T > x) = P(N = 0)$, no events in $[0, x]$.
**Step:** $\mu = 2\times0.5 = 1$, and $P(N = 0) = e^{-1} \approx 0.3679$.
**Step:** This is the exponential survival probability $e^{-\lambda x} = e^{-1}$, as it should be, since $\Gamma(1, \lambda)$ is the exponential distribution.

---

:: id=erlang-probabilities-04 kp=erlang-probabilities d=2 section=erlang-probabilities-sec1
? Events arrive at a rate of $4$ per hour. Let $T$ be the time in hours until the $3$rd event. Find $P(T > 1)$. Round to 4 decimal places.

**Answer:** 0.2381
**Tolerance:** 0.0005

**Solution:**
**Step:** $T > 1$ means fewer than $3$ events in $[0, 1]$, so $P(T > 1) = P(N \le 2)$ with $N \sim \text{Poisson}(\mu)$.
**Step:** $\mu = \lambda x = 4\times1 = 4$.
**Step:** $P(N \le 2) = e^{-4}\left(1 + 4 + \tfrac{4^2}{2}\right) = 13\,e^{-4}$.
**Step:** $13\times0.018316 \approx 0.2381$. Check: three events at rate $4$ take about $\tfrac34$ of an hour, so waiting past one hour is unlikely, and $0.24$ agrees.

---

:: id=erlang-probabilities-05 kp=erlang-probabilities d=2 section=erlang-probabilities-sec1
? Events arrive at a rate of $2$ per minute. Let $T$ be the time in minutes until the $4$th event. Find $P(T > 2)$. Round to 4 decimal places.

**Answer:** 0.4335
**Tolerance:** 0.0005

**Solution:**
**Step:** The $4$th event comes after time $2$ exactly when at most $3$ events happen in $[0, 2]$, so $P(T > 2) = P(N \le 3)$.
**Step:** $\mu = 2\times2 = 4$, so $N \sim \text{Poisson}(4)$.
**Step:** $P(N \le 3) = e^{-4}\left(1 + 4 + 8 + \tfrac{64}{6}\right) = 23.667\,e^{-4}$.
**Step:** $23.667\times0.018316 \approx 0.4335$. Check: the mean wait is $\tfrac42 = 2$ minutes, the cutoff, and a probability a bit under a half is typical for a right-skewed wait.

---

:: id=erlang-probabilities-06 kp=erlang-probabilities d=2 section=erlang-probabilities-sec1
? Customers arrive at $5$ per hour. Let $T$ be the time until the $2$nd customer. Find the probability that the $2$nd customer arrives **after** the first $30$ minutes. Round to 4 decimal places.

**Answer:** 0.2873
**Tolerance:** 0.0005

**Solution:**
**Step:** The rate is $5$ per **hour**, so the time must be in hours. $30$ minutes is $x = 0.5$ hours. "After the first $30$ minutes" means $T > 0.5$.
**Step:** $T > 0.5$ means at most $1$ customer in $[0, 0.5]$. $\mu = 5\times0.5 = 2.5$ and $N \sim \text{Poisson}(2.5)$.
**Step:** $P(N \le 1) = e^{-2.5}(1 + 2.5) = 3.5\,e^{-2.5}$.
**Step:** $3.5\times0.082085 \approx 0.2873$. Using $x = 30$ with the rate per hour is the trap: it would give $\mu = 150$.

---

:: id=erlang-probabilities-07 kp=erlang-probabilities d=3 section=erlang-probabilities-sec1
? Events arrive at a rate of $1$ per minute. Let $T$ be the time in minutes until the $5$th event. Find $P(T > 4)$. Round to 4 decimal places.

**Answer:** 0.6288
**Tolerance:** 0.0005

**Solution:**
**Step:** The $5$th event comes after minute $4$ exactly when at most $4$ events happen in $[0, 4]$, so $P(T > 4) = P(N \le 4)$.
**Step:** $\mu = 1\times4 = 4$ and $N \sim \text{Poisson}(4)$.
**Step:** Add the five terms $\tfrac{4^k}{k!}$ for $k = 0, \dots, 4$: $1 + 4 + 8 + 10.667 + 10.667 = 34.333$.
**Step:** $P(N \le 4) = 34.333\,e^{-4} \approx 34.333\times0.018316 \approx 0.6288$.
**Step:** Check: the mean wait for $5$ events is $5$ minutes, and $4$ minutes is below it, so a probability above one half is right.

---

:: id=erlang-probabilities-08 kp=erlang-probabilities d=2 section=erlang-probabilities-sec1
? Let $T$ be the time until the $r$th event of a steady random stream, and let $N$ be the number of events in $[0, x]$. Which statements are true?

I. $P(T > x) = P(N \le r - 1)$.

II. $P(T > x) = P(N \ge r)$.

III. $P(T \le x) = P(N \ge r)$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I: $T > x$ means the $r$th event has not happened by time $x$, so fewer than $r$ events have occurred. That is $N \le r - 1$. True.
**Step:** Statement II says $T > x$ is the same as $N \ge r$. But $N \ge r$ means $r$ or more events already happened, so the $r$th event is in $[0, x]$ and $T \le x$. False.
**Step:** Statement III: $T \le x$ means the $r$th event happened by $x$, so at least $r$ events occurred, $N \ge r$. True, and it is the complement of I.
**Step:** I and III are true, so the answer is option 3.

---

:: id=erlang-probabilities-09 kp=erlang-probabilities d=1 section=erlang-probabilities-sec2
? Events arrive at a rate of $1$ per minute. Let $T$ be the time in minutes until the $2$nd event. Find $P(T \le 2)$. Round to 4 decimal places.

**Answer:** 0.5940
**Tolerance:** 0.0005

**Solution:**
**Step:** By the complement rule $P(T \le x) = 1 - P(T > x)$, and $P(T > x) = P(N \le r - 1)$ where $N \sim \text{Poisson}(\lambda x)$.
**Step:** Here $r = 2$ and $\mu = 1\times2 = 2$. $P(N \le 1) = e^{-2}(1 + 2) = 3e^{-2} \approx 0.4060$.
**Step:** $P(T \le 2) = 1 - 0.4060 = 0.5940$.

---

:: id=erlang-probabilities-10 kp=erlang-probabilities d=2 section=erlang-probabilities-sec2
? Events arrive at a rate of $0.5$ per minute. Let $T$ be the time in minutes until the $3$rd event. Find $P(T \le 8)$. Round to 4 decimal places.

**Answer:** 0.7619
**Tolerance:** 0.0005

**Solution:**
**Step:** $P(T \le x) = 1 - P(N \le r - 1)$ for $N \sim \text{Poisson}(\lambda x)$. Here $r = 3$, $x = 8$, $\lambda = 0.5$.
**Step:** $\mu = 0.5\times8 = 4$. $P(N \le 2) = e^{-4}(1 + 4 + 8) = 13e^{-4} \approx 0.2381$.
**Step:** So $P(T \le 8) = 1 - 0.2381 = 0.7619$.
**Step:** Check: the mean wait for $3$ events is $\tfrac{3}{0.5} = 6$ minutes, and $8$ minutes is above it, so more than half is right.

---

:: id=erlang-probabilities-11 kp=erlang-probabilities d=2 section=erlang-probabilities-sec2
? Calls arrive at $3$ per hour. Let $T$ be the time in hours until the $4$th call. Find the probability that the $4$th call arrives within the first hour. Round to 4 decimal places.

**Answer:** 0.3528
**Tolerance:** 0.0005

**Solution:**
**Step:** "Within the first hour" means $T \le 1$. The $4$th call arrived by time $1$ when at least $4$ calls came, which is the complement of $N \le 3$.
**Step:** $\mu = 3\times1 = 3$. $P(N \le 3) = e^{-3}\left(1 + 3 + 4.5 + 4.5\right) = 13e^{-3} \approx 0.6472$.
**Step:** $P(T \le 1) = 1 - 0.6472 = 0.3528$. Check: the mean wait for $4$ calls is $\tfrac43$ hour, longer than an hour, so a probability below one half is right.

---

:: id=erlang-probabilities-12 kp=erlang-probabilities d=3 section=erlang-probabilities-sec2
? Jobs arrive at a rate of $10$ per hour. Let $T$ be the time until the $3$rd job. Find the probability that the $3$rd job arrives within the first $30$ minutes. Round to 4 decimal places.

**Answer:** 0.8753
**Tolerance:** 0.0005

**Solution:**
**Step:** The rate is per hour, so use hours: $30$ minutes is $x = 0.5$. We want $P(T \le 0.5) = 1 - P(N \le 2)$, with $r = 3$.
**Step:** $\mu = 10\times0.5 = 5$, so $N \sim \text{Poisson}(5)$.
**Step:** $P(N \le 2) = e^{-5}\left(1 + 5 + 12.5\right) = 18.5\,e^{-5} \approx 18.5\times0.0067379 \approx 0.1247$.
**Step:** $P(T \le 0.5) = 1 - 0.1247 = 0.8753$. Check: the mean wait for $3$ jobs is $0.3$ hours, less than the cutoff, so a high probability is expected.

---

:: id=erlang-probabilities-13 kp=erlang-probabilities d=3 section=erlang-probabilities-sec2
? Events arrive at a rate of $1$ per minute. Let $T$ be the time until the $3$rd event. Find $P(T \le E[T])$. Round to 4 decimal places.

**Answer:** 0.5768
**Tolerance:** 0.0005

**Solution:**
**Step:** For an Erlang variable $E[T] = \dfrac r\lambda$. With $r = 3$ and $\lambda = 1$, $E[T] = 3$ minutes. So we want $P(T \le 3)$.
**Step:** $P(T \le 3) = 1 - P(N \le 2)$ with $\mu = 1\times3 = 3$.
**Step:** $P(N \le 2) = e^{-3}(1 + 3 + 4.5) = 8.5\,e^{-3} \approx 0.4232$, so $P(T \le 3) = 1 - 0.4232 = 0.5768$.
**Step:** Check: it is a little above one half. The Erlang density is skewed to the right, so its median lies below its mean and more than half of the probability lies below the mean.

---

:: id=erlang-probabilities-14 kp=erlang-probabilities d=4 section=erlang-probabilities-sec2
? Events arrive at a rate of $2$ per hour. Let $T$ be the time in hours until the $5$th event. Find $P(T \le E[T])$. Round to 4 decimal places.

**Answer:** 0.5595
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean of an Erlang variable is $E[T] = \dfrac r\lambda = \dfrac52 = 2.5$ hours, so we need $P(T \le 2.5)$.
**Step:** $\mu = \lambda x = 2\times2.5 = 5$. $T \le 2.5$ means at least $5$ events, the complement of $N \le 4$ with $N \sim \text{Poisson}(5)$.
**Step:** $P(N \le 4) = e^{-5}\left(1 + 5 + 12.5 + 20.833 + 26.042\right) = 65.375\,e^{-5} \approx 0.4405$.
**Step:** $P(T \le 2.5) = 1 - 0.4405 = 0.5595$. Check: a little above one half, as in the right-skewed case.

---

:: id=erlang-probabilities-15 kp=erlang-probabilities d=4 section=erlang-probabilities-sec2
? Let $T$ be the time until the $2$nd event of a stream with some rate $\lambda > 0$. Find $P(T > E[T])$. Round to 4 decimal places. The answer does not depend on $\lambda$.

**Answer:** 0.4060
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean of $T$ is $E[T] = \dfrac r\lambda = \dfrac2\lambda$. So $P(T > E[T])$ means $x = \dfrac2\lambda$.
**Step:** The Poisson mean is $\mu = \lambda x = \lambda\cdot\dfrac2\lambda = 2$. The rate cancels, which is why no value of $\lambda$ is given.
**Step:** $P(T > x) = P(N \le 1)$ with $N \sim \text{Poisson}(2)$: $e^{-2}(1 + 2) = 3e^{-2} \approx 0.4060$.
**Step:** Check: just under one half, and consistent with the right-skewed shape.

---

:: id=erlang-probabilities-16 kp=erlang-probabilities d=2 section=erlang-probabilities-sec3
? Events arrive at a rate of $1$ per minute. Let $T$ be the time in minutes until the $2$nd event. Find $P(2 < T < 4)$. Round to 4 decimal places.

**Answer:** 0.3144
**Tolerance:** 0.0005

**Solution:**
**Step:** For an interval, $P(a < T < b) = P(T > a) - P(T > b)$. Here $a = 2$, $b = 4$, $r = 2$, and each term is $P(N \le 1)$ for the right Poisson mean.
**Step:** At $x = 2$, $\mu = 2$ and $P(T > 2) = e^{-2}(1 + 2) = 3e^{-2} \approx 0.4060$.
**Step:** At $x = 4$, $\mu = 4$ and $P(T > 4) = e^{-4}(1 + 4) = 5e^{-4} \approx 0.0916$.
**Step:** Subtract: $0.4060 - 0.0916 = 0.3144$.

---

:: id=erlang-probabilities-17 kp=erlang-probabilities d=3 section=erlang-probabilities-sec3
? Events arrive at a rate of $1$ per minute. Let $T$ be the time in minutes until the $3$rd event. Find $P(2 < T < 5)$. Round to 4 decimal places.

**Answer:** 0.5520
**Tolerance:** 0.0005

**Solution:**
**Step:** Split the interval: $P(2 < T < 5) = P(T > 2) - P(T > 5)$, and $P(T > x) = P(N \le 2)$ for $r = 3$, with $\mu = x$ here.
**Step:** At $x = 2$: $P(N \le 2) = e^{-2}(1 + 2 + 2) = 5e^{-2} \approx 0.6767$.
**Step:** At $x = 5$: $P(N \le 2) = e^{-5}(1 + 5 + 12.5) = 18.5e^{-5} \approx 0.1247$.
**Step:** The difference is $0.6767 - 0.1247 = 0.5520$. Check: both survival probabilities are below $1$ and decrease with $x$, so the difference is smaller than the first.

---

:: id=erlang-probabilities-18 kp=erlang-probabilities d=3 section=erlang-probabilities-sec3
? Events arrive at a rate of $0.5$ per minute. Let $T$ be the time in minutes until the $2$nd event. Find $P(2 < T < 8)$. Round to 4 decimal places.

**Answer:** 0.6442
**Tolerance:** 0.0005

**Solution:**
**Step:** $P(2 < T < 8) = P(T > 2) - P(T > 8)$. Each term is $P(N \le 1)$ with $\mu = 0.5x$ because $r = 2$.
**Step:** At $x = 2$, $\mu = 1$: $P(N \le 1) = e^{-1}(1 + 1) = 2e^{-1} \approx 0.7358$.
**Step:** At $x = 8$, $\mu = 4$: $P(N \le 1) = e^{-4}(1 + 4) = 5e^{-4} \approx 0.0916$.
**Step:** Subtract: $0.7358 - 0.0916 = 0.6442$.

---

:: id=erlang-probabilities-19 kp=erlang-probabilities d=4 section=erlang-probabilities-sec3
? Events arrive at a rate of $1.5$ per hour. Let $T$ be the time in hours until the $4$th event. Find $P(2 < T < 4)$. Round to 4 decimal places.

**Answer:** 0.4960
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $P(2 < T < 4) = P(T > 2) - P(T > 4)$ with $r = 4$, so each term is $P(N \le 3)$ for $\mu = 1.5x$.
**Step:** At $x = 2$, $\mu = 3$: $P(N \le 3) = e^{-3}(1 + 3 + 4.5 + 4.5) = 13e^{-3} \approx 0.6472$.
**Step:** At $x = 4$, $\mu = 6$: $P(N \le 3) = e^{-6}(1 + 6 + 18 + 36) = 61e^{-6} \approx 0.1512$.
**Step:** Subtract: $0.6472 - 0.1512 = 0.4960$. Check: the two means differ, so the two Poisson distributions differ. The larger $x$ gives the smaller survival probability.

---

:: id=erlang-probabilities-20 kp=erlang-probabilities d=5 section=erlang-probabilities-sec3
? Events arrive at a rate of $1$ per minute. Let $T$ be the time in minutes until the $2$nd event. Given that $T > 1$, find $P(T > 3 \mid T > 1)$. Round to 4 decimal places.

**Answer:** 0.2707
**Tolerance:** 0.0005

**Solution:**
**Step:** The conditional probability is $P(T > 3 \mid T > 1) = \dfrac{P(T > 3)}{P(T > 1)}$, because $T > 3$ already implies $T > 1$.
**Step:** At $x = 1$, $\mu = 1$: $P(T > 1) = P(N \le 1) = 2e^{-1} \approx 0.7358$. At $x = 3$, $\mu = 3$: $P(T > 3) = 4e^{-3} \approx 0.1991$.
**Step:** The ratio is $\dfrac{4e^{-3}}{2e^{-1}} = 2e^{-2} \approx 0.2707$.
**Step:** Compare with $P(T > 2) = 3e^{-2} \approx 0.4060$, the probability of waiting $2$ more minutes from the start. They differ, so the Erlang distribution has **no** memoryless property: having already waited $1$ minute changes the odds. Only the exponential ($r = 1$) forgets the past.
**Step:** Check: both factors come from the same formula, and the answer is a probability, so it lies between $0$ and $1$.

---

:: id=erlang-probabilities-21 kp=erlang-probabilities d=4 section=erlang-probabilities-sec1
? Events arrive at a rate of $2$ per hour. Let $T$ be the time in hours until the $r$th event, where $r$ is a whole number, and $P(T > 1) \approx 0.6767$. Find $r$.

**Answer:** 3

**Solution:**
**Step:** Here we know the probability and need $r$. In $P(T > 1) = P(N \le r - 1)$, the count is $N \sim \text{Poisson}(\mu)$ with $\mu = 2\times1 = 2$. So we look for the $r$ whose cumulative Poisson probability is $0.6767$.
**Step:** The Poisson$(2)$ pmf is $e^{-2}\cdot\left(1, 2, 2, \tfrac43, \dots\right)$, with $e^{-2} \approx 0.1353$. So $P(N \le 0) = 0.1353$ and $P(N \le 1) = 3e^{-2} = 0.4060$.
**Step:** $P(N \le 2) = 5e^{-2} \approx 0.6767$, which matches. So $r - 1 = 2$ and $r = 3$.
**Step:** The cumulative values keep increasing, so only one $r$ matches. Do not answer $2$, the largest count: $r$ is one more.

---

:: id=erlang-probabilities-22 kp=erlang-probabilities d=3 section=erlang-probabilities-sec1
? Events arrive at a rate of $2$ per hour. Let $T$ be the time in hours until the $6$th event. Find $P(T > 2)$. Round to 4 decimal places.

**Answer:** 0.7851
**Tolerance:** 0.0005

**Solution:**
**Step:** The $6$th event comes after time $2$ when at most $5$ events happen in $[0, 2]$: $P(T > 2) = P(N \le 5)$.
**Step:** $\mu = 2\times2 = 4$. The terms $\dfrac{4^k}{k!}$ for $k = 0, \dots, 5$ are $1,\ 4,\ 8,\ 10.667,\ 10.667,\ 8.533$, which add up to $42.867$.
**Step:** $P(N \le 5) = 42.867\,e^{-4} \approx 42.867\times0.018316 \approx 0.7851$.
**Step:** Check: the mean wait for $6$ events is $3$ hours, so waiting past $2$ hours is likely, and $0.79$ agrees.

---

:: id=erlang-probabilities-23 kp=erlang-probabilities d=3 section=erlang-probabilities-sec2
? $T$ is the time until the $3$rd event of a stream with rate $\lambda$. Which expression equals $P(T \le x)$?

1. $1 - e^{-\lambda x}\left(1 + \lambda x + \dfrac{(\lambda x)^2}{2}\right)$
2. $e^{-\lambda x}\left(1 + \lambda x + \dfrac{(\lambda x)^2}{2}\right)$
3. $1 - e^{-\lambda x}\left(1 + \lambda x\right)$
4. $1 - e^{-\lambda x}\left(1 + \lambda x + (\lambda x)^2\right)$
5. $1 - e^{-\lambda x}\left(1 + \lambda x + \dfrac{(\lambda x)^2}{2} + \dfrac{(\lambda x)^3}{6}\right)$

**Correct:** 1

**Solution:**
**Step:** For the $3$rd event, $P(T > x) = P(N \le 2)$ with $N \sim \text{Poisson}(\lambda x)$, so $P(T \le x) = 1 - P(N \le 2)$.
**Step:** The Poisson terms are $P(N = k) = \dfrac{e^{-\lambda x}(\lambda x)^k}{k!}$, so $P(N \le 2) = e^{-\lambda x}\left(1 + \lambda x + \dfrac{(\lambda x)^2}{2}\right)$ with $2! = 2$ under the square.
**Step:** Option 1 is exactly $1 - P(N \le 2)$. Option 2 is $P(T > x)$, the other side of the complement. Option 3 stops at $k = 1$ and so is the $r = 2$ formula.
**Step:** Option 4 forgets the factor $\tfrac1{2!}$ on the last term. Option 5 includes $k = 3$ and so is the $r = 4$ formula.

---

:: id=erlang-probabilities-24 kp=erlang-probabilities d=3 section=erlang-probabilities-sec3
? Calls arrive at $9$ per hour. Let $T$ be the time until the $3$rd call. Find the probability that the $3$rd call arrives between $10$ and $30$ minutes after opening. Round to 4 decimal places.

**Answer:** 0.6353
**Tolerance:** 0.0005

**Solution:**
**Step:** The rate is per hour, so convert the times: $10$ minutes is $\tfrac16$ hour and $30$ minutes is $\tfrac12$ hour. We want $P\left(\tfrac16 < T < \tfrac12\right) = P\left(T > \tfrac16\right) - P\left(T > \tfrac12\right)$.
**Step:** At $x = \tfrac16$, $\mu = 9\times\tfrac16 = 1.5$: $P(N \le 2) = e^{-1.5}\left(1 + 1.5 + 1.125\right) = 3.625\,e^{-1.5} \approx 0.8089$.
**Step:** At $x = \tfrac12$, $\mu = 4.5$: $P(N \le 2) = e^{-4.5}\left(1 + 4.5 + 10.125\right) = 15.625\,e^{-4.5} \approx 0.1736$.
**Step:** Subtract: $0.8089 - 0.1736 = 0.6353$. Check: most of the probability sits between the two times, since the mean wait for $3$ calls is $\tfrac13$ hour, which is $20$ minutes.
