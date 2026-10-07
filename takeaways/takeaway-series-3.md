## Welcome

So far you have a small toolkit. From Part 1 you have partial sums and telescoping. From Part 2 you have geometric series ($|r| < 1$), $p$-series ($p > 1$), the sum rules, and the divergence test ($\lim a_n \ne 0$ means divergent). These work when a series *looks like* one of the standard shapes.

But what about $\sum \frac{n}{3^n}$, $\sum \frac{n!}{3^n}$ or $\sum \frac{(-1)^{n+1}}{n}$? None of them is geometric, $p$-series or telescoping. This lesson gives tests that work directly on the terms.

This is the third and final lesson of the series on **Series**. You will learn to:

- apply the **ratio test** $L = \lim \left|\frac{a_{n+1}}{a_n}\right|$, especially for factorials and exponentials,
- apply the **root test** $L = \lim \sqrt[n]{a_n}$ for terms raised to the $n$th power,
- recognise **alternating series** and apply the **alternating series test**,
- **choose** the right test for a given series.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## The Ratio Test

Let the number $L \ge 0$ be defined as

$$
L = \lim_{n\to\infty} \left| \frac{a_{n+1}}{a_n} \right|.
$$

> **Ratio test.**
> - If $L < 1$, the series $\sum a_n$ is **convergent**.
> - If $L > 1$ (including $L = \infty$), the series is **divergent**.
> - If $L = 1$, we dunno. The test gives **no conclusion**.

**Intuition.** $L$ measures how much each term is multiplied by to get the next, in the long run. For large $n$, $a_{n+1} \approx L \cdot a_n$, so the tail of the series behaves like a **geometric series with ratio $L$**. That converges when $L < 1$ and diverges when $L > 1$.

**Algebra you'll need:**

$$
\frac{3^{n+1}}{3^n} = 3, \qquad \frac{(n+1)!}{n!} = n + 1, \qquad \frac{a/b}{c/d} = \frac{a}{b}\cdot\frac{d}{c}.
$$

---

## Worked Example: Ratio Test Proves Convergence

**Question:** Use the ratio test to show that $\displaystyle\sum_{n=1}^{\infty} \frac{n}{3^n}$ is convergent.

**Solution:** Write $a_n$ and $a_{n+1}$ (replace every $n$ with $n + 1$):

$$
a_n = \frac{n}{3^n}, \qquad a_{n+1} = \frac{n + 1}{3^{n+1}} = \frac{n + 1}{3 \cdot 3^n}.
$$

All terms are positive, so the absolute value bars can be dropped. Divide by multiplying by the reciprocal:

$$
L = \lim_{n\to\infty} \left( \frac{n+1}{3 \cdot 3^n} \cdot \frac{3^n}{n} \right) = \lim_{n\to\infty} \frac{n + 1}{3n} = \frac13 \lim_{n\to\infty}\left(1 + \frac1n\right) = \frac13(1 + 0) = \frac13.
$$

Since $L = \frac13 < 1$, the series is **convergent**.

The $3^n$ cancelled completely. That is the ratio test's strength: exponentials and factorials collapse into simple factors.

---

## Check: The Ratio Test

? Apply the ratio test to $\displaystyle\sum_{n=1}^{\infty} \frac{2^n}{n!}.$

1. $L = 2$, so it diverges.
2. $L = 1$, so there is no conclusion.
3. $L = 0$, so it converges.
4. $L = \infty$, so it diverges.
5. $L = \frac12$, so it converges.

**Correct:** 3
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{2^{n+1}}{(n+1)!} \cdot \frac{n!}{2^n} = \frac{2}{n+1} \to 0.$ Since $L = 0 < 1$, the series converges. Option 1 keeps the $2$ from $\frac{2^{n+1}}{2^n}$ but forgets that $\frac{n!}{(n+1)!} = \frac{1}{n+1}$. Factorials beat exponentials.

---

## Check: The Ratio Test

? Apply the ratio test to $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{2^n}.$

1. $L = 2$, so it diverges.
2. $L = 1$, so there is no conclusion.
3. $L = 0$, so it converges.
4. $L = \frac14$, so it converges.
5. $L = \frac12$, so it converges.

