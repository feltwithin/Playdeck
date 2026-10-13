---
topic: geometric-and-negative-binomial
title: Geometric and Negative Binomial Distributions
order: 210
kps:
  - key: geometric-pmf
    title: "The geometric PMF: waiting for the first success"
    prerequisites: [binomial/binomial-pmf]
  - key: geometric-memoryless
    title: Tail probabilities and the memoryless property
    prerequisites: [geometric-pmf, conditional-probability/conditional-probability]
  - key: geometric-mean-variance
    title: Mean and variance of a geometric variable
    prerequisites: [geometric-pmf, mean-and-variance-of-rv/variance-of-rv]
  - key: negative-binomial-pmf
    title: "The negative binomial PMF: waiting for the r-th success"
    prerequisites: [geometric-pmf]
  - key: negative-binomial-mean-variance
    title: Mean and variance of a negative binomial variable
    prerequisites: [negative-binomial-pmf, geometric-mean-variance]
---

# Lesson: full
:: id=geometric-and-negative-binomial-lesson minutes=110 title="Geometric and Negative Binomial Distributions"

## Waiting for the first success
:: role=tutorial kp=geometric-pmf

The binomial distribution fixes the number of trials and counts the successes. Many engineering questions turn this around: we keep trying **until** the first success and count the trials. How many connection attempts until one gets through? How many chips are tested before the first defective one?

Suppose we run independent Bernoulli trials, each succeeding with the same probability $p$, and let $X$ be the trial on which the **first success** happens. For $X = x$ the first $x - 1$ trials must all fail and trial $x$ must succeed. The trials are independent, so we multiply:

$$f(x) = (1-p)^{x-1}\,p, \qquad x = 1, 2, 3, \dots$$

We write $X \sim \text{Geom}(p)$. There is no largest value of $x$, because the first success could take arbitrarily long. The success itself counts as a trial, so the smallest value is $1$.

---

## Example: the probability at a point
:: role=example kp=geometric-pmf id=geometric-pmf-sec1

A data link retries a transmission until it succeeds, and each attempt succeeds with probability $0.4$. Find the probability that the first success is on the 4th attempt.

**Step 1: model it.** Each attempt is a Bernoulli trial with success probability $p = 0.4$, and we count attempts up to and including the first success. So $X \sim \text{Geom}(0.4)$, and the question asks for $P(X = 4)$.

**Step 2: write the PMF.** For a geometric variable, $f(x) = (1-p)^{x-1}p$. Here $1 - p = 0.6$, so $f(x) = 0.6^{\,x-1}\times 0.4$.

**Step 3: substitute $x = 4$.** Three failures come first, then one success:

$$P(X = 4) = 0.6^{3} \times 0.4 = 0.216 \times 0.4 = 0.0864.$$

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-1
? Given $X \sim \text{Geom}(0.3)$, compute $P(X = 2)$.

**Answer:** 0.21

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$ the PMF is $f(x) = (1-p)^{x-1}p$: $x - 1$ failures, then one success. Here $p = 0.3$ and $1 - p = 0.7$.
**Step:** For $x = 2$ there is one failure and then the success, so $P(X = 2) = 0.7^{1}\times 0.3 = 0.21$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-1b
? Given $X \sim \text{Geom}(0.35)$, compute $P(X = 3)$. Round to $4$ decimal places.

**Answer:** 0.1479
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for $X \sim \text{Geom}(p)$ the PMF is $f(x) = (1-p)^{x-1}p$. With $p = 0.35$ we have $1 - p = 0.65$.
**Step:** For $x = 3$ there are two failures and then a success:
$$P(X = 3) = 0.65^{2}\times 0.35 = 0.4225 \times 0.35 = 0.147875 \approx 0.1479.$$

---

## The shape of the PMF, and why the total is 1
:: role=tutorial kp=geometric-pmf

