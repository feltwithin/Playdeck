---
extends: alternating-series
---

# Lesson: alternative
:: id=van-as-alt minutes=14 title="Stewart-style: testing an alternating series"

## The two-question routine
:: role=tutorial

For an alternating series $\sum (-1)^{n} b_n$ (or $(-1)^{n-1}b_n$) with $b_n > 0$, Stewart's question "Test the series for convergence or divergence" comes down to two questions, asked **in this order**:

1. **Does $b_n \to 0$?** Compute $\lim_{n\to\infty} b_n$ in full.
   - If the limit is **not** $0$, the terms $(-1)^n b_n$ keep swinging between values near $+L$ and $-L$, so they have no limit, and the series **diverges** by the nth-term test. Stop here.
2. **Is $b_n$ decreasing?** (At least from some $n$ on.) Show it by one of:
   - a bigger denominator, or a smaller numerator, makes a fraction smaller;
   - the derivative of $f(x)$, where $b_n = f(n)$, is negative for large $x$;
   - the ratio $\frac{b_{n+1}}{b_n} \le 1$.

If both hold, the **alternating series test** says the series converges.

Two habits that earn marks:

- **Name $b_n$ first**, without the sign: for $\sum (-1)^n\frac{n}{n^2+1}$, $b_n = \frac{n}{n^2+1}$.
- Some series hide the sign: $\cos(n\pi) = (-1)^n$ and $\sin\left(\left(n + \frac12\right)\pi\right) = (-1)^n$. Rewrite those before you start.

---

## Example: when the decrease needs a derivative
:: role=example kp=alternating-series-test

**From Stewart §11.7 #3.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^2-1}{n^3+1}$$

**Name $b_n$.** Without the sign, $b_n = \dfrac{n^2-1}{n^3+1}$. Both factor: $n^2 - 1 = (n-1)(n+1)$ and $n^3 + 1 = (n+1)(n^2 - n + 1)$. Cancelling $n + 1$,

$$b_n = \frac{n-1}{n^2-n+1}$$

All $b_n \ge 0$ (and $b_1 = 0$).

**Question 1: does $b_n \to 0$?** The bottom has the higher degree. Divide the top and the bottom by $n^2$:

$$\frac{n-1}{n^2-n+1} = \frac{\frac1n - \frac{1}{n^2}}{1 - \frac1n + \frac{1}{n^2}} \longrightarrow \frac{0 - 0}{1 - 0 + 0} = 0$$

Yes. So the nth-term test cannot rule the series out, and we move on.

**Question 2: is $b_n$ decreasing?** It is not obvious, because the top and the bottom both grow. Use the derivative of $f(x) = \dfrac{x-1}{x^2-x+1}$. By the quotient rule,

$$f'(x) = \frac{1\cdot(x^2-x+1) - (x-1)(2x-1)}{(x^2-x+1)^2} = \frac{-x^2 + 2x}{(x^2-x+1)^2} = \frac{x(2-x)}{(x^2-x+1)^2}$$

The bottom is positive, and $x(2 - x) < 0$ when $x > 2$. So $f$ is decreasing for $x > 2$, and therefore $b_n$ is decreasing from $n = 2$ on: $b_2 = \frac13$, $b_3 = \frac27$, $b_4 = \frac{3}{13}, \dots$

**Conclude.** $b_n \to 0$, and $b_n$ decreases from $n = 2$ on. Whether the first term breaks the pattern does not matter, because the first few terms never affect convergence. By the alternating series test the series **converges**.

---

:: role=check kp=alternating-series-test id=van-as-alt-check-1
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n}{n^2+4}$$

1. Converges by the alternating series test: $b_n \to 0$ and $b_n$ decreases for $n \ge 2$
2. Diverges, because $b_n$ increases from $b_1$ to $b_2$
3. Diverges by the nth-term test
4. Converges, because $\sum \frac{n}{n^2+4}$ converges
5. Diverges, because $b_n \to \frac14$

**Correct:** 1

