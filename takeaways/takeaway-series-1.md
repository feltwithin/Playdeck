## Welcome

What happens when you add up the terms of a sequence, possibly forever? Sometimes the total settles on a finite number: $\frac12 + \frac14 + \frac18 + \cdots$ never gets past $1$. Sometimes it grows without bound. A **series** is exactly this kind of sum, and this series of lessons is about telling the two cases apart.

This is the first lesson of a three-part series on **Series (§11.2)**. Basics first. You will learn to:

- read and expand **sigma notation**,
- add up an **arithmetic series** with $S_N = \frac N2 (a_1 + a_N)$,
- add up a **finite geometric series** with $S_N = a_1 \frac{1 - r^N}{1 - r}$,
- build the **sequence of partial sums** and use it to define when an infinite series **converges**,
- find the exact sum of a **telescoping series**.

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears.

---

## Sigma Notation

The symbol $\sum$ (capital sigma) means "add up". The expression

$$
\sum_{n=1}^{5} (2n) = 2 + 4 + 6 + 8 + 10 = 30
$$

means: plug $n = 1, 2, 3, 4, 5$ into $2n$ and add the results.

- The variable under $\sum$ ($n$ here) is the **index**. Its name doesn't matter: $\sum_{i=1}^{5} 2i$ is the same sum.
- The numbers below and above give the **first** and **last** index.
- The number of terms is $\text{last} - \text{first} + 1$, so $\sum_{n=1}^{5}$ has $5$ terms and $\sum_{n=3}^{10}$ has $8$.

When the top is $\infty$, as in $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \cdots$, the sum never stops. We will get to what that means later in this lesson.

---

## Check: Sigma Notation

? What is $\displaystyle\sum_{n=1}^{4} (n^2 + 1)$?

1. $17$
2. $30$
3. $34$
4. $54$
5. $31$

**Correct:** 3
**Explain:** The terms are $1^2+1 = 2,$ $2^2+1 = 5,$ $3^2+1 = 10,$ and $4^2+1 = 17.$ Their sum is $2 + 5 + 10 + 17 = 34.$ The value $17$ is only the last term, and $31$ comes from adding the $+1$ just once ($1 + 4 + 9 + 16 + 1$) instead of once per term.

---

## Check: Sigma Notation

? How many terms does $\displaystyle\sum_{n=4}^{15} \frac{1}{n}$ have?

1. $11$
2. $15$
3. $19$
4. $12$
5. $16$

**Correct:** 4
**Explain:** The number of terms is $\text{last} - \text{first} + 1 = 15 - 4 + 1 = 12.$ The answer $11$ forgets the $+1$: the list $4, 5, \ldots, 15$ includes both endpoints.

---

## Sum of an Arithmetic Series

An **arithmetic sequence** adds the same **common difference** $d$ each step: $a_n = a_1 + (n-1)d.$ Adding its first $N$ terms gives an **arithmetic series**, and

$$
S_N = \frac{N}{2}\,(a_1 + a_N) \qquad \left(\frac{\text{number of terms}}{2} \times (\text{first} + \text{last})\right).
$$

**Why it works.** Write the sum forwards and backwards, then add the two lines column by column:

$$
\begin{aligned}
S &= a_1 + a_2 + \cdots + a_{N-1} + a_N \\
S &= a_N + a_{N-1} + \cdots + a_2 + a_1 \\
2S &= (a_1 + a_N) + (a_2 + a_{N-1}) + \cdots + (a_N + a_1)
\end{aligned}
$$

Every column adds to the same value $a_1 + a_N$ (one step up from the start plus one step down from the end), and there are $N$ columns. So $2S = N(a_1 + a_N)$, which gives $S = \frac N2 (a_1 + a_N).$

---

## Worked Example: Even Numbers to 20

**Question:** Find $S_{10} = \displaystyle\sum_{n=1}^{10} (2n) = 2 + 4 + 6 + \cdots + 16 + 18 + 20.$

