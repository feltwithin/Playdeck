---
topic: ratio-and-root-tests
title: The Ratio Test and the Root Test
order: 28
kps:
  - key: ratio-test
    title: Deciding convergence with the ratio of successive terms
    prerequisites: [geometric-series/geometric-series-convergence, limits-of-sequences/limit-by-growth-rates]
  - key: root-test
    title: Deciding convergence with the nth root of the terms
    prerequisites: [geometric-series/geometric-series-convergence, limits-of-sequences/limit-by-growth-rates]
---

# Lesson: full
:: id=ratio-and-root-tests-lesson minutes=24 title="The ratio test and the root test"

## The ratio test
:: role=tutorial

A geometric series is settled by one number: the ratio between a term and the one before it. The **ratio test** carries that idea over to any series. Instead of asking for a single common ratio, it asks what the ratio between neighbouring terms settles down to when $n$ is huge.

Define

$$L = \lim_{n\to\infty} \left|\frac{a_{n+1}}{a_n}\right|.$$

Then:

- If $L < 1$, the series **converges**.

- If $L > 1$, or $L = \infty$, the series **diverges**.

- If $L = 1$, the test says **nothing**. The series could converge or diverge, and you must use another test.

Why this works: once $n$ is large, each term is about $L$ times the one before it, so the series looks like a geometric series with common ratio $L$. A ratio below $1$ makes the terms die off quickly; a ratio above $1$ makes them grow.

When to reach for it: the term contains a **factorial** or an **exponential** such as $5^n$. Both simplify a lot when you divide a term by the previous one.

To compute $L$, always do the same four moves:

1. Write $a_n$, then write $a_{n+1}$ by replacing every $n$ with $n+1$.

2. Form $\dfrac{a_{n+1}}{a_n}$ and multiply by the reciprocal of $a_n$.

3. Cancel what cancels, using $c^{n+1} = c\cdot c^n$ and $(n+1)! = (n+1)\cdot n!$.

4. Take the limit and **show how**. If putting $n = \infty$ gives a meaningless $\dfrac{\infty}{\infty}$, divide the top and the bottom by the highest power of $n$ present. Then use the fact that a fixed number divided by an ever larger $n$ shrinks to $0$.

---

## Example: a polynomial over an exponential
:: role=example kp=ratio-test

Decide whether $\displaystyle\sum_{n=1}^{\infty} \frac{2n}{7^{\,n}}$ converges.

**Choose the tool.** The term has an exponential $7^n$ in the denominator, and exponentials cancel nicely in a ratio of neighbours, so we use the ratio test.

**Write the two terms.** Here $a_n = \dfrac{2n}{7^n}$. Replacing $n$ by $n+1$ gives $a_{n+1} = \dfrac{2(n+1)}{7^{n+1}}$.

**Form the ratio.** Dividing by $a_n$ means multiplying by its reciprocal:

$$\frac{a_{n+1}}{a_n} = \frac{2(n+1)}{7^{n+1}}\cdot\frac{7^{n}}{2n}.$$

**Cancel.** The factor $2$ cancels. Since $7^{n+1} = 7\cdot 7^n$, the powers of $7$ leave a single $7$ in the denominator. So

$$\frac{a_{n+1}}{a_n} = \frac{n+1}{7n}.$$

**Take the limit, step by step.** Putting $n = \infty$ gives $\dfrac{\infty}{\infty}$, which tells us nothing. So divide the top and the bottom by $n$, the highest power:

$$\frac{n+1}{7n} = \frac{1 + \frac1n}{7}.$$

Now $\frac1n \to 0$, because a fixed $1$ shared among an ever larger $n$ gets smaller and smaller. Hence

$$L = \frac{1+0}{7} = \frac17.$$

The terms are positive, so the absolute value changes nothing.

**Conclude.** $L = \frac17 < 1$, so by the ratio test the series **converges**. In words: far out, each term is about one seventh of the one before it, like a geometric series with ratio $\frac17$.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-1a
? For $a_n = \dfrac{5n}{2^{\,n}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The ratio is $\dfrac{5(n+1)}{2^{n+1}}\cdot\dfrac{2^n}{5n} = \dfrac{n+1}{2n}$. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$ to get $\dfrac{1+\frac1n}{2}$. Since $\frac1n\to 0$, the limit is $L = \dfrac{1}{2}$, which is below $1$, so the series converges.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-1b
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{n}{10^{\,n}}$?

1. It converges, since $L = \tfrac{1}{10}$
2. It diverges, since $L = 10$
3. It is inconclusive, since $L = 1$
4. It converges, since $L = 0$
5. It diverges, since $L = \tfrac{1}{10}$

**Correct:** 1

**Solution:**
**Step:** The ratio is $\dfrac{n+1}{10^{n+1}}\cdot\dfrac{10^n}{n} = \dfrac{n+1}{10n}$. Dividing the top and the bottom by $n$ gives $\dfrac{1 + \frac1n}{10}$, and since $\frac1n \to 0$ this tends to $L = \dfrac1{10}$. That is below $1$, so the series converges. Option 5 has the right $L$ but the wrong verdict.

---

## Example: a factorial that overpowers an exponential
:: role=example kp=ratio-test

Decide whether $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}\, n!}{6^{\,n}}$ converges. Note the alternating sign.

