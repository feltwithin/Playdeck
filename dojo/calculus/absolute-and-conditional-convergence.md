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
2. Conditionally convergent
3. Divergent
4. Convergent, but we cannot say how
5. Absolutely convergent and divergent

**Correct:** 1
**Explain:** Follow the routine. The terms $\dfrac{1}{n^{3/2}}$ tend to $0$, so the series is not dismissed by the $n$th-term test. Now test the absolute values: $\sum |a_n| = \sum n^{-3/2}$ is a $p$-series with $p = \tfrac32 > 1$, so it converges. When $\sum|a_n|$ converges the series is **absolutely convergent**, and there is nothing more to check.

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-1b
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n + 4}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Divergent, because the terms alternate
5. Absolutely convergent, because the terms tend to $0$

**Correct:** 2
**Explain:** The terms $\dfrac{1}{n+4}$ tend to $0$, so move on to the absolute series $\sum\dfrac{1}{n+4}$. It behaves like the harmonic series (limit comparison with $\sum\tfrac1n$ gives $1$), so it diverges and the series is not absolutely convergent. Then the alternating series test applies: $\dfrac{1}{n+4}$ is positive, decreasing and tends to $0$, so $\sum\dfrac{(-1)^{n+1}}{n+4}$ converges. Converges but not absolutely means **conditionally convergent**.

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
**Explain:** Split the series into its positive part $P$ and its negative part $N$ (written as a positive number). The signed sum is $P - N = 3$ and the sum of absolute values is $P + N = 9$. Adding the two equations gives $2P = 12$, so $P = 6$ (and then $N = 3$).

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-1b
? $\sum a_n$ converges but $\sum |a_n|$ diverges. Which statement is true?

1. The terms can be rearranged to converge to any chosen number
2. Every rearrangement has the same sum
3. The series diverges
4. It is absolutely convergent
5. No rearrangement converges

**Correct:** 1
**Explain:** A series that converges while $\sum|a_n|$ diverges is **conditionally convergent**. Its positive terms alone sum to $+\infty$ and its negative terms to $-\infty$, which gives enormous freedom in how they are interleaved: by choosing the order you can steer the partial sums to any target. So rearrangements can reach any chosen number, not just the original sum.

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
2. Conditionally convergent
3. Divergent
4. Both absolutely and conditionally convergent
5. Neither convergent nor divergent

**Correct:** 1
**Explain:** The signs alternate, but the first thing to check is the absolute series $\sum\dfrac{1}{n^2}$, a $p$-series with $p = 2 > 1$. It converges, so the original series is absolutely convergent without needing the alternating series test.
**Solution:**
**Step:** First check whether the terms tend to $0$. Here $\left|\dfrac{(-1)^n}{n^2}\right| = \dfrac{1}{n^2} \to 0$, so the $n$th-term test does not rule out convergence and we move on to classifying it.
**Step:** Test the absolute series, ignoring the $(-1)^n$: $\sum|a_n| = \sum\dfrac{1}{n^2}$. This is a $p$-series with $p = 2$.
**Step:** A $p$-series converges exactly when $p > 1$. Since $2 > 1$, $\sum\dfrac{1}{n^2}$ converges.
**Step:** When $\sum|a_n|$ converges, the series is **absolutely convergent** (and so convergent too). Do not choose "conditionally": conditional requires $\sum|a_n|$ to diverge.

---

:: id=classify-convergence-type-02 kp=classify-convergence-type d=1
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Divergent, because $\sum \tfrac1n$ diverges
5. Absolutely convergent, because $\tfrac1n \to 0$

**Correct:** 2
**Explain:** The absolute series is the harmonic series $\sum\tfrac1n$, which diverges, so the series is not absolutely convergent. The signs alternate, the unsigned terms $\tfrac1n$ decrease to $0$, and the alternating series test shows convergence. Converges but not absolutely: conditionally convergent.
**Solution:**
**Step:** The terms $\dfrac{1}{n} \to 0$, so the $n$th-term test is passed. Now test absolute convergence by looking at $\sum\left|\dfrac{(-1)^{n+1}}{n}\right| = \sum\dfrac1n$.
**Step:** This is the harmonic series (a $p$-series with $p = 1$), which diverges. So the series is **not** absolutely convergent.
**Step:** This does not make the original series divergent. Try the alternating series test with $b_n = \dfrac1n$: it is positive, decreasing, and $b_n \to 0$. All conditions hold, so $\sum\dfrac{(-1)^{n+1}}{n}$ converges.
**Step:** Combine the two facts: it converges, but $\sum|a_n|$ diverges. That is the definition of **conditionally convergent**.

---

:: id=classify-convergence-type-03 kp=classify-convergence-type d=1
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n + 1}$.

1. Divergent, because the terms do not tend to $0$
2. Conditionally convergent
3. Absolutely convergent
4. Conditionally convergent, since the signs alternate
5. Absolutely convergent, since $\tfrac{n}{n+1} < 1$

**Correct:** 1
**Explain:** The terms $\dfrac{n}{n+1}$ tend to $1$, not $0$, so $a_n = (-1)^n\dfrac{n}{n+1}$ does not tend to $0$ either: it keeps jumping between values near $+1$ and $-1$. By the $n$th-term test the series diverges, whatever the signs do.
**Solution:**
**Step:** Always run the $n$th-term test first, because it is the cheapest. Does $a_n \to 0$? Look at the size of the terms: $|a_n| = \dfrac{n}{n+1}$.
**Step:** Compute the limit: $\dfrac{n}{n+1} = \dfrac{1}{1 + 1/n} \to 1$. The terms get close to $\pm 1$, not $0$.
**Step:** If $a_n$ does not tend to $0$, then $\sum a_n$ **diverges**. This is the $n$th-term test (the divergence test).
**Step:** The alternating signs do not save it: the alternating series test also needs $b_n \to 0$, and here $b_n \to 1$. So the answer is divergent, not conditionally convergent.

