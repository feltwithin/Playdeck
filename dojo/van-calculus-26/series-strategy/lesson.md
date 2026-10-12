---
topic: series-strategy
title: Strategy for Testing Series
order: 31
kps:
  - key: series-test-strategy
    title: Choosing and applying the right convergence test for a given series
    prerequisites: [absolute-and-conditional-convergence/classify-convergence-type, ratio-and-root-tests/root-test, alternating-series/alternating-series-identify]
---

# Lesson: full
:: id=van-strategy-lesson minutes=20 title="Strategy for testing series"

## Classify the series by its form
:: role=tutorial

By now you have a whole toolbox: the nth-term test, geometric and p-series, the direct and limit comparison tests, the alternating series test, and the ratio and root tests. On a test, and in Stewart §11.7 and the Chapter 11 Review, the series arrive **mixed**, and the hard part is choosing.

Do not try the tests one after another in a fixed order until one works. Instead, look at the **form** of the term $a_n$ and let it tell you the test (Stewart's strategy, §11.7):

1. **Do the terms obviously not shrink?** A ratio of same-degree polynomials, $\arctan n$, $\cos\frac1n$, $e^{1/n}$, $\frac{5^k}{3^k + 4^k}$: compute $\lim a_n$. If it is not $0$, the **nth-term test** says the series diverges.
2. **Is it a p-series $\sum\frac{1}{n^p}$ or a geometric series $\sum ar^n$** (possibly after rewriting exponents)? Use their rules directly.
3. **Is $a_n$ a rational or algebraic function of $n$** (only powers and roots of $n$)? Compare with a p-series: keep the dominant powers to find $p$, then use the **direct** or **limit comparison** test. Never use the ratio test here: it always gives $L = 1$.
4. **Does it alternate**, $(-1)^n b_n$? If $b_n \to 0$ and $b_n$ decreases, the **alternating series test** gives convergence. (Check $\sum |a_n|$ too if absolute convergence is asked.)
5. **Factorials, products, or exponentials $c^n$ mixed with powers?** The **ratio test**.
6. **The whole term is an $n$th power, $(b_n)^n$?** The **root test**.
7. **Irregular signs** ($\sin n$, $\cos 3n$)? Test $\sum |a_n|$ by comparison, using $|\sin| \le 1$.

Many series can be done in two ways. Any valid route earns the marks, but the fastest one is usually the one the form points to.

---

## Example: three series, three tests
:: role=example kp=series-test-strategy

**From Stewart §11.7, Examples 1, 2 and 5.** Test each series for convergence or divergence.

$$\text{(a)}\ \sum_{n=1}^{\infty} \frac{n-1}{2n+1} \qquad \text{(b)}\ \sum_{n=1}^{\infty} \frac{\sqrt{n^3+1}}{3n^3+4n^2+2} \qquad \text{(c)}\ \sum_{k=1}^{\infty} \frac{2^k}{k!}$$

**(a) Read the form.** A ratio of two linear expressions: same degree, so the terms will not shrink. Try the nth-term test. Divide the top and the bottom by $n$:

$$\frac{n-1}{2n+1} = \frac{1 - \frac1n}{2 + \frac1n} \longrightarrow \frac12$$

The limit is $\frac12 \ne 0$, so (a) **diverges** by the nth-term test.

**(b) Read the form.** Only powers and roots of $n$: an algebraic function, so compare with a p-series. Keep the dominant parts: the top behaves like $\sqrt{n^3} = n^{3/2}$, the bottom like $3n^3$. So $a_n$ behaves like $\frac{n^{3/2}}{3n^3} = \frac{1}{3n^{3/2}}$, and the benchmark is $b_n = \frac{1}{n^{3/2}}$ (convergent, $p = \frac32$). Limit comparison:

$$\frac{a_n}{b_n} = \frac{n^{3/2}\sqrt{n^3+1}}{3n^3+4n^2+2} = \frac{\sqrt{1 + \frac{1}{n^3}}}{3 + \frac4n + \frac{2}{n^3}} \longrightarrow \frac13$$

after dividing the top and the bottom by $n^3$. $L = \frac13$ is positive and finite, so (b) **converges**.

**(c) Read the form.** A factorial: use the ratio test.

$$\frac{a_{k+1}}{a_k} = \frac{2^{k+1}}{(k+1)!}\cdot\frac{k!}{2^k} = \frac{2}{k+1} \longrightarrow 0$$

$L = 0 < 1$, so (c) **converges** by the ratio test.

**What to take away.** In each case the form chose the test before any work was done: same-degree ratio → nth-term test; powers and roots only → comparison with a p-series; factorial → ratio test.

---

:: role=check kp=series-test-strategy id=van-strategy-check-1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n+1}{n^3+2}$$

