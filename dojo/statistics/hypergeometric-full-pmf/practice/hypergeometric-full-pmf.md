:: id=hypergeometric-pmf-06 kp=hypergeometric-full-pmf d=1 section=hypergeometric-full-pmf-sec2
? A box holds $14$ beads and $9$ are red. Six beads are drawn at random and $X$ counts the red ones. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 1

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** The support of $X \sim \text{Hypergeometric}(N, K, n)$ is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$. The lower limit comes from the failures that run out, and the upper limit from the sample size or the successes available.
**Step:** Here $N = 14$, $K = 9$ and $n = 6$. There are $N - K = 5$ non-red beads, but $6$ places in the sample, so at least $6 - 5 = 1$ place must be red. The smallest value is $1$.
**Step:** The sample cannot hold more than $\min(6, 9) = 6$ red beads. The largest value is $6$.

---

:: id=hypergeometric-pmf-08 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec1
? A batch has $20$ wafers and $9$ are defective. Six wafers are drawn at random without replacement and $X$ counts the defective ones. Fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{9}}{\blank{x}}\dbinom{\blank{11}}{\blank{6-x}}}{\dbinom{\blank{20}}{\blank{6}}}$

**Solution:**
**Step:** For $X \sim \text{Hypergeometric}(N, K, n)$,
$$f(x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}},$$
where $\binom{K}{x}$ picks the successes, $\binom{N-K}{n-x}$ picks the failures that fill the rest of the sample, and $\binom{N}{n}$ counts all samples.
**Step:** The successes are the defective wafers: $K = 9$. The good ones number $N - K = 20 - 9 = 11$. The sample size is $n = 6$.
**Step:** Keep $x$ as a letter. The top is $\binom{9}{x}\binom{11}{6-x}$ and the bottom is $\binom{20}{6}$.

---

:: id=hypergeometric-pmf-09 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec1
? Given $X \sim \text{Hypergeometric}(26, 10, 7)$, fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{10}}{\blank{x}}\dbinom{\blank{16}}{\blank{7-x}}}{\dbinom{\blank{26}}{\blank{7}}}$

**Solution:**
**Step:** The hypergeometric PMF for $X \sim \text{Hypergeometric}(N, K, n)$ is $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Here $N = 26$, $K = 10$ and $n = 7$. The number of failures is $N - K = 26 - 10 = 16$.
**Step:** The successes contribute $\binom{10}{x}$. The sample has $7 - x$ places left for failures, which contribute $\binom{16}{7-x}$. All samples number $\binom{26}{7}$.

---

:: id=hypergeometric-pmf-15 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(12, 10, 7)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 5

**Input:** Largest value:
**Answer:** 7

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$.
**Step:** Here $N = 12$, $K = 10$ and $n = 7$. There are only $N - K = 2$ failures, but $7$ places in the sample. At least $7 - 2 = 5$ of the places must therefore be successes, so the smallest value is $5$.
**Step:** The sample has $7$ places and there are $10$ successes available, so at most $\min(7, 10) = 7$ successes fit. The largest value is $7$.

---

:: id=hypergeometric-pmf-18 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(20, 8, 5)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 0

**Input:** Largest value:
**Answer:** 5

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$.
**Step:** Here $N = 20$, $K = 8$, $n = 5$. There are $N - K = 12$ failures, more than the $5$ places in the sample, so the whole sample can be failures. Then $n - (N - K) = 5 - 12 < 0$ and the smallest value is $0$.
**Step:** The sample has $5$ places and $8$ successes are available, so the largest value is $\min(5, 8) = 5$.

---

:: id=hypergeometric-pmf-26 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(25, 20, 18)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 13

**Input:** Largest value:
**Answer:** 18

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$. Here $N = 25$, $K = 20$ and $n = 18$.
**Step:** Lower limit: only $N - K = 5$ failures exist, but the sample has $18$ places. At least $18 - 5 = 13$ places must be successes, so the smallest value is $\max(0, 13) = 13$.
**Step:** Upper limit: the sample has $18$ places and there are $20$ successes, so the largest value is $\min(18, 20) = 18$.
**Step:** Check by counting: the sample $18 = 13 + 5$ uses all the failures with $13$ successes, and $18 + 0$ uses none with $18$ successes.

