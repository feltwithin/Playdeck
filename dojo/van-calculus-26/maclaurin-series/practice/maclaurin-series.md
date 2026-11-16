:: id=maclaurin-series-01 kp=maclaurin-series d=1 section=maclaurin-series-sec1
? **From Stewart §11.10 #14.** In the Maclaurin series of $f(x) = e^{-2x}$, what is the coefficient of $x^3$?

**Answer:** -\frac{4}{3}

**Solution:**
**Step:** Substitute $-2x$ into the series of $e^x$: $e^{-2x} = \sum\frac{(-2x)^n}{n!} = \sum\frac{(-2)^nx^n}{n!}$.
**Step:** For $n = 3$ the coefficient is $\frac{(-2)^3}{3!} = \frac{-8}{6}$.
**Step:** Simplify: $-\frac43$. The same answer comes from $\frac{f'''(0)}{3!}$, since $f'''(x) = -8e^{-2x}$.

---

:: id=maclaurin-series-02 kp=maclaurin-series d=2 section=maclaurin-series-sec1
? **From Stewart §11.10 #15.** In the Maclaurin series of $f(x) = 2^x$, what is the coefficient of $x^2$?

**Answer:** \frac{(\ln2)^2}{2}

**Solution:**
**Step:** Write $2^x = e^{x\ln 2}$, so the series comes from substituting $x\ln 2$ into the series of $e^x$.
**Step:** That gives $2^x = \sum\frac{(x\ln 2)^n}{n!} = \sum\frac{(\ln 2)^n}{n!}x^n$.
**Step:** For $n = 2$ the coefficient is $\frac{(\ln 2)^2}{2!} = \frac{(\ln 2)^2}{2}$.
**Step:** Check by derivatives: $f''(x) = 2^x(\ln 2)^2$, so $\frac{f''(0)}{2!} = \frac{(\ln 2)^2}{2}$ ✓.

---

:: id=maclaurin-series-03 kp=maclaurin-series d=2 section=maclaurin-series-sec1
? **From Stewart §11.10 #11.** The Maclaurin series of $f(x) = (1 - x)^{-2}$ is $\sum c_nx^n$. Find $c_5$.

**Answer:** 6

**Solution:**
**Step:** Find the pattern of derivatives: $f' = 2(1 - x)^{-3}$, $f'' = 6(1 - x)^{-4}$, and in general $f^{(n)}(x) = (n + 1)!\,(1 - x)^{-n-2}$.
**Step:** At $0$: $f^{(n)}(0) = (n + 1)!$, so $c_n = \frac{(n + 1)!}{n!} = n + 1$.
**Step:** So $c_5 = 6$, and $(1 - x)^{-2} = 1 + 2x + 3x^2 + 4x^3 + \cdots$ for $|x| < 1$.

---

:: id=maclaurin-series-04 kp=maclaurin-series d=3 section=maclaurin-series-sec1
? **From Stewart §11.10 #42.** Use the series of $\frac{1}{1 + x}$ to find the Maclaurin series of $f(x) = \dfrac{x^2}{2 + x}$. What is the coefficient of $x^5$?

**Answer:** -\frac{1}{16}

**Solution:**
**Step:** Factor the $2$ out of the denominator to get the form $\frac{1}{1 + u}$: $\frac{x^2}{2 + x} = \frac{x^2}{2}\cdot\frac{1}{1 + \frac x2}$.
**Step:** Substitute $u = \frac x2$: $\frac{1}{1 + \frac x2} = \sum(-1)^n\frac{x^n}{2^n}$, valid for $|x| < 2$.
**Step:** Multiply by $\frac{x^2}{2}$: $f(x) = \sum\frac{(-1)^nx^{n+2}}{2^{n+1}}$.
**Step:** The power $x^5$ comes from $n = 3$: the coefficient is $\frac{(-1)^3}{2^4} = -\frac{1}{16}$.

---

:: id=maclaurin-series-05 kp=maclaurin-series d=3 section=maclaurin-series-sec1
? **From Stewart §11.10 #38.** Use the series of $e^x$ to find the coefficient of $x^3$ in the Maclaurin series of $f(x) = e^{3x} - e^{2x}$.

**Answer:** \frac{19}{6}

**Solution:**
**Step:** Substitute $3x$ and $2x$ into the series of $e^x$: $e^{3x} = \sum\frac{3^nx^n}{n!}$ and $e^{2x} = \sum\frac{2^nx^n}{n!}$.
**Step:** Subtract term by term: $f(x) = \sum\frac{(3^n - 2^n)x^n}{n!}$.
**Step:** For $n = 3$: $\frac{27 - 8}{6} = \frac{19}{6}$.
**Step:** The constant terms cancel ($1 - 1 = 0$), so the series starts with $x + \frac52x^2 + \frac{19}{6}x^3 + \cdots$.

---

:: id=maclaurin-series-06 kp=maclaurin-series d=3 section=maclaurin-series-sec2
? **From Stewart §11.10 #61.** Use series to evaluate $\displaystyle\lim_{x\to0}\frac{x - \ln(1 + x)}{x^2}$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The series of $\ln(1 + x)$ is $x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$. (Its derivative is $1 - x + x^2 - \cdots = \frac{1}{1 + x}$.)
**Step:** Subtract from $x$: $x - \ln(1 + x) = \frac{x^2}{2} - \frac{x^3}{3} + \cdots$; the $x$ terms cancel.
**Step:** Divide by $x^2$: $\frac12 - \frac x3 + \cdots$.
**Step:** As $x \to 0$ the terms with $x$ vanish, so the limit is $\frac12$.

---

:: id=maclaurin-series-07 kp=maclaurin-series d=3 section=maclaurin-series-sec2
? **From Stewart §11.10 #62.** Use series to evaluate $\displaystyle\lim_{x\to0}\frac{1 - \cos x}{1 + x - e^x}$.

**Answer:** -1

**Solution:**
**Step:** Numerator: $1 - \cos x = 1 - \left(1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots\right) = \frac{x^2}{2} - \frac{x^4}{24} + \cdots$.
**Step:** Denominator: $1 + x - e^x = 1 + x - \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right) = -\frac{x^2}{2} - \frac{x^3}{6} - \cdots$.
**Step:** Divide the top and bottom by $x^2$: $\frac{\frac12 - \frac{x^2}{24} + \cdots}{-\frac12 - \frac x6 - \cdots}$.
**Step:** As $x \to 0$ this tends to $\frac{1/2}{-1/2} = -1$.

