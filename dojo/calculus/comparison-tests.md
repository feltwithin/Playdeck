---
topic: comparison-tests
title: The Direct and Limit Comparison Tests
order: 26
kps:
  - key: direct-comparison-test
    title: Deciding convergence by bounding terms against a known series
    prerequisites: [divergence-and-p-series/p-series-test, geometric-series/geometric-series-convergence]
  - key: limit-comparison-test
    title: Deciding convergence by the limit of a ratio of terms
    prerequisites: [direct-comparison-test, limits-of-sequences/limit-by-growth-rates]
mistakes:
  wrong-direction-bound: "A series below a divergent one proves nothing, and a series above a convergent one proves nothing. The bound must point toward the conclusion."
  benchmark-misread: "Identify the benchmark from the dominant behaviour of the term: highest powers in a fraction, or the largest base in an exponential."
  limit-zero-or-infinite-misuse: "The basic limit comparison test needs a finite, positive limit $L$. If $L = 0$ or $L = \\infty$ it only works in one direction."
  constant-matters: "Constants don't change convergence. A positive finite $L$ means both series behave the same way."
  nth-term-confusion: "Terms tending to $0$ is not enough. Compare with a series whose behaviour you already know."
  ratio-inverted: "$L = \\lim a_n / b_n$, with the series under test on top."
---

# Lesson: full
:: id=comparison-tests-lesson minutes=22 title="The direct and limit comparison tests"

## Comparing with a known series
:: role=tutorial

For series with **positive terms** we can often decide convergence by comparing with a series we already understand, usually a geometric series or a p-series.

**Direct comparison.** Suppose $0 \le a_n \le b_n$ for all large $n$.

- If $\sum b_n$ converges, then $\sum a_n$ converges.
- If $\sum a_n$ diverges, then $\sum b_n$ diverges.

Think of it as a pipe: a thinner pipe (small terms) carrying infinite water means the wider one does too; a wider pipe carrying finite water means the thinner one does too. The wrong direction proves nothing: a series smaller than the harmonic series may converge or diverge.

To choose the benchmark, look at what dominates the term for large $n$ (top degree over top degree; the largest base), then check that your inequality points the right way.

---

## Example: bounding above by a p-series
:: role=example kp=direct-comparison-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{n + 3}{n^{4} + 2n}$ converge?

For $n \ge 1$, $n + 3 \le 4n$ and $n^4 + 2n \ge n^4$, so
$$0 < \frac{n+3}{n^4 + 2n} \le \frac{4n}{n^4} = \frac{4}{n^{3}}.$$
The series $\sum \frac{4}{n^3}$ is a constant times a p-series with $p = 3 > 1$, so it converges. By direct comparison, the given series converges.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-1
? Which comparison proves that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{3^{n} + 7}$ converges?

