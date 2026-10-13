---
topic: binomial-modeling
title: Modeling With the Binomial Distribution
order: 202
kps:
  - key: binomial-modeling
    title: Recognising binomial situations and computing their probabilities in context
    prerequisites: [binomial/binomial-intervals, bernoulli-mean-variance/bernoulli-modeling]
    from: [binomial-pmf, binomial-cumulative]
---

# Lesson: full
:: id=binomial-modeling-lesson minutes=22 title="Modeling With the Binomial Distribution"

## When is a count binomial?
:: role=tutorial kp=binomial-modeling

A binomial model fits a count when all four of these hold:

- there is a **fixed** number $n$ of trials, decided in advance,
- each trial has two outcomes, success or failure,
- the trials are **independent**, and
- the success probability $p$ is the **same** on every trial.

Measurements (a weight, a time) are not counts of successes. A count with no upper limit, or "the number of tries until the first success", has no fixed $n$. Neither is binomial.

---

## Example: which variables are binomial?
:: role=example kp=binomial-modeling id=binomial-modeling-sec1

Which of these could be modeled as a binomial random variable?

I. The number of $6$s in $15$ rolls of a fair die.

II. The lifetimes, in hours, of $10$ batteries.

III. The number of defective airbags among $12$ cars chosen at random, if each airbag is defective with probability $0.02$, independently.

**Step 1: the conditions.** A binomial variable counts successes in a fixed number $n$ of independent trials, each with the same success probability $p$ and two outcomes.

**Step 2: statement I.** There are $n = 15$ rolls, each independent, each a "$6$" or not with $p = \tfrac16$. This is binomial.

**Step 3: statement II.** Lifetimes are measured quantities, not counts of successes. Not binomial.

**Step 4: statement III.** There are $n = 12$ cars, independent, each with the same $p = 0.02$. This is binomial.

**Step 5: answer.** I and III: "I and III only".

---

:: role=check kp=binomial-modeling id=binomial-pmf-lesson-check-9
? Which of these could be modeled as a binomial random variable?

I. The number of heads in $20$ tosses of a fair coin.

II. The weights of $8$ randomly chosen steel bars.

III. The number of times a sensor reads above its limit in $50$ independent readings, each above the limit with probability $0.1$.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that a binomial variable counts successes in a fixed number of independent trials with the same $p$. Statement I fits: $n = 20$ tosses, $p = \tfrac12$. Statement II is a set of weights, which are measurements, not a count of successes: no. Statement III fits: $n = 50$ readings, $p = 0.1$. So I and III, option 4.

---

:: role=check kp=binomial-modeling id=binomial-pmf-lesson-check-9b
? Which of these could be modeled as a binomial random variable?

I. The number of trials needed to get the first success.

II. The number of correct answers when a student guesses on $10$ four-option questions.

III. The number of orders processed per day, with no upper limit.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Recall that a binomial variable needs a **fixed** number $n$ of independent trials with the same $p$. Statement I has no fixed $n$: it stops at the first success, so it is not binomial. Statement III has no fixed number of trials either. Statement II has $n = 10$ guesses, each correct with $p = 0.25$: binomial. Only II fits, option 2.

---

## From words to a binomial model
:: role=tutorial kp=binomial-modeling

A word problem gives the model in disguise. Find it in three moves:

- **Define $X$** as the count the question asks about. Whatever is counted is the "success", even a failure or a defect.
- **Read $n$ and $p$.** $n$ is the number of trials; $p$ is the chance of one success, which you may have to work out (a die showing "$5$ or $6$" has $p = \tfrac13$).
- **Translate the words** into values of $X$: "exactly $3$" is $X = 3$, "at least $4$" is $X \ge 4$, "more than $2$" is $X \ge 3$, "at most $1$" is $X \le 1$.

Then the probability is a PMF value, or a sum of PMF values (by the complement when that is shorter).

---

## Example: modeling a count
:: role=example kp=binomial-modeling id=binomial-modeling-sec2

$90\%$ of units pass a final test. Eight units are tested. What is the probability that exactly $7$ pass? Round to $3$ decimal places.

**Step 1: define the variable.** Let $X$ be the number of units that pass among the eight. Each unit is a trial with two outcomes, and we assume they are independent with the same $p$.

**Step 2: parameters.** $n = 8$ trials and $p = 0.9$, so $X \sim B(8, 0.9)$. We want $P(X = 7)$.

**Step 3: apply the PMF.**

$$P(X = 7) = \binom{8}{7}\, 0.9^{7}\, 0.1^{1} = 8 \times 0.4782969 \times 0.1 \approx 0.383.$$

**Step 4: interpret.** About $38\%$ of the time, exactly one of the eight units fails. That is reasonable because with $p = 0.9$ the mean number of passes is $7.2$.

---

:: role=check kp=binomial-modeling id=binomial-pmf-lesson-check-10
? A fair coin is tossed $10$ times. Find the probability of exactly $4$ heads. Round to $3$ decimal places.

**Answer:** 0.205
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of heads. There are $n = 10$ independent tosses with $p = 0.5$, so $X \sim B(10, 0.5)$, and the PMF is $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $P(X = 4) = \dbinom{10}{4}\, 0.5^{4}\, 0.5^{6} = 210 \times 0.5^{10} = \dfrac{210}{1024} \approx 0.205$.

---

:: role=check kp=binomial-modeling id=binomial-pmf-lesson-check-10b
? Each of $6$ packets is lost independently with probability $0.15$. Find the probability that exactly $2$ are lost. Round to $3$ decimal places.

**Answer:** 0.176
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the number of lost packets. The trials are the $6$ packets and a "success" is a loss, so $n = 6$, $p = 0.15$ and $X \sim B(6, 0.15)$. Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $P(X = 2) = \dbinom{6}{2}\, 0.15^{2}\, 0.85^{4} = 15 \times 0.0225 \times 0.52200625 \approx 0.176$.