**Correct:** 5
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{2^{n+1}} \cdot \frac{2^n}{n^2} = \frac12 \left(\frac{n+1}{n}\right)^2 \to \frac12 \cdot 1 = \frac12 < 1.$ The polynomial part's ratio goes to $1$, so only the exponential's ratio $\frac12$ matters. Option 1 flips the fraction.

---

## Example: Ratio Test Proves Divergence

? Use the ratio test to show that $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n\, n!}{3^n}$ is divergent.

**Step:** This is an **alternating series** (the sign flips). The absolute value in the ratio test takes care of the signs. Write out the terms:

$$
a_n = \frac{(-1)^n\, n!}{3^n}, \qquad a_{n+1} = \frac{(-1)^{n+1}(n+1)!}{3^{n+1}} = \frac{(-1)^{n+1}(n+1)!}{3 \cdot 3^n}.
$$

**Step:** Set up the ratio, multiplying by the reciprocal:

$$
L = \lim_{n\to\infty} \left| \frac{(-1)^{n+1}(n+1)!}{3 \cdot 3^n} \cdot \frac{3^n}{(-1)^n\, n!} \right|.
$$

**Step:** Cancel. $\frac{(-1)^{n+1}}{(-1)^n} = -1$, $\frac{(n+1)!}{n!} = n + 1$, and the $3^n$ cancels:

$$
L = \lim_{n\to\infty} \left| -\frac{n + 1}{3} \right| = \frac13 \lim_{n\to\infty} (n + 1).
$$

**Answer:** $L = \infty > 1$, so the series is **divergent**.

---

## Check: The Ratio Test

? Apply the ratio test to $\displaystyle\sum_{n=1}^{\infty} \frac{5^n}{n^3}.$

1. $L = \frac15$, so it converges.
2. $L = 5$, so it diverges.
3. $L = 1$, so there is no conclusion.
4. $L = 0$, so it converges.
5. $L = 125$, so it diverges.

**Correct:** 2
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{5^{n+1}}{(n+1)^3} \cdot \frac{n^3}{5^n} = 5\left(\frac{n}{n+1}\right)^3 \to 5 \cdot 1 = 5 > 1$, so it diverges. Option 1 inverts the ratio by computing $\frac{a_n}{a_{n+1}}.$ Always put $a_{n+1}$ on top.

---

## When the Ratio Test Fails: $L = 1$

**Example:** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2n + 1}$, with $a_n = \dfrac{1}{2n + 1}$ and $a_{n+1} = \dfrac{1}{2(n+1) + 1} = \dfrac{1}{2n + 3}.$

$$
L = \lim_{n\to\infty} \left| \frac{1}{2n + 3} \cdot \frac{2n + 1}{1} \right| = \lim_{n\to\infty} \frac{2n + 1}{2n + 3} = \lim_{n\to\infty} \frac{2 + 1/n}{2 + 3/n} = \frac22 = 1.
$$

**No conclusion.** (The series is actually divergent. It behaves like $\frac12 \sum \frac1n$, a multiple of the harmonic series.)

**Lesson:** when $a_n$ is a ratio of **polynomials or powers of $n$** (no exponentials, no factorials), the ratio test **always** gives $L = 1$. Every $p$-series gives $L = 1$ too, whether it converges or diverges. For those, use a different tool. The ratio test is built for $r^n$ and $n!$.

---

## Check: The Ratio Test

? Apply the ratio test to $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2}.$ What happens?

1. $L = 0$, so it converges.
2. $L = 2$, so it diverges.
3. $L = \frac12$, so it converges.
4. $L = 1$, so the ratio test gives no conclusion, although the series converges as a $p$-series.
5. $L = 1$, so the series diverges.

**Correct:** 4
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{n^2}{(n+1)^2} \to 1$, so the ratio test is silent. The series still converges, because it is a $p$-series with $p = 2 > 1.$ Option 5 is the classic error: $L = 1$ means "dunno", not "diverges".

---

## The Root Test

For $\displaystyle\sum_{n=1}^{\infty} a_n$ such that $a_n \ge 0$ for all $n \ge 1$, let

$$
L = \lim_{n\to\infty} \sqrt[n]{a_n} = \lim_{n\to\infty} (a_n)^{1/n}.
$$

> **Root test.**
> - $L < 1$: the series **converges**.
> - $L > 1$ or $L = \infty$: the series **diverges**.
> - $L = 1$: dunno.

