:: id=partial-sums-and-convergence-01 kp=partial-sums-and-convergence d=1
? The series $\displaystyle\sum_{n=1}^{\infty} 2n$ has terms $a_n = 2n$. Find the third partial sum $S_3$.

**Answer:** 12

**Solution:**
**Step:** The question asks for $S_3$, the total of the first three terms of the series $\sum 2n$.
**Step:** Write the first three terms by putting $n = 1, 2, 3$ into $2n$: $a_1 = 2$, $a_2 = 4$, $a_3 = 6$.
**Step:** Add them, since the third partial sum is exactly their total: $S_3 = 2 + 4 + 6 = 12$.

---

:: id=partial-sums-and-convergence-02 kp=partial-sums-and-convergence d=1
? A series has terms $a_n = \dfrac{1}{2^n}$. Find the third partial sum. Give an exact fraction.

**Answer:** \frac{7}{8}

**Solution:**
**Step:** The third partial sum is the total of $a_1, a_2, a_3$, so evaluate $\frac{1}{2^n}$ at $n = 1, 2, 3$.
**Step:** That gives the terms $\frac12$, $\frac14$ and $\frac18$.
**Step:** Add them over the common denominator $8$: $\frac48 + \frac28 + \frac18 = \frac78$. Each extra term halves, so the total creeps towards $1$ without passing it.

---

:: id=partial-sums-and-convergence-03 kp=partial-sums-and-convergence d=1
? The series $\displaystyle\sum_{n=1}^{\infty} (-2)$. Decide whether it converges, and if it does, give its sum.

1. Diverges
2. Sum $=$ $-8$
3. Sum $=$ $0$
4. Sum $=$ $-4$
5. Sum $=$ $-2$

**Correct:** 1

**Solution:**
**Step:** Read off the terms: each one is the constant $-2$, so the series is $-2 - 2 - 2 - \cdots$.
**Step:** Accumulate: $S_1 = -2$, $S_2 = -4$, $S_3 = -6$, and in general $S_n = -2n$.
**Step:** As $n \to \infty$, $S_n = -2n \to -\infty$, so there is no finite limit for the partial sums.
**Step:** No finite limit means the series **diverges**. A nonzero constant can never be added forever and still produce a finite total.

---

:: id=partial-sums-and-convergence-06 kp=partial-sums-and-convergence d=2
? Find $S_{10}$ for the series with terms $a_n = 3n - 1$.

**Answer:** 155

**Solution:**
**Step:** The terms $3n-1$ increase by a constant $3$, so the series is arithmetic and the shortcut $S_k = \frac{k}{2}(a_1 + a_k)$ applies.
**Step:** Find the two endpoints: $a_1 = 3(1) - 1 = 2$ and $a_{10} = 3(10) - 1 = 29$.
**Step:** Substitute into the formula: $S_{10} = \frac{10}{2}(2 + 29) = 5 \cdot 31 = 155$.
**Step:** Check by counting terms: there are $10$ terms averaging $\frac{2+29}{2} = 15.5$, and $10 \cdot 15.5 = 155$.

---

:: id=partial-sums-and-convergence-08 kp=partial-sums-and-convergence d=2
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^n$. State whether it converges or diverges.

1. Sum $=$ $-1$
2. Sum $=$ $0$
3. Sum $=$ $1$
4. Diverges
5. Sum $=$ $-2$

**Correct:** 4

**Solution:**
**Step:** The factor $(-1)^n$ makes the terms alternate in sign, so the series is $-1 + 1 - 1 + 1 - \cdots$.
**Step:** Add them: $S_1 = -1$, $S_2 = 0$, $S_3 = -1$, $S_4 = 0$.
**Step:** The pattern $-1, 0, -1, 0, \dots$ never changes, so the totals keep returning to two values $1$ apart.
**Step:** A series whose partial sums have no limit **diverges**, even though the terms stay bounded.

---