---

:: id=classify-convergence-type-04 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{\sqrt{n}}$.

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Divergent, because $\sum n^{-1/2}$ diverges
5. Absolutely convergent, because $p = \tfrac12 > 0$

**Correct:** 1
**Explain:** The unsigned terms $\dfrac{1}{\sqrt n}$ form a $p$-series with $p = \tfrac12 \le 1$, which diverges, so the series is not absolutely convergent. They are positive, decreasing and tend to $0$, so the alternating series test shows the signed series converges. Conditionally convergent.
**Solution:**
**Step:** Check that $\dfrac{1}{\sqrt n} \to 0$: yes, so the series is not immediately divergent.
**Step:** Absolute series: $\sum\dfrac{1}{\sqrt n} = \sum n^{-1/2}$ is a $p$-series with $p = \dfrac12$. Since $p \le 1$ it diverges. So the series is not absolutely convergent.
**Step:** Alternating series test with $b_n = n^{-1/2}$: positive, decreasing (as $n$ grows, $\sqrt n$ grows so $1/\sqrt n$ shrinks) and $b_n \to 0$. The test says the series converges.
**Step:** The series converges but $\sum|a_n|$ diverges, so it is **conditionally convergent**.

---

:: id=classify-convergence-type-05 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{3/2}}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Conditionally convergent, because the signs alternate
5. Divergent, because $p = \tfrac32$

**Correct:** 1
**Explain:** The absolute series $\sum n^{-3/2}$ is a $p$-series with $p = \tfrac32 > 1$, so it converges. That makes the original series absolutely convergent; the signs are irrelevant.
**Solution:**
**Step:** First, the terms tend to $0$ because $n^{-3/2} \to 0$. No problem there.
**Step:** Look at $\sum|a_n| = \sum\dfrac{1}{n^{3/2}}$. It is a $p$-series with $p = \dfrac32$.
**Step:** Since $\dfrac32 > 1$, the $p$-series converges.
**Step:** Therefore the series is **absolutely convergent**. We do not need the alternating series test, and "conditional" would be wrong because the absolute series converges.

---

:: id=classify-convergence-type-06 kp=classify-convergence-type d=2
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{2^{\,n}}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Divergent, because $r = -\tfrac12$ is negative
5. Conditionally convergent, because it alternates

**Correct:** 1
**Explain:** Ignoring the sign, $\sum 2^{-n}$ is a geometric series with ratio $\tfrac12$, which converges. So the series is absolutely convergent. A negative common ratio $-\tfrac12$ does not matter, since $|{-\tfrac12}| < 1$.
**Solution:**
**Step:** The series $\sum\dfrac{(-1)^n}{2^n}$ is geometric with common ratio $r = -\dfrac12$. We can classify it using the geometric series test directly.
**Step:** Check absolute convergence: $\sum\left|\dfrac{(-1)^n}{2^n}\right| = \sum\left(\dfrac12\right)^n$, a geometric series with ratio $\dfrac12$.
**Step:** A geometric series converges when $|r| < 1$. Here $\dfrac12 < 1$, so $\sum|a_n|$ converges.
**Step:** Hence the series is **absolutely convergent**. A negative ratio is not a sign of divergence, only $|r| \ge 1$ is.

---

:: id=classify-convergence-type-07 kp=classify-convergence-type d=2
? What is the smallest integer $p$ for which $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p}}$ is absolutely convergent?

**Answer:** 2
**Explain:** Absolute convergence means $\sum|a_n| = \sum n^{-p}$ converges, which is the $p$-series test: it needs $p > 1$. The smallest integer exceeding $1$ is $2$.
**Solution:**
**Step:** The series is absolutely convergent when $\sum\left|\dfrac{(-1)^n}{n^p}\right| = \sum\dfrac{1}{n^{p}}$ converges, because the factor $(-1)^n$ has absolute value $1$.
**Step:** That is a $p$-series. By the $p$-series test it converges if and only if $p > 1$.
**Step:** We want the smallest integer $p$ with $p > 1$. The integer $1$ itself fails (harmonic series), so the first integer that works is $p = 2$.
**Step:** At $p = 1$ the signed series converges only conditionally, which is why $1$ is not the answer.

---

:: id=classify-convergence-type-08 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{\sqrt{n}}{n + 3}$.

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Divergent, because $\sqrt n \to \infty$
5. Absolutely convergent, because $\dfrac{\sqrt n}{n+3} \to 0$

