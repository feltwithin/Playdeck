:: id=van-sts-01 kp=series-test-strategy d=1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{7}{n^{1.5}}$$

1. Diverges, because $7$ is bigger than $1$
2. Converges: $7$ times a p-series with $p = 1.5 > 1$
3. Diverges: it is a p-series with $p = 1.5$, which is too small
4. Converges by the ratio test, with $L = 0$
5. Diverges by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Read the form first. The term is a constant over a fixed power of $n$, which is a p-series (times a constant). No other test is needed.
**Step:** Pull out the constant: $\sum \frac{7}{n^{1.5}} = 7\sum\frac{1}{n^{1.5}}$. The p-series converges because $p = 1.5 > 1$, and multiplying a convergent series by $7$ keeps it convergent.
**Step:** So the series **converges** (option 2). The constant $7$ only scales the sum; it never decides convergence (option 1). The ratio test would give $L = 1$ here, not $0$ (option 4), because $\left(\frac{n}{n+1}\right)^{1.5} \to 1$.

---

:: id=van-sts-02 kp=series-test-strategy d=1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{3n+1}{n+2}$$

1. Converges by comparison with $\sum\frac1n$
2. Diverges by the nth-term test, because the terms tend to $3$
3. Converges, because the bottom grows
4. Diverges by the ratio test
5. Converges by the alternating series test

**Correct:** 2

**Solution:**
**Step:** Read the form: a ratio of two linear expressions, the same degree on top and bottom. Such terms level off at a nonzero number, so check the nth-term test first.
**Step:** Divide the top and the bottom by $n$: $\dfrac{3 + \frac1n}{1 + \frac2n} \to \dfrac31 = 3$.
**Step:** The terms tend to $3$, not $0$, so the series **diverges** by the nth-term test (option 2). The ratio test (option 4) would give $L = 1$, which says nothing, so step 1 of the strategy saves wasted work.

---

:: id=van-sts-03 kp=series-test-strategy d=1
? **From Stewart Ch. 11 Review #11.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n}{n^3+1}$$

1. Divergent by limit comparison with $\sum\frac1n$
2. Convergent: $\frac{n}{n^3+1} < \frac{1}{n^2}$ and $\sum\frac{1}{n^2}$ converges
3. Convergent by the ratio test, with $L = 0$
4. Divergent by the nth-term test
5. Convergent by the alternating series test

**Correct:** 2

**Solution:**
**Step:** Read the form: only powers of $n$, so compare with a p-series. Dominant parts: $\frac{n}{n^3} = \frac{1}{n^2}$, a convergent p-series ($p = 2$).
**Step:** For convergence we need $a_n$ **smaller**. Dropping the $1$ makes the bottom smaller and the fraction bigger, so

$$\frac{n}{n^3+1} < \frac{n}{n^3} = \frac{1}{n^2}$$
**Step:** Smaller than a convergent series, so the series is **convergent** by the comparison test (option 2). For a rational term like this, the ratio test gives $L = 1$ (not $0$), so option 3 is wrong.

---

:: id=van-sts-04 kp=series-test-strategy d=2
? **From Stewart §11.7 #1.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n^2-1}{n^3+1}$$

1. Converges by comparison with $\sum\frac{1}{n^2}$
2. Diverges by limit comparison with $\sum\frac1n$, with $L = 1$
3. Diverges by the nth-term test
4. Converges by the ratio test
5. Converges, because the terms tend to $0$

**Correct:** 2

**Solution:**
**Step:** Read the form: a rational function of $n$, so use a comparison with a p-series. Dominant parts: $\frac{n^2}{n^3} = \frac1n$, the harmonic series, which diverges. So we expect divergence.
**Step:** A direct comparison is awkward because the $-1$ on top makes $a_n$ slightly smaller than $\frac{n^2}{n^3+1}$. Use the limit comparison test with $b_n = \frac1n$:

$$\frac{a_n}{b_n} = \frac{n(n^2-1)}{n^3+1} = \frac{n^3 - n}{n^3+1}$$
**Step:** Divide the top and the bottom by $n^3$: $\dfrac{1 - \frac{1}{n^2}}{1 + \frac{1}{n^3}} \to 1$. With $L = 1$ positive and finite, the series **diverges** like $\sum\frac1n$ (option 2).
**Step:** Option 5 is the reminder this whole chapter keeps making: terms tending to $0$ never prove convergence. And a degree gap of exactly $1$ always gives a harmonic-type divergence.

