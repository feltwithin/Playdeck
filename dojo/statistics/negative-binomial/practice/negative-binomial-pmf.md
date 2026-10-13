:: id=negative-binomial-pmf-01 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(2, 0.5)$, compute $P(X = 5)$. Give an exact fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Recall the negative binomial PMF. If $X$ is the trial of the $r$-th success and each trial succeeds with probability $p$, then
$$f(x) = \binom{x-1}{r-1}(1-p)^{x-r}\,p^{r}, \qquad x = r, r+1, r+2, \dots$$
**Step:** Here $r = 2$, $p = 0.5$, $1 - p = 0.5$ and $x = 5$, so the coefficient is $\dbinom{4}{1} = 4$, with $x - r = 3$ failures and $r = 2$ successes.
**Step:** $P(X = 5) = 4 \times 0.5^{3} \times 0.5^{2} = 4 \times \tfrac{1}{32} = \tfrac18$.

---

:: id=negative-binomial-pmf-02 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(3, 0.4)$, compute $P(X = 6)$. Round to $4$ decimal places.

**Answer:** 0.1382
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that for $X \sim \text{NB}(r, p)$, $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The last trial is a success, and the other $r - 1$ successes sit anywhere among the first $x - 1$ trials.
**Step:** With $r = 3$, $p = 0.4$ and $x = 6$: the coefficient is $\dbinom{5}{2} = 10$, there are $x - r = 3$ failures and $r = 3$ successes.
**Step:** $P(X = 6) = 10 \times 0.6^{3} \times 0.4^{3} = 10 \times 0.216 \times 0.064 = 0.13824 \approx 0.1382$.

---

:: id=negative-binomial-pmf-03 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(4, 0.3)$, compute $P(X = 7)$. Round to $4$ decimal places.

**Answer:** 0.0556
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$.
**Step:** Here $r = 4$, $p = 0.3$ and $x = 7$. The coefficient is $\dbinom{6}{3} = 20$, with $x - r = 3$ failures and $r = 4$ successes.
**Step:** $P(X = 7) = 20 \times 0.7^{3} \times 0.3^{4} = 20 \times 0.343 \times 0.0081 = 0.055566 \approx 0.0556$.

---

:: id=negative-binomial-pmf-04 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(6, 0.5)$, compute $P(X = 10)$. Round to $4$ decimal places.

**Answer:** 0.1230
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 6$, $p = 0.5$ and $x = 10$ the coefficient is $\dbinom{9}{5} = 126$. Since $p = 1 - p = 0.5$, the probability factors combine into $0.5^{4}\times 0.5^{6} = 0.5^{10}$.
**Step:** $P(X = 10) = 126 \times \dfrac{1}{1024} \approx 0.1230$.

---

:: id=negative-binomial-pmf-09 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec2
? Given $X \sim \text{NB}(3, 0.5)$, compute $P(X \le 5)$. Give an exact decimal.

**Answer:** 0.5

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The smallest possible value is $x = r = 3$, so $X \le 5$ means $X \in \{3, 4, 5\}$ and $P(X \le 5) = f(3) + f(4) + f(5)$.
**Step:** Since $p = 1 - p = 0.5$, each term is a binomial coefficient times $0.5^{x}$: $f(3) = \dbinom22 0.5^{3} = 0.125$, $f(4) = \dbinom32 0.5^{4} = 0.1875$, $f(5) = \dbinom42 0.5^{5} = 0.1875$.
**Step:** Add: $0.125 + 0.1875 + 0.1875 = 0.5$.

---

:: id=negative-binomial-pmf-10 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec2
? Given $X \sim \text{NB}(2, 0.3)$, compute $P(X < 5)$. Round to $4$ decimal places.

**Answer:** 0.3483
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The smallest value is $2$, so $X < 5$ means $X \in \{2, 3, 4\}$.
**Step:** With $r = 2$, $p = 0.3$ and $p^2 = 0.09$: $f(2) = 1 \cdot 1 \cdot 0.09 = 0.09$, $f(3) = 2(0.7)(0.09) = 0.126$, $f(4) = 3(0.49)(0.09) = 0.1323$.
**Step:** Add: $0.09 + 0.126 + 0.1323 = 0.3483$.

---

