---
topic: divergence-and-p-series
title: The nth-Term Test and p-Series
order: 25
kps:
  - key: nth-term-test
    title: Detecting divergence by the limit of the terms
    prerequisites: [infinite-series-basics/partial-sums-and-convergence, limits-of-sequences/limit-by-growth-rates, limits-of-sequences/limit-by-squeeze]
  - key: p-series-test
    title: Deciding convergence of p-series and the harmonic series
    prerequisites: [infinite-series-basics/partial-sums-and-convergence]
---

# Lesson: full
:: id=divergence-and-p-series-lesson minutes=28 title="The nth-term test and p-series"

## Why the terms of a convergent series must shrink
:: role=tutorial

A series converges when its partial sums $S_n = a_1 + a_2 + \cdots + a_n$ settle on one number $S$. Look at what a single term is in terms of those sums: the $n$th term is exactly the amount added in going from $S_{n-1}$ to $S_n$,

$$a_n = S_n - S_{n-1}.$$

Suppose the series converges. Then $S_n \to S$, and $S_{n-1} \to S$ as well, because it is the very same list of totals read one step earlier. Subtracting the two limits gives

$$a_n = S_n - S_{n-1} \longrightarrow S - S = 0.$$

So **a convergent series always has terms that tend to $0$.** Turning that statement around gives a quick way to prove that a series diverges. This is the **nth-term test for divergence**:

$$\text{if } \lim_{n\to\infty} a_n \ne 0 \text{, or the limit does not exist, then } \sum_{n=1}^{\infty} a_n \text{ diverges.}$$

In words: if the terms do not fade away, the running total keeps changing by an amount that stays noticeable, so it can never settle.

Be careful about which direction the test goes.

- If $\lim a_n \neq 0$ (including $\pm\infty$, or no limit at all), the series **diverges**.
- If $\lim a_n = 0$, the test is **silent**. The series might converge or might diverge, and you need another test.

The test can only ever **prove divergence**. It can never prove convergence.

---

## Taking the limit of the terms
:: role=tutorial

The test hinges on one limit, so you must be able to take it and show how. These are the moves you will use.

**A fraction of polynomials.** Putting $n = \infty$ into $\dfrac{3n+1}{n+2}$ gives $\dfrac{\infty}{\infty}$, which is meaningless. So divide the top and the bottom by the highest power of $n$ in the denominator, here $n$:

$$\frac{3n+1}{n+2} = \frac{3 + \frac1n}{1 + \frac2n} \longrightarrow \frac{3 + 0}{1 + 0} = 3.$$

The pieces $\frac1n$ and $\frac2n$ tend to $0$ because a fixed number divided by an ever-growing denominator shrinks.

**A bounded wobble over a growing denominator.** Since $-1 \le \sin n \le 1$, we get $-\dfrac1n \le \dfrac{\sin n}{n} \le \dfrac1n$, and both outer terms tend to $0$, so the middle one does too (the squeeze).

**Growth rates.** Factorials beat exponentials, exponentials beat powers, and powers beat logarithms. So $\dfrac{2^n}{n^5} \to \infty$, while $\dfrac{n^5}{2^n} \to 0$ and $\dfrac{\ln n}{n} \to 0$.

**Geometric terms.** $r^n \to 0$ if $|r| < 1$; $r^n \to \infty$ if $r > 1$; and if $r \le -1$ the values keep flipping sign without settling, so there is no limit.

**Factorials.** Cancel before you take the limit: $\dfrac{(n+1)!}{n!} = n+1$ and $\dfrac{(n-1)!}{n!} = \dfrac1n$.

---

## Example: a term that does not shrink to zero
:: role=example kp=nth-term-test

Let $a_n = \dfrac{5n-1}{2n+3}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. The nth-term test shows that $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges.

Everything depends on the limit of the terms, so compute it first. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, which tells us nothing, so divide the top and the bottom by $n$, the highest power of $n$ in the denominator:

$$a_n = \frac{5n - 1}{2n + 3} = \frac{5 - \frac1n}{2 + \frac3n}.$$

Now take the limit. The pieces $\frac1n$ and $\frac3n$ tend to $0$, because a fixed number divided by an ever-growing $n$ shrinks:

$$\lim_{n\to\infty} a_n = \frac{5 - 0}{2 + 0} = \frac52.$$

