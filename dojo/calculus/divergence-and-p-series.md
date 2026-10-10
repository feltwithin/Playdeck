---
topic: divergence-and-p-series
title: The nth-Term Test and p-Series
order: 25
kps:
  - key: nth-term-test
    title: Detecting divergence by the limit of the terms
    prerequisites: [infinite-series-basics/partial-sums-and-convergence, limits-of-sequences/limit-by-growth-rates]
  - key: p-series-test
    title: Deciding convergence of p-series and the harmonic series
    prerequisites: [infinite-series-basics/partial-sums-and-convergence]
mistakes:
  nth-term-converse: "Terms tending to $0$ does not prove convergence. The nth-term test can only prove divergence."
  inconclusive-misread: "When the terms tend to $0$ this test says nothing. Neither convergence nor divergence follows from it."
  limit-not-computed: "Compute the limit of the terms first. If it is not $0$ (or does not exist), the series diverges."
  p-boundary-included: "At $p = 1$ you have $1 + \\frac12 + \\frac13 + \\cdots$, and that diverges. Convergence needs $p > 1$ strictly."
  p-direction-reversed: "Larger $p$ makes the terms shrink faster, so convergence needs $p$ large, not small."
  root-exponent-misread: "Rewrite roots as fractional powers first: $\\sqrt{n} = n^{1/2}$, $\\sqrt[3]{n^2} = n^{2/3}$."
  sum-of-terms-versus-limit: "Convergence of a series is about its partial sums. Being able to say the terms are small is not the same thing."
---

# Lesson: full
:: id=divergence-and-p-series-lesson minutes=16 title="The nth-term test and p-series"

## A quick way to prove divergence
:: role=tutorial

If a series $\sum a_n$ converges, its terms must shrink to $0$: otherwise the running totals keep jumping by amounts bounded away from $0$ and cannot settle. Turning that around gives the **nth-term test for divergence**:

$$\text{if } \lim_{n\to\infty} a_n \ne 0 \text{ or does not exist, then } \sum a_n \text{ diverges.}$$

The test works in one direction only. If $a_n \to 0$ it tells you **nothing**: $\sum \frac1{n^2}$ converges, while $\sum \frac{1}{n}$ diverges, and both have terms tending to $0$.

---

## Example: when the test applies and when it is silent
:: role=example kp=nth-term-test

Decide what the nth-term test says about $\displaystyle\sum_{n=1}^{\infty} \frac{4n^2 + 1}{3n^2 - 2}$ and about $\displaystyle\sum_{n=1}^{\infty} \frac{4n+1}{3n^2 - 2}$.

For the first, $a_n \to \dfrac43 \ne 0$, so the series **diverges**.

For the second, $a_n \to 0$, so the test is **inconclusive**. Another test would be needed.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-1
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{5n - 3}{2n + 7}$?

1. It converges, because the terms are bounded {mistake=nth-term-converse}
2. It diverges, because the terms tend to $\tfrac52$
3. It is inconclusive, because the terms tend to $0$ {mistake=limit-not-computed}
4. It converges to $\tfrac52$ {mistake=sum-of-terms-versus-limit}
5. It diverges, because the terms tend to $\infty$ {mistake=limit-not-computed}

**Correct:** 2
**Explain:** The degrees match, so $a_n \to \tfrac52 \ne 0$ and the series diverges.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-1b
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{\ln n}{n^{2}}$?

1. It diverges {mistake=limit-not-computed}
2. It converges {mistake=nth-term-converse}
3. It is inconclusive, because the terms tend to $0$
4. It diverges, because $\ln n \to \infty$ {mistake=limit-not-computed}
5. It converges to $0$ {mistake=sum-of-terms-versus-limit}

**Correct:** 3
**Explain:** $\dfrac{\ln n}{n^2} \to 0$, so the test cannot decide.

---

## p-series
:: role=tutorial

A **p-series** is $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p}}$. It converges exactly when $p > 1$ and diverges when $p \le 1$. The boundary case $p = 1$ gives the **harmonic series** $1 + \tfrac12 + \tfrac13 + \cdots$: it still diverges, despite terms tending to $0$. Constant multiples don't matter: $\sum \frac{c}{n^p}$ has the same behaviour for $c \ne 0$.

