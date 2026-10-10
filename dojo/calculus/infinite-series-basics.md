---
topic: infinite-series-basics
title: Infinite Series, Partial Sums and Telescoping
order: 23
kps:
  - key: partial-sums-and-convergence
    title: Partial sums and the meaning of convergence
    prerequisites: [finite-series/sigma-notation, limits-of-sequences/limit-of-rational-sequence]
  - key: series-algebra-rules
    title: Sums, constant multiples and dropped terms of convergent and divergent series
    prerequisites: [partial-sums-and-convergence, finite-series/finite-series-rules]
  - key: telescoping-series
    title: Summing telescoping series
    prerequisites: [partial-sums-and-convergence]
mistakes:
  term-versus-partial-sum: "$a_n$ is one term and $S_k$ is the running total of the first $k$ terms. Convergence is about the running totals."
  terms-to-zero-enough: "Terms tending to $0$ is necessary but does not guarantee convergence: the running totals can still grow forever."
  oscillating-partial-sums: "If the running totals bounce between values and never settle, the series diverges."
  two-divergent-rule: "Two divergent series can add up to a convergent one (for example $(-1)^n$ and $-(-1)^n$). Their sum can go either way."
  finite-terms-change-convergence: "Dropping or adding finitely many terms changes the value of the sum but never whether it converges."
  zero-multiple-slip: "Multiplying by $0$ makes any series the zero series, which converges. For $K \\ne 0$ the convergence behaviour is unchanged."
  leftover-terms-dropped: "In a telescoping sum, the first and last surviving pieces both count. Write out $S_k$ before taking the limit."
  partial-fraction-coefficient-slip: "Check the split by recombining the fractions. The coefficients must reproduce the original numerator."
---

# Lesson: full
:: id=infinite-series-basics-lesson minutes=22 title="Infinite series, partial sums and telescoping"

## Adding infinitely many terms
:: role=tutorial

An **infinite series** is the formal sum $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \cdots$. We cannot literally add forever, so we define its value through the **partial sums**

$$S_k = a_1 + a_2 + \cdots + a_k = \sum_{n=1}^{k} a_n.$$

The partial sums form a sequence $S_1, S_2, S_3, \dots$. The series **converges** to $S$ when $S_k \to S$; otherwise it **diverges**. Everything in this unit is about the behaviour of that one sequence of running totals.

Two things to keep apart: the terms $a_n$ and the partial sums $S_k$. You can recover terms from partial sums: $a_k = S_k - S_{k-1}$ for $k \ge 2$, with $a_1 = S_1$.

---

## Example: from partial sums to the sum
:: role=example kp=partial-sums-and-convergence

A series has partial sums $S_k = \dfrac{6k + 1}{2k + 5}$. Does it converge, and what is the term $a_3$?

The limit is $\lim S_k = \dfrac62 = 3$, so the series converges and its sum is $3$.

For the term, $a_3 = S_3 - S_2 = \dfrac{19}{11} - \dfrac{13}{9} = \dfrac{171 - 143}{99} = \dfrac{28}{99}$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-1
? A series has partial sums $S_k = \dfrac{4k^2 + 3}{k^2 + 2k}$. What is its sum?

**Answer:** 4
**Explain:** $S_k \to \dfrac{4}{1} = 4$, because the degrees match and the leading coefficients are $4$ and $1$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-1b
? A series has partial sums $S_k = 5 - \dfrac{1}{2^k}$. Find the term $a_4$. Give an exact fraction.

**Answer:** \frac{1}{16}
**Explain:** $a_4 = S_4 - S_3 = \left(5 - \tfrac1{16}\right) - \left(5 - \tfrac18\right) = \tfrac18 - \tfrac1{16} = \tfrac1{16}$.

---

## Rules for combining series
:: role=tutorial

Because limits respect sums and constant multiples, so do convergent series. If $\sum a_n = A$ and $\sum b_n = B$ both converge, then

$$\sum (a_n + b_n) = A + B, \qquad \sum K a_n = K A.$$

Also:

- Removing or inserting **finitely many** terms never changes whether a series converges. It changes only the value.
- Convergent $+$ divergent is **always divergent**.
- Divergent $+$ divergent can be anything: $\sum 1$ and $\sum(-1)$ both diverge, but their sum is $0 + 0 + \cdots$.
- For $K \ne 0$, $\sum K a_n$ converges exactly when $\sum a_n$ does.

---

## Example: using the rules
:: role=example kp=series-algebra-rules

