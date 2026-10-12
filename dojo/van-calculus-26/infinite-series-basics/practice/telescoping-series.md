:: id=van-tel-01 kp=telescoping-series d=1
? Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(\frac{1}{n^2} - \frac{1}{(n+1)^2}\right)$$

**Answer:** 1

**Solution:**
**Step:** The term is already a difference of the form $f(n) - f(n+1)$ with $f(n) = \frac{1}{n^2}$. That is the telescoping pattern: write out the partial sum and look for cancellation.
**Step:** Listing the terms for $n = 1, \dots, N$:

$$s_N = \left(1 - \tfrac14\right) + \left(\tfrac14 - \tfrac19\right) + \left(\tfrac19 - \tfrac{1}{16}\right) + \cdots + \left(\tfrac{1}{N^2} - \tfrac{1}{(N+1)^2}\right)$$

Each negative piece cancels the positive piece just after it, leaving $s_N = 1 - \dfrac{1}{(N+1)^2}$.
**Step:** As $N \to \infty$, $\frac{1}{(N+1)^2} \to 0$, so $s_N \to 1$. The series converges with sum $1$. Only the very first piece, $f(1) = 1$, survives at the start, because the shift is $1$.

---

:: id=van-tel-02 kp=telescoping-series d=2
? Find the sum of the series. Give an exact fraction.

$$\sum_{n=1}^{\infty} \left(\frac{1}{n+1} - \frac{1}{n+2}\right)$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** This is $f(n) - f(n+1)$ with $f(n) = \frac{1}{n+1}$, so it telescopes. The first surviving piece is $f(1)$, which here is $\frac12$, not $1$, because the fractions start at $\frac{1}{n+1}$.
**Step:** Writing out the partial sum:

$$s_N = \left(\tfrac12 - \tfrac13\right) + \left(\tfrac13 - \tfrac14\right) + \cdots + \left(\tfrac{1}{N+1} - \tfrac{1}{N+2}\right) = \frac12 - \frac{1}{N+2}$$
**Step:** The end piece $\frac{1}{N+2}$ tends to $0$, so the sum is $\frac12$. A common slip is to answer $1$ by reflex; the first term of the list decides the answer.

---

:: id=van-tel-03 kp=telescoping-series d=2
? **From Stewart §11.2 #46.** Find the sum of the series. Give an exact fraction.

$$\sum_{n=4}^{\infty} \left(\frac{1}{\sqrt n} - \frac{1}{\sqrt{n+1}}\right)$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The term is $f(n) - f(n+1)$ with $f(n) = \frac{1}{\sqrt n}$, so the partial sums telescope. The sum starts at $n = 4$, so the first piece is $f(4) = \frac{1}{\sqrt4}$.
**Step:** Write the partial sum from $n = 4$ to $N$:

$$s_N = \left(\tfrac{1}{\sqrt4} - \tfrac{1}{\sqrt5}\right) + \left(\tfrac{1}{\sqrt5} - \tfrac{1}{\sqrt6}\right) + \cdots + \left(\tfrac{1}{\sqrt N} - \tfrac{1}{\sqrt{N+1}}\right) = \frac{1}{\sqrt4} - \frac{1}{\sqrt{N+1}}$$
**Step:** As $N \to \infty$, $\sqrt{N+1} \to \infty$, so $\frac{1}{\sqrt{N+1}} \to 0$. The sum is $\frac{1}{\sqrt 4} = \frac12$. Note that $\sum \frac{1}{\sqrt n}$ alone diverges; it is the pairing into differences that makes this one converge.

---

:: id=van-tel-04 kp=telescoping-series d=3
? **From Stewart Ch. 11 Review #28.** Find the sum of the series. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{1}{n(n+3)}$$

**Answer:** \frac{11}{18}

**Solution:**
**Step:** A product of two linear factors in the bottom is the cue for partial fractions, which turn the term into a telescoping difference. Write $\frac{1}{n(n+3)} = \frac{A}{n} + \frac{B}{n+3}$, so $1 = A(n+3) + Bn$.
**Step:** Choose values of $n$ that kill one unknown. At $n = 0$: $1 = 3A$, so $A = \frac13$. At $n = -3$: $1 = -3B$, so $B = -\frac13$. Hence

