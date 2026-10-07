## Welcome

In the first lesson you learned that an infinite series $\sum a_n$ **converges** when its sequence of partial sums $s_n = a_1 + \cdots + a_n$ has a finite limit, and that this limit is the series's sum. You found exact sums for arithmetic, finite geometric and telescoping series.

But a formula for $s_n$ is rare. Most of the time we need a quicker way to decide **converges or diverges?**, and we need tests for that.

This is the second lesson of a three-part series on **Series**. You will learn to:

- sum an **infinite geometric series**, which converges exactly when $|r| < 1$,
- use the **divergence test** ($n$th term test), and avoid its most famous trap,
- split series with the **sum and constant-multiple rules**, and see why both pieces must converge,
- decide convergence of **$p$-series** $\sum \frac{1}{n^p}$ at a glance.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Infinite Geometric Series

From Part 1, the first $N$ terms of a geometric series add up to

$$
S_N = a_1 \cdot \frac{1 - r^N}{1 - r}.
$$

To sum **forever**, take $N \to \infty$. Everything depends on $\lim_{N\to\infty} r^N$:

$$
S_\infty = \lim_{N\to\infty} a_1 \cdot \frac{1 - r^N}{1 - r} = \frac{a_1}{1 - r}\left(1 - \lim_{N\to\infty} r^N\right).
$$

- If $|r| < 1$, then $r^N \to 0$, so the series **converges** with sum $\dfrac{a_1}{1 - r}.$
- If $|r| \ge 1$, then $r^N$ doesn't go to $0$, so the series **diverges** (for $a_1 \ne 0$).

> **Geometric series.** $\displaystyle\sum_{n=1}^{\infty} c \cdot r^{n-1}$ converges to $\dfrac{a_1}{1 - r}$ if $|r| < 1$, and diverges if $|r| \ge 1.$

As before, $a_1$ is the **first term of the sum** and $r$ is the ratio between consecutive terms.

---

## Example 3a: Geometric, but Divergent

**Question:** Is $\dfrac18 - \dfrac14 + \dfrac12 - 1 + \cdots$ convergent or divergent? If convergent, find the sum.

**Solution:** First identify the type of series. Is it telescoping or geometric? Divide consecutive terms:

$$
r = \frac{-1/4}{1/8} = -2.
$$

Check the next pair: $\frac{1/2}{-1/4} = -2$. The ratio is constant, so the series is **geometric** with $r = -2.$

Since $|r| = |-2| = 2 > 1$, the series **diverges**. The terms keep doubling in size while flipping sign, so the partial sums swing further and further apart. There is no sum to find.

---

## Example 3b: Rewriting into Geometric Form

? Is $\displaystyle\sum_{n=1}^{\infty} \frac{e^n}{3^{n+1}}$ convergent or divergent? If convergent, find the sum.

**Step:** Rewrite the term so the $n$th power is visible. Split $3^{n+1} = 3^n \cdot 3^1$:

$$
a_n = \frac{e^n}{3^{n+1}} = \frac{e^n}{3^n \cdot 3} = \frac13 \left(\frac{e}{3}\right)^n.
$$

**Step:** This is geometric with ratio $r = \frac{e}{3} \approx \frac{2.718}{3} \approx 0.906.$ Since $|r| = \left|\frac{e}{3}\right| < 1$, it **converges**.

**Step:** The first term is at $n = 1$: $a_1 = \frac{e^1}{3^2} = \frac{e}{9}.$ Now apply the formula:

$$
S = \frac{a_1}{1 - r} = \frac{e/9}{1 - e/3} = \frac{e/9}{(3 - e)/3} = \frac{e}{9} \cdot \frac{3}{3 - e} = \frac{e}{9 - 3e}.
$$

**Answer:** The series converges, and $\displaystyle\sum_{n=1}^{\infty} \frac{e^n}{3^{n+1}} = \frac{e}{3(3 - e)} \approx 3.21.$

---

## Check: Infinite Geometric Series

? Find $\displaystyle\sum_{n=1}^{\infty} 5\left(\tfrac23\right)^{n-1}.$

1. $10$
2. $15$
3. $3$
4. $\tfrac53$
5. It diverges.

**Correct:** 2
**Explain:** $a_1 = 5$ and $r = \frac23$, with $|r| < 1$. So $S = \frac{5}{1 - 2/3} = \frac{5}{1/3} = 15.$ The value $10$ uses $a_1 = 5 \cdot \frac23$, but at $n = 1$ the exponent is $0$, so the first term really is $5.$ The value $\frac53$ multiplies by $1 - r$ instead of dividing.