Suppose $\sum_{n=1}^{\infty} a_n = 6$ and $\sum_{n=1}^{\infty} b_n = -2$. Find $\sum_{n=1}^{\infty} (4a_n - 3b_n)$, and then $\sum_{n=3}^{\infty} a_n$ given $a_1 = 1$, $a_2 = 2$.

Combine: $4(6) - 3(-2) = 24 + 6 = 30$.

Dropping two terms subtracts them from the total: $\sum_{n=3}^{\infty} a_n = 6 - a_1 - a_2 = 6 - 3 = 3$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-1
? Given $\sum_{n=1}^{\infty} a_n = 10$ and $\sum_{n=1}^{\infty} b_n = 3$, find $\sum_{n=1}^{\infty} (a_n - 2b_n)$.

**Answer:** 4
**Explain:** $10 - 2(3) = 4$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-1b
? The series $\sum_{n=1}^{\infty} a_n$ converges and $\sum_{n=1}^{\infty} b_n$ diverges. Which statement about $\sum_{n=1}^{\infty} (a_n + b_n)$ is certain?

1. It converges
2. It diverges
3. It converges only if $a_n \to 0$
4. It could converge or diverge
5. It converges to $0$

**Correct:** 2
**Explain:** If the sum converged, then $b_n = (a_n + b_n) - a_n$ would be a difference of convergent series and would converge, contradicting the assumption.

---

## Telescoping series
:: role=tutorial

A series **telescopes** when each term splits into a difference $a_n = c_n - c_{n+m}$ so that, in the partial sum, most pieces cancel. Then $S_k$ collapses to a few leftover pieces and the limit is easy. The usual first step is a **partial fraction** split such as

$$\frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac1{n+2}\right).$$

Write $S_k$ explicitly, cancel, and only then let $k \to \infty$.

---

## Example: telescoping with a gap of two
:: role=example kp=telescoping-series

Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+2)}$.

Split: $\dfrac{1}{n(n+2)} = \dfrac12\left(\dfrac1n - \dfrac1{n+2}\right)$. Then

$$S_k = \tfrac12\left[\left(1 - \tfrac13\right) + \left(\tfrac12 - \tfrac14\right) + \left(\tfrac13 - \tfrac15\right) + \cdots + \left(\tfrac1k - \tfrac1{k+2}\right)\right].$$

Everything cancels except $1$, $\tfrac12$, $-\tfrac{1}{k+1}$ and $-\tfrac{1}{k+2}$:

$$S_k = \tfrac12\left(1 + \tfrac12 - \tfrac1{k+1} - \tfrac1{k+2}\right) \to \tfrac12\cdot\tfrac32 = \tfrac34.$$

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-1
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(n+1)(n+2)}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\dfrac{1}{(n+1)(n+2)} = \dfrac{1}{n+1} - \dfrac{1}{n+2}$, so $S_k = \dfrac12 - \dfrac1{k+2} \to \dfrac12$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-1b
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{3}{n(n+3)}$. Give an exact fraction.

**Answer:** \frac{11}{6}
**Explain:** $\dfrac{3}{n(n+3)} = \dfrac1n - \dfrac1{n+3}$, so the leftover pieces are $1 + \tfrac12 + \tfrac13 = \tfrac{11}{6}$.

---

# Lesson: recap
:: id=infinite-series-basics-recap minutes=5

## Recap
:: role=tutorial

A series converges when its partial sums $S_k$ have a limit; terms are $a_k = S_k - S_{k-1}$. Convergent series add and scale freely; finite changes affect the value, not convergence; convergent $+$ divergent diverges. For telescoping series, split with partial fractions, write $S_k$, cancel, then take the limit.

---

## Partial sums
:: role=example kp=partial-sums-and-convergence

$S_k = 2 - \tfrac{3}{k}$ gives sum $2$ and $a_1 = S_1 = -1$.

---

## Rules
:: role=example kp=series-algebra-rules

$\sum a_n = 5$ implies $\sum (2a_n + 1)$ diverges, because $\sum 1$ diverges.

---

## Telescoping
:: role=example kp=telescoping-series

$\displaystyle\sum_{n=1}^{\infty}\left(\frac{1}{n} - \frac{1}{n+1}\right) = 1$, since $S_k = 1 - \dfrac{1}{k+1}$.

---

# Practice

:: id=partial-sums-and-convergence-01 kp=partial-sums-and-convergence d=1
? A series has terms $a_n = 2n$. Find the partial sum $S_3$.

**Answer:** 12
**Explain:** $2 + 4 + 6 = 12$.

---

