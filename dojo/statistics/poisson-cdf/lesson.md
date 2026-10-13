---
topic: poisson-cdf
title: The CDF of the Poisson Distribution
order: 232
kps:
  - key: poisson-cumulative
    title: Cumulative Poisson probabilities and CDF tables
    prerequisites: [poisson/poisson-pmf, discrete-cdf/cdf]
---

# Lesson: full
:: id=poisson-cdf-lesson minutes=25 title="The CDF of the Poisson Distribution"

## Reading the CDF
:: role=tutorial kp=poisson-cumulative

Adding PMF values every time is slow when we need many probabilities of the same Poisson variable. So we do the adding once and keep the results. The **cumulative distribution function** (CDF) is

$$F(x) = P(X \le x).$$

For $X \sim \text{Po}(3)$ we get, from $f(x) = \dfrac{3^x e^{-3}}{x!}$,

$$F(0) = f(0) \approx 0.0498, \qquad F(1) = f(0) + f(1) \approx 0.1991.$$

Each next entry only needs one new PMF value, $F(x) = F(x-1) + f(x)$. A **CDF table** lists these:

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0498 | 0.1991 | 0.4232 | 0.6472 | 0.8153 | 0.9161 | 0.9665 |

The entries increase, and every one is below $1$, because a Poisson count can always be larger. They creep towards $1$ as $x$ grows.

---

## Example: filling a gap in a CDF table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec1

For $X \sim \text{Po}(4)$ part of the CDF table is below. Find the missing $F(5)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | ? | 0.8893 | 0.9489 |

**Step 1: recall the link between neighbours.** $F(5) = P(X \le 5)$ is everything up to $4$ plus the single value $5$:

$$F(5) = F(4) + f(5), \qquad f(x) = \frac{4^x e^{-4}}{x!}.$$

**Step 2: find the PMF value.** $f(5) = \dfrac{4^5 e^{-4}}{5!} = \dfrac{1024}{120}\, e^{-4} \approx 8.5333 \times 0.018316 \approx 0.1563$.

**Step 3: add.** $F(5) = 0.6288 + 0.1563 = 0.7851$.

