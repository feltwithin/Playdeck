:: id=root-test-01 kp=root-test d=1
? For $a_n = \left(\dfrac{2n}{5n+1}\right)^{n}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The whole term is raised to the $n$th power, so the root test is the natural tool: it asks for $L = \lim\sqrt[n]{a_n}$.
**Step:** The $n$th root undoes the $n$th power, because $\sqrt[n]{x^n} = x$. So $\sqrt[n]{a_n}$ is just the base, $\dfrac{2n}{5n+1}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$: $$\frac{2n}{5n+1} = \frac{2}{5 + \frac1n}.$$
**Step:** Because $\frac1n\to0$ (a fixed $1$ over an ever larger $n$ shrinks), the limit is $L = \dfrac{2}{5+0} = \dfrac25$.
**Step:** Interpret: $L = \tfrac25 < 1$, so by the root test the series converges.

---

:: id=root-test-02 kp=root-test d=1
? For $a_n = \dfrac{n^{3}}{7^{\,n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{7}

**Solution:**
**Step:** The denominator $7^n$ is an $n$th power and the numerator is a power of $n$, so the root test applies. Take the $n$th root of the top and of the bottom separately: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{n^3}}{\sqrt[n]{7^n}}.$$
**Step:** The bottom is easy: $\sqrt[n]{7^n} = 7$.
**Step:** For the top, $\sqrt[n]{n^3} = \left(\sqrt[n]{n}\right)^3$. We know $\sqrt[n]{n} = e^{(\ln n)/n}$ and $\frac{\ln n}{n}\to0$ (the logarithm grows far more slowly than $n$), so $\sqrt[n]{n}\to e^0 = 1$. Cubing, the top tends to $1^3 = 1$.
**Step:** So $L = \dfrac{1}{7}$. Since $L < 1$ the series converges. The polynomial factor $n^3$ contributes only a factor tending to $1$.

---

:: id=root-test-03 kp=root-test d=2
? For $a_n = \left(\dfrac{n}{4n+3}\right)^{2n}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{16}

**Solution:**
**Step:** The term is a fraction raised to the power $2n$, which is a multiple of $n$, so the root test is natural. Taking the $n$th root divides the exponent $2n$ by $n$: $$\sqrt[n]{a_n} = \left(\frac{n}{4n+3}\right)^{2n/n} = \left(\frac{n}{4n+3}\right)^{2}.$$
**Step:** First find the limit of the base. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{n}{4n+3} = \frac{1}{4 + \frac3n} \to \frac{1}{4+0} = \frac14.$$
**Step:** Squaring a quantity that tends to $\tfrac14$ gives a quantity that tends to $\left(\tfrac14\right)^2$, so $L = \dfrac1{16}$.
**Step:** Since $L < 1$, the series converges. Do not forget the square: stopping at $\tfrac14$ is the usual slip when the exponent is $2n$ instead of $n$.

---

:: id=root-test-04 kp=root-test d=2
? Use the root test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{7^{\,n}}{3^{\,n+2}}$. Which statement is correct?

1. $L = \tfrac73$. The series diverges
2. $L = \tfrac37$. The series converges
3. $L = \tfrac{7}{27}$. The series converges
4. $L = 7$. The series diverges
5. $L = 1$. The root test gives no conclusion

**Correct:** 1

**Solution:**
**Step:** The term is built from $n$th powers, so take the $n$th root of the top and of the bottom: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{7^n}}{\sqrt[n]{3^{n+2}}} = \frac{7}{\sqrt[n]{3^{n}\cdot 3^{2}}}.$$
**Step:** Split the denominator: $\sqrt[n]{3^n\cdot3^2} = 3\cdot\sqrt[n]{9}$. The number $\sqrt[n]{9} = 9^{1/n}$ has an exponent $\frac1n\to0$, so it tends to $9^0 = 1$.
**Step:** Therefore $\sqrt[n]{a_n}\to\dfrac{7}{3\cdot1} = \dfrac73$, so $L = \dfrac73$.
**Step:** Since $\tfrac73 > 1$, the root test says the series diverges. Option 3 is the trap of keeping the $3^2 = 9$ in $L$: the constant factor disappears under the $n$th root.

---

:: id=root-test-05 kp=root-test d=2
? For $a_n = \dfrac{11^{\,n}}{6^{\,n+1}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{11}{6}

**Solution:**
**Step:** Both parts are powers of $n$ (up to a shift), so use the root test and root the top and the bottom: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{11^n}}{\sqrt[n]{6^{n}\cdot 6}} = \frac{11}{6\cdot\sqrt[n]{6}}.$$
**Step:** The leftover constant $6$ is a fixed positive number, and $\sqrt[n]{6} = 6^{1/n}$ has exponent $\frac1n\to0$, so it tends to $6^0 = 1$.
**Step:** So $L = \dfrac{11}{6\cdot 1} = \dfrac{11}{6}$.
**Step:** Since $L > 1$ the series diverges. (It is geometric with ratio $\tfrac{11}{6}$.)