:: id=partial-sums-and-convergence-02 kp=partial-sums-and-convergence d=1
? A series has terms $a_n = \dfrac{1}{2^n}$. Find $S_3$. Give an exact fraction.

**Answer:** \frac{7}{8}
**Explain:** $\tfrac12 + \tfrac14 + \tfrac18 = \tfrac78$.

---

:: id=partial-sums-and-convergence-03 kp=partial-sums-and-convergence d=1
? What does it mean for $\displaystyle\sum_{n=1}^{\infty} a_n$ to converge?

1. The terms $a_n$ tend to $0$ {mistake=terms-to-zero-enough}
2. The partial sums $S_k$ tend to a finite limit
3. The terms $a_n$ are all positive {mistake=term-versus-partial-sum}
4. The partial sums $S_k$ are increasing {mistake=term-versus-partial-sum}
5. The terms $a_n$ tend to a finite limit {mistake=term-versus-partial-sum}

**Correct:** 2
**Explain:** A series is defined to converge when its sequence of running totals converges.

---

:: id=partial-sums-and-convergence-04 kp=partial-sums-and-convergence d=2
? A series has partial sums $S_k = 5 - \dfrac{3}{k}$. What is its sum?

**Answer:** 5
**Explain:** $3/k \to 0$, so $S_k \to 5$.

---

:: id=partial-sums-and-convergence-05 kp=partial-sums-and-convergence d=2
? A series has partial sums $S_k = \dfrac{3k + 1}{k + 2}$. What is its sum?

**Answer:** 3
**Explain:** The degrees match, so $S_k \to 3/1 = 3$.

---

:: id=partial-sums-and-convergence-06 kp=partial-sums-and-convergence d=2
? Find $S_{10}$ for the series with terms $a_n = 3n - 1$.

**Answer:** 155
**Explain:** $S_{10} = 3(55) - 10 = 155$.

---

:: id=partial-sums-and-convergence-07 kp=partial-sums-and-convergence d=2
? A series has partial sums $S_k = \dfrac{k^2}{k^2 + 1}$. Find the term $a_2$. Give an exact fraction.

**Answer:** \frac{3}{10}
**Explain:** $a_2 = S_2 - S_1 = \tfrac45 - \tfrac12 = \tfrac{3}{10}$.

---

:: id=partial-sums-and-convergence-08 kp=partial-sums-and-convergence d=2
? The series $1 - 1 + 1 - 1 + 1 - \cdots$ has partial sums $1, 0, 1, 0, \dots$. What is true?

1. It converges to $0$ {mistake=oscillating-partial-sums}
2. It converges to $1$ {mistake=oscillating-partial-sums}
3. It converges to $\tfrac12$ {mistake=oscillating-partial-sums}
4. It diverges
5. It diverges to $+\infty$ {mistake=terms-to-zero-enough}

**Correct:** 4
**Explain:** The running totals alternate between $1$ and $0$ and never settle, so there is no limit.

---

:: id=partial-sums-and-convergence-09 kp=partial-sums-and-convergence d=3
? A series has partial sums $S_k = \dfrac{2k^2 + 1}{k^2 + 4k}$. What is its sum?

**Answer:** 2
**Explain:** The leading coefficients give $2/1$.
**Solution:**
**Step:** The sum of a convergent series is $\lim S_k$.
**Step:** The numerator and denominator both have degree $2$.
**Step:** The limit is $2/1 = 2$.

---

:: id=partial-sums-and-convergence-10 kp=partial-sums-and-convergence d=3
? A series has partial sums $S_k = 4 - \dfrac{1}{2^k}$. Find the term $a_5$. Give an exact fraction.

**Answer:** \frac{1}{32}
**Explain:** $a_5 = S_5 - S_4 = \tfrac1{16} - \tfrac1{32} = \tfrac1{32}$.
**Solution:**
**Step:** $a_5 = S_5 - S_4$.
**Step:** $S_5 = 4 - \tfrac1{32}$ and $S_4 = 4 - \tfrac1{16}$.
**Step:** The difference is $\tfrac1{16} - \tfrac1{32} = \tfrac1{32}$.

---

:: id=partial-sums-and-convergence-11 kp=partial-sums-and-convergence d=3
? For the series $5 + 5 + 5 + \cdots$, find the smallest $k$ with $S_k > 1000$.

**Answer:** 201
**Explain:** $S_k = 5k > 1000$ needs $k > 200$.
**Solution:**
**Step:** $S_k = 5k$.
**Step:** $5k > 1000$ gives $k > 200$.
**Step:** The smallest integer is $201$.

---

