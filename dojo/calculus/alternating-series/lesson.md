---
topic: alternating-series
title: The Alternating Series Test
order: 27
kps:
  - key: alternating-series-test
    title: Applying the alternating series test, including to alternating p-series
    prerequisites: [infinite-series-basics/partial-sums-and-convergence, geometric-and-monotonic-sequences/monotonic-by-derivative]
  - key: alternating-series-identify
    title: Deciding which alternating series converge (alternating series test or nth-term test)
    prerequisites: [alternating-series-test, divergence-and-p-series/nth-term-test]
---

# Lesson: full
:: id=alternating-series-lesson minutes=20 title="The alternating series test"

## Series whose signs take turns
:: role=tutorial

We call a series **alternating** when its terms switch sign every time. We write it with a factor $(-1)^n$ or $(-1)^{n+1}$ in front of a positive sequence $a_n$:

$$\sum_{n=1}^{\infty} (-1)^{n+1} a_n = a_1 - a_2 + a_3 - a_4 + \cdots, \qquad a_n > 0.$$

With $(-1)^n$ instead, the first term is negative: $-a_1 + a_2 - a_3 + \cdots$. In both cases $a_n$ is the **size** of the $n$th term, and the factor $(-1)^n$ only decides its sign.

Taking turns can make a huge difference. The harmonic series $\sum \frac{1}{n}$ diverges, but the **alternating harmonic series** $1 - \frac12 + \frac13 - \frac14 + \cdots$ converges (its sum turns out to be $\ln 2$). The positive and negative terms keep cancelling.

Here are the partial sums $S_n$ of $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = 1 - \frac14 + \frac19 - \frac1{16} + \cdots$:

![Partial sums S_n of the series with terms (-1)^(n+1)/n^2 for n = 1 to 10, alternating above and below the dashed line at pi^2/12 and closing in on it](https://posh-nightingale-269.convex.site/dojo/figures/9e348768c4bf6dec.svg)

Each new term moves the running total the opposite way from the last one, and by a smaller step. So the partial sums zig-zag above and below one number, here $\frac{\pi^2}{12} \approx 0.822$, and close in on it.

---

## The alternating series test
:: role=tutorial

That zig-zag picture works whenever the steps shrink to nothing. That gives the **alternating series test**:

> If $a_n > 0$, and
> 1. $a_n$ is **decreasing** (at least from some $n$ on), and
> 2. $\displaystyle\lim_{n\to\infty} a_n = 0$,
>
> then both $\displaystyle\sum (-1)^n a_n$ and $\displaystyle\sum (-1)^{n+1} a_n$ **converge**.

So the job is always to name $a_n$ (the size, without the sign) and then check **two** things.

- **Decreasing.** For simple terms, compare $a_{n+1}$ with $a_n$ (a bigger denominator gives a smaller fraction). Otherwise, differentiate the matching function $f(x)$ and show $f'(x) < 0$. It is enough for this to hold from some point on: a few early terms that rise don't matter, because dropping finitely many terms never changes whether a series converges.
- **Limit zero.** Compute $\lim a_n$ as you would for any sequence.

The test can only ever prove **convergence**. If a condition fails, the test itself says nothing. There is one useful case, though: if $a_n \not\to 0$, the terms $(-1)^n a_n$ don't tend to $0$ either, so the series **diverges by the nth-term test**.

---

## Example: checking both conditions
:: role=example kp=alternating-series-test

Show, with the alternating series test, that $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1}\,\frac{n+1}{n^2+3}$ converges.

**What we have.** The factor $(-1)^{n+1}$ does the alternating, so the size of each term is $a_n = \dfrac{n+1}{n^2+3}$, which is positive for every $n \ge 1$. Two things must be checked: $a_n$ decreases, and $a_n \to 0$.

**Decreasing.** Both the top and the bottom grow, so comparing terms by eye is not enough. Instead, differentiate $f(x) = \dfrac{x+1}{x^2+3}$ with the quotient rule:

$$f'(x) = \frac{(1)(x^2+3) - (x+1)(2x)}{(x^2+3)^2} = \frac{-x^2 - 2x + 3}{(x^2+3)^2} = \frac{-(x+3)(x-1)}{(x^2+3)^2}.$$

The denominator is a square, so it is positive. For $x \ge 1$, both $x + 3$ and $x - 1$ are at least $0$, so the numerator $-(x+3)(x-1)$ is at most $0$. So $f'(x) \le 0$ for $x \ge 1$, and $a_n$ is decreasing for $n \ge 1$.

**Limit zero.** Divide the top and the bottom by $n^2$, the highest power on the bottom:

$$\lim_{n\to\infty} \frac{n+1}{n^2+3} = \lim_{n\to\infty} \frac{\frac1n + \frac1{n^2}}{1 + \frac3{n^2}} = \frac{0 + 0}{1 + 0} = 0.$$

**Conclusion.** $a_n$ is positive, decreasing and tends to $0$, so the alternating series test applies and the series converges.

---

:: role=check kp=alternating-series-test id=alternating-series-test-lesson-check-1
? Let $a_n = \dfrac{2}{n + 5}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. I and II only
3. II only
4. I only
5. None of them

