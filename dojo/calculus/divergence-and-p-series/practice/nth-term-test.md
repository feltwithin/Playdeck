:: id=nth-term-test-01 kp=nth-term-test d=1
? Apply the nth-term test to $\displaystyle\sum_{n=1}^{\infty} \frac{6n-1}{3n+4}$. What does it tell us?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms tend to $2$, so the series converges
4. The terms tend to $2$, so the series diverges
5. The terms tend to $\infty$, so the series diverges

**Correct:** 4

**Solution:**
**Step:** The nth-term test needs only one thing: the limit of the terms $a_n = \dfrac{6n-1}{3n+4}$. If that limit is not $0$, the series diverges; if it is $0$, the test is silent.
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$, the highest power of $n$ in the denominator: $a_n = \dfrac{6 - \frac1n}{3 + \frac4n}$.
**Step:** The pieces $\frac1n$ and $\frac4n$ tend to $0$, because a fixed number over an ever-growing $n$ shrinks. So $\lim a_n = \dfrac{6 - 0}{3 + 0} = 2$.
**Step:** The limit is $2 \neq 0$, so the series diverges by the nth-term test (option 4). Sanity check: far out, every term is close to $2$, so each new term adds about $2$ to the total, and the total cannot settle.

---

:: id=nth-term-test-02 kp=nth-term-test d=1
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}$?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms tend to $1$, so the series diverges
4. The terms tend to $\infty$, so the series diverges
5. The terms have no limit, so the series diverges

**Correct:** 2

**Solution:**
**Step:** Start with the limit of the terms. The numerator of $\dfrac{1}{n^2}$ stays at $1$ while the denominator $n^2$ grows without bound, so the fraction shrinks: $n = 10$ gives $0.01$ and $n = 100$ gives $0.0001$. So $\lim a_n = 0$.
**Step:** The nth-term test can only prove divergence, and it does so when the limit is **not** $0$. Here the limit is $0$, so the test proves nothing about divergence.
**Step:** It does not prove convergence either. "Terms tend to $0$" is necessary for convergence but not sufficient, so option 1 is the tempting mistake. The correct reading is "no conclusion" (option 2).
**Step:** For the record, this series does converge, but you will need the p-series test to show it. The series $\sum \frac1n$ has terms tending to $0$ just like this one, and it diverges.

---

:: id=nth-term-test-03 kp=nth-term-test d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{3n - 1}{2n + 5}$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** This is the limit of the terms $a_n = \dfrac{3n-1}{2n+5}$, which is what the nth-term test needs. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$, the highest power of $n$ in the denominator.
**Step:** After dividing, $\dfrac{3n-1}{2n+5} = \dfrac{3 - \frac1n}{2 + \frac5n}$.
**Step:** The pieces $\frac1n$ and $\frac5n$ tend to $0$, because a fixed number over a growing $n$ shrinks. So the limit is $\dfrac{3 - 0}{2 + 0} = \dfrac32$.
**Step:** Since $\frac32 \neq 0$, the series $\sum \frac{3n-1}{2n+5}$ diverges by the nth-term test. Check: at $n = 1000$ the term is $\frac{2999}{2005} \approx 1.496$, already close to $1.5$.

---

:: id=nth-term-test-04 kp=nth-term-test d=2
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} (-1)^n$?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms have no limit, so the series diverges
4. The terms tend to $1$, so the series diverges
5. The terms tend to $-1$, so the series diverges

**Correct:** 3

**Solution:**
**Step:** Write out the terms: $a_n = (-1)^n$ is $-1, 1, -1, 1, \dots$ forever. We need to know what happens to them in the long run.
**Step:** The terms never settle near a single number: they keep jumping between $-1$ and $1$. So $\lim a_n$ does not exist. In particular the terms never come close to $0$, since every one of them has size $1$.
**Step:** The nth-term test says that if the limit is not $0$ **or does not exist**, the series diverges. So this series diverges (option 3). Options 4 and 5 claim a limit that does not exist.
**Step:** Check with the partial sums: $S_1 = -1$, $S_2 = 0$, $S_3 = -1$, $S_4 = 0, \dots$. They keep returning to the two values $-1$ and $0$, which are $1$ apart, so they never settle.