:: id=partial-sums-and-convergence-12 kp=partial-sums-and-convergence d=3
? A series has partial sums $S_k = \dfrac{k}{k+1}$. Find the term $a_3$. Give an exact fraction.

**Answer:** \frac{1}{12}
**Explain:** $a_3 = \tfrac34 - \tfrac23 = \tfrac{9 - 8}{12} = \tfrac1{12}$.
**Solution:**
**Step:** $S_3 = \tfrac34$ and $S_2 = \tfrac23$.
**Step:** $a_3 = \tfrac34 - \tfrac23$.
**Step:** $\tfrac{9}{12} - \tfrac{8}{12} = \tfrac{1}{12}$.

---

:: id=partial-sums-and-convergence-13 kp=partial-sums-and-convergence d=4
? A series has partial sums $S_k = \dfrac{p k^2 + 3}{2k^2 + k}$ and its sum is $5$. Find $p$.

**Answer:** 10
**Explain:** The sum is $p/2$, so $p/2 = 5$.
**Solution:**
**Step:** The degrees match, so $\lim S_k = p/2$.
**Step:** Set $p/2 = 5$.
**Step:** $p = 10$.

---

:: id=partial-sums-and-convergence-14 kp=partial-sums-and-convergence d=4
? The series $\sum_{n=1}^{\infty} \ln\!\left(1 + \tfrac1n\right)$ has partial sums $S_k = \ln(k+1)$. What is true?

1. It converges to $0$, because $\ln(1 + 1/n) \to 0$ {mistake=terms-to-zero-enough}
2. It converges to $1$ {mistake=terms-to-zero-enough}
3. It diverges to $+\infty$ even though its terms tend to $0$
4. It diverges because the terms alternate {mistake=oscillating-partial-sums}
5. It converges to $\ln 2$ {mistake=term-versus-partial-sum}

**Correct:** 3
**Explain:** The running totals $\ln(k+1)$ grow without bound, so the series diverges. Terms tending to $0$ is not enough.

---

:: id=partial-sums-and-convergence-15 kp=partial-sums-and-convergence d=4
? A series has $S_{2k} \to 1$ and $S_{2k+1} \to -1$ as $k \to \infty$. What is true?

1. It converges to $0$ {mistake=oscillating-partial-sums}
2. It converges to $1$ {mistake=oscillating-partial-sums}
3. It diverges
4. It converges to $-1$ {mistake=oscillating-partial-sums}
5. It converges, but we cannot say to what {mistake=oscillating-partial-sums}

**Correct:** 3
**Explain:** The running totals approach two different values, so $S_k$ has no limit.

---

:: id=partial-sums-and-convergence-16 kp=partial-sums-and-convergence d=5
? A series has partial sums $S_k = \dfrac{k}{k+1} + \dfrac{1}{2^k}$. Find the term $a_2$. Give an exact fraction.

**Answer:** -\frac{1}{12}
**Explain:** $S_2 = \tfrac23 + \tfrac14 = \tfrac{11}{12}$ and $S_1 = \tfrac12 + \tfrac12 = 1$, so $a_2 = \tfrac{11}{12} - 1 = -\tfrac1{12}$.
**Solution:**
**Step:** $S_1 = \tfrac12 + \tfrac12 = 1$.
**Step:** $S_2 = \tfrac23 + \tfrac14 = \tfrac{8 + 3}{12} = \tfrac{11}{12}$.
**Step:** $a_2 = S_2 - S_1 = -\tfrac{1}{12}$. A term can be negative even when partial sums are mostly increasing.

---

:: id=series-algebra-rules-01 kp=series-algebra-rules d=1
? Given $\sum_{n=1}^{\infty} a_n = 6$, find $\sum_{n=1}^{\infty} 4a_n$.

**Answer:** 24
**Explain:** A constant multiple passes through: $4 \cdot 6 = 24$.

---

:: id=series-algebra-rules-02 kp=series-algebra-rules d=1
? Given $\sum_{n=1}^{\infty} a_n = 4$ and $\sum_{n=1}^{\infty} b_n = 7$, find $\sum_{n=1}^{\infty} (a_n + b_n)$.

**Answer:** 11
**Explain:** Convergent series add: $4 + 7 = 11$.

---

:: id=series-algebra-rules-03 kp=series-algebra-rules d=1
? Given that $\sum_{n=1}^{\infty} a_n$ converges, what can be said about $\sum_{n=50}^{\infty} a_n$?

1. It diverges {mistake=finite-terms-change-convergence}
2. It converges
3. It converges only if $a_n \to 0$ {mistake=terms-to-zero-enough}
4. There is not enough information {mistake=finite-terms-change-convergence}
5. It converges to the same value {mistake=finite-terms-change-convergence}

