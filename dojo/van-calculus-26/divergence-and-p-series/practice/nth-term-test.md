:: id=van-ntt-01 kp=nth-term-test d=1
? **From Stewart §11.2 #15.** Let $a_n = \dfrac{2n}{3n+1}$.

Find $\displaystyle\lim_{n\to\infty} a_n$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Stewart asks this before asking whether $\sum a_n$ converges, because the limit of the terms is exactly what the nth-term test needs. Putting $n = \infty$ straight in gives $\frac{\infty}{\infty}$, which has no value, so we rewrite first.
**Step:** Divide the top and the bottom by $n$, the highest power of $n$ in the fraction:

$$\frac{2n}{3n+1} = \frac{2}{3 + \frac1n}$$
**Step:** The piece $\frac1n$ tends to $0$, because $1$ divided by an ever-larger number gets as small as we like. So the limit is $\dfrac{2}{3+0} = \dfrac23$.
**Step:** What this means for the series: the terms settle near $\frac23$, not $0$, so by the nth-term test $\sum \frac{2n}{3n+1}$ diverges, even though the *sequence* $a_n$ converges. Keep the two questions apart: a sequence converging to $\frac23$ is exactly what makes the series diverge.

---

:: id=van-ntt-02 kp=nth-term-test d=1
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{3n^2+1}{4n^2-n}$, find $\displaystyle\lim_{n\to\infty} a_n$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The term is a ratio of two quadratics. To find its limit we cannot put $n = \infty$ in directly, since that gives $\frac{\infty}{\infty}$, so we divide the top and the bottom by $n^2$, the highest power present.
**Step:** After dividing, the fraction reads

$$\frac{3n^2+1}{4n^2-n} = \frac{3 + \frac{1}{n^2}}{4 - \frac1n}$$
**Step:** Both $\frac{1}{n^2}$ and $\frac1n$ tend to $0$ as $n$ grows, so the limit is $\dfrac{3+0}{4-0} = \dfrac34$.
**Step:** A quick check: with the same degree on top and bottom, the limit is always the ratio of the leading coefficients, $\frac34$ here. Since $\frac34 \ne 0$, the nth-term test says this series diverges.

---

:: id=van-ntt-03 kp=nth-term-test d=2
? **From Stewart §11.2 #29.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{2+n}{1-2n}$$

1. Convergent, because the terms tend to $0$
2. Divergent, because the terms tend to $-\tfrac12$, not $0$
3. Divergent, because the terms tend to $\tfrac12$, not $0$
4. Convergent, because the terms tend to $-\tfrac12$
5. The nth-term test gives no answer, because the terms tend to $0$

**Correct:** 2

**Solution:**
**Step:** The terms are a ratio of two polynomials of the same degree (both linear). Such a ratio settles at a fixed number, not at $0$, so the nth-term test (Test for Divergence) is the right first move: if $\lim a_n \ne 0$, the series diverges.
**Step:** Find the limit. Putting $n = \infty$ gives $\frac{\infty}{-\infty}$, which is meaningless, so divide the top and the bottom by $n$:

$$\frac{2+n}{1-2n} = \frac{\frac2n + 1}{\frac1n - 2}$$
**Step:** The pieces $\frac2n$ and $\frac1n$ tend to $0$, because a fixed number over an ever-growing $n$ shrinks. So $\lim a_n = \dfrac{0+1}{0-2} = -\dfrac12$.
**Step:** The terms settle near $-\frac12$, not $0$. Adding infinitely many numbers close to $-\frac12$ sends the partial sums down without bound, so by the nth-term test the series **diverges** (option 2). Watch the sign: the bottom, $1-2n$, is negative, so the limit is $-\frac12$, not $\frac12$.

---

:: id=van-ntt-04 kp=nth-term-test d=2
? **From Stewart §11.2 #30.** Determine whether the series is convergent or divergent.

$$\sum_{k=1}^{\infty} \frac{k^2}{k^2-2k+5}$$

