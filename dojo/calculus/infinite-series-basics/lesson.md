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
---

# Lesson: full
:: id=infinite-series-basics-lesson minutes=26 title="Infinite series, partial sums and telescoping"

## How an infinite series gets a value
:: role=tutorial

A **series** is an infinite sum of terms, written $\sum_{n=1}^{\infty} a_n = a_1 + a_2 + a_3 + \cdots$. Nobody can add forever, so we do not define its value by adding; we define it by watching the **running totals**, called **partial sums**:

$$S_k = a_1 + a_2 + \cdots + a_k = \sum_{n=1}^{k} a_n.$$

Each partial sum is an ordinary finite sum, so $S_k$ is a real number for every $k$. The list $S_1, S_2, S_3, \dots$ is a sequence, and the series is declared **convergent** exactly when that sequence has a finite limit $S$:

$$\sum_{n=1}^{\infty} a_n = S \quad\text{means}\quad \lim_{k\to\infty} S_k = S.$$

If the partial sums grow without bound, or never settle on a single number, the series is **divergent** and has no sum.

For example, $\sum_{n=1}^{\infty} \frac{1}{5^n}$ has partial sums $0.2,\ 0.24,\ 0.248,\ 0.2496,\ 0.24992,\dots$, which climb towards $0.25$ and never pass it.

![Stem plot of partial sums s_1 to s_5 of the series sum 1/5^n rising toward the dotted line at 0.25](https://posh-nightingale-269.convex.site/dojo/figures/07654b64eba397a3.svg)

Keep two ideas apart. The **terms** $a_n$ are what we add; the **partial sums** $S_k$ are the totals after $k$ terms. A series converges because the totals settle, not because the terms shrink.
---

## Example: the first few partial sums from the terms
:: role=example kp=partial-sums-and-convergence

Take the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2 + 4}$. The partial sums are built by adding the terms one at a time, so first write the terms down.

The first three terms are

$$a_1 = \frac{1}{1+4} = \frac15, \qquad a_2 = \frac{1}{4+4} = \frac18, \qquad a_3 = \frac{1}{9+4} = \frac{1}{13}.$$

Now accumulate: the first partial sum is the first term, the second adds one more, and so on.

$$S_1 = \frac15, \qquad S_2 = \frac15 + \frac18 = \frac{13}{40}, \qquad S_3 = \frac15 + \frac18 + \frac1{13} = \frac{209}{520}.$$

So the running totals are $S_1 = \frac15$, $S_2 = \frac{13}{40}$ and $S_3 = \frac{209}{520}$. Nothing here decides convergence; computing partial sums is just the definition of the running totals.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-1
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2+5}$, find the third partial sum.

**Answer:** \frac{22}{63}

**Solution:**
**Step:** The terms are $\frac16, \frac19, \frac1{14}$. Putting them over $126$ gives $S_3 = \frac{21+14+9}{126} = \frac{44}{126} = \frac{22}{63}$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-1b
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^2+3}$, find the third partial sum.

**Answer:** \frac{10}{21}

**Solution:**
**Step:** The terms are $\frac14, \frac17, \frac1{12}$. Over $84$ that is $\frac{21+12+7}{84} = \frac{40}{84} = \frac{10}{21}$.

---

## Example: a partial sum of an arithmetic series
:: role=example kp=partial-sums-and-convergence

Find the fifteenth partial sum of $\displaystyle\sum_{n=1}^{\infty} (3n - 2)$.

The terms $3n-2$ go up by a fixed amount each step, so these terms form an arithmetic sequence: $a_1 = 1$, $a_2 = 4$, $a_3 = 7$, with step $3$. For an arithmetic series a partial sum does not have to be built one term at a time, because there is a formula:

$$S_k = \frac{k}{2}\,(a_1 + a_k).$$

The last term we need is $a_{15} = 3(15) - 2 = 43$, so

$$S_{15} = \frac{15}{2}(1 + 43) = \frac{15}{2}\cdot 44 = 330.$$

The formula is just "average of the first and last terms, times how many there are", which is why it needs only $a_1$ and $a_k$ instead of every term.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-2
? Compute $S_9$ for the arithmetic series $\displaystyle\sum_{n=1}^{\infty} (4n + 1)$.

**Answer:** 189

**Solution:**
**Step:** Here $a_1 = 5$ and $a_9 = 37$, so $S_9 = \frac92(5+37) = \frac92 \cdot 42 = 189$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-2b
? Compute $S_6$ for the arithmetic series $\displaystyle\sum_{n=1}^{\infty} (7n - 3)$.

**Answer:** 129

**Solution:**
**Step:** $a_1 = 4$ and $a_6 = 39$, so $S_6 = \frac62(4+39) = 3 \cdot 43 = 129$.

---

## Example: a general partial sum of an arithmetic series
:: role=example kp=partial-sums-and-convergence

Write $S_k$ in closed form for $\displaystyle\sum_{n=1}^{\infty} (8 - 3n)$.

