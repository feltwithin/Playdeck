:: id=binomial-cumulative-01 kp=binomial-intervals d=1 section=binomial-intervals-sec1
? Let $X \sim B(6, 0.4)$. Find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.2333
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range of values is the sum of the binomial PMF over them, where $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The counts are separate outcomes, so their probabilities add.
**Step:** Since $X$ cannot go below $0$, $X \le 1$ means $X \in \{0, 1\}$.
**Step:** $f(0) = 0.6^{6} = 0.046656$ and $f(1) = \dbinom{6}{1}\, 0.4\, 0.6^{5} = 6 \times 0.4 \times 0.07776 = 0.186624$.
**Step:** $P(X \le 1) = 0.046656 + 0.186624 = 0.23328 \approx 0.2333$.

---

:: id=binomial-cumulative-02 kp=binomial-intervals d=1 section=binomial-intervals-sec1
? Let $X \sim B(7, 0.5)$. Find $P(X \ge 6)$, to $4$ decimal places.

**Answer:** 0.0625
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The top end of the range is the largest possible value, $n = 7$.
**Step:** $X \ge 6$ means $X \in \{6, 7\}$.
**Step:** With $p = 0.5$ every term has the factor $0.5^7 = \dfrac{1}{128}$, so $f(6) = \dfrac{7}{128}$ and $f(7) = \dfrac{1}{128}$.
**Step:** $P(X \ge 6) = \dfrac{8}{128} = 0.0625$.

---

:: id=binomial-cumulative-03 kp=binomial-intervals d=2 section=binomial-intervals-sec1
? Let $X \sim B(9, 0.7)$. Find $P(X > 7)$, to $4$ decimal places.

**Answer:** 0.196
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. A strict inequality $X > 7$ leaves out $7$ itself.
**Step:** The values above $7$ up to $n = 9$ are $8$ and $9$, so $X \in \{8, 9\}$.
**Step:** $f(8) = \dbinom{9}{8}\, 0.7^{8}\, 0.3 = 9 \times 0.05764801 \times 0.3 \approx 0.155650$ and $f(9) = 0.7^{9} \approx 0.040354$.
**Step:** $P(X > 7) \approx 0.155650 + 0.040354 = 0.196004 \approx 0.1960$.

---

:: id=binomial-cumulative-04 kp=binomial-intervals d=2 section=binomial-intervals-sec1
? Let $X \sim B(5, 0.2)$. Find $P(X < 2)$, to $4$ decimal places.

**Answer:** 0.7373
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The strict inequality $X < 2$ does not include $2$.
**Step:** The whole numbers below $2$ are $0$ and $1$, so $X \in \{0, 1\}$.
**Step:** $f(0) = 0.8^{5} = 0.32768$ and $f(1) = 5 \times 0.2 \times 0.8^{4} = 5 \times 0.2 \times 0.4096 = 0.4096$.
**Step:** $P(X < 2) = 0.32768 + 0.4096 = 0.73728 \approx 0.7373$.

---

:: id=binomial-cumulative-05 kp=binomial-intervals d=2 section=binomial-intervals-sec2
? Let $X \sim B(6, 0.45)$. Find $P(2 \le X \le 4)$, to $4$ decimal places.

**Answer:** 0.7672
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Both ends of $2 \le X \le 4$ are included.
**Step:** The values are $X \in \{2, 3, 4\}$, so we need three terms with $p = 0.45$ and $1 - p = 0.55$.
**Step:** $f(2) = 15 \times 0.45^{2} \times 0.55^{4} \approx 0.27795$, $f(3) = 20 \times 0.45^{3} \times 0.55^{3} \approx 0.30322$ and $f(4) = 15 \times 0.45^{4} \times 0.55^{2} \approx 0.18607$.
**Step:** The sum is $0.27795 + 0.30322 + 0.18607 = 0.76724 \approx 0.7672$.

---

:: id=binomial-cumulative-06 kp=binomial-intervals d=3 section=binomial-intervals-sec2
? Let $X \sim B(8, 0.3)$. Find $P(1 < X \le 3)$, to $4$ decimal places.