---

:: id=van-sts-05 kp=series-test-strategy d=2
? **From Stewart §11.7 #22.** Test the series for convergence or divergence.

$$\sum_{k=1}^{\infty} \frac{1}{2+\sin k}$$

1. Converges, because $\sin k$ is bounded
2. Diverges by the nth-term test, because every term is at least $\frac13$
3. Converges by comparison with $\sum\frac{1}{k^2}$
4. Converges by the alternating series test
5. Diverges by the ratio test

**Correct:** 2

**Solution:**
**Step:** Read the form: there is no $k$ outside the sine, so the term does not shrink as $k$ grows. That points to the nth-term test.
**Step:** Bound the term. Since $\sin k \le 1$, the bottom satisfies $2 + \sin k \le 3$, so

$$\frac{1}{2+\sin k} \ge \frac13 \quad\text{for every } k$$
**Step:** Every term is at least $\frac13$, so the terms cannot tend to $0$. (They do not even have a limit, since $\sin k$ keeps wandering.) By the nth-term test the series **diverges** (option 2).
**Step:** Option 1 is the trap: $\sin k$ is bounded, and that is exactly why the terms stay between $\frac13$ and $1$ instead of shrinking. The signs are all positive, so option 4 does not apply either.

---

:: id=van-sts-06 kp=series-test-strategy d=2
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{4^n}{n!}$$

1. Diverges, because $4^n$ grows without bound
2. Converges by the ratio test, with $L = 0$
3. Diverges by the ratio test, with $L = 4$
4. Converges by comparison with $\sum\left(\frac14\right)^n$
5. The ratio test gives $L = 1$, so no conclusion

**Correct:** 2

**Solution:**
**Step:** Read the form: a factorial. That is the strongest cue for the ratio test, because consecutive factorials cancel to a single factor.
**Step:** Form the ratio:

$$\frac{a_{n+1}}{a_n} = \frac{4^{n+1}}{(n+1)!}\cdot\frac{n!}{4^n} = \frac{4}{n+1}$$
**Step:** As $n \to \infty$, $\frac{4}{n+1} \to 0$, so $L = 0 < 1$, and the series **converges** (option 2).
**Step:** Option 3 forgets the factorial; option 1 forgets that the factorial grows even faster than $4^n$. The terms do grow at first ($4, 8, 10.7, 10.7, 8.5, \dots$), but from $n = 4$ on each ratio $\frac{4}{n+1}$ is below $1$ and keeps falling.

---

:: id=van-sts-07 kp=series-test-strategy d=3
? **From Stewart §11.7 #8.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^{n-1}\frac{n^4}{4^n}$$

1. Diverges, because $n^4$ grows without bound
2. Converges absolutely by the ratio test, with $L = \frac14$
3. Converges conditionally, by the alternating series test only
4. Diverges by the ratio test, with $L = 4$
5. The ratio test gives $L = 1$, so no conclusion

**Correct:** 2

**Solution:**
**Step:** Read the form: it alternates, but the sizes mix a power $n^4$ with an exponential $4^n$. The ratio test handles both at once, and since it uses absolute values it tests absolute convergence directly.
**Step:** Form the ratio of the sizes:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+1)^4}{4^{n+1}}\cdot\frac{4^n}{n^4} = \frac14\left(\frac{n+1}{n}\right)^4$$
**Step:** Since $\frac{n+1}{n} \to 1$, $L = \frac14 < 1$.
**Step:** So $\sum |a_n|$ converges, and the series **converges absolutely** (option 2). The alternating series test would also show convergence, but it would need a derivative to prove the decrease and would miss the stronger fact that the convergence is absolute (option 3).

---

:: id=van-sts-08 kp=series-test-strategy d=3
? **From Stewart §11.7 #6.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n^{2n}}{(1+n)^{3n}}$$

1. Diverges, because $n^{2n}$ grows very fast
2. Converges by the root test, with $L = 0$
3. Diverges by the root test, with $L = \infty$
4. The root test gives $L = 1$, so no conclusion
5. Converges by the root test, with $L = \frac12$

**Correct:** 2

**Solution:**
**Step:** Read the form: both the top and the bottom are powers with exponents that are multiples of $n$. Taking the $n$th root removes them, so use the root test.
**Step:** All terms are positive, and the $n$th root divides each exponent by $n$:

