---
topic: absolute-and-conditional-convergence
title: Absolute and Conditional Convergence
order: 29
kps:
  - key: classify-convergence-type
    title: Classifying a series as absolutely convergent, conditionally convergent or divergent
    prerequisites: [alternating-series/alternating-series-test, comparison-tests/limit-comparison-test, ratio-and-root-tests/ratio-test]
  - key: rearrangement-and-statements
    title: Reasoning about statements involving absolute convergence and rearrangements
    prerequisites: [classify-convergence-type]
mistakes:
  alternating-implies-convergent: "A series with alternating signs is not automatically convergent. The unsigned terms must tend to $0$ and decrease."
  absolute-test-skipped: "First test $\\sum |a_n|$. If it converges, the series is absolutely convergent and you are done."
  conditional-versus-absolute: "Absolute means $\\sum |a_n|$ converges. Conditional means $\\sum a_n$ converges but $\\sum |a_n|$ diverges."
  divergent-from-absolute: "$\\sum |a_n|$ diverging does not make $\\sum a_n$ diverge. Cancellation between signs can rescue convergence."
  nth-term-missed: "Check whether the terms tend to $0$ first. If not, the series is divergent, whatever the signs."
  rearrangement-misapplied: "Rearranging is harmless for absolutely convergent series. Only conditionally convergent series can be rearranged to a different sum."
  converse-error: "Absolute convergence implies convergence, but convergence does not imply absolute convergence."
---

# Lesson: full
:: id=absolute-and-conditional-lesson minutes=18 title="Absolute and conditional convergence"

## Three possible fates
:: role=tutorial

For a series $\sum a_n$ whose terms may be positive or negative there are exactly three possibilities:

- **Absolutely convergent:** $\sum |a_n|$ converges. Then $\sum a_n$ converges too.
- **Conditionally convergent:** $\sum a_n$ converges, but $\sum |a_n|$ diverges. The convergence depends on cancellation between positive and negative terms.
- **Divergent:** $\sum a_n$ diverges.

A reliable routine:

1. If $a_n \not\to 0$, the series diverges.
2. Test $\sum |a_n|$ (p-series, comparison, ratio, root). If it converges, you are done: absolute.
3. Otherwise try to prove $\sum a_n$ converges, typically by the alternating series test. If it does, the series is conditional.

---

## Example: classifying an alternating series
:: role=example kp=classify-convergence-type

Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{\sqrt{n}}{n + 2}$.

The terms $\dfrac{\sqrt n}{n+2} \to 0$, so step 1 does not kill it.

Absolute series: $\sum \dfrac{\sqrt n}{n+2}$. Limit comparison with $\dfrac{1}{\sqrt n}$ gives $L = 1$, and $\sum n^{-1/2}$ diverges ($p = \tfrac12$). So it is **not** absolutely convergent.

Alternating test: $b_n = \dfrac{\sqrt n}{n+2} \to 0$, and $f'(x) = \dfrac{2 - x}{2\sqrt{x}\,(x+2)^2} < 0$ for $x > 2$, so $b_n$ is eventually decreasing. The series converges.

So it converges while failing absolute convergence, which we call **conditionally convergent**.

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-1
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3/2}}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=alternating-implies-convergent}
4. Convergent, but we cannot say how {mistake=absolute-test-skipped}
5. Absolutely convergent and divergent {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $\sum |a_n| = \sum n^{-3/2}$ is a p-series with $p = \tfrac32 > 1$, so the series is absolutely convergent.

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-1b
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n + 4}$.

1. Absolutely convergent {mistake=absolute-test-skipped}
2. Conditionally convergent
3. Divergent {mistake=divergent-from-absolute}
4. Divergent, because the terms alternate {mistake=alternating-implies-convergent}
5. Absolutely convergent, because the terms tend to $0$ {mistake=nth-term-missed}

**Correct:** 2
**Explain:** $\sum \dfrac{1}{n+4}$ diverges (like the harmonic series), but the alternating series test shows $\sum \dfrac{(-1)^{n+1}}{n+4}$ converges.

