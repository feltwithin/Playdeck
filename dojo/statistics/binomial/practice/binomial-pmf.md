:: id=binomial-pmf-20 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim B(5, 0.5)$. Find $P(X = 1)$. Give an exact fraction.

**Answer:** \frac{5}{32}

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x},$$
where $n$ is the number of trials, $p$ the success probability and $\binom{n}{x}$ counts the ways to choose which $x$ trials succeed.
**Step:** Here $n = 5$, $p = 0.5$ and $x = 1$, so $P(X = 1) = \dbinom{5}{1}\, 0.5^{1}\, 0.5^{4}$.
**Step:** $\dbinom{5}{1} = 5$ and $0.5^1 \cdot 0.5^4 = 0.5^5 = \dfrac{1}{32}$, so $P(X = 1) = \dfrac{5}{32}$.

---

:: id=binomial-pmf-21 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim B(5, 0.4)$. Find $P(X = 2)$.

**Answer:** 0.3456

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** Here $n = 5$, $p = 0.4$, $1 - p = 0.6$ and $x = 2$, so $P(X = 2) = \dbinom{5}{2}\, 0.4^{2}\, 0.6^{3}$.
**Step:** $\dbinom{5}{2} = 10$, $0.4^2 = 0.16$ and $0.6^3 = 0.216$.
**Step:** $P(X = 2) = 10 \times 0.16 \times 0.216 = 0.3456$.

---

:: id=binomial-pmf-22 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim B(6, 0.3)$. Find $P(X = 0)$, to $4$ decimal places.

**Answer:** 0.1176
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 6$, $p = 0.3$ and $x = 0$ this is $\dbinom{6}{0}\, 0.3^{0}\, 0.7^{6}$.
**Step:** $\dbinom{6}{0} = 1$ and $0.3^0 = 1$, so the formula reduces to "all six trials fail": $0.7^{6} = 0.117649 \approx 0.1176$.

---

:: id=binomial-pmf-27 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? Let $X \sim B(10, 0.35)$. Find $P(X = 4)$, to $4$ decimal places.

**Answer:** 0.2377
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x} p^x (1-p)^{n-x}$.
**Step:** Read off $n = 10$, $p = 0.35$, $1 - p = 0.65$ and $x = 4$. The exponents on $p$ and $1 - p$ must add to $n$: $4 + 6 = 10$.
**Step:** $P(X = 4) = \dbinom{10}{4}\, 0.35^{4}\, 0.65^{6}$, with $\dbinom{10}{4} = 210$, $0.35^4 \approx 0.0150063$ and $0.65^6 \approx 0.0754189$.
**Step:** $210 \times 0.0150063 \times 0.0754189 \approx 0.2377$.
**Step:** Check: the mean is $np = 3.5$, close to $4$, so a probability near $0.24$ is believable.

---

:: id=binomial-pmf-35 kp=binomial-pmf d=2 section=binomial-pmf-sec1
? Let $X \sim B(6, 0.3)$. Fill in the working for $P(X = 2)$.

**Template:** $P(X = 2) = \dbinom{\blank{6}}{\blank{2}}\,(\blank{0.3})^{\blank{2}}\,(\blank{0.7})^{\blank{4}}$

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** The top of the binomial coefficient is the number of trials, $n = 6$, and the bottom is the number of successes we want, $x = 2$.
**Step:** The success probability is $p = 0.3$, raised to the number of successes, $2$.
**Step:** The failure probability is $1 - p = 0.7$, raised to the number of failures, $n - x = 6 - 2 = 4$. The two exponents $2$ and $4$ add to $6$.

---

:: id=binomial-pmf-36 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? A fair die is rolled $7$ times and a success is a $5$ or a $6$. Let $X$ be the number of successes. Fill in the working for $P(X = 3)$.

