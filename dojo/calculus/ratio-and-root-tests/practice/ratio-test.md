:: id=ratio-test-01 kp=ratio-test d=1
? For $a_n = \dfrac{n}{4^{\,n}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** We want the limit of the ratio of the next term to the current one. The current term is $a_n = \dfrac{n}{4^n}$. To get the next term, replace every $n$ with $n+1$: $a_{n+1} = \dfrac{n+1}{4^{n+1}}$.
**Step:** Divide $a_{n+1}$ by $a_n$, which means multiplying by the reciprocal of $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{n+1}{4^{n+1}}\cdot\frac{4^{n}}{n}.$$
**Step:** Since $4^{n+1} = 4\cdot4^n$, the powers of $4$ cancel down to a single $4$ in the denominator. The ratio is $$\frac{a_{n+1}}{a_n} = \frac{n+1}{4n}.$$
**Step:** Now take the limit. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$, the highest power: $$\frac{n+1}{4n} = \frac{1 + \frac1n}{4}.$$ Because $\frac1n \to 0$ (a fixed $1$ divided by an ever larger $n$ shrinks), the limit is $L = \dfrac{1+0}{4} = \dfrac14$.
**Step:** Interpret: $L = \tfrac14 < 1$, so by the ratio test $\sum\dfrac{n}{4^n}$ converges.

---

:: id=ratio-test-02 kp=ratio-test d=1
? For $a_n = \dfrac{3^{\,n+1}}{5^{\,n+2}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Replace $n$ by $n+1$ in every exponent to get the next term: $a_{n+1} = \dfrac{3^{n+2}}{5^{n+3}}$.
**Step:** Divide by $a_n$, which means multiplying by its reciprocal: $$\frac{a_{n+1}}{a_n} = \frac{3^{n+2}}{5^{n+3}}\cdot\frac{5^{n+2}}{3^{n+1}}.$$
**Step:** Combine each base using $\dfrac{c^{m}}{c^{k}} = c^{m-k}$. For $3$: $\dfrac{3^{n+2}}{3^{n+1}} = 3^{1} = 3$. For $5$: $\dfrac{5^{n+2}}{5^{n+3}} = 5^{-1} = \dfrac15$. So the ratio equals $\dfrac35$.
**Step:** The ratio is the same number for every $n$, and a constant sequence has that constant as its limit. So $L = \dfrac35$.
**Step:** Interpret: $L = \tfrac35 < 1$, so the series converges. Indeed this series is geometric with common ratio $\tfrac35$.

---

:: id=ratio-test-03 kp=ratio-test d=1
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{3\,(-1)^{n}}{2n+5}$. Which statement is correct?

1. $L = 1$. The ratio test gives no conclusion
2. $L = \tfrac32$. The series diverges
3. $L = \tfrac23$. The series converges
4. $L = -1$. The series converges
5. $L = 1$. The series diverges

**Correct:** 1

**Solution:**
**Step:** The ratio test uses $\left|\dfrac{a_{n+1}}{a_n}\right|$. The absolute value removes the factor $(-1)^n$: the signs give $\left|\dfrac{(-1)^{n+1}}{(-1)^{n}}\right| = |-1| = 1$. So the sign plays no role.
**Step:** The next term is $a_{n+1} = \dfrac{3(-1)^{n+1}}{2(n+1)+5} = \dfrac{3(-1)^{n+1}}{2n+7}$. Dividing by $a_n$ and dropping the signs, the $3$'s cancel: $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{3}{2n+7}\cdot\frac{2n+5}{3} = \frac{2n+5}{2n+7}.$$
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{2 + \frac5n}{2 + \frac7n}$. Both $\frac5n$ and $\frac7n$ shrink to $0$, so $L = \dfrac22 = 1$.
**Step:** With $L = 1$ the ratio test is inconclusive: it neither proves convergence nor divergence. Note that $L$ can never be negative, which rules out option 4. (A different test is needed; this series converges by the alternating series test.)

---

:: id=ratio-test-04 kp=ratio-test d=2
? For $a_n = \dfrac{n!}{(3n)!}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 0

**Solution:**
**Step:** Factorials in the term point to the ratio test. The next term has $n$ replaced by $n+1$ everywhere, so $a_{n+1} = \dfrac{(n+1)!}{(3n+3)!}$. Careful: $3n$ becomes $3(n+1) = 3n+3$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(3n+3)!}\cdot\frac{(3n)!}{n!}.$$
**Step:** Cancel each pair of factorials. First, $(n+1)! = (n+1)\,n!$, so $\dfrac{(n+1)!}{n!} = n+1$. Second, $(3n+3)! = (3n+3)(3n+2)(3n+1)\,(3n)!$, so $\dfrac{(3n)!}{(3n+3)!} = \dfrac{1}{(3n+3)(3n+2)(3n+1)}$.
**Step:** Put them together and use $3n+3 = 3(n+1)$ to cancel the factor $n+1$: $$\frac{a_{n+1}}{a_n} = \frac{n+1}{(3n+3)(3n+2)(3n+1)} = \frac{1}{3(3n+2)(3n+1)}.$$
**Step:** Take the limit. The top is the fixed number $1$ while the bottom $3(3n+2)(3n+1)$ grows without bound as $n\to\infty$. A fixed number over an ever larger number shrinks to $0$, so $L = 0$.
**Step:** Interpret: $L = 0 < 1$, so the series converges. Forgetting that $(3n+3)!$ contains three new factors rather than one is the common slip here.

---

:: id=ratio-test-05 kp=ratio-test d=2
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{n!}{8^{\,n}}$. Which statement is correct?

1. $L = \infty$. The series diverges
2. $L = 0$. The series converges
3. $L = \tfrac18$. The series converges
4. $L = 8$. The series diverges
5. $L = 1$. The ratio test gives no conclusion

**Correct:** 1

**Solution:**
**Step:** The term has a factorial and an exponential, so the ratio test is the natural tool. The next term is $a_{n+1} = \dfrac{(n+1)!}{8^{n+1}}$.
**Step:** Divide by $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{8^{n+1}}\cdot\frac{8^{n}}{n!}.$$
**Step:** Cancel. $\dfrac{(n+1)!}{n!} = n+1$, and $\dfrac{8^n}{8^{n+1}} = \dfrac18$. The ratio is $\dfrac{n+1}{8}$.
**Step:** Take the limit. The numerator $n+1$ grows without bound while the denominator stays at $8$, so the fraction eventually exceeds any number you name. That means $L = \infty$.
**Step:** Since $L = \infty > 1$, the ratio test says the series diverges. Check: the terms $\dfrac{n!}{8^n}$ do not even tend to $0$, since the factorial outgrows the exponential. Option 3 is the geometric-series trap of keeping only the $\frac18$.

---

:: id=ratio-test-06 kp=ratio-test d=2
? For $a_n = \dfrac{n^{2}}{6^{\,n}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{(n+1)^2}{6^{n+1}}$, so the ratio is $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{6^{n+1}}\cdot\frac{6^{n}}{n^2}.$$
**Step:** Separate the polynomial part from the exponential part. The powers of $6$ give $\dfrac{6^n}{6^{n+1}} = \dfrac16$, and the powers of $n$ give $\dfrac{(n+1)^2}{n^2} = \left(\dfrac{n+1}{n}\right)^2$. So the ratio is $\dfrac16\left(\dfrac{n+1}{n}\right)^2$.
**Step:** Now the limit of the bracket. Putting $n=\infty$ in $\dfrac{n+1}{n}$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{n+1}{n} = 1 + \dfrac1n$. Since $\frac1n \to 0$, the bracket tends to $1$, and so does its square.
**Step:** Therefore $L = \dfrac16\cdot1 = \dfrac16$. Since $L < 1$, the series converges.

---

:: id=ratio-test-07 kp=ratio-test d=2
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{9^{\,n}}{4^{\,n+1}}$. Which statement is correct?

1. $L = \tfrac94$. The series diverges
2. $L = \tfrac94$. The series converges
3. $L = \tfrac49$. The series converges
4. $L = \tfrac49$. The series diverges
5. $L = 1$. The ratio test is inconclusive

**Correct:** 1

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{9^{n+1}}{4^{n+2}}$. Form the ratio by multiplying by the reciprocal of $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{9^{n+1}}{4^{n+2}}\cdot\frac{4^{n+1}}{9^{n}}.$$
**Step:** Combine each base. For $9$: $\dfrac{9^{n+1}}{9^n} = 9$. For $4$: $\dfrac{4^{n+1}}{4^{n+2}} = \dfrac14$. The ratio is $\dfrac94$ for every $n$, so $L = \dfrac94$.
**Step:** Compare with $1$: $\dfrac94 = 2.25 > 1$, so the ratio test says the series **diverges**.
**Step:** Watch the direction. Options 3 and 4 flip the fraction (they put the old term over the new one). The ratio must be new term over old term.

---

:: id=ratio-test-08 kp=ratio-test d=2
? For $a_n = \dfrac{8^{\,n+1}}{3^{\,n+2}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{8}{3}

**Solution:**
**Step:** Replace $n$ by $n+1$ to get $a_{n+1} = \dfrac{8^{n+2}}{3^{n+3}}$, then form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{8^{n+2}}{3^{n+3}}\cdot\frac{3^{n+2}}{8^{n+1}}.$$
**Step:** Combine each base: $\dfrac{8^{n+2}}{8^{n+1}} = 8$ and $\dfrac{3^{n+2}}{3^{n+3}} = \dfrac13$. So the ratio equals $\dfrac83$ for every $n$.
**Step:** A constant sequence has that constant as its limit, so $L = \dfrac83$.
**Step:** Since $L = \tfrac83 > 1$, the ratio test says the series diverges. (It is geometric with common ratio $\tfrac83$, and its terms keep growing.)

---

:: id=ratio-test-09 kp=ratio-test d=3
? For $a_n = \dfrac{1}{4n-1}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 1

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{1}{4(n+1)-1} = \dfrac{1}{4n+3}$. Dividing by $a_n$ means multiplying by its reciprocal: $$\frac{a_{n+1}}{a_n} = \frac{1}{4n+3}\cdot\frac{4n-1}{1} = \frac{4n-1}{4n+3}.$$
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$, the highest power of $n$ present: $$\frac{4n-1}{4n+3} = \frac{4 - \frac1n}{4 + \frac3n}.$$
**Step:** Both $\frac1n$ and $\frac3n$ shrink to $0$ because a fixed number over an ever larger $n$ gets smaller and smaller. So $L = \dfrac{4-0}{4+0} = 1$.
**Step:** With $L = 1$ the ratio test is **inconclusive**. This series actually diverges (it behaves like $\sum\frac1n$), but the ratio test cannot tell us so. Terms that are plain fractions in $n$ always give $L=1$, so the ratio test is the wrong tool for them.

---

:: id=ratio-test-10 kp=ratio-test d=3
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{2n}{n^{2}+3}$. Which statement is correct?

1. $L = 1$. The ratio test gives no conclusion
2. $L = 2$. The series diverges
3. $L = \tfrac12$. The series converges
4. $L = \tfrac23$. The series converges
5. $L = 0$. The series converges

**Correct:** 1

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{2(n+1)}{(n+1)^2+3} = \dfrac{2(n+1)}{n^2+2n+4}$. The ratio is $$\frac{a_{n+1}}{a_n} = \frac{2(n+1)}{n^2+2n+4}\cdot\frac{n^2+3}{2n} = \frac{(n+1)(n^2+3)}{n\,(n^2+2n+4)}.$$
**Step:** Multiply out. The top is $(n+1)(n^2+3) = n^3 + n^2 + 3n + 3$ and the bottom is $n(n^2+2n+4) = n^3 + 2n^2 + 4n$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n^3$, the highest power: $$\frac{1 + \frac1n + \frac{3}{n^2} + \frac{3}{n^3}}{1 + \frac2n + \frac4{n^2}}.$$
**Step:** Every fraction with $n$ in its denominator shrinks to $0$, so the limit is $\dfrac{1}{1} = 1$. Hence $L = 1$.
**Step:** The ratio test is inconclusive here. Quick sanity check: for large $n$ the term is about $\frac2n$, and the consecutive terms of such a sequence are nearly equal, which is exactly the signature of $L=1$.

---

:: id=ratio-test-11 kp=ratio-test d=3
? For $a_n = \dfrac{n^{3}}{2^{\,n}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{(n+1)^3}{2^{n+1}}$. The ratio is $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^3}{2^{n+1}}\cdot\frac{2^{n}}{n^3}.$$
**Step:** Regroup into an exponential part and a polynomial part: $\dfrac{2^n}{2^{n+1}} = \dfrac12$ and $\dfrac{(n+1)^3}{n^3} = \left(\dfrac{n+1}{n}\right)^3$. So the ratio is $\dfrac12\left(\dfrac{n+1}{n}\right)^3$.
**Step:** Evaluate the bracket's limit. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{n+1}{n} = 1 + \dfrac1n \to 1 + 0 = 1$. Cubing a quantity that approaches $1$ gives a quantity approaching $1^3 = 1$.
**Step:** So $L = \dfrac12\cdot 1 = \dfrac12$.
**Step:** Since $L = \tfrac12 < 1$, the series converges. General lesson: a polynomial factor like $n^3$ only ever contributes a factor tending to $1$ in a ratio, so the exponential decides the verdict.

---

:: id=ratio-test-12 kp=ratio-test d=3
? For $a_n = \dfrac{3^{\,n}}{(2n)!}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 0

**Solution:**
**Step:** The term holds a factorial and an exponential, so we use the ratio test. Replacing $n$ by $n+1$ gives $a_{n+1} = \dfrac{3^{n+1}}{(2n+2)!}$, because $2(n+1) = 2n+2$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{(2n+2)!}\cdot\frac{(2n)!}{3^{n}}.$$
**Step:** The exponentials give $\dfrac{3^{n+1}}{3^n} = 3$. For the factorials, $(2n+2)! = (2n+2)(2n+1)\,(2n)!$, so $\dfrac{(2n)!}{(2n+2)!} = \dfrac{1}{(2n+2)(2n+1)}$. The ratio is $$\frac{3}{(2n+2)(2n+1)}.$$
**Step:** Take the limit. The top is the fixed number $3$. The bottom is a product of two quantities that each grow without bound, so it grows without bound. A fixed number over an ever larger number shrinks to $0$: $L = 0$.
**Step:** Since $L = 0 < 1$, the series converges. Factorials in the denominator beat any exponential.

---

:: id=ratio-test-13 kp=ratio-test d=3
? For $a_n = \dfrac{(-1)^{n}\,6^{\,n}}{n^{2}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 6

**Solution:**
**Step:** The test uses absolute values, so the factor $(-1)^n$ will not matter: $\left|\dfrac{(-1)^{n+1}}{(-1)^n}\right| = 1$. The next term is $a_{n+1} = \dfrac{(-1)^{n+1}\,6^{n+1}}{(n+1)^2}$.
**Step:** The absolute ratio is $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{6^{n+1}}{(n+1)^2}\cdot\frac{n^2}{6^{n}} = 6\cdot\frac{n^2}{(n+1)^2} = 6\left(\frac{n}{n+1}\right)^2.$$
**Step:** Evaluate the bracket's limit. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{n}{n+1} = \dfrac{1}{1 + \frac1n}$. As $\frac1n\to0$ this tends to $\dfrac11 = 1$, and so does its square.
**Step:** Put the constant back in front of the bracket: $L = 6\cdot 1 = 6$.
**Step:** Since $L = 6 > 1$, the series diverges. Check: the terms $\dfrac{6^n}{n^2}$ grow without bound (an exponential beats a polynomial), so they cannot tend to $0$.

---

:: id=ratio-test-14 kp=ratio-test d=4
? For $a_n = \dfrac{(2n)!}{(n!)^{2}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 4

**Solution:**
**Step:** Replace $n$ by $n+1$. In the numerator $2n$ becomes $2n+2$, and in the denominator $n!$ becomes $(n+1)!$, so $a_{n+1} = \dfrac{(2n+2)!}{\left((n+1)!\right)^2}$.
**Step:** Form the ratio and group numerators with numerators: $$\frac{a_{n+1}}{a_n} = \frac{(2n+2)!}{(2n)!}\cdot\frac{(n!)^2}{\left((n+1)!\right)^2}.$$
**Step:** Simplify the first quotient. $(2n+2)! = (2n+2)(2n+1)\,(2n)!$, so it equals $(2n+2)(2n+1)$. Simplify the second. $(n+1)! = (n+1)\,n!$, so $\dfrac{n!}{(n+1)!} = \dfrac1{n+1}$, and squaring gives $\dfrac{1}{(n+1)^2}$.
**Step:** Combine, using $2n+2 = 2(n+1)$ to cancel one factor of $n+1$: $$\frac{a_{n+1}}{a_n} = \frac{2(n+1)(2n+1)}{(n+1)^2} = \frac{2(2n+1)}{n+1}.$$
**Step:** Take the limit. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{2(2n+1)}{n+1} = \frac{2\left(2 + \frac1n\right)}{1 + \frac1n} \to \frac{2\cdot 2}{1} = 4.$$
**Step:** So $L = 4 > 1$ and the series diverges. Check: $\dfrac{(2n)!}{(n!)^2}$ is the central binomial coefficient $\binom{2n}{n}$, which grows roughly like $4^n$, matching $L=4$.

---

:: id=ratio-test-15 kp=ratio-test d=4
? For $a_n = \dfrac{n!}{n^{\,n}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$ to $3$ decimal places.

**Answer:** 0.368
**Tolerance:** 0.001

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{(n+1)!}{(n+1)^{n+1}}$, so $$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^{n}}{n!}.$$
**Step:** Cancel the factorials with $(n+1)! = (n+1)\,n!$, and split the power with $(n+1)^{n+1} = (n+1)\cdot(n+1)^{n}$. The factor $n+1$ now appears once on the top and once on the bottom, so it cancels: $$\frac{a_{n+1}}{a_n} = \frac{n^{n}}{(n+1)^{n}} = \left(\frac{n}{n+1}\right)^{n}.$$
**Step:** Turn the base into something we recognise by dividing the top and the bottom by $n$: $\dfrac{n}{n+1} = \dfrac{1}{1 + \frac1n}$. So the ratio is $\dfrac{1}{\left(1 + \frac1n\right)^{n}}$.
**Step:** Take the limit. A base tending to $1$ raised to a power tending to $\infty$ is not automatically $1$. The standard limit $\left(1+\frac1n\right)^n \to e$ settles it, so $L = \dfrac1e \approx 0.368$.
**Step:** Since $L = \tfrac1e < 1$, the series converges. Note the trap: "the base tends to $1$, so $L=1$" would wrongly call the test inconclusive.

---

:: id=ratio-test-16 kp=ratio-test d=4
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{3^{\,n}\,n!}{n^{\,n}}$. Which statement is correct?

1. $L = \tfrac3e$. The series diverges
2. $L = \tfrac3e$. The series converges
3. $L = \tfrac1e$. The series converges
4. $L = 3$. The series diverges
5. $L = 1$. The ratio test gives no conclusion

**Correct:** 1

**Solution:**
**Step:** The term has a factorial, an exponential and an $n$th power, so the ratio test is the natural tool. The next term is $a_{n+1} = \dfrac{3^{n+1}(n+1)!}{(n+1)^{n+1}}$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{3^{n+1}(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^{n}}{3^{n}\,n!}.$$
**Step:** Cancel the easy parts: $\dfrac{3^{n+1}}{3^n} = 3$ and $\dfrac{(n+1)!}{n!} = n+1$. Split $(n+1)^{n+1} = (n+1)(n+1)^n$, so the factor $n+1$ cancels. What is left is $$3\cdot\frac{n^n}{(n+1)^n} = 3\left(\frac{n}{n+1}\right)^{n} = \frac{3}{\left(1 + \frac1n\right)^{n}}.$$
**Step:** Take the limit using $\left(1+\frac1n\right)^n \to e$: $L = \dfrac{3}{e}$.
**Step:** Compare with $1$. Since $e \approx 2.718 < 3$, we get $\dfrac3e \approx 1.10 > 1$, so the series diverges. This one is close, so the numerical value of $e$ really matters: had the base been $2$, the verdict would flip.

---

:: id=ratio-test-17 kp=ratio-test d=4
? For $a_n = \dfrac{n^{2}}{n^{3}+1}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 1

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{(n+1)^2}{(n+1)^3+1}$. Multiply by the reciprocal of $a_n$: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{(n+1)^3+1}\cdot\frac{n^3+1}{n^2}.$$
**Step:** Expand each piece. $(n+1)^2 = n^2+2n+1$ and $(n+1)^3 + 1 = n^3+3n^2+3n+2$. The top of the whole fraction is $(n^2+2n+1)(n^3+1) = n^5 + 2n^4 + n^3 + n^2 + 2n + 1$. The bottom is $n^2(n^3+3n^2+3n+2) = n^5+3n^4+3n^3+2n^2$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n^5$, the highest power: $$\frac{1 + \frac2n + \frac1{n^2} + \frac1{n^3} + \frac2{n^4} + \frac1{n^5}}{1 + \frac3n + \frac3{n^2} + \frac2{n^3}}.$$
**Step:** Every fraction with a power of $n$ underneath shrinks to $0$, leaving $\dfrac11 = 1$. So $L = 1$.
**Step:** The ratio test is inconclusive. A shortcut for next time: when the term is a quotient of polynomials in $n$, the leading terms already tell you the ratio tends to $1$, and you need a comparison test instead.

---

:: id=ratio-test-18 kp=ratio-test d=5
? Use the ratio test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{5^{\,n}\,(n!)^{2}}{(2n)!}$. Which statement is correct?

1. $L = \tfrac54$. The series diverges
2. $L = \tfrac54$. The series converges
3. $L = \tfrac{5}{2}$. The series diverges
4. $L = \tfrac14$. The series converges
5. $L = 1$. The ratio test gives no conclusion

**Correct:** 1

**Solution:**
**Step:** The term holds an exponential and factorials, so use the ratio test. The next term is $a_{n+1} = \dfrac{5^{n+1}\,\left((n+1)!\right)^2}{(2n+2)!}$.
**Step:** Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{5^{n+1}}{5^n}\cdot\frac{\left((n+1)!\right)^2}{(n!)^2}\cdot\frac{(2n)!}{(2n+2)!}.$$
**Step:** Simplify each factor. The exponentials give $5$. Since $(n+1)! = (n+1)\,n!$, the second gives $(n+1)^2$. Since $(2n+2)! = (2n+2)(2n+1)\,(2n)!$, the third gives $\dfrac{1}{(2n+2)(2n+1)}$.
**Step:** Combine and use $2n+2 = 2(n+1)$ to cancel one factor of $n+1$: $$\frac{a_{n+1}}{a_n} = 5\cdot\frac{(n+1)^2}{2(n+1)(2n+1)} = \frac{5(n+1)}{2(2n+1)}.$$
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{5\left(1 + \frac1n\right)}{2\left(2 + \frac1n\right)} \to \frac{5\cdot 1}{2\cdot 2} = \frac54.$$
**Step:** So $L = \tfrac54 > 1$ and the series diverges. Check: without the $5^n$ the limit would be $\tfrac14$ (convergent); the exponential multiplies $L$ by $5$ and pushes it above $1$. That is the trap in option 4.

---

:: id=ratio-test-19 kp=ratio-test d=1
? For $a_n = \dfrac{n+2}{3^{\,n}}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The next term is $a_{n+1} = \dfrac{(n+1)+2}{3^{n+1}} = \dfrac{n+3}{3^{n+1}}$. Divide by $a_n$ by multiplying by its reciprocal: $$\frac{a_{n+1}}{a_n} = \frac{n+3}{3^{n+1}}\cdot\frac{3^{n}}{n+2}.$$
**Step:** The powers of $3$ cancel down to $\dfrac13$, so the ratio is $\dfrac{n+3}{3(n+2)}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{n+3}{3(n+2)} = \frac{1 + \frac3n}{3\left(1 + \frac2n\right)}.$$
**Step:** As $\frac3n$ and $\frac2n$ shrink to $0$, the limit is $L = \dfrac{1}{3\cdot 1} = \dfrac13$. Since $L < 1$, the series converges.

---

:: id=ratio-test-20 kp=ratio-test d=5
? For $a_n = \dfrac{(n!)^{3}}{(3n)!}$, find $L = \lim\limits_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{27}

**Solution:**
**Step:** Replace $n$ by $n+1$: $a_{n+1} = \dfrac{\left((n+1)!\right)^3}{(3n+3)!}$. Form the ratio: $$\frac{a_{n+1}}{a_n} = \frac{\left((n+1)!\right)^3}{(n!)^3}\cdot\frac{(3n)!}{(3n+3)!}.$$
**Step:** Since $(n+1)! = (n+1)\,n!$, the first quotient is $(n+1)^3$. Since $(3n+3)! = (3n+3)(3n+2)(3n+1)\,(3n)!$, the second quotient is $\dfrac{1}{(3n+3)(3n+2)(3n+1)}$.
**Step:** Use $3n+3 = 3(n+1)$ to cancel one factor of $n+1$: $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^3}{3(n+1)(3n+2)(3n+1)} = \frac{(n+1)^2}{3(3n+2)(3n+1)}.$$
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$. The highest power on top and bottom is $n^2$, so divide both by $n^2$: $$\frac{\left(1 + \frac1n\right)^2}{3\left(3 + \frac2n\right)\left(3 + \frac1n\right)} \to \frac{1^2}{3\cdot3\cdot3} = \frac1{27}.$$
**Step:** So $L = \tfrac1{27} < 1$ and the series converges. Check: the top and the bottom both have degree $2$ in $n$, so a finite nonzero limit is what we expect.