1. $\dfrac{1}{3^n + 7} \le \dfrac{1}{3^n}$ and $\sum 3^{-n}$ converges
2. $\dfrac{1}{3^n + 7} \ge \dfrac{1}{3^n}$ and $\sum 3^{-n}$ converges {mistake=wrong-direction-bound}
3. $\dfrac{1}{3^n + 7} \le \dfrac{1}{n}$ and $\sum \tfrac1n$ diverges {mistake=wrong-direction-bound}
4. $\dfrac{1}{3^n + 7} \to 0$ {mistake=nth-term-confusion}
5. $\dfrac{1}{3^n + 7} \ge \dfrac{1}{n^2}$ and $\sum n^{-2}$ converges {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** Adding $7$ to the denominator makes the terms smaller than $3^{-n}$, a convergent geometric series.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-1b
? What does direct comparison say about $\displaystyle\sum_{n=2}^{\infty} \frac{1}{\sqrt{n} - 1}$?

1. It converges, because the terms tend to $0$ {mistake=nth-term-confusion}
2. It diverges, since $\dfrac{1}{\sqrt n - 1} \ge \dfrac{1}{\sqrt n}$ and $\sum n^{-1/2}$ diverges
3. It converges, since $\dfrac{1}{\sqrt n - 1} \le \dfrac{1}{\sqrt n}$ {mistake=wrong-direction-bound}
4. It is inconclusive {mistake=wrong-direction-bound}
5. It diverges, since $\sum n^{-2}$ converges {mistake=benchmark-misread}

**Correct:** 2
**Explain:** The denominator $\sqrt n - 1$ is smaller than $\sqrt n$, so each term is larger than $1/\sqrt n$, and $\sum n^{-1/2}$ diverges.

---

## The limit comparison test
:: role=tutorial

Inequalities can be awkward. The **limit comparison test** replaces them with one limit. Let $a_n, b_n > 0$ and

$$L = \lim_{n\to\infty} \frac{a_n}{b_n}.$$

If $0 < L < \infty$, then $\sum a_n$ and $\sum b_n$ share a fate: they converge together or diverge together. Choose $b_n$ as the simplest series that behaves like $a_n$: keep only the dominant parts of numerator and denominator.

Two one-sided versions: if $L = 0$ and $\sum b_n$ converges then $\sum a_n$ converges; if $L = \infty$ and $\sum b_n$ diverges then $\sum a_n$ diverges.

---

## Example: choosing the benchmark
:: role=example kp=limit-comparison-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{2n^{2} + 5}{n^{4} - n + 3}$ converge?

The dominant behaviour is $\dfrac{2n^2}{n^4} = \dfrac{2}{n^2}$, so use $b_n = \dfrac{1}{n^2}$:

$$L = \lim \frac{2n^2 + 5}{n^4 - n + 3}\cdot n^2 = \lim \frac{2n^4 + 5n^2}{n^4 - n + 3} = 2.$$

$L$ is positive and finite and $\sum \frac1{n^2}$ converges ($p = 2$), so the given series converges.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-1
? For $a_n = \dfrac{5n + 1}{n^{2} + 4}$ and $b_n = \dfrac{1}{n}$, find $L = \lim \dfrac{a_n}{b_n}$.

**Answer:** 5
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{5n^2 + n}{n^2 + 4} \to 5$. Since $\sum \tfrac1n$ diverges and $L = 5$ is finite and positive, $\sum a_n$ diverges.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-1b
? For $a_n = \dfrac{3^{n} + n}{4^{n} + 1}$ and $b_n = \left(\dfrac34\right)^{n}$, find $L = \lim \dfrac{a_n}{b_n}$.

**Answer:** 1
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{3^n + n}{4^n + 1}\cdot\dfrac{4^n}{3^n} = \dfrac{1 + n/3^n}{1 + 1/4^n} \to 1$. Since $\sum (3/4)^n$ converges, so does $\sum a_n$.

---

# Lesson: recap
:: id=comparison-tests-recap minutes=5

## Recap
:: role=tutorial

Direct: terms below a convergent series converge; terms above a divergent series diverge. Limit: $L = \lim a_n/b_n \in (0, \infty)$ means same behaviour. Pick $b_n$ from the dominant parts: highest powers, largest base.

---

## Direct comparison
:: role=example kp=direct-comparison-test

$\dfrac{\cos^2 n}{n^2} \le \dfrac{1}{n^2}$, so $\sum \dfrac{\cos^2 n}{n^2}$ converges.

---

## Limit comparison
:: role=example kp=limit-comparison-test

$\dfrac{n+1}{n^2 + 3}$ vs $\dfrac1n$: $L = 1$, so it diverges like the harmonic series.

---

# Practice

:: id=direct-comparison-test-01 kp=direct-comparison-test d=1
? Which statement correctly decides $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2} + 1}$?

1. It converges, since $\dfrac{1}{n^2+1} \le \dfrac{1}{n^2}$ and $\sum n^{-2}$ converges
2. It diverges, since $\dfrac{1}{n^2+1} \le \dfrac{1}{n^2}$ {mistake=wrong-direction-bound}
3. It diverges, since its terms tend to $0$ {mistake=nth-term-confusion}
4. It converges, since $\dfrac{1}{n^2+1} \ge \dfrac{1}{n^2}$ {mistake=wrong-direction-bound}
5. It diverges, since $\dfrac{1}{n^2+1} \le \dfrac{1}{n}$ {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** Adding $1$ to the denominator makes each term smaller than $1/n^2$, a convergent p-series.

---

:: id=direct-comparison-test-02 kp=direct-comparison-test d=1
? Which series is a good convergent benchmark for $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^{n} + 1}$?

1. $\displaystyle\sum \frac{1}{2^{n}}$
2. $\displaystyle\sum \frac{1}{n}$ {mistake=benchmark-misread}
3. $\displaystyle\sum 2^{n}$ {mistake=benchmark-misread}
4. $\displaystyle\sum \frac{1}{\sqrt{n}}$ {mistake=benchmark-misread}
5. $\displaystyle\sum 1$ {mistake=benchmark-misread}

