:: id=van-root-01 kp=root-test d=1
? For $a_n = \left(\dfrac{3n}{4n+1}\right)^n$, find $L = \displaystyle\lim_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The whole term is raised to the power $n$, which is the cue for the root test: the $n$th root cancels that power and leaves the base, $\sqrt[n]{a_n} = \dfrac{3n}{4n+1}$.
**Step:** Find the limit of the base. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{3}{4 + \frac1n} \to \dfrac34$.
**Step:** So $L = \frac34$. Since $L < 1$, the series $\sum \left(\frac{3n}{4n+1}\right)^n$ converges by the root test.

---

:: id=van-root-02 kp=root-test d=2
? **From Stewart §11.6 #25.** Use the root test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(\frac{n^2+1}{2n^2+1}\right)^n$$

1. Convergent, with $L = \frac12$
2. Divergent, with $L = 2$
3. No conclusion, since $L = 1$
4. Convergent, with $L = 0$
5. Divergent by the nth-term test

**Correct:** 1

**Solution:**
**Step:** The term is an $n$th power, so take the $n$th root: all terms are positive, and $\sqrt[n]{a_n} = \dfrac{n^2+1}{2n^2+1}$.
**Step:** Divide the top and the bottom by $n^2$: $\dfrac{1 + \frac{1}{n^2}}{2 + \frac{1}{n^2}} \to \dfrac12$, since $\frac{1}{n^2} \to 0$.
**Step:** $L = \frac12 < 1$, so the series is **convergent** by the root test (option 1). Option 5 confuses the base with the term: the base tends to $\frac12$, but the term $\left(\frac12\right)^n$-ish tends to $0$.

---

:: id=van-root-03 kp=root-test d=2
? **From Stewart §11.6 #26.** Use the root test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{(-2)^n}{n^n}$$

1. Divergent, with $L = 2$
2. Convergent, with $L = 0$
3. No conclusion, since $L = 1$
4. Divergent, because $(-2)^n$ grows
5. Convergent, with $L = \frac12$

**Correct:** 2

**Solution:**
**Step:** Both the top and the bottom are $n$th powers, so write the term as one power: $\dfrac{(-2)^n}{n^n} = \left(\dfrac{-2}{n}\right)^n$. The root test is the natural choice.
**Step:** Take absolute values and the $n$th root: $\sqrt[n]{|a_n|} = \dfrac{2}{n}$.
**Step:** As $n \to \infty$, $\frac2n \to 0$, so $L = 0 < 1$, and the series is **convergent** (absolutely) (option 2). The growing base $n$ in the bottom beats the fixed $2$ on top.

---

:: id=van-root-04 kp=root-test d=2
? **From Stewart §11.6 #32.** For the series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1-n}{2+3n}\right)^n$, find $L = \displaystyle\lim_{n\to\infty} \sqrt[n]{|a_n|}$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The term is an $n$th power, so the root test applies. With absolute values, $\sqrt[n]{|a_n|} = \left|\dfrac{1-n}{2+3n}\right| = \dfrac{n-1}{3n+2}$ for $n \ge 1$, because $1 - n \le 0$.
**Step:** Divide the top and the bottom by $n$: $\dfrac{1 - \frac1n}{3 + \frac2n} \to \dfrac13$.
**Step:** So $L = \frac13 < 1$, and the series converges absolutely. Notice that the base tends to $-\frac13$; the absolute value is what the root test uses.

---

:: id=van-root-05 kp=root-test d=3
? **From Stewart Ch. 11 Review #18.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n^{2n}}{(1+2n^2)^n}$$

1. Divergent, because $n^{2n}$ grows very fast
2. Convergent by the root test, with $L = \frac12$
3. Divergent by the root test, with $L = 2$
4. The root test gives $L = 1$, so no conclusion
5. Convergent by the ratio test, with $L = 0$

**Correct:** 2

**Solution:**
**Step:** Both the top and the bottom are raised to a power involving $n$: $n^{2n} = (n^2)^n$, and the bottom is $(\cdot)^n$. So the whole term is an $n$th power, and the root test is the natural choice:

$$a_n = \left(\frac{n^2}{1+2n^2}\right)^n$$
**Step:** Take the $n$th root (all terms are positive): $\sqrt[n]{a_n} = \dfrac{n^2}{1+2n^2}$.
**Step:** Divide the top and the bottom by $n^2$: $\dfrac{1}{\frac{1}{n^2} + 2} \to \dfrac12$.
**Step:** $L = \frac12 < 1$, so by the root test the series is **convergent** (option 2).
**Step:** Option 1 looks only at the top; the bottom grows just as fast, and their ratio is what counts. The ratio test would also work in principle, but it leads to a messy limit, while the root test removes the power in one step.

---

:: id=van-root-06 kp=root-test d=3
? **From Stewart §11.6 #27.** Use the root test to determine whether the series is convergent or divergent.

$$\sum_{n=2}^{\infty} \frac{(-1)^{n-1}}{(\ln n)^n}$$

