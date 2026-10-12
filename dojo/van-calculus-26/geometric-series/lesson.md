---
extends: geometric-series
---

# Lesson: alternative
:: id=van-gs-alt minutes=14 title="Stewart-style: is it geometric, and if so, what is the sum?"

## Rewrite first, then decide
:: role=tutorial

Stewart's geometric questions read:

> Determine whether the series is convergent or divergent. If it is convergent, find its sum.

The series is rarely handed to you in the form $\sum a r^{n-1}$. Usually the exponents are tangled: $2^{2n-1}$, $3^{n+1}$, $(-2)^n$ in a denominator. So the routine has three steps.

**1. Rewrite each term as (constant) $\times$ (something)$^n$.** Use the exponent rules:

$$x^{n+1} = x\cdot x^n, \qquad x^{n-1} = \frac{x^n}{x}, \qquad x^{2n} = (x^2)^n, \qquad \frac{x^n}{y^n} = \left(\frac{x}{y}\right)^n$$

**2. Read off the first term and the common ratio.** The first term $a$ is the term at the **starting index** (put $n = 1$ if the sum starts at $1$, $n = 0$ if it starts at $0$). The common ratio $r$ is the base that is raised to the $n$.

**3. Decide and, if possible, sum.**

- If $|r| < 1$, the series converges, and its sum is $\dfrac{a}{1-r}$.
- If $|r| \ge 1$, the series diverges (its terms do not even tend to $0$).

When the term is a **sum** of two geometric pieces, split it. If both pieces converge, add their sums. If one converges and the other diverges, the whole series diverges.

---

## Example: untangling the exponents
:: role=example kp=geometric-series-convergence

**From Stewart §11.2 #26.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{6\cdot 2^{2n-1}}{3^n}$$

**Rewrite.** The power $2^{2n-1}$ hides the ratio. Split off the $-1$, then group the $2n$ as a power of $4$:

$$2^{2n-1} = \frac{2^{2n}}{2} = \frac{4^n}{2}$$

So the term is

$$\frac{6\cdot 4^n}{2\cdot 3^n} = 3\left(\frac43\right)^n$$

**Read off the ratio.** The base raised to the $n$ is $\frac43$, so $r = \frac43$.

**Decide.** $|r| = \frac43 \ge 1$, so the series **diverges**. You can see why: each term is $\frac43$ times the previous one, so the terms grow ($4$, $\frac{16}{3}$, $\frac{64}{9}, \dots$) instead of shrinking to $0$.

**Check the trap.** If you read the ratio as $\frac23$ (from the $2$ and the $3$ that are visible), you would wrongly find a sum. The exponent $2n$ means the true base is $2^2 = 4$.

---

:: role=check kp=geometric-series-convergence id=van-gs-alt-check-1
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{2^{3n}}{7^{n+1}}$$

1. Convergent, with sum $\frac{8}{7}$
2. Convergent, with sum $\frac{2}{5}$
3. Divergent, because the common ratio is $\frac87$
4. Convergent, with sum $\frac{8}{49}$
5. Divergent, because the terms tend to $\frac17$

**Correct:** 3

**Solution:**
**Step:** Rewrite: $2^{3n} = (2^3)^n = 8^n$ and $7^{n+1} = 7\cdot 7^n$. So the term is $\frac17\left(\frac87\right)^n$, and the common ratio is $r = \frac87$.
**Step:** Since $|r| = \frac87 \ge 1$, the terms grow and the series diverges (option 3). Reading the ratio as $\frac27$ would miss that $2^{3n}$ is a power of $8$.

---

:: role=check kp=geometric-series-convergence id=van-gs-alt-check-2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{4\cdot 3^{2n-1}}{10^n}$ converges. Find its sum.

**Answer:** 12

**Solution:**
**Step:** Rewrite: $3^{2n-1} = \frac{9^n}{3}$, so the term is $\frac43\left(\frac{9}{10}\right)^n$. The ratio is $r = \frac{9}{10}$, and the first term (at $n = 1$) is $a = \frac43\cdot\frac{9}{10} = \frac{6}{5}$.
**Step:** Since $|r| < 1$, the sum is $\dfrac{a}{1-r} = \dfrac{6/5}{1/10} = 12$. A check: the terms start at $1.2$ and shrink by only $10\%$ each time, so a total around $10$ times the first term is reasonable.

---

## Example: a sum of two geometric series
:: role=example kp=infinite-geometric-sum

**From Stewart §11.2 #32.** Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \left[(-0.2)^n + (0.6)^{n-1}\right]$$

**Split.** The term is a sum of two geometric pieces, so look at each series separately:

$$\sum_{n=1}^{\infty} (-0.2)^n \quad\text{and}\quad \sum_{n=1}^{\infty} (0.6)^{n-1}$$

**First piece.** The ratio is $r = -0.2$, and $|r| < 1$, so it converges. Its first term (at $n = 1$) is $a = -0.2$. The sum is

$$\frac{-0.2}{1-(-0.2)} = \frac{-0.2}{1.2} = -\frac16$$

**Second piece.** The ratio is $r = 0.6$, so it converges. Its first term is $(0.6)^0 = 1$. The sum is

$$\frac{1}{1 - 0.6} = \frac{1}{0.4} = \frac52$$

**Combine.** Two convergent series can be added term by term, and the sum of the sums is the sum. So the series **converges**, and

$$\sum_{n=1}^{\infty} \left[(-0.2)^n + (0.6)^{n-1}\right] = -\frac16 + \frac52 = -\frac16 + \frac{15}{6} = \frac{14}{6} = \frac73$$

**Watch the first terms.** The two pieces have different exponents, $n$ and $n-1$, so their first terms differ: $-0.2$ for one, $1$ for the other. Always put in the starting index separately for each piece.

---

:: role=check kp=infinite-geometric-sum id=van-gs-alt-check-3
? Find the sum of the convergent series $\displaystyle\sum_{n=1}^{\infty} \left[\left(\frac12\right)^n + \left(-\frac13\right)^n\right]$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Split into two geometric series. The first has $a = \frac12$, $r = \frac12$, so its sum is $\frac{1/2}{1/2} = 1$. The second has $a = -\frac13$, $r = -\frac13$, so its sum is $\frac{-1/3}{4/3} = -\frac14$.
**Step:** Both converge, so the total is $1 - \frac14 = \frac34$. Note the second piece's sum is negative because its first term is negative, even though the terms alternate in sign.

---

:: role=check kp=infinite-geometric-sum id=van-gs-alt-check-4
? Determine whether the series is convergent or divergent. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{5^n - 3^n}{4^n}$$

1. Convergent, with sum $1$
2. Convergent, with sum $-1$
3. Divergent, because $\sum \left(\frac54\right)^n$ diverges while $\sum \left(\frac34\right)^n$ converges
4. Divergent, because both pieces diverge
5. Convergent, because $\frac{5-3}{4} = \frac12 < 1$

**Correct:** 3

**Solution:**
**Step:** Split: $\frac{5^n - 3^n}{4^n} = \left(\frac54\right)^n - \left(\frac34\right)^n$. The first piece has ratio $\frac54 \ge 1$, so it diverges; the second has ratio $\frac34$ and converges.
**Step:** A divergent series minus a convergent one is divergent: if the difference converged, adding back the convergent piece would make $\sum\left(\frac54\right)^n$ converge too, which is false. So the series diverges (option 3). Option 5 is the trap of combining bases that cannot be combined.
