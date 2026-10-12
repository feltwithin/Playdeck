---
extends: comparison-tests
---

# Lesson: alternative
:: id=van-ct-alt minutes=15 title="Stewart-style: choosing your own comparison series"

## No one hands you the benchmark
:: role=tutorial

In the textbook the question is simply:

> Determine whether the series converges or diverges.

Nobody tells you which $b_n$ to compare with, or which way the inequality should go. Here is a routine for building that yourself.

**1. Find the benchmark by keeping only the dominant parts.** On the top and on the bottom, keep the fastest-growing piece and drop the rest:

- powers: in $n^3 + 8$ keep $n^3$; in $\sqrt{n^3 + 4n}$ keep $\sqrt{n^3} = n^{3/2}$;
- exponentials beat powers: in $3 + 10^n$ keep $10^n$;
- bounded pieces ($\sin n$, $\cos n$, $\arctan n$) stay between fixed numbers, so replace them by their largest or smallest value.

What is left is a p-series $\frac{1}{n^p}$ or a geometric series $r^n$, and you already know what each of those does. That tells you the **expected verdict**.

**2. Decide the direction you need.**

| Expected verdict | You must show | Benchmark must |
|---|---|---|
| converges | $a_n \le b_n$ (smaller than) | converge |
| diverges | $a_n \ge b_n$ (bigger than) | diverge |

The other two combinations prove **nothing**. Smaller than a divergent series, or bigger than a convergent one, can go either way.

**3. Prove the inequality, or switch tests.** Usually dropping pieces makes the inequality obvious: a bigger denominator makes a fraction smaller. If the inequality comes out the wrong way round, as happens with $\frac{1}{\sqrt{n^2+1}}$ against $\frac1n$, do not force it. Use the **limit comparison test** instead: compute $L = \lim \frac{a_n}{b_n}$. If $0 < L < \infty$, both series do the same thing.

---

## Example: a direct comparison that converges
:: role=example kp=direct-comparison-test

**From Stewart §11.4 #14.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{3n^4+1}}$$

**Find the benchmark.** Under the cube root the dominant piece is $3n^4$, so for large $n$ the term behaves like

$$\frac{1}{\sqrt[3]{3n^4}} = \frac{1}{\sqrt[3]{3}\; n^{4/3}}$$

That is a constant times a p-series with $p = \frac43 > 1$, which converges. So we **expect convergence**, and we need to show that $a_n$ is **smaller** than this benchmark.

**Prove the inequality.** Dropping the $+1$ makes the inside smaller: $3n^4 + 1 > 3n^4$. Cube roots keep the order, so $\sqrt[3]{3n^4+1} > \sqrt[3]{3n^4}$. A bigger denominator gives a smaller fraction:

$$\frac{1}{\sqrt[3]{3n^4+1}} < \frac{1}{\sqrt[3]{3}\; n^{4/3}} \quad \text{for every } n \ge 1$$

**Check the benchmark.** $\displaystyle\sum \frac{1}{\sqrt[3]{3}\,n^{4/3}} = \frac{1}{\sqrt[3]{3}} \sum \frac{1}{n^{4/3}}$. This is a constant multiple of a convergent p-series ($p = \frac43 > 1$), so it converges.

**Conclude.** All terms are positive, each one is smaller than the matching term of a convergent series, so by the comparison test $\sum \frac{1}{\sqrt[3]{3n^4+1}}$ **converges**.

**Why the direction matters.** Had we compared with $\frac1n$ instead, we would get "$a_n$ is smaller than the terms of a divergent series", which proves nothing. Always choose $p$ from the dominant parts, not from a guess.

---

:: role=check kp=direct-comparison-test id=van-ct-alt-check-1
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{\sqrt{n^3+2}}$$

1. Converges: $\frac{1}{\sqrt{n^3+2}} \le \frac{1}{n^{3/2}}$ and $\sum \frac{1}{n^{3/2}}$ converges
2. Diverges: $\frac{1}{\sqrt{n^3+2}} \le \frac{1}{\sqrt{n}}$ and $\sum \frac{1}{\sqrt n}$ diverges
3. Converges: $\frac{1}{\sqrt{n^3+2}} \ge \frac{1}{n^{2}}$ and $\sum \frac{1}{n^{2}}$ converges
4. Diverges: the terms do not tend to $0$
5. Converges: $\frac{1}{\sqrt{n^3+2}} \le \frac{1}{n}$ and the terms tend to $0$

**Correct:** 1

**Solution:**
**Step:** Keeping the dominant piece, $\sqrt{n^3+2}$ behaves like $\sqrt{n^3} = n^{3/2}$, so the benchmark is $\frac{1}{n^{3/2}}$, a p-series with $p = \frac32 > 1$. We expect convergence and need $a_n$ to be **smaller**.
**Step:** Since $n^3 + 2 > n^3$, the root and so the denominator is bigger, which makes the fraction smaller: $\frac{1}{\sqrt{n^3+2}} \le \frac{1}{n^{3/2}}$. Smaller than a convergent series, so the series converges (option 1). Options 2, 3 and 5 compare in a direction that proves nothing.

