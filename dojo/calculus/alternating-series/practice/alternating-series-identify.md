:: id=alternating-series-q21 kp=alternating-series-identify d=1
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n+3}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n+3}{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{4}}$

1. I and III only
2. I, II and III
3. III only
4. I only
5. II only

**Correct:** 1

**Solution:**
**Step:** For each series, name the size $a_n$ and look at its limit first. If the limit isn't $0$, the series diverges by the nth-term test. If it is $0$ and $a_n$ decreases, the alternating series test gives convergence.
**Step:** Series I: $a_n = \dfrac{1}{n+3}$. The denominator grows, so $a_n$ is decreasing and tends to $0$. By the alternating series test, I **converges**. (Without the signs, $\sum \frac{1}{n+3}$ would diverge like the harmonic series; the alternation makes the difference.)
**Step:** Series II: $a_n = \dfrac{n+3}{n} = 1 + \dfrac{3}{n}$, which tends to $1$. The terms $(-1)^n a_n$ keep bouncing near $\pm 1$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^4}$ is positive, decreasing and tends to $0$, so III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q22 kp=alternating-series-identify d=1
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n+1}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, 2^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{3n}{n+1}$

1. I and II only
2. I only
3. I and III only
4. None of them
5. II and III only

**Correct:** 2

**Solution:**
**Step:** For each series, find the size $a_n$ and its limit. The nth-term test settles any series whose sizes don't tend to $0$. The alternating series test handles the ones whose sizes decrease to $0$.
**Step:** Series I: $a_n = \dfrac{1}{\sqrt{n+1}}$. The square root in the denominator grows, so $a_n$ is decreasing and tends to $0$. By the alternating series test, I **converges**.
**Step:** Series II: $a_n = 2^n$ grows without bound, so the terms $\pm 2^n$ certainly don't tend to $0$. II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{3n}{n+1}$. The top and the bottom have the same degree, so the limit is $\dfrac31 = 3 \ne 0$. III **diverges** by the nth-term test. Answer: I only.

---

:: id=alternating-series-q23 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2 + n}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n}{5^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^3}{n^2+1}$

1. I only
2. I, II and III
3. I and II only
4. II and III only
5. III only

**Correct:** 3

**Solution:**
**Step:** Take each series in turn: name the size $a_n$, find its limit, and if the limit is $0$ check that $a_n$ decreases.
**Step:** Series I: $a_n = \dfrac{1}{n^2 + n}$. The denominator increases with $n$ and grows without bound, so $a_n$ decreases to $0$. By the alternating series test, I **converges**.
**Step:** Series II: $a_n = \dfrac{n}{5^n}$. Exponentials beat powers, so $a_n \to 0$. To see the decrease, differentiate $f(x) = x\,5^{-x}$: $f'(x) = 5^{-x} - x\ln 5\; 5^{-x} = 5^{-x}(1 - x\ln 5)$. Since $\ln 5 \approx 1.61$, this is negative for all $x \ge 1$. So II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n^3}{n^2+1}$. The top has the higher degree, so $a_n$ grows roughly like $n$ and does not tend to $0$. III **diverges** by the nth-term test. Answer: I and II only.

---

:: id=alternating-series-q24 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,(n+1)$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{2n+5}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, e^{1/n}$

1. II only
2. II and III only
3. None of them
4. I and II only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** For each series, look at the limit of the size $a_n$ first. Here two of the three fail that check straight away.
**Step:** Series I: $a_n = n + 1$ grows without bound, so the terms don't tend to $0$. I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \dfrac{1}{2n+5}$. The denominator grows, so $a_n$ decreases to $0$, and by the alternating series test II **converges**.
**Step:** Series III: $a_n = e^{1/n}$. As $n \to \infty$, $\dfrac1n \to 0$, so $a_n \to e^0 = 1$. This series is a trap: $a_n$ **is** decreasing, but towards $1$, so the terms keep a size near $1$ and III **diverges** by the nth-term test. Answer: II only.

