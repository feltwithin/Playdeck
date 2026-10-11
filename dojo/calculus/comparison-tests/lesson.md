---
topic: comparison-tests
title: The Direct and Limit Comparison Tests
order: 26
kps:
  - key: direct-comparison-test
    title: Deciding convergence by bounding terms against a known series
    prerequisites: [divergence-and-p-series/p-series-test, geometric-series/geometric-series-convergence]
  - key: limit-comparison-test
    title: Deciding convergence by the limit of a ratio of terms
    prerequisites: [direct-comparison-test, limits-of-sequences/limit-by-growth-rates]
---

# Lesson: full
:: id=comparison-tests-lesson minutes=30 title="The direct and limit comparison tests"

## Comparing a series with one we already know
:: role=tutorial

Many series are too messy for the p-series test or the geometric series formula, yet they look a lot like a series that is not. For example,

$$\sum_{n=1}^{\infty} \frac{1}{n^2 + 1}$$

is almost $\sum \frac{1}{n^2}$. The **comparison test** turns "looks like" into a proof, for series whose terms are all **positive**.

Why it works: if every term is positive, the partial sums only ever go up. An increasing sequence has two possible fates. Either it passes every bound (the series diverges), or it stays below some bound and then settles on a limit (the series converges). So a positive series converges exactly when its partial sums stay bounded.

Now suppose $0 < a_n \le b_n$ for every $n$. Then each partial sum of $\sum a_n$ is at most the matching partial sum of $\sum b_n$. This gives two statements:

> **Comparison test for convergence.** If $0 < a_n \le b_n$ for all $n$ and $\sum b_n$ converges, then $\sum a_n$ converges.
>
> **Comparison test for divergence.** If $0 < b_n \le a_n$ for all $n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.

Picture the terms as pipes. A pipe that is narrower than a pipe carrying a finite flow also carries a finite flow, and a pipe that is wider than a pipe carrying an infinite flow carries an infinite flow too. The other directions prove nothing: a series *smaller* than a divergent series might do either, and a series *larger* than a convergent series might do either.

To use the test you need a **benchmark** $b_n$ that is simple (usually a p-series or a geometric series) and you need to prove four things, in this order:

1. Name $a_n$ and $b_n$ and note that both are positive.
2. Show what $\sum b_n$ does, and name the test (p-series test, geometric series).
3. Show the inequality for **every** $n$, with the reason (a bigger denominator makes a fraction smaller, a bigger numerator makes it bigger).
4. Conclude, in the right direction.

Here is the idea at work on $\sum \frac{1}{n^2+1}$. Take $b_n = \frac{1}{n^2}$. The denominator $n^2 + 1$ is bigger than $n^2$, so $\frac{1}{n^2+1} \le \frac{1}{n^2}$. The series $\sum \frac1{n^2}$ is a p-series with $p = 2 > 1$, so it converges, and therefore $\sum \frac{1}{n^2+1}$ converges too.

---

## Example: choosing a benchmark that works for convergence
:: role=example kp=direct-comparison-test

An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{4}{n^3 + 2n}$ converges by writing $a_n = \dfrac{4}{n^3+2n}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{4}{n^3}$

II. $b_n = \dfrac{4}{n^4}$

III. $b_n = \dfrac{4}{n^2}$

A benchmark has to pass **two** tests: the series $\sum b_n$ must converge, and $a_n \le b_n$ must hold for every $n \ge 1$. Check each candidate on both counts.

**I.** The benchmark $\sum \frac{4}{n^3}$ is $4$ times a p-series with $p = 3 > 1$, so it converges. For the inequality, $\frac{4}{n^3+2n} \le \frac{4}{n^3}$ means the denominator on the left is at least the one on the right, i.e. $n^3 + 2n \ge n^3$. That is true for every $n$. So I works.

**II.** The benchmark $\sum \frac{4}{n^4}$ converges ($p = 4$). But look at the inequality: $\frac{4}{n^3+2n} \le \frac{4}{n^4}$ would need $n^3 + 2n \ge n^4$. At $n = 2$ this says $8 + 4 = 12 \ge 16$, which is false. So II fails: its terms are too small to sit above $a_n$.

**III.** The benchmark $\sum \frac{4}{n^2}$ converges ($p = 2$). The inequality needs $n^3 + 2n \ge n^2$, which holds for all $n \ge 1$ because $n^3 \ge n^2$. So III works as well. A larger convergent benchmark is perfectly fine, just less tight.

