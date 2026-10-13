:: id=hypergeometric-mean-variance-01 kp=hypergeometric-mean-variance d=1 section=hypergeometric-mean-variance-sec1
? A lot has $30$ chips and $12$ are defective. Five chips are drawn without replacement and $X$ counts the defective ones. Fill in the working for $E[X]$.

**Template:** $E[X] = \dfrac{\blank{5}\cdot\blank{12}}{\blank{30}}$

**Solution:**
**Step:** For $X \sim \text{Hypergeometric}(N, K, n)$ the mean is
$$E[X] = \frac{nK}{N},$$
the sample size times the fraction $K/N$ of successes in the population.
**Step:** The sample size is $n = 5$, the number of successes is $K = 12$ and the population is $N = 30$.
**Step:** So $E[X] = \dfrac{5 \cdot 12}{30} = 2$: on average two of the five chips are defective.

---

:: id=hypergeometric-mean-variance-02 kp=hypergeometric-mean-variance d=1 section=hypergeometric-mean-variance-sec1
? Given $X \sim \text{Hypergeometric}(45, 18, 10)$, find $E[X]$.

**Answer:** 4

**Solution:**
**Step:** Recall that for $X \sim \text{Hypergeometric}(N, K, n)$ the mean is $E[X] = \dfrac{nK}{N}$.
**Step:** Here $N = 45$, $K = 18$ and $n = 10$, so the fraction of successes is $\dfrac{18}{45} = 0.4$.
**Step:** $E[X] = 10 \cdot 0.4 = 4$.

---

:: id=hypergeometric-mean-variance-03 kp=hypergeometric-mean-variance d=1 section=hypergeometric-mean-variance-sec1
? Given $X \sim \text{Hypergeometric}(60, 15, 8)$, find $E[X]$.

**Answer:** 2

**Solution:**
**Step:** The mean of a hypergeometric variable is $E[X] = \dfrac{nK}{N}$, where $n$ is the sample size, $K$ the successes and $N$ the population.
**Step:** With $N = 60$, $K = 15$ and $n = 8$, the formula gives $E[X] = \dfrac{8 \cdot 15}{60} = \dfrac{120}{60}$.
**Step:** So $E[X] = 2$. Sanity check: a quarter of the population are successes, and a quarter of $8$ is $2$.

---

:: id=hypergeometric-mean-variance-04 kp=hypergeometric-mean-variance d=1 section=hypergeometric-mean-variance-sec1
? Five cards are dealt from a standard deck of $52$ cards, which has $13$ hearts. What is the expected number of hearts in the hand?

**Answer:** 1.25

**Solution:**
**Step:** The cards are not returned, so the number of hearts is hypergeometric, and $E[X] = \dfrac{nK}{N}$.
**Step:** $N = 52$ cards, $K = 13$ hearts, $n = 5$ cards dealt.
**Step:** $E[X] = \dfrac{5 \cdot 13}{52} = \dfrac{65}{52} = 1.25$. A quarter of the deck is hearts, so a quarter of $5$ cards is $1.25$.

---

:: id=hypergeometric-mean-variance-05 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec1
? A tray holds $18$ gaskets and $7$ of them are cracked. Six gaskets are drawn at random without replacement. Find the expected number of cracked gaskets drawn. Round to $1$ decimal place.

**Answer:** 2.3
**Tolerance:** 0.05

**Solution:**
**Step:** The gaskets are not replaced, so the count of cracked ones is hypergeometric and $E[X] = \dfrac{nK}{N}$.
**Step:** Cracked gaskets are the successes: $N = 18$, $K = 7$, $n = 6$.
**Step:** $E[X] = \dfrac{6 \cdot 7}{18} = \dfrac{42}{18} \approx 2.33$, which is $2.3$ to one decimal place.

---

:: id=hypergeometric-mean-variance-06 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec1
? A shelf holds $22$ books, of which $9$ are manuals. Ten books are taken at random, one after another, with none put back. Find the expected number of manuals taken. Round to $1$ decimal place.

**Answer:** 4.1
**Tolerance:** 0.05