**Correct:** 1
**Explain:** $\dfrac{1}{2^n + 1} \le \dfrac{1}{2^n}$, and $\sum 2^{-n}$ is a convergent geometric series.

---

:: id=direct-comparison-test-03 kp=direct-comparison-test d=2
? Using $\dfrac{1}{3^{n} + 5} \le \dfrac{1}{3^{n}}$, find an upper bound for $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{3^{n} + 5}$ by evaluating the comparison series. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\sum_{n=1}^{\infty} 3^{-n} = \dfrac{1/3}{1 - 1/3} = \dfrac12$.

---

:: id=direct-comparison-test-04 kp=direct-comparison-test d=2
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{5}{n^{3} + 2}$.

1. Converges, by comparison with $\sum \dfrac{5}{n^3}$
2. Diverges, by comparison with $\sum \dfrac{5}{n^3}$ {mistake=wrong-direction-bound}
3. Diverges, since $5$ is large {mistake=constant-matters}
4. Converges, by comparison with $\sum \dfrac{5}{n}$ {mistake=wrong-direction-bound}
5. Inconclusive {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** $\dfrac{5}{n^3 + 2} \le \dfrac{5}{n^3}$ and $\sum n^{-3}$ converges.

---

:: id=direct-comparison-test-05 kp=direct-comparison-test d=2
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{n + 2}{n^{2}}$.

1. Diverges, since $\dfrac{n+2}{n^2} \ge \dfrac{1}{n}$ and $\sum \tfrac1n$ diverges
2. Converges, since $\dfrac{n+2}{n^2} \le \dfrac{3}{n}$ {mistake=wrong-direction-bound}
3. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}
4. Converges, since $\dfrac{n+2}{n^2} \ge \dfrac{1}{n^2}$ {mistake=wrong-direction-bound}
5. Diverges, since the terms tend to $1$ {mistake=nth-term-confusion}

**Correct:** 1
**Explain:** $\dfrac{n+2}{n^2} \ge \dfrac{n}{n^2} = \dfrac1n$, and the harmonic series diverges.

---

:: id=direct-comparison-test-06 kp=direct-comparison-test d=2
? $\dfrac{1}{n + 3} \le \dfrac{1}{n}$ and $\sum \dfrac1n$ diverges. What does direct comparison say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n+3}$?

1. It converges {mistake=wrong-direction-bound}
2. It diverges {mistake=wrong-direction-bound}
3. Nothing: a series below a divergent one may do either
4. It converges to $0$ {mistake=nth-term-confusion}
5. It diverges because the bound diverges {mistake=wrong-direction-bound}

**Correct:** 3
**Explain:** Being smaller than a divergent series proves nothing. (A different comparison with $\frac{1}{4n}$ would show divergence.)

---

:: id=direct-comparison-test-07 kp=direct-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{\sin^{2} n}{n^{2}}$.

1. Converges, since $0 \le \dfrac{\sin^2 n}{n^2} \le \dfrac{1}{n^2}$
2. Diverges, since $\sin n$ oscillates {mistake=nth-term-confusion}
3. Diverges, since $\dfrac{\sin^2 n}{n^2} \le \dfrac{1}{n}$ {mistake=wrong-direction-bound}
4. Converges to $0$ {mistake=nth-term-confusion}
5. Inconclusive, since $\sin n$ can be $0$ {mistake=benchmark-misread}

**Correct:** 1
**Explain:** $\sin^2 n \le 1$, so the terms are bounded by the convergent p-series $1/n^2$.

---

:: id=direct-comparison-test-08 kp=direct-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{2 + \cos n}{n}$.

1. Diverges, since $\dfrac{2 + \cos n}{n} \ge \dfrac{1}{n}$
2. Converges, since $\dfrac{2 + \cos n}{n} \le \dfrac{3}{n}$ {mistake=wrong-direction-bound}
3. Converges, since $\cos n$ is bounded {mistake=benchmark-misread}
4. Inconclusive, because $\cos n$ changes sign {mistake=benchmark-misread}
5. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}

**Correct:** 1
**Explain:** $2 + \cos n \ge 1$, so each term is at least $1/n$, and the harmonic series diverges.

---

