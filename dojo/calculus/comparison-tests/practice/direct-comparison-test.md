:: id=direct-comparison-test-01 kp=direct-comparison-test d=1
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{2}{3^{n} + 1}$ converges by writing $a_n = \dfrac{2}{3^n+1}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{2}{3^n}$

II. $b_n = \dfrac{2}{4^n}$

III. $b_n = \dfrac{2}{n^2}$

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** A valid benchmark passes two tests: $\sum b_n$ must **converge**, and $a_n \le b_n$ must hold for **every** $n \ge 1$. Check each candidate on both counts.
**Step:** I: $\sum \frac{2}{3^n}$ is geometric with ratio $\frac13$, so it converges. The inequality $\frac{2}{3^n+1} \le \frac{2}{3^n}$ holds because the denominator $3^n + 1$ is bigger than $3^n$. I works.
**Step:** II: $\sum \frac{2}{4^n}$ converges, but the inequality would need $4^n \le 3^n + 1$. At $n = 2$ this says $16 \le 10$, which is false. The terms of II are too small, so II fails.
**Step:** III: $\sum \frac{2}{n^2}$ converges ($p = 2$), and $n^2 \le 3^n + 1$ is true for every $n$ (check: $1 \le 4$, $4 \le 10$, $9 \le 28$, and the exponential keeps pulling away). III works. The answer is I and III only.

---

:: id=direct-comparison-test-02 kp=direct-comparison-test d=1
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2} + 4}$ converges by writing $a_n = \dfrac{1}{n^2+4}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{n^2}$

II. $b_n = \dfrac{1}{n}$

III. $b_n = \dfrac{1}{4n^2}$

1. I only
2. II only
3. I and II only
4. III only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** A valid benchmark must have a **convergent** series $\sum b_n$ and satisfy $a_n \le b_n$ for every $n \ge 1$.
**Step:** I: $\sum \frac{1}{n^2}$ is a p-series with $p = 2 > 1$, so it converges, and $n^2 + 4 \ge n^2$ gives $\frac{1}{n^2+4} \le \frac{1}{n^2}$ for all $n$. I works.
**Step:** II: the inequality $\frac{1}{n^2+4} \le \frac1n$ is true, but $\sum \frac1n$ is the harmonic series and diverges. A divergent benchmark above $a_n$ tells us nothing, so II fails.
**Step:** III: $\sum \frac{1}{4n^2}$ converges, but $\frac{1}{n^2+4} \le \frac{1}{4n^2}$ would need $4n^2 \le n^2 + 4$, i.e. $3n^2 \le 4$, which fails from $n = 2$ on. Only I works.

---

:: id=direct-comparison-test-03 kp=direct-comparison-test d=2
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{3}{n^{3/2} + 2}$ converges by writing $a_n = \dfrac{3}{n^{3/2}+2}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{3}{n^{3/2}}$

II. $b_n = \dfrac{3}{n^{2}}$

III. $b_n = \dfrac{5}{n^{3/2}}$

1. I only
2. I and III only
3. II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Test each candidate twice: is $\sum b_n$ convergent, and is $a_n \le b_n$ for every $n \ge 1$?
**Step:** I: $\sum 3n^{-3/2}$ is $3$ times a p-series with $p = \frac32 > 1$, so it converges. Since $n^{3/2} + 2 \ge n^{3/2}$, we get $a_n \le \frac{3}{n^{3/2}}$ for every $n$. I works.
**Step:** II: $\sum \frac{3}{n^2}$ converges, but $a_n \le \frac{3}{n^2}$ would need $n^2 \le n^{3/2} + 2$. At $n = 4$ that reads $16 \le 8 + 2 = 10$, which is false. II fails.
**Step:** III: $\sum \frac{5}{n^{3/2}}$ converges, and $\frac{3}{n^{3/2}+2} \le \frac{3}{n^{3/2}} \le \frac{5}{n^{3/2}}$, so the inequality holds for all $n$. A bigger constant is a looser but still valid benchmark. The answer is I and III only.