**Solution:**
**Step:** Books are taken without replacement from a finite shelf, so the number of manuals is hypergeometric and $E[X] = \dfrac{nK}{N}$.
**Step:** $N = 22$ books, $K = 9$ manuals, $n = 10$ taken.
**Step:** $E[X] = \dfrac{10 \cdot 9}{22} = \dfrac{90}{22} \approx 4.09$, which is $4.1$ to one decimal place.

---

:: id=hypergeometric-mean-variance-07 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec1
? A bag holds $7$ red, $9$ blue and $8$ green marbles. Six marbles are drawn at random, one after another, with none put back. Find the expected number of blue marbles drawn. Round to $2$ decimal places.

**Answer:** 2.25
**Tolerance:** 0.005

**Solution:**
**Step:** We count blue marbles, so blue is the success and red and green are both failures. The count is hypergeometric and $E[X] = \dfrac{nK}{N}$.
**Step:** $N = 7 + 9 + 8 = 24$ marbles, $K = 9$ blue and $n = 6$ drawn.
**Step:** $E[X] = \dfrac{6 \cdot 9}{24} = \dfrac{54}{24} = 2.25$.

---

:: id=hypergeometric-mean-variance-08 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec1
? A tray has $10$ cherry, $9$ lemon and $5$ lime sweets. Eight sweets are drawn at random, one after another, with none put back. Find the expected number of cherry sweets drawn. Round to $1$ decimal place.

**Answer:** 3.3
**Tolerance:** 0.05

**Solution:**
**Step:** Cherry is the success and the other flavours are failures. The count of cherry sweets is hypergeometric with $E[X] = \dfrac{nK}{N}$.
**Step:** $N = 10 + 9 + 5 = 24$ sweets, $K = 10$ cherry and $n = 8$ drawn.
**Step:** $E[X] = \dfrac{8 \cdot 10}{24} = \dfrac{80}{24} \approx 3.33$, which is $3.3$ to one decimal place.

---

:: id=hypergeometric-mean-variance-09 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec1
? A shelf holds $8$ novels, $6$ thrillers and $10$ biographies. Twelve books are drawn at random, one after another, with none put back. Find the expected number of thrillers drawn.

**Answer:** 3

**Solution:**
**Step:** Thrillers are the successes and the other two kinds are failures. The count is hypergeometric, with $E[X] = \dfrac{nK}{N}$.
**Step:** $N = 8 + 6 + 10 = 24$ books, $K = 6$ thrillers and $n = 12$ drawn.
**Step:** $E[X] = \dfrac{12 \cdot 6}{24} = \dfrac{72}{24} = 3$. Half of the books are drawn and a quarter of the books are thrillers, so we expect $\tfrac14 \cdot 12 = 3$.

---

:: id=hypergeometric-mean-variance-10 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(25, 10, 6)$, fill in the working for $\text{Var}[X]$ in the order $n$, $K$, $N-K$, $N-n$ on top.

**Template:** $\text{Var}[X] = \dfrac{\blank{6}\cdot\blank{10}\cdot\blank{15}\cdot\blank{19}}{\blank{625}\cdot\blank{24}}$

**Solution:**
**Step:** For $X \sim \text{Hypergeometric}(N, K, n)$ the variance is
$$\text{Var}[X] = \frac{nK(N-K)(N-n)}{N^2(N-1)}.$$
**Step:** Here $N = 25$, $K = 10$ and $n = 6$. So the factors on top are $n = 6$, $K = 10$, $N - K = 15$ and $N - n = 19$.
**Step:** The bottom is $N^2 = 625$ times $N - 1 = 24$. The value is $\dfrac{6 \cdot 10 \cdot 15 \cdot 19}{625 \cdot 24} = \dfrac{17100}{15000} = 1.14$.

---

:: id=hypergeometric-mean-variance-11 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(15, 6, 4)$, find $\text{Var}[X]$. Round to $4$ decimal places.

**Answer:** 0.7543
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the hypergeometric variance
$$\text{Var}[X] = \frac{nK(N-K)(N-n)}{N^2(N-1)}.$$
**Step:** Here $N = 15$, $K = 6$, $n = 4$, so $N - K = 9$ and $N - n = 11$.
**Step:** $\text{Var}[X] = \dfrac{4 \cdot 6 \cdot 9 \cdot 11}{15^2 \cdot 14} = \dfrac{2376}{3150} \approx 0.7543$.