**Answer:** 0.5506
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The ends are treated separately: $1 < X$ leaves out $1$, and $X \le 3$ keeps $3$.
**Step:** So $X \in \{2, 3\}$. A common slip is to include $1$ because it appears in the inequality.
**Step:** $f(2) = \dbinom{8}{2}\, 0.3^{2}\, 0.7^{6} = 28 \times 0.09 \times 0.117649 \approx 0.296475$.
**Step:** $f(3) = \dbinom{8}{3}\, 0.3^{3}\, 0.7^{5} = 56 \times 0.027 \times 0.16807 \approx 0.254122$.
**Step:** $P(1 < X \le 3) \approx 0.296475 + 0.254122 = 0.550597 \approx 0.5506$.

---

:: id=binomial-cumulative-07 kp=binomial-intervals d=3 section=binomial-intervals-sec2
? Let $X \sim B(7, 0.35)$. Find $P(2 \le X < 5)$, to $4$ decimal places.

**Answer:** 0.7106
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Here $2 \le X$ keeps $2$ and $X < 5$ leaves out $5$.
**Step:** So $X \in \{2, 3, 4\}$, which is three terms with $p = 0.35$ and $1 - p = 0.65$.
**Step:** $f(2) = 21 \times 0.35^{2} \times 0.65^{5} \approx 0.29848$ and $f(3) = 35 \times 0.35^{3} \times 0.65^{4} \approx 0.26788$.
**Step:** $f(4) = 35 \times 0.35^{4} \times 0.65^{3} \approx 0.14424$.
**Step:** The sum is $0.29848 + 0.26788 + 0.14424 = 0.71060 \approx 0.7106$.

---

:: id=binomial-cumulative-08 kp=binomial-intervals d=2 section=binomial-intervals-sec2
? Let $X \sim B(5, 0.6)$. Find $P(0 < X < 3)$, to $4$ decimal places.

**Answer:** 0.3072
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Both ends are strict, so neither $0$ nor $3$ is included.
**Step:** The whole numbers strictly between $0$ and $3$ are $1$ and $2$, so $X \in \{1, 2\}$.
**Step:** $f(1) = 5 \times 0.6 \times 0.4^{4} = 5 \times 0.6 \times 0.0256 = 0.0768$.
**Step:** $f(2) = 10 \times 0.6^{2} \times 0.4^{3} = 10 \times 0.36 \times 0.064 = 0.2304$.
**Step:** $P(0 < X < 3) = 0.0768 + 0.2304 = 0.3072$.

---

:: id=binomial-cumulative-09 kp=binomial-intervals d=2 section=binomial-intervals-sec3
? Let $X \sim B(10, 0.6)$. Find $P(X \le 8)$, to $4$ decimal places.

**Answer:** 0.9536
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probabilities of all values $0, 1, \dots, n$ add to $1$, so $P(X \le a) = 1 - P(X > a)$. Use this when the values you would leave out are fewer than the values you would include.
**Step:** $X \le 8$ is nine terms, but the complement $X > 8$ is only $\{9, 10\}$. We will compute those two and subtract.
**Step:** $f(9) = \dbinom{10}{9}\, 0.6^{9}\, 0.4 = 10 \times 0.010077696 \times 0.4 \approx 0.040311$ and $f(10) = 0.6^{10} \approx 0.006047$.
**Step:** $P(X > 8) \approx 0.046358$, so $P(X \le 8) = 1 - 0.046358 = 0.953642 \approx 0.9536$.

---

:: id=binomial-cumulative-10 kp=binomial-intervals d=3 section=binomial-intervals-sec3
? Let $X \sim B(6, 0.7)$. Find $P(X > 1)$, to $4$ decimal places.

**Answer:** 0.9891
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X > a) = 1 - P(X \le a)$. The sum $X \in \{2, \dots, 6\}$ has five terms, but its complement $X \le 1$ has only two.
**Step:** The complement of $X > 1$ is $X \in \{0, 1\}$.
**Step:** $f(0) = 0.3^{6} = 0.000729$ and $f(1) = 6 \times 0.7 \times 0.3^{5} = 6 \times 0.7 \times 0.00243 = 0.010206$.
**Step:** $P(X \le 1) = 0.010935$, so $P(X > 1) = 1 - 0.010935 = 0.989065 \approx 0.9891$.
**Step:** Sanity check: with $p = 0.7$ and six trials the mean is $4.2$, so a count of $2$ or more is very likely.

---

:: id=binomial-cumulative-11 kp=binomial-intervals d=3 section=binomial-intervals-sec3
? Let $X \sim B(8, 0.35)$. Find $P(X \ge 2)$, to $4$ decimal places.