**Solution:** There are $N = 10$ terms, the first is $a_1 = 2$, and the last is $a_{10} = 20.$

$$
S_{10} = \frac{10}{2}\,(2 + 20) = 5 \cdot 22 = 110.
$$

Sanity check with the pairing idea: $2 + 20,\ 4 + 18,\ 6 + 16,\ 8 + 14,\ 10 + 12$ are $5$ pairs that each add up to $22.$

The same method works for any sigma sum with a linear formula. For $\displaystyle\sum_{n=1}^{25} (2n + 1)$: $N = 25,$ $a_1 = 3,$ $a_{25} = 51,$ so

$$
S_{25} = \frac{25}{2}\,(3 + 51) = \frac{25 \cdot 54}{2} = 675.
$$

---

## Check: Arithmetic Series

? What is $\displaystyle\sum_{n=1}^{20} (3n - 2)$?

1. $570$
2. $590$
3. $1180$
4. $600$
5. $651$

**Correct:** 2
**Explain:** Here $N = 20,$ $a_1 = 3(1) - 2 = 1,$ and $a_{20} = 3(20) - 2 = 58.$ So $S_{20} = \frac{20}{2}(1 + 58) = 10 \cdot 59 = 590.$ The value $1180$ forgets to divide by $2$, which is the sum of *both* rows in the derivation.

---

## Worked Example: When You Must Find N

? Find the sum $1 + 6 + 11 + 16 + 21 + \cdots + 101.$

**Step:** The formula $S_N = \frac N2 (a_1 + a_N)$ needs $N$, but nobody told us how many terms there are. First find the pattern. The common difference is $d = a_2 - a_1 = 6 - 1 = 5.$

**Step:** Write the general term:

$$
a_n = a_1 + (n - 1)d = 1 + (n - 1)\cdot 5 = 5n - 4.
$$

**Step:** The last term is $101$, so solve $a_N = 101$:

$$
5N - 4 = 101 \quad\Longrightarrow\quad 5N = 105 \quad\Longrightarrow\quad N = 21.
$$

**Step:** Now apply the formula:

$$
S_{21} = \frac{21}{2}\,(1 + 101) = \frac{21 \cdot 102}{2} = 21 \cdot 51.
$$

**Answer:** $1 + 6 + 11 + \cdots + 101 = 1071.$

---

## Check: Arithmetic Series

? How many terms are in $5 + 8 + 11 + \cdots + 62$?

1. $19$
2. $21$
3. $20$
4. $57$
5. $18$

**Correct:** 3
**Explain:** With $d = 3,$ the general term is $a_n = 5 + 3(n-1) = 3n + 2.$ Solving $3N + 2 = 62$ gives $N = 20.$ The answer $19$ is $\frac{62 - 5}{3}$, which counts the *gaps* between terms and forgets to add $1$ for the first term.

---

## Check: Arithmetic Series

? Find $3 + 7 + 11 + 15 + \cdots + 43.$

1. $230$
2. $276$
3. $506$
4. $264$
5. $253$

**Correct:** 5
**Explain:** $d = 4,$ so $a_n = 4n - 1.$ Then $4N - 1 = 43$ gives $N = 11,$ and $S_{11} = \frac{11}{2}(3 + 43) = 11 \cdot 23 = 253.$ The answers $230$ and $276$ use $N = 10$ or $N = 12$ (off by one), and $506$ forgets the $\frac12.$

---

## Sum of a Finite Geometric Series

A **geometric sequence** multiplies by the same **common ratio** $r$ each step: $a_n = a_1 r^{n-1}.$ For $r \ne 1$, the sum of its first $N$ terms is

$$
S_N = a_1 \cdot \frac{1 - r^N}{1 - r}.
$$

**Why it works.** Write $S_N$, multiply it by $r$, and subtract:

