:: id=van-ast-01 kp=alternating-series-test d=1
? **From Stewart §11.5 #2.** Test the series for convergence or divergence.

$$\frac23 - \frac25 + \frac27 - \frac29 + \frac{2}{11} - \cdots$$

1. Converges by the alternating series test
2. Diverges by the nth-term test
3. Diverges, because $\sum \frac{2}{2n+1}$ diverges
4. Converges, because it is geometric
5. Diverges, because the denominators grow by $2$

**Correct:** 1

**Solution:**
**Step:** The signs alternate and the sizes are $\frac23, \frac25, \frac27, \dots$. The denominators are the odd numbers from $3$, so $b_n = \frac{2}{2n+1}$ and the series is $\sum_{n=1}^{\infty} (-1)^{n-1}\frac{2}{2n+1}$.
**Step:** Check the two conditions. As $n$ grows, the denominator $2n + 1$ grows, so $b_n$ decreases (a bigger denominator gives a smaller fraction). And since $2n + 1 \to \infty$, $b_n \to 0$.
**Step:** Both conditions hold, so the series **converges** by the alternating series test (option 1). Option 3 describes the series of absolute values, which diverges like $\sum\frac1n$; that only means the convergence is conditional.

---

:: id=van-ast-02 kp=alternating-series-test d=1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2+1}$$

1. Diverges by the nth-term test
2. Converges by the alternating series test
3. Diverges, because the signs alternate
4. Converges, because $b_n \to 1$
5. Diverges, because $b_n$ is increasing

**Correct:** 2

**Solution:**
**Step:** Strip the sign to get $b_n = \frac{1}{n^2+1}$. The alternating series test needs two facts about $b_n$.
**Step:** Decreasing: as $n$ increases, $n^2 + 1$ increases, so $\frac{1}{n^2+1}$ decreases. Limit: $n^2 + 1 \to \infty$, so $b_n \to 0$.
**Step:** Both hold, so the series **converges** (option 2). (Here even $\sum \frac{1}{n^2+1}$ converges, by comparison with $\sum \frac{1}{n^2}$, so the convergence is in fact absolute.)

---

:: id=van-ast-03 kp=alternating-series-test d=2
? **From Stewart §11.5 #5.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n-1}}{3+5n}$$

1. Diverges, because $\sum \frac{1}{3+5n}$ diverges
2. Converges by the alternating series test: $b_n = \frac{1}{3+5n}$ decreases to $0$
3. Diverges by the nth-term test
4. Converges, because $\frac{1}{3+5n} \le \frac{1}{5n^2}$
5. Converges, because it is a geometric series

**Correct:** 2

**Solution:**
**Step:** The factor $(-1)^{n-1}$ makes the signs alternate. Name the size of each term: $b_n = \frac{1}{3+5n}$, which is positive for every $n \ge 1$.
**Step:** Decreasing: the denominator $3 + 5n$ grows by $5$ each time $n$ goes up by $1$, so $b_{n+1} = \frac{1}{8 + 5n} < \frac{1}{3+5n} = b_n$.
**Step:** Limit: the denominator grows without bound, so $b_n = \frac{1}{3+5n} \to 0$.
**Step:** Both conditions of the alternating series test hold, so the series **converges** (option 2). Option 1 is the classic slip: the series of absolute values diverges (like $\frac15\sum\frac1n$), but that does not make the alternating series diverge. Option 4's inequality is false for large $n$.

---

:: id=van-ast-04 kp=alternating-series-test d=2
? **From Stewart Ch. 11 Review #14.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n+1}}$$

1. Divergent, because $\sum \frac{1}{\sqrt{n+1}}$ diverges
2. Divergent by the nth-term test
3. Convergent by the alternating series test
4. Convergent, because it is a p-series with $p = \frac12$
5. Divergent, because $b_n$ is not decreasing

**Correct:** 3

