---
topic: binomial-cdf
title: The CDF of the Binomial Distribution
order: 204
kps:
  - key: binomial-cdf-tables
    title: Building and reading a binomial CDF table
    prerequisites: [binomial/binomial-intervals, discrete-random-variables/cdf]
    from: [binomial-cumulative]
---

# Lesson: full
:: id=binomial-cdf-lesson minutes=20 title="The CDF of the Binomial Distribution"

## The CDF table
:: role=tutorial kp=binomial-cdf-tables

The cumulative distribution function is $F(x) = P(X \le x)$. For a binomial variable we list it in a table, one row per value $x = 0, 1, \dots, n$. Each entry is the previous entry plus one new PMF value:

$$F(x) = F(x - 1) + f(x).$$

Two facts help: $F$ never decreases as $x$ grows, and $F(n) = 1$ because $n$ is the largest possible value.

---

## Example: completing a CDF table
:: role=example kp=binomial-cdf-tables id=binomial-cdf-tables-sec1

For $X \sim B(6, 0.35)$ the CDF table is below. Fill in the two missing entries, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0754 | 0.3191 | 0.6471 | 0.8826 | 0.9777 | ? | ? |

**Step 1: the last entry is free.** $n = 6$ is the largest value, so $F(6) = 1$.

**Step 2: build $F(5)$ from $F(4)$.** Since $F(5) = F(4) + f(5)$, we only need $f(5)$:

$$f(5) = \binom{6}{5}\, 0.35^{5}\, 0.65 = 6 \times 0.0052522 \times 0.65 \approx 0.0205.$$

**Step 3: add.** $F(5) = 0.9777 + 0.0205 = 0.9982$.

**Step 4: check.** The entries should rise to $1$, and $0.9777 < 0.9982 < 1$ does that.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-6
? For $X \sim B(5, 0.3)$ the CDF table is below. Fill in $F(4)$ and $F(5)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.1681 | 0.5282 | 0.8369 | 0.9692 | ? | ? |

**Input:** $F(4)$:
**Answer:** 0.9976
**Tolerance:** 0.00005
**Input:** $F(5)$:
**Answer:** 1

**Solution:**
**Step:** Recall that $F(x) = F(x-1) + f(x)$ and that $F(n) = 1$. Here $n = 5$, so $F(5) = 1$.
**Step:** For $F(4)$ we add $f(4) = \dbinom{5}{4}\, 0.3^{4}\, 0.7 = 5 \times 0.0081 \times 0.7 = 0.02835$ to $F(3) = 0.9692$. The sum is $0.99755$, which rounds to $0.9976$.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-6b
? For $X \sim B(7, 0.3)$ the CDF table is below. Fill in $F(5)$ and $F(6)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0824 | 0.3294 | 0.6471 | 0.8740 | 0.9712 | ? | ? | 1 |

**Input:** $F(5)$:
**Answer:** 0.9962
**Input:** $F(6)$:
**Answer:** 0.9998
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that each table entry is the previous one plus one PMF value, $F(x) = F(x-1) + f(x)$. For $F(5)$ we need $f(5) = \dbinom{7}{5}\, 0.3^{5}\, 0.7^{2} = 21 \times 0.00243 \times 0.49 \approx 0.0250$, so $F(5) = 0.9712 + 0.0250 = 0.9962$.
**Step:** For $F(6)$ we need $f(6) = 7 \times 0.3^{6} \times 0.7 \approx 0.0036$, so $F(6) = 0.9962 + 0.0036 = 0.9998$. The table then ends at $F(7) = 1$.

---

## Example: one value from the CDF table
:: role=example kp=binomial-cdf-tables id=binomial-cdf-tables-sec2

Here is the CDF table of $X \sim B(6, 0.45)$. Find $P(X = 3)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0277 | 0.1636 | 0.4415 | 0.7447 | 0.9308 | 0.9917 | 1 |

**Step 1: relate $f$ and $F$.** $F(3) = P(X \le 3)$ includes the values $0, 1, 2, 3$ and $F(2)$ includes $0, 1, 2$. They differ by exactly the value $3$:

$$P(X = 3) = F(3) - F(2).$$

**Step 2: read the table and subtract.**