---

:: id=nth-term-test-05 kp=nth-term-test d=2
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n^2+1}$?

1. The terms tend to $1$, so the series diverges
2. The terms tend to $0$, so the series converges
3. The terms tend to $0$, so the test gives no conclusion
4. The terms tend to $\infty$, so the series diverges
5. The terms have no limit, so the series diverges

**Correct:** 3

**Solution:**
**Step:** The test needs $\lim a_n$ for $a_n = \dfrac{n}{n^2+1}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$, the highest power in the denominator.
**Step:** After dividing, $a_n = \dfrac{\frac1n}{1 + \frac{1}{n^2}}$.
**Step:** As $n$ grows, $\frac1n \to 0$ and $\frac{1}{n^2} \to 0$, so $\lim a_n = \dfrac{0}{1 + 0} = 0$. The bottom degree is higher than the top degree, which is the cue that the terms shrink to $0$.
**Step:** The limit is $0$, so the test gives no conclusion (option 3). It does not say the series converges: the terms $\frac{n}{n^2+1}$ behave like $\frac1n$ for large $n$, and $\sum \frac1n$ diverges.

---

:: id=nth-term-test-08 kp=nth-term-test d=3
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \sin n$ (with $n$ in radians)?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms keep oscillating, so the test gives no conclusion
4. The terms do not tend to $0$, so the series diverges
5. The terms tend to $1$, so the series diverges

**Correct:** 4

**Solution:**
**Step:** The terms $\sin n$ bounce between $-1$ and $1$. The test needs to know whether they tend to $0$, so the real question is whether they eventually stay small.
**Step:** The sine is bigger than $\frac12$ on every interval $\left(\frac{\pi}{6} + 2\pi k,\ \frac{5\pi}{6} + 2\pi k\right)$. Each of these intervals has length $\frac{2\pi}{3} \approx 2.09$, which is more than $1$, so each one contains a whole number $n_k$. For that $n_k$ we get $\sin n_k > \frac12$.
**Step:** There is such an $n_k$ for every $k = 1, 2, 3, \dots$, so infinitely many terms exceed $\frac12$. A sequence that tends to $0$ must eventually stay below $\frac12$, so $\sin n$ does **not** tend to $0$.
**Step:** The nth-term test says that when the terms do not tend to $0$ (whether the limit is non-zero or fails to exist), the series diverges. So the answer is option 4. Oscillating is not a reason for "no conclusion": here it is exactly the reason the test works.

---

:: id=nth-term-test-09 kp=nth-term-test d=3
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{10^{\,n}}$?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms tend to $1$, so the series diverges
4. The terms have no limit, so the test gives no conclusion
5. The terms tend to $\infty$, so the series diverges

**Correct:** 5

**Solution:**
**Step:** We need $\lim a_n$ for $a_n = \dfrac{n!}{10^n}$. Both the top and the bottom grow, so ask which grows faster by comparing consecutive terms.
**Step:** Form the ratio and cancel: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{10^{n+1}}\cdot\dfrac{10^n}{n!} = \dfrac{n+1}{10}$.
**Step:** Each step multiplies the term by $\frac{n+1}{10}$. Once $n \ge 19$ that factor is at least $2$, so the terms at least double at every step from then on. Doubling forever passes any bound, so $a_n \to \infty$. In short, a factorial outgrows any exponential.
**Step:** The terms tend to $\infty$, which is not $0$, so the series diverges by the nth-term test (option 5). Early terms do shrink ($a_1 = 0.1$, $a_2 = 0.02$), but only the long-run behaviour matters.

---

:: id=nth-term-test-12 kp=nth-term-test d=4
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \sqrt[n]{n}$?

1. The terms tend to $0$, so the series converges
2. The terms tend to $0$, so the test gives no conclusion
3. The terms tend to $1$, so the series converges
4. The terms tend to $1$, so the series diverges
5. The terms tend to $\infty$, so the series diverges

**Correct:** 4