**Correct:** 2
**Explain:** Removing finitely many terms never changes convergence, though it does change the value.

---

:: id=series-algebra-rules-04 kp=series-algebra-rules d=2
? Given $\sum_{n=1}^{\infty} a_n = 10$ and $\sum_{n=1}^{\infty} b_n = 3$, find $\sum_{n=1}^{\infty} (a_n - 2b_n)$.

**Answer:** 4
**Explain:** $10 - 2(3) = 4$.

---

:: id=series-algebra-rules-05 kp=series-algebra-rules d=2
? Given $\sum_{n=1}^{\infty} a_n = 9$, $a_1 = 2$ and $a_2 = 3$, find $\sum_{n=3}^{\infty} a_n$.

**Answer:** 4
**Explain:** $9 - 2 - 3 = 4$.

---

:: id=series-algebra-rules-06 kp=series-algebra-rules d=2
? $\sum_{n=1}^{\infty} a_n$ converges and $\sum_{n=1}^{\infty} b_n$ diverges. What is true of $\sum_{n=1}^{\infty} (a_n + b_n)$?

1. It converges {mistake=two-divergent-rule}
2. It diverges
3. It converges to $0$ {mistake=two-divergent-rule}
4. It could converge or diverge {mistake=two-divergent-rule}
5. It converges only if $b_n \to 0$ {mistake=terms-to-zero-enough}

**Correct:** 2
**Explain:** Otherwise $b_n = (a_n + b_n) - a_n$ would give a convergent series.

---

:: id=series-algebra-rules-07 kp=series-algebra-rules d=2
? Given $\sum_{n=1}^{\infty} \dfrac{1}{2^n} = 1$ and $\sum_{n=1}^{\infty} \dfrac{1}{3^n} = \dfrac12$, find $\sum_{n=1}^{\infty} \left(\dfrac{4}{2^n} + \dfrac{6}{3^n}\right)$.

**Answer:** 7
**Explain:** $4(1) + 6\left(\tfrac12\right) = 7$.

---

:: id=series-algebra-rules-08 kp=series-algebra-rules d=3
? $\sum_{n=1}^{\infty} a_n$ and $\sum_{n=1}^{\infty} b_n$ both diverge. What is true of $\sum_{n=1}^{\infty} (a_n + b_n)$?

1. It diverges {mistake=two-divergent-rule}
2. It converges {mistake=two-divergent-rule}
3. It converges to $0$ {mistake=two-divergent-rule}
4. It diverges to $+\infty$ {mistake=two-divergent-rule}
5. It may converge or diverge; the information does not decide

**Correct:** 5
**Explain:** With $a_n = 1$ and $b_n = 1$ the sum diverges, but with $a_n = 1$ and $b_n = -1$ every term of the sum is $0$ and it converges.

---

:: id=series-algebra-rules-09 kp=series-algebra-rules d=3
? $\sum_{n=1}^{\infty} a_n$ converges. What is true of $\sum_{n=1}^{\infty} \left(a_n + 0.001\right)$?

1. It converges {mistake=terms-to-zero-enough}
2. It diverges
3. It converges to $0.001$ {mistake=term-versus-partial-sum}
4. It converges only if $a_n \to 0$ {mistake=terms-to-zero-enough}
5. It may converge or diverge {mistake=two-divergent-rule}

**Correct:** 2
**Explain:** $\sum 0.001$ diverges (partial sums $0.001k$). Convergent $+$ divergent is divergent.

---

:: id=series-algebra-rules-10 kp=series-algebra-rules d=3
? Given $\sum_{n=1}^{\infty} a_n = 8$ and $\sum_{n=1}^{\infty} (a_n - b_n) = 3$, find $\sum_{n=1}^{\infty} b_n$.

**Answer:** 5
**Explain:** $\sum b_n = \sum a_n - \sum (a_n - b_n) = 8 - 3 = 5$.
**Solution:**
**Step:** Write $b_n = a_n - (a_n - b_n)$.
**Step:** Both series on the right converge, so subtract their sums.
**Step:** $8 - 3 = 5$.

---

:: id=series-algebra-rules-11 kp=series-algebra-rules d=3
? Given $\sum_{n=4}^{\infty} a_n = 12$, $a_1 = 1$, $a_2 = 2$ and $a_3 = 3$, find $\sum_{n=1}^{\infty} a_n$.

**Answer:** 18
**Explain:** Add the three missing terms: $12 + 1 + 2 + 3 = 18$.