1. Convergent, because the terms tend to $0$
2. Convergent, because $k^2 - 2k + 5$ is never zero
3. Divergent, because the terms tend to $1$, not $0$
4. Divergent, because the terms tend to $\tfrac15$, not $0$
5. The nth-term test gives no answer, because the terms tend to $1$

**Correct:** 3

**Solution:**
**Step:** Top and bottom are both quadratics in $k$, so the terms should level off at a fixed value. That makes the nth-term test the natural first try.
**Step:** Putting $k = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $k^2$, the highest power:

$$\frac{k^2}{k^2-2k+5} = \frac{1}{1 - \frac2k + \frac{5}{k^2}}$$
**Step:** As $k$ grows, $\frac2k$ and $\frac{5}{k^2}$ both tend to $0$, so the terms tend to $\dfrac{1}{1 - 0 + 0} = 1$. Since $1 \ne 0$, the series **diverges** by the nth-term test (option 3). The $5$ in the bottom only matters for small $k$; it gives $\frac15$ only at $k = 0$, which is not even in the sum.

---

:: id=van-ntt-05 kp=nth-term-test d=2
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \cos\!\left(\frac1n\right)$$

1. Convergent, because $\frac1n \to 0$
2. Convergent, because $\cos$ is bounded by $1$
3. Divergent, because the terms tend to $1$, not $0$
4. Divergent, because the terms tend to $\infty$
5. The nth-term test gives no answer, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** Be careful about *what* tends to $0$. The angle $\frac1n$ tends to $0$, but the term is $\cos\left(\frac1n\right)$, and we need the limit of the term itself for the nth-term test.
**Step:** Since $\cos$ is continuous, we can move the limit inside: $\displaystyle\lim_{n\to\infty} \cos\left(\frac1n\right) = \cos\left(\lim_{n\to\infty} \frac1n\right) = \cos 0 = 1$.
**Step:** The terms settle near $1$, so the partial sums grow roughly like $1 + 1 + 1 + \cdots$ and pass every bound. By the nth-term test the series **diverges** (option 3). Option 1 is the trap: an angle shrinking to $0$ does not make its cosine shrink to $0$.

---

:: id=van-ntt-06 kp=nth-term-test d=2
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{2}{5+3e^{-n}}$, find $\displaystyle\lim_{n\to\infty} a_n$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The only part of the term that changes with $n$ is $e^{-n}$, so start there. Write it as $e^{-n} = \dfrac{1}{e^n}$: the bottom $e^n$ grows without bound, so $e^{-n}$ tends to $0$.
**Step:** Then the denominator $5 + 3e^{-n}$ tends to $5 + 3\cdot 0 = 5$, while the top stays at $2$. So

$$\lim_{n\to\infty} \frac{2}{5+3e^{-n}} = \frac{2}{5}$$
**Step:** Since the terms tend to $\frac25$, not $0$, the nth-term test tells us the series diverges. A negative exponent does not make the term small; here it makes one *piece* of the denominator vanish.

---

:: id=van-ntt-07 kp=nth-term-test d=3
? **From Stewart §11.2 #33.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{1}{4+e^{-n}}$$

1. Convergent, because $e^{-n} \to 0$
2. Convergent, because the terms are less than $\tfrac14$
3. Divergent, because the terms tend to $\tfrac14$, not $0$
4. Divergent, because the terms tend to $\tfrac15$, not $0$
5. The nth-term test gives no answer, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** Read the term carefully: the exponential sits in the *denominator*, added to $4$. As $n$ grows, $e^{-n} = \frac{1}{e^n}$ shrinks, so the denominator shrinks towards $4$, not towards $0$. That suggests the terms stay a fixed size, so try the nth-term test.
**Step:** Since $e^n \to \infty$, we get $e^{-n} = \dfrac{1}{e^n} \to 0$. Then the denominator tends to $4 + 0 = 4$.
**Step:** The top is the constant $1$, so