:: id=partial-sums-and-convergence-11 kp=partial-sums-and-convergence d=3
? The arithmetic series $3 + 7 + 11 + 15 + \cdots$ has terms $a_n = 4n - 1$. Find its twelfth partial sum.

**Answer:** 300

**Solution:**
**Step:** The terms increase by a fixed $4$, so the series is arithmetic and the partial sum is $S_k = \frac{k}{2}(a_1 + a_k)$.
**Step:** Identify the endpoints: $a_1 = 4(1) - 1 = 3$ and $a_{12} = 4(12) - 1 = 47$.
**Step:** Substitute: $S_{12} = \frac{12}{2}(3 + 47) = 6 \cdot 50 = 300$.
**Step:** Sanity check: the $12$ terms average $\frac{3+47}{2} = 25$, and $12 \cdot 25 = 300$.

---

:: id=partial-sums-and-convergence-14 kp=partial-sums-and-convergence d=3
? The series $\displaystyle\sum_{n=1}^{\infty}\left(n + \frac32\right)$. State whether it converges or diverges.

1. Sum $=$ $\frac32$
2. Sum $=$ $0$
3. Diverges
4. Sum $=$ $\frac34$
5. Sum $=$ $3$

**Correct:** 3

**Solution:**
**Step:** The terms increase by $1$ each step, so this is an arithmetic series; the question is whether its running total settles.
**Step:** Use $S_n = \frac{n}{2}(a_1 + a_n)$ with $a_1 = 1 + \frac32 = \frac52$ and $a_n = n + \frac32$.
**Step:** Simplify the bracket: $\frac52 + n + \frac32 = n + 4$, so $S_n = \dfrac{n(n+4)}{2} = \dfrac{n^2 + 4n}{2}$.
**Step:** To take the limit, divide the numerator and denominator by the highest power $n^2$: $S_n = \dfrac{1 + \frac4n}{\frac{2}{n^2}}$. The top tends to $1$ while the bottom is positive and tends to $0$.
**Step:** A fraction with a top tending to $1$ and a positive bottom tending to $0$ grows without bound, so $S_n \to +\infty$. No finite limit, so the series **diverges**.

---

:: id=partial-sums-and-convergence-17 kp=partial-sums-and-convergence d=1
? The series with terms $a_n = 5n - 2$ starts $3 + 8 + 13 + \cdots$. Find its fourth partial sum.

**Answer:** 42

**Solution:**
**Step:** The partial sum $S_4$ is the total of the first four terms, so write those terms by putting $n = 1, 2, 3, 4$ into $5n - 2$.
**Step:** That gives $a_1 = 3$, $a_2 = 8$, $a_3 = 13$, $a_4 = 18$.
**Step:** Add them: $3 + 8 + 13 + 18 = 42$, so $S_4 = 42$.

---

:: id=partial-sums-and-convergence-18 kp=partial-sums-and-convergence d=2
? A geometric series has terms $a_n = 4\left(\frac13\right)^n$. Find its third partial sum. Give an exact fraction.

**Answer:** \frac{52}{27}

**Solution:**
**Step:** The third partial sum is the total of the first three terms, so evaluate $4\left(\frac13\right)^n$ at $n = 1, 2, 3$.
**Step:** That gives $\frac43$, $\frac49$ and $\frac4{27}$; each term is the previous one times $\frac13$, confirming a geometric series.
**Step:** Add over the common denominator $27$: $\frac{36}{27} + \frac{12}{27} + \frac{4}{27} = \frac{52}{27}$.

---

:: id=partial-sums-and-convergence-19 kp=partial-sums-and-convergence d=1
? Write $S_k$ in closed form for the series $\displaystyle\sum_{n=1}^{\infty}(n + 4)$.

**Answer:** \frac{k(k+9)}{2}

