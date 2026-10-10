---
topic: binomial
title: The Binomial Distribution
order: 7
kps:
  - key: binom-point
    title: Probability at a point
    prerequisites: [combinations/comb-formula]
  - key: binom-upper
    title: Probability over an unbounded interval
    prerequisites: [binom-point]
  - key: binom-interval
    title: Probability over a bounded interval
    prerequisites: [binom-point]
  - key: binom-complement
    title: Using the complement
    prerequisites: [binom-upper]
mistakes:
  no-complement: "You computed $P(X<k)$ but did not subtract it from 1."
  swapped-p: "Check which outcome is the success: you used $1-p$ instead of $p$."
  off-by-one: "Watch the endpoint: $>$ and $\\ge$ include different terms."
---

# Lesson: full
:: id=binom-L1 minutes=12 title="The binomial distribution"

## What is a binomial random variable?
:: role=tutorial

Repeat a trial $n$ times. Each trial is a **success** with probability $p$, independently of the others. The number of successes $X$ is a **binomial** random variable, written $X \sim B(n, p)$.

$$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \quad k = 0, 1, \dots, n.$$

---

## Example: probability at a point
:: role=example kp=binom-point

Let $X \sim B(4, 0.2)$. Find $P(X = 1)$.

**Read the problem.** Four independent trials, each a success with probability $0.2$, and we want the probability of *exactly one* success. That is the binomial pmf at a single point, so we use $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$ with $n = 4$, $p = 0.2$, $k = 1$.

**Why the formula has three parts.** One particular arrangement with exactly one success, say success-fail-fail-fail, has probability $0.2 \times 0.8 \times 0.8 \times 0.8 = (0.2)^1(0.8)^3$, because the trials are independent. The success could sit in any of the $\binom{4}{1} = 4$ positions, and each arrangement has the same probability, so we multiply by $4$.

**Compute it.** First the powers: $(0.2)^1 = 0.2$ and $(0.8)^3 = 0.512$. Then

$$P(X = 1) = \binom{4}{1}(0.2)^1(0.8)^3 = 4 \times 0.2 \times 0.512 = 0.4096.$$

**Check.** About a $41\%$ chance of exactly one success in four tries at $20\%$ each is sensible: the expected count is $np = 0.8$, so one success is the most likely outcome.

---

:: role=check kp=binom-point id=binom-L1-c1
? Given $X \sim B(4, 0.2)$, compute $P(X = 3)$.

**Answer:** 0.0256
**Tolerance:** 0.00005
**Explain:** $\binom{4}{3}(0.2)^3(0.8)^1 = 4 \times 0.008 \times 0.8 = 0.0256$.

---

## Example: at least $k$ successes
:: role=example kp=binom-upper

Let $X \sim B(5, 0.3)$. Find $P(X \ge 4)$. The event "at least 4" means $X = 4$ or $X = 5$, so add the two point probabilities:

$$P(X \ge 4) = \binom{5}{4}(0.3)^4(0.7) + (0.3)^5 = 0.02835 + 0.00243 \approx 0.0308.$$

---

:: role=check kp=binom-upper id=binom-L1-c2
? Given $X \sim B(4, \tfrac12)$, compute $P(X \ge 3)$. Give an exact fraction.

**Answer:** \frac{5}{16}
**Explain:** $P(X=3) + P(X=4) = \frac{4}{16} + \frac{1}{16} = \frac{5}{16}$.

---

## Example: between two values
:: role=example kp=binom-interval

Let $X \sim B(6, \tfrac12)$. Find $P(2 \le X \le 3)$. Both endpoints are included, so

$$P(2 \le X \le 3) = P(X=2) + P(X=3) = \frac{15}{64} + \frac{20}{64} = \frac{35}{64}.$$

---

:: role=check kp=binom-interval id=binom-L1-c3
? Given $X \sim B(5, \tfrac12)$, compute $P(1 \le X \le 2)$. Give an exact fraction.

**Answer:** \frac{15}{32}
**Explain:** $P(X=1) + P(X=2) = \frac{5}{32} + \frac{10}{32} = \frac{15}{32}$.

---

## Example: using the complement
:: role=example kp=binom-complement

Let $X \sim B(6, 0.3)$. Find $P(X \ge 2)$. Adding $P(X=2)$ through $P(X=6)$ takes five terms. The complement takes two:

$$P(X \ge 2) = 1 - P(X \le 1) = 1 - (0.7^6 + 6 \times 0.3 \times 0.7^5) \approx 1 - 0.4202 = 0.5798.$$

---

:: role=check kp=binom-complement id=binom-L1-c4
? Given $X \sim B(5, 0.2)$, what is $P(X \ge 1)$?

1. $0.3277$
2. $0.6723$
3. $0.9997$
4. $0.2627$
5. $0.4096$

**Correct:** 2
**Explain:** $P(X \ge 1) = 1 - P(X = 0) = 1 - 0.8^5 = 0.6723$.

---

# Lesson: recap
:: id=binom-R1 minutes=4

## Recap
:: role=tutorial

For $X \sim B(n, p)$: $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$. For a range, add the point probabilities. For "at least $k$" with small $k$, use $1 - P(X \le k-1)$.

