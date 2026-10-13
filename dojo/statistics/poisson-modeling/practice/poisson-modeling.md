:: id=poisson-pmf-05 kp=poisson-modeling d=2 section=poisson-modeling-sec2
? A help desk receives on average $3$ urgent tickets per hour. Fill in the working for the probability of exactly $5$ urgent tickets in the next hour. Assume tickets arrive independently at a constant average rate.

**Template:** $P(X = 5) = \dfrac{\blank{3}^{\blank{5}}\, e^{-\blank{3}}}{\blank{5}!}$

**Solution:**
**Step:** Independent tickets arriving at a constant average rate, counted over a fixed interval, give a Poisson count. Its PMF is
$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!},$$
where $\lambda$ is the average count in the interval we ask about.
**Step:** The question is about one hour and the average is $3$ per hour, so $\lambda = 3$. We want exactly $x = 5$ tickets.
**Step:** The power of $\lambda$ and the factorial use $x = 5$, and $\lambda = 3$ appears both as the base and inside $e^{-\lambda}$.

---

:: id=poisson-pmf-06 kp=poisson-modeling d=2 section=poisson-modeling-sec2
? A writer finds on average $6$ typos per page, occurring independently at a constant average rate. What is the probability that the next page has exactly $4$ typos? Give $3$ decimal places.

**Answer:** 0.134
**Tolerance:** 0.0005

**Solution:**
**Step:** Typos occur independently at a steady rate and we count them on one page, so the count is Poisson. Its PMF is $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, where $\lambda$ is the mean count per page.
**Step:** The average is $6$ typos per page, so $X \sim \text{Po}(6)$. We want $x = 4$.
**Step:** $P(X = 4) = \dfrac{6^4 e^{-6}}{4!} = \dfrac{1296}{24}\, e^{-6} = 54\, e^{-6}$.
**Step:** With $e^{-6} \approx 0.0024788$ this is $54 \times 0.0024788 \approx 0.1339$, which is $0.134$ to $3$ decimal places.

---

:: id=poisson-pmf-07 kp=poisson-modeling d=2 section=poisson-modeling-sec2
? A factory finds on average $7$ bottles per hour with a crooked cap, occurring independently at a constant average rate. What is the probability of exactly $9$ crooked caps next hour? Give $4$ decimal places.

**Answer:** 0.1014
**Tolerance:** 0.00005

**Solution:**
**Step:** The crooked caps are independent events counted over a fixed hour at a constant average rate, so the count is Poisson with PMF $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** The mean per hour is $7$, so $X \sim \text{Po}(7)$, and we want $x = 9$.
**Step:** $P(X = 9) = \dfrac{7^9 e^{-7}}{9!} = \dfrac{40353607}{362880}\, e^{-7} \approx 111.20 \times 0.00091188$.
**Step:** The product is $\approx 0.1014$. It is close to the largest values of the PMF, which sit around the mean $7$, so the size is plausible.

---

:: id=poisson-pmf-08 kp=poisson-modeling d=2 section=poisson-modeling-sec2
? A coating line leaves on average $2.5$ blemishes per panel, independently and at a constant average rate. What is the probability that a panel has no blemishes at all? Give $4$ decimal places.

**Answer:** 0.0821
**Tolerance:** 0.00005

**Solution:**
**Step:** The blemish count per panel is Poisson, so $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ with $\lambda$ the mean count per panel. Here $\lambda = 2.5$.
**Step:** "No blemishes" means $x = 0$. Since $\lambda^0 = 1$ and $0! = 1$, the formula collapses to $P(X = 0) = e^{-\lambda}$.
**Step:** $P(X = 0) = e^{-2.5} \approx 0.0821$.

---

:: id=poisson-pmf-09 kp=poisson-modeling d=1 section=poisson-modeling-sec1
? Which of these counts could be modelled by a Poisson distribution?

I. The number of defects along a $50$ m cable.

II. The diameter of a bolt chosen at random.