**Solution:**
**Step:** The terms are $a_n = n^{1/n}$, a power where both the base and the exponent change with $n$. The usual trick is to write it as an exponential: $n^{1/n} = e^{\frac{\ln n}{n}}$.
**Step:** Look at the exponent $\dfrac{\ln n}{n}$. A power of $n$ outgrows a logarithm, so $\dfrac{\ln n}{n} \to 0$. (Check: $n = 1000$ gives $\frac{6.9}{1000} \approx 0.007$.)
**Step:** Since the exponent tends to $0$, $a_n = e^{\frac{\ln n}{n}} \to e^0 = 1$.
**Step:** The limit is $1 \neq 0$, so the series diverges by the nth-term test (option 4). Option 3 is the trap: a limit of $1$ does not mean a convergent series, because the terms would have to tend to $0$.

---

:: id=nth-term-test-13 kp=nth-term-test d=4
? Let $a_n = \sqrt{n+1} - \sqrt{n}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \neq 0$

III. Using the nth-term test alone, no conclusion can be drawn about whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

1. I only
2. II and III only
3. I and III only
4. III only
5. II only

**Correct:** 3

**Solution:**
**Step:** The limit $\infty - \infty$ is not a number, so we need to rewrite $a_n$. Multiply and divide by the conjugate $\sqrt{n+1} + \sqrt{n}$, which turns the difference into a single fraction.
**Step:** The top becomes $(\sqrt{n+1})^2 - (\sqrt n)^2 = (n+1) - n = 1$, so $a_n = \dfrac{1}{\sqrt{n+1} + \sqrt{n}}$.
**Step:** The denominator grows without bound as $n \to \infty$, so $a_n \to 0$. Statement I is true and II is false.
**Step:** Since the limit is $0$, the test is silent, so III is true. The answer is I and III only. (This silence hides a real divergence: the sum telescopes to $S_N = \sqrt{N+1} - 1$, which grows without bound. The nth-term test simply cannot see it.)

---

:: id=nth-term-test-14 kp=nth-term-test d=4
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt{n^2 + n} - n\right)$?

1. The terms tend to $0$, so the test gives no conclusion
2. The terms tend to $\tfrac12$, so the series converges
3. The terms tend to $\tfrac12$, so the series diverges
4. The terms tend to $\infty$, so the series diverges
5. The terms tend to $1$, so the series diverges

**Correct:** 3

**Solution:**
**Step:** The limit has the form $\infty - \infty$, which is not a number, so rewrite the term first. Multiply and divide by the conjugate $\sqrt{n^2+n} + n$.
**Step:** The top becomes $(n^2 + n) - n^2 = n$, so $a_n = \dfrac{n}{\sqrt{n^2+n} + n}$.
**Step:** Divide the top and the bottom by $n$. Since $\dfrac{\sqrt{n^2+n}}{n} = \sqrt{1 + \frac1n}$ for $n > 0$, we get $a_n = \dfrac{1}{\sqrt{1 + \frac1n} + 1}$.
**Step:** As $\frac1n \to 0$, the limit is $\dfrac{1}{\sqrt{1} + 1} = \dfrac12$. It is not $0$, so the series diverges by the nth-term test (option 3).
**Step:** Check: at $n = 100$, $\sqrt{10100} - 100 \approx 0.4988$, close to $\frac12$.

---

:: id=nth-term-test-17 kp=nth-term-test d=1
? Apply the nth-term test to $\displaystyle\sum_{n=1}^{\infty} \left(\ln n + 3n\right)$. What does it tell us?

1. The terms tend to $0$, so the test gives no conclusion
2. The terms tend to $0$, so the series converges
3. The terms tend to $\infty$, so the test gives no conclusion
4. The terms tend to $3$, so the series diverges
5. The terms tend to $\infty$, so the series diverges

**Correct:** 5

**Solution:**
**Step:** The test needs the limit of $a_n = \ln n + 3n$. Look at each piece separately.
**Step:** The piece $3n$ grows without bound. The piece $\ln n$ also grows without bound, although slowly. Both are positive, so their sum grows without bound as well: $\lim a_n = \infty$.
**Step:** An infinite limit is certainly not $0$, so the series diverges by the nth-term test (option 5). A limit of $\infty$ is not a case of "no conclusion"; that is reserved for a limit of exactly $0$.
**Step:** Sanity check: the terms $3, 6.7, 10.1, 13.4, \dots$ keep climbing, so the totals climb without bound.

---

