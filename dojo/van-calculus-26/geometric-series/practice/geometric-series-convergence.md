:: id=van-gsc-01 kp=geometric-series-convergence d=2
? **From Stewart §11.2 #17.** Determine whether the geometric series is convergent or divergent. If it is convergent, find its sum.

$$3 - 4 + \frac{16}{3} - \frac{64}{9} + \cdots$$

1. Convergent, with sum $\frac97$
2. Convergent, with sum $-9$
3. Divergent, because the common ratio $-\frac43$ has size at least $1$
4. Convergent, because the signs alternate
5. Divergent, because the common ratio is $-\frac34$

**Correct:** 3

**Solution:**
**Step:** Find the common ratio by dividing a term by the one before it: $\frac{-4}{3} = -\frac43$, and $\frac{16/3}{-4} = -\frac43$ as well. So $r = -\frac43$.
**Step:** A geometric series converges only when $|r| < 1$. Here $|r| = \frac43 \ge 1$, so the terms grow in size ($3, 4, 5.33, 7.11, \dots$) and do not tend to $0$. The series **diverges** (option 3).
**Step:** Option 1 is what the formula $\frac{a}{1-r} = \frac{3}{1 + 4/3} = \frac97$ gives if you apply it blindly. The formula is only valid when $|r| < 1$. Alternating signs (option 4) do not rescue terms that grow.

---

:: id=van-gsc-02 kp=geometric-series-convergence d=2
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{5^n}{2^{2n+1}}$$

1. Convergent, with sum $\frac54$
2. Divergent, because the common ratio is $\frac54$
3. Convergent, with sum $\frac{5}{2}$
4. Divergent, because the common ratio is $\frac52$
5. Convergent, because the denominator has the larger exponent

**Correct:** 2

**Solution:**
**Step:** Untangle the bottom: $2^{2n+1} = 2\cdot 2^{2n} = 2\cdot 4^n$. So the term is $\dfrac{5^n}{2\cdot 4^n} = \dfrac12\left(\dfrac54\right)^n$.
**Step:** The common ratio is the base raised to the $n$, which is $r = \frac54$. Its size is at least $1$, so the terms grow and the series **diverges** (option 2).
**Step:** Option 4 reads the ratio as $\frac52$ from the visible numbers, missing that $2^{2n}$ is a power of $4$. Option 5 compares exponents, which does not matter: what matters is the size of the base after rewriting.

---

:: id=van-gsc-03 kp=geometric-series-convergence d=2
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{7}{(-3)^n}$$

1. Convergent, with sum $-\frac74$
2. Convergent, with sum $\frac{21}{4}$
3. Divergent, because $(-3)^n$ alternates in sign
4. Convergent, with sum $\frac74$
5. Divergent, because the common ratio is $-3$

**Correct:** 1

**Solution:**
**Step:** Rewrite as a constant times a power: $\dfrac{7}{(-3)^n} = 7\left(-\dfrac13\right)^n$. So $r = -\frac13$, and $|r| < 1$: the series converges.
**Step:** The first term, at $n = 1$, is $a = \frac{7}{-3} = -\frac73$. Then

$$S = \frac{a}{1-r} = \frac{-\frac73}{1 + \frac13} = \frac{-\frac73}{\frac43} = -\frac74$$
**Step:** So the series converges to $-\frac74$ (option 1). The ratio is the reciprocal $-\frac13$, not $-3$ (option 5), because the power is in the denominator. The sum is negative because the first and biggest term is negative.

---

:: id=van-gsc-04 kp=geometric-series-convergence d=3
? **From Stewart §11.2 #24.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=0}^{\infty} \frac{3^{n+1}}{(-2)^n}$$

1. Convergent, with sum $\frac65$
2. Convergent, with sum $\frac{3}{5}$
3. Divergent, because the common ratio $-\frac32$ has size at least $1$
4. Convergent, because the terms alternate in sign
5. Divergent, because the common ratio is $-\frac23$

**Correct:** 3

