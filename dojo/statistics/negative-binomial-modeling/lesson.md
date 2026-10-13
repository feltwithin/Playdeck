---
topic: negative-binomial-modeling
title: Modeling With the Negative Binomial Distribution
order: 215
kps:
  - key: negative-binomial-modeling
    title: Recognising negative binomial situations and computing their probabilities in context
    prerequisites: [negative-binomial/negative-binomial-pmf, geometric-modeling/geometric-modeling]
    from: [negative-binomial-pmf]
---

# Lesson: full
:: id=negative-binomial-modeling-lesson minutes=20 title="Modeling With the Negative Binomial Distribution"

## When is a count negative binomial?
:: role=tutorial kp=negative-binomial-modeling

A negative binomial model fits a variable when all of these hold:

- we repeat a trial with two outcomes, success or failure,
- the trials are **independent**,
- the success probability $p$ is the **same** on every trial, and
- we count the trials **until the $r$-th success**, for a number $r$ fixed in advance.

With $r = 1$ this is the geometric case. A fixed number of trials with a count of successes is binomial, not negative binomial: there the trials are fixed and the successes vary, here the successes are fixed and the trials vary.

Once a story fits, name the variable ("$X$ = the number of serves until the 3rd ace"), read off $r$ and $p$, and write $X \sim \text{NB}(r, p)$. Then use the PMF

$$f(x) = \binom{x-1}{r-1}(1-p)^{x-r}p^{r}, \qquad x = r, r+1, \dots$$

for one value, a sum of terms for a bounded interval, and the complement for an unbounded one.

---

## Example: which variables are negative binomial?
:: role=example kp=negative-binomial-modeling id=negative-binomial-modeling-sec1

Which of these random variables can be modeled as negative binomial?

I. The number of test runs needed to see the $3$rd failure.

II. The number of failures among $12$ test runs.

III. The sum of the numbers shown by two dice.

**Step 1: the test.** A negative binomial variable counts independent trials **up to the $r$-th success**, with a fixed $r$ and the same success probability each time.

**Step 2: statement I.** Runs are the trials, a failure is the success we wait for, and $r = 3$. This fits.

**Step 3: statement II.** The number of runs is fixed and we count successes. That is binomial, not negative binomial.

**Step 4: statement III.** A sum of two dice is not a count of trials until anything. It does not fit.

**Step 5: answer.** I only.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-5
? Which of these random variables can be modeled as negative binomial?

I. The number of cables inspected until $4$ faulty ones are found.

II. The number of faulty cables among $30$ inspected.

III. The number of calls an operator handles until the $2$nd complaint.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A negative binomial variable counts trials until the $r$-th success. Statement I counts cables until the $4$th fault, so $r = 4$ and it fits. Statement II counts faults among a fixed number, so it is binomial and does not fit. Statement III counts calls until the $2$nd complaint, so $r = 2$ and it fits. I and III only, option 3.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-5b
? Which of these random variables can be modeled as negative binomial?

I. The number of times a die shows a $3$ in $10$ rolls.

II. The number of customers until the $2$nd one who buys a coffee.

III. The number of surveys sent until the $5$th response arrives.

1. II only
2. III only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Look for "count the trials until the $r$-th success". Statement I counts successes in $10$ fixed rolls, so it is binomial, not negative binomial. Statement II counts customers until the $2$nd buyer, so $r = 2$: it fits. Statement III counts surveys until the $5$th response, so $r = 5$: it fits. II and III only, option 4.

---

## Example: a negative binomial probability in context
:: role=example kp=negative-binomial-modeling id=negative-binomial-modeling-sec2

A QA tester inspects boards until the 2nd failure. Each board fails with probability $0.2$, independently. What is the probability that the 2nd failure is on the 6th board? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of boards inspected until the $2$nd failure. Each board is a trial with success (failure of the board) probability $p = 0.2$, so $X \sim \text{NB}(2, 0.2)$.

**Step 2: recall the PMF.** $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ with $r = 2$ and $1 - p = 0.8$.

