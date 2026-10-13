---
topic: geometric-modeling
title: Modeling With the Geometric Distribution
order: 211
kps:
  - key: geometric-modeling
    title: Recognising geometric situations and computing their probabilities in context
    prerequisites: [geometric-and-negative-binomial/geometric-pmf, binomial-modeling/binomial-modeling]
    from: [geometric-pmf]
---

# Lesson: full
:: id=geometric-modeling-lesson minutes=20 title="Modeling With the Geometric Distribution"

## When is a count geometric?
:: role=tutorial kp=geometric-modeling

A geometric model fits a variable when all of these hold:

- we repeat a trial with two outcomes, success or failure,
- the trials are **independent**,
- the success probability $p$ is the **same** on every trial, and
- we count the trials **up to and including the first success**, then stop.

The last condition is what separates it from a binomial count. A binomial variable fixes the number of trials in advance and counts the successes. A geometric variable fixes the number of successes at one and counts the trials.

Once a story fits, name the variable ("$X$ = the number of tests until the first fault"), read off $p$, and write $X \sim \text{Geom}(p)$. From there the work is the same as before: the PMF for one value, a sum of PMF terms for a bounded interval, and the complement for an unbounded one.

---

## Example: which variables are geometric?
:: role=example kp=geometric-modeling id=geometric-modeling-sec1

Which of these random variables follow a geometric distribution?

I. The number of power cycles until a unit fails for the first time.

II. The number of defective chips among $20$ chips tested.

III. The number of wafers inspected until the first cracked wafer is found.

**Step 1: the test.** A geometric variable counts the independent trials needed to get the **first** success. It needs a repeated trial, one success probability, and a count that stops at the first success.

**Step 2: statement I.** Each power cycle is a trial, and we count cycles until the first failure. This fits.

**Step 3: statement II.** The number of trials is fixed at $20$ and we count successes. That is a binomial count, not a waiting time. It does not fit.

**Step 4: statement III.** Each wafer is a trial, and we count wafers until the first cracked one. This fits.

**Step 5: answer.** I and III only.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-5
? Which of these random variables follow a geometric distribution?

I. The number of welds with a defect among $50$ sampled welds.

II. The number of welds inspected until the first defective weld is found.

III. The diameter of a rivet, in millimetres.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A geometric variable counts independent trials up to and including the first success. Statement I counts defects among a fixed number of welds, which is a binomial count, so it does not fit. Statement II counts welds until the first defect, which is exactly a waiting time for the first success, so it fits. Statement III is a measurement, not a count of trials. Only II fits, option 2.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-5b
? Which of these random variables follow a geometric distribution?

I. The number of days until the first outage of a server.

II. The number of packets sent until the first one is lost.

III. The number of packets lost out of $100$ sent.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that a geometric variable is the number of independent trials until the first success. Statement I counts days until the first outage, with each day a trial: it fits. Statement II counts packets until the first loss: it fits. Statement III counts losses among a fixed $100$ packets, which is binomial, so it does not fit. I and II only, option 2.

---

## Example: a geometric probability in context
:: role=example kp=geometric-modeling id=geometric-modeling-sec2

On a production line, each die has a $5\%$ chance of being misaligned. What is the probability that the first misaligned die is the 6th one inspected? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of dies inspected until the first misaligned one. Each die is a Bernoulli trial with success (misaligned) probability $p = 0.05$, so $X \sim \text{Geom}(0.05)$.

**Step 2: recall the PMF.** $f(x) = (1-p)^{x-1}p = 0.95^{\,x-1}\times 0.05$.

**Step 3: substitute $x = 6$.** Five aligned dies come first, then one misaligned die:

$$P(X = 6) = 0.95^{5}\times 0.05 \approx 0.7738 \times 0.05 \approx 0.0387.$$

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-6
? Each capacitor has a $2\%$ chance of being leaky. What is the probability that the first leaky capacitor is the 8th one tested? Round to $4$ decimal places.

**Answer:** 0.0174
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of capacitors tested until the first leaky one. Each test is a trial with success probability $p = 0.02$, so $X \sim \text{Geom}(0.02)$ with PMF $f(x) = 0.98^{\,x-1}\times 0.02$.
**Step:** Seven good capacitors come first, then the leaky one: $P(X = 8) = 0.98^{7}\times 0.02 \approx 0.8681 \times 0.02 \approx 0.0174$.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-6b
? Each request to a server times out with probability $0.3$, independently. What is the probability that the first timeout happens on the 3rd request?

**Answer:** 0.147

**Solution:**
**Step:** Let $X$ be the number of requests until the first timeout, so $X \sim \text{Geom}(0.3)$ and $f(x) = 0.7^{\,x-1}\times 0.3$.
**Step:** Two requests succeed and the third times out: $P(X = 3) = 0.7^{2}\times 0.3 = 0.49 \times 0.3 = 0.147$.

---