$$
\begin{aligned}
S_N &= a_1 + a_1 r + a_1 r^2 + \cdots + a_1 r^{N-1} \\
r S_N &= \phantom{a_1 + {}} a_1 r + a_1 r^2 + \cdots + a_1 r^{N-1} + a_1 r^N \\
S_N - r S_N &= a_1 - a_1 r^N
\end{aligned}
$$

Everything in the middle cancels. Factor both sides: $S_N(1 - r) = a_1(1 - r^N)$, then divide by $1 - r.$

**Reading the inputs:** $a_1$ is the **first term actually in the sum**, $r$ is the ratio between consecutive terms, and $N$ is the **number of terms**.

---

## Worked Example: Geometric Sum

**Question:** Find $S_5 = \displaystyle\sum_{n=1}^{5} 3\,(4)^{n-1}.$

**Solution:** At $n = 1$ the term is $3 \cdot 4^0 = 3$, so $a_1 = 3,$ $r = 4,$ $N = 5$:

$$
S_5 = 3 \cdot \frac{1 - 4^5}{1 - 4} = 3 \cdot \frac{1 - 1024}{-3} = 1023.
$$

**Check by the subtraction trick directly:**

$$
\begin{aligned}
S_5 &= 3 + 12 + 48 + 192 + 768 \\
4S_5 &= \phantom{3 + {}} 12 + 48 + 192 + 768 + 3072 \\
S_5 - 4S_5 &= 3 - 3072 \quad\Longrightarrow\quad -3S_5 = -3069 \quad\Longrightarrow\quad S_5 = 1023.
\end{aligned}
$$

Another one: $\displaystyle\sum_{n=1}^{8} 3\,(2)^{n-1} = 3 \cdot \frac{1 - 2^8}{1 - 2} = 3 \cdot 255 = 765.$

---

## Check: Finite Geometric Series

? What is $\displaystyle\sum_{n=1}^{6} 2 \cdot 3^{n-1}$?

1. $728$
2. $1458$
3. $364$
4. $2186$
5. $242$

**Correct:** 1
**Explain:** $a_1 = 2 \cdot 3^0 = 2,$ $r = 3,$ $N = 6$: $S_6 = 2 \cdot \frac{1 - 3^6}{1 - 3} = 2 \cdot \frac{-728}{-2} = 728.$ The value $2186$ uses $N = 7$ and $242$ uses $N = 5$ (off by one), while $364$ drops the leading factor $2.$

---

## Watch the Exponent: Finding $a_1$

The formula needs the **first term of the sum**, which isn't always the number out front.

**Example.** $\displaystyle\sum_{n=1}^{5} 3 \cdot (4)^{n}.$ The exponent is $n$, not $n - 1$. So at $n = 1$:

$$
a_1 = 3 \cdot 4^1 = 12, \qquad r = 4, \qquad N = 5,
$$

$$
S_5 = 12 \cdot \frac{1 - 4^5}{1 - 4} = 12 \cdot \frac{-1023}{-3} = 12 \cdot 341 = 4092.
$$

Using $a_1 = 3$ would give $1023$, the answer to the *previous* example, which is off by a factor of $4.$

**Example with a fraction.** $\displaystyle\sum_{n=1}^{5} \frac{8}{2^{n-1}}.$ Rewrite it as $\displaystyle\sum_{n=1}^{5} 8\left(\tfrac12\right)^{n-1}$, so $a_1 = 8,$ $r = \frac12,$ $N = 5$:

$$
S_5 = 8 \cdot \frac{1 - (1/2)^5}{1 - 1/2} = 8 \cdot \frac{31/32}{1/2} = 16 \cdot \frac{31}{32} = \frac{31}{2}.
$$

Check: $8 + 4 + 2 + 1 + \frac12 = 15.5 = \frac{31}{2}.$

---

## Check: Finite Geometric Series

? What is $\displaystyle\sum_{n=1}^{4} 5 \cdot 2^{n}$?