---

## At a point
:: role=example kp=binom-point

$X \sim B(3, 0.5)$: $P(X = 2) = \binom{3}{2}(0.5)^3 = \frac{3}{8}$.

---

## At least $k$
:: role=example kp=binom-upper

$X \sim B(3, 0.5)$: $P(X \ge 2) = \frac{3}{8} + \frac{1}{8} = \frac{1}{2}$.

---

## Between two values
:: role=example kp=binom-interval

$X \sim B(4, 0.5)$: $P(1 \le X \le 2) = \frac{4}{16} + \frac{6}{16} = \frac{5}{8}$.

---

## The complement
:: role=example kp=binom-complement

$X \sim B(5, 0.2)$: $P(X \ge 1) = 1 - 0.8^5 = 0.6723$.

---

# Lesson: alternative
:: id=binom-A1 minutes=10 title="Counting paths"

## Think in sequences
:: role=tutorial

Write each outcome as a string of S (success) and F (failure). For $n = 4$, "exactly 1 success" is SFFF, FSFF, FFSF or FFFS. Each string has probability $p(1-p)^3$, and there are $\binom{4}{1} = 4$ of them.

---

## Counting the strings
:: role=example kp=binom-point

With $p = 0.2$: four strings, each with probability $0.2 \times 0.8^3 = 0.1024$, give $P(X = 1) = 4 \times 0.1024 = 0.4096$.

---

## No strings at all
:: role=example kp=binom-complement

"At least one success" covers every string except FFFFF. With $n = 5$ and $p = 0.2$: $P(X \ge 1) = 1 - 0.8^5 = 0.6723$.

---

# Practice

:: id=bp-001 kp=binom-point d=1
? Given $X \sim B(3, \tfrac{1}{2})$, compute $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{3}{8}
**Explain:** "Exactly one success in three trials" is a single-point binomial probability. Every trial has probability $\tfrac12$, so each arrangement has probability $\left(\tfrac12\right)^3$, and there are $\binom{3}{1} = 3$ arrangements. That gives $3 \times \tfrac18 = \tfrac38$.
**Solution:**
**Step:** We are asked for the probability of exactly one success in three independent trials, each with success probability $\tfrac12$. That is $X \sim B(3, \tfrac12)$ and we want $P(X = 1)$, so the binomial pmf $P(X=k) = \binom{n}{k}p^k(1-p)^{n-k}$ is the tool.
**Step:** Name the pieces: $n = 3$ trials, $k = 1$ success, $p = \tfrac12$, so $1 - p = \tfrac12$ as well.
**Step:** Substitute: $P(X=1) = \binom{3}{1}\left(\tfrac12\right)^{1}\left(\tfrac12\right)^{2}$. Because $p = 1-p$ here, the two powers combine into $\left(\tfrac12\right)^{3} = \tfrac18$.
**Step:** Count the arrangements: $\binom{3}{1} = 3$ (the success is in the first, second or third trial). So $P(X=1) = 3 \times \tfrac18 = \tfrac38$.
**Step:** Sanity check: the eight equally likely outcomes of three fair trials include exactly three with a single success (SFF, FSF, FFS), and $\tfrac38$ agrees.

---

:: id=bp-002 kp=binom-point d=1
? Given $X \sim B(4, \tfrac{1}{2})$, compute $P(X = 2)$. Give an exact fraction.

**Answer:** \frac{3}{8}
**Explain:** $P(X=2) = \binom{4}{2}\left(\tfrac12\right)^{4} = \frac{3}{8}$.

---

:: id=bp-003 kp=binom-point d=1
? Given $X \sim B(5, \tfrac{1}{2})$, compute $P(X = 5)$. Give an exact fraction.

**Answer:** \frac{1}{32}
**Explain:** $P(X=5) = \binom{5}{5}\left(\tfrac12\right)^{5} = \frac{1}{32}$.

---

:: id=bp-004 kp=binom-point d=2
? Given $X \sim B(4, 0.2)$, compute $P(X = 3)$. Round to 4 decimal places.

**Answer:** 0.0256
**Tolerance:** 0.00005
**Explain:** $P(X=3) = \binom{4}{3}(0.2)^{3}(0.8)^{1} \approx 0.0256$.

---

:: id=bp-005 kp=binom-point d=2
? Given $X \sim B(5, 0.3)$, compute $P(X = 2)$. Round to 4 decimal places.

**Answer:** 0.3087
**Tolerance:** 0.00005
**Explain:** $P(X=2) = \binom{5}{2}(0.3)^{2}(0.7)^{3} \approx 0.3087$.

---

:: id=bp-006 kp=binom-point d=2
? Given $X \sim B(6, 0.1)$, compute $P(X = 1)$. Round to 4 decimal places.

**Answer:** 0.3543
**Tolerance:** 0.00005
**Explain:** $P(X=1) = \binom{6}{1}(0.1)^{1}(0.9)^{5} \approx 0.3543$.

---

:: id=bp-007 kp=binom-point d=3
? Given $X \sim B(8, 0.4)$, compute $P(X = 3)$. Round to 4 decimal places.