The variable in the answer is $k$, so nothing can be added numerically. Instead, name the pieces and use the arithmetic-sum formula. The first term is

$$a_1 = 8 - 3 = 5,$$

and the general term, with $n$ replaced by $k$, is $a_k = 8 - 3k$. Substituting into $S_k = \frac{k}{2}(a_1 + a_k)$:

$$S_k = \frac{k}{2}\bigl(5 + (8 - 3k)\bigr) = \frac{k}{2}(13 - 3k).$$

So $S_k = \dfrac{k(13 - 3k)}{2}$. The same two ingredients as before — the first term and the $k$th term — now with $n$ left as $k$ instead of a fixed number.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-3
? Write $S_k$ in closed form for the series $\displaystyle\sum_{n=1}^{\infty} (10 - 4n)$.

**Answer:** 2k(4-k)

**Solution:**
**Step:** $a_1 = 6$ and $a_k = 10 - 4k$, so $S_k = \frac{k}{2}(6 + 10 - 4k) = \frac{k}{2}(16 - 4k) = 2k(4-k)$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-3b
? Write $S_k$ in closed form for the series $\displaystyle\sum_{n=1}^{\infty} (n + 7)$.

**Answer:** \frac{k(k+15)}{2}

**Solution:**
**Step:** $a_1 = 8$ and $a_k = k + 7$, so $S_k = \frac{k}{2}(8 + k + 7) = \frac{k(k+15)}{2}$.

---

## Example: a partial sum of a geometric series
:: role=example kp=partial-sums-and-convergence

Find the fourth partial sum of $\displaystyle\sum_{n=1}^{\infty} 81\left(\frac13\right)^n$.

Here each term is a fixed multiple of the one before, so this is a **geometric** series. The ratio is $r = \frac13$, and the first term is $a_1 = 81 \cdot \frac13 = 27$. A geometric partial sum has its own formula:

$$S_k = a_1\frac{1 - r^k}{1 - r}.$$

With $k = 4$:

$$S_4 = 27\cdot\frac{1 - \left(\frac13\right)^4}{1 - \frac13} = 27\cdot\frac{1 - \frac1{81}}{\frac23} = 27\cdot\frac{80}{81}\cdot\frac32 = 40.$$

So the fourth partial sum is $40$. The factor $\frac{1-r^k}{1-r}$ is what saves us from adding $27 + 9 + 3 + 1$ by hand.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-4
? Compute $S_3$ for $\displaystyle\sum_{n=1}^{\infty} 64\left(\frac14\right)^n$.

**Answer:** 21

**Solution:**
**Step:** $a_1 = 16$ and $r = \frac14$, so $S_3 = 16\cdot\frac{1 - (1/4)^3}{1 - 1/4} = 16\cdot\frac{63/64}{3/4} = 21$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-4b
? Find the fourth partial sum of $\displaystyle\sum_{n=1}^{\infty} 6\left(\frac13\right)^n$.

**Answer:** \frac{80}{27}

**Solution:**
**Step:** $a_1 = 2$ and $r = \frac13$, so $S_4 = 2\cdot\frac{1 - (1/3)^4}{1 - 1/3} = 2\cdot\frac{80/81}{2/3} = \frac{80}{27}$.

---

## When a series converges, and when it does not
:: role=tutorial

Every series falls into one of two camps, and the test is the same in both directions:

- If $\lim_{k\to\infty} S_k = S$ for a finite number $S$, the series **converges** and its sum is $S$.
- If the partial sums run off to $\pm\infty$, or wander between values with no limit, the series **diverges**.

The picture to carry in your head is a running total that either settles down or does not. A rising total can still settle (if it rises more and more slowly), and terms that tend to $0$ are **not** enough on their own — the totals decide. The examples below show the common shapes.

---

## Example: a constant series
:: role=example kp=partial-sums-and-convergence

Consider $\displaystyle\sum_{n=1}^{\infty} 7$. Does it converge, and if so, to what?

Every term equals $7$, so the running totals are

$$S_1 = 7, \qquad S_2 = 14, \qquad S_3 = 21, \qquad S_n = 7n.$$

The formula $S_n = 7n$ grows without bound, so

$$\lim_{n\to\infty} S_n = \infty.$$

Because the partial sums have no finite limit, the series **diverges**. Adding the same nonzero number forever can never settle on a total.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-5
? State whether the series $\displaystyle\sum_{n=1}^{\infty} \left(-\frac13\right)$ converges or diverges.

1. Diverges
2. Sum $=$ $-\frac13$
3. Sum $=$ $0$
4. Sum $=$ $-1$
5. Sum $=$ $\frac13$

**Correct:** 1

**Solution:**
**Step:** The partial sums are $S_n = -\frac{n}{3}$, which tends to $-\infty$, so there is no finite limit and the series diverges.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-5b
? State whether the series $\displaystyle\sum_{n=1}^{\infty} \frac14$ converges or diverges.

