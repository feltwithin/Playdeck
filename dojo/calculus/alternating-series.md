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
**Explain:** As $n$ grows the denominator $n + 5$ grows, so $a_n = \frac{2}{n+5}$ is positive and gets smaller every step (I). The denominator grows without bound, so $a_n \to 0$ (II). With both conditions in place, the alternating series test gives convergence (III). All three statements are true.

---

:: role=check kp=alternating-series-test id=alternating-series-test-lesson-check-2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{2p-6}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3
**Explain:** The size of each term is $a_n = \frac{1}{n^{2p-6}}$. This shrinks to $0$, and keeps shrinking, exactly when the exponent is positive: $2p - 6 > 0$, so $p > 3$. If $2p - 6 \le 0$ the sizes don't tend to $0$ and the series diverges. The cut-off is $c = 3$.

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
**Explain:** Start with the size of each term. In I, $\frac{1}{n+7}$ decreases to $0$, so the alternating series test gives convergence. In II, $\frac{4n}{2n+1} \to 2$, not $0$, so II diverges by the nth-term test. In III, $4^n$ beats $n$, so $\frac{n}{4^n}$ decreases to $0$ and III converges. Answer: I and III only.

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

---

# Practice

:: id=alternating-series-q01 kp=alternating-series-test d=1
? Let $a_n = \dfrac{1}{n + 4}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. I and II only
3. II only
4. I only
5. None of them

**Correct:** 1
**Explain:** The denominator $n + 4$ gets bigger with every step, so $a_n$ is positive and decreasing (I). It also grows without bound, so $a_n \to 0$ (II). Those are exactly the two conditions of the alternating series test, so the test says the series converges (III). All three statements are true.
**Solution:**
**Step:** We are asked about three statements, so we check them one at a time. Here $a_n = \dfrac{1}{n+4}$ is the size of each term, and the factor $(-1)^n$ only supplies the signs.
**Step:** Statement I. For $n \ge 1$ the denominator $n + 4$ is positive, so $a_n > 0$. Going from $n$ to $n + 1$ makes the denominator bigger, and a bigger denominator gives a smaller fraction: $\dfrac{1}{n+5} < \dfrac{1}{n+4}$. So $a_n$ is decreasing, and I is **true**.
**Step:** Statement II. As $n \to \infty$ the denominator $n + 4$ grows without bound, so $\dfrac{1}{n+4}$ shrinks towards $0$. II is **true**.
**Step:** Statement III. The alternating series test needs $a_n$ positive and decreasing, and $a_n \to 0$. Statements I and II say exactly that, so the test applies and $\sum (-1)^n a_n$ converges. III is **true**, so the answer is I, II and III.

---

:: id=alternating-series-q02 kp=alternating-series-test d=1
? Let $a_n = \dfrac{3}{n^2}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1} a_n$ converges.

1. I and II only
2. I, II and III
3. II and III only
4. I only
5. III only

**Correct:** 2
**Explain:** Squaring a bigger number gives a bigger denominator, so $\frac{3}{n^2}$ is positive and shrinks every step (I), and it tends to $0$ (II). Both conditions of the alternating series test hold, so the test gives convergence (III). All three statements are true, whether the signs start with $+$ or with $-$.
**Solution:**
**Step:** Name the size of each term: $a_n = \dfrac{3}{n^2}$. The factor $(-1)^{n+1}$ only makes the signs alternate (starting with $+$), so it plays no part in statements I and II.
**Step:** Statement I. For $n \ge 1$, $n^2 > 0$, so $a_n > 0$. Since $(n+1)^2 > n^2$, the next term has a bigger denominator: $\dfrac{3}{(n+1)^2} < \dfrac{3}{n^2}$. So $a_n$ decreases, and I is **true**.
**Step:** Statement II. The denominator $n^2$ grows without bound while the numerator stays $3$, so $a_n \to 0$. II is **true**.
**Step:** Statement III. The alternating series test covers $\sum (-1)^{n+1} a_n$ as well as $\sum (-1)^n a_n$, and its two conditions are I and II. So the series converges, III is **true**, and the answer is I, II and III.

---

:: id=alternating-series-q03 kp=alternating-series-test d=2
? Let $a_n = \dfrac{4n}{n + 2}$. Which statements below are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$.
II. $a_n$ is positive, and it decreases for every $n \ge 1$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I and II only
2. II only
3. None of them
4. II and III only
5. I, II and III

