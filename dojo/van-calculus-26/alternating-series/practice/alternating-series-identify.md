:: id=van-asi-01 kp=alternating-series-identify d=1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n+1}{4n}$$

1. Converges by the alternating series test, because $b_n$ decreases
2. Diverges by the nth-term test, because $b_n \to \frac14$
3. Converges, because the signs alternate
4. Diverges, because $b_n \to 0$
5. Converges, because $b_n \to \frac14 < 1$

**Correct:** 2

**Solution:**
**Step:** Start with question 1 of the routine: does $b_n = \frac{n+1}{4n}$ tend to $0$? Divide the top and the bottom by $n$: $\dfrac{1 + \frac1n}{4} \to \dfrac14$, since $\frac1n \to 0$.
**Step:** The sizes settle near $\frac14$, so the terms $(-1)^n b_n$ keep jumping between values near $\frac14$ and $-\frac14$. They have no limit, and in particular they do not tend to $0$.
**Step:** By the nth-term test the series **diverges** (option 2). Option 1 is the trap: $b_n$ does decrease, but the alternating series test needs $b_n \to 0$ as well. Option 5 confuses this with a geometric ratio.

---

:: id=van-asi-02 kp=alternating-series-identify d=2
? **From Stewart §11.5 #7.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{3n-1}{2n+1}$$

1. Converges by the alternating series test
2. Converges, because the terms alternate in sign
3. Diverges by the nth-term test, because $b_n \to \frac32$
4. Diverges, because $b_n$ is increasing, though $b_n \to 0$
5. Converges, because $b_n \to \frac32$

**Correct:** 3

**Solution:**
**Step:** Name the size: $b_n = \dfrac{3n-1}{2n+1}$. Top and bottom have the same degree, which is the warning sign that $b_n$ does not shrink to $0$.
**Step:** Find the limit. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$:

$$\frac{3n-1}{2n+1} = \frac{3 - \frac1n}{2 + \frac1n} \longrightarrow \frac{3}{2}$$
**Step:** So for large $n$ the terms are close to $+\frac32$ when $n$ is even and to $-\frac32$ when $n$ is odd. A sequence that keeps returning to two values $3$ apart has no limit, so $\lim (-1)^n b_n$ is not $0$.
**Step:** By the nth-term test the series **diverges** (option 3). The alternating series test cannot be used at all, because its second condition, $b_n \to 0$, fails. Alternating signs never rescue terms that stay large.

---

:: id=van-asi-03 kp=alternating-series-identify d=2
? **From Stewart §11.5 #8.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^2}{n^2+n+1}$$

1. Diverges by the nth-term test, because $b_n \to 1$
2. Converges by the alternating series test
3. Converges, because $b_n < 1$ for every $n$
4. Diverges, because $\sum \frac{n^2}{n^2+n+1}$ diverges but the terms tend to $0$
5. Converges, because the bottom is larger than the top

**Correct:** 1

**Solution:**
**Step:** Question 1 first: does $b_n = \frac{n^2}{n^2+n+1}$ tend to $0$? Same degree top and bottom, so divide by $n^2$:

$$\frac{n^2}{n^2+n+1} = \frac{1}{1 + \frac1n + \frac{1}{n^2}} \longrightarrow \frac{1}{1 + 0 + 0} = 1$$
**Step:** So $b_n \to 1$, and the terms swing near $+1$ and $-1$ without settling. They do not tend to $0$.
**Step:** By the nth-term test the series **diverges** (option 1). Options 3 and 5 are true facts ($b_n < 1$, bottom bigger than top) that prove nothing: terms of size close to $1$ cannot add to a finite total, whatever their signs.

---

:: id=van-asi-04 kp=alternating-series-identify d=3
? **From Stewart §11.5 #3.** Test the series for convergence or divergence.

$$-\frac25 + \frac46 - \frac67 + \frac88 - \frac{10}{9} + \cdots$$

1. Converges by the alternating series test
2. Diverges by the nth-term test, because the sizes tend to $2$
3. Converges, because the sizes tend to $1$
4. Diverges by the nth-term test, because the sizes tend to $1$
5. Converges, because the signs alternate

**Correct:** 2

**Solution:**
**Step:** Find the general term from the pattern. The numerators $2, 4, 6, 8, 10$ are $2n$; the denominators $5, 6, 7, 8, 9$ are $n + 4$; the first term is negative. So the series is $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{2n}{n+4}$, with $b_n = \frac{2n}{n+4}$.
**Step:** Does $b_n \to 0$? Divide the top and the bottom by $n$: $\dfrac{2}{1 + \frac4n} \to 2$.
**Step:** So the sizes grow towards $2$ (already $\frac{10}{9} > 1$ at the fifth term), and the terms swing near $\pm 2$ with no limit.
**Step:** By the nth-term test the series **diverges** (option 2). Option 4 has the right verdict but the wrong limit: $\frac{8}{8} = 1$ is only the fourth term, not where the sizes settle. Reading the general term is what gives the true limit.

