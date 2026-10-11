:: id=rearrangement-and-statements-01 kp=rearrangement-and-statements d=1
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{4^{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is divergent.

III. The terms can be rearranged so that the new series converges to $S+3$.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Statement I. The absolute values are $|a_n|=\dfrac1{4^n}=\left(\dfrac14\right)^n$, a geometric series with common ratio $\tfrac14$. Since $\tfrac14<1$ it converges, so I is **true**, and the series is absolutely convergent.
**Step:** Statement II. Absolute convergence implies convergence, so $\sum a_n$ converges. II is **false**.
**Step:** Statement III. An absolutely convergent series can be rearranged freely, but every rearrangement keeps the same sum $S$. A new sum $S+3$ is therefore impossible, and III is **false**.
**Step:** Only I is true, so the answer is "I only".

---

:: id=rearrangement-and-statements-02 kp=rearrangement-and-statements d=1
? Let $a_n=\dfrac{(-1)^{n}}{\sqrt[3]{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $4$.

1. I only
2. I and III only
3. II and III only
4. I and II only
5. III only

**Correct:** 3

**Solution:**
**Step:** Statement I. $\sum|a_n|=\sum n^{-1/3}$ is a $p$-series with $p=\tfrac13\le1$, so it diverges. I is **false**.
**Step:** Statement II. By the alternating series test: $\dfrac1{\sqrt[3]n}$ is positive, decreasing, and tends to $0$ because $\sqrt[3]n$ grows without bound. So $\sum a_n$ converges, and II is **true**.
**Step:** Statement III. The series converges but not absolutely, so it is conditionally convergent. A conditionally convergent series can be rearranged to converge to any number, including $4$. III is **true**.
**Step:** The true statements are II and III, so the answer is "II and III only".

---

:: id=rearrangement-and-statements-03 kp=rearrangement-and-statements d=1
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{n^{3}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

III. The terms can be rearranged so that the new series converges to $2S$.

1. I only
2. II only
3. III only
4. I and III only
5. I and II only

**Correct:** 1

**Solution:**
**Step:** Look at the absolute series first. $\sum|a_n|=\sum\dfrac1{n^3}$ is a $p$-series with $p=3>1$, so it converges. This makes II (which claims divergence) **false**.
**Step:** The series is absolutely convergent, and absolute convergence implies convergence. So I is **true**.
**Step:** Statement III. Every rearrangement of an absolutely convergent series keeps the sum $S$. Here $S\neq0$ (the first term is $-1$ and the others are small and alternating), so $2S\neq S$, and no rearrangement reaches $2S$. III is **false**.
**Step:** Only I is true, so the answer is "I only".

---

:: id=rearrangement-and-statements-04 kp=rearrangement-and-statements d=2
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{(n+2)^{2}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms can be rearranged so that the new series converges to $S-1$.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Statement I. Compare $\sum\dfrac1{(n+2)^2}$ with the $p$-series $\sum\dfrac1{n^2}$ ($p=2>1$, convergent). Since $(n+2)^2>n^2$, each term is smaller, so by direct comparison $\sum|a_n|$ converges. I is **true**.
**Step:** Statement II. The series is absolutely convergent, and absolute convergence implies convergence. II is **true**.
**Step:** Statement III. Rearranging an absolutely convergent series never changes its sum, which stays $S$. A rearrangement summing to $S-1$ cannot exist. III is **false**.
**Step:** The true statements are I and II, so the answer is "I and II only".

---

:: id=rearrangement-and-statements-05 kp=rearrangement-and-statements d=2
? Let $a_n=\dfrac{2\,(-1)^{n}}{\sqrt{n+3}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $10$.

1. I and II only
2. I and III only
3. II and III only
4. I, II and III
5. II only

**Correct:** 4

**Solution:**
**Step:** Statement I. $\sum|a_n|=2\sum\dfrac1{\sqrt{n+3}}$. Limit comparison with $\sum n^{-1/2}$: $\sqrt{\dfrac{n}{n+3}}=\dfrac{1}{\sqrt{1+\frac3n}}\to1$ after dividing the top and the bottom inside the root by $n$. A finite positive limit, and $\sum n^{-1/2}$ diverges ($p=\tfrac12$), so $\sum|a_n|$ diverges. I is **true**.
**Step:** Statement II. Alternating series test: $\dfrac2{\sqrt{n+3}}$ is positive, decreasing (the root grows with $n$), and tends to $0$ (the root grows without bound). So $\sum a_n$ converges. II is **true**.
**Step:** Statement III. The series converges but not absolutely, so it is conditionally convergent, and it can be rearranged to converge to any chosen number, such as $10$. III is **true**.
**Step:** All three are true, so the answer is "I, II and III".

---

:: id=rearrangement-and-statements-06 kp=rearrangement-and-statements d=2
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n+1}}{n^{7/4}}$. Which statements are true?

I. Every rearrangement of the terms converges to $S$.

II. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

III. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

1. I only
2. II only
3. I and III only
4. II and III only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** First classify. $\sum|a_n|=\sum n^{-7/4}$ is a $p$-series with $p=\tfrac74>1$, so it converges. The series is absolutely convergent. This makes II **false**.
**Step:** Statement III. Absolute convergence implies convergence, so III is **true**.
**Step:** Statement I. Absolutely convergent series can be rearranged freely: every rearrangement converges to the same sum $S$. I is **true**.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=rearrangement-and-statements-07 kp=rearrangement-and-statements d=2
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{2n+1}$. Which statements are true?

I. Some rearrangement of the terms diverges.

II. Every rearrangement of the terms converges to $S$.

III. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

1. I only
2. III only
3. II and III only
4. I and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** Classify the series. The absolute series $\sum\dfrac1{2n+1}$ diverges: limit comparison with $\sum\frac1n$ gives $\dfrac{n}{2n+1}=\dfrac1{2+\frac1n}\to\dfrac12$ (dividing the top and the bottom by $n$), a finite positive value, and $\sum\frac1n$ diverges.
**Step:** Statement III. By the alternating series test, $\dfrac1{2n+1}$ is positive, decreasing and tends to $0$, so $\sum a_n$ converges. III is **true**. Because the absolute series diverges, the series is conditionally convergent.
**Step:** Statement I. A conditionally convergent series has rearrangements that diverge. I is **true**.
**Step:** Statement II. This is the property of *absolutely* convergent series only. A conditionally convergent series can be rearranged to change its sum, so II is **false**.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=rearrangement-and-statements-08 kp=rearrangement-and-statements d=3
? Let $a_n=\dfrac{(-1)^{n+1}}{\sqrt{n+7}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $-6$.

III. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

1. I and III only
2. II only
3. II and III only
4. I and II only
5. III only

**Correct:** 3

**Solution:**
**Step:** Statement I. $\sum|a_n|=\sum\dfrac1{\sqrt{n+7}}$. Limit comparison with $\sum n^{-1/2}$ gives $\sqrt{\dfrac n{n+7}}=\dfrac{1}{\sqrt{1+\frac7n}}\to1$ (divide the top and the bottom inside the root by $n$). Since $\sum n^{-1/2}$ diverges ($p=\tfrac12$), so does $\sum|a_n|$. I is **false**.
**Step:** Statement III. Alternating series test: $\dfrac1{\sqrt{n+7}}$ is positive, decreasing and tends to $0$, so $\sum a_n$ converges. III is **true**.
**Step:** So the series is conditionally convergent. Statement II: a conditionally convergent series can be rearranged to reach any number, including $-6$. II is **true**.
**Step:** The true statements are II and III, so the answer is "II and III only".
**Step:** Check: the sum of the original order is a small number near $0$, yet a rearrangement can reach $-6$. That surprise is exactly what conditional convergence allows.

---

:: id=rearrangement-and-statements-09 kp=rearrangement-and-statements d=3
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}\,n}{n^{3}+4}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. The terms can be rearranged so that the new series converges to $S+1$.

III. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

1. I only
2. III only
3. II and III only
4. I and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** Statement I. For large $n$ the absolute term $\dfrac{n}{n^3+4}$ is close to $\dfrac1{n^2}$. Limit comparison with $\sum\dfrac1{n^2}$: $$\lim_{n\to\infty}\frac{n/(n^3+4)}{1/n^2}=\lim_{n\to\infty}\frac{n^3}{n^3+4}.$$
**Step:** Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n^3$: $\dfrac1{1+\frac4{n^3}}\to1$. Finite and positive, and $\sum\frac1{n^2}$ converges ($p=2>1$), so $\sum|a_n|$ converges. I is **true**: the series is absolutely convergent.
**Step:** Statement III. Absolute convergence implies convergence, so III is **true**.
**Step:** Statement II. For an absolutely convergent series, every rearrangement still sums to $S$, never $S+1$. II is **false**.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=rearrangement-and-statements-10 kp=rearrangement-and-statements d=3
? Let $a_n=\dfrac{(-1)^{n}\sqrt{n}}{n+4}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $100$.

III. Every rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ converges to the same sum.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Statement I. Limit comparison of $\sum\dfrac{\sqrt n}{n+4}$ with $\sum n^{-1/2}$ gives $\dfrac{n}{n+4}=\dfrac1{1+\frac4n}\to1$ (divide the top and the bottom by $n$). Finite and positive, and $\sum n^{-1/2}$ diverges, so $\sum|a_n|$ diverges. I is **false**.
**Step:** Does the series converge at all? Alternating series test with $b_n=\dfrac{\sqrt n}{n+4}$: $b_n\to0$ (divide the top and the bottom by $n$: $\dfrac{1/\sqrt n}{1+4/n}\to0$), and $b_n$ is decreasing for $n>4$ since $b'(x)=\dfrac{4-x}{2\sqrt x\,(x+4)^2}<0$ for $x>4$. So $\sum a_n$ converges, conditionally.
**Step:** Statement II. A conditionally convergent series can be rearranged to converge to any number, including $100$. II is **true**.
**Step:** Statement III. The same-sum property holds only for absolutely convergent series. Here rearrangements can change the sum, so III is **false**.
**Step:** Only statement II is true, so the answer is "II only".

---

:: id=rearrangement-and-statements-11 kp=rearrangement-and-statements d=3
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}\,2^{n}}{n!}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. Every rearrangement of the terms converges to $S$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I and II only

**Correct:** 4

**Solution:**
**Step:** Test absolute convergence with the ratio test, since the term has $2^n$ and $n!$: $$\frac{|a_{n+1}|}{|a_n|}=\frac{2^{n+1}}{(n+1)!}\cdot\frac{n!}{2^n}=\frac{2}{n+1}.$$
**Step:** The top is the fixed number $2$ and the bottom grows without bound, so $\frac2{n+1}\to0$. Hence $L=0<1$, and $\sum|a_n|$ converges. Statement I is **false**, and the series is absolutely convergent.
**Step:** Statement II. Absolute convergence implies convergence. II is **true**.
**Step:** Statement III. For an absolutely convergent series, every rearrangement keeps the same sum $S$. III is **true**.
**Step:** The true statements are II and III, so the answer is "II and III only".

---

:: id=rearrangement-and-statements-12 kp=rearrangement-and-statements d=3
? Let $a_n=\dfrac{(-1)^{n}}{3\sqrt{n}}$. Which statements are true?

I. Some rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ diverges.

II. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

III. Some rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ converges to $0$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** Classify. $\sum|a_n|=\dfrac13\sum n^{-1/2}$, a constant multiple of a $p$-series with $p=\tfrac12\le1$, so it diverges. Statement II is **false**.
**Step:** The series itself converges by the alternating series test: $\dfrac1{3\sqrt n}$ is positive, decreasing, and tends to $0$. So it is conditionally convergent.
**Step:** Statement I. A conditionally convergent series has rearrangements that diverge. I is **true**.
**Step:** Statement III. It can also be rearranged to converge to any number, and $0$ is a number. III is **true**.
**Step:** The true statements are I and III, so the answer is "I and III only".

---

:: id=rearrangement-and-statements-13 kp=rearrangement-and-statements d=4
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}\ln n}{n^{3}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. Some rearrangement of the terms diverges.

III. The terms can be rearranged so that the new series converges to $S-4$.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Statement I. For every $n\ge1$ we have $\ln n<n$, so $\dfrac{\ln n}{n^3}<\dfrac{n}{n^3}=\dfrac1{n^2}$. The larger series $\sum\frac1{n^2}$ is a $p$-series with $p=2>1$, so it converges. By direct comparison $\sum|a_n|$ converges. I is **true**, and the series is absolutely convergent.
**Step:** Statement II. Rearrangements of an absolutely convergent series all converge to the same sum $S$; none diverges. II is **false**.
**Step:** Statement III. The sum cannot change under rearrangement, so $S-4$ is out of reach. III is **false**.
**Step:** Only I is true, so the answer is "I only".
**Step:** Check: the comparison inequality $\ln n<n$ is crude but enough, because the extra $\frac1{n^3}$ turns the comparison series into $\sum\frac1{n^2}$, which converges.

---

:: id=rearrangement-and-statements-14 kp=rearrangement-and-statements d=4
? Let $a_n=(-1)^{n}\left(\sqrt{n+1}-\sqrt{n}\right)$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

III. Every rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ converges to the same sum.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Multiply and divide by the conjugate: $\sqrt{n+1}-\sqrt n=\dfrac{(n+1)-n}{\sqrt{n+1}+\sqrt n}=\dfrac1{\sqrt{n+1}+\sqrt n}$. So $|a_n|=\dfrac1{\sqrt{n+1}+\sqrt n}$.
**Step:** Statement II. Limit comparison of $\sum|a_n|$ with $\sum n^{-1/2}$: $\dfrac{\sqrt n}{\sqrt{n+1}+\sqrt n}$. Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $\sqrt n$ to get $\dfrac{1}{\sqrt{1+\frac1n}+1}\to\dfrac12$. Finite and positive, and $\sum n^{-1/2}$ diverges, so $\sum|a_n|$ diverges. II is **false**.
**Step:** Statement I. Alternating series test with $b_n=\dfrac1{\sqrt{n+1}+\sqrt n}$: positive; decreasing since the denominator increases with $n$; and tending to $0$ since the denominator grows without bound. So $\sum a_n$ converges, and I is **true**. The series is conditionally convergent.
**Step:** Statement III. Same-sum behaviour belongs to absolutely convergent series only. For a conditionally convergent series rearrangements can change the sum, so III is **false**.
**Step:** Only statement I is true, so the answer is "I only".

---

:: id=rearrangement-and-statements-15 kp=rearrangement-and-statements d=4
? Let $a_n=\dfrac{(-1)^{n}\,n^{2}}{2^{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

II. Every rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ converges to the same sum.

III. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Test absolute convergence with the ratio test: $$\frac{|a_{n+1}|}{|a_n|}=\frac{(n+1)^2}{2^{n+1}}\cdot\frac{2^n}{n^2}=\frac12\left(\frac{n+1}{n}\right)^2.$$
**Step:** Take the limit. For $\dfrac{n+1}{n}$, putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $1+\dfrac1n\to1$. Squared, still $1$. So $L=\dfrac12\cdot1=\dfrac12<1$ and $\sum|a_n|$ converges. Statement III is **false**.
**Step:** The series is absolutely convergent, so it converges: I is **true**.
**Step:** Absolutely convergent series keep their sum under every rearrangement: II is **true**.
**Step:** The true statements are I and II, so the answer is "I and II only".

---

:: id=rearrangement-and-statements-16 kp=rearrangement-and-statements d=4
? Let $a_n=\dfrac{(-1)^{n}\ln n}{n}$ for $n\ge2$. Which statements are true?

I. $\displaystyle\sum_{n=2}^{\infty}|a_n|$ is divergent.

II. $\displaystyle\sum_{n=2}^{\infty}a_n$ is convergent.

III. Some rearrangement of the terms of $\displaystyle\sum_{n=2}^{\infty}a_n$ diverges.

1. I and II only
2. I and III only
3. II and III only
4. I, II and III
5. II only

**Correct:** 4

**Solution:**
**Step:** Statement I. For $n\ge3$, $\ln n>1$, so $\dfrac{\ln n}{n}>\dfrac1n$. Since the harmonic series $\sum\frac1n$ diverges, direct comparison shows $\sum|a_n|$ diverges. I is **true**.
**Step:** Statement II. Alternating series test with $b_n=\dfrac{\ln n}{n}$: it is positive; $b_n\to0$ since the logarithm grows far more slowly than $n$; and it is decreasing for $n\ge3$, because $f(x)=\dfrac{\ln x}{x}$ has $f'(x)=\dfrac{1-\ln x}{x^2}<0$ once $x>e$. So $\sum a_n$ converges. II is **true**.
**Step:** Statement III. The series converges but not absolutely, so it is conditionally convergent, and such a series has rearrangements that diverge. III is **true**.
**Step:** All three statements are true, so the answer is "I, II and III".

---

:: id=rearrangement-and-statements-17 kp=rearrangement-and-statements d=5
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=(-1)^{n}\left(\sqrt{n^{2}+1}-n\right)$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

II. Some rearrangement of the terms converges to a number different from $S$.

III. $\displaystyle\sum_{n=1}^{\infty}a_n$ is absolutely convergent.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Rewrite the terms with the conjugate: $\sqrt{n^2+1}-n=\dfrac{(n^2+1)-n^2}{\sqrt{n^2+1}+n}=\dfrac1{\sqrt{n^2+1}+n}$. So $|a_n|=\dfrac1{\sqrt{n^2+1}+n}$.
**Step:** For absolute convergence, use limit comparison with the harmonic series: $\dfrac{1/(\sqrt{n^2+1}+n)}{1/n}=\dfrac{n}{\sqrt{n^2+1}+n}$. Putting $n=\infty$ gives $\dfrac\infty\infty$, so divide the top and the bottom by $n$: $\dfrac{1}{\sqrt{1+\frac1{n^2}}+1}\to\dfrac{1}{1+1}=\dfrac12$.
**Step:** The limit is finite and positive and $\sum\frac1n$ diverges, so $\sum|a_n|$ diverges. Statement I is **true**, and statement III is **false**.
**Step:** Does $\sum a_n$ converge? The sequence $|a_n|=\dfrac1{\sqrt{n^2+1}+n}$ is positive, decreasing (the denominator increases) and tends to $0$ (the denominator grows without bound). So the alternating series test applies and the series converges, conditionally.
**Step:** Statement II. A conditionally convergent series can be rearranged to converge to any number, and in particular to one different from $S$. II is **true**.
**Step:** The true statements are I and II, so the answer is "I and II only".

---

:: id=rearrangement-and-statements-18 kp=rearrangement-and-statements d=5
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=(-1)^{n}\dfrac{n!}{n^{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is divergent.

III. The terms can be rearranged so that the new series converges to $S+2$.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The terms have a factorial and an $n$th power, so test absolute convergence with the ratio test: $$\frac{|a_{n+1}|}{|a_n|}=\frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}.$$
**Step:** Use $(n+1)!=(n+1)\,n!$ and $(n+1)^{n+1}=(n+1)\cdot(n+1)^n$. The factor $n+1$ cancels, leaving $\dfrac{n^n}{(n+1)^n}=\left(\dfrac{n}{n+1}\right)^n$. Divide the top and the bottom of the base by $n$: $\dfrac{1}{\left(1+\frac1n\right)^n}$.
**Step:** The standard limit $\left(1+\frac1n\right)^n\to e$ gives $L=\dfrac1e\approx0.368<1$. So $\sum|a_n|$ converges, and statement I is **true**: the series is absolutely convergent.
**Step:** Statement II. Absolute convergence implies convergence, so $\sum a_n$ does not diverge. II is **false**.
**Step:** Statement III. An absolutely convergent series keeps the sum $S$ under every rearrangement, so $S+2$ cannot be reached. III is **false**.
**Step:** Only I is true, so the answer is "I only". Notice that the base of the power tends to $1$, yet the ratio test still decides: the exponent $n$ turns it into $\frac1e$.
