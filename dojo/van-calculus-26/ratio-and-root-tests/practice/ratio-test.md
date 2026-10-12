:: id=van-rat-01 kp=ratio-test d=1
? **From Stewart §11.6 #7.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n}{5^n}$$

1. Convergent, with $L = \frac15$
2. Divergent, with $L = 5$
3. No conclusion, since $L = 1$
4. Convergent, with $L = 0$
5. Divergent, because $n$ grows without bound

**Correct:** 1

**Solution:**
**Step:** The term mixes a power of $n$ with an exponential $5^n$, which is a cue for the ratio test. Write $a_{n+1} = \frac{n+1}{5^{n+1}}$ and divide by $a_n$:

$$\frac{a_{n+1}}{a_n} = \frac{n+1}{5^{n+1}}\cdot\frac{5^n}{n} = \frac15\cdot\frac{n+1}{n}$$
**Step:** As $n \to \infty$, $\frac{n+1}{n} = 1 + \frac1n \to 1$, so $L = \frac15$.
**Step:** $L = \frac15 < 1$, so by the ratio test the series is **convergent** (option 1). The factor $n$ on top only contributes $\frac{n+1}{n} \to 1$; the exponential sets the value of $L$.

---

:: id=van-rat-02 kp=ratio-test d=2
? **From Stewart Ch. 11 Review #13.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n^3}{5^n}$$

1. Divergent, because $n^3$ grows without bound
2. Convergent by the ratio test, with $L = \frac15$
3. Divergent by the ratio test, with $L = 5$
4. The ratio test gives $L = 1$, so no conclusion
5. Convergent by the ratio test, with $L = \frac35$

**Correct:** 2

**Solution:**
**Step:** A power of $n$ over an exponential: the ratio test handles this cleanly, because consecutive exponentials cancel to a single factor.
**Step:** Form the ratio and group the like pieces:

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)^3}{5^{n+1}}\cdot\frac{5^n}{n^3} = \frac15\left(\frac{n+1}{n}\right)^3$$
**Step:** Since $\frac{n+1}{n} = 1 + \frac1n \to 1$, the cube also tends to $1$, and $L = \frac15$.
**Step:** $L = \frac15 < 1$, so the series is **convergent** by the ratio test (option 2). Option 5 multiplies the $3$ from the exponent into $L$. But the power $n^3$ only contributes $\left(\frac{n+1}{n}\right)^3 \to 1$; the exponential alone sets $L$.

---

:: id=van-rat-03 kp=ratio-test d=2
? **From Stewart §11.6 #8.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{(-2)^n}{n^2}$$

1. Convergent, with $L = \frac12$
2. Divergent, with $L = 2$
3. Convergent by the alternating series test
4. No conclusion, since $L = 1$
5. Convergent, with $L = 0$

**Correct:** 2

**Solution:**
**Step:** The ratio test uses absolute values, so the sign of $(-2)^n$ drops out: $|a_n| = \dfrac{2^n}{n^2}$.
**Step:** Form the ratio:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = 2\left(\frac{n}{n+1}\right)^2$$
**Step:** Since $\frac{n}{n+1} \to 1$, $L = 2$. That is greater than $1$, so by the ratio test the series is **divergent** (option 2).
**Step:** Option 3 is a trap: the series alternates, but its sizes $\frac{2^n}{n^2}$ grow without bound, so the alternating series test does not apply. $L > 1$ always means the terms do not tend to $0$.

---

:: id=van-rat-04 kp=ratio-test d=2
? **From Stewart §11.6 #11.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{k=1}^{\infty} \frac{1}{k!}$$

1. Convergent, with $L = 0$
2. Convergent, with $L = \frac12$
3. No conclusion, since $L = 1$
4. Divergent, with $L = \infty$
5. Convergent, because it is a p-series

**Correct:** 1

**Solution:**
**Step:** A factorial is the clearest cue for the ratio test. Write $a_{k+1} = \frac{1}{(k+1)!}$ and divide:

$$\frac{a_{k+1}}{a_k} = \frac{1}{(k+1)!}\cdot\frac{k!}{1} = \frac{k!}{(k+1)!}$$
**Step:** Since $(k+1)! = (k+1)\cdot k!$, the ratio simplifies to $\dfrac{1}{k+1}$, which tends to $0$ as $k \to \infty$. So $L = 0$.
**Step:** $L = 0 < 1$, so the series is **convergent** (option 1). Its sum is $e - 1$, a fact that comes later with Taylor series.