$$\frac{1}{n(n+3)} = \frac13\left(\frac1n - \frac{1}{n+3}\right)$$
**Step:** The shift is $3$, so in the partial sum each $-\frac{1}{n+3}$ cancels a positive piece three places later. Three pieces survive at the start, $1, \frac12, \frac13$, and three at the end:

$$s_N = \frac13\left(1 + \frac12 + \frac13 - \frac{1}{N+1} - \frac{1}{N+2} - \frac{1}{N+3}\right)$$
**Step:** Each end piece tends to $0$, so the sum is $\frac13\left(1 + \frac12 + \frac13\right) = \frac13\cdot\frac{11}{6} = \frac{11}{18}$.
**Step:** Check the size: the first term is $\frac14$, the next $\frac{1}{10}$, then $\frac{1}{18}$, and these three already give about $0.41$; the answer $\frac{11}{18} \approx 0.61$ leaves room for the long tail. Forgetting the factor $\frac13$ would give $\frac{11}{6}$, which is the answer to $\sum \frac{3}{n(n+3)}$.

---

:: id=van-tel-05 kp=telescoping-series d=3
? **From Stewart §11.2 #43.** Find the sum of the series. Give an exact fraction.

$$\sum_{n=2}^{\infty} \frac{2}{n^2-1}$$

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Factor the bottom first: $n^2 - 1 = (n-1)(n+1)$. Two linear factors call for partial fractions: $\frac{2}{(n-1)(n+1)} = \frac{A}{n-1} + \frac{B}{n+1}$, so $2 = A(n+1) + B(n-1)$.
**Step:** At $n = 1$: $2 = 2A$, so $A = 1$. At $n = -1$: $2 = -2B$, so $B = -1$. Hence

$$\frac{2}{n^2-1} = \frac{1}{n-1} - \frac{1}{n+1}$$
**Step:** The two fractions are $2$ apart, so the shift is $2$. Starting at $n = 2$, the positive pieces are $\frac11, \frac12, \frac13, \dots$ and the negative pieces are $\frac13, \frac14, \dots$. The first two positive pieces survive:

$$s_N = 1 + \frac12 - \frac{1}{N} - \frac{1}{N+1}$$
**Step:** The end pieces tend to $0$, so the sum is $1 + \frac12 = \frac32$. The sum starts at $n = 2$ because the term is undefined at $n = 1$; that also means the first positive piece is $\frac{1}{2-1} = 1$.

---

:: id=van-tel-06 kp=telescoping-series d=3
? **From Stewart §11.2 #47.** Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(e^{1/n} - e^{1/(n+1)}\right)$$

**Answer:** e-1

**Solution:**
**Step:** The term is $f(n) - f(n+1)$ with $f(n) = e^{1/n}$, so the series telescopes, even though the pieces are exponentials rather than fractions.
**Step:** Writing out the partial sum, every middle piece cancels:

$$s_N = \left(e^{1} - e^{1/2}\right) + \left(e^{1/2} - e^{1/3}\right) + \cdots + \left(e^{1/N} - e^{1/(N+1)}\right) = e - e^{1/(N+1)}$$
**Step:** Find the limit of the end piece. As $N \to \infty$, the exponent $\frac{1}{N+1} \to 0$, and since $e^x$ is continuous, $e^{1/(N+1)} \to e^0 = 1$.
**Step:** So $s_N \to e - 1 \approx 1.718$, and the series converges with sum $e - 1$. The trap is to assume the end piece tends to $0$, as it did for fractions. Here it tends to $1$, so always compute its limit.

---

:: id=van-tel-07 kp=telescoping-series d=3
? **From Stewart Ch. 11 Review #29.** Find the sum of the series.

$$\sum_{n=1}^{\infty} \left[\tan^{-1}(n+1) - \tan^{-1} n\right]$$

**Answer:** \frac{\pi}{4}