---

:: id=series-algebra-rules-12 kp=series-algebra-rules d=3
? Which pair shows that the sum of two divergent series can converge?

1. $\sum 1$ and $\sum 2$ {mistake=two-divergent-rule}
2. $\sum (-1)^n$ and $\sum (-1)^{n+1}$
3. $\sum \tfrac{1}{n}$ and $\sum \tfrac{1}{n^2}$ {mistake=two-divergent-rule}
4. $\sum 3$ and $\sum n$ {mistake=two-divergent-rule}
5. $\sum 2^n$ and $\sum 3^n$ {mistake=two-divergent-rule}

**Correct:** 2
**Explain:** The terms $(-1)^n$ and $(-1)^{n+1}$ cancel exactly, so the sum series is $0 + 0 + \cdots$, which converges. Each of the two series diverges (partial sums alternate).

---

:: id=series-algebra-rules-13 kp=series-algebra-rules d=4
? Given $\sum_{n=1}^{\infty} a_n = 3$, $\sum_{n=2}^{\infty} b_n = 5$ and $b_1 = 1$, find $\sum_{n=1}^{\infty} (2a_n - b_n)$.

**Answer:** 0
**Explain:** $\sum_{n=1}^{\infty} b_n = 1 + 5 = 6$, so the total is $2(3) - 6 = 0$.
**Solution:**
**Step:** Restore the first term: $\sum_{n=1}^{\infty} b_n = b_1 + 5 = 6$.
**Step:** Combine: $2\sum a_n - \sum b_n = 6 - 6$.
**Step:** The result is $0$.

---

:: id=series-algebra-rules-14 kp=series-algebra-rules d=4
? Given $\sum_{n=1}^{\infty} (3a_n + 2b_n) = 17$ and $\sum_{n=1}^{\infty} (a_n - b_n) = 1$, find $\sum_{n=1}^{\infty} a_n$. Give an exact fraction.

**Answer:** \frac{19}{5}
**Explain:** Let $A = \sum a_n$ and $B = \sum b_n$. Then $3A + 2B = 17$ and $A - B = 1$, so $5A = 19$.
**Solution:**
**Step:** Let $A = \sum a_n$ and $B = \sum b_n$. The two given combinations are independent, so $A$ and $B$ are determined by them.
**Step:** $3A + 2B = 17$ and $2A - 2B = 2$; add: $5A = 19$.
**Step:** $A = \tfrac{19}{5}$.

---

:: id=series-algebra-rules-15 kp=series-algebra-rules d=4
? Suppose $\sum_{n=1}^{\infty} a_n$ diverges. For how many real numbers $K$ does $\sum_{n=1}^{\infty} K a_n$ converge?

**Answer:** 1
**Explain:** Only $K = 0$ works: it turns every term into $0$. For $K \ne 0$ the series still diverges.

---

:: id=series-algebra-rules-16 kp=series-algebra-rules d=5
? A sequence $b_n$ satisfies $b_1 = 3$ and $b_{n+1} = a_n$ for all $n \ge 1$, and $\sum_{n=1}^{\infty} a_n = 4$. Find $\sum_{n=1}^{\infty} b_n$.

**Answer:** 7
**Explain:** $\sum_{n=1}^{\infty} b_n = b_1 + \sum_{n=2}^{\infty} b_n = 3 + \sum_{n=1}^{\infty} a_n = 7$.
**Solution:**
**Step:** The series $\sum_{n=2}^{\infty} b_n$ lists $b_2, b_3, \dots = a_1, a_2, \dots$.
**Step:** So $\sum_{n=2}^{\infty} b_n = \sum_{n=1}^{\infty} a_n = 4$.
**Step:** Add the first term: $3 + 4 = 7$.

---

:: id=telescoping-series-01 kp=telescoping-series d=1
? Find $\displaystyle\sum_{n=1}^{3} \left(\frac1n - \frac1{n+1}\right)$. Give an exact fraction.

**Answer:** \frac{3}{4}
**Explain:** Everything cancels except $1 - \tfrac14 = \tfrac34$.

---

:: id=telescoping-series-02 kp=telescoping-series d=1
? Find $\displaystyle\sum_{n=1}^{\infty} \left(\frac1n - \frac1{n+1}\right)$.

**Answer:** 1
**Explain:** $S_k = 1 - \tfrac{1}{k+1} \to 1$.

---

:: id=telescoping-series-03 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+2)}$. Give an exact fraction.