---

:: id=maclaurin-series-08 kp=maclaurin-series d=3 section=maclaurin-series-sec2
? **From Stewart §11.10 #76.** Find the sum of the series $\displaystyle\sum_{n=0}^\infty\frac{3^n}{5^nn!}$.

**Answer:** e^{3/5}

**Solution:**
**Step:** Combine the powers: $\frac{3^n}{5^n} = \left(\frac35\right)^n$, so the series is $\sum\frac{(3/5)^n}{n!}$.
**Step:** Compare with $e^x = \sum\frac{x^n}{n!}$: this is the series of $e^x$ at $x = \frac35$.
**Step:** The series of $e^x$ converges for every $x$, so substituting $x = \frac35$ is allowed.
**Step:** So the sum is $e^{3/5} \approx 1.822$.

---

:: id=maclaurin-series-09 kp=maclaurin-series d=4 section=maclaurin-series-sec1
? **From Stewart §11.10 #67.** Find the first three nonzero terms of the Maclaurin series of $f(x) = e^{-x^2}\cos x$.

**Answer:** 1-\frac{3}{2}x^2+\frac{25}{24}x^4

**Solution:**
**Step:** Write both series up to $x^4$: $e^{-x^2} = 1 - x^2 + \frac{x^4}{2} - \cdots$ and $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \cdots$.
**Step:** Multiply like polynomials, keeping only powers up to $x^4$. Constant: $1$. The $x^2$ terms: $-\frac{x^2}{2} - x^2 = -\frac32x^2$.
**Step:** The $x^4$ terms: $\frac{x^4}{24} + (-x^2)\left(-\frac{x^2}{2}\right) + \frac{x^4}{2} = \left(\frac{1}{24} + \frac12 + \frac12\right)x^4 = \frac{25}{24}x^4$.
**Step:** So $e^{-x^2}\cos x = 1 - \frac32x^2 + \frac{25}{24}x^4 - \cdots$.

---

:: id=maclaurin-series-10 kp=maclaurin-series d=4 section=maclaurin-series-sec1
? **From Stewart §11.10 #70.** Find the first three nonzero terms of the Maclaurin series of $f(x) = e^x\ln(1 + x)$.

**Answer:** x+\frac{x^2}{2}+\frac{x^3}{3}

**Solution:**
**Step:** Write both series up to $x^3$: $e^x = 1 + x + \frac{x^2}{2} + \cdots$ and $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$.
**Step:** Multiply. The lowest term is $1\cdot x = x$. The $x^2$ terms: $1\cdot\left(-\frac{x^2}{2}\right) + x\cdot x = \frac{x^2}{2}$.
**Step:** The $x^3$ terms: $1\cdot\frac{x^3}{3} + x\cdot\left(-\frac{x^2}{2}\right) + \frac{x^2}{2}\cdot x = \frac{x^3}{3}$.
**Step:** So $e^x\ln(1 + x) = x + \frac{x^2}{2} + \frac{x^3}{3} + \cdots$.

---

:: id=maclaurin-series-11 kp=maclaurin-series d=4 section=maclaurin-series-sec2
? **From Stewart §11.10 #63.** Use series to evaluate $\displaystyle\lim_{x\to0}\frac{\sin x - x + \frac16x^3}{x^5}$.