**Solution:**
**Step:** Rewrite with a single power of $n$: $3^{n+1} = 3\cdot 3^n$, so the term is $3\cdot\dfrac{3^n}{(-2)^n} = 3\left(-\dfrac32\right)^n$.
**Step:** The common ratio is $r = -\frac32$. Its size is $\frac32 \ge 1$, which is the divergence condition for a geometric series.
**Step:** You can see it in the terms: $3, -4.5, 6.75, -10.1, \dots$. They alternate but grow in size, so they do not tend to $0$, and the series **diverges** (option 3).
**Step:** Option 1 is the result of applying $\frac{a}{1-r} = \frac{3}{1 + 3/2}$ when it is not allowed. Option 5 flips the ratio: the base raised to the power is top over bottom, $\frac{3}{-2}$.

---

:: id=van-gsc-05 kp=geometric-series-convergence d=3
? **From Stewart §11.2 #25.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{e^{2n}}{6^{n-1}}$$

1. Convergent, because $e < 6$
2. Divergent, because the common ratio $\frac{e^2}{6} \approx 1.23$ is at least $1$
3. Convergent, with sum $\frac{6e^2}{6 - e^2}$
4. Divergent, because the terms are exponentials
5. Convergent, because the common ratio $\frac{e}{6}$ is less than $1$

**Correct:** 2

**Solution:**
**Step:** Rewrite both powers with exponent $n$. On top, $e^{2n} = (e^2)^n$. On the bottom, $6^{n-1} = \frac{6^n}{6}$. So the term is

$$\frac{e^{2n}}{6^{n-1}} = 6\left(\frac{e^2}{6}\right)^n$$
**Step:** The common ratio is $r = \frac{e^2}{6}$. Estimate it: $e \approx 2.718$, so $e^2 \approx 7.389$, and $r \approx \frac{7.389}{6} \approx 1.23$.
**Step:** Since $|r| \ge 1$, the terms grow and the series **diverges** (option 2).
**Step:** Options 1 and 5 make the same slip: they see $e$ and $6$ and forget that the exponent $2n$ squares the $e$. The comparison that matters is $e^2$ against $6$, and $e^2$ is the bigger one, though not by much.

---

:: id=van-gsc-06 kp=geometric-series-convergence d=3
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{5\cdot 3^{2n}}{10^n}$$

1. Divergent, because $3^{2n}$ grows faster than $10^n$
2. Convergent, with sum $50$
3. Convergent, with sum $45$
4. Divergent, because the terms do not tend to $0$
5. Convergent, with sum $\frac{50}{7}$

**Correct:** 3

**Solution:**
**Step:** Rewrite $3^{2n} = (3^2)^n = 9^n$, so the term is $5\left(\frac{9}{10}\right)^n$. The common ratio is $r = \frac{9}{10}$, and $|r| < 1$, so the series converges. (So option 1 is false: $9^n$ grows more slowly than $10^n$.)
**Step:** The first term, at $n = 1$, is $a = 5\cdot\frac{9}{10} = \frac92$.
**Step:** Substitute:

$$S = \frac{a}{1-r} = \frac{\frac92}{\frac{1}{10}} = \frac92\cdot 10 = 45$$
**Step:** So the series converges to $45$ (option 3). Option 2 uses $a = 5$, the constant in front, which is the term at $n = 0$, not the first term of this sum. Option 5 reads the ratio as $\frac{3}{10}$, missing the square.

---

:: id=van-gsc-07 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #34.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{2^n + 4^n}{e^n}$$

1. Convergent, because $2 < e$
2. Convergent, with sum $\frac{2}{e-2} + \frac{4}{e-4}$
3. Divergent, because $\sum\left(\frac4e\right)^n$ diverges while $\sum \left(\frac2e\right)^n$ converges
4. Divergent, because both pieces diverge
5. Convergent, because it is geometric with ratio $\frac{6}{e}$

**Correct:** 3

**Solution:**
**Step:** The top is a sum of two powers, so split the fraction into two geometric pieces:

$$\frac{2^n + 4^n}{e^n} = \left(\frac2e\right)^n + \left(\frac4e\right)^n$$
**Step:** First piece: ratio $\frac2e \approx \frac{2}{2.718} \approx 0.74$. That is less than $1$, so $\sum \left(\frac2e\right)^n$ converges.
**Step:** Second piece: ratio $\frac4e \approx 1.47$. That is at least $1$, so $\sum \left(\frac4e\right)^n$ diverges.
**Step:** A convergent series plus a divergent series diverges. (If the total converged, subtracting the convergent piece would leave a convergent series, contradicting the divergence of the second piece.) So the series **diverges** (option 3).
**Step:** Option 2 applies the sum formula to the divergent piece, giving the meaningless negative value $\frac{4}{e-4}$. Always check the ratio of each piece before summing.

---

:: id=van-gsc-08 kp=geometric-series-convergence d=3
? **From Stewart §11.2 #57.** For which values of $x$ does the series converge?

$$\sum_{n=1}^{\infty} (-5)^n x^n$$

1. $-5 < x < 5$
2. $-\frac15 < x < \frac15$
3. $x < \frac15$
4. $0 < x < \frac15$
5. All real $x$

**Correct:** 2

**Solution:**
**Step:** Combine the two powers into one: $(-5)^n x^n = (-5x)^n$. So this is a geometric series with common ratio $r = -5x$, which depends on $x$.
**Step:** A geometric series converges exactly when $|r| < 1$. Here that means

$$|-5x| < 1 \iff 5|x| < 1 \iff |x| < \frac15$$
**Step:** Unpack the absolute value: $-\frac15 < x < \frac15$ (option 2). For these $x$ the sum is $\dfrac{-5x}{1+5x}$ (first term $-5x$, ratio $-5x$).
**Step:** Check the endpoints: at $x = \frac15$ the ratio is $-1$, giving $-1 + 1 - 1 + \cdots$, which diverges, so the inequalities are strict. Option 3 forgets that a very negative $x$ also makes $|r|$ big.

---

:: id=van-gsc-09 kp=geometric-series-convergence d=3
? **From Stewart §11.2 #58.** For which values of $x$ does the series converge?

$$\sum_{n=1}^{\infty} (x+2)^n$$

1. $-1 < x < 1$
2. $-3 < x < -1$
3. $1 < x < 3$
4. $x < -1$
5. $-2 < x < 2$

**Correct:** 2

**Solution:**
**Step:** The term is a single power, so this is geometric with common ratio $r = x + 2$. It converges exactly when $|r| < 1$.
**Step:** Write the condition and unpack the absolute value:

$$|x + 2| < 1 \iff -1 < x + 2 < 1$$
**Step:** Subtract $2$ from all three parts: $-3 < x < -1$ (option 2). Geometrically, $x$ must lie within distance $1$ of $-2$.
**Step:** For these $x$ the sum is $\dfrac{x+2}{1-(x+2)} = -\dfrac{x+2}{x+1}$. Check a value: at $x = -2$ the ratio is $0$ and every term is $0$, so the sum is $0$, which the formula also gives. Option 1 forgets to shift by the $2$.

---

:: id=van-gsc-10 kp=geometric-series-convergence d=3
? **From Stewart §11.2 #59.** For which values of $x$ does the series converge?

$$\sum_{n=0}^{\infty} \frac{(x-2)^n}{3^n}$$

1. $-3 < x < 3$
2. $1 < x < 3$
3. $-1 < x < 5$
4. $-5 < x < 1$
5. $x > -1$

**Correct:** 3

**Solution:**
**Step:** Combine the powers into one: $\dfrac{(x-2)^n}{3^n} = \left(\dfrac{x-2}{3}\right)^n$. So the common ratio is $r = \frac{x-2}{3}$.
**Step:** The series converges exactly when $|r| < 1$:

$$\left|\frac{x-2}{3}\right| < 1 \iff |x - 2| < 3 \iff -3 < x - 2 < 3$$
**Step:** Add $2$ to all three parts: $-1 < x < 5$ (option 3). So $x$ must lie within distance $3$ of $2$.
**Step:** Check the endpoints: at $x = 5$ the ratio is $1$ and the series is $1 + 1 + 1 + \cdots$, which diverges; at $x = -1$ the ratio is $-1$, which also diverges. So both ends are excluded. Option 2 used a distance of $1$ instead of $3$.