**Correct:** 3
**Explain:** The top and the bottom of $\frac{4n}{n+2}$ have the same degree, so the limit is the ratio of the leading coefficients, $4$, not $0$ (I is false). Writing $a_n = 4 - \frac{8}{n+2}$ shows that it **increases** towards $4$ (II is false). With its conditions failing, the alternating series test proves nothing, so III is false too. None of them.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{4n}{n+2}$. We test each statement in turn. The first two are the two conditions of the alternating series test, and the third is what the test would conclude.
**Step:** Statement I. The top and the bottom are both degree 1, so divide each by $n$: $\dfrac{4}{1 + \frac2n} \to \dfrac{4}{1} = 4$. The limit is $4$, not $0$, so I is **false**.
**Step:** Statement II. Rewrite the fraction so its behaviour is visible: $\dfrac{4n}{n+2} = \dfrac{4(n+2) - 8}{n+2} = 4 - \dfrac{8}{n+2}$. As $n$ grows, $\dfrac{8}{n+2}$ shrinks, so we subtract less and less and $a_n$ **increases**: $a_1 = \frac43$, $a_2 = 2$, $a_3 = \frac{12}{5}$. II is **false**.
**Step:** Statement III. The test can only be used when both conditions hold, and here both fail. So the test gives no conclusion and III is **false**. (In fact the series diverges, because its terms don't tend to $0$.) None of them.

---

:: id=alternating-series-q04 kp=alternating-series-test d=2
? Let $a_n = 1 + \dfrac{2}{n}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. I and III only
3. I only
4. II only
5. None of them

**Correct:** 3
**Explain:** Each step makes $\frac{2}{n}$ smaller, so $a_n = 1 + \frac2n$ is positive and decreasing (I is true). But it decreases towards $1$, not $0$ (II is false). The test needs both conditions, so it says nothing here and III is false. Only I is true. This is the classic trap: decreasing terms are not enough.
**Solution:**
**Step:** Here the size of each term is $a_n = 1 + \dfrac{2}{n}$. It is a constant $1$ plus a shrinking piece, and that already hints at the answer: it decreases, but not to $0$.
**Step:** Statement I. Both pieces are positive, so $a_n > 0$. From $n$ to $n + 1$, the piece $\dfrac{2}{n}$ gets smaller ($\dfrac{2}{n+1} < \dfrac{2}{n}$) and the $1$ stays the same, so $a_n$ decreases. I is **true**.
**Step:** Statement II. As $n \to \infty$, $\dfrac{2}{n} \to 0$, so $a_n \to 1 + 0 = 1$. The limit is $1$, not $0$, so II is **false**.
**Step:** Statement III. The alternating series test needs **both** conditions, and the limit condition fails, so the test can't be used and III is **false**. (The terms $(-1)^n a_n$ keep sizes near $1$, so the series diverges by the nth-term test.) Answer: I only.

---

:: id=alternating-series-q05 kp=alternating-series-test d=2
? Let $a_n = \dfrac{1}{\ln(n + 1)}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I and II only
2. I only
3. II only
4. I, II and III
5. None of them

**Correct:** 4
**Explain:** For $n \ge 1$, $\ln(n+1) \ge \ln 2 > 0$, and $\ln$ is an increasing function, so $\frac{1}{\ln(n+1)}$ is positive and decreasing (I). The logarithm grows without bound, although slowly, so the terms tend to $0$ (II). Both conditions hold, so the alternating series test gives convergence (III). All three are true.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{\ln(n+1)}$. The logarithm grows slowly, so it is tempting to think these terms don't go to $0$. We check each statement carefully.
**Step:** Statement I. For $n \ge 1$ we have $n + 1 \ge 2$, so $\ln(n+1) \ge \ln 2 \approx 0.69 > 0$ and $a_n > 0$. Since $\ln$ is increasing, $\ln(n+2) > \ln(n+1)$, so the next denominator is bigger and $a_{n+1} < a_n$. I is **true**.
**Step:** Statement II. $\ln(n+1) \to \infty$ as $n \to \infty$. It grows slowly, but it does pass every bound eventually, so $\dfrac{1}{\ln(n+1)} \to 0$. II is **true**.
**Step:** Statement III. With $a_n$ positive, decreasing and tending to $0$, the alternating series test applies, so $\sum (-1)^n a_n$ converges. III is **true**: the answer is I, II and III. The speed of the decrease doesn't matter for this test, only that it decreases to $0$.

---

:: id=alternating-series-q06 kp=alternating-series-test d=3
? Let $a_n = \cos\!\left(\dfrac{1}{n}\right)$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. None of them
2. I only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 1
**Explain:** As $n$ grows, $\frac1n$ shrinks towards $0$, and $\cos$ is decreasing on $[0, 1]$, so $\cos(\frac1n)$ actually **increases** (I is false). Its limit is $\cos 0 = 1$, not $0$ (II is false). The test's conditions fail, so it gives no conclusion (III is false). None of them.
**Solution:**
**Step:** The size of each term is $a_n = \cos\!\left(\dfrac1n\right)$. The input $\dfrac1n$ lies in $(0, 1]$ and shrinks towards $0$ as $n$ grows, so we need to know how $\cos$ behaves on that interval.
**Step:** Statement I. On $[0, 1]$, $\cos$ is positive (since $1 < \frac{\pi}{2}$) and **decreasing**. Our inputs $\dfrac1n$ move *left*, towards $0$, so the outputs move *up*: $\cos 1 \approx 0.54$, $\cos\frac12 \approx 0.88$, $\cos\frac13 \approx 0.94$. So $a_n$ is positive but **increasing**, and I is **false**.
**Step:** Statement II. Since $\cos$ is continuous, $\lim \cos\!\left(\dfrac1n\right) = \cos\!\left(\lim \dfrac1n\right) = \cos 0 = 1$. The limit is $1$, so II is **false**.
**Step:** Statement III. Both conditions of the alternating series test fail, so the test says nothing and III is **false**. Because the terms have size close to $1$, the series actually diverges by the nth-term test. None of them.

---

:: id=alternating-series-q07 kp=alternating-series-test d=3
? Let $a_n = \dfrac{n}{e^{n}}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. II and III only
2. II only
3. I and II only
4. I, II and III
5. I only

**Correct:** 4
**Explain:** Differentiating $f(x) = xe^{-x}$ gives $f'(x) = (1 - x)e^{-x}$, which is at most $0$ for $x \ge 1$, so $a_n$ is decreasing (I). The exponential beats the power, so $a_n \to 0$ (II). Both conditions hold, so the alternating series test gives convergence (III). All three are true.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{n}{e^n}$. The top and the bottom both grow, so the comparison trick (bigger denominator, smaller fraction) doesn't settle whether it decreases. We use a derivative instead.
**Step:** Statement I. The terms are positive since $n > 0$ and $e^n > 0$. Let $f(x) = xe^{-x}$. By the product rule, $f'(x) = e^{-x} - xe^{-x} = (1 - x)e^{-x}$. Since $e^{-x} > 0$, the sign is the sign of $1 - x$, which is at most $0$ for $x \ge 1$. So $f$ is decreasing on $[1, \infty)$ and I is **true**. (Check: $a_1 \approx 0.368$, $a_2 \approx 0.271$, $a_3 \approx 0.149$.)
**Step:** Statement II. An exponential grows faster than any power of $n$, so $\dfrac{n}{e^n} \to 0$. (L'Hôpital's rule agrees: $\lim \dfrac{x}{e^x} = \lim \dfrac{1}{e^x} = 0$.) II is **true**.
**Step:** Statement III. Both conditions hold, so by the alternating series test $\sum (-1)^n \dfrac{n}{e^n}$ converges. III is **true**, and the answer is I, II and III.

---

:: id=alternating-series-q08 kp=alternating-series-test d=4
? Let $a_n = \dfrac{n}{n^2 + 9}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. II only
3. II and III only
4. I and II only
5. None of them

**Correct:** 3
**Explain:** The first terms go **up**: $a_1 = 0.1$, $a_2 \approx 0.154$, $a_3 \approx 0.167$. So $a_n$ is not decreasing for all $n \ge 1$ (I is false). But $f'(x) = \frac{9 - x^2}{(x^2+9)^2} < 0$ for $x > 3$, so it decreases from $n = 3$ on, and $a_n \to 0$ (II). The test only needs an eventual decrease, so it still gives convergence (III). Answer: II and III only.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{n}{n^2+9}$. Statement I claims a decrease for **all** $n \ge 1$, which is stronger than what the alternating series test needs (a decrease from some point on). Keep the two apart.
**Step:** Statement I. Compute the first few terms: $a_1 = \dfrac{1}{10} = 0.1$, $a_2 = \dfrac{2}{13} \approx 0.154$, $a_3 = \dfrac{3}{18} \approx 0.167$, $a_4 = \dfrac{4}{25} = 0.16$. The terms rise before they fall, so I is **false**.
**Step:** Find where the decrease starts. With $f(x) = \dfrac{x}{x^2+9}$, the quotient rule gives $f'(x) = \dfrac{(x^2+9) - x\cdot 2x}{(x^2+9)^2} = \dfrac{9 - x^2}{(x^2+9)^2}$. This is negative once $x^2 > 9$, that is $x > 3$, so $a_n$ decreases for $n \ge 3$.
**Step:** Statement II. Divide the top and the bottom by $n^2$: $\dfrac{\frac1n}{1 + \frac{9}{n^2}} \to \dfrac{0}{1} = 0$. II is **true**.
**Step:** Statement III. The test needs $a_n \to 0$ and a decrease **from some point on**, and both hold (from $n = 3$). The first two terms change the sum but not whether it converges. So the test gives convergence and III is **true**. Answer: II and III only.

---

:: id=alternating-series-q09 kp=alternating-series-test d=4
? Let $a_n = \dfrac{4^{n}}{n!}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. II and III only
2. I, II and III
3. None of them
4. I only
5. II only

**Correct:** 1
**Explain:** The ratio of consecutive terms is $\frac{a_{n+1}}{a_n} = \frac{4}{n+1}$. It is above $1$ for $n \le 2$ (the terms rise: $4, 8, \frac{32}{3}$) and at most $1$ from $n = 3$ on, so I is false but $a_n$ eventually decreases. Factorials beat exponentials, so $a_n \to 0$ (II). An eventual decrease is enough for the test (III). Answer: II and III only.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{4^n}{n!}$. With exponentials and factorials, the cleanest way to study the decrease is the **ratio** of consecutive terms, because almost everything cancels.
**Step:** Form the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{4^{n+1}}{(n+1)!}\cdot\dfrac{n!}{4^n} = \dfrac{4}{n+1}$. The sequence goes down exactly when this ratio is below $1$ (and stays level when it equals $1$).
**Step:** Statement I. For $n = 1, 2$ the ratio is $2$ and $\frac43$, both bigger than $1$, so the terms rise: $a_1 = 4$, $a_2 = 8$, $a_3 = \frac{32}{3}$. So $a_n$ is **not** decreasing for all $n \ge 1$, and I is **false**. From $n = 3$ on the ratio $\frac{4}{n+1}$ is at most $1$, so from there the terms never go up.
**Step:** Statement II. A factorial grows faster than any exponential: once $n > 4$, each new factor $n+1$ in the factorial is bigger than the factor $4$ in the exponential, and the ratio $\frac{4}{n+1}$ shrinks towards $0$. So $a_n \to 0$, and II is **true**.
**Step:** Statement III. The test needs $a_n \to 0$ and a decrease from some point on (here from $n = 3$), and both hold. So the series converges by the alternating series test, and III is **true**. Answer: II and III only.

---

:: id=alternating-series-q10 kp=alternating-series-test d=5
? Let $a_n = \dfrac{\ln n}{\sqrt{n}}$. Which statements below are true?

I. $a_n$ is positive, and it decreases for every $n \ge 1$.
II. $\displaystyle\lim_{n\to\infty} a_n = 0$.
III. The alternating series test shows that $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ converges.

1. I, II and III
2. II only
3. I and II only
4. II and III only
5. I only

**Correct:** 4
**Explain:** Statement I fails twice over: $a_1 = \frac{\ln 1}{1} = 0$ is not positive, and the terms rise at first ($a_2 \approx 0.49$, $a_7 \approx 0.74$). But $f'(x) = \frac{2 - \ln x}{2x^{3/2}} < 0$ once $x > e^2 \approx 7.4$, and $\sqrt{n}$ outgrows $\ln n$, so $a_n \to 0$ (II). The test applies to the tail from $n = 8$, so the series converges (III). Answer: II and III only.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{\ln n}{\sqrt n}$. Both the top and the bottom grow, and $\ln n$ is $0$ at $n = 1$, so check statement I very carefully. Then study the decrease with a derivative.
**Step:** Statement I. At $n = 1$, $a_1 = \dfrac{\ln 1}{1} = 0$, which is not positive. The early terms also rise: $a_2 = \dfrac{\ln 2}{\sqrt 2} \approx 0.49$, $a_4 = \dfrac{\ln 4}{2} \approx 0.69$. So I is **false**.
**Step:** Find where the decrease starts. Write $f(x) = x^{-1/2}\ln x$. The product rule gives $f'(x) = x^{-1/2}\cdot\dfrac1x - \dfrac12 x^{-3/2}\ln x = \dfrac{2 - \ln x}{2x^{3/2}}$. The bottom is positive, so $f'(x) < 0$ exactly when $\ln x > 2$, that is $x > e^2 \approx 7.39$. So $a_n$ decreases for $n \ge 8$.
**Step:** Statement II. Any positive power of $n$ outgrows $\ln n$, so $\dfrac{\ln n}{\sqrt n} \to 0$. (L'Hôpital's rule: $\lim \dfrac{\ln x}{x^{1/2}} = \lim \dfrac{1/x}{\frac12 x^{-1/2}} = \lim \dfrac{2}{\sqrt x} = 0$.) II is **true**.
**Step:** Statement III. From $n = 8$ on, the terms are positive, decreasing and tend to $0$, so the alternating series test shows that $\sum_{n=8}^{\infty} (-1)^n a_n$ converges. Adding back the seven finite terms before it changes the sum but not convergence. So $\sum_{n=1}^{\infty} (-1)^n a_n$ converges, and III is **true**.
**Step:** So statements **II and III only** are true. Statement I is a stricter claim than the test needs, and this series shows the gap: the test can apply even when I is false.

---

:: id=alternating-series-q11 kp=alternating-series-test d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3p-1}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** \frac{1}{3}
**Explain:** The size of each term is $\frac{1}{n^{3p-1}}$. It decreases to $0$ exactly when the exponent is positive, so the alternating series test gives convergence when $3p - 1 > 0$, that is $p > \frac13$. For $p \le \frac13$ the sizes don't tend to $0$, so the series diverges. The cut-off is $c = \frac13$.
**Solution:**
**Step:** The factor $(-1)^n$ makes the series alternate, and the size of each term is $a_n = \dfrac{1}{n^{3p-1}}$. This is an alternating p-series, so whether it converges depends only on the sign of the exponent $3p - 1$.
**Step:** The alternating series test needs $a_n \to 0$. A power $\dfrac{1}{n^{k}}$ tends to $0$ exactly when $k > 0$: if $k = 0$ every term has size $1$, and if $k < 0$ the sizes grow. When $k > 0$, the terms also decrease, since $n^k$ increases. So we need $3p - 1 > 0$.
**Step:** Solve the inequality: $3p - 1 > 0$ gives $3p > 1$, so $p > \dfrac13$. For these $p$ the test gives convergence. For $p \le \dfrac13$ the terms don't tend to $0$, so the series diverges by the nth-term test. The cut-off is $c = \dfrac13$.