$$\sqrt[n]{a_n} = \frac{n^{2}}{(1+n)^{3}}$$
**Step:** The bottom has degree $3$ and the top degree $2$, so dividing by $n^3$ gives $\dfrac{1/n}{\left(\frac1n + 1\right)^3} \to \dfrac{0}{1} = 0$.
**Step:** $L = 0 < 1$, so the series **converges** by the root test (option 2). Option 1 looks only at the top; the bottom's exponent $3n$ beats the top's $2n$.

---

:: id=van-sts-09 kp=series-test-strategy d=3
? **From Stewart §11.7 #18.** Test the series for convergence or divergence.

$$\sum_{n=2}^{\infty} \frac{(-1)^{n-1}}{\sqrt n - 1}$$

1. Diverges, because $\sum\frac{1}{\sqrt n - 1}$ diverges
2. Converges by the alternating series test
3. Diverges by the nth-term test
4. Converges absolutely by comparison with $\sum \frac{1}{n^2}$
5. Converges by the ratio test

**Correct:** 2

**Solution:**
**Step:** Read the form: $(-1)^{n-1}b_n$, so the alternating series test is the natural choice. Here $b_n = \frac{1}{\sqrt n - 1}$, positive for $n \ge 2$ (the sum starts at $2$ because $b_1$ would divide by $0$).
**Step:** Limit: $\sqrt n - 1 \to \infty$, so $b_n \to 0$.
**Step:** Decreasing: as $n$ grows, $\sqrt n - 1$ grows, so its reciprocal shrinks: $b_{n+1} < b_n$.
**Step:** Both conditions hold, so the series **converges** (option 2). It is only conditionally convergent: $\frac{1}{\sqrt n - 1} > \frac{1}{\sqrt n}$, so $\sum b_n$ diverges by comparison. That is what option 1 describes, but it is the wrong series to judge.

---

:: id=van-sts-10 kp=series-test-strategy d=3
? **From Stewart §11.7 #29.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{(-1)^n}{\cosh n}$$

1. Diverges, because $\cosh n$ grows
2. Converges absolutely: $\frac{1}{\cosh n} < 2\left(\frac1e\right)^n$, a convergent geometric series
3. Diverges by the nth-term test
4. Converges conditionally only
5. The alternating series test fails, because $\cosh n$ is not a polynomial

**Correct:** 2

**Solution:**
**Step:** Recall the definition $\cosh n = \dfrac{e^n + e^{-n}}{2}$. It grows like $\frac{e^n}{2}$, so $\frac{1}{\cosh n}$ shrinks like $2e^{-n}$: an exponential decay. That suggests absolute convergence by comparison with a geometric series.
**Step:** Bound the absolute value. Since $e^{-n} > 0$, the bottom $e^n + e^{-n}$ is bigger than $e^n$, so

$$\frac{1}{\cosh n} = \frac{2}{e^n + e^{-n}} < \frac{2}{e^n} = 2\left(\frac1e\right)^n$$
**Step:** $\sum 2\left(\frac1e\right)^n$ is geometric with ratio $\frac1e < 1$, so it converges. By the comparison test, $\sum\left|\frac{(-1)^n}{\cosh n}\right|$ converges.
**Step:** So the series **converges absolutely** (option 2), and therefore converges. The alternating series test would also work, but it only gives convergence; option 4 is wrong because the convergence is absolute.

---

:: id=van-sts-11 kp=series-test-strategy d=3
? **From Stewart §11.7 #31.** Test the series for convergence or divergence.

$$\sum_{k=1}^{\infty} \frac{5^k}{3^k + 4^k}$$

1. Converges, because the bottom is a sum of two exponentials
2. Converges by comparison with $\sum\left(\frac45\right)^k$
3. Diverges: $\frac{5^k}{3^k+4^k} > \frac12\left(\frac54\right)^k$, which grows without bound
4. Converges by the ratio test, with $L = \frac57$
5. The root test gives $L = 1$, so no conclusion

**Correct:** 3

**Solution:**
**Step:** Read the form: exponentials over exponentials, so think geometric. The dominant piece of the bottom is $4^k$, so the term behaves like $\left(\frac54\right)^k$, which grows. We expect divergence.
**Step:** Make it rigorous with a lower bound. Since $3^k < 4^k$, the bottom satisfies $3^k + 4^k < 2\cdot 4^k$. A smaller bottom gives a bigger fraction:

