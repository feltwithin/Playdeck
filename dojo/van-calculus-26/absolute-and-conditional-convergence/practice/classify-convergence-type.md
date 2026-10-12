:: id=van-cct-01 kp=classify-convergence-type d=1
? **From Stewart §11.6 #4.** Determine whether the series is absolutely convergent or conditionally convergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^n}{n^3+1}$$

1. Absolutely convergent, because $\sum \frac{1}{n^3+1}$ converges
2. Conditionally convergent, because it passes the alternating series test
3. Divergent, because the signs alternate
4. Conditionally convergent, because $\sum \frac{1}{n^3+1}$ diverges
5. Divergent by the nth-term test

**Correct:** 1

**Solution:**
**Step:** Always test the absolute values first. Here $|a_n| = \frac{1}{n^3+1}$, a series of positive terms.
**Step:** Compare with the p-series $\sum\frac{1}{n^3}$ ($p = 3 > 1$, convergent). Since $n^3 + 1 > n^3$, we have $\frac{1}{n^3+1} < \frac{1}{n^3}$, so $\sum|a_n|$ converges by the comparison test.
**Step:** The series of absolute values converges, so the series is **absolutely convergent** (option 1). It does also pass the alternating series test, but "conditional" is reserved for series whose absolute values diverge, so option 2 is wrong.

---

:: id=van-cct-02 kp=classify-convergence-type d=2
? **From Stewart §11.6 #2.** Determine whether the series is absolutely convergent or conditionally convergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{\sqrt n}$$

1. Absolutely convergent, because it is a p-series
2. Conditionally convergent: $\sum \frac{1}{\sqrt n}$ diverges, but the series passes the alternating series test
3. Divergent, because $\sum\frac{1}{\sqrt n}$ diverges
4. Absolutely convergent, because $\frac{1}{\sqrt n} \to 0$
5. Divergent by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Absolute values first: $|a_n| = \frac{1}{\sqrt n} = \frac{1}{n^{1/2}}$, a p-series with $p = \frac12 \le 1$. So $\sum |a_n|$ diverges, and the series is not absolutely convergent.
**Step:** Now test the original series. It alternates with $b_n = \frac{1}{\sqrt n}$, which decreases (a bigger root gives a smaller reciprocal) and tends to $0$.
**Step:** By the alternating series test the series converges. It converges, but not absolutely, so it is **conditionally convergent** (option 2). Option 3 is the most common slip: stopping after step 1 and calling the series divergent.

---

:: id=van-cct-03 kp=classify-convergence-type d=2
? **From Stewart §11.6 #3.** Determine whether the series is absolutely convergent or conditionally convergent.

$$\sum_{n=0}^{\infty} \frac{(-1)^n}{5n+1}$$

1. Absolutely convergent, by comparison with $\sum\frac{1}{5n}$
2. Divergent, because $\sum \frac{1}{5n+1}$ diverges
3. Conditionally convergent: $\sum \frac{1}{5n+1}$ diverges, but the series passes the alternating series test
4. Absolutely convergent by the ratio test
5. Divergent by the nth-term test

**Correct:** 3

**Solution:**
**Step:** Absolute values: $|a_n| = \frac{1}{5n+1}$, which behaves like $\frac{1}{5n}$. Limit comparison with $\frac1n$: $\frac{n}{5n+1} = \frac{1}{5 + 1/n} \to \frac15$, positive and finite. So $\sum |a_n|$ diverges like the harmonic series.
**Step:** Original series: it alternates with $b_n = \frac{1}{5n+1}$. The denominator grows, so $b_n$ decreases, and $b_n \to 0$.
**Step:** So the series converges by the alternating series test, but not absolutely: **conditionally convergent** (option 3). Option 1's benchmark $\sum \frac{1}{5n}$ diverges, so it cannot prove convergence; option 4 fails because the ratio test gives $L = 1$ here.

---

:: id=van-cct-04 kp=classify-convergence-type d=2
? **From Stewart Ch. 11 Review #24.** Determine whether the series is conditionally convergent, absolutely convergent, or divergent.

$$\sum_{n=1}^{\infty} (-1)^{n-1} n^{-3}$$