---

:: id=alternating-series-q12 kp=alternating-series-test d=1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{4k+2}}$ converges for exactly the values of $k$ on one side of a cut-off number $c$. Find $c$.

**Answer:** -\frac{1}{2}
**Explain:** The size of each term is $\frac{1}{n^{4k+2}}$. It decreases to $0$ exactly when $4k + 2 > 0$, so the series converges for $k > -\frac12$ by the alternating series test. For $k \le -\frac12$ the sizes are at least $1$, so it diverges. The cut-off is $c = -\frac12$, a negative number this time.
**Solution:**
**Step:** The factor $(-1)^{n+1}$ makes the series alternate, starting with a positive term, and the size of each term is $a_n = \dfrac{1}{n^{4k+2}}$. As for every alternating p-series, everything depends on the sign of the exponent, here $4k + 2$.
**Step:** The alternating series test asks for $a_n$ to decrease to $0$, and that happens exactly when the exponent is positive. A zero exponent gives terms of size $1$, and a negative one gives terms that grow. So the condition is $4k + 2 > 0$.
**Step:** Solve it: $4k > -2$, so $k > -\dfrac12$. Dividing by the positive number $4$ keeps the direction of the inequality. The series converges for $k > -\dfrac12$ and diverges for $k \le -\dfrac12$, so the cut-off is $c = -\dfrac12$.

---

:: id=alternating-series-q13 kp=alternating-series-test d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{(p-5)/2}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 5
**Explain:** The size of each term is $\frac{1}{n^{(p-5)/2}}$, which decreases to $0$ exactly when the exponent $\frac{p-5}{2}$ is positive. Multiplying by $2$ turns that into $p - 5 > 0$, so the series converges for $p > 5$ by the alternating series test and diverges otherwise. The cut-off is $c = 5$.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{(p-5)/2}}$. The exponent is a fraction, but the rule is the same as for any alternating p-series: the terms decrease to $0$ exactly when the exponent is positive.
**Step:** So we need $\dfrac{p - 5}{2} > 0$. Multiplying both sides by $2$, a positive number, keeps the inequality the same way round: $p - 5 > 0$, so $p > 5$.
**Step:** For $p > 5$ both conditions of the alternating series test hold, so the series converges. For $p \le 5$ the exponent is at most $0$, the sizes don't tend to $0$, and the series diverges by the nth-term test. The cut-off is $c = 5$.