**Answer:** \frac{3}{4}
**Explain:** $\tfrac12\left(\tfrac1n - \tfrac1{n+2}\right)$ telescopes to $\tfrac12\left(1 + \tfrac12\right) = \tfrac34$.

---

:: id=telescoping-series-04 kp=telescoping-series d=2
? Find $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{n^2} - \frac{1}{(n+1)^2}\right)$.

**Answer:** 1
**Explain:** $S_k = 1 - \dfrac{1}{(k+1)^2} \to 1$.

---

:: id=telescoping-series-05 kp=telescoping-series d=2
? Find the partial sum $S_9$ of $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$. Give an exact fraction.

**Answer:** \frac{9}{10}
**Explain:** $S_k = 1 - \dfrac{1}{k+1}$, so $S_9 = 1 - \tfrac1{10} = \tfrac{9}{10}$.

---

:: id=telescoping-series-06 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=2}^{\infty} \frac{1}{n^2 - 1}$. Give an exact fraction.

**Answer:** \frac{3}{4}
**Explain:** $\dfrac{1}{(n-1)(n+1)} = \tfrac12\left(\tfrac1{n-1} - \tfrac1{n+1}\right)$, leaving $\tfrac12\left(1 + \tfrac12\right)$.
**Solution:**
**Step:** Factor $n^2 - 1 = (n-1)(n+1)$ and split into $\tfrac12\left(\tfrac1{n-1} - \tfrac1{n+1}\right)$.
**Step:** In $S_k$ the survivors are $\tfrac1{1}$, $\tfrac12$ and the two tail pieces, which vanish.
**Step:** The sum is $\tfrac12\left(1 + \tfrac12\right) = \tfrac34$.

---

:: id=telescoping-series-07 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{2}{n(n+3)}$. Give an exact fraction.

**Answer:** \frac{11}{9}
**Explain:** $\dfrac{2}{n(n+3)} = \tfrac23\left(\tfrac1n - \tfrac1{n+3}\right)$, and the survivors are $1 + \tfrac12 + \tfrac13 = \tfrac{11}{6}$.
**Solution:**
**Step:** $\dfrac{1}{n(n+3)} = \tfrac13\left(\tfrac1n - \tfrac1{n+3}\right)$, so the term is $\tfrac23\left(\tfrac1n - \tfrac1{n+3}\right)$.
**Step:** Three leading pieces survive: $1 + \tfrac12 + \tfrac13 = \tfrac{11}{6}$.
**Step:** The sum is $\tfrac23 \cdot \tfrac{11}{6} = \tfrac{11}{9}$.

---

:: id=telescoping-series-08 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(2n-1)(2n+1)}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\tfrac12\left(\tfrac{1}{2n-1} - \tfrac{1}{2n+1}\right)$ leaves $\tfrac12 \cdot 1$.
**Solution:**
**Step:** Split: $\dfrac{1}{(2n-1)(2n+1)} = \tfrac12\left(\dfrac1{2n-1} - \dfrac1{2n+1}\right)$.
**Step:** $S_k = \tfrac12\left(1 - \tfrac{1}{2k+1}\right)$.
**Step:** The limit is $\tfrac12$.

---

:: id=telescoping-series-09 kp=telescoping-series d=3
? The terms of $\sum_{n=1}^{\infty} \left(\sqrt{n+1} - \sqrt{n}\right)$ telescope, giving $S_k = \sqrt{k+1} - 1$. What is true?

1. It converges to $-1$ {mistake=leftover-terms-dropped}
2. It converges to $0$ {mistake=terms-to-zero-enough}
3. It converges to $1$ {mistake=leftover-terms-dropped}
4. It diverges to $+\infty$
5. It diverges because it oscillates {mistake=oscillating-partial-sums}

**Correct:** 4
**Explain:** $\sqrt{k+1} - 1$ grows without bound. Telescoping does not guarantee convergence: the leftover tail must have a finite limit.

---

:: id=telescoping-series-10 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{n+1} - \frac{1}{n+3}\right)$. Give an exact fraction.

**Answer:** \frac{5}{6}
**Explain:** The survivors are $\tfrac12 + \tfrac13 = \tfrac56$.
**Solution:**
**Step:** The first terms are $\left(\tfrac12 - \tfrac14\right) + \left(\tfrac13 - \tfrac15\right) + \left(\tfrac14 - \tfrac16\right) + \cdots$.
**Step:** From $\tfrac14$ on, each fraction cancels against a later one.
**Step:** Only $\tfrac12 + \tfrac13 = \tfrac56$ remains.

---