1. Conditionally convergent, because the signs alternate
2. Absolutely convergent, because $\sum n^{-3}$ is a p-series with $p = 3 > 1$
3. Divergent, because $n^{-3}$ is negative
4. Conditionally convergent, because $\sum n^{-3}$ diverges
5. Divergent by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Read the notation: $n^{-3} = \frac{1}{n^3}$, which is positive (option 3 misreads the negative exponent as a negative number).
**Step:** Absolute values: $|a_n| = \frac{1}{n^3}$, a p-series with $p = 3 > 1$, so $\sum |a_n|$ converges.
**Step:** So the series is **absolutely convergent** (option 2). Nothing more is needed: absolute convergence already implies convergence, so the alternating series test is not required.

---

:: id=van-cct-05 kp=classify-convergence-type d=2
? **From Stewart Ch. 11 Review #23.** Determine whether the series is conditionally convergent, absolutely convergent, or divergent.

$$\sum_{n=1}^{\infty} (-1)^{n-1} n^{-1/3}$$

1. Absolutely convergent, because $n^{-1/3} \to 0$
2. Divergent, because $\sum n^{-1/3}$ diverges
3. Conditionally convergent: $\sum n^{-1/3}$ diverges, but the series passes the alternating series test
4. Absolutely convergent, because it is a p-series
5. Divergent by the nth-term test

**Correct:** 3

**Solution:**
**Step:** Rewrite: $n^{-1/3} = \frac{1}{n^{1/3}} = \frac{1}{\sqrt[3]{n}}$.
**Step:** Absolute values: $\sum \frac{1}{n^{1/3}}$ is a p-series with $p = \frac13 \le 1$, so it diverges. Not absolutely convergent.
**Step:** Original series: it alternates with $b_n = \frac{1}{\sqrt[3]n}$, which decreases (the cube root grows) and tends to $0$. By the alternating series test it converges.
**Step:** Convergent, but not absolutely: **conditionally convergent** (option 3). Compare with Review #24 ($n^{-3}$, absolutely convergent): the only difference is whether $p$ is above or below $1$.

---

:: id=van-cct-06 kp=classify-convergence-type d=3
? **From Stewart §11.6 #5.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{\sin n}{2^n}$$

1. Divergent, because $\sin n$ has no limit
2. Absolutely convergent: $\left|\frac{\sin n}{2^n}\right| \le \left(\frac12\right)^n$ and that geometric series converges
3. Conditionally convergent by the alternating series test
4. The tests cannot decide, because the signs are irregular
5. Absolutely convergent by the ratio test, with $L = \frac{\sin 1}{2}$

**Correct:** 2

**Solution:**
**Step:** The signs of $\sin n$ follow no simple pattern ($\sin 1 > 0$, $\sin 4 < 0$, $\sin 5 < 0$, $\sin 7 > 0, \dots$), so the series is not alternating and option 3 is wrong. Irregular signs are exactly when absolute convergence helps.
**Step:** Take absolute values. Since $|\sin n| \le 1$,

$$\left|\frac{\sin n}{2^n}\right| \le \frac{1}{2^n} = \left(\frac12\right)^n$$
**Step:** $\sum \left(\frac12\right)^n$ is geometric with ratio $\frac12$, so it converges. By the comparison test, $\sum \left|\frac{\sin n}{2^n}\right|$ converges.
**Step:** So the series is **absolutely convergent**, and therefore convergent (option 2). Option 5 is wrong because $\left|\frac{a_{n+1}}{a_n}\right| = \frac12\left|\frac{\sin(n+1)}{\sin n}\right|$ has no limit; the comparison with a geometric series avoids that problem.

---

:: id=van-cct-07 kp=classify-convergence-type d=3
? **From Stewart Ch. 11 Review #17.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{\cos 3n}{1 + (1.2)^n}$$

1. Divergent, because $\cos 3n$ has no limit
2. Convergent by the alternating series test
3. Absolutely convergent: $\left|a_n\right| \le \left(\frac56\right)^n$ and that geometric series converges
4. Divergent, because $(1.2)^n$ grows
5. The comparison test cannot be used, because some terms are negative

**Correct:** 3

**Solution:**
**Step:** The factor $\cos 3n$ changes sign irregularly, so the series is neither positive nor alternating. The plan is to prove **absolute** convergence, which implies convergence. (Option 5 is right that the comparison test needs positive terms; that is why we apply it to $|a_n|$.)
**Step:** Bound the absolute value. Since $|\cos 3n| \le 1$, and dropping the $1$ makes the bottom smaller (so the fraction bigger),