---

:: id=alternating-series-q14 kp=alternating-series-test d=2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{6-2r}}$ converges for exactly the values of $r$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3
**Explain:** The size of each term, $\frac{1}{n^{6-2r}}$, decreases to $0$ exactly when $6 - 2r > 0$. Solving gives $r < 3$, so this time the series converges for $r$ **below** the cut-off and diverges for $r \ge 3$. The cut-off is $c = 3$.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{6-2r}}$. Here $r$ appears with a minus sign in the exponent, so expect the inequality to flip when we solve it.
**Step:** The alternating series test needs the sizes to decrease to $0$, which happens exactly when the exponent is positive: $6 - 2r > 0$.
**Step:** Solve: $6 > 2r$, so $r < 3$. (Equivalently, $-2r > -6$, and dividing by $-2$ flips the sign to give $r < 3$.) So the series converges for $r < 3$, while for $r \ge 3$ the sizes are at least $1$ and it diverges. The cut-off is $c = 3$, with convergence on the side **below** it.

---

:: id=alternating-series-q15 kp=alternating-series-test d=3
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\, n^{p-4}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 4
**Explain:** First write the power of $n$ as a fraction: $n^{p-4} = \frac{1}{n^{4-p}}$. The sizes decrease to $0$ exactly when $4 - p > 0$, so the series converges for $p < 4$ by the alternating series test and diverges for $p \ge 4$. The cut-off is $c = 4$.
**Solution:**
**Step:** Here the power of $n$ is in the numerator, so it isn't yet in the form $\dfrac{1}{n^{k}}$ that we know how to read. Rewrite it with a negative exponent: $n^{p-4} = \dfrac{1}{n^{-(p-4)}} = \dfrac{1}{n^{4-p}}$.
**Step:** So the size of each term is $a_n = \dfrac{1}{n^{4-p}}$. By the rule for alternating p-series, the sizes decrease to $0$ exactly when the exponent $4 - p$ is positive.
**Step:** Solve $4 - p > 0$: this gives $p < 4$. For these $p$ the alternating series test gives convergence.
**Step:** Check the other side. If $p \ge 4$, then $n^{p-4} \ge 1$ for every $n$ (for example, $p = 4$ gives terms $\pm 1$), so the terms don't tend to $0$ and the series diverges. The cut-off is $c = 4$.

---

:: id=alternating-series-q16 kp=alternating-series-test d=3
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{a}\cdot n^{2a+3}}$ converges for exactly the values of $a$ on one side of a cut-off number $c$. Find $c$.

**Answer:** -1
**Explain:** Combine the powers of $n$ first: $n^{a}\cdot n^{2a+3} = n^{3a+3}$, so the size of each term is $\frac{1}{n^{3a+3}}$. It decreases to $0$ exactly when $3a + 3 > 0$, that is $a > -1$. The series converges for $a > -1$ and diverges for $a \le -1$, so $c = -1$.
**Solution:**
**Step:** The denominator is a product of two powers of $n$. Before we can use the rule for alternating p-series, we need a single power, so combine them with $n^{x}\cdot n^{y} = n^{x+y}$.
**Step:** Adding the exponents gives $a + (2a + 3) = 3a + 3$, so the size of each term is $a_n = \dfrac{1}{n^{3a+3}}$.
**Step:** The alternating series test gives convergence exactly when this exponent is positive (the sizes then decrease to $0$): $3a + 3 > 0$, so $3a > -3$ and $a > -1$.
**Step:** For $a \le -1$ the exponent is at most $0$, so every term has size at least $1$ and the series diverges by the nth-term test. The cut-off is $c = -1$. (Check with $a = 0$: the series is $\sum \frac{(-1)^n}{n^3}$, which converges, and $0 > -1$ ✓.)

---

:: id=alternating-series-q17 kp=alternating-series-test d=4
? Find all values of $p$ for which the series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{5-3p}}$ converges.

1. $p > \dfrac53$
2. $p \le \dfrac53$
3. $p < \dfrac53$
4. $p < \dfrac35$
5. The series converges for all values of $p$

**Correct:** 3
**Explain:** The size of each term, $\frac{1}{n^{5-3p}}$, decreases to $0$ exactly when $5 - 3p > 0$. Solving gives $3p < 5$, so $p < \frac53$. At $p = \frac53$ the exponent is $0$ and every term has size $1$, so the boundary is excluded. The series converges exactly for $p < \frac53$.
**Solution:**
**Step:** The size of each term is $a_n = \dfrac{1}{n^{5-3p}}$, an alternating p-series. It converges exactly when the exponent $5 - 3p$ is positive, because only then do the sizes decrease to $0$.
**Step:** Solve $5 - 3p > 0$. Adding $3p$ to both sides gives $5 > 3p$, so $p < \dfrac53$. (If you subtract $5$ instead, you get $-3p > -5$, and dividing by $-3$ **flips** the inequality, giving the same $p < \frac53$.)
**Step:** Check the boundary. At $p = \dfrac53$ the exponent is $5 - 5 = 0$, so the series is $\sum (-1)^n$, whose terms have size $1$. It diverges, so the inequality must be strict.
**Step:** Check the far side. For $p > \frac53$ the exponent is negative and the sizes grow, so the series diverges. Answer: $p < \dfrac53$.

---

:: id=alternating-series-q18 kp=alternating-series-test d=4
? Find all values of $q$ for which the series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{n^{2}}{n^{4q}}$ converges.

1. $q > \dfrac12$
2. $q \ge \dfrac12$
3. $q > 0$
4. $q < \dfrac12$
5. The series converges for all values of $q$

**Correct:** 1
**Explain:** Combine the powers first: $\frac{n^2}{n^{4q}} = \frac{1}{n^{4q-2}}$. The sizes decrease to $0$ exactly when $4q - 2 > 0$, so $q > \frac12$. At $q = \frac12$ the terms are $\pm 1$ and the series diverges, so the boundary is excluded. Answer: $q > \frac12$.
**Solution:**
**Step:** The term has a power of $n$ on the top and on the bottom. Combine them into one power before applying the alternating p-series rule: $\dfrac{n^2}{n^{4q}} = n^{2 - 4q} = \dfrac{1}{n^{4q-2}}$.
**Step:** So the size of each term is $a_n = \dfrac{1}{n^{4q-2}}$. The alternating series test gives convergence exactly when this exponent is positive, because then the sizes decrease to $0$.
**Step:** Solve $4q - 2 > 0$: $4q > 2$, so $q > \dfrac12$. A common slip is to forget the $n^2$ on top and solve $4q > 0$ instead, which gives the wrong cut-off $q > 0$.
**Step:** Check the boundary. At $q = \dfrac12$ the exponent is $0$, so the terms are $(-1)^n$, of size $1$, and the series diverges. For $q < \dfrac12$ the sizes grow. The series converges exactly for $q > \dfrac12$.

---