---

## Statements and rearrangements
:: role=tutorial

Key facts for reasoning about general series:

- **Absolute $\Rightarrow$ convergent**, but not the other way round.
- **Absolutely convergent** series can be rearranged freely: every rearrangement converges to the same sum.
- **Conditionally convergent** series can be rearranged to converge to **any** number you like, or even to diverge. The positive terms alone sum to $+\infty$ and the negative terms to $-\infty$, which is what gives that freedom.
- For absolutely convergent $\sum a_n$, the positive part and negative part each converge, with $\sum a_n = P - N$ and $\sum |a_n| = P + N$.

---

## Example: unpacking absolute convergence
:: role=example kp=rearrangement-and-statements

Suppose $\sum a_n$ is absolutely convergent with $\sum a_n = 2$ and $\sum |a_n| = 10$. Find the sum of its positive terms $P$ and of its negative terms $N$ (as positive numbers).

$P - N = 2$ and $P + N = 10$, so $P = 6$ and $N = 4$.

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-1
? Suppose $\sum a_n$ is absolutely convergent with $\sum a_n = 3$ and $\sum |a_n| = 9$. Find the sum of its positive terms.

**Answer:** 6
**Explain:** $P - N = 3$ and $P + N = 9$ give $P = 6$.

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-1b
? $\sum a_n$ converges but $\sum |a_n|$ diverges. Which statement is true?

1. The terms can be rearranged to converge to any chosen number
2. Every rearrangement has the same sum {mistake=rearrangement-misapplied}
3. The series diverges {mistake=divergent-from-absolute}
4. It is absolutely convergent {mistake=conditional-versus-absolute}
5. No rearrangement converges {mistake=rearrangement-misapplied}

**Correct:** 1
**Explain:** This is conditional convergence, and rearrangements of conditionally convergent series can reach any sum.

---

# Lesson: recap
:: id=absolute-and-conditional-recap minutes=4

## Recap
:: role=tutorial

Test $a_n \to 0$, then $\sum |a_n|$. If $\sum|a_n|$ converges: absolute. If only $\sum a_n$ converges (usually by the alternating test): conditional. Absolute convergence implies convergence and allows free rearrangement; conditional convergence allows rearrangement to any sum.

---

## Classification
:: role=example kp=classify-convergence-type

$\sum \dfrac{(-1)^n}{n}$: $\sum \tfrac1n$ diverges, alternating test passes: conditional.

---

## Statements
:: role=example kp=rearrangement-and-statements

$\sum |a_n| = 6$ and $\sum a_n = 2$ give positive part $4$ and negative part $2$.

---

# Practice

:: id=classify-convergence-type-01 kp=classify-convergence-type d=1
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{2}}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=alternating-implies-convergent}
4. Both absolutely and conditionally convergent {mistake=conditional-versus-absolute}
5. Neither convergent nor divergent {mistake=absolute-test-skipped}

**Correct:** 1
**Explain:** $\sum \tfrac1{n^2}$ converges ($p = 2$), so the series is absolutely convergent.

---

:: id=classify-convergence-type-02 kp=classify-convergence-type d=1
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$.

1. Absolutely convergent {mistake=absolute-test-skipped}
2. Conditionally convergent
3. Divergent {mistake=divergent-from-absolute}
4. Divergent, because $\sum \tfrac1n$ diverges {mistake=divergent-from-absolute}
5. Absolutely convergent, because $\tfrac1n \to 0$ {mistake=nth-term-missed}

**Correct:** 2
**Explain:** The alternating harmonic series converges, but $\sum \tfrac1n$ diverges.

---

:: id=classify-convergence-type-03 kp=classify-convergence-type d=1
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n + 1}$.

1. Divergent, because the terms do not tend to $0$
2. Conditionally convergent {mistake=alternating-implies-convergent}
3. Absolutely convergent {mistake=absolute-test-skipped}
4. Conditionally convergent, since the signs alternate {mistake=alternating-implies-convergent}
5. Absolutely convergent, since $\tfrac{n}{n+1} < 1$ {mistake=nth-term-missed}