**Correct:** 1
**Explain:** The unsigned term $\dfrac{\sqrt n}{n+3}$ behaves like $\dfrac{1}{\sqrt n}$, a divergent $p$-series, so the series is not absolutely convergent. But the unsigned terms tend to $0$ and are eventually decreasing, so the alternating series test shows convergence. Conditionally convergent.
**Solution:**
**Step:** Terms tend to zero: $\dfrac{\sqrt n}{n+3} \approx \dfrac{\sqrt n}{n} = \dfrac{1}{\sqrt n} \to 0$. So we continue.
**Step:** Absolute series: $\sum\dfrac{\sqrt n}{n+3}$. Limit comparison with $\dfrac{1}{\sqrt n}$: $\dfrac{\sqrt n/(n+3)}{1/\sqrt n} = \dfrac{n}{n+3} \to 1$, a finite positive number.
**Step:** Since $\sum n^{-1/2}$ diverges ($p = \tfrac12$), the limit comparison test says $\sum|a_n|$ diverges. Not absolutely convergent.
**Step:** Try the alternating series test with $b_n = \dfrac{\sqrt n}{n+3}$. It tends to $0$, and for $f(x) = \dfrac{\sqrt x}{x+3}$ we get $f'(x) = \dfrac{3 - x}{2\sqrt x\,(x+3)^2} < 0$ for $x > 3$, so $b_n$ is eventually decreasing.
**Step:** The alternating series test gives convergence, so the series converges while $\sum|a_n|$ diverges: **conditionally convergent**.

---

:: id=classify-convergence-type-09 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{n^{2} + 1}$.

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Divergent, because $\sum \dfrac{n}{n^2+1}$ diverges
5. Absolutely convergent, since the terms tend to $0$

**Correct:** 1
**Explain:** Limit comparison with $\tfrac1n$ shows $\sum\dfrac{n}{n^2+1}$ diverges, so it is not absolutely convergent. But $b_n = \dfrac{n}{n^2+1}$ decreases to $0$ (for $n\ge 2$), so the alternating series test shows the signed series converges. Conditionally convergent.
**Solution:**
**Step:** The terms: $\dfrac{n}{n^2+1} \to 0$, so the $n$th-term test is passed.
**Step:** Absolute series: compare $\sum\dfrac{n}{n^2+1}$ with $\sum\dfrac1n$. The ratio is $\dfrac{n/(n^2+1)}{1/n} = \dfrac{n^2}{n^2+1} \to 1$.
**Step:** A finite positive limit means both series behave alike, and $\sum\dfrac1n$ diverges, so $\sum|a_n|$ diverges. Not absolutely convergent.
**Step:** Alternating series test with $b_n = \dfrac{n}{n^2+1}$: derivative of $f(x) = \dfrac{x}{x^2+1}$ is $\dfrac{1 - x^2}{(x^2+1)^2}$, negative for $x > 1$, so $b_n$ is decreasing; and $b_n \to 0$.
**Step:** So the signed series converges while the absolute series diverges: **conditionally convergent**. (Do not say "divergent" just because $\sum|a_n|$ diverged.)

---

:: id=classify-convergence-type-10 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n^{2} + 1}{n^{3} + 2n}$.

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Absolutely convergent, since the denominator is cubic
5. Divergent, since the signs alternate

**Correct:** 1
**Explain:** The unsigned term $\dfrac{n^2+1}{n^3+2n}$ behaves like $\dfrac{n^2}{n^3} = \dfrac1n$, so limit comparison with the harmonic series shows $\sum|a_n|$ diverges. The terms are positive, tend to $0$ and decrease eventually, so the alternating series test shows convergence. Conditionally convergent.
**Solution:**
**Step:** Compute the growth: numerator degree $2$, denominator degree $3$, so $\dfrac{n^2+1}{n^3+2n} \to 0$. The $n$th-term test is passed.
**Step:** Absolute series: limit comparison with $\dfrac1n$: $\dfrac{n^2+1}{n^3+2n}\cdot n = \dfrac{n^3+n}{n^3+2n} \to 1$. So $\sum|a_n|$ diverges together with the harmonic series.
**Step:** Alternating series test with $b_n = \dfrac{n^2+1}{n^3+2n}$. It tends to $0$ and one checks it is eventually decreasing: $b_n \approx \dfrac1n$, and differentiating $f(x) = \dfrac{x^2+1}{x^3+2x}$ gives a negative derivative for large $x$ (the numerator of $f'$ is $-x^4 - x^2 - 2$... up to sign, negative).
**Step:** Therefore the series converges, but not absolutely: **conditionally convergent**. The cubic denominator does not help, because the numerator is quadratic and the quotient is only $\sim\dfrac1n$.

---

:: id=classify-convergence-type-11 kp=classify-convergence-type d=3
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{3^{\,n}}{n!}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Divergent, since $3^n$ grows
5. Conditionally convergent, since it alternates

**Correct:** 1
**Explain:** The absolute series $\sum\dfrac{3^n}{n!}$ passes the ratio test, because $\dfrac{a_{n+1}}{a_n} = \dfrac{3}{n+1} \to 0 < 1$. So the series is absolutely convergent. It also helps to recognise it as the series for $e^{-3}$.
**Solution:**
**Step:** The terms involve $3^n$ and $n!$, which is the signal to use the ratio test on the absolute values $|a_n| = \dfrac{3^n}{n!}$.
**Step:** Form the ratio: $\dfrac{|a_{n+1}|}{|a_n|} = \dfrac{3^{n+1}}{(n+1)!}\cdot\dfrac{n!}{3^n} = \dfrac{3}{n+1}$.
**Step:** As $n \to \infty$, $\dfrac{3}{n+1} \to 0$, so $L = 0 < 1$.
**Step:** By the ratio test the series converges absolutely. The alternating signs are irrelevant here, and "diverges because $3^n$ grows" ignores that $n!$ grows faster.

---

:: id=classify-convergence-type-12 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{2^{\,n}}{n^{2}}$.

1. Divergent, because the terms do not tend to $0$
2. Absolutely convergent, because $n^2$ is a p-series
3. Conditionally convergent
4. Absolutely convergent, since the ratio is $\tfrac12$
5. Conditionally convergent, since the signs alternate

**Correct:** 1
**Explain:** Exponentials outgrow polynomials, so $\dfrac{2^n}{n^2} \to \infty$. The terms do not tend to $0$, and the $n$th-term test shows the series diverges. Alternating signs cannot help when the terms are not shrinking.
**Solution:**
**Step:** Start with the $n$th-term test: does $|a_n| = \dfrac{2^n}{n^2}$ tend to $0$?
**Step:** Compare growth rates. An exponential $2^n$ grows faster than any power of $n$. For example at $n = 10$ we have $\dfrac{2^{10}}{100} = 10.24$, and at $n = 20$ it is $\dfrac{2^{20}}{400} \approx 2621$.
**Step:** So $\dfrac{2^n}{n^2} \to \infty$, and in particular $a_n = (-1)^n\dfrac{2^n}{n^2}$ does not tend to $0$.
**Step:** By the $n$th-term test the series **diverges**. We cannot call it convergent: both absolute convergence and the alternating series test fail, since the latter needs $b_n \to 0$.
**Step:** A common slip is to treat $\dfrac{2^n}{n^2}$ as a $p$-series because of $n^2$; the exponential in the numerator changes everything.

---

:: id=classify-convergence-type-13 kp=classify-convergence-type d=4
? For how many integers $p$ with $-2 \le p \le 4$ is $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{p}}$ conditionally convergent?