:: id=negative-binomial-pmf-11 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec3
? Given $X \sim \text{NB}(2, 0.2)$, compute $P(4 \le X \le 6)$. Round to $4$ decimal places.

**Answer:** 0.2406
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Both ends are included, so $X \in \{4, 5, 6\}$.
**Step:** With $r = 2$, $p = 0.2$ and $p^2 = 0.04$: $f(4) = 3(0.8)^{2}(0.04) = 0.0768$, $f(5) = 4(0.8)^{3}(0.04) = 0.08192$, $f(6) = 5(0.8)^{4}(0.04) = 0.08192$.
**Step:** Add: $0.0768 + 0.08192 + 0.08192 = 0.24064 \approx 0.2406$.

---

:: id=negative-binomial-pmf-12 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec3
? Given $X \sim \text{NB}(3, 0.6)$, compute $P(4 \le X < 6)$. Round to $4$ decimal places.

**Answer:** 0.4666
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The interval includes $4$ but not $6$, so $X \in \{4, 5\}$.
**Step:** With $r = 3$, $p = 0.6$ and $p^3 = 0.216$: $f(4) = \dbinom32(0.4)(0.216) = 0.2592$ and $f(5) = \dbinom42(0.4)^2(0.216) = 0.20736$.
**Step:** Add: $0.2592 + 0.20736 = 0.46656 \approx 0.4666$.

---

:: id=negative-binomial-pmf-13 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec1
? Each coin toss is heads with probability $0.5$, and $X$ is the number of tosses until the $3$rd head. Fill in the blanks to write $P(X = 6)$.

**Template:** $P(X = 6) = \dbinom{\blank{5}}{\blank{2}}(\blank{0.5})^{\blank{3}}(\blank{0.5})^{\blank{3}}$