**Solution:**
**Step:** This series alternates, so the test to reach for is the alternating series test. Without the sign, $b_n = \frac{1}{\sqrt{n+1}}$.
**Step:** Decreasing: $\sqrt{n+1}$ increases with $n$, so its reciprocal decreases: $b_{n+1} = \frac{1}{\sqrt{n+2}} < \frac{1}{\sqrt{n+1}}$.
**Step:** Limit: $\sqrt{n+1} \to \infty$, so $b_n \to 0$.
**Step:** Both conditions hold, so the series is **convergent** (option 3). It is only conditionally convergent, because $\sum \frac{1}{\sqrt{n+1}}$ diverges by limit comparison with $\sum \frac{1}{\sqrt n}$. Option 1 mixes up the two series.

---

:: id=van-ast-05 kp=alternating-series-test d=2
? **From Stewart §11.5 #4.** Test the series for convergence or divergence.

$$\frac{1}{\ln 3} - \frac{1}{\ln 4} + \frac{1}{\ln 5} - \frac{1}{\ln 6} + \frac{1}{\ln 7} - \cdots$$

1. Diverges, because $\ln n$ grows too slowly
2. Diverges by the nth-term test
3. Converges by the alternating series test
4. Converges, because $\sum \frac{1}{\ln n}$ converges
5. Diverges, because the terms are bigger than $\frac1n$

**Correct:** 3

**Solution:**
**Step:** The signs alternate, and the sizes are $b_n = \frac{1}{\ln(n+2)}$ for $n = 1, 2, 3, \dots$ (giving $\frac{1}{\ln 3}, \frac{1}{\ln 4}, \dots$). All are positive because $\ln(n+2) > 0$.
**Step:** Decreasing: $\ln$ is an increasing function, so $\ln(n+3) > \ln(n+2)$, and the reciprocals go the other way: $b_{n+1} < b_n$.
**Step:** Limit: $\ln(n+2) \to \infty$ (slowly, but without bound), so $b_n \to 0$.
**Step:** Both conditions hold, so the series **converges** by the alternating series test (option 3). Options 1 and 5 are true facts about the series of absolute values, $\sum \frac{1}{\ln(n+2)}$, which diverges; they say nothing about the alternating series.

---

:: id=van-ast-06 kp=alternating-series-test d=2
? **From Stewart §11.5 #9.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n e^{-n}$$

1. Converges by the alternating series test (it is also a geometric series with ratio $-\frac1e$)
2. Diverges by the nth-term test
3. Diverges, because $e^{-n}$ is negative
4. Converges, with sum $\frac{1}{1+e}$
5. Diverges, because the ratio is $-e$

**Correct:** 1

**Solution:**
**Step:** Here $b_n = e^{-n} = \frac{1}{e^n}$, which is positive (option 3 is false). Each $b_{n+1} = \frac{b_n}{e}$ is smaller than $b_n$, so $b_n$ decreases, and since $e^n \to \infty$, $b_n \to 0$.
**Step:** So the series **converges** by the alternating series test (option 1).
**Step:** A second view: $(-1)^n e^{-n} = \left(-\frac1e\right)^n$, a geometric series with ratio $-\frac1e$, which has size less than $1$. Its sum is $\frac{-1/e}{1 + 1/e} = -\frac{1}{e+1}$. So option 4 has the right size but the wrong sign: the first term, $-\frac1e$, is negative.

---

:: id=van-ast-07 kp=alternating-series-test d=3
? **From Stewart §11.5 #12.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^{n+1} n e^{-n}$$

1. Diverges, because $n$ grows without bound
2. Diverges by the nth-term test
3. Converges by the alternating series test: $b_n = \frac{n}{e^n}$ decreases to $0$
4. Converges, because $b_n$ is increasing
5. The alternating series test cannot be used, because $b_1 > b_2$

**Correct:** 3