$$\frac{5^k}{3^k + 4^k} > \frac{5^k}{2\cdot 4^k} = \frac12\left(\frac54\right)^k$$
**Step:** The right side grows without bound because $\frac54 > 1$, so the terms grow too and certainly do not tend to $0$. The series **diverges** (by the nth-term test, or by comparison with a divergent geometric series) (option 3).
**Step:** Option 4 adds the bases ($3 + 4 = 7$), which is not how exponentials work. The ratio test does work here, but it gives $L = \frac54$, since the bottom behaves like $4^k$.

---

:: id=van-sts-12 kp=series-test-strategy d=4
? **From Stewart §11.7 #9.** Test the series for convergence or divergence.

$$\sum_{n=0}^{\infty} (-1)^n\frac{\pi^{2n}}{(2n)!}$$

1. Diverges, because $\pi^{2n}$ grows without bound
2. Converges absolutely by the ratio test, with $L = 0$
3. Diverges by the ratio test, with $L = \pi^2$
4. Converges conditionally by the alternating series test
5. The ratio test gives $L = 1$, so no conclusion

**Correct:** 2

**Solution:**
**Step:** Read the form: a factorial, so use the ratio test (on absolute values). Here $|a_n| = \dfrac{\pi^{2n}}{(2n)!}$.
**Step:** Replace $n$ by $n+1$: the top becomes $\pi^{2n+2}$ and the bottom $(2n+2)!$. The factorial goes up by **two** steps, $(2n+2)! = (2n+2)(2n+1)\cdot(2n)!$. So

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{\pi^{2n+2}}{\pi^{2n}}\cdot\frac{(2n)!}{(2n+2)!} = \frac{\pi^2}{(2n+2)(2n+1)}$$
**Step:** The top is a fixed number ($\pi^2 \approx 9.87$) and the bottom grows without bound, so the ratio tends to $0$. $L = 0 < 1$.
**Step:** So the series **converges absolutely** (option 2). Option 3 forgets the factorial. (Fun fact you will meet with Taylor series: this sum equals $\cos\pi = -1$.)

---

:: id=van-sts-13 kp=series-test-strategy d=4
? **From Stewart §11.7 #15.** Test the series for convergence or divergence.

$$\sum_{k=1}^{\infty} \frac{2^{k-1}\,3^{k+1}}{k^k}$$

1. Diverges, because $6^k$ grows without bound
2. Converges by the root test, with $L = 0$
3. Diverges by the root test, with $L = 6$
4. The root test gives $L = 1$, so no conclusion
5. Converges by the ratio test, with $L = \frac16$

**Correct:** 2

**Solution:**
**Step:** Read the form: the bottom $k^k$ is a $k$th power, which suggests the root test. First tidy the top: $2^{k-1}3^{k+1} = \frac{2^k}{2}\cdot 3\cdot 3^k = \frac32\cdot 6^k$. So $a_k = \frac32\cdot\left(\frac{6}{k}\right)^k$.
**Step:** Take the $k$th root:

$$\sqrt[k]{a_k} = \left(\frac32\right)^{1/k}\cdot\frac{6}{k}$$
**Step:** As $k \to \infty$, $\left(\frac32\right)^{1/k} \to \left(\frac32\right)^0 = 1$ (any fixed positive number to the power $\frac1k$ tends to $1$), and $\frac6k \to 0$. So $L = 1\cdot 0 = 0$.
**Step:** $L = 0 < 1$, so the series **converges** by the root test (option 2). Option 3 drops the $k$ in the base: the bottom is $k^k$, not a fixed number to the power $k$, and a growing base beats any fixed one.

---

:: id=van-sts-14 kp=series-test-strategy d=4
? **From Stewart §11.7 #17.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{1\cdot 3\cdot 5\cdots(2n-1)}{2\cdot 5\cdot 8\cdots(3n-1)}$$

1. Diverges, because the top and bottom both grow without bound
2. Converges by the ratio test, with $L = \frac23$
3. Diverges by the ratio test, with $L = \frac32$
4. The ratio test gives $L = 1$, so no conclusion
5. Converges by comparison with $\sum\frac1n$

**Correct:** 2