To use the test, first rewrite the general term as a power of $n$: $\dfrac{1}{\sqrt{n}} = n^{-1/2}$ has $p = \tfrac12$.

---

## Example: rewriting before applying the test
:: role=example kp=p-series-test

Decide whether $\displaystyle\sum_{n=1}^{\infty} \frac{7}{\sqrt[3]{n^{4}}}$ converges.

Rewrite $\sqrt[3]{n^4} = n^{4/3}$, so the term is $7\cdot\dfrac{1}{n^{4/3}}$. This is a constant times a p-series with $p = \tfrac43 > 1$, so the series **converges**.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-1
? For $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n\sqrt{n}}$, find the value of $p$. Give an exact fraction.

**Answer:** \frac{3}{2}
**Explain:** $n\sqrt n = n^{3/2}$, so $p = \tfrac32$ and the series converges.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-1b
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p}}$ converges?

**Answer:** 2
**Explain:** Convergence needs $p > 1$, and the smallest integer exceeding $1$ is $2$.

---

# Lesson: recap
:: id=divergence-and-p-series-recap minutes=4

## Recap
:: role=tutorial

If $a_n \not\to 0$, $\sum a_n$ diverges. If $a_n \to 0$, the nth-term test is silent. The p-series $\sum n^{-p}$ converges iff $p > 1$; the harmonic series ($p = 1$) diverges. Rewrite roots as fractional powers before reading $p$.

---

## nth-term test
:: role=example kp=nth-term-test

$\sum \dfrac{n}{n + 2}$: terms $\to 1$, so it diverges.

---

## p-series
:: role=example kp=p-series-test

$\sum \dfrac{1}{n^{1.2}}$: $p = 1.2 > 1$, so it converges.

---

# Practice

:: id=nth-term-test-01 kp=nth-term-test d=1
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n + 1}$?

1. It diverges, because the terms tend to $1$
2. It converges, because the terms are below $1$ {mistake=nth-term-converse}
3. It is inconclusive {mistake=limit-not-computed}
4. It converges to $1$ {mistake=sum-of-terms-versus-limit}
5. It converges, because the terms tend to a limit {mistake=nth-term-converse}

**Correct:** 1
**Explain:** $\dfrac{n}{n+1} \to 1 \ne 0$.

---

:: id=nth-term-test-02 kp=nth-term-test d=1
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2}}$?

1. It diverges {mistake=limit-not-computed}
2. It converges {mistake=nth-term-converse}
3. It is inconclusive, because the terms tend to $0$
4. It converges to $0$ {mistake=sum-of-terms-versus-limit}
5. It diverges, because the terms decrease {mistake=limit-not-computed}

**Correct:** 3
**Explain:** The terms tend to $0$, so the test gives no information. (The series happens to converge, which a different test proves.)

---

:: id=nth-term-test-03 kp=nth-term-test d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{3n - 1}{2n + 5}$. Give an exact fraction.

**Answer:** \frac{3}{2}
**Explain:** The degrees match, so the limit is the ratio of leading coefficients. It is not $0$, so the series of these terms diverges.

---

:: id=nth-term-test-04 kp=nth-term-test d=2
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}$?

1. It diverges, because the terms do not tend to $0$
2. It converges, because the terms alternate {mistake=nth-term-converse}
3. It is inconclusive {mistake=inconclusive-misread}
4. It converges to $0$ {mistake=sum-of-terms-versus-limit}
5. It converges, because the terms are bounded {mistake=nth-term-converse}

**Correct:** 1
**Explain:** The terms $-1, 1, -1, 1, \dots$ have no limit, so the series diverges.

---

:: id=nth-term-test-05 kp=nth-term-test d=2
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n}{n^{2} + 1}$?

