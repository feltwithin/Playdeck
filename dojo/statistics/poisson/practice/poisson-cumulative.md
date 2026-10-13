:: id=poisson-cumulative-01 kp=poisson-cumulative d=1 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(5)$ part of the CDF table is below. Find the missing $F(5)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1247 | 0.2650 | 0.4405 | ? | 0.7622 | 0.8666 | 0.9319 |

**Answer:** 0.616
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$, so each table entry is the previous one plus one PMF value: $F(x) = F(x-1) + f(x)$, where $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** For the missing entry, $F(5) = F(4) + f(5)$. The table gives $F(4) = 0.4405$, and $f(5) = \dfrac{5^5 e^{-5}}{5!} = \dfrac{3125}{120}\, e^{-5} \approx 26.042 \times 0.0067379 \approx 0.1755$.
**Step:** $F(5) = 0.4405 + 0.1755 = 0.6160$. This lies between its neighbours $0.4405$ and $0.7622$, as the increasing CDF requires.

---

:: id=poisson-cumulative-02 kp=poisson-cumulative d=1 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(7)$ part of the CDF table is below. Find the missing $F(6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0818 | 0.1730 | 0.3007 | ? | 0.5987 | 0.7291 | 0.8305 |

**Answer:** 0.4497
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$ and that each entry adds one PMF value to the entry before: $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** So $F(6) = F(5) + f(6)$, with $F(5) = 0.3007$ from the table. We compute $f(6) = \dfrac{7^6 e^{-7}}{6!} = \dfrac{117649}{720}\, e^{-7} \approx 163.40 \times 0.00091188 \approx 0.1490$.
**Step:** $F(6) = 0.3007 + 0.1490 = 0.4497$.

---

:: id=poisson-cumulative-03 kp=poisson-cumulative d=2 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(9)$ part of the CDF table is below. Find the missing $F(7)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | ? | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.3239
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** Here $F(7) = F(6) + f(7)$ with $F(6) = 0.2068$. We find $f(7) = \dfrac{9^7 e^{-9}}{7!} = \dfrac{4782969}{5040}\, e^{-9} \approx 949.0 \times 0.00012341 \approx 0.1171$.
**Step:** $F(7) = 0.2068 + 0.1171 = 0.3239$.
**Step:** Check: it lies between $0.2068$ and $0.4557$, as an increasing table needs.

---

:: id=poisson-cumulative-04 kp=poisson-cumulative d=2 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(3.5)$ part of the CDF table is below. Find the missing $F(4)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1359 | 0.3208 | 0.5366 | ? | 0.8576 | 0.9347 | 0.9733 |

**Answer:** 0.7254
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$, built up as $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. Here $\lambda = 3.5$.
**Step:** $F(4) = F(3) + f(4)$ with $F(3) = 0.5366$. The new term is $f(4) = \dfrac{3.5^4 e^{-3.5}}{4!} = \dfrac{150.0625}{24}\, e^{-3.5} \approx 6.2526 \times 0.030197 \approx 0.1888$.
**Step:** $F(4) = 0.5366 + 0.1888 = 0.7254$.

---

:: id=poisson-cumulative-05 kp=poisson-cumulative d=2 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(6)$ part of the CDF table is below. Find the missing $F(4)$ and $F(6)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0620 | 0.1512 | ? | 0.4457 | ? | 0.7440 | 0.8472 |

**Input:** $F(4)$:
**Answer:** 0.2851
**Input:** $F(6)$:
**Answer:** 0.6063
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$.
**Step:** For $F(4)$, add $f(4) = \dfrac{6^4 e^{-6}}{4!} = 54\, e^{-6} \approx 0.1339$ to $F(3) = 0.1512$. This gives $0.2851$.
**Step:** For $F(6)$, add $f(6) = \dfrac{6^6 e^{-6}}{6!} = 64.8\, e^{-6} \approx 0.1606$ to $F(5) = 0.4457$. This gives $0.6063$.

---

:: id=poisson-cumulative-06 kp=poisson-cumulative d=3 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(4)$ part of the CDF table is below. Two neighbouring entries are missing. Find $F(5)$ and $F(6)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2381 | 0.4335 | 0.6288 | ? | ? | 0.9489 | 0.9786 |

**Input:** $F(5)$:
**Answer:** 0.7851
**Input:** $F(6)$:
**Answer:** 0.8893
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = F(x-1) + f(x)$ with $f(x) = \dfrac{4^x e^{-4}}{x!}$. We build the missing entries one at a time, because $F(6)$ needs $F(5)$.
**Step:** First, $f(5) = \dfrac{4^5 e^{-4}}{5!} = \dfrac{1024}{120}\, e^{-4} \approx 0.1563$, so $F(5) = F(4) + f(5) = 0.6288 + 0.1563 = 0.7851$.
**Step:** Next, $f(6) = \dfrac{4^6 e^{-4}}{6!} = \dfrac{4096}{720}\, e^{-4} \approx 0.1042$, so $F(6) = F(5) + f(6) = 0.7851 + 0.1042 = 0.8893$.
**Step:** Check with the right-hand neighbour: adding $f(7) \approx 0.0595$ to $0.8893$ gives $0.9488$, which matches the table's $0.9489$ up to rounding.

---

:: id=poisson-cumulative-07 kp=poisson-cumulative d=2 section=poisson-cumulative-sec1
? For $X \sim \text{Po}(2.5)$ the start of the CDF table is below. Find $F(0)$ and $F(1)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | ? | ? | 0.5438 | 0.7576 | 0.8912 | 0.9580 |

**Input:** $F(0)$:
**Answer:** 0.0821
**Input:** $F(1)$:
**Answer:** 0.2873
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$. Nothing lies below $0$, so the first entry is just $F(0) = f(0)$, where $f(x) = \dfrac{2.5^x e^{-2.5}}{x!}$.
**Step:** $F(0) = f(0) = e^{-2.5} \approx 0.0821$.
**Step:** $F(1) = F(0) + f(1)$ with $f(1) = 2.5\,e^{-2.5} \approx 0.2052$, so $F(1) \approx 0.0821 + 0.2052 = 0.2873$.

---

:: id=poisson-cumulative-08 kp=poisson-cumulative d=1 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(6)$ below, find $P(X \le 5)$.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 | 0.8472 |

**Answer:** 0.4457

**Solution:**
**Step:** Recall that a CDF table lists $F(x) = P(X \le x)$. A question asking for "at most $x$" is therefore a direct read of the entry for $x$.
**Step:** For $x = 5$ the table gives $F(5) = 0.4457$, so $P(X \le 5) = 0.4457$. No arithmetic is needed.
**Step:** Check: the entries increase along the row, and $0.4457$ lies between its neighbours $0.2851$ and $0.6063$.

---

:: id=poisson-cumulative-09 kp=poisson-cumulative d=1 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(4)$ below, find $P(X \le 4)$.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.6288

**Solution:**
**Step:** Recall that the table lists $F(x) = P(X \le x)$, so "at most $x$" is the entry for $x$.
**Step:** Find the column with $x = 4$ in the table. The entry under it is $F(4) = 0.6288$.
**Step:** So $P(X \le 4) = 0.6288$, read straight from the table with no arithmetic needed, because the question already matches the form of a table entry.

---

:: id=poisson-cumulative-10 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(7)$ below, find $P(X < 7)$.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0818 | 0.1730 | 0.3007 | 0.4497 | 0.5987 | 0.7291 | 0.8305 |

**Answer:** 0.4497

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$. The count takes whole values only, so a strict inequality is one step lower: $P(X < 7) = P(X \le 6) = F(6)$.
**Step:** The table gives $F(6) = 0.4497$.
**Step:** Note that $F(7) = 0.5987$ would be wrong here, because it also includes the value $7$ itself.

---

:: id=poisson-cumulative-11 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(3.5)$ below, find $P(X < 5)$.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1359 | 0.3208 | 0.5366 | 0.7254 | 0.8576 | 0.9347 | 0.9733 |

**Answer:** 0.7254

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and that $X$ takes whole values, so $X < 5$ is the same as $X \le 4$.
**Step:** Hence $P(X < 5) = P(X \le 4) = F(4)$, so we need the table entry in the column for $x = 4$, not the one for $5$.
**Step:** The table gives $F(4) = 0.7254$, so $P(X < 5) = 0.7254$. Using $F(5) = 0.8576$ would wrongly include the value $5$.

---

:: id=poisson-cumulative-12 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(8)$ below, find $P(X = 7)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0996 | 0.1912 | 0.3134 | 0.4530 | 0.5925 | 0.7166 | 0.8159 |

**Answer:** 0.1396
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$. Since $F(x) = F(x-1) + P(X = x)$, a single probability is the gap between two neighbouring entries:
$$P(X = x) = F(x) - F(x-1).$$
**Step:** For $x = 7$ we need $F(7) = 0.4530$ and $F(6) = 0.3134$.
**Step:** $P(X = 7) = 0.4530 - 0.3134 = 0.1396$.

---

:: id=poisson-cumulative-13 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(9)$ below, find $P(X = 8)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | 0.3239 | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.1318
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$, so one value of the count is the step between neighbouring entries: $P(X = x) = F(x) - F(x-1)$.
**Step:** For $x = 8$ the two entries are $F(8) = 0.4557$ and $F(7) = 0.3239$. Take care to use the entry just before $8$, not the one just after.
**Step:** $P(X = 8) = 0.4557 - 0.3239 = 0.1318$.
**Step:** Check: the mean is $9$, so a probability of about $0.13$ one step below the mean fits.

---

:: id=poisson-cumulative-14 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(5)$ below, find $P(X = 4)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1247 | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 |

**Answer:** 0.1755
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and $P(X = x) = F(x) - F(x-1)$: the probability of one value is a step of the table.
**Step:** For $x = 4$, the entries are $F(4) = 0.4405$ and $F(3) = 0.2650$.
**Step:** $P(X = 4) = 0.4405 - 0.2650 = 0.1755$.
**Step:** Check: the same step from $F(5) - F(4) = 0.6160 - 0.4405 = 0.1755$ is also the value at $5$. For $\lambda = 5$ the PMF values at $4$ and $5$ are equal, so this agreement is expected.

---

:: id=poisson-cumulative-15 kp=poisson-cumulative d=1 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(6)$ below, find $P(2 < X \le 5)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0174 | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 |

**Answer:** 0.3837
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$. The probability of the values above $a$ and up to $b$ is the probability up to $b$ minus the probability up to $a$:
$$P(a < X \le b) = F(b) - F(a).$$
**Step:** The range $2 < X \le 5$ already has this shape, with $a = 2$ and $b = 5$. The table gives $F(5) = 0.4457$ and $F(2) = 0.0620$.
**Step:** $P(2 < X \le 5) = 0.4457 - 0.0620 = 0.3837$.

---

:: id=poisson-cumulative-16 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(4)$ below, find $P(2 < X < 5)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.3907
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$, where the upper end $b$ is included and the lower end $a$ is not.
**Step:** The upper end of $2 < X < 5$ is strict. For a whole number, $X < 5$ means $X \le 4$, so the range is $2 < X \le 4$, with $a = 2$ and $b = 4$.
**Step:** The table gives $F(4) = 0.6288$ and $F(2) = 0.2381$, so $P(2 < X < 5) = 0.6288 - 0.2381 = 0.3907$.

---

:: id=poisson-cumulative-17 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(8)$ below, find $P(4 \le X \le 7)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0138 | 0.0424 | 0.0996 | 0.1912 | 0.3134 | 0.4530 | 0.5925 |

**Answer:** 0.4106
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$. The lower end $a$ is excluded, so a range that includes its lower end must be shifted first.
**Step:** For whole numbers, $X \ge 4$ is the same as $X > 3$, so $4 \le X \le 7$ becomes $3 < X \le 7$, with $a = 3$ and $b = 7$.
**Step:** The table gives $F(7) = 0.4530$ and $F(3) = 0.0424$.
**Step:** $P(4 \le X \le 7) = 0.4530 - 0.0424 = 0.4106$.

---

:: id=poisson-cumulative-18 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(9)$ below, find $P(5 < X \le 10)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | 0.3239 | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.5903
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$: the probability up to $b$ with the probability up to $a$ removed.
**Step:** The range $5 < X \le 10$ already has that shape, so $a = 5$ and $b = 10$.
**Step:** The table gives $F(10) = 0.7060$ and $F(5) = 0.1157$.
**Step:** $P(5 < X \le 10) = 0.7060 - 0.1157 = 0.5903$.
**Step:** Check: the mean is $9$, so the window $6$ to $10$ around it should hold more than half of the probability. $0.59$ fits.

---

:: id=poisson-cumulative-19 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(7)$ below, find $P(2 \le X < 6)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0073 | 0.0296 | 0.0818 | 0.1730 | 0.3007 | 0.4497 | 0.5987 |

**Answer:** 0.2934
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$, with the upper end included and the lower end excluded. Both ends of this range must be adjusted.
**Step:** For whole numbers, $X < 6$ is $X \le 5$ and $X \ge 2$ is $X > 1$. So the range is $1 < X \le 5$, with $a = 1$ and $b = 5$.
**Step:** The table gives $F(5) = 0.3007$ and $F(1) = 0.0073$.
**Step:** $P(2 \le X < 6) = 0.3007 - 0.0073 = 0.2934$.

---

:: id=poisson-cumulative-20 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Using the CDF table of $X \sim \text{Po}(5)$ below, find $P(3 \le X \le 7)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1247 | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 |

**Answer:** 0.7419
**Tolerance:** 0.00015

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$. A range that includes its lower end needs the lower end shifted down by one.
**Step:** For whole numbers, $X \ge 3$ is $X > 2$, so $3 \le X \le 7$ becomes $2 < X \le 7$, with $a = 2$ and $b = 7$.
**Step:** The table gives $F(7) = 0.8666$ and $F(2) = 0.1247$.
**Step:** $P(3 \le X \le 7) = 0.8666 - 0.1247 = 0.7419$.
**Step:** Using $F(3)$ instead of $F(2)$ would leave out the value $3$, which belongs to the range.

---

:: id=poisson-cumulative-21 kp=poisson-cumulative d=1 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(6)$ below, find $P(X > 4)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 | 0.8472 |

**Answer:** 0.7149

**Solution:**
**Step:** Recall that the table adds up from $0$, so an upper tail uses the complement: $P(X > a) = 1 - F(a)$.
**Step:** The inequality is strict with $a = 4$, and the table gives $F(4) = 0.2851$. This is the probability of everything up to and including $4$.
**Step:** $P(X > 4) = 1 - 0.2851 = 0.7149$. Check: the mean is $6$, so most of the probability should lie above $4$, and $0.71$ agrees.

---

:: id=poisson-cumulative-22 kp=poisson-cumulative d=2 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(4)$ below, find $P(X \ge 3)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.7619

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. The table adds up from $0$, so an upper tail is the complement of the lower part.
**Step:** For whole numbers, $X \ge 3$ is the same as $X > 2$, so $a = 2$ and the complement is $X \le 2$.
**Step:** The table gives $F(2) = 0.2381$, so $P(X \ge 3) = 1 - 0.2381 = 0.7619$.

---

:: id=poisson-cumulative-23 kp=poisson-cumulative d=2 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(7)$ below, find $P(X > 6)$, to $4$ decimal places.

| $x$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0818 | 0.1730 | 0.3007 | 0.4497 | 0.5987 | 0.7291 | 0.8305 |

**Answer:** 0.5503

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$: an upper tail is the complement of "at most $a$".
**Step:** The inequality is strict with $a = 6$, and the table gives $F(6) = 0.4497$. That is everything up to and including $6$.
**Step:** $P(X > 6) = 1 - 0.4497 = 0.5503$. Check: the mean is $7$, so a bit over half of the probability lies above $6$.

---

:: id=poisson-cumulative-24 kp=poisson-cumulative d=2 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(3.5)$ below, find $P(X \ge 6)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1359 | 0.3208 | 0.5366 | 0.7254 | 0.8576 | 0.9347 | 0.9733 |

**Answer:** 0.1424

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$. If the inequality is not strict, step down by one first, because $X \ge 6$ is the same as $X > 5$.
**Step:** So $a = 5$, and the table gives $F(5) = 0.8576$.
**Step:** $P(X \ge 6) = 1 - 0.8576 = 0.1424$.

---

:: id=poisson-cumulative-25 kp=poisson-cumulative d=3 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(9)$ below, find $P(X \ge 8)$, to $4$ decimal places.

| $x$ | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0550 | 0.1157 | 0.2068 | 0.3239 | 0.4557 | 0.5874 | 0.7060 |

**Answer:** 0.6761

**Solution:**
**Step:** Recall $P(X > a) = 1 - F(a)$, and that a non-strict "at least" must be turned into a strict inequality by stepping down one whole number.
**Step:** $X \ge 8$ is the same as $X > 7$, so $a = 7$ and the complement is $X \le 7$.
**Step:** The table gives $F(7) = 0.3239$, so $P(X \ge 8) = 1 - 0.3239 = 0.6761$.
**Step:** The most common slip is using $F(8)$, which would also remove the value $8$ that belongs to the event.

---

:: id=poisson-cumulative-26 kp=poisson-cumulative d=3 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(8)$ below, find $P(X > 5)$, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0138 | 0.0424 | 0.0996 | 0.1912 | 0.3134 | 0.4530 | 0.5925 |

**Answer:** 0.8088

**Solution:**
**Step:** Recall that for an upper tail $P(X > a) = 1 - F(a)$.
**Step:** The inequality is strict with $a = 5$, so the table entry to use is $F(5) = 0.1912$: everything up to and including $5$.
**Step:** $P(X > 5) = 1 - 0.1912 = 0.8088$.
**Step:** Check: the mean is $8$, well above $5$, so most of the probability should lie above $5$. $0.81$ fits.

---

:: id=poisson-cumulative-27 kp=poisson-cumulative d=3 section=poisson-cumulative-sec4
? A press has on average $5$ stoppages per day, independently and at a constant average rate. Using the CDF table of $\text{Po}(5)$ below, find the probability of more than $7$ stoppages tomorrow, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1247 | 0.2650 | 0.4405 | 0.6160 | 0.7622 | 0.8666 | 0.9319 |

**Answer:** 0.1334

**Solution:**
**Step:** The daily stoppage count is $X \sim \text{Po}(5)$, and the table lists $F(x) = P(X \le x)$. For an upper tail use $P(X > a) = 1 - F(a)$.
**Step:** "More than $7$" is a strict inequality, $X > 7$, so $a = 7$ and the table gives $F(7) = 0.8666$.
**Step:** The complement of "more than $7$" is "at most $7$", which is the table entry itself: $1 - F(7) = 1 - 0.8666$.
**Step:** $P(X > 7) = 0.1334$. Check: the mean is $5$, so $8$ or more stoppages should be fairly unlikely, and $0.13$ agrees.

---

:: id=poisson-cumulative-28 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? A kiln has on average $6$ cracked tiles per firing, independently and at a constant average rate. Using the CDF table of $\text{Po}(6)$ below, find the probability of fewer than $4$ cracked tiles in the next firing, to $4$ decimal places.

| $x$ | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 | 0.8472 |

**Answer:** 0.1512

**Solution:**
**Step:** The count per firing is $X \sim \text{Po}(6)$, and the table lists $F(x) = P(X \le x)$. The count takes whole values, so a strict "fewer than $4$" means $X \le 3$.
**Step:** So $P(X < 4) = P(X \le 3) = F(3)$, and we look in the column for $x = 3$.
**Step:** The table gives $F(3) = 0.1512$, so the probability of fewer than $4$ cracked tiles is $0.1512$.

---

:: id=poisson-cumulative-29 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Fill in the working to write $P(3 \le X \le 6)$ using the CDF $F$.

**Template:** $P(3 \le X \le 6) = F(\blank{6}) - F(\blank{2})$

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$, and that for a count of whole numbers $P(a < X \le b) = F(b) - F(a)$: the probability up to $b$ with the probability up to $a$ removed.
**Step:** The range $3 \le X \le 6$ includes $3$, so we rewrite it as $2 < X \le 6$. That gives $a = 2$ and $b = 6$.
**Step:** So $P(3 \le X \le 6) = F(6) - F(2)$. The upper index is $6$ and the lower one is $2$, one below the first value of the range.

---

:: id=poisson-cumulative-30 kp=poisson-cumulative d=2 section=poisson-cumulative-sec4
? Fill in the working to write $P(X \ge 5)$ using the CDF $F$.

**Template:** $P(X \ge 5) = 1 - F(\blank{4})$

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and that the complement of "$X > a$" is "$X \le a$", so $P(X > a) = 1 - F(a)$.
**Step:** For whole numbers, $X \ge 5$ is the same as $X > 4$, so $a = 4$.
**Step:** So $P(X \ge 5) = 1 - F(4)$. Using $F(5)$ would subtract the value $5$ too, which belongs to the event.

---

:: id=poisson-cumulative-31 kp=poisson-cumulative d=2 section=poisson-cumulative-sec3
? Fill in the working to write $P(X = 7)$ using the CDF $F$.

**Template:** $P(X = 7) = F(\blank{7}) - F(\blank{6})$

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and $F(x) = F(x-1) + P(X = x)$. So a single value is a step of the table: $P(X = x) = F(x) - F(x-1)$.
**Step:** Here $x = 7$, so we need $F(7)$ and the entry just before it, $F(6)$.
**Step:** $P(X = 7) = F(7) - F(6)$.

---

:: id=poisson-cumulative-32 kp=poisson-cumulative d=3 section=poisson-cumulative-sec3
? Fill in the working to write $P(2 < X < 8)$ using the CDF $F$.

**Template:** $P(2 < X < 8) = F(\blank{7}) - F(\blank{2})$

**Solution:**
**Step:** Recall $F(x) = P(X \le x)$ and $P(a < X \le b) = F(b) - F(a)$, where the upper end $b$ is included and the lower end $a$ is not.
**Step:** The lower end of $2 < X < 8$ is already excluded, so $a = 2$.
**Step:** The upper end is strict. For whole numbers, $X < 8$ means $X \le 7$, so $b = 7$.
**Step:** So $P(2 < X < 8) = F(7) - F(2)$.

---

:: id=poisson-cumulative-33 kp=poisson-cumulative d=4 section=poisson-cumulative-sec4
? Using the CDF table of $X \sim \text{Po}(6)$ below, find $P(X \le 2 \text{ or } X \ge 7)$, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0174 | 0.0620 | 0.1512 | 0.2851 | 0.4457 | 0.6063 | 0.7440 |

**Answer:** 0.4557
**Tolerance:** 0.00015

**Solution:**
**Step:** The two events "$X \le 2$" and "$X \ge 7$" cannot happen together, so their probabilities add. We then read each one from the table: $P(X \le a) = F(a)$ and $P(X > a) = 1 - F(a)$.
**Step:** The lower part is a direct read: $P(X \le 2) = F(2) = 0.0620$.
**Step:** For the upper part, $X \ge 7$ is the same as $X > 6$, so $P(X \ge 7) = 1 - F(6) = 1 - 0.6063 = 0.3937$.
**Step:** Add: $0.0620 + 0.3937 = 0.4557$.
**Step:** Check: the mean is $6$, so the two tails together hold a bit under half of the probability. $0.46$ is plausible.

---

:: id=poisson-cumulative-34 kp=poisson-cumulative d=4 section=poisson-cumulative-sec4
? A call line receives on average $2$ calls per hour, independently and at a constant average rate. Use the CDF table of $\text{Po}(4)$ below to find the probability of more than $5$ calls in the next two hours, to $4$ decimal places.

| $x$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0916 | 0.2381 | 0.4335 | 0.6288 | 0.7851 | 0.8893 | 0.9489 |

**Answer:** 0.2149

**Solution:**
**Step:** First match the rate to the interval. Over two hours the average count is $\lambda = 2 \times 2 = 4$, so the count is $X \sim \text{Po}(4)$, which is exactly the table given.
**Step:** For an upper tail, recall $P(X > a) = 1 - F(a)$. "More than $5$" is $X > 5$, so $a = 5$.
**Step:** The table gives $F(5) = 0.7851$.
**Step:** $P(X > 5) = 1 - 0.7851 = 0.2149$.
**Step:** The table for $\text{Po}(2)$ would answer a question about a single hour, so scaling the rate is what picks the right table.

---

:: id=poisson-cumulative-35 kp=poisson-cumulative d=5 section=poisson-cumulative-sec4
? The number of faults on a machine each day is $\text{Po}(3)$, and different days are independent. Use the CDF table below to find the probability of at least $2$ faults on each of the next $2$ days, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0498 | 0.1991 | 0.4232 | 0.6472 | 0.8153 | 0.9161 | 0.9665 |

**Answer:** 0.6414
**Tolerance:** 0.00015

**Solution:**
**Step:** Two ideas are needed. For one day we need $P(X \ge 2)$ from the table, using the complement. For two separate days that are independent, the probability that both happen is the product of the two single-day probabilities.
**Step:** One day: $X \ge 2$ is the same as $X > 1$, so $P(X \ge 2) = 1 - F(1) = 1 - 0.1991 = 0.8009$.
**Step:** The days are independent, so
$$P(\text{at least 2 faults on each day}) = 0.8009 \times 0.8009 = 0.8009^2.$$
**Step:** $0.8009^2 \approx 0.64144 \approx 0.6414$.
**Step:** Check: demanding the same outcome on two days can only lower the probability, and $0.6414 < 0.8009$, as it should be.