**Correct:** 1

**Solution:**
**Step:** As $n$ grows the denominator $n + 5$ grows, so $a_n = \frac{2}{n+5}$ is positive and gets smaller every step (I). The denominator grows without bound, so $a_n \to 0$ (II). With both conditions in place, the alternating series test gives convergence (III). All three statements are true.

---

:: role=check kp=alternating-series-test id=alternating-series-test-lesson-check-2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{2p-6}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The size of each term is $a_n = \frac{1}{n^{2p-6}}$. This shrinks to $0$, and keeps shrinking, exactly when the exponent is positive: $2p - 6 > 0$, so $p > 3$. If $2p - 6 \le 0$ the sizes don't tend to $0$ and the series diverges. The cut-off is $c = 3$.

---

## Example: alternating p-series with a parameter
:: role=example kp=alternating-series-test

Find all values of $q$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3q-2}}$ converges.

**What we have.** The size of the $n$th term is $a_n = \dfrac{1}{n^{3q-2}}$. It is a power of $n$, so everything depends on the sign of the exponent $3q - 2$.

**When does $a_n \to 0$?** A power $\dfrac{1}{n^{k}}$ tends to $0$ when $k > 0$. When $k = 0$ every term has size $1$, and when $k < 0$ the sizes grow. So we need

$$3q - 2 > 0 \quad\Longleftrightarrow\quad q > \tfrac23.$$

**Decreasing.** When the exponent $k = 3q - 2$ is positive, $n^{k}$ increases with $n$, so $\dfrac{1}{n^{k}}$ decreases. That condition comes for free.

**Conclusion.** For $q > \frac23$ both conditions hold and the alternating series test gives convergence. For $q \le \frac23$ the terms don't tend to $0$, so the series diverges by the nth-term test. The series converges exactly when $q > \frac23$.

---

## Example: which of these converges.
:: role=example kp=alternating-series-identify

Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2+1}{3n^2}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{3/4}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2}{2^n}$

Take each series in turn. Always start with the limit of the size $a_n$: if it is not $0$, we are done (divergence).

**I.** $a_n = \dfrac{n^2+1}{3n^2}$. The top and the bottom have the same degree, so $a_n \to \dfrac13 \ne 0$. The terms don't tend to $0$, so series I **diverges** by the nth-term test.

**II.** $a_n = \dfrac{1}{n^{3/4}}$. The exponent $\frac34$ is positive, so $a_n$ decreases and tends to $0$. By the alternating series test, series II **converges**. (Without the signs, $\sum \frac{1}{n^{3/4}}$ would diverge, because it is a p-series with $p < 1$. The alternation is what saves it.)

**III.** $a_n = \dfrac{n^2}{2^n}$. The exponential $2^n$ grows faster than any power of $n$, so $a_n \to 0$. Is it decreasing? The first few terms are $\frac12, 1, \frac98, 1, \frac{25}{32}, \dots$, so it goes **up** at first. Differentiate $f(x) = x^2 2^{-x}$:

$$f'(x) = 2x\,2^{-x} - x^2 \ln 2\; 2^{-x} = x\,2^{-x}\,(2 - x\ln 2),$$

which is negative once $x > \frac{2}{\ln 2} \approx 2.89$. So $a_n$ decreases from $n = 3$ on. That is enough for the test, so series III **converges**.

So **II and III only** converge.

---

:: role=check kp=alternating-series-identify id=alternating-series-identify-lesson-check-1
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n+7}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{4n}{2n+1}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n}{4^n}$

1. I and III only
2. I only
3. I, II and III
4. II only
5. III only

**Correct:** 1

**Solution:**
**Step:** Start with the size of each term. In I, $\frac{1}{n+7}$ decreases to $0$, so the alternating series test gives convergence. In II, $\frac{4n}{2n+1} \to 2$, not $0$, so II diverges by the nth-term test. In III, $4^n$ beats $n$, so $\frac{n}{4^n}$ decreases to $0$ and III converges. Answer: I and III only.

---

# Lesson: recap
:: id=alternating-series-recap minutes=5

## Recap
:: role=tutorial

For $\sum (-1)^n a_n$ with $a_n > 0$: name the size $a_n$, then check two things. If $a_n$ is decreasing (from some point on) **and** $a_n \to 0$, the series converges by the alternating series test. If $a_n \not\to 0$, it diverges by the nth-term test. For $\sum \frac{(-1)^n}{n^{k}}$ that means: it converges exactly when $k > 0$.

---

## Applying the test
:: role=example kp=alternating-series-test

$\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{5r+1}}$: the size $\frac{1}{n^{5r+1}}$ decreases to $0$ exactly when $5r + 1 > 0$. So the series converges for $r > -\frac15$ and diverges otherwise.

---

## Which converges.
:: role=example kp=alternating-series-identify

$\displaystyle\sum (-1)^n\frac{1}{\sqrt{n+2}}$ converges, because the size decreases to $0$. $\displaystyle\sum (-1)^n\frac{3n}{n+4}$ diverges, because the size tends to $3$, not $0$.