**Answer:** 0.2787
**Tolerance:** 0.00005
**Explain:** $P(X=3) = \binom{8}{3}(0.4)^{3}(0.6)^{5} \approx 0.2787$.
**Solution:**
**Step:** The number of successes is $X \sim B(8, 0.4)$.
**Step:** $P(X=3) = \binom{8}{3}(0.4)^{3}(0.6)^{5}$.
**Step:** $= 56 \times 0.064 \times 0.07776 \approx 0.2787$.

---

:: id=bp-008 kp=binom-point d=3
? Given $X \sim B(10, 0.25)$, compute $P(X = 4)$. Round to 4 decimal places.

**Answer:** 0.1460
**Tolerance:** 0.00005
**Explain:** $P(X=4) = \binom{10}{4}(0.25)^{4}(0.75)^{6} \approx 0.1460$.
**Solution:**
**Step:** The number of successes is $X \sim B(10, 0.25)$.
**Step:** $P(X=4) = \binom{10}{4}(0.25)^{4}(0.75)^{6}$.
**Step:** $= 210 \times 0.00390625 \times 0.177979 \approx 0.1460$.

---

:: id=bp-009 kp=binom-point d=3
? Given $X \sim B(7, 0.6)$, compute $P(X = 5)$. Round to 4 decimal places.

**Answer:** 0.2613
**Tolerance:** 0.00005
**Explain:** $P(X=5) = \binom{7}{5}(0.6)^{5}(0.4)^{2} \approx 0.2613$.
**Solution:**
**Step:** The number of successes is $X \sim B(7, 0.6)$.
**Step:** $P(X=5) = \binom{7}{5}(0.6)^{5}(0.4)^{2}$.
**Step:** $= 21 \times 0.07776 \times 0.16 \approx 0.2613$.

---

:: id=bp-010 kp=binom-point d=3
? Given $X \sim B(9, 0.35)$, compute $P(X = 2)$. Round to 4 decimal places.

**Answer:** 0.2162
**Tolerance:** 0.00005
**Explain:** $P(X=2) = \binom{9}{2}(0.35)^{2}(0.65)^{7} \approx 0.2162$.
**Solution:**
**Step:** The number of successes is $X \sim B(9, 0.35)$.
**Step:** $P(X=2) = \binom{9}{2}(0.35)^{2}(0.65)^{7}$.
**Step:** $= 36 \times 0.1225 \times 0.0490223 \approx 0.2162$.

---

:: id=bp-011 kp=binom-point d=4
? A machine produces a faulty part with probability $0.15$, independently. In a batch of $12$ parts, what is the probability that exactly $3$ are faulty? Round to 4 decimal places.

**Answer:** 0.1720
**Tolerance:** 0.00005
**Explain:** $P(X=3) = \binom{12}{3}(0.15)^{3}(0.85)^{9} \approx 0.1720$.
**Solution:**
**Step:** The number of faulty parts is $X \sim B(12, 0.15)$.
**Step:** $P(X=3) = \binom{12}{3}(0.15)^{3}(0.85)^{9}$.
**Step:** $= 220 \times 0.003375 \times 0.231617 \approx 0.1720$.

---

:: id=bp-012 kp=binom-point d=4
? A machine produces a faulty part with probability $0.4$, independently. In a batch of $15$ parts, what is the probability that exactly $6$ are faulty? Round to 4 decimal places.

**Answer:** 0.2066
**Tolerance:** 0.00005
**Explain:** $P(X=6) = \binom{15}{6}(0.4)^{6}(0.6)^{9} \approx 0.2066$.
**Solution:**
**Step:** The number of faulty parts is $X \sim B(15, 0.4)$.
**Step:** $P(X=6) = \binom{15}{6}(0.4)^{6}(0.6)^{9}$.
**Step:** $= 5005 \times 0.004096 \times 0.0100777 \approx 0.2066$.

---

:: id=bp-013 kp=binom-point d=4
? A machine produces a faulty part with probability $0.7$, independently. In a batch of $11$ parts, what is the probability that exactly $8$ are faulty? Round to 4 decimal places.

**Answer:** 0.2568
**Tolerance:** 0.00005
**Explain:** $P(X=8) = \binom{11}{8}(0.7)^{8}(0.3)^{3} \approx 0.2568$.
**Solution:**
**Step:** The number of faulty parts is $X \sim B(11, 0.7)$.
**Step:** $P(X=8) = \binom{11}{8}(0.7)^{8}(0.3)^{3}$.
**Step:** $= 165 \times 0.057648 \times 0.027 \approx 0.2568$.

---

:: id=bp-014 kp=binom-point d=5
? A machine produces a faulty part with probability $0.05$, independently. In a batch of $20$ parts, what is the probability that exactly $2$ are faulty? Round to 4 decimal places.

**Answer:** 0.1887
**Tolerance:** 0.00005
**Explain:** $P(X=2) = \binom{20}{2}(0.05)^{2}(0.95)^{18} \approx 0.1887$.
**Solution:**
**Step:** The number of faulty parts is $X \sim B(20, 0.05)$.
**Step:** $P(X=2) = \binom{20}{2}(0.05)^{2}(0.95)^{18}$.
**Step:** $= 190 \times 0.0025 \times 0.397214 \approx 0.1887$.