**Correct:** 1
**Explain:** $\dfrac{n}{n+1} \to 1 \ne 0$, so the series diverges by the nth-term test.

---

:: id=classify-convergence-type-04 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{\sqrt{n}}$.

1. Conditionally convergent
2. Absolutely convergent {mistake=absolute-test-skipped}
3. Divergent {mistake=divergent-from-absolute}
4. Divergent, because $\sum n^{-1/2}$ diverges {mistake=divergent-from-absolute}
5. Absolutely convergent, because $p = \tfrac12 > 0$ {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $\sum n^{-1/2}$ diverges ($p = \tfrac12 \le 1$), but the alternating series test shows the signed series converges.

---

:: id=classify-convergence-type-05 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3/2}}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=alternating-implies-convergent}
4. Conditionally convergent, because the signs alternate {mistake=alternating-implies-convergent}
5. Divergent, because $p = \tfrac32$ {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $p = \tfrac32 > 1$, so even without the signs the series converges.

---

:: id=classify-convergence-type-06 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{2^{\,n}}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=alternating-implies-convergent}
4. Divergent, because $r = -\tfrac12$ is negative {mistake=alternating-implies-convergent}
5. Conditionally convergent, because it alternates {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** $\sum 2^{-n}$ is a convergent geometric series.

---

:: id=classify-convergence-type-07 kp=classify-convergence-type d=2
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p}}$ is absolutely convergent?

**Answer:** 2
**Explain:** $\sum |a_n| = \sum n^{-p}$ converges iff $p > 1$.

---

:: id=classify-convergence-type-08 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{\sqrt{n}}{n + 3}$.

1. Conditionally convergent
2. Absolutely convergent {mistake=absolute-test-skipped}
3. Divergent {mistake=divergent-from-absolute}
4. Divergent, because $\sqrt n \to \infty$ {mistake=nth-term-missed}
5. Absolutely convergent, because $\dfrac{\sqrt n}{n+3} \to 0$ {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $\dfrac{\sqrt n}{n+3} \sim \dfrac{1}{\sqrt n}$, so $\sum |a_n|$ diverges, but $b_n \to 0$ and decreases eventually, so the alternating series test gives convergence.

---

:: id=classify-convergence-type-09 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n^{2} + 1}$.

1. Conditionally convergent
2. Absolutely convergent {mistake=absolute-test-skipped}
3. Divergent {mistake=nth-term-missed}
4. Divergent, because $\sum \dfrac{n}{n^2+1}$ diverges {mistake=divergent-from-absolute}
5. Absolutely convergent, since the terms tend to $0$ {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** Limit comparison with $\tfrac1n$ shows $\sum |a_n|$ diverges, while $b_n \downarrow 0$ makes the signed series converge.

---

:: id=classify-convergence-type-10 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n^{2} + 1}{n^{3} + 2n}$.

1. Conditionally convergent
2. Absolutely convergent {mistake=absolute-test-skipped}
3. Divergent {mistake=nth-term-missed}
4. Absolutely convergent, since the denominator is cubic {mistake=conditional-versus-absolute}
5. Divergent, since the signs alternate {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** The unsigned term behaves like $\tfrac1n$ ($L = 1$ against $\sum \tfrac1n$), so it is not absolute; it tends to $0$ and is eventually decreasing, so it converges conditionally.

---

:: id=classify-convergence-type-11 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{3^{\,n}}{n!}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=nth-term-missed}
4. Divergent, since $3^n$ grows {mistake=nth-term-missed}
5. Conditionally convergent, since it alternates {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** Ratio test on $|a_n|$: $\dfrac{3}{n+1} \to 0 < 1$, so the series is absolutely convergent.

---

:: id=classify-convergence-type-12 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{2^{\,n}}{n^{2}}$.

1. Divergent, because the terms do not tend to $0$
2. Absolutely convergent, because $n^2$ is a p-series {mistake=absolute-test-skipped}
3. Conditionally convergent {mistake=alternating-implies-convergent}
4. Absolutely convergent, since the ratio is $\tfrac12$ {mistake=nth-term-missed}
5. Conditionally convergent, since the signs alternate {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** Exponentials outgrow powers, so $\dfrac{2^n}{n^2} \to \infty$ and the nth-term test gives divergence.

---

:: id=classify-convergence-type-13 kp=classify-convergence-type d=4
? For how many integers $p$ with $-2 \le p \le 4$ is $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p}}$ conditionally convergent?

