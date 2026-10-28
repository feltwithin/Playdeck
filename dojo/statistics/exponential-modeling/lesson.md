---
topic: exponential-modeling
title: Modeling with the exponential distribution
order: 291
kps:
  - key: exponential-modeling
    title: "Modeling waits with Exp(λ): spot the situation, turn \"once every m\" into λ = 1/m, then use P(X < a), P(X > a), P(a < X < b) and the memoryless property in context"
    prerequisites: [exponential-distribution/exponential-probabilities, exponential-distribution/exponential-memoryless]
---

# Lesson: full
:: id=exponential-modeling-lesson minutes=18 title="Modeling with the exponential distribution"

## Events that arrive at random
:: role=tutorial kp=exponential-modeling

Many real events show up at random moments: calls to a help line, customers at a till, tremors under a fault line, flaws along a cable. A model that fits many of them is the **Poisson process**. It has two features:

- Events happen **independently**: one event does not make another more or less likely.
- Events happen at a **constant average rate**: the expected number of events per unit of time (or length) does not change.

For such events, the **amount of time (or distance) between two consecutive events** is an exponential random variable, $X \sim \text{Exp}(\lambda)$, where $\lambda$ is the rate. Its density is $\lambda e^{-\lambda x}$ for $x \ge 0$. You can think of it as the continuous cousin of the geometric distribution: "how long until the first success" instead of "how many trials until the first success".

The word that matters is **between**. The exponential variable measures a *wait*, a continuous amount. It is not a count of events in a period (a count is discrete, and belongs to the Poisson distribution), and it is not a quantity like a weight or a height, which has no events behind it.

---

## Example: which quantities are exponential?
:: role=example kp=exponential-modeling id=exponential-modeling-sec1

Which of these could be modeled by an exponential distribution?

I. The time between two consecutive texts arriving on a phone.

II. The number of texts that arrive in one hour.

III. The age of the phone's owner.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Step 1: recall what the exponential distribution models.** It models a continuous wait between events that occur independently at a constant average rate. So for each quantity we ask two questions: is it a wait or a distance between events, and are there events behind it?

**Step 2: statement I.** Texts arrive at random moments, roughly independently and at a steady rate, and the quantity is the time between two of them. That is exactly a wait between events, so I can be modeled by an exponential distribution.

**Step 3: statement II.** The number of texts in an hour is a count, a whole number. It is discrete, so it is not exponential. (Counts of events in a fixed period are what the Poisson distribution models.)

**Step 4: statement III.** A person's age is not a wait between events. There is no event stream with a constant rate behind it, so it is not exponential.

**Step 5: combine.** Only I qualifies, so the answer is option 1, "I only".

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-1a
? Which of these could be modeled by an exponential distribution?

I. The time between two consecutive lightning flashes during a steady storm.

II. The number of flashes in one hour of the storm.

III. The wind speed at noon.

1. I and II only
2. II only
3. III only
4. I only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The exponential distribution models a continuous wait (or distance) between events that happen independently at a constant average rate. Test each statement against that.
**Step:** I is the time between consecutive flashes: a wait between events, so it fits. II is a count of flashes, which is discrete, so it does not fit. III is a measurement with no events behind it, so it does not fit.
**Step:** Only I qualifies, so the answer is "I only". Check: the one statement that fits is the only one phrased as time *between* events.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-1b
? Which of these could be modeled by an exponential distribution?

I. The number of customers in a shop at 3 pm.

II. The distance between two consecutive flaws along a long roll of wire.

III. The time until the next customer reaches the till.

1. I only
2. III only
3. I and III only
4. II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** The exponential distribution models a continuous wait or gap between events occurring independently at a constant average rate. The "length" can be distance as well as time.
**Step:** I is a count at one moment, which is discrete, so it fails. II is a continuous distance between consecutive flaws, which fits. III is a continuous time until the next customer, which fits.
**Step:** II and III qualify, so the answer is "II and III only". Check: both qualifying statements are waits for the next event, one measured in length and one in time.