1. $75$
2. $155$
3. $310$
4. $150$
5. $300$

**Correct:** 4
**Explain:** The exponent is $n$, so $a_1 = 5 \cdot 2^1 = 10,$ with $r = 2,$ $N = 4$: $S_4 = 10 \cdot \frac{1 - 16}{1 - 2} = 150.$ Check: $10 + 20 + 40 + 80 = 150.$ The trap answer $75$ uses $a_1 = 5$, the coefficient instead of the first term.

---

## Check: Finite Geometric Series

? What is $\displaystyle\sum_{n=1}^{4} 27\left(\tfrac13\right)^{n-1}$?

1. $39$
2. $40$
3. $\tfrac{81}{2}$
4. $120$
5. $13$

**Correct:** 2
**Explain:** $S_4 = 27 \cdot \frac{1 - (1/3)^4}{1 - 1/3} = 27 \cdot \frac{80/81}{2/3} = 27 \cdot \frac{80}{81} \cdot \frac32 = 40.$ Check: $27 + 9 + 3 + 1 = 40.$ The value $\frac{81}{2}$ is what you'd get if the sum went on forever, which is a preview of Part 2.

---

## Series and Partial Sums

Now let the sum run forever. **Series are sequences added up**:

$$
\sum_{i=1}^{\infty} a_i = a_1 + a_2 + \cdots + a_n + \cdots
$$

We can't add infinitely many numbers directly, so we add them a few at a time. The **$n$th partial sum** is the sum of the first $n$ terms:

$$
s_1 = a_1, \qquad s_2 = a_1 + a_2, \qquad s_3 = a_1 + a_2 + a_3, \qquad \ldots, \qquad s_n = \sum_{i=1}^{n} a_i.
$$

Each partial sum is the previous one plus the next term: $s_n = s_{n-1} + a_n.$

The partial sums $s_1, s_2, s_3, \ldots$ form a **new sequence**, the **sequence of partial sums** $\{s_n\}$. It is built by adding up the terms of the old sequence $\{a_n\}$.

---

## Worked Example: A Sequence of Partial Sums

**Question:** List the first four partial sums of $\displaystyle\sum_{n=1}^{\infty} (n^2 + 1) = (1+1) + (2^2+1) + (3^2+1) + \cdots$

**Solution:** The terms are $a_1 = 2,$ $a_2 = 5,$ $a_3 = 10,$ $a_4 = 17.$ Build each partial sum from the last one:

$$
\begin{aligned}
s_1 &= a_1 = 2 \\
s_2 &= a_1 + a_2 = 2 + 5 = 7 \\
s_3 &= s_2 + a_3 = 7 + 10 = 17 \\
s_4 &= s_3 + a_4 = 17 + (4^2 + 1) = 34
\end{aligned}
$$

The sequence of partial sums is $2, 7, 17, 34, \ldots$ Don't confuse it with the sequence of **terms** $2, 5, 10, 17, \ldots$

---

## Convergent and Divergent Series

Here is the definition that the rest of this series depends on.

> If the sequence of partial sums $\{s_n\}$ is **convergent**, with $\lim_{n\to\infty} s_n = s$, then the series $\sum_{n=1}^{\infty} a_n$ is also **convergent**, and both have the same limit:
> $$\sum_{n=1}^{\infty} a_n = s.$$
> If $\{s_n\}$ diverges, the series is **divergent**.

So "the sum of an infinite series" really means "the limit of its partial sums".

In the example above, $s_n$ keeps growing ($2, 7, 17, 34, \ldots$) without bound, so $\sum (n^2 + 1)$ **diverges**.

**Recovering a term:** since $s_n = s_{n-1} + a_n$, we have $a_n = s_n - s_{n-1}.$

---

## Check: Partial Sums

? For the series $\displaystyle\sum_{n=1}^{\infty} (n^2 - n)$, what is the partial sum $s_4$?

