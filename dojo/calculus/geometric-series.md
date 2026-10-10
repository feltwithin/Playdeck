---
topic: geometric-series
title: Infinite Geometric Series
order: 24
kps:
  - key: geometric-series-sigma-notation
    title: Identifying first term and ratio, and writing a geometric series in sigma notation
    prerequisites: [finite-series/sigma-notation, finite-series/geometric-series-finite-sum]
  - key: infinite-geometric-sum
    title: Summing a convergent infinite geometric series
    prerequisites: [geometric-series-sigma-notation, infinite-series-basics/partial-sums-and-convergence, geometric-and-monotonic-sequences/geometric-sequence-convergence]
  - key: geometric-series-convergence
    title: Deciding convergence and finding parameter ranges for geometric series
    prerequisites: [infinite-geometric-sum]
  - key: repeating-decimals
    title: Writing repeating decimals as fractions
    prerequisites: [infinite-geometric-sum]
mistakes:
  first-term-index-slip: "The first term is what you get at the starting index, not automatically $a r^{0}$. Substitute the starting value of $n$."
  ratio-inverted: "The ratio is a term divided by the term before it, not the other way round."
  ratio-sign-dropped: "A minus sign in the ratio flips every other term. Keep it in $r$."
  closed-form-with-ratio-above-one: "The formula $\\frac{a}{1-r}$ only applies when $|r| < 1$. Check the ratio first."
  boundary-included: "At $|r| = 1$ the series diverges, so the endpoints of the interval are not included."
  repeating-block-length: "The ratio is $\\frac{1}{10^{m}}$ where $m$ is the length of the repeating block."
  forgot-non-repeating-part: "Keep the non-repeating digits as a separate term and add it to the repeating part."
---

# Lesson: full
:: id=geometric-series-lesson minutes=24 title="Infinite geometric series"

## Spotting the first term and the ratio
:: role=tutorial

A **geometric series** has a constant ratio between consecutive terms. It is written

$$\sum_{n=0}^{\infty} a\,r^{n} = a + ar + ar^{2} + \cdots,$$

with leading term $a$ and **common ratio** $r$. Starting the index at another value only changes which term comes first: in $\sum_{n=3}^{\infty} 5\,(0.5)^{n}$ the first term is $5(0.5)^3$, not $5$.

To read off $r$ from a list of terms, divide any term by the one before it. To rewrite a series with a general term like $\dfrac{2^{n+1}}{5^{n}}$, pull out constants so it looks like $c\,r^{n}$.

---

## Example: from a list of terms to sigma notation
:: role=example kp=geometric-series-sigma-notation

Write $\dfrac{9}{2} - 3 + 2 - \dfrac43 + \cdots$ in sigma notation starting at $n = 1$.

Dividing the second term by the first gives $\dfrac{-3}{9/2} = -\dfrac23$, and the series opens with $\dfrac92$. With $n$ starting at $1$ the exponent is $n - 1$:

$$\sum_{n=1}^{\infty} \frac92\left(-\frac23\right)^{n-1}.$$

Check: $n = 2$ gives $\dfrac92\cdot\left(-\dfrac23\right) = -3$. ✓

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-1
? The series $\displaystyle\sum_{n=1}^{\infty} 40\left(\frac{3}{5}\right)^{n-1}$ has first term $a$ and ratio $r$. Find $a \cdot r$.

**Answer:** 24
**Explain:** $a = 40$ and $r = \tfrac35$, so $a r = 24$. (That is also the second term.)

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-1b
? The series $\displaystyle\sum_{n=2}^{\infty} 4\left(\frac12\right)^{n}$ has first term $a$. Find $a$.

**Answer:** 1
**Explain:** The first term uses $n = 2$: $4\left(\tfrac12\right)^2 = 1$.

---

## The sum of an infinite geometric series
:: role=tutorial

The partial sums of $a + ar + ar^2 + \cdots$ are $S_k = \dfrac{a(1 - r^k)}{1 - r}$. When $|r| < 1$ we have $r^k \to 0$, so $S_k \to \dfrac{a}{1-r}$:

$$\sum_{n=0}^{\infty} a\,r^{n} = \frac{a}{1 - r}, \qquad |r| < 1.$$

Here $a$ is always **the first term of the series as written**, wherever the index starts. If $|r| \ge 1$ (and $a \ne 0$) the series diverges, because $r^k$ does not tend to $0$.

---

## Example: summing from the first term and ratio
:: role=example kp=infinite-geometric-sum

Find $\displaystyle\sum_{n=1}^{\infty} 7\left(\frac{2}{5}\right)^{n}$.

Opening term: $7\cdot\tfrac25 = \tfrac{14}{5}$. Ratio: $\tfrac25$, which has $|r| < 1$:

$$\frac{14/5}{1 - 2/5} = \frac{14/5}{3/5} = \frac{14}{3}.$$

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-1
? Find $20 + 5 + \dfrac54 + \cdots$ (ratio $\tfrac14$). Give an exact fraction.

**Answer:** \frac{80}{3}
**Explain:** $\dfrac{20}{1 - 1/4} = \dfrac{20}{3/4} = \dfrac{80}{3}$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-1b
? Find $\displaystyle\sum_{n=2}^{\infty} \left(-\frac13\right)^{n}$. Give an exact fraction.

**Answer:** \frac{1}{12}
**Explain:** The opening term is $\left(-\tfrac13\right)^2 = \tfrac19$, with $r = -\tfrac13$: $\dfrac{1/9}{4/3} = \dfrac{1}{12}$.

