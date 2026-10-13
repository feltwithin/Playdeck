:: id=cdf-01 kp=cdf d=1 section=cdf-sec1
? The number $X$ of failed sensors in a test has the PMF below. Let $F$ be its CDF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.4 | 0.3 | 0.2 | 0.1 |

Find $F(1)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** $F(1) = P(X \le 1)$, the probability that $X$ is $1$ or less. In this support that means $X \in \{0, 1\}$.
**Step:** Add the probabilities of those two values, because the CDF is a running total: $F(1) = f(0) + f(1) = 0.4 + 0.3$.
**Step:** So $F(1) = 0.7$. Check: the values above $1$ are $2$ and $3$, with $0.2 + 0.1 = 0.3$, and $1 - 0.3 = 0.7$.

---

:: id=cdf-02 kp=cdf d=1 section=cdf-sec1
? The number $Y$ of retries a link needs has the PMF below. Let $F$ be its CDF.

| $y$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(y)$ | 0.25 | 0.35 | 0.3 | 0.1 |

Find $F(3)$.

**Answer:** 0.9

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$:
$$F(y) = P(Y \le y) = \sum_{t \le y} f(t).$$
**Step:** By definition $F(3) = P(Y \le 3)$, so we need every value of $Y$ that is $3$ or less: $1$, $2$ and $3$.
**Step:** Add their probabilities: $F(3) = 0.25 + 0.35 + 0.3 = 0.9$.
**Step:** Check: only $y = 4$ is left out, and $1 - f(4) = 1 - 0.1 = 0.9$.

---

:: id=cdf-03 kp=cdf d=2 section=cdf-sec1
? The random variable $Y$ has the PMF $f$ and CDF $F$ in the table below.

| $y$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(y)$ | 0.2 | 0.1 | 0.3 | 0.25 | 0.15 |
| $F(y)$ | 0.2 | $a$ | 0.6 | $b$ | $c$ |

Find $a + b + c$.

**Answer:** 2.15

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** Each entry of $F$ is the running total of $f$ up to that value, so we compute the three missing entries one at a time.
**Step:** $a = F(1) = f(0) + f(1) = 0.2 + 0.1 = 0.3$.
**Step:** $b = F(3) = F(2) + f(3) = 0.6 + 0.25 = 0.85$. We reuse the given $F(2)$ instead of adding everything again.
**Step:** $c = F(4) = F(3) + f(4) = 0.85 + 0.15 = 1$. The last CDF value is always $1$, which confirms the running total.
**Step:** The requested sum is $a + b + c = 0.3 + 0.85 + 1 = 2.15$.

---

:: id=cdf-04 kp=cdf d=2 section=cdf-sec1
? The number $X$ of defective units in a pair-test has the PMF below. Let $F$ be its CDF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | $\frac16$ | $\frac13$ | $\frac14$ | $\frac14$ |

Find $F(2)$ as a fraction in lowest terms.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** $F(2) = P(X \le 2)$, so we add $f(0)$, $f(1)$ and $f(2)$.
**Step:** Put the three fractions over $12$: $\tfrac{2}{12} + \tfrac{4}{12} + \tfrac{3}{12} = \tfrac{9}{12}$.
**Step:** Reduce $\tfrac{9}{12}$ to $\tfrac34$. Check: the only value above $2$ is $3$, with $\tfrac14$, and $1 - \tfrac14 = \tfrac34$.

---

:: id=cdf-05 kp=cdf d=2 section=cdf-sec1
? The time $X$ (in seconds) for a unit to reset has the PMF below. Let $F$ be its CDF.

| $x$ | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.3 | 0.25 | 0.15 |

Find $F(6)$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** $F(6) = P(X \le 6)$, the chance the reset takes at most $6$ seconds. The values that qualify are $2$, $4$ and $6$.
**Step:** $F(6) = f(2) + f(4) + f(6) = 0.1 + 0.2 + 0.3 = 0.6$.
**Step:** Check with the values left out: $8$ and $10$ have $0.25 + 0.15 = 0.4$, and $1 - 0.4 = 0.6$.

---