1. $12$
2. $8$
3. $30$
4. $40$
5. $20$

**Correct:** 5
**Explain:** The terms are $a_1 = 0,$ $a_2 = 2,$ $a_3 = 6,$ $a_4 = 12,$ so $s_4 = 0 + 2 + 6 + 12 = 20.$ The value $12$ is the term $a_4$, not the partial sum. $8$ is $s_3,$ and $40$ is $s_5.$

---

## Check: Partial Sums

? The partial sums of a series satisfy $s_4 = 15$ and $s_5 = 31.$ What is the term $a_5$?

1. $16$
2. $31$
3. $46$
4. $\tfrac{31}{15}$
5. $15$

**Correct:** 1
**Explain:** Each partial sum adds one more term: $s_5 = s_4 + a_5,$ so $a_5 = s_5 - s_4 = 31 - 15 = 16.$ The value $31$ confuses the partial sum with the term.

---

## Check: Convergent and Divergent Series

? The $n$th partial sum of a series is $s_n = \dfrac{n}{n + 1}.$ What can you conclude?

1. The series converges to $0,$ because the terms shrink.
2. The series converges to $\tfrac12,$ because $s_1 = \tfrac12.$
3. The series converges to $1.$
4. The series diverges, because $s_n$ keeps increasing.
5. The series diverges, because it has infinitely many terms.

**Correct:** 3
**Explain:** By definition, the series converges to $\lim_{n\to\infty} s_n = \lim \frac{n}{n+1} = \lim \frac{1}{1 + 1/n} = 1.$ An increasing sequence can still converge if it is bounded, as this one is (it never passes $1$). Infinitely many terms don't force divergence.

---

## Telescoping Sums

Usually we can't find a nice formula for $s_n.$ One lucky case is a **telescoping sum**, where each term is a *difference* and neighbouring pieces cancel, like a collapsing telescope.

If $a_i = b_i - b_{i+1}$, then

$$
s_n = (b_1 - b_2) + (b_2 - b_3) + (b_3 - b_4) + \cdots + (b_n - b_{n+1}) = b_1 - b_{n+1}.
$$

Only the first piece and the last piece survive. Then take $\lim_{n\to\infty} s_n.$

**Recipe:**

1. Rewrite the term as a difference, often with **partial fractions**.
2. Write out the first few and last few terms of $s_n$.
3. Cross out what cancels and keep the survivors.
4. Take the limit of the survivors.

The cancellation can skip a step. If $a_i = b_i - b_{i+2}$, then **two** pieces survive at each end.

---

## Aside: Partial Fractions

? Write $\dfrac{2}{(i + 1)(i + 3)}$ as $\dfrac{A}{i + 1} + \dfrac{B}{i + 3}.$

**Step:** Multiply both sides by $(i+1)(i+3)$ to clear the denominators:

$$
2 = A(i + 3) + B(i + 1).
$$

**Step:** This holds for every $i$, so choose values that kill one unknown. Put $i = -1$:

$$
2 = A(2) + B(0) \quad\Longrightarrow\quad A = 1.
$$

**Step:** Put $i = -3$:

$$
2 = A(0) + B(-2) \quad\Longrightarrow\quad B = -1.
$$

**Answer:** $\dfrac{2}{(i + 1)(i + 3)} = \dfrac{1}{i + 1} - \dfrac{1}{i + 3}.$

---

## Check: Partial Fractions

? Which is the partial-fraction decomposition of $\dfrac{3}{(n + 1)(n + 4)}$?

1. $\dfrac{3}{n + 1} - \dfrac{3}{n + 4}$
2. $\dfrac{1}{n + 4} - \dfrac{1}{n + 1}$
3. $\dfrac{1}{n + 1} - \dfrac{1}{n + 4}$
4. $\dfrac{1}{n + 1} + \dfrac{1}{n + 4}$
5. $\dfrac{3}{n + 1} + \dfrac{3}{n + 4}$