---

## When does a geometric series converge?
:: role=tutorial

A geometric series whose opening term $a$ is nonzero converges **exactly when $|r| < 1$**. When the ratio depends on a variable, solve the inequality $|r(x)| < 1$, i.e. $-1 < r(x) < 1$. The endpoints, where $|r| = 1$, are excluded.

---

## Example: a ratio containing a parameter
:: role=example kp=geometric-series-convergence

For which $x$ does $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x - 2}{3}\right)^{n}$ converge?

Require $-1 < \dfrac{x-2}{3} < 1$. Multiply by $3$: $-3 < x - 2 < 3$. Add $2$: $-1 < x < 5$. The endpoints $x = -1$ and $x = 5$ give $r = \mp 1$, which diverge.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-1
? $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x}{4}\right)^{n}$ converges for $-c < x < c$. Find $c$.

**Answer:** 4
**Explain:** We need $|x/4| < 1$, so $|x| < 4$.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-1b
? How many integers $x$ make $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x + 1}{5}\right)^{n}$ converge?

**Answer:** 9
**Explain:** $-1 < \tfrac{x+1}{5} < 1$ gives $-6 < x < 4$, so $x \in \{-5, \dots, 3\}$: nine integers.

---

## Repeating decimals as geometric series
:: role=tutorial

A repeating decimal is a geometric series whose ratio is $\dfrac{1}{10^{m}}$, where $m$ is the length of the repeating block. For example $0.\overline{27} = \dfrac{27}{100} + \dfrac{27}{100^2} + \cdots = \dfrac{27/100}{1 - 1/100} = \dfrac{27}{99} = \dfrac{3}{11}$.

If digits come before the repeating block, keep them as a separate term and add the geometric part.

---

## Example: a decimal with a non-repeating start
:: role=example kp=repeating-decimals

Write $0.2\overline{4}$ as a fraction.

Split: $0.2\overline{4} = 0.2 + 0.0444\ldots$. The repeating part is $\dfrac{4}{100} + \dfrac{4}{1000} + \cdots$, first term $\dfrac{4}{100}$, ratio $\dfrac1{10}$:

$$\frac{4/100}{9/10} = \frac{4}{90} = \frac{2}{45}.$$

Total: $\dfrac15 + \dfrac{2}{45} = \dfrac{9}{45} + \dfrac{2}{45} = \dfrac{11}{45}$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1
? Write $0.\overline{18}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{2}{11}
**Explain:** $\dfrac{18}{99} = \dfrac{2}{11}$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1b
? Write $0.3\overline{5}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{16}{45}
**Explain:** $0.3 + \dfrac{5/100}{9/10} = \dfrac{3}{10} + \dfrac{1}{18} = \dfrac{27}{90} + \dfrac{5}{90} = \dfrac{32}{90} = \dfrac{16}{45}$.

---

# Lesson: recap
:: id=geometric-series-recap minutes=5

## Recap
:: role=tutorial

First term $a$ (as written), ratio $r$ = term over previous term. Converges iff $|r| < 1$, and then the sum is $\dfrac{a}{1 - r}$. For a parameter, solve $-1 < r(x) < 1$ and drop the endpoints. A repeating decimal has ratio $10^{-m}$ for a block of $m$ digits.

---

## Sigma notation
:: role=example kp=geometric-series-sigma-notation

$1 + \tfrac13 + \tfrac19 + \cdots = \sum_{n=0}^{\infty} \left(\tfrac13\right)^n$.

---

## Sum
:: role=example kp=infinite-geometric-sum

$\sum_{n=0}^{\infty} 6\left(\tfrac12\right)^n = \dfrac{6}{1/2} = 12$.

---

## Convergence
:: role=example kp=geometric-series-convergence

$\sum (2x)^n$ converges for $|2x| < 1$, so $-\tfrac12 < x < \tfrac12$.

---

## Repeating decimals
:: role=example kp=repeating-decimals

$0.\overline{5} = \dfrac{5/10}{9/10} = \dfrac59$.

---

# Practice

:: id=geometric-series-sigma-notation-01 kp=geometric-series-sigma-notation d=1
? Which expression equals $3 + 6 + 12 + 24 + \cdots$?

1. $\displaystyle\sum_{n=1}^{\infty} 3\cdot 2^{\,n-1}$
2. $\displaystyle\sum_{n=1}^{\infty} 3\cdot 2^{\,n}$ {mistake=first-term-index-slip}
3. $\displaystyle\sum_{n=1}^{\infty} 2\cdot 3^{\,n-1}$ {mistake=ratio-inverted}
4. $\displaystyle\sum_{n=1}^{\infty} \left(\tfrac12\right)^{n-1}\cdot 3$ {mistake=ratio-inverted}
5. $\displaystyle\sum_{n=0}^{\infty} 3\cdot 2^{\,n-1}$ {mistake=first-term-index-slip}

**Correct:** 1
**Explain:** First term $3$, ratio $2$, and $n$ starts at $1$ so the exponent is $n - 1$. Option 2 starts at $6$.

---

:: id=geometric-series-sigma-notation-02 kp=geometric-series-sigma-notation d=1
? Find the common ratio of $20 + 10 + 5 + \cdots$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $10/20 = \tfrac12$.

---

:: id=geometric-series-sigma-notation-03 kp=geometric-series-sigma-notation d=1
? What is the first term of $\displaystyle\sum_{n=0}^{\infty} 7\left(\frac25\right)^{n}$?