![Stem plots of the geometric PMF for x = 1 to 10 with p = 0.9 (green, tall at x = 1), p = 0.5 (orange) and p = 0.2 (blue, long flat tail)](https://posh-nightingale-269.convex.site/dojo/figures/d58f939e484c54af.svg)

The graph shows three geometric PMFs. When $p$ is large, success usually comes early, so almost all the probability sits at $x = 1$ and $x = 2$. When $p$ is small, the probability is spread over a long tail of later trials.

Each value is the one before it times $1 - p$: $f(1) = p$, $f(2) = p(1-p)$, $f(3) = p(1-p)^2$, and so on. That is a **geometric sequence** with first term $p$ and ratio $1 - p$, which is where the distribution gets its name. A geometric series with ratio $|r| < 1$ adds up to $\dfrac{\text{first term}}{1 - r}$, so

$$\sum_{x=1}^{\infty} p(1-p)^{x-1} = \frac{p}{1-(1-p)} = \frac{p}{p} = 1,$$

as every PMF must.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-graph
? For $X \sim \text{Geom}(0.2)$, by what factor is each PMF value $f(x+1)$ smaller than the one before it? That is, find $\dfrac{f(x+1)}{f(x)}$.

**Answer:** 0.8

**Solution:**
**Step:** Recall that the PMF values form a geometric sequence, $f(x) = p(1-p)^{x-1}$, so the ratio of consecutive terms is the common ratio $1 - p$.
**Step:** With $p = 0.2$ the ratio is $1 - 0.2 = 0.8$. Check: $f(2)/f(1) = (0.8 \times 0.2)/0.2 = 0.8$.

---

## Example: a probability over a bounded interval, lower bound at the start
:: role=example kp=geometric-pmf id=geometric-pmf-sec2

For $X \sim \text{Geom}(0.45)$, compute $P(X < 4)$.

**Step 1: turn the inequality into a list of values.** $X$ starts at $1$ and "less than $4$" leaves out $4$, so $X \in \{1, 2, 3\}$. These outcomes cannot happen together, so we add their probabilities:

$$P(X < 4) = f(1) + f(2) + f(3).$$

**Step 2: evaluate each term.** With $f(x) = 0.55^{\,x-1}\times 0.45$:

$$f(1) = 0.45, \qquad f(2) = 0.55\times 0.45 = 0.2475, \qquad f(3) = 0.55^2\times 0.45 = 0.136125.$$

**Step 3: add.** $P(X < 4) = 0.45 + 0.2475 + 0.136125 = 0.833625 \approx 0.8336$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-2
? Given $X \sim \text{Geom}(0.5)$, compute $P(X \le 3)$. Give an exact fraction.

**Answer:** \frac{7}{8}

**Solution:**
**Step:** The values allowed by $X \le 3$ are $1, 2, 3$, so $P(X \le 3) = f(1) + f(2) + f(3)$ with $f(x) = 0.5^{\,x-1}\times 0.5 = 0.5^{x}$.
**Step:** Add: $\tfrac12 + \tfrac14 + \tfrac18 = \tfrac{4 + 2 + 1}{8} = \tfrac78$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-2b
? Given $X \sim \text{Geom}(0.15)$, compute $P(X \le 4)$. Round to $3$ decimal places.

**Answer:** 0.478
**Tolerance:** 0.0005

**Solution:**
**Step:** The values allowed by $X \le 4$ are $1, 2, 3, 4$, so $P(X \le 4) = f(1) + f(2) + f(3) + f(4)$ with $f(x) = 0.85^{\,x-1}\times 0.15$.
**Step:** The four terms are $0.15,\ 0.1275,\ 0.108375,\ 0.09211875$. Their sum is $0.47799375 \approx 0.478$.

---

## Example: a bounded interval whose lower bound is not the start
:: role=example kp=geometric-pmf id=geometric-pmf-sec3

For $X \sim \text{Geom}(0.2)$, compute $P(3 \le X \le 5)$.

**Step 1: list the values.** The interval includes both ends, so $X \in \{3, 4, 5\}$. We do not need $f(1)$ or $f(2)$ at all, because those values are outside the interval.

**Step 2: add the PMF values.** With $f(x) = 0.8^{\,x-1}\times 0.2$:

$$P(3 \le X \le 5) = 0.8^{2}(0.2) + 0.8^{3}(0.2) + 0.8^{4}(0.2) = 0.128 + 0.1024 + 0.08192.$$

**Step 3: total.** $P(3 \le X \le 5) = 0.31232 \approx 0.3123$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-3
? Given $X \sim \text{Geom}(0.5)$, compute $P(2 \le X \le 4)$. Give an exact fraction.

**Answer:** \frac{7}{16}

**Solution:**
**Step:** The interval includes both ends, so $X \in \{2, 3, 4\}$ and $P = f(2) + f(3) + f(4)$, with $f(x) = 0.5^{x}$.
**Step:** Add: $\tfrac14 + \tfrac18 + \tfrac1{16} = \tfrac{4 + 2 + 1}{16} = \tfrac{7}{16}$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-3b
? Given $X \sim \text{Geom}(0.3)$, compute $P(2 < X < 6)$. Round to $4$ decimal places.

**Answer:** 0.3219
**Tolerance:** 0.00005

**Solution:**
**Step:** Both ends are strict, so $2$ and $6$ are left out: $X \in \{3, 4, 5\}$. With $f(x) = 0.7^{\,x-1}\times 0.3$ we need $f(3) + f(4) + f(5)$.
**Step:** $f(3) = 0.147$, $f(4) = 0.1029$, $f(5) = 0.07203$. The sum is $0.32193 \approx 0.3219$.

---

## Example: an unbounded interval, using the complement
:: role=example kp=geometric-pmf id=geometric-pmf-sec4

For $X \sim \text{Geom}(0.35)$, compute $P(X > 3)$.

**Step 1: see the problem.** "More than $3$" includes $4, 5, 6, \dots$ forever, so we cannot add all of those terms.

**Step 2: use the complement.** The probabilities of all the values add to $1$, so $P(X > 3) = 1 - P(X \le 3)$, and $X \le 3$ has only three values.

**Step 3: compute the complement.** With $f(x) = 0.65^{\,x-1}\times 0.35$:

$$P(X \le 3) = 0.35 + 0.2275 + 0.147875 = 0.725375.$$

**Step 4: subtract.**

$$P(X > 3) = 1 - 0.725375 = 0.274625 \approx 0.2746.$$

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-4
? Given $X \sim \text{Geom}(0.2)$, compute $P(X \ge 3)$.

**Answer:** 0.64

**Solution:**
**Step:** "At least $3$" has infinitely many values, so use the complement: $P(X \ge 3) = 1 - P(X \le 2) = 1 - [f(1) + f(2)]$.
**Step:** With $f(x) = 0.8^{\,x-1}\times 0.2$ we get $f(1) + f(2) = 0.2 + 0.16 = 0.36$, so $P(X \ge 3) = 1 - 0.36 = 0.64$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-4b
? Given $X \sim \text{Geom}(0.1)$, compute $P(X > 6)$. Round to $4$ decimal places.

**Answer:** 0.5314
**Tolerance:** 0.00005

**Solution:**
**Step:** "More than $6$" is every value from $7$ on, so use $P(X > 6) = 1 - P(X \le 6)$ and add the six terms $f(1), \dots, f(6)$ of $f(x) = 0.9^{\,x-1}\times 0.1$.
**Step:** The terms are $0.1,\ 0.09,\ 0.081,\ 0.0729,\ 0.06561,\ 0.059049$, which add to $0.468559$. So $P(X > 6) = 1 - 0.468559 = 0.531441 \approx 0.5314$.

---

## Example: which variables are geometric?
:: role=example kp=geometric-pmf id=geometric-pmf-sec5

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

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-5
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

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-5b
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
:: role=example kp=geometric-pmf id=geometric-pmf-sec6

On a production line, each die has a $5\%$ chance of being misaligned. What is the probability that the first misaligned die is the 6th one inspected? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of dies inspected until the first misaligned one. Each die is a Bernoulli trial with success (misaligned) probability $p = 0.05$, so $X \sim \text{Geom}(0.05)$.

**Step 2: recall the PMF.** $f(x) = (1-p)^{x-1}p = 0.95^{\,x-1}\times 0.05$.

**Step 3: substitute $x = 6$.** Five aligned dies come first, then one misaligned die:

$$P(X = 6) = 0.95^{5}\times 0.05 \approx 0.7738 \times 0.05 \approx 0.0387.$$

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-6
? Each capacitor has a $2\%$ chance of being leaky. What is the probability that the first leaky capacitor is the 8th one tested? Round to $4$ decimal places.

**Answer:** 0.0174
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of capacitors tested until the first leaky one. Each test is a trial with success probability $p = 0.02$, so $X \sim \text{Geom}(0.02)$ with PMF $f(x) = 0.98^{\,x-1}\times 0.02$.
**Step:** Seven good capacitors come first, then the leaky one: $P(X = 8) = 0.98^{7}\times 0.02 \approx 0.8681 \times 0.02 \approx 0.0174$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-6b
? Each request to a server times out with probability $0.3$, independently. What is the probability that the first timeout happens on the 3rd request?

**Answer:** 0.147

**Solution:**
**Step:** Let $X$ be the number of requests until the first timeout, so $X \sim \text{Geom}(0.3)$ and $f(x) = 0.7^{\,x-1}\times 0.3$.
**Step:** Two requests succeed and the third times out: $P(X = 3) = 0.7^{2}\times 0.3 = 0.49 \times 0.3 = 0.147$.

---

## Example: a geometric interval in context
:: role=example kp=geometric-pmf id=geometric-pmf-sec7

A network link drops $6\%$ of its packets, independently. What is the probability that the first dropped packet is among the first $5$ packets sent? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of packets sent until the first drop. Then $X \sim \text{Geom}(0.06)$.

**Step 2: translate the words.** "Among the first $5$" means the first drop happens by packet $5$, so we want $P(X \le 5)$.

**Step 3: add the PMF values.** With $f(x) = 0.94^{\,x-1}\times 0.06$ we need $f(1) + f(2) + f(3) + f(4) + f(5)$:

$$P(X \le 5) = 0.06 + 0.0564 + 0.053016 + 0.04983504 + 0.0468449 \approx 0.2661.$$

**Step 4: check by the complement.** "No drop in the first $5$ packets" has probability $0.94^{5} \approx 0.7339$, and $1 - 0.7339 = 0.2661$, the same answer.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-7
? Each reading from a gauge is out of range with probability $0.1$, independently. What is the probability that the first out-of-range reading is among the first $4$ readings?

**Answer:** 0.3439

**Solution:**
**Step:** Let $X$ be the number of readings until the first out-of-range one, so $X \sim \text{Geom}(0.1)$. "Among the first $4$" means $X \le 4$.
**Step:** Add $f(1) + f(2) + f(3) + f(4)$ with $f(x) = 0.9^{\,x-1}\times 0.1$: $0.1 + 0.09 + 0.081 + 0.0729 = 0.3439$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-7b
? Each trial of a protocol succeeds with probability $0.25$, independently. What is the probability that the first success happens within the first $3$ trials? Round to $4$ decimal places.

**Answer:** 0.5781
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the trial of the first success, so $X \sim \text{Geom}(0.25)$ and "within the first $3$" means $X \le 3$.
**Step:** The three terms are $0.25$, $0.1875$ and $0.140625$. Their sum is $0.578125 \approx 0.5781$.

---

## Example: a geometric tail in context
:: role=example kp=geometric-pmf id=geometric-pmf-sec8

About $9\%$ of the pages on a printer run have a flaw, independently. What is the probability that the first flawed page comes after the 4th page? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of pages until the first flaw, so $X \sim \text{Geom}(0.09)$. "After the 4th page" means $X > 4$.

**Step 2: use the complement.** The values $5, 6, 7, \dots$ never end, so $P(X > 4) = 1 - P(X \le 4)$.

**Step 3: compute the complement.** With $f(x) = 0.91^{\,x-1}\times 0.09$:

$$P(X \le 4) = 0.09 + 0.0819 + 0.074529 + 0.06782139 = 0.31425039.$$

**Step 4: subtract.** $P(X > 4) = 1 - 0.31425039 \approx 0.6857$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-8
? Each solder joint is faulty with probability $0.15$, independently. What is the probability that the first faulty joint is found after the 5th joint? Round to $4$ decimal places.

**Answer:** 0.4437
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the joint number of the first fault, so $X \sim \text{Geom}(0.15)$. "After the 5th joint" means $X > 5$, which is infinite, so use $P(X > 5) = 1 - P(X \le 5)$.
**Step:** The five terms of $f(x) = 0.85^{\,x-1}\times 0.15$ are $0.15,\ 0.1275,\ 0.108375,\ 0.09211875,\ 0.0782809$. Their sum is $0.5562947$, so $P(X > 5) = 1 - 0.5562947 \approx 0.4437$.

---

:: role=check kp=geometric-pmf id=geometric-pmf-lesson-check-8b
? Each check of a circuit fails with probability $0.2$, independently. What is the probability that the first failure is on the 4th check or later?

**Answer:** 0.512

**Solution:**
**Step:** Let $X$ be the check on which the first failure happens, so $X \sim \text{Geom}(0.2)$. "The 4th check or later" means $X \ge 4$, so use $P(X \ge 4) = 1 - P(X \le 3)$.
**Step:** $f(1) + f(2) + f(3) = 0.2 + 0.16 + 0.128 = 0.488$, so $P(X \ge 4) = 1 - 0.488 = 0.512$.

---

## Surviving the first k trials
:: role=tutorial kp=geometric-memoryless

Adding terms and subtracting from $1$ works, but there is a much shorter way for the unbounded cases. The event $X > k$ means the first $k$ trials **all failed**. Each fails with probability $1 - p$ and the trials are independent, so

$$P(X > k) = (1-p)^{k}.$$

For "at least", shift by one: $X \ge k$ means the first $k - 1$ trials failed, so $P(X \ge k) = (1-p)^{k-1}$. No sum and no subtraction needed.

---

## Example: a tail probability
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec1

For $X \sim \text{Geom}(0.3)$, find $P(X > 4)$ and $P(X \ge 4)$.

**Step 1: the rule.** $P(X > k) = (1-p)^{k}$, because $X > k$ means the first $k$ trials all fail. Here $1 - p = 0.7$.

**Step 2: "more than 4".** $P(X > 4) = 0.7^{4} = 0.2401$.

**Step 3: "at least 4".** This means the first $3$ trials fail, so $P(X \ge 4) = 0.7^{3} = 0.343$.

**Step 4: check.** The two answers differ by $P(X = 4) = 0.7^3\times 0.3 = 0.1029$, and indeed $0.343 - 0.2401 = 0.1029$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-1
? For $X \sim \text{Geom}(0.5)$, find $P(X > 3)$.

**Answer:** 0.125

**Solution:**
**Step:** Recall that $X > k$ means the first $k$ trials all fail, so $P(X > k) = (1-p)^{k}$. With $p = 0.5$ and $k = 3$, $P(X > 3) = 0.5^{3} = 0.125$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-1b
? For $X \sim \text{Geom}(0.15)$, find $P(X \ge 3)$.

**Answer:** 0.7225

**Solution:**
**Step:** Recall that $X \ge k$ means the first $k - 1$ trials fail, so $P(X \ge k) = (1-p)^{k-1}$. Here $k = 3$ and $1 - p = 0.85$.
**Step:** $P(X \ge 3) = 0.85^{2} = 0.7225$.

---

## Having waited, the future looks the same
:: role=tutorial kp=geometric-memoryless

Suppose a unit has already survived $s$ trials, so $X > s$. What is the chance it survives $t$ **more** trials? That is the conditional probability

$$P(X > s + t \mid X > s) = \frac{P(X > s + t \text{ and } X > s)}{P(X > s)}.$$

If $X > s + t$ then $X > s$ automatically, so the numerator is just $P(X > s + t)$. Using the tail rule,

$$P(X > s + t \mid X > s) = \frac{(1-p)^{s+t}}{(1-p)^{s}} = (1-p)^{t} = P(X > t).$$

This is the **memoryless property**: the past $s$ failures do not change the chance of $t$ more. A geometric variable never "gets due" for a success.

---

## Example: applying the memoryless property
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec2

For $X \sim \text{Geom}(0.2)$, find $P(X > 7 \mid X > 4)$.

**Step 1: recall the definition.** $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Since $X > 7$ implies $X > 4$, the intersection is just $X > 7$.

**Step 2: use the tail rule on top and bottom.**

$$P(X > 7 \mid X > 4) = \frac{P(X > 7)}{P(X > 4)} = \frac{0.8^{7}}{0.8^{4}}.$$

**Step 3: simplify.** The ratio is $0.8^{3} = 0.512$.

**Step 4: connect it to the property.** This equals $P(X > 3)$, since $7 = 4 + 3$. Four failures already seen do not matter, only the $3$ new trials.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-2
? For $X \sim \text{Geom}(0.4)$, find $P(X > 9 \mid X > 5)$.

**Answer:** 0.1296

**Solution:**
**Step:** By the memoryless property, $P(X > s + t \mid X > s) = P(X > t)$. Here $s = 5$ and $s + t = 9$, so $t = 4$.
**Step:** $P(X > 4) = (1 - 0.4)^{4} = 0.6^{4} = 0.1296$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-2b
? For $X \sim \text{Geom}(0.1)$, find $P(X > 12 \mid X > 3)$. Round to $4$ decimal places.

**Answer:** 0.3874
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > s + t \mid X > s) = P(X > t)$. With $s = 3$ and $s + t = 12$, we get $t = 9$.
**Step:** $P(X > 9) = 0.9^{9} \approx 0.3874$. Equivalently, $0.9^{12}/0.9^{3} = 0.9^{9}$.