---

:: id=direct-comparison-test-04 kp=direct-comparison-test d=2
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^{n} + n}$ converges by writing $a_n = \dfrac{1}{2^n+n}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{2^n}$

II. $b_n = \dfrac{1}{n^2}$

III. $b_n = \dfrac{1}{2^{n+1}}$

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A valid benchmark needs a convergent $\sum b_n$ and $a_n \le b_n$ for every $n \ge 1$.
**Step:** I: $\sum \frac{1}{2^n}$ is geometric with ratio $\frac12$, so it converges, and $2^n + n \ge 2^n$ gives $a_n \le \frac{1}{2^n}$ for all $n$. I works.
**Step:** II: $\sum \frac{1}{n^2}$ converges, and we need $n^2 \le 2^n + n$. Check the first values: $1 \le 3$, $4 \le 6$, $9 \le 11$, $16 \le 20$, $25 \le 37$; from $n = 5$ on, $2^n \ge n^2$ already. So it holds for every $n$ and II works.
**Step:** III: $\sum \frac{1}{2^{n+1}}$ converges, but $a_n \le \frac{1}{2^{n+1}}$ would need $2^{n+1} \le 2^n + n$, i.e. $2^n \le n$, which is never true. The terms are too small, so III fails. The answer is I and II only.

---

:: id=direct-comparison-test-05 kp=direct-comparison-test d=3
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{2 + \sin n}{n^{3} + 1}$ converges by writing $a_n = \dfrac{2+\sin n}{n^3+1}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{3}{n^3}$

II. $b_n = \dfrac{3}{n^2}$

III. $b_n = \dfrac{6}{n^{3/2}}$

1. I only
2. II and III only
3. I and III only
4. I and II only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** First bound $a_n$ itself. Since $-1 \le \sin n \le 1$, the numerator satisfies $1 \le 2 + \sin n \le 3$, and since $n^3 + 1 > n^3$ the denominator is bigger than $n^3$. Together, $a_n \le \dfrac{3}{n^3 + 1} < \dfrac{3}{n^3}$ for every $n$.
**Step:** I: $\sum \frac{3}{n^3}$ converges ($p = 3 > 1$) and $a_n \le \frac{3}{n^3}$ by the bound above. I works.
**Step:** II: for $n \ge 1$ we have $n^3 \ge n^2$, so $\frac{3}{n^3} \le \frac{3}{n^2}$, hence $a_n \le \frac{3}{n^2}$. Also $\sum \frac{3}{n^2}$ converges ($p = 2$). II works.
**Step:** III: $\frac{3}{n^2} \le \frac{6}{n^{3/2}}$ because $n^{3/2} \le 2n^2$ for all $n \ge 1$, so $a_n \le \frac{6}{n^{3/2}}$. And $\sum \frac{6}{n^{3/2}}$ converges ($p = \frac32 > 1$). III works.
**Step:** All three are valid benchmarks, so the answer is I, II and III. Any convergent series that sits above a convergent benchmark is also acceptable, just less tight.

---

:: id=direct-comparison-test-06 kp=direct-comparison-test d=3
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{n+2}{n^{4} + 1}$ converges by writing $a_n = \dfrac{n+2}{n^4+1}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{3}{n^3}$

II. $b_n = \dfrac{1}{n^3}$

III. $b_n = \dfrac{1}{n}$

1. I only
2. I and II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** A valid benchmark needs a convergent series and $a_n \le b_n$ for every $n \ge 1$, including the early values like $n = 1$.
**Step:** I: for $n \ge 1$ we have $n + 2 \le 3n$, and $n^4 + 1 \ge n^4$, so $a_n \le \dfrac{3n}{n^4} = \dfrac{3}{n^3}$. Also $\sum \frac{3}{n^3}$ converges ($p = 3$). I works.
**Step:** II: $\sum \frac{1}{n^3}$ converges, but $\frac{n+2}{n^4+1} \le \frac{1}{n^3}$ would need $n^4 + 2n^3 \le n^4 + 1$, i.e. $2n^3 \le 1$, which is false for every $n \ge 1$. II fails.
**Step:** III: the benchmark $\sum \frac1n$ is the harmonic series, which diverges, so it cannot prove convergence. (The inequality is also false at $n = 1$: $\frac32 \le 1$ fails.) Only I works.