**Answer:** \frac{1}{120}

**Solution:**
**Step:** Write the series of $\sin x$ far enough to reach $x^5$: $\sin x = x - \frac{x^3}{6} + \frac{x^5}{120} - \frac{x^7}{5040} + \cdots$.
**Step:** In the numerator the first two terms cancel against $-x + \frac16x^3$, leaving $\frac{x^5}{120} - \frac{x^7}{5040} + \cdots$.
**Step:** Divide by $x^5$: $\frac{1}{120} - \frac{x^2}{5040} + \cdots$.
**Step:** As $x \to 0$ the limit is $\frac{1}{120}$. L'Hospital's rule would need five rounds of differentiation to get the same result.

---

:: id=maclaurin-series-12 kp=maclaurin-series d=4 section=maclaurin-series-sec2
? **From Stewart §11.10 #79.** Find the sum of the series $3 + \dfrac{9}{2!} + \dfrac{27}{3!} + \dfrac{81}{4!} + \cdots$.

**Answer:** e^3-1

**Solution:**
**Step:** The general term is $\frac{3^n}{n!}$, starting at $n = 1$ (the first term is $\frac{3^1}{1!} = 3$).
**Step:** The full series of $e^x$ at $x = 3$ is $\sum_{n=0}^\infty\frac{3^n}{n!} = 1 + 3 + \frac{9}{2!} + \cdots = e^3$.
**Step:** Our series is missing only the $n = 0$ term, which is $1$.
**Step:** So the sum is $e^3 - 1 \approx 19.09$.

---

:: id=maclaurin-series-13 kp=maclaurin-series d=4 section=maclaurin-series-sec2
? **From Stewart §11.10 #78.** Find the sum of the series $1 - \ln 2 + \dfrac{(\ln 2)^2}{2!} - \dfrac{(\ln 2)^3}{3!} + \cdots$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The signs alternate and the general term is $\frac{(-\ln 2)^n}{n!}$, so this is the series of $e^x$ at $x = -\ln 2$.
**Step:** The series of $e^x$ converges for every $x$, so the sum is $e^{-\ln 2}$.
**Step:** Rewrite the exponent with the power law: $e^{-\ln 2} = \big(e^{\ln 2}\big)^{-1}$.
**Step:** Since $e^x$ and $\ln x$ undo each other, $e^{\ln 2} = 2$, so the sum is $2^{-1} = \frac12$.

---

:: id=maclaurin-series-14 kp=maclaurin-series d=5 section=maclaurin-series-sec2
? **From Stewart §11.10 #66.** Use series to evaluate $\displaystyle\lim_{x\to0}\frac{\tan x - x}{x^3}$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** We need the series of $\tan x$ up to $x^3$, which is not on the list, so compute it from derivatives: $f = \tan x$, $f' = \sec^2 x$, $f'' = 2\sec^2 x\tan x$.
**Step:** For $f'''$ use the Product Rule on $2\sec^2x\tan x$: $f''' = 4\sec^2 x\tan^2 x + 2\sec^4 x$.
**Step:** At $0$: $f(0) = 0$, $f'(0) = 1$, $f''(0) = 0$, $f'''(0) = 2$. So $\tan x = x + \frac{2}{3!}x^3 + \cdots = x + \frac{x^3}{3} + \cdots$.
**Step:** Then $\tan x - x = \frac{x^3}{3} + \cdots$, and dividing by $x^3$ gives $\frac13 + \cdots$.
**Step:** As $x \to 0$ the limit is $\frac13$.

---

:: id=maclaurin-series-15 kp=maclaurin-series d=5 section=maclaurin-series-sec2
? **From Stewart §11.10 #73.** Which function has the Maclaurin series $\displaystyle\sum_{n=0}^\infty\frac{(-1)^nx^{4n}}{n!} = 1 - x^4 + \frac{x^8}{2!} - \frac{x^{12}}{3!} + \cdots$?

1. $e^{x^4}$
2. $e^{-x^4}$
3. $\cos(x^2)$
4. $\frac{1}{1 + x^4}$
5. $e^{-x}$ with $x$ replaced by $4x$

**Correct:** 2

**Solution:**
**Step:** Combine the sign and the power: $(-1)^nx^{4n} = (-x^4)^n$, so the series is $\sum\frac{(-x^4)^n}{n!}$.
**Step:** That is the series of $e^u$ with $u = -x^4$, so the function is $e^{-x^4}$.
**Step:** Option 4, $\frac{1}{1 + x^4} = 1 - x^4 + x^8 - \cdots$, has no factorials in the denominators.
**Step:** Option 3, $\cos(x^2) = 1 - \frac{x^4}{2} + \cdots$, already differs in the $x^4$ term.
**Step:** Option 1 has all plus signs, and option 5, $e^{-4x}$, contains every power of $x$, not only multiples of $4$.