---

:: id=alternating-series-q25 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \cdot 7$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{5n}$

1. II only
2. I, II and III
3. II and III only
4. III only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** Name the size $a_n$ of each series and check its limit. Then, where the limit is $0$, check that $a_n$ decreases.
**Step:** Series I: $a_n = 7$ for every $n$, so the terms are $-7, 7, -7, \dots$ and never approach $0$. I **diverges** by the nth-term test. (Its partial sums just jump between $-7$ and $0$.)
**Step:** Series II: $a_n = \dfrac{1}{n^2}$ is positive, decreasing and tends to $0$, so II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{1}{5n}$ is positive, decreasing and tends to $0$, so III **converges** by the alternating series test. Don't be misled by the fact that $\sum \frac{1}{5n}$ (no signs) diverges: the alternation is what makes it converge. Answer: II and III only.

---

:: id=alternating-series-q26 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^n}{n\ln n}$

II. $\displaystyle\sum_{n=2}^{\infty} (-1)^n\,\frac{n}{\ln n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/5}}$

1. I and III only
2. III only
3. I, II and III
4. I only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where the limit is $0$, check the decrease. Series I and II start at $n = 2$ because $\ln 1 = 0$.
**Step:** Series I: $a_n = \dfrac{1}{n\ln n}$. For $n \ge 2$, both $n$ and $\ln n$ are positive and increasing, so their product increases without bound. So $a_n$ is positive, decreasing and tends to $0$, and I **converges** by the alternating series test.
**Step:** Series II: $a_n = \dfrac{n}{\ln n}$. Any positive power of $n$ grows faster than $\ln n$, so this ratio grows without bound (by L'Hôpital's rule, $\lim \frac{x}{\ln x} = \lim \frac{1}{1/x} = \infty$). The terms don't tend to $0$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^{1/5}}$. The exponent $\frac15$ is small but positive, so $a_n$ decreases to $0$, and III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q27 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{e^{n}}{n^{3}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2}{3^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n+1}{n^2+1}$

1. III only
2. I and III only
3. I, II and III
4. II and III only
5. II only

**Correct:** 4

**Solution:**
**Step:** For each series, name the size $a_n$ and compare the growth of its top and bottom. When the limit is $0$, check the decrease, remembering that it only needs to hold from some point on.
**Step:** Series I: $a_n = \dfrac{e^n}{n^3}$. An exponential grows faster than any power of $n$, so $a_n \to \infty$. The terms don't tend to $0$, and I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \dfrac{n^2}{3^n} \to 0$, because the exponential wins. The first terms are $\frac13 \approx 0.33$, $\frac49 \approx 0.44$, $\frac{9}{27} \approx 0.33$, so it rises once before falling. With $f(x) = x^2 3^{-x}$, $f'(x) = x\,3^{-x}(2 - x\ln 3)$, which is negative for $x > \frac{2}{\ln 3} \approx 1.82$. So $a_n$ decreases from $n = 2$ on, and II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n+1}{n^2+1}$. The bottom has the higher degree, so $a_n \to 0$. The terms $1, \frac35, \frac25, \dots$ decrease; in general, $f(x) = \frac{x+1}{x^2+1}$ has $f'(x) = \frac{1 - 2x - x^2}{(x^2+1)^2} < 0$ for $x \ge 1$. So III **converges**. Answer: II and III only.

---

:: id=alternating-series-q28 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n} + 1}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{3^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2 + 2n}$

1. I, II and III
2. II and III only
3. II only
4. I and III only
5. None of them

**Correct:** 1