---

## Example: the memoryless property in context
:: role=example kp=geometric-memoryless id=geometric-memoryless-sec3

A connection attempt succeeds with probability $0.25$, independently. The first $5$ attempts have all failed. What is the probability that the next $3$ attempts also all fail? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the attempt of the first success, so $X \sim \text{Geom}(0.25)$. We know $X > 5$ and we want $X > 8$, so we need $P(X > 8 \mid X > 5)$.

**Step 2: apply the memoryless property.** $P(X > 5 + 3 \mid X > 5) = P(X > 3)$, the same as starting fresh.

**Step 3: compute.** $P(X > 3) = 0.75^{3} = 0.421875 \approx 0.4219$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-3
? A relay closes on each try with probability $0.5$, independently. The first $6$ tries have all failed. What is the probability that it closes within the next $2$ tries?

**Answer:** 0.75

**Solution:**
**Step:** By the memoryless property the six failures do not matter, so the question is the same as asking for a fresh $X \sim \text{Geom}(0.5)$ to satisfy $X \le 2$.
**Step:** $P(X \le 2) = 1 - P(X > 2) = 1 - 0.5^{2} = 0.75$.

---

:: role=check kp=geometric-memoryless id=geometric-memoryless-lesson-check-3b
? A protection circuit trips on a given day with probability $0.02$, independently. It has not tripped for the last $40$ days. What is the probability it does not trip in the next $10$ days? Round to $4$ decimal places.