**Solution:**
**Step:** $b_n = \frac{n}{n^2+4} \to 0$ (divide by $n^2$: $\frac{1/n}{1 + 4/n^2}$). For the decrease, $f(x) = \frac{x}{x^2+4}$ has $f'(x) = \frac{(x^2+4) - 2x^2}{(x^2+4)^2} = \frac{4 - x^2}{(x^2+4)^2}$, which is negative for $x > 2$.
**Step:** So $b_n$ decreases from $n = 2$ on, and the series converges by the alternating series test (option 1). The early rise from $b_1 = \frac15$ to $b_2 = \frac14$ does not matter (option 2), and option 4 is false: $\sum \frac{n}{n^2+4}$ diverges like $\sum \frac1n$.

---

:: role=check kp=alternating-series-test id=van-as-alt-check-2
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{2\sqrt n + 1}$$

1. Diverges, because $\sum \frac{1}{2\sqrt n + 1}$ diverges
2. Converges by the alternating series test
3. Diverges by the nth-term test
4. Converges, because it is a p-series with $p = \frac12$
5. Diverges, because the terms alternate

**Correct:** 2

**Solution:**
**Step:** Here $b_n = \frac{1}{2\sqrt n + 1}$. As $n$ grows, the bottom grows, so $b_n$ is decreasing (a bigger denominator gives a smaller fraction), and the bottom is unbounded, so $b_n \to 0$.
**Step:** Both conditions hold, so the series converges by the alternating series test (option 2). Option 1 is about the series of absolute values; its divergence only means the convergence is conditional, not that the series diverges.

---

## Example: when the terms do not shrink
:: role=example kp=alternating-series-identify

**From Stewart §11.7 #4.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{n^2-1}{n^2+1}$$

**Name $b_n$.** $b_n = \dfrac{n^2-1}{n^2+1}$.

**Question 1: does $b_n \to 0$?** Same degree on top and bottom, so divide the top and the bottom by $n^2$:

$$\frac{n^2-1}{n^2+1} = \frac{1 - \frac{1}{n^2}}{1 + \frac{1}{n^2}} \longrightarrow \frac{1-0}{1+0} = 1$$

No: $b_n \to 1$.

**Conclude.** The terms $(-1)^n b_n$ get close to $+1$ for even $n$ and to $-1$ for odd $n$. A sequence that keeps returning to two values $2$ apart has no limit, so $\lim (-1)^n b_n$ is certainly not $0$. By the nth-term test the series **diverges**.

**Do not check "decreasing" here.** Once $b_n$ fails to tend to $0$, the alternating series test does not apply, and the nth-term test settles the question. (In fact $b_n$ is *increasing* here, but that is beside the point.)

---

:: role=check kp=alternating-series-identify id=van-as-alt-check-3
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} (-1)^n \frac{2n+3}{5n}$$

1. Converges by the alternating series test, because $b_n$ is decreasing
2. Diverges by the nth-term test, because $b_n \to \frac25$
3. Converges, because the terms alternate in sign
4. Diverges, because $b_n \to \infty$
5. Converges, because $b_n \to \frac25 < 1$

**Correct:** 2

**Solution:**
**Step:** $b_n = \frac{2n+3}{5n} = \frac{2 + 3/n}{5} \to \frac25$ after dividing the top and the bottom by $n$. That is not $0$, so the terms swing near $\pm\frac25$ and have no limit.
**Step:** By the nth-term test the series diverges (option 2). Option 1 is the trap: $b_n$ *is* decreasing, but the alternating series test also needs $b_n \to 0$, and that fails.

---

:: role=check kp=alternating-series-identify id=van-as-alt-check-4
? For the series $\displaystyle\sum_{n=1}^{\infty} (-1)^n \frac{4n^2}{2n^2+7}$, find $\displaystyle\lim_{n\to\infty} b_n$, where $b_n = \dfrac{4n^2}{2n^2+7}$.

**Answer:** 2

**Solution:**
**Step:** Divide the top and the bottom by $n^2$: $b_n = \dfrac{4}{2 + \frac{7}{n^2}}$. Since $\frac{7}{n^2} \to 0$, $b_n \to \frac42 = 2$.
**Step:** Because $b_n \to 2 \ne 0$, the terms swing near $\pm 2$, and the series diverges by the nth-term test. The alternating series test is not needed.