1. Diverges
2. Sum $=$ $\frac14$
3. Sum $=$ $0$
4. Sum $=$ $1$
5. Sum $=$ $4$

**Correct:** 1

**Solution:**
**Step:** The partial sums are $S_n = \frac{n}{4}$, which grows without bound. A constant nonzero series always diverges.

---

## Example: an oscillating series
:: role=example kp=partial-sums-and-convergence

Consider $\displaystyle\sum_{n=1}^{\infty} 5(-1)^n$. Does it converge?

The factor $(-1)^n$ flips the sign of every term, so let us see what the running total does. Start adding:

$$S_1 = -5, \qquad S_2 = -5 + 5 = 0, \qquad S_3 = 0 - 5 = -5, \qquad S_4 = -5 + 5 = 0.$$

The totals cycle $-5, 0, -5, 0, \dots$ forever, and the pattern never changes.

A sequence has a limit only if, from some point on, all of its values stay close to one fixed number. Here the totals keep coming back to $-5$ and to $0$, which are $5$ apart, however far out we look, so they never settle near a single value. Hence $\lim S_n$ does not exist and the series **diverges**, even though its terms stay bounded.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-6
? State whether the series $\displaystyle\sum_{n=1}^{\infty} (-3)(-1)^n$ converges or diverges.

1. Diverges
2. Sum $=$ $0$
3. Sum $=$ $-3$
4. Sum $=$ $3$
5. Sum $=$ $-\frac32$

**Correct:** 1

**Solution:**
**Step:** The partial sums are $3, 0, 3, 0, \dots$, which never settle on a single value, so the limit does not exist and the series diverges.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-6b
? State whether the series $\displaystyle\sum_{n=1}^{\infty} 2(-1)^{n+1}$ converges or diverges.

1. Diverges
2. Sum $=$ $0$
3. Sum $=$ $2$
4. Sum $=$ $-2$
5. Sum $=$ $1$

**Correct:** 1

**Solution:**
**Step:** Starting at $+2$, the partial sums alternate $2, 0, 2, 0, \dots$ and do not approach one number, so the series diverges.

---

## Example: a series that is zero after the first term
:: role=example kp=partial-sums-and-convergence

Let the sequence be defined piecewise by

$$a_1 = 4, \qquad a_n = 0 \ \text{ for every } n \ge 2.$$

Does $\displaystyle\sum_{n=1}^{\infty} a_n$ converge, and if so, to what?

Add the terms. After the first term, every term is $0$, so nothing more is ever added:

$$S_1 = 4, \qquad S_2 = 4 + 0 = 4, \qquad S_3 = 4, \qquad S_n = 4.$$

The running total is the constant sequence $4, 4, 4, \dots$, whose limit is $4$. So the series **converges**, and $\sum_{n=1}^{\infty} a_n = 4$. A series with only finitely many nonzero terms is really just a finite sum, and finite sums always converge.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-7
? Let $a_1 = 5$ and $a_n = 0$ for $n \ge 2$. Does $\displaystyle\sum_{n=1}^{\infty} a_n$ converge or diverge?

1. Sum $=$ $5$
2. Diverges
3. Sum $=$ $0$
4. Sum $=$ $\frac15$
5. Sum $=$ $1$

**Correct:** 1

**Solution:**
**Step:** Every partial sum from $S_1$ on equals $5$, so the limit is $5$ and the series converges to $5$.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-7b
? Let $a_1 = \frac14$ and $a_n = 0$ for $n \ge 2$. Does $\displaystyle\sum_{n=1}^{\infty} a_n$ converge or diverge?

1. Sum $=$ $\frac14$
2. Diverges
3. Sum $=$ $0$
4. Sum $=$ $4$
5. Sum $=$ $1$

**Correct:** 1

**Solution:**
**Step:** The totals are $\frac14, \frac14, \frac14, \dots$, so the sum is $\frac14$ and the series converges.

---

## Example: an arithmetic series diverges
:: role=example kp=partial-sums-and-convergence

Consider $\displaystyle\sum_{n=1}^{\infty} n$. Does it converge?

The terms $1, 2, 3, \dots$ form an arithmetic sequence with $a_1 = 1$ and $a_n = n$, so the partial sums are

$$S_n = \frac{n}{2}(a_1 + a_n) = \frac{n}{2}(1 + n) = \frac{n(n+1)}{2}.$$

As $n$ grows, $n(n+1)$ grows without bound, so

$$\lim_{n\to\infty} S_n = \infty.$$

The partial sums are not settling anywhere finite, so the series **diverges**. An arithmetic series whose terms do not tend to $0$ always diverges this way.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-8
? State whether the series $\displaystyle\sum_{n=1}^{\infty} \left(n - \frac12\right)$ converges or diverges.

1. Diverges
2. Sum $=$ $0$
3. Sum $=$ $\frac12$
4. Sum $=$ $1$
5. Sum $=$ $-\frac12$