**Answer:** 1
**Explain:** Conditional convergence needs the series to converge but $\sum n^{-p}$ to diverge. That happens only for $0 < p \le 1$ (convergent by alternating test, absolute series diverges), and the only integer in that range is $p = 1$. So exactly one integer qualifies.
**Solution:**
**Step:** Go through the three cases for $p$. If $p \le 0$, then $\dfrac{1}{n^p} = n^{|p|}$ does not tend to $0$, so the terms of the series do not tend to $0$ and the series diverges.
**Step:** If $p \ge 2$ (and more generally $p > 1$), then $\sum n^{-p}$ is a convergent $p$-series, so the series is absolutely convergent, not conditional.
**Step:** If $0 < p \le 1$, then $\sum n^{-p}$ diverges but the alternating series test works (positive, decreasing, tends to $0$), so the series converges conditionally.
**Step:** Among the integers from $-2$ to $4$, only $p = 1$ lies in $0 < p \le 1$.
**Step:** The answer is $1$ integer: the alternating harmonic series.

---

:: id=classify-convergence-type-14 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\sin\!\left(\frac{1}{n}\right)$.

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Divergent, since $\sin$ oscillates
5. Absolutely convergent, since $\sin(1/n) \to 0$

**Correct:** 1
**Explain:** Since $\sin\frac1n \sim \frac1n$, limit comparison shows $\sum|a_n|$ diverges. But $\sin\frac1n$ is positive, decreasing and tends to $0$ for $n \ge 1$, so the alternating series test shows convergence. The signed series is conditionally convergent.
**Solution:**
**Step:** Terms: $\sin\left(\dfrac1n\right) \to \sin 0 = 0$. The $n$th-term test is passed.
**Step:** Absolute series: $\sum\sin\left(\dfrac1n\right)$. Compare with $\sum\dfrac1n$: $\dfrac{\sin(1/n)}{1/n} \to 1$ (because $\dfrac{\sin x}{x} \to 1$ as $x \to 0$). So the absolute series diverges, like the harmonic series.
**Step:** Alternating series test with $b_n = \sin\left(\dfrac1n\right)$: for $n \ge 1$ the angle $\dfrac1n$ lies in $(0, 1]$, where sine is positive and increasing, so as $\dfrac1n$ decreases, $b_n$ decreases. And $b_n \to 0$.
**Step:** The signed series converges but the absolute series diverges: **conditionally convergent**. The oscillation of $\sin$ is irrelevant, because its argument $\dfrac1n$ stays in a region where sine is monotone.

---

:: id=classify-convergence-type-15 kp=classify-convergence-type d=4
? Classify $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}\cos n}{n^{2}}$.

1. Absolutely convergent
2. Conditionally convergent
3. Divergent
4. Conditionally convergent, because $\cos n$ changes sign
5. Divergent, since $\cos n$ does not tend to $0$

**Correct:** 1
**Explain:** The numerator $\cos n$ is bounded between $-1$ and $1$, so $|a_n| \le \dfrac{1}{n^2}$. By direct comparison with the convergent $p$-series $\sum\dfrac1{n^2}$, $\sum|a_n|$ converges, so the series is absolutely convergent. The sign of $\cos n$ is irrelevant.
**Solution:**
**Step:** Each term has the shape $(-1)^n\cos n$ over $n^2$. Because $\cos n$ is not monotone and changes sign irregularly, the alternating series test would be awkward. So go straight to absolute convergence.
**Step:** Bound the absolute values: $|a_n| = \dfrac{|\cos n|}{n^2} \le \dfrac{1}{n^2}$, because $|\cos n| \le 1$.
**Step:** The series $\sum\dfrac{1}{n^2}$ is a convergent $p$-series ($p = 2$). By direct comparison, $\sum|a_n|$ converges.
**Step:** Hence the series is **absolutely convergent**. This pattern (a bounded factor over a convergent $p$-series) is a common way to prove absolute convergence.

---

:: id=classify-convergence-type-16 kp=classify-convergence-type d=5
? Consider $\displaystyle\sum_{n=1}^{\infty} (-1)^{n}\frac{n}{(n^{2}+1)^{k/2}}$ for integer $k \ge 1$. For which $k$ is it conditionally convergent?