The answer is **I and III only**.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-1
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{6}{4^{n} + 3}$ converges by writing $a_n = \dfrac{6}{4^n+3}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{6}{4^n}$

II. $b_n = \dfrac{6}{3^n}$

III. $b_n = \dfrac{6}{n^2}$

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** I: $\sum \frac{6}{4^n}$ is geometric with ratio $\frac14$, so it converges, and $4^n + 3 \ge 4^n$ gives $a_n \le \frac{6}{4^n}$ for every $n$. II: $\sum \frac{6}{3^n}$ is geometric with ratio $\frac13$, so it converges, and $4^n + 3 \ge 3^n$ is true for every $n$ because $4^n \ge 3^n$.
**Step:** III: $\sum \frac{6}{n^2}$ is a p-series with $p = 2 > 1$, so it converges, and $4^n + 3 \ge n^2$ holds for every $n \ge 1$ since an exponential outgrows $n^2$ (check $n = 1, 2, 3$: $7 \ge 1$, $19 \ge 4$, $67 \ge 9$). All three work: I, II and III.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-1b
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{5/2} + n}$ converges by writing $a_n = \dfrac{1}{n^{5/2}+n}$ and claiming that $\sum b_n$ converges with $a_n \le b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{n^{5/2}}$

II. $b_n = \dfrac{1}{n^{3}}$

III. $b_n = \dfrac{1}{n}$

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** I: $\sum n^{-5/2}$ is a p-series with $p = \frac52 > 1$, so it converges, and $n^{5/2} + n \ge n^{5/2}$ gives $a_n \le \frac{1}{n^{5/2}}$ for every $n$. I works.
**Step:** II: $\sum \frac1{n^3}$ converges, but the inequality would need $n^{5/2} + n \ge n^3$. At $n = 4$ that reads $32 + 4 = 36 \ge 64$, which is false. So II fails.
**Step:** III: $\frac{1}{n^{5/2}+n} \le \frac1n$ is true, but $\sum \frac1n$ is the harmonic series and diverges, so it cannot prove convergence. Only I works.

---

## Example: proving a series converges, step by step
:: role=example kp=direct-comparison-test

Show that $\displaystyle\sum_{n=1}^{\infty} \frac{3}{4^n + n^2}$ converges by the comparison test.

The denominator is a power of $4$ plus a smaller correction, so the series should behave like $\sum \frac{3}{4^n}$. We follow the four steps.

**Step 1: name the series.** Let $a_n = \dfrac{3}{4^n + n^2}$ and $b_n = \dfrac{3}{4^n}$. Both are positive for every $n \ge 1$.

**Step 2: what does the benchmark do?** We have $\displaystyle\sum_{n=1}^{\infty} b_n = 3\sum_{n=1}^{\infty} \left(\frac14\right)^n$, which is a geometric series with ratio $r = \frac14$. Since $|r| < 1$, it converges.

**Step 3: compare the terms.** We want $a_n \le b_n$, that is

$$\frac{3}{4^n + n^2} \le \frac{3}{4^n}.$$

The numerators are equal, and the denominator on the left, $4^n + n^2$, is bigger than the one on the right, $4^n$. A bigger denominator gives a smaller fraction, so the inequality is true for every $n$.

**Step 4: conclude.** Because $0 < a_n \le b_n$ for all $n$ and $\sum b_n$ converges, the comparison test says that $\sum \frac{3}{4^n + n^2}$ **converges**.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-2
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{2}{5^{n} + 3}$. Which of the following is true?

1. The series diverges by the comparison test
2. The series converges by the comparison test
3. The series is a convergent geometric series
4. The series is a divergent geometric series
5. The series converges because $\dfrac{2}{5^n+3} \to 0$

**Correct:** 2

**Solution:**
**Step:** Take $b_n = \frac{2}{5^n}$, a geometric series with ratio $\frac15$, so $\sum b_n$ converges. The denominator $5^n + 3$ exceeds $5^n$, so $\frac{2}{5^n+3} \le \frac{2}{5^n}$ for every $n$, and both are positive.
**Step:** By the comparison test, $S$ converges (option 2). It is not itself geometric (option 3), because the ratio of consecutive terms is not constant, and terms tending to $0$ never prove convergence (option 5).

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-2b
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{2 + \sin n}{n^{3}}$. Which of the following is true?