**Answer:** 0.8171
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the day of the first trip, so $X \sim \text{Geom}(0.02)$. We want $P(X > 50 \mid X > 40)$, which by the memoryless property equals $P(X > 10)$.
**Step:** $P(X > 10) = 0.98^{10} \approx 0.8171$. The $40$ quiet days earn no "credit" and carry no "debt".

---

## The mean and variance of a geometric variable
:: role=tutorial kp=geometric-mean-variance

If each trial succeeds with probability $p$, we expect to wait about $1/p$ trials for the first success: one success in every $6$ rolls of a die on average means about $6$ rolls. For $X \sim \text{Geom}(p)$:

$$E[X] = \frac{1}{p}, \qquad \text{Var}[X] = \frac{1-p}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{1-p}}{p}.$$

A small $p$ gives both a long expected wait and a large spread, so the variance explodes as $p \to 0$.

---

## Example: the mean
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec1

For $X \sim \text{Geom}(0.04)$, find $E[X]$.

**Step 1: recall the rule.** For a geometric variable, $E[X] = \dfrac{1}{p}$.

**Step 2: substitute.** $p = 0.04$, so $E[X] = \dfrac{1}{0.04} = 25$.

**Step 3: interpret.** A success on $4\%$ of the trials takes, on average, $25$ trials.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-1
? For $X \sim \text{Geom}\left(\dfrac18\right)$, find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** Recall $E[X] = \dfrac1p$ for $X \sim \text{Geom}(p)$. Here $p = \tfrac18$, so $E[X] = \dfrac{1}{1/8} = 8$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-1b
? For $X \sim \text{Geom}(0.16)$, find $E[X]$.

**Answer:** 6.25

**Solution:**
**Step:** Recall $E[X] = \dfrac1p$. With $p = 0.16$, $E[X] = \dfrac{1}{0.16} = 6.25$. A mean need not be a whole number even though $X$ itself is.

---

## Example: the mean in context
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec2

A bag holds $2$ yellow and $16$ green beads. Beads are drawn at random, with replacement, until a yellow one appears. On average, how many draws are needed?

**Step 1: find $p$.** A success is a yellow bead. With replacement every draw has the same chance, $p = \dfrac{2}{18} = \dfrac19$.

**Step 2: model it.** Let $X$ be the number of draws until the first yellow bead, so $X \sim \text{Geom}\left(\tfrac19\right)$.

**Step 3: recall the rule and substitute.** $E[X] = \dfrac1p = \dfrac{1}{1/9} = 9$ draws.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-2
? A fair $20$-sided die is rolled until it shows a $20$. On average, how many rolls are needed?

**Answer:** 20

