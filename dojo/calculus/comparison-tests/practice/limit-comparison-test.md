:: id=limit-comparison-test-01 kp=limit-comparison-test d=1
? Take $a_n = \dfrac{1}{3n+2}$ and $b_n = \dfrac{1}{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The limit comparison test starts from the ratio $\dfrac{a_n}{b_n}$. Dividing by $\frac1n$ is the same as multiplying by $n$, so $\dfrac{a_n}{b_n} = \dfrac{1}{3n+2}\cdot n = \dfrac{n}{3n+2}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$: $\dfrac{n}{3n+2} = \dfrac{1}{3 + \frac2n}$.
**Step:** The piece $\frac2n$ tends to $0$, because a fixed number over a growing $n$ shrinks. So $L = \dfrac{1}{3 + 0} = \dfrac13$.
**Step:** Interpret: $L = \frac13$ is positive and finite, so the two series share a fate. Since $\sum \frac1n$ diverges, $\sum \frac{1}{3n+2}$ diverges as well.

---

:: id=limit-comparison-test-02 kp=limit-comparison-test d=1
? Take $a_n = \dfrac{1}{4n-1}$ and $b_n = \dfrac{1}{n}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = \tfrac14$ and the series converges
2. $L = \tfrac14$ and the series diverges
3. $L = 4$ and the series converges
4. $L = 4$ and the series diverges
5. $L = 1$ and the series diverges

**Correct:** 2

**Solution:**
**Step:** Dividing by $\frac1n$ means multiplying by $n$: $\dfrac{a_n}{b_n} = \dfrac{n}{4n-1}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$ to get $\dfrac{1}{4 - \frac1n}$.
**Step:** The piece $\frac1n$ tends to $0$, so $L = \dfrac{1}{4 - 0} = \dfrac14$. Be careful to keep the ratio the right way up: $\frac{a_n}{b_n}$, not $\frac{b_n}{a_n}$ (which would give $4$).
**Step:** $L = \frac14$ is positive and finite, so $\sum a_n$ and $\sum b_n$ behave alike. The benchmark $\sum\frac1n$ diverges, so $\sum \frac{1}{4n-1}$ diverges (option 2).

---

:: id=limit-comparison-test-03 kp=limit-comparison-test d=1
? Take $a_n = \dfrac{1}{n^2 + 5}$ and $b_n = \dfrac{1}{n^2}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 1

**Solution:**
**Step:** Dividing by $\frac{1}{n^2}$ means multiplying by $n^2$, so $\dfrac{a_n}{b_n} = \dfrac{n^2}{n^2+5}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$: $\dfrac{n^2}{n^2+5} = \dfrac{1}{1 + \frac{5}{n^2}}$.
**Step:** The piece $\frac{5}{n^2}$ tends to $0$, so $L = \dfrac{1}{1+0} = 1$.
**Step:** $L = 1$ is positive and finite, and $\sum\frac{1}{n^2}$ converges (p-series with $p = 2$), so $\sum \frac{1}{n^2+5}$ converges. A limit of $1$ says the two series have terms that become almost identical.

---

:: id=limit-comparison-test-04 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{1}{5n^3 + 2}$ and $b_n = \dfrac{1}{n^3}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = \tfrac15$ and the series diverges
2. $L = 5$ and the series converges
3. $L = \tfrac15$ and the series converges
4. $L = 5$ and the series diverges
5. $L = 1$ and the series converges

**Correct:** 3

**Solution:**
**Step:** Multiply by $n^3$ to divide by $\frac{1}{n^3}$: $\dfrac{a_n}{b_n} = \dfrac{n^3}{5n^3 + 2}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$ to get $\dfrac{1}{5 + \frac{2}{n^3}}$.
**Step:** The piece $\frac{2}{n^3}$ tends to $0$, so $L = \dfrac{1}{5+0} = \dfrac15$.
**Step:** $L$ is positive and finite, so the two series share a fate. The benchmark $\sum \frac{1}{n^3}$ is a p-series with $p = 3 > 1$, so it converges, and therefore $\sum a_n$ converges (option 3).
**Step:** Check: for large $n$, $a_n \approx \frac{1}{5n^3}$, one fifth of $b_n$, which agrees with $L = \frac15$.

---

:: id=limit-comparison-test-05 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{\sqrt{n}}{4n+1}$ and $b_n = \dfrac{1}{\sqrt{n}}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Dividing by $\frac{1}{\sqrt n}$ means multiplying by $\sqrt n$. Since $\sqrt n\cdot\sqrt n = n$, the ratio is $\dfrac{a_n}{b_n} = \dfrac{\sqrt n\cdot\sqrt n}{4n+1} = \dfrac{n}{4n+1}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{n}{4n+1} = \dfrac{1}{4 + \frac1n}$.
**Step:** The piece $\frac1n$ tends to $0$, so $L = \dfrac{1}{4+0} = \dfrac14$.
**Step:** $L$ is positive and finite, and $\sum \frac{1}{\sqrt n}$ is a p-series with $p = \frac12 \le 1$, so it diverges. Hence $\sum \frac{\sqrt n}{4n+1}$ diverges.

---

:: id=limit-comparison-test-06 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{\sqrt[3]{n}}{2n+3}$ and $b_n = \dfrac{1}{n^{2/3}}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = \tfrac12$ and the series converges
2. $L = 2$ and the series diverges
3. $L = \tfrac12$ and the series diverges
4. $L = 2$ and the series converges
5. $L = 1$ and the series diverges

**Correct:** 3

**Solution:**
**Step:** Multiply by $n^{2/3}$ to divide by $\frac{1}{n^{2/3}}$. On top, add the exponents: $n^{1/3}\cdot n^{2/3} = n^{1}$. So $\dfrac{a_n}{b_n} = \dfrac{n}{2n+3}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$ to get $\dfrac{1}{2 + \frac3n}$. The piece $\frac3n \to 0$, so $L = \dfrac{1}{2+0} = \dfrac12$.
**Step:** $L$ is positive and finite, so the series share a fate. The benchmark $\sum \frac{1}{n^{2/3}}$ is a p-series with $p = \frac23 \le 1$, so it diverges, and therefore $\sum a_n$ diverges (option 3).
**Step:** Check: for large $n$, $a_n \approx \frac{n^{1/3}}{2n} = \frac12 n^{-2/3}$, half of $b_n$, in agreement with $L = \frac12$.

---

:: id=limit-comparison-test-07 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{3n+1}{n^4 + n}$ and $b_n = \dfrac{1}{n^3}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 3

**Solution:**
**Step:** The dominant parts of $a_n$ are $\frac{3n}{n^4} = \frac{3}{n^3}$, which is why $b_n = \frac{1}{n^3}$ is the right benchmark. Dividing by $\frac1{n^3}$ means multiplying by $n^3$: $\dfrac{a_n}{b_n} = \dfrac{(3n+1)\,n^3}{n^4+n} = \dfrac{3n^4 + n^3}{n^4 + n}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^4$: $\dfrac{3 + \frac1n}{1 + \frac{1}{n^3}}$.
**Step:** The pieces $\frac1n$ and $\frac1{n^3}$ tend to $0$, so $L = \dfrac{3+0}{1+0} = 3$.
**Step:** $L = 3$ is positive and finite and $\sum\frac{1}{n^3}$ converges ($p = 3$), so $\sum a_n$ converges.

---

:: id=limit-comparison-test-08 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{1}{4n^4 + n}$ and $b_n = \dfrac{1}{n^4}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = \tfrac14$ and the series converges
2. $L = 4$ and the series converges
3. $L = \tfrac14$ and the series diverges
4. $L = 4$ and the series diverges
5. $L = 1$ and the series converges

**Correct:** 1

**Solution:**
**Step:** Multiply by $n^4$: $\dfrac{a_n}{b_n} = \dfrac{n^4}{4n^4 + n}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^4$: $\dfrac{1}{4 + \frac{1}{n^3}}$.
**Step:** The piece $\frac{1}{n^3}$ tends to $0$, so $L = \dfrac{1}{4+0} = \dfrac14$.
**Step:** $L$ is positive and finite, and $\sum \frac{1}{n^4}$ is a p-series with $p = 4 > 1$, so it converges. Therefore $\sum a_n$ converges (option 1).
**Step:** Only the verdict depends on the benchmark; the value of $L$ (whether $\frac14$ or $4$) does not change it, provided it is positive and finite.

---

:: id=limit-comparison-test-09 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{8}{5^{\,n} + 2}$ and $b_n = \dfrac{1}{5^{\,n}}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 8

**Solution:**
**Step:** Dividing by $\frac{1}{5^n}$ means multiplying by $5^n$: $\dfrac{a_n}{b_n} = \dfrac{8\cdot 5^n}{5^n + 2}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $5^n$, the largest exponential: $\dfrac{8}{1 + \frac{2}{5^n}}$.
**Step:** The piece $\frac{2}{5^n}$ tends to $0$, because $5^n$ grows without bound. So $L = \dfrac{8}{1+0} = 8$.
**Step:** $L = 8$ is positive and finite, and $\sum \frac{1}{5^n}$ is geometric with ratio $\frac15$, so it converges. Hence $\sum a_n$ converges.

---

:: id=limit-comparison-test-10 kp=limit-comparison-test d=2
? Take $a_n = \dfrac{12}{4^{\,n} - 1}$ and $b_n = \dfrac{1}{4^{\,n}}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = 12$ and the series diverges
2. $L = 12$ and the series converges
3. $L = 3$ and the series converges
4. $L = \tfrac{1}{12}$ and the series converges
5. $L = 1$ and the series diverges

**Correct:** 2

**Solution:**
**Step:** Multiply by $4^n$: $\dfrac{a_n}{b_n} = \dfrac{12\cdot 4^n}{4^n - 1}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $4^n$: $\dfrac{12}{1 - \frac{1}{4^n}}$.
**Step:** The piece $\frac{1}{4^n}$ tends to $0$, so $L = \dfrac{12}{1 - 0} = 12$.
**Step:** $L = 12$ is positive and finite, and $\sum \frac{1}{4^n}$ is geometric with ratio $\frac14$ and $|r| < 1$, so it converges. Therefore $\sum a_n$ converges (option 2).
**Step:** Option 1 pairs the right $L$ with the wrong verdict. A big value of $L$ does not make the series diverge; only the benchmark decides.

---

:: id=limit-comparison-test-11 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{3\cdot 2^{\,n} + 1}{2\cdot 5^{\,n} + 3}$ and $b_n = \left(\dfrac25\right)^{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The largest bases are $2$ on top and $5$ on the bottom, so $a_n \approx \frac{3\cdot 2^n}{2\cdot 5^n}$, a multiple of $\left(\frac25\right)^n$. That is why $b_n = \left(\frac25\right)^n$ is the right benchmark.
**Step:** Dividing by $\frac{2^n}{5^n}$ means multiplying by $\frac{5^n}{2^n}$: $\dfrac{a_n}{b_n} = \dfrac{3\cdot 2^n + 1}{2\cdot 5^n + 3}\cdot\dfrac{5^n}{2^n}$.
**Step:** Handle each base separately. On the top divide by $2^n$: $\dfrac{3\cdot 2^n + 1}{2^n} = 3 + \dfrac{1}{2^n}$. On the bottom divide by $5^n$: $\dfrac{5^n}{2\cdot 5^n + 3} = \dfrac{1}{2 + \frac{3}{5^n}}$. So $\dfrac{a_n}{b_n} = \dfrac{3 + \frac{1}{2^n}}{2 + \frac{3}{5^n}}$.
**Step:** Both $\frac{1}{2^n}$ and $\frac{3}{5^n}$ tend to $0$, so $L = \dfrac{3+0}{2+0} = \dfrac32$.
**Step:** $L$ is positive and finite, and $\sum\left(\frac25\right)^n$ is geometric with $|r| < 1$, so it converges. Hence $\sum a_n$ converges.

---

:: id=limit-comparison-test-12 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{5\cdot 4^{\,n} + 1}{3\cdot 2^{\,n} + 7}$ and $b_n = 2^{\,n}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = \tfrac53$ and the series converges
2. $L = \tfrac53$ and the series diverges
3. $L = \tfrac35$ and the series diverges
4. $L = \tfrac35$ and the series converges
5. $L = 5$ and the series diverges

**Correct:** 2

**Solution:**
**Step:** Dividing by $2^n$ means the bottom of the fraction gets multiplied by $2^n$: $\dfrac{a_n}{b_n} = \dfrac{5\cdot 4^n + 1}{(3\cdot 2^n + 7)\cdot 2^n} = \dfrac{5\cdot 4^n + 1}{3\cdot 4^n + 7\cdot 2^n}$, using $2^n\cdot 2^n = 4^n$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by the largest exponential $4^n$: $\dfrac{5 + \frac{1}{4^n}}{3 + \frac{7\cdot 2^n}{4^n}} = \dfrac{5 + \frac{1}{4^n}}{3 + \frac{7}{2^n}}$.
**Step:** Both $\frac{1}{4^n}$ and $\frac{7}{2^n}$ tend to $0$, so $L = \dfrac{5+0}{3+0} = \dfrac53$.
**Step:** $L$ is positive and finite, and $\sum 2^n$ is geometric with ratio $2 > 1$, so it diverges. Therefore $\sum a_n$ diverges (option 2). Sanity check: the terms $a_n$ themselves grow without bound, so even the nth-term test would agree.

---

:: id=limit-comparison-test-13 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{7\cdot 3^{\,n} - 2}{4^{\,n} + n}$ and $b_n = \left(\dfrac34\right)^{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 7

**Solution:**
**Step:** The largest bases are $3$ on top and $4$ on the bottom, so $a_n \approx 7\left(\frac34\right)^n$, which is why $b_n = \left(\frac34\right)^n$ is the benchmark.
**Step:** Dividing by $\frac{3^n}{4^n}$ means multiplying by $\frac{4^n}{3^n}$: $\dfrac{a_n}{b_n} = \dfrac{7\cdot 3^n - 2}{4^n + n}\cdot\dfrac{4^n}{3^n}$.
**Step:** On the top divide by $3^n$: $\dfrac{7\cdot 3^n - 2}{3^n} = 7 - \dfrac{2}{3^n}$. On the bottom divide by $4^n$: $\dfrac{4^n}{4^n + n} = \dfrac{1}{1 + \frac{n}{4^n}}$. So $\dfrac{a_n}{b_n} = \dfrac{7 - \frac{2}{3^n}}{1 + \frac{n}{4^n}}$.
**Step:** The piece $\frac{2}{3^n}$ tends to $0$, and so does $\frac{n}{4^n}$, because an exponential outgrows a power of $n$. So $L = \dfrac{7 - 0}{1 + 0} = 7$.
**Step:** $L$ is positive and finite, and $\sum\left(\frac34\right)^n$ converges ($|r| < 1$), so $\sum a_n$ converges.

---

:: id=limit-comparison-test-14 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{2n+3}{3^{\,n}(n^2+1)}$ and $b_n = \dfrac{1}{3^{\,n}}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = 0$ and the series diverges
2. $L = 2$ and the series converges
3. $L = 0$ and the series converges
4. $L = \infty$ and the series diverges
5. $L = \infty$ and the series converges

**Correct:** 3

**Solution:**
**Step:** Multiply by $3^n$ so the exponentials cancel: $\dfrac{a_n}{b_n} = \dfrac{2n+3}{n^2+1}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$: $\dfrac{\frac2n + \frac{3}{n^2}}{1 + \frac1{n^2}}$. Each fraction in the top tends to $0$, so $L = \dfrac{0+0}{1+0} = 0$.
**Step:** This is the one-sided case $L = 0$, which means $a_n$ is much smaller than $b_n$. It lets us conclude convergence **only if** $\sum b_n$ converges. Here $\sum\frac{1}{3^n}$ is geometric with ratio $\frac13$, so it does, and $\sum a_n$ converges (option 3).
**Step:** Watch the pairing: $L = 0$ with a divergent benchmark would have told us nothing.

---

:: id=limit-comparison-test-15 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{\ln n}{n^{5/2}}$ for $n \ge 2$ and $b_n = \dfrac{1}{n^{3/2}}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 0

**Solution:**
**Step:** Dividing by $\frac{1}{n^{3/2}}$ means multiplying by $n^{3/2}$. Subtracting exponents, $\dfrac{n^{3/2}}{n^{5/2}} = n^{3/2 - 5/2} = n^{-1}$, so $\dfrac{a_n}{b_n} = \dfrac{\ln n}{n}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$. A power of $n$ outgrows a logarithm, so $\dfrac{\ln n}{n} \to 0$. (Spot-check: $n = 1000$ gives $\frac{6.9}{1000} \approx 0.007$.) So $L = 0$.
**Step:** With $L = 0$ the benchmark must converge for us to conclude anything. Here $\sum\frac{1}{n^{3/2}}$ is a p-series with $p = \frac32 > 1$, so it converges, and therefore $\sum a_n$ converges.
**Step:** The value $L = 0$ on its own does not say convergence; it is the convergent benchmark together with $L = 0$ that does.

---

:: id=limit-comparison-test-16 kp=limit-comparison-test d=3
? Take $a_n = \dfrac{\sqrt[4]{n^3}}{n+6}$ and $b_n = \dfrac{1}{n}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = 0$ and the series converges
2. $L = \infty$ and the series diverges
3. $L = \infty$ and the series converges
4. $L = 0$ and the series diverges
5. $L = 1$ and the series diverges

**Correct:** 2

**Solution:**
**Step:** Multiply by $n$ and combine the powers on top: $\sqrt[4]{n^3} = n^{3/4}$, so $n\cdot n^{3/4} = n^{7/4}$. Then $\dfrac{a_n}{b_n} = \dfrac{n^{7/4}}{n+6}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$. On top, $\dfrac{n^{7/4}}{n} = n^{3/4}$. This gives $\dfrac{n^{3/4}}{1 + \frac6n}$.
**Step:** The bottom tends to $1 + 0 = 1$, while the top $n^{3/4}$ grows without bound. So $L = \infty$.
**Step:** For $L = \infty$ we need a **divergent** benchmark, and $\sum\frac1n$ diverges, so $\sum a_n$ diverges (option 2). Check: $a_n \approx n^{3/4 - 1} = n^{-1/4}$, a p-series with $p = \frac14 \le 1$.

---

:: id=limit-comparison-test-17 kp=limit-comparison-test d=4
? Take $a_n = \dfrac{\sqrt{n}}{n^{2} + 1}$ and $b_n = \dfrac{1}{n}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. What does the limit comparison test tell us about $\displaystyle\sum_{n=1}^{\infty} a_n$ with this choice of $b_n$?

1. $L = 0$, so the series converges
2. $L = 0$, so the series diverges
3. $L = 0$, but the test is inconclusive because $\sum b_n$ diverges
4. $L = \infty$, so the series diverges
5. $L = 1$, so the series converges

**Correct:** 3

**Solution:**
**Step:** Multiply by $n$: $\dfrac{a_n}{b_n} = \dfrac{\sqrt n\cdot n}{n^2+1} = \dfrac{n^{3/2}}{n^2+1}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$. On top, $\dfrac{n^{3/2}}{n^2} = n^{-1/2} = \dfrac{1}{\sqrt n}$, giving $\dfrac{\frac{1}{\sqrt n}}{1 + \frac1{n^2}}$.
**Step:** The top tends to $0$ and the bottom to $1$, so $L = 0$.
**Step:** Now the key question: which one-sided statement does $L = 0$ give? Only "$L = 0$ **and** $\sum b_n$ converges $\Rightarrow$ $\sum a_n$ converges". Here $\sum b_n = \sum\frac1n$ diverges, so the test tells us nothing.
**Step:** It does not mean the series diverges (option 2): $a_n$ is smaller than a divergent series, which proves nothing. To settle this series, pick a better benchmark: $a_n \approx \frac{n^{1/2}}{n^2} = \frac{1}{n^{3/2}}$, and with $b_n = \frac{1}{n^{3/2}}$ one finds $L = 1$, so the series converges. The answer to this question is option 3.

---

:: id=limit-comparison-test-18 kp=limit-comparison-test d=4
? Take $a_n = \dfrac{5n^3 + n}{2n^4 - n^2}$ and $b_n = \dfrac{1}{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The dominant parts of $a_n$ are $\frac{5n^3}{2n^4} = \frac52\cdot\frac1n$, which is why $b_n = \frac1n$ is the benchmark. Dividing by $\frac1n$ means multiplying by $n$: $\dfrac{a_n}{b_n} = \dfrac{(5n^3+n)\,n}{2n^4 - n^2} = \dfrac{5n^4 + n^2}{2n^4 - n^2}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^4$, the highest power: $\dfrac{5 + \frac{1}{n^2}}{2 - \frac{1}{n^2}}$.
**Step:** The piece $\frac{1}{n^2}$ tends to $0$, so $L = \dfrac{5+0}{2-0} = \dfrac52$.
**Step:** $L = \frac52$ is positive and finite and $\sum\frac1n$ diverges, so $\sum a_n$ diverges. Check: at $n = 100$ the ratio is $\dfrac{5\cdot 10^8 + 10^4}{2\cdot 10^8 - 10^4} = \dfrac{500\,010\,000}{199\,990\,000} \approx 2.5001$ ✓.

---

:: id=limit-comparison-test-19 kp=limit-comparison-test d=4
? Take $a_n = \dfrac{\sqrt{4n^{2}+1}}{n^{2}+n}$ and $b_n = \dfrac{1}{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 2

**Solution:**
**Step:** Multiply by $n$ to divide by $\frac1n$: $\dfrac{a_n}{b_n} = \dfrac{n\sqrt{4n^2+1}}{n^2+n}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$.
**Step:** On top, bring one $n$ inside the root: for $n > 0$, $\dfrac{n\sqrt{4n^2+1}}{n^2} = \dfrac{\sqrt{4n^2+1}}{n} = \sqrt{\dfrac{4n^2+1}{n^2}} = \sqrt{4 + \dfrac{1}{n^2}}$. On the bottom, $\dfrac{n^2+n}{n^2} = 1 + \dfrac1n$.
**Step:** So $\dfrac{a_n}{b_n} = \dfrac{\sqrt{4 + \frac{1}{n^2}}}{1 + \frac1n}$. The pieces $\frac{1}{n^2}$ and $\frac1n$ tend to $0$, so $L = \dfrac{\sqrt{4+0}}{1+0} = 2$.
**Step:** $L = 2$ is positive and finite and $\sum\frac1n$ diverges, so $\sum a_n$ diverges. Check: for large $n$, $a_n \approx \frac{2n}{n^2} = \frac2n$, twice the harmonic term, in line with $L = 2$.

---

:: id=limit-comparison-test-20 kp=limit-comparison-test d=4
? Take $a_n = \dfrac{4\cdot 3^{\,n} + 2^{\,n}}{5^{\,n} - 3^{\,n}}$ and $b_n = \left(\dfrac35\right)^{n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 4

**Solution:**
**Step:** The largest bases are $3$ on top and $5$ on the bottom, so $a_n \approx 4\left(\frac35\right)^n$, which is why $b_n = \left(\frac35\right)^n$ is the benchmark.
**Step:** Dividing by $\frac{3^n}{5^n}$ means multiplying by $\frac{5^n}{3^n}$: $\dfrac{a_n}{b_n} = \dfrac{4\cdot 3^n + 2^n}{5^n - 3^n}\cdot\dfrac{5^n}{3^n}$.
**Step:** On the top divide by $3^n$: $\dfrac{4\cdot 3^n + 2^n}{3^n} = 4 + \left(\dfrac23\right)^n$. On the bottom divide by $5^n$: $\dfrac{5^n}{5^n - 3^n} = \dfrac{1}{1 - \left(\frac35\right)^n}$. So $\dfrac{a_n}{b_n} = \dfrac{4 + \left(\frac23\right)^n}{1 - \left(\frac35\right)^n}$.
**Step:** Since $\frac23 < 1$ and $\frac35 < 1$, both $\left(\frac23\right)^n$ and $\left(\frac35\right)^n$ tend to $0$, each step multiplying them by a number below $1$. So $L = \dfrac{4+0}{1-0} = 4$.
**Step:** $L$ is positive and finite, and $\sum\left(\frac35\right)^n$ converges ($|r| < 1$), so $\sum a_n$ converges.

---

:: id=limit-comparison-test-21 kp=limit-comparison-test d=5
? Take $a_n = \sqrt{n+1} - \sqrt{n}$ and $b_n = \dfrac{1}{\sqrt{n}}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The ratio is $\dfrac{a_n}{b_n} = \sqrt{n}\,\big(\sqrt{n+1} - \sqrt n\big)$, which has the form $\infty\cdot 0$, so it cannot be read off directly. First remove the subtraction by multiplying and dividing by the conjugate $\sqrt{n+1} + \sqrt n$.
**Step:** The top becomes $(n+1) - n = 1$, so $a_n = \dfrac{1}{\sqrt{n+1} + \sqrt n}$, and the ratio is $\dfrac{a_n}{b_n} = \dfrac{\sqrt n}{\sqrt{n+1} + \sqrt n}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $\sqrt n$. On the bottom, $\dfrac{\sqrt{n+1}}{\sqrt n} = \sqrt{1 + \frac1n}$ and $\dfrac{\sqrt n}{\sqrt n} = 1$. The ratio becomes $\dfrac{1}{\sqrt{1 + \frac1n} + 1}$.
**Step:** As $\frac1n \to 0$, $\sqrt{1 + \frac1n} \to 1$, so $L = \dfrac{1}{1 + 1} = \dfrac12$.
**Step:** $L = \frac12$ is positive and finite, and $\sum\frac{1}{\sqrt n}$ is a p-series with $p = \frac12 \le 1$, so it diverges. Hence $\sum\left(\sqrt{n+1} - \sqrt n\right)$ diverges. This agrees with the telescoping sum $S_N = \sqrt{N+1} - 1$, which grows without bound.

---

:: id=limit-comparison-test-22 kp=limit-comparison-test d=4
? Take $a_n = \dfrac{n + \ln n}{n^{3} + 1}$ and $b_n = \dfrac{1}{n^{2}}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges. Which is correct?

1. $L = 1$ and the series diverges
2. $L = 0$ and the series converges
3. $L = 1$ and the series converges
4. $L = \infty$ and the series diverges
5. $L = 2$ and the series converges

**Correct:** 3

**Solution:**
**Step:** Multiply by $n^2$: $\dfrac{a_n}{b_n} = \dfrac{(n + \ln n)\,n^2}{n^3 + 1} = \dfrac{n^3 + n^2\ln n}{n^3 + 1}$.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$: $\dfrac{1 + \frac{\ln n}{n}}{1 + \frac{1}{n^3}}$.
**Step:** A power of $n$ outgrows a logarithm, so $\frac{\ln n}{n} \to 0$, and $\frac{1}{n^3} \to 0$. Therefore $L = \dfrac{1+0}{1+0} = 1$.
**Step:** $L = 1$ is positive and finite, and $\sum\frac{1}{n^2}$ converges ($p = 2$), so $\sum a_n$ converges (option 3). Check: for large $n$, $n + \ln n \approx n$ and $n^3 + 1 \approx n^3$, so $a_n \approx \frac{1}{n^2}$, in line with $L = 1$.