---

:: id=hypergeometric-pmf-27 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(16, 5, 12)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 1

**Input:** Largest value:
**Answer:** 5

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$. Here $N = 16$, $K = 5$ and $n = 12$.
**Step:** The number of failures is $N - K = 11$, and the sample has $12$ places. One place is left over after every failure is taken, so at least $12 - 11 = 1$ success is forced. The smallest value is $1$.
**Step:** There are only $5$ successes, so the sample cannot hold more than $\min(12, 5) = 5$. The largest value is $5$.
**Step:** Check: with $x = 0$ the formula would need $\binom{11}{12}$, which is $0$, so $0$ is indeed impossible.

---

:: id=hypergeometric-full-pmf-01 kp=hypergeometric-full-pmf d=1 section=hypergeometric-full-pmf-sec1
? A bag holds $15$ tokens and $6$ of them are gold. Four tokens are drawn at random and $X$ counts the gold ones. Fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{6}}{\blank{x}}\dbinom{\blank{9}}{\blank{4-x}}}{\dbinom{\blank{15}}{\blank{4}}}$

**Solution:**
**Step:** For $X \sim \text{Hypergeometric}(N, K, n)$ the PMF is $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here the successes are the gold tokens.
**Step:** So $N = 15$, $K = 6$ and $n = 4$. The tokens that are not gold number $N - K = 15 - 6 = 9$.
**Step:** The top is $\binom{6}{x}$ ways to pick the gold tokens times $\binom{9}{4-x}$ ways to fill the other places. The bottom is all $\binom{15}{4}$ samples.

---

:: id=hypergeometric-full-pmf-02 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec1
? Given $X \sim \text{Hypergeometric}(30, 12, 8)$, fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{12}}{\blank{x}}\dbinom{\blank{18}}{\blank{8-x}}}{\dbinom{\blank{30}}{\blank{8}}}$

**Solution:**
**Step:** The notation $\text{Hypergeometric}(N, K, n)$ lists the population size, the number of successes and the sample size, in that order. So $N = 30$, $K = 12$ and $n = 8$.
**Step:** The failures number $N - K = 30 - 12 = 18$, and the sample has $8 - x$ places left for them once $x$ successes are chosen.
**Step:** So $P(X = x) = \dfrac{\binom{12}{x}\binom{18}{8-x}}{\binom{30}{8}}$: successes, then failures, over all samples.

---

:: id=hypergeometric-full-pmf-03 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec1
? A shipment of $24$ phones contains $5$ faulty ones. Six phones are chosen at random and $X$ counts the phones that **work**. Fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{19}}{\blank{x}}\dbinom{\blank{5}}{\blank{6-x}}}{\dbinom{\blank{24}}{\blank{6}}}$

**Solution:**
**Step:** The "success" is whatever $X$ counts. Here $X$ counts working phones, so the successes are the working phones, not the faulty ones.
**Step:** There are $K = 24 - 5 = 19$ working phones, and the failures are the $N - K = 5$ faulty ones. The sample size is $n = 6$.
**Step:** The PMF is $\dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$, so the top is $\binom{19}{x}\binom{5}{6-x}$.
**Step:** The bottom counts every sample of $6$ phones: $\binom{24}{6}$. A common slip is to put $K = 5$, which would describe the count of faulty phones instead.

---

:: id=hypergeometric-full-pmf-04 kp=hypergeometric-full-pmf d=4 section=hypergeometric-full-pmf-sec1
? A jar holds $7$ red, $4$ green and $9$ white sweets. Five sweets are taken at random and $X$ counts the green ones. Fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{4}}{\blank{x}}\dbinom{\blank{16}}{\blank{5-x}}}{\dbinom{\blank{20}}{\blank{5}}}$