**Solution:**
**Step:** A success is rolling a $20$, so $p = \tfrac{1}{20}$ and the number of rolls is geometric. Recall $E[X] = 1/p$, so $E[X] = \dfrac{1}{1/20} = 20$ rolls.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-2b
? A communication symbol is corrupted with probability $0.005$, independently. On average, how many symbols are sent until the first corrupted one?

**Answer:** 200

**Solution:**
**Step:** The number of symbols until the first corruption is geometric with $p = 0.005$. Recall $E[X] = 1/p$.
**Step:** $E[X] = \dfrac{1}{0.005} = 200$ symbols.

---

## Example: the variance
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec3

For $X \sim \text{Geom}(0.25)$, find $\text{Var}[X]$.

**Step 1: recall the rule.** For a geometric variable, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.

**Step 2: substitute.** With $p = 0.25$ we have $1 - p = 0.75$ and $p^2 = 0.0625$.

**Step 3: divide.** $\text{Var}[X] = \dfrac{0.75}{0.0625} = 12$.

**Step 4: standard deviation.** $\text{SD}[X] = \sqrt{12} \approx 3.46$, close to the mean $E[X] = 4$, a sign of how spread out waiting times are.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-3
? For $X \sim \text{Geom}(0.5)$, find $\text{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$. With $p = 0.5$: $\dfrac{0.5}{0.25} = 2$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-3b
? For $X \sim \text{Geom}(0.05)$, find $\text{Var}[X]$.

**Answer:** 380

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$. With $p = 0.05$, $1 - p = 0.95$ and $p^2 = 0.0025$.
**Step:** $\text{Var}[X] = \dfrac{0.95}{0.0025} = 380$.

---

## Example: the variance in context
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec4

A fair $9$-sided die is rolled until it shows a $4$. Find the variance of the number of rolls.

**Step 1: find $p$.** Rolling a $4$ is the success, so $p = \dfrac19$ and $X \sim \text{Geom}\left(\tfrac19\right)$.

**Step 2: recall the rule.** $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.

**Step 3: substitute.** $1 - p = \tfrac89$ and $p^2 = \tfrac1{81}$, so

$$\text{Var}[X] = \frac{8/9}{1/81} = \frac89 \times 81 = 72.$$

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-4
? A fair $4$-sided die is rolled until it shows a $1$. Find the variance of the number of rolls.

**Answer:** 12

**Solution:**
**Step:** The success probability is $p = \tfrac14$, so $X \sim \text{Geom}\left(\tfrac14\right)$ and $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{3/4}{1/16} = \dfrac34 \times 16 = 12$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-4b
? Beads are drawn with replacement from a bag with $3$ red beads out of $30$ until a red bead is drawn. Find the variance of the number of draws.

**Answer:** 90

**Solution:**
**Step:** The success probability is $p = \tfrac{3}{30} = 0.1$, so $X \sim \text{Geom}(0.1)$. Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{0.9}{0.01} = 90$.

---

## Waiting for several successes
:: role=tutorial kp=negative-binomial-pmf

What if we wait for the $r$-th success instead of the first? Let $X$ be the trial on which the $r$-th success occurs, with independent trials and success probability $p$. For $X = x$ two things must happen:

1. Trial $x$ is a success, the $r$-th one.
2. Among the first $x - 1$ trials, exactly $r - 1$ were successes, in any order.

There are $\dbinom{x-1}{r-1}$ ways to place the earlier $r - 1$ successes among the first $x - 1$ trials. In total there are $r$ successes, each with probability $p$, and $x - r$ failures, each with probability $1 - p$. So

$$f(x) = \binom{x-1}{r-1}(1-p)^{x-r}\,p^{r}, \qquad x = r, r+1, r+2, \dots$$

We write $X \sim \text{NB}(r, p)$. The smallest value is $x = r$, when every trial succeeds. When $r = 1$, the binomial coefficient is $1$ and the formula becomes the geometric PMF.

---

## Example: the probability at a point
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec1

A test rig passes each board with probability $0.6$, independently. Find the probability that the 3rd pass happens on the 5th board.

**Step 1: model it.** We count boards until the $3$rd success, so $X \sim \text{NB}(3, 0.6)$, and we want $P(X = 5)$.

**Step 2: recall the PMF.** $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Here $r = 3$, $p = 0.6$, $1 - p = 0.4$ and $x = 5$.

**Step 3: substitute.** The binomial coefficient is $\dbinom{4}{2} = 6$, the failures are $x - r = 2$ and the successes are $r = 3$:

$$P(X = 5) = \binom{4}{2}(0.4)^{2}(0.6)^{3} = 6 \times 0.16 \times 0.216 = 0.20736 \approx 0.2074.$$

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-1
? Given $X \sim \text{NB}(2, 0.4)$, compute $P(X = 4)$.

**Answer:** 0.1728

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Here $r = 2$, $p = 0.4$, $x = 4$, so the coefficient is $\dbinom{3}{1} = 3$, with $x - r = 2$ failures and $r = 2$ successes.
**Step:** $P(X = 4) = 3\times 0.6^{2}\times 0.4^{2} = 3\times 0.36\times 0.16 = 0.1728$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-1b
? Given $X \sim \text{NB}(5, 0.5)$, compute $P(X = 7)$. Round to $4$ decimal places.

**Answer:** 0.1172
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. With $r = 5$, $p = 0.5$ and $x = 7$, the coefficient is $\dbinom{6}{4} = 15$.
**Step:** Both factors have probability $0.5$ and $2 + 5 = 7$ of them appear, so $P(X = 7) = 15 \times 0.5^{7} = \dfrac{15}{128} \approx 0.1172$.

---

## Example: a "less than" probability
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec2

For $X \sim \text{NB}(4, 0.6)$, compute $P(X < 7)$.

**Step 1: list the values.** The smallest possible value is $r = 4$, so "less than $7$" means $X \in \{4, 5, 6\}$ and $P(X < 7) = f(4) + f(5) + f(6)$.

**Step 2: PMF.** $f(x) = \dbinom{x-1}{3}\,0.4^{\,x-4}\,0.6^{4}$, and $0.6^4 = 0.1296$.

**Step 3: evaluate each term.**

$$f(4) = \binom{3}{3}(0.4)^{0}(0.1296) = 0.1296$$

$$f(5) = \binom{4}{3}(0.4)^{1}(0.1296) = 0.20736$$

$$f(6) = \binom{5}{3}(0.4)^{2}(0.1296) = 0.20736$$

**Step 4: add.** $P(X < 7) = 0.1296 + 0.20736 + 0.20736 = 0.54432 \approx 0.5443$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-2
? Given $X \sim \text{NB}(2, 0.5)$, compute $P(X \le 4)$. Give an exact fraction.

**Answer:** \frac{11}{16}

**Solution:**
**Step:** The smallest value is $r = 2$, so $X \le 4$ means $X \in \{2, 3, 4\}$. Recall $f(x) = \dbinom{x-1}{1}0.5^{x}$ here, since both probabilities are $0.5$ and the total number of factors is $x$.
**Step:** $f(2) = \tfrac14$, $f(3) = 2\cdot\tfrac18 = \tfrac14$, $f(4) = 3\cdot\tfrac1{16} = \tfrac3{16}$. The sum is $\tfrac{4 + 4 + 3}{16} = \tfrac{11}{16}$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-2b
? Given $X \sim \text{NB}(3, 0.3)$, compute $P(X < 6)$. Round to $4$ decimal places.

**Answer:** 0.1631
**Tolerance:** 0.00005

**Solution:**
**Step:** The smallest value is $3$, so $X < 6$ means $X \in \{3, 4, 5\}$. Use $f(x) = \dbinom{x-1}{2}(0.7)^{x-3}(0.3)^{3}$ with $0.3^3 = 0.027$.
**Step:** $f(3) = 0.027$, $f(4) = 3(0.7)(0.027) = 0.0567$ and $f(5) = 6(0.49)(0.027) = 0.07938$. The sum is $0.16308 \approx 0.1631$.

---

## Example: a bounded interval
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec3

For $X \sim \text{NB}(3, 0.4)$, compute $P(5 \le X \le 7)$.

**Step 1: list the values.** Both ends are included, so $X \in \{5, 6, 7\}$.

**Step 2: PMF.** $f(x) = \dbinom{x-1}{2}\,0.6^{\,x-3}\,0.4^{3}$, with $0.4^3 = 0.064$.

**Step 3: evaluate each term.**

$$f(5) = \binom{4}{2}(0.6)^{2}(0.064) = 6(0.36)(0.064) = 0.13824$$

$$f(6) = \binom{5}{2}(0.6)^{3}(0.064) = 10(0.216)(0.064) = 0.13824$$

$$f(7) = \binom{6}{2}(0.6)^{4}(0.064) = 15(0.1296)(0.064) = 0.124416$$

**Step 4: add.** $P(5 \le X \le 7) = 0.400896 \approx 0.4009$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-3
? Given $X \sim \text{NB}(2, 0.3)$, compute $P(3 \le X \le 5)$. Round to $4$ decimal places.

**Answer:** 0.3818
**Tolerance:** 0.00005

**Solution:**
**Step:** Both ends are included, so $X \in \{3, 4, 5\}$, with $f(x) = \dbinom{x-1}{1}(0.7)^{x-2}(0.3)^{2}$ and $0.3^2 = 0.09$.
**Step:** $f(3) = 2(0.7)(0.09) = 0.126$, $f(4) = 3(0.49)(0.09) = 0.1323$, $f(5) = 4(0.343)(0.09) = 0.12348$. The sum is $0.38178 \approx 0.3818$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-3b
? Given $X \sim \text{NB}(4, 0.5)$, compute $P(5 < X < 8)$. Give an exact fraction.

**Answer:** \frac{5}{16}

**Solution:**
**Step:** Both ends are strict, so $X \in \{6, 7\}$. Since $p = 1 - p = 0.5$, $f(x) = \dbinom{x-1}{3}\,0.5^{x}$.
**Step:** $f(6) = \dbinom{5}{3}\tfrac{1}{64} = \tfrac{10}{64}$ and $f(7) = \dbinom{6}{3}\tfrac{1}{128} = \tfrac{20}{128} = \tfrac{10}{64}$. The sum is $\tfrac{20}{64} = \tfrac{5}{16}$.

---

## Example: a tail, using the complement
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec4

For $X \sim \text{NB}(2, 0.6)$, compute $P(X \ge 4)$.

**Step 1: see the problem.** "At least $4$" never ends, so use $P(X \ge 4) = 1 - P(X \le 3)$. The smallest value is $r = 2$, so $X \le 3$ means $X \in \{2, 3\}$.

**Step 2: compute the complement.** With $f(x) = \dbinom{x-1}{1}(0.4)^{x-2}(0.6)^{2}$:

$$f(2) = 1 \times 1 \times 0.36 = 0.36, \qquad f(3) = 2 \times 0.4 \times 0.36 = 0.288.$$

**Step 3: subtract.** $P(X \ge 4) = 1 - (0.36 + 0.288) = 0.352$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-4
? Given $X \sim \text{NB}(4, 0.8)$, compute $P(X > 5)$. Round to $4$ decimal places.

**Answer:** 0.2627
**Tolerance:** 0.00005

**Solution:**
**Step:** Use the complement: $P(X > 5) = 1 - P(X \le 5)$, and since the smallest value is $4$, $X \le 5$ means $X \in \{4, 5\}$.
**Step:** $f(4) = 0.8^{4} = 0.4096$ and $f(5) = \dbinom{4}{3}(0.2)(0.8)^{4} = 0.32768$. So $P(X > 5) = 1 - 0.73728 = 0.26272 \approx 0.2627$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-4b
? Given $X \sim \text{NB}(3, 0.4)$, compute $P(X > 5)$. Round to $4$ decimal places.

**Answer:** 0.6826
**Tolerance:** 0.00005

**Solution:**
**Step:** Use $P(X > 5) = 1 - P(X \le 5)$, with $X \in \{3, 4, 5\}$ for the complement. Here $f(x) = \dbinom{x-1}{2}(0.6)^{x-3}(0.4)^{3}$ and $0.4^3 = 0.064$.
**Step:** $f(3) = 0.064$, $f(4) = 3(0.6)(0.064) = 0.1152$, $f(5) = 6(0.36)(0.064) = 0.13824$. They sum to $0.31744$, so $P(X > 5) = 1 - 0.31744 = 0.68256 \approx 0.6826$.

---

## Example: which variables are negative binomial?
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec5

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

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-5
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

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-5b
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
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec6

A QA tester inspects boards until the 2nd failure. Each board fails with probability $0.2$, independently. What is the probability that the 2nd failure is on the 6th board? Round to $4$ decimal places.

**Step 1: model it.** Let $X$ be the number of boards inspected until the $2$nd failure. Each board is a trial with success (failure of the board) probability $p = 0.2$, so $X \sim \text{NB}(2, 0.2)$.

**Step 2: recall the PMF.** $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ with $r = 2$ and $1 - p = 0.8$.

**Step 3: substitute $x = 6$.** One failure is placed among the first $5$ boards, and there are $4$ passing boards:

$$P(X = 6) = \binom{5}{1}(0.8)^{4}(0.2)^{2} = 5 \times 0.4096 \times 0.04 = 0.08192 \approx 0.0819.$$

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-6
? A fair die is rolled repeatedly. What is the probability that the 3rd even number appears on the 5th roll?

**Answer:** 0.1875

**Solution:**
**Step:** An even number has probability $p = 0.5$, so the roll of the $3$rd even number is $X \sim \text{NB}(3, 0.5)$. Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** $P(X = 5) = \dbinom{4}{2}(0.5)^{2}(0.5)^{3} = 6 \times \tfrac{1}{32} = 0.1875$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-6b
? Each sales call converts with probability $0.3$, independently. What is the probability that the 3rd conversion happens on the 7th call? Round to $4$ decimal places.

**Answer:** 0.0972
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the call of the $3$rd conversion, so $X \sim \text{NB}(3, 0.3)$ with $f(x) = \dbinom{x-1}{2}(0.7)^{x-3}(0.3)^{3}$.
**Step:** For $x = 7$: $\dbinom{6}{2} = 15$, so $P(X = 7) = 15 \times 0.7^{4}\times 0.3^{3} = 15\times 0.2401\times 0.027 = 0.0972405 \approx 0.0972$.

---

## Example: a negative binomial interval in context
:: role=example kp=negative-binomial-pmf id=negative-binomial-pmf-sec7

Using the same tester (each board fails with probability $0.2$), what is the probability that the 2nd failure occurs between the 5th and the 7th board, inclusive? Round to $4$ decimal places.

**Step 1: model it.** $X \sim \text{NB}(2, 0.2)$, and "between the 5th and 7th, inclusive" means $X \in \{5, 6, 7\}$.

**Step 2: PMF.** $f(x) = \dbinom{x-1}{1}(0.8)^{x-2}(0.2)^{2}$ with $0.2^2 = 0.04$.

**Step 3: evaluate each term.**

$$f(5) = 4(0.8)^{3}(0.04) = 0.08192$$

$$f(6) = 5(0.8)^{4}(0.04) = 0.08192$$

$$f(7) = 6(0.8)^{5}(0.04) = 0.0786432$$

**Step 4: add.** $P(5 \le X \le 7) = 0.2424832 \approx 0.2425$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-7
? Each customer buys with probability $0.35$, independently. What is the probability that the 3rd buyer is among the 6th to 8th customers, inclusive? Round to $4$ decimal places.

**Answer:** 0.3370
**Tolerance:** 0.00005

**Solution:**
**Step:** $X \sim \text{NB}(3, 0.35)$ and the event is $X \in \{6, 7, 8\}$. Use $f(x) = \dbinom{x-1}{2}(0.65)^{x-3}(0.35)^{3}$, with $0.35^3 = 0.042875$.
**Step:** $f(6) = 10(0.274625)(0.042875) \approx 0.11775$, $f(7) = 15(0.17850625)(0.042875) \approx 0.11480$, $f(8) = 21(0.11602906)(0.042875) \approx 0.10447$. The sum is about $0.3370$.

---

:: role=check kp=negative-binomial-pmf id=negative-binomial-pmf-lesson-check-7b
? A striker scores on each shot with probability $0.69$, independently. What is the probability that the 4th goal comes on or before the 5th shot? Round to $4$ decimal places.

**Answer:** 0.5077
**Tolerance:** 0.00005

**Solution:**
**Step:** $X \sim \text{NB}(4, 0.69)$ and "on or before the $5$th shot" means $X \in \{4, 5\}$, with $f(x) = \dbinom{x-1}{3}(0.31)^{x-4}(0.69)^{4}$.
**Step:** $0.69^4 = 0.22667121$. Then $f(4) = 0.22667$ and $f(5) = 4(0.31)(0.22667) = 0.28108$. The sum is $0.50774 \approx 0.5077$.

---

## The mean and variance of a negative binomial variable
:: role=tutorial kp=negative-binomial-mean-variance

Waiting for $r$ successes is the same as waiting for the first success, then the next, and so on $r$ times. Each wait is a geometric variable, so a negative binomial variable is the **sum of $r$ independent geometric variables**. Their means add, and, because they are independent, so do their variances. For $X \sim \text{NB}(r, p)$:

$$E[X] = \frac{r}{p}, \qquad \text{Var}[X] = \frac{r(1-p)}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{r(1-p)}}{p}.$$