---

## Check: Infinite Geometric Series

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{4^n}{5^{n+1}}.$

1. $4$
2. $1$
3. $\tfrac{16}{25}$
4. It diverges.
5. $\tfrac45$

**Correct:** 5
**Explain:** As in Example 3b, $\frac{4^n}{5^{n+1}} = \frac15\left(\frac45\right)^n$, so $r = \frac45$. The first term ($n = 1$) is $a_1 = \frac{4}{25}.$ Then $S = \frac{4/25}{1 - 4/5} = \frac{4/25}{1/5} = \frac45.$ The answer $4$ uses $a_1 = \frac45$ (forgetting the extra factor of $5$), and $1$ uses $a_1 = \frac15$ (the $n = 0$ term).

---

## Check: Infinite Geometric Series

? Find the sum of $2 - \dfrac23 + \dfrac29 - \dfrac{2}{27} + \cdots$

1. $3$
2. $\tfrac32$
3. $\tfrac23$
4. $1$
5. It diverges, because the signs alternate.

**Correct:** 2
**Explain:** The ratio is $r = \frac{-2/3}{2} = -\frac13$, and $|r| < 1$. So $S = \frac{2}{1 - (-1/3)} = \frac{2}{4/3} = \frac32.$ The answer $3$ drops the minus sign and uses $r = +\frac13.$ A negative ratio is fine; only $|r|$ decides convergence.

---

## Check: Infinite Geometric Series

? Which geometric series **diverges**?

1. $\displaystyle\sum_{n=1}^{\infty} 7\left(\tfrac{9}{10}\right)^{n}$
2. $\displaystyle\sum_{n=1}^{\infty} \left(-\tfrac12\right)^{n}$
3. $\displaystyle\sum_{n=1}^{\infty} \frac{2^n}{3^n}$
4. $\displaystyle\sum_{n=1}^{\infty} \frac{\pi^n}{3^{n}}$
5. $\displaystyle\sum_{n=1}^{\infty} \frac{100}{4^{n}}$

**Correct:** 4
**Explain:** $\frac{\pi^n}{3^n} = \left(\frac{\pi}{3}\right)^n$ with $r = \frac{\pi}{3} \approx 1.05$, and $|r| \ge 1$ means divergence. The others have $|r| = \frac{9}{10}, \frac12, \frac23, \frac14$, all less than $1.$ A big coefficient like $100$ doesn't matter; only the ratio does.

---

## We Need Tests: The Divergence Test

Here is a theorem that holds for **every** series.

> **Theorem.** If $\displaystyle\sum_{n=1}^{\infty} a_n$ is convergent, then $\lim_{n\to\infty} a_n = 0.$

**Why:** $a_n = s_n - s_{n-1}.$ If $s_n \to s$, then $s_{n-1} \to s$ too, so $a_n \to s - s = 0.$

Flipping it around (the contrapositive) gives a test:

> **Divergence test ($n$th term test).** If $\lim_{n\to\infty} a_n \ne 0$, or the limit **does not exist** (DNE), then $\sum a_n$ is **divergent**.

If the limit **is** $0$, the test tells us nothing. We dunno, and we need another test.

---

## The Big Trap: $\lim a_n = 0$ Is Not Enough

The theorem does **not** say "if $\lim a_n = 0$, then $\sum a_n$ converges". That converse is false.

**Counterexample: the harmonic series.**

$$
\sum_{n=1}^{\infty} \frac1n = 1 + \frac12 + \frac13 + \cdots
$$

Here $\lim \frac1n = 0$, but the series is **divergent**. The terms shrink, but too slowly; the partial sums creep past every number.

**An interesting note from Part 1.** For $a_n = \ln\frac{n}{n+1}$:

- as a **sequence**: $\lim \ln\frac{n}{n+1} = \ln\left(\lim \frac{n}{n+1}\right) = \ln 1 = 0$, so it **converges** to $0$;
- as a **series**: $s_n = -\ln(n+1) \to -\infty$, so it **diverges**.

Terms going to $0$ is **necessary** for convergence, but not **sufficient**.

---

## Worked Examples: The Divergence Test

For each series, compute $\lim a_n$:

**(a)** $a_n = \dfrac{n}{n + 1} = \dfrac{1}{1 + 1/n} \to \dfrac{1}{1 + 0} = 1 \ne 0$, so the series is **divergent**.

**(b)** $a_n = \dfrac1n \to 0$, so there is **no conclusion**. (We know from elsewhere that the harmonic series diverges.)