:: id=cdf-06 kp=cdf d=3 section=cdf-sec1
? The number $X$ of faulty relays in a pack has the PMF below. Let $F$ be its CDF.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.2 | 0.3 | 0.4 | 0.1 |

Find $F(2.5)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$, defined for every real number $x$, not only the values of $X$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** The CDF is defined for every real number: $F(2.5) = P(X \le 2.5)$. The value $2.5$ is not in the support, but the definition still works.
**Step:** The values of $X$ that are at most $2.5$ are $1$ and $2$, because $3$ is already too big.
**Step:** $F(2.5) = f(1) + f(2) = 0.2 + 0.3 = 0.5$.
**Step:** This equals $F(2)$. On the staircase, the graph is flat between $2$ and $3$, so any $x$ in that gap has the same height.

---

:: id=cdf-07 kp=cdf d=3 section=cdf-sec1
? The number $X$ of failed units in a sample has this PMF:

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.2 | 0.4 | 0.2 | 0.1 |

Build the graph of the CDF $F(x)$. The steps at $x = 0$ and $x = 1$ are drawn. Add the points for $x = 2, 3, 4$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 1 step 0.1 "F(x)"; steps; given (0,0.1) (1,0.3)
**Answer:** (2,0.7) (3,0.9) (4,1)

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$, a step function that jumps by $f(x)$ at each value $x$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** $F$ is the running total of the PMF, so each step starts at the previous height and rises by $f(x)$. The drawn steps are $F(0) = 0.1$ and $F(1) = 0.1 + 0.2 = 0.3$.
**Step:** $F(2) = 0.3 + 0.4 = 0.7$, so place a point at height $0.7$ above $x = 2$.
**Step:** $F(3) = 0.7 + 0.2 = 0.9$ and $F(4) = 0.9 + 0.1 = 1$. Place those two points.
**Step:** The graph ends at height $1$, as every CDF does. Each rise matches the PMF value at that $x$, so the biggest jump is at $x = 2$, where $f(2) = 0.4$.

---

:: id=cdf-08 kp=cdf d=3 section=cdf-sec1
? The number $X$ of retries a transmission needs has this PMF:

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $f(x)$ | 0.35 | 0.25 | 0.3 | 0.1 |

Build the graph of the CDF $F(x)$. The step at $x = 1$ is drawn. Add the points for $x = 2, 3, 4$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 1 step 0.05 "F(x)"; steps; given (1,0.35)
**Answer:** (2,0.6) (3,0.9) (4,1)

**Solution:**
**Step:** Recall the cumulative distribution function (CDF), the running total of the PMF $f$, a step function that jumps by $f(x)$ at each value $x$:
$$F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** Before $x = 1$ no probability has been collected, so $F$ is $0$ there. At $x = 1$ it jumps to $f(1) = 0.35$, the step already drawn.
**Step:** At $x = 2$ we add $f(2) = 0.25$, so $F(2) = 0.35 + 0.25 = 0.6$.
**Step:** At $x = 3$ we add $0.3$ to get $F(3) = 0.9$, and at $x = 4$ we add $0.1$ to get $F(4) = 1$.
**Step:** Place the three points at those heights. The check is that the last step reaches $1$.

---

:: id=cdf-09 kp=cdf d=4 section=cdf-sec1
? In a run of $40$ boards, the numbers of faulty solder joints were: $0$ joints on $6$ boards, $1$ joint on $10$ boards, $2$ joints on $16$ boards and $3$ joints on $8$ boards. Let $X$ be the number of faulty joints on a randomly chosen board. Build the graph of its CDF $F(x)$. The step at $x = 0$ is drawn. Add the points for $x = 1, 2, 3$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 1 step 0.05 "F(x)"; steps; given (0,0.15)
**Answer:** (1,0.4) (2,0.8) (3,1)

