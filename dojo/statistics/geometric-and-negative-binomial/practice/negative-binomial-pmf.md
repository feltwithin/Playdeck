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

:: id=negative-binomial-pmf-05 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec5
? Which of these random variables can be modeled as negative binomial?

I. The number of tosses of a coin until the $3$rd head.

II. The number of heads in $10$ tosses of a coin.

III. The number of boards tested until the $2$nd failure.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a negative binomial variable counts independent trials up to and including the $r$-th success, for a fixed $r$ and one success probability.
**Step:** Statement I counts tosses until the $3$rd head, so $r = 3$ and it fits.
**Step:** Statement II counts heads in a fixed $10$ tosses. That counts successes, not trials, so it is binomial and does not fit.
**Step:** Statement III counts boards until the $2$nd failure, so $r = 2$ and it fits. The answer is I and III only, option 3.

---

:: id=negative-binomial-pmf-06 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec6
? About $10\%$ of the chips from a supplier are defective, independently. What is the probability that the 2nd defective chip is the 8th chip tested? Round to $4$ decimal places.

**Answer:** 0.0372
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of chips tested until the $2$nd defective one. Each chip is a trial with success (defective) probability $p = 0.1$, so $X \sim \text{NB}(2, 0.1)$ with $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** For $x = 8$: the coefficient is $\dbinom{7}{1} = 7$, with $x - r = 6$ good chips and $r = 2$ defective ones.
**Step:** $P(X = 8) = 7 \times 0.9^{6} \times 0.1^{2} = 7 \times 0.531441 \times 0.01 = 0.0372009 \approx 0.0372$.

---

:: id=negative-binomial-pmf-07 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec6
? A quarter of the packets on a network are priority packets, independently. What is the probability that the 3rd priority packet is the 9th packet seen? Round to $4$ decimal places.

**Answer:** 0.0779
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the number of packets seen until the $3$rd priority one. Each packet is a trial with success probability $p = 0.25$, so $X \sim \text{NB}(3, 0.25)$, and $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$.
**Step:** For $x = 9$ the coefficient is $\dbinom{8}{2} = 28$, with $x - r = 6$ ordinary packets and $r = 3$ priority ones.
**Step:** $P(X = 9) = 28 \times 0.75^{6} \times 0.25^{3} = 28 \times 0.1779785 \times 0.015625 \approx 0.0779$.

---

:: id=negative-binomial-pmf-08 kp=negative-binomial-pmf d=1 section=negative-binomial-pmf-sec5
? Which of these random variables can be modeled as negative binomial?

I. The number of rolls of a die until it shows a six for the $4$th time.

II. The number of sixes in $20$ rolls of a die.

III. The sum of the numbers on $3$ dice.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A negative binomial variable is the number of independent trials needed to reach the $r$-th success. We look for a count of trials that stops at the $r$-th success.
**Step:** Statement I counts rolls until the $4$th six, so $r = 4$ and it fits.
**Step:** Statement II counts sixes in a fixed $20$ rolls, which is binomial. It does not fit.
**Step:** Statement III is a sum of dice values, not a count of trials. It does not fit. So only I, option 1.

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

:: id=negative-binomial-pmf-14 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec4
? Each trial of a test succeeds with probability $0.7$, independently. What is the probability that the 3rd success comes after the 4th trial? Round to $4$ decimal places.

**Answer:** 0.3483
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the trial of the $3$rd success, so $X \sim \text{NB}(3, 0.7)$ with $f(x) = \dbinom{x-1}{2}(0.3)^{x-3}(0.7)^{3}$. "After the $4$th trial" means $X > 4$, an infinite set, so use $P(X > 4) = 1 - P(X \le 4)$.
**Step:** The smallest value is $3$, so $X \le 4$ means $X \in \{3, 4\}$: $f(3) = 0.7^{3} = 0.343$ and $f(4) = 3(0.3)(0.343) = 0.3087$.
**Step:** $P(X \le 4) = 0.6517$, so $P(X > 4) = 1 - 0.6517 = 0.3483$.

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

:: id=negative-binomial-pmf-23 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec7
? Each test of a component fails it with probability $0.2$, independently. What is the probability that the 3rd failure occurs on or before the 6th test? Round to $4$ decimal places.

**Answer:** 0.0989
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the test on which the $3$rd failure occurs, so $X \sim \text{NB}(3, 0.2)$ with $f(x) = \dbinom{x-1}{2}(0.8)^{x-3}(0.2)^{3}$. "On or before the $6$th test" means $X \le 6$, so $X \in \{3, 4, 5, 6\}$.
**Step:** With $0.2^3 = 0.008$: $f(3) = 0.008$, $f(4) = 3(0.8)(0.008) = 0.0192$.
**Step:** $f(5) = 6(0.64)(0.008) = 0.03072$ and $f(6) = 10(0.512)(0.008) = 0.04096$.
**Step:** Add: $0.008 + 0.0192 + 0.03072 + 0.04096 = 0.09888 \approx 0.0989$.