---

:: id=van-gsc-11 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #59.** For the values of $x$ where it converges, find the sum of the series as a function of $x$.

$$\sum_{n=0}^{\infty} \frac{(x-2)^n}{3^n}$$

**Answer:** \frac{3}{5-x}

**Solution:**
**Step:** As a geometric series this is $\sum_{n=0}^{\infty} r^n$ with $r = \frac{x-2}{3}$, which converges for $-1 < x < 5$. The sum starts at $n = 0$, so the first term is $r^0 = 1$.
**Step:** Use the sum formula with $a = 1$:

$$S = \frac{1}{1 - \frac{x-2}{3}}$$
**Step:** Simplify the bottom by writing $1$ as $\frac33$: $1 - \frac{x-2}{3} = \frac{3 - (x - 2)}{3} = \frac{5 - x}{3}$. Watch the bracket: subtracting $x - 2$ gives $-x + 2$.
**Step:** So $S = \dfrac{1}{\frac{5-x}{3}} = \dfrac{3}{5-x}$.
**Step:** Check at $x = 2$: the ratio is $0$, the series is $1 + 0 + 0 + \cdots = 1$, and the formula gives $\frac{3}{3} = 1$. Also, the formula blows up at $x = 5$, exactly at the edge of the interval of convergence.

---

:: id=van-gsc-12 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #60.** For which values of $x$ does the series converge?

$$\sum_{n=0}^{\infty} (-4)^n (x-5)^n$$

1. $1 < x < 9$
2. $4 < x < 6$
3. $\frac{19}{4} < x < \frac{21}{4}$
4. $-\frac14 < x < \frac14$
5. $x < \frac{21}{4}$

**Correct:** 3

**Solution:**
**Step:** Combine into one power: $(-4)^n(x-5)^n = \left(-4(x-5)\right)^n$. So the common ratio is $r = -4(x - 5)$.
**Step:** The series converges exactly when $|r| < 1$:

$$|-4(x-5)| < 1 \iff 4|x - 5| < 1 \iff |x - 5| < \frac14$$
**Step:** Unpack: $-\frac14 < x - 5 < \frac14$. Add $5 = \frac{20}{4}$ to all three parts: $\frac{19}{4} < x < \frac{21}{4}$ (option 3).
**Step:** So $x$ must lie within $\frac14$ of $5$, a short interval. Option 4 forgets to shift by $5$; option 1 multiplied by $4$ instead of dividing. For these $x$ the sum is $\frac{1}{1 + 4(x-5)} = \frac{1}{4x - 19}$.

---

:: id=van-gsc-13 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #61.** For which values of $x$ does the series converge?

$$\sum_{n=0}^{\infty} \frac{2^n}{x^n}$$

1. $-2 < x < 2$
2. $x > 2$
3. $x < -2$ or $x > 2$
4. $-\frac12 < x < \frac12$
5. All $x \ne 0$

**Correct:** 3

**Solution:**
**Step:** Combine into one power: $\dfrac{2^n}{x^n} = \left(\dfrac2x\right)^n$, so the common ratio is $r = \frac2x$ (with $x \ne 0$).
**Step:** The series converges exactly when $\left|\frac2x\right| < 1$, which means $\frac{2}{|x|} < 1$. Multiplying both sides by the positive number $|x|$ gives $|x| > 2$.
**Step:** Unpack $|x| > 2$: either $x > 2$ or $x < -2$ (option 3). This time the variable is in the denominator, so the condition is "$x$ far from $0$", not "close to $0$".
**Step:** Option 1 is the reflex answer from series where $x$ is on top. Option 2 forgets the negative side: at $x = -4$ the ratio is $-\frac12$, and the series converges.

---

:: id=van-gsc-14 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #61.** For the values of $x$ where it converges, find the sum of the series as a function of $x$.