$$\lim_{n\to\infty} \frac{1}{4+e^{-n}} = \frac14$$
**Step:** The terms tend to $\frac14$, not $0$, so by the nth-term test the series **diverges** (option 3). Option 2 is a tempting wrong argument: being less than $\frac14$ says nothing, since adding infinitely many numbers near $\frac14$ still gives an unbounded total.
**Step:** Check with a value: at $n = 1$ the term is $\frac{1}{4 + 0.368} \approx 0.229$, and at $n = 5$ it is $\frac{1}{4.0067} \approx 0.2496$, already very close to $0.25$.

---

:: id=van-ntt-08 kp=nth-term-test d=3
? **From Stewart §11.2 #36.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{1}{1+\left(\frac23\right)^n}$$

1. Convergent, because it is a geometric series with ratio $\tfrac23$
2. Divergent, because the terms tend to $1$, not $0$
3. Divergent, because the terms tend to $\tfrac35$, not $0$
4. Convergent, because the terms tend to $0$
5. Convergent, because $\left(\tfrac23\right)^n \to 0$

**Correct:** 2

**Solution:**
**Step:** The power $\left(\frac23\right)^n$ looks like a geometric series, but it is not: it sits inside a denominator, added to $1$. So we cannot use the geometric series rule. Instead ask what size the terms are for large $n$, which is the nth-term test.
**Step:** The ratio $\frac23$ has size less than $1$, so its powers shrink: $\left(\frac23\right)^n \to 0$. (Each power is two thirds of the one before.)
**Step:** So the denominator tends to $1 + 0 = 1$, and the terms tend to $\dfrac{1}{1} = 1$.
**Step:** The terms tend to $1$, not $0$, so by the nth-term test the series **diverges** (option 2). Options 1 and 5 make the same mistake: they treat $\left(\frac23\right)^n$ as the term, when the term is $\frac{1}{1+(2/3)^n}$, which is close to $1$.

---

:: id=van-ntt-09 kp=nth-term-test d=3
? **From Stewart §11.2 #39.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \arctan n$$

1. Convergent, because $\arctan n$ is bounded
2. Convergent, because $\arctan n \to 0$
3. Divergent, because the terms tend to $\tfrac{\pi}{2}$, not $0$
4. Divergent, because the terms tend to $\infty$
5. The nth-term test gives no answer here

**Correct:** 3

**Solution:**
**Step:** The terms are values of $\arctan$, which never exceed $\frac{\pi}{2}$ but also do not shrink. When terms level off at a positive height, the nth-term test settles the question.
**Step:** Recall the graph of $y = \arctan x$: it rises and flattens out towards the horizontal asymptote $y = \frac{\pi}{2}$ as $x \to \infty$. So

$$\lim_{n\to\infty} \arctan n = \frac{\pi}{2}$$
**Step:** The terms tend to $\frac{\pi}{2} \approx 1.571$, not $0$, so by the nth-term test the series **diverges** (option 3).
**Step:** Two traps in the other options. Bounded terms (option 1) are not enough: adding $1.5$ over and over is bounded term by term but unbounded in total. And the terms do not go to $\infty$ (option 4): the reason is the right verdict but the wrong limit.

---

:: id=van-ntt-10 kp=nth-term-test d=3
? Apply the nth-term test to the series below. What does it tell us?

$$\sum_{n=1}^{\infty} \frac{2n+1}{n^2+4}$$

1. The series diverges, because the terms tend to $2$
2. The series converges, because the terms tend to $0$
3. The test gives no answer, because the terms tend to $0$
4. The series diverges, because the terms tend to $\infty$
5. The series converges, because the terms tend to $2$

**Correct:** 3

**Solution:**
**Step:** This time the bottom has a higher degree (2) than the top (1), so we expect the terms to shrink. Let us confirm with the limit and then read the test carefully.
**Step:** Divide the top and the bottom by $n^2$, the highest power:

$$\frac{2n+1}{n^2+4} = \frac{\frac2n + \frac{1}{n^2}}{1 + \frac{4}{n^2}}$$
**Step:** Every small piece tends to $0$, so the limit is $\dfrac{0 + 0}{1 + 0} = 0$.
**Step:** The nth-term test only proves divergence, when the limit is **not** $0$. With a limit of $0$ it gives **no answer** (option 3). Option 2 is the classic mistake: terms tending to $0$ do not guarantee convergence. (Here the series in fact diverges, by comparison with $\sum \frac{2}{n}$, but that needs a different test.)