**Solution:**
**Step:** Write the size as a fraction to see the competition: $b_n = n e^{-n} = \dfrac{n}{e^n}$. The top grows, but the bottom grows much faster, so we expect $b_n \to 0$.
**Step:** Limit: by L'Hôpital on $\frac{x}{e^x}$ (an $\frac{\infty}{\infty}$ form), $\frac{1}{e^x} \to 0$. So $b_n \to 0$.
**Step:** Decreasing: take $f(x) = xe^{-x}$. By the product rule, $f'(x) = e^{-x} - xe^{-x} = e^{-x}(1 - x)$. Since $e^{-x} > 0$, the sign is the sign of $1 - x$, which is negative for $x > 1$. So $b_n$ decreases for $n \ge 1$: $b_1 = 0.368$, $b_2 = 0.271$, $b_3 = 0.149, \dots$
**Step:** Both conditions hold, so the series **converges** (option 3). Option 5 has it backwards: $b_1 > b_2$ is exactly what decreasing means.

---

:: id=van-ast-08 kp=alternating-series-test d=3
? **From Stewart §11.5 #17.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \sin\!\left(\frac{\pi}{n}\right)$$

1. Diverges by the nth-term test, because $\sin\left(\frac\pi n\right) \to 1$
2. Converges by the alternating series test, because $\sin\left(\frac\pi n\right)$ decreases to $0$ for $n \ge 2$
3. Diverges, because $\sin$ oscillates
4. Converges, because $\sum \sin\left(\frac{\pi}{n}\right)$ converges
5. Diverges, because $b_1 = 0$

**Correct:** 2

**Solution:**
**Step:** Name the size: $b_n = \sin\left(\frac\pi n\right)$. At $n = 1$ it is $\sin\pi = 0$; from $n = 2$ on, the angle $\frac{\pi}{n}$ lies in $\left(0, \frac\pi2\right]$, where $\sin$ is positive.
**Step:** Limit: the angle $\frac\pi n \to 0$, and $\sin$ is continuous, so $b_n \to \sin 0 = 0$. (Option 1 is wrong: the angle shrinks to $0$, so its sine does too.)
**Step:** Decreasing: as $n$ grows, the angle $\frac{\pi}{n}$ shrinks, and on $\left[0, \frac{\pi}{2}\right]$ the sine is an increasing function. A smaller angle there gives a smaller sine, so $b_n$ decreases from $n = 2$ on.
**Step:** Both conditions hold (the first term does not matter), so the series **converges** by the alternating series test (option 2). Option 4 is false: $\sin\left(\frac\pi n\right) \approx \frac{\pi}{n}$, so that series diverges by limit comparison with $\sum\frac1n$.

---

:: id=van-ast-09 kp=alternating-series-test d=4
? **From Stewart §11.5 #10.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{\sqrt n}{2n+3}$$

1. Diverges by the nth-term test, because $b_n \to \frac12$
2. Converges by the alternating series test: $b_n \to 0$ and $b_n$ decreases for $n \ge 2$
3. Diverges, because $b_1 < b_2$
4. Converges, because $\sum \frac{\sqrt n}{2n+3}$ converges
5. Diverges, because $\sqrt n$ grows without bound

**Correct:** 2

**Solution:**
**Step:** Name the size: $b_n = \dfrac{\sqrt n}{2n+3}$. Both the top and the bottom grow, so neither condition is obvious. Check each one properly.
**Step:** Limit: divide the top and the bottom by $\sqrt n$. The top becomes $1$, and the bottom becomes $\frac{2n}{\sqrt n} + \frac{3}{\sqrt n} = 2\sqrt n + \frac{3}{\sqrt n}$, which grows without bound. So $b_n = \dfrac{1}{2\sqrt n + 3/\sqrt n} \to 0$. (Option 1 divided by $n$ on top but not on the bottom.)
**Step:** Decreasing: let $f(x) = \dfrac{\sqrt x}{2x+3}$. By the quotient rule,

$$f'(x) = \frac{\frac{1}{2\sqrt x}(2x+3) - 2\sqrt x}{(2x+3)^2} = \frac{(2x + 3) - 4x}{2\sqrt x\,(2x+3)^2} = \frac{3 - 2x}{2\sqrt x\,(2x+3)^2}$$