**Answer:** 7
**Explain:** At $n = 0$ the term is $7 \cdot 1 = 7$.

---

:: id=geometric-series-sigma-notation-04 kp=geometric-series-sigma-notation d=2
? What is the first term of $\displaystyle\sum_{n=2}^{\infty} 5\left(\frac12\right)^{n}$? Give an exact fraction.

**Answer:** \frac{5}{4}
**Explain:** At $n = 2$: $5\cdot\tfrac14 = \tfrac54$.

---

:: id=geometric-series-sigma-notation-05 kp=geometric-series-sigma-notation d=2
? Which expression equals $8 - 4 + 2 - 1 + \cdots$?

1. $\displaystyle\sum_{n=1}^{\infty} 8\left(-\tfrac12\right)^{n-1}$
2. $\displaystyle\sum_{n=1}^{\infty} 8\left(\tfrac12\right)^{n-1}$ {mistake=ratio-sign-dropped}
3. $\displaystyle\sum_{n=1}^{\infty} 8\left(-2\right)^{n-1}$ {mistake=ratio-inverted}
4. $\displaystyle\sum_{n=1}^{\infty} 8\left(-\tfrac12\right)^{n}$ {mistake=first-term-index-slip}
5. $\displaystyle\sum_{n=0}^{\infty} 8\left(-\tfrac12\right)^{n+1}$ {mistake=first-term-index-slip}

**Correct:** 1
**Explain:** Ratio $-4/8 = -\tfrac12$; the series opens with $8$ and uses exponent $n - 1$.

---

:: id=geometric-series-sigma-notation-06 kp=geometric-series-sigma-notation d=2
? What is the common ratio of $\displaystyle\sum_{n=0}^{\infty} \frac{2^{\,n+1}}{3^{\,n}}$? Give an exact fraction.

**Answer:** \frac{2}{3}
**Explain:** The term is $2\left(\tfrac23\right)^n$.

---

:: id=geometric-series-sigma-notation-07 kp=geometric-series-sigma-notation d=3
? Rewrite $\displaystyle\sum_{n=1}^{\infty} 6\left(\frac13\right)^{n}$ as $\displaystyle\sum_{n=0}^{\infty} c\left(\frac13\right)^{n}$. Find $c$.

**Answer:** 2
**Explain:** Shifting the index: the first term of the original is $6\cdot\tfrac13 = 2$, and at $n = 0$ the new series gives $c$.
**Solution:**
**Step:** The original first term (at $n = 1$) is $6\cdot\tfrac13 = 2$.
**Step:** In the new form the opening term sits at $n = 0$ and equals $c$.
**Step:** The two series must open with the same value and share a ratio, so $c = 2$.

---

:: id=geometric-series-sigma-notation-08 kp=geometric-series-sigma-notation d=3
? What is the first term of $\displaystyle\sum_{n=1}^{\infty} \frac{3^{\,n}}{5^{\,n+1}}$? Give an exact fraction.

**Answer:** \frac{3}{25}
**Explain:** At $n = 1$: $\dfrac{3}{5^2} = \dfrac{3}{25}$.
**Solution:**
**Step:** Substitute $n = 1$: $\dfrac{3^1}{5^{2}}$.
**Step:** That is $\dfrac{3}{25}$.
**Step:** The ratio is $\tfrac35$.

---

:: id=geometric-series-sigma-notation-09 kp=geometric-series-sigma-notation d=3
? Find the common ratio of $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^{n}\,4^{n}}{7^{\,n+1}}$. Give an exact fraction.

**Answer:** -\frac{4}{7}
**Explain:** The term is $\dfrac17\left(-\dfrac47\right)^{n}$.
**Solution:**
**Step:** $\dfrac{(-1)^n 4^n}{7^{n+1}} = \dfrac{1}{7}\cdot\dfrac{(-4)^n}{7^n}$.
**Step:** That is $\dfrac17\left(-\dfrac47\right)^n$.
**Step:** The ratio is $-\tfrac47$.

---

:: id=geometric-series-sigma-notation-10 kp=geometric-series-sigma-notation d=3
? Which expression equals $\dfrac14 + \dfrac1{16} + \dfrac1{64} + \cdots$?

1. $\displaystyle\sum_{n=1}^{\infty} \left(\frac14\right)^{n}$
2. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{4}\cdot\left(\frac14\right)^{n}$ {mistake=first-term-index-slip}
3. $\displaystyle\sum_{n=0}^{\infty} \left(\frac14\right)^{n}$ {mistake=first-term-index-slip}
4. $\displaystyle\sum_{n=1}^{\infty} 4^{-n+2}$ {mistake=ratio-inverted}
5. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^{n}}$ {mistake=ratio-inverted}

**Correct:** 1
**Explain:** At $n = 1$ the term is $\tfrac14$ and each step multiplies by $\tfrac14$. Option 3 starts at $1$; option 2 starts at $\tfrac1{16}$.

---

:: id=geometric-series-sigma-notation-11 kp=geometric-series-sigma-notation d=3
? Find the common ratio of $5 - \dfrac{10}{3} + \dfrac{20}{9} - \cdots$. Give an exact fraction.

**Answer:** -\frac{2}{3}
**Explain:** $\dfrac{-10/3}{5} = -\dfrac23$, and $\dfrac{20/9}{-10/3} = -\dfrac23$.

---

:: id=geometric-series-sigma-notation-12 kp=geometric-series-sigma-notation d=4
? What is the first term of $\displaystyle\sum_{n=3}^{\infty} \frac{2^{\,n}}{3^{\,n-1}}$? Give an exact fraction.