These are just $r$ times the geometric mean $1/p$ and variance $(1-p)/p^2$. For $r = 1$ they reduce to the geometric formulas.

---

## Example: the mean
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec1

For $X \sim \text{NB}(5, 0.25)$, find $E[X]$.

**Step 1: recall the rule.** $E[X] = \dfrac{r}{p}$, which is $r$ geometric waits of mean $1/p$ each.

**Step 2: substitute.** $r = 5$ and $p = 0.25$, so $E[X] = \dfrac{5}{0.25} = 20$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-1
? For $X \sim \text{NB}\left(6, \dfrac13\right)$, find $E[X]$.

**Answer:** 18

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$. With $r = 6$ and $p = \tfrac13$, $E[X] = \dfrac{6}{1/3} = 18$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-1b
? For $X \sim \text{NB}(9, 0.45)$, find $E[X]$.

**Answer:** 20

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$. With $r = 9$ and $p = 0.45$, $E[X] = \dfrac{9}{0.45} = 20$.

---

## Example: the mean in context
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec2

A fair $8$-sided die is rolled until the number $8$ has appeared $4$ times. What is the expected number of rolls?

**Step 1: model it.** A success is rolling an $8$, so $p = \tfrac18$, and we wait for $r = 4$ successes. So $X \sim \text{NB}\left(4, \tfrac18\right)$.