**Answer:** 1
**Explain:** Conditional convergence needs $0 < p \le 1$, which for integers is $p = 1$ only.
**Solution:**
**Step:** For $p \le 0$ the terms do not tend to $0$, so the series diverges.
**Step:** For $p \ge 2$ the series is absolutely convergent.
**Step:** Only $p = 1$ gives convergence without absolute convergence.

---

:: id=classify-convergence-type-14 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\sin\!\left(\frac{1}{n}\right)$.

1. Conditionally convergent
2. Absolutely convergent {mistake=absolute-test-skipped}
3. Divergent {mistake=nth-term-missed}
4. Divergent, since $\sin$ oscillates {mistake=nth-term-missed}
5. Absolutely convergent, since $\sin(1/n) \to 0$ {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $\sin(1/n)$ is comparable to $\tfrac1n$, so $\sum|a_n|$ diverges. But $\sin(1/n)$ is positive, decreasing and tends to $0$, so the alternating series test applies.

---

:: id=classify-convergence-type-15 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}\cos n}{n^{2}}$.

1. Absolutely convergent
2. Conditionally convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=alternating-implies-convergent}
4. Conditionally convergent, because $\cos n$ changes sign {mistake=alternating-implies-convergent}
5. Divergent, since $\cos n$ does not tend to $0$ {mistake=nth-term-missed}

**Correct:** 1
**Explain:** $|a_n| \le \dfrac{1}{n^2}$, so $\sum |a_n|$ converges by direct comparison.

---

:: id=classify-convergence-type-16 kp=classify-convergence-type d=5
? Consider $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{(n^{2}+1)^{k/2}}$ for integer $k \ge 1$. For which $k$ is it conditionally convergent?

**Answer:** 2
**Explain:** $|a_n| \sim n^{1-k}$. For $k = 1$ the terms tend to $1$ (divergent). For $k = 2$, $|a_n| \sim 1/n$: not absolute, but alternating test passes. For $k \ge 3$ it is absolutely convergent.
**Solution:**
**Step:** $|a_n| = \dfrac{n}{(n^2+1)^{k/2}} \sim n^{1-k}$.
**Step:** $k = 1$: $|a_n| \to 1$ (diverges). $k \ge 3$: $p = k - 1 > 1$ (absolute).
**Step:** $k = 2$: $|a_n| \sim \tfrac1n$ and $b_n \downarrow 0$, so conditional convergence.

---

:: id=rearrangement-and-statements-01 kp=rearrangement-and-statements d=1
? If $\sum |a_n|$ converges, what is true of $\sum a_n$?