---

:: id=hypergeometric-mean-variance-12 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(24, 10, 6)$, find the standard deviation of $X$. Round to $4$ decimal places.

**Answer:** 1.0683
**Tolerance:** 0.00005

**Solution:**
**Step:** The standard deviation is the square root of the variance, and the variance of a hypergeometric variable is $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** Here $N = 24$, $K = 10$, $n = 6$, so $N - K = 14$ and $N - n = 18$. Then $\text{Var}[X] = \dfrac{6 \cdot 10 \cdot 14 \cdot 18}{24^2 \cdot 23} = \dfrac{15120}{13248} \approx 1.1413$.
**Step:** $\text{SD}[X] = \sqrt{1.1413} \approx 1.0683$.

---

:: id=hypergeometric-mean-variance-13 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(12, 4, 3)$, find $\text{Var}[X]$. Give an exact fraction.

**Answer:** \frac{6}{11}

**Solution:**
**Step:** The variance formula is $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** With $N = 12$, $K = 4$, $n = 3$ we have $N - K = 8$ and $N - n = 9$, so the top is $3 \cdot 4 \cdot 8 \cdot 9 = 864$.
**Step:** The bottom is $12^2 \cdot 11 = 1584$. So $\text{Var}[X] = \dfrac{864}{1584} = \dfrac{6}{11}$.

---

:: id=hypergeometric-mean-variance-14 kp=hypergeometric-mean-variance d=2 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(10, 4, 3)$, find the standard deviation of $X$. Round to $4$ decimal places.

**Answer:** 0.7483
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\text{Var}[X]}$ with $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** Here $N = 10$, $K = 4$, $n = 3$, so $N - K = 6$ and $N - n = 7$. Then $\text{Var}[X] = \dfrac{3 \cdot 4 \cdot 6 \cdot 7}{100 \cdot 9} = \dfrac{504}{900} = 0.56$.
**Step:** $\text{SD}[X] = \sqrt{0.56} \approx 0.7483$.

---

:: id=hypergeometric-mean-variance-15 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? A club has $40$ members, $14$ of them women. A committee of $8$ is chosen at random. Find the variance of the number of women on the committee. Round to $4$ decimal places.

**Answer:** 1.4933
**Tolerance:** 0.00005

**Solution:**
**Step:** A committee is a sample without replacement, so the number of women $X$ is hypergeometric. Recall
$$\text{Var}[X] = \frac{nK(N-K)(N-n)}{N^2(N-1)}.$$
**Step:** Women are the successes: $N = 40$, $K = 14$, $n = 8$. So $N - K = 26$ and $N - n = 32$.
**Step:** $\text{Var}[X] = \dfrac{8 \cdot 14 \cdot 26 \cdot 32}{40^2 \cdot 39} = \dfrac{93184}{62400}$.
**Step:** $\dfrac{93184}{62400} \approx 1.4933$. Check against the binomial value $np(1-p) = 8 \cdot 0.35 \cdot 0.65 = 1.82$: ours is smaller, as the correction factor $\tfrac{32}{39} < 1$ predicts.

---

:: id=hypergeometric-mean-variance-16 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? A box holds $15$ red, $10$ blue and $5$ green cubes. Nine cubes are drawn at random, one after another, with none put back. Find the variance of the number of blue cubes drawn. Round to $4$ decimal places.

**Answer:** 1.4483
**Tolerance:** 0.00005

**Solution:**
**Step:** Blue is the success and red and green are both failures, so the count is hypergeometric with $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** $N = 15 + 10 + 5 = 30$, $K = 10$, $n = 9$. Then $N - K = 20$ (the red and green cubes together) and $N - n = 21$.
**Step:** $\text{Var}[X] = \dfrac{9 \cdot 10 \cdot 20 \cdot 21}{30^2 \cdot 29} = \dfrac{37800}{26100}$.
**Step:** $\dfrac{37800}{26100} \approx 1.4483$.

---

:: id=hypergeometric-mean-variance-17 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? A lot has $45$ units and $20$ of them are defective. Twelve units are drawn at random without replacement. Find the standard deviation of the number of defective units drawn. Round to $4$ decimal places.

**Answer:** 1.4907
**Tolerance:** 0.00005