1. It diverges, because $\tfrac{n}{n^2+1}$ looks like $\tfrac1n$ {mistake=inconclusive-misread}
2. It converges {mistake=nth-term-converse}
3. It is inconclusive, because the terms tend to $0$
4. It diverges, because the terms tend to $1$ {mistake=limit-not-computed}
5. It converges to $0$ {mistake=sum-of-terms-versus-limit}

**Correct:** 3
**Explain:** $a_n \to 0$, so this test says nothing. (A comparison with $1/n$ would show it diverges, but that is a different argument.)

---

:: id=nth-term-test-06 kp=nth-term-test d=2
? The series $\sum a_n$ converges, and $S_k = \dfrac{k}{k+1}$ are its partial sums. What is $\displaystyle\lim_{n\to\infty} a_n$?

**Answer:** 0
**Explain:** If a series converges, its terms must tend to $0$. (Here $a_n = \dfrac{1}{n(n+1)}$.)

---

:: id=nth-term-test-07 kp=nth-term-test d=3
? What is $\displaystyle\lim_{n\to\infty}\left(1 + \frac1n\right)^{n}$ to $3$ decimal places? The nth-term test then says the series $\sum \left(1 + \tfrac1n\right)^{n}$ diverges.

**Answer:** 2.718
**Tolerance:** 0.001
**Explain:** This is the definition of $e \approx 2.718$, which is not $0$.

---

:: id=nth-term-test-08 kp=nth-term-test d=3
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \sin n$?

1. It converges, because $|\sin n| \le 1$ {mistake=nth-term-converse}
2. It diverges, because $\sin n$ does not tend to $0$
3. It is inconclusive {mistake=inconclusive-misread}
4. It converges to $0$ {mistake=sum-of-terms-versus-limit}
5. It diverges, because $\sin n$ tends to $1$ {mistake=limit-not-computed}

**Correct:** 2
**Explain:** $\sin n$ keeps wandering over $[-1, 1]$ and never settles near $0$, so the limit of the terms is not $0$.

---

:: id=nth-term-test-09 kp=nth-term-test d=3
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{10^{\,n}}$?

1. It converges, because $10^n$ grows fast {mistake=nth-term-converse}
2. It is inconclusive {mistake=inconclusive-misread}
3. It diverges, because the terms tend to $\infty$
4. It converges to $0$ {mistake=sum-of-terms-versus-limit}
5. It diverges, because the terms tend to $1$ {mistake=limit-not-computed}

**Correct:** 3
**Explain:** Factorials outgrow exponentials, so $n!/10^n \to \infty \ne 0$.

---

:: id=nth-term-test-10 kp=nth-term-test d=3
? Consider $\displaystyle\sum_{n=1}^{\infty} \frac{n^{k}}{n^{3} + 1}$ for integer $k \ge 0$. What is the smallest $k$ for which the nth-term test proves divergence?

**Answer:** 3
**Explain:** The terms tend to a nonzero limit exactly when the numerator degree is at least $3$.
**Solution:**
**Step:** If $k < 3$ the denominator has the higher degree, so $a_n \to 0$ and the test is silent.
**Step:** If $k = 3$ the degrees match: $a_n \to 1 \ne 0$.
**Step:** So the smallest $k$ is $3$.

---

:: id=nth-term-test-11 kp=nth-term-test d=4
? Find $\displaystyle\lim_{n\to\infty}\left(\frac{n}{n+3}\right)^{n}$ to $3$ decimal places. Is the series of these terms divergent by the nth-term test?

**Answer:** 0.050
**Tolerance:** 0.001
**Explain:** $\left(1 - \tfrac{3}{n+3}\right)^{n} \to e^{-3} \approx 0.0498$, not $0$, so the series diverges.
**Solution:**
**Step:** Write $\dfrac{n}{n+3} = 1 - \dfrac{3}{n+3}$.
**Step:** $\left(1 - \tfrac{3}{n+3}\right)^{n} \to e^{-3}$.
**Step:** $e^{-3} \approx 0.050 \ne 0$, so the nth-term test proves divergence.

---

:: id=nth-term-test-12 kp=nth-term-test d=4
? What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \sqrt[n]{n}$?