:: id=direct-comparison-test-09 kp=direct-comparison-test d=3
? Decide $\displaystyle\sum_{n=3}^{\infty} \frac{\ln n}{n}$.

1. Diverges, since $\dfrac{\ln n}{n} \ge \dfrac{1}{n}$ for $n \ge 3$
2. Converges, since $\ln n$ grows slowly {mistake=benchmark-misread}
3. Converges, since $\dfrac{\ln n}{n} \le \dfrac{1}{\sqrt n}$ {mistake=wrong-direction-bound}
4. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}
5. Inconclusive {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** For $n \ge 3$, $\ln n > 1$, so the terms exceed $\tfrac1n$ and the series diverges.

---

:: id=direct-comparison-test-10 kp=direct-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{3^{\,n}}{5^{\,n} + 2^{\,n}}$.

1. Converges, since $\dfrac{3^n}{5^n + 2^n} \le \left(\dfrac35\right)^{n}$
2. Diverges, since $\dfrac{3^n}{5^n+2^n} \ge \left(\dfrac{3}{7}\right)^n$ {mistake=wrong-direction-bound}
3. Diverges, since $3 > 2$ {mistake=benchmark-misread}
4. Converges, since $\dfrac{3^n}{5^n + 2^n} \le \dfrac{1}{n}$ {mistake=wrong-direction-bound}
5. Diverges, since the terms are positive {mistake=nth-term-confusion}

**Correct:** 1
**Explain:** Dropping $2^n$ from the denominator makes the fraction larger, $\left(\tfrac35\right)^n$, a convergent geometric series.

---

:: id=direct-comparison-test-11 kp=direct-comparison-test d=3
? Using $\dfrac{1}{2^{n} + n} \le \dfrac{1}{2^{n}}$, what is the smallest integer that the comparison shows is an upper bound for $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{2^{n} + n}$?

**Answer:** 1
**Explain:** $\sum_{n=1}^{\infty} 2^{-n} = 1$, so the sum is at most $1$ (and it is positive, so it is below $1$).

---

:: id=direct-comparison-test-12 kp=direct-comparison-test d=4
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{n + 1}{n^{5/2} + 3}$.

1. Converges, since $\dfrac{n+1}{n^{5/2}+3} \le \dfrac{2}{n^{3/2}}$
2. Diverges, since $\dfrac{n+1}{n^{5/2}+3} \ge \dfrac{1}{n}$ {mistake=wrong-direction-bound}
3. Diverges, since the exponent $\tfrac52 > 1$ {mistake=benchmark-misread}
4. Converges, since $\dfrac{n+1}{n^{5/2}+3} \le \dfrac{2}{n}$ {mistake=wrong-direction-bound}
5. Inconclusive {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** $n + 1 \le 2n$ and $n^{5/2} + 3 \ge n^{5/2}$, so the term is at most $\dfrac{2n}{n^{5/2}} = \dfrac{2}{n^{3/2}}$, a convergent p-series.

---

:: id=direct-comparison-test-13 kp=direct-comparison-test d=4
? Decide $\displaystyle\sum_{n=2}^{\infty} \frac{1}{\sqrt{n^{2} - 1}}$.

1. Diverges, since $\dfrac{1}{\sqrt{n^2-1}} \ge \dfrac{1}{n}$
2. Converges, since $\dfrac{1}{\sqrt{n^2-1}} \le \dfrac{1}{n}$ {mistake=wrong-direction-bound}
3. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}
4. Converges, since $\sqrt{n^2 - 1} < n^2$ {mistake=benchmark-misread}
5. Inconclusive {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** $\sqrt{n^2 - 1} < n$ makes each term larger than $\tfrac1n$.

---

:: id=direct-comparison-test-14 kp=direct-comparison-test d=4
? Which comparison shows that $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{n^{\,n}}$ converges? (Hint: for $n \ge 2$, $\dfrac{n!}{n^n} = \dfrac1n\cdot\dfrac{2}{n}\cdots \le \dfrac{2}{n^{2}}$.)

1. $0 < \dfrac{n!}{n^n} \le \dfrac{2}{n^2}$ and $\sum \dfrac{2}{n^2}$ converges
2. $\dfrac{n!}{n^n} \ge \dfrac{1}{n}$ {mistake=wrong-direction-bound}
3. $\dfrac{n!}{n^n} \to 1$ {mistake=nth-term-confusion}
4. $\dfrac{n!}{n^n} \ge \dfrac{2}{n^2}$ {mistake=wrong-direction-bound}
5. $\dfrac{n!}{n^n} \le \dfrac1n$ {mistake=wrong-direction-bound}

**Correct:** 1
**Explain:** Writing $n!/n^n = \frac{1}{n}\cdot\frac{2}{n}\cdot\frac{3}{n}\cdots\frac{n}{n}$, each factor from the third on is at most $1$, so the whole is at most $\frac{2}{n^2}$.

---

:: id=direct-comparison-test-15 kp=direct-comparison-test d=3
? Using $\dfrac{1}{n^{2} + n} \le \dfrac{1}{n^{2}}$ and $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{2}} = \dfrac{\pi^{2}}{6}$, give the upper bound for $\displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^{2} + n}$ to $3$ decimal places.