**Answer:** 2
**Explain:** The unsigned term behaves like $n^{1-k}$. For $k = 1$ it tends to $1$, so the series diverges. For $k = 2$ it behaves like $\tfrac1n$: the absolute series diverges but the alternating test works, giving conditional convergence. For $k \ge 3$ it behaves like a $p$-series with $p = k-1 > 1$, so it converges absolutely. Only $k = 2$ is conditional.
**Solution:**
**Step:** Estimate the size of the unsigned term: $\dfrac{n}{(n^2+1)^{k/2}} \approx \dfrac{n}{(n^2)^{k/2}} = \dfrac{n}{n^k} = n^{1-k}$ for large $n$.
**Step:** Case $k = 1$: $|a_n| \approx n^0 = 1$. More exactly $\dfrac{n}{\sqrt{n^2+1}} \to 1$, so the terms do not tend to $0$ and the series diverges by the $n$th-term test.
**Step:** Case $k \ge 3$: $|a_n| \approx n^{-(k-1)}$ with $p = k - 1 \ge 2 > 1$, so by limit comparison with a convergent $p$-series, $\sum|a_n|$ converges: absolutely convergent.
**Step:** Case $k = 2$: $|a_n| = \dfrac{n}{n^2+1} \approx \dfrac1n$, so $\sum|a_n|$ diverges (limit comparison with the harmonic series).
**Step:** For $k = 2$ the alternating series test applies, because $\dfrac{n}{n^2+1}$ decreases to $0$ for $n \ge 2$. So the series converges.
**Step:** The series is conditionally convergent only when $k = 2$.

---

:: id=rearrangement-and-statements-01 kp=rearrangement-and-statements d=1
? If $\sum |a_n|$ converges, what is true of $\sum a_n$?

1. It converges
2. It diverges
3. It converges conditionally
4. It may converge or diverge
5. It converges only if the terms alternate

**Correct:** 1
**Explain:** This is the basic theorem: absolute convergence implies convergence. The absolute values being summable means the positive and negative parts are each summable, so the signed series settles down to a finite value.
**Solution:**
**Step:** Recall the definition: $\sum a_n$ is absolutely convergent when $\sum|a_n|$ converges.
**Step:** The key theorem is that every absolutely convergent series converges. The idea: $-|a_n| \le a_n \le |a_n|$, so $0 \le a_n + |a_n| \le 2|a_n|$, and by direct comparison $\sum(a_n + |a_n|)$ converges. Subtracting $\sum|a_n|$ gives $\sum a_n$.
**Step:** So the correct statement is that $\sum a_n$ converges. "Conditionally" would require $\sum|a_n|$ to diverge, and alternating signs are not needed at all.

---

:: id=rearrangement-and-statements-02 kp=rearrangement-and-statements d=1
? $\sum a_n$ is absolutely convergent with sum $S$. What happens when its terms are rearranged?

1. Every rearrangement converges to $S$
2. Some rearrangement converges to a different sum
3. Some rearrangement diverges
4. Rearrangements may reach any sum
5. It depends on which terms move

**Correct:** 1
**Explain:** An absolutely convergent series is insensitive to the order of its terms: every rearrangement converges, and to the same sum $S$. The tail of $\sum|a_n|$ is small, so moving terms around cannot change the total by more than a small amount.
**Solution:**
**Step:** The question is about reordering the terms of an absolutely convergent series with sum $S$. Remember the contrast: conditionally convergent series are fragile, but absolutely convergent ones are robust.
**Step:** Every rearrangement of an absolutely convergent series converges, and it converges to the same sum $S$.
**Step:** The reason is that the positive part and the negative part both converge to finite numbers $P$ and $N$, and $S = P - N$ no matter how the terms are ordered.
**Step:** So the answer is that every rearrangement converges to $S$.

---

:: id=rearrangement-and-statements-03 kp=rearrangement-and-statements d=1
? $\sum a_n$ is absolutely convergent with $\sum a_n = 5$. What is the sum of any rearrangement?

**Answer:** 5
**Explain:** Absolutely convergent series keep their sum under every rearrangement, so any reordering still sums to $5$.
**Solution:**
**Step:** The series is absolutely convergent with sum $5$. The question asks about the sum of a rearranged version of it.
**Step:** For absolutely convergent series, every rearrangement converges and has the same sum as the original, because the positive and negative parts each have finite sums that do not depend on order.
**Step:** Therefore the rearranged series also sums to $5$.

---

:: id=rearrangement-and-statements-04 kp=rearrangement-and-statements d=2
? $\sum a_n$ is conditionally convergent. What can be said about rearrangements?

1. They can be arranged to converge to any real number
2. All rearrangements converge to the same sum
3. No rearrangement converges
4. Only finitely many rearrangements converge
5. They always diverge

**Correct:** 1
**Explain:** This is Riemann's rearrangement theorem. A conditionally convergent series has positive terms summing to $+\infty$ and negative terms to $-\infty$, so by picking positive terms until you pass a target and then negative terms until you fall below it, you can make the partial sums converge to any real number you like.
**Solution:**
**Step:** Recall what conditional convergence means: $\sum a_n$ converges but $\sum|a_n|$ diverges. Both the positive and negative parts must therefore be infinite, one to $+\infty$ and the other to $-\infty$.
**Step:** Because both parts are unbounded but the individual terms tend to $0$, we have a large "supply" of positive amounts and negative amounts, each in small increments.
**Step:** To reach a target $T$: add positive terms until the running sum exceeds $T$, then add negative terms until it drops below $T$, and repeat. The overshoot shrinks as the terms tend to $0$.
**Step:** This rearrangement converges to $T$. So rearrangements can reach any real number (and some even diverge).