**Solution:**
**Step:** Recall the PMF from counts, and the CDF as its running total:
$$f(x) = \frac{\text{count at } x}{n}, \qquad F(x) = P(X \le x) = \sum_{t \le x} f(t).$$
**Step:** First turn the counts into probabilities by dividing by $40$: $f(0) = \tfrac{6}{40} = 0.15$, $f(1) = \tfrac{10}{40} = 0.25$, $f(2) = \tfrac{16}{40} = 0.4$ and $f(3) = \tfrac{8}{40} = 0.2$.
**Step:** The CDF is the running total: $F(0) = 0.15$ (the step already drawn), $F(1) = 0.15 + 0.25 = 0.4$.
**Step:** Continue: $F(2) = 0.4 + 0.4 = 0.8$ and $F(3) = 0.8 + 0.2 = 1$.
**Step:** Place points at $(1, 0.4)$, $(2, 0.8)$ and $(3, 1)$. Check using counts: at most $1$ joint happened on $6 + 10 = 16$ of the $40$ boards, and $\tfrac{16}{40} = 0.4$.

---

:: id=cdf-10 kp=cdf d=1 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.5 | 0.8 | 1 |

Find $P(X = 3)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-).$$
**Step:** $F(3)$ covers the values up to $3$, and $F(2)$ covers the values up to $2$. Their difference leaves just the value $3$.
**Step:** $P(X = 3) = F(3) - F(2) = 0.8 - 0.5$.
**Step:** The answer is $0.3$, the height of the jump of the staircase at $x = 3$.

---

:: id=cdf-11 kp=cdf d=1 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|
| $F(x)$ | 0.25 | 0.35 | 0.6 | 0.9 | 1 |

Find $P(X = 5)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-).$$
**Step:** The probability of a single value is the jump of $F$ there: $P(X = 5) = F(5) - F(4)$, where $4$ is the value just before $5$ in the table.
**Step:** $F(5) = 0.6$ and $F(4) = 0.35$.
**Step:** $P(X = 5) = 0.6 - 0.35 = 0.25$, which is the height of the jump of the staircase at $x = 5$.

---

:: id=cdf-12 kp=cdf d=2 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.25 | 0.45 | 0.75 | 1 |

Find $P(X = 2)$.

**Answer:** 0.2

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-).$$
**Step:** To isolate the single value $2$, subtract everything below it from everything up to it: $P(X = 2) = F(2) - F(1)$.
**Step:** Read $F(2) = 0.45$ and $F(1) = 0.25$ from the table.
**Step:** $P(X = 2) = 0.45 - 0.25 = 0.2$. This is the jump of the staircase at $x = 2$.

---

:: id=cdf-13 kp=cdf d=2 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | $\frac16$ | $\frac12$ | $\frac23$ | $1$ |

Find $P(X = 2)$ as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-).$$
**Step:** The probability of the single value $2$ is the jump of $F$ at $2$: $P(X = 2) = F(2) - F(1)$.
**Step:** Substitute: $\tfrac12 - \tfrac16$.
**Step:** Over a common denominator of $6$ this is $\tfrac36 - \tfrac16 = \tfrac26 = \tfrac13$.

---

:: id=cdf-14 kp=cdf d=3 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | 0.3 | 0.5 | 0.8 | 1 |

Find $P(X = 1)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-), \qquad F(x^-) = 0 \text{ at the smallest value}.$$
**Step:** Usually we subtract the CDF at the previous value, but $1$ is the smallest value of $X$, so there is no previous value to subtract.
**Step:** Nothing can be below the smallest value, so $F$ is $0$ before it. Then $P(X = 1) = F(1) - 0$.
**Step:** $P(X = 1) = F(1) = 0.3$. On the graph the staircase starts at height $0$ and jumps straight to $0.3$ at $x = 1$.
**Step:** Check with the other jumps: $P(X = 2) = 0.2$, $P(X = 3) = 0.3$ and $P(X = 4) = 0.2$. Together with $0.3$ they add to $1$.

---

:: id=cdf-15 kp=cdf d=3 section=cdf-sec2
? The CDF of $X$ is given below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.05 | 0.2 | 0.45 | 0.7 | 0.9 | 1 |

Find $P(X = 4)$.

