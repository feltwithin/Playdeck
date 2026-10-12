:: id=van-dct-01 kp=direct-comparison-test d=1
? **From Stewart §11.4 #3.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{n^3+8}$$

1. Converges, because the terms tend to $0$
2. Converges: $\frac{1}{n^3+8} \le \frac{1}{n^3}$ and $\sum \frac{1}{n^3}$ converges
3. Diverges: $\frac{1}{n^3+8} \le \frac{1}{n}$ and $\sum \frac{1}{n}$ diverges
4. Diverges, because the terms tend to $\frac18$
5. Converges: $\frac{1}{n^3+8} \ge \frac{1}{n^4}$ and $\sum \frac{1}{n^4}$ converges

**Correct:** 2

**Solution:**
**Step:** The terms are positive and look like a p-series: in the bottom, $n^3$ dominates the $+8$. So the benchmark is $b_n = \frac{1}{n^3}$, a p-series with $p = 3 > 1$, which converges. We expect convergence, so we must show $a_n$ is **smaller** than $b_n$.
**Step:** Adding $8$ makes the denominator bigger: $n^3 + 8 > n^3$. A bigger denominator gives a smaller fraction, so $\dfrac{1}{n^3+8} < \dfrac{1}{n^3}$ for every $n \ge 1$.
**Step:** Each term is smaller than the matching term of a convergent series, so by the comparison test the series **converges** (option 2). Options 3 and 5 use the useless directions: smaller than divergent, or bigger than convergent, proves nothing either way.

---

:: id=van-dct-02 kp=direct-comparison-test d=1
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{n^2+5n}$$

1. Converges: $\frac{1}{n^2+5n} \le \frac{1}{n^2}$ and $\sum \frac{1}{n^2}$ converges
2. Diverges: $\frac{1}{n^2+5n} \ge \frac{1}{6n^2}$
3. Diverges: $\frac{1}{n^2+5n} \le \frac{1}{5n}$ and $\sum \frac{1}{5n}$ diverges
4. Converges, because the terms tend to $0$
5. Diverges, because the bottom contains a linear term $5n$

**Correct:** 1

**Solution:**
**Step:** The dominant piece of the bottom is $n^2$, so the term behaves like $\frac{1}{n^2}$, a p-series with $p = 2 > 1$. We expect convergence, so we look for $a_n \le \frac{1}{n^2}$.
**Step:** For $n \ge 1$, $5n > 0$, so $n^2 + 5n > n^2$. The bigger denominator makes the fraction smaller: $\dfrac{1}{n^2+5n} < \dfrac{1}{n^2}$.
**Step:** Smaller than a convergent p-series, so the series **converges** by the comparison test (option 1). Option 4 has the right verdict but a reason that proves nothing: terms tending to $0$ is necessary for convergence, never sufficient.

---

:: id=van-dct-03 kp=direct-comparison-test d=2
? **From Stewart §11.4 #5.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n+1}{n\sqrt{n}}$$

1. Converges: $\frac{n+1}{n\sqrt n} \le \frac{2}{n^{3/2}}$
2. Converges, because the terms tend to $0$
3. Diverges: $\frac{n+1}{n\sqrt n} \ge \frac{1}{\sqrt n}$ and $\sum \frac{1}{\sqrt n}$ diverges
4. Diverges, because the terms tend to $1$
5. Converges: $\frac{n+1}{n\sqrt n} \le \frac{1}{\sqrt n}$ and the terms shrink

**Correct:** 3

**Solution:**
**Step:** Dominant parts: the top behaves like $n$ and the bottom is $n\sqrt n = n^{3/2}$, so the term behaves like $\frac{n}{n^{3/2}} = \frac{1}{n^{1/2}}$. That is a p-series with $p = \frac12 \le 1$, which diverges. We expect divergence, so we need $a_n$ to be **bigger** than $\frac{1}{\sqrt n}$.
**Step:** Make the top smaller by dropping the $+1$: $n + 1 > n$. So

$$\frac{n+1}{n\sqrt n} > \frac{n}{n\sqrt n} = \frac{1}{\sqrt n}$$
**Step:** Each term is bigger than the matching term of the divergent series $\sum \frac{1}{\sqrt n}$, so by the comparison test the series **diverges** (option 3). Option 1 contains a false inequality: $\frac{n+1}{n^{3/2}} \le \frac{2}{n^{3/2}}$ would need $n + 1 \le 2$, which fails for every $n \ge 2$. Its benchmark $n^{-3/2}$ also ignores that the top grows like $n$.