---

:: id=bp-015 kp=binom-point d=5
? A machine produces a faulty part with probability $0.85$, independently. In a batch of $16$ parts, what is the probability that exactly $13$ are faulty? Round to 4 decimal places.

**Answer:** 0.2285
**Tolerance:** 0.00005
**Explain:** $P(X=13) = \binom{16}{13}(0.85)^{13}(0.15)^{3} \approx 0.2285$.
**Solution:**
**Step:** The number of faulty parts is $X \sim B(16, 0.85)$.
**Step:** $P(X=13) = \binom{16}{13}(0.85)^{13}(0.15)^{3}$.
**Step:** $= 560 \times 0.120905 \times 0.003375 \approx 0.2285$.

---

:: id=bu-001 kp=binom-upper d=1
? Given $X \sim B(3, \tfrac{1}{2})$, compute $P(X \ge 2)$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $P(X \ge 2) = P(X=2) + P(X=3) = \frac{1}{2}$.

---

:: id=bu-002 kp=binom-upper d=1
? Given $X \sim B(4, \tfrac{1}{2})$, compute $P(X \ge 3)$. Give an exact fraction.

**Answer:** \frac{5}{16}
**Explain:** $P(X \ge 3) = P(X=3) + P(X=4) = \frac{5}{16}$.

---

:: id=bu-003 kp=binom-upper d=1
? Given $X \sim B(5, \tfrac{1}{2})$, compute $P(X \ge 4)$. Give an exact fraction.

**Answer:** \frac{3}{16}
**Explain:** $P(X \ge 4) = P(X=4) + P(X=5) = \frac{3}{16}$.

---

:: id=bu-004 kp=binom-upper d=2
? Given $X \sim B(4, 0.3)$, compute $P(X \ge 3)$. Round to 4 decimal places.

**Answer:** 0.0837
**Tolerance:** 0.00005
**Explain:** $P(X \ge 3) = P(X=3) + P(X=4) \approx 0.0837$.

---

:: id=bu-005 kp=binom-upper d=2
? Given $X \sim B(5, 0.6)$, compute $P(X \ge 4)$. Round to 4 decimal places.

**Answer:** 0.3370
**Tolerance:** 0.00005
**Explain:** $P(X \ge 4) = P(X=4) + P(X=5) \approx 0.3370$.

---

:: id=bu-006 kp=binom-upper d=2
? Given $X \sim B(6, 0.5)$, compute $P(X \ge 5)$. Round to 4 decimal places.

**Answer:** 0.1094
**Tolerance:** 0.00005
**Explain:** $P(X \ge 5) = P(X=5) + P(X=6) \approx 0.1094$.

---

:: id=bu-007 kp=binom-upper d=3
? Given $X \sim B(7, 0.4)$, compute $P(X \ge 5)$. Round to 4 decimal places.

**Answer:** 0.0963
**Tolerance:** 0.00005
**Explain:** $P(X \ge 5) = P(X=5) + P(X=6) + P(X=7) \approx 0.0963$.
**Solution:**
**Step:** $X \sim B(7, 0.4)$ and we need $X \ge 5$.
**Step:** Add the point probabilities: $P(X=5) + P(X=6) + P(X=7)$.
**Step:** $= 0.0774 + 0.0172 + 0.0016 \approx 0.0963$.

---

:: id=bu-008 kp=binom-upper d=3
? Given $X \sim B(8, 0.7)$, compute $P(X \ge 6)$. Round to 4 decimal places.

**Answer:** 0.5518
**Tolerance:** 0.00005
**Explain:** $P(X \ge 6) = P(X=6) + P(X=7) + P(X=8) \approx 0.5518$.
**Solution:**
**Step:** $X \sim B(8, 0.7)$ and we need $X \ge 6$.
**Step:** Add the point probabilities: $P(X=6) + P(X=7) + P(X=8)$.
**Step:** $= 0.2965 + 0.1977 + 0.0576 \approx 0.5518$.

---

:: id=bu-009 kp=binom-upper d=3
? Given $X \sim B(6, 0.25)$, compute $P(X \ge 4)$. Round to 4 decimal places.

**Answer:** 0.0376
**Tolerance:** 0.00005
**Explain:** $P(X \ge 4) = P(X=4) + P(X=5) + P(X=6) \approx 0.0376$.
**Solution:**
**Step:** $X \sim B(6, 0.25)$ and we need $X \ge 4$.
**Step:** Add the point probabilities: $P(X=4) + P(X=5) + P(X=6)$.
**Step:** $= 0.0330 + 0.0044 + 0.0002 \approx 0.0376$.

---

:: id=bu-010 kp=binom-upper d=3
? Given $X \sim B(9, 0.8)$, compute $P(X \ge 7)$. Round to 4 decimal places.

**Answer:** 0.7382
**Tolerance:** 0.00005
**Explain:** $P(X \ge 7) = P(X=7) + P(X=8) + P(X=9) \approx 0.7382$.
**Solution:**
**Step:** $X \sim B(9, 0.8)$ and we need $X \ge 7$.
**Step:** Add the point probabilities: $P(X=7) + P(X=8) + P(X=9)$.
**Step:** $= 0.3020 + 0.3020 + 0.1342 \approx 0.7382$.