**Correct:** 3
**Explain:** From $3 = A(n + 4) + B(n + 1)$: putting $n = -1$ gives $3 = 3A$, so $A = 1.$ Putting $n = -4$ gives $3 = -3B$, so $B = -1.$ Check option 3: $\frac{(n+4) - (n+1)}{(n+1)(n+4)} = \frac{3}{(n+1)(n+4)}.$ Option 1 forgets to divide by the $3$ produced at each plug-in.

---

## Example 1: A Telescoping Sum (Setup)

**Question:** Does $\displaystyle\sum_{n=1}^{\infty} \frac{2}{n^2 + 4n + 3}$ converge or diverge? Use $s_n$ as a telescoping sum.

Factor the denominator and use the aside:

$$
s_n = \sum_{i=1}^{n} \frac{2}{i^2 + 4i + 3} = \sum_{i=1}^{n} \frac{2}{(i + 3)(i + 1)} = \sum_{i=1}^{n} \left( \frac{1}{i + 1} - \frac{1}{i + 3} \right).
$$

Now write out the terms, first few and last few:

$$
\begin{aligned}
s_n = {} & \left(\tfrac12 - \tfrac14\right) + \left(\tfrac13 - \tfrac15\right) + \left(\tfrac14 - \tfrac16\right) + \left(\tfrac15 - \tfrac17\right) + \cdots \\
& + \left(\tfrac{1}{n-1} - \tfrac{1}{n+1}\right) + \left(\tfrac{1}{n} - \tfrac{1}{n+2}\right) + \left(\tfrac{1}{n+1} - \tfrac{1}{n+3}\right)
\end{aligned}
$$

The rows are $i = 1, 2, 3, 4, \ldots, n-2, n-1, n.$ Each $-\frac{1}{k}$ cancels with a $+\frac1k$ **two rows later**.

---

## Example 1: A Telescoping Sum (Finish)

After cancelling, two pieces survive at the start ($+\frac12$ and $+\frac13$, which nothing cancels) and two at the end ($-\frac{1}{n+2}$ and $-\frac{1}{n+3}$, which nothing comes later to cancel):

$$
s_n = \frac12 + \frac13 - \frac{1}{n + 2} - \frac{1}{n + 3}.
$$

Take the limit. Both fractions with $n$ in the denominator go to $0$:

$$
\lim_{n\to\infty} s_n = \lim_{n\to\infty} \left( \frac12 + \frac13 - \frac{1}{n+2} - \frac{1}{n+3} \right) = \frac12 + \frac13 = \frac56.
$$

So the series **converges**, and

$$
\sum_{n=1}^{\infty} \frac{2}{n^2 + 4n + 3} = \frac56.
$$

---

## Check: Telescoping Sums

? Find $\displaystyle\sum_{n=1}^{\infty} \left( \frac{1}{n} - \frac{1}{n + 1} \right).$

1. $0$
2. $\tfrac12$
3. $2$
4. $1$
5. It diverges.

**Correct:** 4
**Explain:** $s_n = (1 - \frac12) + (\frac12 - \frac13) + \cdots + (\frac1n - \frac1{n+1}) = 1 - \frac{1}{n+1}.$ As $n \to \infty$, $s_n \to 1.$ Answering $0$ assumes *everything* cancels, but the very first piece $1$ has no partner.

---

## Check: Telescoping Sums

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n(n + 2)}$, using $\dfrac{1}{n(n+2)} = \dfrac12\left( \dfrac1n - \dfrac{1}{n + 2} \right).$

1. $\tfrac34$
2. $\tfrac32$
3. $\tfrac12$
4. $1$
5. It diverges.

**Correct:** 1
**Explain:** The cancellation skips one row, as in Example 1, so two pieces survive at the start: $s_n = \frac12\left(1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}\right) \to \frac12 \cdot \frac32 = \frac34.$ The value $\frac32$ forgets the factor $\frac12$ out front, and $\frac12$ keeps only one survivor.