:: id=nth-term-test-18 kp=nth-term-test d=1
? Apply the nth-term test to $\displaystyle\sum_{n=1}^{\infty} \frac{4^{\,n}}{3n+2}$. What does it tell us?

1. The terms tend to $0$, so the series converges
2. The terms tend to $\infty$, so the series diverges
3. The terms tend to $\tfrac43$, so the series diverges
4. The terms tend to $\infty$, so the test gives no conclusion
5. The terms tend to $0$, so the test gives no conclusion

**Correct:** 2

**Solution:**
**Step:** The top is an exponential $4^n$ and the bottom is a linear $3n+2$. Exponentials outgrow powers, so expect the terms to blow up.
**Step:** To see it, divide the top and the bottom by $n$: $a_n = \dfrac{\;4^n / n\;}{3 + \frac2n}$. The bottom tends to $3$. The top $\dfrac{4^n}{n}$ grows without bound, because $4^n$ is multiplied by $4$ at every step while $n$ only grows by $1$.
**Step:** An unbounded top over a bottom near $3$ means $a_n \to \infty$.
**Step:** The terms do not tend to $0$, so the series diverges by the nth-term test (option 2). Spot-check: $a_5 = \frac{1024}{17} \approx 60$ and $a_{10} \approx 32\,768$.

---

:: id=nth-term-test-19 kp=nth-term-test d=2
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \frac{\cos n}{n+2}$?

1. The terms tend to $0$, so the test gives no conclusion
2. The terms tend to $0$, so the series converges
3. The terms have no limit, so the series diverges
4. The terms tend to $1$, so the series diverges
5. The terms tend to $0$, so the series diverges

**Correct:** 1

**Solution:**
**Step:** The numerator $\cos n$ wobbles, so we cannot divide through directly. Instead use the fact that $-1 \le \cos n \le 1$ and divide all three parts by the positive number $n+2$.
**Step:** That gives the squeeze $-\dfrac{1}{n+2} \le \dfrac{\cos n}{n+2} \le \dfrac{1}{n+2}$.
**Step:** The outer terms tend to $0$: dividing top and bottom by $n$, $\dfrac{1}{n+2} = \dfrac{\frac1n}{1 + \frac2n} \to \dfrac{0}{1+0} = 0$. A term trapped between two things that tend to $0$ also tends to $0$.
**Step:** So $\lim a_n = 0$ and the nth-term test is silent (option 1). Oscillation in the numerator did not stop the limit from existing, and "limit $0$" never proves convergence or divergence.

---

:: id=nth-term-test-20 kp=nth-term-test d=2
? What does the nth-term test tell us about $\displaystyle\sum_{n=1}^{\infty} \frac{5n^2 - n + 1}{n^3 + 4n}$?

1. The terms tend to $5$, so the series diverges
2. The terms tend to $0$, so the series converges
3. The terms tend to $\infty$, so the series diverges
4. The terms tend to $0$, so the test gives no conclusion
5. The terms tend to $0$, so the series diverges

**Correct:** 4

**Solution:**
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$, the highest power of $n$ in the denominator.
**Step:** After dividing, $a_n = \dfrac{\frac5n - \frac{1}{n^2} + \frac{1}{n^3}}{1 + \frac{4}{n^2}}$.
**Step:** Every fraction in the top ($\frac5n$, $\frac1{n^2}$, $\frac1{n^3}$) tends to $0$, and $\frac4{n^2} \to 0$ in the bottom, so $\lim a_n = \dfrac{0 - 0 + 0}{1 + 0} = 0$. The top has a lower degree ($2$) than the bottom ($3$), which always gives limit $0$.
**Step:** The limit is $0$, so the test gives no conclusion (option 4). It would be a mistake to read this as "diverges" or "converges".

---

:: id=nth-term-test-21 kp=nth-term-test d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{8n^2 + 3}{5n^2 - n}$. Give an exact fraction.

**Answer:** \frac{8}{5}