**Solution:**
**Step:** For each series, name the size $a_n$. Here every size is $\dfrac{1}{\text{something}}$, so the question is whether that "something" increases without bound. If it does, $a_n$ decreases to $0$.
**Step:** Series I: $a_n = \dfrac{1}{\sqrt n + 1}$. The denominator $\sqrt n + 1$ increases without bound, so $a_n$ decreases to $0$, and I **converges** by the alternating series test. (Without the signs it would diverge, like a p-series with $p = \frac12$.)
**Step:** Series II: $a_n = \dfrac{1}{3^n}$ decreases to $0$, so II **converges** by the alternating series test. It is also a geometric series with ratio $-\frac13$, which confirms convergence.
**Step:** Series III: $a_n = \dfrac{1}{n^2 + 2n}$. The denominator increases without bound, so $a_n$ decreases to $0$ and III **converges**. All three converge: the answer is I, II and III.

---

:: id=alternating-series-q29 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n}{n^2+4}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n + \sqrt{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \left(\frac{5}{4}\right)^{n}$

1. II only
2. I, II and III
3. I and II only
4. II and III only
5. I only

**Correct:** 3

**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where it is $0$ check that $a_n$ decreases, at least from some point on.
**Step:** Series I: $a_n = \dfrac{n}{n^2+4} \to 0$ (the bottom has the higher degree). The first terms are $\frac15 = 0.2$, $\frac28 = 0.25$, $\frac{3}{13} \approx 0.23$, so the sequence rises once. With $f(x) = \dfrac{x}{x^2+4}$, $f'(x) = \dfrac{4 - x^2}{(x^2+4)^2} < 0$ for $x > 2$. So $a_n$ decreases from $n = 2$ on, which is enough, and I **converges**.
**Step:** Series II: $a_n = \dfrac{1}{n + \sqrt n}$. Both $n$ and $\sqrt n$ increase, so the denominator increases without bound and $a_n$ decreases to $0$. II **converges** by the alternating series test.
**Step:** Series III: $a_n = \left(\dfrac54\right)^n$. The base is bigger than $1$, so $a_n$ grows without bound and the terms don't tend to $0$. III **diverges** by the nth-term test. Answer: I and II only.

---

:: id=alternating-series-q30 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2+1}{2n^2}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\sqrt{n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(1 + \frac{1}{n}\right)^{n}$

1. III only
2. I and III only
3. None of them
4. I only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** For each series, find the limit of the size $a_n$. If it isn't $0$, the series diverges by the nth-term test, and the alternating signs can't rescue it.
**Step:** Series I: $a_n = \dfrac{n^2+1}{2n^2}$. The top and the bottom have the same degree, so divide by $n^2$: $\dfrac{1 + \frac{1}{n^2}}{2} \to \dfrac12$. Not $0$, so I **diverges**.
**Step:** Series II: $a_n = \sqrt n$ grows without bound. The terms get bigger, not smaller, so II **diverges**.
**Step:** Series III: $a_n = \left(1 + \dfrac1n\right)^n$. This is the limit that defines $e$: $a_1 = 2$, $a_2 = 2.25$, $a_3 \approx 2.37$, and $a_n \to e \approx 2.718$. It isn't $0$ (it even increases), so III **diverges**.
**Step:** All three diverge, so none of them converge. Each one fails the very first check, so the decrease condition never needs to be examined.

---

:: id=alternating-series-q31 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{\sqrt{n}}{n+3}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n!}{2^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \arctan n$

1. I only
2. I and II only
3. I and III only
4. None of them
5. II and III only

**Correct:** 1

**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where the limit is $0$, check for a decrease from some point on.
**Step:** Series I: $a_n = \dfrac{\sqrt n}{n+3}$. The bottom grows like $n$ and the top like $\sqrt n$, so $a_n \approx \dfrac{1}{\sqrt n} \to 0$. The early terms rise ($a_1 = 0.25$, $a_2 \approx 0.28$, $a_3 \approx 0.29$), so check the derivative of $f(x) = \dfrac{x^{1/2}}{x+3}$: $f'(x) = \dfrac{\frac{1}{2}x^{-1/2}(x+3) - x^{1/2}}{(x+3)^2} = \dfrac{3 - x}{2\sqrt x\,(x+3)^2}$.
**Step:** This derivative is negative for $x > 3$, so $a_n$ decreases from $n = 3$ on. Together with $a_n \to 0$, the alternating series test applies, and I **converges**.
**Step:** Series II: $a_n = \dfrac{n!}{2^n}$. Factorials grow faster than exponentials (each new factor $n+1$ eventually beats the factor $2$), so $a_n \to \infty$ and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \arctan n$ increases towards $\dfrac{\pi}{2} \approx 1.57$, not $0$, so III **diverges** by the nth-term test. Answer: I only.

---

:: id=alternating-series-q32 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\cos\!\left(\frac{1}{n}\right)$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\sin\!\left(\frac{1}{n}\right)$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2}{e^{n}}$