**Answer:** \frac{8}{9}
**Explain:** At $n = 3$: $\dfrac{2^3}{3^2} = \dfrac{8}{9}$.
**Solution:**
**Step:** Substitute $n = 3$: numerator $2^3 = 8$.
**Step:** Denominator $3^{3-1} = 9$.
**Step:** The first term is $\tfrac89$ (the ratio is $\tfrac23$).

---

:: id=geometric-series-sigma-notation-13 kp=geometric-series-sigma-notation d=4
? The geometric series $6 + 6x + 6x^2 + \cdots$ has second term $-12$. Find $x$.

**Answer:** -2
**Explain:** The second term is $6x$, so $6x = -12$.

---

:: id=geometric-series-sigma-notation-14 kp=geometric-series-sigma-notation d=3
? A geometric series has second term $6$ and fourth term $24$, with positive ratio. Find its first term.

**Answer:** 3
**Explain:** $r^2 = 24/6 = 4$, so $r = 2$; going back one step from $6$ gives $6/2 = 3$.
**Solution:**
**Step:** $a_4 = a_2 r^2$, so $r^2 = 4$.
**Step:** The ratio is positive, so $r = 2$.
**Step:** $a_1 = a_2 / r = 3$.

---

:: id=geometric-series-sigma-notation-15 kp=geometric-series-sigma-notation d=4
? A geometric series has third term $18$ and fifth term $162$, with negative ratio. Find its first term.

**Answer:** 2
**Explain:** $r^2 = 162/18 = 9$ and $r < 0$ gives $r = -3$; then $a_1 = 18/r^2 = 2$.
**Solution:**
**Step:** $a_5 = a_3 r^2$, so $r^2 = 9$ and $r = -3$.
**Step:** $a_3 = a_1 r^2$, so $a_1 = 18/9$.
**Step:** The first term is $2$.

---

:: id=geometric-series-sigma-notation-16 kp=geometric-series-sigma-notation d=4
? The series $\displaystyle\sum_{n=k}^{\infty} 3\cdot 2^{-n}$ has first term $\dfrac{3}{16}$. Find $k$.

**Answer:** 4
**Explain:** $3\cdot 2^{-k} = \tfrac{3}{16}$ gives $2^{-k} = 2^{-4}$.

---

:: id=infinite-geometric-sum-01 kp=infinite-geometric-sum d=1
? Find $3 + \dfrac32 + \dfrac34 + \cdots$.

**Answer:** 6
**Explain:** $a = 3$, $r = \tfrac12$: $\dfrac{3}{1/2} = 6$.

---

:: id=infinite-geometric-sum-02 kp=infinite-geometric-sum d=1
? Find $1 + \dfrac13 + \dfrac19 + \cdots$. Give an exact fraction.

**Answer:** \frac{3}{2}
**Explain:** $\dfrac{1}{1 - 1/3} = \dfrac32$.

---

:: id=infinite-geometric-sum-03 kp=infinite-geometric-sum d=2
? Find $10 + 2 + 0.4 + \cdots$.

**Answer:** 12.5
**Explain:** $r = 0.2$, so the sum is $\dfrac{10}{0.8} = 12.5$.

---

:: id=infinite-geometric-sum-04 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=0}^{\infty} 4\left(\frac15\right)^{n}$.

**Answer:** 5
**Explain:** $\dfrac{4}{1 - 1/5} = 5$.

---

:: id=infinite-geometric-sum-05 kp=infinite-geometric-sum d=2
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 6\left(-\frac12\right)^{n-1}$.

**Answer:** 4
**Explain:** $\dfrac{6}{1 + 1/2} = 4$.

---

:: id=infinite-geometric-sum-06 kp=infinite-geometric-sum d=2
? Find $18 - 6 + 2 - \cdots$. Give an exact fraction.

**Answer:** \frac{27}{2}
**Explain:** $r = -\tfrac13$: $\dfrac{18}{4/3} = \dfrac{27}{2}$.

---

:: id=infinite-geometric-sum-07 kp=infinite-geometric-sum d=3
? Evaluate $\displaystyle\sum_{n=1}^{\infty} \left(\frac23\right)^{n}$.

**Answer:** 2
**Explain:** The first term is $\tfrac23$: $\dfrac{2/3}{1/3} = 2$.
**Solution:**
**Step:** The series starts at $n = 1$, so $a = \tfrac23$.
**Step:** $r = \tfrac23$ and $1 - r = \tfrac13$.
**Step:** $\dfrac{2/3}{1/3} = 2$.

---

:: id=infinite-geometric-sum-08 kp=infinite-geometric-sum d=3
? Evaluate $\displaystyle\sum_{n=3}^{\infty} \left(\frac12\right)^{n}$. Give an exact fraction.

**Answer:** \frac{1}{4}
**Explain:** The first term is $\tfrac18$: $\dfrac{1/8}{1/2} = \dfrac14$.
**Solution:**
**Step:** The first term, at $n = 3$, is $\tfrac18$.
**Step:** $r = \tfrac12$.
**Step:** $\dfrac{1/8}{1/2} = \dfrac{1}{4}$.

---

:: id=infinite-geometric-sum-09 kp=infinite-geometric-sum d=3
? Evaluate $\displaystyle\sum_{n=0}^{\infty} \frac{3^{\,n+1}}{5^{\,n}}$. Give an exact fraction.