**Solution:**
**Step:** Read the form: products of $n$ factors on top and bottom. Going from $n$ to $n+1$ adds one factor to each, so the ratio test will cancel almost everything.
**Step:** Identify the new factors. On top, the next odd number after $2n - 1$ is $2n + 1$. On the bottom, the pattern $2, 5, 8, \dots$ goes up by $3$, so the next factor after $3n - 1$ is $3(n+1) - 1 = 3n + 2$. Hence

$$\frac{a_{n+1}}{a_n} = \frac{2n+1}{3n+2}$$
**Step:** Divide the top and the bottom by $n$: $\dfrac{2 + \frac1n}{3 + \frac2n} \to \dfrac23$.
**Step:** $L = \frac23 < 1$, so the series **converges** by the ratio test (option 2). Check with $n = 1$: $a_1 = \frac12$, $a_2 = \frac{1\cdot3}{2\cdot5} = \frac{3}{10}$, and $\frac{a_2}{a_1} = \frac35$, which matches $\frac{2\cdot1+1}{3\cdot1+2} = \frac35$.

---

:: id=van-sts-15 kp=series-test-strategy d=4
? **From Stewart §11.7 #20.** Test the series for convergence or divergence.

$$\sum_{k=1}^{\infty} \frac{\sqrt[3]{k} - 1}{k\left(\sqrt k + 1\right)}$$

1. Diverges by limit comparison with $\sum\frac1k$
2. Converges by limit comparison with $\sum\frac{1}{k^{7/6}}$, with $L = 1$
3. Converges by limit comparison with $\sum\frac{1}{k^{3/2}}$, with $L = 1$
4. Diverges by the nth-term test
5. The ratio test gives $L = 1$, so the series diverges

**Correct:** 2

**Solution:**
**Step:** Read the form: only roots and powers of $k$, so compare with a p-series. Count the powers. The top behaves like $k^{1/3}$. The bottom behaves like $k\cdot k^{1/2} = k^{3/2}$.
**Step:** Subtract the exponents: $\frac{k^{1/3}}{k^{3/2}} = k^{1/3 - 3/2} = k^{-7/6}$. So the benchmark is $b_k = \frac{1}{k^{7/6}}$, a p-series with $p = \frac76 > 1$, which converges.
**Step:** Limit comparison: multiply $a_k$ by $k^{7/6}$, using $k^{7/6} = k\cdot k^{1/6}$:

$$\frac{a_k}{b_k} = \frac{\left(k^{1/3} - 1\right)k^{1/6}}{\sqrt k + 1} = \frac{k^{1/2} - k^{1/6}}{k^{1/2} + 1}$$

Divide the top and the bottom by $k^{1/2}$: $\dfrac{1 - k^{-1/3}}{1 + k^{-1/2}} \to 1$.
**Step:** $L = 1$ is positive and finite, so the series **converges** like $\sum \frac{1}{k^{7/6}}$ (option 2). Option 3 forgot the root on top; option 5 treats "$L = 1$" as divergence, when it means no conclusion.

---

:: id=van-sts-16 kp=series-test-strategy d=4
? **From Stewart §11.7 #27.** Test the series for convergence or divergence.

$$\sum_{k=1}^{\infty} \frac{k\ln k}{(k+1)^3}$$

1. Diverges, because $\ln k$ grows without bound
2. Converges: $\frac{k\ln k}{(k+1)^3} < \frac{1}{k^{3/2}}$, using $\ln k < \sqrt k$
3. Diverges by limit comparison with $\sum\frac{1}{k^2}$
4. Converges by the ratio test, with $L = 0$
5. Diverges by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Read the form: powers of $k$ with a logarithm. Ignoring the log, the term behaves like $\frac{k}{k^3} = \frac{1}{k^2}$. The log grows, but more slowly than any power, so we expect convergence and look for a p-series bound with $p$ a bit less than $2$.
**Step:** First make the bottom smaller: $(k+1)^3 > k^3$, so $\dfrac{k\ln k}{(k+1)^3} < \dfrac{k\ln k}{k^3} = \dfrac{\ln k}{k^2}$.
**Step:** Now tame the logarithm with a power: $\ln k < \sqrt k$ for every $k \ge 1$ (the function $\frac{\ln x}{\sqrt x}$ never gets above $\frac2e \approx 0.74$). So