---

## Example 2: A Telescoping Series That Diverges

**Question:** Does $\displaystyle\sum_{n=1}^{\infty} \ln\!\left(\frac{n}{n + 1}\right)$ converge or diverge?

**Solution:** Use the log rule $\ln\frac{a}{b} = \ln a - \ln b$:

$$
s_n = \sum_{i=1}^{n} \big( \ln i - \ln(i + 1) \big) = (\ln 1 - \ln 2) + (\ln 2 - \ln 3) + (\ln 3 - \ln 4) + \cdots + (\ln n - \ln(n + 1)).
$$

Everything cancels except the first and last pieces, and $\ln 1 = 0$:

$$
s_n = \ln 1 - \ln(n + 1) = -\ln(n + 1).
$$

$$
\lim_{n\to\infty} s_n = \lim_{n\to\infty} -\ln(n + 1) = -\infty.
$$

The partial sums don't approach a number, so the series is **divergent**. Telescoping tells you the answer either way. Collapsing is a way to *find* $s_n$; it doesn't guarantee convergence.

---

## Check: Telescoping Sums

? What does telescoping tell you about $\displaystyle\sum_{n=1}^{\infty} \left( \sqrt{n} - \sqrt{n + 1} \right)$?

1. It converges to $1$, because $s_n = 1 - \sqrt{n+1}$ and the middle cancels.
2. It converges to $0$, because the terms go to $0.$
3. It converges to $-1.$
4. It diverges, because $s_n = 1 - \sqrt{n + 1} \to -\infty.$
5. Telescoping can't be used, because there are no fractions.

**Correct:** 4
**Explain:** The pieces cancel in a chain, leaving $s_n = \sqrt1 - \sqrt{n+1} = 1 - \sqrt{n+1}$, which goes to $-\infty.$ Option 1 finds the right $s_n$ but forgets to take the limit. Small terms don't guarantee a finite sum, just as with the $\ln$ example.

---

## Battle Royale: Sums

Time to mix it up. The next checks combine everything from this lesson. Before computing, decide which tool fits:

| You see | Tool |
|---|---|
| finite sum, constant **difference** | $S_N = \frac N2 (a_1 + a_N)$ |
| finite sum, constant **ratio** | $S_N = a_1 \frac{1 - r^N}{1 - r}$ |
| formula or values for $s_n$ | $\sum a_n = \lim s_n$, and $a_n = s_n - s_{n-1}$ |
| term is a **difference** (maybe after partial fractions) | telescope, then take $\lim s_n$ |

---

## Check: Battle Royale

? What is $\displaystyle\sum_{n=1}^{10} (4n + 1)$?

1. $225$
2. $230$
3. $460$
4. $205$
5. $250$

**Correct:** 2
**Explain:** The terms increase by $4$ each time, so the series is arithmetic. $a_1 = 5,$ $a_{10} = 41,$ so $S_{10} = \frac{10}{2}(5 + 41) = 5 \cdot 46 = 230.$ The value $460$ forgets the $\frac12.$

---

## Check: Battle Royale

? What is $6 + 3 + \tfrac32 + \tfrac34$?

1. $12$
2. $\tfrac{21}{2}$
3. $\tfrac{45}{8}$
4. $\tfrac{93}{8}$
5. $\tfrac{45}{4}$

**Correct:** 5
**Explain:** Each term is half the one before, so the series is geometric with $a_1 = 6,$ $r = \frac12,$ $N = 4$: $S_4 = 6 \cdot \frac{1 - 1/16}{1/2} = 12 \cdot \frac{15}{16} = \frac{45}{4} = 11.25.$ Adding directly gives the same: $6 + 3 + 1.5 + 0.75 = 11.25.$ The value $12$ is the infinite sum. $\frac{93}{8}$ includes a fifth term.