**Solution:**
**Step:** The terms $n + 4$ increase by $1$ each step, so the series is arithmetic and $S_k = \frac{k}{2}(a_1 + a_k)$ applies.
**Step:** Identify the two ends for general $k$: $a_1 = 1 + 4 = 5$ and $a_k = k + 4$.
**Step:** Substitute: $S_k = \frac{k}{2}\bigl(5 + (k + 4)\bigr) = \frac{k}{2}(k + 9) = \frac{k(k+9)}{2}$.
**Step:** Check with $k = 1$: the formula gives $\frac{1 \cdot 10}{2} = 5$, matching the first term $a_1 = 5$.

---

:: id=partial-sums-and-convergence-20 kp=partial-sums-and-convergence d=1
? Write $S_k$ in closed form for the series $\displaystyle\sum_{n=1}^{\infty}(n - 6)$.

**Answer:** \frac{k(k-11)}{2}

**Solution:**
**Step:** The terms still increase by $1$, so the series is arithmetic and $S_k = \frac{k}{2}(a_1 + a_k)$ applies.
**Step:** Find the endpoints: $a_1 = 1 - 6 = -5$ and $a_k = k - 6$.
**Step:** Substitute: $S_k = \frac{k}{2}\bigl(-5 + (k - 6)\bigr) = \frac{k}{2}(k - 11) = \frac{k(k-11)}{2}$.
**Step:** Check with $k = 1$: the formula gives $\frac{1 \cdot (-10)}{2} = -5$, matching $a_1$.

---

:: id=partial-sums-and-convergence-21 kp=partial-sums-and-convergence d=3
? A series has terms $a_n = (-1)^n (n + 1)$. Find its third partial sum.

**Answer:** -3

**Solution:**
**Step:** The factor $(-1)^n$ makes the terms alternate sign, so evaluate $(-1)^n(n+1)$ at $n = 1, 2, 3$.
**Step:** That gives $a_1 = -2$, $a_2 = 3$ and $a_3 = -4$.
**Step:** Add them in order: $-2 + 3 = 1$, then $1 - 4 = -3$.
**Step:** So $S_3 = -3$: the size of each term grows while the sign flips, so the total wanders rather than settling.

---

:: id=partial-sums-and-convergence-23 kp=partial-sums-and-convergence d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac12$. State whether it converges or diverges.

1. Diverges
2. Sum $=$ $0$
3. Sum $=$ $\frac12$
4. Sum $=$ $1$
5. Sum $=$ $2$

**Correct:** 1

**Solution:**
**Step:** Each term equals $\frac12$, so the series is $\frac12 + \frac12 + \frac12 + \cdots$.
**Step:** Add them: $S_1 = \frac12$, $S_2 = 1$, $S_3 = \frac32$, and in general $S_n = \frac{n}{2}$.
**Step:** As $n \to \infty$, $S_n = \frac{n}{2} \to \infty$, so the partial sums have no finite limit.
**Step:** Therefore the series **diverges**. Adding any nonzero constant forever gives an infinite total.

---

:: id=partial-sums-and-convergence-24 kp=partial-sums-and-convergence d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{n}{4}$. State whether it converges or diverges.

1. Sum $=$ $\frac14$
2. Diverges
3. Sum $=$ $1$
4. Sum $=$ $\frac18$
5. Sum $=$ $\frac12$

**Correct:** 2

**Solution:**
**Step:** The terms $\frac14, \frac24, \frac34, \dots$ increase by a fixed $\frac14$, so the series is arithmetic and $S_n = \frac{n}{2}(a_1 + a_n)$.
**Step:** Here $a_1 = \frac14$ and $a_n = \frac{n}{4}$, so $S_n = \dfrac{n}{2}\left(\dfrac14 + \dfrac{n}{4}\right)$.
**Step:** Combine inside the bracket and multiply: $S_n = \dfrac{n}{2}\cdot\dfrac{n+1}{4} = \dfrac{n(n+1)}{8} = \dfrac{n^2\left(1 + \frac1n\right)}{8}$.
**Step:** As $n \to \infty$ the factor $n^2 \to \infty$ while $1 + \frac1n \to 1$, so the product tends to $+\infty$.
**Step:** The partial sums have no finite limit, so the series **diverges**.

---