**Solution:**
**Step:** Recall that $P(X = x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The binomial coefficient chooses the places of the first $r - 1$ successes among the first $x - 1$ trials; the last trial must be the $r$-th success.
**Step:** Here $x = 6$ and $r = 3$, so the coefficient is $\dbinom{5}{2}$.
**Step:** The probabilities are $p = 0.5$ for the $r = 3$ successes and $1 - p = 0.5$ for the $x - r = 3$ failures. So $P(X = 6) = \dbinom52 (0.5)^{3}(0.5)^{3} = \tfrac{10}{64}$.

---

:: id=negative-binomial-pmf-15 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(2, 0.5)$, compute $P(X = 2)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$. The smallest possible value is $x = r$, when every trial is a success.
**Step:** Here $r = 2$ and $x = 2$, so the coefficient is $\dbinom{1}{1} = 1$ and there are $0$ failures.
**Step:** $P(X = 2) = 1 \times 0.5^{0} \times 0.5^{2} = 0.25$. This is just two successes in a row.

---

:: id=negative-binomial-pmf-16 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec2
? Given $X \sim \text{NB}(4, 0.3)$, compute $P(X < 8)$. Round to $4$ decimal places.

**Answer:** 0.1260
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The smallest value is $4$, so $X < 8$ means $X \in \{4, 5, 6, 7\}$, with $p^4 = 0.0081$.
**Step:** $f(4) = 0.0081$ and $f(5) = \dbinom43(0.7)(0.0081) = 0.02268$.
**Step:** $f(6) = \dbinom53(0.7)^2(0.0081) = 0.03969$ and $f(7) = \dbinom63(0.7)^3(0.0081) = 0.055566$.
**Step:** Add: $0.0081 + 0.02268 + 0.03969 + 0.055566 = 0.126036 \approx 0.1260$.

---

:: id=negative-binomial-pmf-17 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec2
? Given $X \sim \text{NB}(3, 0.45)$, compute $P(X \le 6)$. Round to $4$ decimal places.

**Answer:** 0.5585
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The smallest value is $3$, so $X \le 6$ means $X \in \{3, 4, 5, 6\}$, with $p^3 = 0.091125$.
**Step:** $f(3) = 0.091125$, and $f(4) = \dbinom32(0.55)(0.091125) \approx 0.150356$.
**Step:** $f(5) = \dbinom42(0.55)^2(0.091125) \approx 0.165392$ and $f(6) = \dbinom52(0.55)^3(0.091125) \approx 0.151609$.
**Step:** The sum is $0.091125 + 0.150356 + 0.165392 + 0.151609 = 0.558482 \approx 0.5585$.

---

:: id=negative-binomial-pmf-18 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec3
? Given $X \sim \text{NB}(5, 0.5)$, compute $P(7 \le X \le 9)$. Round to $4$ decimal places.

**Answer:** 0.3906
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Both ends are included, so $X \in \{7, 8, 9\}$. Since $p = 1 - p = 0.5$, $f(x) = \dbinom{x-1}{4}\,0.5^{x}$.
**Step:** $f(7) = \dbinom64\dfrac{1}{128} = \dfrac{15}{128} \approx 0.117188$ and $f(8) = \dbinom74\dfrac{1}{256} = \dfrac{35}{256} \approx 0.136719$.
**Step:** $f(9) = \dbinom84\dfrac{1}{512} = \dfrac{70}{512} \approx 0.136719$.
**Step:** The sum is $0.117188 + 0.136719 + 0.136719 = 0.390625 \approx 0.3906$.

---

:: id=negative-binomial-pmf-19 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec3
? Given $X \sim \text{NB}(4, 0.55)$, compute $P(6 < X < 9)$. Round to $4$ decimal places.

**Answer:** 0.2981
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Both ends are strict, so $X \in \{7, 8\}$, with $p^4 = 0.55^4 \approx 0.09150625$.
**Step:** $f(7) = \dbinom63(0.45)^{3}(0.09150625) = 20 \times 0.091125 \times 0.09150625 \approx 0.166776$.
**Step:** $f(8) = \dbinom73(0.45)^{4}(0.09150625) = 35 \times 0.04100625 \times 0.09150625 \approx 0.131335$.
**Step:** Add: $0.166776 + 0.131335 = 0.298111 \approx 0.2981$.

---

:: id=negative-binomial-pmf-20 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec4
? Given $X \sim \text{NB}(3, 0.6)$, compute $P(X > 5)$. Round to $4$ decimal places.

**Answer:** 0.3174
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that all probabilities add to $1$, and $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. "More than $5$" is infinite, so use $P(X > 5) = 1 - P(X \le 5)$.
**Step:** The smallest value is $3$, so $X \le 5$ means $X \in \{3, 4, 5\}$, with $p^3 = 0.216$.
**Step:** $f(3) = 0.216$, $f(4) = 3(0.4)(0.216) = 0.2592$, $f(5) = 6(0.16)(0.216) = 0.20736$. They add to $0.68256$.
**Step:** $P(X > 5) = 1 - 0.68256 = 0.31744 \approx 0.3174$.

---

:: id=negative-binomial-pmf-21 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec4
? Given $X \sim \text{NB}(2, 0.1)$, compute $P(X \ge 4)$.

**Answer:** 0.972

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ and that the probabilities add to $1$. "At least $4$" is infinite, so $P(X \ge 4) = 1 - P(X \le 3)$.
**Step:** The smallest value is $2$, so $X \le 3$ means $X \in \{2, 3\}$, with $p^2 = 0.01$.
**Step:** $f(2) = 0.01$ and $f(3) = 2(0.9)(0.01) = 0.018$, so $P(X \le 3) = 0.028$.
**Step:** $P(X \ge 4) = 1 - 0.028 = 0.972$. A small $p$ means success rarely comes quickly, so a large probability is sensible.

---

:: id=negative-binomial-pmf-22 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec4
? Given $X \sim \text{NB}(5, 0.5)$, compute $P(X \ge 8)$. Round to $4$ decimal places.

**Answer:** 0.7734
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{4}0.5^{x}$ here, since $p = 1 - p = 0.5$. "At least $8$" is infinite, so use $P(X \ge 8) = 1 - P(X \le 7)$.
**Step:** The smallest value is $5$, so $X \le 7$ means $X \in \{5, 6, 7\}$.
**Step:** $f(5) = \tfrac{1}{32} = 0.03125$, $f(6) = \dbinom54\tfrac1{64} = 0.078125$, $f(7) = \dbinom64\tfrac1{128} = 0.1171875$. They add to $0.2265625$.
**Step:** $P(X \ge 8) = 1 - 0.2265625 = 0.7734375 \approx 0.7734$.

---

:: id=negative-binomial-pmf-27 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(1, 0.3)$, compute $P(X = 4)$.

**Answer:** 0.1029

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 1$ the coefficient is $\dbinom{x-1}{0} = 1$, so the PMF becomes $(1-p)^{x-1}p$, the geometric PMF. Waiting for $1$ success is exactly waiting for the first success.
**Step:** For $x = 4$ and $p = 0.3$: $P(X = 4) = 0.7^{3}\times 0.3 = 0.343 \times 0.3 = 0.1029$.

---

:: id=negative-binomial-pmf-30 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec3
? Given $X \sim \text{NB}(4, 0.25)$, compute $P(6 \le X \le 9)$. Round to $4$ decimal places.

**Answer:** 0.1501
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. Both ends are included, so $X \in \{6, 7, 8, 9\}$, with $p^4 = 0.25^4 = 0.00390625$.
**Step:** $f(6) = \dbinom53(0.75)^{2}(0.00390625) = 10 \times 0.5625 \times 0.00390625 \approx 0.021973$.
**Step:** $f(7) = \dbinom63(0.75)^{3}(0.00390625) \approx 0.032959$ and $f(8) = \dbinom73(0.75)^{4}(0.00390625) \approx 0.043259$.
**Step:** $f(9) = \dbinom83(0.75)^{5}(0.00390625) \approx 0.051910$.
**Step:** The four terms add to $0.021973 + 0.032959 + 0.043259 + 0.051910 = 0.150101 \approx 0.1501$.

---

:: id=negative-binomial-pmf-31 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec4
? Given $X \sim \text{NB}(3, 0.15)$, compute $P(X > 10)$. Round to $4$ decimal places.

**Answer:** 0.8202
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ and that the probabilities of all values add to $1$. "More than $10$" is infinite, so use $P(X > 10) = 1 - P(X \le 10)$.
**Step:** The smallest value is $3$, so $X \le 10$ means $X \in \{3, \dots, 10\}$, eight terms with $p^3 = 0.003375$ and $1 - p = 0.85$: $f(x) = \dbinom{x-1}{2}0.85^{\,x-3}\times 0.003375$.
**Step:** The terms for $x = 3, \dots, 10$ are about $0.003375,\ 0.008606,\ 0.014631,\ 0.020727,\ 0.026427,\ 0.031448,\ 0.035641,\ 0.038950$.
**Step:** They add to $P(X \le 10) \approx 0.179804$, so $P(X > 10) = 1 - 0.179804 = 0.820196 \approx 0.8202$.
**Step:** Interpretation: with $p = 0.15$ the $3$rd success usually takes about $20$ trials ($r/p$), so exceeding $10$ trials is very likely.

---

:: id=negative-binomial-pmf-35 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(5, 0.5)$, compute $P(X = 9)$. Round to $4$ decimal places.

**Answer:** 0.1367
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 5$, $p = 0.5$ and $x = 9$, the coefficient is $\dbinom{8}{4} = 70$. There are $x - r = 4$ failures and $5$ successes, each with probability $0.5$, so the probabilities multiply to $0.5^{9}$.
**Step:** $P(X = 9) = 70 \times \dfrac{1}{512} = 0.13671875 \approx 0.1367$.
**Step:** Check: the mean is $r/p = 10$, so $9$ is close to the centre of the distribution and a probability of about $0.14$ is sensible.

---

:: id=negative-binomial-pmf-36 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec2
? Given $X \sim \text{NB}(6, 0.3)$, compute $P(X \le 9)$. Round to $4$ decimal places.

**Answer:** 0.0253
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. The smallest value is $6$, so $X \le 9$ means $X \in \{6, 7, 8, 9\}$, with $p^6 = 0.3^6 = 0.000729$.
**Step:** $f(6) = 0.000729$ and $f(7) = \dbinom65(0.7)(0.000729) = 0.0030618$.
**Step:** $f(8) = \dbinom75(0.7)^2(0.000729) = 21 \times 0.49 \times 0.000729 \approx 0.0075008$ and $f(9) = \dbinom85(0.7)^3(0.000729) = 56 \times 0.343 \times 0.000729 \approx 0.0140025$.
**Step:** The four terms add to $0.000729 + 0.0030618 + 0.0075008 + 0.0140025 = 0.0252941 \approx 0.0253$. This is small, because $6$ successes in $9$ trials is rare when each trial succeeds only $30\%$ of the time.