III. The number of calls to a switchboard in a $5$-minute period.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** A Poisson count is the number of independent events in a fixed interval of time or space, occurring at a constant average rate, with no fixed maximum. Check each statement against that description.
**Step:** Statement I counts defects (events) along a length of cable (an interval of space), and defects can reasonably be independent with a steady average per metre. It fits.
**Step:** Statement II is a measurement of size, not a count of events. It does not fit.
**Step:** Statement III counts calls (events) in a $5$-minute window (an interval of time). It fits.
**Step:** Statements I and III fit, so the answer is "I and III only".

---

:: id=poisson-pmf-10 kp=poisson-modeling d=1 section=poisson-modeling-sec1
? Which of these counts could be modelled by a Poisson distribution?

I. The mass of a casting.

II. The number of birds landing at a feeder in an hour.

III. The number of potholes in one kilometre of road.

1. I only
2. I and III only
3. II and III only
4. I and II only
5. III only

**Correct:** 3

**Solution:**
**Step:** A Poisson count is the number of independent events in a fixed interval of time or space, at a constant average rate. Test each statement.
**Step:** Statement I is a mass, a measurement rather than a count of events. It does not fit.
**Step:** Statement II counts birds landing (events) in an hour (an interval of time). It fits.
**Step:** Statement III counts potholes (events) along one kilometre (an interval of space). It fits.
**Step:** Statements II and III fit, so the answer is "II and III only".

---

:: id=poisson-pmf-11 kp=poisson-modeling d=2 section=poisson-modeling-sec1
? Which of these counts could be modelled by a Poisson distribution?

I. The number of customers arriving at a bank between $9$ and $10$ am.

II. The number of red cards in a hand of $5$ dealt from a deck.

III. The number of failed bulbs among $8$ bulbs installed in a hallway.

1. I only
2. II only
3. III only
4. I and III only
5. None of them

**Correct:** 1

**Solution:**
**Step:** A Poisson count has no fixed number of trials: it counts events in an interval, and it could in principle take any value $0, 1, 2, \dots$. A count out of a fixed number of items has a maximum, which points to another distribution.
**Step:** Statement I counts arrivals (events) in a one-hour interval, with no maximum. It fits.
**Step:** Statement II counts red cards among exactly $5$, so the count cannot exceed $5$. It does not fit.
**Step:** Statement III counts failures among exactly $8$ bulbs, so it cannot exceed $8$. It does not fit.
**Step:** Only statement I fits, so the answer is "I only".

---

:: id=poisson-pmf-12 kp=poisson-modeling d=2 section=poisson-modeling-sec1
? Which of these counts could be modelled by a Poisson distribution?

I. The number of radioactive decays detected in one minute.

II. The number of heads in $12$ flips of a coin.

III. The number of misprints in a $200$-page manuscript.

1. II only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A Poisson count is the number of independent events in a fixed interval of time or space at a constant average rate, with no fixed maximum.
**Step:** Statement I counts decays (events) in one minute. It fits.
**Step:** Statement II counts heads among exactly $12$ flips, so it has a maximum of $12$ and is a fixed-trials (binomial) count. It does not fit.
**Step:** Statement III counts misprints (events) over the pages of a manuscript (an interval of space). It fits.
**Step:** Statements I and III fit, so the answer is "I and III only".

---

:: id=poisson-pmf-13 kp=poisson-modeling d=3 section=poisson-modeling-sec1
? Which of these counts could be modelled by a Poisson distribution?

I. The number of cars passing a point in an hour, when rush hour makes the rate climb steadily through that hour.

II. The number of emails received in a randomly chosen minute during a working day, at a steady average rate.

III. The number of aftershocks in the day after an earthquake, when one shock tends to trigger several more.

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** The Poisson model needs more than "a count of events in an interval". The events must also be **independent** of each other and must occur at a **constant average rate**. Check all three requirements for each statement.
**Step:** Statement I counts cars in an hour, but the rate climbs during that hour. The rate is not constant, so it does not fit.
**Step:** Statement II counts emails in a minute at a steady average rate, and emails from different senders can reasonably be independent. It fits.
**Step:** Statement III counts aftershocks, but one shock triggers others, so the events are not independent. It does not fit.
**Step:** Only statement II meets all the conditions, so the answer is "II only".