---

:: role=check kp=direct-comparison-test id=van-ct-alt-check-2
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{2+\cos n}{n}$$

1. Converges, because $\cos n$ is bounded
2. Converges: $\frac{2+\cos n}{n} \le \frac{3}{n}$
3. Diverges: $\frac{2+\cos n}{n} \ge \frac{1}{n}$ and $\sum \frac1n$ diverges
4. Diverges, because the terms do not tend to $0$
5. Converges, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** The top $2 + \cos n$ is bounded: $\cos n \ge -1$, so $2 + \cos n \ge 1$. Replacing the top by its smallest value gives the benchmark $\frac1n$, the harmonic series, which diverges, so we expect divergence and need $a_n$ **bigger** than $\frac1n$.
**Step:** Indeed $\frac{2+\cos n}{n} \ge \frac{1}{n}$ for every $n$, so the series is bigger than a divergent one and **diverges** (option 3). Option 2 is a true inequality, but "smaller than a divergent series" proves nothing.

---

## Example: when the inequality points the wrong way
:: role=example kp=limit-comparison-test

**From Stewart §11.4 #17.** Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{1}{\sqrt{n^2+1}}$$

**Find the benchmark.** Under the root the dominant piece is $n^2$, and $\sqrt{n^2} = n$, so the term behaves like $\frac1n$. The harmonic series diverges, so we **expect divergence**.

**Try a direct comparison and see it fail.** For divergence we would need $\frac{1}{\sqrt{n^2+1}} \ge \frac1n$. But $\sqrt{n^2+1} > n$, so the fraction is actually **smaller**: $\frac{1}{\sqrt{n^2+1}} < \frac1n$. Smaller than a divergent series proves nothing. The direct test is stuck, even though the two series are clearly "the same size".

**Use the limit comparison test.** With $b_n = \frac1n$, divide:

$$\frac{a_n}{b_n} = \frac{1}{\sqrt{n^2+1}} \cdot n = \frac{n}{\sqrt{n^2+1}}$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$. On the bottom, dividing a square root by $n$ means dividing the inside by $n^2$:

$$\frac{n}{\sqrt{n^2+1}} = \frac{1}{\sqrt{1 + \frac{1}{n^2}}}$$

The piece $\frac{1}{n^2}$ tends to $0$, so $L = \frac{1}{\sqrt{1+0}} = 1$.

**Conclude.** $L = 1$ is positive and finite, so both series share the same fate. $\sum \frac1n$ diverges, therefore $\sum \frac{1}{\sqrt{n^2+1}}$ **diverges** by the limit comparison test.

**Lesson.** The limit comparison test does not care about the direction of the inequality. When dropping a "$+1$" makes the direct comparison point the wrong way, switch to the limit.

---

:: role=check kp=limit-comparison-test id=van-ct-alt-check-3
? For $a_n = \dfrac{1}{\sqrt{4n^2+3}}$ and $b_n = \dfrac{1}{n}$, find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** $\dfrac{a_n}{b_n} = \dfrac{n}{\sqrt{4n^2+3}}$. Divide the top and the bottom by $n$, which under the root means dividing by $n^2$: $\dfrac{1}{\sqrt{4 + \frac{3}{n^2}}}$.
**Step:** Since $\frac{3}{n^2} \to 0$, $L = \dfrac{1}{\sqrt 4} = \dfrac12$. That is positive and finite, so $\sum a_n$ diverges like $\sum \frac1n$. A direct comparison would have failed here, since $a_n < \frac1n$.

---

:: role=check kp=limit-comparison-test id=van-ct-alt-check-4
? Determine whether the series converges or diverges.

$$\sum_{n=1}^{\infty} \frac{n+2}{\sqrt{n^5+1}}$$

1. Diverges: limit comparison with $\sum \frac1n$ gives $L = 1$
2. Converges: limit comparison with $\sum \frac{1}{n^{3/2}}$ gives $L = 1$
3. Converges: limit comparison with $\sum \frac{1}{n^{5/2}}$ gives $L = 1$
4. Diverges: the terms do not tend to $0$
5. Converges: limit comparison with $\sum \frac{1}{n^{3/2}}$ gives $L = 0$

**Correct:** 2

**Solution:**
**Step:** Dominant parts: the top behaves like $n$ and the bottom like $\sqrt{n^5} = n^{5/2}$, so $a_n$ behaves like $\frac{n}{n^{5/2}} = \frac{1}{n^{3/2}}$, a convergent p-series ($p = \frac32$).
**Step:** $\dfrac{a_n}{b_n} = \dfrac{(n+2)\,n^{3/2}}{\sqrt{n^5+1}}$. Divide the top and the bottom by $n^{5/2}$: $\dfrac{1 + \frac2n}{\sqrt{1 + \frac{1}{n^5}}} \to 1$. With $L = 1$ the series converges like $\sum \frac{1}{n^{3/2}}$ (option 2).