:: id=alternating-series-q19 kp=alternating-series-test d=5
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{\sqrt{n}}{n^{p}\cdot n^{p}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** \frac{1}{4}
**Explain:** Write everything as powers of $n$: $\frac{n^{1/2}}{n^{p}\,n^{p}} = \frac{1}{n^{2p - 1/2}}$. The sizes decrease to $0$ exactly when $2p - \frac12 > 0$, so $p > \frac14$, and then the alternating series test gives convergence. For $p \le \frac14$ the sizes don't shrink to $0$, so the series diverges. The cut-off is $c = \frac14$.
**Solution:**
**Step:** The term mixes a square root with two powers of $n$. To use the alternating p-series rule, we first need the size as a single power $\dfrac{1}{n^{k}}$. Start by writing the square root as a power: $\sqrt n = n^{1/2}$.
**Step:** Combine the bottom: $n^{p}\cdot n^{p} = n^{2p}$. Then the whole size is $\dfrac{n^{1/2}}{n^{2p}} = n^{\frac12 - 2p} = \dfrac{1}{n^{2p - \frac12}}$.
**Step:** The alternating series test needs the sizes to decrease to $0$, which for $\dfrac{1}{n^{k}}$ happens exactly when $k > 0$. So we need $2p - \dfrac12 > 0$.
**Step:** Solve: $2p > \dfrac12$, so $p > \dfrac14$. For these $p$ the series converges by the alternating series test.
**Step:** For $p \le \dfrac14$ the exponent $2p - \frac12$ is at most $0$, so every term has size at least $1$ and the series diverges by the nth-term test. The cut-off is $c = \dfrac14$. (Check with $p = 1$: the term is $\dfrac{\sqrt n}{n^2} = \dfrac{1}{n^{3/2}}$, which decreases to $0$ ✓.)

---

:: id=alternating-series-q20 kp=alternating-series-test d=4
? The series $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\,\frac{n^{p}}{n^{2p-3}}$ converges for exactly the values of $p$ on one side of a cut-off number $c$. Find $c$.

**Answer:** 3
**Explain:** Combine the powers: $\frac{n^{p}}{n^{2p-3}} = n^{p - (2p - 3)} = n^{3-p} = \frac{1}{n^{p-3}}$. The sizes decrease to $0$ exactly when $p - 3 > 0$, so the series converges for $p > 3$ by the alternating series test and diverges for $p \le 3$. The cut-off is $c = 3$.
**Solution:**
**Step:** The term is a power of $n$ divided by another power of $n$. Combine them with $\dfrac{n^x}{n^y} = n^{x-y}$, keeping the brackets around $2p - 3$ so the minus sign reaches both parts.
**Step:** The exponent is $p - (2p - 3) = p - 2p + 3 = 3 - p$. So the size of each term is $n^{3-p} = \dfrac{1}{n^{p-3}}$.
**Step:** The alternating series test gives convergence exactly when the sizes decrease to $0$, that is when the exponent on the bottom is positive: $p - 3 > 0$, so $p > 3$.
**Step:** For $p \le 3$ the sizes are $n^{3-p} \ge 1$, so the terms don't tend to $0$ and the series diverges by the nth-term test. The cut-off is $c = 3$. Dropping the brackets would give $p - 2p - 3 = -p - 3$ and the wrong cut-off $-3$, so the brackets matter.

---

:: id=alternating-series-q21 kp=alternating-series-identify d=1
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n+3}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n+3}{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{4}}$

1. I and III only
2. I, II and III
3. III only
4. I only
5. II only

**Correct:** 1
**Explain:** Look at the size of each term. In I, $\frac{1}{n+3}$ decreases to $0$, so the alternating series test gives convergence. In II, $\frac{n+3}{n} = 1 + \frac3n \to 1$, not $0$, so II diverges by the nth-term test. In III, $\frac{1}{n^4}$ decreases to $0$, so III converges. Answer: I and III only.
**Solution:**
**Step:** For each series, name the size $a_n$ and look at its limit first. If the limit isn't $0$, the series diverges by the nth-term test. If it is $0$ and $a_n$ decreases, the alternating series test gives convergence.
**Step:** Series I: $a_n = \dfrac{1}{n+3}$. The denominator grows, so $a_n$ is decreasing and tends to $0$. By the alternating series test, I **converges**. (Without the signs, $\sum \frac{1}{n+3}$ would diverge like the harmonic series; the alternation makes the difference.)
**Step:** Series II: $a_n = \dfrac{n+3}{n} = 1 + \dfrac{3}{n}$, which tends to $1$. The terms $(-1)^n a_n$ keep bouncing near $\pm 1$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^4}$ is positive, decreasing and tends to $0$, so III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q22 kp=alternating-series-identify d=1
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n+1}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, 2^{n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{3n}{n+1}$

1. I and II only
2. I only
3. I and III only
4. None of them
5. II and III only

**Correct:** 2
**Explain:** In I, the sizes $\frac{1}{\sqrt{n+1}}$ decrease to $0$, so the alternating series test gives convergence. In II, the sizes $2^n$ grow without bound, and in III, $\frac{3n}{n+1} \to 3$. In both of those the terms don't tend to $0$, so they diverge by the nth-term test. Answer: I only.
**Solution:**
**Step:** For each series, find the size $a_n$ and its limit. The nth-term test settles any series whose sizes don't tend to $0$. The alternating series test handles the ones whose sizes decrease to $0$.
**Step:** Series I: $a_n = \dfrac{1}{\sqrt{n+1}}$. The square root in the denominator grows, so $a_n$ is decreasing and tends to $0$. By the alternating series test, I **converges**.
**Step:** Series II: $a_n = 2^n$ grows without bound, so the terms $\pm 2^n$ certainly don't tend to $0$. II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{3n}{n+1}$. The top and the bottom have the same degree, so the limit is $\dfrac31 = 3 \ne 0$. III **diverges** by the nth-term test. Answer: I only.

---

:: id=alternating-series-q23 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2 + n}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n}{5^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^3}{n^2+1}$

1. I only
2. I, II and III
3. I and II only
4. II and III only
5. III only

**Correct:** 3
**Explain:** In I, the denominator $n^2 + n$ grows, so the sizes decrease to $0$ and I converges. In II, $f(x) = x5^{-x}$ has $f'(x) = 5^{-x}(1 - x\ln 5) < 0$ for $x \ge 1$, and the exponential beats $n$, so II converges too. In III, the top's degree is higher, so the sizes grow and III diverges. Answer: I and II only.
**Solution:**
**Step:** Take each series in turn: name the size $a_n$, find its limit, and if the limit is $0$ check that $a_n$ decreases.
**Step:** Series I: $a_n = \dfrac{1}{n^2 + n}$. The denominator increases with $n$ and grows without bound, so $a_n$ decreases to $0$. By the alternating series test, I **converges**.
**Step:** Series II: $a_n = \dfrac{n}{5^n}$. Exponentials beat powers, so $a_n \to 0$. To see the decrease, differentiate $f(x) = x\,5^{-x}$: $f'(x) = 5^{-x} - x\ln 5\; 5^{-x} = 5^{-x}(1 - x\ln 5)$. Since $\ln 5 \approx 1.61$, this is negative for all $x \ge 1$. So II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n^3}{n^2+1}$. The top has the higher degree, so $a_n$ grows roughly like $n$ and does not tend to $0$. III **diverges** by the nth-term test. Answer: I and II only.

---

:: id=alternating-series-q24 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,(n+1)$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{2n+5}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, e^{1/n}$

1. II only
2. II and III only
3. None of them
4. I and II only
5. I, II and III