---

:: id=direct-comparison-test-07 kp=direct-comparison-test d=2
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{4}{3^{n} + 2}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series is a convergent geometric series
3. The series is a divergent geometric series
4. The series converges because $\dfrac{4}{3^n+2} \to 0$
5. The series converges by the comparison test

**Correct:** 5

**Solution:**
**Step:** Step 1: let $a_n = \dfrac{4}{3^n+2}$ and $b_n = \dfrac{4}{3^n}$. Both are positive for every $n \ge 1$.
**Step:** Step 2: $\sum b_n = 4\sum \left(\frac13\right)^n$ is geometric with ratio $\frac13$ and $\left|\frac13\right| < 1$, so it converges.
**Step:** Step 3: $a_n \le b_n$ says $\frac{4}{3^n+2} \le \frac{4}{3^n}$. The numerators match and the denominator $3^n + 2$ is bigger than $3^n$, so the fraction on the left is smaller. This holds for every $n$.
**Step:** Step 4: a series below a convergent one converges, so $S$ converges by the comparison test (option 5). It is not itself geometric (options 2 and 3), because the ratio of consecutive terms is not constant, and terms tending to $0$ never prove convergence (option 4).

---

:: id=direct-comparison-test-08 kp=direct-comparison-test d=2
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{\sin^{2} n}{n^{3/2}}$. Which of the following is true?

1. The series converges by the comparison test
2. The series diverges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series converges because $\dfrac{\sin^2 n}{n^{3/2}} \to 0$

**Correct:** 1

**Solution:**
**Step:** Step 1: let $a_n = \dfrac{\sin^2 n}{n^{3/2}}$ and $b_n = \dfrac{1}{n^{3/2}}$. Both are positive for every integer $n \ge 1$ (a square is never negative, and $\sin n$ is never exactly $0$ at a whole number).
**Step:** Step 2: $\sum b_n = \sum \frac{1}{n^{3/2}}$ is a p-series with $p = \frac32 > 1$, so it converges.
**Step:** Step 3: since $0 \le \sin n \cdot \sin n \le 1$, we have $\sin^2 n \le 1$. Dividing both sides by the positive number $n^{3/2}$ gives $a_n \le b_n$ for every $n$.
**Step:** Step 4: a series below a convergent one converges, so $S$ converges by the comparison test (option 1). The series is not itself a p-series because of the $\sin^2 n$ in the numerator.

---

:: id=direct-comparison-test-09 kp=direct-comparison-test d=2
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3} + n}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series is a divergent p-series
3. The series converges by the comparison test
4. The series is a convergent p-series
5. The series converges because its terms are positive

**Correct:** 3

**Solution:**
**Step:** Step 1: let $a_n = \dfrac{1}{n^3+n}$ and $b_n = \dfrac{1}{n^3}$. Both are positive for every $n \ge 1$.
**Step:** Step 2: $\sum b_n = \sum \frac{1}{n^3}$ is a p-series with $p = 3 > 1$, so it converges.
**Step:** Step 3: the denominator $n^3 + n$ is bigger than $n^3$ and the numerators agree, so $\frac{1}{n^3+n} \le \frac{1}{n^3}$ for every $n \ge 1$.
**Step:** Step 4: by the comparison test, $S$ converges (option 3). The series is not a p-series itself because of the extra $n$ in the denominator, and positive terms alone never guarantee convergence.

---

:: id=direct-comparison-test-10 kp=direct-comparison-test d=3
? Consider $S = \displaystyle\sum_{n=2}^{\infty} \frac{\ln n}{n^{3}}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series converges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series diverges because $\ln n \to \infty$