---

:: id=van-rat-05 kp=ratio-test d=2
? **From Stewart §11.6 #12.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{k=1}^{\infty} k e^{-k}$$

1. Divergent, with $L = e$
2. Convergent, with $L = \frac1e$
3. No conclusion, since $L = 1$
4. Convergent, with $L = 0$
5. Divergent, because $k$ grows without bound

**Correct:** 2

**Solution:**
**Step:** Rewrite the term as a fraction: $a_k = \dfrac{k}{e^k}$. A power of $k$ over an exponential is a ratio-test form.
**Step:** Form the ratio:

$$\frac{a_{k+1}}{a_k} = \frac{k+1}{e^{k+1}}\cdot\frac{e^k}{k} = \frac1e\cdot\frac{k+1}{k}$$
**Step:** The factor $\frac{k+1}{k} \to 1$, so $L = \frac1e \approx 0.368 < 1$, and the series is **convergent** (option 2). Option 1 has the ratio upside down: $e^{-k}$ means each term is divided by $e$, not multiplied.

---

:: id=van-rat-06 kp=ratio-test d=3
? **From Stewart §11.6 #9.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} (-1)^{n-1}\frac{3^n}{2^n n^3}$$

1. Convergent by the alternating series test
2. Convergent, with $L = \frac23$
3. Divergent, with $L = \frac32$
4. No conclusion, since $L = 1$
5. Convergent, with $L = \frac{1}{8}$

**Correct:** 3

**Solution:**
**Step:** Two exponentials and a power: the ratio test. Its absolute values remove the sign, so work with $|a_n| = \dfrac{3^n}{2^n n^3}$.
**Step:** Form the ratio and group the like pieces:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{3^{n+1}}{2^{n+1}(n+1)^3}\cdot\frac{2^n n^3}{3^n} = \frac{3}{2}\left(\frac{n}{n+1}\right)^3$$
**Step:** Since $\frac{n}{n+1} \to 1$, $L = \frac32$.
**Step:** $L = \frac32 > 1$, so the series is **divergent** (option 3). Option 1 is the trap: the series alternates, but $\left(\frac32\right)^n$ beats $n^3$, so the sizes grow and the alternating series test cannot apply.

---

:: id=van-rat-07 kp=ratio-test d=3
? **From Stewart §11.6 #13.** For $a_n = \dfrac{10^n}{(n+1)\,4^{2n+1}}$, find $L = \displaystyle\lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Write $a_{n+1}$ by replacing every $n$ with $n+1$. The exponent $2n + 1$ becomes $2(n+1) + 1 = 2n + 3$:

$$a_{n+1} = \frac{10^{n+1}}{(n+2)\,4^{2n+3}}$$
**Step:** Divide by $a_n$ (flip and multiply), and group the like pieces:

$$\frac{a_{n+1}}{a_n} = \frac{10^{n+1}}{10^n}\cdot\frac{4^{2n+1}}{4^{2n+3}}\cdot\frac{n+1}{n+2} = 10\cdot\frac{1}{4^2}\cdot\frac{n+1}{n+2}$$

The powers of $4$ differ by $2$ in the exponent, which leaves $\frac{1}{16}$.
**Step:** As $n \to \infty$, $\frac{n+1}{n+2} \to 1$ (divide the top and the bottom by $n$). So $L = \frac{10}{16} = \frac58$.
**Step:** $L = \frac58 < 1$, so the series converges by the ratio test. The trap is to treat $4^{2n+1}$ as giving a factor of $4$; the $2n$ means each step multiplies by $4^2 = 16$.

---

:: id=van-rat-08 kp=ratio-test d=3
? **From Stewart §11.6 #14.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n!}{100^n}$$

1. Convergent, with $L = \frac{1}{100}$
2. Divergent, with $L = \infty$
3. Convergent, because $100^n$ grows very fast
4. No conclusion, since $L = 1$
5. Divergent, with $L = 100$

**Correct:** 2