**Answer:** 0.8309
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$, because the PMF values over $0, \dots, n$ add to $1$. The range $X \ge 2$ has seven terms, while the missing values $\{0, 1\}$ are only two.
**Step:** $f(0) = 0.65^{8} \approx 0.031864$.
**Step:** $f(1) = 8 \times 0.35 \times 0.65^{7} = 2.8 \times 0.049022 \approx 0.137262$.
**Step:** $P(X < 2) \approx 0.169126$, so $P(X \ge 2) = 1 - 0.169126 = 0.830874 \approx 0.8309$.

---

:: id=binomial-cumulative-19 kp=binomial-intervals d=4 section=binomial-intervals-sec3
? Let $X \sim B(10, 0.35)$. Find $P(X > 3)$, to $4$ decimal places.

**Answer:** 0.4862
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall that $P(X > a) = 1 - P(X \le a)$. The range $X \ge 4$ has seven terms, while the complement $X \in \{0, 1, 2, 3\}$ has four, so we use the complement.
**Step:** With $p = 0.35$ and $1 - p = 0.65$: $f(0) = 0.65^{10} \approx 0.013463$ and $f(1) = 10 \times 0.35 \times 0.65^{9} \approx 0.072491$.
**Step:** $f(2) = 45 \times 0.35^{2} \times 0.65^{8} \approx 0.175646$ and $f(3) = 120 \times 0.35^{3} \times 0.65^{7} \approx 0.252219$.
**Step:** $P(X \le 3) \approx 0.513819$, so $P(X > 3) = 1 - 0.513819 = 0.486181 \approx 0.4862$.
**Step:** Sanity check: the mean is $3.5$, so about half of the probability should lie above $3$. $0.49$ agrees.

---

:: id=binomial-cumulative-20 kp=binomial-intervals d=4 section=binomial-intervals-sec2
? A fair coin is tossed $10$ times. What is the probability that the number of heads is fewer than $3$ **or** more than $7$? Give a decimal to $4$ places.

**Answer:** 0.1094
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over its values. Let $X$ be the number of heads, $X \sim B(10, 0.5)$, so $f(x) = \dbinom{10}{x} / 1024$.
**Step:** "Fewer than $3$ or more than $7$" is $X \in \{0, 1, 2\}$ together with $X \in \{8, 9, 10\}$. These two groups cannot happen together, so their probabilities add.
**Step:** The lower group is $\dfrac{1 + 10 + 45}{1024} = \dfrac{56}{1024}$ using $\dbinom{10}{0}, \dbinom{10}{1}, \dbinom{10}{2}$.
**Step:** By symmetry ($p = 0.5$) the upper group is also $\dfrac{56}{1024}$.
**Step:** The total is $\dfrac{112}{1024} = 0.109375 \approx 0.1094$.

---

:: id=binomial-cumulative-21 kp=binomial-intervals d=5 section=binomial-intervals-sec2
? Let $X \sim B(8, 0.5)$. Find $P(2 \le X \le 6)$, to $4$ decimal places.

**Answer:** 0.9297
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the PMF values add to $1$, so a range equals $1$ minus the values left out. The range $2 \le X \le 6$ has five terms. It leaves out the two tails $\{0, 1\}$ and $\{7, 8\}$, which together have four terms, so adding five terms and taking four from $1$ cost about the same. The tails are easier here because of symmetry.
**Step:** With $p = 0.5$, $f(x) = \dbinom{8}{x} / 256$. The lower tail is $f(0) + f(1) = \dfrac{1 + 8}{256} = \dfrac{9}{256}$.
**Step:** The upper tail is the same by symmetry: $f(7) + f(8) = \dfrac{8 + 1}{256} = \dfrac{9}{256}$.
**Step:** $P(2 \le X \le 6) = 1 - \dfrac{9}{256} - \dfrac{9}{256} = \dfrac{238}{256}$.
**Step:** $\dfrac{238}{256} = 0.9296875 \approx 0.9297$. Check: most of a symmetric distribution around $4$ lies between $2$ and $6$.

---

:: id=binomial-intervals-01 kp=binomial-intervals d=2 section=binomial-intervals-sec1
? Let $X \sim B(8, 0.3)$. Find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.2553
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range of counts is the sum of the PMF values $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the counts in the range.
**Step:** $X \le 1$ keeps its end, so it means $X \in \{0, 1\}$.
**Step:** $f(0) = 0.7^{8} \approx 0.057648$ and $f(1) = 8 \times 0.3 \times 0.7^{7} \approx 0.197650$.
**Step:** $P(X \le 1) \approx 0.057648 + 0.197650 = 0.255298$, which rounds to $0.2553$.