1. The series converges by the comparison test
2. The series diverges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series converges because $\dfrac{2 + \sin n}{n^3} \to 0$

**Correct:** 1

**Solution:**
**Step:** Since $-1 \le \sin n \le 1$, the numerator satisfies $1 \le 2 + \sin n \le 3$, so every term is positive and $a_n \le \frac{3}{n^3}$. Take $b_n = \frac{3}{n^3}$: it is $3$ times a p-series with $p = 3 > 1$, so $\sum b_n$ converges.
**Step:** So $0 < a_n \le b_n$ for all $n$ and the comparison test says $S$ converges (option 1). The series is not itself a p-series, because of the $\sin n$ in the numerator.

---

## The comparison test for divergence
:: role=tutorial

For divergence the inequality points the other way. If $0 < b_n \le a_n$ for every $n$ and $\sum b_n$ **diverges**, then $\sum a_n$ diverges: its terms are at least as large as those of a series that already adds up to infinity.

As a quick illustration, take $\sum \frac{1}{2n-1}$ with benchmark $b_n = \frac{1}{2n}$. The denominator $2n - 1$ is smaller than $2n$, so $\frac{1}{2n-1} \ge \frac{1}{2n}$. And $\sum \frac{1}{2n} = \frac12\sum \frac1n$ is half the harmonic series, so it diverges. Therefore $\sum \frac{1}{2n-1}$ diverges.

Keep these two checks in mind every time:

- **The benchmark must have the right behaviour.** To prove convergence you need a *convergent* benchmark above your series. To prove divergence you need a *divergent* benchmark below your series. A benchmark of the wrong kind proves nothing, even when the inequality is true.
- **The inequality must have the right direction, for every $n$.** If you compare $\frac{1}{n+2}$ with $\frac1n$ you find $\frac{1}{n+2} \le \frac1n$, but $\sum \frac1n$ diverges, so a divergent series *above* yours says nothing. The limit comparison test below handles exactly this situation.

---

## Example: choosing a benchmark that works for divergence
:: role=example kp=direct-comparison-test

An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{3 + \cos n}{n}$ diverges by writing $a_n = \dfrac{3+\cos n}{n}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{2}{n}$

II. $b_n = \dfrac{1}{n}$

III. $b_n = \dfrac{4}{n}$

Now the benchmark must satisfy two things: $\sum b_n$ must **diverge**, and $a_n \ge b_n$ must hold for every $n$.

The numerator of $a_n$ is $3 + \cos n$. Because $\cos n \ge -1$, it is always at least $2$. That settles which constants can sit underneath.

**I.** $\sum \frac2n = 2\sum\frac1n$ diverges (harmonic series). The inequality $\frac{3+\cos n}{n} \ge \frac{2}{n}$ reduces to $3 + \cos n \ge 2$, i.e. $\cos n \ge -1$, which is always true. So I works.

**II.** $\sum \frac1n$ diverges. The inequality reduces to $3 + \cos n \ge 1$, i.e. $\cos n \ge -2$, which is always true. So II works as well.

**III.** $\sum \frac4n$ diverges, but the inequality reduces to $3 + \cos n \ge 4$, i.e. $\cos n \ge 1$. This is false for most $n$ (for example $\cos 2 \approx -0.42$). So III fails.

The answer is **I and II only**.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-3
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{7}{n+4}$ diverges by writing $a_n = \dfrac{7}{n+4}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{7}{5n}$

II. $b_n = \dfrac{7}{n}$

III. $b_n = \dfrac{1}{n}$

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** I: $\sum \frac{7}{5n}$ is a multiple of the harmonic series, so it diverges. The inequality $\frac{7}{n+4} \ge \frac{7}{5n}$ means $5n \ge n + 4$, i.e. $4n \ge 4$, which is true for every $n \ge 1$. I works.
**Step:** II: $\sum \frac7n$ diverges, but $\frac{7}{n+4} \ge \frac{7}{n}$ would need $n \ge n + 4$, which is never true. II fails: the benchmark is too big.
**Step:** III: $\sum \frac1n$ diverges, and $\frac{7}{n+4} \ge \frac1n$ means $7n \ge n + 4$, i.e. $6n \ge 4$, true for all $n \ge 1$. So I and III work: the answer is I and III only.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-3b
? An argument shows that $\displaystyle\sum_{n=1}^{\infty} \frac{3}{2n+1}$ diverges by writing $a_n = \dfrac{3}{2n+1}$ and claiming that $\sum b_n$ diverges with $a_n \ge b_n$ for all $n$. Which of these could be used as $b_n$?

