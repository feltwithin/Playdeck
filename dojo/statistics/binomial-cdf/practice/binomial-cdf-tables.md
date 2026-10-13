:: id=binomial-cumulative-22 kp=binomial-cdf-tables d=1 section=binomial-cdf-tables-sec1
? For $X \sim B(4, 0.4)$ the CDF table is below. Fill in $F(3)$ and $F(4)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| $F(x)$ | 0.1296 | 0.4752 | 0.8208 | ? | ? |

**Input:** $F(3)$:
**Answer:** 0.9744
**Tolerance:** 0.00005
**Input:** $F(4)$:
**Answer:** 1

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$, so each table entry is the one before it plus one PMF value: $F(x) = F(x - 1) + f(x)$. Also $F(n) = 1$ because $n$ is the largest value.
**Step:** $n = 4$, so $F(4) = 1$ with no calculation.
**Step:** For $F(3)$ we need $f(3) = \dbinom{4}{3}\, 0.4^{3}\, 0.6 = 4 \times 0.064 \times 0.6 = 0.1536$.
**Step:** $F(3) = F(2) + f(3) = 0.8208 + 0.1536 = 0.9744$.

---

:: id=binomial-cumulative-23 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec1
? For $X \sim B(6, 0.25)$ the CDF table is below. Fill in $F(4)$ and $F(5)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1780 | 0.5339 | 0.8306 | 0.9624 | ? | ? | 1 |

**Input:** $F(4)$:
**Answer:** 0.9954
**Input:** $F(5)$:
**Answer:** 0.9998
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that each entry is the previous one plus the new PMF value, $F(x) = F(x - 1) + f(x)$, with $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** For $F(4)$ we need $f(4) = \dbinom{6}{4}\, 0.25^{4}\, 0.75^{2} = 15 \times 0.00390625 \times 0.5625 \approx 0.0330$, so $F(4) = 0.9624 + 0.0330 = 0.9954$.
**Step:** For $F(5)$ we need $f(5) = 6 \times 0.25^{5} \times 0.75 \approx 0.0044$, so $F(5) = 0.9954 + 0.0044 = 0.9998$.
**Step:** Check: the entries keep rising and the table ends at $F(6) = 1$, so $0.9954 < 0.9998 < 1$ is consistent.

---

:: id=binomial-cumulative-24 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec1
? For $X \sim B(5, 0.55)$ the CDF table is below. Fill in $F(3)$ and $F(4)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.0185 | 0.1312 | 0.4069 | ? | ? | 1 |

**Input:** $F(3)$:
**Answer:** 0.7438
**Input:** $F(4)$:
**Answer:** 0.9497
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that each table entry is the previous one plus one PMF value, $F(x) = F(x - 1) + f(x)$, with $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $f(3) = \dbinom{5}{3}\, 0.55^{3}\, 0.45^{2} = 10 \times 0.166375 \times 0.2025 \approx 0.3369$, so $F(3) = 0.4069 + 0.3369 = 0.7438$.
**Step:** $f(4) = 5 \times 0.55^{4} \times 0.45 \approx 0.2059$, so $F(4) = 0.7438 + 0.2059 = 0.9497$.
**Step:** Check: $F(5) = 1$ would need $f(5) = 0.55^5 \approx 0.0503$, and $0.9497 + 0.0503 = 1$.

---

:: id=binomial-cumulative-25 kp=binomial-cdf-tables d=1 section=binomial-cdf-tables-sec2
? Use the CDF table of $X \sim B(6, 0.4)$ to find $P(X \le 2)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0467 | 0.2333 | 0.5443 | 0.8208 | 0.9590 | 0.9959 | 1 |

**Answer:** 0.5443

**Solution:**
**Step:** Recall that the CDF is defined as $F(x) = P(X \le x)$, and the table lists it for every $x$. Each entry already adds up all the PMF values from $0$ up to $x$.
**Step:** The question asks for $P(X \le 2)$, which is exactly $F(2)$, so no arithmetic is needed. Read the entry under $x = 2$.
**Step:** $P(X \le 2) = F(2) = 0.5443$. As a sanity check, the entries rise from left to right, and $0.5443$ sits between $F(1) = 0.2333$ and $F(3) = 0.8208$.