---

:: id=negative-binomial-pmf-24 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec4
? Each call to a client leads to a sale with probability $0.3$, independently. What is the probability that the 4th sale comes after the 8th call? Round to $4$ decimal places.

**Answer:** 0.8059
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the call of the $4$th sale, so $X \sim \text{NB}(4, 0.3)$ with $f(x) = \dbinom{x-1}{3}(0.7)^{x-4}(0.3)^{4}$. "After the $8$th call" means $X > 8$, so use the complement: $P(X > 8) = 1 - P(X \le 8)$.
**Step:** The smallest value is $4$, so $X \le 8$ means $X \in \{4, \dots, 8\}$. With $0.3^4 = 0.0081$: $f(4) = 0.0081$, $f(5) = 0.02268$, $f(6) = 0.03969$.
**Step:** $f(7) = \dbinom63(0.7)^3(0.0081) = 0.055566$ and $f(8) = \dbinom73(0.7)^4(0.0081) = 0.068064$.
**Step:** The five terms add to $0.1941$, so $P(X > 8) = 1 - 0.1941 = 0.8059$.

---

:: id=negative-binomial-pmf-25 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec7
? Each customer buys with probability $0.35$, independently. What is the probability that the 2nd buyer is among the 5th to the 7th customers, inclusive? Round to $4$ decimal places.

**Answer:** 0.3292
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the customer who is the $2$nd buyer, so $X \sim \text{NB}(2, 0.35)$ with $f(x) = \dbinom{x-1}{1}(0.65)^{x-2}(0.35)^{2}$. The event is $X \in \{5, 6, 7\}$, and $0.35^2 = 0.1225$.
**Step:** $f(5) = 4(0.65)^3(0.1225) = 4 \times 0.274625 \times 0.1225 \approx 0.134566$.
**Step:** $f(6) = 5(0.65)^4(0.1225) \approx 0.109335$ and $f(7) = 6(0.65)^5(0.1225) \approx 0.085282$.
**Step:** Add: $0.134566 + 0.109335 + 0.085282 = 0.329183 \approx 0.3292$.

---

:: id=negative-binomial-pmf-26 kp=negative-binomial-pmf d=3 section=negative-binomial-pmf-sec5
? Let $X \sim \text{NB}(3, 0.4)$. Which statements are true?

I. The smallest possible value of $X$ is $3$.

II. $P(X = 3) = 0.4^{3}$.

III. $P(X = 2) = 0.4^{2}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that $X$ is the trial of the $3$rd success, and $f(x) = \dbinom{x-1}{2}(0.6)^{x-3}(0.4)^{3}$ for $x = 3, 4, 5, \dots$.
**Step:** Statement I: the $3$rd success cannot come before trial $3$, so the smallest value is $3$. True.
**Step:** Statement II: for $x = 3$ the coefficient is $\dbinom22 = 1$ and there are no failures, so $f(3) = 0.4^{3}$. True.
**Step:** Statement III: $x = 2$ is not allowed, because we cannot get $3$ successes in $2$ trials. So $P(X = 2) = 0$, not $0.4^2$. False.
**Step:** I and II are true, so the answer is option 3.

---

:: id=negative-binomial-pmf-27 kp=negative-binomial-pmf d=2 section=negative-binomial-pmf-sec1
? Given $X \sim \text{NB}(1, 0.3)$, compute $P(X = 4)$.

**Answer:** 0.1029

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$.
**Step:** With $r = 1$ the coefficient is $\dbinom{x-1}{0} = 1$, so the PMF becomes $(1-p)^{x-1}p$, the geometric PMF. Waiting for $1$ success is exactly waiting for the first success.
**Step:** For $x = 4$ and $p = 0.3$: $P(X = 4) = 0.7^{3}\times 0.3 = 0.343 \times 0.3 = 0.1029$.

---

:: id=negative-binomial-pmf-28 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec6
? A bin holds $100$ chips, $8$ of them faulty. Chips are drawn at random with replacement. What is the probability that the 2nd faulty chip is the 15th chip drawn? Round to $4$ decimal places.

**Answer:** 0.0303
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$, where $p$ is the probability that one trial is a success. Drawing with replacement keeps $p$ fixed: $p = \tfrac{8}{100} = 0.08$.
**Step:** Let $X$ be the draw of the $2$nd faulty chip, so $X \sim \text{NB}(2, 0.08)$ and $1 - p = 0.92$.
**Step:** For $x = 15$ the coefficient is $\dbinom{14}{1} = 14$, with $x - r = 13$ good chips and $r = 2$ faulty ones.
**Step:** $P(X = 15) = 14 \times 0.92^{13} \times 0.08^{2} \approx 14 \times 0.33806 \times 0.0064 \approx 0.0303$.
**Step:** Check: $0.0303$ is small, as expected for one exact trial number when the success is rare.

---