**Answer:** 0.2

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $x^-$ is the value just before $x$ in the support:
$$P(X = x) = F(x) - F(x^-).$$
**Step:** The question asks for one value, $4$, so we want the jump of $F$ at $4$. The value just before it is $3$.
**Step:** $P(X = 4) = F(4) - F(3)$, with $F(4) = 0.9$ and $F(3) = 0.7$.
**Step:** Subtract: $0.9 - 0.7 = 0.2$.
**Step:** Check by looking at the next jump too: $P(X = 5) = 1 - 0.9 = 0.1$, which is small and positive, as the end of a staircase should be.

---

:: id=cdf-16 kp=cdf d=4 section=cdf-sec2
? The CDF of $Y$ is given below.

| $y$ | 0 | $\frac12$ | $1$ | $\frac32$ | $2$ |
|---|---|---|---|---|---|
| $F(y)$ | 0.1 | 0.25 | 0.5 | 0.9 | 1 |

Find $P\left(Y = \tfrac32\right)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall how a single probability comes from the CDF: it is the jump of $F$ at that value, where $y^-$ is the value just before $y$ in the support:
$$P(Y = y) = F(y) - F(y^-).$$
**Step:** The values of $Y$ are half-integers, but the idea is unchanged: the probability of one value is the jump of $F$ there.
**Step:** The value just before $\tfrac32$ in the table is $1$, not $\tfrac12$. So we subtract $F(1)$.
**Step:** $P\left(Y = \tfrac32\right) = F\left(\tfrac32\right) - F(1) = 0.9 - 0.5 = 0.4$.
**Step:** Check by adding all the jumps: $0.1 + 0.15 + 0.25 + 0.4 + 0.1 = 1$. The probabilities add to $1$, so the table is consistent.

---

:: id=cdf-17 kp=cdf d=3 section=cdf-sec2
? A random variable takes the values $1, 2, 3, 4, 5$ and has CDF $F$. Fill in the formula for the probability of the single value $4$.

**Template:** $P(X = 4) = F(\blank{4}) - F(\blank{3})$

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
**Step:** $F(4)$ is the probability of all the values up to $4$.
**Step:** $F(3)$ is the probability of all the values up to $3$, which is the value just before $4$.
**Step:** Subtracting removes everything up to $3$ and leaves only the value $4$, so $P(X = 4) = F(4) - F(3)$.
**Step:** Note that we subtract $F(3)$, the CDF at the previous value, and not $F(4)$ itself. Subtracting $F(4)$ would leave nothing, because it would remove the value $4$ as well.

---

:: id=cdf-18 kp=cdf d=2 section=cdf-sec3
? The CDF of $X$ is given below.

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.3 | 0.7 | 1 |

Find $P(4 < X \le 6)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
**Step:** The interval has exactly the form $a < X \le b$ with $a = 4$ and $b = 6$, so the rule $P(a < X \le b) = F(b) - F(a)$ applies directly.
**Step:** Read $F(6) = 0.7$ and $F(4) = 0.3$ from the table, the CDF at the right end and at the left end.
**Step:** Subtract: $P(4 < X \le 6) = 0.7 - 0.3 = 0.4$. This is the probability of the single value $6$, the only one in the interval.

---

:: id=cdf-19 kp=cdf d=2 section=cdf-sec3
? The CDF of $X$ is given below.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.3 | 0.55 | 0.8 | 1 |

Find $P(1 < X \le 3)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
**Step:** This is the form $a < X \le b$ with $a = 1$ and $b = 3$, so we use $F(b) - F(a)$.
**Step:** $F(3) = 0.8$ counts everything up to $3$, and $F(1) = 0.3$ counts everything up to $1$.
**Step:** $P(1 < X \le 3) = 0.8 - 0.3 = 0.5$. This is the probability of the values $2$ and $3$, whose jumps are $0.25$ each.

---

:: id=cdf-20 kp=cdf d=3 section=cdf-sec3
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.25 | 0.4 | 0.6 | 0.85 | 1 |

Find $P(3 \le X \le 5)$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
The rule needs the left end excluded and the right end included.
**Step:** The rule needs the left end excluded, but $3 \le X$ includes $3$. Since the value just before $3$ is $2$, "$3 \le X$" is the same as "$2 < X$".
**Step:** So $P(3 \le X \le 5) = P(2 < X \le 5)$, which has the form $a < X \le b$ with $a = 2$ and $b = 5$.
**Step:** $P(2 < X \le 5) = F(5) - F(2) = 0.85 - 0.25$.
**Step:** The answer is $0.6$. Check by adding the jumps at $3$, $4$ and $5$: $0.15 + 0.2 + 0.25 = 0.6$.