**Solution:**
**Step:** The standard deviation is $\sqrt{\text{Var}[X]}$, and for a hypergeometric variable $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** Here $N = 45$, $K = 20$, $n = 12$, so $N - K = 25$ and $N - n = 33$.
**Step:** $\text{Var}[X] = \dfrac{12 \cdot 20 \cdot 25 \cdot 33}{45^2 \cdot 44} = \dfrac{198000}{89100} = \dfrac{20}{9} \approx 2.2222$.
**Step:** $\text{SD}[X] = \sqrt{2.2222} \approx 1.4907$.

---

:: id=hypergeometric-mean-variance-18 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? A pool has $36$ parts and $15$ of them are faulty. Nine parts are picked at random without replacement. Find the standard deviation of the number of faulty parts picked. Round to $4$ decimal places.

**Answer:** 1.2990
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{SD}[X] = \sqrt{\text{Var}[X]}$ with $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** $N = 36$, $K = 15$, $n = 9$, so $N - K = 21$ and $N - n = 27$.
**Step:** $\text{Var}[X] = \dfrac{9 \cdot 15 \cdot 21 \cdot 27}{36^2 \cdot 35} = \dfrac{76545}{45360} = 1.6875$.
**Step:** $\text{SD}[X] = \sqrt{1.6875} \approx 1.2990$.

---

:: id=hypergeometric-mean-variance-19 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(18, 9, 6)$, find $\text{Var}[X]$. Give an exact fraction.

**Answer:** \frac{18}{17}

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = \dfrac{K}{N}$. This is the same as $\dfrac{nK(N-K)(N-n)}{N^2(N-1)}$.
**Step:** Here $p = \dfrac{9}{18} = \dfrac12$, so $np(1-p) = 6 \cdot \dfrac12 \cdot \dfrac12 = \dfrac32$.
**Step:** The correction factor is $\dfrac{N-n}{N-1} = \dfrac{12}{17}$.
**Step:** $\text{Var}[X] = \dfrac32 \cdot \dfrac{12}{17} = \dfrac{18}{17}$.

---

:: id=hypergeometric-mean-variance-20 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(100, 30, 10)$, find $\text{Var}[X]$. Round to $4$ decimal places.

**Answer:** 1.9091
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = K/N$.
**Step:** $p = \dfrac{30}{100} = 0.3$, so $np(1-p) = 10 \cdot 0.3 \cdot 0.7 = 2.1$.
**Step:** The correction factor is $\dfrac{100 - 10}{100 - 1} = \dfrac{90}{99} = \dfrac{10}{11}$, close to $1$ because the sample is a small part of the population.
**Step:** $\text{Var}[X] = 2.1 \cdot \dfrac{10}{11} = \dfrac{21}{11} \approx 1.9091$.

---

:: id=hypergeometric-mean-variance-21 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec3
? A sample of $n = 12$ is drawn without replacement from a population of $N = 60$. Find the finite population correction factor $\dfrac{N-n}{N-1}$. Give an exact fraction.

**Answer:** \frac{48}{59}

**Solution:**
**Step:** The hypergeometric variance is the binomial variance $np(1-p)$ times the finite population correction factor $\dfrac{N-n}{N-1}$.
**Step:** With $N = 60$ and $n = 12$, the numerator is $N - n = 48$ and the denominator is $N - 1 = 59$.
**Step:** So the factor is $\dfrac{48}{59}$, and it is already in lowest terms, since $59$ is prime and does not divide $48$.
**Step:** Interpret it: $\dfrac{48}{59} \approx 0.81$, so drawing without replacement removes about a fifth of the binomial variance.

---

:: id=hypergeometric-mean-variance-22 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec3
? A lot has $N = 50$ units, $20$ of them defective, and $10$ are drawn without replacement, giving a hypergeometric count with variance $V_H$. If the draws were made with replacement, the count would be binomial $B(10, 0.4)$ with variance $V_B$. Find $\dfrac{V_H}{V_B}$. Give an exact fraction.

**Answer:** \frac{40}{49}

