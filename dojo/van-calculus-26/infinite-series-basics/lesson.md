---
extends: infinite-series-basics
---

# Lesson: alternative
:: id=van-isb-alt minutes=14 title="Stewart-style: telescoping sums and splitting a series"

## Two tools for "find the sum"
:: role=tutorial

When Stewart asks for the sum of a series that is **not** geometric, there are two standard moves.

**Telescoping.** Split each term with partial fractions into a difference, $f(n) - f(n+k)$. When you write out the partial sum $s_N$, almost everything cancels, and only a few terms at the start and at the end survive. Then take $\lim_{N\to\infty} s_N$.

- If the shift is $k$, then $k$ terms survive at the start and $k$ at the end.
- The series converges exactly when the end terms have a limit. That is why $\sum \ln\frac{n}{n+1}$ diverges: its end term $-\ln(N+1)$ keeps falling.

**Splitting.** If $\sum a_n$ and $\sum b_n$ both converge, then

$$\sum (a_n + b_n) = \sum a_n + \sum b_n, \qquad \sum c\,a_n = c\sum a_n$$

If one converges and the other diverges, the sum **diverges**. If both diverge, you cannot tell without more work.

---

## Example: a telescoping sum with a shift of 3
:: role=example kp=telescoping-series

**From Stewart §11.2 #45.** Determine whether the series is convergent or divergent by expressing $s_n$ as a telescoping sum. If it is convergent, find its sum.

$$\sum_{n=1}^{\infty} \frac{3}{n(n+3)}$$

**Partial fractions.** Write $\dfrac{3}{n(n+3)} = \dfrac{A}{n} + \dfrac{B}{n+3}$. Multiplying by $n(n+3)$ gives $3 = A(n+3) + Bn$. Put $n = 0$: $3 = 3A$, so $A = 1$. Put $n = -3$: $3 = -3B$, so $B = -1$. Hence

$$\frac{3}{n(n+3)} = \frac1n - \frac{1}{n+3}$$

**Write out the partial sum.** List the terms for $n = 1, 2, 3, \dots, N$:

$$s_N = \left(1 - \tfrac14\right) + \left(\tfrac12 - \tfrac15\right) + \left(\tfrac13 - \tfrac16\right) + \left(\tfrac14 - \tfrac17\right) + \cdots + \left(\tfrac1N - \tfrac{1}{N+3}\right)$$

Each negative piece $-\frac{1}{n+3}$ cancels a positive piece three terms later. The positive pieces $1, \frac12, \frac13$ have nothing earlier to cancel them, and the last three negative pieces have nothing later. So

$$s_N = 1 + \frac12 + \frac13 - \frac{1}{N+1} - \frac{1}{N+2} - \frac{1}{N+3}$$

**Take the limit.** Each end term is $1$ over something that grows without bound, so each tends to $0$. Therefore

$$\lim_{N\to\infty} s_N = 1 + \frac12 + \frac13 = \frac{6 + 3 + 2}{6} = \frac{11}{6}$$

The series **converges**, with sum $\frac{11}{6}$.

**Check.** A shift of $3$ leaves three survivors at the start. A common slip is to keep only the first term, $1$, as if the shift were $1$.

---

:: role=check kp=telescoping-series id=van-isb-alt-check-1
? Find the sum of the series $\displaystyle\sum_{n=1}^{\infty} \frac{2}{n(n+2)}$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Partial fractions give $\dfrac{2}{n(n+2)} = \dfrac1n - \dfrac{1}{n+2}$ (check: $\frac{(n+2) - n}{n(n+2)} = \frac{2}{n(n+2)}$). The shift is $2$, so two positive pieces survive at the start: $1$ and $\frac12$.
**Step:** So $s_N = 1 + \frac12 - \frac{1}{N+1} - \frac{1}{N+2}$, and the end terms tend to $0$. The sum is $1 + \frac12 = \frac32$.

---