:: id=telescoping-series-11 kp=telescoping-series d=3
? Find $\displaystyle\sum_{n=3}^{\infty} \frac{1}{n(n-1)}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac{1}{n}$, and the first surviving piece is $\tfrac1{2}$.
**Solution:**
**Step:** $\dfrac{1}{n(n-1)} = \dfrac{1}{n-1} - \dfrac1n$.
**Step:** Starting at $n = 3$ the first piece is $\tfrac12$.
**Step:** $S_k = \tfrac12 - \tfrac1k \to \tfrac12$.

---

:: id=telescoping-series-12 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{4}{n(n+1)(n+2)}$.

**Answer:** 1
**Explain:** $\dfrac{1}{n(n+1)(n+2)} = \tfrac12\left(\dfrac{1}{n(n+1)} - \dfrac{1}{(n+1)(n+2)}\right)$, so the series sums to $\tfrac12\cdot\tfrac12 = \tfrac14$ and $4\cdot\tfrac14 = 1$.
**Solution:**
**Step:** Check the split: $\dfrac{1}{n(n+1)} - \dfrac{1}{(n+1)(n+2)} = \dfrac{2}{n(n+1)(n+2)}$.
**Step:** So $\dfrac{1}{n(n+1)(n+2)} = \tfrac12 c_n - \tfrac12 c_{n+1}$ with $c_n = \dfrac{1}{n(n+1)}$.
**Step:** The sum is $\tfrac12 c_1 = \tfrac14$, and multiplying by $4$ gives $1$.

---

:: id=telescoping-series-13 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+4)}$. Give an exact fraction.

**Answer:** \frac{25}{48}
**Explain:** $\tfrac14\left(\tfrac1n - \tfrac1{n+4}\right)$ leaves $\tfrac14\left(1 + \tfrac12 + \tfrac13 + \tfrac14\right) = \tfrac14 \cdot \tfrac{25}{12}$.
**Solution:**
**Step:** $\dfrac{1}{n(n+4)} = \tfrac14\left(\tfrac1n - \tfrac1{n+4}\right)$.
**Step:** Four leading pieces survive: $1 + \tfrac12 + \tfrac13 + \tfrac14 = \tfrac{25}{12}$.
**Step:** Multiply by $\tfrac14$: $\tfrac{25}{48}$.

---

:: id=telescoping-series-14 kp=telescoping-series d=4
? Find $\displaystyle\sum_{n=1}^{\infty} \left(\arctan(n+1) - \arctan n\right)$ to $3$ decimal places.

**Answer:** 0.785
**Tolerance:** 0.0006
**Explain:** $S_k = \arctan(k+1) - \arctan 1 \to \tfrac\pi2 - \tfrac\pi4 = \tfrac\pi4 \approx 0.785$.
**Solution:**
**Step:** The partial sum collapses to $\arctan(k+1) - \arctan 1$.
**Step:** As $k \to \infty$, $\arctan(k+1) \to \tfrac\pi2$.
**Step:** The sum is $\tfrac\pi2 - \tfrac\pi4 = \tfrac\pi4 \approx 0.785$.

---

:: id=telescoping-series-15 kp=telescoping-series d=5
? Find $\displaystyle\sum_{n=2}^{\infty} \ln\!\left(1 - \frac{1}{n^2}\right)$ to $3$ decimal places.

**Answer:** -0.693
**Tolerance:** 0.0006
**Explain:** $1 - \tfrac1{n^2} = \tfrac{(n-1)(n+1)}{n^2}$, so the logs telescope to $-\ln 2 \approx -0.693$.
**Solution:**
**Step:** $\ln\!\left(1 - \tfrac1{n^2}\right) = \bigl[\ln(n-1) - \ln n\bigr] + \bigl[\ln(n+1) - \ln n\bigr]$.
**Step:** Over $n = 2, \dots, k$ the first brackets add to $-\ln k$ and the second to $\ln(k+1) - \ln 2$.
**Step:** $S_k = \ln\tfrac{k+1}{k} - \ln 2 \to -\ln 2 \approx -0.693$.

---

:: id=telescoping-series-16 kp=telescoping-series d=4
? For $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n+1)}$, find the smallest $k$ with $S_k > 0.99$.

**Answer:** 100
**Explain:** $S_k = \dfrac{k}{k+1} > 0.99$ needs $k > 99$.
**Solution:**
**Step:** $S_k = 1 - \dfrac{1}{k+1}$.
**Step:** $S_k > 0.99$ means $\dfrac{1}{k+1} < 0.01$, so $k + 1 > 100$.
**Step:** The smallest integer is $k = 100$.
