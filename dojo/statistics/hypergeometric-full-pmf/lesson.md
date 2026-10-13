---
topic: hypergeometric-full-pmf
title: The PMF of the Hypergeometric Distribution
order: 222
kps:
  - key: hypergeometric-full-pmf
    title: Writing the whole hypergeometric PMF and finding its support
    prerequisites: [hypergeometric/hypergeometric-pmf]
    from: [hypergeometric-pmf]
---

# Lesson: full
:: id=hypergeometric-full-pmf-lesson minutes=15 title="The PMF of the Hypergeometric Distribution"

## The whole PMF, and which values are possible
:: role=tutorial kp=hypergeometric-full-pmf

When a problem asks for $P(X = x)$ for a general $x$, leave $x$ in the formula. For $X \sim \text{Hypergeometric}(N, K, n)$,

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

Each part has a job: $\binom{K}{x}$ picks the successes, $\binom{N-K}{n-x}$ picks the failures to fill the rest of the sample, and $\binom{N}{n}$ counts every possible sample.

Not every $x$ is possible, and the formula is only valid on the **support**. There are two limits.

- **Upper limit.** The sample cannot hold more successes than it has room for, and it cannot hold more than exist. So $x \le \min(n, K)$.
- **Lower limit.** If there are fewer failures than sample places, the extra places must be filled with successes. At least $n - (N - K)$ successes are forced. Together with $x \ge 0$, this gives $x \ge \max\big(0,\ n - (N - K)\big)$.

---

## Example: constructing the PMF
:: role=example kp=hypergeometric-full-pmf id=hypergeometric-full-pmf-sec1

Given $X \sim \text{Hypergeometric}(21, 8, 6)$, find $P(X = x)$.

**Step 1: identify the parts.** $N = 21$, $K = 8$ successes, $n = 6$, so there are $N - K = 13$ failures. Recall

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$

**Step 2: substitute but keep $x$.** The successes give $\binom{8}{x}$. The sample has $6 - x$ failures, chosen from $13$, giving $\binom{13}{6-x}$. All samples: $\binom{21}{6}$.

**Step 3: write the result.**

$$P(X = x) = \frac{\binom{8}{x}\binom{13}{6-x}}{\binom{21}{6}}.$$

The support is $0 \le x \le 6$: the sample has $6$ places, and $13 \ge 6$ failures are available, so zero successes is possible.

---

:: role=check kp=hypergeometric-full-pmf id=hypergeometric-pmf-lesson-check-4
? A supplier ships $17$ parts and $6$ of them are faulty. Five parts are picked at random and $X$ counts the faulty ones. Fill in the working for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{6}}{\blank{x}}\dbinom{\blank{11}}{\blank{5-x}}}{\dbinom{\blank{17}}{\blank{5}}}$

**Solution:**
**Step:** The PMF is $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$ with $N = 17$, $K = 6$, $n = 5$. There are $17 - 6 = 11$ sound parts.
**Step:** The successes give $\binom{6}{x}$, the failures $\binom{11}{5-x}$ and all samples $\binom{17}{5}$.

---

:: role=check kp=hypergeometric-full-pmf id=hypergeometric-pmf-lesson-check-4b
? Given $X \sim \text{Hypergeometric}(25, 10, 7)$, fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{10}}{\blank{x}}\dbinom{\blank{15}}{\blank{7-x}}}{\dbinom{\blank{25}}{\blank{7}}}$

**Solution:**
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 25$, $K = 10$ and $n = 7$.
**Step:** The failures number $N - K = 25 - 10 = 15$, and the sample holds $7 - x$ of them. So the top is $\binom{10}{x}\binom{15}{7-x}$ and the bottom is $\binom{25}{7}$.

---

## Example: finding the support
:: role=example kp=hypergeometric-full-pmf id=hypergeometric-full-pmf-sec2

For $X \sim \text{Hypergeometric}(15, 11, 8)$, find the smallest and the largest value $X$ can take.

**Step 1: recall the limits.** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$.

**Step 2: the upper limit.** The sample has $n = 8$ places and the population has only $K = 11$ successes, so we can have at most $\min(8, 11) = 8$ successes.

**Step 3: the lower limit.** There are $N - K = 4$ failures but $8$ places in the sample. At best the sample takes all $4$ failures, and the other $8 - 4 = 4$ places must be successes. So $x \ge \max(0, 4) = 4$.

**Step 4: state the support.** $4 \le X \le 8$. (Check: $x = 3$ would need $5$ failures, but only $4$ exist, so $\binom{4}{5} = 0$.)

---

:: role=check kp=hypergeometric-full-pmf id=hypergeometric-pmf-lesson-check-5
? A bin holds $20$ bolts and $6$ are rusty. Seven bolts are drawn at random and $X$ counts the rusty ones. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 0

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$ with $N = 20$, $K = 6$ and $n = 7$.
**Step:** There are $20 - 6 = 14$ good bolts, more than the $7$ places, so all $7$ can be good and the smallest value is $0$. The sample cannot hold more than the $6$ rusty bolts that exist, so the largest value is $\min(7, 6) = 6$.

---

:: role=check kp=hypergeometric-full-pmf id=hypergeometric-pmf-lesson-check-5b
? Given $X \sim \text{Hypergeometric}(14, 12, 9)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 7

**Input:** Largest value:
**Answer:** 9

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$ with $N = 14$, $K = 12$ and $n = 9$.
**Step:** There are only $N - K = 2$ failures, so at least $9 - 2 = 7$ sample places must be successes. The most the sample can hold is $\min(9, 12) = 9$. The support is $7 \le x \le 9$.

---

# Lesson: recap
:: id=hypergeometric-full-pmf-recap minutes=3 title="The PMF of the hypergeometric distribution: recap"

## The whole PMF and its support
:: role=tutorial kp=hypergeometric-full-pmf

For $X \sim \text{Hypergeometric}(N, K, n)$, keep $x$ as a letter:

$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}, \qquad \max\big(0,\ n-(N-K)\big) \le x \le \min(n, K).$$

The upper limit: the sample holds at most $n$ items and there are only $K$ successes. The lower limit: if the $N - K$ failures cannot fill the sample, the leftover places must be successes.

**Example.** For $\text{Hypergeometric}(12, 9, 6)$ there are $3$ failures for $6$ places, so $3 \le x \le 6$, and $f(x) = \dfrac{\binom{9}{x}\binom{3}{6-x}}{\binom{12}{6}}$.