---

:: id=binomial-intervals-02 kp=binomial-intervals d=2 section=binomial-intervals-sec1
? Let $X \sim B(9, 0.55)$. Find $P(X > 7)$, to $4$ decimal places.

**Answer:** 0.0385
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range is the sum of the PMF values over its counts, with $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** $X > 7$ leaves out $7$, and $X$ can be at most $n = 9$, so $X \in \{8, 9\}$.
**Step:** $f(8) = 9 \times 0.55^{8} \times 0.45 \approx 0.033912$ and $f(9) = 0.55^{9} \approx 0.004605$.
**Step:** $P(X > 7) \approx 0.033912 + 0.004605 = 0.038518$, which rounds to $0.0385$.

---

:: id=binomial-intervals-03 kp=binomial-intervals d=3 section=binomial-intervals-sec3
? Let $X \sim B(10, 0.6)$. Find $P(X \le 8)$, to $4$ decimal places.

**Answer:** 0.9536
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that all the PMF values add to $1$, so $P(X \le a) = 1 - P(X > a)$. This is the shorter route when only a few values lie above $a$.
**Step:** $X \le 8$ has nine values, $0$ to $8$. Its complement $X > 8$ has just two, $\{9, 10\}$.
**Step:** $f(9) = 10 \times 0.6^{9} \times 0.4 \approx 0.040311$ and $f(10) = 0.6^{10} \approx 0.006047$, so $P(X > 8) \approx 0.046357$.
**Step:** $P(X \le 8) = 1 - 0.046357 = 0.953643$, which rounds to $0.9536$.

---

:: id=binomial-intervals-04 kp=binomial-intervals d=3 section=binomial-intervals-sec3
? Let $X \sim B(8, 0.5)$. Find $P(X \le 6)$, to $4$ decimal places.

**Answer:** 0.9648
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \le a) = 1 - P(X > a)$, because the probabilities of all the counts add to $1$.
**Step:** $X \le 6$ misses only the values $7$ and $8$, so we compute those two instead of seven terms.
**Step:** With $p = 0.5$, $f(x) = \dbinom{8}{x} / 256$. So $f(7) = \dfrac{8}{256}$ and $f(8) = \dfrac{1}{256}$, and $P(X > 6) = \dfrac{9}{256}$.
**Step:** $P(X \le 6) = 1 - \dfrac{9}{256} = \dfrac{247}{256} \approx 0.9648$.

---

:: id=binomial-intervals-05 kp=binomial-intervals d=3 section=binomial-intervals-sec3
? Let $X \sim B(7, 0.35)$. Find $P(X > 1)$, to $4$ decimal places.

**Answer:** 0.7662
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X > a) = 1 - P(X \le a)$. The direct sum for $X > 1$ has six terms, $2$ to $7$, while the complement $X \le 1$ has two.
**Step:** The complement is $X \in \{0, 1\}$.
**Step:** $f(0) = 0.65^{7} \approx 0.049022$ and $f(1) = 7 \times 0.35 \times 0.65^{6} \approx 0.184776$, so $P(X \le 1) \approx 0.233799$.
**Step:** $P(X > 1) = 1 - 0.233799 = 0.766201$, which rounds to $0.7662$.

---

:: id=binomial-intervals-06 kp=binomial-intervals d=4 section=binomial-intervals-sec3
? Let $X \sim B(10, 0.8)$. Find $P(X < 9)$, to $4$ decimal places.

**Answer:** 0.6242
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X < a) = 1 - P(X \ge a)$, since the probabilities of all counts add to $1$.
**Step:** First turn the strict inequality into a list. $X < 9$ leaves out $9$, so it is $X \le 8$: nine values. The values it misses are just $\{9, 10\}$.
**Step:** $f(9) = 10 \times 0.8^{9} \times 0.2 \approx 0.268435$ and $f(10) = 0.8^{10} \approx 0.107374$. Together $P(X \ge 9) \approx 0.375810$.
**Step:** $P(X < 9) = 1 - 0.375810 = 0.624190$, which rounds to $0.6242$.
**Step:** Sanity check: the mean is $8$, so a large share of the probability sits at $9$ and $10$. It makes sense that $X < 9$ is only about $62\%$.

