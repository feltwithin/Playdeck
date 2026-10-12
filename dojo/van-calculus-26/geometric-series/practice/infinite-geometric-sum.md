:: id=van-igs-01 kp=infinite-geometric-sum d=1
? **From Stewart §11.2 #20.** The geometric series below converges. Find its sum. Give an exact fraction.

$$2 + 0.5 + 0.125 + 0.03125 + \cdots$$

**Answer:** \frac{8}{3}

**Solution:**
**Step:** A series written out term by term is geometric when each term is the previous one times the same number. Find that number by dividing a term by the one before it: $\frac{0.5}{2} = 0.25$, and $\frac{0.125}{0.5} = 0.25$ too. So the common ratio is $r = \frac14$, and the first term is $a = 2$.
**Step:** Since $|r| = \frac14 < 1$, the series converges, and its sum is given by

$$S = \frac{a}{1-r} = \frac{2}{1 - \frac14} = \frac{2}{\frac34}$$
**Step:** Dividing by $\frac34$ is multiplying by $\frac43$, so $S = 2\cdot\frac43 = \frac83 \approx 2.667$.
**Step:** Check: the partial sums are $2$, $2.5$, $2.625$, $2.65625$, creeping up towards $2.667$ and never past it. That matches the answer.

---

:: id=van-igs-02 kp=infinite-geometric-sum d=1
? **From Stewart §11.2 #18.** The geometric series below converges. Find its sum.

$$4 + 3 + \frac94 + \frac{27}{16} + \cdots$$

**Answer:** 16

**Solution:**
**Step:** Divide each term by the one before it to find the common ratio: $\frac{3}{4}$, and $\frac{9/4}{3} = \frac34$. So $r = \frac34$ and the first term is $a = 4$.
**Step:** Since $|r| = \frac34 < 1$, the series converges, with sum

$$S = \frac{a}{1-r} = \frac{4}{1 - \frac34} = \frac{4}{\frac14}$$
**Step:** Dividing by $\frac14$ is multiplying by $4$, so $S = 16$. A ratio close to $1$ means the terms shrink slowly, which is why the sum is four times the first term.

---

:: id=van-igs-03 kp=infinite-geometric-sum d=2
? **From Stewart §11.2 #19.** The geometric series below converges. Find its sum. Give an exact fraction.

$$10 - 2 + 0.4 - 0.08 + \cdots$$

**Answer:** \frac{25}{3}

**Solution:**
**Step:** The signs alternate, which tells us the common ratio is negative. Divide a term by the previous one: $\frac{-2}{10} = -\frac15$, and $\frac{0.4}{-2} = -0.2 = -\frac15$. So $r = -\frac15$ and $a = 10$.
**Step:** Since $|r| = \frac15 < 1$, the series converges. Substitute into the sum formula, keeping the sign of $r$ inside the bracket:

$$S = \frac{a}{1-r} = \frac{10}{1 - \left(-\frac15\right)} = \frac{10}{\frac65}$$
**Step:** Dividing by $\frac65$ is multiplying by $\frac56$, so $S = \frac{50}{6} = \frac{25}{3} \approx 8.33$.
**Step:** Check: the partial sums swing $10, 8, 8.4, 8.32, \dots$, above and below $8.33$ and closing in on it. A common slip is writing $1 - \frac15$ in the bottom, which gives $12.5$, a total bigger than the first term, which cannot happen when the second term is negative.

---

:: id=van-igs-04 kp=infinite-geometric-sum d=2
? **From Stewart §11.2 #21.** The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=1}^{\infty} 12(0.73)^{n-1}$$

**Answer:** \frac{400}{9}

**Solution:**
**Step:** The term is already in the standard form $a r^{n-1}$: the constant in front is $a = 12$ and the base raised to the power is $r = 0.73$. (Check the first term: at $n = 1$ it is $12(0.73)^0 = 12$.)
**Step:** Since $|r| = 0.73 < 1$, the series converges, and

$$S = \frac{a}{1-r} = \frac{12}{1 - 0.73} = \frac{12}{0.27}$$
**Step:** Clear the decimal by multiplying the top and the bottom by $100$: $\dfrac{1200}{27} = \dfrac{400}{9} \approx 44.4$.
**Step:** That the sum is nearly four times the first term fits a ratio of $0.73$: the terms shrink by only about a quarter each step.

---

:: id=van-igs-05 kp=infinite-geometric-sum d=3
? **From Stewart §11.2 #22.** The series below converges. Find its sum.

$$\sum_{n=1}^{\infty} \frac{5}{\pi^n}$$

**Answer:** \frac{5}{\pi-1}