1. II only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 3

**Solution:**
**Step:** For each series, name the size $a_n$ and its limit. The first two series look alike, but the cosine and the sine behave very differently near $0$.
**Step:** Series I: $a_n = \cos\!\left(\dfrac1n\right)$. Since $\dfrac1n \to 0$ and $\cos$ is continuous, $a_n \to \cos 0 = 1$. The sizes don't tend to $0$, so I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \sin\!\left(\dfrac1n\right)$. The inputs $\dfrac1n$ lie in $(0, 1]$ and decrease, and $\sin$ is positive and increasing on $[0, 1]$, so $a_n$ is positive and decreasing. Its limit is $\sin 0 = 0$, so II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n^2}{e^n} \to 0$, since the exponential wins. With $f(x) = x^2e^{-x}$, $f'(x) = 2xe^{-x} - x^2e^{-x} = xe^{-x}(2 - x)$, which is negative for $x > 2$. So $a_n$ decreases from $n = 2$ on (the terms are $0.37$, $0.54$, $0.45$, …), and III **converges**. Answer: II and III only.

---

:: id=alternating-series-q33 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{5^{n}}{n!}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{2n+1}{3n-1}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{0.01}}$

1. I and III only
2. III only
3. I only
4. I, II and III
5. II and III only

**Correct:** 1

**Solution:**
**Step:** For each series, name the size $a_n$ and its limit. Then, for the ones that tend to $0$, check for a decrease from some point on.
**Step:** Series I: $a_n = \dfrac{5^n}{n!}$. The ratio of consecutive terms is $\dfrac{a_{n+1}}{a_n} = \dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^n} = \dfrac{5}{n+1}$. It is bigger than $1$ for $n \le 3$ (the terms rise: $5, 12.5, 20.8, 26.0$) and at most $1$ from $n = 4$ on, so the terms never rise again after that. The factorial beats the exponential, so $a_n \to 0$, and I **converges** by the alternating series test.
**Step:** Series II: $a_n = \dfrac{2n+1}{3n-1}$. The top and the bottom have the same degree, so $a_n \to \dfrac23 \ne 0$, and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^{0.01}}$. The exponent is positive, so $n^{0.01}$ increases without bound (very slowly) and $a_n$ decreases to $0$. III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q34 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\sqrt{n+1} - \sqrt{n}\right)$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\sqrt{n^2+n} - n\right)$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \ln n$

1. I and II only
2. I only
3. None of them
4. II only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Series I and II have sizes written as differences of square roots, which hides how big they are. Multiply by the conjugate over itself to rewrite each one as a fraction.
**Step:** Series I: $\sqrt{n+1} - \sqrt n = \dfrac{(\sqrt{n+1} - \sqrt n)(\sqrt{n+1} + \sqrt n)}{\sqrt{n+1} + \sqrt n} = \dfrac{1}{\sqrt{n+1} + \sqrt n}$. The denominator increases without bound, so the size decreases to $0$, and I **converges** by the alternating series test.
**Step:** Series II: $\sqrt{n^2+n} - n = \dfrac{(n^2 + n) - n^2}{\sqrt{n^2+n} + n} = \dfrac{n}{\sqrt{n^2+n} + n}$. Divide the top and the bottom by $n$: $\dfrac{1}{\sqrt{1 + \frac1n} + 1} \to \dfrac{1}{2}$. The sizes tend to $\frac12$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \ln n$ (and $\ln 1 = 0$) grows without bound, so the terms don't tend to $0$ and III **diverges**. Answer: I only.