:: id=negative-binomial-pmf-29 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec6
? A part is accepted only if it passes two independent tests, with probabilities $0.9$ and $0.8$. What is the probability that the 3rd accepted part is the 5th part tested? Round to $4$ decimal places.

**Answer:** 0.1756
**Tolerance:** 0.00005

**Solution:**
**Step:** The negative binomial PMF needs the success probability of one trial, $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$. A success is "the part is accepted", which needs both tests to pass.
**Step:** By the multiplication rule for independent events, $p = 0.9 \times 0.8 = 0.72$ and $1 - p = 0.28$.
**Step:** Let $X$ be the part that is the $3$rd accepted one, so $X \sim \text{NB}(3, 0.72)$. For $x = 5$ the coefficient is $\dbinom42 = 6$, with $2$ rejected parts and $3$ accepted.
**Step:** $P(X = 5) = 6 \times 0.28^{2}\times 0.72^{3} = 6 \times 0.0784 \times 0.373248 \approx 0.1756$.
**Step:** Check: with a $72\%$ acceptance rate, the $3$rd acceptance is usually on the 4th or 5th part, so a probability of about $0.18$ for exactly the 5th is plausible.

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

:: id=negative-binomial-pmf-32 kp=negative-binomial-pmf d=4 section=negative-binomial-pmf-sec4
? A striker scores on each shot with probability $0.69$, independently. What is the probability that the 4th goal comes on the 5th or 6th shot? Round to $4$ decimal places.

**Answer:** 0.4989
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $X$ be the shot of the $4$th goal, so $X \sim \text{NB}(4, 0.69)$ with $f(x) = \dbinom{x-1}{3}(0.31)^{x-4}(0.69)^{4}$. "The 5th or 6th shot" means $X \in \{5, 6\}$.
**Step:** $0.69^{4} \approx 0.226671$. For $x = 5$: $f(5) = \dbinom43(0.31)(0.226671) = 4 \times 0.31 \times 0.226671 \approx 0.281072$.
**Step:** For $x = 6$: $f(6) = \dbinom53(0.31)^{2}(0.226671) = 10 \times 0.0961 \times 0.226671 \approx 0.217835$.
**Step:** Add: $0.281072 + 0.217835 = 0.498907 \approx 0.4989$.

---

:: id=negative-binomial-pmf-33 kp=negative-binomial-pmf d=5 section=negative-binomial-pmf-sec6
? A packet is acknowledged only if two independent stages pass, with probabilities $0.5$ and $0.7$. What is the probability that the 2nd acknowledged packet comes after the 6th packet sent? Round to $4$ decimal places.

**Answer:** 0.3191
**Tolerance:** 0.00005

**Solution:**
**Step:** The negative binomial PMF is $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ with $p$ the success probability of one packet. A success is an acknowledged packet, which needs both stages to pass: $p = 0.5 \times 0.7 = 0.35$.
**Step:** Let $X$ be the packet that is the $2$nd acknowledged one, so $X \sim \text{NB}(2, 0.35)$. "After the $6$th packet" means $X > 6$, so use the complement $1 - P(X \le 6)$ with $X \in \{2, \dots, 6\}$.
**Step:** With $0.35^2 = 0.1225$ and $1 - p = 0.65$: $f(2) = 0.1225$, $f(3) = 2(0.65)(0.1225) = 0.15925$, $f(4) = 3(0.4225)(0.1225) = 0.155269$.
**Step:** $f(5) = 4(0.274625)(0.1225) = 0.134566$ and $f(6) = 5(0.17850625)(0.1225) = 0.109335$.
**Step:** The sum is $0.680920$, so $P(X > 6) = 1 - 0.680920 = 0.319080 \approx 0.3191$.

---

:: id=negative-binomial-pmf-34 kp=negative-binomial-pmf d=5 section=negative-binomial-pmf-sec6
? A wafer is rejected if at least one of $3$ independent steps leaves a defect, and each step leaves one with probability $0.04$. What is the probability that the 3rd rejected wafer is the 6th wafer processed? Round to $4$ decimal places.

**Answer:** 0.0106
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $f(x) = \dbinom{x-1}{r-1}(1-p)^{x-r}p^{r}$ for $X \sim \text{NB}(r, p)$, where $p$ is the probability that one wafer is a success, here "rejected".
**Step:** Use the complement: a wafer is accepted only if all $3$ steps are clean, probability $0.96^{3} = 0.884736$. So $p = 1 - 0.884736 = 0.115264$.
**Step:** Let $X$ be the wafer that is the $3$rd rejected one, so $X \sim \text{NB}(3, 0.115264)$. For $x = 6$ the coefficient is $\dbinom52 = 10$, with $3$ accepted wafers and $3$ rejected.
**Step:** $P(X = 6) = 10 \times 0.884736^{3}\times 0.115264^{3} \approx 10 \times 0.692522 \times 0.001531 \approx 0.0106$.
**Step:** Check: rejection is rare, so the $3$rd rejection on exactly the 6th wafer is unlikely.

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
