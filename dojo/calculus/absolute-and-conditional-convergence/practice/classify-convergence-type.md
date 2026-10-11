:: id=classify-convergence-type-01 kp=classify-convergence-type d=1
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{3n^{4}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Check absolute convergence first. Dropping the sign factor $(-1)^n$ leaves the absolute series $\displaystyle\sum\frac{1}{3n^4} = \frac13\sum\frac1{n^4}$, a constant multiple of a $p$-series.
**Step:** The exponent is $p=4>1$, so the $p$-series converges, and so does a constant multiple of it. Statement I is **true**: the series is absolutely convergent.
**Step:** Statement II is **false**: a series that converges absolutely is not conditionally convergent, since conditional convergence needs $\sum|a_n|$ to diverge.
**Step:** Statement III is **false**: absolute convergence implies convergence.
**Step:** Only I is true, so the answer is "I only".

---

:: id=classify-convergence-type-02 kp=classify-convergence-type d=1
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{\sqrt[3]{n^{4}}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. III only
3. I and II only
4. I and III only
5. II only

**Correct:** 4

**Solution:**
**Step:** The absolute series is $\displaystyle\sum\frac{1}{\sqrt[3]{n^4}} = \sum\frac1{n^{4/3}}$, since $\sqrt[3]{n^4} = n^{4/3}$.
**Step:** This is a $p$-series with $p=\tfrac43>1$, so it converges. Statement I is **true**.
**Step:** Statement II is **false**: the series converges absolutely, so it is not merely conditional.
**Step:** Statement III is **true**: absolute convergence implies convergence.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=classify-convergence-type-03 kp=classify-convergence-type d=1
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{\sqrt[3]{n}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. III only
3. II only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Absolute convergence first: the absolute series is $\displaystyle\sum\frac1{\sqrt[3]{n}} = \sum n^{-1/3}$, a $p$-series with $p=\tfrac13\le1$. It diverges, so statement I is **false**.
**Step:** Now the series itself, by the alternating series test with $a_n=\dfrac1{\sqrt[3]n}$. It is positive. It is decreasing, because a bigger $n$ makes the denominator bigger. And $a_n\to0$, because $\sqrt[3]{n}$ grows without bound.
**Step:** All conditions hold, so the series converges. It converges while $\sum|a_n|$ diverges, which is conditional convergence: II is **true**, and III is **false**.
**Step:** Only II is true, so the answer is "II only".

---

:: id=classify-convergence-type-04 kp=classify-convergence-type d=2
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{2n+5}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. III only
3. I and II only
4. II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The absolute series is $\sum\dfrac{1}{2n+5}$. It resembles the harmonic series, so use limit comparison with $\sum\dfrac1n$: $$\lim_{n\to\infty}\frac{1/(2n+5)}{1/n} = \lim_{n\to\infty}\frac{n}{2n+5}.$$
**Step:** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{1}{2+\frac5n}\to\dfrac12$. A finite positive limit means both series behave alike, and $\sum\frac1n$ diverges, so $\sum\frac1{2n+5}$ diverges. Statement I is **false**.
**Step:** Now the alternating series test with $a_n=\dfrac1{2n+5}$: positive; decreasing since the denominator grows; and $a_n\to0$ because the denominator grows without bound. So the series converges.
**Step:** It converges but not absolutely: II is **true**, III is **false**. The answer is "II only".

---

:: id=classify-convergence-type-05 kp=classify-convergence-type d=2
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{n^{2}+1}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. III only
3. I and III only
4. I only
5. II only

**Correct:** 3

**Solution:**
**Step:** The absolute series is $\sum\dfrac1{n^2+1}$. Compare it with $\sum\dfrac1{n^2}$: since $n^2+1>n^2$, each term satisfies $\dfrac1{n^2+1}<\dfrac1{n^2}$.
**Step:** The larger series $\sum\frac1{n^2}$ is a $p$-series with $p=2>1$, which converges. By the direct comparison test the smaller series $\sum\frac1{n^2+1}$ converges too. Statement I is **true**.
**Step:** Statement II is **false**, because the series is absolutely convergent. Statement III is **true**, because absolute convergence implies convergence.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=classify-convergence-type-06 kp=classify-convergence-type d=2
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\sqrt{n}}{n+5}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. II only
2. I only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The absolute series is $\sum\dfrac{\sqrt n}{n+5}$, which behaves like $\sum\dfrac1{\sqrt n}$ for large $n$. Limit comparison: $$\lim_{n\to\infty}\frac{\sqrt n/(n+5)}{1/\sqrt n} = \lim_{n\to\infty}\frac{n}{n+5}.$$
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $\dfrac{1}{1+\frac5n}\to1$. The limit is finite and positive, and $\sum n^{-1/2}$ diverges ($p=\tfrac12$), so $\sum\frac{\sqrt n}{n+5}$ diverges. Statement I is **false**.
**Step:** Now the alternating series test with $a_n=\dfrac{\sqrt n}{n+5}$. First, $a_n\to0$: divide the top and the bottom by $n$ to get $\dfrac{1/\sqrt n}{1+5/n}\to\dfrac01 = 0$. Second, it is decreasing for $n>5$: with $f(x)=\dfrac{\sqrt x}{x+5}$, $f'(x)=\dfrac{5-x}{2\sqrt x\,(x+5)^2}<0$ when $x>5$.
**Step:** Being eventually decreasing is enough, so the series converges. It converges but not absolutely: II is **true**, III is **false**.
**Step:** Only statement II is true, so the answer is "II only".

---

:: id=classify-convergence-type-07 kp=classify-convergence-type d=2
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,n}{n+1}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Before testing anything heavy, look at the size of the terms. The absolute value of the $n$th term is $\dfrac{n}{n+1}$.
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $\dfrac{1}{1+\frac1n}\to1$. The terms have size close to $1$, so $a_n$ itself does not tend to $0$ (it flips between values near $-1$ and near $+1$).
**Step:** A series whose terms do not tend to $0$ diverges (the $n$th-term test). So the series is divergent and statement III is **true**.
**Step:** A divergent series is neither absolutely nor conditionally convergent, so I and II are **false**. Note the alternating signs did not rescue it: the alternating series test needs $a_n\to0$.
**Step:** The answer is "III only".

---

:: id=classify-convergence-type-08 kp=classify-convergence-type d=2
? Given $\displaystyle\sum_{n=1}^{\infty}(-1)^{n+1}\left(\frac23\right)^{n}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. I and II only
3. III only
4. II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The absolute series is $\sum\left(\dfrac23\right)^n$, a geometric series with common ratio $\tfrac23$.
**Step:** A geometric series converges when the size of the common ratio is below $1$, and $\tfrac23<1$, so the absolute series converges. Statement I is **true**.
**Step:** Statement II is **false** since the convergence is absolute. Statement III is **true** since absolute convergence implies convergence.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=classify-convergence-type-09 kp=classify-convergence-type d=3
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{\sqrt{n+4}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. III only
3. I and II only
4. II and III only
5. II only

**Correct:** 5

**Solution:**
**Step:** Check absolute convergence. The absolute series is $\sum\dfrac1{\sqrt{n+4}}$; limit comparison with $\sum n^{-1/2}$ gives $$\lim_{n\to\infty}\frac{1/\sqrt{n+4}}{1/\sqrt n} = \lim_{n\to\infty}\sqrt{\frac{n}{n+4}}.$$
**Step:** Inside the root, putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $\dfrac{1}{1+\frac4n}\to1$, and the square root of $1$ is $1$. The limit is finite and positive, and $\sum n^{-1/2}$ diverges ($p=\tfrac12$), so $\sum\frac1{\sqrt{n+4}}$ diverges. Statement I is **false**.
**Step:** Now the alternating series test with $a_n=\dfrac1{\sqrt{n+4}}$: it is positive; it is decreasing because $\sqrt{n+4}$ increases with $n$; and $a_n\to0$ because $\sqrt{n+4}$ grows without bound.
**Step:** So the series converges, but not absolutely: it is conditionally convergent. II is **true** and III is **false**.
**Step:** Sanity check: the series has the same flavour as $\sum\frac{(-1)^n}{\sqrt n}$, the standard conditionally convergent example. The answer is "II only".

---

:: id=classify-convergence-type-10 kp=classify-convergence-type d=3
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,n}{n^{3}+2}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. III only
3. I only
4. II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** For large $n$ the absolute term $\dfrac{n}{n^3+2}$ is close to $\dfrac{n}{n^3} = \dfrac1{n^2}$. So use limit comparison with the $p$-series $\sum\dfrac1{n^2}$: $$\lim_{n\to\infty}\frac{n/(n^3+2)}{1/n^2} = \lim_{n\to\infty}\frac{n^3}{n^3+2}.$$
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n^3$, the highest power: $\dfrac{1}{1+\frac2{n^3}}\to\dfrac11 = 1$.
**Step:** The limit is finite and positive and $\sum\frac1{n^2}$ converges ($p=2>1$), so $\sum|a_n|$ converges. Statement I is **true**: the series is absolutely convergent.
**Step:** Hence statement III is **true**, and statement II is **false** (it is absolute, not conditional).
**Step:** The answer is "I and III only". Since absolute convergence settled it, no alternating series test was needed.

---

:: id=classify-convergence-type-11 kp=classify-convergence-type d=3
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}(2n+1)}{3n+4}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. I and II only
4. III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Look at the size of the terms first: $|a_n| = \dfrac{2n+1}{3n+4}$. Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $$\frac{2n+1}{3n+4} = \frac{2+\frac1n}{3+\frac4n}\to\frac{2+0}{3+0} = \frac23.$$
**Step:** The terms have size approaching $\tfrac23$, not $0$, so $a_n$ does not tend to $0$ (it alternates near $-\tfrac23$ and $+\tfrac23$).
**Step:** By the $n$th-term test the series diverges, so statement III is **true**.
**Step:** A divergent series is neither absolutely nor conditionally convergent: I and II are **false**.
**Step:** The answer is "III only". The alternating series test cannot be used here, because its condition $a_n\to0$ fails.