$$\sum_{n=0}^{\infty} \frac{2^n}{x^n}$$

**Answer:** \frac{x}{x-2}

**Solution:**
**Step:** The series is $\sum_{n=0}^{\infty} r^n$ with $r = \frac2x$, which converges when $|x| > 2$. Starting at $n = 0$ means the first term is $r^0 = 1$.
**Step:** Use the sum formula with $a = 1$:

$$S = \frac{1}{1 - \frac2x}$$
**Step:** Clear the small fraction by multiplying the top and the bottom by $x$: $S = \dfrac{x}{x - 2}$.
**Step:** Check with a value: at $x = 4$ the series is $1 + \frac12 + \frac14 + \cdots = 2$, and the formula gives $\frac{4}{2} = 2$. At $x = -4$ it is $1 - \frac12 + \frac14 - \cdots = \frac23$, and the formula gives $\frac{-4}{-6} = \frac23$.

---

:: id=van-gsc-15 kp=geometric-series-convergence d=4
? **From Stewart §11.2 #63.** For which values of $x$ does the series converge, and what is its sum there?

$$\sum_{n=0}^{\infty} e^{nx}$$

1. For $x < 0$, with sum $\dfrac{1}{1 - e^x}$
2. For $x > 0$, with sum $\dfrac{1}{1 - e^x}$
3. For $x < 0$, with sum $\dfrac{e^x}{1 - e^x}$
4. For $-1 < x < 1$, with sum $\dfrac{1}{1 - e^x}$
5. For all $x$, with sum $\dfrac{1}{1 - e^x}$

**Correct:** 1

**Solution:**
**Step:** Rewrite the power: $e^{nx} = (e^x)^n$. So this is a geometric series with common ratio $r = e^x$. Note that $e^x > 0$ for every $x$.
**Step:** It converges exactly when $|e^x| < 1$, that is $e^x < 1$. Since $e^x$ is increasing and $e^0 = 1$, this holds exactly when $x < 0$.
**Step:** The sum starts at $n = 0$, so the first term is $(e^x)^0 = 1$, and the sum is $\dfrac{1}{1 - e^x}$ (option 1). Option 3 uses $e^x$ as the first term, which would be right only for a sum starting at $n = 1$.
**Step:** Option 4 is the reflex "$-1 < x < 1$", but the condition is on the ratio $e^x$, not on $x$. Check: at $x = -\ln 2$, the ratio is $\frac12$ and the sum is $2$; the formula gives $\frac{1}{1 - 1/2} = 2$.

---

:: id=van-gsc-16 kp=geometric-series-convergence d=5
? **From Stewart §11.2 #62.** The series below converges for every real $x$. Find its sum as a function of $x$.

$$\sum_{n=0}^{\infty} \frac{\sin^n x}{3^n}$$

**Answer:** \frac{3}{3-\sin x}

**Solution:**
**Step:** Combine into one power: $\dfrac{\sin^n x}{3^n} = \left(\dfrac{\sin x}{3}\right)^n$. So this is a geometric series with ratio $r = \frac{\sin x}{3}$.
**Step:** First confirm the claim that it always converges. Since $-1 \le \sin x \le 1$, we get $|r| = \frac{|\sin x|}{3} \le \frac13 < 1$ for every $x$. So the condition $|r| < 1$ holds everywhere.
**Step:** The sum starts at $n = 0$, so the first term is $1$, and

$$S = \frac{1}{1 - \frac{\sin x}{3}}$$
**Step:** Write $1 = \frac33$ in the bottom: $1 - \frac{\sin x}{3} = \frac{3 - \sin x}{3}$. So $S = \dfrac{3}{3 - \sin x}$.
**Step:** Check two values. At $x = 0$, $\sin x = 0$, the series is $1 + 0 + \cdots = 1$, and the formula gives $1$. At $x = \frac{\pi}{2}$, $\sin x = 1$, the ratio is $\frac13$, the sum is $\frac{1}{2/3} = \frac32$, and the formula gives $\frac{3}{2}$.