**(c)** $\displaystyle\sum \frac{2(n-1)!}{n!}$: simplify using $n! = n \cdot (n-1)!$, which gives $a_n = \dfrac{2(n-1)!}{n\,(n-1)!} = \dfrac2n \to 0$, so there is **no conclusion**.

**(d)** $\displaystyle\sum \frac{e^n}{3n + 1}$: the exponential beats the linear term, so $b_n \to \infty \ne 0$, and the series is **divergent**.

**(e)** $\displaystyle\sum \left(\tfrac32\right)^n$: $c_n = \left(\tfrac32\right)^n \to \infty$, so the series is **divergent**. This is also geometric with $|r| = \frac32 > 1$, so both methods agree.

The test can only ever say **divergent** or **no conclusion**. It never proves convergence.

---

## Check: The Divergence Test

? What does the divergence test say about $\displaystyle\sum_{n=1}^{\infty} \frac{2n^2}{n^2 + 5}$?

1. The series converges, because the terms are bounded.
2. No conclusion, because the limit is finite.
3. The series converges to $2.$
4. The series diverges, because $\lim a_n = 2 \ne 0.$
5. No conclusion, because $a_n > 0.$

**Correct:** 4
**Explain:** Dividing top and bottom by $n^2$ gives $a_n = \frac{2}{1 + 5/n^2} \to 2.$ A nonzero limit means divergence. Adding numbers close to $2$ forever gives $\infty.$ Option 3 confuses the limit of the *terms* with the sum of the *series*.

---

## Check: The Divergence Test

? What does the divergence test say about $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$?

1. The series converges, because $\frac{1}{\sqrt n} \to 0.$
2. The series diverges, because $\frac{1}{\sqrt n} \to 0$ slowly.
3. No conclusion, because $\lim a_n = 0.$
4. The series diverges, because $\sqrt n \to \infty.$
5. The series converges to $0.$

**Correct:** 3
**Explain:** $\lim \frac{1}{\sqrt n} = 0$, and a zero limit means the divergence test is silent. Option 1 is the big trap: the harmonic series has $a_n \to 0$ and still diverges. (Later in this lesson, $p$-series will settle this one.)

---

## Check: The Divergence Test

? What does the divergence test say about $\displaystyle\sum_{n=1}^{\infty} (-1)^n$?

1. The series diverges, because $\lim (-1)^n$ does not exist.
2. The series converges to $0$, because the terms cancel in pairs.
3. No conclusion, because the terms are bounded.
4. The series converges to $-1.$
5. No conclusion, because the terms alternate.

**Correct:** 1
**Explain:** The terms $-1, 1, -1, 1, \ldots$ never settle, so $\lim a_n$ does not exist. A limit that doesn't exist counts as "not $0$", so the series diverges. The partial sums $-1, 0, -1, 0, \ldots$ confirm it. Option 2 is the grouping trick on the next card.

---

## Sum and Constant-Multiple Rules

> **Theorem.** If $\sum a_n$ and $\sum b_n$ are **convergent**, then
>
> 1. $\sum (a_n \pm b_n) = \sum a_n \pm \sum b_n$
> 2. $\sum c \cdot a_n = c \cdot \sum a_n$, where $c$ is a constant.

These let us split a complicated series into simple pieces, such as geometric series, and add the answers.

**Why "both convergent" matters.** Consider $1 + (-1) + 1 + (-1) + 1 + (-1) + \cdots$

- The partial sums are $s_1 = 1,\ s_2 = 0,\ s_3 = 1,\ s_4 = 0, \ldots$, which are **not convergent**.
- Group the terms in pairs, and you get $[1 + (-1)] + [1 + (-1)] + \cdots = 0 + 0 + \cdots$, whose partial sums are all $0$. Does it converge?

Grouping changed the answer! With $a_n = 1$ and $b_n = -1$:

$$
\sum (a_n + b_n) = (1 + (-1)) + (1 + (-1)) + \cdots \to 0,
$$

$$
\sum a_n + \sum b_n = 1 - 1 + 1 - 1 + \cdots \text{ diverges.}
$$

Splitting is only legal when **both** pieces converge. Here neither does.

---

## Example 4: Splitting into Geometric Series

? Find $\displaystyle\sum_{n=1}^{\infty} \left(0.8^{n+1} - 0.3^n\right).$

**Step:** Consider $\displaystyle\sum_{n=1}^{\infty} 0.8^{n+1}.$ It is geometric with $r = 0.8$ and $|r| < 1$, so it converges. Its first term is $a_1 = 0.8^2 = 0.64$:

$$
S = \frac{0.64}{1 - 0.8} = \frac{0.64}{0.2} = 3.2.
$$

**Step:** Consider $\displaystyle\sum_{n=1}^{\infty} 0.3^n.$ It is geometric with $r = 0.3$ and $|r| < 1$, so it converges. Its first term is $a_1 = 0.3$:

$$
S = \frac{0.3}{1 - 0.3} = \frac{0.3}{0.7} = \frac37.
$$

**Step:** Both pieces converge, so the difference rule applies:

$$
\sum_{n=1}^{\infty} 0.8^{n+1} - \sum_{n=1}^{\infty} 0.3^n = 3.2 - \frac37 = \frac{16}{5} - \frac37 = \frac{112 - 15}{35}.
$$

**Answer:** The series is convergent, and $\displaystyle\sum_{n=1}^{\infty} \left(0.8^{n+1} - 0.3^n\right) = \frac{97}{35}.$

---

## Example 5: One Piece Diverges

**Question:** Does $\displaystyle\sum_{n=1}^{\infty} \left( \frac{3}{5^n} + \frac2n \right)$ converge?

**Consider** $\displaystyle\sum \frac{3}{5^n} = 3 \sum \left(\tfrac15\right)^n.$ It is geometric with $|r| = \frac15 < 1$, so it converges: $3 \cdot \dfrac{1/5}{1 - 1/5} = \dfrac34.$

**Consider** $\displaystyle\sum \frac2n = 2 \sum \frac1n$, a multiple of the harmonic series, so it **diverges**.

So $\displaystyle\sum \left( \frac{3}{5^n} + \frac2n \right)$ **diverges**.

**Why we can conclude this:** suppose the total converged. Then

$$
\sum \frac2n = \sum \left(\frac{3}{5^n} + \frac2n\right) - \sum \frac{3}{5^n}
$$

would be a difference of two convergent series, which converges. That contradicts what we just found.

> **convergent ± divergent = divergent.** But **divergent ± divergent** can go either way, as $1 + (-1) + \cdots$ showed.

---

## Check: Sum and Constant-Multiple Rules

? Find $\displaystyle\sum_{n=1}^{\infty} \left( \frac{6}{2^n} - \frac{1}{3^{n-1}} \right).$

1. $\tfrac92$
2. $\tfrac{11}{2}$
3. $3$
4. $\tfrac{15}{2}$
5. It diverges.

**Correct:** 1
**Explain:** First piece: $6\sum\left(\frac12\right)^n = 6 \cdot \frac{1/2}{1/2} = 6.$ Second piece: $\sum \left(\frac13\right)^{n-1}$ has $a_1 = 1$, so it equals $\frac{1}{2/3} = \frac32.$ Both converge, so the total is $6 - \frac32 = \frac92.$ The value $\frac{11}{2}$ treats the second piece as $\sum\left(\frac13\right)^n = \frac12$, which misreads the exponent $n - 1.$

---

## Check: Sum and Constant-Multiple Rules

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \left( \frac{1}{4^n} + \frac{5}{n} \right)$?

1. It converges to $\tfrac13.$
2. It converges, because both terms go to $0.$
3. No conclusion is possible.
4. It converges to $\tfrac13 + 5.$
5. It diverges.

**Correct:** 5
**Explain:** $\sum \frac{1}{4^n} = \frac13$ converges, but $\sum \frac5n = 5\sum\frac1n$ is a multiple of the harmonic series, so it diverges. A convergent series plus a divergent one always diverges. Option 2 is the divergence-test trap: terms going to $0$ prove nothing.

---

## Check: Sum and Constant-Multiple Rules

? Suppose $\sum a_n$ and $\sum b_n$ **both diverge**. What must be true of $\sum (a_n + b_n)$?

1. It must diverge.
2. It must converge to $0.$
3. Nothing; it may converge or diverge.
4. It must converge.
5. It diverges only if both $a_n$ and $b_n$ are positive.

**Correct:** 3
**Explain:** With $a_n = 1$ and $b_n = -1$, both series diverge, but $\sum (a_n + b_n) = \sum 0 = 0$ converges. With $a_n = b_n = 1$, the sum $\sum 2$ diverges. So nothing is forced. Only "convergent ± divergent" has a guaranteed answer: divergent.

---

## $p$-Series

A **$p$-series** is a series of the form