**Correct:** 1

**Solution:**
**Step:** Here $a_1 = \frac12$ and $a_n = n - \frac12$, so $S_n = \frac{n}{2}\left(\frac12 + n - \frac12\right) = \frac{n^2}{2}$, which grows without bound. Diverges.

---

:: role=check kp=partial-sums-and-convergence id=partial-sums-and-convergence-lesson-check-8b
? State whether the series $\displaystyle\sum_{n=1}^{\infty} \frac{n}{3}$ converges or diverges.

1. Diverges
2. Sum $=$ $\frac13$
3. Sum $=$ $0$
4. Sum $=$ $\frac16$
5. Sum $=$ $1$

**Correct:** 1

**Solution:**
**Step:** Here $S_n = \frac13 \cdot \frac{n(n+1)}{2}$, which grows without bound, so the series diverges.

---

## Rules for combining convergent series
:: role=tutorial

Because limits respect addition and scaling, so do convergent series. If $\sum a_n = A$ and $\sum b_n = B$ both converge, then for any real $\alpha, \beta$

$$\sum_{n=1}^{\infty} \left(\alpha a_n + \beta b_n\right) = \alpha A + \beta B,$$

and the combined series converges. The same rules let us split a sum or pull a constant out of the front. Two consequences worth naming:

- Scaling a **divergent** series by $K \ne 0$ leaves it divergent; only $K = 0$ can rescue it, by turning every term into $0$.
- Scaling a **convergent** series by any real number keeps it convergent — the only catch is whether the multiplier is itself defined (a factor like $\frac{1}{\sqrt K}$ needs $K > 0$).

---

## Example: combining two convergent series
:: role=example kp=series-algebra-rules

Suppose $\displaystyle\sum_{n=1}^{\infty} a_n = 5$ and $\displaystyle\sum_{n=1}^{\infty} b_n = 2$. Find $\displaystyle\sum_{n=1}^{\infty} (3a_n + 4b_n)$.

Both pieces converge, so the constant-multiple and sum rules apply. Pull the constants out and use the given values:

$$\sum_{n=1}^{\infty} (3a_n + 4b_n) = 3\sum_{n=1}^{\infty} a_n + 4\sum_{n=1}^{\infty} b_n = 3(5) + 4(2) = 23.$$

The trick is to treat the two series as the numbers $5$ and $2$, then do ordinary arithmetic. The answer is $23$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-1
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n = -2$ and $\displaystyle\sum_{n=1}^{\infty} b_n = 6$. Find $\displaystyle\sum_{n=1}^{\infty} (5a_n - 2b_n)$.

**Answer:** -22

**Solution:**
**Step:** Pull out the constants: $5(-2) - 2(6) = -10 - 12 = -22$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-1b
? Suppose $\sum_{n=1}^{\infty} a_n = 1$, $\sum_{n=1}^{\infty} b_n = -3$ and $\sum_{n=1}^{\infty} c_n = 4$. Find $\sum_{n=1}^{\infty} (2a_n + 3b_n - c_n)$.

**Answer:** -11

**Solution:**
**Step:** Combine the three numbers: $2(1) + 3(-3) - 4 = 2 - 9 - 4 = -11$.

---

## Example: a constant multiple of a convergent series
:: role=example kp=series-algebra-rules

Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\dfrac{1}{\sqrt{K-3}}\sum_{n=1}^{\infty} a_n$ converge?

Multiplying a convergent series by a constant leaves it convergent, so the only question is whether the multiplier is a genuine real number. The factor is $\frac{1}{\sqrt{K-3}}$. The square root needs a non-negative input, and it sits in a denominator so it cannot be $0$ either. We need

$$K - 3 > 0 \quad\Longrightarrow\quad K > 3.$$

For $K < 3$ the root is not a real number, and for $K = 3$ we would divide by $0$. So the series converges exactly for $K > 3$; the convergence of $\sum a_n$ itself has nothing to do with it.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-2
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\dfrac{1}{\sqrt{K-7}}\displaystyle\sum_{n=1}^{\infty} a_n$ converge?

1. $K > 7$
2. Every real $K$ works
3. $K \ge 7$
4. $K < 7$
5. $K \ne 7$

**Correct:** 1

**Solution:**
**Step:** Multiplying a convergent series by a constant leaves it convergent; the only issue is that $\frac{1}{\sqrt{K-7}}$ is defined exactly when $K - 7 > 0$, that is $K > 7$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-2b
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, for which real $K$ does $\dfrac{1}{K^2+1}\displaystyle\sum_{n=1}^{\infty} a_n$ converge?

1. Every real $K$ works
2. $K > 1$
3. $K \ne 0$
4. $K < 1$
5. $K \ne 1$

**Correct:** 1

**Solution:**
**Step:** $K^2 + 1$ is at least $1$ for every real $K$, so the multiplier is always a real number and the series converges for all $K$.