1. Divergent, because $\ln n$ grows slowly
2. Convergent, with $L = 0$
3. No conclusion, since $L = 1$
4. Divergent, with $L = \infty$
5. Convergent, with $L = \frac{1}{\ln 2}$

**Correct:** 2

**Solution:**
**Step:** The bottom is an $n$th power, so the root test fits. Taking absolute values, $|a_n| = \dfrac{1}{(\ln n)^n} = \left(\dfrac{1}{\ln n}\right)^n$. (The sum starts at $n = 2$ because $\ln 1 = 0$.)
**Step:** The $n$th root removes the power: $\sqrt[n]{|a_n|} = \dfrac{1}{\ln n}$.
**Step:** As $n \to \infty$, $\ln n \to \infty$ (slowly, but without bound), so $\frac{1}{\ln n} \to 0$. Thus $L = 0 < 1$.
**Step:** The series is **convergent**, absolutely (option 2). Option 1 is a half-truth: $\ln n$ does grow slowly, but here it is raised to the $n$th power, which makes the bottom enormous. Option 5 uses the value at $n = 2$ instead of the limit.

---

:: id=van-root-07 kp=root-test d=3
? **From Stewart §11.6 #30.** Use the root test to determine whether the series is convergent or divergent.

$$\sum_{n=0}^{\infty} \left(\arctan n\right)^n$$

1. Convergent, because $\arctan n$ is bounded
2. Divergent, with $L = \frac{\pi}{2}$
3. No conclusion, since $L = 1$
4. Convergent, with $L = 0$
5. Divergent, with $L = \infty$

**Correct:** 2

**Solution:**
**Step:** The term is an $n$th power, so take the $n$th root: $\sqrt[n]{a_n} = \arctan n$ (for $n \ge 1$; the $n = 0$ term is just $1$ and does not affect convergence).
**Step:** The graph of $\arctan$ levels off at $\frac{\pi}{2}$, so $\arctan n \to \frac{\pi}{2} \approx 1.571$.
**Step:** $L = \frac{\pi}{2} > 1$, so by the root test the series is **divergent** (option 2).
**Step:** Option 1 is a trap: $\arctan n$ is bounded, but bounded by $\frac\pi2$, which is bigger than $1$. Raising numbers near $1.57$ to the $n$th power makes them grow without bound.

---

:: id=van-root-08 kp=root-test d=3
? **From Stewart §11.6 #35.** Determine whether the series is absolutely convergent, conditionally convergent or divergent.

$$\sum_{n=2}^{\infty} \left(\frac{n}{\ln n}\right)^n$$

1. Absolutely convergent, by the root test with $L = 0$
2. Divergent, by the root test with $L = \infty$
3. Conditionally convergent
4. The root test gives $L = 1$, so no conclusion
5. Absolutely convergent, because $\ln n$ grows

**Correct:** 2

**Solution:**
**Step:** The term is an $n$th power of $\frac{n}{\ln n}$, so the root test removes the power: $\sqrt[n]{a_n} = \dfrac{n}{\ln n}$.
**Step:** Find the limit. Both $n$ and $\ln n$ grow, but $n$ grows much faster. By L'Hôpital on $\frac{x}{\ln x}$ (an $\frac{\infty}{\infty}$ form): $\dfrac{1}{1/x} = x \to \infty$.
**Step:** So $L = \infty > 1$, and by the root test the series is **divergent** (option 2).
**Step:** Option 3 cannot apply: all the terms are positive, so there is no difference between convergence and absolute convergence here. Option 1 has the fraction upside down: the series $\sum \left(\frac{\ln n}{n}\right)^n$ would converge with $L = 0$.

---

:: id=van-root-09 kp=root-test d=3
? **From Stewart Ch. 11 Review #20.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{(-5)^{2n}}{n^2\,9^n}$$

1. Convergent by the alternating series test
2. Divergent by the root test, with $L = \frac{25}{9}$
3. Convergent by the root test, with $L = \frac{5}{9}$
4. No conclusion, since $L = 1$
5. Convergent by comparison with $\sum\frac{1}{n^2}$

**Correct:** 2

**Solution:**
**Step:** First simplify the sign: $(-5)^{2n} = \left((-5)^2\right)^n = 25^n$, which is positive. So the series is $\displaystyle\sum \frac{25^n}{n^2 9^n}$ and does **not** alternate (option 1 is wrong).
**Step:** Powers with exponent $n$ suggest the root test:

$$\sqrt[n]{a_n} = \frac{25}{9}\cdot\frac{1}{\left(\sqrt[n]{n}\right)^2}$$
**Step:** The standard limit $\sqrt[n]{n} \to 1$ makes the second factor tend to $1$. So $L = \frac{25}{9} \approx 2.78$.
**Step:** $L > 1$, so the series is **divergent** (option 2). (The ratio test gives the same $L$.) Option 3 forgot that the exponent $2n$ squares the $5$; option 5 ignores the exponential, which beats the $n^2$.

---

:: id=van-root-10 kp=root-test d=4
? **From Stewart §11.6 #28.** For the series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{-2n}{n+1}\right)^{5n}$, find $L = \displaystyle\lim_{n\to\infty} \sqrt[n]{|a_n|}$.

