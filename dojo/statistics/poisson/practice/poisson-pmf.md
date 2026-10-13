:: id=poisson-pmf-01 kp=poisson-pmf d=1 section=poisson-pmf-sec1
? Given $X \sim \text{Po}(4)$, fill in the working for $P(X = 2)$.

**Template:** $P(X = 2) = \dfrac{\blank{4}^{\blank{2}}\, e^{-\blank{4}}}{\blank{2}!}$

**Solution:**
**Step:** For $X \sim \text{Po}(\lambda)$ the probability of exactly $x$ events is
$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!},$$
where $\lambda$ is the average count per interval and $x$ is the count we ask about.
**Step:** The notation $\text{Po}(4)$ gives $\lambda = 4$, and the question asks for $x = 2$.
**Step:** So the base and the exponent of $e$ both use $\lambda = 4$, the power of $\lambda$ is $x = 2$, and the factorial in the denominator is $x! = 2!$.

---

:: id=poisson-pmf-02 kp=poisson-pmf d=1 section=poisson-pmf-sec1
? Given $X \sim \text{Po}(5)$, find $P(X = 2)$, to $4$ decimal places.

**Answer:** 0.0842
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the Poisson PMF: for $X \sim \text{Po}(\lambda)$,
$$P(X = x) = \frac{\lambda^x e^{-\lambda}}{x!}.$$
**Step:** Here $\lambda = 5$ and $x = 2$, so $P(X = 2) = \dfrac{5^2 e^{-5}}{2!} = \dfrac{25}{2}\, e^{-5} = 12.5\, e^{-5}$.
**Step:** With $e^{-5} \approx 0.0067379$ we get $12.5 \times 0.0067379 \approx 0.0842$.

---

:: id=poisson-pmf-03 kp=poisson-pmf d=1 section=poisson-pmf-sec1
? Given $X \sim \text{Po}(1)$, find $P(X = 3)$, to $4$ decimal places.

**Answer:** 0.0613
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $X \sim \text{Po}(\lambda)$ has $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, where $\lambda$ is the average count per interval.
**Step:** With $\lambda = 1$ the power $1^3$ is just $1$, so $P(X = 3) = \dfrac{e^{-1}}{3!} = \dfrac{e^{-1}}{6}$.
**Step:** $e^{-1} \approx 0.36788$, so $P(X = 3) \approx \dfrac{0.36788}{6} \approx 0.0613$.

---

:: id=poisson-pmf-04 kp=poisson-pmf d=1 section=poisson-pmf-sec1
? Given $X \sim \text{Po}(8)$, find $P(X = 8)$, to $4$ decimal places.

**Answer:** 0.1396
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ for $X \sim \text{Po}(\lambda)$.
**Step:** Here $\lambda = 8$ and $x = 8$, so the power and the factorial share the same number: $P(X = 8) = \dfrac{8^8 e^{-8}}{8!}$.
**Step:** $8^8 = 16777216$ and $8! = 40320$, so $\dfrac{8^8}{8!} \approx 416.10$. With $e^{-8} \approx 0.00033546$ we get $416.10 \times 0.00033546 \approx 0.1396$.
**Step:** Sanity check: the most likely counts of a Poisson variable are near its mean $\lambda = 8$, so a value around $0.14$ at $x = 8$ is reasonable.

---

:: id=poisson-pmf-14 kp=poisson-pmf d=2 section=poisson-pmf-sec4
? Given $X \sim \text{Po}(5)$, find $P(X < 3)$, to $4$ decimal places.

**Answer:** 0.1247
**Tolerance:** 0.00005