**Correct:** 2

**Solution:**
**Step:** The logarithm is an unbounded numerator, so we cannot compare with a constant over $n^3$. Instead use the fact that a power of $n$ outgrows a logarithm: $\ln n \le n$ for every $n \ge 1$. We use this to bound the numerator.
**Step:** Step 1: let $a_n = \dfrac{\ln n}{n^3}$ and $b_n = \dfrac{1}{n^2}$. For $n \ge 2$ both are positive, since $\ln n > 0$.
**Step:** Step 2: $\sum b_n = \sum \frac{1}{n^2}$ is a p-series with $p = 2 > 1$, so it converges.
**Step:** Step 3: using $\ln n \le n$, we get $a_n = \dfrac{\ln n}{n^3} \le \dfrac{n}{n^3} = \dfrac{1}{n^2} = b_n$ for every $n \ge 2$.
**Step:** Step 4: a series below a convergent one converges, so $S$ converges by the comparison test (option 2). The fact that $\ln n \to \infty$ is irrelevant here, since it is divided by the much faster-growing $n^3$.

---

:: id=direct-comparison-test-11 kp=direct-comparison-test d=3
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n}}{3^{\,n} + n}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series is a divergent geometric series
3. The series is a convergent geometric series
4. The series converges by the comparison test
5. The series converges because the numerator is smaller than the denominator

**Correct:** 4

**Solution:**
**Step:** Both the numerator and denominator are exponentials, so the natural benchmark is the geometric series built from the leading bases: $\frac{2^n}{3^n} = \left(\frac23\right)^n$.
**Step:** Step 1: let $a_n = \dfrac{2^n}{3^n + n}$ and $b_n = \left(\dfrac23\right)^n$. Both are positive for every $n \ge 1$.
**Step:** Step 2: $\sum b_n$ is geometric with ratio $\frac23$ and $\left|\frac23\right| < 1$, so it converges.
**Step:** Step 3: the numerators agree ($2^n$) and the denominator $3^n + n$ is bigger than $3^n$, so $a_n = \frac{2^n}{3^n+n} \le \frac{2^n}{3^n} = b_n$ for every $n$.
**Step:** Step 4: $S$ converges by the comparison test (option 4). The series is not geometric itself, since the extra $n$ in the denominator spoils the constant ratio, and "numerator smaller than denominator" (option 5) is true but is not a reason: $\sum 1$ has terms equal to $1$ and diverges.

---

:: id=direct-comparison-test-12 kp=direct-comparison-test d=4
? Consider $S = \displaystyle\sum_{n=2}^{\infty} \frac{1}{n^{2} - 1}$. Which of the following is true?

1. The series diverges by the comparison test, since $\dfrac{1}{n^2-1} \ge \dfrac{1}{n^2}$
2. The series converges by the comparison test, since $\dfrac{1}{n^2-1} \le \dfrac{1}{n^2}$
3. The series converges by the comparison test, since $\dfrac{1}{n^2-1} \le \dfrac{2}{n^2}$
4. The series is a convergent p-series
5. The series converges because its terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** The natural benchmark is $\frac{1}{n^2}$, but notice which way the inequality goes. The denominator $n^2 - 1$ is *smaller* than $n^2$, so $\frac{1}{n^2-1}$ is *bigger* than $\frac{1}{n^2}$. That is the wrong direction to prove convergence with $b_n = \frac{1}{n^2}$, which rules out option 2.
**Step:** The fix is to allow a constant. For $n \ge 2$ we have $n^2 \ge 4 > 2$, so $n^2 - 1 \ge n^2 - \frac{n^2}{2} = \frac{n^2}{2}$, i.e. $n^2 - 1 \ge \frac{n^2}{2}$. Taking reciprocals reverses the inequality: $\dfrac{1}{n^2-1} \le \dfrac{2}{n^2}$.
**Step:** The benchmark $\sum_{n=2}^{\infty} \frac{2}{n^2}$ is $2$ times a p-series with $p = 2$, so it converges. Both series have positive terms for $n \ge 2$.
**Step:** By the comparison test, $S$ converges (option 3). Option 1 reads the inequality in the correct direction but draws a false conclusion, since a series *above* a convergent one can still converge. Check the size: at $n = 2$ the term is $\frac13 \le \frac24 = \frac12$ ✓.