$$\left|\frac{\cos 3n}{1 + (1.2)^n}\right| \le \frac{1}{1 + (1.2)^n} < \frac{1}{(1.2)^n}$$
**Step:** Rewrite the benchmark as a geometric series: $\frac{1}{(1.2)^n} = \left(\frac{1}{1.2}\right)^n = \left(\frac56\right)^n$. Its ratio is $\frac56 < 1$, so it converges.
**Step:** By the comparison test $\sum|a_n|$ converges, so the series is **absolutely convergent**, hence convergent (option 3).
**Step:** Option 4 sees $(1.2)^n$ growing and forgets it is in the denominator: a growing denominator is what makes the terms small. Option 1 is a non-reason: $\cos 3n$ has no limit, but it is bounded, and that is all we need.

---

:: id=van-cct-08 kp=classify-convergence-type d=3
? **From Stewart §11.6 #6.** Determine whether the series is absolutely convergent or conditionally convergent.

$$\sum_{n=1}^{\infty} (-1)^{n-1}\frac{n}{n^2+4}$$

1. Absolutely convergent, by comparison with $\sum\frac{1}{n^2}$
2. Conditionally convergent: $\sum \frac{n}{n^2+4}$ diverges, but the series passes the alternating series test
3. Divergent, because $\sum \frac{n}{n^2+4}$ diverges
4. Absolutely convergent by the ratio test
5. Divergent by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Absolute values: $|a_n| = \frac{n}{n^2+4}$ behaves like $\frac{n}{n^2} = \frac1n$. Limit comparison with $\frac1n$: $\frac{n^2}{n^2+4} = \frac{1}{1 + 4/n^2} \to 1$. So $\sum |a_n|$ diverges like the harmonic series.
**Step:** Original series: $b_n = \frac{n}{n^2+4} \to 0$ (divide by $n^2$). For the decrease, $f(x) = \frac{x}{x^2+4}$ has $f'(x) = \frac{4 - x^2}{(x^2+4)^2}$, which is negative for $x > 2$, so $b_n$ decreases from $n = 2$ on.
**Step:** By the alternating series test the series converges. It converges, but not absolutely: **conditionally convergent** (option 2).
**Step:** Option 1 uses a benchmark that is too small: $\frac{n}{n^2+4}$ is not below $\frac{1}{n^2}$ (at $n = 2$, $\frac{2}{8} = \frac14$ equals $\frac14$, and for $n = 3$, $\frac{3}{13} > \frac19$).

---

:: id=van-cct-09 kp=classify-convergence-type d=3
? **From Stewart §11.6 #33.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{(-9)^n}{n\,10^{n+1}}$$

1. Divergent, because $9^n$ grows without bound
2. Conditionally convergent by the alternating series test
3. Absolutely convergent by the ratio test, with $L = \frac{9}{10}$
4. Divergent by the ratio test, with $L = \frac{10}{9}$
5. The ratio test gives $L = 1$, so no conclusion

**Correct:** 3

**Solution:**
**Step:** Exponentials with a power of $n$: use the ratio test, which works with absolute values and so tests absolute convergence directly. Here $|a_n| = \dfrac{9^n}{n\,10^{n+1}}$.
**Step:** Form the ratio and group the like pieces:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{9^{n+1}}{9^n}\cdot\frac{10^{n+1}}{10^{n+2}}\cdot\frac{n}{n+1} = \frac{9}{10}\cdot\frac{n}{n+1}$$
**Step:** Since $\frac{n}{n+1} \to 1$, $L = \frac{9}{10} < 1$.
**Step:** The ratio test with $L < 1$ gives **absolute** convergence (option 3). Option 2 is not wrong that it converges, but the ratio test shows more: even $\sum |a_n|$ converges, so the convergence is absolute, not conditional.

---

:: id=van-cct-10 kp=classify-convergence-type d=4
? **From Stewart §11.6 #36.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{\sin\left(\frac{n\pi}{6}\right)}{1 + n\sqrt n}$$

1. Absolutely convergent: $|a_n| \le \frac{1}{n^{3/2}}$ and $\sum\frac{1}{n^{3/2}}$ converges
2. Conditionally convergent by the alternating series test
3. Divergent, because $\sin\left(\frac{n\pi}{6}\right)$ has no limit
4. Conditionally convergent, because some terms are $0$
5. Divergent, because $\sum \frac{1}{\sqrt n}$ diverges

**Correct:** 1