---

## Check: Battle Royale

? What is $\displaystyle\sum_{n=1}^{5} 2^{n}$?

1. $31$
2. $63$
3. $62$
4. $126$
5. $30$

**Correct:** 3
**Explain:** The exponent is $n$, so $a_1 = 2^1 = 2,$ with $r = 2,$ $N = 5$: $S_5 = 2 \cdot \frac{1 - 32}{1 - 2} = 62.$ Check: $2 + 4 + 8 + 16 + 32 = 62.$ The value $31$ uses $a_1 = 1$ (as if the sum started at $2^0$), and $63$ adds an extra $2^0 = 1.$

---

## Check: Battle Royale

? A series has partial sums $s_n = 3 - \dfrac{2}{n}.$ Which statement is true?

1. The series converges to $3$, and $a_1 = 1.$
2. The series converges to $3$, and $a_1 = 3.$
3. The series converges to $0$, because $\frac2n \to 0.$
4. The series diverges, because the partial sums keep growing.
5. The series converges to $1$, because $s_1 = 1.$

**Correct:** 1
**Explain:** The sum is $\lim s_n = 3 - 0 = 3.$ The first term is $a_1 = s_1 = 3 - 2 = 1.$ Partial sums can grow forever and still approach a finite limit, as here. Option 5 reports the first partial sum, not the limit.

---

## Check: Battle Royale

? What can you conclude about $\displaystyle\sum_{n=1}^{\infty} \ln\!\left(\frac{n + 1}{n}\right)$?

1. It converges to $0$, because $\frac{n+1}{n} \to 1$ and $\ln 1 = 0.$
2. It converges to $\ln 2.$
3. It diverges, because $s_n = \ln(n + 1) \to \infty.$
4. It converges to $1.$
5. It diverges, because $\ln$ is never zero.

**Correct:** 3
**Explain:** Write each term as $\ln(i + 1) - \ln i$ and telescope: $s_n = \ln(n + 1) - \ln 1 = \ln(n + 1) \to \infty.$ This is Example 2 with every term negated. Option 1 is the trap: the *terms* go to $0$, but their *sum* does not settle. Part 2 says more about this.

---

## Wrap-Up

In this lesson you learned to:

- read **sigma notation** and count terms ($\text{last} - \text{first} + 1$),
- sum an **arithmetic series**: $S_N = \frac N2 (a_1 + a_N)$, finding $N$ from $a_n = a_1 + (n-1)d$ when needed,
- sum a **finite geometric series**: $S_N = a_1\frac{1 - r^N}{1 - r}$, where $a_1$ is the first term *in the sum*,
- define an infinite series's sum as $\lim s_n$, the limit of the **sequence of partial sums**,
- **telescope**: rewrite the term as a difference, cancel, keep the survivors, take the limit. The result can be convergent ($\frac56$) or divergent ($-\ln(n+1)$).

**Next up:** Part 2 takes the geometric sum to infinity ($\sum a_1 r^{n-1} = \frac{a_1}{1 - r}$ when $|r| < 1$) and introduces the first **tests** for convergence: the divergence test, the sum rules, and $p$-series.

---

## Check: Final

? Find $\displaystyle\sum_{n=1}^{\infty} \frac{4}{(n + 1)(n + 3)}.$

1. $\tfrac56$
2. $\tfrac53$
3. $\tfrac{10}{3}$
4. $1$
5. It diverges.

**Correct:** 2
**Explain:** Partial fractions give $\frac{4}{(n+1)(n+3)} = \frac{2}{n+1} - \frac{2}{n+3}$, which is twice Example 1's term. Telescoping leaves $s_n = 2\left(\frac12 + \frac13 - \frac{1}{n+2} - \frac{1}{n+3}\right) \to 2 \cdot \frac56 = \frac53.$ The value $\frac56$ forgets the factor $2.$