$$\frac{\ln k}{k^2} < \frac{\sqrt k}{k^2} = \frac{1}{k^{3/2}}$$
**Step:** $\sum\frac{1}{k^{3/2}}$ is a p-series with $p = \frac32 > 1$, so it converges. Our series is smaller term by term, so it **converges** (option 2).
**Step:** Option 3 would need the terms to be *bigger* than a divergent series, and $\sum \frac{1}{k^2}$ converges anyway. The trick worth remembering: trade $\ln k$ for a small power like $\sqrt k$, keeping $p$ above $1$.

---

:: id=van-sts-17 kp=series-test-strategy d=5
? **From Stewart §11.7 #10.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} n^2 e^{-n^3}$$

1. Diverges, because $n^2$ grows without bound
2. Converges by the ratio test, with $L = 0$
3. Converges by the ratio test, with $L = \frac1e$
4. Diverges by the ratio test, with $L = e$
5. The ratio test gives $L = 1$, so no conclusion

**Correct:** 2

**Solution:**
**Step:** Read the form: a power $n^2$ times an exponential with $n^3$ in the exponent. The exponential is the dominant piece, and the ratio test handles exponentials well. (Stewart also suggests the integral test here; the ratio test avoids integration.)
**Step:** Form the ratio and group the like pieces:

$$\frac{a_{n+1}}{a_n} = \left(\frac{n+1}{n}\right)^2 \cdot \frac{e^{-(n+1)^3}}{e^{-n^3}} = \left(\frac{n+1}{n}\right)^2 e^{\,n^3 - (n+1)^3}$$
**Step:** Simplify the exponent: $(n+1)^3 = n^3 + 3n^2 + 3n + 1$, so $n^3 - (n+1)^3 = -(3n^2 + 3n + 1)$. The ratio is $\left(\frac{n+1}{n}\right)^2 e^{-(3n^2+3n+1)}$.
**Step:** The first factor tends to $1$; the second is $e$ to a power that tends to $-\infty$, so it tends to $0$. Hence $L = 0$.
**Step:** $L = 0 < 1$, so the series **converges** (option 2). Option 3 treats $e^{-n^3}$ as if it were $e^{-n}$; with $n^3$ in the exponent, each step divides by a growing power of $e$, which drives the ratio to $0$.

---

:: id=van-sts-18 kp=series-test-strategy d=5
? **From Stewart Ch. 11 Review #22.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{\sqrt{n+1} - \sqrt{n-1}}{n}$$

1. Diverges by limit comparison with $\sum \frac1n$
2. Converges by limit comparison with $\sum\frac{1}{n^{3/2}}$, with $L = 1$
3. Diverges, because $\sqrt{n+1} \to \infty$
4. Converges, because it telescopes
5. The ratio test gives $L = 1$, so it diverges

**Correct:** 2

**Solution:**
**Step:** Read the form: the top is a difference of two nearly equal roots, which is hard to size up as it stands. The standard move is the conjugate. Multiply the top and the bottom by $\sqrt{n+1} + \sqrt{n-1}$:

$$\sqrt{n+1} - \sqrt{n-1} = \frac{(n+1) - (n-1)}{\sqrt{n+1} + \sqrt{n-1}} = \frac{2}{\sqrt{n+1} + \sqrt{n-1}}$$
**Step:** So the term is $a_n = \dfrac{2}{n\left(\sqrt{n+1} + \sqrt{n-1}\right)}$. The bracket behaves like $2\sqrt n$, so $a_n$ behaves like $\frac{2}{n\cdot 2\sqrt n} = \frac{1}{n^{3/2}}$. Benchmark: $b_n = \frac{1}{n^{3/2}}$, a convergent p-series.
**Step:** Limit comparison: multiply by $n^{3/2}$ and divide inside by $\sqrt n$:

$$\frac{a_n}{b_n} = \frac{2\sqrt n}{\sqrt{n+1} + \sqrt{n-1}} = \frac{2}{\sqrt{1 + \frac1n} + \sqrt{1 - \frac1n}} \longrightarrow \frac{2}{1 + 1} = 1$$
**Step:** $L = 1$ is positive and finite, so the series **converges** like $\sum\frac{1}{n^{3/2}}$ (option 2).
**Step:** Option 1 sizes the top as if it were constant; the conjugate shows it shrinks like $\frac{1}{\sqrt n}$. Option 4 is tempting but wrong: the division by $n$ stops the terms from telescoping.