---

:: id=van-ntt-11 kp=nth-term-test d=4
? **From Stewart Ch. 11 Review #16.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \ln\!\left(\frac{n}{3n+1}\right)$$

1. Convergent, because $\ln$ grows slowly
2. Divergent, because the terms tend to $\ln\tfrac13$, not $0$
3. Divergent, because the terms tend to $\tfrac13$, not $0$
4. Convergent, because the terms tend to $\ln\tfrac13$
5. The nth-term test gives no answer, because the terms tend to $0$

**Correct:** 2

**Solution:**
**Step:** Inside the logarithm is a ratio of two linear expressions, which settles at a fixed number. If that number is not $1$, the logarithm settles at a nonzero value, so the nth-term test is the cue.
**Step:** First the limit of the inside. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$:

$$\frac{n}{3n+1} = \frac{1}{3 + \frac1n} \longrightarrow \frac{1}{3+0} = \frac13$$

because $\frac1n \to 0$.
**Step:** The logarithm is continuous, so the limit passes through it:

$$\lim_{n\to\infty} \ln\!\left(\frac{n}{3n+1}\right) = \ln\frac13 = -\ln 3 \approx -1.099$$
**Step:** The terms settle near $-1.099$, not $0$, so by the nth-term test the series **diverges** (option 2): its partial sums fall without bound.
**Step:** Check the trap in option 3: $\frac13$ is the limit of the *inside*, not of the term. Forgetting the $\ln$ still gives "divergent" here, but with the wrong reason, and on a test that reason loses marks.

---

:: id=van-ntt-12 kp=nth-term-test d=4
? **From Stewart §11.2 #42.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{e^n}{n^2}$$

1. Convergent, by comparison with the p-series $\sum \frac{1}{n^2}$
2. Convergent, because the terms tend to $0$
3. Divergent, because the terms grow without bound
4. Divergent, because it is a geometric series with ratio $e$
5. The nth-term test gives no answer here

**Correct:** 3

**Solution:**
**Step:** The top is an exponential, $e^n$, and the bottom is a power, $n^2$. Exponentials eventually beat every power of $n$, so the terms should grow, not shrink. That is the cue for the nth-term test.
**Step:** To see it, compare consecutive terms. The ratio is

$$\frac{a_{n+1}}{a_n} = \frac{e^{n+1}}{(n+1)^2}\cdot\frac{n^2}{e^n} = e\left(\frac{n}{n+1}\right)^2$$

and $\frac{n}{n+1} = \frac{1}{1 + 1/n} \to 1$, so the ratio tends to $e \approx 2.72$. Each term ends up nearly $2.72$ times the one before, so the terms grow without bound.
**Step:** So $\displaystyle\lim_{n\to\infty} \frac{e^n}{n^2} = \infty \ne 0$, and by the nth-term test the series **diverges** (option 3).
**Step:** The traps: option 1 compares the wrong way round (the terms are much *bigger* than $\frac{1}{n^2}$, so that comparison proves nothing), and option 4 is wrong because $\frac{e^n}{n^2}$ is not a geometric term (the ratio of consecutive terms is not constant).

---

:: id=van-ntt-13 kp=nth-term-test d=4
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{3^n+1}{3^n+2^n}$, find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 1

**Solution:**
**Step:** This is the exponential version of "divide by the highest power". The fastest-growing piece, top or bottom, is $3^n$, so we divide every term on the top and the bottom by $3^n$.
**Step:** Dividing gives

$$\frac{3^n+1}{3^n+2^n} = \frac{1 + \frac{1}{3^n}}{1 + \left(\frac23\right)^n}$$
**Step:** Now each leftover piece has a limit we know. $\frac{1}{3^n} \to 0$ because its bottom grows without bound, and $\left(\frac23\right)^n \to 0$ because the base $\frac23$ has size less than $1$.
**Step:** So the limit is $\dfrac{1 + 0}{1 + 0} = 1$. The terms tend to $1$, not $0$, so the nth-term test says the series diverges. A check with $n = 6$: $\frac{730}{729 + 64} = \frac{730}{793} \approx 0.92$, already heading to $1$.