---

:: id=bu-011 kp=binom-upper d=4
? Given $X \sim B(10, 0.6)$, compute $P(X > 7)$. Round to 4 decimal places.

**Answer:** 0.1673
**Tolerance:** 0.00005
**Explain:** $P(X \ge 8) = P(X=8) + P(X=9) + P(X=10) \approx 0.1673$.
**Solution:**
**Step:** $X \sim B(10, 0.6)$ and we need $X > 7$, i.e. $X \ge 8$.
**Step:** Add the point probabilities: $P(X=8) + P(X=9) + P(X=10)$.
**Step:** $= 0.1209 + 0.0403 + 0.0060 \approx 0.1673$.

---

:: id=bu-012 kp=binom-upper d=4
? Given $X \sim B(12, 0.9)$, compute $P(X > 9)$. Round to 4 decimal places.

**Answer:** 0.8891
**Tolerance:** 0.00005
**Explain:** $P(X \ge 10) = P(X=10) + P(X=11) + P(X=12) \approx 0.8891$.
**Solution:**
**Step:** $X \sim B(12, 0.9)$ and we need $X > 9$, i.e. $X \ge 10$.
**Step:** Add the point probabilities: $P(X=10) + P(X=11) + P(X=12)$.
**Step:** $= 0.2301 + 0.3766 + 0.2824 \approx 0.8891$.

---

:: id=bu-013 kp=binom-upper d=4
? Given $X \sim B(10, 0.35)$, compute $P(X > 6)$. Round to 4 decimal places.

**Answer:** 0.0260
**Tolerance:** 0.00005
**Explain:** $P(X \ge 7) = P(X=7) + P(X=8) + P(X=9) + P(X=10) \approx 0.0260$.
**Solution:**
**Step:** $X \sim B(10, 0.35)$ and we need $X > 6$, i.e. $X \ge 7$.
**Step:** Add the point probabilities: $P(X=7) + P(X=8) + P(X=9) + P(X=10)$.
**Step:** $= 0.0212 + 0.0043 + 0.0005 + 0.0000 \approx 0.0260$.

---

:: id=bu-014 kp=binom-upper d=5
? A basketball player makes each free throw with probability $0.8$, independently. The player takes $15$ shots. What is the probability of making more than $12$? Round to 4 decimal places.

**Answer:** 0.3980
**Tolerance:** 0.00005
**Explain:** $P(X \ge 13) = P(X=13) + P(X=14) + P(X=15) \approx 0.3980$.
**Solution:**
**Step:** $X \sim B(15, 0.8)$ and we need $X > 12$, i.e. $X \ge 13$.
**Step:** Add the point probabilities: $P(X=13) + P(X=14) + P(X=15)$.
**Step:** $= 0.2309 + 0.1319 + 0.0352 \approx 0.3980$.

---

:: id=bu-015 kp=binom-upper d=5
? A basketball player makes each free throw with probability $0.65$, independently. The player takes $14$ shots. What is the probability of making more than $10$? Round to 4 decimal places.

**Answer:** 0.2205
**Tolerance:** 0.00005
**Explain:** $P(X \ge 11) = P(X=11) + P(X=12) + P(X=13) + P(X=14) \approx 0.2205$.
**Solution:**
**Step:** $X \sim B(14, 0.65)$ and we need $X > 10$, i.e. $X \ge 11$.
**Step:** Add the point probabilities: $P(X=11) + P(X=12) + P(X=13) + P(X=14)$.
**Step:** $= 0.1366 + 0.0634 + 0.0181 + 0.0024 \approx 0.2205$.

---

:: id=bi-001 kp=binom-interval d=1
? Given $X \sim B(4, \tfrac{1}{2})$, compute $P(1 \le X \le 2)$. Give an exact fraction.

**Answer:** \frac{5}{8}
**Explain:** $P(1 \le X \le 2) = P(X=1) + P(X=2) = \frac{5}{8}$.

---

:: id=bi-002 kp=binom-interval d=1
? Given $X \sim B(5, \tfrac{1}{2})$, compute $P(2 \le X \le 3)$. Give an exact fraction.

**Answer:** \frac{5}{8}
**Explain:** $P(2 \le X \le 3) = P(X=2) + P(X=3) = \frac{5}{8}$.

---

:: id=bi-003 kp=binom-interval d=1
? Given $X \sim B(6, \tfrac{1}{2})$, compute $P(2 \le X \le 4)$. Give an exact fraction.

**Answer:** \frac{25}{32}
**Explain:** $P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4) = \frac{25}{32}$.

---

:: id=bi-004 kp=binom-interval d=2
? Given $X \sim B(5, 0.4)$, compute $P(1 \le X \le 2)$. Round to 4 decimal places.

**Answer:** 0.6048
**Tolerance:** 0.00005
**Explain:** $P(1 \le X \le 2) = P(X=1) + P(X=2) \approx 0.6048$.

---