---

:: id=binomial-cumulative-26 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec2
? Use the CDF table of $X \sim B(7, 0.4)$ to find $P(X = 3)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0280 | 0.1586 | 0.4199 | 0.7102 | 0.9037 | 0.9812 | 0.9984 | 1 |

**Answer:** 0.2903

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$. Then $F(3)$ covers the values $0, 1, 2, 3$ and $F(2)$ covers $0, 1, 2$, so
$$P(X = 3) = F(3) - F(2).$$
**Step:** Read the two entries: $F(3) = 0.7102$ and $F(2) = 0.4199$.
**Step:** $P(X = 3) = 0.7102 - 0.4199 = 0.2903$.

---

:: id=binomial-cumulative-27 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec2
? Use the CDF table of $X \sim B(5, 0.65)$ to find $P(X < 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.0053 | 0.0540 | 0.2352 | 0.5716 | 0.8840 | 1 |

**Answer:** 0.5716

**Solution:**
**Step:** Recall that the table gives "at most" probabilities, $F(x) = P(X \le x)$. A strict inequality $X < 4$ does not include $4$.
**Step:** $X$ takes whole numbers, so $X < 4$ is the same as $X \le 3$.
**Step:** Therefore $P(X < 4) = F(3) = 0.5716$. Reading $F(4) = 0.8840$ instead would wrongly include the value $4$.

---

:: id=binomial-cumulative-28 kp=binomial-cdf-tables d=1 section=binomial-cdf-tables-sec3
? Use the CDF table of $X \sim B(7, 0.25)$ to find $P(2 < X \le 5)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1335 | 0.4449 | 0.7564 | 0.9294 | 0.9871 | 0.9987 | 0.9999 | 1 |

**Answer:** 0.2423

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$, so for an interval with an "at most" top end and a strict bottom end, $P(a < X \le b) = F(b) - F(a)$.
**Step:** Here $F(5)$ counts the values $0$ to $5$ and $F(2)$ counts $0$ to $2$. Their difference is the values $3, 4, 5$, which is exactly $2 < X \le 5$.
**Step:** $P(2 < X \le 5) = 0.9987 - 0.7564 = 0.2423$.

---

:: id=binomial-cumulative-29 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec3
? Use the CDF table of $X \sim B(6, 0.3)$ to find $P(2 \le X \le 5)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1176 | 0.4202 | 0.7443 | 0.9295 | 0.9891 | 0.9993 | 1 |

**Answer:** 0.5791

**Solution:**
**Step:** Recall that the table gives only $F(x) = P(X \le x)$, and that $P(a < X \le b) = F(b) - F(a)$. The bottom end must be rewritten so that it is strict.
**Step:** $2 \le X$ keeps the value $2$, so we must subtract only the values up to $1$. In "at most" language the range is $1 < X \le 5$.
**Step:** $P(2 \le X \le 5) = F(5) - F(1)$.
**Step:** $F(5) = 0.9993$ and $F(1) = 0.4202$, so the probability is $0.9993 - 0.4202 = 0.5791$.

---

:: id=binomial-cumulative-30 kp=binomial-cdf-tables d=1 section=binomial-cdf-tables-sec4
? Use the CDF table of $X \sim B(7, 0.55)$ to find $P(X > 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0037 | 0.0357 | 0.1529 | 0.3917 | 0.6836 | 0.8976 | 0.9848 | 1 |

**Answer:** 0.3164

**Solution:**
**Step:** Recall that all the probabilities add to $1$, so $P(X > a) = 1 - P(X \le a) = 1 - F(a)$.
**Step:** For $X > 4$ the values to remove are $0$ to $4$, which is exactly what the table entry $F(4) = 0.6836$ adds up. Everything left over is the part above $4$.
**Step:** $P(X > 4) = 1 - 0.6836 = 0.3164$, the probability of the values $5, 6, 7$.

---

:: id=binomial-cumulative-31 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec4
? Use the CDF table of $X \sim B(5, 0.45)$ to find $P(X \ge 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.0503 | 0.2562 | 0.5931 | 0.8688 | 0.9815 | 1 |

**Answer:** 0.1312

**Solution:**
**Step:** Recall that $P(X > a) = 1 - F(a)$. The table has only "at most" entries, so we first rewrite "at least $4$" as a strict inequality.
**Step:** For whole numbers, $X \ge 4$ is the same as $X > 3$. The values to remove are $0$ to $3$, so we use $F(3)$, not $F(4)$.
**Step:** $P(X \ge 4) = 1 - F(3) = 1 - 0.8688 = 0.1312$.
**Step:** Check: $P(X = 4) + P(X = 5) = (0.9815 - 0.8688) + (1 - 0.9815) = 0.1127 + 0.0185 = 0.1312$.

---

:: id=binomial-cumulative-32 kp=binomial-cdf-tables d=4 section=binomial-cdf-tables-sec4
? Use the CDF table of $X \sim B(7, 0.2)$ to find the probability that $X \le 1$ or $X \ge 5$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.2097 | 0.5767 | 0.8520 | 0.9667 | 0.9953 | 0.9996 | 1.0000 | 1 |

**Answer:** 0.5814

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$ and that $P(X \ge a) = 1 - F(a - 1)$. The two events here, a low tail and a high tail, cannot happen together, so their probabilities add.
**Step:** The low tail is $P(X \le 1) = F(1) = 0.5767$.
**Step:** The high tail is $P(X \ge 5)$. Rewrite it as $X > 4$, so $P(X \ge 5) = 1 - F(4) = 1 - 0.9953 = 0.0047$.
**Step:** Add the two tails: $0.5767 + 0.0047 = 0.5814$.
**Step:** Sanity check: the mean is $np = 1.4$, so most of the probability is at small counts. A total above $0.5$ is believable.

---

:: id=binomial-cumulative-33 kp=binomial-cdf-tables d=3 section=binomial-cdf-tables-sec3
? Use the CDF table of $X \sim B(7, 0.45)$ to find $P(1 \le X < 4)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0152 | 0.1024 | 0.3164 | 0.6083 | 0.8471 | 0.9643 | 0.9963 | 1 |

**Answer:** 0.5931

**Solution:**
**Step:** Recall that $F(x) = P(X \le x)$ and $P(a < X \le b) = F(b) - F(a)$. We first rewrite both ends of $1 \le X < 4$ in "at most" form.
**Step:** The top end $X < 4$ is $X \le 3$, so $b = 3$. The bottom end $1 \le X$ keeps $1$, so only $0$ is removed: $a = 0$.
**Step:** $P(1 \le X < 4) = F(3) - F(0)$.
**Step:** $F(3) = 0.6083$ and $F(0) = 0.0152$, so the probability is $0.6083 - 0.0152 = 0.5931$.

---

:: id=binomial-cumulative-34 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec1
? The CDF of $X \sim B(3, 0.5)$ is built point by point below. The step at $x = 0$ is drawn. Add the points for $x = 1, 2, 3$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 1 step 0.125 "F(x)"; steps; given (0,0.125)
**Answer:** (1,0.5) (2,0.875) (3,1)

**Solution:**
**Step:** Recall that the CDF is the running total of the PMF, $F(x) = F(x - 1) + f(x)$, and that for $X \sim B(n, p)$ the PMF is $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** With $n = 3$ and $p = 0.5$ the PMF values are $\tfrac18, \tfrac38, \tfrac38, \tfrac18$, i.e. $0.125, 0.375, 0.375, 0.125$. The drawn step is $F(0) = f(0) = 0.125$.
**Step:** $F(1) = 0.125 + 0.375 = 0.5$ and $F(2) = 0.5 + 0.375 = 0.875$.
**Step:** $F(3) = 0.875 + 0.125 = 1$. Place the three points at $0.5$, $0.875$ and $1$. Every CDF ends at $1$.

---

:: id=binomial-cumulative-35 kp=binomial-cdf-tables d=3 section=binomial-cdf-tables-sec1
? The CDF of $X \sim B(4, 0.5)$ is built point by point below. The steps at $x = 0$ and $x = 1$ are drawn. Add the points for $x = 2, 3, 4$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 1 step 0.0625 "F(x)"; steps; given (0,0.0625) (1,0.3125)
**Answer:** (2,0.6875) (3,0.9375) (4,1)

**Solution:**
**Step:** Recall that the CDF is the running total of the PMF, $F(x) = F(x - 1) + f(x)$, with $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** With $n = 4$ and $p = 0.5$, every PMF value is $\dbinom{4}{x} / 16$: $0.0625, 0.25, 0.375, 0.25, 0.0625$. The drawn steps are $F(0) = 0.0625$ and $F(1) = 0.0625 + 0.25 = 0.3125$.
**Step:** $F(2) = 0.3125 + 0.375 = 0.6875$.
**Step:** $F(3) = 0.6875 + 0.25 = 0.9375$ and $F(4) = 0.9375 + 0.0625 = 1$.
**Step:** Place the three points. The biggest rise is at $x = 2$, where $f(2) = 0.375$ is the largest PMF value.

---

:: id=binomial-cdf-tables-01 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec1
? For $X \sim B(5, 0.45)$ the CDF table is below. Fill in the missing entry $F(3)$, to $4$ decimal places.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| $F(x)$ | 0.0503 | 0.2562 | 0.5931 | ? | 0.9815 | 1 |

**Answer:** 0.8688
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that each entry of a CDF table is the previous entry plus one PMF value: $F(x) = F(x - 1) + f(x)$.
**Step:** So $F(3) = F(2) + f(3)$, and we need $f(3) = \dbinom{5}{3}\, 0.45^{3}\, 0.55^{2} = 10 \times 0.091125 \times 0.3025 \approx 0.27565$.
**Step:** $F(3) = 0.5931 + 0.27565 = 0.86875$. Computed without early rounding it is $0.868780\ldots$, which rounds to $0.8688$.
**Step:** Check: the entry must sit between its neighbours, and $0.5931 < 0.8688 < 0.9815$.

---

:: id=binomial-cdf-tables-02 kp=binomial-cdf-tables d=1 section=binomial-cdf-tables-sec2
? Use the CDF table of $X \sim B(7, 0.25)$ to find $P(X \le 3)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.1335 | 0.4449 | 0.7564 | 0.9294 | 0.9871 | 0.9987 | 0.9999 | 1 |

**Answer:** 0.9294

**Solution:**
**Step:** Recall that a CDF table lists $F(x) = P(X \le x)$, the probability of "at most $x$".
**Step:** $P(X \le 3)$ is already an "at most" probability, so no conversion or subtraction is needed: it is the entry in the column $x = 3$.
**Step:** Reading the table, $P(X \le 3) = F(3) = 0.9294$. It covers the values $0, 1, 2, 3$ together.

---

:: id=binomial-cdf-tables-03 kp=binomial-cdf-tables d=2 section=binomial-cdf-tables-sec2
? Use the CDF table of $X \sim B(8, 0.6)$ to find $P(X < 5)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0085 | 0.0498 | 0.1737 | 0.4059 | 0.6846 | 0.8936 | 0.9832 | 1 |

**Answer:** 0.4059

**Solution:**
**Step:** Recall that the table gives $F(x) = P(X \le x)$, so a strict inequality must first be turned into an "at most" one.
**Step:** $X$ is a whole number, so $X < 5$ means $X \le 4$.
**Step:** $P(X < 5) = F(4) = 0.4059$. Reading $F(5)$ instead would wrongly include the value $5$.

---

:: id=binomial-cdf-tables-04 kp=binomial-cdf-tables d=3 section=binomial-cdf-tables-sec3
? Use the CDF table of $X \sim B(7, 0.55)$ to find $P(1 < X < 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0037 | 0.0357 | 0.1529 | 0.3917 | 0.6836 | 0.8976 | 0.9848 | 1 |

**Answer:** 0.8619

**Solution:**
**Step:** Recall that $P(a < X \le b) = F(b) - F(a)$: $F(b)$ holds the values up to $b$, and subtracting $F(a)$ removes the values up to $a$.
**Step:** Both ends here are strict. $1 < X$ leaves out $1$, and $X < 6$ leaves out $6$, so the values are $\{2, 3, 4, 5\}$.
**Step:** In "at most" form that is $X \le 5$ but not $X \le 1$, so $P(1 < X < 6) = F(5) - F(1)$.
**Step:** $0.8976 - 0.0357 = 0.8619$.

---

:: id=binomial-cdf-tables-05 kp=binomial-cdf-tables d=4 section=binomial-cdf-tables-sec3
? A process succeeds on each of $6$ independent runs with probability $0.8$, so the number of successes is $X \sim B(6, 0.8)$, with the CDF table below. Find the probability of at least $2$ but fewer than $5$ successes.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0001 | 0.0016 | 0.0170 | 0.0989 | 0.3446 | 0.7379 | 1 |

**Answer:** 0.343
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a table of $F(x) = P(X \le x)$ gives any interval as a difference, $P(a < X \le b) = F(b) - F(a)$, once both ends are in "at most" form.
**Step:** Translate the words. "At least $2$" keeps $2$, and "fewer than $5$" leaves out $5$. So the values are $\{2, 3, 4\}$.
**Step:** That is $X \le 4$ with the values up to $1$ removed: $F(4) - F(1)$.
**Step:** $0.3446 - 0.0016 = 0.3430$.
**Step:** Check the index on each end: using $F(2)$ would drop the value $2$, which "at least $2$" must keep.

---

:: id=binomial-cdf-tables-06 kp=binomial-cdf-tables d=3 section=binomial-cdf-tables-sec4
? Use the CDF table of $X \sim B(8, 0.6)$ to find $P(X > 6)$.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0007 | 0.0085 | 0.0498 | 0.1737 | 0.4059 | 0.6846 | 0.8936 | 0.9832 | 1 |

**Answer:** 0.1064

**Solution:**
**Step:** Recall that the table gives "at most" probabilities, so a "greater than" probability comes from the complement: $P(X > a) = 1 - P(X \le a) = 1 - F(a)$.
**Step:** $X > 6$ leaves out the values $0$ to $6$, which together have probability $F(6)$.
**Step:** $P(X > 6) = 1 - 0.8936 = 0.1064$.
**Step:** Check: this is $f(7) + f(8)$, and the table gives $F(8) - F(6) = 1 - 0.8936$, the same thing.

---

:: id=binomial-cdf-tables-07 kp=binomial-cdf-tables d=4 section=binomial-cdf-tables-sec4
? Each of $6$ independent sensors works with probability $0.8$, so the number that work is $X \sim B(6, 0.8)$, with the CDF table below. A system needs at least $4$ working sensors. Find the probability that the system has enough.

| $x$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| $F(x)$ | 0.0001 | 0.0016 | 0.0170 | 0.0989 | 0.3446 | 0.7379 | 1 |

**Answer:** 0.9011

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X \le a - 1) = 1 - F(a - 1)$, because the table only gives "at most" probabilities.
**Step:** "At least $4$ working" is $X \ge 4$. The values it leaves out are $0$ to $3$.
**Step:** So $P(X \ge 4) = 1 - F(3) = 1 - 0.0989 = 0.9011$.
**Step:** Watch the index: $1 - F(4)$ would also remove the value $4$, but exactly $4$ working sensors is still enough.