**Solution:**
**Step:** For $X \sim \text{Po}(\lambda)$, $P(X = x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, and the probabilities of separate values add.
**Step:** The inequality $X < 3$ is strict and $X$ cannot be negative, so $X \in \{0, 1, 2\}$.
**Step:** With $\lambda = 5$: $f(0) = e^{-5} \approx 0.00674$, $f(1) = 5e^{-5} \approx 0.03369$ and $f(2) = \dfrac{25}{2}e^{-5} \approx 0.08422$.
**Step:** Add: $P(X < 3) \approx 0.00674 + 0.03369 + 0.08422 = 0.12465 \approx 0.1247$.

---

:: id=poisson-pmf-15 kp=poisson-pmf d=1 section=poisson-pmf-sec4
? Given $X \sim \text{Po}(4)$, find $P(X \le 1)$, to $4$ decimal places.

**Answer:** 0.0916
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a probability over several values is the sum of the PMF over them, with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$.
**Step:** $X \le 1$ includes $1$, and $X$ starts at $0$, so $X \in \{0, 1\}$.
**Step:** With $\lambda = 4$: $f(0) = e^{-4} \approx 0.01832$ and $f(1) = 4e^{-4} \approx 0.07326$.
**Step:** $P(X \le 1) \approx 0.01832 + 0.07326 = 0.09158 \approx 0.0916$.

---

:: id=poisson-pmf-16 kp=poisson-pmf d=3 section=poisson-pmf-sec6
? Given $X \sim \text{Po}(4.5)$, find $P(2 < X < 5)$, to $4$ decimal places.

**Answer:** 0.3585
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that $P(X \in S) = \sum_{x \in S} f(x)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$, and that $X$ takes whole values only.
**Step:** Both ends are strict, so $2$ and $5$ are excluded and $X \in \{3, 4\}$.
**Step:** With $\lambda = 4.5$ and $e^{-4.5} \approx 0.011109$: $f(3) = \dfrac{4.5^3}{6}e^{-4.5} \approx 0.16872$ and $f(4) = \dfrac{4.5^4}{24}e^{-4.5} \approx 0.18981$.
**Step:** $P(2 < X < 5) \approx 0.16872 + 0.18981 = 0.35853 \approx 0.3585$.
**Step:** Check: the mean is $4.5$, so the values $3$ and $4$ sit near the centre and a probability around a third is sensible.

---

:: id=poisson-pmf-17 kp=poisson-pmf d=3 section=poisson-pmf-sec6
? Given $X \sim \text{Po}(3)$, find $P(3 \le X < 6)$, to $4$ decimal places.

**Answer:** 0.4929
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X \in S) = \sum_{x \in S} f(x)$ with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. The lower end $3$ is included and the upper end $6$ is not.
**Step:** Listing the whole numbers from $3$ up to but not including $6$ gives $X \in \{3, 4, 5\}$.
**Step:** With $\lambda = 3$ and $e^{-3} \approx 0.049787$: $f(3) = 4.5\,e^{-3} \approx 0.22404$, $f(4) = \dfrac{81}{24}e^{-3} \approx 0.16803$ and $f(5) = \dfrac{243}{120}e^{-3} \approx 0.10082$.
**Step:** The sum is $0.22404 + 0.16803 + 0.10082 = 0.49289 \approx 0.4929$.
**Step:** Watch the ends: including $6$ or leaving out $3$ would change the set and so the answer.

---

:: id=poisson-pmf-18 kp=poisson-pmf d=2 section=poisson-pmf-sec4
? Given $X \sim \text{Po}(6)$, find $P(1 \le X \le 3)$, to $4$ decimal places.

**Answer:** 0.1487
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of the PMF values $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ over the whole numbers in the range.
**Step:** Both ends are included, so $X \in \{1, 2, 3\}$. The value $0$ is not in the range.
**Step:** With $\lambda = 6$ and $e^{-6} \approx 0.0024788$: $f(1) = 6e^{-6} \approx 0.01487$, $f(2) = 18e^{-6} \approx 0.04462$ and $f(3) = 36e^{-6} \approx 0.08924$.
**Step:** The sum is $0.01487 + 0.04462 + 0.08924 = 0.14873 \approx 0.1487$.

---

:: id=poisson-pmf-21 kp=poisson-pmf d=4 section=poisson-pmf-sec6
? Given $X \sim \text{Po}(7)$, find $P(4 < X \le 8)$, to $4$ decimal places.