:: id=bi-005 kp=binom-interval d=2
? Given $X \sim B(6, 0.3)$, compute $P(2 \le X \le 3)$. Round to 4 decimal places.

**Answer:** 0.5094
**Tolerance:** 0.00005
**Explain:** $P(2 \le X \le 3) = P(X=2) + P(X=3) \approx 0.5094$.

---

:: id=bi-006 kp=binom-interval d=2
? Given $X \sim B(4, 0.6)$, compute $P(1 \le X \le 3)$. Round to 4 decimal places.

**Answer:** 0.8448
**Tolerance:** 0.00005
**Explain:** $P(1 \le X \le 3) = P(X=1) + P(X=2) + P(X=3) \approx 0.8448$.

---

:: id=bi-007 kp=binom-interval d=3
? Given $X \sim B(8, 0.5)$, compute $P(3 \le X \le 5)$. Round to 4 decimal places.

**Answer:** 0.7109
**Tolerance:** 0.00005
**Explain:** $P(3 \le X \le 5) = P(X=3) + P(X=4) + P(X=5) \approx 0.7109$.
**Solution:**
**Step:** We need $X = 3, \dots, 5$.
**Step:** $P = P(X=3) + P(X=4) + P(X=5)$.
**Step:** $= 0.2188 + 0.2734 + 0.2188 \approx 0.7109$.

---

:: id=bi-008 kp=binom-interval d=3
? Given $X \sim B(10, 0.3)$, compute $P(2 \le X \le 4)$. Round to 4 decimal places.

**Answer:** 0.7004
**Tolerance:** 0.00005
**Explain:** $P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4) \approx 0.7004$.
**Solution:**
**Step:** We need $X = 2, \dots, 4$.
**Step:** $P = P(X=2) + P(X=3) + P(X=4)$.
**Step:** $= 0.2335 + 0.2668 + 0.2001 \approx 0.7004$.

---

:: id=bi-009 kp=binom-interval d=3
? Given $X \sim B(7, 0.45)$, compute $P(2 \le X \le 4)$. Round to 4 decimal places.

**Answer:** 0.7447
**Tolerance:** 0.00005
**Explain:** $P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4) \approx 0.7447$.
**Solution:**
**Step:** We need $X = 2, \dots, 4$.
**Step:** $P = P(X=2) + P(X=3) + P(X=4)$.
**Step:** $= 0.2140 + 0.2918 + 0.2388 \approx 0.7447$.

---

:: id=bi-010 kp=binom-interval d=3
? Given $X \sim B(9, 0.6)$, compute $P(4 \le X \le 6)$. Round to 4 decimal places.

**Answer:** 0.6689
**Tolerance:** 0.00005
**Explain:** $P(4 \le X \le 6) = P(X=4) + P(X=5) + P(X=6) \approx 0.6689$.
**Solution:**
**Step:** We need $X = 4, \dots, 6$.
**Step:** $P = P(X=4) + P(X=5) + P(X=6)$.
**Step:** $= 0.1672 + 0.2508 + 0.2508 \approx 0.6689$.

---

:: id=bi-011 kp=binom-interval d=4
? Given $X \sim B(12, 0.25)$, compute $P(1 < X < 6)$. Round to 4 decimal places.

**Answer:** 0.7872
**Tolerance:** 0.00005
**Explain:** $P(2 \le X \le 5) = P(X=2) + P(X=3) + P(X=4) + P(X=5) \approx 0.7872$.
**Solution:**
**Step:** The integer values in the interval are $2, \dots, 5$.
**Step:** $P = P(X=2) + P(X=3) + P(X=4) + P(X=5)$.
**Step:** $= 0.2323 + 0.2581 + 0.1936 + 0.1032 \approx 0.7872$.

---

:: id=bi-012 kp=binom-interval d=4
? Given $X \sim B(10, 0.7)$, compute $P(5 < X < 9)$. Round to 4 decimal places.

**Answer:** 0.7004
**Tolerance:** 0.00005
**Explain:** $P(6 \le X \le 8) = P(X=6) + P(X=7) + P(X=8) \approx 0.7004$.
**Solution:**
**Step:** The integer values in the interval are $6, \dots, 8$.
**Step:** $P = P(X=6) + P(X=7) + P(X=8)$.
**Step:** $= 0.2001 + 0.2668 + 0.2335 \approx 0.7004$.

---

:: id=bi-013 kp=binom-interval d=4
? Given $X \sim B(15, 0.2)$, compute $P(1 < X < 5)$. Round to 4 decimal places.

**Answer:** 0.6686
**Tolerance:** 0.00005
**Explain:** $P(2 \le X \le 4) = P(X=2) + P(X=3) + P(X=4) \approx 0.6686$.
**Solution:**
**Step:** The integer values in the interval are $2, \dots, 4$.
**Step:** $P = P(X=2) + P(X=3) + P(X=4)$.
**Step:** $= 0.2309 + 0.2501 + 0.1876 \approx 0.6686$.

---

:: id=bi-014 kp=binom-interval d=5
? Given $X \sim B(20, 0.4)$, compute $P(5 < X < 10)$. Round to 4 decimal places.

