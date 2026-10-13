---
topic: binomial
title: The Binomial Distribution
order: 200
kps:
  - key: binomial-pmf
    title: The binomial PMF at a point
    prerequisites: [bernoulli/bernoulli-pmf, combinations/combinations]
  - key: binomial-intervals
    title: Binomial probabilities over an interval, directly or by the complement
    prerequisites: [binomial-pmf]
    from: [binomial-cumulative]
---

# Lesson: full
:: id=binomial-lesson minutes=30 title="The Binomial Distribution"

## Many trials: counting the arrangements
:: role=tutorial kp=binomial-pmf

A test sends $3$ packets over a link, and each arrives with probability $0.8$, independently. What is the probability that **exactly $2$** arrive?

Write S for "arrives" and F for "lost". Exactly two arrivals can happen in three ways: SSF, SFS and FSS. Each way is a product of independent trial probabilities, and each has the same value:

$$P(\text{SSF}) = 0.8 \cdot 0.8 \cdot 0.2 = 0.8^2 \cdot 0.2,$$

and the same for SFS and FSS, because the same numbers are multiplied in a different order. The three ways cannot happen together, so we add them:

$$P(X = 2) = 3 \cdot 0.8^2 \cdot 0.2 = 0.384.$$

There are three parts: the chance of the $2$ successes, $0.8^2$, the chance of the $1$ failure, $0.2$, and the **number of orders** in which they can occur, $3$.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-7
? In a sequence of $4$ trials exactly one is a success. In how many different positions can that single success appear?

**Answer:** 4

**Solution:**
**Step:** The success can be the first, second, third or fourth trial, and the other three are failures: SFFF, FSFF, FFSF, FFFS. That is $4$ orders, which is the number of ways to choose which $1$ of the $4$ trials is the success, $\dbinom{4}{1} = 4$.

---

## The binomial PMF
:: role=tutorial kp=binomial-pmf

Now take $n$ independent Bernoulli trials, each with success probability $p$, and let $X$ be the **number of successes**. We say $X \sim B(n, p)$. For $x = 0, 1, \dots, n$,

$$f(x) = P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{\,n-x}.$$

The three factors are the same three parts as in the packet example:

- $p^x$ is the chance that $x$ chosen trials succeed,
- $(1-p)^{n-x}$ is the chance that the other $n - x$ trials fail,
- $\dbinom{n}{x} = \dfrac{n!}{x!\,(n-x)!}$ counts the ways to choose which $x$ of the $n$ trials are the successes.

The packet example is $B(3, 0.8)$: $f(2) = \binom{3}{2}\, 0.8^2\, 0.2^1 = 3 \cdot 0.64 \cdot 0.2 = 0.384$.

---

## Example: the probability at a point
:: role=example kp=binomial-pmf id=binomial-pmf-sec1

Let $X \sim B(7, 0.3)$. Find $P(X = 2)$, to $4$ decimal places.

**Step 1: write the PMF.** For $X \sim B(n, p)$,

$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{\,n-x}.$$

Here $n = 7$ and $p = 0.3$, so $1 - p = 0.7$.

**Step 2: substitute $x = 2$.**

$$P(X = 2) = \binom{7}{2}\, 0.3^{2}\, 0.7^{5}.$$

**Step 3: evaluate each part.** $\dbinom{7}{2} = \dfrac{7 \cdot 6}{2} = 21$, $0.3^2 = 0.09$ and $0.7^5 = 0.16807$.

**Step 4: multiply.** $21 \times 0.09 \times 0.16807 \approx 0.3177$.

**Step 5: sanity check.** $x = 2$ is close to the mean number of successes $np = 2.1$, so a probability around $0.3$ is believable.

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-8
? Let $X \sim B(5, 0.6)$. Find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.3456
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ for $X \sim B(n, p)$. With $n = 5$, $p = 0.6$, $1 - p = 0.4$ and $x = 3$:
$$P(X = 3) = \binom{5}{3}\, 0.6^3\, 0.4^2 = 10 \times 0.216 \times 0.16 = 0.3456.$$

---

:: role=check kp=binomial-pmf id=binomial-pmf-lesson-check-8b
? Let $X \sim B(9, 0.2)$. Find $P(X = 1)$, to $4$ decimal places.

