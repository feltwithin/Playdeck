---
topic: alternating-series
title: The Alternating Series Test
order: 27
kps:
  - key: alternating-series-test
    title: Proving convergence of an alternating series
    prerequisites: [infinite-series-basics/partial-sums-and-convergence, geometric-and-monotonic-sequences/monotonic-by-derivative, divergence-and-p-series/nth-term-test]
  - key: alternating-series-test-fails
    title: What to conclude when the alternating series test hypotheses fail
    prerequisites: [alternating-series-test]
mistakes:
  terms-not-to-zero: "The test needs $b_n \\to 0$. Check the limit of the unsigned terms first; if it is not $0$ the series diverges."
  not-decreasing-missed: "The unsigned terms must eventually decrease. Compare $b_{n+1}$ with $b_n$ or differentiate."
  failure-means-divergence: "When the test's conditions fail, the test says nothing by itself. Use the nth-term test or another test to decide."
  sign-alternation-assumed: "The factor $(-1)^n$ makes the signs alternate, but the test is about the size sequence $b_n$ that multiplies it."
  nth-term-converse-slip: "Terms tending to $0$ alone does not give convergence. The terms also need to be eventually decreasing."
  combined-series-misread: "Split into simpler series when possible. A convergent plus a divergent series diverges."
---

# Lesson: full
:: id=alternating-series-lesson minutes=18 title="The alternating series test"

## Series whose signs alternate
:: role=tutorial

An **alternating series** has terms that alternate in sign, so it can be written $\sum (-1)^n b_n$ or $\sum (-1)^{n+1} b_n$ with $b_n > 0$. The partial sums step up and down, each time by a smaller amount if the $b_n$ shrink, and they close in on a limit.

**Alternating series test.** If $b_n > 0$,

1. $b_n \to 0$, and
2. $b_n$ is (eventually) decreasing,

then $\sum (-1)^n b_n$ converges. Both conditions are needed. Check the first with a limit, the second with $b_{n+1} \le b_n$ or a derivative, and remember that "eventually" is enough: only a tail of the sequence needs to decrease.

---

## Example: checking both conditions
:: role=example kp=alternating-series-test

Does $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{n}{n^{2} + 9}$ converge?

Here $b_n = \dfrac{n}{n^2 + 9}$.

1. $b_n \to 0$ since the denominator has the higher degree.
2. With $f(x) = \dfrac{x}{x^2+9}$, $f'(x) = \dfrac{9 - x^2}{(x^2+9)^2} < 0$ for $x > 3$, so $b_n$ decreases from $n = 3$ on.

Both conditions hold, so the series converges.

---

:: role=check kp=alternating-series-test id=alternating-series-test-lesson-check-1
? Which statement correctly applies the alternating series test to $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{\sqrt{n+4}}$?