**Answer:** 0.6297
**Tolerance:** 0.00005
**Explain:** $P(6 \le X \le 9) = P(X=6) + P(X=7) + P(X=8) + P(X=9) \approx 0.6297$.
**Solution:**
**Step:** The integer values in the interval are $6, \dots, 9$.
**Step:** $P = P(X=6) + P(X=7) + P(X=8) + P(X=9)$.
**Step:** $= 0.1244 + 0.1659 + 0.1797 + 0.1597 \approx 0.6297$.

---

:: id=bi-015 kp=binom-interval d=5
? Given $X \sim B(14, 0.55)$, compute $P(4 < X < 9)$. Round to 4 decimal places.

**Answer:** 0.6201
**Tolerance:** 0.00005
**Explain:** $P(5 \le X \le 8) = P(X=5) + P(X=6) + P(X=7) + P(X=8) \approx 0.6201$.
**Solution:**
**Step:** The integer values in the interval are $5, \dots, 8$.
**Step:** $P = P(X=5) + P(X=6) + P(X=7) + P(X=8)$.
**Step:** $= 0.0762 + 0.1398 + 0.1952 + 0.2088 \approx 0.6201$.

---

:: id=bc-001 kp=binom-complement d=1
? Given $X \sim B(10, \tfrac{1}{2})$, compute $P(X \ge 1)$. Give an exact fraction.

**Answer:** \frac{1023}{1024}
**Explain:** $P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\tfrac12\right)^{10} = \frac{1023}{1024}$.

---

:: id=bc-002 kp=binom-complement d=1
? Given $X \sim B(8, \tfrac{1}{2})$, compute $P(X \ge 1)$. Give an exact fraction.

**Answer:** \frac{255}{256}
**Explain:** $P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\tfrac12\right)^{8} = \frac{255}{256}$.

---

:: id=bc-003 kp=binom-complement d=1
? Given $X \sim B(6, \tfrac{1}{2})$, compute $P(X \ge 1)$. Give an exact fraction.

**Answer:** \frac{63}{64}
**Explain:** $P(X \ge 1) = 1 - P(X = 0) = 1 - \left(\tfrac12\right)^{6} = \frac{63}{64}$.

---

:: id=bc-004 kp=binom-complement d=2
? Given $X \sim B(10, 0.2)$, compute $P(X \ge 1)$. Round to 4 decimal places.

**Answer:** 0.8926
**Tolerance:** 0.00005
**Explain:** $P(X \ge 1) = 1 - P(X \le 0) = 1 - 0.1074 \approx 0.8926$.

---

:: id=bc-005 kp=binom-complement d=2
? Given $X \sim B(12, 0.1)$, compute $P(X \ge 1)$. Round to 4 decimal places.

**Answer:** 0.7176
**Tolerance:** 0.00005
**Explain:** $P(X \ge 1) = 1 - P(X \le 0) = 1 - 0.2824 \approx 0.7176$.

---

:: id=bc-006 kp=binom-complement d=2
? Given $X \sim B(8, 0.3)$, compute $P(X \ge 1)$. Round to 4 decimal places.

**Answer:** 0.9424
**Tolerance:** 0.00005
**Explain:** $P(X \ge 1) = 1 - P(X \le 0) = 1 - 0.0576 \approx 0.9424$.

---

:: id=bc-007 kp=binom-complement d=3
? Given $X \sim B(10, 0.3)$, compute $P(X \ge 2)$. Round to 4 decimal places.

**Answer:** 0.8507
**Tolerance:** 0.00005
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.1493 \approx 0.8507$.
**Solution:**
**Step:** Summing $P(X=2)$ to $P(X=10)$ is long, so use the complement.
**Step:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - (P(X=0) + P(X=1))$.
**Step:** $= 1 - 0.1493 \approx 0.8507$.

---

:: id=bc-008 kp=binom-complement d=3
? Given $X \sim B(12, 0.2)$, compute $P(X \ge 2)$. Round to 4 decimal places.

**Answer:** 0.7251
**Tolerance:** 0.00005
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.2749 \approx 0.7251$.
**Solution:**
**Step:** Summing $P(X=2)$ to $P(X=12)$ is long, so use the complement.
**Step:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - (P(X=0) + P(X=1))$.
**Step:** $= 1 - 0.2749 \approx 0.7251$.

---

:: id=bc-009 kp=binom-complement d=3
? Given $X \sim B(15, 0.1)$, compute $P(X \ge 2)$. Round to 4 decimal places.

**Answer:** 0.4510
**Tolerance:** 0.00005
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.5490 \approx 0.4510$.
**Solution:**
**Step:** Summing $P(X=2)$ to $P(X=15)$ is long, so use the complement.
**Step:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - (P(X=0) + P(X=1))$.
**Step:** $= 1 - 0.5490 \approx 0.4510$.

---

:: id=bc-010 kp=binom-complement d=3
? Given $X \sim B(9, 0.4)$, compute $P(X \ge 2)$. Round to 4 decimal places.

**Answer:** 0.9295
**Tolerance:** 0.00005
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.0705 \approx 0.9295$.
**Solution:**
**Step:** Summing $P(X=2)$ to $P(X=9)$ is long, so use the complement.
**Step:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - (P(X=0) + P(X=1))$.
**Step:** $= 1 - 0.0705 \approx 0.9295$.