I. $b_n = \dfrac{1}{n}$

II. $b_n = \dfrac{3}{2n}$

III. $b_n = \dfrac{3}{n^{2}}$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** I: $\sum \frac1n$ diverges. The inequality $\frac{3}{2n+1} \ge \frac1n$ means $3n \ge 2n + 1$, i.e. $n \ge 1$, which is true for every $n$. I works.
**Step:** II: $\sum \frac{3}{2n}$ diverges, but $\frac{3}{2n+1} \ge \frac{3}{2n}$ would need $2n \ge 2n + 1$, which is never true. A bigger denominator makes $a_n$ *smaller*, so II fails.
**Step:** III: the inequality may even hold for larger $n$, but $\sum \frac{3}{n^2}$ converges, and a convergent benchmark can never prove divergence. Only I works.

---

## Example: proving a series diverges, step by step
:: role=example kp=direct-comparison-test

Show that $\displaystyle\sum_{n=1}^{\infty} \frac{4 + \cos n}{2n+1}$ diverges by the comparison test.

The terms behave like a constant over $n$, which suggests the harmonic series as a benchmark. We follow the four steps.

**Step 1: name the series.** Let $a_n = \dfrac{4 + \cos n}{2n+1}$ and $b_n = \dfrac1n$. Both are positive for every $n \ge 1$, because $4 + \cos n \ge 3 > 0$.

**Step 2: what does the benchmark do?** $\sum b_n = \sum \frac1n$ is the harmonic series, a p-series with $p = 1 \le 1$, so it diverges.

**Step 3: compare the terms.** We want $a_n \ge b_n$ for every $n$. Do it in two moves, replacing each piece by something simpler that is on the correct side:

- the numerator: $4 + \cos n \ge 4 - 1 = 3$;
- the denominator: for $n \ge 1$ we have $2n + 1 \le 3n$ (this is $1 \le n$), so $\dfrac{1}{2n+1} \ge \dfrac{1}{3n}$.

Putting the two together,

$$\frac{4 + \cos n}{2n+1} \ge \frac{3}{2n+1} \ge \frac{3}{3n} = \frac1n.$$

**Step 4: conclude.** Since $0 < b_n \le a_n$ for all $n$ and $\sum b_n$ diverges, the comparison test says $\sum \frac{4 + \cos n}{2n+1}$ **diverges**.

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-4
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{5}{3n-1}$. Which of the following is true?

1. The series converges by the comparison test
2. The series diverges by the comparison test
3. The series is a convergent p-series
4. The series is a divergent p-series
5. The series diverges because $\dfrac{5}{3n-1} \to \infty$

**Correct:** 2

**Solution:**
**Step:** Take $b_n = \frac{5}{3n}$, which is $\frac53$ times the harmonic series, so $\sum b_n$ diverges. The denominator $3n - 1$ is smaller than $3n$, so $\frac{5}{3n-1} \ge \frac{5}{3n}$ for every $n \ge 1$, and both are positive.
**Step:** A larger series than a divergent one diverges, so $S$ diverges by the comparison test (option 2). It is not a p-series itself because of the "$-1$" (option 4), and the terms tend to $0$, not $\infty$ (option 5).

---

:: role=check kp=direct-comparison-test id=direct-comparison-test-lesson-check-4b
? Consider $S = \displaystyle\sum_{n=1}^{\infty} \frac{3n+1}{n^{2}}$. Which of the following is true?

1. The series converges by the comparison test
2. The series is a convergent p-series
3. The series diverges by the comparison test
4. The series is a divergent p-series
5. The series converges because $\dfrac{3n+1}{n^2} \to 0$

**Correct:** 3

**Solution:**
**Step:** Take $b_n = \frac3n$, so $\sum b_n = 3\sum\frac1n$ diverges. Since $3n + 1 \ge 3n$, we get $\frac{3n+1}{n^2} \ge \frac{3n}{n^2} = \frac3n$ for every $n \ge 1$, and both are positive.
**Step:** By the comparison test, $S$ diverges (option 3). The terms do tend to $0$, but as always that does not prove convergence.