**Solution:**
**Step:** Rewrite the term as a constant times a power: $\dfrac{5}{\pi^n} = 5\left(\dfrac1\pi\right)^n$. So the common ratio is $r = \frac1\pi \approx 0.318$.
**Step:** The sum starts at $n = 1$, so the first term is $a = \frac{5}{\pi}$ (not $5$). Since $|r| < 1$, the series converges.
**Step:** Substitute into the sum formula:

$$S = \frac{a}{1-r} = \frac{\frac5\pi}{1 - \frac1\pi}$$
**Step:** Multiply the top and the bottom by $\pi$ to clear the small fractions: $S = \dfrac{5}{\pi - 1} \approx 2.33$.
**Step:** Check the first-term trap: using $a = 5$ would give $\frac{5\pi}{\pi - 1} \approx 7.33$, which is the sum starting from $n = 0$. Always read the first term off the starting index.

---

:: id=van-igs-06 kp=infinite-geometric-sum d=3
? **From Stewart §11.2 #23.** The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{(-3)^{n-1}}{4^n}$$

**Answer:** \frac{1}{7}

**Solution:**
**Step:** The exponents are different ($n-1$ on top, $n$ on the bottom), so rewrite to a single power. Write $4^n = 4\cdot 4^{n-1}$:

$$\frac{(-3)^{n-1}}{4^n} = \frac14\left(\frac{-3}{4}\right)^{n-1}$$
**Step:** Now the term is in the form $a r^{n-1}$ with $a = \frac14$ and $r = -\frac34$. (Check: at $n = 1$ the term is $\frac{1}{4}$.)
**Step:** Since $|r| = \frac34 < 1$, the series converges, and

$$S = \frac{a}{1-r} = \frac{\frac14}{1 + \frac34} = \frac{\frac14}{\frac74} = \frac17$$
**Step:** The answer is small because the terms alternate: $\frac14 - \frac{3}{16} + \frac{9}{64} - \cdots$, so much of each term cancels the one before. The partial sums $0.25, 0.0625, 0.203, \dots$ swing around $\frac17 \approx 0.143$.

---

:: id=van-igs-07 kp=infinite-geometric-sum d=4
? **From Stewart Ch. 11 Review #27.** The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{(-3)^{n-1}}{2^{3n}}$$

**Answer:** \frac{1}{11}

**Solution:**
**Step:** Two things hide the ratio here: the exponent $3n$ and the mismatched $n - 1$. Handle the first with $2^{3n} = (2^3)^n = 8^n$, so the term is $\dfrac{(-3)^{n-1}}{8^n}$.
**Step:** Now write $8^n = 8\cdot 8^{n-1}$ so both powers are $n - 1$:

$$\frac{(-3)^{n-1}}{8\cdot 8^{n-1}} = \frac18\left(-\frac38\right)^{n-1}$$

So $a = \frac18$ (the term at $n = 1$) and $r = -\frac38$.
**Step:** Since $|r| = \frac38 < 1$, the series converges, with

$$S = \frac{a}{1-r} = \frac{\frac18}{1 + \frac38} = \frac{\frac18}{\frac{11}{8}} = \frac{1}{11}$$
**Step:** Check by adding the first terms: $\frac18 - \frac{3}{64} + \frac{9}{512} \approx 0.125 - 0.047 + 0.018 = 0.096$, close to $\frac{1}{11} \approx 0.091$ and still swinging around it.
**Step:** The common mistake is to read $r = -\frac32$ from the visible $-3$ and $2$. That would wrongly suggest divergence; the $3$ in the exponent turns the $2$ into an $8$.

---

:: id=van-igs-08 kp=infinite-geometric-sum d=3
? **From Stewart §11.2 #31.** The series below converges. Find its sum.

$$\sum_{n=1}^{\infty} 3^{n+1}\,4^{-n}$$

**Answer:** 9

**Solution:**
**Step:** Rewrite each factor so both are powers of $n$. The negative exponent means a reciprocal, $4^{-n} = \frac{1}{4^n}$, and $3^{n+1} = 3\cdot 3^n$. So

$$3^{n+1}4^{-n} = 3\left(\frac34\right)^n$$
**Step:** The common ratio is $r = \frac34$. The first term, at $n = 1$, is $a = 3\cdot\frac34 = \frac94$.
**Step:** Since $|r| < 1$, the series converges, and

$$S = \frac{a}{1-r} = \frac{\frac94}{\frac14} = 9$$
**Step:** Check the size: the terms are $2.25, 1.69, 1.27, \dots$, shrinking by a quarter each time, so a total of $9 = 4 \times 2.25$ fits a ratio of $\frac34$. Using $a = 3$ (the constant in front) instead of the first term would give $12$, which is wrong.