The conclusions are the same as the ratio test's. Use the root test when **the whole term is raised to the $n$th power**, since $\left(b^n\right)^{1/n} = b$ peels the power off.

**Limit facts you'll need:**

$$
\lim_{n\to\infty} \sqrt[n]{a} = 1 \text{ for all } a > 0, \qquad \lim_{n\to\infty} \sqrt[n]{n} = 1, \qquad \lim_{n\to\infty} \sqrt[n]{\tfrac{1}{n!}} = 0.
$$

**Example.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{2^n}$, with $a_n = \frac{1}{2^n}$:

$$
L = \lim_{n\to\infty} \sqrt[n]{\frac{1}{2^n}} = \lim_{n\to\infty} \frac{\sqrt[n]{1}}{\sqrt[n]{2^n}} = \lim_{n\to\infty} \frac12 = \frac12 < 1,
$$

so it **converges**.

---

## Example: Root Test with an Extra Factor

? Does $\displaystyle\sum_{n=1}^{\infty} \frac{(7n)^n \cdot n}{(8n + 1)^n}$ converge?

**Step:** Almost everything is an $n$th power, so use the root test. Raise the term to the power $\frac1n$:

$$
L = \lim_{n\to\infty} \left[ \frac{(7n)^n \cdot n}{(8n + 1)^n} \right]^{1/n}.
$$

**Step:** The $n$th powers peel off, and the lone $n$ becomes $\sqrt[n]{n}$:

$$
L = \lim_{n\to\infty} \frac{7n \cdot \sqrt[n]{n}}{8n + 1}.
$$

**Step:** Divide top and bottom by $n$:

$$
L = \lim_{n\to\infty} \frac{7 \cdot \sqrt[n]{n}}{8 + 1/n} = \frac{7 \cdot 1}{8 + 0}, \qquad \text{using } \sqrt[n]{n} \to 1.
$$

**Answer:** $L = \dfrac78 < 1$, so the series **converges**.

---

## Check: The Root Test

? Apply the root test to $\displaystyle\sum_{n=1}^{\infty} \left( \frac{2n + 3}{5n - 1} \right)^{n}.$

1. $L = \frac25$, so it converges.
2. $L = \frac52$, so it diverges.
3. $L = 1$, so there is no conclusion.
4. $L = -3$, so it converges.
5. $L = 0$, so it converges.

**Correct:** 1
**Explain:** The $n$th root removes the outer power: $L = \lim \frac{2n + 3}{5n - 1} = \lim \frac{2 + 3/n}{5 - 1/n} = \frac25 < 1.$ Option 4 plugs in $n = 0$ instead of taking the limit. Option 2 flips the fraction.

---

## Check: The Root Test

? Apply the root test to $\displaystyle\sum_{n=1}^{\infty} \frac{3^n}{n^5}.$

1. $L = \frac13$, so it converges.
2. $L = 1$, so there is no conclusion.
3. $L = 0$, so it converges.
4. $L = 3$, so it diverges.
5. $L = \frac35$, so it converges.

**Correct:** 4
**Explain:** $\sqrt[n]{\frac{3^n}{n^5}} = \frac{3}{\left(\sqrt[n]{n}\right)^5} \to \frac{3}{1^5} = 3 > 1$, so it diverges. The key fact is $\sqrt[n]{n} \to 1$: polynomial factors don't affect $L$ in the root test. Option 5 divides by the exponent $5$ instead of taking the $n$th root.

---

## Alternating Series

An **alternating series** has terms that alternate in sign. With $a_n > 0$, it takes one of two forms:

$$
\sum_{n=1}^{\infty} (-1)^n a_n = -a_1 + a_2 - a_3 + a_4 - \cdots
$$

$$
\sum_{n=1}^{\infty} (-1)^{n+1} a_n = a_1 - a_2 + a_3 - a_4 + \cdots
$$

The only difference is whether the first term is negative or positive. The $(-1)^n$ or $(-1)^{n+1}$ factor carries the sign, and $a_n$ is the positive size of the term.

**The alternating harmonic series:**

$$
\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} = \frac{(-1)^2}{1} + \frac{(-1)^3}{2} + \frac{(-1)^4}{3} + \frac{(-1)^5}{4} + \cdots = 1 - \frac12 + \frac13 - \frac14 + \cdots
$$