---

## The limit comparison test
:: role=tutorial

Inequalities can be fiddly. Take $\sum \frac{1}{n+2}$. It resembles the harmonic series, but $\frac{1}{n+2} \le \frac1n$ points the *wrong way* to prove divergence, and we cannot easily find a divergent series that sits below it. The **limit comparison test** replaces the inequality with a single limit.

Let $a_n > 0$ and $b_n > 0$, and let

$$L = \lim_{n\to\infty} \frac{a_n}{b_n}.$$

> **Limit comparison test.** If $L$ is a **positive, finite** number, then $\sum a_n$ and $\sum b_n$ either both converge or both diverge.

Why it works: if the ratio $\frac{a_n}{b_n}$ settles near $L$, then for large $n$ it sits between $\frac L2$ and $2L$, i.e. $\frac L2\, b_n < a_n < 2L\, b_n$. So $a_n$ is trapped between constant multiples of $b_n$, and the ordinary comparison test applies in both directions. A constant multiple never changes convergence.

How to choose $b_n$: look at what dominates each term for large $n$. Keep the highest power of $n$ in the numerator and in the denominator (for a rational term), or the largest base (for exponentials), and drop the rest. Then simplify to a p-series or a geometric series whose behaviour you know.

Here it is for $\sum \frac{1}{n+2}$. Take $b_n = \frac1n$ and compute the ratio. Putting $n = \infty$ in $\dfrac{n}{n+2}$ gives $\frac{\infty}{\infty}$, which is meaningless, so divide the top and the bottom by $n$:

$$L = \lim_{n\to\infty} \frac{\frac{1}{n+2}}{\frac1n} = \lim_{n\to\infty} \frac{n}{n+2} = \lim_{n\to\infty} \frac{1}{1 + \frac2n} = \frac{1}{1 + 0} = 1.$$

The piece $\frac2n$ tends to $0$ because a fixed number over a growing $n$ shrinks. Since $L = 1$ is positive and finite and $\sum \frac1n$ diverges, $\sum \frac{1}{n+2}$ **diverges**.

---

## Example: limit comparison to show divergence
:: role=example kp=limit-comparison-test

Take $a_n = \dfrac{7n^2 + n}{2n^3 + 5}$ and $b_n = \dfrac1n$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

First, why this $b_n$? For large $n$ the dominant parts of $a_n$ are $\frac{7n^2}{2n^3} = \frac72\cdot\frac1n$. So the series should behave like a multiple of the harmonic series, which diverges. Both $a_n$ and $b_n$ are positive.

Now compute the ratio. Dividing by $\frac1n$ is multiplying by $n$:

$$\frac{a_n}{b_n} = \frac{7n^2 + n}{2n^3 + 5}\cdot n = \frac{7n^3 + n^2}{2n^3 + 5}.$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^3$, the highest power in the denominator:

$$\frac{7n^3 + n^2}{2n^3 + 5} = \frac{7 + \frac1n}{2 + \frac{5}{n^3}}.$$

The pieces $\frac1n$ and $\frac{5}{n^3}$ tend to $0$, so

$$L = \frac{7 + 0}{2 + 0} = \frac72.$$

$L = \frac72$ is positive and finite, so the two series share a fate. Since $\sum b_n = \sum \frac1n$ diverges, $\sum a_n$ **diverges**.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-1
? Take $a_n = \dfrac{3n+1}{4n^2 - n}$ and $b_n = \dfrac1n$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Dividing by $\frac1n$ means multiplying by $n$: $\dfrac{a_n}{b_n} = \dfrac{(3n+1)\,n}{4n^2 - n} = \dfrac{3n^2 + n}{4n^2 - n}$. Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^2$.
**Step:** That gives $\dfrac{3 + \frac1n}{4 - \frac1n}$. As $\frac1n \to 0$ the limit is $L = \dfrac{3+0}{4-0} = \dfrac34$. Since $L$ is positive and finite and $\sum\frac1n$ diverges, $\sum a_n$ diverges too.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-1b
? Take $a_n = \dfrac{\sqrt{n}}{5n+2}$ and $b_n = \dfrac{1}{\sqrt{n}}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Dividing by $\frac{1}{\sqrt n}$ means multiplying by $\sqrt n$: $\dfrac{a_n}{b_n} = \dfrac{\sqrt n\cdot\sqrt n}{5n+2} = \dfrac{n}{5n+2}$. Divide the top and the bottom by $n$ to get $\dfrac{1}{5 + \frac2n}$.
**Step:** As $\frac2n \to 0$, $L = \dfrac{1}{5+0} = \dfrac15$. It is positive and finite, and $\sum \frac{1}{\sqrt n}$ is a p-series with $p = \frac12 \le 1$, which diverges, so $\sum a_n$ diverges.