**Step 3: substitute $x = 6$.** One failure is placed among the first $5$ boards, and there are $4$ passing boards:

$$P(X = 6) = \binom{5}{1}(0.8)^{4}(0.2)^{2} = 5 \times 0.4096 \times 0.04 = 0.08192 \approx 0.0819.$$

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-6
? A fair die is rolled repeatedly. What is the probability that the 3rd even number appears on the 5th roll?

**Answer:** 0.1875

**Solution:**
**Step:** An even number has probability $p = 0.5$, so the roll of the $3$rd even number is $X \sim \text{NB}(3, 0.5)$. Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** $P(X = 5) = \dbinom{4}{2}(0.5)^{2}(0.5)^{3} = 6 \times \tfrac{1}{32} = 0.1875$.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-6b
? Each sales call converts with probability $0.3$, independently. What is the probability that the 3rd conversion happens on the 7th call? Round to $4$ decimal places.

**Answer:** 0.0972
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the call of the $3$rd conversion, so $X \sim \text{NB}(3, 0.3)$ with $f(x) = \dbinom{x-1}{2}(0.7)^{x-3}(0.3)^{3}$.
**Step:** For $x = 7$: $\dbinom{6}{2} = 15$, so $P(X = 7) = 15 \times 0.7^{4}\times 0.3^{3} = 15\times 0.2401\times 0.027 = 0.0972405 \approx 0.0972$.

---

## Example: a negative binomial interval in context
:: role=example kp=negative-binomial-modeling id=negative-binomial-modeling-sec3

Using the same tester (each board fails with probability $0.2$), what is the probability that the 2nd failure occurs between the 5th and the 7th board, inclusive? Round to $4$ decimal places.

**Step 1: model it.** $X \sim \text{NB}(2, 0.2)$, and "between the 5th and 7th, inclusive" means $X \in \{5, 6, 7\}$.

**Step 2: PMF.** $f(x) = \dbinom{x-1}{1}(0.8)^{x-2}(0.2)^{2}$ with $0.2^2 = 0.04$.

**Step 3: evaluate each term.**

$$f(5) = 4(0.8)^{3}(0.04) = 0.08192$$

$$f(6) = 5(0.8)^{4}(0.04) = 0.08192$$

$$f(7) = 6(0.8)^{5}(0.04) = 0.0786432$$

**Step 4: add.** $P(5 \le X \le 7) = 0.2424832 \approx 0.2425$.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-7
? Each customer buys with probability $0.35$, independently. What is the probability that the 3rd buyer is among the 6th to 8th customers, inclusive? Round to $4$ decimal places.

**Answer:** 0.3370
**Tolerance:** 0.00005

**Solution:**
**Step:** $X \sim \text{NB}(3, 0.35)$ and the event is $X \in \{6, 7, 8\}$. Use $f(x) = \dbinom{x-1}{2}(0.65)^{x-3}(0.35)^{3}$, with $0.35^3 = 0.042875$.
**Step:** $f(6) = 10(0.274625)(0.042875) \approx 0.11775$, $f(7) = 15(0.17850625)(0.042875) \approx 0.11480$, $f(8) = 21(0.11602906)(0.042875) \approx 0.10447$. The sum is about $0.3370$.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-pmf-lesson-check-7b
? A striker scores on each shot with probability $0.69$, independently. What is the probability that the 4th goal comes on or before the 5th shot? Round to $4$ decimal places.

**Answer:** 0.5077
**Tolerance:** 0.00005

**Solution:**
**Step:** $X \sim \text{NB}(4, 0.69)$ and "on or before the $5$th shot" means $X \in \{4, 5\}$, with $f(x) = \dbinom{x-1}{3}(0.31)^{x-4}(0.69)^{4}$.
**Step:** $0.69^4 = 0.22667121$. Then $f(4) = 0.22667$ and $f(5) = 4(0.31)(0.22667) = 0.28108$. The sum is $0.50774 \approx 0.5077$.

---