:: id=partial-sums-and-convergence-25 kp=partial-sums-and-convergence d=2
? Let $a_1 = 0$ and $a_n = 4$ for $n \ge 2$. Does $\displaystyle\sum_{n=1}^{\infty} a_n$ converge or diverge?

1. Diverges
2. Sum $=$ $0$
3. Sum $=$ $4$
4. Sum $=$ $8$
5. Sum $=$ $\frac14$

**Correct:** 1

**Solution:**
**Step:** Read the definition: $a_1 = 0$ and all later terms equal $4$.
**Step:** Accumulate: $S_1 = 0$, $S_2 = 0 + 4 = 4$, $S_3 = 4 + 4 = 8$, $S_4 = 12$.
**Step:** From $n = 2$ on, the total is $S_n = 4(n-1)$, which grows without bound as $n \to \infty$.
**Step:** The partial sums have no finite limit, so the series **diverges**. Dropping the single zero term at the front changes nothing; the series is convergent only when every term after the first is $0$.

---

:: id=partial-sums-and-convergence-26 kp=partial-sums-and-convergence d=3
? Let $a_1 = \frac13$ and $a_n = 0$ for $n \ge 2$. Does $\displaystyle\sum_{n=1}^{\infty} a_n$ converge or diverge?

1. Sum $=$ $0$
2. Sum $=$ $\frac13$
3. Sum $=$ $1$
4. Diverges
5. Sum $=$ $3$

**Correct:** 2

**Solution:**
**Step:** Read the definition: $a_1 = \frac13$ and every later term is $0$.
**Step:** Accumulate: $S_1 = \frac13$, $S_2 = \frac13 + 0 = \frac13$, $S_3 = \frac13$, and so on.
**Step:** The partial sums are the constant sequence $\frac13, \frac13, \frac13, \dots$, whose limit is $\frac13$.
**Step:** A finite limit means the series **converges** to $\frac13$; the infinitely many zero terms add nothing.

---

:: id=partial-sums-and-convergence-27 kp=partial-sums-and-convergence d=4
? Write $S_k$ in closed form for the series $\displaystyle\sum_{n=1}^{\infty}\left(\frac{3n}{2} - 5\right)$.

**Answer:** \frac{k(3k-17)}{4}

**Solution:**
**Step:** The terms $\frac{3n}{2} - 5$ go up by the fixed amount $\frac32$ each step, so the series is arithmetic and the shortcut $S_k = \frac{k}{2}(a_1 + a_k)$ applies. The answer must contain $k$, so we keep the last term general.
**Step:** The first term is $a_1 = \frac32 - 5 = -\frac72$, and the $k$th term, with $n$ replaced by $k$, is $a_k = \frac{3k}{2} - 5$.
**Step:** Substitute into the formula and add inside the bracket: $a_1 + a_k = -\frac72 + \frac{3k}{2} - 5 = \frac{3k}{2} - \frac{17}{2} = \frac{3k - 17}{2}$.
**Step:** Multiply by $\frac{k}{2}$: $S_k = \dfrac{k}{2}\cdot\dfrac{3k-17}{2} = \dfrac{k(3k-17)}{4}$.
**Step:** Check with $k = 1$: the formula gives $\frac{1\cdot(-14)}{4} = -\frac72$, which is exactly $a_1$. Check with $k = 2$: $a_1 + a_2 = -\frac72 - 2 = -\frac{11}{2}$, and the formula gives $\frac{2\cdot(-11)}{4} = -\frac{11}{2}$.

---

:: id=partial-sums-and-convergence-28 kp=partial-sums-and-convergence d=4
? Find the seventh partial sum of the series $\displaystyle\sum_{n=1}^{\infty} 4\left(-\frac12\right)^{n-1}$. Give an exact fraction.

**Answer:** \frac{43}{16}