**Choose the tool.** There is a factorial $n!$ and an exponential $6^n$, so the ratio test is the natural tool. The sign factor $(-1)^n$ is no obstacle, because the test works with absolute values.

**Write the two terms.** $a_n = \dfrac{(-1)^n\,n!}{6^n}$ and $a_{n+1} = \dfrac{(-1)^{n+1}\,(n+1)!}{6^{n+1}}$.

**Form the ratio and cancel.** We need the absolute value of the ratio:

$$\left|\frac{a_{n+1}}{a_n}\right| = \left|\frac{(-1)^{n+1}}{(-1)^n}\right|\cdot\frac{(n+1)!}{n!}\cdot\frac{6^n}{6^{n+1}}.$$

The signs give $|-1| = 1$. Since $(n+1)! = (n+1)\cdot n!$, the factorials leave $n+1$. The powers of $6$ leave $\frac16$. So

$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n+1}{6}.$$

**Take the limit, step by step.** Here the top grows while the bottom stays at $6$. Pick any bound, say $1000$: once $n+1 > 6000$ the fraction is bigger than $1000$. A quantity that eventually beats every bound has limit $\infty$, so

$$L = \lim_{n\to\infty}\frac{n+1}{6} = \infty.$$

**Conclude.** $L = \infty > 1$, so the series **diverges** by the ratio test. Sanity check: the terms themselves $\frac{n!}{6^n}$ grow without bound, so they cannot tend to $0$, which agrees.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-2a
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}\,(n+1)!}{3^{\,n}}$?

1. It diverges, since $L = \infty$
2. It converges, since $L = 0$
3. It converges, since $L = \tfrac13$
4. It is inconclusive, since $L = 1$
5. It diverges, since $L = \tfrac13$

**Correct:** 1

**Solution:**
**Step:** Dropping the sign (absolute value), the ratio is $\dfrac{(n+2)!}{3^{n+1}}\cdot\dfrac{3^n}{(n+1)!} = \dfrac{n+2}{3}$. The top grows without bound while the bottom is fixed at $3$, so $L = \infty$, which is above $1$, and the series diverges.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-2b
? For $a_n = \dfrac{(-1)^{n}\,5^{\,n+1}}{2^{\,n+2}}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$. Give an exact fraction.

**Answer:** \frac{5}{2}

**Solution:**
**Step:** The absolute value removes the sign. The ratio is $\dfrac{5^{n+2}}{2^{n+3}}\cdot\dfrac{2^{n+2}}{5^{n+1}} = 5\cdot\dfrac12 = \dfrac52$ for every $n$. A constant has the same limit, so $L = \dfrac52$. It is above $1$, so the series diverges.

---

## Example: when the ratio test gives no answer
:: role=example kp=ratio-test

Apply the ratio test to $\displaystyle\sum_{n=1}^{\infty} \frac{1}{3n+2}$.

**Write the two terms.** $a_n = \dfrac{1}{3n+2}$ and $a_{n+1} = \dfrac{1}{3(n+1)+2} = \dfrac{1}{3n+5}$.

**Form the ratio.** Flipping $a_n$ to multiply:

$$\frac{a_{n+1}}{a_n} = \frac{1}{3n+5}\cdot\frac{3n+2}{1} = \frac{3n+2}{3n+5}.$$

**Take the limit, step by step.** Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$:

$$\frac{3n+2}{3n+5} = \frac{3 + \frac2n}{3 + \frac5n}.$$

Both $\frac2n$ and $\frac5n$ shrink to $0$, so

$$L = \frac{3+0}{3+0} = 1.$$

**Conclude.** $L = 1$, so the ratio test is **inconclusive**. It does not mean "converges" and it does not mean "diverges". This series does in fact diverge (it behaves like the harmonic series, as limit comparison with $\sum\frac1n$ shows), but the ratio test cannot see that. Terms that are plain rational functions of $n$ always give $L = 1$, so use a comparison test for them.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-3a
? For $a_n = \dfrac{1}{5n-3}$, find $L = \lim \left|\dfrac{a_{n+1}}{a_n}\right|$.

