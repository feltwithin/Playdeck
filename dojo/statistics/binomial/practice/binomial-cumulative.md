:: id=binomial-cumulative-01 kp=binomial-cumulative d=1 section=binomial-cumulative-sec1
? Let $X \sim B(6, 0.4)$. Find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.2333
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probability of a range of values is the sum of the binomial PMF over them, where $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The counts are separate outcomes, so their probabilities add.
**Step:** Since $X$ cannot go below $0$, $X \le 1$ means $X \in \{0, 1\}$.
**Step:** $f(0) = 0.6^{6} = 0.046656$ and $f(1) = \dbinom{6}{1}\, 0.4\, 0.6^{5} = 6 \times 0.4 \times 0.07776 = 0.186624$.
**Step:** $P(X \le 1) = 0.046656 + 0.186624 = 0.23328 \approx 0.2333$.

---

:: id=binomial-cumulative-02 kp=binomial-cumulative d=1 section=binomial-cumulative-sec1
? Let $X \sim B(7, 0.5)$. Find $P(X \ge 6)$, to $4$ decimal places.

**Answer:** 0.0625
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The top end of the range is the largest possible value, $n = 7$.
**Step:** $X \ge 6$ means $X \in \{6, 7\}$.
**Step:** With $p = 0.5$ every term has the factor $0.5^7 = \dfrac{1}{128}$, so $f(6) = \dfrac{7}{128}$ and $f(7) = \dfrac{1}{128}$.
**Step:** $P(X \ge 6) = \dfrac{8}{128} = 0.0625$.

---

:: id=binomial-cumulative-03 kp=binomial-cumulative d=2 section=binomial-cumulative-sec1
? Let $X \sim B(9, 0.7)$. Find $P(X > 7)$, to $4$ decimal places.

**Answer:** 0.196
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. A strict inequality $X > 7$ leaves out $7$ itself.
**Step:** The values above $7$ up to $n = 9$ are $8$ and $9$, so $X \in \{8, 9\}$.
**Step:** $f(8) = \dbinom{9}{8}\, 0.7^{8}\, 0.3 = 9 \times 0.05764801 \times 0.3 \approx 0.155650$ and $f(9) = 0.7^{9} \approx 0.040354$.
**Step:** $P(X > 7) \approx 0.155650 + 0.040354 = 0.196004 \approx 0.1960$.

---

:: id=binomial-cumulative-04 kp=binomial-cumulative d=2 section=binomial-cumulative-sec1
? Let $X \sim B(5, 0.2)$. Find $P(X < 2)$, to $4$ decimal places.

**Answer:** 0.7373
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. The strict inequality $X < 2$ does not include $2$.
**Step:** The whole numbers below $2$ are $0$ and $1$, so $X \in \{0, 1\}$.
**Step:** $f(0) = 0.8^{5} = 0.32768$ and $f(1) = 5 \times 0.2 \times 0.8^{4} = 5 \times 0.2 \times 0.4096 = 0.4096$.
**Step:** $P(X < 2) = 0.32768 + 0.4096 = 0.73728 \approx 0.7373$.

---

:: id=binomial-cumulative-05 kp=binomial-cumulative d=2 section=binomial-cumulative-sec2
? Let $X \sim B(6, 0.45)$. Find $P(2 \le X \le 4)$, to $4$ decimal places.

**Answer:** 0.7672
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values over the range, $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Both ends of $2 \le X \le 4$ are included.
**Step:** The values are $X \in \{2, 3, 4\}$, so we need three terms with $p = 0.45$ and $1 - p = 0.55$.
**Step:** $f(2) = 15 \times 0.45^{2} \times 0.55^{4} \approx 0.27795$, $f(3) = 20 \times 0.45^{3} \times 0.55^{3} \approx 0.30322$ and $f(4) = 15 \times 0.45^{4} \times 0.55^{2} \approx 0.18607$.
**Step:** The sum is $0.27795 + 0.30322 + 0.18607 = 0.76724 \approx 0.7672$.

---

:: id=binomial-cumulative-06 kp=binomial-cumulative d=3 section=binomial-cumulative-sec2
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