**Solution:**
**Step:** The top $\sin\left(\frac{n\pi}{6}\right)$ cycles through $\frac12, \frac{\sqrt3}{2}, 1, \frac{\sqrt3}{2}, \frac12, 0, -\frac12, \dots$, six positive-or-zero values then six negative-or-zero values. That is not a simple alternation, so option 2 does not apply. Go for absolute convergence.
**Step:** Bound the absolute value using $|\sin x| \le 1$, then make the bottom smaller by dropping the $1$:

$$\left|\frac{\sin\left(\frac{n\pi}{6}\right)}{1 + n\sqrt n}\right| \le \frac{1}{1 + n^{3/2}} < \frac{1}{n^{3/2}}$$

using $n\sqrt n = n^{3/2}$.
**Step:** $\sum \frac{1}{n^{3/2}}$ is a p-series with $p = \frac32 > 1$, so it converges. By the comparison test, $\sum |a_n|$ converges.
**Step:** So the series is **absolutely convergent** (option 1). Option 5 got the power wrong: $n\sqrt n$ is $n^{3/2}$, not $n^{1/2}$. Option 4's zero terms are harmless; they do not affect any test.

---

:: id=van-cct-11 kp=classify-convergence-type d=4
? **From Stewart §11.6 #37.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^n \arctan n}{n^2}$$

1. Conditionally convergent, because $\arctan n$ does not tend to $0$
2. Absolutely convergent: $|a_n| \le \frac{\pi/2}{n^2}$ and $\sum\frac{\pi/2}{n^2}$ converges
3. Divergent, because $\arctan n \to \frac{\pi}{2}$
4. Conditionally convergent by the alternating series test only
5. Divergent by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Absolute values first: $|a_n| = \dfrac{\arctan n}{n^2}$. The top is bounded: $\arctan n$ lies between $0$ and $\frac{\pi}{2}$ for $n \ge 1$.
**Step:** Replace the top by its upper bound to get a convergent benchmark:

$$\frac{\arctan n}{n^2} < \frac{\pi/2}{n^2} = \frac{\pi}{2}\cdot\frac{1}{n^2}$$

and $\sum \frac{\pi}{2n^2}$ is a constant times a p-series with $p = 2$, so it converges.
**Step:** By the comparison test, $\sum |a_n|$ converges, so the series is **absolutely convergent** (option 2).
**Step:** Options 1 and 3 misapply a true fact. $\arctan n \to \frac{\pi}{2}$, but that is only the numerator; the full term $\frac{\arctan n}{n^2}$ tends to $0$. A bounded factor never changes the verdict of a comparison.

---

:: id=van-cct-12 kp=classify-convergence-type d=4
? **From Stewart §11.6 #31.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=2}^{\infty} \frac{(-1)^n}{\ln n}$$

1. Absolutely convergent, because $\ln n \to \infty$
2. Divergent, because $\sum \frac{1}{\ln n}$ diverges
3. Conditionally convergent: $\sum \frac{1}{\ln n}$ diverges, but the series passes the alternating series test
4. Absolutely convergent by the ratio test
5. Divergent by the nth-term test

**Correct:** 3

**Solution:**
**Step:** Absolute values: $|a_n| = \frac{1}{\ln n}$. Compare with the harmonic series. Since $\ln n < n$ for every $n \ge 2$ (the logarithm grows far more slowly than $n$), we get

$$\frac{1}{\ln n} > \frac1n$$
**Step:** $\sum\frac1n$ diverges, and our absolute values are bigger, so $\sum \frac{1}{\ln n}$ diverges by the comparison test. Not absolutely convergent.
**Step:** Original series: it alternates with $b_n = \frac{1}{\ln n}$. Since $\ln$ is increasing, $b_n$ decreases, and since $\ln n \to \infty$, $b_n \to 0$. So it converges by the alternating series test.
**Step:** Convergent but not absolutely: **conditionally convergent** (option 3). Option 1 confuses $b_n \to 0$ with $\sum b_n$ converging; option 4 fails because the ratio $\frac{\ln n}{\ln(n+1)} \to 1$.

---

:: id=van-cct-13 kp=classify-convergence-type d=4
? **From Stewart Ch. 11 Review #25.** Determine whether the series is conditionally convergent, absolutely convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^n (n+1)\, 3^n}{2^{2n+1}}$$