The limit is $\frac52$, which is not $0$. So statement I is false and statement II is true. The nth-term test says that a series whose terms do not tend to $0$ diverges, so statement III is true.

The answer is **II and III only**. It makes sense: far out, every term is close to $2.5$, so adding one more term pushes the total up by about $2.5$ each time, and the totals can never settle.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-1
? Let $a_n = \dfrac{8n+3}{2n-5}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. The nth-term test shows that $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges.

1. I only
2. II only
3. III only
4. II and III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** Put $n=\infty$ and you get $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$: $a_n = \dfrac{8 + \frac3n}{2 - \frac5n}$. Since $\frac3n \to 0$ and $\frac5n \to 0$, the limit is $\dfrac{8+0}{2-0} = 4$.
**Step:** The limit $4$ is not $0$, so II is true and I is false. The nth-term test then says the series diverges, so III is true. The answer is II and III only.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-1b
? Let $a_n = \dfrac{3n^2+1}{n^2+n}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. The nth-term test shows that $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges.

1. I and III only
2. II and III only
3. I only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The highest power of $n$ in the denominator is $n^2$, so divide the top and the bottom by $n^2$: $a_n = \dfrac{3 + \frac{1}{n^2}}{1 + \frac1n}$. As $n$ grows, $\frac{1}{n^2} \to 0$ and $\frac1n \to 0$, so $a_n \to \dfrac{3+0}{1+0} = 3$.
**Step:** The limit $3$ is not $0$: I is false, II is true, and by the nth-term test the series diverges, so III is true. The answer is II and III only.

---

## Example: when the limit is zero the test is silent
:: role=example kp=nth-term-test

Let $a_n = \dfrac{4}{n+3}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. Using the nth-term test alone, no conclusion can be drawn about whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

Compute the limit first. Divide the top and the bottom by $n$:

$$a_n = \frac{4}{n+3} = \frac{\frac4n}{1 + \frac3n}.$$

The pieces $\frac4n$ and $\frac3n$ tend to $0$, so

$$\lim_{n\to\infty} a_n = \frac{0}{1 + 0} = 0.$$

So statement I is true and statement II is false. The nth-term test only proves divergence when the limit is **not** $0$. Here the limit *is* $0$, so the test does not apply, and statement III is true.

The answer is **I and III only**. Be careful: "no conclusion" does not mean "converges". Both $\sum \frac1{n^2}$ and $\sum \frac1n$ have terms tending to $0$, yet the first converges and the second diverges, as the next sections show. This particular series $\sum \frac{4}{n+3}$ turns out to diverge, even though its terms shrink to $0$.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-2
? Let $a_n = \dfrac{2n+1}{n^2+5}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. Using the nth-term test alone, no conclusion can be drawn about whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

1. I only
2. II only
3. I and III only
4. II and III only
5. III only

**Correct:** 3

**Solution:**
**Step:** Divide the top and the bottom by $n^2$, the highest power in the denominator: $a_n = \dfrac{\frac2n + \frac{1}{n^2}}{1 + \frac{5}{n^2}}$. Each of $\frac2n$, $\frac{1}{n^2}$ and $\frac{5}{n^2}$ tends to $0$, so $a_n \to \dfrac{0+0}{1+0} = 0$.
**Step:** The limit is $0$, so I is true and II is false. The test cannot prove divergence when the limit is $0$, so it gives no conclusion: III is true. The answer is I and III only.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-2b
? Let $a_n = \dfrac{n^2+1}{n^3+2n}$. Which of the following are true?

I. $\displaystyle\lim_{n\to\infty} a_n = 0$

II. $\displaystyle\lim_{n\to\infty} a_n \ne 0$

III. Using the nth-term test alone, no conclusion can be drawn about whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

1. II only
2. I only
3. II and III only
4. III only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Divide the top and the bottom by $n^3$, the highest power in the denominator: $a_n = \dfrac{\frac1n + \frac{1}{n^3}}{1 + \frac{2}{n^2}}$. The pieces $\frac1n$, $\frac{1}{n^3}$ and $\frac{2}{n^2}$ all tend to $0$, so $a_n \to \dfrac{0}{1+0} = 0$.
**Step:** The limit is $0$, so I is true, II is false, and the nth-term test is silent: III is true. The answer is I and III only.

---