---

:: id=direct-comparison-test-13 kp=direct-comparison-test d=4
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{1}{n!}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series converges by the comparison test with $b_n = \dfrac{1}{2^{\,n-1}}$
3. The series converges by the comparison test with $b_n = \dfrac{1}{n}$
4. The series is a convergent geometric series
5. The series converges because $n! \to \infty$

**Correct:** 2

**Solution:**
**Step:** A factorial multiplies many numbers, $n! = 1\cdot 2\cdot 3\cdots n$. Every factor after the first is at least $2$, and there are $n - 1$ of them, so $n! \ge 2\cdot 2\cdots 2 = 2^{\,n-1}$.
**Step:** Taking reciprocals reverses the inequality: $\dfrac{1}{n!} \le \dfrac{1}{2^{\,n-1}}$ for every $n \ge 1$. (Check: $n = 4$ gives $\frac{1}{24} \le \frac{1}{8}$.) Both sides are positive.
**Step:** The benchmark $\sum \frac{1}{2^{n-1}} = 2\sum \left(\frac12\right)^n$ is geometric with ratio $\frac12$, so it converges.
**Step:** By the comparison test, $S$ converges (option 2). Option 3 is a trap: $\sum \frac1n$ diverges, so it cannot be a convergent benchmark, even though $\frac{1}{n!} \le \frac1n$ is true. And $S$ is not a geometric series, because the ratio of consecutive terms is $\frac{1}{n+1}$, which changes.

---

:: id=direct-comparison-test-14 kp=direct-comparison-test d=1
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{5}{n+2}$ diverges by writing $a_n = \dfrac{5}{n+2}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{5}{3n}$

II. $b_n = \dfrac{5}{n}$

III. $b_n = \dfrac{1}{n}$

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** For divergence a valid benchmark passes two tests: $\sum b_n$ must **diverge**, and $a_n \ge b_n$ must hold for **every** $n \ge 1$.
**Step:** I: $\sum \frac{5}{3n}$ is a multiple of the harmonic series, so it diverges. The inequality $\frac{5}{n+2} \ge \frac{5}{3n}$ means $3n \ge n + 2$, i.e. $n \ge 1$, which is true for all $n$. I works.
**Step:** II: $\sum \frac5n$ diverges, but $\frac{5}{n+2} \ge \frac5n$ would need $n \ge n + 2$, which is never true. The benchmark is too big, so II fails.
**Step:** III: $\sum \frac1n$ diverges, and $\frac{5}{n+2} \ge \frac1n$ means $5n \ge n + 2$, i.e. $4n \ge 2$, true for all $n \ge 1$. III works. The answer is I and III only.

---

:: id=direct-comparison-test-15 kp=direct-comparison-test d=1
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2n-1}$ diverges by writing $a_n = \dfrac{1}{2n-1}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{2n}$

II. $b_n = \dfrac{1}{n}$

III. $b_n = \dfrac{1}{n^{2}}$

1. I only
2. I and II only
3. I and III only
4. II only
5. III only

**Correct:** 1