---

:: id=van-dct-04 kp=direct-comparison-test d=2
? **From Stewart §11.4 #28.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{e^{1/n}}{n}$$

1. Converges, because $e^{1/n} \to 1$
2. Diverges: $\frac{e^{1/n}}{n} \ge \frac{1}{n}$ and $\sum \frac1n$ diverges
3. Converges: $\frac{e^{1/n}}{n} \le \frac{e}{n}$
4. Diverges, because the terms tend to $e$
5. Converges: $\frac{e^{1/n}}{n} \le \frac{e}{n^2}$

**Correct:** 2

**Solution:**
**Step:** The factor $e^{1/n}$ is bounded: as $n$ runs over $1, 2, 3, \dots$, the exponent $\frac1n$ lies between $0$ and $1$, so $1 < e^{1/n} \le e$. A bounded factor does not change the type of series, so the benchmark is $\frac1n$, the harmonic series, which diverges. We need $a_n \ge \frac1n$.
**Step:** Use the lower bound $e^{1/n} > 1$ (any positive power of $e$ is more than $1$). Then $\dfrac{e^{1/n}}{n} > \dfrac{1}{n}$ for every $n$.
**Step:** Bigger than a divergent series, so the series **diverges** by the comparison test (option 2). Option 3 is a true inequality used in the useless direction: smaller than the divergent $\sum \frac{e}{n}$ proves nothing.

---

:: id=van-dct-05 kp=direct-comparison-test d=2
? **From Stewart §11.4 #9.** Determine whether the series converges or diverges.

$$\sum_{k=1}^{\infty} \frac{\ln k}{k}$$

1. Converges, because $\ln k$ grows more slowly than $k$
2. Converges: $\frac{\ln k}{k} \le \frac{1}{k^2}$
3. Diverges: $\frac{\ln k}{k} \ge \frac{1}{k}$ for $k \ge 3$, and $\sum \frac1k$ diverges
4. Diverges, because the terms do not tend to $0$
5. Converges, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** The term is $\frac1k$ multiplied by $\ln k$, and $\ln k$ grows (slowly) without bound. So the term is a bit *bigger* than the harmonic term $\frac1k$, which suggests divergence. We need $\frac{\ln k}{k} \ge \frac1k$.
**Step:** That inequality holds exactly when $\ln k \ge 1$, that is when $k \ge e \approx 2.72$. So for every $k \ge 3$ we have $\dfrac{\ln k}{k} > \dfrac{1}{k}$.
**Step:** The first two terms ($k = 1, 2$) do not affect whether a series converges, only its sum. From $k = 3$ on, the series is bigger than the divergent harmonic series, so it **diverges** (option 3).
**Step:** Option 1 is the trap: $\ln k$ growing more slowly than $k$ only tells us the terms tend to $0$, which is not enough. The comparison with $\frac1k$ is what decides it.

---

:: id=van-dct-06 kp=direct-comparison-test d=2
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{2^n+n}$$

1. Converges: $\frac{1}{2^n+n} \le \left(\frac12\right)^n$ and $\sum \left(\frac12\right)^n$ converges
2. Diverges: $\frac{1}{2^n+n} \le \frac1n$ and $\sum \frac1n$ diverges
3. Converges, because it is a geometric series with ratio $\frac12$
4. Diverges: $\frac{1}{2^n+n} \ge \frac{1}{2^{n+1}}$
5. Converges, because the terms tend to $0$

**Correct:** 1

**Solution:**
**Step:** In the bottom, the exponential $2^n$ dominates the linear $n$. So the benchmark is $\frac{1}{2^n} = \left(\frac12\right)^n$, a geometric series with ratio $\frac12$, which converges. We need $a_n \le \left(\frac12\right)^n$.
**Step:** Since $n > 0$, the denominator $2^n + n$ is bigger than $2^n$, and so $\dfrac{1}{2^n+n} < \dfrac{1}{2^n}$.
**Step:** Smaller than a convergent geometric series, so the series **converges** (option 1). Option 3 is the trap: the series itself is not geometric (the ratio of consecutive terms is not constant). It only sits below one.

---