:: id=binomial-cumulative-07 kp=binomial-cumulative d=3 section=binomial-cumulative-sec2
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

:: id=binomial-cumulative-08 kp=binomial-cumulative d=2 section=binomial-cumulative-sec2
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

:: id=binomial-cumulative-09 kp=binomial-cumulative d=2 section=binomial-cumulative-sec3
? Let $X \sim B(10, 0.6)$. Find $P(X \le 8)$, to $4$ decimal places.

**Answer:** 0.9536
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the probabilities of all values $0, 1, \dots, n$ add to $1$, so $P(X \le a) = 1 - P(X > a)$. Use this when the values you would leave out are fewer than the values you would include.
**Step:** $X \le 8$ is nine terms, but the complement $X > 8$ is only $\{9, 10\}$. We will compute those two and subtract.
**Step:** $f(9) = \dbinom{10}{9}\, 0.6^{9}\, 0.4 = 10 \times 0.010077696 \times 0.4 \approx 0.040311$ and $f(10) = 0.6^{10} \approx 0.006047$.
**Step:** $P(X > 8) \approx 0.046358$, so $P(X \le 8) = 1 - 0.046358 = 0.953642 \approx 0.9536$.

---

:: id=binomial-cumulative-10 kp=binomial-cumulative d=3 section=binomial-cumulative-sec3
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

:: id=binomial-cumulative-11 kp=binomial-cumulative d=3 section=binomial-cumulative-sec3
? Let $X \sim B(8, 0.35)$. Find $P(X \ge 2)$, to $4$ decimal places.

**Answer:** 0.8309
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$, because the PMF values over $0, \dots, n$ add to $1$. The range $X \ge 2$ has seven terms, while the missing values $\{0, 1\}$ are only two.
**Step:** $f(0) = 0.65^{8} \approx 0.031864$.
**Step:** $f(1) = 8 \times 0.35 \times 0.65^{7} = 2.8 \times 0.049022 \approx 0.137262$.
**Step:** $P(X < 2) \approx 0.169126$, so $P(X \ge 2) = 1 - 0.169126 = 0.830874 \approx 0.8309$.

---

:: id=binomial-cumulative-12 kp=binomial-cumulative d=2 section=binomial-cumulative-sec4
? A drone passes each of $5$ independent stress tests with probability $0.55$. What is the probability that it passes at least $4$ of them? Round to $4$ decimal places.

**Answer:** 0.2562
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range. First translate the words into a model.
**Step:** Let $X$ be the number of tests passed. There are $n = 5$ independent tests with $p = 0.55$, so $X \sim B(5, 0.55)$. "At least $4$" means $X \ge 4$, i.e. $X \in \{4, 5\}$.
**Step:** $f(4) = 5 \times 0.55^{4} \times 0.45 \approx 0.205889$ and $f(5) = 0.55^{5} \approx 0.050328$.
**Step:** $P(X \ge 4) \approx 0.205889 + 0.050328 = 0.256217 \approx 0.2562$.

---

:: id=binomial-cumulative-13 kp=binomial-cumulative d=3 section=binomial-cumulative-sec4
? A fair die is rolled $8$ times. What is the probability that at least $6$ of the rolls show a $4$, $5$ or $6$? Round to $4$ decimal places.

**Answer:** 0.1445
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range, and that we must first find $p$.
**Step:** A success is a $4$, $5$ or $6$, so $p = \dfrac36 = \dfrac12$. With $n = 8$ rolls, $X \sim B(8, 0.5)$, and "at least $6$" means $X \in \{6, 7, 8\}$.
**Step:** For $p = 0.5$ every term is $\dbinom{8}{x} / 2^8$ with $2^8 = 256$, so $f(6) = \dfrac{28}{256}$, $f(7) = \dfrac{8}{256}$ and $f(8) = \dfrac{1}{256}$.
**Step:** $P(X \ge 6) = \dfrac{37}{256} \approx 0.1445$.

---

:: id=binomial-cumulative-14 kp=binomial-cumulative d=2 section=binomial-cumulative-sec4
? A drone battery survives each of $5$ flights independently with probability $0.85$. What is the probability that it survives at least $4$ of the flights? Round to $4$ decimal places.