where the middle step multiplies the top and the bottom by $2\sqrt x$.
**Step:** The bottom is positive, and $3 - 2x < 0$ when $x > \frac32$. So $b_n$ decreases from $n = 2$ on. The small rise from $b_1 = 0.2$ to $b_2 \approx 0.202$ does not matter.
**Step:** Both conditions hold, so the series **converges** (option 2). Option 4 is false: $b_n$ behaves like $\frac{1}{2\sqrt n}$, so $\sum b_n$ diverges. The convergence is conditional.

---

:: id=van-ast-10 kp=alternating-series-test d=4
? **From Stewart §11.5 #11.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^{n+1} \frac{n^2}{n^3+4}$$

1. Converges by the alternating series test: $b_n \to 0$ and $b_n$ decreases for $n \ge 2$
2. Diverges, because $b_1 = \frac15 < b_2 = \frac13$
3. Diverges by the nth-term test
4. Converges, because $\sum \frac{n^2}{n^3+4}$ converges
5. Diverges, because $b_n \to 1$

**Correct:** 1

**Solution:**
**Step:** Name the size: $b_n = \dfrac{n^2}{n^3+4}$. The first values are $b_1 = \frac15$, $b_2 = \frac{4}{12} = \frac13$, $b_3 = \frac{9}{31} \approx 0.29$: up first, then down. We need to show it keeps going down.
**Step:** Limit: divide the top and the bottom by $n^3$: $\dfrac{1/n}{1 + 4/n^3} \to \dfrac{0}{1} = 0$.
**Step:** Decreasing: with $f(x) = \dfrac{x^2}{x^3+4}$, the quotient rule gives

$$f'(x) = \frac{2x(x^3+4) - x^2\cdot 3x^2}{(x^3+4)^2} = \frac{8x - x^4}{(x^3+4)^2} = \frac{x(8 - x^3)}{(x^3+4)^2}$$

For $x > 2$, $x^3 > 8$, so $f'(x) < 0$. Hence $b_n$ decreases from $n = 2$ on.
**Step:** The alternating series test only needs $b_n$ to decrease **eventually**, because the first few terms never affect convergence. So the series **converges** (option 1).
**Step:** Option 2 is the trap of checking only the first two terms. Option 4 is false: $b_n$ behaves like $\frac1n$, so $\sum b_n$ diverges, and the convergence is conditional.

---

:: id=van-ast-11 kp=alternating-series-test d=4
? **From Stewart §11.5 #15.** Test the series for convergence or divergence.

$$\sum_{n=0}^{\infty} \frac{\sin\left(\left(n + \frac12\right)\pi\right)}{1 + \sqrt n}$$

1. Diverges, because $\sin$ oscillates
2. Converges by the alternating series test, after rewriting the top as $(-1)^n$
3. Diverges by the nth-term test
4. Converges, because $|\sin x| \le 1$
5. Diverges, because $\sum \frac{1}{1+\sqrt n}$ diverges

**Correct:** 2

**Solution:**
**Step:** First work out what the top really is. Evaluate it for small $n$: $\sin\frac\pi2 = 1$, $\sin\frac{3\pi}{2} = -1$, $\sin\frac{5\pi}{2} = 1, \dots$ The angle moves by $\pi$ each time, which flips the sign. So $\sin\left(\left(n + \frac12\right)\pi\right) = (-1)^n$.
**Step:** The series is therefore $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^n}{1 + \sqrt n}$, an alternating series with $b_n = \frac{1}{1+\sqrt n}$.
**Step:** Decreasing: $1 + \sqrt n$ grows with $n$, so its reciprocal shrinks. Limit: $1 + \sqrt n \to \infty$, so $b_n \to 0$.
**Step:** Both conditions hold, so the series **converges** by the alternating series test (option 2).
**Step:** Option 4 uses a bound that proves nothing ($\sum\frac{1}{1+\sqrt n}$ diverges), and option 5 is about the absolute values, which only tells us the convergence is conditional. The skill here is spotting the hidden $(-1)^n$.