:: id=van-dct-07 kp=direct-comparison-test d=3
? **From Stewart §11.4 #4.** Determine whether the series converges or diverges.

$$\sum_{n=2}^{\infty} \frac{1}{\sqrt n - 1}$$

1. Converges, because the terms tend to $0$
2. Converges: $\frac{1}{\sqrt n - 1} \le \frac{1}{\sqrt n}$
3. Diverges: $\frac{1}{\sqrt n - 1} \ge \frac{1}{\sqrt n}$ and $\sum \frac{1}{\sqrt n}$ diverges
4. Diverges, because the terms tend to $1$
5. Converges: $\frac{1}{\sqrt n - 1} \le \frac{1}{n^2}$

**Correct:** 3

**Solution:**
**Step:** First notice why the sum starts at $n = 2$: at $n = 1$ the bottom $\sqrt1 - 1$ is $0$. From $n = 2$ on every term is positive, so the comparison test applies.
**Step:** Find the benchmark. In the bottom, $\sqrt n$ dominates the $-1$, so the term behaves like $\frac{1}{\sqrt n} = \frac{1}{n^{1/2}}$, a p-series with $p = \frac12 \le 1$, which diverges. We expect divergence and need $a_n$ **bigger** than $\frac{1}{\sqrt n}$.
**Step:** Here the inequality comes out the right way by itself. Subtracting $1$ makes the denominator *smaller*: $\sqrt n - 1 < \sqrt n$. A smaller (positive) denominator gives a bigger fraction:

$$\frac{1}{\sqrt n - 1} > \frac{1}{\sqrt n} \quad \text{for } n \ge 2$$
**Step:** Bigger than the divergent $\sum \frac{1}{\sqrt n}$, so by the comparison test the series **diverges** (option 3).
**Step:** Compare this with $\frac{1}{\sqrt n + 1}$, where the $+1$ would make the fraction *smaller* than $\frac{1}{\sqrt n}$ and the direct comparison would fail. A minus sign in the denominator helps when proving divergence; a plus sign helps when proving convergence.

---

:: id=van-dct-08 kp=direct-comparison-test d=3
? **From Stewart §11.4 #7.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{9^n}{3+10^n}$$

1. Diverges, because $9^n$ grows without bound
2. Converges: $\frac{9^n}{3+10^n} \le \left(\frac{9}{10}\right)^n$ and $\sum \left(\frac{9}{10}\right)^n$ converges
3. Diverges: $\frac{9^n}{3+10^n} \ge \left(\frac{9}{10}\right)^n$ and the ratio is close to $1$
4. Converges: $\frac{9^n}{3+10^n} \le \frac{9^n}{3}$
5. Diverges, because the terms tend to $\frac{9}{10}$

**Correct:** 2

**Solution:**
**Step:** An exponential over an exponential is the cue for a **geometric** benchmark. Keeping the dominant parts, $10^n$ beats the $3$ in the bottom, so the term behaves like $\frac{9^n}{10^n} = \left(\frac{9}{10}\right)^n$, a geometric series with ratio $\frac{9}{10}$.
**Step:** The ratio has size $\frac{9}{10} < 1$, so the geometric series $\sum \left(\frac{9}{10}\right)^n$ converges. We expect convergence and need $a_n \le \left(\frac{9}{10}\right)^n$.
**Step:** Adding $3$ makes the denominator bigger, $3 + 10^n > 10^n$, so

$$\frac{9^n}{3+10^n} < \frac{9^n}{10^n} = \left(\frac{9}{10}\right)^n$$
**Step:** Smaller than a convergent geometric series, so by the comparison test the series **converges** (option 2).
**Step:** Option 4 uses a true inequality but a useless benchmark: $\sum \frac{9^n}{3}$ diverges, and being smaller than it proves nothing. And the terms do not tend to $\frac{9}{10}$ (option 5); they tend to $0$, because $\left(\frac{9}{10}\right)^n \to 0$.

---

:: id=van-dct-09 kp=direct-comparison-test d=3
? **From Stewart §11.4 #8.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{6^n}{5^n-1}$$