**Solution:**
**Step:** Each term is the one before it times the fixed number $-\frac12$, so the series is geometric and the partial sum has its own formula, $S_k = a_1\dfrac{1 - r^k}{1 - r}$.
**Step:** Read off the ingredients: $a_1 = 4\left(-\frac12\right)^0 = 4$ and $r = -\frac12$. We need $k = 7$.
**Step:** Work out the power first. An odd power of a negative number is negative, so $\left(-\frac12\right)^7 = -\frac{1}{128}$, and $1 - r^7 = 1 + \frac{1}{128} = \frac{129}{128}$.
**Step:** The denominator is $1 - r = 1 + \frac12 = \frac32$.
**Step:** Put it together: $S_7 = 4\cdot\dfrac{129/128}{3/2} = 4\cdot\dfrac{129}{128}\cdot\dfrac23 = \dfrac{1032}{384} = \dfrac{43}{16}$.
**Step:** Sanity check with the terms: $4 - 2 + 1 - \frac12 + \frac14 - \frac18 + \frac1{16} = \frac{43}{16} = 2.6875$, which settles near $\frac{4}{1.5} \approx 2.67$.

---

:: id=partial-sums-and-convergence-29 kp=partial-sums-and-convergence d=4
? Find the third partial sum of the series $\displaystyle\sum_{n=1}^{\infty} \dfrac{(-1)^{2n}\,(n+1)!}{n\cdot 2^n}$. Give an exact fraction.

**Answer:** \frac{11}{4}

**Solution:**
**Step:** The third partial sum is the total of the first three terms, so we first simplify the general term and then evaluate it at $n = 1, 2, 3$.
**Step:** The exponent $2n$ is even for every $n$, so $(-1)^{2n} = 1$ and the sign factor disappears. The term is $a_n = \dfrac{(n+1)!}{n\cdot 2^n}$.
**Step:** Evaluate: $a_1 = \dfrac{2!}{1\cdot 2} = 1$, $a_2 = \dfrac{3!}{2\cdot 4} = \dfrac{6}{8} = \dfrac34$, and $a_3 = \dfrac{4!}{3\cdot 8} = \dfrac{24}{24} = 1$.
**Step:** Add them over the denominator $4$: $S_3 = 1 + \dfrac34 + 1 = \dfrac44 + \dfrac34 + \dfrac44 = \dfrac{11}{4}$.

---

:: id=partial-sums-and-convergence-30 kp=partial-sums-and-convergence d=1
? Find the third partial sum of the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2+6}$. Give an exact fraction.

**Answer:** \frac{13}{42}

**Solution:**
**Step:** The third partial sum is the total of the first three terms, so first write them by putting $n = 1, 2, 3$ into $\frac{1}{n^2+6}$.
**Step:** That gives $a_1 = \frac{1}{7}$, $a_2 = \frac{1}{10}$ and $a_3 = \frac{1}{15}$.
**Step:** Add them over a common denominator. The smallest number that $7$, $10$ and $15$ all divide into is $210$, so $S_3 = \frac{30}{210} + \frac{21}{210} + \frac{14}{210} = \frac{65}{210}$.
**Step:** Reduce by $5$: $S_3 = \dfrac{13}{42}$.

---

:: id=partial-sums-and-convergence-31 kp=partial-sums-and-convergence d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \left(-\frac25\right)(-1)^n$. Decide whether it converges, and if it does, give its sum.

1. Sum $=$ $-\frac25$
2. Sum $=$ $0$
3. Sum $=$ $\frac25$
4. Diverges
5. Sum $=$ $-\frac15$

**Correct:** 4

**Solution:**
**Step:** The factor $(-1)^n$ flips the sign of every term, so the terms are $\frac25, -\frac25, \frac25, -\frac25, \dots$ and the series alternates.
**Step:** Add them one at a time: $S_1 = \frac25$, $S_2 = 0$, $S_3 = \frac25$, $S_4 = 0$.
**Step:** The totals keep coming back to $\frac25$ and to $0$, two values $\frac25$ apart, however far out we look. A sequence has a limit only if its values eventually stay close to one fixed number, so $\lim S_n$ does not exist.
**Step:** No limit means the series **diverges**, even though its terms stay small and bounded.