1. It converges, because $\sqrt[n]{n}$ decreases {mistake=nth-term-converse}
2. It is inconclusive {mistake=inconclusive-misread}
3. It diverges, because the terms tend to $1$
4. It diverges, because the terms tend to $\infty$ {mistake=limit-not-computed}
5. It converges to $1$ {mistake=sum-of-terms-versus-limit}

**Correct:** 3
**Explain:** $n^{1/n} = e^{(\ln n)/n} \to e^0 = 1 \ne 0$.

---

:: id=nth-term-test-13 kp=nth-term-test d=4
? Which statement is true?

1. If $a_n \to 0$ then $\sum a_n$ converges {mistake=nth-term-converse}
2. If $\sum a_n$ converges then $a_n \to 0$
3. If $a_n \to 0$ then $\sum a_n$ diverges {mistake=inconclusive-misread}
4. If $\sum a_n$ diverges then $a_n \not\to 0$ {mistake=nth-term-converse}
5. If $a_n \not\to 0$ then $\sum a_n$ converges {mistake=limit-not-computed}

**Correct:** 2
**Explain:** Option 2 is the contrapositive form of the nth-term test. Option 4 is its converse, and false: $\sum \tfrac1n$ diverges though $\tfrac1n \to 0$.

---

:: id=nth-term-test-14 kp=nth-term-test d=4
? Find $\displaystyle\lim_{n\to\infty}\left(\sqrt{n^{2} + n} - n\right)$. Give an exact fraction. Then decide: does $\sum \left(\sqrt{n^2 + n} - n\right)$ diverge by the nth-term test?

**Answer:** \frac{1}{2}
**Explain:** Multiplying by the conjugate gives $\dfrac{n}{\sqrt{n^2+n}+n} \to \tfrac12 \ne 0$, so yes, it diverges.
**Solution:**
**Step:** Multiply and divide by $\sqrt{n^2+n} + n$.
**Step:** The term becomes $\dfrac{n}{\sqrt{n^2 + n} + n} = \dfrac{1}{\sqrt{1 + 1/n} + 1}$.
**Step:** The limit is $\tfrac12 \ne 0$, so the series diverges.

---

:: id=nth-term-test-15 kp=nth-term-test d=3
? $\sum_{n=1}^{\infty} a_n$ converges. Find $\displaystyle\lim_{n\to\infty}\left(2a_n + 3a_{n+1}\right)$.

**Answer:** 0
**Explain:** Convergence forces $a_n \to 0$, and then $a_{n+1} \to 0$ too, so the limit is $0$.

---

:: id=nth-term-test-16 kp=nth-term-test d=5
? A series has partial sums $S_n = \dfrac{n^{2}}{n + 1}$, so $a_n = S_n - S_{n-1}$. Find $\displaystyle\lim_{n\to\infty} a_n$. What does that say about convergence?

**Answer:** 1
**Explain:** $a_n = \dfrac{n^2}{n+1} - \dfrac{(n-1)^2}{n} = \dfrac{n^2 + n - 1}{n(n+1)} \to 1 \ne 0$, so the series diverges.
**Solution:**
**Step:** $a_n = \dfrac{n^3 - (n-1)^2(n+1)}{n(n+1)}$.
**Step:** Expand $(n-1)^2(n+1) = n^3 - n^2 - n + 1$, so the numerator is $n^2 + n - 1$.
**Step:** $\dfrac{n^2+n-1}{n^2+n} \to 1 \ne 0$, so the series diverges. (Indeed $S_n \to \infty$.)

---

:: id=p-series-test-01 kp=p-series-test d=1
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2}}$ converge?

1. Yes, because $p = 2 > 1$
2. No, because the terms tend to $0$ slowly {mistake=p-direction-reversed}
3. No, because $p > 1$ {mistake=p-direction-reversed}
4. Yes, because the terms tend to $0$ {mistake=nth-term-converse}
5. Only if $p = 1$ {mistake=p-boundary-included}

**Correct:** 1
**Explain:** A p-series converges exactly when $p > 1$.

---