**Solution:**
**Step:** Factorial over exponential: the ratio test is the tool. Form the ratio:

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{100^{n+1}}\cdot\frac{100^n}{n!}$$
**Step:** Simplify: $\frac{(n+1)!}{n!} = n + 1$ and $\frac{100^n}{100^{n+1}} = \frac{1}{100}$. So the ratio is $\dfrac{n+1}{100}$.
**Step:** As $n \to \infty$, $\frac{n+1}{100} \to \infty$. So $L = \infty$, which counts as $L > 1$, and the series is **divergent** (option 2).
**Step:** Option 3 is the trap. For the first $99$ terms the ratio is below $1$ and the terms shrink, but from $n = 100$ on each term is bigger than the one before. A factorial always overtakes a fixed exponential eventually.

---

:: id=van-rat-09 kp=ratio-test d=3
? **From Stewart §11.6 #16.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n^{10}}{(-10)^{n+1}}$$

1. Divergent, because $n^{10}$ is huge
2. Convergent, with $L = \frac{1}{10}$
3. Divergent, with $L = 10$
4. No conclusion, since $L = 1$
5. Convergent by the alternating series test only

**Correct:** 2

**Solution:**
**Step:** Take absolute values for the ratio test: $|a_n| = \dfrac{n^{10}}{10^{n+1}}$. A power over an exponential, so the ratio will simplify.
**Step:** Form the ratio:

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(n+1)^{10}}{10^{n+2}}\cdot\frac{10^{n+1}}{n^{10}} = \frac{1}{10}\left(\frac{n+1}{n}\right)^{10}$$
**Step:** Since $\frac{n+1}{n} \to 1$, its tenth power also tends to $1$, so $L = \frac{1}{10}$.
**Step:** $L < 1$, so the series is **convergent** (in fact absolutely) (option 2). Option 1 is the trap: $n^{10}$ is large for moderate $n$, but any power of $n$ only contributes a factor tending to $1$ to the ratio; the exponential decides.

---

:: id=van-rat-10 kp=ratio-test d=3
? **From Stewart §11.7 #13.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{3^n n^2}{n!}$$

1. Divergent, because $3^n n^2$ grows without bound
2. Convergent by the ratio test, with $L = 0$
3. Divergent by the ratio test, with $L = 3$
4. Convergent by the ratio test, with $L = \frac13$
5. No conclusion, since $L = 1$

**Correct:** 2

**Solution:**
**Step:** A factorial in the bottom calls for the ratio test. Write $a_{n+1} = \dfrac{3^{n+1}(n+1)^2}{(n+1)!}$ and divide by $a_n$:

$$\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{3^n}\cdot\frac{(n+1)^2}{n^2}\cdot\frac{n!}{(n+1)!} = 3\cdot\frac{(n+1)^2}{n^2}\cdot\frac{1}{n+1}$$
**Step:** One factor of $n + 1$ cancels, leaving $\dfrac{3(n+1)}{n^2}$.
**Step:** The bottom has the higher degree, so this tends to $0$ (divide by $n^2$: $\frac{3/n + 3/n^2}{1} \to 0$). So $L = 0 < 1$, and the series **converges** (option 2).
**Step:** Option 3 forgets the factorial: it would be right for $\sum 3^n n^2$, but the $n!$ adds a factor $\frac{1}{n+1}$ to every ratio, which drives $L$ to $0$.

---

:: id=van-rat-11 kp=ratio-test d=4
? **From Stewart §11.6 #20.** For $a_n = \dfrac{(2n)!}{(n!)^2}$, find $L = \displaystyle\lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|$.

**Answer:** 4

**Solution:**
**Step:** Write $a_{n+1}$ carefully. Replacing $n$ by $n+1$ turns $(2n)!$ into $(2n+2)!$ and $(n!)^2$ into $\left((n+1)!\right)^2$:

$$\frac{a_{n+1}}{a_n} = \frac{(2n+2)!}{(2n)!}\cdot\frac{(n!)^2}{\left((n+1)!\right)^2}$$
**Step:** The top factorial goes up by **two** steps: $(2n+2)! = (2n+2)(2n+1)\cdot(2n)!$, so the first fraction is $(2n+2)(2n+1)$. The bottom one goes up by one step, squared: $\frac{n!}{(n+1)!} = \frac{1}{n+1}$, so the second fraction is $\frac{1}{(n+1)^2}$.
**Step:** So the ratio is