## Example: a negative binomial tail in context
:: role=example kp=negative-binomial-modeling id=negative-binomial-modeling-sec4

A basketball player makes each free throw with probability $0.75$, independently. What is the probability that her $3$rd made free throw comes after her $4$th attempt? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of attempts until the $3$rd made throw. Each attempt succeeds with $p = 0.75$ and we wait for $r = 3$ successes, so $X \sim \text{NB}(3, 0.75)$.

**Step 2: see the problem.** "After the $4$th attempt" means $X > 4$, which has no upper limit. So we use the complement: $P(X > 4) = 1 - P(X \le 4)$. The $3$rd success needs at least $3$ attempts, so $X \le 4$ means $X \in \{3, 4\}$.

**Step 3: compute the complement.** With $f(x) = \dbinom{x-1}{2}(0.25)^{x-3}(0.75)^{3}$ and $0.75^{3} = 0.421875$:

$$f(3) = 1 \times 1 \times 0.421875 = 0.421875, \qquad f(4) = 3 \times 0.25 \times 0.421875 = 0.31640625.$$

**Step 4: subtract.** $P(X > 4) = 1 - (0.421875 + 0.31640625) = 1 - 0.73828125 = 0.26171875 \approx 0.2617$. She is a strong shooter, so needing more than $4$ attempts is fairly unlikely.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-modeling-lesson-check-4
? A telemarketer makes a sale on each call with probability $0.4$, independently. What is the probability that the $2$nd sale comes after the $3$rd call? Round to $4$ decimal places.

**Answer:** 0.648
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of calls until the $2$nd sale, so $X \sim \text{NB}(2, 0.4)$. "After the $3$rd call" means $X > 3$, so we use $P(X > 3) = 1 - P(X \le 3)$ with $X \in \{2, 3\}$.
**Step:** $f(2) = 0.4^{2} = 0.16$ and $f(3) = \dbinom{2}{1}(0.6)(0.4)^{2} = 0.192$. So $P(X > 3) = 1 - (0.16 + 0.192) = 1 - 0.352 = 0.648$.

---

:: role=check kp=negative-binomial-modeling id=negative-binomial-modeling-lesson-check-4b
? An inspector checks items until finding the $2$nd defective one. Each item is defective with probability $0.1$, independently. What is the probability that more than $4$ items must be checked? Round to $4$ decimal places.

**Answer:** 0.9477
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of items checked until the $2$nd defective, so $X \sim \text{NB}(2, 0.1)$. We want $P(X > 4) = 1 - P(X \le 4)$, and the complement covers $X \in \{2, 3, 4\}$.
**Step:** With $f(x) = (x-1)(0.9)^{x-2}(0.1)^{2}$: $f(2) = 0.01$, $f(3) = 2(0.9)(0.01) = 0.018$ and $f(4) = 3(0.81)(0.01) = 0.0243$.
**Step:** These sum to $0.0523$, so $P(X > 4) = 1 - 0.0523 = 0.9477$. Defects are rare, so the inspector almost always needs more than $4$ items.

---

# Lesson: recap
:: id=negative-binomial-modeling-recap minutes=3 title="Modeling with the negative binomial distribution: recap"

## Spotting a negative binomial variable
:: role=tutorial kp=negative-binomial-modeling

Negative binomial: independent trials, one success probability $p$, and we count trials **until the $r$-th success**. Fixed trials with a count of successes is binomial; $r = 1$ is geometric.

Name $X$, read $r$ and $p$, write $X \sim \text{NB}(r, p)$, then use the PMF, a sum of terms, or the complement. The smallest possible value is $x = r$.

---

## Example: a negative binomial probability in context
:: role=example kp=negative-binomial-modeling

A striker scores from a penalty with probability $0.8$. Let $X$ be the number of penalties until the 2nd goal, so $X \sim \text{NB}(2, 0.8)$. The 2nd goal comes on the 3rd penalty with probability $\dbinom{2}{1}(0.2)^{1}(0.8)^{2} = 0.256$.