**Solution:**
**Step:** The two variances are $V_B = np(1-p)$ and $V_H = np(1-p)\cdot\dfrac{N-n}{N-1}$, with $p = \dfrac{K}{N} = 0.4$ in both.
**Step:** Dividing, the $np(1-p)$ cancels and only the correction factor is left: $\dfrac{V_H}{V_B} = \dfrac{N-n}{N-1}$.
**Step:** With $N = 50$ and $n = 10$ the ratio is $\dfrac{50 - 10}{50 - 1} = \dfrac{40}{49}$.
**Step:** Check with numbers: $V_B = 10 \cdot 0.4 \cdot 0.6 = 2.4$ and $V_H = 2.4 \cdot \dfrac{40}{49} \approx 1.959$, and $1.959 / 2.4 \approx 0.816 = \dfrac{40}{49}$.

---

:: id=hypergeometric-mean-variance-23 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec3
? Let $X \sim \text{Hypergeometric}(N, K, n)$ with $n > 1$, and let $p = K/N$. Which statements are true?

I. $\text{Var}[X]$ is smaller than $np(1-p)$.

II. $E[X]$ is smaller than $np$.

III. The correction factor $\dfrac{N-n}{N-1}$ is less than $1$.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall $E[X] = np$ and $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$.
**Step:** Statement I: the variance is $np(1-p)$ times the correction factor. If the factor is below $1$, the variance is smaller. This is true.
**Step:** Statement II: $E[X] = \dfrac{nK}{N} = np$ exactly, the same as the binomial mean. It is not smaller. False.
**Step:** Statement III: $\dfrac{N-n}{N-1} < 1$ exactly when $N - n < N - 1$, that is when $n > 1$. True.
**Step:** Statements I and III are true, so the answer is option 4.

---

:: id=hypergeometric-mean-variance-24 kp=hypergeometric-mean-variance d=3 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(20, 8, 5)$, so that $p = \dfrac{8}{20}$, fill in the working for $\text{Var}[X]$ in the form $np(1-p)\cdot\dfrac{N-n}{N-1}$.

**Template:** $\text{Var}[X] = \blank{5}\cdot\blank{0.4}\cdot\blank{0.6}\cdot\dfrac{\blank{15}}{\blank{19}}$

**Solution:**
**Step:** The variance of a hypergeometric variable is
$$\text{Var}[X] = np(1-p)\cdot\frac{N-n}{N-1}, \qquad p = \frac{K}{N}.$$
**Step:** The sample size is $n = 5$ and the success fraction is $p = \dfrac{8}{20} = 0.4$, so $1 - p = 0.6$.
**Step:** The correction factor has numerator $N - n = 20 - 5 = 15$ and denominator $N - 1 = 19$. 
**Step:** Multiplying out gives $5 \cdot 0.4 \cdot 0.6 \cdot \dfrac{15}{19} = 1.2 \cdot \dfrac{15}{19} \approx 0.9474$, a bit below the binomial value $1.2$.

---

:: id=hypergeometric-mean-variance-25 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec2
? A lot has $30$ units and $12$ are defective. A single unit is drawn ($n = 1$). Let $X$ be the number of defective units drawn, so $X \sim \text{Hypergeometric}(30, 12, 1)$. Find $\text{Var}[X]$.

**Answer:** 0.24

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = \dfrac{K}{N}$.
**Step:** Here $p = \dfrac{12}{30} = 0.4$ and $n = 1$. The correction factor is $\dfrac{30 - 1}{30 - 1} = 1$: with one draw there is no "without replacement" effect.
**Step:** $\text{Var}[X] = 1 \cdot 0.4 \cdot 0.6 \cdot 1 = 0.24$.
**Step:** Check: with one draw, $X$ is $1$ with probability $0.4$ and $0$ otherwise (a Bernoulli variable), and the Bernoulli variance is $p(1-p) = 0.24$.

---

:: id=hypergeometric-mean-variance-26 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec2
? A box has $15$ parts and $6$ are faulty. All $15$ parts are drawn, so $X \sim \text{Hypergeometric}(15, 6, 15)$. Find $\text{Var}[X]$.

**Answer:** 0

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = \dfrac{K}{N}$.
**Step:** Here $n = N = 15$, so the correction factor has numerator $N - n = 0$. Whatever the other factors are, the product is $0$.
**Step:** So $\text{Var}[X] = 0 \cdot (\text{anything}) = 0$.
**Step:** This makes sense: taking the whole box always finds exactly the $6$ faulty parts, so $X = 6$ every time and does not vary.

