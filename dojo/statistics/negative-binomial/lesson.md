---
topic: negative-binomial
title: The Negative Binomial Distribution
order: 214
kps:
  - key: negative-binomial-pmf
    title: "The negative binomial PMF: waiting for the r-th success"
    prerequisites: [geometric-and-negative-binomial/geometric-pmf]
---

# Lesson: full
:: id=negative-binomial-lesson minutes=25 title="The Negative Binomial Distribution"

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

# Lesson: recap
:: id=negative-binomial-recap minutes=3 title="The Negative Binomial Distribution: recap"

## The negative binomial PMF
:: role=tutorial kp=negative-binomial-pmf

$X$ = the trial of the $r$-th success. $X \sim \text{NB}(r, p)$:

$$f(x) = \binom{x-1}{r-1}(1-p)^{x-r}p^{r}, \qquad x = r, r+1, \dots$$

The last trial is a success, and the earlier $r - 1$ successes sit anywhere among the first $x - 1$ trials. Intervals work as for the geometric: list the values (starting at $r$) or use the complement. $\text{NB}(1, p)$ is $\text{Geom}(p)$.

---

## Example: a negative binomial probability
:: role=example kp=negative-binomial-pmf

$X \sim \text{NB}(3, 0.5)$. Then $P(X = 4) = \dbinom{3}{2}(0.5)^{1}(0.5)^{3} = 3 \times 0.0625 = 0.1875$.

