---
topic: geometric-and-negative-binomial
title: The Geometric Distribution
order: 210
kps:
  - key: geometric-pmf
    title: "The geometric PMF: waiting for the first success"
    prerequisites: [binomial/binomial-pmf]
---

# Lesson: full
:: id=geometric-and-negative-binomial-lesson minutes=25 title="The Geometric Distribution"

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

# Lesson: recap
:: id=geometric-and-negative-binomial-recap minutes=3 title="The geometric distribution: recap"

## The geometric PMF
:: role=tutorial kp=geometric-pmf

$X$ = the trial of the **first** success, with independent trials and one success probability $p$. $X \sim \text{Geom}(p)$:

$$f(x) = (1-p)^{x-1}p, \qquad x = 1, 2, 3, \dots$$

For intervals, list the values and add the PMF terms; for an unbounded end use the complement, $P(X > a) = 1 - P(X \le a)$. A fixed number of trials with a count of successes is binomial, not geometric.

---

## Example: a geometric probability
:: role=example kp=geometric-pmf

A sensor flags a reading with probability $0.2$. The first flag is on the 3rd reading with probability $0.8^2 \times 0.2 = 0.128$, and the first flag is within the first $2$ readings with probability $0.2 + 0.16 = 0.36$.