---

:: id=bc-011 kp=binom-complement d=4
? Each email is spam with probability $0.1$, independently. Out of $20$ emails, what is the probability that at least $3$ are spam? Round to 4 decimal places.

**Answer:** 0.3231
**Tolerance:** 0.00005
**Explain:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.6769 \approx 0.3231$.
**Solution:**
**Step:** Summing $P(X=3)$ to $P(X=20)$ is long, so use the complement.
**Step:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - (P(X=0) + P(X=1) + P(X=2))$.
**Step:** $= 1 - 0.6769 \approx 0.3231$.

---

:: id=bc-012 kp=binom-complement d=4
? Each email is spam with probability $0.25$, independently. Out of $14$ emails, what is the probability that at least $3$ are spam? Round to 4 decimal places.

**Answer:** 0.7189
**Tolerance:** 0.00005
**Explain:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.2811 \approx 0.7189$.
**Solution:**
**Step:** Summing $P(X=3)$ to $P(X=14)$ is long, so use the complement.
**Step:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - (P(X=0) + P(X=1) + P(X=2))$.
**Step:** $= 1 - 0.2811 \approx 0.7189$.

---

:: id=bc-013 kp=binom-complement d=4
? Each email is spam with probability $0.15$, independently. Out of $16$ emails, what is the probability that at least $3$ are spam? Round to 4 decimal places.

**Answer:** 0.4386
**Tolerance:** 0.00005
**Explain:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.5614 \approx 0.4386$.
**Solution:**
**Step:** Summing $P(X=3)$ to $P(X=16)$ is long, so use the complement.
**Step:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - (P(X=0) + P(X=1) + P(X=2))$.
**Step:** $= 1 - 0.5614 \approx 0.4386$.

---

:: id=bc-014 kp=binom-complement d=5
? Each email is spam with probability $0.08$, independently. Out of $25$ emails, what is the probability that at least $3$ are spam? Round to 4 decimal places.

**Answer:** 0.3232
**Tolerance:** 0.00005
**Explain:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - 0.6768 \approx 0.3232$.
**Solution:**
**Step:** Summing $P(X=3)$ to $P(X=25)$ is long, so use the complement.
**Step:** $P(X \ge 3) = 1 - P(X \le 2) = 1 - (P(X=0) + P(X=1) + P(X=2))$.
**Step:** $= 1 - 0.6768 \approx 0.3232$.

---

:: id=bc-015 kp=binom-complement d=5
? Each email is spam with probability $0.3$, independently. Out of $18$ emails, what is the probability that at least $4$ are spam? Round to 4 decimal places.

**Answer:** 0.8354
**Tolerance:** 0.00005
**Explain:** $P(X \ge 4) = 1 - P(X \le 3) = 1 - 0.1646 \approx 0.8354$.
**Solution:**
**Step:** Summing $P(X=4)$ to $P(X=18)$ is long, so use the complement.
**Step:** $P(X \ge 4) = 1 - P(X \le 3) = 1 - (P(X=0) + P(X=1) + P(X=2) + P(X=3))$.
**Step:** $= 1 - 0.1646 \approx 0.8354$.

---

:: id=bc-016 kp=binom-complement d=3
? Given $X \sim B(10, 0.3)$, what is $P(X \ge 2)$?

1. $0.1493$ {mistake=no-complement}
2. $0.8507$
3. $0.9999$ {mistake=swapped-p}
4. $0.6172$ {mistake=off-by-one}
5. $0.2335$

**Correct:** 2
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.1493 = 0.8507$.
**Solution:**
**Step:** Use the complement: $P(X \ge 2) = 1 - P(X \le 1)$.
**Step:** $P(X \le 1) \approx 0.1493$.
**Step:** So $P(X \ge 2) \approx 0.8507$.

---

:: id=bc-017 kp=binom-complement d=3
? Given $X \sim B(12, 0.2)$, what is $P(X \ge 2)$?

1. $0.2749$ {mistake=no-complement}
2. $1.0000$ {mistake=swapped-p}
3. $0.4417$ {mistake=off-by-one}
4. $0.7251$
5. $0.2835$

**Correct:** 4
**Explain:** $P(X \ge 2) = 1 - P(X \le 1) = 1 - 0.2749 = 0.7251$.
**Solution:**
**Step:** Use the complement: $P(X \ge 2) = 1 - P(X \le 1)$.
**Step:** $P(X \le 1) \approx 0.2749$.
**Step:** So $P(X \ge 2) \approx 0.7251$.

---

:: id=bu-016 kp=binom-upper d=3
? Given $X \sim B(8, 0.6)$, what is $P(X \ge 6)$?

1. $0.1064$ {mistake=off-by-one}
2. $0.0498$ {mistake=swapped-p}
3. $0.3154$
4. $0.2090$
5. $0.6846$

**Correct:** 3
**Explain:** $P(X \ge 6)$ includes $X = 6$: the sum of $P(X=6)$ to $P(X=8)$ is $0.3154$.