**Solution:**
**Step:** For divergence we need a **divergent** series $\sum b_n$ sitting below $a_n$, with $a_n \ge b_n$ for every $n \ge 1$.
**Step:** I: $\sum \frac{1}{2n} = \frac12\sum\frac1n$ diverges. The denominator $2n - 1$ is smaller than $2n$, so $\frac{1}{2n-1} \ge \frac{1}{2n}$ for every $n$. I works.
**Step:** II: $\sum\frac1n$ diverges, but $\frac{1}{2n-1} \ge \frac1n$ would need $n \ge 2n - 1$, i.e. $n \le 1$. At $n = 2$ we get $\frac13 \ge \frac12$, which is false. II fails.
**Step:** III: the inequality $\frac{1}{2n-1} \ge \frac{1}{n^2}$ is true (it reduces to $n^2 \ge 2n - 1$, i.e. $(n-1)^2 \ge 0$), but $\sum\frac{1}{n^2}$ converges. A convergent benchmark cannot prove divergence. Only I works.

---

:: id=direct-comparison-test-16 kp=direct-comparison-test d=2
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{2 + \cos n}{\sqrt{n}}$ diverges by writing $a_n = \dfrac{2+\cos n}{\sqrt n}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{\sqrt{n}}$

II. $b_n = \dfrac{3}{\sqrt{n}}$

III. $b_n = \dfrac{1}{2\sqrt{n}}$

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Since $\cos n \ge -1$, the numerator satisfies $2 + \cos n \ge 1$, so the smallest the numerator can be is $1$. Any benchmark with a constant above $1$ over $\sqrt n$ risks being too big.
**Step:** I: $\sum \frac{1}{\sqrt n}$ is a p-series with $p = \frac12 \le 1$, so it diverges, and $\frac{2+\cos n}{\sqrt n} \ge \frac{1}{\sqrt n}$ reduces to $2 + \cos n \ge 1$, true for all $n$. I works.
**Step:** II: $\sum \frac{3}{\sqrt n}$ diverges, but the inequality reduces to $2 + \cos n \ge 3$, i.e. $\cos n \ge 1$. This is false for most $n$ (for example $\cos 2 \approx -0.42$). II fails.
**Step:** III: $\sum \frac{1}{2\sqrt n}$ diverges, and the inequality reduces to $2 + \cos n \ge \frac12$, which is true. III works. The answer is I and III only.

---

:: id=direct-comparison-test-17 kp=direct-comparison-test d=2
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{2n+1}{n^{2}}$ diverges by writing $a_n = \dfrac{2n+1}{n^2}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{2}{n}$

II. $b_n = \dfrac{1}{n}$

III. $b_n = \dfrac{1}{2n}$

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** First simplify the comparison: $a_n = \dfrac{2n+1}{n^2} = \dfrac{2}{n} + \dfrac{1}{n^2}$, which is bigger than $\dfrac2n$ because $\frac{1}{n^2} > 0$.
**Step:** I: $\sum \frac2n$ diverges (twice the harmonic series), and $a_n \ge \frac2n$ by the line above. I works.
**Step:** II: $\sum\frac1n$ diverges, and $\frac2n \ge \frac1n$ so $a_n \ge \frac1n$ as well. III: $\sum\frac{1}{2n}$ diverges, and $\frac2n \ge \frac{1}{2n}$, so $a_n \ge \frac{1}{2n}$.
**Step:** All three benchmarks diverge and sit below $a_n$ for every $n$, so all three work: the answer is I, II and III. Any smaller multiple of $\frac1n$ also works; the choice is only a matter of which gives the cleanest inequality.

---

:: id=direct-comparison-test-18 kp=direct-comparison-test d=3
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n} + 2}$ diverges by writing $a_n = \dfrac{1}{\sqrt n+2}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{3\sqrt{n}}$

II. $b_n = \dfrac{1}{\sqrt{n}}$

III. $b_n = \dfrac{1}{n}$

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 1