---

:: id=rearrangement-and-statements-05 kp=rearrangement-and-statements d=2
? What name is given to a series $\sum a_n$ that converges while $\sum |a_n|$ diverges?

1. Conditionally convergent
2. Absolutely convergent
3. Divergent
4. Telescoping
5. Alternating

**Correct:** 1
**Explain:** A series that converges only because positive and negative terms cancel, while its absolute series diverges, is **conditionally convergent**. The word "conditional" signals that the convergence depends on the ordering and cancellation.
**Solution:**
**Step:** Compare the two definitions. If $\sum|a_n|$ converges, the series is absolutely convergent. If $\sum a_n$ converges but $\sum|a_n|$ diverges, it is conditionally convergent.
**Step:** The description in the question, converges while the absolute series diverges, is the second definition.
**Step:** The name is therefore **conditionally convergent**. Examples include the alternating harmonic series $\sum\dfrac{(-1)^{n+1}}{n}$.

---

:: id=rearrangement-and-statements-06 kp=rearrangement-and-statements d=2
? The alternating harmonic series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n}$ converges to some number $S$. Which statement is true?

1. Some reordering of its terms gives a series whose sum is $7$
2. Its terms can be rearranged only to converge to $S$
3. Its terms cannot be rearranged to converge
4. It is absolutely convergent, so any rearrangement works the same
5. It diverges

**Correct:** 1
**Explain:** The alternating harmonic series is conditionally convergent: $\sum\tfrac1n$ diverges but the alternating series converges. By Riemann's rearrangement theorem, some reordering of its terms sums to any chosen number, including $7$. So rearrangements are not restricted to $S$.
**Solution:**
**Step:** First classify the series. $\sum\left|\dfrac{(-1)^{n+1}}{n}\right| = \sum\dfrac1n$ diverges, but the alternating series test shows $\sum\dfrac{(-1)^{n+1}}{n}$ converges. So it is conditionally convergent.
**Step:** Conditionally convergent series can be rearranged. The positive terms $1, \tfrac13, \tfrac15, \dots$ sum to $+\infty$, and the negative terms $-\tfrac12, -\tfrac14, \dots$ sum to $-\infty$.
**Step:** By Riemann's rearrangement theorem, we can rearrange the series to converge to **any** real number, in particular $7$. We could also arrange for it to diverge.
**Step:** So the true statement is that some reordering gives sum $7$. The other statements wrongly treat the series as absolutely convergent or as divergent.

---

:: id=rearrangement-and-statements-07 kp=rearrangement-and-statements d=3
? For $a_n = \dfrac{(-1)^{n}}{(n+1)^{2}}$, which of the following hold?

I. The series of absolute values diverges.

II. The series itself converges.

III. Some reordering of the terms has sum $\sum a_n - 5$.

1. II only
2. I and II only
3. III only
4. II and III only
5. I only

**Correct:** 1
**Explain:** The absolute series $\sum\dfrac{1}{(n+1)^2}$ converges by comparison with a $p$-series with $p = 2$, so the series is absolutely convergent. That makes statement I false and II true. Rearrangements of an absolutely convergent series keep the same sum, so no reordering can sum to $\sum a_n - 5$ and III is false. Only II holds.
**Solution:**
**Step:** Start by classifying $\sum a_n$ with $a_n = \dfrac{(-1)^n}{(n+1)^2}$. The absolute series is $\sum\dfrac{1}{(n+1)^2}$.
**Step:** Compare with $\sum\dfrac{1}{n^2}$: $\dfrac{1}{(n+1)^2} \le \dfrac{1}{n^2}$, a convergent $p$-series. So $\sum|a_n|$ converges and the series is absolutely convergent.
**Step:** Check I: "the series of absolute values diverges". It converges, so I is **false**.
**Step:** Check II: "the series itself converges". Absolute convergence implies convergence, so II is **true**.
**Step:** Check III: "some reordering has sum $\sum a_n - 5$". For an absolutely convergent series every rearrangement has the same sum, so no reordering changes the sum by $5$. III is **false**.
**Step:** Only II holds.

---

:: id=rearrangement-and-statements-08 kp=rearrangement-and-statements d=3
? Which statement is **false**?

1. If $\sum a_n$ converges then $\sum |a_n|$ converges
2. If $\sum |a_n|$ converges then $\sum a_n$ converges
3. A conditionally convergent series can be rearranged to a different sum
4. An absolutely convergent series has the same sum under any rearrangement
5. $\sum \dfrac{(-1)^n}{n}$ converges but is not absolutely convergent

**Correct:** 1
**Explain:** The false statement is "if $\sum|a_n|$ converges... " no, that one is true; the false one is the claim that convergence of $\sum a_n$ forces $\sum|a_n|$ to converge. The alternating harmonic series is a counterexample: it converges but $\sum\tfrac1n$ diverges. Absolute convergence implies convergence, never the other direction.
**Solution:**
**Step:** Check the statements one at a time against the theorems. "If $\sum|a_n|$ converges then $\sum a_n$ converges" is the theorem that absolute convergence implies convergence: **true**.
**Step:** "An absolutely convergent series has the same sum under any rearrangement" is also a standard fact: **true**.
**Step:** "A conditionally convergent series can be rearranged to a different sum" is Riemann's rearrangement theorem: **true**. And "$\sum\dfrac{(-1)^n}{n}$ converges but is not absolutely convergent" is **true** as shown by the harmonic series.
**Step:** The remaining statement says that if $\sum a_n$ converges, then $\sum|a_n|$ converges. This is the converse of the theorem, and it is **false**.
**Step:** Counterexample: $a_n = \dfrac{(-1)^n}{n}$. The series converges by the alternating series test, but $\sum|a_n| = \sum\dfrac1n$ diverges.