1. Diverges by the nth-term test
2. Converges by limit comparison with $\sum\frac{1}{n^2}$
3. The ratio test gives $L = 1$, so the series diverges
4. Diverges by limit comparison with $\sum \frac1n$
5. Converges by the ratio test with $L = 0$

**Correct:** 2

**Solution:**
**Step:** Only powers of $n$, so compare with a p-series. Dominant parts: $\frac{n}{n^3} = \frac{1}{n^2}$. Limit comparison: $\frac{n^2(n+1)}{n^3+2} = \frac{1 + 1/n}{1 + 2/n^3} \to 1$.
**Step:** $L = 1$ with a convergent benchmark ($p = 2$), so the series converges (option 2). Option 3 is the trap: the ratio test does give $L = 1$ here, but $L = 1$ means *no conclusion*, not divergence.

---

:: role=check kp=series-test-strategy id=van-strategy-check-2
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{3^n}{n^2\, 2^n}$$

1. Converges by comparison with $\sum\frac{1}{n^2}$
2. Converges by the ratio test with $L = \frac23$
3. Diverges by the ratio test with $L = \frac32$
4. The ratio test is inconclusive
5. Converges, because the terms tend to $0$

**Correct:** 3

**Solution:**
**Step:** Exponentials mixed with a power: use the ratio test. The ratio is $\frac{3^{n+1}}{(n+1)^2 2^{n+1}}\cdot\frac{n^2 2^n}{3^n} = \frac32\left(\frac{n}{n+1}\right)^2 \to \frac32$.
**Step:** $L = \frac32 > 1$, so the series diverges (option 3). Option 1 ignores the factor $\left(\frac32\right)^n$, which grows and overwhelms the $\frac{1}{n^2}$; the terms do not tend to $0$ at all (option 5 is false).

---

# Lesson: recap
:: id=van-strategy-recap minutes=5 title="Strategy for testing series: recap"

## Let the form pick the test
:: role=tutorial

| If the term looks like | Use |
|---|---|
| same-degree ratio, $\arctan n$, $\cos\frac1n$, anything not shrinking | nth-term test (diverges) |
| $\frac{1}{n^p}$ or $ar^n$ after rewriting | p-series or geometric rules |
| only powers and roots of $n$ | direct or limit comparison with $\frac{1}{n^p}$ |
| $(-1)^n b_n$ | alternating series test (check $b_n \to 0$ first) |
| factorials, products, $c^n$ with powers | ratio test |
| $(b_n)^n$ | root test |
| $\sin n$, $\cos 3n$ factors | compare $\lvert a_n\rvert$, using $\lvert\sin\rvert \le 1$ |

Remember: $L = 1$ in the ratio or root test means **no conclusion**, and "the terms tend to $0$" never proves convergence.

---

## Example: one more, start to finish
:: role=example kp=series-test-strategy

**From Stewart §11.7 #26.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{n^2+1}{5^n}$$

**Read the form.** A power of $n$ over an exponential, so use the ratio test.

**Ratio.** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2+1}{5^{n+1}}\cdot\dfrac{5^n}{n^2+1} = \dfrac15\cdot\dfrac{n^2 + 2n + 2}{n^2+1}$.

**Limit.** The second factor is a same-degree ratio, so it tends to $1$ (divide by $n^2$). Hence $L = \frac15 < 1$, and the series **converges** by the ratio test.