**Answer:** \frac{15}{2}
**Explain:** The term is $3\left(\tfrac35\right)^n$: $\dfrac{3}{2/5} = \dfrac{15}{2}$.
**Solution:**
**Step:** $\dfrac{3^{n+1}}{5^n} = 3\cdot\left(\dfrac35\right)^n$.
**Step:** $a = 3$, $r = \tfrac35$, $1 - r = \tfrac25$.
**Step:** $3 \div \tfrac25 = \tfrac{15}{2}$.

---

:: id=infinite-geometric-sum-10 kp=infinite-geometric-sum d=3
? A geometric series has second term $4$ and third term $2$. Find its sum.

**Answer:** 16
**Explain:** $r = \tfrac12$, so the series opens with $8$ and totals $\dfrac{8}{1/2} = 16$.
**Solution:**
**Step:** $r = 2/4 = \tfrac12$.
**Step:** The first term is $4 / r = 8$.
**Step:** $\dfrac{8}{1 - 1/2} = 16$.

---

:: id=infinite-geometric-sum-11 kp=infinite-geometric-sum d=3
? An infinite geometric series has first term $5$ and sum $20$. Find its common ratio. Give an exact fraction.

**Answer:** \frac{3}{4}
**Explain:** $\dfrac{5}{1 - r} = 20$ gives $1 - r = \tfrac14$.

---

:: id=infinite-geometric-sum-12 kp=infinite-geometric-sum d=4
? Evaluate $\displaystyle\sum_{n=0}^{\infty} \left(\frac{1}{2^{n}} + \frac{1}{3^{n}}\right)$. Give an exact fraction.

**Answer:** \frac{7}{2}
**Explain:** $2 + \tfrac32 = \tfrac72$.
**Solution:**
**Step:** Split into two convergent geometric series.
**Step:** $\sum \left(\tfrac12\right)^n = 2$ and $\sum \left(\tfrac13\right)^n = \tfrac32$.
**Step:** Add: $\tfrac72$.

---

:: id=infinite-geometric-sum-13 kp=infinite-geometric-sum d=4
? Evaluate $\displaystyle\sum_{n=0}^{\infty} \frac{(-1)^{n}\,2^{\,n}}{3^{\,2n+1}}$. Give an exact fraction.

**Answer:** \frac{3}{11}
**Explain:** The term is $\dfrac13\left(-\dfrac29\right)^n$, so the sum is $\dfrac{1/3}{11/9} = \dfrac{3}{11}$.
**Solution:**
**Step:** $3^{2n+1} = 3\cdot 9^n$, so the term is $\dfrac13\left(\dfrac{-2}{9}\right)^n$.
**Step:** $a = \tfrac13$ and $r = -\tfrac29$, $1 - r = \tfrac{11}{9}$.
**Step:** $\tfrac13 \cdot \tfrac{9}{11} = \tfrac{3}{11}$.

---

:: id=infinite-geometric-sum-14 kp=infinite-geometric-sum d=4
? An infinite geometric series with a positive first term has a sum equal to $4$ times its second term. Find its common ratio. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $\dfrac{a}{1-r} = 4ar$ gives $1 = 4r(1 - r)$, so $(2r - 1)^2 = 0$.
**Solution:**
**Step:** Divide $\dfrac{a}{1 - r} = 4ar$ by $a$: $1 = 4r(1 - r)$.
**Step:** Rearrange: $4r^2 - 4r + 1 = 0$, i.e. $(2r - 1)^2 = 0$.
**Step:** $r = \tfrac12$.

---

:: id=infinite-geometric-sum-15 kp=infinite-geometric-sum d=4
? A ball is dropped from $10$ m. After each fall it bounces back to $60\%$ of the height it fell from. Find the total distance it travels (up and down), in metres.

**Answer:** 40
**Explain:** $10 + 2(6 + 3.6 + \cdots) = 10 + 2\cdot\dfrac{6}{0.4} = 40$.
**Solution:**
**Step:** The first fall is $10$. Then each bounce adds an upward and a downward leg of the same height.
**Step:** Bounce heights: $6, 3.6, \dots$, a geometric series with sum $\dfrac{6}{1 - 0.6} = 15$.
**Step:** Total: $10 + 2(15) = 40$.

---

:: id=infinite-geometric-sum-16 kp=infinite-geometric-sum d=5
? The series $6 + 3 + \tfrac32 + \cdots$ is squared term by term. Find the sum of the squared series $36 + 9 + \tfrac94 + \cdots$.

**Answer:** 48
**Explain:** The squared terms have first term $36$ and ratio $\tfrac14$: $\dfrac{36}{3/4} = 48$.
**Solution:**
**Step:** The original ratio is $\tfrac12$, so squaring each term gives ratio $\left(\tfrac12\right)^2 = \tfrac14$.
**Step:** First term of the new series is $6^2 = 36$.
**Step:** $\dfrac{36}{1 - 1/4} = 48$.

---

:: id=geometric-series-convergence-01 kp=geometric-series-convergence d=1
? Does $\displaystyle\sum_{n=0}^{\infty} \left(\frac34\right)^{n}$ converge?

1. Yes, because $|r| < 1$
2. No, because the terms never reach $0$ {mistake=closed-form-with-ratio-above-one}
3. No, because $r > 0$ {mistake=boundary-included}
4. Only if the first term is $1$ {mistake=first-term-index-slip}
5. Yes, because the first term is positive {mistake=boundary-included}