**Step 4: check.** The value lies between its neighbours $0.6288$ and $0.8893$, as an increasing table requires.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-1
? For $X \sim \text{Po}(6)$ part of the CDF table is below. Find the missing $F(6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1512 | 0.2851 | 0.4457 | ? | 0.7440 | 0.8472 | 0.9161 |

**Answer:** 0.6063
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(6) = F(5) + f(6)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$. We know $F(5) = 0.4457$ from the table.
**Step:** $f(6) = \dfrac{6^6 e^{-6}}{6!} = \dfrac{46656}{720}\, e^{-6} = 64.8 \times 0.0024788 \approx 0.1606$, so $F(6) = 0.4457 + 0.1606 = 0.6063$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-1b
? For $X \sim \text{Po}(8)$ part of the CDF table is below. Find the missing $F(5)$ and $F(7)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0424 | 0.0996 | ? | 0.3134 | ? | 0.5925 | 0.7166 |

**Input:** $F(5)$:
**Answer:** 0.1912
**Input:** $F(7)$:
**Answer:** 0.4530
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{8^x e^{-8}}{x!}$. For $F(5)$, add $f(5) = \dfrac{8^5 e^{-8}}{5!} \approx 273.07 \times 0.00033546 \approx 0.0916$ to $F(4) = 0.0996$, giving $0.1912$.
**Step:** For $F(7)$, add $f(7) = \dfrac{8^7 e^{-8}}{7!} \approx 416.2 \times 0.00033546 \approx 0.1396$ to $F(6) = 0.3134$, giving $0.4530$.

---

## Reading one probability from a table
:: role=tutorial kp=poisson-cumulative

A table entry is $P(X \le x)$, so the entry itself answers "at most" questions directly. For a single value, use the step from one entry to the next. Since $F(x) = F(x-1) + f(x)$,

$$P(X = x) = F(x) - F(x - 1).$$

And because the count takes whole values only, a strict inequality is one step lower: $P(X < x) = P(X \le x - 1) = F(x - 1)$.

---

## Example: one probability from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec2

For $X \sim \text{Po}(5)$ use the table to find $P(X = 6)$.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 | 0.9682 |

**Step 1: recall.** $F(x) = P(X \le x)$, so the probability of one value is the gap between two neighbouring entries: $P(X = x) = F(x) - F(x-1)$.

**Step 2: pick the entries.** For $x = 6$ we need $F(6)$ and $F(5)$, both in the table: $F(6) = 0.7622$ and $F(5) = 0.6160$.

**Step 3: subtract.** $P(X = 6) = 0.7622 - 0.6160 = 0.1462$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-2
? For $X \sim \text{Po}(7)$ use the table to find $P(X = 5)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0296 | 0.0818 | 0.1730 | 0.3007 | 0.4497 | 0.5987 | 0.7291 |

**Answer:** 0.1277
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(X = x) = F(x) - F(x-1)$, so $P(X = 5) = F(5) - F(4)$.
**Step:** From the table $F(5) = 0.3007$ and $F(4) = 0.1730$, so $P(X = 5) = 0.3007 - 0.1730 = 0.1277$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-2b
? For $X \sim \text{Po}(8)$ use the table to find $P(X < 8)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0996 | 0.1912 | 0.3134 | 0.4530 | 0.5925 | 0.7166 | 0.8159 |

**Answer:** 0.4530
**Tolerance:** 0.00005

**Solution:**
**Step:** The count takes whole values, so $X < 8$ means $X \le 7$ and $P(X < 8) = F(7)$. This is a direct table read, with no subtraction.
**Step:** The table gives $F(7) = 0.4530$.

---

## Probabilities of a range from a table
:: role=tutorial kp=poisson-cumulative

For the values from $a+1$ up to $b$ we take everything up to $b$ and remove everything up to $a$:

$$P(a < X \le b) = F(b) - F(a).$$

Turn any range into this "above $a$, up to $b$" shape first by moving each end to a whole number: a lower end "$X \ge 2$" becomes "$X > 1$", so $a = 1$, and an upper end "$X < 6$" becomes "$X \le 5$", so $b = 5$.

---

## Example: a range from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec3

For $X \sim \text{Po}(6)$ use the table to find $P(2 \le X \le 5)$.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0174 | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 |

**Step 1: recall.** For whole values, $P(a < X \le b) = F(b) - F(a)$: the probability up to $b$ minus the probability up to $a$.

**Step 2: reshape the range.** $2 \le X \le 5$ is the same as $1 < X \le 5$, because $X$ is a whole number. So $a = 1$ and $b = 5$.

**Step 3: read and subtract.** $F(5) = 0.4457$ and $F(1) = 0.0174$, so $P(2 \le X \le 5) = 0.4457 - 0.0174 = 0.4283$.

**Step 4: warn.** Subtracting $F(2)$ instead would drop the value $2$ from the range.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-3
? For $X \sim \text{Po}(4)$ use the table to find $P(1 < X < 6)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.6935
**Tolerance:** 0.00005

**Solution:**
**Step:** The range $1 < X < 6$ means $X \in \{2, 3, 4, 5\}$, which is $1 < X \le 5$. Recall $P(a < X \le b) = F(b) - F(a)$ with $a = 1$ and $b = 5$.
**Step:** The table gives $F(5) = 0.7851$ and $F(1) = 0.0916$, so $P(1 < X < 6) = 0.7851 - 0.0916 = 0.6935$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-3b
? For $X \sim \text{Po}(9)$ use the table to find $P(5 \le X \le 9)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | 0.3239 | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.5324
**Tolerance:** 0.00005

**Solution:**
**Step:** The range $5 \le X \le 9$ is the same as $4 < X \le 9$. Recall $P(a < X \le b) = F(b) - F(a)$ with $a = 4$ and $b = 9$.
**Step:** The table gives $F(9) = 0.5874$ and $F(4) = 0.0550$, so the probability is $0.5874 - 0.0550 = 0.5324$.

---

## Upper tails from a table
:: role=tutorial kp=poisson-cumulative

The table only ever adds up from $0$, so "greater than" questions use the complement:

$$P(X > a) = 1 - F(a).$$

If the question says "at least $k$", note that $X \ge k$ is the same as $X > k - 1$, so $P(X \ge k) = 1 - F(k - 1)$. Always step down by one when the inequality is not strict.

---

## Example: at least some number, from a table
:: role=example kp=poisson-cumulative id=poisson-cumulative-sec4

For $X \sim \text{Po}(3)$ use the table to find $P(X \ge 5)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0498 | 0.1991 | 0.4232 | 0.6472 | 0.8153 | 0.9161 | 0.9665 |

**Step 1: recall.** The table adds up from $0$, so for an upper tail use the complement: $P(X > a) = 1 - F(a)$.

**Step 2: reshape.** $X \ge 5$ is the same as $X > 4$, so $a = 4$.

**Step 3: read and subtract.** $F(4) = 0.8153$, so $P(X \ge 5) = 1 - 0.8153 = 0.1847$.

**Step 4: check.** The mean count is $3$, so reaching $5$ or more should be fairly unlikely. $0.18$ fits.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-4
? For $X \sim \text{Po}(5)$ use the table to find $P(X > 6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 | 0.9682 |

**Answer:** 0.2378
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. The inequality is strict, so $a = 6$.
**Step:** The table gives $F(6) = 0.7622$, so $P(X > 6) = 1 - 0.7622 = 0.2378$.

---

:: role=check kp=poisson-cumulative id=poisson-cumulative-lesson-check-4b
? For $X \sim \text{Po}(2)$ use the table to find $P(X \ge 3)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1353 | 0.4060 | 0.6767 | 0.8571 | 0.9473 | 0.9834 | 0.9955 |

**Answer:** 0.3233
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. Here $X \ge 3$ is the same as $X > 2$, so $a = 2$.
**Step:** The table gives $F(2) = 0.6767$, so $P(X \ge 3) = 1 - 0.6767 = 0.3233$.

---

# Lesson: recap
:: id=poisson-cdf-recap minutes=3 title="The CDF of the Poisson distribution: recap"

## CDF tables
:: role=tutorial kp=poisson-cumulative

A CDF table lists $F(x) = P(X \le x)$, and each entry is the one before plus $f(x)$. Single value: $P(X = x) = F(x) - F(x-1)$. Range: $P(a < X \le b) = F(b) - F(a)$. Upper tail: $P(X > a) = 1 - F(a)$. Convert strictness first, since the count is a whole number.

Example: with $F(3) = 0.6472$ and $F(5) = 0.9161$ for $\text{Po}(3)$, $P(3 < X \le 5) = 0.9161 - 0.6472 = 0.2689$.