---

## Example: limit comparison to show convergence
:: role=example kp=limit-comparison-test

Take $a_n = \dfrac{n+2}{n^4 + 3n}$ and $b_n = \dfrac{1}{n^3}$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

The dominant parts are $\frac{n}{n^4} = \frac{1}{n^3}$, which is a p-series with $p = 3 > 1$, so we expect convergence.

Multiply by $n^3$ (dividing by $\frac1{n^3}$):

$$\frac{a_n}{b_n} = \frac{n+2}{n^4 + 3n}\cdot n^3 = \frac{n^4 + 2n^3}{n^4 + 3n}.$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n^4$:

$$\frac{n^4 + 2n^3}{n^4 + 3n} = \frac{1 + \frac2n}{1 + \frac{3}{n^3}}.$$

Both $\frac2n$ and $\frac{3}{n^3}$ tend to $0$, so $L = \dfrac{1 + 0}{1 + 0} = 1$.

$L = 1$ is positive and finite, and $\sum \frac1{n^3}$ converges. So $\sum a_n$ **converges**.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-2
? Take $a_n = \dfrac{1}{3n^2 + n}$ and $b_n = \dfrac{1}{n^2}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Multiply by $n^2$: $\dfrac{a_n}{b_n} = \dfrac{n^2}{3n^2 + n}$. Divide the top and the bottom by $n^2$ to get $\dfrac{1}{3 + \frac1n}$.
**Step:** As $\frac1n \to 0$, $L = \dfrac{1}{3+0} = \dfrac13$. It is positive and finite and $\sum \frac{1}{n^2}$ converges ($p = 2$), so $\sum a_n$ converges.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-2b
? Take $a_n = \dfrac{2n+1}{n^3 + 4}$ and $b_n = \dfrac{1}{n^2}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 2

**Solution:**
**Step:** Multiply by $n^2$: $\dfrac{a_n}{b_n} = \dfrac{(2n+1)\,n^2}{n^3 + 4} = \dfrac{2n^3 + n^2}{n^3 + 4}$. Divide the top and the bottom by $n^3$ to get $\dfrac{2 + \frac1n}{1 + \frac{4}{n^3}}$.
**Step:** The pieces $\frac1n$ and $\frac4{n^3}$ tend to $0$, so $L = \dfrac{2+0}{1+0} = 2$. It is positive and finite and $\sum \frac1{n^2}$ converges, so $\sum a_n$ converges.

---

## Example: limit comparison with a geometric benchmark
:: role=example kp=limit-comparison-test

Take $a_n = \dfrac{2\cdot 5^n + 3}{3\cdot 7^n + 1}$ and $b_n = \left(\dfrac57\right)^n$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

The largest bases are $5$ on top and $7$ on the bottom, so $a_n$ behaves like $\frac{2\cdot 5^n}{3\cdot 7^n} = \frac23\left(\frac57\right)^n$. That is a geometric series with ratio $\frac57$ and $\left|\frac57\right| < 1$, so we expect convergence.

Compute the ratio by multiplying by $\frac{7^n}{5^n}$:

$$\frac{a_n}{b_n} = \frac{2\cdot 5^n + 3}{3\cdot 7^n + 1}\cdot\frac{7^n}{5^n}.$$

Handle each base separately. On the top divide by $5^n$, and on the bottom divide by $7^n$:

$$\frac{2\cdot 5^n + 3}{5^n} = 2 + \frac{3}{5^n}, \qquad \frac{7^n}{3\cdot 7^n + 1} = \frac{1}{3 + \frac{1}{7^n}}.$$

Now $\frac{3}{5^n} \to 0$ and $\frac{1}{7^n} \to 0$, because $5^n$ and $7^n$ grow without bound. So