**Correct:** 1
**Explain:** A geometric series converges exactly when $|r| < 1$, and here $r = \tfrac34$.

---

:: id=geometric-series-convergence-02 kp=geometric-series-convergence d=1
? Does $\displaystyle\sum_{n=1}^{\infty} 5\cdot 2^{\,n}$ converge?

1. Yes, because $5 > 0$ {mistake=boundary-included}
2. Yes, because $2 > 1$ {mistake=closed-form-with-ratio-above-one}
3. No, because $|r| = 2 \ge 1$
4. Yes, to $-5$ {mistake=closed-form-with-ratio-above-one}
5. Yes, to $\tfrac{10}{-1}$ {mistake=closed-form-with-ratio-above-one}

**Correct:** 3
**Explain:** The ratio $2$ has magnitude at least $1$, so the terms do not shrink and the series diverges. The formula $a/(1-r)$ would give a number, but it only applies for $|r| < 1$.

---

:: id=geometric-series-convergence-03 kp=geometric-series-convergence d=2
? Which of these series converge?

1. $\displaystyle\sum \left(-\tfrac{3}{2}\right)^{n}$ {mistake=ratio-sign-dropped}
2. $\displaystyle\sum \left(-\tfrac{2}{3}\right)^{n}$
3. $\displaystyle\sum (-1)^{n}$ {mistake=boundary-included}
4. $\displaystyle\sum 1^{\,n}$ {mistake=boundary-included}
5. $\displaystyle\sum \left(\tfrac{5}{4}\right)^{n}$ {mistake=closed-form-with-ratio-above-one}

**Correct:** 2
**Explain:** Only option 2 has $|r| < 1$. The ratios $-1$ and $1$ are on the boundary and diverge.

---

:: id=geometric-series-convergence-04 kp=geometric-series-convergence d=2
? What is the largest integer $k$ for which $\displaystyle\sum_{n=0}^{\infty} \left(\frac{k}{9}\right)^{n}$ converges?

**Answer:** 8
**Explain:** We need $|k/9| < 1$, so $k < 9$.

---

:: id=geometric-series-convergence-05 kp=geometric-series-convergence d=2
? $\displaystyle\sum_{n=0}^{\infty} (2x)^{n}$ converges exactly for $|x| < c$. Find $c$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** $|2x| < 1$ gives $|x| < \tfrac12$.

---

:: id=geometric-series-convergence-06 kp=geometric-series-convergence d=2
? What is true of $\displaystyle\sum_{n=0}^{\infty} (-1)^{n}$?

1. It converges to $0$ {mistake=boundary-included}
2. It converges to $\tfrac12$ {mistake=closed-form-with-ratio-above-one}
3. It diverges, because $|r| = 1$
4. It converges to $1$ {mistake=boundary-included}
5. It diverges to $-\infty$ {mistake=ratio-sign-dropped}

**Correct:** 3
**Explain:** The partial sums are $1, 0, 1, 0, \dots$, which never settle. The formula $\tfrac{1}{1-(-1)} = \tfrac12$ is not valid at $|r| = 1$.

---

:: id=geometric-series-convergence-07 kp=geometric-series-convergence d=3
? The series $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x - 1}{3}\right)^{n}$ converges on an interval of $x$ values. What is the length of that interval?

**Answer:** 6
**Explain:** $-3 < x - 1 < 3$ gives $-2 < x < 4$, which has length $6$.
**Solution:**
**Step:** Require $\left|\dfrac{x - 1}{3}\right| < 1$.
**Step:** So $-3 < x - 1 < 3$ and $-2 < x < 4$.
**Step:** The length is $4 - (-2) = 6$.

---

:: id=geometric-series-convergence-08 kp=geometric-series-convergence d=3
? Find the smallest positive integer $x$ for which $\displaystyle\sum_{n=0}^{\infty} \left(\frac{3}{x}\right)^{n}$ converges.

**Answer:** 4
**Explain:** We need $|3/x| < 1$, so $x > 3$.
**Solution:**
**Step:** $\left|\dfrac{3}{x}\right| < 1$ means $|x| > 3$.
**Step:** The positive integers satisfying this are $4, 5, \dots$.
**Step:** The smallest is $4$ ($x = 3$ gives $r = 1$, which diverges).

---

:: id=geometric-series-convergence-09 kp=geometric-series-convergence d=3
? For how many integers $x$ does $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x - 2}{4}\right)^{n}$ converge?

**Answer:** 7
**Explain:** $-4 < x - 2 < 4$ gives $-2 < x < 6$, so $x \in \{-1, 0, \dots, 5\}$.
**Solution:**
**Step:** $\left|\dfrac{x-2}{4}\right| < 1 \Rightarrow -4 < x - 2 < 4$.
**Step:** So $-2 < x < 6$ with the endpoints excluded.
**Step:** The integers $-1$ through $5$ number $7$.

---

:: id=geometric-series-convergence-10 kp=geometric-series-convergence d=3
? Evaluate $\displaystyle\sum_{n=1}^{\infty} \frac{2^{\,n} + 3^{\,n}}{5^{\,n}}$. Give an exact fraction.

**Answer:** \frac{13}{6}
**Explain:** Both $\sum (2/5)^n = \tfrac23$ and $\sum (3/5)^n = \tfrac32$ converge, so the sum is $\tfrac23 + \tfrac32 = \tfrac{13}{6}$.
**Solution:**
**Step:** Split the fraction into $\left(\tfrac25\right)^n + \left(\tfrac35\right)^n$.
**Step:** From $n = 1$: $\dfrac{2/5}{3/5} = \tfrac23$ and $\dfrac{3/5}{2/5} = \tfrac32$.
**Step:** $\tfrac23 + \tfrac32 = \tfrac{13}{6}$.