## Example: a geometric interval in context
:: role=example kp=geometric-modeling id=geometric-modeling-sec3

A network link drops $6\%$ of its packets, independently. What is the probability that the first dropped packet is among the first $5$ packets sent? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of packets sent until the first drop. Then $X \sim \text{Geom}(0.06)$.

**Step 2: translate the words.** "Among the first $5$" means the first drop happens by packet $5$, so we want $P(X \le 5)$.

**Step 3: add the PMF values.** With $f(x) = 0.94^{\,x-1}\times 0.06$ we need $f(1) + f(2) + f(3) + f(4) + f(5)$:

$$P(X \le 5) = 0.06 + 0.0564 + 0.053016 + 0.04983504 + 0.0468449 \approx 0.2661.$$

**Step 4: check by the complement.** "No drop in the first $5$ packets" has probability $0.94^{5} \approx 0.7339$, and $1 - 0.7339 = 0.2661$, the same answer.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-7
? Each reading from a gauge is out of range with probability $0.1$, independently. What is the probability that the first out-of-range reading is among the first $4$ readings?

**Answer:** 0.3439

**Solution:**
**Step:** Let $X$ be the number of readings until the first out-of-range one, so $X \sim \text{Geom}(0.1)$. "Among the first $4$" means $X \le 4$.
**Step:** Add $f(1) + f(2) + f(3) + f(4)$ with $f(x) = 0.9^{\,x-1}\times 0.1$: $0.1 + 0.09 + 0.081 + 0.0729 = 0.3439$.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-7b
? Each trial of a protocol succeeds with probability $0.25$, independently. What is the probability that the first success happens within the first $3$ trials? Round to $4$ decimal places.

**Answer:** 0.5781
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the trial of the first success, so $X \sim \text{Geom}(0.25)$ and "within the first $3$" means $X \le 3$.
**Step:** The three terms are $0.25$, $0.1875$ and $0.140625$. Their sum is $0.578125 \approx 0.5781$.

---

## Example: a geometric tail in context
:: role=example kp=geometric-modeling id=geometric-modeling-sec4

About $9\%$ of the pages on a printer run have a flaw, independently. What is the probability that the first flawed page comes after the 4th page? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of pages until the first flaw, so $X \sim \text{Geom}(0.09)$. "After the 4th page" means $X > 4$.

**Step 2: use the complement.** The values $5, 6, 7, \dots$ never end, so $P(X > 4) = 1 - P(X \le 4)$.

**Step 3: compute the complement.** With $f(x) = 0.91^{\,x-1}\times 0.09$:

$$P(X \le 4) = 0.09 + 0.0819 + 0.074529 + 0.06782139 = 0.31425039.$$

**Step 4: subtract.** $P(X > 4) = 1 - 0.31425039 \approx 0.6857$.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-8
? Each solder joint is faulty with probability $0.15$, independently. What is the probability that the first faulty joint is found after the 5th joint? Round to $4$ decimal places.

**Answer:** 0.4437
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the joint number of the first fault, so $X \sim \text{Geom}(0.15)$. "After the 5th joint" means $X > 5$, which is infinite, so use $P(X > 5) = 1 - P(X \le 5)$.
**Step:** The five terms of $f(x) = 0.85^{\,x-1}\times 0.15$ are $0.15,\ 0.1275,\ 0.108375,\ 0.09211875,\ 0.0782809$. Their sum is $0.5562947$, so $P(X > 5) = 1 - 0.5562947 \approx 0.4437$.

---

:: role=check kp=geometric-modeling id=geometric-pmf-lesson-check-8b
? Each check of a circuit fails with probability $0.2$, independently. What is the probability that the first failure is on the 4th check or later?

**Answer:** 0.512

**Solution:**
**Step:** Let $X$ be the check on which the first failure happens, so $X \sim \text{Geom}(0.2)$. "The 4th check or later" means $X \ge 4$, so use $P(X \ge 4) = 1 - P(X \le 3)$.
**Step:** $f(1) + f(2) + f(3) = 0.2 + 0.16 + 0.128 = 0.488$, so $P(X \ge 4) = 1 - 0.488 = 0.512$.

---

# Lesson: recap
:: id=geometric-modeling-recap minutes=3 title="Modeling with the geometric distribution: recap"

## Spotting a geometric variable
:: role=tutorial kp=geometric-modeling

Geometric: independent trials, one success probability $p$, and we count trials **until the first success**. A fixed number of trials with a count of successes is binomial instead.

Name $X$, read $p$ from the story, write $X \sim \text{Geom}(p)$, then use $f(x) = (1-p)^{x-1}p$, a sum of terms, or the complement.

---

## Example: a geometric probability in context
:: role=example kp=geometric-modeling

Each call to a help line gets through with probability $0.3$. Let $X$ be the number of calls until one gets through, so $X \sim \text{Geom}(0.3)$. The first call to get through is the 3rd with probability $0.7^{2} \times 0.3 = 0.147$.