The harmonic series $\sum \frac1n$ diverges, but this alternating version is **convergent**. The plus and minus terms keep pulling the partial sums back toward a limit.

---

## The Alternating Series Test

> **Alternating series test.** Suppose
> 1. $a_n$ is **positive and decreasing** for all $n$, and
> 2. $a_n \to 0$ as $n \to \infty.$
>
> Then $\displaystyle\sum_{n=1}^{\infty} (-1)^n a_n$ and $\displaystyle\sum_{n=1}^{\infty} (-1)^{n+1} a_n$ are **both convergent**.

For the alternating harmonic series, $a_n = \frac1n$ is positive, decreasing, and $\to 0$, so the series converges.

**Note: failing doesn't mean divergent.** If the "decreasing" condition fails, the test just gives no conclusion. **But** if $a_n \to 0$ fails, we can conclude by the **divergence test** that the series is divergent: the terms $\pm a_n$ don't go to $0.$

---

## Worked Example: Checking "Decreasing" with a Derivative

**Question:** Is $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}\, n}{n^2 + 1}$ convergent?

**Condition ① Decreasing.** Take $a_n = \dfrac{n}{n^2 + 1}$ and the matching function $f(x) = \dfrac{x}{x^2 + 1}.$ By the quotient rule,

$$
f'(x) = \frac{(1)(x^2 + 1) - x(2x)}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}.
$$

The denominator is positive, and $1 - x^2$ is **negative** for $x > 1$. So $f$ is decreasing, and $a_n$ is **decreasing**. (Check: $a_1 = \frac12 > a_2 = \frac25 > a_3 = \frac{3}{10}.$)

**Condition ② Limit.**

$$
\lim_{n\to\infty} \frac{n}{n^2 + 1} = \lim_{n\to\infty} \frac{1/n}{1 + 1/n^2} = \frac{0}{1 + 0} = 0.
$$

Both conditions hold, and $a_n > 0$, so the series is **convergent**.

---

## Check: The Alternating Series Test

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{\sqrt n}$?

1. It diverges, because $\sum \frac{1}{\sqrt n}$ is a $p$-series with $p = \frac12.$
2. No conclusion, because the terms alternate.
3. It diverges, because the terms alternate.
4. It converges to $0.$
5. It converges, because $\frac{1}{\sqrt n}$ is positive, decreasing, and $\to 0.$

**Correct:** 5
**Explain:** Both conditions of the alternating series test hold, so the series converges. Option 1 tests the *non-alternating* series $\sum \frac{1}{\sqrt n}$, which does diverge. The alternating signs are exactly what rescue it, as with the alternating harmonic series.

---

## Check: The Alternating Series Test

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n\, n}{n + 1}$?

1. It converges by the alternating series test.
2. It diverges by the divergence test, because $\frac{n}{n+1} \to 1$, so the terms don't go to $0.$
3. No conclusion is possible, because the alternating series test fails.
4. It converges to $1.$
5. It converges, because the terms are bounded.

**Correct:** 2
**Explain:** Here $a_n = \frac{n}{n+1} \to 1$, so the terms $(-1)^n \frac{n}{n+1}$ swing between about $-1$ and $1$ and don't go to $0.$ The divergence test says it diverges. Option 3 stops too early: when the *limit* condition fails, we *can* conclude divergence.

---

## Example: For Which $p$ Does It Converge?

? For which values of $p$ does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{p+4}}$ converge?

**Step:** It has the form $\displaystyle\sum (-1)^{n+1} a_n$ with $a_n = \dfrac{1}{n^{p+4}}.$ Check the two conditions of the alternating series test.

**Step:** **Limit.** $a_n = \dfrac{1}{n^{p+4}} \to 0$ as $n \to \infty$ if $p + 4 > 0$, that is, if $p > -4.$

**Step:** **Positive and decreasing.** For $p > -4$ the exponent $p + 4$ is positive, so $n^{p+4}$ grows and $a_n$ is positive and decreasing for $n \ge 1.$ The test applies, so the series converges.

**Step:** **What if $p \le -4$?** At $p = -4$, $a_n = \frac{1}{n^0} = 1$, so the terms are $\pm 1$. For $p < -4$, $a_n \to \infty$. Either way the terms don't go to $0$, so the series diverges by the divergence test.

**Answer:** The series converges exactly when $p > -4.$

---

## Check: The Alternating Series Test