## Example: which series does the nth-term test catch?
:: role=example kp=nth-term-test

According to the nth-term test **alone**, which of these series diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(n+2)!}{n!\,n^2}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{5^n}{n^3+1}$

III. $\displaystyle\sum_{n=1}^{\infty} 4\left(\frac35\right)^n$

Take the series one at a time. For each, find the limit of the terms. The test proves divergence when that limit is not $0$, and says nothing when it is $0$.

**Series I.** Cancel the factorials first: $(n+2)! = (n+2)(n+1)\,n!$, so

$$\frac{(n+2)!}{n!\,n^2} = \frac{(n+2)(n+1)}{n^2} = \frac{n^2 + 3n + 2}{n^2} = 1 + \frac3n + \frac{2}{n^2}.$$

Since $\frac3n \to 0$ and $\frac2{n^2} \to 0$, the limit is $1$. It is not $0$, so I **diverges** by the test.

**Series II.** The numerator is an exponential and the denominator is a polynomial. Exponentials outgrow every power of $n$: each step multiplies $5^n$ by $5$, while $n^3+1$ grows by a factor that is close to $1$. So $\dfrac{5^n}{n^3+1} \to \infty$. The terms do not tend to $0$, so II **diverges** by the test.

**Series III.** This is $4$ times a geometric sequence with $|r| = \frac35 < 1$, so $\left(\frac35\right)^n \to 0$ and the terms tend to $0$. The test is silent about III. (It does converge, but only because it is a geometric series with $|r|<1$, and the nth-term test cannot show that.)

The answer is **I and II only**.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-3
? According to the nth-term test **alone**, which of these series diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{3\,(n-1)!}{(n+1)!}$

II. $\displaystyle\sum_{n=1}^{\infty} \left(\frac43\right)^n$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n}$

1. I only
2. III only
3. II only
4. I and II only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** Series I: write $(n+1)! = (n+1)\,n\,(n-1)!$, so the term is $\dfrac{3}{n(n+1)}$. Divide the top and the bottom by $n^2$ to get $\dfrac{\frac{3}{n^2}}{1 + \frac1n} \to \dfrac{0}{1+0} = 0$. The limit is $0$, so the test is silent.
**Step:** Series II is geometric with $r = \frac43 > 1$, so $\left(\frac43\right)^n$ grows without bound. The terms do not tend to $0$, so II diverges by the test.
**Step:** Series III: an exponential outgrows a power, so $\dfrac{n^2}{2^n} \to 0$ and the test is silent. Only II is caught: the answer is II only.

---

:: role=check kp=nth-term-test id=nth-term-test-lesson-check-3b
? According to the nth-term test **alone**, which of these series diverge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{(n+1)!}{5\,(n-1)!}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{2n+1}{3^n}$

III. $\displaystyle\sum_{n=1}^{\infty} (-1)^n\,\frac{n+1}{n}$

1. II only
2. I and III only
3. I only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Series I: $(n+1)! = (n+1)\,n\,(n-1)!$, so the term simplifies to $\dfrac{(n+1)n}{5} = \dfrac{n^2+n}{5}$, which grows without bound. The terms do not tend to $0$, so I diverges by the test.
**Step:** Series II: the exponential $3^n$ in the denominator outgrows the linear numerator, so $\dfrac{2n+1}{3^n} \to 0$ and the test is silent.
**Step:** Series III: the size of each term is $\dfrac{n+1}{n} = 1 + \frac1n \to 1$, so the terms keep flipping between values near $+1$ and $-1$. They do not settle on $0$ (there is no limit), so III diverges by the test. The answer is I and III only.

---

## A series can diverge even when its terms shrink to zero
:: role=tutorial

The series

$$\sum_{n=1}^{\infty} \frac1n = 1 + \frac12 + \frac13 + \frac14 + \cdots$$

is the **harmonic series**. Its terms tend to $0$, yet it diverges. This is the standard example of why the nth-term test is silent when $a_n \to 0$.

Here is the reason. Group the terms in blocks whose lengths double:

$$1 + \frac12 + \left(\frac13 + \frac14\right) + \left(\frac15 + \cdots + \frac18\right) + \left(\frac19 + \cdots + \frac1{16}\right) + \cdots$$