---

:: id=rearrangement-and-statements-09 kp=rearrangement-and-statements d=3
? $\sum |a_n|$ diverges. What follows about $\sum a_n$?

1. Nothing: it may diverge or converge conditionally
2. It diverges
3. It converges
4. It converges to $0$
5. It is absolutely convergent

**Correct:** 1
**Explain:** If $\sum|a_n|$ diverges, then $\sum a_n$ may still converge (conditionally) or may diverge. For instance $a_n = \dfrac{(-1)^n}{n}$ converges, while $a_n = 1$ diverges, and both have a divergent absolute series. So nothing definite follows.
**Solution:**
**Step:** A divergent absolute series rules out absolute convergence, but that is all it rules out. We must check which outcomes are still possible for $\sum a_n$.
**Step:** Example 1: $a_n = \dfrac{(-1)^n}{n}$. Then $\sum|a_n| = \sum\dfrac1n$ diverges, but $\sum a_n$ converges by the alternating series test. So convergence is possible.
**Step:** Example 2: $a_n = 1$. Then $\sum|a_n| = \sum1$ diverges and $\sum a_n$ diverges too. So divergence is possible.
**Step:** Since both outcomes can occur, no single conclusion follows: the series may diverge or converge conditionally.

---

:: id=rearrangement-and-statements-10 kp=rearrangement-and-statements d=3
? $\sum a_n$ is absolutely convergent, $\sum_{n=1}^{\infty} a_n = 3$, and the even-indexed terms satisfy $\sum_{n=1}^{\infty} a_{2n} = 1$. Find the sum of the odd-indexed terms $\sum_{n=1}^{\infty} a_{2n-1}$.

**Answer:** 2
**Explain:** Because the series is absolutely convergent, the even-indexed terms and odd-indexed terms can each be summed separately, and their sums add to the total. So the odd-indexed sum is $3 - 1 = 2$.
**Solution:**
**Step:** Splitting a series into its odd-indexed and even-indexed parts is a special kind of rearrangement. For an absolutely convergent series this is always allowed.
**Step:** Because $\sum|a_n|$ converges, both $\sum a_{2n}$ and $\sum a_{2n-1}$ converge, and $\sum a_n = \sum a_{2n-1} + \sum a_{2n}$.
**Step:** Substitute the known values: $3 = \sum a_{2n-1} + 1$.
**Step:** Solve: $\sum a_{2n-1} = 3 - 1 = 2$.

---

:: id=rearrangement-and-statements-11 kp=rearrangement-and-statements d=3
? $\sum |a_n| = 4$. Find $\sum |3a_n|$.

**Answer:** 12
**Explain:** Multiplying every term by $3$ multiplies its absolute value by $3$, and a constant multiple can be pulled out of a convergent sum. So $\sum|3a_n| = 3\sum|a_n| = 3\cdot4 = 12$.
**Solution:**
**Step:** Use the absolute value of a product: $|3a_n| = |3|\cdot|a_n| = 3|a_n|$.
**Step:** Therefore $\sum|3a_n| = \sum3|a_n|$.
**Step:** The constant multiple rule for convergent series lets us factor out the $3$: $\sum3|a_n| = 3\sum|a_n|$.
**Step:** Substitute $\sum|a_n| = 4$ to get $3\cdot4 = 12$.

---

:: id=rearrangement-and-statements-12 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent and $|b_n| \le |a_n|$ for all $n$. What is true of $\sum b_n$?

1. It is absolutely convergent
2. It is a conditionally convergent series
3. It may diverge
4. It converges only if $b_n \ge 0$
5. It converges to $\sum a_n$

**Correct:** 1
**Explain:** By direct comparison, $\sum|b_n| \le \sum|a_n|$, and $\sum|a_n|$ is finite because $\sum a_n$ is absolutely convergent. So $\sum|b_n|$ converges and $\sum b_n$ is absolutely convergent, with no condition on the signs of $b_n$.
**Solution:**
**Step:** We are given that $\sum a_n$ is absolutely convergent, which means $\sum|a_n|$ converges to a finite number.
**Step:** We are also given $|b_n| \le |a_n|$ for every $n$. Both sequences $|b_n|$ and $|a_n|$ are non-negative, so the direct comparison test applies.
**Step:** The direct comparison test says that if the larger series $\sum|a_n|$ converges, then the smaller series $\sum|b_n|$ converges.
**Step:** So $\sum|b_n|$ converges, which is exactly the statement that $\sum b_n$ is absolutely convergent.
**Step:** Note that nothing was assumed about the signs of $b_n$: absolute convergence is about $|b_n|$, so signs do not matter.

---

:: id=rearrangement-and-statements-13 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent. What is true of $\sum a_n^{2}$?

1. It converges
2. It diverges
3. It may diverge
4. It converges only if $a_n \ge 0$
5. It converges conditionally