**Correct:** 1
**Explain:** In I, the sizes $n + 1$ grow, so I diverges by the nth-term test. In II, $\frac{1}{2n+5}$ decreases to $0$, so the alternating series test gives convergence. In III, $e^{1/n}$ decreases, but towards $e^0 = 1$, not $0$, so III diverges by the nth-term test. Answer: II only.
**Solution:**
**Step:** For each series, look at the limit of the size $a_n$ first. Here two of the three fail that check straight away.
**Step:** Series I: $a_n = n + 1$ grows without bound, so the terms don't tend to $0$. I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \dfrac{1}{2n+5}$. The denominator grows, so $a_n$ decreases to $0$, and by the alternating series test II **converges**.
**Step:** Series III: $a_n = e^{1/n}$. As $n \to \infty$, $\dfrac1n \to 0$, so $a_n \to e^0 = 1$. This series is a trap: $a_n$ **is** decreasing, but towards $1$, so the terms keep a size near $1$ and III **diverges** by the nth-term test. Answer: II only.

---

:: id=alternating-series-q25 kp=alternating-series-identify d=2
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \cdot 7$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{5n}$

1. II only
2. I, II and III
3. II and III only
4. III only
5. I and III only

**Correct:** 3
**Explain:** In I, every term has size $7$, so the terms don't tend to $0$ and I diverges by the nth-term test. In II, $\frac{1}{n^2}$ decreases to $0$, so II converges. In III, $\frac{1}{5n}$ also decreases to $0$, so III converges by the alternating series test, even though $\sum \frac{1}{5n}$ on its own diverges. Answer: II and III only.
**Solution:**
**Step:** Name the size $a_n$ of each series and check its limit. Then, where the limit is $0$, check that $a_n$ decreases.
**Step:** Series I: $a_n = 7$ for every $n$, so the terms are $-7, 7, -7, \dots$ and never approach $0$. I **diverges** by the nth-term test. (Its partial sums just jump between $-7$ and $0$.)
**Step:** Series II: $a_n = \dfrac{1}{n^2}$ is positive, decreasing and tends to $0$, so II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{1}{5n}$ is positive, decreasing and tends to $0$, so III **converges** by the alternating series test. Don't be misled by the fact that $\sum \frac{1}{5n}$ (no signs) diverges: the alternation is what makes it converge. Answer: II and III only.

---

:: id=alternating-series-q26 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^n}{n\ln n}$

II. $\displaystyle\sum_{n=2}^{\infty} (-1)^n\,\frac{n}{\ln n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{1/5}}$

1. I and III only
2. III only
3. I, II and III
4. I only
5. II and III only

**Correct:** 1
**Explain:** In I, the denominator $n\ln n$ increases without bound for $n \ge 2$, so the sizes decrease to $0$ and I converges. In II, $n$ outgrows $\ln n$, so $\frac{n}{\ln n} \to \infty$ and II diverges by the nth-term test. In III, the exponent $\frac15$ is positive, so the sizes decrease to $0$ and III converges. Answer: I and III only.
**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where the limit is $0$, check the decrease. Series I and II start at $n = 2$ because $\ln 1 = 0$.
**Step:** Series I: $a_n = \dfrac{1}{n\ln n}$. For $n \ge 2$, both $n$ and $\ln n$ are positive and increasing, so their product increases without bound. So $a_n$ is positive, decreasing and tends to $0$, and I **converges** by the alternating series test.
**Step:** Series II: $a_n = \dfrac{n}{\ln n}$. Any positive power of $n$ grows faster than $\ln n$, so this ratio grows without bound (by L'Hôpital's rule, $\lim \frac{x}{\ln x} = \lim \frac{1}{1/x} = \infty$). The terms don't tend to $0$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^{1/5}}$. The exponent $\frac15$ is small but positive, so $a_n$ decreases to $0$, and III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q27 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{e^{n}}{n^{3}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2}{3^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n+1}{n^2+1}$

1. III only
2. I and III only
3. I, II and III
4. II and III only
5. II only

**Correct:** 4
**Explain:** In I, the exponential $e^n$ beats $n^3$, so the sizes grow without bound and I diverges. In II, $3^n$ beats $n^2$, so the sizes tend to $0$. They rise at first ($\frac13$ to $\frac49$) but decrease from $n = 2$ on, which is enough, so II converges. In III, $\frac{n+1}{n^2+1}$ decreases to $0$, so III converges. Answer: II and III only.
**Solution:**
**Step:** For each series, name the size $a_n$ and compare the growth of its top and bottom. When the limit is $0$, check the decrease, remembering that it only needs to hold from some point on.
**Step:** Series I: $a_n = \dfrac{e^n}{n^3}$. An exponential grows faster than any power of $n$, so $a_n \to \infty$. The terms don't tend to $0$, and I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \dfrac{n^2}{3^n} \to 0$, because the exponential wins. The first terms are $\frac13 \approx 0.33$, $\frac49 \approx 0.44$, $\frac{9}{27} \approx 0.33$, so it rises once before falling. With $f(x) = x^2 3^{-x}$, $f'(x) = x\,3^{-x}(2 - x\ln 3)$, which is negative for $x > \frac{2}{\ln 3} \approx 1.82$. So $a_n$ decreases from $n = 2$ on, and II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n+1}{n^2+1}$. The bottom has the higher degree, so $a_n \to 0$. The terms $1, \frac35, \frac25, \dots$ decrease; in general, $f(x) = \frac{x+1}{x^2+1}$ has $f'(x) = \frac{1 - 2x - x^2}{(x^2+1)^2} < 0$ for $x \ge 1$. So III **converges**. Answer: II and III only.

---

:: id=alternating-series-q28 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{\sqrt{n} + 1}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{3^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^2 + 2n}$

1. I, II and III
2. II and III only
3. II only
4. I and III only
5. None of them

**Correct:** 1
**Explain:** In all three series, the size of the term has a denominator that increases without bound: $\sqrt n + 1$, $3^n$ and $n^2 + 2n$. So each size is positive, decreasing and tends to $0$, and the alternating series test gives convergence every time. Series I converges even though $\sum \frac{1}{\sqrt n + 1}$ without the signs diverges. All three converge.
**Solution:**
**Step:** For each series, name the size $a_n$. Here every size is $\dfrac{1}{\text{something}}$, so the question is whether that "something" increases without bound. If it does, $a_n$ decreases to $0$.
**Step:** Series I: $a_n = \dfrac{1}{\sqrt n + 1}$. The denominator $\sqrt n + 1$ increases without bound, so $a_n$ decreases to $0$, and I **converges** by the alternating series test. (Without the signs it would diverge, like a p-series with $p = \frac12$.)
**Step:** Series II: $a_n = \dfrac{1}{3^n}$ decreases to $0$, so II **converges** by the alternating series test. It is also a geometric series with ratio $-\frac13$, which confirms convergence.
**Step:** Series III: $a_n = \dfrac{1}{n^2 + 2n}$. The denominator increases without bound, so $a_n$ decreases to $0$ and III **converges**. All three converge: the answer is I, II and III.

---

