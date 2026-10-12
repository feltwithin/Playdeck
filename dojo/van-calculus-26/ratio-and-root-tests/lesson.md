---
extends: ratio-and-root-tests
---

# Lesson: alternative
:: id=van-rr-alt minutes=14 title="Stewart-style: ratio or root, and why"

## Which one, and when
:: role=tutorial

Both tests compute a limit $L$ and conclude the same way:

- $L < 1$: the series **converges** (in fact absolutely);
- $L > 1$ (or $L = \infty$): the series **diverges**;
- $L = 1$: **no conclusion**, so use another test.

The skill Stewart tests is choosing the right one from the form of $a_n$:

| The term contains | Use | Because |
|---|---|---|
| factorials $n!$, products $1\cdot3\cdot5\cdots$, or $c^n$ together with powers of $n$ | **ratio test**, $L = \lim \left\lvert\frac{a_{n+1}}{a_n}\right\rvert$ | consecutive factorials cancel down to one factor |
| an $n$th power of something, $(b_n)^n$ or $(b_n)^{n^2}$ | **root test**, $L = \lim \sqrt[n]{\lvert a_n\rvert}$ | the $n$th root removes the outer power |

Never use either test on a rational or algebraic term like $\frac{n^2+1}{n^3+1}$: the limit is always $1$, which says nothing. Use a comparison test instead.

Two limits come up again and again in these problems:

$$\lim_{n\to\infty}\left(1 + \frac1n\right)^n = e \qquad\text{and}\qquad \lim_{n\to\infty} \sqrt[n]{n} = 1$$

---

## Example: a factorial against a power
:: role=example kp=ratio-test

**From Stewart §11.6 #18.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{n!}{n^n}$$

**Choose the test.** The term has a factorial, so the ratio test is the natural choice: consecutive factorials cancel.

**Form the ratio.** Replace $n$ by $n+1$ to get $a_{n+1} = \dfrac{(n+1)!}{(n+1)^{n+1}}$, then divide by $a_n$ (flip and multiply):

$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}}\cdot\frac{n^n}{n!}$$

**Simplify.** Factorials: $\frac{(n+1)!}{n!} = n + 1$. That $n+1$ cancels one factor of $(n+1)^{n+1}$, leaving $(n+1)^n$ on the bottom:

$$\frac{a_{n+1}}{a_n} = \frac{n^n}{(n+1)^n} = \left(\frac{n}{n+1}\right)^n = \frac{1}{\left(1 + \frac1n\right)^n}$$

**Take the limit.** The bottom tends to $e$, by the standard limit above. So

$$L = \frac1e \approx 0.368$$

**Conclude.** $L = \frac1e < 1$, so by the ratio test the series **converges**.

**Check.** Writing $\frac{n!}{n^n} = \frac1n\cdot\frac2n\cdots\frac nn$ shows the terms are tiny: $\frac{120}{3125} \approx 0.04$ at $n = 5$. That fits a convergent series.

---

:: role=check kp=ratio-test id=van-rr-alt-check-1
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \frac{5^n}{n!}$$

1. Divergent, because $5^n$ grows without bound
2. Convergent by the ratio test, with $L = 0$
3. Divergent by the ratio test, with $L = 5$
4. The ratio test gives $L = 1$, so no conclusion
5. Convergent by the ratio test, with $L = \frac15$

**Correct:** 2

**Solution:**
**Step:** Factorial in the term, so use the ratio test: $\dfrac{a_{n+1}}{a_n} = \dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^n} = \dfrac{5}{n+1}$, after cancelling $5^n$ and $n!$.
**Step:** As $n \to \infty$, $\frac{5}{n+1} \to 0$, so $L = 0 < 1$ and the series converges (option 2). The factorial in the bottom eventually beats the exponential on top, whatever its base.

---

:: role=check kp=ratio-test id=van-rr-alt-check-2
? For $a_n = \dfrac{n^2}{3^n}$, find $L = \displaystyle\lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Form the ratio and group like pieces: $\dfrac{(n+1)^2}{3^{n+1}}\cdot\dfrac{3^n}{n^2} = \dfrac13\left(\dfrac{n+1}{n}\right)^2$.
**Step:** Since $\frac{n+1}{n} = 1 + \frac1n \to 1$, $L = \frac13$. That is less than $1$, so $\sum \frac{n^2}{3^n}$ converges by the ratio test.

---

## Example: a power of $n^2$
:: role=example kp=root-test

**From Stewart §11.7 #33.** Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \left(\frac{n}{n+1}\right)^{n^2}$$

**Choose the test.** The whole term is a power, with exponent $n^2$. Taking the $n$th root divides the exponent by $n$, so the root test is the natural choice.

**Take the $n$th root.** All terms are positive, and

$$\sqrt[n]{a_n} = \left(\frac{n}{n+1}\right)^{n^2/n} = \left(\frac{n}{n+1}\right)^{n}$$

**Find the limit.** Rewrite the fraction so the standard limit appears: $\frac{n}{n+1} = \frac{1}{1 + \frac1n}$. Then

$$\left(\frac{n}{n+1}\right)^n = \frac{1}{\left(1+\frac1n\right)^n} \longrightarrow \frac1e$$

**Conclude.** $L = \frac1e < 1$, so by the root test the series **converges**.

**The trap.** It is tempting to say "$\frac{n}{n+1} \to 1$, so the root is $1$". But the root still has an exponent $n$. A base tending to $1$ raised to a power tending to $\infty$ is an indeterminate form, and here it tends to $\frac1e$, not $1$.

---

:: role=check kp=root-test id=van-rr-alt-check-3
? For $a_n = \left(\dfrac{2n+1}{5n}\right)^n$, find $L = \displaystyle\lim_{n\to\infty} \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The term is an $n$th power, so its $n$th root is just the base: $\sqrt[n]{a_n} = \dfrac{2n+1}{5n}$.
**Step:** Divide the top and the bottom by $n$: $\dfrac{2 + \frac1n}{5} \to \dfrac25$. Since $L = \frac25 < 1$, the series converges by the root test.

---

:: role=check kp=root-test id=van-rr-alt-check-4
? Test the series for convergence or divergence.

$$\sum_{n=1}^{\infty} \left(\frac{n+2}{n}\right)^{n^2}$$

1. Convergent by the root test, with $L = 1$
2. Divergent by the root test, with $L = e^2$
3. The root test gives $L = 1$, so no conclusion
4. Convergent by the root test, with $L = e^{-2}$
5. Divergent by the root test, with $L = 2$

**Correct:** 2

**Solution:**
**Step:** The $n$th root removes one factor of $n$ from the exponent: $\sqrt[n]{a_n} = \left(1 + \frac2n\right)^n$. This is the standard form $\left(1 + \frac{x}{n}\right)^n \to e^x$ with $x = 2$.
**Step:** So $L = e^2 \approx 7.39 > 1$, and the series diverges (option 2). Options 1 and 3 make the "base tends to $1$" mistake; the exponent $n$ is still there.