---

:: id=hypergeometric-mean-variance-27 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec3
? A lot has $24$ parts and $9$ of them are defective. Six parts are drawn. By how much is the variance of the number of defective parts larger when the draws are made with replacement than when they are made without replacement? Round to $4$ decimal places.

**Answer:** 0.3057
**Tolerance:** 0.00005

**Solution:**
**Step:** With replacement the count is binomial, $V_B = np(1-p)$. Without replacement it is hypergeometric, $V_H = np(1-p)\cdot\dfrac{N-n}{N-1}$. Both use $p = \dfrac{K}{N}$.
**Step:** Here $p = \dfrac{9}{24} = 0.375$ and $n = 6$, so $V_B = 6 \cdot 0.375 \cdot 0.625 = 1.40625$.
**Step:** The correction factor is $\dfrac{24 - 6}{24 - 1} = \dfrac{18}{23}$, so $V_H = 1.40625 \cdot \dfrac{18}{23} \approx 1.1005$.
**Step:** The difference is $V_B - V_H = 1.40625 - 1.1005 \approx 0.3057$. Equivalently, $V_B\left(1 - \dfrac{18}{23}\right) = 1.40625 \cdot \dfrac{5}{23}$.

---

:: id=hypergeometric-mean-variance-28 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec3
? Let $X \sim \text{Hypergeometric}(N, K, n)$ and $p = K/N$. Which statements are true?

I. If $n = 1$, then $\text{Var}[X] = p(1-p)$.

II. If $n = N$, then $\text{Var}[X] = 0$.

III. If the sample is exactly $10\%$ of the population ($n = 0.1N$), then $\text{Var}[X]$ is exactly $90\%$ of $np(1-p)$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$.
**Step:** Statement I: for $n = 1$ the factor is $\dfrac{N-1}{N-1} = 1$ and $np(1-p) = p(1-p)$. True.
**Step:** Statement II: for $n = N$ the factor has numerator $N - N = 0$, so the variance is $0$. True.
**Step:** Statement III: with $n = 0.1N$ the factor is $\dfrac{0.9N}{N-1}$, which is slightly more than $0.9$ (for example, with $N = 100$ it is $\dfrac{90}{99} \approx 0.909$). It is close to $90\%$ but not exact. False.
**Step:** Only I and II are true, option 3.

---

:: id=hypergeometric-mean-variance-29 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec1
? A lot has $20$ units and $8$ are defective. Five units are drawn without replacement. Find the expected number of **good** units in the sample.

**Answer:** 3

**Solution:**
**Step:** The number of good units is itself hypergeometric, with the good units as the successes. Recall $E[X] = \dfrac{nK}{N}$ for $\text{Hypergeometric}(N, K, n)$.
**Step:** The lot has $K = 20 - 8 = 12$ good units, so the count of good units in the sample has $N = 20$, $K = 12$ and $n = 5$.
**Step:** $E = \dfrac{5 \cdot 12}{20} = 3$.
**Step:** Check by another route: the sample has $5$ units, of which we expect $5 \cdot \dfrac{8}{20} = 2$ defective, leaving $5 - 2 = 3$ good.

---

:: id=hypergeometric-mean-variance-30 kp=hypergeometric-mean-variance d=4 section=hypergeometric-mean-variance-sec2
? A warehouse holds $500$ units and $200$ of them are defective. Ten units are drawn without replacement. Find the standard deviation of the number of defective units drawn. Round to $4$ decimal places.

**Answer:** 1.5352
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$ with $p = \dfrac{K}{N}$, and $\text{SD}[X] = \sqrt{\text{Var}[X]}$.
**Step:** $p = \dfrac{200}{500} = 0.4$, so $np(1-p) = 10 \cdot 0.4 \cdot 0.6 = 2.4$.
**Step:** The correction factor is $\dfrac{500 - 10}{500 - 1} = \dfrac{490}{499} \approx 0.9820$, very close to $1$ because the sample is tiny next to the population. So $\text{Var}[X] = 2.4 \cdot \dfrac{490}{499} \approx 2.3567$.
**Step:** $\text{SD}[X] = \sqrt{2.3567} \approx 1.5352$. The binomial value $\sqrt{2.4} \approx 1.5492$ is close, as expected for a large population.