$$\frac{(2n+2)(2n+1)}{(n+1)^2} = \frac{2(n+1)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1}$$
**Step:** Divide the top and the bottom by $n$: $\dfrac{2\left(2 + \frac1n\right)}{1 + \frac1n} \to 4$. So $L = 4 > 1$, and the series diverges.
**Step:** The common slip is writing $(2n+2)! = (2n+2)\cdot(2n)!$, missing the factor $2n+1$. That would give $L = 2$, the right verdict by luck but the wrong limit.

---

:: id=van-rat-12 kp=ratio-test d=4
? **From Stewart §11.6 #19.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n^{100}\,100^n}{n!}$$

1. Divergent, because $n^{100}100^n$ is enormous
2. Divergent, with $L = 100$
3. Convergent, with $L = 0$
4. No conclusion, since $L = 1$
5. Convergent, with $L = \frac{1}{100}$

**Correct:** 3

**Solution:**
**Step:** This is a stress test of the rule "factorials beat everything". The term has a huge power and a huge exponential, but a factorial underneath, so use the ratio test.
**Step:** Form the ratio and group the like pieces:

$$\frac{a_{n+1}}{a_n} = \left(\frac{n+1}{n}\right)^{100}\cdot\frac{100^{n+1}}{100^n}\cdot\frac{n!}{(n+1)!} = \left(\frac{n+1}{n}\right)^{100}\cdot\frac{100}{n+1}$$
**Step:** The first factor tends to $1^{100} = 1$, because $\frac{n+1}{n} \to 1$. The second, $\frac{100}{n+1}$, tends to $0$.
**Step:** So $L = 1\cdot 0 = 0 < 1$, and the series is **convergent** (option 3).
**Step:** Option 1 is the intuition the exercise is designed to break. The terms do grow for a long while (until roughly $n = 100$), but convergence depends only on what happens eventually, and eventually the factorial adds a factor smaller than $1$ at every step.

---

:: id=van-rat-13 kp=ratio-test d=4
? **From Stewart §11.6 #23.** Use the ratio test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{2\cdot 4\cdot 6\cdots (2n)}{n!}$$

1. Convergent, with $L = 0$
2. Convergent, with $L = \frac12$
3. Divergent, with $L = 2$
4. No conclusion, since $L = 1$
5. Convergent, because $n!$ beats every product

**Correct:** 3

**Solution:**
**Step:** The top is a product of $n$ even numbers, so the ratio test is the natural tool: going from $n$ to $n+1$ adds one more factor, $2(n+1)$, on top.
**Step:** Form the ratio. On top, the new factor is $2n + 2$; on the bottom, $\frac{n!}{(n+1)!} = \frac{1}{n+1}$:

$$\frac{a_{n+1}}{a_n} = \frac{2n+2}{n+1} = \frac{2(n+1)}{n+1} = 2$$
**Step:** The ratio is exactly $2$ for every $n$, so $L = 2 > 1$, and the series is **divergent** (option 3).
**Step:** A second view: take a $2$ out of each even factor, $2\cdot4\cdots(2n) = 2^n\cdot(1\cdot 2\cdots n) = 2^n n!$. So $a_n = 2^n$, which clearly does not tend to $0$. Option 5's rule fails because the top is itself a factorial in disguise.

---

:: id=van-rat-14 kp=ratio-test d=4
? **From Stewart §11.6 #43.** For which of the following series is the ratio test inconclusive (that is, it gives $L = 1$)?

(a) $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^3}$

(b) $\displaystyle\sum_{n=1}^{\infty} \frac{n}{2^n}$

(c) $\displaystyle\sum_{n=1}^{\infty} \frac{(-3)^{n-1}}{\sqrt n}$

(d) $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt n}{1+n^2}$

1. (a) only
2. (a) and (d) only
3. (b) and (c) only
4. (a), (c) and (d) only
5. (d) only

**Correct:** 2