**Correct:** 1
**Explain:** Absolutely convergent means $\sum|a_n|$ converges, so $a_n \to 0$. Eventually $|a_n| < 1$, and then $a_n^2 = |a_n|^2 \le |a_n|$. By direct comparison, $\sum a_n^2$ converges. The sign of $a_n$ is irrelevant because squares are non-negative.
**Solution:**
**Step:** Because $\sum|a_n|$ converges, the terms $|a_n|$ must tend to $0$. So there is an $N$ such that $|a_n| < 1$ for all $n \ge N$.
**Step:** For $n \ge N$ multiply $|a_n| < 1$ by $|a_n|$ (which is non-negative) to get $|a_n|^2 \le |a_n|$. Since $a_n^2 = |a_n|^2$, we get $0 \le a_n^2 \le |a_n|$.
**Step:** The series $\sum|a_n|$ converges, so by direct comparison the tail of $\sum a_n^2$ converges.
**Step:** A finite number of leading terms does not affect convergence, so $\sum a_n^2$ converges.

---

:: id=rearrangement-and-statements-14 kp=rearrangement-and-statements d=4
? $\sum a_n$ is conditionally convergent. What can be said about $\sum a_n^{2}$?

1. It may diverge, as for $a_n = \dfrac{(-1)^n}{\sqrt n}$
2. It converges, because $a_n \to 0$
3. It converges, because $\sum a_n$ converges
4. It always diverges
5. It converges to $\left(\sum a_n\right)^2$

**Correct:** 1
**Explain:** Squaring can destroy convergence for a conditionally convergent series. With $a_n = \dfrac{(-1)^n}{\sqrt n}$ the series converges conditionally but $a_n^2 = \dfrac1n$ gives the divergent harmonic series. With a slightly larger exponent, like $a_n = \dfrac{(-1)^n}{n^{0.9}}$, the squares $n^{-1.8}$ converge. So $\sum a_n^2$ may diverge and no general conclusion is possible.
**Solution:**
**Step:** First consider $a_n = \dfrac{(-1)^n}{\sqrt n}$. This is conditionally convergent: the absolute series is a $p$-series with $p = \tfrac12$ (divergent), and the alternating series test applies.
**Step:** Square the terms: $a_n^2 = \dfrac{1}{n}$. The series $\sum a_n^2 = \sum\dfrac1n$ is the harmonic series, which **diverges**.
**Step:** So squares of a conditionally convergent series' terms can diverge. That already shows the answer "converges always" is wrong.
**Step:** For comparison, $a_n = \dfrac{(-1)^n}{n^{0.9}}$ is also conditionally convergent ($p = 0.9 \le 1$), but $a_n^2 = n^{-1.8}$ converges. So both outcomes can occur.
**Step:** The correct statement is that $\sum a_n^2$ may diverge, as it does for $a_n = \dfrac{(-1)^n}{\sqrt n}$.

---

:: id=rearrangement-and-statements-15 kp=rearrangement-and-statements d=4
? $\sum a_n$ is absolutely convergent with $\sum a_n = 2$ and $\sum |a_n| = 6$. Find the sum of its positive terms.

**Answer:** 4
**Explain:** Let $P$ be the sum of the positive terms and $N$ the sum of the magnitudes of the negative terms. Then $P - N = 2$ (the signed sum) and $P + N = 6$ (the sum of absolute values). Adding gives $2P = 8$, so $P = 4$ and $N = 2$.
**Solution:**
**Step:** Absolute convergence lets us split the series into two convergent pieces: $P$ for the positive terms and $-N$ for the negative terms, where $N \ge 0$ is the total size of the negative terms.
**Step:** The signed sum is $P + (-N) = P - N$, so $P - N = 2$.
**Step:** The sum of absolute values counts both parts as positive: $P + N = 6$.
**Step:** Add the two equations: $(P - N) + (P + N) = 2 + 6$, so $2P = 8$ and $P = 4$.
**Step:** Check with the other equation: $N = 6 - 4 = 2$ and $P - N = 4 - 2 = 2$. ✓

---

:: id=rearrangement-and-statements-16 kp=rearrangement-and-statements d=5
? A conditionally convergent series has its positive terms summed separately and its negative terms summed separately. What happens?

1. The positive terms sum to $+\infty$ and the negative terms to $-\infty$
2. Both sums are finite
3. Only the positive terms diverge
4. Both sums converge but are not equal in size
5. They sum to the same finite number

**Correct:** 1
**Explain:** If both parts were finite, $\sum|a_n|$ would converge and the series would be absolutely convergent. If only one part were infinite, $\sum a_n$ itself would diverge. So both parts must be infinite, the positive terms to $+\infty$ and the negative terms to $-\infty$, which cancel exactly in the original order. That is what makes rearrangement to any target possible.
**Solution:**
**Step:** Let $P$ be the sum of the positive terms and $N$ the sum of the magnitudes of the negative terms. Then $\sum|a_n| = P + N$ and $\sum a_n = P - N$ (when these make sense).
**Step:** Suppose both $P$ and $N$ were finite. Then $\sum|a_n| = P + N$ is finite, so the series would be absolutely convergent. That contradicts conditional convergence.
**Step:** Suppose exactly one were infinite, say $P = \infty$ and $N$ finite. Then the partial sums $\sum a_n$ would be driven to $+\infty$ and the series would diverge. That also contradicts convergence.
**Step:** The only remaining possibility is that both are infinite: the positive terms sum to $+\infty$ and the negative terms to $-\infty$, and in the original order the two cancel precisely enough to leave a finite limit.
**Step:** This is why rearrangement can reach any target: you have unlimited supply of both signs, in ever smaller pieces.