---

:: id=classify-convergence-type-12 kp=classify-convergence-type d=3
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n^{0.9}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. I and III only
2. I only
3. III only
4. II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** The absolute series is $\sum n^{-0.9}$, a $p$-series with $p=0.9$. Since $p\le1$ it diverges, so statement I is **false**.
**Step:** The alternating series test with $a_n=n^{-0.9}$: it is positive; it is decreasing since a larger $n$ makes $n^{0.9}$ larger; and $a_n\to0$ since $n^{0.9}$ grows without bound.
**Step:** So the series converges, and statement III is **true**. It converges while the absolute series diverges, so it is conditionally convergent: II is **true**.
**Step:** The true statements are II and III, so the answer is "II and III only". Remember that "convergent" in III is true for both absolute and conditional convergence; it is statement I and II that separate them.

---

:: id=classify-convergence-type-13 kp=classify-convergence-type d=4
? For $\displaystyle\sum_{n=2}^{\infty}\frac{(-1)^{n}\ln n}{n}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. III only
3. II only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Absolute convergence first. The absolute series is $\sum\dfrac{\ln n}{n}$. For $n\ge3$ we have $\ln n>1$, so $\dfrac{\ln n}{n}>\dfrac1n$.
**Step:** The smaller series $\sum\frac1n$ is the harmonic series, which diverges. By the direct comparison test the larger series $\sum\frac{\ln n}{n}$ diverges. Statement I is **false**.
**Step:** Now the alternating series test with $a_n=\dfrac{\ln n}{n}$. Limit: the logarithm grows far more slowly than $n$, so $\dfrac{\ln n}{n}\to0$. Decreasing: with $f(x)=\dfrac{\ln x}{x}$, $f'(x)=\dfrac{1-\ln x}{x^2}$, which is negative once $\ln x>1$, that is for $x>e\approx2.72$. So $a_n$ is decreasing for $n\ge3$.
**Step:** Positive, eventually decreasing and tending to $0$: the series converges. It converges but not absolutely, so it is conditionally convergent. II is **true**, III is **false**.
**Step:** The answer is "II only". The early terms ($n=2$) do not matter: convergence depends only on the tail.