? For which values of $p$ does $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{p-2}}$ converge?

1. $p > 3$
2. $p \ge 2$
3. $p > 2$
4. $p > -2$
5. All real $p$

**Correct:** 3
**Explain:** We need $a_n = \frac{1}{n^{p-2}} \to 0$, which happens when $p - 2 > 0$, so $p > 2.$ Then $a_n$ is also positive and decreasing. At $p = 2$ the terms are $\pm 1$, which diverges. Option 1 uses the $p$-series rule ($p - 2 > 1$), but alternating signs only need the exponent to be positive.

---

## Choosing a Test

Run through this checklist in order:

| Step | Look for | Use |
|---|---|---|
| 1 | Do the terms go to $0$? | If not, **divergence test**: divergent |
| 2 | $c \cdot r^n$ shape | **geometric**: $\lvert r\rvert < 1$ converges to $\frac{a_1}{1-r}$ |
| 3 | $\frac{1}{n^p}$ after simplifying | **$p$-series**: $p > 1$ converges |
| 4 | difference of shifted terms or partial fractions | **telescoping** |
| 5 | factorials $n!$ or exponentials mixed with powers of $n$ | **ratio test** |
| 6 | the whole term raised to the $n$th power | **root test** |
| 7 | $(-1)^n$ factor | **alternating series test** |
| 8 | a sum of different types | split and test each piece |

Remember the two ways to be fooled:

- $\lim a_n = 0$ alone proves **nothing**.
- Ratio or root test with $L = 1$ proves **nothing**.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{n!}{10^n}$?

1. It converges by the ratio test, $L = \frac{1}{10}.$
2. It converges, because it is geometric with $r = \frac{1}{10}.$
3. It diverges by the ratio test, $L = \infty.$
4. No conclusion, because $L = 1.$
5. It converges by the root test, $L = 0.$

**Correct:** 3
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{10^{n+1}} \cdot \frac{10^n}{n!} = \frac{n+1}{10} \to \infty$, so it diverges. Eventually $n!$ outgrows any $10^n$. Option 2 ignores the $n!$; it isn't geometric.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \left( \frac{n}{2n + 1} \right)^{n}$?

1. It diverges by the divergence test, because $\frac{n}{2n+1} \to \frac12.$
2. It converges by the root test, $L = \frac12.$
3. It diverges by the root test, $L = 2.$
4. No conclusion, because $L = 1.$
5. It converges, because it is a $p$-series.

**Correct:** 2
**Explain:** The whole term is an $n$th power, so use the root test: $L = \lim \frac{n}{2n+1} = \frac12 < 1$, and it converges. Option 1 tests the *inside* $\frac{n}{2n+1}$, but the actual terms are $\left(\frac{n}{2n+1}\right)^n \to 0$ (roughly $\left(\frac12\right)^n$).

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{\ln(n + 1)}$?

1. It diverges, because $\ln(n+1) \to \infty.$
2. It converges by the ratio test.
3. No conclusion, because $\frac{1}{\ln(n+1)}$ shrinks very slowly.
4. It converges by the alternating series test.
5. It diverges by the divergence test.

**Correct:** 4
**Explain:** $a_n = \frac{1}{\ln(n+1)}$ is positive. It is decreasing, because $\ln(n+1)$ increases. And it goes to $0$, because $\ln(n+1) \to \infty$. All conditions hold, so the series converges. Speed doesn't matter for the alternating series test. Option 1 is backwards: a denominator going to $\infty$ is exactly what makes $a_n \to 0.$

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{7}{n^3}$?

1. The ratio test gives $L = 1$, so it diverges.
2. It converges by the ratio test, $L = 0.$
3. No conclusion is possible.
4. It diverges by the divergence test.
5. It converges, because it is a $p$-series with $p = 3 > 1.$

**Correct:** 5
**Explain:** $\frac{7}{n^3} = 7 \cdot \frac{1}{n^3}$, a multiple of a $p$-series with $p = 3$, so it converges. The ratio test *would* give $L = 1$ here, which means "no conclusion", not "diverges". That's why spotting the $p$-series first (step 3 of the checklist) saves time.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \left( 1 + \frac1n \right)^{n}$?