---

:: id=van-asi-05 kp=alternating-series-identify d=3
? **From Stewart §11.5 #13.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^{n-1} e^{2/n}$$

1. Converges by the alternating series test, because $e^{2/n}$ decreases
2. Diverges by the nth-term test, because $e^{2/n} \to 1$
3. Converges, because $\frac2n \to 0$
4. Diverges, because $e^{2/n} \to \infty$
5. Converges, because $e^{2/n} \to e^2$

**Correct:** 2

**Solution:**
**Step:** Name the size: $b_n = e^{2/n}$. As $n$ grows, the exponent $\frac2n$ shrinks, so $b_n$ does decrease. That is the trap: decreasing is only half of the alternating series test.
**Step:** Does $b_n \to 0$? The exponent tends to $0$, and $e^x$ is continuous, so $b_n \to e^0 = 1$, not $0$.
**Step:** So the terms swing near $+1$ and $-1$ and have no limit. By the nth-term test the series **diverges** (option 2).
**Step:** Options 1 and 3 both mistake a shrinking *exponent* for a shrinking *term*. An exponential never gets close to $0$ unless its exponent heads to $-\infty$.

---

:: id=van-asi-06 kp=alternating-series-identify d=3
? **From Stewart §11.5 #14.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^{n-1} \arctan n$$

1. Converges, because $\arctan n$ is bounded
2. Converges by the alternating series test
3. Diverges by the nth-term test, because $\arctan n \to \frac{\pi}{2}$
4. Diverges, because $\arctan n \to \infty$
5. Converges, because $\arctan n$ is increasing

**Correct:** 3

**Solution:**
**Step:** Name the size: $b_n = \arctan n$. The graph of $\arctan$ rises and levels off at the horizontal asymptote $y = \frac{\pi}{2}$, so $b_n \to \frac{\pi}{2} \approx 1.571$.
**Step:** That limit is not $0$, so the terms swing near $\pm\frac{\pi}{2}$ and have no limit.
**Step:** By the nth-term test the series **diverges** (option 3). The alternating series test fails twice here: $b_n$ does not tend to $0$, and it is increasing rather than decreasing (so option 5 is backwards).
**Step:** Option 4 has the right verdict for the wrong reason: $\arctan n$ stays below $\frac\pi2$. On a test, the reason is part of the answer.

---

:: id=van-asi-07 kp=alternating-series-identify d=3
? **From Stewart §11.5 #18.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \cos\!\left(\frac{\pi}{n}\right)$$

1. Converges by the alternating series test, because $\frac{\pi}{n}$ decreases to $0$
2. Diverges by the nth-term test, because $\cos\left(\frac\pi n\right) \to 1$
3. Converges, because $|\cos x| \le 1$
4. Diverges, because $\cos\left(\frac\pi n\right) \to 0$
5. Converges, like $\sum (-1)^n \sin\left(\frac\pi n\right)$

**Correct:** 2

**Solution:**
**Step:** Find the limit of the size. The angle $\frac{\pi}{n} \to 0$, and $\cos$ is continuous, so $\cos\left(\frac\pi n\right) \to \cos 0 = 1$.
**Step:** So for large $n$ the terms $(-1)^n\cos\left(\frac\pi n\right)$ are close to $+1$ or $-1$. They have no limit, so they do not tend to $0$.
**Step:** By the nth-term test the series **diverges** (option 2).
**Step:** Compare with Stewart's #17, $\sum (-1)^n\sin\left(\frac\pi n\right)$, which converges (option 5). The difference is $\sin 0 = 0$ but $\cos 0 = 1$. Option 1 makes the classic slip: the angle tends to $0$, not the term.

---

:: id=van-asi-08 kp=alternating-series-identify d=3
? **From Stewart §11.7 #21.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \cos\!\left(\frac{1}{n^2}\right)$$

1. Converges by the alternating series test
2. Converges, because $\frac{1}{n^2}$ gives a convergent p-series
3. Diverges by the nth-term test, because $\cos\left(\frac{1}{n^2}\right) \to 1$
4. Diverges, because $\cos$ oscillates
5. Converges, because the terms are bounded

**Correct:** 3