**Answer:** 0.5561
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that a range probability is the sum of $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ over the whole numbers in the range, and that a strict end leaves out its value.
**Step:** The lower end is strict and the upper end is included, so $X \in \{5, 6, 7, 8\}$.
**Step:** With $\lambda = 7$ and $e^{-7} \approx 0.00091188$: $f(5) = \dfrac{16807}{120}e^{-7} \approx 0.12772$ and $f(6) = \dfrac{117649}{720}e^{-7} \approx 0.14900$.
**Step:** Likewise $f(7) = \dfrac{823543}{5040}e^{-7} \approx 0.14900$ and $f(8) = \dfrac{5764801}{40320}e^{-7} \approx 0.13038$.
**Step:** The sum is $0.12772 + 0.14900 + 0.14900 + 0.13038 = 0.55610 \approx 0.5561$. The values cluster around the mean $7$, so more than half of the probability lying in this window is reasonable.

---

:: id=poisson-pmf-22 kp=poisson-pmf d=2 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(2.5)$, find $P(X \ge 2)$, to $4$ decimal places.

**Answer:** 0.7127
**Tolerance:** 0.00005

**Solution:**
**Step:** "At least $2$" has no upper end, so avoid an infinite sum and use the complement. The values $0, 1, 2, \dots$ cover every outcome, so
$$P(X \ge 2) = 1 - P(X \le 1) = 1 - [f(0) + f(1)].$$
**Step:** With $\lambda = 2.5$ and $e^{-2.5} \approx 0.082085$: $f(0) \approx 0.08208$ and $f(1) = 2.5e^{-2.5} \approx 0.20521$.
**Step:** So $P(X \le 1) \approx 0.28729$.
**Step:** $P(X \ge 2) \approx 1 - 0.28729 = 0.71271 \approx 0.7127$.

---

:: id=poisson-pmf-23 kp=poisson-pmf d=3 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(3)$, find $P(X > 3)$, to $4$ decimal places.

**Answer:** 0.3528
**Tolerance:** 0.00005

**Solution:**
**Step:** The event $X > 3$ has no upper end, so use the complement of $X \le 3$:
$$P(X > 3) = 1 - [f(0) + f(1) + f(2) + f(3)].$$
**Step:** Be careful with the strict inequality: the complement of "greater than $3$" is "at most $3$", so $3$ goes into the sum we subtract.
**Step:** With $\lambda = 3$ and $e^{-3} \approx 0.049787$: $f(0) \approx 0.04979$, $f(1) \approx 0.14936$, $f(2) \approx 0.22404$ and $f(3) \approx 0.22404$. They add to $0.64723$.
**Step:** $P(X > 3) \approx 1 - 0.64723 = 0.35277 \approx 0.3528$.

---

:: id=poisson-pmf-24 kp=poisson-pmf d=3 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(1.5)$, find $P(X \ge 4)$, to $4$ decimal places.

**Answer:** 0.0656
**Tolerance:** 0.00005

**Solution:**
**Step:** For an upper tail use the complement. Since $X \ge 4$ is the opposite of $X \le 3$,
$$P(X \ge 4) = 1 - [f(0) + f(1) + f(2) + f(3)].$$
**Step:** With $\lambda = 1.5$ and $e^{-1.5} \approx 0.22313$: $f(0) \approx 0.22313$, $f(1) = 1.5e^{-1.5} \approx 0.33470$, $f(2) = 1.125e^{-1.5} \approx 0.25102$ and $f(3) = 0.5625e^{-1.5} \approx 0.12551$.
**Step:** Add the four values to get the probability of the complement: $P(X \le 3) \approx 0.93436$.
**Step:** $P(X \ge 4) \approx 1 - 0.93436 = 0.06564 \approx 0.0656$. A small value is right: the mean is only $1.5$, so four or more is rare.

---

