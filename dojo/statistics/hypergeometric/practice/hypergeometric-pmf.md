:: id=hypergeometric-pmf-01 kp=hypergeometric-pmf d=1 section=hypergeometric-pmf-sec1
? A pouch holds $11$ tokens and $5$ of them are gold. Four tokens are drawn at random without replacement, and $X$ counts the gold tokens in the sample. Fill in the working for $P(X = 2)$. Put the choice of gold tokens first on top.

**Template:** $P(X = 2) = \dfrac{\dbinom{\blank{5}}{\blank{2}}\dbinom{\blank{6}}{\blank{2}}}{\dbinom{\blank{11}}{\blank{4}}}$

**Solution:**
**Step:** Drawing without replacement from a finite pool, every sample of $n$ items is equally likely. So $P(X = x)$ is the number of samples with exactly $x$ successes divided by the number of all samples:
$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$
**Step:** Read the story: $N = 11$ tokens, $K = 5$ gold ones (the successes), a sample of $n = 4$, and we want $x = 2$ gold. The other $11 - 5 = 6$ tokens are not gold.
**Step:** The numerator picks $2$ gold tokens from $5$ and the remaining $4 - 2 = 2$ places from the $6$ non-gold tokens. The denominator counts every sample of $4$ from $11$.

---

:: id=hypergeometric-pmf-02 kp=hypergeometric-pmf d=1 section=hypergeometric-pmf-sec2
? Given $X \sim \text{Hypergeometric}(14, 8, 5)$, fill in the working for $P(X = 3)$.

**Template:** $P(X = 3) = \dfrac{\dbinom{\blank{8}}{\blank{3}}\dbinom{\blank{6}}{\blank{2}}}{\dbinom{\blank{14}}{\blank{5}}}$

**Solution:**
**Step:** For $X \sim \text{Hypergeometric}(N, K, n)$ the PMF is
$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}},$$
where $N$ is the population size, $K$ the number of successes in it and $n$ the sample size.
**Step:** Here $N = 14$, $K = 8$ and $n = 5$, so there are $N - K = 6$ failures. We want $x = 3$ successes, which leaves $n - x = 2$ places for failures.
**Step:** The numerator is $\binom{8}{3}\binom{6}{2}$ and the denominator is $\binom{14}{5}$.

---

:: id=hypergeometric-pmf-03 kp=hypergeometric-pmf d=1 section=hypergeometric-pmf-sec2
? Given $X \sim \text{Hypergeometric}(9, 4, 3)$, compute $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{10}{21}

**Solution:**
**Step:** Recall the hypergeometric PMF
$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$
**Step:** Here $N = 9$, $K = 4$, $n = 3$ and $x = 1$. The failures number $9 - 4 = 5$, and the sample has $3 - 1 = 2$ of them.
**Step:** $P(X = 1) = \dfrac{\binom{4}{1}\binom{5}{2}}{\binom{9}{3}} = \dfrac{4 \cdot 10}{84} = \dfrac{40}{84} = \dfrac{10}{21}$.

---