---

:: id=van-igs-09 kp=infinite-geometric-sum d=4
? **From Stewart §11.2 #38.** The series below converges. Find its sum. Give the exact value.

$$\sum_{k=0}^{\infty} \left(\sqrt2\right)^{-k}$$

**Answer:** 2+\sqrt{2}

**Solution:**
**Step:** A negative exponent is a reciprocal: $\left(\sqrt2\right)^{-k} = \left(\frac{1}{\sqrt2}\right)^k$. So this is geometric with ratio $r = \frac{1}{\sqrt2} \approx 0.707$, and $|r| < 1$, so it converges.
**Step:** The sum starts at $k = 0$, so the first term is $a = \left(\frac{1}{\sqrt2}\right)^0 = 1$. The sum is

$$S = \frac{1}{1 - \frac{1}{\sqrt2}}$$
**Step:** Multiply the top and the bottom by $\sqrt2$ to clear the inner fraction: $S = \dfrac{\sqrt2}{\sqrt2 - 1}$.
**Step:** Rationalise the denominator by multiplying the top and the bottom by $\sqrt2 + 1$. The bottom becomes $(\sqrt2)^2 - 1^2 = 1$, and the top becomes $\sqrt2(\sqrt2 + 1) = 2 + \sqrt2$. So $S = 2 + \sqrt2 \approx 3.414$.
**Step:** Check: $1 + 0.707 + 0.5 + 0.354 + 0.25 + \cdots$ already reaches $2.81$ after five terms, and the ratio near $0.7$ means there is plenty left to add.

---

:: id=van-igs-10 kp=infinite-geometric-sum d=5
? **From Stewart §11.2 #28.** The series below converges. Find its sum. Give an exact fraction.

$$\frac13 + \frac29 + \frac{1}{27} + \frac{2}{81} + \frac{1}{243} + \frac{2}{729} + \cdots$$

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Test whether it is one geometric series: $\frac{2/9}{1/3} = \frac23$, but $\frac{1/27}{2/9} = \frac16$. The ratio is not constant, so it is not geometric as it stands. Notice, though, that the numerators alternate $1, 2, 1, 2, \dots$ while the denominators are powers of $3$. That suggests two interleaved geometric series.
**Step:** Since all the terms are positive, we can regroup them. Separate the terms with numerator $1$ from those with numerator $2$:

$$\left(\frac13 + \frac{1}{27} + \frac{1}{243} + \cdots\right) + \left(\frac29 + \frac{2}{81} + \frac{2}{729} + \cdots\right)$$
**Step:** First group: $a = \frac13$, and each term is $\frac19$ of the one before (the power of $3$ goes up by $2$), so $r = \frac19$. Its sum is

$$\frac{\frac13}{1 - \frac19} = \frac{\frac13}{\frac89} = \frac38$$
**Step:** Second group: $a = \frac29$ and again $r = \frac19$. Its sum is

$$\frac{\frac29}{\frac89} = \frac28 = \frac14$$
**Step:** Both groups converge, so the original series converges, and its sum is $\frac38 + \frac14 = \frac38 + \frac28 = \frac58$.
**Step:** Check with partial sums: $\frac13 + \frac29 + \frac{1}{27} + \frac{2}{81} \approx 0.333 + 0.222 + 0.037 + 0.025 = 0.617$, just under $\frac58 = 0.625$. Regrouping is safe here because every term is positive; for series with mixed signs it needs more care.

---

:: id=van-igs-11 kp=infinite-geometric-sum d=3
? The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{2^{2n}}{5^{n+1}}$$

**Answer:** \frac{4}{5}

**Solution:**
**Step:** Untangle the exponents. The power $2^{2n} = (2^2)^n = 4^n$, and $5^{n+1} = 5\cdot 5^n$. So

$$\frac{2^{2n}}{5^{n+1}} = \frac15\left(\frac45\right)^n$$
**Step:** The common ratio is $r = \frac45$, and $|r| < 1$, so the series converges. The first term, at $n = 1$, is $a = \frac15\cdot\frac45 = \frac{4}{25}$.
**Step:** Substitute:

$$S = \frac{a}{1-r} = \frac{\frac{4}{25}}{1 - \frac45} = \frac{\frac{4}{25}}{\frac15} = \frac{4}{25}\cdot 5 = \frac45$$
**Step:** Check the trap: reading the ratio as $\frac25$ (from the visible $2$ and $5$) would give the wrong sum $\frac{2/25}{3/5} = \frac{2}{15}$. The exponent $2n$ changes the base to $4$.

---