:: id=poisson-pmf-27 kp=poisson-pmf d=4 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(6)$, find $P(X > 7)$, to $4$ decimal places.

**Answer:** 0.256
**Tolerance:** 0.00005

**Solution:**
**Step:** $X > 7$ is open ended, so use the complement: $P(X > 7) = 1 - P(X \le 7)$, where $P(X \le 7)$ is the sum of $f(0), \dots, f(7)$ with $f(x) = \dfrac{6^x e^{-6}}{x!}$.
**Step:** Work with the common factor $e^{-6} \approx 0.0024788$. The values are $f(0) \approx 0.00248$, $f(1) \approx 0.01487$, $f(2) \approx 0.04462$ and $f(3) \approx 0.08924$.
**Step:** Continuing, $f(4) \approx 0.13385$, $f(5) \approx 0.16062$, $f(6) \approx 0.16062$ and $f(7) \approx 0.13768$.
**Step:** The eight values add to $P(X \le 7) \approx 0.74398$.
**Step:** $P(X > 7) \approx 1 - 0.74398 = 0.25602 \approx 0.2560$. Check: the mean is $6$, so exceeding $7$ should have a modest probability around a quarter.

---

:: id=poisson-pmf-28 kp=poisson-pmf d=4 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(4.5)$, find $P(X \ge 6)$, to $4$ decimal places.

**Answer:** 0.2971
**Tolerance:** 0.00005

**Solution:**
**Step:** The event $X \ge 6$ has no upper end, so use $P(X \ge 6) = 1 - P(X \le 5)$. That needs the six values $f(0), \dots, f(5)$ with $f(x) = \dfrac{4.5^x e^{-4.5}}{x!}$.
**Step:** With $e^{-4.5} \approx 0.011109$: $f(0) \approx 0.01111$, $f(1) \approx 0.04999$, $f(2) \approx 0.11248$.
**Step:** Likewise $f(3) \approx 0.16872$, $f(4) \approx 0.18981$ and $f(5) \approx 0.17083$.
**Step:** They add to $P(X \le 5) \approx 0.70294$.
**Step:** $P(X \ge 6) \approx 1 - 0.70294 = 0.29706 \approx 0.2971$.
**Step:** A non-integer $\lambda$ changes nothing in the method: the count is still a whole number, and "at least $6$" still means everything except $0$ to $5$.

---

:: id=poisson-pmf-34 kp=poisson-pmf d=4 section=poisson-pmf-sec6
? Given $X \sim \text{Po}(3.2)$, find $P(2 \le X \le 5)$, to $4$ decimal places.

**Answer:** 0.7234
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(X \in S) = \sum_{x \in S} f(x)$, with $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$. Both ends are included, so $X \in \{2, 3, 4, 5\}$.
**Step:** With $\lambda = 3.2$ and $e^{-3.2} \approx 0.040762$: $f(2) = \dfrac{3.2^2}{2}e^{-3.2} \approx 0.20870$ and $f(3) = \dfrac{3.2^3}{6}e^{-3.2} \approx 0.22262$.
**Step:** Likewise $f(4) = \dfrac{3.2^4}{24}e^{-3.2} \approx 0.17809$ and $f(5) = \dfrac{3.2^5}{120}e^{-3.2} \approx 0.11398$.
**Step:** The sum is $0.20870 + 0.22262 + 0.17809 + 0.11398 = 0.72339 \approx 0.7234$.
**Step:** The mean is $3.2$, and these four values surround it, so a probability near $0.72$ is believable.

---

:: id=poisson-pmf-37 kp=poisson-pmf d=3 section=poisson-pmf-sec1
? Let $X \sim \text{Po}(2)$. Which statements are true?

I. $P(X = 1) = P(X = 2)$.

II. $P(X \ge 3) = 1 - P(X \le 3)$.