**Step 2: recall the rule and substitute.** $E[X] = \dfrac{r}{p} = \dfrac{4}{1/8} = 32$ rolls.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-2
? About $10\%$ of the bolts in a crate are defective. On average, how many bolts must be inspected to find $5$ defective ones?

**Answer:** 50

**Solution:**
**Step:** A success is a defective bolt with $p = 0.1$, and we wait for $r = 5$ of them, so $X \sim \text{NB}(5, 0.1)$. Recall $E[X] = r/p$.
**Step:** $E[X] = \dfrac{5}{0.1} = 50$ bolts.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-2b
? A fair coin is tossed until $7$ heads have appeared. What is the expected number of tosses?

**Answer:** 14

**Solution:**
**Step:** A head has probability $p = 0.5$ and we wait for $r = 7$ heads, so $X \sim \text{NB}(7, 0.5)$ and $E[X] = r/p = \dfrac{7}{0.5} = 14$ tosses.

---

## Example: the variance
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec3

For $X \sim \text{NB}(5, 0.2)$, find $\text{Var}[X]$.

**Step 1: recall the rule.** $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$, which is $r$ times the geometric variance $\dfrac{1-p}{p^2}$.

**Step 2: substitute.** $r = 5$, $1 - p = 0.8$ and $p^2 = 0.04$.