1. Converges: $\frac{6^n}{5^n-1} \le \left(\frac65\right)^n$
2. Converges, because it is close to a geometric series
3. Diverges: $\frac{6^n}{5^n-1} \ge \left(\frac65\right)^n$ and $\sum \left(\frac65\right)^n$ diverges
4. Diverges: $\frac{6^n}{5^n-1} \le \left(\frac65\right)^n$ and $\sum \left(\frac65\right)^n$ diverges
5. Converges, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** Exponential over exponential again, so use a geometric benchmark. The $-1$ is negligible next to $5^n$, so the term behaves like $\frac{6^n}{5^n} = \left(\frac65\right)^n$, a geometric series with ratio $\frac65$.
**Step:** The ratio has size $\frac65 \ge 1$, so $\sum \left(\frac65\right)^n$ diverges. We expect divergence and need $a_n$ **bigger** than $\left(\frac65\right)^n$.
**Step:** Subtracting $1$ makes the denominator smaller, $5^n - 1 < 5^n$ (and still positive for $n \ge 1$), and a smaller denominator gives a bigger fraction:

$$\frac{6^n}{5^n - 1} > \frac{6^n}{5^n} = \left(\frac65\right)^n$$
**Step:** Bigger than a divergent series, so by the comparison test the series **diverges** (option 3). Option 4 has the right verdict but the wrong inequality, and an inequality in that direction would prove nothing anyway.
**Step:** A second route: the terms themselves grow without bound, because $\left(\frac65\right)^n \to \infty$, so the nth-term test also shows divergence. Either argument earns the marks.

---

:: id=van-dct-10 kp=direct-comparison-test d=3
? **From Stewart §11.4 #13.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1+\cos n}{e^n}$$

1. Converges: $\frac{1+\cos n}{e^n} \le \frac{2}{e^n}$ and $\sum 2\left(\frac1e\right)^n$ converges
2. Diverges, because $\cos n$ does not have a limit
3. Diverges: $\frac{1+\cos n}{e^n} \ge \frac{1}{e^n}$
4. Converges: it is a geometric series with ratio $\frac{\cos 1}{e}$
5. The comparison test cannot be used, because some terms are $0$

**Correct:** 1

**Solution:**
**Step:** The top $1 + \cos n$ is bounded: since $-1 \le \cos n \le 1$, we have $0 \le 1 + \cos n \le 2$. So the terms are never negative, and the comparison test can be used.
**Step:** Replace the bounded top by its largest value to get a benchmark: $\frac{2}{e^n} = 2\left(\frac1e\right)^n$. This is a geometric series with ratio $\frac1e \approx 0.37 < 1$, so it converges.
**Step:** Since $1 + \cos n \le 2$,

$$\frac{1+\cos n}{e^n} \le \frac{2}{e^n} \quad \text{for every } n$$
**Step:** Smaller than a convergent series, so by the comparison test the series **converges** (option 1).
**Step:** About option 5: the comparison test needs terms that are $\ge 0$, not strictly positive, so a term that happens to be $0$ is fine. Option 3 compares in the useless direction (bigger than a convergent series).

---

:: id=van-dct-11 kp=direct-comparison-test d=3
? **From Stewart §11.4 #15.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{4^{n+1}}{3^n-2}$$

1. Converges: $\frac{4^{n+1}}{3^n-2} \le 4\left(\frac43\right)^n$
2. Converges, because it is geometric with ratio $\frac34$
3. Diverges: $\frac{4^{n+1}}{3^n-2} \ge 4\left(\frac43\right)^n$ and $\sum 4\left(\frac43\right)^n$ diverges
4. Diverges: $\frac{4^{n+1}}{3^n-2} \ge \frac1n$
5. Converges: $\frac{4^{n+1}}{3^n-2} \le \left(\frac34\right)^n$

**Correct:** 3

**Solution:**
**Step:** Exponentials top and bottom, so compare with a geometric series. Write $4^{n+1} = 4\cdot 4^n$, and drop the $-2$ in the bottom: the term behaves like $\frac{4\cdot 4^n}{3^n} = 4\left(\frac43\right)^n$.
**Step:** That benchmark is geometric with ratio $\frac43$. Its size is at least $1$, so it diverges. We expect divergence and need $a_n$ to be **bigger**.
**Step:** Subtracting $2$ makes the bottom smaller, $3^n - 2 < 3^n$, and it stays positive for $n \ge 1$ (it is $1$ at $n = 1$). A smaller positive bottom gives a bigger fraction:

$$\frac{4^{n+1}}{3^n - 2} > \frac{4\cdot 4^n}{3^n} = 4\left(\frac43\right)^n$$
**Step:** Bigger than a divergent series, so by the comparison test the series **diverges** (option 3).
**Step:** Option 2 flips the ratio: it is $\frac{4}{3}$ (top over bottom), not $\frac34$. A quick size check confirms divergence: at $n = 5$ the term is $\frac{4096}{241} \approx 17$, and the terms keep growing.

---

:: id=van-dct-12 kp=direct-comparison-test d=3
? **From Stewart §11.7 #12.** Determine whether the series converges or diverges.

$$\sum_{k=1}^{\infty} \frac{1}{k\sqrt{k^2+1}}$$

1. Diverges: $\frac{1}{k\sqrt{k^2+1}} \le \frac1k$ and $\sum \frac1k$ diverges
2. Converges: $\frac{1}{k\sqrt{k^2+1}} \le \frac{1}{k^2}$ and $\sum \frac{1}{k^2}$ converges
3. Converges: $\frac{1}{k\sqrt{k^2+1}} \ge \frac{1}{k^3}$ and $\sum \frac{1}{k^3}$ converges
4. Diverges, because $\sqrt{k^2+1}$ behaves like $\sqrt k$
5. Converges, because the terms tend to $0$

**Correct:** 2

**Solution:**
**Step:** Find the dominant behaviour of the bottom. Under the root, $k^2$ dominates, and $\sqrt{k^2} = k$. So $k\sqrt{k^2+1}$ behaves like $k\cdot k = k^2$, and the benchmark is $\frac{1}{k^2}$, a p-series with $p = 2 > 1$.
**Step:** We expect convergence, so we need $a_k \le \frac{1}{k^2}$. Since $k^2 + 1 > k^2$, the root satisfies $\sqrt{k^2+1} > \sqrt{k^2} = k$.
**Step:** Multiplying by $k > 0$ keeps the order: $k\sqrt{k^2+1} > k^2$. A bigger denominator gives a smaller fraction, so $\dfrac{1}{k\sqrt{k^2+1}} < \dfrac{1}{k^2}$.
**Step:** Smaller than a convergent p-series, so the series **converges** (option 2). Option 4 is the slip to avoid: the square root of $k^2$ is $k$, not $\sqrt k$.

---

:: id=van-dct-13 kp=direct-comparison-test d=3
? **From Stewart §11.7 #28.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{e^{1/n}}{n^2}$$

1. Diverges: $\frac{e^{1/n}}{n^2} \ge \frac{1}{n^2}$
2. Converges: $\frac{e^{1/n}}{n^2} \le \frac{e}{n^2}$ and $\sum \frac{e}{n^2}$ converges
3. Diverges, because $e^{1/n}$ grows without bound
4. Converges: $\frac{e^{1/n}}{n^2} \le \frac{1}{n^2}$
5. Converges: $\frac{e^{1/n}}{n^2} \ge \frac{1}{n^3}$

**Correct:** 2

**Solution:**
**Step:** The factor $e^{1/n}$ is bounded: the exponent $\frac1n$ shrinks from $1$ towards $0$, so $e^{1/n}$ shrinks from $e$ towards $1$. A bounded factor does not change the type, so the benchmark is a p-series with $p = 2$, which converges.
**Step:** For convergence we need an upper bound. The largest value of $e^{1/n}$ for $n \ge 1$ is at $n = 1$, namely $e$. So $e^{1/n} \le e$ for every $n$.
**Step:** Hence

$$\frac{e^{1/n}}{n^2} \le \frac{e}{n^2} = e\cdot\frac{1}{n^2}$$

and $\sum \frac{e}{n^2}$ is $e$ times a convergent p-series, so it converges.
**Step:** Smaller than a convergent series, so the series **converges** by the comparison test (option 2). Option 4 has a false inequality ($e^{1/n} > 1$, so the term is *bigger* than $\frac{1}{n^2}$); using $e$ as the bound fixes that.

---

:: id=van-dct-14 kp=direct-comparison-test d=3
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{2+\sin n}{\sqrt n}$$