$$
\sum_{n=1}^{\infty} \frac{1}{n^p}, \qquad \text{where } p \text{ is a constant.}
$$

> - If $p > 1$, the series **converges**.
> - If $p \le 1$, the series **diverges**.

Examples:

- $\displaystyle\sum \frac1n$ is a $p$-series with $p = 1$. It **diverges** (the harmonic series).
- $\displaystyle\sum \frac{1}{n^2}$ is a $p$-series with $p = 2$. It **converges**.

Notice the difference from geometric series. In a $p$-series the **variable is in the base** ($n^p$). In a geometric series the **variable is in the exponent** ($r^n$).

The test only says *whether* the series converges. Unlike geometric series, there is no simple formula for the sum.

---

## Worked Examples: $p$-Series

**Pull out constants first.** $\displaystyle\sum_{n=1}^{\infty} \frac{2}{7n^5} = \frac27 \sum_{n=1}^{\infty} \frac{1}{n^5}.$ This has $p = 5 > 1$, so it is **convergent**. A constant multiple doesn't change convergence.

**Rewrite roots as powers.** $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n^5}} = \sum_{n=1}^{\infty} \frac{1}{n^{5/2}}$. Here $p = \frac52 > 1$, so it **converges**.

**Combine powers using exponent rules:**

| Series | Rewrite | $p$ | Verdict |
|---|---|---|---|
| $\sum \dfrac{1}{n^2\sqrt n}$ | $\dfrac{1}{n^{2}\, n^{1/2}} = \dfrac{1}{n^{5/2}}$ | $\frac52$ | converges |
| $\sum \dfrac{5}{n^2}$ | $5 \cdot \dfrac{1}{n^2}$ | $2$ | converges |
| $\sum \dfrac{\sqrt n}{\sqrt{n^3}}$ | $\dfrac{n^{1/2}}{n^{3/2}} = \dfrac1n$ | $1$ | diverges |

---

## Check: $p$-Series

? What is true of $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n\,\sqrt[3]{n}}$?

1. It's a $p$-series with $p = \frac13$, so it diverges.
2. It's a $p$-series with $p = \frac43$, so it converges.
3. It's a $p$-series with $p = 1$, so it diverges.
4. It's a $p$-series with $p = \frac43$, so it diverges.
5. It's a geometric series, so it converges.

**Correct:** 2
**Explain:** $n \cdot n^{1/3} = n^{1 + 1/3} = n^{4/3}$, and $p = \frac43 > 1$ means it converges. Option 1 reads only the cube root. Option 3 reads only the leading $n.$

---

## Check: $p$-Series

? What is true of $\displaystyle\sum_{n=1}^{\infty} \frac{\sqrt[3]{n}}{n}$?

1. $p = \frac13$, so it diverges.
2. $p = \frac43$, so it converges.
3. $p = \frac23$, so it converges.
4. $p = \frac23$, so it diverges.
5. The terms go to $0$, so it converges.

**Correct:** 4
**Explain:** $\frac{n^{1/3}}{n} = \frac{1}{n^{1 - 1/3}} = \frac{1}{n^{2/3}}$, so $p = \frac23 \le 1$ and the series diverges. Option 3 has the right $p$ but the wrong rule: convergence needs $p > 1$, not just $p > 0.$

---

## Check: $p$-Series

? Which series **converges**?

1. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{\sqrt{n}}$
2. $\displaystyle\sum_{n=1}^{\infty} \frac{10}{n}$
3. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{0.99}}$
4. $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{n^{3}}$
5. $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{1.01}}$

**Correct:** 5
**Explain:** Only option 5 has $p > 1$ (just barely: $p = 1.01$). The others have $p = \frac12$, $p = 1$ (a multiple of the harmonic series), $p = 0.99$, and $\frac{n^2}{n^3} = \frac1n$ with $p = 1.$ The cutoff is sharp: $p = 1$ diverges, and anything above it converges.

---

## Battle Royale: First Tests

Mixed practice across both lessons. Before computing, ask:

1. **Do the terms go to $0$?** If not, it diverges (divergence test).
2. **Geometric?** The variable is in the exponent: $|r| < 1$ converges to $\frac{a_1}{1 - r}$.
3. **$p$-series?** The variable is in the base: $p > 1$ converges.
4. **A sum of pieces?** Test each piece. convergent ± divergent = divergent.
5. **A difference of shifted terms?** Telescope.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \frac{n + 1}{2n}$?