:: id=p-series-test-02 kp=p-series-test d=1
? Does the harmonic series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n}$ converge?

1. Yes, because its terms tend to $0$ {mistake=nth-term-converse}
2. Yes, because $p = 1$ is the boundary {mistake=p-boundary-included}
3. No, because $p = 1 \le 1$
4. Yes, to $\ln 2$ {mistake=sum-of-terms-versus-limit}
5. No, because its terms do not tend to $0$ {mistake=limit-not-computed}

**Correct:** 3
**Explain:** $p = 1$ is not greater than $1$, so it diverges, even though the terms tend to $0$.

---

:: id=p-series-test-03 kp=p-series-test d=1
? Find the value of $p$ for $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3/2}}$. Give an exact fraction.

**Answer:** \frac{3}{2}
**Explain:** The exponent of $n$ in the denominator is $\tfrac32$, which is greater than $1$, so it converges.

---

:: id=p-series-test-04 kp=p-series-test d=2
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$ converge?

1. Yes, because the terms tend to $0$ {mistake=nth-term-converse}
2. Yes, because $p = 2$ {mistake=root-exponent-misread}
3. No, because $p = \tfrac12 \le 1$
4. Yes, because $p = \tfrac12 > 0$ {mistake=p-direction-reversed}
5. Only for $n > 1$ {mistake=p-boundary-included}

**Correct:** 3
**Explain:** $\dfrac{1}{\sqrt n} = n^{-1/2}$ has $p = \tfrac12 \le 1$, so it diverges.

---

:: id=p-series-test-05 kp=p-series-test d=2
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{5}{n^{p}}$ converges?

**Answer:** 2
**Explain:** The constant $5$ doesn't matter; we need $p > 1$.

---

:: id=p-series-test-06 kp=p-series-test d=2
? Does $\displaystyle\sum_{n=1}^{\infty} n^{-1.01}$ converge?

1. Yes, because $1.01 > 1$
2. No, because $1.01$ is so close to $1$ {mistake=p-boundary-included}
3. No, because the exponent is negative {mistake=p-direction-reversed}
4. Yes, because the terms tend to $0$ {mistake=nth-term-converse}
5. It depends on the first term {mistake=sum-of-terms-versus-limit}

**Correct:** 1
**Explain:** $p = 1.01 > 1$, so it converges (very slowly).

---

:: id=p-series-test-07 kp=p-series-test d=2
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{3}{n^{2}}$ converge?

1. Yes, because it is a constant times a p-series with $p = 2$
2. No, because of the factor $3$ {mistake=p-direction-reversed}
3. No, because the first term exceeds $1$ {mistake=sum-of-terms-versus-limit}
4. Yes, to $3$ {mistake=sum-of-terms-versus-limit}
5. Only if the factor is $1$ {mistake=p-boundary-included}

**Correct:** 1
**Explain:** Constant multiples don't change convergence.

---

:: id=p-series-test-08 kp=p-series-test d=3
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{n^{2}}}$ converge?

1. Yes, because $p = 3$ {mistake=root-exponent-misread}
2. Yes, because $p = \tfrac32$ {mistake=root-exponent-misread}
3. No, because $p = \tfrac23 \le 1$
4. Yes, because $p = 2$ {mistake=root-exponent-misread}
5. No, because $p = 2$ {mistake=root-exponent-misread}

**Correct:** 3
**Explain:** $\sqrt[3]{n^2} = n^{2/3}$, so $p = \tfrac23 \le 1$ and the series diverges.

---

:: id=p-series-test-09 kp=p-series-test d=3
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p-1}}$ converges?

**Answer:** 2
**Explain:** We need $2p - 1 > 1$, so $p > 1$, and the smallest integer is $2$.
**Solution:**
**Step:** The exponent in the denominator is $2p - 1$.
**Step:** Convergence requires $2p - 1 > 1$, i.e. $p > 1$.
**Step:** The smallest integer is $2$.

---

:: id=p-series-test-10 kp=p-series-test d=3
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^{2}}$ converge?