**Answer:** 1.645
**Tolerance:** 0.001
**Explain:** $\dfrac{\pi^2}{6} \approx 1.645$.

---

:: id=direct-comparison-test-16 kp=direct-comparison-test d=5
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{1 + 1/n}}$. (Hint: $n^{1/n} \le 2$ for all $n \ge 1$.)

1. Diverges, since $\dfrac{1}{n^{1+1/n}} \ge \dfrac{1}{2n}$
2. Converges, since the exponent $1 + \tfrac1n > 1$ {mistake=benchmark-misread}
3. Converges, since $\dfrac{1}{n^{1+1/n}} \le \dfrac{1}{n}$ {mistake=wrong-direction-bound}
4. Inconclusive {mistake=wrong-direction-bound}
5. Converges, since $\dfrac{1}{n^{1+1/n}} \to 0$ {mistake=nth-term-confusion}

**Correct:** 1
**Explain:** $n^{1+1/n} = n\cdot n^{1/n} \le 2n$, so the terms are at least $\dfrac{1}{2n}$, and $\sum \dfrac{1}{2n}$ diverges. The exponent is not a fixed $p > 1$; it decreases toward $1$.

---

:: id=limit-comparison-test-01 kp=limit-comparison-test d=1
? For $a_n = \dfrac{1}{2n + 1}$ and $b_n = \dfrac{1}{n}$, find $L = \lim \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{n}{2n + 1} \to \dfrac12$.

---

:: id=limit-comparison-test-02 kp=limit-comparison-test d=1
? Given $L = \dfrac12$ for $a_n = \dfrac{1}{2n+1}$ against $b_n = \dfrac1n$, what do we conclude about $\sum a_n$?