**Solution:**
**Step:** This is the limit of the terms of $\sum \dfrac{8n^2+3}{5n^2-n}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n^2$, the highest power in the denominator.
**Step:** After dividing, $\dfrac{8n^2+3}{5n^2-n} = \dfrac{8 + \frac{3}{n^2}}{5 - \frac1n}$.
**Step:** The pieces $\frac{3}{n^2}$ and $\frac1n$ tend to $0$, so the limit is $\dfrac{8 + 0}{5 - 0} = \dfrac85$.
**Step:** When the degrees match, the limit is the ratio of the leading coefficients, $\frac85$ here. Since it is not $0$, the series diverges by the nth-term test.

---

:: id=nth-term-test-22 kp=nth-term-test d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{4n + 7}{n^2 + 2}$.

**Answer:** 0

**Solution:**
**Step:** This is the limit of the terms of $\sum \dfrac{4n+7}{n^2+2}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$, the highest power in the denominator.
**Step:** After dividing, $\dfrac{4n+7}{n^2+2} = \dfrac{\frac4n + \frac{7}{n^2}}{1 + \frac{2}{n^2}}$.
**Step:** The pieces $\frac4n$, $\frac{7}{n^2}$ and $\frac2{n^2}$ all tend to $0$, so the limit is $\dfrac{0 + 0}{1 + 0} = 0$.
**Step:** Because the limit is $0$, the nth-term test gives no conclusion about $\sum \frac{4n+7}{n^2+2}$. The top has lower degree than the bottom, which is the cue for a limit of $0$.

---

:: id=nth-term-test-23 kp=nth-term-test d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{2\cdot 4^{\,n} + 3^{\,n}}{4^{\,n} + 5}$.

**Answer:** 2

**Solution:**
**Step:** Exponentials with different bases are involved, so look for the largest base. Here it is $4$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $4^n$.
**Step:** The top becomes $2 + \dfrac{3^n}{4^n} = 2 + \left(\dfrac34\right)^n$ and the bottom becomes $1 + \dfrac{5}{4^n}$.
**Step:** Now $\left(\frac34\right)^n \to 0$ because $\frac34 < 1$ (each step shrinks it by the factor $\frac34$), and $\frac{5}{4^n} \to 0$ because $4^n$ grows without bound.
**Step:** So the limit is $\dfrac{2 + 0}{1 + 0} = 2$. The limit is not $0$, so $\sum \dfrac{2\cdot 4^n + 3^n}{4^n+5}$ diverges by the nth-term test.

---

:: id=nth-term-test-24 kp=nth-term-test d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{3^{\,n+1}}{3^{\,n} + 2^{\,n}}$.

**Answer:** 3

**Solution:**
**Step:** Start by splitting the power on the top: $3^{n+1} = 3\cdot 3^n$. The largest base in the expression is $3$, so divide the top and the bottom by $3^n$.
**Step:** The top becomes $3$ and the bottom becomes $1 + \dfrac{2^n}{3^n} = 1 + \left(\dfrac23\right)^n$, giving $\dfrac{3}{1 + \left(\frac23\right)^n}$.
**Step:** Since $\frac23 < 1$, each step shrinks $\left(\frac23\right)^n$ by the factor $\frac23$, so $\left(\frac23\right)^n \to 0$.
**Step:** The limit is $\dfrac{3}{1 + 0} = 3$. It is not $0$, so $\sum \dfrac{3^{n+1}}{3^n + 2^n}$ diverges by the nth-term test. Check: at $n = 10$ the value is $\frac{177\,147}{60\,073} \approx 2.95$.

---

:: id=nth-term-test-25 kp=nth-term-test d=2
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{3\,(n+1)!}{(n+2)!}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n}}{n+7}$

III. $\displaystyle\sum_{n=1}^{\infty} 6\left(\frac45\right)^{n}$

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 2

**Solution:**
**Step:** For each series find the limit of the terms. The test catches the series whose terms do not tend to $0$, and is silent about the others.
**Step:** Series I: $(n+2)! = (n+2)\,(n+1)!$, so the term simplifies to $\dfrac{3}{n+2}$. Dividing the top and the bottom by $n$ gives $\dfrac{\frac3n}{1 + \frac2n} \to \dfrac{0}{1+0} = 0$. The limit is $0$, so the test is silent.
**Step:** Series II: the top is an exponential and the bottom is linear, and an exponential outgrows a power, so $\dfrac{2^n}{n+7} \to \infty$. The terms do not tend to $0$, so II diverges by the test.
**Step:** Series III: this is geometric with $|r| = \frac45 < 1$, so $\left(\frac45\right)^n \to 0$ and the terms tend to $0$. The test is silent. Only II is caught: the answer is II only.