1. Yes, because it equals $n^{-3/2}$ with $p = \tfrac32$
2. No, because of the $\sqrt n$ in the numerator {mistake=root-exponent-misread}
3. No, because $p = \tfrac12$ {mistake=root-exponent-misread}
4. Yes, because $p = 2$ {mistake=root-exponent-misread}
5. No, because $p = \tfrac52$ is too large {mistake=p-direction-reversed}

**Correct:** 1
**Explain:** $\dfrac{n^{1/2}}{n^2} = n^{-3/2}$, which has $p = \tfrac32 > 1$.

---

:: id=p-series-test-11 kp=p-series-test d=3
? Does $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt[3]{n}}{n^{2}}$ converge?

1. Yes, with $p = \tfrac53$
2. No, with $p = \tfrac13$ {mistake=root-exponent-misread}
3. No, with $p = \tfrac73$ {mistake=p-direction-reversed}
4. Yes, with $p = 2$ {mistake=root-exponent-misread}
5. No, because of the cube root {mistake=root-exponent-misread}

**Correct:** 1
**Explain:** $n^{1/3}/n^2 = n^{-5/3}$, so $p = \tfrac53 > 1$.

---

:: id=p-series-test-12 kp=p-series-test d=4
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p-3}}$ converges?

**Answer:** 5
**Explain:** We need $p - 3 > 1$, so $p > 4$.
**Solution:**
**Step:** The exponent in the denominator is $p - 3$.
**Step:** Require $p - 3 > 1$, i.e. $p > 4$.
**Step:** The smallest integer is $5$.

---

:: id=p-series-test-13 kp=p-series-test d=4
? What is true of $\displaystyle\sum_{n=1}^{\infty} \left(\frac{1}{n^{2}} + \frac{1}{\sqrt{n}}\right)$?

1. It converges, because both pieces tend to $0$ {mistake=nth-term-converse}
2. It converges, because one piece converges {mistake=sum-of-terms-versus-limit}
3. It diverges, because it is convergent plus divergent
4. It converges to $\tfrac32$ {mistake=sum-of-terms-versus-limit}
5. It is inconclusive {mistake=inconclusive-misread}

**Correct:** 3
**Explain:** $\sum n^{-2}$ converges and $\sum n^{-1/2}$ diverges ($p = \tfrac12$), so the sum diverges.

---

:: id=p-series-test-14 kp=p-series-test d=4
? For how many integers $k$ with $1 \le k \le 10$ does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{k/4}}$ converge?

**Answer:** 6
**Explain:** We need $k/4 > 1$, so $k > 4$, giving $k = 5, 6, \dots, 10$.
**Solution:**
**Step:** Convergence needs $\tfrac{k}{4} > 1$, i.e. $k > 4$.
**Step:** The integers from $1$ to $10$ that exceed $4$ are $5$ through $10$.
**Step:** That is $6$ values (note $k = 4$ gives $p = 1$ and diverges).

---

:: id=p-series-test-15 kp=p-series-test d=4
? For how many integers $a$ with $|a| \le 5$ does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{a^{2}}}$ converge?

**Answer:** 8
**Explain:** We need $a^2 > 1$, so $|a| \ge 2$: $a \in \{\pm 2, \pm 3, \pm 4, \pm 5\}$.
**Solution:**
**Step:** The exponent is $a^2$, and we need $a^2 > 1$.
**Step:** For integers this means $|a| \ge 2$ (as $a = 0, \pm 1$ give $p = 0, 1$).
**Step:** Within $|a| \le 5$ there are $8$ such values.

---

:: id=p-series-test-16 kp=p-series-test d=5
? For $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{\ln b}}$ with $b > 0$, what is the smallest integer $b$ for which the series converges?

**Answer:** 3
**Explain:** Convergence needs $\ln b > 1$, i.e. $b > e \approx 2.718$, so the smallest integer is $3$.
**Solution:**
**Step:** The exponent in the denominator is $p = \ln b$.
**Step:** $p > 1$ means $\ln b > 1$, so $b > e \approx 2.718$.
**Step:** The smallest integer greater than $e$ is $3$.