---

:: id=classify-convergence-type-14 kp=classify-convergence-type d=4
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,n^{2}}{n^{3}+1}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. II and III only
2. I only
3. III only
4. II only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** For large $n$ the absolute term $\dfrac{n^2}{n^3+1}$ is close to $\dfrac1n$, so use limit comparison with the harmonic series: $$\lim_{n\to\infty}\frac{n^2/(n^3+1)}{1/n} = \lim_{n\to\infty}\frac{n^3}{n^3+1}.$$
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n^3$: $\dfrac{1}{1+\frac1{n^3}}\to1$. The limit is finite and positive and $\sum\frac1n$ diverges, so $\sum|a_n|$ diverges. Statement I is **false**.
**Step:** Alternating series test with $a_n=\dfrac{n^2}{n^3+1}$. Limit: divide the top and the bottom by $n^3$ to get $\dfrac{1/n}{1+1/n^3}\to\dfrac01=0$. Decreasing: $f(x)=\dfrac{x^2}{x^3+1}$ has $f'(x)=\dfrac{2x(x^3+1)-3x^4}{(x^3+1)^2}=\dfrac{x(2-x^3)}{(x^3+1)^2}$, negative when $x^3>2$, so for $n\ge2$.
**Step:** The series converges, but not absolutely: conditionally convergent. II is **true** and III is **false**.
**Step:** Only statement II is true, so the answer is "II only".