**Solution:**
**Step:** The term is $f(n+1) - f(n)$ with $f(n) = \tan^{-1} n$. That is the telescoping pattern with the signs the other way round: now the *last* piece is positive and the *first* is negative.
**Step:** Write out the partial sum:

$$s_N = \left(\tan^{-1}2 - \tan^{-1}1\right) + \left(\tan^{-1}3 - \tan^{-1}2\right) + \cdots + \left(\tan^{-1}(N+1) - \tan^{-1}N\right) = \tan^{-1}(N+1) - \tan^{-1}1$$
**Step:** Take the limit. The graph of $\tan^{-1}$ levels off at $\frac{\pi}{2}$, so $\tan^{-1}(N+1) \to \frac{\pi}{2}$. Also $\tan^{-1} 1 = \frac{\pi}{4}$, because $\tan\frac{\pi}{4} = 1$.
**Step:** So the sum is $\frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}$. Every term is positive (because $\tan^{-1}$ is increasing), so a positive sum makes sense.

---

:: id=van-tel-08 kp=telescoping-series d=3
? **From Stewart §11.2 #14.** Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(\sin\frac1n - \sin\frac{1}{n+1}\right)$$

**Answer:** \sin 1

**Solution:**
**Step:** The term is $f(n) - f(n+1)$ with $f(n) = \sin\frac1n$, so the partial sums telescope.
**Step:** Everything in the middle cancels, leaving

$$s_N = \sin 1 - \sin\frac{1}{N+1}$$
**Step:** As $N \to \infty$, the angle $\frac{1}{N+1} \to 0$, and $\sin$ is continuous, so $\sin\frac{1}{N+1} \to \sin 0 = 0$.
**Step:** So the sum is $\sin 1 \approx 0.841$ (with $1$ in radians). Unlike the previous exponential example, the end piece here does tend to $0$, because $\sin 0 = 0$; always check what $f$ gives at the limit.

---

:: id=van-tel-09 kp=telescoping-series d=3
? Find the sum of the series.

$$\sum_{n=1}^{\infty} \frac{4}{(2n-1)(2n+1)}$$

**Answer:** 2

**Solution:**
**Step:** Two linear factors in the bottom: use partial fractions. Write $\frac{4}{(2n-1)(2n+1)} = \frac{A}{2n-1} + \frac{B}{2n+1}$, so $4 = A(2n+1) + B(2n-1)$.
**Step:** At $n = \frac12$: $4 = 2A$, so $A = 2$. At $n = -\frac12$: $4 = -2B$, so $B = -2$. Hence

$$\frac{4}{(2n-1)(2n+1)} = \frac{2}{2n-1} - \frac{2}{2n+1}$$
**Step:** Consecutive terms link up: the $-\frac{2}{2n+1}$ of one term cancels the $+\frac{2}{2(n+1)-1}$ of the next, because $2(n+1) - 1 = 2n + 1$. So the shift is $1$ (in terms of $n$), and

$$s_N = \frac{2}{1} - \frac{2}{2N+1}$$
**Step:** The end piece tends to $0$, so the sum is $2$. Check: the first terms are $\frac43, \frac{4}{15}, \frac{4}{35}$, adding to about $1.71$, and the rest close the gap to $2$.

---

:: id=van-tel-10 kp=telescoping-series d=3
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(\sqrt{n+1} - \sqrt{n}\right)$$

1. Convergent, with sum $1$
2. Convergent, because the terms tend to $0$
3. Divergent, because $s_N = \sqrt{N+1} - 1$ grows without bound
4. Convergent, with sum $\sqrt 2 - 1$
5. Divergent, because the terms tend to $1$

**Correct:** 3

**Solution:**
**Step:** The term is $f(n+1) - f(n)$ with $f(n) = \sqrt n$, so the partial sums telescope.
**Step:** Writing them out, all the middle pieces cancel:

$$s_N = \left(\sqrt2 - \sqrt1\right) + \left(\sqrt3 - \sqrt2\right) + \cdots + \left(\sqrt{N+1} - \sqrt N\right) = \sqrt{N+1} - 1$$
**Step:** As $N \to \infty$, $\sqrt{N+1} \to \infty$, so $s_N$ grows without bound and the series **diverges** (option 3).
**Step:** Option 2 is the trap. The terms do tend to $0$: multiplying by the conjugate, $\sqrt{n+1} - \sqrt n = \frac{1}{\sqrt{n+1} + \sqrt n}$, which shrinks. But they shrink like $\frac{1}{2\sqrt n}$, too slowly to add up to a finite total. Telescoping converges only when the end piece has a finite limit.

---

:: id=van-tel-11 kp=telescoping-series d=4
? **From Stewart §11.2 #44.** Determine whether the series is convergent or divergent by expressing $s_n$ as a telescoping sum.

$$\sum_{n=1}^{\infty} \ln\frac{n}{n+1}$$

1. Convergent, with sum $0$
2. Convergent, with sum $-\ln 2$
3. Divergent, because $s_N = -\ln(N+1) \to -\infty$
4. Convergent, because the terms tend to $\ln 1 = 0$
5. Divergent, because the terms tend to $-\infty$

**Correct:** 3

**Solution:**
**Step:** A log of a quotient splits into a difference: $\ln\frac{n}{n+1} = \ln n - \ln(n+1)$. That is $f(n) - f(n+1)$ with $f(n) = \ln n$, so the series telescopes.
**Step:** Write out the partial sum:

$$s_N = (\ln 1 - \ln 2) + (\ln 2 - \ln 3) + \cdots + \left(\ln N - \ln(N+1)\right) = \ln 1 - \ln(N+1)$$
**Step:** Since $\ln 1 = 0$, this is $s_N = -\ln(N+1)$.
**Step:** As $N \to \infty$, $\ln(N+1) \to \infty$, so $s_N \to -\infty$. The partial sums have no finite limit, so the series **diverges** (option 3).
**Step:** Option 4 is the classic mistake. The terms do tend to $\ln 1 = 0$, but that is not enough for convergence. Option 5 is wrong about the terms: it is the *partial sums* that tend to $-\infty$, not the terms.

---

:: id=van-tel-12 kp=telescoping-series d=4
? **From Stewart §11.2 #64.** The terms of the series below tend to $0$. Does the series converge?

$$\sum_{n=1}^{\infty} \ln\!\left(1 + \frac1n\right)$$

1. Yes, because the terms tend to $\ln 1 = 0$
2. Yes, with sum $\ln 2$
3. No, because $s_N = \ln(N+1)$ grows without bound
4. No, because the terms tend to $\ln 2$
5. Yes, because $\ln$ grows slowly

**Correct:** 3

**Solution:**
**Step:** Rewrite the inside as a single fraction: $1 + \frac1n = \frac{n+1}{n}$. Then the log of a quotient splits: $\ln\frac{n+1}{n} = \ln(n+1) - \ln n$, which telescopes.
**Step:** In the partial sum, each $\ln(n+1)$ cancels the $-\ln(n+1)$ of the next term:

$$s_N = (\ln 2 - \ln 1) + (\ln 3 - \ln 2) + \cdots + \left(\ln(N+1) - \ln N\right) = \ln(N+1)$$
**Step:** The terms do tend to $0$: as $n \to \infty$, $1 + \frac1n \to 1$, so $\ln\left(1 + \frac1n\right) \to \ln 1 = 0$.
**Step:** But $s_N = \ln(N+1) \to \infty$, so the series **diverges** (option 3). This is Stewart's point: like the harmonic series, it is a divergent series whose terms tend to $0$. Option 1 treats "terms tend to $0$" as a convergence test, which it is not.

---

:: id=van-tel-13 kp=telescoping-series d=4
? Find the sum of the series. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{1}{n(n+4)}$$

**Answer:** \frac{25}{48}

**Solution:**
**Step:** Use partial fractions to turn the product into a difference: $\frac{1}{n(n+4)} = \frac{A}{n} + \frac{B}{n+4}$, so $1 = A(n+4) + Bn$. At $n = 0$, $A = \frac14$; at $n = -4$, $B = -\frac14$.
**Step:** So $\dfrac{1}{n(n+4)} = \dfrac14\left(\dfrac1n - \dfrac{1}{n+4}\right)$. The two fractions are $4$ apart, so each negative piece cancels a positive piece four terms later, and four pieces survive at the start.
**Step:** The partial sum is