---

## Example: an "at least" question in words
:: role=example kp=binomial-modeling id=binomial-modeling-sec3

Each packet in a $5$-packet burst arrives intact with probability $0.8$, independently. What is the probability that at least $4$ arrive intact? Round to $4$ decimal places.

**Step 1: define the variable.** Let $X$ be the number of intact packets. Then $n = 5$ and $p = 0.8$, so $X \sim B(5, 0.8)$.

**Step 2: translate the words.** "At least $4$" means $X \ge 4$, so $X \in \{4, 5\}$. That is two terms, so we add directly.

**Step 3: add.**

$$P(X \ge 4) = \binom{5}{4}\, 0.8^{4}\, 0.2 + 0.8^{5} = 5 \times 0.4096 \times 0.2 + 0.32768 = 0.4096 + 0.32768 = 0.73728.$$

**Step 4: answer.** $P \approx 0.7373$.

---

:: role=check kp=binomial-modeling id=binomial-cumulative-lesson-check-4
? A server answers each request correctly with probability $0.9$, independently. Out of $6$ requests, what is the probability that at least $5$ are answered correctly? Round to $4$ decimal places.

**Answer:** 0.8857
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of correct answers, so $X \sim B(6, 0.9)$. "At least $5$" means $X \in \{5, 6\}$, and the PMF is $f(x) = \dbinom{6}{x} 0.9^x\, 0.1^{6-x}$.
**Step:** $f(5) = 6 \times 0.59049 \times 0.1 = 0.354294$ and $f(6) = 0.9^6 = 0.531441$. The sum is $0.885735 \approx 0.8857$.

---

:: role=check kp=binomial-modeling id=binomial-cumulative-lesson-check-4b
? A fair coin is tossed $8$ times. What is the probability of at least $6$ heads? Round to $4$ decimal places.

**Answer:** 0.1445
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of heads, $X \sim B(8, 0.5)$. "At least $6$" means $X \in \{6, 7, 8\}$.
**Step:** With $p = 0.5$, $f(x) = \dbinom{8}{x} / 256$, so $f(6) = 28/256$, $f(7) = 8/256$ and $f(8) = 1/256$. The sum is $\dfrac{37}{256} \approx 0.1445$.

---

## Example: a complement in words
:: role=example kp=binomial-modeling id=binomial-modeling-sec4

$5\%$ of resistors in a large lot are out of tolerance. A sample of $15$ is drawn. What is the probability that more than one is out of tolerance? Round to $4$ decimal places.

**Step 1: define the variable.** Let $X$ be the number out of tolerance. Then $X \sim B(15, 0.05)$, and "more than one" means $X \ge 2$.

**Step 2: choose the route.** That is $14$ terms, but the complement $X \in \{0, 1\}$ has two. So $P(X \ge 2) = 1 - [f(0) + f(1)]$.

**Step 3: compute.** $f(0) = 0.95^{15} \approx 0.463291$ and $f(1) = 15 \times 0.05 \times 0.95^{14} \approx 0.365755$, so $P(X \le 1) \approx 0.829047$.

**Step 4: subtract.** $P(X \ge 2) = 1 - 0.829047 = 0.170953 \approx 0.1710$.

---

:: role=check kp=binomial-modeling id=binomial-cumulative-lesson-check-5
? A fair die is rolled $9$ times. What is the probability of getting a $6$ on more than one roll? Round to $4$ decimal places.

**Answer:** 0.4573
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of sixes, so $X \sim B\left(9, \tfrac16\right)$. "More than one" is $X \ge 2$, which has eight terms, so we use $P(X \ge 2) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = \left(\tfrac56\right)^{9} \approx 0.19381$ and $f(1) = 9 \times \tfrac16 \times \left(\tfrac56\right)^{8} \approx 0.34885$. So $P(X \ge 2) = 1 - 0.54266 = 0.45734 \approx 0.4573$.

---

:: role=check kp=binomial-modeling id=binomial-cumulative-lesson-check-5b
? $3\%$ of welds in a large batch are defective. A sample of $30$ is inspected. What is the probability that at least $2$ are defective? Round to $4$ decimal places.

**Answer:** 0.2269
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of defective welds, $X \sim B(30, 0.03)$. "At least $2$" has many terms, so use $P(X \ge 2) = 1 - [f(0) + f(1)]$.
**Step:** $f(0) = 0.97^{30} \approx 0.40101$ and $f(1) = 30 \times 0.03 \times 0.97^{29} \approx 0.37206$. So $P(X \ge 2) = 1 - 0.77307 = 0.22693 \approx 0.2269$.

---

# Lesson: recap
:: id=binomial-modeling-recap minutes=4 title="Modeling with the binomial distribution: recap"

## Binomial models in context
:: role=tutorial kp=binomial-modeling

**Is it binomial?** A fixed number $n$ of independent trials, two outcomes each, the same $p$ every time, and $X$ counts the successes. Measurements, counts with no upper limit and "tries until the first success" are not binomial.

**Modeling.** Define $X$ as the count asked about, read $n$ and $p$ (work $p$ out from the story if needed), and turn the words into values of $X$. Then use the PMF, adding values for a range, or the complement when it is shorter.

---

## Example: "at least 2" out of 12
:: role=example kp=binomial-modeling

A machine jams on $10\%$ of runs, independently. In $12$ runs, $X \sim B(12, 0.1)$ counts jams. "At least $2$ jams" is $X \ge 2$, so $P(X \ge 2) = 1 - [f(0) + f(1)] \approx 1 - [0.2824 + 0.3766] = 0.3410$.