:: id=hypergeometric-pmf-04 kp=hypergeometric-pmf d=1 section=hypergeometric-pmf-sec2
? Given $X \sim \text{Hypergeometric}(10, 6, 4)$, compute $P(X = 2)$. Give an exact fraction.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** The PMF of $X \sim \text{Hypergeometric}(N, K, n)$ is $P(X = x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$: choose the successes, choose the failures that fill the sample, divide by all samples.
**Step:** Here $N = 10$, $K = 6$, $n = 4$, $x = 2$, so there are $10 - 6 = 4$ failures and the sample holds $4 - 2 = 2$ of them.
**Step:** $P(X = 2) = \dfrac{\binom{6}{2}\binom{4}{2}}{\binom{10}{4}} = \dfrac{15 \cdot 6}{210} = \dfrac{90}{210} = \dfrac{3}{7}$.

---

:: id=hypergeometric-pmf-05 kp=hypergeometric-pmf d=1 section=hypergeometric-pmf-sec2
? Given $X \sim \text{Hypergeometric}(12, 5, 3)$, compute $P(X = 0)$. Give an exact fraction.

**Answer:** \frac{7}{44}

**Solution:**
**Step:** Recall $P(X = x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$ for $X \sim \text{Hypergeometric}(N, K, n)$.
**Step:** With $N = 12$, $K = 5$, $n = 3$ and $x = 0$, the whole sample is made of failures, and there are $12 - 5 = 7$ of them. Choosing $0$ successes can be done in $\binom{5}{0} = 1$ way.
**Step:** $P(X = 0) = \dfrac{\binom{5}{0}\binom{7}{3}}{\binom{12}{3}} = \dfrac{1 \cdot 35}{220} = \dfrac{7}{44}$.

---

:: id=hypergeometric-pmf-10 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(15, 8, 6)$, fill in the working for $P(2 < X \le 4)$. List the term for the smaller value of $x$ first.

**Template:** $P(2 < X \le 4) = \dfrac{\dbinom{\blank{8}}{\blank{3}}\dbinom{\blank{7}}{\blank{3}} + \dbinom{\blank{8}}{\blank{4}}\dbinom{\blank{7}}{\blank{2}}}{\dbinom{\blank{15}}{\blank{6}}}$

**Solution:**
**Step:** The values allowed by $2 < X \le 4$ are the integers $3$ and $4$. They exclude each other, so $P(2 < X \le 4) = P(X = 3) + P(X = 4)$.
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 15$, $K = 8$, $n = 6$, so there are $15 - 8 = 7$ failures. Both terms share the denominator $\binom{15}{6}$.
**Step:** For $x = 3$: $\binom{8}{3}\binom{7}{3}$. For $x = 4$: $\binom{8}{4}\binom{7}{2}$. Add the two numerators and divide by $\binom{15}{6}$.

---

:: id=hypergeometric-pmf-11 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec1
? A rack holds $28$ sensors and $15$ of them pass the calibration test. Six sensors are picked at random without replacement. Let $X$ be the number that pass. Find $P(X = 4)$. Round to $3$ decimal places.

**Answer:** 0.283
**Tolerance:** 0.0005

**Solution:**
**Step:** Sampling without replacement from a finite lot gives a hypergeometric count, with
$$P(X = x) = \frac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}.$$
**Step:** The successes are the sensors that pass: $N = 28$, $K = 15$, $n = 6$, $x = 4$. The other $28 - 15 = 13$ sensors fail, and $6 - 4 = 2$ of them are in the sample.
**Step:** $P(X = 4) = \dfrac{\binom{15}{4}\binom{13}{2}}{\binom{28}{6}} = \dfrac{1365 \cdot 78}{376740} = \dfrac{106470}{376740} \approx 0.283$.

---

:: id=hypergeometric-pmf-12 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec1
? A class has $26$ students and $14$ of them work in the lab. Five students are chosen at random for a panel. Let $X$ be the number of lab workers on the panel. Find $P(X = 2)$. Round to $3$ decimal places.

**Answer:** 0.304
**Tolerance:** 0.0005

**Solution:**
**Step:** A panel is a sample without replacement, so $X$ is hypergeometric with $P(X = x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Lab workers are the successes: $N = 26$, $K = 14$, $n = 5$ and $x = 2$. The $26 - 14 = 12$ other students are failures, and the panel has $5 - 2 = 3$ of them.
**Step:** $P(X = 2) = \dfrac{\binom{14}{2}\binom{12}{3}}{\binom{26}{5}} = \dfrac{91 \cdot 220}{65780} = \dfrac{20020}{65780} \approx 0.304$.

---

:: id=hypergeometric-pmf-13 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(14, 6, 4)$, find $P(X < 2)$. Round to $3$ decimal places.

**Answer:** 0.406
**Tolerance:** 0.0005

**Solution:**
**Step:** For an interval, list the integers allowed by the inequality and add their probabilities, since the values exclude each other. A sample of $4$ items can hold $0$ to $4$ successes, so $X < 2$ means $X = 0$ or $X = 1$:
$$P(X < 2) = P(X = 0) + P(X = 1).$$
**Step:** With $N = 14$, $K = 6$, $n = 4$ there are $14 - 6 = 8$ failures, and $\binom{14}{4} = 1001$. Then $P(X = 0) = \dfrac{\binom{6}{0}\binom{8}{4}}{1001} = \dfrac{70}{1001}$ and $P(X = 1) = \dfrac{\binom{6}{1}\binom{8}{3}}{1001} = \dfrac{336}{1001}$.
**Step:** $P(X < 2) = \dfrac{70 + 336}{1001} = \dfrac{406}{1001} \approx 0.406$.

---

:: id=hypergeometric-pmf-14 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(18, 9, 6)$, find $P(2 \le X < 4)$. Round to $3$ decimal places.

**Answer:** 0.624
**Tolerance:** 0.0005

**Solution:**
**Step:** The integers allowed by $2 \le X < 4$ are $2$ and $3$ ($4$ is excluded). So $P(2 \le X < 4) = P(X = 2) + P(X = 3)$, each given by $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Here $N = 18$, $K = 9$, $n = 6$, $N - K = 9$ and $\binom{18}{6} = 18564$. For $x = 2$: $\binom{9}{2}\binom{9}{4} = 36 \cdot 126 = 4536$. For $x = 3$: $\binom{9}{3}\binom{9}{3} = 84 \cdot 84 = 7056$.
**Step:** $P(2 \le X < 4) = \dfrac{4536 + 7056}{18564} = \dfrac{11592}{18564} \approx 0.624$.

---

:: id=hypergeometric-pmf-19 kp=hypergeometric-pmf d=3 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(18, 7, 5)$, fill in the working for $P(X < 2)$. List the term for the smaller value of $x$ first.

**Template:** $P(X < 2) = \dfrac{\dbinom{\blank{7}}{\blank{0}}\dbinom{\blank{11}}{\blank{5}} + \dbinom{\blank{7}}{\blank{1}}\dbinom{\blank{11}}{\blank{4}}}{\dbinom{\blank{18}}{\blank{5}}}$

**Solution:**
**Step:** A sample of $5$ can hold $0$ to $5$ successes (the $11$ failures are plenty), so $X < 2$ leaves $x = 0$ and $x = 1$. The two cases exclude each other, so $P(X < 2) = P(X = 0) + P(X = 1)$.
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 18$, $K = 7$, $n = 5$, so $N - K = 11$ failures. Both terms have the denominator $\binom{18}{5}$.
**Step:** For $x = 0$ the sample has $5$ failures: $\binom{7}{0}\binom{11}{5}$. For $x = 1$ it has $4$ failures: $\binom{7}{1}\binom{11}{4}$.
**Step:** Check: with $x$ rising by one, the failure count in the sample drops by one ($5$ then $4$), and in each term the two lower numbers sum to $5$.

---

:: id=hypergeometric-pmf-20 kp=hypergeometric-pmf d=3 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(10, 3, 4)$, find $P(X \le 1)$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The integers allowed by $X \le 1$ are $0$ and $1$ ($X$ cannot be negative). So $P(X \le 1) = P(X = 0) + P(X = 1)$, where $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Here $N = 10$, $K = 3$, $n = 4$, $N - K = 7$ and $\binom{10}{4} = 210$.
**Step:** $P(X = 0) = \dfrac{\binom{3}{0}\binom{7}{4}}{210} = \dfrac{35}{210}$ and $P(X = 1) = \dfrac{\binom{3}{1}\binom{7}{3}}{210} = \dfrac{105}{210}$.
**Step:** Add: $\dfrac{35 + 105}{210} = \dfrac{140}{210} = \dfrac{2}{3}$. Check: the mean is $4 \cdot 0.3 = 1.2$, so a probability of about two thirds for "at most one" is believable.

---

:: id=hypergeometric-pmf-21 kp=hypergeometric-pmf d=3 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(15, 6, 5)$, find $P(X \ge 3)$. Round to $3$ decimal places.

**Answer:** 0.287
**Tolerance:** 0.0005

**Solution:**
**Step:** A sample of $5$ holds at most $5$ successes, so $X \ge 3$ means $X \in \{3, 4, 5\}$. These exclude each other, so we add: $P(X \ge 3) = f(3) + f(4) + f(5)$ with $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$.
**Step:** Here $N = 15$, $K = 6$, $n = 5$, $N - K = 9$ and $\binom{15}{5} = 3003$.
**Step:** $x = 3$: $\binom{6}{3}\binom{9}{2} = 20 \cdot 36 = 720$. $x = 4$: $\binom{6}{4}\binom{9}{1} = 15 \cdot 9 = 135$. $x = 5$: $\binom{6}{5}\binom{9}{0} = 6$.
**Step:** $P(X \ge 3) = \dfrac{720 + 135 + 6}{3003} = \dfrac{861}{3003} \approx 0.287$.

---

:: id=hypergeometric-pmf-22 kp=hypergeometric-pmf d=3 section=hypergeometric-pmf-sec3
? A lot has $24$ units and $5$ of them are defective. Six units are tested without replacement. Let $X$ be the number of defective units found. Find $P(X \ge 1)$. Round to $4$ decimal places.

**Answer:** 0.7984
**Tolerance:** 0.00005

**Solution:**
**Step:** "At least one" would need the five terms $f(1), \dots, f(5)$. The complement is far shorter: $P(X \ge 1) = 1 - P(X = 0)$, since $X = 0$ is the only value left out.
**Step:** Recall $f(0) = \dfrac{\binom{K}{0}\binom{N-K}{n}}{\binom{N}{n}}$. Here $N = 24$, $K = 5$, $n = 6$, so $N - K = 19$.
**Step:** $P(X = 0) = \dfrac{\binom{19}{6}}{\binom{24}{6}} = \dfrac{27132}{134596} \approx 0.2016$.
**Step:** $P(X \ge 1) = 1 - 0.2016 \approx 0.7984$.

---

:: id=hypergeometric-pmf-30 kp=hypergeometric-pmf d=4 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(12, 9, 7)$, find $P(X < 6)$. Round to $4$ decimal places.

**Answer:** 0.6364
**Tolerance:** 0.00005

**Solution:**
**Step:** Before listing values, find the support, $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$. Here $N - K = 3$, so the lower limit is $7 - 3 = 4$, and the upper limit is $\min(7, 9) = 7$. So $X \in \{4, 5, 6, 7\}$.
**Step:** Only $4$ and $5$ are both below $6$ and in the support, so $P(X < 6) = f(4) + f(5)$. Values below $4$ have probability $0$ and need not be added.
**Step:** With $\binom{12}{7} = 792$ and $f(x) = \dfrac{\binom{9}{x}\binom{3}{7-x}}{792}$: $f(4) = \dfrac{126 \cdot 1}{792}$ and $f(5) = \dfrac{126 \cdot 3}{792} = \dfrac{378}{792}$.
**Step:** $P(X < 6) = \dfrac{126 + 378}{792} = \dfrac{504}{792} = \dfrac{7}{11} \approx 0.6364$. Check: the remaining values $6$ and $7$ must carry the other $\dfrac{4}{11}$, because all the probabilities add to $1$.

---

:: id=hypergeometric-pmf-31 kp=hypergeometric-pmf d=4 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(16, 11, 8)$, find $P(X \le 4)$. Round to $4$ decimal places.

**Answer:** 0.1410
**Tolerance:** 0.00005

**Solution:**
**Step:** First find the support $\max\big(0,\ n - (N - K)\big) \le x \le \min(n, K)$. With $N - K = 5$ failures and $n = 8$, at least $8 - 5 = 3$ successes are forced, so $X \ge 3$. The upper limit is $\min(8, 11) = 8$.
**Step:** So $X \le 4$ means $X \in \{3, 4\}$ and $P(X \le 4) = f(3) + f(4)$, with $f(x) = \dfrac{\binom{11}{x}\binom{5}{8-x}}{\binom{16}{8}}$ and $\binom{16}{8} = 12870$.
**Step:** $f(3)$: $\binom{11}{3}\binom{5}{5} = 165 \cdot 1 = 165$. $f(4)$: $\binom{11}{4}\binom{5}{4} = 330 \cdot 5 = 1650$.
**Step:** $P(X \le 4) = \dfrac{165 + 1650}{12870} = \dfrac{1815}{12870} \approx 0.1410$. A trap here is adding $f(0), f(1), f(2)$ as well: they are $0$, because they would need more failures than exist.

---

:: id=hypergeometric-pmf-32 kp=hypergeometric-pmf d=4 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(30, 12, 8)$, find $P(2 \le X \le 5)$. Round to $4$ decimal places.

**Answer:** 0.9006
**Tolerance:** 0.00005

**Solution:**
**Step:** The integers with $2 \le X \le 5$ are $2, 3, 4, 5$. All four are in the support ($0$ to $8$ here, since there are $18$ failures), so $P(2 \le X \le 5) = f(2) + f(3) + f(4) + f(5)$ with $f(x) = \dfrac{\binom{12}{x}\binom{18}{8-x}}{\binom{30}{8}}$.
**Step:** The denominator is $\binom{30}{8} = 5852925$. The numerators are $f(2)$: $66 \cdot 18564 = 1225224$; $f(3)$: $220 \cdot 8568 = 1884960$; $f(4)$: $495 \cdot 3060 = 1514700$; $f(5)$: $792 \cdot 816 = 646272$.
**Step:** The sum of the numerators is $1225224 + 1884960 + 1514700 + 646272 = 5271156$.
**Step:** $P = \dfrac{5271156}{5852925} \approx 0.9006$. As a check, the complement $f(0) + f(1) + f(6) + f(7) + f(8)$ would be about $0.10$, a plausible tail mass for a distribution centred at $n K / N = 3.2$.

---

:: id=hypergeometric-pmf-35 kp=hypergeometric-pmf d=5 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(40, 15, 10)$, find $P(X \ge 2)$. Round to $4$ decimal places.

**Answer:** 0.9600
**Tolerance:** 0.00005

**Solution:**
**Step:** The values $X \ge 2$ run from $2$ up to $\min(10, 15) = 10$, nine terms. The complement is only two terms: $P(X \ge 2) = 1 - P(X = 0) - P(X = 1)$. This is the method to choose when the event covers most of the support.
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. Here $N = 40$, $K = 15$, $n = 10$, $N - K = 25$ and $\binom{40}{10} = 847660528$.
**Step:** $f(0) = \dfrac{\binom{25}{10}}{847660528} = \dfrac{3268760}{847660528} \approx 0.003856$.
**Step:** $f(1) = \dfrac{15 \cdot \binom{25}{9}}{847660528} = \dfrac{15 \cdot 2042975}{847660528} \approx 0.036152$.
**Step:** $P(X \ge 2) = 1 - 0.003856 - 0.036152 \approx 0.9600$.

---

:: id=hypergeometric-pmf-36 kp=hypergeometric-pmf d=5 section=hypergeometric-pmf-sec3
? Given $X \sim \text{Hypergeometric}(20, 15, 12)$, find $P(X \ge 8)$. Round to $4$ decimal places.

**Answer:** 0.9489
**Tolerance:** 0.00005

**Solution:**
**Step:** Start with the support. With $N - K = 5$ failures and $n = 12$, at least $12 - 5 = 7$ successes are forced, and the upper limit is $\min(12, 15) = 12$. So $X \in \{7, 8, \dots, 12\}$.
**Step:** Values from $8$ to $12$ make five terms, but the complement inside the support is just one term. Since $X = 7$ is the only possible value below $8$, $P(X \ge 8) = 1 - P(X = 7)$. We do not subtract $P(X \le 6)$ in any other way: it is $0$.
**Step:** Recall $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. For $x = 7$: $\binom{15}{7}\binom{5}{5} = 6435 \cdot 1$, and $\binom{20}{12} = 125970$.
**Step:** $P(X = 7) = \dfrac{6435}{125970} \approx 0.0511$.
**Step:** $P(X \ge 8) = 1 - 0.0511 \approx 0.9489$.

---

:: id=hypergeometric-pmf-38 kp=hypergeometric-pmf d=2 section=hypergeometric-pmf-sec2
? Given $X \sim \text{Hypergeometric}(12, 5, 4)$, compute $P(X = 2)$. Round to $4$ decimal places.

**Answer:** 0.4242
**Tolerance:** 0.00005

**Solution:**
**Step:** In $\text{Hypergeometric}(N, K, n)$ the numbers are the population size, the successes and the sample size. So $N = 12$, $K = 5$, $n = 4$, and there are $N - K = 7$ failures.
**Step:** The PMF is $f(x) = \dfrac{\binom{K}{x}\binom{N-K}{n-x}}{\binom{N}{n}}$. For $x = 2$ we choose $2$ of the $5$ successes and the other $2$ places from the $7$ failures.
**Step:** $\binom{5}{2} = 10$, $\binom{7}{2} = 21$ and $\binom{12}{4} = 495$, so $P(X = 2) = \dfrac{10 \times 21}{495} = \dfrac{210}{495} \approx 0.4242$.