---

:: id=nth-term-test-26 kp=nth-term-test d=2
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(n+1)!}{3\,n!}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{5^{\,n}}{n!}$

III. $\displaystyle\sum_{n=1}^{\infty} \left(\frac34\right)^{n}$

1. II only
2. III only
3. I only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** For each series find the limit of the terms. Only a limit that is not $0$ lets the test conclude divergence.
**Step:** Series I: $(n+1)! = (n+1)\,n!$, so the term simplifies to $\dfrac{n+1}{3}$, which grows without bound. The terms do not tend to $0$, so I diverges by the test.
**Step:** Series II: a factorial outgrows any exponential, so $\dfrac{5^n}{n!} \to 0$. (Consecutive terms are related by the factor $\frac{5}{n+1}$, which is below $1$ once $n \ge 5$ and keeps getting smaller.) The test is silent.
**Step:** Series III: geometric with $r = \frac34$ and $|r| < 1$, so the terms tend to $0$ and the test is silent. Only I is caught: the answer is I only.

---

:: id=nth-term-test-27 kp=nth-term-test d=3
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{2n^2+1}{n^2+n}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{2n+1}{n^2+n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-2)^{\,n}$

1. I only
2. III only
3. II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Find the limit of the terms in each series, and remember that "no limit" also counts as divergence.
**Step:** Series I: divide the top and the bottom by $n^2$ to get $\dfrac{2 + \frac{1}{n^2}}{1 + \frac1n} \to \dfrac{2 + 0}{1 + 0} = 2$. The limit is not $0$, so I diverges by the test.
**Step:** Series II: divide the top and the bottom by $n^2$ to get $\dfrac{\frac2n + \frac{1}{n^2}}{1 + \frac1n} \to \dfrac{0}{1} = 0$. The limit is $0$, so the test is silent.
**Step:** Series III: the terms are $-2, 4, -8, 16, \dots$. Their size $2^n$ grows without bound and their sign flips, so there is no limit, and certainly not $0$. III diverges by the test. The answer is I and III only.

---

:: id=nth-term-test-28 kp=nth-term-test d=3
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=2}^{\infty} \frac{\ln n}{n}$

II. $\displaystyle\sum_{n=2}^{\infty} \frac{n}{\ln n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{e^{\,n}}$

1. I only
2. III only
3. II and III only
4. I and II only
5. II only

**Correct:** 5

**Solution:**
**Step:** Compare growth rates in each series: powers outgrow logarithms, and exponentials outgrow powers.
**Step:** Series I: a power of $n$ outgrows $\ln n$, so $\dfrac{\ln n}{n} \to 0$ (at $n = 1000$ it is only $0.007$). The limit is $0$ and the test is silent.
**Step:** Series II is the reciprocal of the terms in series I. Since $\dfrac{\ln n}{n} \to 0$ through positive values, its reciprocal $\dfrac{n}{\ln n} \to \infty$. The terms do not tend to $0$, so II diverges by the test.
**Step:** Series III: the exponential $e^n$ outgrows $n^2$, so $\dfrac{n^2}{e^n} \to 0$ and the test is silent. Only II is caught: the answer is II only.

---

:: id=nth-term-test-29 kp=nth-term-test d=4
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(n+2)!}{(n+1)!\;n}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{n^{10}}{2^{\,n}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{7^{\,n}}{n!}$

1. II only
2. I and II only
3. III only
4. II and III only
5. I only

**Correct:** 5

**Solution:**
**Step:** Find the limit of the terms in each series; the test only catches a limit that is not $0$.
**Step:** Series I: $(n+2)! = (n+2)\,(n+1)!$, so the factorials cancel and the term becomes $\dfrac{n+2}{n} = 1 + \dfrac2n$. As $\frac2n \to 0$ the limit is $1$. It is not $0$, so I diverges by the test.
**Step:** Series II: the exponential $2^n$ outgrows every power of $n$, even $n^{10}$, so $\dfrac{n^{10}}{2^n} \to 0$. The huge exponent only delays the takeover (the terms grow for a while), but the limit is $0$ and the test is silent.
**Step:** Series III: the factorial $n!$ outgrows the exponential $7^n$, so $\dfrac{7^n}{n!} \to 0$ and the test is silent.
**Step:** Only I is caught, so the answer is I only. The tempting wrong picks are to treat a huge-looking numerator like $n^{10}$ as divergent.

---

:: id=nth-term-test-30 kp=nth-term-test d=5
? According to the nth-term test **alone**, which of the series below diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt{n^2+1} - n\right)$