**Solution:**
**Step:** There are three colours, but $X$ only counts green. So green sweets are the successes and every other sweet is a failure.
**Step:** The population is all the sweets: $N = 7 + 4 + 9 = 20$. The successes are the $K = 4$ green sweets.
**Step:** The failures are the red and white sweets together: $N - K = 7 + 9 = 16$. The sample size is $n = 5$.
**Step:** So $P(X = x) = \dfrac{\binom{4}{x}\binom{16}{5-x}}{\binom{20}{5}}$. The red and white sweets are not treated separately, because $X$ does not care which of them fill the other places.

---

:: id=hypergeometric-full-pmf-05 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec1
? A committee of $6$ is chosen at random from $11$ women and $9$ men, and $X$ counts the men on it. Fill in the formula for $P(X = x)$.

**Template:** $P(X = x) = \dfrac{\dbinom{\blank{9}}{\blank{x}}\dbinom{\blank{11}}{\blank{6-x}}}{\dbinom{\blank{20}}{\blank{6}}}$

**Solution:**
**Step:** $X$ counts men, so the men are the successes: $K = 9$. The women are the failures: $N - K = 11$.
**Step:** The population is everyone who could be chosen, $N = 11 + 9 = 20$, and the committee has $n = 6$ seats filled without replacement.
**Step:** Choosing $x$ men leaves $6 - x$ seats for women, so the top is $\binom{9}{x}\binom{11}{6-x}$.
**Step:** The bottom is all $\binom{20}{6}$ possible committees, giving $P(X = x) = \dfrac{\binom{9}{x}\binom{11}{6-x}}{\binom{20}{6}}$.

---

:: id=hypergeometric-full-pmf-06 kp=hypergeometric-full-pmf d=1 section=hypergeometric-full-pmf-sec2
? A box holds $10$ cards and $4$ of them are marked. Three cards are drawn at random and $X$ counts the marked ones. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 0

**Input:** Largest value:
**Answer:** 3

**Solution:**
**Step:** The support of $X \sim \text{Hypergeometric}(N, K, n)$ runs from $\max\big(0,\ n - (N - K)\big)$ to $\min(n, K)$. Here $N = 10$, $K = 4$ and $n = 3$.
**Step:** There are $N - K = 6$ unmarked cards, more than the $3$ places in the sample. So all three cards can be unmarked, and the smallest value is $0$.
**Step:** The sample holds only $3$ cards and $4$ marked cards exist, so the largest value is $\min(3, 4) = 3$.

---

:: id=hypergeometric-full-pmf-07 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(15, 6, 8)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 0

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$, with $N = 15$, $K = 6$ and $n = 8$.
**Step:** Lower limit: there are $N - K = 9$ failures, which is enough to fill all $8$ places. Then $8 - 9 < 0$, so the smallest value is $0$.
**Step:** Upper limit: the sample has room for $8$, but only $6$ successes exist. So the largest value is $\min(8, 6) = 6$, and here it is $K$ that sets the limit.

---

:: id=hypergeometric-full-pmf-08 kp=hypergeometric-full-pmf d=2 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(11, 8, 6)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 3

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$, with $N = 11$, $K = 8$ and $n = 6$.
**Step:** Lower limit: only $N - K = 3$ failures exist, but there are $6$ places. After all $3$ failures are used, $6 - 3 = 3$ places must hold successes, so the smallest value is $3$.
**Step:** Upper limit: the sample has $6$ places and there are $8$ successes, so the largest value is $\min(6, 8) = 6$.

---

:: id=hypergeometric-full-pmf-09 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec2
? A crate holds $18$ bulbs and $13$ of them work. Nine bulbs are chosen at random and $X$ counts the working ones. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 4

**Input:** Largest value:
**Answer:** 9