---

:: id=cdf-21 kp=cdf d=3 section=cdf-sec3
? The CDF of $Y$ is given below.

| $y$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $F(y)$ | 0.15 | 0.3 | 0.5 | 0.65 | 0.85 | 1 |

Find $P(2 \le Y < 5)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
The rule needs the left end excluded and the right end included.
**Step:** Both ends are the wrong way round for the rule. The left end $2 \le Y$ includes $2$, which is the same as $1 < Y$ since $1$ is the value just before it.
**Step:** The right end $Y < 5$ leaves out $5$, which is the same as $Y \le 4$, since $4$ is the value just before $5$.
**Step:** So $P(2 \le Y < 5) = P(1 < Y \le 4) = F(4) - F(1)$.
**Step:** $F(4) - F(1) = 0.65 - 0.15 = 0.5$. Check with the jumps at $2$, $3$ and $4$: $0.15 + 0.2 + 0.15 = 0.5$.

---

:: id=cdf-22 kp=cdf d=3 section=cdf-sec3
? The CDF of $Y$ is given below.

| $y$ | 0 | $\frac12$ | $1$ | $\frac32$ | $2$ |
|---|---|---|---|---|---|
| $F(y)$ | $\frac1{10}$ | $\frac3{10}$ | $\frac12$ | $\frac45$ | $1$ |

Find $P\left(\tfrac12 \le Y \le \tfrac32\right)$ as a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(y) = P(Y \le y), \qquad P(a < Y \le b) = F(b) - F(a).$$
The rule needs the left end excluded and the right end included.
**Step:** The left end $\tfrac12 \le Y$ includes $\tfrac12$. The value just before $\tfrac12$ is $0$, so this is the same as $0 < Y$.
**Step:** Therefore $P\left(\tfrac12 \le Y \le \tfrac32\right) = P\left(0 < Y \le \tfrac32\right) = F\left(\tfrac32\right) - F(0)$.
**Step:** Over a denominator of $10$, $F\left(\tfrac32\right) = \tfrac45 = \tfrac{8}{10}$ and $F(0) = \tfrac{1}{10}$.
**Step:** The difference is $\tfrac{8}{10} - \tfrac{1}{10} = \tfrac{7}{10}$. This is the sum of the jumps at $\tfrac12$, $1$ and $\tfrac32$: $\tfrac{2}{10} + \tfrac{2}{10} + \tfrac{3}{10}$.

---

:: id=cdf-23 kp=cdf d=3 section=cdf-sec3
? The CDF of $Y$ is given below.

| $y$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $F(y)$ | 0.1 | 0.3 | 0.5 | 0.8 | 1 |

Find $P(Y < 3)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the CDF, which only counts values up to and including a point:
$$F(y) = P(Y \le y).$$
A strict inequality $Y < c$ is the same as $Y \le c^-$, where $c^-$ is the value just before $c$ in the support.
**Step:** The sign $<$ leaves out $3$, so "$Y < 3$" means $Y \le 2$, because $2$ is the value just before $3$.
**Step:** That is exactly the CDF at $2$: $P(Y < 3) = P(Y \le 2) = F(2)$.
**Step:** Read $F(2) = 0.3$ from the table, so $P(Y < 3) = 0.3$.
**Step:** The slip to avoid is using $F(3) = 0.5$, which would also count the value $3$ and give $P(Y \le 3)$ instead.

---

:: id=cdf-24 kp=cdf d=4 section=cdf-sec3
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.3 | 0.6 | 0.85 | 1 |