$$P(X = 3) = 0.7447 - 0.4415 = 0.3032.$$

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-7
? Use the CDF table of $X \sim B(7, 0.6)$ to find $P(X < 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0016 | 0.0188 | 0.0963 | 0.2898 | 0.5801 | 0.8414 | 0.9720 | 1 |

**Answer:** 0.2898

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$. Since $X$ takes whole numbers, $X < 4$ means $X \le 3$.
**Step:** So $P(X < 4) = F(3)$, which the table gives directly as $0.2898$. No subtraction is needed because the range starts at the bottom value $0$.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-7b
? Use the same CDF table of $X \sim B(7, 0.6)$ to find $P(X = 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0016 | 0.0188 | 0.0963 | 0.2898 | 0.5801 | 0.8414 | 0.9720 | 1 |

**Answer:** 0.2903

**Solution:**
**Step:** Recall that a single value is the difference of two table entries: $P(X = a) = F(a) - F(a - 1)$.
**Step:** $P(X = 4) = F(4) - F(3) = 0.5801 - 0.2898 = 0.2903$.

---

## Example: an interval from the CDF table
:: role=example kp=binomial-cdf-tables id=binomial-cdf-tables-sec3

Using the CDF table of $X \sim B(8, 0.4)$ below, find $P(2 \le X < 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Step 1: turn the ends into $\le$ form.** The table only gives "at most" probabilities. $2 \le X < 6$ means $X \in \{2, 3, 4, 5\}$, i.e. $X \le 5$ but not $X \le 1$.

**Step 2: subtract the two.**

$$P(2 \le X < 6) = F(5) - F(1).$$

$F(5)$ contains the values $0$ to $5$ and $F(1)$ contains $0$ and $1$. The difference keeps $2$ to $5$.

**Step 3: compute.** $0.9502 - 0.1064 = 0.8438$.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-8
? Use the CDF table of $X \sim B(8, 0.4)$ above to find $P(1 < X \le 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Answer:** 0.7199

**Solution:**
**Step:** Recall that $P(a < X \le b) = F(b) - F(a)$. Here $1 < X \le 4$ means $X \in \{2, 3, 4\}$, so it is $F(4) - F(1)$.
**Step:** $0.8263 - 0.1064 = 0.7199$.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-8b
? Use the CDF table of $X \sim B(8, 0.4)$ above to find $P(3 \le X \le 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0168 | 0.1064 | 0.3154 | 0.5941 | 0.8263 | 0.9502 | 0.9915 | 0.9993 | 1 |

**Answer:** 0.6761

**Solution:**
**Step:** Recall that the table gives only $F(x) = P(X \le x)$. The range $3 \le X \le 6$ keeps the value $3$, so we must remove only the values up to $2$: it equals $F(6) - F(2)$.
**Step:** $0.9915 - 0.3154 = 0.6761$.

---

## Example: "at least" from the CDF table
:: role=example kp=binomial-cdf-tables id=binomial-cdf-tables-sec4

Using the CDF table of $X \sim B(6, 0.7)$ below, find $P(X \ge 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Step 1: flip to the table's form.** The table gives "at most". The values not in $X \ge 4$ are $0$ to $3$, so $P(X \ge 4) = 1 - P(X \le 3)$.

**Step 2: look up and subtract.**

$$P(X \ge 4) = 1 - F(3) = 1 - 0.2557 = 0.7443.$$

**Step 3: watch the index.** "At least $4$" uses $F(3)$, not $F(4)$: the value $4$ itself must stay in the answer.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-9
? Use the CDF table of $X \sim B(6, 0.7)$ above to find $P(X > 2)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Answer:** 0.9295

**Solution:**
**Step:** Recall that $P(X > a) = 1 - F(a)$. Here $X > 2$ leaves out the values $0, 1, 2$, which is exactly $F(2)$.
**Step:** $P(X > 2) = 1 - 0.0705 = 0.9295$.

---

:: role=check kp=binomial-cdf-tables id=binomial-cumulative-lesson-check-9b
? Use the CDF table of $X \sim B(6, 0.7)$ above to find $P(X \ge 1)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0109 | 0.0705 | 0.2557 | 0.5798 | 0.8824 | 1 |

**Answer:** 0.9993

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X \le a - 1) = 1 - F(a - 1)$. With $a = 1$, the only value left out is $0$.
**Step:** $P(X \ge 1) = 1 - F(0) = 1 - 0.0007 = 0.9993$. In words: the chance of at least one success is one minus the chance of none.

---

# Lesson: recap
:: id=binomial-cdf-recap minutes=4 title="The CDF of the binomial distribution: recap"

## Building and reading a CDF table
:: role=tutorial kp=binomial-cdf-tables

**Building.** $F(x) = P(X \le x) = F(x-1) + f(x)$, and the last entry is $F(n) = 1$.

**Reading.** Turn every end into an "at most" end first. Then

$$P(X = a) = F(a) - F(a-1), \qquad P(a < X \le b) = F(b) - F(a), \qquad P(X > a) = 1 - F(a).$$

A strict upper end moves down one ($X < 4$ is $X \le 3$), and "at least $a$" uses $F(a - 1)$.

---

## Example: three reads from one table
:: role=example kp=binomial-cdf-tables

If $F(1) = 0.20$, $F(3) = 0.71$ and $F(4) = 0.88$, then $P(X = 4) = 0.88 - 0.71 = 0.17$, $P(2 \le X \le 4) = F(4) - F(1) = 0.68$, and $P(X \ge 4) = 1 - F(3) = 0.29$.