**Answer:** 0.8352
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$ over the values in the range.
**Step:** Let $X$ be the number of flights survived: $n = 5$, $p = 0.85$, so $X \sim B(5, 0.85)$. "At least $4$" means $X \in \{4, 5\}$.
**Step:** $f(4) = 5 \times 0.85^{4} \times 0.15 \approx 0.391505$ and $f(5) = 0.85^{5} \approx 0.443705$.
**Step:** $P(X \ge 4) \approx 0.391505 + 0.443705 = 0.835210 \approx 0.8352$.

---

:: id=binomial-cumulative-15 kp=binomial-cumulative d=3 section=binomial-cumulative-sec5
? A fair die is rolled $8$ times. What is the probability of rolling a $1$ on at least two of the rolls? Round to $4$ decimal places.

**Answer:** 0.3953
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$, and use it when the missing values are fewer than the values in the range. Let $X$ be the number of ones, so $X \sim B\left(8, \tfrac16\right)$.
**Step:** "At least two" is $X \in \{2, \dots, 8\}$, seven terms. The complement is $X \in \{0, 1\}$, only two.
**Step:** $f(0) = \left(\tfrac56\right)^{8} \approx 0.232568$ and $f(1) = 8 \times \tfrac16 \times \left(\tfrac56\right)^{7} \approx 0.372109$.
**Step:** $P(X \le 1) \approx 0.604677$, so $P(X \ge 2) = 1 - 0.604677 = 0.395323 \approx 0.3953$.

---

:: id=binomial-cumulative-16 kp=binomial-cumulative d=3 section=binomial-cumulative-sec5
? $2\%$ of the welds in a large batch are defective. A sample of $40$ welds is inspected. What is the probability that at least $2$ are defective? Round to $4$ decimal places.

**Answer:** 0.1905
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall that $P(X \ge a) = 1 - P(X < a)$. Let $X$ be the number of defective welds in the sample, so $X \sim B(40, 0.02)$.
**Step:** "At least $2$" would need $39$ terms. The complement is just $X \in \{0, 1\}$.
**Step:** $f(0) = 0.98^{40} \approx 0.44571$ and $f(1) = 40 \times 0.02 \times 0.98^{39} \approx 0.36384$.
**Step:** $P(X \le 1) \approx 0.80955$, so $P(X \ge 2) \approx 1 - 0.80955 = 0.19045 \approx 0.1905$.
**Step:** Sanity check: the mean number of defects is $np = 0.8$, so seeing two or more has a modest probability near $0.19$.

---

:: id=binomial-cumulative-17 kp=binomial-cumulative d=3 section=binomial-cumulative-sec4
? A batch contains $12$ boards and each fails the burn-in test independently with probability $0.25$. What is the probability that no more than $2$ boards fail? Round to $4$ decimal places.

**Answer:** 0.3907
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a binomial range probability is the sum of $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$. Let $X$ be the number of failures, $X \sim B(12, 0.25)$. "No more than $2$" means $X \le 2$.
**Step:** The values are $X \in \{0, 1, 2\}$. That is three terms, so adding them directly is shorter than the complement.
**Step:** $f(0) = 0.75^{12} \approx 0.031676$, $f(1) = 12 \times 0.25 \times 0.75^{11} \approx 0.126705$ and $f(2) = 66 \times 0.25^{2} \times 0.75^{10} \approx 0.232292$.
**Step:** $P(X \le 2) \approx 0.031676 + 0.126705 + 0.232292 = 0.390673 \approx 0.3907$.

---

:: id=binomial-cumulative-18 kp=binomial-cumulative d=3 section=binomial-cumulative-sec5
? Each of $15$ units is defective independently with probability $0.04$. What is the probability that at least one unit is defective? Round to $4$ decimal places.