**Answer:** 1

**Solution:**
**Step:** The ratio is $\dfrac{1}{5n+2}\cdot\dfrac{5n-3}{1} = \dfrac{5n-3}{5n+2}$. Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$ to get $\dfrac{5 - \frac3n}{5 + \frac2n}$. As $\frac3n$ and $\frac2n$ shrink to $0$, this is $\dfrac55 = 1$, so the test is inconclusive.

---

:: role=check kp=ratio-test id=ratio-test-lesson-check-3b
? What does the ratio test say about $\displaystyle\sum_{n=1}^{\infty} \frac{4\,(-1)^{n}}{2n+7}$?

1. It is inconclusive, since $L = 1$
2. It converges, since the signs alternate
3. It converges, since $L = \tfrac27$
4. It diverges, since $L = 2$
5. It diverges, since $L = \tfrac{7}{2}$

**Correct:** 1

**Solution:**
**Step:** The absolute ratio is $\dfrac{4}{2n+9}\cdot\dfrac{2n+7}{4} = \dfrac{2n+7}{2n+9}$. Dividing the top and the bottom by $n$ gives $\dfrac{2 + \frac7n}{2 + \frac9n} \to \dfrac22 = 1$. So $L=1$ and the test is inconclusive. The alternating sign does not help: the test uses absolute values.

---

## The root test
:: role=tutorial

When the term is built from $n$th powers, taking the $n$th root undoes the power. For a series with $a_n \ge 0$, define

$$L = \lim_{n\to\infty} \sqrt[n]{a_n}.$$

The verdicts mirror the ratio test:

- If $L < 1$, the series **converges**.

- If $L > 1$, or $L = \infty$, the series **diverges**.

- If $L = 1$, the test is **inconclusive**.

The idea is the same: if $\sqrt[n]{a_n}$ is about $L$, then $a_n$ is about $L^n$, a geometric-style term.

To take the limit you need a few facts about roots:

$$\sqrt[n]{c^{\,n}} = c, \qquad \lim_{n\to\infty}\sqrt[n]{n} = 1, \qquad \lim_{n\to\infty}\sqrt[n]{c} = 1\ (c > 0), \qquad \lim_{n\to\infty}\sqrt[n]{\tfrac{1}{n!}} = 0.$$

Why $\sqrt[n]{n}\to1$: write $\sqrt[n]{n} = e^{(\ln n)/n}$. The logarithm grows far more slowly than $n$, so $\frac{\ln n}{n}\to 0$ and the power of $e$ tends to $e^0 = 1$. Any fixed power of $n$ behaves the same way: $\sqrt[n]{n^k} = \left(\sqrt[n]{n}\right)^k \to 1$.

One more limit, worth knowing: $\left(1 + \dfrac kn\right)^{n} \to e^{k}$.

Use the root test when a whole expression is raised to the $n$th power, or when the term is a product or quotient of such pieces. For a quotient, take the $n$th root of the top and of the bottom separately.

---

## Example: a power of a fraction, times a polynomial
:: role=example kp=root-test

Decide whether $\displaystyle\sum_{n=1}^{\infty} \frac{(5n)^{n}\, n}{(9n+2)^{n}}$ converges.

**Choose the tool.** The pieces $(5n)^n$ and $(9n+2)^n$ are $n$th powers, so the $n$th root will strip their exponents. That calls for the root test.

**Take the $n$th root.** Root each factor separately, using $\sqrt[n]{x^n} = x$ for the powers:

$$\sqrt[n]{a_n} = \frac{5n\cdot\sqrt[n]{n}}{9n+2}.$$

**Take the limit, step by step.** Split it into two pieces. First, $\sqrt[n]{n}\to 1$ by the fact above. Second, $\dfrac{5n}{9n+2}$ gives $\dfrac{\infty}{\infty}$ at $n=\infty$, so divide the top and the bottom by $n$:

$$\frac{5n}{9n+2} = \frac{5}{9 + \frac2n} \to \frac{5}{9+0} = \frac59.$$

Multiplying the two limits: $L = \dfrac59\cdot 1 = \dfrac59$.

**Conclude.** $L = \frac59 < 1$, so the series **converges** by the root test. The extra factor $n$ only contributed $\sqrt[n]{n}\to1$, so it did not change $L$.

---

:: role=check kp=root-test id=root-test-lesson-check-1a
? For $a_n = \dfrac{(2n)^{n}\, n}{(5n+1)^{n}}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The $n$th root is $\dfrac{2n\cdot\sqrt[n]{n}}{5n+1}$. Since $\sqrt[n]{n}\to1$ and $\dfrac{2n}{5n+1} = \dfrac{2}{5 + \frac1n}\to\dfrac25$ (divide the top and the bottom by $n$), we get $L = \dfrac25\cdot1 = \dfrac25$, which is below $1$, so the series converges.

