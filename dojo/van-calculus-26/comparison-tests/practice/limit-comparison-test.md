:: id=van-lct-01 kp=limit-comparison-test d=2
? **From Stewart §11.4 #6.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n-1}{n^3+1}$$

1. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
2. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
3. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 1$
4. Diverges, because the top and bottom are both polynomials
5. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 0$

**Correct:** 2

**Solution:**
**Step:** Keep the dominant parts: the top behaves like $n$ and the bottom like $n^3$, so the term behaves like $\frac{n}{n^3} = \frac{1}{n^2}$. Take $b_n = \frac{1}{n^2}$, a p-series with $p = 2 > 1$, which converges. The limit comparison test is the clean choice because the $-1$ on top makes a direct inequality awkward.
**Step:** Divide $a_n$ by $b_n$, which means multiplying by $n^2$:

$$\frac{a_n}{b_n} = \frac{(n-1)\,n^2}{n^3+1} = \frac{n^3 - n^2}{n^3+1}$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$: $\dfrac{1 - \frac1n}{1 + \frac{1}{n^3}}$.
**Step:** The pieces $\frac1n$ and $\frac{1}{n^3}$ tend to $0$, so $L = \frac{1-0}{1+0} = 1$. Since $0 < L < \infty$, the two series share a fate, and $\sum \frac{1}{n^2}$ converges, so the series **converges** (option 2). (Option 3's benchmark would give $L = \infty$, not $1$.)

---

:: id=van-lct-02 kp=limit-comparison-test d=2
? **From Stewart Ch. 11 Review #12.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n^2+1}{n^3+1}$$

1. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
2. Converges, because the bottom has the higher degree
3. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
4. Diverges, because the terms tend to $1$
5. Converges: $\frac{n^2+1}{n^3+1} \le \frac{1}{n}$

**Correct:** 3

**Solution:**
**Step:** Dominant parts: $\frac{n^2}{n^3} = \frac1n$. So take $b_n = \frac1n$, the harmonic series, which diverges. We expect divergence. A direct comparison is awkward here because the $+1$ on top and the $+1$ on the bottom push in opposite directions, so use the limit.
**Step:** Divide by $b_n$, that is, multiply by $n$:

$$\frac{a_n}{b_n} = \frac{n(n^2+1)}{n^3+1} = \frac{n^3+n}{n^3+1}$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$: $\dfrac{1 + \frac{1}{n^2}}{1 + \frac{1}{n^3}}$.
**Step:** Both small pieces tend to $0$, so $L = 1$, which is positive and finite. The series therefore behaves like $\sum \frac1n$ and **diverges** by the limit comparison test (option 3). Option 2 is the trap: a degree gap of exactly $1$ still diverges, like the harmonic series.

---

:: id=van-lct-03 kp=limit-comparison-test d=1
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{4n+3}{2n^3+1}$, compare with $b_n = \dfrac{1}{n^2}$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$.

**Answer:** 2

**Solution:**
**Step:** The limit comparison test starts from the ratio $\frac{a_n}{b_n}$. Dividing by $\frac{1}{n^2}$ is the same as multiplying by $n^2$:

$$\frac{a_n}{b_n} = \frac{(4n+3)\,n^2}{2n^3+1} = \frac{4n^3+3n^2}{2n^3+1}$$
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$: $\dfrac{4 + \frac3n}{2 + \frac{1}{n^3}}$. The pieces $\frac3n$ and $\frac{1}{n^3}$ tend to $0$, so $L = \frac42 = 2$.
**Step:** $L = 2$ is positive and finite, so $\sum a_n$ does what $\sum \frac{1}{n^2}$ does: it converges. Note that $L = 2$ does not mean the sums are in ratio $2$; it only says the terms are eventually about twice as big.

---

:: id=van-lct-04 kp=limit-comparison-test d=1
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{n}{5n^2-3}$, compare with $b_n = \dfrac1n$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Dividing by $b_n = \frac1n$ is the same as multiplying by $n$, so

$$\frac{a_n}{b_n} = \frac{n\cdot n}{5n^2-3} = \frac{n^2}{5n^2-3}$$
**Step:** Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$: $\dfrac{1}{5 - \frac{3}{n^2}}$. Since $\frac{3}{n^2} \to 0$, $L = \frac15$.
**Step:** $L = \frac15$ is positive and finite, so the series behaves like the harmonic series and diverges. A direct comparison would have been awkward: the $-3$ makes $a_n$ slightly *bigger* than $\frac{1}{5n}$, which happens to work, but the limit version needs no inequality at all.

---

:: id=van-lct-05 kp=limit-comparison-test d=2
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{\sqrt n}{4n+1}$$

1. Converges: limit comparison with $\sum \frac{1}{n^{3/2}}$ gives $L = \frac14$
2. Diverges: limit comparison with $\sum \frac{1}{\sqrt n}$ gives $L = \frac14$
3. Converges, because the terms tend to $0$
4. Diverges: limit comparison with $\sum \frac{1}{\sqrt n}$ gives $L = 4$
5. Converges: limit comparison with $\sum \frac1n$ gives $L = 0$

**Correct:** 2

**Solution:**
**Step:** Dominant parts: $\frac{\sqrt n}{4n} = \frac{1}{4\sqrt n}$. So the benchmark is $b_n = \frac{1}{\sqrt n} = \frac{1}{n^{1/2}}$, a p-series with $p = \frac12 \le 1$, which diverges.
**Step:** Divide by $b_n$, that is, multiply by $\sqrt n$: $\dfrac{a_n}{b_n} = \dfrac{\sqrt n\cdot\sqrt n}{4n+1} = \dfrac{n}{4n+1}$. Divide the top and the bottom by $n$ to get $\dfrac{1}{4 + \frac1n}$, which tends to $\frac14$ since $\frac1n \to 0$.
**Step:** $L = \frac14$ is positive and finite, so the series **diverges** like $\sum \frac{1}{\sqrt n}$ (option 2). Option 4 has the ratio upside down ($\frac{b_n}{a_n}$). Option 5 is wrong twice. Against $\frac1n$ the ratio is $\frac{n\sqrt n}{4n+1} \to \infty$, not $0$. And $L = 0$ against a *divergent* benchmark would prove nothing anyway.

---

:: id=van-lct-06 kp=limit-comparison-test d=2
? **From Stewart §11.4 #19.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n+1}{n^3+n}$$

1. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
2. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
3. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 1$
4. Diverges, because the top grows without bound
5. Converges, because the terms tend to $0$

**Correct:** 1

**Solution:**
**Step:** Dominant parts: the top is like $n$, the bottom like $n^3$, so the term is like $\frac{1}{n^2}$. Take $b_n = \frac{1}{n^2}$, a convergent p-series ($p = 2$).
**Step:** Multiply by $n^2$ to divide by $b_n$:

$$\frac{a_n}{b_n} = \frac{(n+1)\,n^2}{n^3+n} = \frac{n^3+n^2}{n^3+n}$$

Divide the top and the bottom by $n^3$: $\dfrac{1 + \frac1n}{1 + \frac{1}{n^2}} \to \dfrac{1+0}{1+0} = 1$.
**Step:** $L = 1$ is positive and finite, so the series **converges** like $\sum \frac{1}{n^2}$ (option 1). Option 3 would give $L = \infty$ (multiply by $n^3$ and the top wins), and $L = \infty$ with a convergent benchmark tells us nothing.

---

:: id=van-lct-07 kp=limit-comparison-test d=3
? **From Stewart §11.4 #18.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{2}{\sqrt n + 2}$$

1. Converges: $\frac{2}{\sqrt n + 2} \le \frac{2}{\sqrt n}$
2. Diverges: limit comparison with $\sum \frac{1}{\sqrt n}$ gives $L = 2$
3. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 2$
4. Diverges, because the terms tend to $1$
5. Converges, because the terms tend to $0$

**Correct:** 2

**Solution:**
**Step:** In the bottom, $\sqrt n$ dominates the $+2$, so the term behaves like $\frac{2}{\sqrt n}$. The benchmark is $b_n = \frac{1}{\sqrt n}$, a p-series with $p = \frac12$, which diverges. We expect divergence.
**Step:** Why not a direct comparison? The $+2$ makes the denominator *bigger*, so $\frac{2}{\sqrt n + 2} < \frac{2}{\sqrt n}$. Smaller than a divergent series proves nothing (that is option 1's mistake, with the wrong verdict as well). The limit comparison test avoids the problem.
**Step:** Compute the ratio, multiplying by $\sqrt n$:

$$\frac{a_n}{b_n} = \frac{2\sqrt n}{\sqrt n + 2}$$

Divide the top and the bottom by $\sqrt n$: $\dfrac{2}{1 + \frac{2}{\sqrt n}}$. Since $\frac{2}{\sqrt n} \to 0$, $L = 2$.
**Step:** $L = 2$ is positive and finite, so the series **diverges** like $\sum \frac{1}{\sqrt n}$ (option 2).

---

:: id=van-lct-08 kp=limit-comparison-test d=3
? **From Stewart §11.4 #21.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{\sqrt{1+n}}{2+n}$$

1. Diverges: limit comparison with $\sum \frac{1}{\sqrt n}$ gives $L = 1$
2. Converges: limit comparison with $\sum \frac{1}{n^{3/2}}$ gives $L = 1$
3. Converges, because the bottom grows faster than the top
4. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
5. Diverges, because the terms tend to $1$

**Correct:** 1

**Solution:**
**Step:** Dominant parts: the top behaves like $\sqrt n = n^{1/2}$ and the bottom like $n$. So the term is like $\frac{n^{1/2}}{n} = \frac{1}{n^{1/2}}$, a divergent p-series ($p = \frac12$). Take $b_n = \frac{1}{\sqrt n}$.
**Step:** Divide by $b_n$, i.e. multiply by $\sqrt n$, and put both roots together:

$$\frac{a_n}{b_n} = \frac{\sqrt n\sqrt{1+n}}{2+n} = \frac{\sqrt{n^2+n}}{n+2}$$
**Step:** Divide the top and the bottom by $n$. Under the root that means dividing by $n^2$:

$$\frac{\sqrt{1 + \frac1n}}{1 + \frac2n} \longrightarrow \frac{\sqrt{1+0}}{1+0} = 1$$
**Step:** $L = 1$, so the series **diverges** like $\sum \frac{1}{\sqrt n}$ (option 1). Option 4's benchmark would give $L = \infty$, and $L = \infty$ with a divergent benchmark does prove divergence, but the $L = 1$ in option 4 is wrong. Option 3 is a common slip: the bottom winning only means the terms shrink, not that they shrink fast enough.

---

:: id=van-lct-09 kp=limit-comparison-test d=3
? **From Stewart §11.4 #22.** Determine whether the series converges or diverges.

$$\sum_{n=3}^{\infty} \frac{n+2}{(n+1)^3}$$

1. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
2. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
3. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 1$
4. Diverges, because the sum starts at $n = 3$
5. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 2$

**Correct:** 2

**Solution:**
**Step:** The bottom $(n+1)^3$ expands to a cubic with leading term $n^3$, and the top is like $n$. So the term behaves like $\frac{n}{n^3} = \frac{1}{n^2}$, and we take $b_n = \frac{1}{n^2}$, which converges ($p = 2$). The starting index $n = 3$ does not affect convergence.
**Step:** Divide by $b_n$:

$$\frac{a_n}{b_n} = \frac{n^2(n+2)}{(n+1)^3}$$
**Step:** Rather than expand, divide each factor by $n$. The top $n^2(n+2)$ divided by $n^3$ is $1\cdot\left(1 + \frac2n\right)$, and the bottom $(n+1)^3$ divided by $n^3$ is $\left(1 + \frac1n\right)^3$. So the ratio is $\dfrac{1 + \frac2n}{\left(1 + \frac1n\right)^3} \to \dfrac{1}{1} = 1$.
**Step:** $L = 1$ is positive and finite, so the series **converges** like $\sum \frac{1}{n^2}$ (option 2).

---

:: id=van-lct-10 kp=limit-comparison-test d=3
? **From Stewart §11.4 #23.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{5+2n}{(1+n^2)^2}$$

1. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 2$
2. Diverges: limit comparison with $\sum \frac1n$ gives $L = 2$
3. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 2$
4. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 5$
5. Diverges, because the top grows without bound

**Correct:** 1

**Solution:**
**Step:** Dominant parts: the top behaves like $2n$; the bottom $(1+n^2)^2$ behaves like $(n^2)^2 = n^4$. So the term is like $\frac{2n}{n^4} = \frac{2}{n^3}$. Take $b_n = \frac{1}{n^3}$, a convergent p-series.
**Step:** Divide by $b_n$, i.e. multiply by $n^3$:

$$\frac{a_n}{b_n} = \frac{n^3(5+2n)}{(1+n^2)^2}$$
**Step:** Divide the top and the bottom by $n^4$. On top, $\frac{n^3(5+2n)}{n^4} = \frac{5}{n} + 2$. On the bottom, $\frac{(1+n^2)^2}{n^4} = \left(\frac{1+n^2}{n^2}\right)^2 = \left(\frac{1}{n^2} + 1\right)^2$. So the ratio tends to $\dfrac{0 + 2}{(0+1)^2} = 2$.
**Step:** $L = 2$ is positive and finite, so the series **converges** like $\sum \frac{1}{n^3}$ (option 1). Option 4 kept the $5$ instead of the leading coefficient $2$: for large $n$, the $2n$ is what matters, not the constant.

---

:: id=van-lct-11 kp=limit-comparison-test d=3
? **From Stewart §11.4 #26.** Determine whether the series converges or diverges.

$$\sum_{n=2}^{\infty} \frac{1}{n\sqrt{n^2-1}}$$

1. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
2. Converges: $\frac{1}{n\sqrt{n^2-1}} \le \frac{1}{n^2}$ for all $n \ge 2$
3. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
4. Diverges, because the term is undefined at $n = 1$
5. Converges: limit comparison with $\sum \frac{1}{n^{3/2}}$ gives $L = 1$

**Correct:** 3

**Solution:**
**Step:** The root $\sqrt{n^2 - 1}$ behaves like $\sqrt{n^2} = n$, so the bottom behaves like $n\cdot n = n^2$, and the benchmark is $b_n = \frac{1}{n^2}$ (convergent, $p = 2$). The sum starts at $n = 2$ because the root is $0$ at $n = 1$; that has no effect on convergence.
**Step:** Why not a direct comparison? The $-1$ makes $\sqrt{n^2-1} < n$, so the term is slightly *bigger* than $\frac{1}{n^2}$, the wrong direction for proving convergence. (Option 2's inequality is false.) The limit comparison test does not need a direction.
**Step:** Multiply by $n^2$:

$$\frac{a_n}{b_n} = \frac{n^2}{n\sqrt{n^2-1}} = \frac{n}{\sqrt{n^2-1}} = \frac{1}{\sqrt{1 - \frac{1}{n^2}}}$$

where the last step divides the top and the bottom by $n$ (that is, the inside of the root by $n^2$).
**Step:** Since $\frac{1}{n^2} \to 0$, $L = \frac{1}{\sqrt 1} = 1$. So the series **converges** like $\sum \frac{1}{n^2}$ (option 3).

---

:: id=van-lct-12 kp=limit-comparison-test d=3
? **From Stewart §11.7 #16.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{\sqrt{n^4+1}}{n^3+n}$$

1. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
2. Converges, because the bottom has the higher degree
3. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
4. Diverges, because the terms tend to $1$
5. Converges: limit comparison with $\sum \frac{1}{n^3}$ gives $L = 1$

**Correct:** 3

**Solution:**
**Step:** Dominant parts: $\sqrt{n^4+1}$ behaves like $\sqrt{n^4} = n^2$, and the bottom behaves like $n^3$. So the term behaves like $\frac{n^2}{n^3} = \frac1n$: take $b_n = \frac1n$, which diverges.
**Step:** Multiply by $n$:

$$\frac{a_n}{b_n} = \frac{n\sqrt{n^4+1}}{n^3+n}$$
**Step:** Divide the top and the bottom by $n^3$. On top, $\frac{n\sqrt{n^4+1}}{n^3} = \frac{\sqrt{n^4+1}}{n^2} = \sqrt{1 + \frac{1}{n^4}}$ (dividing a root by $n^2$ divides its inside by $n^4$). On the bottom, $1 + \frac{1}{n^2}$. Both small pieces tend to $0$, so $L = 1$.
**Step:** $L = 1$ is positive and finite, so the series **diverges** like the harmonic series (option 3). The trap is reading $\sqrt{n^4}$ as $n^4$, which would make the term look like $\frac{1}{n^{-1}}$ and the series look hopeless for the wrong reason.

---

:: id=van-lct-13 kp=limit-comparison-test d=4
? **From Stewart §11.4 #11.** Determine whether the series converges or diverges.

$$\sum_{k=1}^{\infty} \frac{\sqrt[3]{k}}{\sqrt{k^3+4k+3}}$$

1. Diverges: limit comparison with $\sum \frac{1}{\sqrt k}$ gives $L = 1$
2. Converges: limit comparison with $\sum \frac{1}{k^{7/6}}$ gives $L = 1$
3. Diverges: limit comparison with $\sum \frac{1}{k^{5/6}}$ gives $L = 1$
4. Converges: limit comparison with $\sum \frac{1}{k^{3/2}}$ gives $L = 1$
5. Diverges, because $\sqrt[3]{k}$ grows without bound

**Correct:** 2

**Solution:**
**Step:** Work out the power of $k$ in each part. The top is $\sqrt[3]{k} = k^{1/3}$. Under the square root the dominant piece is $k^3$, so the bottom behaves like $\sqrt{k^3} = k^{3/2}$.
**Step:** Subtract exponents: $\dfrac{k^{1/3}}{k^{3/2}} = k^{1/3 - 3/2} = k^{2/6 - 9/6} = k^{-7/6}$. So the benchmark is $b_k = \frac{1}{k^{7/6}}$, a p-series with $p = \frac76 > 1$, which converges.
**Step:** Divide by $b_k$, i.e. multiply by $k^{7/6}$. Since $k^{1/3}\cdot k^{7/6} = k^{3/2}$,

$$\frac{a_k}{b_k} = \frac{k^{3/2}}{\sqrt{k^3+4k+3}} = \frac{1}{\sqrt{1 + \frac{4}{k^2} + \frac{3}{k^3}}}$$

where the last step divides the inside of the root by $k^3$.
**Step:** Both small pieces tend to $0$, so $L = 1$. The series therefore **converges** like $\sum \frac{1}{k^{7/6}}$ (option 2).
**Step:** Option 4 forgot the top: $\frac{1}{k^{3/2}}$ ignores the $k^{1/3}$ in the numerator. Option 3 added the exponents instead of subtracting. Since $p = \frac76$ is only a little above $1$, getting the arithmetic right decides the verdict.

---

:: id=van-lct-14 kp=limit-comparison-test d=4
? **From Stewart §11.4 #12.** For the series below, compare with $b_k = \dfrac{1}{k^2}$. Find $L = \displaystyle\lim_{k\to\infty} \frac{a_k}{b_k}$.

$$\sum_{k=1}^{\infty} \frac{(2k-1)(k^2-1)}{(k+1)(k^2+4)^2}$$

**Answer:** 2

**Solution:**
**Step:** First count degrees to check the benchmark is right. The top $(2k-1)(k^2-1)$ has degree $1 + 2 = 3$ and leading coefficient $2$. The bottom $(k+1)(k^2+4)^2$ has degree $1 + 4 = 5$ and leading coefficient $1$. So the term behaves like $\frac{2k^3}{k^5} = \frac{2}{k^2}$, and $b_k = \frac{1}{k^2}$ is the natural benchmark.
**Step:** Multiply by $k^2$ to divide by $b_k$:

$$\frac{a_k}{b_k} = \frac{k^2(2k-1)(k^2-1)}{(k+1)(k^2+4)^2}$$

Top and bottom now both have degree $5$.
**Step:** Divide every factor by its own power of $k$, so that each factor has a limit we know: $\frac{2k-1}{k} = 2 - \frac1k$, $\frac{k^2-1}{k^2} = 1 - \frac{1}{k^2}$, $\frac{k+1}{k} = 1 + \frac1k$ and $\frac{(k^2+4)^2}{k^4} = \left(1 + \frac{4}{k^2}\right)^2$. The $k^2$ in front is used up by the extra power on the bottom.
**Step:** Every small piece tends to $0$, so $L = \dfrac{2\cdot 1}{1 \cdot 1^2} = 2$. Since $L$ is positive and finite and $\sum \frac{1}{k^2}$ converges, the series converges. (You can also cancel $\frac{k^2-1}{k+1} = k - 1$ first; the limit is the same.)

---

:: id=van-lct-15 kp=limit-comparison-test d=4
? **From Stewart §11.4 #25.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{e^n+1}{ne^n+1}$$

1. Converges, because $e^n$ dominates
2. Converges: limit comparison with $\sum \left(\frac1e\right)^n$ gives $L = 1$
3. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
4. Diverges, because the terms tend to $1$
5. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$

**Correct:** 3

**Solution:**
**Step:** The dominant piece on top is $e^n$ and on the bottom $ne^n$. Their ratio is $\frac{e^n}{ne^n} = \frac1n$: the exponentials cancel and leave the harmonic series. So take $b_n = \frac1n$ and expect divergence.
**Step:** Multiply by $n$:

$$\frac{a_n}{b_n} = \frac{n(e^n+1)}{ne^n+1} = \frac{ne^n + n}{ne^n + 1}$$
**Step:** Divide the top and the bottom by $ne^n$, the fastest-growing piece: $\dfrac{1 + \frac{1}{e^n}}{1 + \frac{1}{ne^n}}$. Both $\frac{1}{e^n}$ and $\frac{1}{ne^n}$ tend to $0$ because their bottoms grow without bound. So $L = 1$.
**Step:** $L = 1$ is positive and finite, so the series **diverges** like $\sum \frac1n$ (option 3). Options 1 and 2 are the trap: seeing exponentials suggests a geometric series, but the $e^n$ on top cancels the $e^n$ on the bottom.

---

:: id=van-lct-16 kp=limit-comparison-test d=4
? **From Stewart §11.4 #31.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \sin\!\left(\frac1n\right)$$

1. Converges, because $\sin\left(\frac1n\right) \to 0$
2. Converges, because $|\sin x| \le 1$
3. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
4. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
5. Diverges, because the terms tend to $1$

**Correct:** 3

**Solution:**
**Step:** For small angles, $\sin x \approx x$. Here the angle $\frac1n$ is small for large $n$, so $\sin\left(\frac1n\right) \approx \frac1n$. That suggests the benchmark $b_n = \frac1n$ and a verdict of divergence. The terms are positive, since $0 < \frac1n \le 1 < \pi$.
**Step:** Compute the ratio and substitute $x = \frac1n$, so that $x \to 0^+$ as $n \to \infty$:

$$\frac{a_n}{b_n} = \frac{\sin\left(\frac1n\right)}{\frac1n} = \frac{\sin x}{x}$$
**Step:** The standard limit $\displaystyle\lim_{x\to 0} \frac{\sin x}{x} = 1$ gives $L = 1$.
**Step:** $L = 1$ is positive and finite, so the series **diverges** like the harmonic series (option 3). Option 1 is the trap: the terms do tend to $0$, but only as fast as $\frac1n$, which is too slow.

---

:: id=van-lct-17 kp=limit-comparison-test d=4
? **From Stewart §11.7 #23.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \tan\!\left(\frac1n\right)$$

1. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
2. Converges, because $\tan\left(\frac1n\right) \to 0$
3. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
4. Diverges, because $\tan$ has vertical asymptotes
5. Diverges, because the terms tend to $1$

**Correct:** 1

**Solution:**
**Step:** Like $\sin$, for a small angle $\tan x \approx x$. The angle $\frac1n$ lies in $\left(0, 1\right]$, inside $\left(0, \frac{\pi}{2}\right)$, so every term is positive and finite. The benchmark is $b_n = \frac1n$.
**Step:** Put $x = \frac1n$, which tends to $0^+$:

$$\frac{a_n}{b_n} = \frac{\tan x}{x} = \frac{\sin x}{x}\cdot\frac{1}{\cos x}$$
**Step:** As $x \to 0$, $\frac{\sin x}{x} \to 1$ and $\cos x \to 1$, so $L = 1 \cdot \frac11 = 1$.
**Step:** $L = 1$ is positive and finite, so the series **diverges** like $\sum \frac1n$ (option 1). Option 4 sounds technical but is irrelevant: the angles $\frac1n$ never come near the asymptote at $\frac{\pi}{2}$.

---

:: id=van-lct-18 kp=limit-comparison-test d=5
? **From Stewart §11.4 #32.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{n^{1+1/n}}$$

1. Converges, because it is a p-series with $p = 1 + \frac1n > 1$
2. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
3. Converges: limit comparison with $\sum \frac{1}{n^2}$ gives $L = 1$
4. Diverges, because the terms tend to $1$
5. Converges: $\frac{1}{n^{1+1/n}} \le \frac{1}{n}$

**Correct:** 2

**Solution:**
**Step:** The tempting answer is option 1, and it is wrong. A p-series needs a **fixed** exponent $p$. Here the exponent $1 + \frac1n$ changes with $n$ and slides down to $1$, so the series is not a p-series. Since the exponent approaches $1$, compare with the harmonic series $b_n = \frac1n$.
**Step:** Split the power: $n^{1+1/n} = n\cdot n^{1/n}$. Then

$$\frac{a_n}{b_n} = \frac{1}{n\cdot n^{1/n}}\cdot n = \frac{1}{n^{1/n}}$$
**Step:** Find $\lim n^{1/n}$ by writing it as an exponential: $n^{1/n} = e^{\ln n / n}$. The exponent $\frac{\ln n}{n} \to 0$, because $n$ grows much faster than $\ln n$ (L'Hôpital: $\frac{1/n}{1} \to 0$). So $n^{1/n} \to e^0 = 1$.
**Step:** Hence $L = \frac11 = 1$, positive and finite, and the series **diverges** like $\sum \frac1n$ (option 2).
**Step:** Option 5 is a true inequality used in the useless direction. A size check: at $n = 1000$, $n^{1/n} \approx 1.007$, so the term is almost exactly $\frac{1}{n}$, which confirms the verdict.

---

:: id=van-lct-19 kp=limit-comparison-test d=5
? **From Stewart §11.7 #38.** For the series $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt[n]{2} - 1\right)$, compare with $b_n = \dfrac1n$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$.

**Answer:** \ln 2

**Solution:**
**Step:** First see why $\frac1n$ is the right benchmark. Write $\sqrt[n]{2} = 2^{1/n}$. As $n$ grows, $2^{1/n} \to 2^0 = 1$, so the terms shrink to $0$. For a small exponent $x$, $2^x - 1 \approx x\ln 2$ (the tangent line of $2^x$ at $0$), so the term is roughly $\frac{\ln 2}{n}$.
**Step:** Form the ratio and substitute $x = \frac1n$, which tends to $0^+$:

$$\frac{a_n}{b_n} = \frac{2^{1/n} - 1}{\frac1n} = \frac{2^x - 1}{x}$$
**Step:** This limit is the derivative of $2^x$ at $x = 0$, from its definition $\displaystyle\lim_{x\to 0}\frac{2^x - 2^0}{x - 0}$. Since $\frac{d}{dx}2^x = 2^x\ln 2$, the value at $0$ is $\ln 2$. (L'Hôpital gives the same: $\frac{2^x\ln 2}{1} \to \ln 2$.)
**Step:** So $L = \ln 2 \approx 0.693$, which is positive and finite.
**Step:** Interpret: the series behaves like $\sum \frac1n$, so it diverges. The limit $\ln 2$ also confirms the size estimate from the first step: the terms are about $0.69$ times the harmonic terms.