In each block every term is at least as big as the last term of that block. The block $\frac13 + \frac14$ has two terms, each at least $\frac14$, so it is at least $\frac24 = \frac12$. The block $\frac15 + \cdots + \frac18$ has four terms, each at least $\frac18$, so it is at least $\frac48 = \frac12$. Every block is at least $\frac12$.

So after $k$ blocks the total has passed $1 + \frac k2$, and that number grows without bound. The harmonic series diverges, though extremely slowly: it takes $12\,367$ terms just to pass a total of $10$.

---

## Reading off a p-series
:: role=tutorial

A **p-series** is a series of the form

$$\sum_{n=1}^{\infty} \frac{1}{n^{p}},$$

where $p$ is a fixed number. For example $\sum \frac1{n^2}$ has $p = 2$ and $\sum \frac1n$ has $p = 1$. The **p-series test** tells you exactly what happens:

- if $p > 1$, the series **converges**;
- if $p \le 1$, the series **diverges**.

The case $p = 1$ is the harmonic series, the boundary between the two behaviours. A handy way to remember the rule is to compare with the harmonic series. A bigger $p$ means a bigger denominator, hence smaller terms than the harmonic series, and small enough terms add up to a finite total. A smaller $p$ means larger terms, which add up to infinity.

Three things make the test easy to use.

**A constant factor does not matter.** $\sum \frac{c}{n^p} = c\sum \frac1{n^p}$ for any constant $c \neq 0$, and multiplying a convergent series by a constant keeps it convergent, while multiplying a divergent series by a nonzero constant keeps it divergent. So $\sum \frac{7}{4n^3}$ behaves like $\sum \frac1{n^3}$.

**Where the sum starts does not matter.** Dropping or adding finitely many terms never changes whether a series converges. So $\sum_{n=4}^{\infty} \frac1{n^2}$ converges just like $\sum_{n=1}^{\infty} \frac1{n^2}$.

**Rewrite the term as a power of $n$ first.** The test needs the form $\frac{1}{n^p}$, so use exponent laws to reach it: $\sqrt[k]{n^m} = n^{m/k}$, $n^a \cdot n^b = n^{a+b}$, and $\dfrac{n^a}{n^b} = n^{a-b}$. For instance $\dfrac{1}{\sqrt{n}} = \dfrac{1}{n^{1/2}}$ has $p = \tfrac12$, and $\dfrac{\sqrt{n}}{n^3} = n^{1/2 - 3} = \dfrac{1}{n^{5/2}}$ has $p = \tfrac52$.

---

## Example: a p-series with an integer exponent
:: role=example kp=p-series-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{5}{3n^4}$ converge or diverge?

The term has the shape "number over a power of $n$", so this looks like a p-series. Pull the constants out in front:

$$\sum_{n=1}^{\infty} \frac{5}{3n^4} = \frac53 \sum_{n=1}^{\infty} \frac{1}{n^4}.$$

The remaining series is a p-series with $p = 4$. Since $p = 4 > 1$, it converges by the p-series test. The factor $\frac53$ is a constant, and a constant multiple of a convergent series is convergent, so the original series **converges**.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-1
? What does the p-series test say about $\displaystyle\sum_{n=1}^{\infty} \frac{6}{7n}$?

1. It converges, because it is a p-series with $p = 1$
2. It diverges, because it is a p-series with $p = 1$
3. It converges, because $\dfrac{6}{7n} \to 0$
4. It diverges, because it is a p-series with $p = 7$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** Pull the constant out: $\displaystyle\sum \frac{6}{7n} = \frac67\sum \frac1n$. The remaining series is a p-series with $p = 1$, the harmonic series.
**Step:** Since $p = 1 \le 1$, the p-series test says it diverges. The constant $\frac67$ does not change this, so the series diverges. Note that the terms tend to $0$, but that never proves convergence.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-1b
? What does the p-series test say about $\displaystyle\sum_{n=1}^{\infty} \frac{2}{9n^3}$?

1. It diverges, because it is a p-series with $p = 3$
2. It converges, because it is a p-series with $p = 9$
3. It converges, because it is a p-series with $p = 3$
4. It diverges, because it is a p-series with $p = 9$
5. The p-series test cannot be used

**Correct:** 3