---

## From "once every m" to a rate
:: role=tutorial kp=exponential-modeling

To use the model you need $\lambda$, the rate: **events per unit of time**. Problems usually give it in one of two ways:

- "$k$ events per hour" means $\lambda = k$ per hour.
- "one event every $m$ minutes on average" means $\lambda = \dfrac{1}{m}$ per minute, because the mean wait of $\text{Exp}(\lambda)$ is $\dfrac1\lambda$.

**Keep the units consistent.** If $\lambda$ is per minute, every time in the problem must be in minutes. Convert the times (or the rate) before you integrate. A mismatch such as a rate per hour with a time in minutes gives a wrong exponent.

Once $\lambda$ is set, the probabilities are the ones you already know:

$$P(X < a) = 1 - e^{-\lambda a}, \qquad P(X > a) = e^{-\lambda a}, \qquad P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}.$$

---

## Example: the next event within a time
:: role=example kp=exponential-modeling id=exponential-modeling-sec2

A ferry ticket machine sells tickets continuously in time, independently, and at a constant average rate of one ticket every $8$ minutes. Find the probability that the next ticket is sold within the next $3$ minutes. Round the answer to $4$ decimal places.

**Step 1: choose the model.** Sales happen independently at a constant average rate, and we want the wait until the next one. So let $X$ be that wait in minutes, and use an exponential distribution.

**Step 2: find the rate.** One ticket every $8$ minutes means $\lambda = \dfrac18$ per minute, so $X \sim \text{Exp}\left(\dfrac18\right)$ with density $\dfrac18 e^{-x/8}$ for $x \ge 0$. The question's time is in minutes too, so the units agree.

**Step 3: write the probability.** "Within the next $3$ minutes" means $X < 3$:

$$P(X < 3) = \int_0^3 \tfrac18 e^{-x/8}\,dx = \Big[-e^{-x/8}\Big]_0^3 = 1 - e^{-3/8}.$$

**Step 4: evaluate.** $e^{-0.375} \approx 0.6873$, so $P(X < 3) \approx 1 - 0.6873 = 0.3127$.

**Step 5: check.** The mean wait is $8$ minutes and we ask about only $3$ of them, so a probability under one half is sensible.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-2a
? A bakery sells a sourdough loaf continuously in time, independently, and at a constant average rate of one loaf every $6$ minutes. Find the probability that the next loaf is sold between $2$ and $9$ minutes from now. Round the answer to $4$ decimal places.

**Answer:** 0.4934
**Tolerance:** 0.0001

**Solution:**
**Step:** Sales are independent at a constant rate, so the wait $X$ in minutes is exponential. One loaf per $6$ minutes gives $\lambda = \tfrac16$, and for $X \sim \text{Exp}(\lambda)$ we have $P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}$.
**Step:** Here $\lambda a = \tfrac26 = \tfrac13$ and $\lambda b = \tfrac96 = 1.5$, so $P = e^{-1/3} - e^{-1.5}$.
**Step:** $e^{-1/3} \approx 0.7165$ and $e^{-1.5} \approx 0.2231$, so $P \approx 0.7165 - 0.2231 = 0.4934$. Check: the mean wait is $6$, inside the interval, so a probability near one half fits.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-2b
? A help desk receives calls continuously in time, independently, and at a constant average rate of $4$ calls per hour. Find the probability that the next call arrives within the next $12$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.5507
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next call is exponential, and $P(X < a) = 1 - e^{-\lambda a}$. The rate is per hour but the time is in minutes, so first make the units agree: $4$ calls per hour is $\lambda = \tfrac{4}{60} = \tfrac1{15}$ per minute.
**Step:** Now $\lambda a = \tfrac{12}{15} = 0.8$, so $P(X < 12) = 1 - e^{-0.8}$.
**Step:** $e^{-0.8} \approx 0.4493$, so $P \approx 0.5507$. Check: the mean wait is $15$ minutes, so $12$ minutes covers a bit more than half of the probability.