1. It converges, because it is a $p$-series with $p = 1.$
2. It converges to $\tfrac12.$
3. It diverges, because $\lim a_n = \tfrac12 \ne 0.$
4. No conclusion, because the limit is not $\infty.$
5. It diverges, because it is a $p$-series with $p = 1.$

**Correct:** 3
**Explain:** $a_n = \frac{1 + 1/n}{2} \to \frac12 \ne 0$, so the divergence test says it diverges. Option 2 confuses the limit of the terms with the sum. It isn't a $p$-series at all; there is $n + 1$ on top.

---

## Check: Battle Royale

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{3^n}{2^{2n}}.$

1. $\tfrac34$
2. $4$
3. $\tfrac14$
4. $3$
5. It diverges, because $3^n$ grows.

**Correct:** 4
**Explain:** $2^{2n} = 4^n$, so the term is $\left(\frac34\right)^n$. This is geometric with $r = \frac34$ and $a_1 = \frac34$. So $S = \frac{3/4}{1/4} = 3.$ The value $4$ uses $a_1 = 1$ (the $n = 0$ term). Option 5 ignores that $4^n$ grows faster than $3^n.$

---

## Check: Battle Royale

? Find $\displaystyle\sum_{n=1}^{\infty} \left( \frac{2}{n} - \frac{2}{n + 1} \right).$

1. It diverges, because $\sum \frac2n$ diverges.
2. $0$
3. $1$
4. $4$
5. $2$

**Correct:** 5
**Explain:** Telescope: $s_n = 2 - \frac{2}{n+1} \to 2.$ Option 1 splits the series into $\sum\frac2n - \sum\frac{2}{n+1}$, but both pieces diverge, so the split rule doesn't apply. This is "divergent − divergent", which can converge.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \left( \frac{1}{n^2} + \frac{1}{\sqrt n} \right)$?

1. It converges, because $p = 2 > 1.$
2. It diverges, because $\sum \frac{1}{\sqrt n}$ diverges while $\sum \frac{1}{n^2}$ converges.
3. No conclusion, because the terms go to $0.$
4. It converges, because both terms go to $0.$
5. It converges to $\tfrac52.$

**Correct:** 2
**Explain:** $\sum \frac{1}{n^2}$ has $p = 2$ and converges. $\sum\frac{1}{\sqrt n}$ has $p = \frac12$ and diverges. Convergent + divergent = divergent. Option 1 checks only one piece.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \left(-\tfrac54\right)^{n}$?

1. It converges, because the signs alternate.
2. It converges to $-\tfrac59.$
3. No conclusion, because it alternates.
4. It diverges, because it is geometric with $|r| = \frac54 \ge 1.$
5. It converges to $-5.$

**Correct:** 4
**Explain:** $|r| = \frac54 > 1$, so the terms grow in size and the series diverges. (The divergence test agrees: the terms don't go to $0$.) The value $-\frac59$ is $\frac{a_1}{1 - r}$, plugged in blindly; that formula only holds when $|r| < 1.$

---

## Wrap-Up

In this lesson you learned to:

- sum an **infinite geometric series**: $\sum a_1 r^{n-1} = \frac{a_1}{1 - r}$ when $|r| < 1$. It diverges when $|r| \ge 1$. Rewrite terms like $\frac{e^n}{3^{n+1}}$ to expose $r$.
- use the **divergence test**: $\lim a_n \ne 0$ or DNE means divergent, and $\lim a_n = 0$ means no conclusion (harmonic series!),
- split with the **sum and constant-multiple rules**, but only when the pieces converge. convergent ± divergent = divergent.
- recognise **$p$-series** $\sum \frac{1}{n^p}$: it converges if and only if $p > 1$. Rewrite roots and products as a single power first.

**Next up:** Part 3 introduces tests that look at the terms themselves: the **ratio test**, the **root test**, and the **alternating series test**. It ends with a guide to choosing the right test.

---

## Check: Final

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{2^{n+1}}{5^n}.$

1. $\tfrac43$
2. $\tfrac23$
3. $\tfrac{10}{3}$
4. $\tfrac53$
5. It diverges.

**Correct:** 1
**Explain:** $\frac{2^{n+1}}{5^n} = 2\left(\frac25\right)^n$. This is geometric with $r = \frac25$, and $|r| < 1$, so it converges. The first term ($n = 1$) is $a_1 = \frac{4}{5}$. So $S = \frac{4/5}{3/5} = \frac43.$ The value $\frac23$ uses $a_1 = \frac25$ (forgetting the $2$), and $\frac{10}{3}$ uses $a_1 = 2$ (the $n = 0$ term).