---

:: id=hypergeometric-mean-variance-31 kp=hypergeometric-mean-variance d=5 section=hypergeometric-mean-variance-sec2
? Given $X \sim \text{Hypergeometric}(20, 8, 5)$, find $E[X^2]$. Round to $4$ decimal places.

**Answer:** 4.9474
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the link between the variance and the second moment: $\text{Var}[X] = E[X^2] - (E[X])^2$, so $E[X^2] = \text{Var}[X] + (E[X])^2$.
**Step:** The mean of a hypergeometric variable is $E[X] = \dfrac{nK}{N} = \dfrac{5 \cdot 8}{20} = 2$.
**Step:** The variance is $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)} = \dfrac{5 \cdot 8 \cdot 12 \cdot 15}{400 \cdot 19} = \dfrac{7200}{7600} = \dfrac{18}{19}$.
**Step:** $E[X^2] = \dfrac{18}{19} + 2^2 = \dfrac{18}{19} + 4 = \dfrac{94}{19} \approx 4.9474$.
**Step:** Check: $E[X^2]$ must exceed $(E[X])^2 = 4$, since the variance is positive, and $4.9474 > 4$.

---

:: id=hypergeometric-mean-variance-32 kp=hypergeometric-mean-variance d=5 section=hypergeometric-mean-variance-sec2
? A lot has $20$ units and $8$ are defective. Five units are drawn without replacement, and $X$ is the number of defective ones. Each defective unit found costs $\$3$ to fix, and there is a flat fee of $\$2$, so the total cost is $Y = 3X + 2$. Find $\text{Var}[Y]$. Round to $4$ decimal places.

**Answer:** 8.5263
**Tolerance:** 0.00005

**Solution:**
**Step:** For a linear function of a random variable, $\text{Var}[aX + b] = a^2\,\text{Var}[X]$. The constant $b$ shifts every value equally, so it does not change the spread, and the factor $a$ is squared.
**Step:** First find $\text{Var}[X]$. $X \sim \text{Hypergeometric}(20, 8, 5)$ and $\text{Var}[X] = \dfrac{nK(N-K)(N-n)}{N^2(N-1)} = \dfrac{5 \cdot 8 \cdot 12 \cdot 15}{400 \cdot 19} = \dfrac{18}{19}$.
**Step:** With $a = 3$ and $b = 2$: $\text{Var}[Y] = 3^2 \cdot \dfrac{18}{19} = \dfrac{162}{19}$.
**Step:** Evaluate: $\dfrac{162}{19} \approx 8.5263$.
**Step:** Check: the $\$2$ fee plays no part in the answer, and the spread of the cost is $3$ times the spread of $X$, since $\sqrt{8.5263} \approx 2.92 = 3 \cdot 0.973$.

---

:: id=hypergeometric-mean-variance-33 kp=hypergeometric-mean-variance d=5 section=hypergeometric-mean-variance-sec2
? Eight units are drawn without replacement from a lot of $40$ units, of which some are defective. The expected number of defective units drawn is $2.4$. Find the variance of the number of defective units drawn. Round to $4$ decimal places.

**Answer:** 1.3785
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $E[X] = np$ and $\text{Var}[X] = np(1-p)\cdot\dfrac{N-n}{N-1}$, where $p = \dfrac{K}{N}$ is the fraction of defective units in the lot, which we are not given.
**Step:** Find $p$ from the mean. With $n = 8$ and $E[X] = 2.4$ we get $8p = 2.4$, so $p = 0.3$.
**Step:** Now the variance: $np(1-p) = 8 \cdot 0.3 \cdot 0.7 = 1.68$ and the correction factor is $\dfrac{40 - 8}{40 - 1} = \dfrac{32}{39}$.
**Step:** Multiply: $\text{Var}[X] = 1.68 \cdot \dfrac{32}{39} \approx 1.3785$.
**Step:** Check: the lot has $K = pN = 12$ defective units, and the formula $\dfrac{nK(N-K)(N-n)}{N^2(N-1)} = \dfrac{8 \cdot 12 \cdot 28 \cdot 32}{1600 \cdot 39}$ gives the same value.