---

:: id=poisson-pmf-19 kp=poisson-modeling d=2 section=poisson-modeling-sec3
? A road gets on average $3.5$ potholes per kilometre, independently at a constant average rate. What is the probability that the next kilometre has fewer than $3$ potholes? Give $4$ decimal places.

**Answer:** 0.3208
**Tolerance:** 0.00005

**Solution:**
**Step:** The pothole count per kilometre is Poisson, so $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ with $\lambda = 3.5$, and probabilities of separate counts add.
**Step:** "Fewer than $3$" means $X < 3$, so $X \in \{0, 1, 2\}$.
**Step:** With $e^{-3.5} \approx 0.030197$: $f(0) \approx 0.03020$, $f(1) = 3.5e^{-3.5} \approx 0.10569$ and $f(2) = 6.125\,e^{-3.5} \approx 0.18496$.
**Step:** $P(X < 3) \approx 0.03020 + 0.10569 + 0.18496 = 0.32085 \approx 0.3208$.

---

:: id=poisson-pmf-25 kp=poisson-modeling d=3 section=poisson-modeling-sec4
? A call centre receives on average $7.5$ calls per minute during a promotion, independently and at a constant average rate. What is the probability of more than $2$ calls in the next minute? Give $4$ decimal places.

**Answer:** 0.9797
**Tolerance:** 0.00005

**Solution:**
**Step:** The call count per minute is Poisson with $\lambda = 7.5$. "More than $2$" has no upper end, so use the complement: $P(X > 2) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$.
**Step:** With $f(x) = \dfrac{7.5^x e^{-7.5}}{x!}$ and $e^{-7.5} \approx 0.00055308$: $f(0) \approx 0.00055$, $f(1) \approx 0.00415$ and $f(2) \approx 0.01556$. They add to $0.02026$.
**Step:** $P(X > 2) \approx 1 - 0.02026 = 0.97974 \approx 0.9797$.
**Step:** Check: the mean is $7.5$, far above $2$, so a probability very close to $1$ is expected.

---

:: id=poisson-pmf-26 kp=poisson-modeling d=3 section=poisson-modeling-sec4
? A runway sees on average $3.5$ bird strikes per month, independently and at a constant average rate. What is the probability of at least $5$ strikes next month? Give $4$ decimal places.

**Answer:** 0.2746
**Tolerance:** 0.00005

**Solution:**
**Step:** The count is Poisson with $\lambda = 3.5$. "At least $5$" is open ended, so use $P(X \ge 5) = 1 - P(X \le 4) = 1 - [f(0) + f(1) + f(2) + f(3) + f(4)]$.
**Step:** With $f(x) = \dfrac{3.5^x e^{-3.5}}{x!}$: $f(0) \approx 0.03020$, $f(1) \approx 0.10569$, $f(2) \approx 0.18496$, $f(3) \approx 0.21579$ and $f(4) \approx 0.18881$.
**Step:** Add the five values to get the probability of the complement: $P(X \le 4) \approx 0.72545$.
**Step:** $P(X \ge 5) \approx 1 - 0.72545 = 0.27455 \approx 0.2746$.

---

:: id=poisson-pmf-29 kp=poisson-modeling d=2 section=poisson-modeling-sec5
? A sensor logs on average $6$ glitches per hour, independently and at a constant average rate. What is the probability of exactly $3$ glitches in the next $20$ minutes? Give $4$ decimal places.

**Answer:** 0.1804
**Tolerance:** 0.00005