$$L = \frac{2 + 0}{3 + 0} = \frac23.$$

$L = \frac23$ is positive and finite, and $\sum \left(\frac57\right)^n$ converges (geometric with $|r| < 1$). So $\sum a_n$ **converges**.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-3
? Take $a_n = \dfrac{9}{3^n + 4}$ and $b_n = \dfrac{1}{3^n}$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 9

**Solution:**
**Step:** Multiply by $3^n$: $\dfrac{a_n}{b_n} = \dfrac{9\cdot 3^n}{3^n + 4}$. Divide the top and the bottom by $3^n$ to get $\dfrac{9}{1 + \frac{4}{3^n}}$.
**Step:** Since $3^n$ grows without bound, $\frac{4}{3^n} \to 0$ and $L = \dfrac{9}{1+0} = 9$. It is positive and finite, and $\sum \frac{1}{3^n}$ is geometric with ratio $\frac13$, so it converges. Hence $\sum a_n$ converges.

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-3b
? Take $a_n = \dfrac{4\cdot 3^n + 1}{2^n + 5}$ and $b_n = \left(\dfrac32\right)^n$. Find $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$.

**Answer:** 4

**Solution:**
**Step:** Multiply by $\frac{2^n}{3^n}$: $\dfrac{a_n}{b_n} = \dfrac{4\cdot 3^n + 1}{2^n + 5}\cdot\dfrac{2^n}{3^n}$. On the top divide by $3^n$, and on the bottom divide by $2^n$: this gives $\dfrac{4 + \frac{1}{3^n}}{1 + \frac{5}{2^n}}$.
**Step:** Both $\frac1{3^n}$ and $\frac{5}{2^n}$ tend to $0$, so $L = \dfrac{4+0}{1+0} = 4$. It is positive and finite, and $\sum\left(\frac32\right)^n$ is geometric with $r = \frac32 > 1$, so it diverges. Hence $\sum a_n$ diverges.

---

## One-sided versions of the limit comparison test
:: role=tutorial

Sometimes the ratio $L = \lim \frac{a_n}{b_n}$ is not a positive finite number. Two edge cases still give information, but only in **one direction** each:

- If $L = 0$ and $\sum b_n$ **converges**, then $\sum a_n$ converges. The terms $a_n$ are eventually tiny compared to $b_n$, so they sit below a convergent series.
- If $L = \infty$ and $\sum b_n$ **diverges**, then $\sum a_n$ diverges. The terms $a_n$ are eventually huge compared to $b_n$, so they sit above a divergent series.

The other two combinations prove nothing. If $L = 0$ but $\sum b_n$ diverges, then $a_n$ is smaller than a divergent series and may do either. If $L = \infty$ but $\sum b_n$ converges, then $a_n$ is bigger than a convergent series and may do either. The test names which kind of benchmark you need: for $L = 0$, a convergent one; for $L = \infty$, a divergent one.

---

## Example: a ratio that tends to infinity
:: role=example kp=limit-comparison-test

Take $a_n = \dfrac{\sqrt[3]{n}}{n+4}$ and $b_n = \dfrac1n$. Find $L = \displaystyle\lim_{n\to\infty} \frac{a_n}{b_n}$ and decide whether $\displaystyle\sum_{n=1}^{\infty} a_n$ converges.

Multiply by $n$ (dividing by $\frac1n$) and combine the powers of $n$ on top, $n\cdot n^{1/3} = n^{4/3}$:

$$\frac{a_n}{b_n} = \frac{n^{1/3}}{n+4}\cdot n = \frac{n^{4/3}}{n+4}.$$

Putting $n = \infty$ gives $\frac{\infty}{\infty}$, so divide the top and the bottom by $n$. On top, $\frac{n^{4/3}}{n} = n^{1/3}$:

$$\frac{n^{4/3}}{n+4} = \frac{n^{1/3}}{1 + \frac4n}.$$

The bottom tends to $1 + 0 = 1$, while the top $n^{1/3}$ grows without bound. So $L = \infty$.