**Solution:**
**Step:** $X$ counts working bulbs, so they are the successes: $N = 18$, $K = 13$, $n = 9$. The failures are the $N - K = 5$ bulbs that do not work.
**Step:** Lower limit: the $5$ broken bulbs can fill at most $5$ of the $9$ places. The other $9 - 5 = 4$ places must hold working bulbs, so the smallest value is $4$.
**Step:** Upper limit: the sample has $9$ places and $13$ working bulbs exist, so all $9$ could work. The largest value is $\min(9, 13) = 9$.
**Step:** Check: with $x = 3$ we would need $6$ broken bulbs, but only $5$ exist, so $3$ is impossible, as the lower limit says.

---

:: id=hypergeometric-full-pmf-10 kp=hypergeometric-full-pmf d=3 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(22, 7, 17)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 2

**Input:** Largest value:
**Answer:** 7

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$, with $N = 22$, $K = 7$ and $n = 17$.
**Step:** Lower limit: there are $N - K = 15$ failures for $17$ places. Two places are left over after every failure is taken, so the smallest value is $17 - 15 = 2$.
**Step:** Upper limit: the sample is large, but only $7$ successes exist. The largest value is $\min(17, 7) = 7$.
**Step:** So both limits are set by the population here: the shortage of failures forces at least $2$ successes, and the shortage of successes caps it at $7$.

---

:: id=hypergeometric-full-pmf-11 kp=hypergeometric-full-pmf d=4 section=hypergeometric-full-pmf-sec2
? Given $X \sim \text{Hypergeometric}(40, 25, 30)$, find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 15

**Input:** Largest value:
**Answer:** 25

**Solution:**
**Step:** The support is $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$, with $N = 40$, $K = 25$ and $n = 30$.
**Step:** Lower limit: there are $N - K = 15$ failures, but the sample has $30$ places. Even if every failure is drawn, $30 - 15 = 15$ places remain, and they must hold successes. The smallest value is $15$.
**Step:** Upper limit: the sample has $30$ places, but only $25$ successes exist, so it can hold at most $\min(30, 25) = 25$.
**Step:** Check both ends with a sample of $30$: $15$ successes with all $15$ failures, and $25$ successes with $5$ failures. Both are possible, and nothing outside them is.

---

:: id=hypergeometric-full-pmf-12 kp=hypergeometric-full-pmf d=4 section=hypergeometric-full-pmf-sec2
? A box holds $8$ red, $5$ blue and $3$ green balls. Ten balls are drawn at random and $X$ counts the balls that are **not** red. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 2

**Input:** Largest value:
**Answer:** 8

**Solution:**
**Step:** $X$ counts balls that are not red, so the successes are the blue and green balls together: $K = 5 + 3 = 8$. The population is $N = 8 + 5 + 3 = 16$, and $n = 10$.
**Step:** The failures are the red balls: $N - K = 8$. They can fill at most $8$ of the $10$ places.
**Step:** Lower limit: the other $10 - 8 = 2$ places must hold non-red balls, so the smallest value is $2$.
**Step:** Upper limit: only $8$ non-red balls exist, and $8 \le 10$, so the largest value is $\min(10, 8) = 8$.

---

:: id=hypergeometric-full-pmf-13 kp=hypergeometric-full-pmf d=4 section=hypergeometric-full-pmf-sec2
? In a class of $20$ students, $14$ passed an exam. A teacher picks $16$ of the students at random, and $X$ counts how many of the chosen students **failed**. Find the smallest and the largest value $X$ can take.

**Input:** Smallest value:
**Answer:** 2

**Input:** Largest value:
**Answer:** 6

**Solution:**
**Step:** $X$ counts students who failed, so failing is the "success" here. That gives $K = 20 - 14 = 6$, with the $N - K = 14$ students who passed as the failures, and $n = 16$.
**Step:** Lower limit: the $14$ students who passed can fill at most $14$ of the $16$ places. The other $16 - 14 = 2$ places must go to students who failed, so the smallest value is $2$.
**Step:** Upper limit: only $6$ students failed, so the sample can hold at most $\min(16, 6) = 6$ of them.
**Step:** So $2 \le X \le 6$. Swapping the roles by mistake, with $K = 14$, would give the support of the number who passed, which runs from $10$ to $14$.