---

:: id=root-test-06 kp=root-test d=2
? For $a_n = \dfrac{n^{5}}{3^{\,n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The root test fits: the denominator is an $n$th power. Take the $n$th root of top and bottom: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{n^5}}{\sqrt[n]{3^n}} = \frac{\left(\sqrt[n]{n}\right)^5}{3}.$$
**Step:** Use the standard limit $\sqrt[n]{n}\to1$. (Reason: $\sqrt[n]{n} = e^{(\ln n)/n}$, and $\frac{\ln n}{n}\to0$ because the logarithm grows far more slowly than $n$, so the exponent tends to $0$.)
**Step:** Then $\left(\sqrt[n]{n}\right)^5\to1^5 = 1$, and $L = \dfrac13$.
**Step:** Since $L < 1$, the series converges.

---

:: id=root-test-07 kp=root-test d=3
? For $a_n = \dfrac{3^{\,n}\, n^{\,n}}{(3n+1)^{\,n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$.

**Answer:** 1

**Solution:**
**Step:** Every piece is an $n$th power, so the root test is the tool. Combine the two powers on top into one, $3^n n^n = (3n)^n$, so $a_n = \left(\dfrac{3n}{3n+1}\right)^n$.
**Step:** The $n$th root removes the exponent: $\sqrt[n]{a_n} = \dfrac{3n}{3n+1}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{3n}{3n+1} = \frac{3}{3 + \frac1n} \to \frac{3}{3+0} = 1.$$
**Step:** So $L = 1$, and the root test is **inconclusive**.
**Step:** A warning: the base $\dfrac{3n}{3n+1}$ is below $1$ for every $n$, but its limit is exactly $1$, and only the limit counts. (Here the terms actually tend to $e^{-1/3}\neq0$, so the series diverges; another test is needed to see that.)

---

:: id=root-test-08 kp=root-test d=3
? Use the root test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{5^{\,n}\, n^{\,n}}{(5n-2)^{\,n}}$. Which statement is correct?

1. $L = 1$. The root test gives no conclusion
2. $L = 1$. The series diverges
3. $L = \tfrac35$. The series converges
4. $L = 5$. The series diverges
5. $L = 0$. The series converges

**Correct:** 1

**Solution:**
**Step:** Merge the powers on top: $5^n n^n = (5n)^n$, so $a_n = \left(\dfrac{5n}{5n-2}\right)^n$. An $n$th power calls for the root test.
**Step:** The $n$th root is the base, $\sqrt[n]{a_n} = \dfrac{5n}{5n-2}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{5n}{5n-2} = \frac{5}{5 - \frac2n}\to\frac{5}{5-0} = 1.$$
**Step:** So $L = 1$, and the root test gives **no conclusion**. It does not say "diverges": $L=1$ is the case where the test is silent, which rules out option 2.
**Step:** Check: here the base is above $1$ for every $n$, yet that still does not prove divergence by the root test. We would use the $n$th-term test: the terms tend to $e^{2/5}\neq0$.

---

:: id=root-test-09 kp=root-test d=3
? For $a_n = \dfrac{(2n)^{n}\, n}{(3n+1)^{n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The term holds $n$th powers and one extra factor $n$, so use the root test and root each factor: $$\sqrt[n]{a_n} = \frac{2n\cdot\sqrt[n]{n}}{3n+1}.$$
**Step:** Split the limit into two. First, $\sqrt[n]{n}\to1$, the standard limit. Second, $\dfrac{2n}{3n+1}$ gives $\dfrac{\infty}{\infty}$ at $n=\infty$, so divide the top and the bottom by $n$: $$\frac{2n}{3n+1} = \frac{2}{3+\frac1n}\to\frac23.$$
**Step:** The limit of a product of two convergent factors is the product of the limits: $L = \dfrac23\cdot1 = \dfrac23$.
**Step:** Since $L < 1$ the series converges. The factor $n$ was a distraction: it only ever contributes $\sqrt[n]{n}\to1$.

---

:: id=root-test-10 kp=root-test d=3
? Use the root test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \left(\dfrac{4n+1}{3n}\right)^{n}$. Which statement is correct?

1. $L = \tfrac43$. The series diverges
2. $L = \tfrac34$. The series converges
3. $L = \tfrac43$. The series converges
4. $L = 1$. The root test gives no conclusion
5. $L = 4$. The series diverges

**Correct:** 1

**Solution:**
**Step:** The term is a single $n$th power, so the $n$th root is just the base: $\sqrt[n]{a_n} = \dfrac{4n+1}{3n}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{4n+1}{3n} = \frac{4 + \frac1n}{3}\to\frac{4+0}{3} = \frac43.$$
**Step:** So $L = \dfrac43$, which is greater than $1$. By the root test the series diverges.
**Step:** Check the direction: $L>1$ means the terms behave like $\left(\tfrac43\right)^n$, which grows, so divergence makes sense. Option 3 pairs the right $L$ with the wrong verdict.

---

:: id=root-test-11 kp=root-test d=3
? For $a_n = \dfrac{2^{\,n}\, n^{4}}{3^{\,n+1}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The term mixes $n$th powers with a power of $n$, so use the root test. Root the top and the bottom factor by factor: $$\sqrt[n]{a_n} = \frac{2\cdot\left(\sqrt[n]{n}\right)^4}{\sqrt[n]{3^n\cdot3}} = \frac{2\cdot\left(\sqrt[n]{n}\right)^4}{3\cdot\sqrt[n]{3}}.$$
**Step:** Now find the limit of each moving piece. $\sqrt[n]{n}\to1$, so $\left(\sqrt[n]{n}\right)^4\to1$. And $\sqrt[n]{3} = 3^{1/n}$ has an exponent $\frac1n\to0$, so it tends to $3^0 = 1$.
**Step:** Substituting, $L = \dfrac{2\cdot 1}{3\cdot 1} = \dfrac23$.
**Step:** Since $L<1$, the series converges. The shift $n+1$ in the exponent of $3$ and the factor $n^4$ both vanish from $L$, so only the bases $2$ and $3$ matter.

---

:: id=root-test-12 kp=root-test d=4
? For $a_n = \left(1 + \dfrac{2}{n}\right)^{n^{2}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$ to $3$ decimal places.

**Answer:** 7.389
**Tolerance:** 0.001

**Solution:**
**Step:** The exponent is $n^2$, a multiple of $n$, so the root test is natural. Taking the $n$th root divides the exponent by $n$: $$\sqrt[n]{a_n} = \left(1 + \frac2n\right)^{n^2/n} = \left(1 + \frac2n\right)^{n}.$$
**Step:** The base tends to $1$ while the exponent tends to $\infty$, so we cannot just say "$1$". This is the form of a standard limit: $\left(1+\dfrac{k}{n}\right)^n\to e^{k}$. Here $k=2$, so the limit is $e^2$.
**Step:** Compute: $e^2\approx 2.71828^2\approx 7.389$. So $L\approx7.389$.
**Step:** Since $L>1$, the series diverges. Check: the terms are bigger than $1$ for every $n$, so they cannot tend to $0$.

---

:: id=root-test-13 kp=root-test d=4
? For $a_n = \dfrac{n^{2}\,(3n)^{n}}{(2n+7)^{n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The term has $n$th powers and a power of $n$, so use the root test and root each factor: $$\sqrt[n]{a_n} = \left(\sqrt[n]{n}\right)^{2}\cdot\frac{3n}{2n+7}.$$
**Step:** The first factor: $\sqrt[n]{n}\to1$, so its square tends to $1$.
**Step:** The second factor: putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $$\frac{3n}{2n+7} = \frac{3}{2 + \frac7n}\to\frac{3}{2+0} = \frac32.$$
**Step:** Multiply the limits: $L = 1\cdot\dfrac32 = \dfrac32$.
**Step:** Since $L>1$, the series diverges. Check: $L$ is greater than $1$ by a clear margin, so no close-call arithmetic could have changed the verdict.

---

:: id=root-test-14 kp=root-test d=4
? Use the root test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \dfrac{4^{\,n}}{n!}$. Which statement is correct?

1. $L = 0$. The series converges
2. $L = 4$. The series diverges
3. $L = 1$. The root test gives no conclusion
4. $L = \tfrac14$. The series converges
5. $L = \infty$. The series diverges

**Correct:** 1

**Solution:**
**Step:** The term is $4^n$ times $\dfrac{1}{n!}$, so root each piece: $\sqrt[n]{a_n} = \sqrt[n]{4^n}\cdot\sqrt[n]{\dfrac1{n!}} = 4\cdot\sqrt[n]{\dfrac1{n!}}$.
**Step:** Recall the standard fact $\sqrt[n]{\dfrac1{n!}}\to0$. (Reason: $n!$ is a product of $n$ numbers of which about half are at least $\tfrac n2$, so $\sqrt[n]{n!}$ grows without bound, and its reciprocal shrinks to $0$.)
**Step:** Multiply the limits of the two factors: $L = 4\cdot 0 = 0$.
**Step:** Since $L = 0 < 1$, the series converges. Option 2 is the trap of reading only the base $4$ and forgetting the factorial.

---

:: id=root-test-15 kp=root-test d=4
? For $a_n = \left(\dfrac{6n^{2}}{2n^{2}+n}\right)^{n}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$.

**Answer:** 3

**Solution:**
**Step:** The term is one $n$th power, so the root test gives $\sqrt[n]{a_n} = \dfrac{6n^2}{2n^2+n}$.
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$. The highest power of $n$ is $n^2$, so divide the top and the bottom by $n^2$: $$\frac{6n^2}{2n^2+n} = \frac{6}{2 + \frac1n}.$$
**Step:** Because $\frac1n\to0$, the limit is $\dfrac{6}{2+0} = 3$, so $L=3$.
**Step:** Since $L>1$, the series diverges. Check: dividing by $n$ instead of $n^2$ would leave $\dfrac{6n}{2n+1}$, which is still $\dfrac\infty\infty$, a sign that we divided by too small a power.

---

:: id=root-test-16 kp=root-test d=5
? For $a_n = \dfrac{\left(1+\frac1n\right)^{n^{2}}}{3^{\,n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$ to $3$ decimal places.

**Answer:** 0.906
**Tolerance:** 0.001

**Solution:**
**Step:** The top is raised to the power $n^2$ and the bottom is $3^n$, so both are friendly to $n$th roots. Take the $n$th root of the top and of the bottom separately: $$\sqrt[n]{a_n} = \frac{\left(1+\frac1n\right)^{n^2/n}}{\sqrt[n]{3^n}} = \frac{\left(1+\frac1n\right)^{n}}{3}.$$
**Step:** The top has a base tending to $1$ and an exponent tending to $\infty$. By the standard limit $\left(1+\frac kn\right)^n\to e^k$ with $k=1$, it tends to $e$.
**Step:** The bottom is the constant $3$. So $L = \dfrac e3$.
**Step:** Numerically $e\approx 2.71828$, so $L\approx 0.906$.
**Step:** Since $L<1$, the series converges. This is a close call, so it matters that $e<3$: that single comparison settles the verdict.

---

:: id=root-test-17 kp=root-test d=5
? Use the root test on $\displaystyle\sum_{n=1}^{\infty} a_n$ with $a_n = \left(\dfrac{n}{n+2}\right)^{n^{2}}$. Which statement is correct?

1. $L = e^{-2}$. The series converges
2. $L = 1$. The root test gives no conclusion
3. $L = 1$. The series diverges
4. $L = 0$. The series converges
5. $L = e^{2}$. The series diverges

**Correct:** 1

**Solution:**
**Step:** The exponent $n^2$ is a multiple of $n$, so use the root test. The $n$th root divides the exponent by $n$: $\sqrt[n]{a_n} = \left(\dfrac{n}{n+2}\right)^{n}$.
**Step:** Divide the top and the bottom of the base by $n$: $\dfrac{n}{n+2} = \dfrac{1}{1 + \frac2n}$. So $\sqrt[n]{a_n} = \dfrac{1}{\left(1+\frac2n\right)^{n}}$.
**Step:** The base tends to $1$ and the exponent to $\infty$, so use the standard limit $\left(1+\frac kn\right)^n\to e^k$ with $k=2$. The denominator tends to $e^2$.
**Step:** So $L = \dfrac{1}{e^2} = e^{-2}\approx 0.135$, which is below $1$, and the series converges.
**Step:** Option 2 is the classic slip: "the base tends to $1$, so $L=1$". A base slightly below $1$ raised to a huge power can be far from $1$.

---

:: id=root-test-18 kp=root-test d=1
? For $a_n = \dfrac{n}{12^{\,n}}$, find $L = \lim\limits_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** The denominator $12^n$ is an $n$th power, so the root test is natural. Root the top and the bottom separately: $$\sqrt[n]{a_n} = \frac{\sqrt[n]{n}}{\sqrt[n]{12^n}} = \frac{\sqrt[n]{n}}{12}.$$
**Step:** The bottom is the constant $12$, because the $n$th root undoes $12^n$.
**Step:** For the top, the standard limit $\sqrt[n]{n}\to1$ applies (it holds since $\frac{\ln n}{n}\to0$).
**Step:** So $L = \dfrac1{12}$. Since $L<1$, the series converges.