**Solution:**
**Step:** The Poisson parameter must be the average count **in the interval we ask about**, so scale the rate: $\lambda = (\text{rate}) \times (\text{length of interval})$.
**Step:** $20$ minutes is $\frac{1}{3}$ of an hour, so $\lambda = 6 \times \frac{20}{60} = 2$ and $X \sim \text{Po}(2)$.
**Step:** $P(X = 3) = \dfrac{2^3 e^{-2}}{3!} = \dfrac{8}{6}\, e^{-2} \approx 1.3333 \times 0.135335 \approx 0.1804$.
**Step:** Using $\lambda = 6$ would answer a question about a full hour, not $20$ minutes.

---

:: id=poisson-pmf-30 kp=poisson-modeling d=2 section=poisson-modeling-sec5
? A fibre has on average $1.2$ flaws per metre, independently and at a constant average rate. What is the probability of exactly $2$ flaws in a $2.5$ m length? Give $4$ decimal places.

**Answer:** 0.224
**Tolerance:** 0.00005

**Solution:**
**Step:** The Poisson rate must match the interval asked about, so scale it by the length: $\lambda = (\text{rate per metre}) \times (\text{length in metres})$.
**Step:** $\lambda = 1.2 \times 2.5 = 3$, so $X \sim \text{Po}(3)$.
**Step:** $P(X = 2) = \dfrac{3^2 e^{-3}}{2!} = 4.5\, e^{-3} \approx 4.5 \times 0.049787 \approx 0.2240$.
**Step:** The count over a $2.5$ m length has mean $3$, so a probability of about $0.22$ at $x = 2$, close to the mean, is believable.

---

:: id=poisson-pmf-31 kp=poisson-modeling d=3 section=poisson-modeling-sec5
? A printer jams on average $15$ times per hour of continuous printing, independently and at a constant average rate. What is the probability of at most $1$ jam in the next $20$ minutes? Give $4$ decimal places.

**Answer:** 0.0404
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale the rate to the interval first. $20$ minutes is $\frac{1}{3}$ of an hour, so $\lambda = 15 \times \frac{20}{60} = 5$ and $X \sim \text{Po}(5)$.
**Step:** "At most $1$" means $X \le 1$, so $X \in \{0, 1\}$ and we add $f(0) + f(1)$ with $f(x) = \dfrac{5^x e^{-5}}{x!}$.
**Step:** $f(0) = e^{-5} \approx 0.00674$ and $f(1) = 5e^{-5} \approx 0.03369$.
**Step:** $P(X \le 1) \approx 0.00674 + 0.03369 = 0.04043 \approx 0.0404$.

---

:: id=poisson-pmf-32 kp=poisson-modeling d=3 section=poisson-modeling-sec5
? A bridge sensor records on average $3$ overload events per day, independently and at a constant average rate. What is the probability of at least $5$ events over the next $2$ days? Give $4$ decimal places.

**Answer:** 0.7149
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval is $2$ days, so scale the daily rate: $\lambda = 3 \times 2 = 6$ and $X \sim \text{Po}(6)$.
**Step:** "At least $5$" is open ended, so use $P(X \ge 5) = 1 - P(X \le 4) = 1 - [f(0) + f(1) + f(2) + f(3) + f(4)]$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$.
**Step:** $f(0) \approx 0.00248$, $f(1) \approx 0.01487$, $f(2) \approx 0.04462$, $f(3) \approx 0.08924$ and $f(4) \approx 0.13385$. They add to $0.28506$.
**Step:** $P(X \ge 5) \approx 1 - 0.28506 = 0.71494 \approx 0.7149$.

---

:: id=poisson-pmf-33 kp=poisson-modeling d=4 section=poisson-modeling-sec5
? A web server gets on average $4$ failed requests per hour, independently and at a constant average rate. What is the probability of more than $2$ failed requests in the next $45$ minutes? Give $4$ decimal places.

**Answer:** 0.5768
**Tolerance:** 0.00005