**Solution:**
**Step:** Stewart's strategy list says to check the nth-term test first when the terms might not shrink. Here the size is $b_n = \cos\left(\frac{1}{n^2}\right)$.
**Step:** The angle $\frac{1}{n^2} \to 0$, and $\cos$ is continuous, so $b_n \to \cos 0 = 1$.
**Step:** The terms therefore swing near $\pm 1$ and have no limit, so the series **diverges** by the nth-term test (option 3).
**Step:** Option 2 is the trap of seeing $\frac{1}{n^2}$ and thinking "p-series". The $\frac{1}{n^2}$ is inside a cosine, and the cosine of a tiny angle is close to $1$, not small.

---

:: id=van-asi-09 kp=alternating-series-identify d=3
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{2n}{n^2+5}$$

1. Diverges by the nth-term test
2. Converges by the alternating series test: $b_n \to 0$ and $b_n$ decreases for $n \ge 3$
3. Diverges, because $\sum \frac{2n}{n^2+5}$ diverges
4. Diverges, because $b_1 < b_2$
5. Converges, because $b_n \to 2$

**Correct:** 2

**Solution:**
**Step:** Question 1: does $b_n = \frac{2n}{n^2+5}$ tend to $0$? The bottom has the higher degree; dividing by $n^2$ gives $\dfrac{2/n}{1 + 5/n^2} \to 0$. So the nth-term test says nothing, and we go on to the alternating series test.
**Step:** Question 2: is $b_n$ decreasing? With $f(x) = \dfrac{2x}{x^2+5}$, the quotient rule gives

$$f'(x) = \frac{2(x^2+5) - 2x\cdot 2x}{(x^2+5)^2} = \frac{10 - 2x^2}{(x^2+5)^2}$$

which is negative when $x^2 > 5$, i.e. $x > \sqrt5 \approx 2.24$. So $b_n$ decreases from $n = 3$ on.
**Step:** Both conditions hold (eventually), so the series **converges** by the alternating series test (option 2). The early values $b_1 = \frac13$, $b_2 = \frac49$ rise before falling, which is allowed (option 4 is wrong).
**Step:** Option 3 is about the absolute values, which behave like $\sum\frac{2}{n}$ and diverge. So this series converges conditionally. Not every alternating series in this set diverges: always do question 1, then question 2.

---

:: id=van-asi-10 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{n}{n+3}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\ln(n+1)}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \left(1 + \frac1n\right)$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Series I: $b_n = \frac{n}{n+3} = \frac{1}{1 + 3/n} \to 1$. The sizes do not tend to $0$, so the terms swing near $\pm 1$, and I **diverges** by the nth-term test.
**Step:** Series II: $b_n = \frac{1}{\ln(n+1)}$. Since $\ln$ is increasing, $\ln(n+1)$ grows, so $b_n$ decreases; and $\ln(n+1) \to \infty$, so $b_n \to 0$. Both conditions hold, so II **converges** by the alternating series test.
**Step:** Series III: $b_n = 1 + \frac1n \to 1$. Again the sizes do not tend to $0$, so III **diverges** by the nth-term test, even though $b_n$ is decreasing.
**Step:** Only II converges (option 2). The two divergent series show the two ways to slip: in I the sizes grow towards $1$, in III they shrink towards $1$, but in both cases the limit is not $0$.

---

:: id=van-asi-11 kp=alternating-series-identify d=5
? **From Stewart §11.5 #19.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^n}{n!}$$

1. Converges by the alternating series test
2. Diverges by the nth-term test, because $\frac{n^n}{n!} \ge 1$ for every $n$
3. Converges, because $n!$ grows faster than any power
4. Diverges, because $\frac{n^n}{n!} \to 1$
5. Converges, because the terms alternate

**Correct:** 2

**Solution:**
**Step:** Name the size: $b_n = \dfrac{n^n}{n!}$. Both the top and the bottom are products of $n$ factors, so compare them factor by factor:

$$\frac{n^n}{n!} = \frac{n}{1}\cdot\frac{n}{2}\cdot\frac{n}{3}\cdots\frac{n}{n}$$
**Step:** Every factor $\frac{n}{k}$ with $k \le n$ is at least $1$. A product of numbers that are each at least $1$ is at least $1$, so $b_n \ge 1$ for every $n$. In fact the first factor alone is $n$, so $b_n \ge n$, and $b_n \to \infty$.
**Step:** So the terms $(-1)^n b_n$ do not tend to $0$; they swing with ever larger size. By the nth-term test the series **diverges** (option 2).
**Step:** Option 3 is the trap. $n!$ beats every *fixed* power $n^k$ or exponential $a^n$, but $n^n$ has a growing base and a growing exponent, and it beats $n!$.
**Step:** Option 4 is wrong about the limit: $b_2 = \frac{4}{2} = 2$, $b_3 = \frac{27}{6} = 4.5$, $b_4 = \frac{256}{24} \approx 10.7$. The sizes grow without bound.