---

:: id=van-ast-12 kp=alternating-series-test d=4
? **From Stewart §11.5 #16.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n\cos(n\pi)}{2^n}$$

1. Converges by the alternating series test, after writing $\cos(n\pi) = (-1)^n$
2. Diverges, because $\cos(n\pi)$ has no limit
3. Diverges by the nth-term test
4. The alternating series test fails, because $b_1 = b_2$
5. Diverges, because $n$ grows without bound

**Correct:** 1

**Solution:**
**Step:** Simplify the cosine: $\cos\pi = -1$, $\cos 2\pi = 1$, $\cos 3\pi = -1, \dots$ so $\cos(n\pi) = (-1)^n$. The series is $\displaystyle\sum (-1)^n \frac{n}{2^n}$, with $b_n = \frac{n}{2^n}$.
**Step:** Limit: exponentials beat powers, so $\frac{n}{2^n} \to 0$. (L'Hôpital on $\frac{x}{2^x}$ gives $\frac{1}{2^x\ln 2} \to 0$.)
**Step:** Decreasing: compare consecutive terms with a ratio, which suits powers of $2$:

$$\frac{b_{n+1}}{b_n} = \frac{n+1}{2^{n+1}}\cdot\frac{2^n}{n} = \frac{n+1}{2n}$$

This is at most $1$ exactly when $n + 1 \le 2n$, i.e. $n \ge 1$. So $b_{n+1} \le b_n$ for every $n$.
**Step:** Both conditions hold, so the series **converges** (option 1). Option 4 is wrong: $b_1 = b_2 = \frac12$ is allowed, since the test needs $b_{n+1} \le b_n$, not a strict decrease.
**Step:** (In fact $\sum \frac{n}{2^n}$ converges by the ratio test, so this series converges absolutely.)

---

:: id=van-ast-13 kp=alternating-series-test d=4
? **From Stewart Ch. 11 Review #21.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} (-1)^{n-1} \frac{\sqrt n}{n+1}$$

1. Divergent, because $\sum \frac{\sqrt n}{n+1}$ diverges
2. Divergent by the nth-term test
3. Convergent by the alternating series test
4. Convergent, because $\frac{\sqrt n}{n+1} \le \frac{1}{n^2}$
5. Divergent, because $b_n$ is increasing

**Correct:** 3

**Solution:**
**Step:** The series alternates, with $b_n = \dfrac{\sqrt n}{n+1}$. Both parts grow, so check both conditions with care.
**Step:** Limit: divide the top and the bottom by $n$. The top becomes $\frac{\sqrt n}{n} = \frac{1}{\sqrt n}$ and the bottom becomes $1 + \frac1n$. So $b_n = \dfrac{1/\sqrt n}{1 + 1/n} \to \dfrac{0}{1} = 0$.
**Step:** Decreasing: with $f(x) = \dfrac{\sqrt x}{x+1}$, the quotient rule gives

$$f'(x) = \frac{\frac{1}{2\sqrt x}(x+1) - \sqrt x}{(x+1)^2} = \frac{(x+1) - 2x}{2\sqrt x\,(x+1)^2} = \frac{1-x}{2\sqrt x\,(x+1)^2}$$

which is negative for $x > 1$. So $b_n$ decreases for $n \ge 1$.
**Step:** Both conditions hold, so the series is **convergent** (option 3).
**Step:** Option 1 is true about $\sum b_n$ (it behaves like $\sum\frac{1}{\sqrt n}$), which means the convergence is **conditional**, not that the series diverges. Review exercises like this one often lead into the next question: absolutely or conditionally convergent?

---

:: id=van-ast-14 kp=alternating-series-test d=5
? **From Stewart §11.5 #20.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n\left(\sqrt{n+1} - \sqrt n\right)$$

1. Diverges, because $\sqrt{n+1}$ and $\sqrt n$ both grow without bound
2. Diverges by the nth-term test
3. Converges by the alternating series test: $b_n = \frac{1}{\sqrt{n+1} + \sqrt n}$ decreases to $0$
4. Converges, because it telescopes
5. Diverges, because $\sum\left(\sqrt{n+1} - \sqrt n\right)$ diverges

**Correct:** 3

**Solution:**
**Step:** The size is $b_n = \sqrt{n+1} - \sqrt n$, a difference of two large numbers, so it is hard to judge. The standard move is to multiply by the conjugate over itself, which turns the difference into a fraction:

$$\sqrt{n+1} - \sqrt n = \frac{\left(\sqrt{n+1} - \sqrt n\right)\left(\sqrt{n+1} + \sqrt n\right)}{\sqrt{n+1} + \sqrt n} = \frac{(n+1) - n}{\sqrt{n+1} + \sqrt n} = \frac{1}{\sqrt{n+1} + \sqrt n}$$
**Step:** Now both conditions are easy. The bottom $\sqrt{n+1} + \sqrt n$ increases with $n$, so $b_n$ decreases. And the bottom grows without bound, so $b_n \to 0$.
**Step:** Both conditions of the alternating series test hold, so the series **converges** (option 3).
**Step:** Option 4 is a trap: the series *without* the $(-1)^n$ telescopes, and it diverges (its partial sums are $\sqrt{N+1} - 1$). With the alternating signs, the pieces no longer cancel. Option 5 is true but is about the series of absolute values, so the convergence here is conditional.
**Step:** Check the size: $b_1 = \sqrt2 - 1 \approx 0.414$, $b_2 = \sqrt3 - \sqrt2 \approx 0.318$, $b_{100} \approx 0.050$. Decreasing, and heading to $0$, as the conjugate form promised.

---

:: id=van-ast-15 kp=alternating-series-test d=5
? **From Stewart §11.7 #19.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{\ln n}{\sqrt n}$$

1. Diverges, because $\ln n$ grows without bound
2. Diverges by the nth-term test
3. Converges by the alternating series test: $b_n \to 0$ and $b_n$ decreases for $n \ge 8$
4. Converges, because $\sum \frac{\ln n}{\sqrt n}$ converges
5. The alternating series test fails, because $b_n$ increases at first

**Correct:** 3

**Solution:**
**Step:** The size is $b_n = \dfrac{\ln n}{\sqrt n}$ (and $b_1 = 0$). Both the top and the bottom grow, so we need the limit and the decrease carefully.
**Step:** Limit: $\frac{\ln x}{\sqrt x}$ is an $\frac{\infty}{\infty}$ form, so use L'Hôpital: $\dfrac{1/x}{1/(2\sqrt x)} = \dfrac{2\sqrt x}{x} = \dfrac{2}{\sqrt x} \to 0$. So $b_n \to 0$: the square root grows faster than the logarithm.
**Step:** Decreasing: with $f(x) = \dfrac{\ln x}{\sqrt x}$, the quotient rule gives

$$f'(x) = \frac{\frac1x\cdot\sqrt x - \ln x\cdot\frac{1}{2\sqrt x}}{x} = \frac{2 - \ln x}{2x^{3/2}}$$

after multiplying the top and the bottom by $2\sqrt x$. This is negative when $\ln x > 2$, that is when $x > e^2 \approx 7.39$.
**Step:** So $b_n$ increases up to about $n = 7$ and decreases from $n = 8$ on. The test only needs the decrease **eventually**, because finitely many terms never change convergence. With $b_n \to 0$ as well, the series **converges** (option 3).
**Step:** Option 5 is the trap of requiring decrease from the very start. Option 4 is false: $\frac{\ln n}{\sqrt n} \ge \frac{1}{\sqrt n}$ for $n \ge 3$, so $\sum b_n$ diverges by comparison, and the convergence is conditional.
**Step:** A check with numbers: $b_7 = \frac{\ln 7}{\sqrt 7} \approx 0.735$, $b_8 \approx 0.735$, $b_{20} \approx 0.670$, $b_{100} \approx 0.461$. The peak is near $e^2$, as the derivative predicted.