---

## Example: a constant multiple of a divergent series
:: role=example kp=series-algebra-rules

Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, find $K$ such that $\displaystyle\sum_{n=1}^{\infty} \left(K - \frac34\right)a_n$ **converges**.

Multiplying a divergent series by a nonzero constant leaves it divergent, so the only way to get convergence is to make the multiplier zero. Set

$$K - \frac34 = 0 \quad\Longrightarrow\quad K = \frac34.$$

When $K = \frac34$ the terms are all $0 \cdot a_n = 0$, and the series is $0 + 0 + \cdots$, which converges to $0$. So the single value $K = \frac34$ works.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-3
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, find the value of $K$ for which $\displaystyle\sum_{n=1}^{\infty} (K+2)a_n$ converges.

1. $K = -2$
2. $K = 2$
3. The series converges for all $K$
4. $K \ne -2$
5. No such $K$ exists

**Correct:** 1

**Solution:**
**Step:** A divergent series stays divergent when multiplied by any nonzero constant, so convergence forces the multiplier to be $0$: $K + 2 = 0$, giving $K = -2$.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-3b
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ diverges, find the value of $K$ for which $\displaystyle\sum_{n=1}^{\infty} (2K-5)a_n$ converges.

1. $K = \frac52$
2. $K = -\frac52$
3. The series converges for all $K$
4. $K \ne \frac52$
5. No such $K$ exists

**Correct:** 1

**Solution:**
**Step:** The multiplier must vanish: $2K - 5 = 0$, so $K = \frac52$. For any other $K$ the series stays divergent.

---

## Dropping terms and adding series
:: role=tutorial

Removing or inserting **finitely many** terms cannot change whether a series converges — only its value. In symbols, for any integer $k \ge 1$:

$$\sum_{n=1}^{\infty} a_n \text{ converges} \iff \sum_{n=k}^{\infty} a_n \text{ converges,}$$

and the same statement holds with "diverges" in place of "converges". The reason is that $S_N$ for the tail equals the original $S_N$ minus a fixed finite amount.

Adding series works the same way as adding numbers:

- convergent $+$ convergent converges;
- convergent $+$ divergent is **always divergent** (otherwise the divergent part could be recovered as a difference of convergent series);
- divergent $+$ divergent is undecided — it can go either way, so a claim about it needs proof.

---

## Example: removing terms from a convergent series
:: role=example kp=series-algebra-rules

Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, what happens to $\displaystyle\sum_{n=25}^{\infty} a_n$?

The second series throws away the first $24$ terms, a finite number. For each $N \ge 25$,

$$\sum_{n=25}^{N} a_n = \sum_{n=1}^{N} a_n - \underbrace{\sum_{n=1}^{24} a_n}_{\text{a fixed number}}.$$

As $N \to \infty$ the right side approaches a finite limit minus a fixed number, which is still finite. So the tail $\displaystyle\sum_{n=25}^{\infty} a_n$ **converges**. Its value is smaller than the original sum by the first $24$ terms, but convergence is unchanged.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-4
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, which statement about $\displaystyle\sum_{n=300}^{\infty} a_n$ is true?

1. Always converges
2. Always diverges
3. Cannot be decided
4. Converges only when $|a_n| < 1$ for $n \ge 300$
5. Converges only when $|a_n| > 1$ for $n \ge 300$

**Correct:** 1

**Solution:**
**Step:** Removing the first $299$ terms is a finite change, and a finite number subtracted from a finite limit is still finite, so the tail always converges.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-4b
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ converges, which of these statements hold?

I. $\displaystyle\sum_{n=4}^{\infty} a_n$ converges.

II. $\displaystyle 5\sum_{n=1}^{\infty} a_n$ converges.

III. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} a_n$ converges.

1. I and II only
2. II and III only
3. I, II and III
4. I only
5. II only

**Correct:** 3

**Solution:**
**Step:** I is a finite tail of a convergent series, so it converges; II is a constant multiple, which converges; III adds two convergent series and converges. All three are true.

---

## Example: removing terms from a divergent series
:: role=example kp=series-algebra-rules

Suppose $\sum_{n=1}^{\infty} a_n$ diverges, what happens to $\sum_{n=8}^{\infty} a_n$?

Again the two series differ by the finite block $a_1 + \cdots + a_7$. If the tail converged to some number $T$, then

$$\sum_{n=1}^{N} a_n = \underbrace{\sum_{n=1}^{7} a_n}_{a_1 + \cdots + a_7} + \sum_{n=8}^{N} a_n$$

would approach a finite number as $N \to \infty$, contradicting that the original series diverges. So the tail must also **diverge**. Dropping finitely many terms can never repair a divergence.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-5
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent, which statement about $\displaystyle\sum_{n=500}^{\infty} a_n$ is true?

1. Always diverges
2. Always converges
3. Converges only when $|a_n| < 1$ for $n \ge 500$
4. Converges only when $|a_n| > 1$ for $n \ge 500$
5. Cannot be decided