The ratio is infinite, so $a_n$ is much bigger than $b_n = \frac1n$. The benchmark $\sum \frac1n$ **diverges**, which is exactly the case the one-sided test covers, so $\sum a_n$ **diverges**. (Check with the p-series test: $a_n$ behaves like $n^{1/3 - 1} = n^{-2/3}$, with $p = \frac23 \le 1$.)

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-4
? Take $a_n = \dfrac{\ln n}{n^3}$ for $n \ge 2$ and $b_n = \dfrac{1}{n^2}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\sum a_n$ converges. Which is correct?

1. $L = 0$ and the series diverges
2. $L = 0$ and the series converges
3. $L = \infty$ and the series converges
4. $L = \infty$ and the series diverges
5. $L = 1$ and the series converges

**Correct:** 2

**Solution:**
**Step:** Multiply by $n^2$: $\dfrac{a_n}{b_n} = \dfrac{\ln n}{n^3}\cdot n^2 = \dfrac{\ln n}{n}$. A power of $n$ outgrows a logarithm, so $\dfrac{\ln n}{n} \to 0$ and $L = 0$.
**Step:** With $L = 0$, the benchmark has to be a convergent series, and $\sum \frac{1}{n^2}$ is (p-series, $p = 2 > 1$). So $\sum a_n$ converges (option 2).

---

:: role=check kp=limit-comparison-test id=limit-comparison-test-lesson-check-4b
? Take $a_n = \dfrac{n+1}{5^{\,n}(n^2+2)}$ and $b_n = \dfrac{1}{5^{\,n}}$. Calculate $L = \displaystyle\lim_{n\to\infty} \dfrac{a_n}{b_n}$ and decide whether $\sum a_n$ converges. Which is correct?

1. $L = 1$ and the series diverges
2. $L = 0$ and the series diverges
3. $L = 0$ and the series converges
4. $L = \infty$ and the series diverges
5. $L = \infty$ and the series converges

**Correct:** 3

**Solution:**
**Step:** Multiply by $5^n$ so the exponentials cancel: $\dfrac{a_n}{b_n} = \dfrac{n+1}{n^2+2}$. Divide the top and the bottom by $n^2$ to get $\dfrac{\frac1n + \frac1{n^2}}{1 + \frac{2}{n^2}}$, which tends to $\dfrac{0+0}{1+0} = 0$, so $L = 0$.
**Step:** With $L = 0$ we need a convergent benchmark, and $\sum \frac{1}{5^n}$ is geometric with ratio $\frac15$, so it converges. Therefore $\sum a_n$ converges (option 3).

---

# Lesson: recap
:: id=comparison-tests-recap minutes=6

## Direct comparison
:: role=tutorial

For positive terms: if $a_n \le b_n$ for all $n$ and $\sum b_n$ converges, then $\sum a_n$ converges. If $a_n \ge b_n$ for all $n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges. The benchmark must be of the right kind (convergent above, divergent below) and the inequality must hold for every $n$, with a stated reason.

---

## Direct comparison: a fresh example
:: role=example kp=direct-comparison-test

Does $\displaystyle\sum_{n=1}^{\infty} \frac{\cos^2 n}{n^{2}+1}$ converge? Since $0 \le \cos^2 n \le 1$, we get $\dfrac{\cos^2 n}{n^2+1} \le \dfrac{1}{n^2+1} \le \dfrac{1}{n^2}$, and $\sum\frac1{n^2}$ converges ($p = 2$). So the series converges by comparison.

---

## Limit comparison
:: role=tutorial

For positive $a_n, b_n$ let $L = \lim \frac{a_n}{b_n}$. If $0 < L < \infty$, the series converge or diverge together. If $L = 0$ and $\sum b_n$ converges, then $\sum a_n$ converges. If $L = \infty$ and $\sum b_n$ diverges, then $\sum a_n$ diverges. Choose $b_n$ from the dominant parts, and always show how $L$ is taken: divide the top and the bottom by the highest power, or by the largest exponential.

---

## Limit comparison: a fresh example
:: role=example kp=limit-comparison-test

Decide $\displaystyle\sum_{n=1}^{\infty} \frac{n+1}{n^2+3}$ using $b_n = \dfrac1n$. Multiply by $n$: $\dfrac{a_n}{b_n} = \dfrac{n^2+n}{n^2+3} = \dfrac{1 + \frac1n}{1 + \frac3{n^2}} \to \dfrac{1+0}{1+0} = 1$. Since $L = 1$ is positive and finite and $\sum\frac1n$ diverges, the series diverges.