**Answer:** 0.3020
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ for $X \sim B(n, p)$. With $n = 9$, $p = 0.2$, $1 - p = 0.8$ and $x = 1$:
$$P(X = 1) = \binom{9}{1}\, 0.2^1\, 0.8^8 = 9 \times 0.2 \times 0.16777216 \approx 0.3020.$$
**Step:** Since $\dbinom{9}{1} = 9$, the factor $0.8^8$ is the chance that all eight other trials fail. The answer $0.3020$ rounds to $0.302$.

---

## Probabilities over a range of values
:: role=tutorial kp=binomial-intervals

Often we want the chance of **several** counts at once, such as "at most $2$ failures" or "between $3$ and $5$". The counts $0, 1, 2, \dots$ are separate outcomes that cannot happen together, so the probability of a range is the **sum of the PMF values** in the range.

The only work is turning the inequality into a list of values. Read each end on its own: $<$ and $>$ leave the end out, $\le$ and $\ge$ keep it. With $n = 6$:

- $X \le 2$ means $0, 1, 2$,
- $X > 4$ means $5, 6$,
- $1 < X \le 3$ means $2, 3$.

---

## Example: a range open at one end
:: role=example kp=binomial-intervals id=binomial-intervals-sec1

Let $X \sim B(8, 0.6)$. Find $P(X > 6)$, to $4$ decimal places.

**Step 1: list the values.** $X > 6$ with $X \le 8$ means $X \in \{7, 8\}$.

**Step 2: add the PMF values.** With $f(x) = \dbinom{8}{x}\, 0.6^{x}\, 0.4^{8-x}$,

$$P(X > 6) = f(7) + f(8) = \binom{8}{7}\, 0.6^{7}\, 0.4 + \binom{8}{8}\, 0.6^{8}.$$

**Step 3: evaluate.** $8 \times 0.0279936 \times 0.4 = 0.08957952$ and $0.6^8 = 0.01679616$, so the sum is $0.10637568 \approx 0.1064$.

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-1
? Let $X \sim B(7, 0.25)$. Find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.4449
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over its values. $X \le 1$ means $X \in \{0, 1\}$.
**Step:** $f(0) = 0.75^{7} \approx 0.13348$ and $f(1) = 7 \times 0.25 \times 0.75^{6} \approx 0.31146$. Their sum is $0.44495 \approx 0.4449$ (computed without early rounding).

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-1b
? Let $X \sim B(6, 0.5)$. Find $P(X > 4)$, to $4$ decimal places.

**Answer:** 0.1094
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range is the sum of the PMF over its values. $X > 4$ with $n = 6$ means $X \in \{5, 6\}$.
**Step:** $f(5) = \dbinom{6}{5} 0.5^{6} = \dfrac{6}{64}$ and $f(6) = 0.5^{6} = \dfrac{1}{64}$, so $P(X > 4) = \dfrac{7}{64} \approx 0.1094$.

---

## Example: a range closed at both ends
:: role=example kp=binomial-intervals id=binomial-intervals-sec2

Let $X \sim B(6, 0.4)$. Find $P(1 \le X < 4)$, to $4$ decimal places.

**Step 1: list the values.** The lower end $1 \le X$ keeps $1$. The upper end $X < 4$ leaves out $4$. So $X \in \{1, 2, 3\}$.

**Step 2: add the PMF values.** With $f(x) = \dbinom{6}{x}\, 0.4^{x}\, 0.6^{6-x}$:

$$f(1) = 6 \times 0.4 \times 0.07776 = 0.186624,$$

$$f(2) = 15 \times 0.16 \times 0.1296 = 0.31104,$$

$$f(3) = 20 \times 0.064 \times 0.216 = 0.27648.$$

**Step 3: sum.** $0.186624 + 0.31104 + 0.27648 = 0.774144 \approx 0.7741$.

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-2
? Let $X \sim B(7, 0.5)$. Find $P(2 < X \le 4)$, to $4$ decimal places.

**Answer:** 0.5469
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF over its values. $2 < X$ leaves out $2$, and $X \le 4$ keeps $4$, so $X \in \{3, 4\}$.
**Step:** $f(3) = \dbinom{7}{3} 0.5^{7} = \dfrac{35}{128}$ and $f(4) = \dbinom{7}{4} 0.5^{7} = \dfrac{35}{128}$. The sum is $\dfrac{70}{128} \approx 0.5469$.

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-2b
? Let $X \sim B(5, 0.35)$. Find $P(0 < X \le 2)$, to $4$ decimal places.