**Solution:**
**Step:** (a) $\dfrac{a_{n+1}}{a_n} = \dfrac{n^3}{(n+1)^3} = \left(\dfrac{n}{n+1}\right)^3 \to 1$. Inconclusive. (The series converges, as a p-series with $p = 3$, but the ratio test cannot see it.)
**Step:** (b) $\dfrac{a_{n+1}}{a_n} = \dfrac{n+1}{2^{n+1}}\cdot\dfrac{2^n}{n} = \dfrac12\cdot\dfrac{n+1}{n} \to \dfrac12$. Conclusive: the series converges.
**Step:** (c) $\left|\dfrac{a_{n+1}}{a_n}\right| = \dfrac{3^n}{\sqrt{n+1}}\cdot\dfrac{\sqrt n}{3^{n-1}} = 3\sqrt{\dfrac{n}{n+1}} \to 3$. Conclusive: the series diverges.
**Step:** (d) $\dfrac{a_{n+1}}{a_n} = \sqrt{\dfrac{n+1}{n}}\cdot\dfrac{1+n^2}{1+(n+1)^2} \to 1\cdot 1 = 1$, since each piece is a ratio of same-degree expressions. Inconclusive.
**Step:** So the test is inconclusive for (a) and (d) only (option 2). The pattern: when $a_n$ is a rational or algebraic function of $n$ (only powers of $n$, no exponentials or factorials), the ratio test always gives $L = 1$. Use a comparison test for those.

---

:: id=van-rat-15 kp=ratio-test d=5
? **From Stewart Ch. 11 Review #19.** For the series below, find $L = \displaystyle\lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{1\cdot 3\cdot 5\cdots(2n-1)}{5^n\, n!}$$

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The top is a product of the first $n$ odd numbers, which grows like a factorial, and the bottom has a factorial and an exponential. Products like these are exactly what the ratio test is built for, because most factors cancel.
**Step:** Find what changes from $a_n$ to $a_{n+1}$. The top gains one more odd factor: the $(n+1)$th odd number is $2(n+1) - 1 = 2n + 1$. The bottom gains a factor $5$ (from $5^{n+1}$) and a factor $n + 1$ (from $(n+1)!$).
**Step:** So everything else cancels and

$$\frac{a_{n+1}}{a_n} = \frac{2n+1}{5(n+1)}$$
**Step:** Divide the top and the bottom by $n$: $\dfrac{2 + \frac1n}{5\left(1 + \frac1n\right)} \to \dfrac{2}{5}$. So $L = \frac25$.
**Step:** $L = \frac25 < 1$, so the series converges by the ratio test.
**Step:** The common slip is to write the new odd factor as $2n - 1$ (the old last factor) or $2n + 3$. Check with $n = 1$: $a_1 = \frac{1}{5}$, $a_2 = \frac{1\cdot 3}{25\cdot 2} = \frac{3}{50}$, and $\frac{a_2}{a_1} = \frac{3}{10}$, which matches $\frac{2\cdot1+1}{5\cdot 2} = \frac{3}{10}$.

---

:: id=van-rat-16 kp=ratio-test d=5
? **From Stewart §11.7 #25.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n!}{e^{n^2}}$$

1. Divergent, because $n!$ grows faster than $e^n$
2. Convergent by the ratio test, with $L = 0$
3. Divergent by the ratio test, with $L = \infty$
4. No conclusion, since $L = 1$
5. Convergent by the ratio test, with $L = \frac1e$

**Correct:** 2

**Solution:**
**Step:** A factorial in the top makes the ratio test the first choice. The bottom is $e^{n^2}$, an exponential with $n^2$ in the exponent, which grows far faster than $e^n$.
**Step:** Write $a_{n+1} = \dfrac{(n+1)!}{e^{(n+1)^2}}$ and divide by $a_n$:

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{n!}\cdot\frac{e^{n^2}}{e^{(n+1)^2}} = (n+1)\,e^{\,n^2 - (n+1)^2}$$
**Step:** Simplify the exponent: $n^2 - (n^2 + 2n + 1) = -(2n+1)$. So the ratio is $\dfrac{n+1}{e^{2n+1}}$.
**Step:** The bottom is an exponential and the top a power, so the ratio tends to $0$ (L'Hôpital on $\frac{x+1}{e^{2x+1}}$ gives $\frac{1}{2e^{2x+1}} \to 0$). So $L = 0 < 1$, and the series **converges** (option 2).
**Step:** Option 1 compares $n!$ with $e^n$, but the bottom is $e^{n^2}$, which beats $n!$. Option 5 treats the bottom as if each step multiplied by $e$; in fact each step multiplies by $e^{2n+1}$, a growing factor.