**Template:** $P(X = 3) = \dbinom{\blank{7}}{\blank{3}}\left(\blank{\frac{1}{3}}\right)^{\blank{3}}\left(\blank{\frac{2}{3}}\right)^{\blank{4}}$

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$P(X = x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** There are $7$ rolls, so $n = 7$, and we want $x = 3$ successes. These go in the binomial coefficient $\dbinom{7}{3}$.
**Step:** A success is a $5$ or a $6$, so $p = \dfrac26 = \dfrac13$, and the success factor is $\left(\tfrac13\right)^3$.
**Step:** The failure probability is $1 - \dfrac13 = \dfrac23$, and there are $7 - 3 = 4$ failures, so the failure factor is $\left(\tfrac23\right)^4$.

---

:: id=binomial-pmf-37 kp=binomial-pmf d=2 section=binomial-pmf-sec1
? The PMF of $X \sim B(3, 0.5)$ is plotted below. The points at $x = 0$ and $x = 3$ are drawn. Add the points for $x = 1$ and $x = 2$.

**Plot:** x 0 to 4 step 1 "x"; y 0 to 0.5 step 0.125 "f(x)"; given (0,0.125) (3,0.125)
**Answer:** (1,0.375) (2,0.375)

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 3$ and $p = 0.5$ every term has the factor $0.5^3 = \dfrac18 = 0.125$, so $f(x) = \dbinom{3}{x} \times 0.125$. The drawn points agree: $f(0) = f(3) = 1 \times 0.125$.
**Step:** For $x = 1$ and $x = 2$ the coefficient is $\dbinom{3}{1} = \dbinom{3}{2} = 3$, so $f(1) = f(2) = 3 \times 0.125 = 0.375$.
**Step:** Place the two points at height $0.375$. The check is that the four heights add to $0.125 + 0.375 + 0.375 + 0.125 = 1$.

---

:: id=binomial-pmf-38 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? The PMF of $X \sim B(4, 0.5)$ is plotted below. The points at $x = 0$, $x = 2$ and $x = 4$ are drawn. Add the points for $x = 1$ and $x = 3$.

**Plot:** x 0 to 5 step 1 "x"; y 0 to 0.5 step 0.0625 "f(x)"; given (0,0.0625) (2,0.375) (4,0.0625)
**Answer:** (1,0.25) (3,0.25)

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$,
$$f(x) = \binom{n}{x}\, p^{x}\, (1-p)^{n-x}.$$
**Step:** With $n = 4$ and $p = 0.5$ every term has the factor $0.5^4 = \dfrac{1}{16} = 0.0625$, so $f(x) = \dbinom{4}{x} \times 0.0625$. The drawn points agree: $f(0) = 1 \times 0.0625$ and $f(2) = 6 \times 0.0625 = 0.375$.
**Step:** For $x = 1$ and $x = 3$ the coefficient is $\dbinom{4}{1} = \dbinom{4}{3} = 4$, so $f(1) = f(3) = 4 \times 0.0625 = 0.25$.
**Step:** Place the two points at height $0.25$. The PMF is symmetric because $p = 0.5$, and the five heights add to $0.0625 + 0.25 + 0.375 + 0.25 + 0.0625 = 1$.

---

:: id=binomial-pmf-39 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim B(4, 0.5)$. Find $P(X = 2)$. Give an exact fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 4$, $p = 0.5$ and $x = 2$, so $P(X = 2) = \dbinom{4}{2}\, 0.5^{2}\, 0.5^{2}$.
**Step:** $\dbinom{4}{2} = 6$ and $0.5^2 \cdot 0.5^2 = 0.5^4 = \dfrac{1}{16}$, so $P(X = 2) = \dfrac{6}{16} = \dfrac38$.

---

:: id=binomial-pmf-40 kp=binomial-pmf d=1 section=binomial-pmf-sec1
? Let $X \sim B(3, 0.4)$. Find $P(X = 1)$.

**Answer:** 0.432

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** With $n = 3$, $p = 0.4$, $1 - p = 0.6$ and $x = 1$, this is $\dbinom{3}{1}\, 0.4^{1}\, 0.6^{2}$.
**Step:** $\dbinom{3}{1} = 3$ (the success can be any of the three trials) and $0.6^2 = 0.36$, so $P(X = 1) = 3 \times 0.4 \times 0.36 = 0.432$.

---

:: id=binomial-pmf-41 kp=binomial-pmf d=2 section=binomial-pmf-sec1
? Let $X \sim B(5, 0.1)$. Find $P(X = 1)$, to $4$ decimal places.

**Answer:** 0.3281
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 5$, $p = 0.1$, $1 - p = 0.9$ and $x = 1$, so $P(X = 1) = \dbinom{5}{1}\, 0.1^{1}\, 0.9^{4}$.
**Step:** $\dbinom{5}{1} = 5$ and $0.9^4 = 0.6561$.
**Step:** $P(X = 1) = 5 \times 0.1 \times 0.6561 = 0.32805$, which rounds to $0.3281$.

---

:: id=binomial-pmf-42 kp=binomial-pmf d=2 section=binomial-pmf-sec1
? Let $X \sim B(6, 0.5)$. Find $P(X = 3)$. Give an exact fraction.

**Answer:** \frac{5}{16}

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** With $p = 0.5$ both factors are powers of $0.5$, so they combine: $0.5^{3} \cdot 0.5^{3} = 0.5^{6} = \dfrac{1}{64}$.
**Step:** $\dbinom{6}{3} = \dfrac{6 \cdot 5 \cdot 4}{3 \cdot 2 \cdot 1} = 20$.
**Step:** $P(X = 3) = \dfrac{20}{64} = \dfrac{5}{16}$.

---

:: id=binomial-pmf-43 kp=binomial-pmf d=2 section=binomial-pmf-sec1
? Let $X \sim B(8, 0.25)$. Find $P(X = 2)$, to $4$ decimal places.

**Answer:** 0.3115
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 8$, $p = 0.25$, $1 - p = 0.75$ and $x = 2$, so $P(X = 2) = \dbinom{8}{2}\, 0.25^{2}\, 0.75^{6}$. The exponents $2$ and $6$ add to $n = 8$.
**Step:** $\dbinom{8}{2} = \dfrac{8 \cdot 7}{2} = 28$, $0.25^2 = 0.0625$ and $0.75^6 \approx 0.177979$.
**Step:** $28 \times 0.0625 \times 0.177979 \approx 0.31146$, which rounds to $0.3115$.

---

:: id=binomial-pmf-44 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? Let $X \sim B(7, 0.45)$. Find $P(X = 4)$, to $4$ decimal places.

**Answer:** 0.2388
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Read off $n = 7$, $p = 0.45$, $1 - p = 0.55$ and $x = 4$, so there are $7 - 4 = 3$ failures: $P(X = 4) = \dbinom{7}{4}\, 0.45^{4}\, 0.55^{3}$.
**Step:** $\dbinom{7}{4} = 35$, $0.45^4 = 0.04100625$ and $0.55^3 = 0.166375$.
**Step:** $35 \times 0.04100625 \times 0.166375 \approx 0.23878$, which rounds to $0.2388$.
**Step:** Sanity check: the mean is $np = 3.15$, so $x = 4$ is near the centre and a probability around $0.24$ is reasonable.

---

:: id=binomial-pmf-45 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? Let $X \sim B(9, 0.7)$. Find $P(X = 8)$, to $4$ decimal places.

**Answer:** 0.1556
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** With $n = 9$, $p = 0.7$ and $x = 8$ there is exactly one failure: $P(X = 8) = \dbinom{9}{8}\, 0.7^{8}\, 0.3^{1}$.
**Step:** $\dbinom{9}{8} = 9$, because the single failure can be any one of the nine trials. Also $0.7^8 \approx 0.057648$.
**Step:** $9 \times 0.057648 \times 0.3 \approx 0.15565$, which rounds to $0.1556$.

---

:: id=binomial-pmf-46 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? Let $X \sim B(10, 0.5)$. Find $P(X = 7)$. Give an exact fraction in lowest terms.

**Answer:** \frac{15}{128}

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** With $p = 0.5$ the two powers combine into $0.5^{10} = \dfrac{1}{1024}$, so $P(X = 7) = \dfrac{\dbinom{10}{7}}{1024}$.
**Step:** $\dbinom{10}{7} = \dbinom{10}{3} = \dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = 120$, because choosing the $7$ successes is the same as choosing the $3$ failures.
**Step:** $P(X = 7) = \dfrac{120}{1024}$. Dividing top and bottom by $8$ gives $\dfrac{15}{128}$.

---

:: id=binomial-pmf-47 kp=binomial-pmf d=3 section=binomial-pmf-sec1
? Let $X \sim B(6, 0.85)$. Find $P(X = 5)$, to $4$ decimal places.

**Answer:** 0.3993
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 6$, $p = 0.85$, $1 - p = 0.15$ and $x = 5$: $P(X = 5) = \dbinom{6}{5}\, 0.85^{5}\, 0.15^{1}$.
**Step:** $\dbinom{6}{5} = 6$ and $0.85^5 \approx 0.443705$.
**Step:** $6 \times 0.443705 \times 0.15 \approx 0.39933$, which rounds to $0.3993$.
**Step:** Check: with $p = 0.85$ the mean is $5.1$, so $x = 5$ is the most likely count and a large probability makes sense.

---

:: id=binomial-pmf-48 kp=binomial-pmf d=4 section=binomial-pmf-sec1
? Let $X \sim B\left(12, \tfrac13\right)$. Find $P(X = 4)$, to $4$ decimal places.

**Answer:** 0.2384
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 12$, $p = \dfrac13$, $1 - p = \dfrac23$ and $x = 4$, so there are $8$ failures: $P(X = 4) = \dbinom{12}{4}\left(\dfrac13\right)^{4}\left(\dfrac23\right)^{8}$.
**Step:** $\dbinom{12}{4} = \dfrac{12 \cdot 11 \cdot 10 \cdot 9}{4 \cdot 3 \cdot 2 \cdot 1} = 495$.
**Step:** Keep the fractions together: $\left(\tfrac13\right)^4\left(\tfrac23\right)^8 = \dfrac{2^8}{3^{12}} = \dfrac{256}{531441}$.
**Step:** $P(X = 4) = \dfrac{495 \times 256}{531441} = \dfrac{126720}{531441} \approx 0.23845$, which rounds to $0.2384$. The mean is $np = 4$, so this is the peak of the distribution.

---

:: id=binomial-pmf-49 kp=binomial-pmf d=4 section=binomial-pmf-sec1
? Let $X \sim B(15, 0.2)$. Find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.2501
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 15$, $p = 0.2$, $1 - p = 0.8$ and $x = 3$, so there are $12$ failures: $P(X = 3) = \dbinom{15}{3}\, 0.2^{3}\, 0.8^{12}$.
**Step:** $\dbinom{15}{3} = \dfrac{15 \cdot 14 \cdot 13}{6} = 455$ and $0.2^3 = 0.008$.
**Step:** $0.8^{12} \approx 0.068719$. Keep several digits here, because rounding it early would change the fourth decimal place.
**Step:** $455 \times 0.008 \times 0.068719 \approx 0.25014$, which rounds to $0.2501$.

---

:: id=binomial-pmf-50 kp=binomial-pmf d=4 section=binomial-pmf-sec1
? Let $X \sim B(11, 0.25)$. Find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.2581
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 11$, $p = 0.25$, $1 - p = 0.75$ and $x = 3$, so there are $11 - 3 = 8$ failures: $P(X = 3) = \dbinom{11}{3}\, 0.25^{3}\, 0.75^{8}$.
**Step:** $\dbinom{11}{3} = \dfrac{11 \cdot 10 \cdot 9}{6} = 165$ and $0.25^3 = 0.015625$.
**Step:** $0.75^8 \approx 0.100113$.
**Step:** $165 \times 0.015625 \times 0.100113 \approx 0.25810$, which rounds to $0.2581$.

---

:: id=binomial-pmf-51 kp=binomial-pmf d=5 section=binomial-pmf-sec1
? Let $X \sim B(18, 0.12)$. Find $P(X = 2)$, to $4$ decimal places.

**Answer:** 0.2850
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the binomial PMF. For $X \sim B(n, p)$, $P(X = x) = \dbinom{n}{x}\, p^{x}\, (1-p)^{n-x}$.
**Step:** Here $n = 18$, $p = 0.12$, $1 - p = 0.88$ and $x = 2$, so there are $16$ failures: $P(X = 2) = \dbinom{18}{2}\, 0.12^{2}\, 0.88^{16}$.
**Step:** $\dbinom{18}{2} = \dfrac{18 \cdot 17}{2} = 153$ and $0.12^2 = 0.0144$.
**Step:** The large power needs care: $0.88^{16} \approx 0.129337$. A rounded value such as $0.13$ would move the answer in the third decimal place.
**Step:** $153 \times 0.0144 \times 0.129337 \approx 0.28496$, which rounds to $0.2850$.
**Step:** Sanity check: the mean is $np = 2.16$, so $x = 2$ is the most likely count, and a probability near $0.28$ fits.