**Solution:**
**Step:** The comparison must hold for **every** $n \ge 1$, not just for large $n$. Keep that in mind: an inequality that fails for the first few $n$ disqualifies the benchmark.
**Step:** I: $\sum \frac{1}{3\sqrt n}$ is a multiple of a p-series with $p = \frac12$, so it diverges. The inequality $\frac{1}{\sqrt n + 2} \ge \frac{1}{3\sqrt n}$ means $\sqrt n + 2 \le 3\sqrt n$, i.e. $2 \le 2\sqrt n$, i.e. $n \ge 1$. True for all $n$. I works.
**Step:** II: $\frac{1}{\sqrt n + 2} \ge \frac{1}{\sqrt n}$ would need $\sqrt n + 2 \le \sqrt n$, which is never true. II fails.
**Step:** III: $\sum\frac1n$ diverges. The inequality $\frac{1}{\sqrt n + 2} \ge \frac1n$ means $n \ge \sqrt n + 2$. At $n = 1$ that says $1 \ge 3$, false; at $n = 4$ it says $4 \ge 4$, true. It only starts to hold from $n = 4$ on, so it is not true for all $n$ and III fails as stated. Only I works.

---

:: id=direct-comparison-test-19 kp=direct-comparison-test d=2
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{6}{2n+1}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series converges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series diverges because its terms tend to $0$

**Correct:** 1

**Solution:**
**Step:** Step 1: let $a_n = \dfrac{6}{2n+1}$ and $b_n = \dfrac{2}{n}$. Both are positive for every $n \ge 1$. We chose $b_n$ by dropping the "$+1$" and rounding up the denominator: for $n \ge 1$, $2n + 1 \le 3n$.
**Step:** Step 2: $\sum b_n = 2\sum\frac1n$ is twice the harmonic series, a p-series with $p = 1 \le 1$, so it diverges.
**Step:** Step 3: since $2n + 1 \le 3n$, taking reciprocals reverses the inequality: $a_n = \dfrac{6}{2n+1} \ge \dfrac{6}{3n} = \dfrac{2}{n} = b_n$ for every $n$.
**Step:** Step 4: a series above a divergent one diverges, so $S$ diverges by the comparison test (option 1). Option 5 gives a wrong reason: the terms do tend to $0$, but that never proves divergence.

---

:: id=direct-comparison-test-20 kp=direct-comparison-test d=3
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{n+2}{n^{2} + 1}$. Which of the following is true?

1. The series converges by the comparison test
2. The series diverges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series converges because $\dfrac{n+2}{n^2+1} \to 0$

**Correct:** 2

**Solution:**
**Step:** The top has degree $1$ and the bottom has degree $2$, so the terms behave like $\frac{n}{n^2} = \frac1n$: the harmonic series is the natural benchmark. We need a version of $\frac1n$ that sits *below* $a_n$.
**Step:** Step 1: let $a_n = \dfrac{n+2}{n^2+1}$ and $b_n = \dfrac{1}{2n}$. Both are positive for every $n \ge 1$.
**Step:** Step 2: $\sum b_n = \frac12\sum\frac1n$ diverges (harmonic series).
**Step:** Step 3: bound the numerator from below and the denominator from above. The numerator satisfies $n + 2 \ge n$. For $n \ge 1$ we have $1 \le n^2$, so $n^2 + 1 \le 2n^2$. Therefore $a_n \ge \dfrac{n}{2n^2} = \dfrac{1}{2n} = b_n$ for every $n$.
**Step:** Step 4: a series above a divergent one diverges, so $S$ diverges by the comparison test (option 2). Terms tending to $0$ (option 5) prove nothing.

---

:: id=direct-comparison-test-21 kp=direct-comparison-test d=3
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{5 + \sin n}{3n}$. Which of the following is true?

1. The series converges by the comparison test
2. The series is a divergent p-series
3. The series diverges by the comparison test
4. The series is a convergent p-series
5. The series converges because the numerator is bounded

**Correct:** 3