**Solution:**
**Step:** Pull the constant out: $\displaystyle\sum \frac{2}{9n^3} = \frac29\sum \frac1{n^3}$. The exponent on $n$ is $3$, so $p = 3$; the $9$ is part of the constant and is not the exponent.
**Step:** Since $p = 3 > 1$, the p-series test says the series converges, and a constant multiple of a convergent series converges.

---

## Example: a p-series with a fractional exponent
:: role=example kp=p-series-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[4]{n^7}}$ converge or diverge?

The test needs a power of $n$ in the denominator, and here it is hidden inside a root. Use the rule $\sqrt[k]{n^m} = n^{m/k}$ with $k = 4$ and $m = 7$:

$$\sqrt[4]{n^7} = n^{7/4}, \qquad\text{so}\qquad \frac{1}{\sqrt[4]{n^7}} = \frac{1}{n^{7/4}}.$$

This is a p-series with $p = \frac74 = 1.75$. Since $p > 1$, the series **converges**.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-2
? What does the p-series test say about $\displaystyle\sum_{n=1}^{\infty} \frac{3}{\sqrt[3]{n^2}}$?

1. It converges, because it is a p-series with $p = \tfrac32$
2. It converges, because it is a p-series with $p = \tfrac23$
3. It diverges, because it is a p-series with $p = \tfrac32$
4. It diverges, because it is a p-series with $p = \tfrac23$
5. The p-series test cannot be used

**Correct:** 4

**Solution:**
**Step:** Rewrite the root as a power: $\sqrt[3]{n^2} = n^{2/3}$, so the series is $3\displaystyle\sum \frac{1}{n^{2/3}}$ and $p = \frac23$. (The root index $3$ goes into the denominator of the exponent.)
**Step:** Since $p = \frac23 \le 1$, the p-series test says the series diverges. The factor $3$ does not change that.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-2b
? What does the p-series test say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[5]{n^9}}$?

1. It diverges, because it is a p-series with $p = \tfrac59$
2. It converges, because it is a p-series with $p = \tfrac95$
3. It diverges, because it is a p-series with $p = \tfrac95$
4. It converges, because it is a p-series with $p = \tfrac59$
5. The p-series test cannot be used

**Correct:** 2

**Solution:**
**Step:** Rewrite the root as a power: $\sqrt[5]{n^9} = n^{9/5}$, so the term is $\dfrac{1}{n^{9/5}}$ and $p = \frac95 = 1.8$.
**Step:** Since $p = 1.8 > 1$, the series converges. Watch the fraction: the exponent is $\frac95$ (power over root index), not $\frac59$.

---

## Example: sorting a list of series
:: role=example kp=p-series-test

Which of these series converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n\sqrt[3]{n}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt[3]{n}}{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{8}{n^{5/2}}$

For each series, simplify the term to a constant over a single power of $n$, read off $p$, and apply the test.

**Series I.** Multiply the powers in the denominator, adding the exponents:

$$n\sqrt[3]{n} = n^{1}\cdot n^{1/3} = n^{4/3}, \qquad\text{so the term is } \frac{1}{n^{4/3}}.$$

Here $p = \frac43 > 1$, so I **converges**.

**Series II.** Divide the powers, subtracting the exponents:

$$\frac{\sqrt[3]{n}}{n} = \frac{n^{1/3}}{n^{1}} = n^{1/3 - 1} = n^{-2/3} = \frac{1}{n^{2/3}}.$$

Here $p = \frac23 \le 1$, so II **diverges**. (A root in the numerator makes the terms larger, which is why this one fails.)

**Series III.** This is already $8$ times $\frac{1}{n^{5/2}}$, with $p = \frac52 > 1$. So III **converges**.

The answer is **I and III only**.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-3
? Which of these series converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt{n}}{n^2}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{4}{n}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{n}{\sqrt{n^3}}$

1. II only
2. I and II only
3. III only
4. I only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** Series I: $\dfrac{\sqrt n}{n^2} = n^{1/2 - 2} = n^{-3/2}$, a p-series with $p = \frac32 > 1$, so I converges.
**Step:** Series II is $4\sum \frac1n$, the harmonic series times a constant, with $p = 1$, so II diverges.
**Step:** Series III: $\dfrac{n}{\sqrt{n^3}} = \dfrac{n^1}{n^{3/2}} = n^{1 - 3/2} = n^{-1/2}$, so $p = \frac12 \le 1$ and III diverges. Only I converges.

---