:: id=alternating-series-q29 kp=alternating-series-identify d=3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n}{n^2+4}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n + \sqrt{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \left(\frac{5}{4}\right)^{n}$

1. II only
2. I, II and III
3. I and II only
4. II and III only
5. I only

**Correct:** 3
**Explain:** In I, the sizes tend to $0$, and $f'(x) = \frac{4 - x^2}{(x^2+4)^2} < 0$ for $x > 2$, so they decrease from $n = 2$ on. The test applies and I converges. In II, $n + \sqrt n$ grows, so the sizes decrease to $0$ and II converges. In III, $\left(\frac54\right)^n$ grows, so III diverges by the nth-term test. Answer: I and II only.
**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where it is $0$ check that $a_n$ decreases, at least from some point on.
**Step:** Series I: $a_n = \dfrac{n}{n^2+4} \to 0$ (the bottom has the higher degree). The first terms are $\frac15 = 0.2$, $\frac28 = 0.25$, $\frac{3}{13} \approx 0.23$, so the sequence rises once. With $f(x) = \dfrac{x}{x^2+4}$, $f'(x) = \dfrac{4 - x^2}{(x^2+4)^2} < 0$ for $x > 2$. So $a_n$ decreases from $n = 2$ on, which is enough, and I **converges**.
**Step:** Series II: $a_n = \dfrac{1}{n + \sqrt n}$. Both $n$ and $\sqrt n$ increase, so the denominator increases without bound and $a_n$ decreases to $0$. II **converges** by the alternating series test.
**Step:** Series III: $a_n = \left(\dfrac54\right)^n$. The base is bigger than $1$, so $a_n$ grows without bound and the terms don't tend to $0$. III **diverges** by the nth-term test. Answer: I and II only.

---

:: id=alternating-series-q30 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2+1}{2n^2}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\sqrt{n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(1 + \frac{1}{n}\right)^{n}$

1. III only
2. I and III only
3. None of them
4. I only
5. I, II and III

**Correct:** 3
**Explain:** In each series the sizes fail to tend to $0$. In I, $\frac{n^2+1}{2n^2} \to \frac12$. In II, $\sqrt n \to \infty$. In III, $\left(1 + \frac1n\right)^n \to e \approx 2.718$. So all three diverge by the nth-term test, however the signs alternate. None of them converge.
**Solution:**
**Step:** For each series, find the limit of the size $a_n$. If it isn't $0$, the series diverges by the nth-term test, and the alternating signs can't rescue it.
**Step:** Series I: $a_n = \dfrac{n^2+1}{2n^2}$. The top and the bottom have the same degree, so divide by $n^2$: $\dfrac{1 + \frac{1}{n^2}}{2} \to \dfrac12$. Not $0$, so I **diverges**.
**Step:** Series II: $a_n = \sqrt n$ grows without bound. The terms get bigger, not smaller, so II **diverges**.
**Step:** Series III: $a_n = \left(1 + \dfrac1n\right)^n$. This is the limit that defines $e$: $a_1 = 2$, $a_2 = 2.25$, $a_3 \approx 2.37$, and $a_n \to e \approx 2.718$. It isn't $0$ (it even increases), so III **diverges**.
**Step:** All three diverge, so none of them converge. Each one fails the very first check, so the decrease condition never needs to be examined.

---

:: id=alternating-series-q31 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{\sqrt{n}}{n+3}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n!}{2^{n}}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \arctan n$

1. I only
2. I and II only
3. I and III only
4. None of them
5. II and III only

**Correct:** 1
**Explain:** In I, $\frac{\sqrt n}{n+3} \to 0$, and $f'(x) = \frac{3 - x}{2\sqrt x\,(x+3)^2} < 0$ for $x > 3$, so the sizes decrease from $n = 3$ on and I converges. In II, factorials beat exponentials, so $\frac{n!}{2^n} \to \infty$ and II diverges. In III, $\arctan n \to \frac{\pi}{2}$, so III diverges. Answer: I only.
**Solution:**
**Step:** For each series, name the size $a_n$, find its limit, and where the limit is $0$, check for a decrease from some point on.
**Step:** Series I: $a_n = \dfrac{\sqrt n}{n+3}$. The bottom grows like $n$ and the top like $\sqrt n$, so $a_n \approx \dfrac{1}{\sqrt n} \to 0$. The early terms rise ($a_1 = 0.25$, $a_2 \approx 0.28$, $a_3 \approx 0.29$), so check the derivative of $f(x) = \dfrac{x^{1/2}}{x+3}$: $f'(x) = \dfrac{\frac{1}{2}x^{-1/2}(x+3) - x^{1/2}}{(x+3)^2} = \dfrac{3 - x}{2\sqrt x\,(x+3)^2}$.
**Step:** This derivative is negative for $x > 3$, so $a_n$ decreases from $n = 3$ on. Together with $a_n \to 0$, the alternating series test applies, and I **converges**.
**Step:** Series II: $a_n = \dfrac{n!}{2^n}$. Factorials grow faster than exponentials (each new factor $n+1$ eventually beats the factor $2$), so $a_n \to \infty$ and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \arctan n$ increases towards $\dfrac{\pi}{2} \approx 1.57$, not $0$, so III **diverges** by the nth-term test. Answer: I only.

---

:: id=alternating-series-q32 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\cos\!\left(\frac{1}{n}\right)$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\sin\!\left(\frac{1}{n}\right)$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^2}{e^{n}}$

1. II only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 3
**Explain:** In I, $\cos(\frac1n) \to \cos 0 = 1$, so I diverges by the nth-term test. In II, $\frac1n$ shrinks towards $0$ and $\sin$ is increasing near $0$, so $\sin(\frac1n)$ decreases to $\sin 0 = 0$, and II converges. In III, $e^n$ beats $n^2$, and $f'(x) = xe^{-x}(2 - x) < 0$ for $x > 2$, so III converges. Answer: II and III only.
**Solution:**
**Step:** For each series, name the size $a_n$ and its limit. The first two series look alike, but the cosine and the sine behave very differently near $0$.
**Step:** Series I: $a_n = \cos\!\left(\dfrac1n\right)$. Since $\dfrac1n \to 0$ and $\cos$ is continuous, $a_n \to \cos 0 = 1$. The sizes don't tend to $0$, so I **diverges** by the nth-term test.
**Step:** Series II: $a_n = \sin\!\left(\dfrac1n\right)$. The inputs $\dfrac1n$ lie in $(0, 1]$ and decrease, and $\sin$ is positive and increasing on $[0, 1]$, so $a_n$ is positive and decreasing. Its limit is $\sin 0 = 0$, so II **converges** by the alternating series test.
**Step:** Series III: $a_n = \dfrac{n^2}{e^n} \to 0$, since the exponential wins. With $f(x) = x^2e^{-x}$, $f'(x) = 2xe^{-x} - x^2e^{-x} = xe^{-x}(2 - x)$, which is negative for $x > 2$. So $a_n$ decreases from $n = 2$ on (the terms are $0.37$, $0.54$, $0.45$, …), and III **converges**. Answer: II and III only.

---

:: id=alternating-series-q33 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{5^{n}}{n!}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{2n+1}{3n-1}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n}{n^{0.01}}$

1. I and III only
2. III only
3. I only
4. I, II and III
5. II and III only