1. It diverges, like $\sum \tfrac1n$
2. It converges, like $\sum \tfrac1n$ {mistake=benchmark-misread}
3. It converges, since $L < 1$ {mistake=limit-zero-or-infinite-misuse}
4. It diverges, since $L \ne 1$ {mistake=limit-zero-or-infinite-misuse}
5. Nothing, since $L \ne 1$ {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** $L$ is finite and positive, so $\sum a_n$ behaves like $\sum b_n$, which diverges. The size of $L$ does not matter.

---

:: id=limit-comparison-test-03 kp=limit-comparison-test d=2
? For $a_n = \dfrac{3n + 1}{n^{3} + 2}$ and $b_n = \dfrac{1}{n^{2}}$, find $L = \lim \dfrac{a_n}{b_n}$.

**Answer:** 3
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{3n^3 + n^2}{n^3 + 2} \to 3$.

---

:: id=limit-comparison-test-04 kp=limit-comparison-test d=2
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{3n + 1}{n^{3} + 2}$.

1. Converges, by limit comparison with $\sum \dfrac{1}{n^2}$
2. Diverges, by limit comparison with $\sum \dfrac1n$ {mistake=benchmark-misread}
3. Diverges, since $L = 3 > 1$ {mistake=limit-zero-or-infinite-misuse}
4. Converges, since $L = 3$ is the sum {mistake=constant-matters}
5. Inconclusive {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** $L = 3 \in (0, \infty)$ and $\sum n^{-2}$ converges.

---

:: id=limit-comparison-test-05 kp=limit-comparison-test d=2
? For $a_n = \dfrac{6}{2^{n} + 5}$ and $b_n = \dfrac{1}{2^{n}}$, find $L = \lim \dfrac{a_n}{b_n}$.

**Answer:** 6
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{6\cdot 2^n}{2^n + 5} \to 6$.

---

:: id=limit-comparison-test-06 kp=limit-comparison-test d=2
? Decide $\displaystyle\sum_{n=2}^{\infty} \frac{n^{2} + 1}{n^{3} - 1}$.

1. Diverges, by limit comparison with $\sum \dfrac1n$ ($L = 1$)
2. Converges, by limit comparison with $\sum \dfrac{1}{n^2}$ {mistake=benchmark-misread}
3. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}
4. Diverges, since $L = 0$ {mistake=limit-zero-or-infinite-misuse}
5. Converges, since $L = 1$ {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** The dominant part is $n^2/n^3 = 1/n$, and $L = 1$ is finite and positive.

---

:: id=limit-comparison-test-07 kp=limit-comparison-test d=3
? For $a_n = \dfrac{n + 2}{n^{5/2} + n}$ and $b_n = \dfrac{1}{n^{3/2}}$, find $L = \lim \dfrac{a_n}{b_n}$.

**Answer:** 1
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{n^{5/2} + 2n^{3/2}}{n^{5/2} + n} \to 1$.

---

:: id=limit-comparison-test-08 kp=limit-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{n + 2}{n^{5/2} + n}$.

1. Converges, since $L = 1$ against $\sum n^{-3/2}$
2. Diverges, since $L = 1$ against $\sum n^{-1}$ {mistake=benchmark-misread}
3. Diverges, since the exponent $\tfrac52 > 1$ {mistake=benchmark-misread}
4. Converges, since $L = 0$ {mistake=limit-zero-or-infinite-misuse}
5. Inconclusive {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** The term behaves like $n/n^{5/2} = n^{-3/2}$, a convergent p-series.

---

:: id=limit-comparison-test-09 kp=limit-comparison-test d=3
? For $a_n = \dfrac{4\cdot 3^{n} + 2}{5\cdot 2^{n} + 3}$ and $b_n = \left(\dfrac32\right)^{n}$, find $L$. Give an exact fraction. Does $\sum a_n$ converge?

**Answer:** \frac{4}{5}
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{(4\cdot 3^n + 2)\,2^n}{(5\cdot 2^n + 3)\,3^n} \to \dfrac45$, and $\sum \left(\tfrac32\right)^n$ diverges ($r > 1$), so $\sum a_n$ diverges.
**Solution:**
**Step:** Multiply out: $\dfrac{4\cdot 3^n\cdot 2^n + 2\cdot 2^n}{5\cdot 2^n\cdot 3^n + 3\cdot 3^n}$.
**Step:** Divide numerator and denominator by $6^n$: $\dfrac{4 + 2/3^n}{5 + 3/2^n}$.
**Step:** The limit is $\tfrac45$, and $\sum \left(\tfrac32\right)^n$ diverges, so the series diverges.

---

:: id=limit-comparison-test-10 kp=limit-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{5^{\,n} + n}{7^{\,n} + 3}$.

1. Converges, by limit comparison with $\sum \left(\tfrac57\right)^n$
2. Diverges, since $5^n + n > 7^n + 3$ for some $n$ {mistake=benchmark-misread}
3. Diverges, since $L = 1$ {mistake=limit-zero-or-infinite-misuse}
4. Diverges, by limit comparison with $\sum \tfrac1n$ {mistake=benchmark-misread}
5. Inconclusive {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** The term is $\left(\tfrac57\right)^n$ times a factor tending to $1$, and $\sum (5/7)^n$ converges.

---

:: id=limit-comparison-test-11 kp=limit-comparison-test d=3
? Decide $\displaystyle\sum_{n=1}^{\infty} \sin\!\left(\frac1n\right)$. (Use $b_n = \tfrac1n$ and the fact that $\dfrac{\sin x}{x} \to 1$ as $x \to 0$.)

1. Diverges, since $L = 1$ against the harmonic series
2. Converges, since $\sin(1/n) \to 0$ {mistake=nth-term-confusion}
3. Converges, since $\sin(1/n) \le 1$ {mistake=wrong-direction-bound}
4. Converges, since $L = 1$ {mistake=limit-zero-or-infinite-misuse}
5. Inconclusive, since $\sin$ is not a power {mistake=benchmark-misread}

**Correct:** 1
**Explain:** $\dfrac{\sin(1/n)}{1/n} \to 1$, so the series behaves like the harmonic series and diverges.

---

:: id=limit-comparison-test-12 kp=limit-comparison-test d=4
? Find $L = \lim \dfrac{a_n}{b_n}$ for $a_n = 1 - \cos\dfrac1n$ and $b_n = \dfrac{1}{n^{2}}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $1 - \cos x \approx \tfrac{x^2}{2}$ for small $x$, so $\dfrac{1 - \cos(1/n)}{1/n^2} \to \tfrac12$. Since $\sum n^{-2}$ converges, so does $\sum a_n$.
**Solution:**
**Step:** Put $x = 1/n$, so $L = \lim_{x\to 0} \dfrac{1 - \cos x}{x^2}$.
**Step:** Multiply by $\dfrac{1 + \cos x}{1 + \cos x}$: $\dfrac{\sin^2 x}{x^2(1 + \cos x)}$.
**Step:** This tends to $\dfrac{1}{1 + 1} = \tfrac12$.

---

:: id=limit-comparison-test-13 kp=limit-comparison-test d=4
? Decide $\displaystyle\sum_{n=1}^{\infty} \ln\!\left(1 + \frac{1}{n^{2}}\right)$. (Use $\dfrac{\ln(1 + x)}{x} \to 1$ as $x \to 0$.)

1. Converges, by limit comparison with $\sum \dfrac{1}{n^2}$
2. Diverges, since $\ln$ is unbounded {mistake=benchmark-misread}
3. Diverges, since the terms are positive {mistake=nth-term-confusion}
4. Converges, since $\ln(1 + x) \le 1$ {mistake=wrong-direction-bound}
5. Inconclusive {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** $\dfrac{\ln(1 + 1/n^2)}{1/n^2} \to 1$ and $\sum n^{-2}$ converges.

---

:: id=limit-comparison-test-14 kp=limit-comparison-test d=4
? Decide $\displaystyle\sum_{n=1}^{\infty} \left(\sqrt{n+1} - \sqrt{n}\right)$. (Hint: multiply by the conjugate.)

1. Diverges, by limit comparison with $\sum \dfrac{1}{\sqrt n}$ ($L = \tfrac12$)
2. Converges, since the terms tend to $0$ {mistake=nth-term-confusion}
3. Converges, by limit comparison with $\sum \dfrac1{n^2}$ {mistake=benchmark-misread}
4. Converges, since $L = \tfrac12 < 1$ {mistake=limit-zero-or-infinite-misuse}
5. Inconclusive {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** $\sqrt{n+1} - \sqrt n = \dfrac{1}{\sqrt{n+1} + \sqrt n}$, and against $\dfrac{1}{\sqrt n}$ the limit is $\tfrac12$. Since $\sum n^{-1/2}$ diverges, so does the series.

---

:: id=limit-comparison-test-15 kp=limit-comparison-test d=4
? For integer $p \ge 0$, $\displaystyle\sum_{n=1}^{\infty} \frac{n^{p}}{n^{3} + 1}$ converges for $p < p_0$. Find the largest integer $p$ for which it converges.

**Answer:** 1
**Explain:** The term behaves like $n^{p-3}$, and a p-series needs $3 - p > 1$, i.e. $p < 2$.
**Solution:**
**Step:** Compare with $b_n = n^{p - 3} = \dfrac{1}{n^{3-p}}$.
**Step:** $L = 1$, so convergence needs $3 - p > 1$, i.e. $p < 2$.
**Step:** The largest integer is $1$.

---

:: id=limit-comparison-test-16 kp=limit-comparison-test d=5
? Decide $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n^{3/2}}$. (Use $b_n = \dfrac{1}{n^{5/4}}$.)

1. Converges: $L = 0$ and $\sum n^{-5/4}$ converges
2. Diverges, since $\ln n \to \infty$ {mistake=benchmark-misread}
3. Diverges: $L = 0$ and $\sum n^{-5/4}$ converges {mistake=limit-zero-or-infinite-misuse}
4. Converges, since $L = 1$ {mistake=limit-zero-or-infinite-misuse}
5. Inconclusive, because $L = 0$ {mistake=limit-zero-or-infinite-misuse}

**Correct:** 1
**Explain:** $\dfrac{a_n}{b_n} = \dfrac{\ln n}{n^{1/4}} \to 0$. With $L = 0$ and a convergent benchmark, the one-sided limit comparison test gives convergence.