---

:: id=alternating-series-q35 kp=alternating-series-identify d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=3}^{\infty} (-1)^n\,\frac{\ln n}{n}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, n^{1/n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\frac{n}{n+1}\right)^{n}$

1. I only
2. I and III only
3. I, II and III
4. None of them
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Each size $a_n$ here needs some care, and two of them are limits of the form $1^{\infty}$ or $\infty^0$. Rewrite those with exponentials or with the limit that defines $e$.
**Step:** Series I: $a_n = \dfrac{\ln n}{n}$. Powers of $n$ outgrow $\ln n$, so $a_n \to 0$. With $f(x) = \dfrac{\ln x}{x}$, the quotient rule gives $f'(x) = \dfrac{1 - \ln x}{x^2}$, which is negative once $\ln x > 1$, that is $x > e \approx 2.72$. The series starts at $n = 3$, so the sizes are decreasing from the start.
**Step:** So in Series I the sizes are positive, decreasing and tend to $0$, and I **converges** by the alternating series test.
**Step:** Series II: write $n^{1/n} = e^{\frac{\ln n}{n}}$. The exponent $\dfrac{\ln n}{n} \to 0$ (as in Series I), so $a_n \to e^0 = 1$. The sizes don't tend to $0$, so II **diverges** by the nth-term test.
**Step:** Series III: flip the fraction inside: $\left(\dfrac{n}{n+1}\right)^n = \dfrac{1}{\left(\frac{n+1}{n}\right)^n} = \dfrac{1}{\left(1 + \frac1n\right)^n} \to \dfrac{1}{e} \approx 0.37$. Not $0$, so III **diverges**.
**Step:** Only Series I converges, so the answer is **I only**. Series III is the tempting one: its sizes do decrease, but towards $\frac1e$, not $0$.

---

:: id=alternating-series-q36 kp=alternating-series-identify d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^{10}}{1.1^{n}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{1.1^{n}}{n^{10}}$

III. $\displaystyle\sum_{n=3}^{\infty} \frac{(-1)^n}{\ln(\ln n)}$

1. II only
2. I, II and III
3. III only
4. I and III only
5. I only

**Correct:** 4

**Solution:**
**Step:** Series I and II are reciprocals of each other, so they behave in opposite ways. The key fact is the growth order: any exponential $b^n$ with $b > 1$ eventually beats any power $n^k$, however small $b - 1$ is and however large $k$ is.
**Step:** Series I: $a_n = \dfrac{n^{10}}{1.1^n}$. By the growth fact, $a_n \to 0$, although the terms grow enormously at first. To see that they eventually decrease, use the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{1}{1.1}\left(1 + \dfrac1n\right)^{10}$. This is below $1$ once $\left(1 + \dfrac1n\right)^{10} < 1.1$, which holds for all large $n$ (about $n \ge 105$).
**Step:** So in Series I the sizes decrease from some point on and tend to $0$. Only the tail matters for the alternating series test, so I **converges**.
**Step:** Series II: $a_n = \dfrac{1.1^n}{n^{10}}$ is the reciprocal of Series I's size, so it grows without bound. The terms don't tend to $0$, and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{\ln(\ln n)}$. For $n \ge 3$, $\ln n > 1$, so $\ln(\ln n) > 0$. It increases (it is $\ln$ of an increasing function) and grows without bound, although extremely slowly. So $a_n$ is positive and decreases to $0$, and III **converges** by the alternating series test.
**Step:** Answer: **I and III only**. The test only cares that the sizes eventually decrease to $0$, not how long that takes.