---

## Example: the next event takes longer than a time
:: role=example kp=exponential-modeling id=exponential-modeling-sec3

A parcel locker is opened continuously in time, independently, and at a constant average rate of once every $20$ minutes. Find the probability that it takes more than $45$ minutes until the next opening. Round the answer to $4$ decimal places.

**Step 1: choose the model.** Openings are independent at a constant rate and we want a wait, so the wait $X$ in minutes is exponential.

**Step 2: find the rate.** Once every $20$ minutes gives $\lambda = \dfrac1{20}$ per minute, so $X \sim \text{Exp}\left(\dfrac1{20}\right)$. The times are in minutes, so the units agree.

**Step 3: write the probability.** "More than $45$ minutes" is the upper tail, so we integrate to infinity:

$$P(X > 45) = \int_{45}^{\infty} \tfrac1{20} e^{-x/20}\,dx = \Big[-e^{-x/20}\Big]_{45}^{\infty} = 0 + e^{-45/20} = e^{-2.25}.$$

**Step 4: evaluate.** $e^{-2.25} \approx 0.1054$.

**Step 5: check.** $45$ minutes is more than twice the mean wait of $20$, so the chance of waiting that long should be small, about one in ten.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-3a
? A radio telescope detects bursts continuously in time, independently, and at a constant average rate of $0.25$ bursts per hour. Find the probability that no burst occurs for at least $6$ hours. Round the answer to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.0001

**Solution:**
**Step:** "No burst for at least $6$ hours" means the wait $X$ until the next burst is at least $6$. For $X \sim \text{Exp}(\lambda)$, $P(X \ge a) = e^{-\lambda a}$.
**Step:** The rate is $\lambda = 0.25$ per hour and the time is in hours, so $\lambda a = 0.25 \cdot 6 = 1.5$.
**Step:** $P = e^{-1.5} \approx 0.2231$. Check: the mean wait is $\tfrac1{0.25} = 4$ hours, so $6$ hours is above the mean, and a bit under a quarter is right.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-3b
? A door counter registers a visitor continuously in time, independently, and at a constant average rate of one visitor every $90$ seconds. Find the probability that the next visitor takes more than $4$ minutes to arrive. Round the answer to $4$ decimal places.

**Answer:** 0.0695
**Tolerance:** 0.0001

**Solution:**
**Step:** The wait $X$ until the next visitor is exponential, and $P(X > a) = e^{-\lambda a}$. The mean wait is given in seconds and the question in minutes, so convert first: $4$ minutes is $240$ seconds.
**Step:** One visitor per $90$ seconds is $\lambda = \tfrac1{90}$ per second, so $\lambda a = \tfrac{240}{90} = \tfrac83$.
**Step:** $P = e^{-8/3} \approx 0.0695$. Check: $240$ seconds is nearly three times the mean wait of $90$ seconds, so a probability of a few percent is right.

---

## Using the memoryless property in context
:: role=tutorial kp=exponential-modeling

Often a problem says the wait has **already lasted a while**: "the user has been waiting $30$ seconds", "no catch for two hours". Because an exponential wait is memoryless, the time already spent does not matter. Only the **extra** time $t$ does:

$$P(X > s + t \mid X > s) = P(X > t) = e^{-\lambda t}, \qquad P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}.$$

So, in order: set the rate and the units, read the time already waited $s$ (and drop it), read the extra time $t$ that the question asks about, and then use $e^{-\lambda t}$ for "at least $t$ more" or $1 - e^{-\lambda t}$ for "within $t$ more".

---

## Example: waiting longer after a wait
:: role=example kp=exponential-modeling id=exponential-modeling-sec4

A bike dock receives returned bikes continuously in time, independently, and at a constant average rate of $3$ bikes per hour. You have already waited $12$ minutes for a bike to be returned. Find the probability that you wait at least $10$ more minutes. Round the answer to $4$ decimal places.