1. Converges, because $\sin n$ is bounded
2. Converges: $\frac{2+\sin n}{\sqrt n} \le \frac{3}{\sqrt n}$
3. Diverges: $\frac{2+\sin n}{\sqrt n} \ge \frac{1}{\sqrt n}$ and $\sum \frac{1}{\sqrt n}$ diverges
4. Diverges, because the terms do not tend to $0$
5. Converges, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** The top is bounded: since $-1 \le \sin n \le 1$, we have $1 \le 2 + \sin n \le 3$. So the term behaves like a constant over $\sqrt n$, and the benchmark is $\frac{1}{\sqrt n}$, a p-series with $p = \frac12$, which diverges.
**Step:** For divergence we need a **lower** bound. Replace the top by its smallest value, $1$:

$$\frac{2+\sin n}{\sqrt n} \ge \frac{1}{\sqrt n}$$
**Step:** Bigger than a divergent p-series, so the series **diverges** by the comparison test (option 3).
**Step:** Option 2 uses the upper bound $3$, which is true but useless here: smaller than a divergent series proves nothing. With a bounded factor, pick the bound that points the way you need: the smallest value for divergence, the largest for convergence.

---

:: id=van-dct-15 kp=direct-comparison-test d=3
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{2+\sin n}{n^3+1}$$

1. Converges: $\frac{2+\sin n}{n^3+1} \le \frac{3}{n^3}$ and $\sum \frac{3}{n^3}$ converges
2. Diverges: $\frac{2+\sin n}{n^3+1} \ge \frac{1}{n^3+1}$
3. Diverges, because $\sin n$ has no limit
4. Converges: $\frac{2+\sin n}{n^3+1} \ge \frac{1}{n^4}$
5. Converges, because it is an alternating series

**Correct:** 1

**Solution:**
**Step:** The top is bounded between $1$ and $3$ (because $\sin n$ lies between $-1$ and $1$), and the bottom behaves like $n^3$. So the benchmark is a constant times $\frac{1}{n^3}$, a convergent p-series. We need an **upper** bound.
**Step:** Use the largest value of the top, $3$, and make the bottom smaller by dropping the $+1$. Both moves can only make the fraction bigger:

$$\frac{2+\sin n}{n^3+1} \le \frac{3}{n^3+1} < \frac{3}{n^3}$$
**Step:** $\sum \frac{3}{n^3}$ is $3$ times a p-series with $p = 3 > 1$, so it converges. Our series is smaller term by term, so it **converges** (option 1).
**Step:** Option 5 is wrong: since $2 + \sin n \ge 1$, every term is positive, so the series is not alternating. That positivity is exactly what lets us use the comparison test.

---

:: id=van-dct-16 kp=direct-comparison-test d=2
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n+4}{n^2}$$

1. Converges: $\frac{n+4}{n^2} \le \frac{5}{n^2}$
2. Converges, because the bottom has the higher degree
3. Diverges: $\frac{n+4}{n^2} \ge \frac{1}{n}$ and $\sum \frac1n$ diverges
4. Diverges, because the terms tend to $1$
5. Converges: $\frac{n+4}{n^2} \le \frac{1}{n}$

**Correct:** 3

**Solution:**
**Step:** Dominant parts: the top behaves like $n$ and the bottom is $n^2$, so the term behaves like $\frac{n}{n^2} = \frac1n$, the divergent harmonic series. We need a lower bound.
**Step:** Drop the $+4$ from the top, which makes the fraction smaller:

$$\frac{n+4}{n^2} > \frac{n}{n^2} = \frac1n$$
**Step:** Bigger than the divergent harmonic series, so the series **diverges** (option 3). Option 2 is a common slip: the bottom having higher degree only makes the terms tend to $0$. We need the degree gap to be **more than 1** for a convergent comparison, and here it is exactly $1$.

---

:: id=van-dct-17 kp=direct-comparison-test d=4
? **From Stewart §11.4 #10.** Determine whether the series converges or diverges.

$$\sum_{k=1}^{\infty} \frac{k\sin^2 k}{1+k^3}$$

1. Diverges, because $\sin^2 k$ does not tend to $0$
2. Converges: $\frac{k\sin^2 k}{1+k^3} \le \frac{1}{k^2}$ and $\sum \frac{1}{k^2}$ converges
3. Diverges: $\frac{k\sin^2 k}{1+k^3} \le \frac{1}{k}$ and $\sum \frac1k$ diverges
4. Converges: $\frac{k\sin^2 k}{1+k^3} \le \frac{k}{k^3}$, which is a geometric series
5. The comparison test cannot be used, because $\sin^2 k$ changes sign