1. Divergent, because $3^n$ grows without bound
2. Conditionally convergent by the alternating series test
3. Absolutely convergent by the ratio test, with $L = \frac34$
4. Divergent by the ratio test, with $L = \frac32$
5. Absolutely convergent by the ratio test, with $L = \frac38$

**Correct:** 3

**Solution:**
**Step:** Exponentials and a power: use the ratio test on the absolute values. First untangle the bottom: $2^{2n+1} = 2\cdot 4^n$. So $|a_n| = \dfrac{(n+1)\,3^n}{2\cdot 4^n}$.
**Step:** Form the ratio:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+2)\,3^{n+1}}{2\cdot 4^{n+1}}\cdot\frac{2\cdot 4^n}{(n+1)\,3^n} = \frac34\cdot\frac{n+2}{n+1}$$
**Step:** Since $\frac{n+2}{n+1} \to 1$, $L = \frac34 < 1$.
**Step:** So $\sum |a_n|$ converges, and the series is **absolutely convergent** (option 3).
**Step:** Option 4 reads the bottom as $2^n$ instead of $4^n$; the exponent $2n$ is what turns the base into $4$. Option 5 forgot that the constant factor $2$ cancels in the ratio and does not change $L$.

---

:: id=van-cct-14 kp=classify-convergence-type d=4
? **From Stewart Ch. 11 Review #26.** Determine whether the series is conditionally convergent, absolutely convergent, or divergent.

$$\sum_{n=2}^{\infty} \frac{(-1)^n \sqrt n}{\ln n}$$

1. Conditionally convergent by the alternating series test
2. Absolutely convergent, because $\ln n$ grows
3. Divergent by the nth-term test, because $\frac{\sqrt n}{\ln n} \to \infty$
4. Conditionally convergent, because $\sum \frac{\sqrt n}{\ln n}$ diverges
5. Absolutely convergent by the ratio test

**Correct:** 3

**Solution:**
**Step:** Before any test, ask whether the terms shrink at all. The size is $b_n = \frac{\sqrt n}{\ln n}$: the top grows like a power and the bottom like a logarithm, and powers beat logarithms.
**Step:** Confirm with L'Hôpital on $\frac{\sqrt x}{\ln x}$ (an $\frac{\infty}{\infty}$ form):

$$\frac{\frac{1}{2\sqrt x}}{\frac1x} = \frac{x}{2\sqrt x} = \frac{\sqrt x}{2} \longrightarrow \infty$$
**Step:** So $b_n \to \infty$, and the terms $(-1)^n b_n$ swing with ever larger size. They do not tend to $0$, so the series is **divergent** by the nth-term test (option 3).
**Step:** Options 1 and 4 jump to the alternating series test, which cannot apply when $b_n \not\to 0$. Checking the size of the terms first saves a wasted test.

---

:: id=van-cct-15 kp=classify-convergence-type d=5
? **From Stewart §11.7 #14.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{\sin 2n}{1 + 2^n}$$

1. Divergent, because $\sin 2n$ has no limit
2. Absolutely convergent: $\left|a_n\right| < \left(\frac12\right)^n$, a convergent geometric series
3. Conditionally convergent by the alternating series test
4. Absolutely convergent by the ratio test, with $L = \frac12$
5. Divergent, because $2^n$ grows

**Correct:** 2

**Solution:**
**Step:** The signs of $\sin 2n$ are irregular ($\sin 2 > 0$, $\sin 4 < 0$, $\sin 6 < 0$, $\sin 8 > 0, \dots$), so the series is not alternating and option 3 cannot apply. Irregular signs call for absolute convergence.
**Step:** Bound the absolute value. Since $|\sin 2n| \le 1$, and dropping the $1$ makes the denominator smaller,

$$\left|\frac{\sin 2n}{1 + 2^n}\right| \le \frac{1}{1 + 2^n} < \frac{1}{2^n} = \left(\frac12\right)^n$$
**Step:** $\sum \left(\frac12\right)^n$ is geometric with ratio $\frac12$, so it converges. By the comparison test, $\sum |a_n|$ converges.
**Step:** So the series is **absolutely convergent**, and therefore convergent (option 2).
**Step:** Option 4 has a plausible number but an invalid method: the ratio $\left|\frac{a_{n+1}}{a_n}\right|$ contains $\left|\frac{\sin(2n+2)}{\sin 2n}\right|$, which has no limit. When a bounded oscillating factor is present, compare instead of taking ratios. This is the same pattern as Review #17.