III. $P(X < 1) = P(X = 0)$.

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ with $\lambda = 2$, and that the complement of "$X \ge k$" is "$X \le k - 1$".
**Step:** Statement I: $f(1) = 2e^{-2}$ and $f(2) = \dfrac{4}{2}e^{-2} = 2e^{-2}$. They are equal, so I is true.
**Step:** Statement II: the complement of $X \ge 3$ is $X \le 2$, so $P(X \ge 3) = 1 - P(X \le 2)$. The statement subtracts $P(X \le 3)$, which would also remove the value $3$ that belongs to the event. So II is false.
**Step:** Statement III: $X < 1$ means $X \in \{0\}$, so $P(X < 1) = P(X = 0)$. III is true.
**Step:** I and III are true and II is false, so the answer is "I and III only".

---

:: id=poisson-pmf-38 kp=poisson-pmf d=4 section=poisson-pmf-sec4
? Let $X \sim \text{Po}(3)$. Which statements are true?

I. $P(X = 0) = e^{-3}$.

II. $P(X \ge 1) = 1 - e^{-3}$.

III. $P(X \le 2) = e^{-3}\,(1 + 3 + 3)$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall $f(x) = \dfrac{\lambda^x e^{-\lambda}}{x!}$ with $\lambda = 3$. Every term has the factor $e^{-3}$, and the rest is $\dfrac{3^x}{x!}$.
**Step:** Statement I: $f(0) = \dfrac{3^0 e^{-3}}{0!} = e^{-3}$. True.
**Step:** Statement II: the complement of $X \ge 1$ is $X = 0$, so $P(X \ge 1) = 1 - f(0) = 1 - e^{-3}$. True.
**Step:** Statement III: $P(X \le 2) = f(0) + f(1) + f(2) = e^{-3}\left(1 + 3 + \dfrac{3^2}{2!}\right) = e^{-3}(1 + 3 + 4.5)$. The statement has $3$ in place of $4.5$, because $\frac{3^2}{2!} = 4.5$ and not $3$. False.
**Step:** I and II are true, so the answer is "I and II only".

---

:: id=poisson-pmf-39 kp=poisson-pmf d=2 section=poisson-pmf-sec6
? Given $X \sim \text{Po}(2.5)$, compute $P(1 \le X \le 3)$. Round to $4$ decimal places.

**Answer:** 0.6755
**Tolerance:** 0.00005

**Solution:**
**Step:** The values in $1 \le X \le 3$ are $1$, $2$ and $3$. They are separate outcomes, so we add their PMF values $f(x) = \dfrac{2.5^x e^{-2.5}}{x!}$.
**Step:** With $e^{-2.5} \approx 0.082085$: $f(1) = 2.5 \times 0.082085 \approx 0.205212$ and $f(2) = \dfrac{6.25}{2} \times 0.082085 \approx 0.256516$.
**Step:** $f(3) = \dfrac{15.625}{6} \times 0.082085 \approx 0.213763$. Adding: $0.205212 + 0.256516 + 0.213763 = 0.675491 \approx 0.6755$.

---

:: id=poisson-pmf-40 kp=poisson-pmf d=3 section=poisson-pmf-sec7
? Given $X \sim \text{Po}(1.8)$, compute $P(X \ge 3)$. Round to $4$ decimal places.

**Answer:** 0.2694
**Tolerance:** 0.00005

**Solution:**
**Step:** "At least $3$" has no upper end, so we use the complement: $P(X \ge 3) = 1 - P(X \le 2) = 1 - [f(0) + f(1) + f(2)]$.
**Step:** With $e^{-1.8} \approx 0.165299$: $f(0) = 0.165299$ and $f(1) = 1.8 \times 0.165299 \approx 0.297538$.
**Step:** $f(2) = \dfrac{1.8^2}{2} \times 0.165299 = 1.62 \times 0.165299 \approx 0.267784$. So $P(X \le 2) \approx 0.730621$.
**Step:** $P(X \ge 3) = 1 - 0.730621 = 0.269379 \approx 0.2694$. Check: $\lambda = 1.8$ is small, so most of the probability sits at $0$, $1$ and $2$, and a tail near a quarter is reasonable.