**Step 1: choose the model and the units.** The wait $X$ until a return is exponential. The question uses minutes, so convert the rate: $3$ per hour is $\lambda = \tfrac{3}{60} = 0.05$ per minute.

**Step 2: use the memoryless property.** For $X \sim \text{Exp}(\lambda)$, $P(X > s + t \mid X > s) = e^{-\lambda t}$. Here $s = 12$ is the wait already spent. It drops out of the answer, so it only matters that the extra time is $t = 10$.

**Step 3: apply the formula.** $\lambda t = 0.05 \cdot 10 = 0.5$, so

$$P(X > 22 \mid X > 12) = e^{-0.5} \approx 0.6065.$$

**Step 4: check.** This is the same as the chance that a brand-new wait lasts $10$ minutes. The mean wait is $20$ minutes, so lasting $10$ is more likely than not.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-4a
? A harbour ferry arrives continuously in time, independently, and at a constant average rate of one ferry every $25$ minutes. You have already waited $40$ minutes with no ferry. Find the probability that a ferry arrives within the next $15$ minutes. Round the answer to $4$ decimal places.

**Answer:** 0.4512
**Tolerance:** 0.0001

**Solution:**
**Step:** By the memoryless property, $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$, so the $40$ minutes already waited do not matter. The extra time is $t = 15$ minutes.
**Step:** One ferry per $25$ minutes gives $\lambda = \tfrac1{25}$ per minute, so $\lambda t = \tfrac{15}{25} = 0.6$.
**Step:** $P = 1 - e^{-0.6} \approx 1 - 0.5488 = 0.4512$. Check: this is the chance that a fresh wait is under $15$ minutes, against a mean of $25$, so a value under one half is right.

---

:: role=check kp=exponential-modeling id=exponential-modeling-lesson-check-4b
? A call queue connects callers continuously in time, independently, and at a constant average rate of $8$ callers per hour. A caller has been on hold for $5$ minutes. Find the probability that they wait at least $6$ more minutes. Round the answer to $4$ decimal places.

**Answer:** 0.4493
**Tolerance:** 0.0001

**Solution:**
**Step:** The memoryless property gives $P(X > s + t \mid X > s) = e^{-\lambda t}$, so the $5$ minutes already spent drop out, and the extra time is $t = 6$ minutes.
**Step:** The rate is per hour and the time is in minutes, so convert: $\lambda = \tfrac{8}{60}$ per minute, and $\lambda t = \tfrac{8}{60} \cdot 6 = 0.8$.
**Step:** $P = e^{-0.8} \approx 0.4493$. Check: the mean wait is $7.5$ minutes, and $6$ minutes is a little under that, so a bit under a half is right.

# Lesson: recap
:: id=exponential-modeling-recap minutes=4 title="Recap: modeling with the exponential distribution"

## Modeling waits
:: role=tutorial kp=exponential-modeling

The time or distance **between** consecutive events that occur independently at a constant average rate is $X \sim \text{Exp}(\lambda)$. Counts and ordinary measurements are not exponential.

Get $\lambda$ in the same unit as the question: $k$ events per hour is $\lambda = k$ per hour, and one event every $m$ minutes is $\lambda = \tfrac1m$ per minute. Then

$$P(X < a) = 1 - e^{-\lambda a}, \quad P(X > a) = e^{-\lambda a}, \quad P(a < X < b) = e^{-\lambda a} - e^{-\lambda b}.$$

If the wait has already lasted $s$, drop it: with $t$ the extra time, $P(X > s + t \mid X > s) = e^{-\lambda t}$ and $P(X \le s + t \mid X > s) = 1 - e^{-\lambda t}$.

Fresh example: buses arrive once every $10$ minutes. After $7$ minutes without a bus, the chance of at least $5$ more minutes is $e^{-5/10} = e^{-0.5} \approx 0.6065$.