:: role=check kp=telescoping-series id=van-isb-alt-check-2
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \ln\!\left(\frac{n+1}{n}\right)$$

1. Convergent, with sum $\ln 2$
2. Convergent, because the terms tend to $0$
3. Divergent, because $s_N = \ln(N+1)$ grows without bound
4. Convergent, with sum $0$
5. Divergent, because the terms tend to $\ln 2$

**Correct:** 3

**Solution:**
**Step:** Use the log rule $\ln\frac{a}{b} = \ln a - \ln b$: each term is $\ln(n+1) - \ln n$, which telescopes. Everything cancels except $s_N = \ln(N+1) - \ln 1 = \ln(N+1)$.
**Step:** As $N \to \infty$, $\ln(N+1) \to \infty$, so the series diverges (option 3), even though its terms tend to $0$. This is another series, like the harmonic series, whose terms shrink too slowly.

---

## Example: splitting into two series you know
:: role=example kp=series-algebra-rules

**From Stewart §11.2, Example 11.** Find the sum of the series.

$$\sum_{n=1}^{\infty} \left(\frac{3}{n(n+1)} + \frac{1}{2^n}\right)$$

**Split.** The term is a sum of two familiar kinds. If each part converges on its own, we may add the two sums:

$$\sum_{n=1}^{\infty} \frac{3}{n(n+1)} \qquad\text{and}\qquad \sum_{n=1}^{\infty} \frac{1}{2^n}$$

**First part: telescoping.** Pull out the constant: $3\sum \frac{1}{n(n+1)}$. Since $\frac{1}{n(n+1)} = \frac1n - \frac{1}{n+1}$, the partial sums are $1 - \frac{1}{N+1} \to 1$. So the first part converges to $3\cdot 1 = 3$.

**Second part: geometric.** The ratio is $r = \frac12$ and the first term is $\frac12$, so the sum is $\frac{1/2}{1 - 1/2} = 1$.

**Combine.** Both parts converge, so the sum rule applies:

$$\sum_{n=1}^{\infty} \left(\frac{3}{n(n+1)} + \frac{1}{2^n}\right) = 3 + 1 = 4$$

**Why both must converge.** If one part diverged, the rule would not apply. For example, $\sum \left(\frac{1}{2^n} + \frac1n\right)$ diverges, because a convergent series plus a divergent series is divergent.

---

:: role=check kp=series-algebra-rules id=van-isb-alt-check-3
? Find the sum of the series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{n(n+1)} - \left(\frac12\right)^n\right)$.

**Answer:** 0

**Solution:**
**Step:** Both pieces converge, so we may subtract their sums. The telescoping piece $\sum \left(\frac1n - \frac{1}{n+1}\right)$ has sum $1$, and the geometric piece $\sum \left(\frac12\right)^n$ has sum $\frac{1/2}{1/2} = 1$.
**Step:** So the series converges to $1 - 1 = 0$. A sum of $0$ does not mean every term is $0$: the first term is $\frac12 - \frac12 = 0$, the terms for $n = 2, 3, 4$ are negative (for example $\frac16 - \frac14$), and from $n = 5$ on they are positive ($\frac{1}{30} > \frac{1}{32}$), so the total balances out.

---

:: role=check kp=series-algebra-rules id=van-isb-alt-check-4
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \left(\frac{2}{3^n} + \frac{1}{n}\right)$$

1. Convergent, with sum $2$
2. Convergent, because both terms tend to $0$
3. Divergent, because it is a convergent series plus the divergent harmonic series
4. Convergent, with sum $1$
5. Divergent, because both pieces diverge

**Correct:** 3

**Solution:**
**Step:** Split: $\sum \frac{2}{3^n}$ is geometric with ratio $\frac13$, so it converges (to $1$). But $\sum \frac1n$ is the harmonic series, which diverges.
**Step:** A convergent series plus a divergent series diverges, so the series diverges (option 3). Option 4 adds only the convergent piece's sum and ignores the divergent piece.