---

:: id=classify-convergence-type-15 kp=classify-convergence-type d=4
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,n^{2}}{2^{n}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. I only
3. III only
4. II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** The absolute series is $\sum\dfrac{n^2}{2^n}$, which has an exponential, so try the ratio test on it. The next term is $\dfrac{(n+1)^2}{2^{n+1}}$, so $$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{2^{n+1}}\cdot\frac{2^n}{n^2} = \frac12\left(\frac{n+1}{n}\right)^2.$$
**Step:** Take the limit. For $\dfrac{n+1}{n}$, putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$ to get $1+\dfrac1n\to1$. Squaring keeps it at $1$, so $L=\dfrac12\cdot1=\dfrac12$.
**Step:** Since $L=\tfrac12<1$, the absolute series converges by the ratio test. Statement I is **true**: the series is absolutely convergent.
**Step:** Therefore statement III is **true** (absolute convergence implies convergence) and statement II is **false**.
**Step:** The answer is "I and III only". Check: an exponential in the denominator beats $n^2$, so rapid decay of the terms is just what we expect.

---

:: id=classify-convergence-type-16 kp=classify-convergence-type d=4
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}\,2^{n}}{n^{2}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. I and II only
4. III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** The terms contain $2^n$, so try the ratio test, which uses absolute values anyway: $$\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^{n+1}}{(n+1)^2}\cdot\frac{n^2}{2^n} = 2\left(\frac{n}{n+1}\right)^2.$$
**Step:** Take the limit. For $\dfrac{n}{n+1}$, putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $\dfrac{1}{1+\frac1n}\to1$. So $L=2\cdot1^2=2$.
**Step:** Since $L=2>1$, the ratio test says the series $\sum a_n$ itself diverges. (When $L>1$ the terms eventually grow in size, so they cannot tend to $0$.) Statement III is **true**.
**Step:** A divergent series is neither absolutely nor conditionally convergent, so I and II are **false**.
**Step:** The answer is "III only". Note that the ratio test applies to the series with its signs because it uses absolute values of the terms, and a result of $L>1$ condemns $\sum a_n$ and not only $\sum|a_n|$.