---

:: id=van-ntt-14 kp=nth-term-test d=4
? For the series $\displaystyle\sum_{n=1}^{\infty} \ln\!\left(\frac{5n^2-1}{n^2+n}\right)$, find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** \ln 5

**Solution:**
**Step:** The term is a logarithm of a ratio. Work from the inside out: first find the limit of the ratio, then pass that limit through the logarithm.
**Step:** The ratio has $n^2$ as its highest power. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$:

$$\frac{5n^2-1}{n^2+n} = \frac{5 - \frac{1}{n^2}}{1 + \frac1n}$$
**Step:** Both $\frac{1}{n^2}$ and $\frac1n$ tend to $0$, so the ratio tends to $\frac{5}{1} = 5$.
**Step:** Because $\ln$ is continuous, the terms tend to $\ln 5 \approx 1.609$. That is not $0$, so the series diverges by the nth-term test. Note that $\ln$ gives $0$ only when its input tends to $1$; an input tending to $5$ keeps the terms a fixed size.

---

:: id=van-ntt-15 kp=nth-term-test d=3
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n^2+1}}{n+3}$, find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 1

**Solution:**
**Step:** Under the square root the leading part is $n^2$, so $\sqrt{n^2+1}$ behaves like $n$. That makes the top and the bottom both "degree 1", and the highest power to divide by is $n$.
**Step:** On the top, move the $n$ inside the root as $n^2$: $\dfrac{\sqrt{n^2+1}}{n} = \sqrt{\dfrac{n^2+1}{n^2}} = \sqrt{1 + \dfrac{1}{n^2}}$. On the bottom, $\dfrac{n+3}{n} = 1 + \dfrac3n$.
**Step:** So the term equals

$$\frac{\sqrt{1 + \frac{1}{n^2}}}{1 + \frac3n} \longrightarrow \frac{\sqrt{1+0}}{1+0} = 1$$

since $\frac{1}{n^2}$ and $\frac3n$ both tend to $0$.
**Step:** The terms tend to $1$, not $0$, so the series diverges by the nth-term test. The trap is dividing the root by $n$ as if it were $\sqrt{n}$; dividing $\sqrt{\cdot}$ by $n$ means dividing the inside by $n^2$.

---

:: id=van-ntt-16 kp=nth-term-test d=5
? **From Stewart §11.7 #24.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} n\sin\!\left(\frac1n\right)$$

1. Convergent, because $\sin\left(\frac1n\right) \to 0$
2. Convergent, by comparison with $\sum \frac{1}{n^2}$
3. Divergent, because the terms tend to $1$, not $0$
4. Divergent, because the terms tend to $\infty$
5. The nth-term test gives no answer, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** The term is a product of something growing, $n$, and something shrinking, $\sin\left(\frac1n\right)$. Which one wins decides the limit, so find the limit of the terms first: that is the nth-term test.
**Step:** Rewrite to expose a limit we know. Put $x = \frac1n$; as $n \to \infty$, $x \to 0^+$, and $n = \frac1x$. Then

$$n\sin\!\left(\frac1n\right) = \frac{\sin x}{x}$$
**Step:** The standard limit $\displaystyle\lim_{x\to 0} \frac{\sin x}{x} = 1$ (from the derivative of $\sin$ at $0$, or from L'Hôpital: $\frac{\cos x}{1} \to 1$) gives $\displaystyle\lim_{n\to\infty} n\sin\left(\frac1n\right) = 1$.
**Step:** The terms tend to $1$, not $0$, so by the nth-term test the series **diverges** (option 3).
**Step:** Check with numbers: at $n = 10$ the term is $10\sin(0.1) \approx 0.998$, and at $n = 100$ it is $\approx 0.99998$. Option 1 is the trap: $\sin\left(\frac1n\right)$ does shrink, but multiplying by $n$ exactly cancels the shrinking.
