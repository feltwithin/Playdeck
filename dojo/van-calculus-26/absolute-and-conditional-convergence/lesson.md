---
extends: absolute-and-conditional-convergence
---

# Lesson: alternative
:: id=van-acc-alt minutes=12 title="Stewart-style: absolutely, conditionally, or not at all"

## The order of questions
:: role=tutorial

Stewart's question "Determine whether the series is absolutely convergent, conditionally convergent, or divergent" has three possible answers, and one efficient order of work:

1. **Test $\sum |a_n|$ first** (a series of positive terms, so the p-series, comparison, ratio and root tests all apply).
   - If $\sum |a_n|$ converges, the series is **absolutely convergent**, and you are done.
2. **If $\sum |a_n|$ diverges, test the original series.**
   - If $\sum a_n$ converges (usually by the alternating series test), it is **conditionally convergent**.
   - If $\sum a_n$ also diverges (usually by the nth-term test), it is **divergent**.

Two facts make the order work:

- Absolute convergence implies convergence. So step 1 settles convergence as well.
- If $|a_n| \not\to 0$, then $a_n \not\to 0$, so check that first when the terms look big: it saves a whole test.

Bounded oscillating factors like $\sin n$, $\cos 3n$ or $\sin\frac{n\pi}{6}$ are handled by step 1: $|\sin(\cdot)| \le 1$, so compare $|a_n|$ with a series without that factor.

---

## Example: convergent, but only just
:: role=example kp=classify-convergence-type

**From Stewart §11.7 #30.** Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{j=1}^{\infty} (-1)^j \frac{\sqrt j}{j+5}$$

**Step 1: the absolute values.** $|a_j| = \dfrac{\sqrt j}{j+5}$. Keeping the dominant parts, this behaves like $\frac{\sqrt j}{j} = \frac{1}{\sqrt j}$, a p-series with $p = \frac12$, which diverges. Confirm with the limit comparison test:

$$\frac{|a_j|}{1/\sqrt j} = \frac{\sqrt j\cdot\sqrt j}{j+5} = \frac{j}{j+5} = \frac{1}{1 + \frac5j} \longrightarrow 1$$

$L = 1$ is positive and finite, so $\sum |a_j|$ **diverges**. The series is not absolutely convergent.

**Step 2: the original series.** It alternates, with $b_j = \frac{\sqrt j}{j+5}$.

- Limit: divide the top and the bottom by $j$: $\dfrac{1/\sqrt j}{1 + 5/j} \to 0$.
- Decreasing: for $f(x) = \dfrac{\sqrt x}{x+5}$, the quotient rule gives $f'(x) = \dfrac{\frac{x+5}{2\sqrt x} - \sqrt x}{(x+5)^2} = \dfrac{5 - x}{2\sqrt x\,(x+5)^2}$, which is negative for $x > 5$. So $b_j$ decreases from $j = 5$ on.

By the alternating series test, the series converges.

**Conclude.** It converges, but $\sum|a_j|$ does not, so the series is **conditionally convergent**.

---

:: role=check kp=classify-convergence-type id=van-acc-alt-check-1
? Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{3/2}+1}$$

1. Absolutely convergent: $\left|a_n\right| \le \frac{1}{n^{3/2}}$ and $\sum\frac{1}{n^{3/2}}$ converges
2. Conditionally convergent: it passes the alternating series test only
3. Divergent by the nth-term test
4. Conditionally convergent, because the signs alternate
5. Divergent, because $\sum \frac{1}{\sqrt n}$ diverges

**Correct:** 1

**Solution:**
**Step:** Start with the absolute values: $|a_n| = \frac{1}{n^{3/2}+1} < \frac{1}{n^{3/2}}$, because a bigger denominator makes a smaller fraction. The benchmark is a p-series with $p = \frac32 > 1$, so it converges.
**Step:** So $\sum |a_n|$ converges by comparison, and the series is absolutely convergent (option 1). Passing the alternating series test as well does not make it "conditional": that word is only for series whose absolute values diverge.

---

:: role=check kp=classify-convergence-type id=van-acc-alt-check-2
? Determine whether the series is absolutely convergent, conditionally convergent, or divergent.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{2n+1}$$

1. Absolutely convergent, because $\frac{1}{2n+1} \to 0$
2. Conditionally convergent: $\sum \frac{1}{2n+1}$ diverges, but the alternating series converges
3. Divergent, because $\sum \frac{1}{2n+1}$ diverges
4. Absolutely convergent by the ratio test
5. Divergent by the nth-term test

**Correct:** 2

**Solution:**
**Step:** Absolute values: $\frac{1}{2n+1}$ behaves like $\frac{1}{2n}$. The limit comparison with $\frac1n$ gives $L = \frac12$, so $\sum \frac{1}{2n+1}$ diverges: not absolutely convergent.
**Step:** The original series alternates with $b_n = \frac{1}{2n+1}$, which decreases to $0$, so it converges by the alternating series test. Convergent but not absolutely: **conditionally convergent** (option 2). Option 3 stops after step 1, which is the classic slip.