**Solution:**
**Step:** The numerator $5 + \sin n$ wobbles, so first bound it. Since $-1 \le \sin n \le 1$, we get $4 \le 5 + \sin n \le 6$. For a divergence proof we need the *lower* bound, $5 + \sin n \ge 4$.
**Step:** Step 1: let $a_n = \dfrac{5+\sin n}{3n}$ and $b_n = \dfrac{4}{3n}$. Both are positive for every $n \ge 1$.
**Step:** Step 2: $\sum b_n = \frac43\sum \frac1n$ is a multiple of the harmonic series, so it diverges.
**Step:** Step 3: since $5 + \sin n \ge 4$ and $3n > 0$, we get $a_n = \dfrac{5+\sin n}{3n} \ge \dfrac{4}{3n} = b_n$ for every $n$.
**Step:** Step 4: $S$ diverges by the comparison test (option 3). A bounded numerator does not help convergence here (option 5): what matters is the $\frac1n$ factor underneath, which gives a harmonic-type series.

---

:: id=direct-comparison-test-22 kp=direct-comparison-test d=4
? Consider $S = \displaystyle\sum_{n=2}^{\infty} \frac{1}{\ln n}$. Which of the following is true?

1. The series converges by the comparison test, since $\dfrac{1}{\ln n} \le \dfrac1n$
2. The series diverges by the comparison test, since $\dfrac{1}{\ln n} \ge \dfrac1n$
3. The series diverges, because $\ln n \to \infty$
4. The series converges, because $\dfrac{1}{\ln n} \to 0$
5. The series is a divergent p-series

**Correct:** 2

**Solution:**
**Step:** The logarithm grows very slowly, so $\frac{1}{\ln n}$ shrinks slowly. Slower than $\frac1n$ suggests divergence. Use the fact that $\ln n \le n$ for every $n \ge 1$.
**Step:** Step 1: let $a_n = \dfrac{1}{\ln n}$ and $b_n = \dfrac1n$. For $n \ge 2$ we have $\ln n > 0$, so both are positive.
**Step:** Step 2: $\sum b_n$ is the harmonic series, so it diverges.
**Step:** Step 3: since $0 < \ln n \le n$, taking reciprocals reverses the inequality: $a_n = \dfrac{1}{\ln n} \ge \dfrac1n = b_n$. Option 1 has the inequality backwards.
**Step:** Step 4: a series above a divergent one diverges, so $S$ diverges by the comparison test (option 2). Option 3 states a fact about $\ln n$ but is not a valid reason for divergence: $\ln n \to \infty$ makes the *terms* shrink to $0$, and that never proves divergence. Option 4 is false for the same reason in reverse.

---

:: id=direct-comparison-test-23 kp=direct-comparison-test d=4
? Consider $S = \displaystyle\sum_{n=2}^{\infty} \frac{1}{\sqrt{n^{2} - 1}}$. Which of the following is true?

1. The series diverges by the comparison test, since $\dfrac{1}{\sqrt{n^2-1}} \ge \dfrac1n$
2. The series converges by the comparison test, since $\dfrac{1}{\sqrt{n^2-1}} \le \dfrac1n$
3. The series converges by the comparison test with $b_n = \dfrac{1}{n^2}$
4. The series is a convergent p-series
5. The series converges because $\dfrac{1}{\sqrt{n^2-1}} \to 0$

**Correct:** 1

**Solution:**
**Step:** For large $n$ the square root $\sqrt{n^2 - 1}$ is almost $\sqrt{n^2} = n$, so the term is close to $\frac1n$, the harmonic series. Decide which side of $\frac1n$ the term lies on.
**Step:** For $n \ge 2$ we have $n^2 - 1 < n^2$, so $\sqrt{n^2 - 1} < n$. Taking reciprocals reverses the inequality: $\dfrac{1}{\sqrt{n^2-1}} > \dfrac1n$. Both sides are positive for $n \ge 2$.
**Step:** The benchmark $\sum_{n=2}^{\infty} \frac1n$ diverges (harmonic series, dropping one term does not change that), and our series sits above it for every $n \ge 2$.
**Step:** By the comparison test, $S$ diverges (option 1). Option 2 reverses the inequality, and option 3 is false: the terms are far bigger than $\frac{1}{n^2}$. Check at $n = 2$: $\frac{1}{\sqrt3} \approx 0.577 \ge \frac12$ ✓.