**Solution:**
**Step:** The question is about $45$ minutes, so scale the hourly rate: $\lambda = 4 \times \frac{45}{60} = 3$ and $X \sim \text{Po}(3)$.
**Step:** "More than $2$" is open ended, so use the complement $P(X > 2) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$.
**Step:** With $f(x) = \dfrac{3^x e^{-3}}{x!}$: $f(0) \approx 0.04979$, $f(1) \approx 0.14936$ and $f(2) \approx 0.22404$. They add to $0.42319$.
**Step:** $P(X > 2) \approx 1 - 0.42319 = 0.57681 \approx 0.5768$.
**Step:** Skipping the scaling step and using $\lambda = 4$ would give a different answer, so name the interval before doing any arithmetic.

---

:: id=poisson-pmf-35 kp=poisson-modeling d=5 section=poisson-modeling-sec4
? A call line receives on average $1.5$ calls per hour, independently and at a constant average rate, and different hours are independent. What is the probability that there is at least one call in each of the next two hours? Give $4$ decimal places.

**Answer:** 0.6035
**Tolerance:** 0.00005

**Solution:**
**Step:** Two ideas are needed. For one hour the count is $X \sim \text{Po}(1.5)$. For two separate hours that are independent, the probability that both events happen is the product of the two probabilities.
**Step:** "At least one call" in an hour is $P(X \ge 1) = 1 - P(X = 0)$, using the complement.
**Step:** $P(X = 0) = e^{-1.5} \approx 0.22313$, so $P(X \ge 1) \approx 1 - 0.22313 = 0.77687$.
**Step:** The two hours are independent, so
$$P(\text{at least one in each hour}) = 0.77687^2 \approx 0.60353.$$
**Step:** The answer is $\approx 0.6035$. It is smaller than a single hour's $0.7769$, as it must be: demanding two things to happen can only lower the probability.

---

:: id=poisson-pmf-36 kp=poisson-modeling d=5 section=poisson-modeling-sec5
? A sensor logs on average $4$ events per hour, independently and at a constant average rate. What is the probability of exactly $2$ events in the first half hour and exactly $0$ events in the next half hour? Give $4$ decimal places.

**Answer:** 0.0366
**Tolerance:** 0.00005

**Solution:**
**Step:** Scale first. Each half hour is half the unit of time, so each has $\lambda = 4 \times \frac{1}{2} = 2$. Let $A \sim \text{Po}(2)$ be the count in the first half hour and $B \sim \text{Po}(2)$ the count in the second.
**Step:** Counts in non-overlapping intervals are independent, so $P(A = 2 \text{ and } B = 0) = P(A = 2) \cdot P(B = 0)$.
**Step:** $P(A = 2) = \dfrac{2^2 e^{-2}}{2!} = 2e^{-2} \approx 0.27067$.
**Step:** $P(B = 0) = e^{-2} \approx 0.13534$.
**Step:** Multiply: $0.27067 \times 0.13534 \approx 0.03663 \approx 0.0366$.
**Step:** Check: both events are fairly likely individually, but demanding a specific pair of counts shrinks the probability a lot, so a value of a few percent is sensible.

---

:: id=poisson-pmf-20 kp=poisson-modeling d=3 section=poisson-modeling-sec3
? A workshop averages $3$ tool failures per day, independently and at a constant average rate. What is the probability of between $2$ and $4$ failures, inclusive, tomorrow? Give $4$ decimal places.

**Answer:** 0.6161
**Tolerance:** 0.00005

**Solution:**
**Step:** The count of failures in a day is Poisson with $\lambda = 3$, so $f(x) = \dfrac{3^x e^{-3}}{x!}$. A "between" probability is the sum of $f$ over the allowed values.
**Step:** "Between $2$ and $4$, inclusive" means $X \in \{2, 3, 4\}$.
**Step:** With $e^{-3} \approx 0.049787$: $f(2) = 4.5e^{-3} \approx 0.22404$, $f(3) = 4.5e^{-3} \approx 0.22404$ and $f(4) = \dfrac{81}{24}e^{-3} \approx 0.16803$. Note that $f(2) = f(3)$ when $\lambda = 3$.
**Step:** The sum is $0.22404 + 0.22404 + 0.16803 = 0.61611 \approx 0.6161$.