Find $P(1 < X < 4)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
A strict right end $X < c$ must first be rewritten as $X \le c^-$, where $c^-$ is the value just before $c$ in the support.
**Step:** Both ends are strict. The left end $1 < X$ is already in the right form, but the right end $X < 4$ must become $X \le 3$, since $3$ is the value just before $4$.
**Step:** So $P(1 < X < 4) = P(1 < X \le 3)$, which has the form $a < X \le b$.
**Step:** $P(1 < X \le 3) = F(3) - F(1) = 0.6 - 0.1 = 0.5$.
**Step:** Check by listing the values left in the interval: $2$ and $3$, with jumps $0.2$ and $0.3$, which add to $0.5$.

---

:: id=cdf-25 kp=cdf d=2 section=cdf-sec3
? A random variable takes the values $1, 2, \dots, 6$ and has CDF $F$. Fill in the formula for $P(2 < X \le 5)$.

**Template:** $P(2 < X \le 5) = F(\blank{5}) - F(\blank{2})$

**Solution:**
**Step:** Recall the CDF, and how to read a probability for a range of values from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a).$$
**Step:** The right end $5$ is included, so we need the CDF at $5$, which counts everything up to and including $5$.
**Step:** The left end $2$ is excluded, so we subtract the CDF at $2$, which counts everything up to and including $2$.
**Step:** What remains is the values $3$, $4$ and $5$, which is exactly the event $2 < X \le 5$. So $P(2 < X \le 5) = F(5) - F(2)$.

---

:: id=cdf-26 kp=cdf d=2 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $F(x)$ | 0.3 | 0.5 | 0.75 | 0.9 | 1 |

Find $P(X > 3)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X > a) = 1 - F(a).$$
**Step:** The CDF counts from the bottom, so for an event pointing upward we take the complement: $P(X > 3) = 1 - P(X \le 3) = 1 - F(3)$.
**Step:** Read the value from the table: $F(3) = 0.75$.
**Step:** $P(X > 3) = 1 - 0.75 = 0.25$. Check: the jumps at $4$ and $5$ are $0.15$ and $0.1$, which add to $0.25$.

---

:: id=cdf-27 kp=cdf d=2 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 2 | 4 | 6 | 8 | 10 |
|---|---|---|---|---|---|
| $F(x)$ | 0.15 | 0.4 | 0.55 | 0.9 | 1 |

Find $P(X > 6)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X > a) = 1 - F(a).$$
**Step:** "More than $6$" is the opposite of "at most $6$", so $P(X > 6) = 1 - F(6)$.
**Step:** Read $F(6) = 0.55$ from the table. The CDF at $6$ is the chance that $X$ is $6$ or less.
**Step:** Subtract it from $1$: $P(X > 6) = 1 - 0.55 = 0.45$. Check: the jumps at $8$ and $10$ are $0.35$ and $0.1$, which add to $0.45$.

---

:: id=cdf-28 kp=cdf d=3 section=cdf-sec4
? The CDF of the number $T$ of minutes a unit runs before a fault is given below.

| $t$ | 6 | 9 | 12 | 15 | 18 |
|---|---|---|---|---|---|
| $F(t)$ | 0.1 | 0.3 | 0.55 | 0.85 | 1 |

Find $P(T \ge 12)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(t) = P(T \le t), \qquad P(T \ge c) = 1 - P(T < c) = 1 - F(c^-),$$
where $c^-$ is the value just before $c$ in the support.
**Step:** The sign $\ge$ includes $12$, so the complement is "$T$ is below $12$", which means $T \le 9$ because $9$ is the value just before $12$.
**Step:** So $P(T \ge 12) = 1 - P(T \le 9) = 1 - F(9)$.
**Step:** $F(9) = 0.3$, so $P(T \ge 12) = 1 - 0.3 = 0.7$.
**Step:** The slip to avoid is $1 - F(12) = 0.45$, which would be $P(T > 12)$ and miss the value $12$.

---

:: id=cdf-29 kp=cdf d=3 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.25 | 0.5 | 0.7 | 0.9 | 1 |