$$s_N = \frac14\left(1 + \frac12 + \frac13 + \frac14 - \frac{1}{N+1} - \frac{1}{N+2} - \frac{1}{N+3} - \frac{1}{N+4}\right)$$
**Step:** The four end pieces tend to $0$. The survivors add to $1 + \frac12 + \frac13 + \frac14 = \frac{12 + 6 + 4 + 3}{12} = \frac{25}{12}$, so the sum is $\frac14\cdot\frac{25}{12} = \frac{25}{48}$.
**Step:** The pattern to remember: a shift of $k$ leaves the first $k$ pieces. With Stewart's $\frac{1}{n(n+3)}$ that was three pieces; here it is four.

---

:: id=van-tel-14 kp=telescoping-series d=4
? Find the sum of the series. Give an exact fraction.

$$\sum_{n=2}^{\infty} \frac{1}{n(n+3)}$$

**Answer:** \frac{13}{36}

**Solution:**
**Step:** The partial fractions are the same as for Stewart's Review #28: $\dfrac{1}{n(n+3)} = \dfrac13\left(\dfrac1n - \dfrac{1}{n+3}\right)$. What changes is the starting index, $n = 2$.
**Step:** The shift is $3$, so the first three positive pieces survive. Starting at $n = 2$, those are $\frac12, \frac13, \frac14$ (not $1, \frac12, \frac13$).
**Step:** The end pieces tend to $0$, so

$$\sum_{n=2}^{\infty} \frac{1}{n(n+3)} = \frac13\left(\frac12 + \frac13 + \frac14\right) = \frac13\cdot\frac{6 + 4 + 3}{12} = \frac{13}{36}$$
**Step:** Check against the full sum: starting at $n = 1$ the answer is $\frac{11}{18} = \frac{22}{36}$, and the dropped first term is $\frac{1}{1\cdot 4} = \frac14 = \frac{9}{36}$. Indeed $\frac{22}{36} - \frac{9}{36} = \frac{13}{36}$.

---

:: id=van-tel-15 kp=telescoping-series d=5
? **From Stewart §11.2 #48.** Find the sum of the series. Give an exact fraction.

$$\sum_{n=2}^{\infty} \frac{1}{n^3-n}$$

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Factor the bottom completely: $n^3 - n = n(n^2 - 1) = (n-1)\,n\,(n+1)$. Three consecutive integers multiplied together.
**Step:** A neat way to split this: the difference of two "two-factor" fractions gives a three-factor one. Compute

$$\frac{1}{(n-1)n} - \frac{1}{n(n+1)} = \frac{(n+1) - (n-1)}{(n-1)n(n+1)} = \frac{2}{(n-1)n(n+1)}$$

So $\dfrac{1}{n^3 - n} = \dfrac12\left(\dfrac{1}{(n-1)n} - \dfrac{1}{n(n+1)}\right)$.
**Step:** That is $\frac12\left(g(n) - g(n+1)\right)$ with $g(n) = \frac{1}{(n-1)n}$, a shift of $1$. Starting at $n = 2$, only $g(2) = \frac{1}{1\cdot 2} = \frac12$ survives at the start:

$$s_N = \frac12\left(\frac12 - \frac{1}{N(N+1)}\right)$$
**Step:** The end piece $\frac{1}{N(N+1)}$ tends to $0$, so the sum is $\frac12\cdot\frac12 = \frac14$.
**Step:** The usual partial fractions also work: $\frac{1}{(n-1)n(n+1)} = \frac{1/2}{n-1} - \frac{1}{n} + \frac{1/2}{n+1}$. Then the cancellation runs across three terms at a time, which is harder to track. Pairing into $g(n) - g(n+1)$ keeps the bookkeeping simple.
**Step:** Check: the first terms are $\frac16, \frac{1}{24}, \frac{1}{60}$, which add to $0.225$, with a small tail left to reach $0.25$.