**Step 3: compute.**

$$\text{Var}[X] = \frac{5 \times 0.8}{0.04} = \frac{4}{0.04} = 100.$$

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-3
? For $X \sim \text{NB}(2, 0.4)$, find $\text{Var}[X]$.

**Answer:** 7.5

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$. With $r = 2$ and $p = 0.4$: $\dfrac{2 \times 0.6}{0.16} = \dfrac{1.2}{0.16} = 7.5$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-3b
? For $X \sim \text{NB}(8, 0.5)$, find $\text{Var}[X]$.

**Answer:** 16

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$. With $r = 8$ and $p = 0.5$: $\dfrac{8 \times 0.5}{0.25} = \dfrac{4}{0.25} = 16$.

---

## Example: the variance in context
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec4

A fair die is rolled until the number $6$ has appeared $5$ times. Find the variance of the number of rolls.

**Step 1: model it.** A success is a six, $p = \tfrac16$, and $r = 5$, so $X \sim \text{NB}\left(5, \tfrac16\right)$.

**Step 2: recall the rule.** $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.

**Step 3: substitute.** $1 - p = \tfrac56$ and $p^2 = \tfrac1{36}$:

$$\text{Var}[X] = \frac{5\times\tfrac56}{\tfrac1{36}} = 5 \times \frac56 \times 36 = 150.$$

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-4
? A fair coin is tossed until $12$ heads have appeared. Find the variance of the number of tosses.

**Answer:** 24

**Solution:**
**Step:** $X \sim \text{NB}(12, 0.5)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$, so $\text{Var}[X] = \dfrac{12\times 0.5}{0.25} = \dfrac{6}{0.25} = 24$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-4b
? A $4\%$ defect rate holds on a production line. Items are inspected until the $3$rd defective one is found. Find the variance of the number of items inspected.

**Answer:** 1800

**Solution:**
**Step:** A success is a defect with $p = 0.04$, and $r = 3$, so $X \sim \text{NB}(3, 0.04)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.96}{0.0016} = \dfrac{2.88}{0.0016} = 1800$.

---

# Lesson: recap
:: id=geometric-and-negative-binomial-recap minutes=10 title="Geometric and negative binomial: recap"

## The geometric PMF
:: role=tutorial kp=geometric-pmf

$X$ = the trial of the **first** success, with independent trials and one success probability $p$. $X \sim \text{Geom}(p)$:

$$f(x) = (1-p)^{x-1}p, \qquad x = 1, 2, 3, \dots$$

For intervals, list the values and add the PMF terms; for an unbounded end use the complement, $P(X > a) = 1 - P(X \le a)$. A fixed number of trials with a count of successes is binomial, not geometric.

---

## Example: a geometric probability
:: role=example kp=geometric-pmf

A sensor flags a reading with probability $0.2$. The first flag is on the 3rd reading with probability $0.8^2 \times 0.2 = 0.128$, and the first flag is within the first $2$ readings with probability $0.2 + 0.16 = 0.36$.

---

## Tails and the memoryless property
:: role=tutorial kp=geometric-memoryless

**Tail rule.** $P(X > k) = (1-p)^{k}$ (the first $k$ trials fail) and $P(X \ge k) = (1-p)^{k-1}$.

**Memoryless.** $P(X > s + t \mid X > s) = P(X > t)$. Waiting $s$ trials without success tells us nothing about the next $t$.

---

## Example: memoryless
:: role=example kp=geometric-memoryless

$X \sim \text{Geom}(0.1)$. Then $P(X > 10 \mid X > 6) = P(X > 4) = 0.9^{4} = 0.6561$.

---

## Mean and variance of a geometric variable
:: role=tutorial kp=geometric-mean-variance

$$E[X] = \frac1p, \qquad \text{Var}[X] = \frac{1-p}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{1-p}}{p}.$$

Find $p$ from the story first (a fair die and one face gives $p = \tfrac16$), then substitute.

---

## Example: mean and variance
:: role=example kp=geometric-mean-variance

A fair $10$-sided die is rolled until a $7$ shows. Then $p = 0.1$, $E[X] = 10$ rolls and $\text{Var}[X] = \dfrac{0.9}{0.01} = 90$.

---

## The negative binomial PMF
:: role=tutorial kp=negative-binomial-pmf

$X$ = the trial of the $r$-th success. $X \sim \text{NB}(r, p)$:

$$f(x) = \binom{x-1}{r-1}(1-p)^{x-r}p^{r}, \qquad x = r, r+1, \dots$$

The last trial is a success, and the earlier $r - 1$ successes sit anywhere among the first $x - 1$ trials. Intervals work as for the geometric: list the values (starting at $r$) or use the complement. $\text{NB}(1, p)$ is $\text{Geom}(p)$.

---

## Example: a negative binomial probability
:: role=example kp=negative-binomial-pmf

$X \sim \text{NB}(3, 0.5)$. Then $P(X = 4) = \dbinom{3}{2}(0.5)^{1}(0.5)^{3} = 3 \times 0.0625 = 0.1875$.

---

## Mean and variance of a negative binomial variable
:: role=tutorial kp=negative-binomial-mean-variance

$X$ is a sum of $r$ independent geometric waits, so

$$E[X] = \frac{r}{p}, \qquad \text{Var}[X] = \frac{r(1-p)}{p^{2}}.$$

---

## Example: mean and variance
:: role=example kp=negative-binomial-mean-variance

A fair coin is tossed until $4$ heads appear. $X \sim \text{NB}(4, 0.5)$, so $E[X] = \dfrac{4}{0.5} = 8$ tosses and $\text{Var}[X] = \dfrac{4 \times 0.5}{0.25} = 8$.