---

:: id=geometric-series-convergence-11 kp=geometric-series-convergence d=4
? Find $x$ so that $\displaystyle\sum_{n=0}^{\infty} \left(\frac{2}{x + 1}\right)^{n} = 3$.

**Answer:** 2
**Explain:** $\dfrac{1}{1 - r} = 3$ gives $r = \tfrac23$, so $\dfrac{2}{x+1} = \dfrac23$ and $x = 2$.
**Solution:**
**Step:** The first term is $1$, so the sum is $\dfrac{1}{1 - r} = 3$ and $r = \tfrac23$.
**Step:** Solve $\dfrac{2}{x + 1} = \tfrac23$: $x + 1 = 3$.
**Step:** $x = 2$, and $|r| < 1$ confirms convergence.

---

:: id=geometric-series-convergence-12 kp=geometric-series-convergence d=4
? For how many positive integers $x$ does $\displaystyle\sum_{n=0}^{\infty} (\ln x)^{n}$ converge?

**Answer:** 2
**Explain:** We need $-1 < \ln x < 1$, i.e. $e^{-1} < x < e \approx 2.718$, so $x \in \{1, 2\}$.
**Solution:**
**Step:** $|\ln x| < 1$ means $\tfrac1e < x < e$.
**Step:** $e \approx 2.718$.
**Step:** The positive integers in $(0.37, 2.72)$ are $1$ and $2$.

---

:: id=geometric-series-convergence-13 kp=geometric-series-convergence d=4
? For which real $x$ does $\displaystyle\sum_{n=0}^{\infty} \left(\frac{1}{x^2 + 1}\right)^{n}$ converge?

1. Only $x = 0$ {mistake=boundary-included}
2. All real $x$ except $x = 0$
3. All real $x$ {mistake=boundary-included}
4. Only $|x| > 1$ {mistake=closed-form-with-ratio-above-one}
5. Only $|x| < 1$ {mistake=closed-form-with-ratio-above-one}

**Correct:** 2
**Explain:** The ratio is $\dfrac{1}{x^2+1} \in (0, 1]$, equal to $1$ only when $x = 0$, where the series diverges.

---

:: id=geometric-series-convergence-14 kp=geometric-series-convergence d=4
? For how many integers $x$ does $\displaystyle\sum_{n=0}^{\infty} \left(\frac{x^2 - 1}{3}\right)^{n}$ converge?

**Answer:** 3
**Explain:** $-3 < x^2 - 1 < 3$ gives $x^2 < 4$, so $x \in \{-1, 0, 1\}$.
**Solution:**
**Step:** The left inequality $x^2 - 1 > -3$ always holds.
**Step:** The right one gives $x^2 < 4$, so $|x| < 2$.
**Step:** The integers are $-1, 0, 1$.

---

:: id=geometric-series-convergence-15 kp=geometric-series-convergence d=4
? An infinite geometric series has sum equal to $3$ times the sum of the series obtained by deleting its first term. Find its ratio. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** $S = a/(1-r)$ and $S - a = ar/(1-r)$, so $S = 3(S - a)$ gives $1 = 3r$.
**Solution:**
**Step:** Deleting the first term leaves a series with sum $S - a = \dfrac{ar}{1 - r}$.
**Step:** $\dfrac{a}{1 - r} = 3 \cdot \dfrac{ar}{1 - r}$ gives $1 = 3r$.
**Step:** $r = \tfrac13$.

---

:: id=geometric-series-convergence-16 kp=geometric-series-convergence d=5
? For how many integers $x$ does $\displaystyle\sum_{n=0}^{\infty} \bigl(x(1 - x)\bigr)^{n}$ converge?

**Answer:** 2
**Explain:** We need $-1 < x - x^2 < 1$. The upper bound always holds (the maximum is $\tfrac14$); the lower gives $x^2 - x - 1 < 0$, i.e. $-0.618 < x < 1.618$, so $x \in \{0, 1\}$.
**Solution:**
**Step:** $x(1 - x) = x - x^2 \le \tfrac14 < 1$, so only the lower bound matters.
**Step:** $x - x^2 > -1$ becomes $x^2 - x - 1 < 0$, with roots $\dfrac{1 \pm \sqrt5}{2}$.
**Step:** So $-0.618 < x < 1.618$, and the integers are $0$ and $1$.

---

:: id=repeating-decimals-01 kp=repeating-decimals d=1
? Write $0.\overline{3}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** $\dfrac{3/10}{9/10} = \dfrac13$.

---

:: id=repeating-decimals-02 kp=repeating-decimals d=1
? Write $0.\overline{7}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{7}{9}
**Explain:** $\dfrac{7/10}{9/10} = \dfrac79$.

---

:: id=repeating-decimals-03 kp=repeating-decimals d=2
? Write $0.\overline{36}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{4}{11}
**Explain:** $\dfrac{36}{99} = \dfrac{4}{11}$.

---

:: id=repeating-decimals-04 kp=repeating-decimals d=2
? Write $0.\overline{045}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{5}{111}
**Explain:** $\dfrac{45}{999} = \dfrac{5}{111}$.

---

:: id=repeating-decimals-05 kp=repeating-decimals d=2
? Write $0.\overline{81}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{9}{11}
**Explain:** $\dfrac{81}{99} = \dfrac{9}{11}$.