1. $b_n = \dfrac{1}{\sqrt{n+4}} \to 0$ and decreases, so it converges
2. It diverges, since $\sum \dfrac{1}{\sqrt{n+4}}$ diverges {mistake=sign-alternation-assumed}
3. It diverges, since $b_n$ does not tend to $0$ {mistake=terms-not-to-zero}
4. It converges, since $b_n \to 0$ (no need to check more) {mistake=nth-term-converse-slip}
5. It is inconclusive, since $b_n$ is not a p-series {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $b_n = (n + 4)^{-1/2}$ tends to $0$ and is decreasing, so the test gives convergence.

---

:: role=check kp=alternating-series-test id=alternating-series-test-lesson-check-1b
? For $b_n = \dfrac{\ln n}{n}$, find the smallest $N$ such that $b_{n+1} < b_n$ for all $n \ge N$.

**Answer:** 3
**Explain:** $f(x) = \dfrac{\ln x}{x}$ has $f'(x) = \dfrac{1 - \ln x}{x^2} < 0$ for $x > e \approx 2.72$. Numerically $b_2 \approx 0.347 < b_3 \approx 0.366 > b_4 \approx 0.347$, so the decrease starts at $n = 3$.

---

## When the conditions fail
:: role=tutorial

If a hypothesis of the test fails, **the test itself does not conclude divergence**. What to do depends on which condition failed:

- If $b_n \not\to 0$, the terms $(-1)^n b_n$ do not tend to $0$ either, so the series **diverges** by the nth-term test.
- If $b_n \to 0$ but is not eventually decreasing, the alternating series test is silent. Rewrite or split the series, or use another test, to decide.

---

## Example: a series that is not monotone
:: role=example kp=alternating-series-test-fails

Decide $\displaystyle\sum_{n=2}^{\infty} (-1)^{n} \frac{n + (-1)^n}{n^{2}}$.

The unsigned terms $\dfrac{n + (-1)^n}{n^2}$ tend to $0$ but are not decreasing ($n = 3$: $\tfrac29$, $n = 4$: $\tfrac5{16}$). So the test does not apply directly.

Split the term: $(-1)^n\dfrac{n + (-1)^n}{n^2} = \dfrac{(-1)^n}{n} + \dfrac{1}{n^2}$. The first piece is an alternating series with $b_n = 1/n$ (converges); the second is a p-series with $p = 2$ (converges). A sum of two convergent series converges.

---

:: role=check kp=alternating-series-test-fails id=alternating-series-test-fails-lesson-check-1
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{2n}{3n + 1}$?

1. It diverges, because the unsigned terms tend to $\tfrac23 \ne 0$
2. It converges, because the signs alternate {mistake=sign-alternation-assumed}
3. It converges, because the unsigned terms are bounded {mistake=nth-term-converse-slip}
4. It is inconclusive, because the test fails {mistake=failure-means-divergence}
5. It converges, since $b_n$ is increasing to $\tfrac23$ {mistake=not-decreasing-missed}

**Correct:** 1
**Explain:** $b_n \to \tfrac23$, so $(-1)^n b_n$ does not tend to $0$ and the series diverges.

---

:: role=check kp=alternating-series-test-fails id=alternating-series-test-fails-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \frac{3n^{2} + 1}{n^{2} + 7}$, the limit of the unsigned terms of $\displaystyle\sum (-1)^{n}\frac{3n^{2}+1}{n^{2}+7}$.

**Answer:** 3
**Explain:** The degrees match: $3/1 = 3 \ne 0$, so the series diverges.

---

# Lesson: recap
:: id=alternating-series-recap minutes=4

## Recap
:: role=tutorial

For $\sum (-1)^n b_n$: if $b_n \to 0$ and $b_n$ is eventually decreasing, it converges. If $b_n \not\to 0$ it diverges (nth-term test). If $b_n \to 0$ but not decreasing, the test is silent: split or use another test.

---

## The test
:: role=example kp=alternating-series-test

$\sum \dfrac{(-1)^n}{n + 2}$: $b_n \to 0$ and decreases, so it converges.

---

## Failure
:: role=example kp=alternating-series-test-fails

$\sum (-1)^n\dfrac{n}{n+1}$: $b_n \to 1 \ne 0$, so it diverges.

---

# Practice

:: id=alternating-series-test-01 kp=alternating-series-test d=1
? Does the alternating harmonic series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$ converge?

1. Yes, by the alternating series test
2. No, because $\sum \tfrac1n$ diverges {mistake=sign-alternation-assumed}
3. No, because $b_n$ is not decreasing {mistake=not-decreasing-missed}
4. Yes, because $\tfrac1n \to 0$ is enough {mistake=nth-term-converse-slip}
5. No, because the terms are positive {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** $b_n = \tfrac1n$ tends to $0$ and decreases.

---

:: id=alternating-series-test-02 kp=alternating-series-test d=1
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{\sqrt{n}}$ converge?

1. Yes, by the alternating series test
2. No, because $\sum n^{-1/2}$ diverges {mistake=sign-alternation-assumed}
3. No, because $b_n \not\to 0$ {mistake=terms-not-to-zero}
4. No, because the series is not geometric {mistake=failure-means-divergence}
5. Inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $b_n = n^{-1/2}$ tends to $0$ and decreases, so the series converges (conditionally).

---

:: id=alternating-series-test-03 kp=alternating-series-test d=1
? Find $\displaystyle\lim_{n\to\infty} b_n$ for $b_n = \dfrac{1}{n + 3}$, the unsigned terms of $\displaystyle\sum (-1)^{n} b_n$.

**Answer:** 0
**Explain:** The denominator grows without bound, so $b_n \to 0$.

---

:: id=alternating-series-test-04 kp=alternating-series-test d=2
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{2n + 3}$ converge?

1. Yes, since $b_n \to 0$ and decreases
2. No, since $\sum \dfrac{1}{2n+3}$ diverges {mistake=sign-alternation-assumed}
3. No, since $b_n$ is increasing {mistake=not-decreasing-missed}
4. No, since $b_n \to \tfrac12$ {mistake=terms-not-to-zero}
5. Inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $b_n = \dfrac{1}{2n+3}$ is decreasing and tends to $0$.

---

:: id=alternating-series-test-05 kp=alternating-series-test d=2
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n!}$ converge?

1. Yes, since $b_n = \tfrac{1}{n!}$ tends to $0$ and decreases
2. No, since $n!$ is not a power {mistake=failure-means-divergence}
3. No, since $b_n \to 1$ {mistake=terms-not-to-zero}
4. Inconclusive, since $b_n$ is not monotone {mistake=not-decreasing-missed}
5. No, since factorials grow too fast {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** $\dfrac{1}{(n+1)!} < \dfrac{1}{n!}$ and $\dfrac{1}{n!} \to 0$.

---

:: id=alternating-series-test-06 kp=alternating-series-test d=2
? Does $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^{n}}{(n+1)^{2/3}}$ converge?

1. Yes, since $b_n \to 0$ and decreases
2. No, since $p = \tfrac23 \le 1$ {mistake=sign-alternation-assumed}
3. No, since $b_n \not\to 0$ {mistake=terms-not-to-zero}
4. No, since the first term is $1$ {mistake=failure-means-divergence}
5. Inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** The alternating series test needs only $b_n \downarrow 0$, and $p = \tfrac23$ only matters for $\sum b_n$, not for $\sum (-1)^n b_n$.

---

:: id=alternating-series-test-07 kp=alternating-series-test d=3
? For $b_n = \dfrac{n}{n^{2} + 16}$, find the smallest $N$ such that $b_{n+1} < b_n$ for all $n \ge N$.

**Answer:** 4
**Explain:** $f'(x) = \dfrac{16 - x^2}{(x^2+16)^2} < 0$ for $x > 4$, and $b_4 = \tfrac{4}{32} = 0.125 > b_5 = \tfrac{5}{41} \approx 0.122$, while $b_3 = \tfrac{3}{25} = 0.12 < b_4$.
**Solution:**
**Step:** The sign of $f'$ is that of $16 - x^2$, negative for $x > 4$.
**Step:** At $x = 4$ the derivative is $0$ and the sequence peaks: $b_3 = 0.12 < b_4 = 0.125$.
**Step:** From $n = 4$ on each term is smaller than the last: $N = 4$.

---

:: id=alternating-series-test-08 kp=alternating-series-test d=3
? Does $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{n}{n^{2} + 1}$ converge?

1. Yes: $b_n \to 0$ and $b_n$ is decreasing
2. No: $\sum \dfrac{n}{n^2+1}$ diverges {mistake=sign-alternation-assumed}
3. No: $b_n \to 1$ {mistake=terms-not-to-zero}
4. No: $b_n$ is increasing {mistake=not-decreasing-missed}
5. Inconclusive: $b_n$ is not monotone from $n = 1$ {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $f'(x) = \dfrac{1 - x^2}{(x^2+1)^2} \le 0$ for $x \ge 1$ and $b_n \to 0$.

---

:: id=alternating-series-test-09 kp=alternating-series-test d=3
? Does $\displaystyle\sum_{n=3}^{\infty} (-1)^{n} \frac{\ln n}{n}$ converge?

1. Yes: $b_n \to 0$ and decreases for $n \ge 3$
2. No: $\ln n \to \infty$ {mistake=terms-not-to-zero}
3. No: $\sum \dfrac{\ln n}{n}$ diverges {mistake=sign-alternation-assumed}
4. Inconclusive: $b_n$ is not monotone {mistake=not-decreasing-missed}
5. No: $b_n \to 1$ {mistake=terms-not-to-zero}

**Correct:** 1
**Explain:** $\dfrac{\ln n}{n} \to 0$ and $f'(x) = \dfrac{1 - \ln x}{x^2} < 0$ for $x > e$, so $b_n$ decreases for $n \ge 3$.

---

:: id=alternating-series-test-10 kp=alternating-series-test d=3
? For $b_n = \dfrac{\ln n}{n}$, what is the smallest $N$ with $b_{n+1} < b_n$ for all $n \ge N$?

**Answer:** 3
**Explain:** $b_2 \approx 0.3466$, $b_3 \approx 0.3662$, $b_4 \approx 0.3466$: the sequence rises once and then falls from $n = 3$.

---

:: id=alternating-series-test-11 kp=alternating-series-test d=3
? Does $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{n}{2^{n}}$ converge?

1. Yes: $b_n \to 0$ and $b_n$ is non-increasing
2. No: $b_n$ is increasing at $n = 1$ {mistake=not-decreasing-missed}
3. No: $b_n \to \tfrac12$ {mistake=terms-not-to-zero}
4. Inconclusive {mistake=failure-means-divergence}
5. No: $2^n$ is not a power of $n$ {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $\dfrac{b_{n+1}}{b_n} = \dfrac{n+1}{2n} \le 1$ and $b_n \to 0$ (exponentials beat powers).

---

:: id=alternating-series-test-12 kp=alternating-series-test d=4
? Does $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{\sqrt{n}}{n + 5}$ converge?

1. Yes: $b_n \to 0$ and $b_n$ decreases for $n \ge 5$
2. No: $\sum \dfrac{\sqrt n}{n+5}$ diverges {mistake=sign-alternation-assumed}
3. No: $b_n$ is increasing {mistake=not-decreasing-missed}
4. No: $b_n \to 1$ {mistake=terms-not-to-zero}
5. Inconclusive: $b_n$ is not monotone for $n < 5$ {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $\dfrac{\sqrt n}{n+5} \to 0$ and $f'(x) = \dfrac{5 - x}{2\sqrt{x}\,(x+5)^2} < 0$ for $x > 5$. Only a tail needs to decrease.

---

:: id=alternating-series-test-13 kp=alternating-series-test d=4
? For $b_n = \dfrac{\sqrt{n}}{n + 5}$, find the smallest $N$ such that $b_{n+1} < b_n$ for all $n \ge N$.

**Answer:** 5
**Explain:** $f' < 0$ for $x > 5$ and $f'(5) = 0$. Check $b_4 \approx 0.2222 < b_5 \approx 0.2236 > b_6 \approx 0.2227$.
**Solution:**
**Step:** $f'(x) = \dfrac{5 - x}{2\sqrt x\,(x + 5)^2}$ changes sign at $x = 5$.
**Step:** $b_4 = \tfrac{2}{9} \approx 0.2222$, $b_5 = \tfrac{\sqrt5}{10} \approx 0.2236$, $b_6 = \tfrac{\sqrt6}{11} \approx 0.2227$.
**Step:** The decrease starts at $n = 5$.

---

:: id=alternating-series-test-14 kp=alternating-series-test d=4
? For how many integers $p$ with $-2 \le p \le 3$ does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p}}$ converge?

**Answer:** 3
**Explain:** We need $b_n = n^{-p} \to 0$ and decreasing, so $p > 0$: $p \in \{1, 2, 3\}$.
**Solution:**
**Step:** For $p \le 0$ the terms $n^{-p}$ do not tend to $0$, so the series diverges.
**Step:** For $p > 0$, $n^{-p} \downarrow 0$ and the test applies.
**Step:** In the range the positive integers are $1, 2, 3$.

---

:: id=alternating-series-test-15 kp=alternating-series-test d=4
? Does $\displaystyle\sum_{n=2}^{\infty} \frac{(-1)^{n}}{\ln n}$ converge?

1. Yes: $b_n = \dfrac{1}{\ln n} \to 0$ and decreases
2. No: $\dfrac{1}{\ln n} \ge \dfrac{1}{n}$, so it diverges {mistake=sign-alternation-assumed}
3. No: $b_n \to 1$ {mistake=terms-not-to-zero}
4. Inconclusive: $\ln n$ is not a power {mistake=failure-means-divergence}
5. No: $b_n$ is increasing {mistake=not-decreasing-missed}

**Correct:** 1
**Explain:** $\ln n$ increases to $\infty$, so $\dfrac{1}{\ln n}$ decreases to $0$. Comparison with $\sum \tfrac1n$ shows $\sum \dfrac{1}{\ln n}$ diverges, but the signs make the alternating version converge.

---

:: id=alternating-series-test-16 kp=alternating-series-test d=5
? For integer $k \ge 0$, find the largest $k$ for which the alternating series test proves convergence of $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{n^{k}}{n^{2} + 1}$.

**Answer:** 1
**Explain:** For $k \le 1$ the unsigned terms tend to $0$ (and decrease eventually); at $k = 2$ they tend to $1$, so the series diverges.
**Solution:**
**Step:** $\dfrac{n^k}{n^2+1} \to 0$ exactly when $k < 2$.
**Step:** For $k = 0$ and $k = 1$, the terms are eventually decreasing ($\tfrac{1}{n^2+1}$ and $\tfrac{n}{n^2+1}$).
**Step:** For $k = 2$ the limit is $1 \ne 0$. The largest working $k$ is $1$.

---

:: id=alternating-series-test-fails-01 kp=alternating-series-test-fails d=1
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} \frac{n}{n + 1}$?

1. It diverges, because $\dfrac{n}{n+1} \to 1 \ne 0$
2. It converges, because the signs alternate {mistake=sign-alternation-assumed}
3. It converges, because $\dfrac{n}{n+1} < 1$ {mistake=nth-term-converse-slip}
4. It is inconclusive {mistake=failure-means-divergence}
5. It converges to $-1$ {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** The unsigned terms do not tend to $0$, so neither do the signed terms.

---

:: id=alternating-series-test-fails-02 kp=alternating-series-test-fails d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{n}{n+1}$.

**Answer:** 1
**Explain:** The degrees match with leading coefficients $1$ and $1$.

---

:: id=alternating-series-test-fails-03 kp=alternating-series-test-fails d=2
? What happens to $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\cdot 3$?

1. It diverges, because the terms do not tend to $0$
2. It converges to $0$, because the terms cancel in pairs {mistake=sign-alternation-assumed}
3. It converges, by the alternating series test {mistake=nth-term-converse-slip}
4. It converges to $-3$ {mistake=sign-alternation-assumed}
5. It is inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** The terms are $-3, 3, -3, \dots$ which do not tend to $0$, so the series diverges. The partial sums alternate $-3, 0, -3, 0, \dots$.

---

:: id=alternating-series-test-fails-04 kp=alternating-series-test-fails d=2
? What happens to $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\left(1 + \frac{1}{n}\right)$?

1. It diverges, because the unsigned terms tend to $1$
2. It converges, because $1 + \tfrac1n$ decreases {mistake=nth-term-converse-slip}
3. It converges, by the alternating series test {mistake=terms-not-to-zero}
4. It converges to $0$ {mistake=sign-alternation-assumed}
5. It is inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $1 + \tfrac1n$ decreases, but its limit is $1$, not $0$. The test needs the limit to be $0$.

---

:: id=alternating-series-test-fails-05 kp=alternating-series-test-fails d=2
? What happens to $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n^{2}}{n^{2} + 3}$?

1. It diverges, because the unsigned terms tend to $1$
2. It converges, since $\dfrac{n^2}{n^2+3}$ increases to $1$ {mistake=not-decreasing-missed}
3. It converges, since the signs alternate {mistake=sign-alternation-assumed}
4. It is inconclusive {mistake=failure-means-divergence}
5. It converges to $0$ {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** $\dfrac{n^2}{n^2+3} \to 1 \ne 0$.

---

:: id=alternating-series-test-fails-06 kp=alternating-series-test-fails d=3
? $\sum (-1)^{n} b_n$ has $b_n \to 0$ but $b_n$ is **not** decreasing. What can be said?

1. The alternating series test does not apply; the series may converge or diverge
2. The series diverges {mistake=failure-means-divergence}
3. The series converges {mistake=nth-term-converse-slip}
4. The series converges conditionally {mistake=nth-term-converse-slip}
5. The series diverges by the nth-term test {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** The test's conditions are sufficient, not necessary. When the monotonicity hypothesis fails you need another argument.

---

:: id=alternating-series-test-fails-07 kp=alternating-series-test-fails d=3
? What happens to $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\cos\!\left(\frac{1}{n}\right)$?

1. It diverges, because $\cos(1/n) \to 1 \ne 0$
2. It converges, because $\cos(1/n)$ is decreasing {mistake=nth-term-converse-slip}
3. It converges, because $|\cos| \le 1$ {mistake=terms-not-to-zero}
4. It converges to $-1$ {mistake=sign-alternation-assumed}
5. It is inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $\cos(1/n) \to \cos 0 = 1 \ne 0$, so the terms do not tend to $0$.

---

:: id=alternating-series-test-fails-08 kp=alternating-series-test-fails d=2
? What happens to $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n^{2}}{n^{2} + 3}$ compared with $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n^{2} + 3}$?

1. The first diverges, the second converges
2. Both converge {mistake=terms-not-to-zero}
3. Both diverge {mistake=sign-alternation-assumed}
4. The first converges, the second diverges {mistake=not-decreasing-missed}
5. Both are inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** The first has unsigned terms tending to $1$ (diverges). The second has $b_n \to 0$ and eventually decreasing (converges).

---

:: id=alternating-series-test-fails-09 kp=alternating-series-test-fails d=3
? For which value of $c$ do the unsigned terms of $\displaystyle\sum (-1)^{n}\frac{cn + 1}{n + 2}$ tend to $0$?

**Answer:** 0
**Explain:** $\dfrac{cn + 1}{n + 2} \to c$, which is $0$ only for $c = 0$.

---

:: id=alternating-series-test-fails-10 kp=alternating-series-test-fails d=2
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{3n + 1}$?

1. It diverges, because the unsigned terms tend to $\tfrac13$
2. It converges, because the terms are below $\tfrac13$ {mistake=nth-term-converse-slip}
3. It converges, since $\tfrac13$ is finite {mistake=nth-term-converse-slip}
4. It is inconclusive {mistake=failure-means-divergence}
5. It converges to $\tfrac13$ {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** $\dfrac{n}{3n+1} \to \dfrac13 \ne 0$.

---

:: id=alternating-series-test-fails-11 kp=alternating-series-test-fails d=4
? Decide $\displaystyle\sum_{n=2}^{\infty} (-1)^{n}\,\dfrac{n + (-1)^{n}}{n^{2}}$. The unsigned terms tend to $0$ but are not decreasing.

1. It converges: it splits as $\sum \dfrac{(-1)^n}{n} + \sum \dfrac{1}{n^2}$, both convergent
2. It diverges, because the alternating series test fails {mistake=failure-means-divergence}
3. It diverges, because $\sum \dfrac{1}{n^2}$ is positive {mistake=combined-series-misread}
4. It converges, because the terms tend to $0$ {mistake=nth-term-converse-slip}
5. It converges to $0$ {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** $(-1)^n \dfrac{n + (-1)^n}{n^2} = \dfrac{(-1)^n}{n} + \dfrac{1}{n^2}$. Alternating harmonic converges and the p-series converges.

---

:: id=alternating-series-test-fails-12 kp=alternating-series-test-fails d=3
? What is true of $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\sin n$?

1. It diverges: $\sin n$ does not tend to $0$, so the terms do not
2. It converges, because $|\sin n| \le 1$ {mistake=terms-not-to-zero}
3. It converges, by the alternating series test {mistake=sign-alternation-assumed}
4. It converges to $0$ {mistake=sign-alternation-assumed}
5. It is inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** $\sin n$ keeps oscillating and has no limit, so $(-1)^n \sin n$ does not tend to $0$.

---

:: id=alternating-series-test-fails-13 kp=alternating-series-test-fails d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{n^{2} + 1}{2n^{2} + 3}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** The limit is the ratio of leading coefficients: $\tfrac12 \ne 0$, so $\sum (-1)^n\frac{n^2+1}{2n^2+3}$ diverges.

---

:: id=alternating-series-test-fails-14 kp=alternating-series-test-fails d=4
? What happens to $\displaystyle\sum_{n=1}^{\infty} \left((-1)^{n} + \frac{1}{n}\right)$?

1. It diverges: its terms do not tend to $0$
2. It converges: alternating plus harmonic {mistake=combined-series-misread}
3. It converges, because $\tfrac1n \to 0$ {mistake=nth-term-converse-slip}
4. It converges to $0$ {mistake=sign-alternation-assumed}
5. It converges, by the alternating series test {mistake=sign-alternation-assumed}

**Correct:** 1
**Explain:** The terms $(-1)^n + \tfrac1n$ do not tend to $0$, so the series diverges.

---

:: id=alternating-series-test-fails-15 kp=alternating-series-test-fails d=4
? Define $b_n = \dfrac{1}{n}$ for even $n$ and $b_n = \dfrac{1}{n^{2}}$ for odd $n$. Pairing the terms of $\sum (-1)^{n} b_n$ as $\bigl(-b_{2k-1} + b_{2k}\bigr)$, what is true?

1. It diverges: $\sum \tfrac{1}{2k}$ diverges while $\sum \tfrac1{(2k-1)^2}$ converges
2. It converges, since $b_n \to 0$ {mistake=nth-term-converse-slip}
3. It converges by the alternating series test {mistake=not-decreasing-missed}
4. It converges, because pairs cancel {mistake=sign-alternation-assumed}
5. It is inconclusive {mistake=failure-means-divergence}

**Correct:** 1
**Explain:** The series equals $\sum \dfrac{1}{2k} - \sum \dfrac{1}{(2k-1)^2}$, which is divergent minus convergent, so it diverges. The unsigned terms $b_n$ are not monotone, so the test cannot be used.

---

:: id=alternating-series-test-fails-16 kp=alternating-series-test-fails d=5
? Let $b_n = \dfrac{3}{n}$ for even $n$ and $b_n = \dfrac{1}{n}$ for odd $n$. Pair the terms of $\sum (-1)^{n} b_n$ as $\left(-b_{2k-1} + b_{2k}\right) = -\dfrac{1}{2k-1} + \dfrac{3}{2k}$. For large $k$ this behaves like $\dfrac{c}{k}$. Find $c$.

**Answer:** 1
**Explain:** $\dfrac{3}{2k} - \dfrac{1}{2k-1} \approx \dfrac{3}{2k} - \dfrac{1}{2k} = \dfrac{1}{k}$, so $c = 1$ and the paired series behaves like the harmonic series: it diverges.
**Solution:**
**Step:** For large $k$, $\dfrac{1}{2k - 1} \approx \dfrac{1}{2k}$.
**Step:** So the pair is about $\dfrac{3}{2k} - \dfrac{1}{2k} = \dfrac{1}{k}$.
**Step:** The paired series behaves like $\sum \tfrac1k$, so the original series diverges even though $b_n \to 0$.