**Answer:** 0.6488
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF over its values. $0 < X$ leaves out $0$ and $X \le 2$ keeps $2$, so $X \in \{1, 2\}$.
**Step:** $f(1) = 5 \times 0.35 \times 0.65^{4} \approx 0.31239$ and $f(2) = 10 \times 0.35^{2} \times 0.65^{3} \approx 0.33642$. The sum is $0.64881 \approx 0.6488$.

---

## When the complement is shorter
:: role=tutorial kp=binomial-intervals

A range like $X \ge 2$ with $n = 12$ has eleven terms. The values $0, 1, \dots, n$ cover every outcome, so their probabilities add to $1$, and

$$P(X \ge a) = 1 - P(X < a).$$

If the missing piece has fewer values than the range itself, compute that instead. "At least $2$" misses only $0$ and $1$.

---

## Example: using the complement
:: role=example kp=binomial-intervals id=binomial-intervals-sec3

Let $X \sim B(10, 0.1)$. Find $P(X \ge 2)$, to $4$ decimal places.

**Step 1: choose the route.** Directly we would add $f(2), \dots, f(10)$, nine terms. The complement is $X < 2$, which is just $\{0, 1\}$, so we use

$$P(X \ge 2) = 1 - P(X < 2) = 1 - \left[f(0) + f(1)\right].$$

**Step 2: compute the short sum.** $f(0) = 0.9^{10} \approx 0.348678$ and $f(1) = 10 \times 0.1 \times 0.9^{9} \approx 0.387420$, so $P(X < 2) \approx 0.736099$.

**Step 3: subtract.** $P(X \ge 2) = 1 - 0.736099 = 0.263901 \approx 0.2639$.

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-3
? Let $X \sim B(8, 0.2)$. Find $P(X > 1)$, to $4$ decimal places.

**Answer:** 0.4967
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$. Here $X > 1$ means $X \ge 2$, so the complement is $X \in \{0, 1\}$.
**Step:** $f(0) = 0.8^{8} \approx 0.167772$ and $f(1) = 8 \times 0.2 \times 0.8^{7} \approx 0.335544$. So $P(X > 1) = 1 - 0.503316 = 0.496684 \approx 0.4967$.

---

:: role=check kp=binomial-intervals id=binomial-cumulative-lesson-check-3b
? Let $X \sim B(6, 0.65)$. Find $P(X \le 4)$, to $4$ decimal places.

**Answer:** 0.6809
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probabilities of all values add to $1$, so a range that is missing only a few values can be found as one minus those values. $X \le 4$ is missing $5$ and $6$ only.
**Step:** $f(5) = 6 \times 0.65^{5} \times 0.35 \approx 0.24432$ and $f(6) = 0.65^{6} \approx 0.07542$. So $P(X \le 4) = 1 - 0.31974 = 0.68092 \approx 0.6809$.

---

# Lesson: recap
:: id=binomial-recap minutes=5 title="The binomial distribution: recap"

## The binomial PMF
:: role=tutorial kp=binomial-pmf

$n$ independent trials with the same success probability $p$, and $X$ = the number of successes. Then $X \sim B(n, p)$ and

$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}, \qquad x = 0, 1, \dots, n.$$

The parts are: the chance of the $x$ successes, the chance of the $n - x$ failures, and the number of orders. The two exponents always add to $n$.

---

## Example: a probability at a point
:: role=example kp=binomial-pmf

$X \sim B(6, 0.25)$. Then $P(X = 2) = \dbinom{6}{2}\, 0.25^{2}\, 0.75^{4} = 15 \times 0.0625 \times 0.31640625 \approx 0.2966$.

---

## Intervals
:: role=tutorial kp=binomial-intervals

Turn the inequality into a list of values ($<$ and $>$ leave the end out, $\le$ and $\ge$ keep it), then add the PMF values. If the values left out are fewer, use

$$P(X \ge a) = 1 - P(X < a).$$

---

## Example: "more than one" by the complement
:: role=example kp=binomial-intervals

$X \sim B(12, 0.1)$. $P(X > 1)$ has eleven terms, but its complement is just $\{0, 1\}$: $f(0) = 0.9^{12} \approx 0.2824$ and $f(1) = 12 \times 0.1 \times 0.9^{11} \approx 0.3766$, so $P(X > 1) \approx 1 - 0.6590 = 0.3410$.