II. $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt{n^2+2n} - n\right)$

III. $\displaystyle\sum_{n=1}^{\infty} n\left(\sqrt{1 + \tfrac1n} - 1\right)$

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Each term has the form "square root minus something", which tends to $\infty - \infty$ or $\infty \cdot 0$ if you plug in directly. In every case multiply and divide by the conjugate to remove the subtraction.
**Step:** Series I: the conjugate of $\sqrt{n^2+1} - n$ is $\sqrt{n^2+1} + n$. The top becomes $(n^2+1) - n^2 = 1$, so the term is $\dfrac{1}{\sqrt{n^2+1} + n}$. The bottom grows without bound, so the terms tend to $0$ and the test is silent.
**Step:** Series II: the top becomes $(n^2+2n) - n^2 = 2n$, so the term is $\dfrac{2n}{\sqrt{n^2+2n} + n}$. Divide the top and the bottom by $n$ to get $\dfrac{2}{\sqrt{1 + \frac2n} + 1}$. As $\frac2n \to 0$ the limit is $\dfrac{2}{1 + 1} = 1$. It is not $0$, so II diverges by the test.
**Step:** Series III: the conjugate of $\sqrt{1+\frac1n} - 1$ is $\sqrt{1+\frac1n} + 1$. The top becomes $\left(1 + \frac1n\right) - 1 = \frac1n$, so the term is $n\cdot\dfrac{\frac1n}{\sqrt{1+\frac1n} + 1} = \dfrac{1}{\sqrt{1 + \frac1n} + 1}$. As $\frac1n \to 0$ the limit is $\dfrac{1}{1 + 1} = \dfrac12$, which is not $0$, so III diverges by the test.
**Step:** Combine: I is silent, while II and III are caught. The answer is II and III only. Spot-check at $n = 100$: I gives about $0.005$ (heading to $0$), II about $0.995$, and III about $0.499$.

---

:: id=nth-term-test-32 kp=nth-term-test d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{n^2 + 3n}{2n^2 - 5}$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** This is the limit of the terms of $\sum \dfrac{n^2+3n}{2n^2-5}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$, the highest power in the denominator.
**Step:** After dividing, $\dfrac{n^2+3n}{2n^2-5} = \dfrac{1 + \frac3n}{2 - \frac{5}{n^2}}$.
**Step:** The pieces $\frac3n$ and $\frac{5}{n^2}$ tend to $0$, so the limit is $\dfrac{1 + 0}{2 - 0} = \dfrac12$.
**Step:** The limit is not $0$, so $\sum \dfrac{n^2+3n}{2n^2-5}$ diverges by the nth-term test. Check: at $n = 100$ the value is $\frac{10\,300}{19\,995} \approx 0.515$.

---

:: id=nth-term-test-33 kp=nth-term-test d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{(n+1)! - n!}{(n+1)!}$.

**Answer:** 1

**Solution:**
**Step:** Factorials are involved, so cancel them before taking any limit. Write $(n+1)! = (n+1)\,n!$ so that $n!$ is a common factor.
**Step:** The top becomes $(n+1)\,n! - n! = n!\,\big((n+1) - 1\big) = n\cdot n!$, so the fraction is $\dfrac{n\cdot n!}{(n+1)\,n!} = \dfrac{n}{n+1}$.
**Step:** Divide the top and the bottom by $n$: $\dfrac{n}{n+1} = \dfrac{1}{1 + \frac1n}$. As $\frac1n \to 0$ the limit is $\dfrac{1}{1+0} = 1$.
**Step:** The limit is not $0$, so the series with these terms diverges by the nth-term test. Check: at $n = 9$ the value is $\frac{9}{10}$, already close to $1$.