---

:: role=check kp=root-test id=root-test-lesson-check-1b
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \left(\frac{7n+1}{2n}\right)^{n}$?

1. It diverges, since $L = \tfrac72$
2. It converges, since $L = \tfrac27$
3. It is inconclusive, since $L = 1$
4. It converges, since $L = \tfrac72$
5. It diverges, since $L = 7$

**Correct:** 1

**Solution:**
**Step:** The $n$th root of an $n$th power is the base, $\dfrac{7n+1}{2n}$. Dividing the top and the bottom by $n$ gives $\dfrac{7 + \frac1n}{2}$, which tends to $\dfrac72$ because $\frac1n \to 0$. Since $\dfrac72 > 1$ the series diverges.

---

## Example: a growing exponential beats a polynomial
:: role=example kp=root-test

Decide whether $\displaystyle\sum_{n=1}^{\infty} \frac{n^{3}\,7^{\,n}}{4^{\,n}}$ converges.

**Choose the tool.** The term holds the $n$th powers $7^n$ and $4^n$ and a power of $n$. The root test handles all of these.

**Take the $n$th root.** Root the top and the bottom, factor by factor:

$$\sqrt[n]{a_n} = \frac{\sqrt[n]{n^3}\cdot 7}{4}.$$

**Take the limit, step by step.** The only piece that moves is $\sqrt[n]{n^3} = \left(\sqrt[n]{n}\right)^3$. Because $\sqrt[n]{n}\to 1$, the cube tends to $1^3 = 1$. So

$$L = \frac{1\cdot 7}{4} = \frac74.$$

**Conclude.** $L = \frac74 > 1$, so the series **diverges** by the root test. The polynomial factor $n^3$ never matters for $L$; the bases $7$ and $4$ decide it.

---

:: role=check kp=root-test id=root-test-lesson-check-2a
? For $a_n = \dfrac{n^{2}\, 3^{\,n}}{8^{\,n}}$, find $L = \lim \sqrt[n]{a_n}$. Give an exact fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Rooting each factor gives $\sqrt[n]{a_n} = \dfrac{\left(\sqrt[n]{n}\right)^2\cdot 3}{8}$. Since $\sqrt[n]{n}\to1$, the square tends to $1$, so $L = \dfrac{1\cdot3}{8} = \dfrac38$. That is below $1$, so the series converges.

---

:: role=check kp=root-test id=root-test-lesson-check-2b
? What does the root test say about $\displaystyle\sum_{n=1}^{\infty} \frac{9^{\,n}}{n^{2}\,10^{\,n}}$?

1. It converges, since $L = \tfrac{9}{10}$
2. It diverges, since $L = \tfrac{10}{9}$
3. It converges, since $L = 0$
4. It is inconclusive, since $L = 1$
5. It diverges, since $L = 9$

**Correct:** 1

**Solution:**
**Step:** Rooting gives $\sqrt[n]{a_n} = \dfrac{9}{\left(\sqrt[n]{n}\right)^2\cdot 10}$. The factor $\left(\sqrt[n]{n}\right)^2\to1$, so $L = \dfrac{9}{1\cdot10} = \dfrac9{10}$, below $1$, and the series converges.

---

# Lesson: recap
:: id=ratio-and-root-tests-recap minutes=5

## Ratio test
:: role=example kp=ratio-test

Use $L = \lim\left|\dfrac{a_{n+1}}{a_n}\right|$ when the term has a factorial or an exponential. $L<1$ converges, $L>1$ (or $\infty$) diverges, $L=1$ is inconclusive. Perform the limit: divide the top and the bottom by the highest power of $n$.

Example: $\displaystyle\sum \frac{5^{n}}{n!}$. The ratio is $\dfrac{5^{n+1}}{(n+1)!}\cdot\dfrac{n!}{5^n} = \dfrac{5}{n+1}$. The top is fixed and the bottom grows without bound, so the fraction shrinks to $0$. Hence $L = 0 < 1$ and the series converges.

---

## Root test
:: role=example kp=root-test

Use $L = \lim\sqrt[n]{a_n}$ when the term is made of $n$th powers. Same verdicts. Useful: $\sqrt[n]{n}\to1$, $\sqrt[n]{c}\to1$ for $c>0$.

Example: $\displaystyle\sum \left(\frac{1}{\ln n}\right)^{n}$. The $n$th root is just the base, $\dfrac{1}{\ln n}$. Since $\ln n$ grows without bound, this shrinks to $0$. Hence $L = 0 < 1$ and the series converges.