---

:: id=classify-convergence-type-17 kp=classify-convergence-type d=5
? For $\displaystyle\sum_{n=1}^{\infty}(-1)^{n}\left(\sqrt{n+1}-\sqrt{n}\right)$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. III only
3. I and II only
4. II and III only
5. II only

**Correct:** 5

**Solution:**
**Step:** The terms are a difference of roots, which is awkward. Multiply and divide by the conjugate $\sqrt{n+1}+\sqrt n$: $$\sqrt{n+1}-\sqrt n = \frac{(n+1)-n}{\sqrt{n+1}+\sqrt n} = \frac{1}{\sqrt{n+1}+\sqrt n}.$$
**Step:** So the series is $\sum(-1)^n b_n$ with $b_n=\dfrac{1}{\sqrt{n+1}+\sqrt n}$. For absolute convergence, use limit comparison of $\sum b_n$ with $\sum n^{-1/2}$: $$\lim_{n\to\infty}\frac{\sqrt n}{\sqrt{n+1}+\sqrt n}.$$
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $\sqrt n$: $\dfrac{1}{\sqrt{1+\frac1n}+1}\to\dfrac{1}{1+1}=\dfrac12$. A finite positive limit, and $\sum n^{-1/2}$ diverges, so $\sum b_n$ diverges. Statement I is **false**.
**Step:** Alternating series test on $b_n$: it is positive; it is decreasing, because the denominator $\sqrt{n+1}+\sqrt n$ increases with $n$; and $b_n\to0$, because the denominator grows without bound. So the series converges.
**Step:** It converges but not absolutely: II is **true** and III is **false**. The answer is "II only".
**Step:** Check: the sum of the first $N$ terms of $\sum(\sqrt{n+1}-\sqrt n)$ telescopes to $\sqrt{N+1}-1$, which is unbounded, confirming that the absolute series diverges.

---

:: id=classify-convergence-type-18 kp=classify-convergence-type d=5
? For $\displaystyle\sum_{n=1}^{\infty}(-1)^{n}\left(\frac{n}{n+1}\right)^{n}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. I and II only
4. II and III only
5. III only

**Correct:** 5

**Solution:**
**Step:** The terms are $n$th powers, which suggests looking at their size. $|a_n|=\left(\dfrac{n}{n+1}\right)^n$. Divide the top and the bottom of the base by $n$: $\dfrac{n}{n+1}=\dfrac{1}{1+\frac1n}$, so $|a_n|=\dfrac{1}{\left(1+\frac1n\right)^{n}}$.
**Step:** The base of the denominator tends to $1$ while its exponent tends to $\infty$, so use the standard limit $\left(1+\frac1n\right)^n\to e$. Hence $|a_n|\to\dfrac1e\approx0.368$.
**Step:** The terms have size approaching $\tfrac1e$, not $0$, so $a_n$ does not tend to $0$ (it alternates near $-\tfrac1e$ and $+\tfrac1e$). By the $n$th-term test the series diverges. Statement III is **true**.
**Step:** A divergent series is neither absolutely nor conditionally convergent, so I and II are **false**.
**Step:** The answer is "III only". The trap is to say "the base $\frac n{n+1}$ is below $1$, so the terms shrink": a base creeping up to $1$ raised to a growing power can leave a non-zero limit.
**Step:** Check: if the terms did tend to $0$ we would need $\left(1+\frac1n\right)^n\to\infty$, but it settles at $e\approx2.718$, which is finite.