**Answer:** 32

**Solution:**
**Step:** The term is a power with exponent $5n$, so the root test is the tool. Take absolute values: $|a_n| = \left(\dfrac{2n}{n+1}\right)^{5n}$.
**Step:** The $n$th root divides the exponent $5n$ by $n$, leaving $5$:

$$\sqrt[n]{|a_n|} = \left(\frac{2n}{n+1}\right)^{5}$$
**Step:** Find the limit of the base: divide the top and the bottom by $n$, $\dfrac{2}{1 + \frac1n} \to 2$. So the root tends to $2^5 = 32$.
**Step:** $L = 32 > 1$, so the series diverges. The trap is to drop the $5$ and get $L = 2$: the verdict is the same, but the limit asked for is $32$.

---

:: id=van-root-11 kp=root-test d=4
? **From Stewart §11.6 #29.** Use the root test to determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(1 + \frac1n\right)^{n^2}$$

1. Convergent, with $L = 1$
2. No conclusion, since the base tends to $1$
3. Divergent, with $L = e$
4. Convergent, with $L = \frac1e$
5. Divergent, with $L = \infty$

**Correct:** 3

**Solution:**
**Step:** The exponent is $n^2$, so the term is an $n$th power of $\left(1 + \frac1n\right)^n$. The root test peels off one factor of $n$ from the exponent:

$$\sqrt[n]{a_n} = \left(1 + \frac1n\right)^{n^2/n} = \left(1 + \frac1n\right)^{n}$$
**Step:** This is the standard limit that defines $e$: $\left(1 + \frac1n\right)^n \to e \approx 2.718$.
**Step:** So $L = e > 1$, and by the root test the series is **divergent** (option 3).
**Step:** Options 1 and 2 are the "$1^\infty$" trap. The base $1 + \frac1n$ tends to $1$, but it is raised to the growing power $n$, and a $1^\infty$ form can tend to anything. Here it tends to $e$. You could also see divergence from the terms: $a_n = \left(\left(1 + \frac1n\right)^n\right)^n \approx e^n$, which grows without bound.

---

:: id=van-root-12 kp=root-test d=4
? **From Stewart §11.7 #37.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \left(\sqrt[n]{2} - 1\right)^n$$

1. Divergent, because $\sqrt[n]{2} \to 1$
2. Convergent by the root test, with $L = 0$
3. No conclusion, since $L = 1$
4. Divergent by the root test, with $L = 2$
5. Convergent by the root test, with $L = \ln 2$

**Correct:** 2

**Solution:**
**Step:** The term is an $n$th power, so the root test applies. Each base $\sqrt[n]{2} - 1$ is positive (since $\sqrt[n]2 > 1$), and the root removes the outer power:

$$\sqrt[n]{a_n} = \sqrt[n]{2} - 1 = 2^{1/n} - 1$$
**Step:** Find the limit. The exponent $\frac1n \to 0$, so $2^{1/n} \to 2^0 = 1$, and the root tends to $1 - 1 = 0$.
**Step:** $L = 0 < 1$, so by the root test the series **converges** (option 2).
**Step:** Compare with Stewart's #38, $\sum\left(\sqrt[n]{2} - 1\right)$ without the outer power, which *diverges* by limit comparison with $\sum\frac1n$. The outer power $n$ makes all the difference. Option 5 mixes the two: $\ln 2$ is the limit-comparison value for #38, not a root-test value.

---

:: id=van-root-13 kp=root-test d=5
? **From Stewart §11.7 #32.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{(n!)^n}{n^{4n}}$$

1. Convergent, because $n^{4n}$ grows faster
2. Divergent by the root test, since $\frac{n!}{n^4} \to \infty$
3. Convergent by the root test, with $L = 0$
4. No conclusion, since $L = 1$
5. Convergent by the ratio test, with $L = \frac{1}{e^4}$

**Correct:** 2

**Solution:**
**Step:** Both the top and the bottom are $n$th powers: $(n!)^n$ and $n^{4n} = (n^4)^n$. So the term is $\left(\dfrac{n!}{n^4}\right)^n$, and the root test removes the outer power.
**Step:** The $n$th root is $\sqrt[n]{a_n} = \dfrac{n!}{n^4}$.
**Step:** Find its limit. A factorial grows faster than any fixed power of $n$. To see it here, note that for $n \ge 5$,

$$\frac{n!}{n^4} = \frac{n(n-1)(n-2)(n-3)}{n^4}\cdot (n-4)!$$

where the first factor tends to $1$ and $(n-4)! \to \infty$. So $\frac{n!}{n^4} \to \infty$.
**Step:** $L = \infty > 1$, so by the root test the series is **divergent** (option 2).
**Step:** Option 1 is the trap: $n^{4n}$ is huge, but $(n!)^n$ is bigger once $n! > n^4$, which first happens at $n = 7$ ($5040 > 2401$). Check: at $n = 7$ the root is $\frac{5040}{2401} \approx 2.1$, already bigger than $1$, and it keeps growing.