**Correct:** 2

**Solution:**
**Step:** Two things to handle: the oscillating factor $\sin^2 k$ and the powers of $k$. The square makes $\sin^2 k \ge 0$, so the terms are never negative (option 5 is wrong), and it is bounded: $0 \le \sin^2 k \le 1$.
**Step:** Ignoring the bounded factor, the term behaves like $\frac{k}{k^3} = \frac{1}{k^2}$, a convergent p-series. So we expect convergence and look for an **upper** bound.
**Step:** Replace $\sin^2 k$ by its largest value $1$, then make the bottom smaller by dropping the $1$. Each move makes the fraction bigger or keeps it the same:

$$\frac{k\sin^2 k}{1+k^3} \le \frac{k}{1+k^3} < \frac{k}{k^3} = \frac{1}{k^2}$$
**Step:** $\sum \frac{1}{k^2}$ is a p-series with $p = 2 > 1$, so it converges, and our series is smaller term by term. By the comparison test it **converges** (option 2).
**Step:** Option 4 names the right bound but the wrong family: $\frac{k}{k^3} = \frac{1}{k^2}$ is a p-series, not a geometric series. Naming the benchmark correctly is part of the argument.

---

:: id=van-dct-18 kp=direct-comparison-test d=4
? **From Stewart §11.4 #27.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \left(1+\frac1n\right)^2 e^{-n}$$

1. Diverges, because $\left(1 + \frac1n\right)^2 \to 1$
2. Converges: $\left(1+\frac1n\right)^2 e^{-n} \le 4\left(\frac1e\right)^n$ and that geometric series converges
3. Diverges: $\left(1+\frac1n\right)^2 e^{-n} \ge e^{-n}$
4. Converges, because it is a p-series with $p = 2$
5. Converges: $\left(1+\frac1n\right)^2 e^{-n} \le \frac{1}{n^2}$ for all $n$

**Correct:** 2

**Solution:**
**Step:** Split the term into a bounded factor and a simple one. The factor $\left(1 + \frac1n\right)^2$ shrinks from $4$ (at $n = 1$) towards $1$, so it is bounded. The factor $e^{-n} = \left(\frac1e\right)^n$ is geometric with ratio $\frac1e < 1$. So we expect convergence.
**Step:** Bound the first factor by its largest value. Since $\frac1n \le 1$, we get $1 + \frac1n \le 2$, and squaring (both sides positive) gives $\left(1 + \frac1n\right)^2 \le 4$.
**Step:** Therefore

$$\left(1+\frac1n\right)^2 e^{-n} \le 4e^{-n} = 4\left(\frac1e\right)^n$$
**Step:** $\sum 4\left(\frac1e\right)^n$ is geometric with ratio $\frac1e \approx 0.37$, so it converges. Our series is smaller term by term, so it **converges** by the comparison test (option 2).
**Step:** Option 5 sounds plausible but is false at $n = 1$: the term is $4e^{-1} \approx 1.47$, while $\frac{1}{1^2} = 1$. An inequality must hold for every term you compare (or at least from some point on), so test small $n$.

---

:: id=van-dct-19 kp=direct-comparison-test d=4
? **From Stewart §11.4 #29.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{n!}$$

1. Diverges: $\frac{1}{n!} \le \frac1n$ and $\sum \frac1n$ diverges
2. Converges: $\frac{1}{n!} \le \left(\frac12\right)^{n-1}$ and $\sum \left(\frac12\right)^{n-1}$ converges
3. Converges, because it is a p-series with $p > 1$
4. Diverges, because $n!$ grows too slowly
5. Converges: $\frac{1}{n!} \ge \frac{1}{n^n}$

**Correct:** 2

**Solution:**
**Step:** Factorials grow faster than any exponential, so we expect convergence. A good benchmark is a geometric series, because a factorial can be bounded below by a power of $2$.
**Step:** Write out the factorial: $n! = 1 \cdot 2 \cdot 3 \cdots n$. Every factor from $2$ to $n$ is at least $2$, and there are $n - 1$ of them, so