**Correct:** 1

**Solution:**
**Step:** The two series differ by the finite sum of the first $499$ terms. A finite difference cannot turn an infinite total into a finite one, so the tail diverges.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-5b
? Suppose $\displaystyle\sum_{n=1}^{\infty} a_n$ is divergent, which of these statements hold?

I. $\displaystyle\sum_{n=2}^{\infty} a_n$ diverges.

II. $\displaystyle\sum_{n=1}^{\infty} 3a_n$ diverges.

III. $\displaystyle\sum_{n=1}^{5} a_n$ diverges.

1. I and II only
2. I only
3. I, II and III
4. II and III only
5. II only

**Correct:** 1

**Solution:**
**Step:** I drops the finite first term, so it still diverges; II scales by the nonzero constant $3$, so it still diverges; III is a finite sum of five numbers, which is simply a number, so calling it divergent is false.

---

## Example: statements about sums of convergent series
:: role=example kp=series-algebra-rules

Suppose $\sum_{n=1}^{\infty} a_n$ and $\sum_{n=1}^{\infty} b_n$ both converge, decide which statements are true.

I. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} b_n$ converges.

II. $\displaystyle 7\sum_{n=1}^{\infty} a_n$ converges.

III. $\displaystyle\sum_{n=6}^{\infty} b_n$ converges.

Take them one at a time. Statement I adds two convergent series and converges. Statement II multiplies a convergent series by a constant, which converges. Statement III drops the first five terms, a finite change, so it still converges. Every statement is true, so the answer is **I, II and III**.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-6
? Suppose $\sum_{n=1}^{\infty} a_n$ and $\sum_{n=1}^{\infty} b_n$ both converge, which of these statements hold?

I. $\displaystyle\sum_{n=1}^{\infty} (a_n - b_n)$ converges.

II. $\displaystyle\sum_{n=1}^{\infty} (a_n + 5)$ converges.

III. $\displaystyle\sum_{n=7}^{\infty} b_n$ converges.

1. I and III only
2. I and II only
3. I, II and III
4. II and III only
5. III only

**Correct:** 1

**Solution:**
**Step:** I is a difference of convergent series, so it converges. II adds the constant $5$ to each term, which adds a divergent series $\sum 5$; convergent plus divergent diverges, so II is false. III is a finite tail, so it converges. The true statements are I and III.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-6b
? Suppose $\sum_{n=1}^{\infty} a_n$ and $\sum_{n=1}^{\infty} b_n$ both converge, which of these statements hold?

I. $\displaystyle\sum_{n=1}^{\infty} 100\,a_n$ converges.

II. $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$ converges.

III. $\displaystyle\sum_{n=1}^{\infty} a_n - \sum_{n=1}^{\infty} b_n$ converges.

1. I, II and III
2. I and II only
3. II and III only
4. I only
5. III only

**Correct:** 1

**Solution:**
**Step:** I scales a convergent series by a constant, so it converges; II adds two convergent series, so it converges; III is a difference of two convergent series, so it converges. All three are true.

---

## Example: statements mixing convergent and divergent series
:: role=example kp=series-algebra-rules

Suppose $\sum_{n=1}^{\infty} a_n$ converges and $\sum_{n=1}^{\infty} b_n$ diverges, decide which statements are true.

I. $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

II. $\displaystyle\frac13\sum_{n=1}^{\infty} b_n$ converges.

III. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{30} b_n$ converges.

Statement I restates the hypothesis, so it is true. Statement II scales a divergent series by the nonzero constant $\frac13$, which stays divergent, so it is false. Statement III adds the convergent series $\sum a_n$ to $\sum_{n=1}^{30} b_n$, but that second sum is a **finite** sum of $30$ numbers — a plain number — so the combination is just a convergent series plus a number, which converges; III is true. So statements I and III are the true ones.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-7
? Suppose $\sum_{n=1}^{\infty} a_n$ diverges and $\sum_{n=1}^{\infty} b_n$ converges, which of these statements hold?

I. $\displaystyle\sum_{n=1}^{\infty} b_n$ converges.

II. $\displaystyle\sum_{n=5}^{\infty} a_n$ converges.

III. $\displaystyle\sum_{n=1}^{\infty} a_n + \sum_{n=1}^{\infty} b_n$ diverges.

1. I and III only
2. I only
3. I and II only
4. III only
5. II only

**Correct:** 1

**Solution:**
**Step:** I restates a hypothesis and is true. II drops the first four terms of a divergent series, which stays divergent, so II is false. III adds a convergent series to a divergent one, which stays divergent, so III is true. The true statements are I and III.

---

:: role=check kp=series-algebra-rules id=series-algebra-rules-lesson-check-7b
? Suppose $\sum_{n=1}^{\infty} a_n$ converges and $\sum_{n=1}^{\infty} b_n$ diverges, which of these statements hold?