Find $P(X \ge 3)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X \ge c) = 1 - P(X < c) = 1 - F(c^-),$$
where $c^-$ is the value just before $c$ in the support.
**Step:** The event $X \ge 3$ includes $3$. Its complement is "$X$ is less than $3$", which is $X \le 2$.
**Step:** So $P(X \ge 3) = 1 - P(X \le 2) = 1 - F(2)$, using the complement rule with the CDF.
**Step:** Read $F(2) = 0.5$ from the table, so $P(X \ge 3) = 1 - 0.5 = 0.5$.
**Step:** Check with the jumps at $3$, $4$ and $5$: $0.2 + 0.2 + 0.1 = 0.5$.

---

:: id=cdf-30 kp=cdf d=3 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | $\frac18$ | $\frac12$ | $\frac34$ | $1$ |

Find $P(X \ge 2)$ as a fraction.

**Answer:** \frac{7}{8}

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X \ge c) = 1 - P(X < c) = 1 - F(c^-),$$
where $c^-$ is the value just before $c$ in the support.
**Step:** The event $X \ge 2$ includes $2$. The value just below $2$ is $1$, so the complement is $X \le 1$.
**Step:** Use the complement rule with the CDF: $P(X \ge 2) = 1 - P(X \le 1) = 1 - F(1)$.
**Step:** Read $F(1) = \tfrac18$ from the table, so $P(X \ge 2) = 1 - \tfrac18 = \tfrac78$.
**Step:** Check with the jumps at $2$, $3$ and $4$: $\tfrac38 + \tfrac14 + \tfrac14 = \tfrac78$.

---

:: id=cdf-31 kp=cdf d=4 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.5 | 0.8 | 1 |

Find $P(X \ge 1)$.

**Answer:** 1

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X \ge c) = 1 - P(X < c) = 1 - F(c^-),$$
where $c^-$ is the value just before $c$ in the support.
**Step:** Following the usual move, $X \ge 1$ has the complement "$X$ is below $1$". We need the CDF at the value just before $1$.
**Step:** But $1$ is the smallest value $X$ can take, so there is nothing below it and $P(X < 1) = 0$. In terms of the staircase, $F$ is $0$ before the first step.
**Step:** So $P(X \ge 1) = 1 - 0 = 1$. The event covers every possible value.
**Step:** The trap is to write $1 - F(1) = 0.8$. That would be $P(X > 1)$, which leaves out the value $1$.

---

:: id=cdf-32 kp=cdf d=4 section=cdf-sec4
? The CDF of $X$ is given below.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $F(x)$ | 0.2 | 0.5 | 0.8 | 1 |

Find $P(X > 2.5)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the CDF and the complement rule, which turns an upward event into a downward one:
$$F(x) = P(X \le x), \qquad P(X > a) = 1 - F(a).$$
**Step:** The complement of $X > 2.5$ is $X \le 2.5$, so $P(X > 2.5) = 1 - F(2.5)$. The number $2.5$ is not in the table, so we have to work out $F(2.5)$.
**Step:** $F(2.5) = P(X \le 2.5)$. The only values of $X$ that are at most $2.5$ are $1$ and $2$, so $F(2.5) = F(2) = 0.5$.
**Step:** $P(X > 2.5) = 1 - 0.5 = 0.5$.
**Step:** Check by listing the values above $2.5$: they are $3$ and $4$, with jumps $0.3$ and $0.2$, which add to $0.5$.

---

:: id=cdf-33 kp=cdf d=4 section=cdf-sec4
? The CDF of the number $X$ of retries a link needs is given below.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.1 | 0.3 | 0.6 | 0.85 | 0.95 | 1 |

A link is flagged when it needs fewer than $3$ retries or more than $4$. Find $P(X < 3 \text{ or } X > 4)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall the CDF, and how to read probabilities from it:
$$F(x) = P(X \le x), \qquad P(a < X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a).$$
**Step:** The two parts do not overlap, so we find each probability from the CDF and add them.
**Step:** "Fewer than $3$" means $X \le 2$, so $P(X < 3) = F(2) = 0.3$.
**Step:** "More than $4$" is a complement: $P(X > 4) = 1 - F(4) = 1 - 0.85 = 0.15$.
**Step:** Add the two parts: $0.3 + 0.15 = 0.45$. Check from the middle: the unflagged values are $3$ and $4$, with probability $F(4) - F(2) = 0.55$, and $1 - 0.55 = 0.45$.