:: role=check kp=p-series-test id=p-series-test-lesson-check-3b
? Which of these series converge?

I. $\displaystyle\sum_{n=1}^{\infty} \frac{7}{n^{1.2}}$

II. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt[3]{n^4}}$

III. $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{n^3}$

1. I only
2. III only
3. I and III only
4. II and III only
5. I and II only

**Correct:** 5

**Solution:**
**Step:** Series I is $7$ times a p-series with $p = 1.2 > 1$, so I converges (just barely: $1.2$ is only a little over the boundary).
**Step:** Series II: $\sqrt[3]{n^4} = n^{4/3}$, so $p = \frac43 > 1$ and II converges.
**Step:** Series III: $\dfrac{n^2}{n^3} = n^{2-3} = \dfrac1n$, the harmonic series with $p = 1$, so III diverges. The answer is I and II only.

---

## Why the boundary sits at $p = 1$
:: role=tutorial

Why should $p = 1$ be the dividing line? Picture the graph of $y = \dfrac{1}{x^p}$ for $x \ge 1$. The term $\dfrac{1}{n^p}$ is the height of the curve at $x = n$. A rectangle of width $1$ and that height has area exactly $\dfrac1{n^p}$, so adding up the terms means adding up the areas of such rectangles, and these rectangles hug the area under the curve.

![Curve y = 1/x with unit-width rectangles of heights 1/2, 1/3, 1/4, 1/5 under it over the intervals from 1 to 5](https://posh-nightingale-269.convex.site/dojo/figures/3676707d560a7235.svg)

So the series and the area $\displaystyle\int_1^{\infty} \dfrac{dx}{x^p}$ stand or fall together. Compute the area up to a far point $b$ and then let $b$ grow.

**Case $p = 1$.** The area is $\displaystyle\int_1^b \frac{dx}{x} = \ln b - \ln 1 = \ln b$, which grows without bound as $b \to \infty$. Diverges.

**Case $p \ne 1$.** The area is

$$\int_1^b x^{-p}\,dx = \left[\frac{x^{1-p}}{1-p}\right]_1^b = \frac{b^{\,1-p} - 1}{1-p}.$$

- If $p > 1$, the exponent $1-p$ is negative, so $b^{\,1-p} = \dfrac{1}{b^{\,p-1}}$ is one over a growing number and tends to $0$. The area tends to $\dfrac{0 - 1}{1 - p} = \dfrac{1}{p-1}$, a finite number. **Converges.**
- If $p < 1$, the exponent $1-p$ is positive, so $b^{\,1-p} \to \infty$ and the area grows without bound. **Diverges.**

That is exactly the p-series test: finite area when $p > 1$, infinite area when $p \le 1$.

---

# Lesson: recap
:: id=divergence-and-p-series-recap minutes=6

## The nth-term test
:: role=tutorial

If $\lim a_n \neq 0$ (or the limit does not exist), then $\sum a_n$ diverges. If $\lim a_n = 0$, the test says nothing: the harmonic series $\sum \frac1n$ diverges although $\frac1n \to 0$. Always show how the limit is taken: divide the top and the bottom by the highest power of $n$, cancel factorials first, and compare growth rates.

---

## nth-term test: a fresh example
:: role=example kp=nth-term-test

What does the nth-term test say about $\displaystyle\sum_{n=1}^{\infty} \frac{7n^2+2}{3n^2-n}$?

Divide the top and the bottom by $n^2$:

$$\frac{7n^2+2}{3n^2-n} = \frac{7 + \frac{2}{n^2}}{3 - \frac1n} \longrightarrow \frac{7 + 0}{3 - 0} = \frac73.$$

The limit $\frac73$ is not $0$, so the series diverges.

---

## p-series
:: role=tutorial

$\sum \frac{1}{n^p}$ converges exactly when $p > 1$ (and $p=1$ is the harmonic series, which diverges). Constants and the starting index do not matter. Rewrite roots and products as one power of $n$ before reading off $p$.

---

## p-series: a fresh example
:: role=example kp=p-series-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{2\sqrt{n}}{n^{3}}$ converge?

Combine the powers: $\dfrac{\sqrt n}{n^3} = n^{1/2 - 3} = n^{-5/2}$, so the series is $2\sum \dfrac{1}{n^{5/2}}$, a p-series with $p = \frac52 > 1$. It converges.