1. It converges by the root test, because $1 + \frac1n \to 1.$
2. It diverges by the divergence test, because $\left(1 + \frac1n\right)^n \to e \ne 0.$
3. It converges, because it is geometric with $r = 1 + \frac1n.$
4. No conclusion is possible, because the root test gives $L = 1.$
5. It converges to $e.$

**Correct:** 2
**Explain:** The root test gives $L = \lim\left(1 + \frac1n\right) = 1$, which is no conclusion, so don't stop there. Go back to step 1 of the checklist: the terms approach $e \approx 2.718$, not $0$, so the series diverges. Option 1 confuses $L = 1$ with $L < 1.$

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{n}{e^n}$?

1. It converges by the ratio test, $L = \frac1e.$
2. It diverges by the ratio test, $L = e.$
3. No conclusion, because $L = 1.$
4. It diverges, because $n \to \infty.$
5. It converges to $\frac{1}{e - 1}.$

**Correct:** 1
**Explain:** $\frac{a_{n+1}}{a_n} = \frac{n+1}{e^{n+1}} \cdot \frac{e^n}{n} = \frac1e \cdot \frac{n+1}{n} \to \frac1e \approx 0.37 < 1$, so it converges. This is the same shape as the $\frac{n}{3^n}$ example. Option 5 is the sum of the geometric series $\sum \left(\frac1e\right)^n$, which ignores the factor $n$; the ratio test gives convergence, not a sum.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^n\, 2^n}{n^2}$?

1. It converges by the alternating series test.
2. It converges, because it is a $p$-series with $p = 2.$
3. It diverges by the ratio test, $L = 2.$
4. It converges by the ratio test, $L = \frac12.$
5. No conclusion, because $L = 1.$

**Correct:** 3
**Explain:** $\left|\frac{a_{n+1}}{a_n}\right| = \frac{2^{n+1}}{(n+1)^2} \cdot \frac{n^2}{2^n} = 2\left(\frac{n}{n+1}\right)^2 \to 2 > 1$, so it diverges. Option 1 fails because $a_n = \frac{2^n}{n^2}$ is *increasing* and goes to $\infty$, not $0.$ Alternating signs can't save terms that grow.

---

## Check: Battle Royale

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{3}{4^n}.$

1. $4$
2. $\tfrac34$
3. $3$
4. $1$
5. It diverges.

**Correct:** 4
**Explain:** This is geometric with $a_1 = \frac34$ and $r = \frac14$: $S = \frac{3/4}{1 - 1/4} = \frac{3/4}{3/4} = 1.$ The ratio or root test would only say "converges". When a geometric series appears, its formula also gives the sum. The value $4$ uses $a_1 = 3$ (the $n = 0$ term).

---

## Wrap-Up

In this lesson you learned to:

- apply the **ratio test** $L = \lim\left|\frac{a_{n+1}}{a_n}\right|$: $L < 1$ converges, $L > 1$ diverges, $L = 1$ dunno. Use it for factorials and exponentials. It always gives $L = 1$ on ratios of polynomials and on $p$-series.
- apply the **root test** $L = \lim \sqrt[n]{a_n}$ when the term is an $n$th power, using $\sqrt[n]{a} \to 1$ and $\sqrt[n]{n} \to 1$,
- apply the **alternating series test**: positive, decreasing, $a_n \to 0$ means convergent. If $a_n \not\to 0$, it diverges by the divergence test.
- **choose** a test: divergence test first, then the standard shapes (geometric, $p$-series, telescoping), then ratio, root and alternating.

That completes the series. You can now find sums of arithmetic, geometric and telescoping series, and decide convergence for every type covered in §11.2.

---

## Check: Final

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}\, 4^n}{n!}$?

1. It diverges by the ratio test, $L = 4.$
2. It converges by the ratio test, $L = 0.$
3. No conclusion, because $L = 1.$
4. It diverges by the divergence test.
5. It converges, because it is geometric with $r = -4.$

**Correct:** 2
**Explain:** $\left|\frac{a_{n+1}}{a_n}\right| = \frac{4^{n+1}}{(n+1)!} \cdot \frac{n!}{4^n} = \frac{4}{n+1} \to 0 < 1$, so it converges. (The alternating series test also works once $n \ge 4$, but the ratio test is quicker.) Option 1 keeps the $4$ and forgets the $\frac{1}{n+1}$ from the factorials. Option 5 can't be right: the $n!$ means it isn't geometric, and $|r| = 4$ would diverge anyway.