:: id=van-igs-12 kp=infinite-geometric-sum d=3
? The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=1}^{\infty} \frac{(-2)^{n+1}}{5^n}$$

**Answer:** \frac{4}{7}

**Solution:**
**Step:** Rewrite the term with a single power of $n$. Since $(-2)^{n+1} = (-2)\cdot(-2)^n$, the term is $-2\left(-\frac25\right)^n$. So the common ratio is $r = -\frac25$.
**Step:** The first term, at $n = 1$, is $\dfrac{(-2)^2}{5} = \dfrac45$. Since $|r| = \frac25 < 1$, the series converges.
**Step:** Substitute into the sum formula, keeping the sign of $r$:

$$S = \frac{a}{1-r} = \frac{\frac45}{1 + \frac25} = \frac{\frac45}{\frac75} = \frac47$$
**Step:** Check: the terms are $\frac45, -\frac{8}{25}, \frac{16}{125}, \dots$, so the partial sums go $0.8, 0.48, 0.608, \dots$, swinging around $\frac47 \approx 0.571$. A positive first term with a negative ratio gives a positive sum smaller than the first term.

---

:: id=van-igs-13 kp=infinite-geometric-sum d=2
? The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=2}^{\infty} 3\left(-\frac12\right)^n$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The common ratio is the base raised to the power, $r = -\frac12$, and $|r| < 1$, so the series converges. The sum starts at $n = 2$, so the first term is not $3$ but $3\left(-\frac12\right)^2 = \frac34$.
**Step:** Substitute the first term and the ratio:

$$S = \frac{a}{1-r} = \frac{\frac34}{1 + \frac12} = \frac{\frac34}{\frac32} = \frac34\cdot\frac23 = \frac12$$
**Step:** Check with the first few terms: $\frac34 - \frac38 + \frac{3}{16} - \frac{3}{32} \approx 0.47$, already close to $\frac12$. Starting the sum at $n = 2$ only changes the first term; the ratio stays the same.

---

:: id=van-igs-14 kp=infinite-geometric-sum d=4
? The series below converges. Find its sum. Give an exact fraction.

$$\sum_{n=0}^{\infty} \frac{2^n + 3^n}{6^n}$$

**Answer:** \frac{7}{2}

**Solution:**
**Step:** The top is a sum of two powers, so split the fraction into two geometric terms:

$$\frac{2^n + 3^n}{6^n} = \left(\frac26\right)^n + \left(\frac36\right)^n = \left(\frac13\right)^n + \left(\frac12\right)^n$$
**Step:** First piece: ratio $\frac13$, starting at $n = 0$, so the first term is $1$. Its sum is $\dfrac{1}{1 - \frac13} = \dfrac32$.
**Step:** Second piece: ratio $\frac12$, first term $1$. Its sum is $\dfrac{1}{1 - \frac12} = 2$.
**Step:** Both pieces converge, so the series converges, and its sum is $\frac32 + 2 = \frac72$.
**Step:** Compare with Stewart §11.2 #34, $\sum \frac{2^n + 4^n}{e^n}$, which splits in the same way but has a piece with ratio $\frac4e > 1$ and so diverges. Splitting works only when you then check each piece's ratio.

---

:: id=van-igs-15 kp=infinite-geometric-sum d=5
? The series below converges. Find its sum. Give an exact fraction.

$$\frac12 + \frac34 + \frac18 + \frac{3}{16} + \frac{1}{32} + \frac{3}{64} + \cdots$$

**Answer:** \frac{5}{3}

**Solution:**
**Step:** Check whether it is one geometric series: $\frac{3/4}{1/2} = \frac32$ but $\frac{1/8}{3/4} = \frac16$. The ratio is not constant. The numerators alternate $1, 3, 1, 3, \dots$ over powers of $2$, so this is two geometric series woven together.
**Step:** All terms are positive, so regroup the terms with numerator $1$ and those with numerator $3$:

$$\left(\frac12 + \frac18 + \frac{1}{32} + \cdots\right) + \left(\frac34 + \frac{3}{16} + \frac{3}{64} + \cdots\right)$$
**Step:** In each group the power of $2$ goes up by $2$ from one term to the next, so each group has ratio $r = \frac14$. The first group has $a = \frac12$ and sum $\dfrac{1/2}{3/4} = \dfrac23$.
**Step:** The second group has $a = \frac34$ and sum $\dfrac{3/4}{3/4} = 1$.
**Step:** Both converge, so the series converges, with sum $\frac23 + 1 = \frac53$.
**Step:** Check: the first six terms add to $0.5 + 0.75 + 0.125 + 0.1875 + 0.03125 + 0.046875 \approx 1.64$, just under $\frac53 \approx 1.667$.