1. It converges
2. It diverges {mistake=divergent-from-absolute}
3. It converges conditionally {mistake=conditional-versus-absolute}
4. It may converge or diverge {mistake=converse-error}
5. It converges only if the terms alternate {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** Absolute convergence implies convergence.

---

:: id=rearrangement-and-statements-02 kp=rearrangement-and-statements d=1
? $\sum a_n$ is absolutely convergent with sum $S$. What happens when its terms are rearranged?

1. Every rearrangement converges to $S$
2. Some rearrangement converges to a different sum {mistake=rearrangement-misapplied}
3. Some rearrangement diverges {mistake=rearrangement-misapplied}
4. Rearrangements may reach any sum {mistake=rearrangement-misapplied}
5. It depends on which terms move {mistake=rearrangement-misapplied}

**Correct:** 1
**Explain:** Absolutely convergent series are insensitive to order.

---

:: id=rearrangement-and-statements-03 kp=rearrangement-and-statements d=1
? $\sum a_n$ is absolutely convergent with $\sum a_n = 5$. What is the sum of any rearrangement?

**Answer:** 5
**Explain:** Rearranging an absolutely convergent series does not change its sum.

---

:: id=rearrangement-and-statements-04 kp=rearrangement-and-statements d=2
? $\sum a_n$ is conditionally convergent. What can be said about rearrangements?

1. They can be arranged to converge to any real number
2. All rearrangements converge to the same sum {mistake=rearrangement-misapplied}
3. No rearrangement converges {mistake=rearrangement-misapplied}
4. Only finitely many rearrangements converge {mistake=rearrangement-misapplied}
5. They always diverge {mistake=rearrangement-misapplied}

**Correct:** 1
**Explain:** This is Riemann's rearrangement theorem for conditionally convergent series.

---

:: id=rearrangement-and-statements-05 kp=rearrangement-and-statements d=2
? What name is given to a series $\sum a_n$ that converges while $\sum |a_n|$ diverges?

1. Conditionally convergent
2. Absolutely convergent {mistake=conditional-versus-absolute}
3. Divergent {mistake=divergent-from-absolute}
4. Telescoping {mistake=conditional-versus-absolute}
5. Alternating {mistake=alternating-implies-convergent}

**Correct:** 1
**Explain:** It converges only thanks to cancellation, which is what "conditional" signals.

---

:: id=rearrangement-and-statements-06 kp=rearrangement-and-statements d=2
? The alternating harmonic series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$ converges to some number $S$. Which statement is true?

1. Some reordering of its terms gives a series whose sum is $7$
2. Its terms can be rearranged only to converge to $S$ {mistake=rearrangement-misapplied}
3. Its terms cannot be rearranged to converge {mistake=rearrangement-misapplied}
4. It is absolutely convergent, so any rearrangement works the same {mistake=conditional-versus-absolute}
5. It diverges {mistake=divergent-from-absolute}

**Correct:** 1
**Explain:** It is conditionally convergent, so rearrangement can produce any target.

---

:: id=rearrangement-and-statements-07 kp=rearrangement-and-statements d=3
? For $a_n = \dfrac{(-1)^{n}}{(n+1)^{2}}$, which of the following hold? I. The series of absolute values diverges. II. The series itself converges. III. Some reordering of the terms has sum $\sum a_n - 5$.

1. II only
2. I and II only {mistake=conditional-versus-absolute}
3. III only {mistake=rearrangement-misapplied}
4. II and III only {mistake=rearrangement-misapplied}
5. I only {mistake=divergent-from-absolute}

**Correct:** 1
**Explain:** $\sum \dfrac{1}{(n+1)^2}$ converges, so the series is absolutely convergent. Rearrangements cannot change its sum.

---

:: id=rearrangement-and-statements-08 kp=rearrangement-and-statements d=3
? Which statement is **false**?

1. If $\sum a_n$ converges then $\sum |a_n|$ converges
2. If $\sum |a_n|$ converges then $\sum a_n$ converges {mistake=converse-error}
3. A conditionally convergent series can be rearranged to a different sum {mistake=rearrangement-misapplied}
4. An absolutely convergent series has the same sum under any rearrangement {mistake=rearrangement-misapplied}
5. $\sum \dfrac{(-1)^n}{n}$ converges but is not absolutely convergent {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** Convergence does not imply absolute convergence: $\sum \dfrac{(-1)^n}{n}$ converges while $\sum \tfrac1n$ diverges.

---

:: id=rearrangement-and-statements-09 kp=rearrangement-and-statements d=3
? $\sum |a_n|$ diverges. What follows about $\sum a_n$?

1. Nothing: it may diverge or converge conditionally
2. It diverges {mistake=divergent-from-absolute}
3. It converges {mistake=converse-error}
4. It converges to $0$ {mistake=converse-error}
5. It is absolutely convergent {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $a_n = (-1)^n/n$ gives $\sum|a_n|$ divergent but $\sum a_n$ convergent; $a_n = 1$ gives both divergent.

---

:: id=rearrangement-and-statements-10 kp=rearrangement-and-statements d=3
? $\sum a_n$ is absolutely convergent, $\sum_{n=1}^{\infty} a_n = 3$, and the even-indexed terms satisfy $\sum_{n=1}^{\infty} a_{2n} = 1$. Find the sum of the odd-indexed terms $\sum_{n=1}^{\infty} a_{2n-1}$.

**Answer:** 2
**Explain:** In an absolutely convergent series the odd and even terms can be summed separately and add up to the total: $3 - 1 = 2$.

---

:: id=rearrangement-and-statements-11 kp=rearrangement-and-statements d=3
? $\sum |a_n| = 4$. Find $\sum |3a_n|$.

**Answer:** 12
**Explain:** $\sum |3a_n| = 3\sum |a_n| = 12$.

---

:: id=rearrangement-and-statements-12 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent and $|b_n| \le |a_n|$ for all $n$. What is true of $\sum b_n$?

1. It is absolutely convergent
2. It is a conditionally convergent series {mistake=conditional-versus-absolute}
3. It may diverge {mistake=divergent-from-absolute}
4. It converges only if $b_n \ge 0$ {mistake=converse-error}
5. It converges to $\sum a_n$ {mistake=rearrangement-misapplied}

**Correct:** 1
**Explain:** $\sum |b_n| \le \sum |a_n| < \infty$ by direct comparison.

---

:: id=rearrangement-and-statements-13 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent. What is true of $\sum a_n^{2}$?

1. It converges
2. It diverges {mistake=divergent-from-absolute}
3. It may diverge {mistake=converse-error}
4. It converges only if $a_n \ge 0$ {mistake=converse-error}
5. It converges conditionally {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** $a_n \to 0$, so eventually $|a_n| < 1$ and $a_n^2 \le |a_n|$, and direct comparison applies.

---

:: id=rearrangement-and-statements-14 kp=rearrangement-and-statements d=4
? $\sum a_n$ is conditionally convergent. What can be said about $\sum a_n^{2}$?

1. It may diverge, as for $a_n = \dfrac{(-1)^n}{\sqrt n}$
2. It converges, because $a_n \to 0$ {mistake=converse-error}
3. It converges, because $\sum a_n$ converges {mistake=converse-error}
4. It always diverges {mistake=converse-error}
5. It converges to $\left(\sum a_n\right)^2$ {mistake=converse-error}

**Correct:** 1
**Explain:** For $a_n = (-1)^n/\sqrt n$ we get $a_n^2 = 1/n$, whose series diverges. For $a_n = (-1)^n/n^{0.9}$, also conditionally convergent, $a_n^2 = n^{-1.8}$ converges. So nothing can be asserted in general.

---

:: id=rearrangement-and-statements-15 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent with $\sum a_n = 2$ and $\sum |a_n| = 6$. Find the sum of its positive terms.

**Answer:** 4
**Explain:** $P - N = 2$ and $P + N = 6$ give $P = 4$ and $N = 2$.

---

:: id=rearrangement-and-statements-16 kp=rearrangement-and-statements d=5
? A conditionally convergent series has its positive terms summed separately and its negative terms summed separately. What happens?

1. The positive terms sum to $+\infty$ and the negative terms to $-\infty$
2. Both sums are finite {mistake=conditional-versus-absolute}
3. Only the positive terms diverge {mistake=conditional-versus-absolute}
4. Both sums converge but are not equal in size {mistake=conditional-versus-absolute}
5. They sum to the same finite number {mistake=conditional-versus-absolute}

**Correct:** 1
**Explain:** If both were finite, $\sum|a_n|$ would converge. If only one were infinite, $\sum a_n$ would diverge. So both must diverge, which is what allows rearrangement to any target.