I. $\displaystyle\sum_{n=2}^{\infty} b_n$ converges.

II. $\displaystyle\sum_{n=1}^{\infty} (a_n + b_n)$ diverges.

III. $\displaystyle 100\sum_{n=1}^{\infty} a_n$ converges.

1. II and III only
2. I and II only
3. I, II and III
4. I and III only
5. III only

**Correct:** 1

**Solution:**
**Step:** I drops one term from a divergent series, so it still diverges — false. II adds a convergent series to a divergent one, which is always divergent — true. III multiplies a convergent series by a constant — true. Answer: II and III only.

---

## Telescoping series
:: role=tutorial

A series **telescopes** when each term can be written as a difference of two consecutive pieces, $a_n = c_n - c_{n+1}$, so that in the partial sum almost everything cancels and only a few leftover terms survive. The usual first move is a **partial-fraction split**, which turns a product in the denominator into a difference:

$$\frac{1}{n(n+1)} = \frac1n - \frac1{n+1}, \qquad \frac{1}{n(n+2)} = \frac12\left(\frac1n - \frac1{n+2}\right).$$

What survives depends on the gap in the denominator. When the two factors are consecutive, one piece from the front and one from the back survive; when there is a gap of $2$, two pieces from each end survive.

The rhythm is always the same: split into a difference, write $S_N$ explicitly, cancel, and only then let $N \to \infty$. Telescoping does **not** guarantee convergence — the leftover tail still has to have a finite limit.

---

## Example: a telescoping series with denominator $n(n+1)$
:: role=example kp=telescoping-series

Find $\displaystyle\sum_{n=3}^{\infty} \frac{4}{n(n+1)}$.

Pull the $4$ outside and split the fraction:

$$\sum_{n=3}^{\infty} \frac{4}{n(n+1)} = 4\sum_{n=3}^{\infty}\left(\frac1n - \frac1{n+1}\right).$$

Now add the first several terms and watch the cancellations:

$$4\left[\left(\frac13 - \frac14\right) + \left(\frac14 - \frac15\right) + \left(\frac15 - \frac16\right) + \cdots\right].$$

Each fraction from $\frac14$ on appears once with a minus sign and once with a plus sign, so it cancels. What is left over is the first piece, $\frac13$, minus the very last piece, $\frac{1}{N+1}$:

$$S_N = 4\left(\frac13 - \frac{1}{N+1}\right).$$

Now take the limit. The only piece that changes with $N$ sits inside the bracket, and the constant $\frac13$ stays put, so

$$\lim_{N\to\infty} S_N = 4\left(\frac13 - \lim_{N\to\infty}\frac{1}{N+1}\right).$$

The fraction $\frac{1}{N+1}$ has a fixed numerator over a denominator that grows without bound, so it shrinks to $0$. Therefore

$$\lim_{N\to\infty} S_N = 4\left(\frac13 - 0\right) = \frac43.$$

The leftover tail had a finite limit, so the series converges to $\frac43$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-1
? Calculate $\displaystyle\sum_{n=6}^{\infty} \frac{1}{n(n+1)}$.

**Answer:** \frac16

**Solution:**
**Step:** Split as $\frac1n - \frac1{n+1}$. Everything cancels except the first piece $\frac16$ and the last piece, so $S_N = \frac16 - \frac1{N+1}$. The fraction $\frac{1}{N+1}$ has a fixed numerator over a growing denominator, so it shrinks to $0$ and the sum is $\frac16$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-1b
? Calculate $\displaystyle\sum_{n=2}^{\infty} \frac{5}{n(n+1)}$.

**Answer:** \frac52

**Solution:**
**Step:** With the $5$ pulled out, $S_N = 5\left(\frac12 - \frac1{N+1}\right)$. The fraction $\frac1{N+1}$ shrinks to $0$ as $N$ grows, so the sum is $5 \cdot \frac12 = \frac52$.

---

## Example: a telescoping series with consecutive expressions
:: role=example kp=telescoping-series

Find $\displaystyle\sum_{n=1}^{\infty} \frac{1}{(n+3)(n+4)}$.

The two factors still differ by $1$, so the split is the simple one:

$$\frac{1}{(n+3)(n+4)} = \frac{1}{n+3} - \frac{1}{n+4}.$$

Listing the terms makes the cancellation clear:

$$\left(\frac14 - \frac15\right) + \left(\frac15 - \frac16\right) + \left(\frac16 - \frac17\right) + \cdots.$$

Every fraction from $\frac15$ on cancels, leaving the first piece only:

$$S_N = \frac14 - \frac{1}{N+4}.$$

Now let $N \to \infty$. The first piece is the constant $\frac14$, and the second has a fixed numerator over the growing denominator $N+4$, so $\dfrac{1}{N+4} \to 0$. Hence

$$\lim_{N\to\infty} S_N = \frac14 - 0 = \frac14,$$