---

:: id=repeating-decimals-06 kp=repeating-decimals d=2
? Write $0.1\overline{6}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{1}{6}
**Explain:** $0.1 + \dfrac{6/100}{9/10} = \dfrac{1}{10} + \dfrac{1}{15} = \dfrac{1}{6}$.

---

:: id=repeating-decimals-07 kp=repeating-decimals d=3
? Write $2.\overline{27}$ as an improper fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{25}{11}
**Explain:** $2 + \dfrac{27}{99} = 2 + \dfrac{3}{11} = \dfrac{25}{11}$.
**Solution:**
**Step:** Separate the whole part $2$.
**Step:** $0.\overline{27} = \dfrac{27}{99} = \dfrac{3}{11}$.
**Step:** $2 + \tfrac{3}{11} = \tfrac{25}{11}$.

---

:: id=repeating-decimals-08 kp=repeating-decimals d=3
? Write $0.4\overline{12}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{68}{165}
**Explain:** $0.4 + \dfrac{12/1000}{99/100} = \dfrac25 + \dfrac{2}{165} = \dfrac{66 + 2}{165}$.
**Solution:**
**Step:** The repeating part starts at the thousandths: first term $\dfrac{12}{1000}$, ratio $\dfrac{1}{100}$.
**Step:** Its sum is $\dfrac{12/1000}{99/100} = \dfrac{12}{990} = \dfrac{2}{165}$.
**Step:** $\tfrac25 + \tfrac2{165} = \tfrac{66}{165} + \tfrac{2}{165} = \tfrac{68}{165}$.

---

:: id=repeating-decimals-09 kp=repeating-decimals d=3
? Write $0.\overline{9}$ as a fraction in lowest terms.

**Answer:** 1
**Explain:** $\dfrac{9/10}{1 - 1/10} = 1$.

---

:: id=repeating-decimals-10 kp=repeating-decimals d=3
? Write $0.\overline{142857}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{1}{7}
**Explain:** $\dfrac{142857}{999999} = \dfrac{1}{7}$.
**Solution:**
**Step:** Six repeating digits, so the ratio is $10^{-6}$ and the sum is $\dfrac{142857}{999999}$.
**Step:** Divide numerator and denominator by $142857$.
**Step:** The result is $\dfrac17$.

---

:: id=repeating-decimals-11 kp=repeating-decimals d=4
? Write $0.00\overline{27}$ as a fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{3}{1100}
**Explain:** It is $\dfrac{1}{100}\cdot 0.\overline{27} = \dfrac{1}{100}\cdot\dfrac{3}{11}$.
**Solution:**
**Step:** Shifting the repeating block two places multiplies by $\tfrac1{100}$.
**Step:** $0.\overline{27} = \tfrac{3}{11}$.
**Step:** $\tfrac{1}{100}\cdot\tfrac{3}{11} = \tfrac{3}{1100}$.

---

:: id=repeating-decimals-12 kp=repeating-decimals d=4
? Write $1.2\overline{3}$ as an improper fraction in lowest terms. Give an exact fraction.

**Answer:** \frac{37}{30}
**Explain:** $1.2 + 0.0\overline{3} = \tfrac65 + \tfrac1{30} = \tfrac{36 + 1}{30}$.
**Solution:**
**Step:** $1.2 = \tfrac65$.
**Step:** $0.0\overline{3} = \tfrac{1}{10}\cdot\tfrac13 = \tfrac1{30}$.
**Step:** $\tfrac{36}{30} + \tfrac{1}{30} = \tfrac{37}{30}$.

---

:: id=repeating-decimals-13 kp=repeating-decimals d=4
? Write $0.\overline{36}$ as a fraction $\dfrac{p}{q}$ in lowest terms and find $p + q$.

**Answer:** 15
**Explain:** $0.\overline{36} = \tfrac{4}{11}$, and $4 + 11 = 15$.

---

:: id=repeating-decimals-14 kp=repeating-decimals d=3
? The decimal $0.\overline{ab}$ (two repeating digits) equals $\dfrac{5}{33}$. Find the two-digit number $ab$.

**Answer:** 15
**Explain:** $0.\overline{ab} = \dfrac{ab}{99}$ and $\dfrac{5}{33} = \dfrac{15}{99}$.

---

:: id=repeating-decimals-15 kp=repeating-decimals d=4
? Evaluate $0.\overline{23} + 0.\overline{12}$ as a fraction. Give an exact fraction.

**Answer:** \frac{35}{99}
**Explain:** $\dfrac{23}{99} + \dfrac{12}{99} = \dfrac{35}{99}$.

---

:: id=repeating-decimals-16 kp=repeating-decimals d=5
? Evaluate $0.1\overline{23} + 0.\overline{4}$ as a fraction. Give an exact fraction.

**Answer:** \frac{281}{495}
**Explain:** $0.1\overline{23} = \tfrac{1}{10} + \tfrac{23}{990} = \tfrac{61}{495}$ and $0.\overline{4} = \tfrac49 = \tfrac{220}{495}$.
**Solution:**
**Step:** $0.1\overline{23} = \tfrac{1}{10} + \dfrac{23/1000}{99/100} = \tfrac{1}{10} + \tfrac{23}{990} = \tfrac{122}{990} = \tfrac{61}{495}$.
**Step:** $0.\overline{4} = \tfrac49 = \tfrac{220}{495}$.
**Step:** $\tfrac{61 + 220}{495} = \tfrac{281}{495}$.