**Correct:** 1
**Explain:** In I, the ratio $\frac{a_{n+1}}{a_n} = \frac{5}{n+1}$ is at most $1$ from $n = 4$ on, and factorials beat exponentials, so the sizes eventually decrease to $0$ and I converges. In II, $\frac{2n+1}{3n-1} \to \frac23$, so II diverges. In III, the exponent $0.01$ is tiny but positive, so the sizes still decrease to $0$ and III converges. Answer: I and III only.
**Solution:**
**Step:** For each series, name the size $a_n$ and its limit. Then, for the ones that tend to $0$, check for a decrease from some point on.
**Step:** Series I: $a_n = \dfrac{5^n}{n!}$. The ratio of consecutive terms is $\dfrac{a_{n+1}}{a_n} = \dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^n} = \dfrac{5}{n+1}$. It is bigger than $1$ for $n \le 3$ (the terms rise: $5, 12.5, 20.8, 26.0$) and at most $1$ from $n = 4$ on, so the terms never rise again after that. The factorial beats the exponential, so $a_n \to 0$, and I **converges** by the alternating series test.
**Step:** Series II: $a_n = \dfrac{2n+1}{3n-1}$. The top and the bottom have the same degree, so $a_n \to \dfrac23 \ne 0$, and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{n^{0.01}}$. The exponent is positive, so $n^{0.01}$ increases without bound (very slowly) and $a_n$ decreases to $0$. III **converges** by the alternating series test. Answer: I and III only.

---

:: id=alternating-series-q34 kp=alternating-series-identify d=4
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\sqrt{n+1} - \sqrt{n}\right)$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\sqrt{n^2+n} - n\right)$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n \ln n$

1. I and II only
2. I only
3. None of them
4. II only
5. I and III only

**Correct:** 2
**Explain:** Rationalise to see the sizes. In I, $\sqrt{n+1} - \sqrt n = \frac{1}{\sqrt{n+1} + \sqrt n}$, which decreases to $0$, so I converges. In II, $\sqrt{n^2+n} - n = \frac{n}{\sqrt{n^2+n} + n} \to \frac12$, so II diverges. In III, $\ln n$ grows, so III diverges. Answer: I only.
**Solution:**
**Step:** Series I and II have sizes written as differences of square roots, which hides how big they are. Multiply by the conjugate over itself to rewrite each one as a fraction.
**Step:** Series I: $\sqrt{n+1} - \sqrt n = \dfrac{(\sqrt{n+1} - \sqrt n)(\sqrt{n+1} + \sqrt n)}{\sqrt{n+1} + \sqrt n} = \dfrac{1}{\sqrt{n+1} + \sqrt n}$. The denominator increases without bound, so the size decreases to $0$, and I **converges** by the alternating series test.
**Step:** Series II: $\sqrt{n^2+n} - n = \dfrac{(n^2 + n) - n^2}{\sqrt{n^2+n} + n} = \dfrac{n}{\sqrt{n^2+n} + n}$. Divide the top and the bottom by $n$: $\dfrac{1}{\sqrt{1 + \frac1n} + 1} \to \dfrac{1}{2}$. The sizes tend to $\frac12$, so II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \ln n$ (and $\ln 1 = 0$) grows without bound, so the terms don't tend to $0$ and III **diverges**. Answer: I only.

---

:: id=alternating-series-q35 kp=alternating-series-identify d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=3}^{\infty} (-1)^n\,\frac{\ln n}{n}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\, n^{1/n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\left(\frac{n}{n+1}\right)^{n}$

1. I only
2. I and III only
3. I, II and III
4. None of them
5. II and III only

**Correct:** 1
**Explain:** In I, $\frac{\ln n}{n} \to 0$ and $f'(x) = \frac{1 - \ln x}{x^2} < 0$ for $x > e$, so from $n = 3$ the sizes decrease to $0$ and I converges. In II, $n^{1/n} = e^{(\ln n)/n} \to e^0 = 1$. In III, $\left(\frac{n}{n+1}\right)^n = \frac{1}{(1 + \frac1n)^n} \to \frac1e$. Neither of those is $0$, so II and III diverge. Answer: I only.
**Solution:**
**Step:** Each size $a_n$ here needs some care, and two of them are limits of the form $1^{\infty}$ or $\infty^0$. Rewrite those with exponentials or with the limit that defines $e$.
**Step:** Series I: $a_n = \dfrac{\ln n}{n}$. Powers of $n$ outgrow $\ln n$, so $a_n \to 0$. With $f(x) = \dfrac{\ln x}{x}$, the quotient rule gives $f'(x) = \dfrac{1 - \ln x}{x^2}$, which is negative once $\ln x > 1$, that is $x > e \approx 2.72$. The series starts at $n = 3$, so the sizes are decreasing from the start.
**Step:** So in Series I the sizes are positive, decreasing and tend to $0$, and I **converges** by the alternating series test.
**Step:** Series II: write $n^{1/n} = e^{\frac{\ln n}{n}}$. The exponent $\dfrac{\ln n}{n} \to 0$ (as in Series I), so $a_n \to e^0 = 1$. The sizes don't tend to $0$, so II **diverges** by the nth-term test.
**Step:** Series III: flip the fraction inside: $\left(\dfrac{n}{n+1}\right)^n = \dfrac{1}{\left(\frac{n+1}{n}\right)^n} = \dfrac{1}{\left(1 + \frac1n\right)^n} \to \dfrac{1}{e} \approx 0.37$. Not $0$, so III **diverges**.
**Step:** Only Series I converges, so the answer is **I only**. Series III is the tempting one: its sizes do decrease, but towards $\frac1e$, not $0$.

---

:: id=alternating-series-q36 kp=alternating-series-identify d=5
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n^{10}}{1.1^{n}}$

II. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{1.1^{n}}{n^{10}}$

III. $\displaystyle\sum_{n=3}^{\infty} \frac{(-1)^n}{\ln(\ln n)}$

1. II only
2. I, II and III
3. III only
4. I and III only
5. I only

**Correct:** 4
**Explain:** An exponential, even $1.1^n$, eventually beats any power such as $n^{10}$. So in I the sizes tend to $0$, and they decrease once $(1 + \frac1n)^{10} < 1.1$ (from about $n = 105$), so I converges. In II the same fact makes the sizes grow without bound, so II diverges. In III, $\ln(\ln n)$ increases without bound, so the sizes decrease to $0$ and III converges. Answer: I and III only.
**Solution:**
**Step:** Series I and II are reciprocals of each other, so they behave in opposite ways. The key fact is the growth order: any exponential $b^n$ with $b > 1$ eventually beats any power $n^k$, however small $b - 1$ is and however large $k$ is.
**Step:** Series I: $a_n = \dfrac{n^{10}}{1.1^n}$. By the growth fact, $a_n \to 0$, although the terms grow enormously at first. To see that they eventually decrease, use the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{1}{1.1}\left(1 + \dfrac1n\right)^{10}$. This is below $1$ once $\left(1 + \dfrac1n\right)^{10} < 1.1$, which holds for all large $n$ (about $n \ge 105$).
**Step:** So in Series I the sizes decrease from some point on and tend to $0$. Only the tail matters for the alternating series test, so I **converges**.
**Step:** Series II: $a_n = \dfrac{1.1^n}{n^{10}}$ is the reciprocal of Series I's size, so it grows without bound. The terms don't tend to $0$, and II **diverges** by the nth-term test.
**Step:** Series III: $a_n = \dfrac{1}{\ln(\ln n)}$. For $n \ge 3$, $\ln n > 1$, so $\ln(\ln n) > 0$. It increases (it is $\ln$ of an increasing function) and grows without bound, although extremely slowly. So $a_n$ is positive and decreases to $0$, and III **converges** by the alternating series test.
**Step:** Answer: **I and III only**. The test only cares that the sizes eventually decrease to $0$, not how long that takes.