and the series converges to $\frac14$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-2
? Calculate $\displaystyle\sum_{n=1}^{\infty} \frac{2}{(n+5)(n+6)}$.

**Answer:** \frac13

**Solution:**
**Step:** Split as $\frac{1}{n+5} - \frac{1}{n+6}$ and pull out the $2$. Then $S_N = 2\left(\frac16 - \frac1{N+6}\right)$, and $\frac1{N+6} \to 0$ because the denominator grows without bound. The sum is $2 \cdot \frac16 = \frac13$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-2b
? Calculate $\displaystyle\sum_{n=2}^{\infty} \frac{3}{n(n-1)}$.

**Answer:** 3

**Solution:**
**Step:** Split as $\frac{1}{n-1} - \frac1n$. Starting at $n=2$, $S_N = 3\left(1 - \frac1N\right)$, and $\frac1N \to 0$ as $N$ grows. The sum is $3 \cdot 1 = 3$.

---

## Example: a telescoping series with a gap of two
:: role=example kp=telescoping-series

Find $\displaystyle\sum_{m=1}^{\infty} \frac{1}{(m+1)(m+3)}$.

The factors differ by $2$, so the split needs the extra factor $\frac12$:

$$\frac{1}{(m+1)(m+3)} = \frac12\left(\frac{1}{m+1} - \frac{1}{m+3}\right).$$

Write the terms and cancel:

$$\frac12\left[\left(\frac12 - \frac14\right) + \left(\frac13 - \frac15\right) + \left(\frac14 - \frac16\right) + \left(\frac15 - \frac17\right) + \cdots\right].$$

With a gap of $2$, each fraction cancels against the one two places further along, not the next one. So **two** pieces are left at the front and **two** at the back:

$$S_N = \frac12\left(\frac12 + \frac13 - \frac{1}{N+2} - \frac{1}{N+3}\right).$$

Now take the limit. Each tail piece is a fixed numerator over a denominator that grows without bound, so $\dfrac{1}{N+2} \to 0$ and $\dfrac{1}{N+3} \to 0$. The two front pieces are constants, so

$$\lim_{N\to\infty} S_N = \frac12\left(\frac12 + \frac13\right) = \frac12 \cdot \frac56 = \frac{5}{12},$$

and the series converges to $\frac{5}{12}$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-3
? Calculate $\displaystyle\sum_{n=1}^{\infty} \frac{3}{(n+2)(n+4)}$.

**Answer:** \frac78

**Solution:**
**Step:** Split with $\frac12$ and pull out the $3$. The surviving front pieces are $\frac13 + \frac14 = \frac{7}{12}$, and the two back pieces $\frac1{N+3}$ and $\frac1{N+4}$ both shrink to $0$. The sum is $3 \cdot \frac12 \cdot \frac{7}{12} = \frac78$.

---

:: role=check kp=telescoping-series id=telescoping-series-lesson-check-3b
? Calculate $\displaystyle\sum_{n=2}^{\infty} \frac{4}{n(n+2)}$.

**Answer:** \frac53

**Solution:**
**Step:** Split with $\frac12$ and pull out the $4$. The front pieces are $\frac12 + \frac13 = \frac56$, and the two back pieces $\frac1{N+1}$ and $\frac1{N+2}$ both shrink to $0$. The sum is $4 \cdot \frac12 \cdot \frac56 = \frac53$.

---

# Lesson: recap
:: id=infinite-series-basics-recap minutes=6

## The ideas in one place
:: role=tutorial

A series converges when its running totals $S_k$ settle on a finite limit; that limit is the sum. Terms are recovered by $a_k = S_k - S_{k-1}$. A constant nonzero series, an oscillating series and an arithmetic series all diverge; a series with finitely many nonzero terms always converges. Convergent series add and scale freely, convergent plus divergent is always divergent, and dropping finitely many terms never changes convergence. A telescoping series is split with partial fractions, written out, cancelled, and then limited.

---

## Partial sums
:: role=example kp=partial-sums-and-convergence

The series $\sum_{n=1}^{\infty} \frac{1}{n^2+2}$ has $a_1 = \frac13$ and $a_2 = \frac16$. Each partial sum adds one more term to the last, so $S_1 = \frac13$ and $S_2 = \frac13 + \frac16 = \frac12$.
---

## Rules
:: role=example kp=series-algebra-rules

If $\sum a_n = 5$ and $\sum b_n$ diverges, then $\sum (2a_n + b_n)$ diverges: the constant multiple converges, and convergent plus divergent is always divergent.

---

## Telescoping
:: role=example kp=telescoping-series

$\displaystyle\sum_{n=1}^{\infty}\left(\frac{1}{n+1} - \frac{1}{n+2}\right)$ telescopes to a single surviving piece, $S_N = \frac12 - \frac{1}{N+2}$. Taking the limit, $\dfrac{1}{N+2} \to 0$ because its denominator grows without bound, so the series converges to $\frac12$.