**Answer:** 0.4579
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \ge 1) = 1 - P(X = 0)$, because the only value not in "at least one" is $0$. Let $X$ be the number of defective units, so $X \sim B(15, 0.04)$.
**Step:** The complement is a single term, $f(0) = \dbinom{15}{0}\, 0.04^{0}\, 0.96^{15} = 0.96^{15}$.
**Step:** $0.96^{15} \approx 0.54209$.
**Step:** $P(X \ge 1) = 1 - 0.54209 = 0.45791 \approx 0.4579$.

---

:: id=binomial-cumulative-19 kp=binomial-cumulative d=4 section=binomial-cumulative-sec3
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

:: id=binomial-cumulative-20 kp=binomial-cumulative d=4 section=binomial-cumulative-sec2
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

:: id=binomial-cumulative-21 kp=binomial-cumulative d=5 section=binomial-cumulative-sec2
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

:: id=binomial-cumulative-22 kp=binomial-cumulative d=1 section=binomial-cumulative-sec6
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

:: id=binomial-cumulative-23 kp=binomial-cumulative d=2 section=binomial-cumulative-sec6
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

:: id=binomial-cumulative-24 kp=binomial-cumulative d=2 section=binomial-cumulative-sec6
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

:: id=binomial-cumulative-25 kp=binomial-cumulative d=1 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-26 kp=binomial-cumulative d=2 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-27 kp=binomial-cumulative d=2 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-28 kp=binomial-cumulative d=1 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-29 kp=binomial-cumulative d=2 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-30 kp=binomial-cumulative d=1 section=binomial-cumulative-sec9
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

:: id=binomial-cumulative-31 kp=binomial-cumulative d=2 section=binomial-cumulative-sec9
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

:: id=binomial-cumulative-32 kp=binomial-cumulative d=4 section=binomial-cumulative-sec9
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

:: id=binomial-cumulative-33 kp=binomial-cumulative d=3 section=binomial-cumulative-sec8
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

:: id=binomial-cumulative-34 kp=binomial-cumulative d=2 section=binomial-cumulative-sec6
? The CDF of $X \sim B(3, 0.5)$ is built point by point below. The step at $x = 0$ is drawn. Add the points for $x = 1, 2, 3$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 1 step 0.125 "F(x)"; steps; given (0,0.125)
**Answer:** (1,0.5) (2,0.875) (3,1)

**Solution:**
**Step:** Recall that the CDF is the running total of the PMF, $F(x) = F(x - 1) + f(x)$, and that for $X \sim B(n, p)$ the PMF is $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** With $n = 3$ and $p = 0.5$ the PMF values are $\tfrac18, \tfrac38, \tfrac38, \tfrac18$, i.e. $0.125, 0.375, 0.375, 0.125$. The drawn step is $F(0) = f(0) = 0.125$.
**Step:** $F(1) = 0.125 + 0.375 = 0.5$ and $F(2) = 0.5 + 0.375 = 0.875$.
**Step:** $F(3) = 0.875 + 0.125 = 1$. Place the three points at $0.5$, $0.875$ and $1$. Every CDF ends at $1$.

---

:: id=binomial-cumulative-35 kp=binomial-cumulative d=3 section=binomial-cumulative-sec6
? The CDF of $X \sim B(4, 0.5)$ is built point by point below. The steps at $x = 0$ and $x = 1$ are drawn. Add the points for $x = 2, 3, 4$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 1 step 0.0625 "F(x)"; steps; given (0,0.0625) (1,0.3125)
**Answer:** (2,0.6875) (3,0.9375) (4,1)

**Solution:**
**Step:** Recall that the CDF is the running total of the PMF, $F(x) = F(x - 1) + f(x)$, with $f(x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** With $n = 4$ and $p = 0.5$, every PMF value is $\dbinom{4}{x} / 16$: $0.0625, 0.25, 0.375, 0.25, 0.0625$. The drawn steps are $F(0) = 0.0625$ and $F(1) = 0.0625 + 0.25 = 0.3125$.
**Step:** $F(2) = 0.3125 + 0.375 = 0.6875$.
**Step:** $F(3) = 0.6875 + 0.25 = 0.9375$ and $F(4) = 0.9375 + 0.0625 = 1$.
**Step:** Place the three points. The biggest rise is at $x = 2$, where $f(2) = 0.375$ is the largest PMF value.