$$n! \ge 1\cdot 2^{\,n-1} = 2^{\,n-1}$$
**Step:** A bigger denominator gives a smaller fraction, so $\dfrac{1}{n!} \le \dfrac{1}{2^{n-1}} = \left(\dfrac12\right)^{n-1}$ for every $n \ge 1$.
**Step:** $\sum \left(\frac12\right)^{n-1}$ is geometric with ratio $\frac12$, so it converges (its sum is $\frac{1}{1-1/2} = 2$). Our series is smaller term by term, so it **converges** (option 2).
**Step:** A check on the bound: at $n = 4$, $4! = 24 \ge 2^3 = 8$. (In fact $\sum \frac{1}{n!} = e - 1 \approx 1.718$, which is indeed below $2$.) Option 1 compares in the useless direction.

---

:: id=van-dct-20 kp=direct-comparison-test d=4
? **From Stewart §11.7 #34.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{n+n\cos^2 n}$$

1. Converges, because $\cos^2 n$ is bounded
2. Converges: $\frac{1}{n+n\cos^2 n} \le \frac{1}{n}$
3. Diverges: $\frac{1}{n+n\cos^2 n} \ge \frac{1}{2n}$ and $\sum \frac{1}{2n}$ diverges
4. Diverges, because the terms do not tend to $0$
5. Converges: $\frac{1}{n+n\cos^2 n} \le \frac{1}{n^2}$

**Correct:** 3

**Solution:**
**Step:** Factor the bottom to see its size: $n + n\cos^2 n = n\left(1 + \cos^2 n\right)$. Since $0 \le \cos^2 n \le 1$, the bracket lies between $1$ and $2$. So the term behaves like a constant times $\frac1n$, and we expect divergence like the harmonic series.
**Step:** For divergence we need a **lower** bound on the term, which means an **upper** bound on the bottom. The largest the bracket can be is $2$, so

$$n\left(1 + \cos^2 n\right) \le 2n$$
**Step:** A smaller-or-equal bottom gives a bigger-or-equal fraction: $\dfrac{1}{n + n\cos^2 n} \ge \dfrac{1}{2n}$.
**Step:** $\sum \frac{1}{2n} = \frac12\sum \frac1n$ is half the harmonic series, so it diverges. Our series is bigger term by term, so it **diverges** (option 3).
**Step:** Option 2 is true but useless (smaller than a divergent series). The skill here is turning "lower bound on the term" into "upper bound on the denominator".

---

:: id=van-dct-21 kp=direct-comparison-test d=5
? **From Stewart §11.4 #30.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n!}{n^n}$$

1. Diverges, because $n!$ grows without bound
2. Converges: $\frac{n!}{n^n} \le \frac{2}{n^2}$ for $n \ge 2$, and $\sum \frac{2}{n^2}$ converges
3. Diverges: $\frac{n!}{n^n} \ge \frac{1}{n}$
4. Converges: $\frac{n!}{n^n} \le \frac{1}{n}$ for all $n$
5. The comparison test cannot be used with factorials

**Correct:** 2

**Solution:**
**Step:** Both $n!$ and $n^n$ are products of $n$ factors, so write them side by side and compare factor by factor. That turns one hard fraction into $n$ easy ones:

$$\frac{n!}{n^n} = \frac{1}{n}\cdot\frac{2}{n}\cdot\frac{3}{n}\cdots\frac{n}{n}$$
**Step:** Every factor $\frac{k}{n}$ with $k \le n$ is at most $1$. So keep the first two factors exactly and replace all the others (from $\frac3n$ to $\frac nn$) by $1$. That can only make the product bigger. For $n \ge 2$:

$$\frac{n!}{n^n} \le \frac{1}{n}\cdot\frac{2}{n} = \frac{2}{n^2}$$
**Step:** $\sum \frac{2}{n^2}$ is twice a p-series with $p = 2 > 1$, so it converges.
**Step:** Our terms are positive and smaller than those of a convergent series (from $n = 2$ on, and the first term does not affect convergence), so by the comparison test the series **converges** (option 2).
**Step:** Why keep two factors and not one? Keeping only $\frac1n$ gives $\frac{n!}{n^n} \le \frac1n$ (option 4), which is true but compares with the divergent harmonic series and proves nothing. One more factor gives the $n^2$ we need.
**Step:** A check: at $n = 5$, $\frac{120}{3125} = 0.0384$ and $\frac{2}{25} = 0.08$, so the bound holds with room to spare. (The ratio test also works here and gives $L = \frac1e$.)
