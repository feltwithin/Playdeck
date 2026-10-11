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
---

# Lesson: full
:: id=geometric-series-lesson minutes=24 title="Infinite geometric series"

## Finding the ratio and the first term
:: role=tutorial

A **geometric series** multiplies by the same number at every step. Writing it with the index starting at $n = 1$,

$$a_1 + a_1 r + a_1 r^{2} + \cdots = \sum_{n=1}^{\infty} a_1 r^{\,n-1}.$$

The number $a_1$ is called the **first term**, and the constant factor $r$ is the **common ratio**. You find $r$ by dividing any term by the one before it:

$$r = \frac{a_2}{a_1} = \frac{a_3}{a_2} = \cdots$$

Two conventions matter. First, if the index starts somewhere other than $1$, the "first term" is the term at that starting index — for $\sum_{n=3}^{\infty} 4(0.5)^{n}$ the first term is $4(0.5)^3$, not $4$. Second, a geometric series can be rewritten with the exponent on $n$ alone:

$$a_1 r^{\,n-1} = a_1 r^{-1}\,r^{\,n} = \frac{a_1}{r}\,r^{\,n},$$

so the same series is also $\sum_{n=1}^{\infty} c\,r^{\,n}$ with $c = a_1/r$. Which form to use is just a matter of convenience.

---

## Example: a list of terms into sigma notation
:: role=example kp=geometric-series-sigma-notation

Write $-\dfrac{4}{5} + \dfrac{4}{25} - \dfrac{4}{125} + \cdots$ in the form $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$.

The series is geometric because each term is the previous one times $-\dfrac15$. Check with the first two:

$$r = \frac{a_2}{a_1} = \frac{\,\frac{4}{25}\,}{-\frac45} = \frac{4}{25}\cdot\frac{5}{-4} = -\frac15.$$

The first term is $a_1 = -\dfrac45$. To get the exponent on $n$ alone, rewrite $a_1 r^{\,n-1} = \left(\dfrac{a_1}{r}\right) r^{\,n}$:

$$c = \frac{a_1}{r} = \frac{-\frac45}{-\frac15} = \frac45 \cdot 5 = 4.$$

So the series is $\displaystyle\sum_{n=1}^{\infty} 4\left(-\frac15\right)^{n}$. (Check: at $n = 1$ this gives $4\left(-\frac15\right) = -\frac45$, the first term.)

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-1
? The series $3 - \dfrac{3}{4} + \dfrac{3}{16} - \cdots$ can be written as $\displaystyle\sum_{n=1}^{\infty} c\left(-\frac14\right)^{n}$. Find $c$.

**Answer:** -12

**Solution:**
**Step:** The ratio is $r = \frac{-3/4}{3} = -\frac14$ , while the first term is $3$, so $c = \frac{a_1}{r} = \frac{3}{-1/4} = -12$.

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-1b
? The series $27 - 9 + 3 - \cdots$ can be written as $\displaystyle\sum_{n=1}^{\infty} c\left(-\frac13\right)^{n}$. Find $c$.

**Answer:** -81

**Solution:**
**Step:** The ratio is $r = \frac{-9}{27} = -\frac13$ and $a_1 = 27$, so $c = \frac{27}{-1/3} = -81$.

---

## Example: from a first term and a ratio
:: role=example kp=geometric-series-sigma-notation

A sequence has $a_1 = -12$ and $\dfrac{a_{n+1}}{a_n} = \dfrac14$ for every $n \ge 1$. Write its sum to infinity in the form $\displaystyle\sum_{n=1}^{\infty} c\,r^{\,n}$.

A constant ratio between consecutive terms means the sequence is geometric, with

$$a_1 = -12, \qquad r = \frac14.$$

The general term is $a_1 r^{\,n-1} = -12\left(\dfrac14\right)^{n-1}$. Putting the exponent on $n$ alone:

$$a_1 r^{\,n-1} = \frac{a_1}{r}\,r^{\,n} = \frac{-12}{\frac14}\left(\frac14\right)^{n} = -48\left(\frac14\right)^{n}.$$

So the sum to infinity is $\displaystyle\sum_{n=1}^{\infty} -48\left(\frac14\right)^{n}$.

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-2
? A sequence has $a_1 = -5$ and $\dfrac{a_{n+1}}{a_n} = \dfrac35$ for every $n \ge 1$. Its sum to infinity has the form $\displaystyle\sum_{n=1}^{\infty} c\left(\frac35\right)^{n}$. Find $c$.

**Answer:** -\frac{25}{3}

**Solution:**
**Step:** With $a_1 = -5$ and $r = \frac35$, $c = \frac{a_1}{r} = -5 \cdot \frac53 = -\frac{25}{3}$.

---

:: role=check kp=geometric-series-sigma-notation id=geometric-series-sigma-notation-lesson-check-2b
? A sequence has $a_1 = 14$ and $\dfrac{a_{n+1}}{a_n} = \dfrac17$ for every $n \ge 1$. Its sum to infinity has the form $\displaystyle\sum_{n=1}^{\infty} c\left(\frac17\right)^{n}$. Find $c$.

**Answer:** 98

**Solution:**
**Step:** With $a_1 = 14$ and $r = \frac17$, $c = \frac{14}{1/7} = 98$.

---

## The sum of an infinite geometric series
:: role=tutorial

The sum of a series is the limit of its partial sums, so start from the finite geometric sum you already know. Adding the first $n$ terms gives

$$S_n = a_1 + a_1 r + a_1 r^{2} + \cdots + a_1 r^{\,n-1} = a_1\,\frac{1 - r^{\,n}}{1 - r}, \qquad r \ne 1.$$

Everything now turns on one question: what happens to $r^{\,n}$ as $n$ grows?

- **If $|r| < 1$**, each step multiplies the size of $r^{\,n}$ by the same number below $1$, so $|r|^{\,n}$ shrinks towards $0$. Therefore

$$S_{\infty} = \lim_{n\to\infty} a_1\,\frac{1 - r^{\,n}}{1 - r} = a_1\,\frac{1 - 0}{1 - r} = \frac{a_1}{1 - r}.$$

- **If $|r| > 1$**, then $|r|^{\,n}$ grows without bound, so $S_n = a_1\frac{1-r^n}{1-r}$ does not settle on a finite number and the series diverges.

- **If $r = 1$**, every term equals $a_1$, so $S_n = n\,a_1$ grows without bound and the series diverges.

- **If $r = -1$**, the terms alternate $a_1, -a_1, a_1, \dots$, so the partial sums alternate $a_1, 0, a_1, 0, \dots$. They keep returning to two values that are $|a_1|$ apart, so they never settle near one number and the series diverges.

So the formula

$$S_{\infty} = \frac{a_1}{1 - r}, \qquad \text{valid exactly when } |r| < 1,$$

is a limit statement, and the condition is not optional. For an index starting at $n = k$ instead of $n = 1$, the same formula works with the first term $a_k$ in place of $a_1$. In every case $S_n$ means the sum of the first $n$ terms of the series, wherever its index starts.

---

## Example: summing a series with fractions
:: role=example kp=infinite-geometric-sum

Find the sum of $2 - \dfrac12 + \dfrac18 - \cdots$.

The ratio is $r = \dfrac{-1/2}{2} = -\dfrac14$, and $|r| = \frac14 < 1$, so the series converges. To see what it converges to, look at the partial sums. With $a_1 = 2$,

$$S_n = 2\,\frac{1 - \left(-\frac14\right)^n}{1 - \left(-\frac14\right)}.$$

Each step multiplies the size of $\left(-\frac14\right)^n$ by $\frac14$, so $\left(-\frac14\right)^n \to 0$ as $n$ grows. Taking the limit,

$$S_{\infty} = \lim_{n\to\infty} S_n = \frac{2\left(1 - 0\right)}{1 - \left(-\frac14\right)} = \frac{2}{\frac54} = 2 \cdot \frac45 = \frac85.$$

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-1
? Find the sum of $5 - \dfrac53 + \dfrac59 - \cdots$. Give an exact fraction.

**Answer:** \frac{15}{4}

**Solution:**
**Step:** Here $a_1 = 5$ and $r = -\frac13$, so $|r| < 1$ and the partial sums settle. Those sums are

$$S_n = 5\cdot\frac{1-\left(-\frac13\right)^n}{1+\frac13}.$$

**Step:** The only part that changes with $n$ is $\left(-\frac13\right)^n$, which tends to $0$ because each step multiplies its size by $\frac13$.
**Step:** Hence $S_n \to 5\cdot\frac{1-0}{\frac43} = \frac{15}{4}$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-1b
? Find the sum of $1 - \dfrac34 + \dfrac{9}{16} - \cdots$. Give an exact fraction.

**Answer:** \frac{4}{7}

**Solution:**
**Step:** Here $a_1 = 1$ and $r = -\frac34$, so $|r| < 1$. The partial sums are $S_n = \frac{1-\left(-\frac34\right)^n}{1+\frac34}$, and $\left(-\frac34\right)^n \to 0$ since each step multiplies the size by $\frac34$; hence $S_n \to \frac{1-0}{\frac74} = \frac47$.

---

## Example: summing a series written with decimals
:: role=example kp=infinite-geometric-sum

Find the sum of $0.4 + 0.1 + 0.025 + \cdots$.

Divide the second term by the first to get the ratio:

$$r = \frac{0.1}{0.4} = 0.25.$$

Since $|0.25| < 1$, the series converges. Its partial sums are

$$S_n = 0.4\,\frac{1 - 0.25^{\,n}}{1 - 0.25},$$

and $0.25^{\,n} \to 0$ because each step multiplies the size by $0.25$. Hence

$$\lim_{n\to\infty} S_n = \frac{0.4\left(1 - 0\right)}{0.75} = \frac{0.4}{0.75} = \frac{40}{75} = \frac{8}{15}.$$

Working in fractions avoids decimal slips: $0.4 = \frac25$ and $0.75 = \frac34$, so $S_{\infty} = \frac25 \cdot \frac43 = \frac{8}{15}$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-2
? Find the sum of $0.6 + 0.15 + 0.0375 + \cdots$. Give an exact fraction.

**Answer:** \frac{4}{5}

**Solution:**
**Step:** The ratio is $r = \frac{0.15}{0.6} = 0.25$ and $a_1 = 0.6$. The partial sums are $S_n = 0.6\cdot\frac{1-0.25^n}{1-0.25}$, and $0.25^n \to 0$ because $|r|<1$, so $S_n \to \frac{0.6}{0.75} = \frac{60}{75} = \frac45$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-2b
? Find the sum of $0.8 + 0.2 + 0.05 + \cdots$. Give an exact fraction.

**Answer:** \frac{16}{15}

**Solution:**
**Step:** The ratio is $r = \frac{0.2}{0.8} = 0.25$ and $a_1 = 0.8$. With $S_n = 0.8\cdot\frac{1-0.25^n}{1-0.25}$ and $0.25^n \to 0$, the partial sums settle at $\frac{0.8}{0.75} = \frac{80}{75} = \frac{16}{15}$.

---

## Example: summing from two of the terms
:: role=example kp=infinite-geometric-sum

A geometric series has first term $3$ and fourth term $\dfrac38$. Find its sum to infinity.

Start by finding $r$. In a geometric sequence $a_n = a_m r^{\,n-m}$, so with $n = 4$, $m = 1$:

$$r^{3} = \frac{a_4}{a_1} = \frac{\frac38}{3} = \frac18 \quad\Longrightarrow\quad r = \frac12.$$

Since $|r| < 1$ the series converges. Its partial sums are

$$S_n = 3\,\frac{1 - \left(\frac12\right)^n}{1 - \frac12},$$

and $\left(\frac12\right)^n \to 0$ because each step halves it. Therefore

$$S_{\infty} = \lim_{n\to\infty} S_n = \frac{3\left(1 - 0\right)}{\frac12} = 6.$$

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-3
? A geometric series has first term $4$ and third term $1$ (positive ratio). Find its sum to infinity.

**Answer:** 8

**Solution:**
**Step:** $r^2 = \frac14$ with $r > 0$ gives $r = \frac12$, so $|r| < 1$. The partial sums are $S_n = 4\cdot\frac{1-\left(\frac12\right)^n}{1-\frac12}$, and $\left(\frac12\right)^n \to 0$, so $S_n \to 4\cdot\frac{1-0}{\frac12} = 8$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-3b
? A geometric series has first term $6$ and fourth term $\dfrac34$. Find its sum to infinity.

**Answer:** 12

**Solution:**
**Step:** $r^3 = \frac{3/4}{6} = \frac18$, so $r = \frac12$ and $|r| < 1$. Since $S_n = 6\cdot\frac{1-\left(\frac12\right)^n}{1-\frac12}$ and $\left(\frac12\right)^n \to 0$, the partial sums settle at $6\cdot\frac{1}{\frac12} = 12$.

---

## Example: a sum from the first term and the ratio
:: role=example kp=infinite-geometric-sum

A geometric series has $a_1 = -3$ and common ratio $r = -0.5$. Evaluate its sum to infinity.

The ratio satisfies $|r| = 0.5 < 1$, so the series converges. Its partial sums are

$$S_n = -3\,\frac{1 - (-0.5)^{\,n}}{1 - (-0.5)},$$

and $(-0.5)^{\,n} \to 0$ since each step halves the magnitude. Hence

$$S_{\infty} = \lim_{n\to\infty} S_n = \frac{-3\left(1 - 0\right)}{1.5} = -2.$$

Check the sign: the first term is $-3$, and the later terms $1.5, -0.75, \dots$ pull the total back up only part of the way, so a negative sum of $-2$ makes sense.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-4
? A geometric series has $a_1 = 5$ and common ratio $r = \dfrac25$. Evaluate its sum to infinity. Give an exact fraction.

**Answer:** \frac{25}{3}

**Solution:**
**Step:** Here $a_1 = 5$ and $r = \frac25$. The partial sums are $S_n = 5\cdot\frac{1-\left(\frac25\right)^n}{1-\frac25}$; since $|r| < 1$ we get $\left(\frac25\right)^n \to 0$, so $S_n \to 5\cdot\frac{1}{\frac35} = \frac{25}{3}$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-4b
? A geometric series has $a_1 = -4$ and common ratio $r = -0.75$. Evaluate its sum to infinity. Give an exact fraction.

**Answer:** -\frac{16}{7}

**Solution:**
**Step:** Here $a_1 = -4$ and $r = -0.75$, whose magnitude is below $1$. The partial sums are $S_n = -4\cdot\frac{1-(-0.75)^n}{1+0.75}$; since $(-0.75)^n \to 0$, $S_n \to -4\cdot\frac{1}{1.75} = -\frac{16}{7}$.

---

## Example: a sum given in sigma notation
:: role=example kp=infinite-geometric-sum

Evaluate $\displaystyle\sum_{n=1}^{\infty} 4(0.25)^{n}$.

Read the two ingredients off the series. The first term is the $n = 1$ term:

$$a_1 = 4(0.25)^{1} = 1,$$

and dividing one term by the previous one leaves $r = 0.25$. Since $|0.25| < 1$, the partial sums settle:

$$S_n = 1\cdot\frac{1 - 0.25^{\,n}}{1 - 0.25},$$

and $0.25^{\,n} \to 0$, so $S_n \to \frac{1 - 0}{0.75} = \frac{1}{0.75} = \frac43$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-5
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 2(0.4)^{n}$. Give an exact fraction.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** $a_1 = 2(0.4) = 0.8$ and $r = 0.4$. The partial sums are $S_n = 0.8\cdot\frac{1-0.4^n}{1-0.4}$, and $0.4^n \to 0$ because $|r| < 1$, so $S_n \to \frac{0.8}{0.6} = \frac43$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-5b
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 6\left(\frac15\right)^{n}$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Here $a_1 = 6\left(\frac15\right) = \frac65$ and $r = \frac15$. With $S_n = \frac65\cdot\frac{1-\left(\frac15\right)^n}{1-\frac15}$ and $\left(\frac15\right)^n \to 0$, the partial sums settle at $\frac{6/5}{4/5} = \frac32$.

---

## Example: a sum whose index starts later
:: role=example kp=infinite-geometric-sum

Evaluate $\displaystyle\sum_{n=2}^{\infty} \left(\frac34\right)^{n}$.

The index starts at $n = 2$, so the first term is $a_2$, not $a_1$. Its value is

$$a_2 = \left(\frac34\right)^{2} = \frac{9}{16},$$

and the ratio is $r = \frac34$. Adding the first $n$ terms, starting from $a_2$, gives

$$S_n = \frac{9}{16}\,\frac{1 - \left(\frac34\right)^n}{1 - \frac34},$$

and $\left(\frac34\right)^n \to 0$ because each step multiplies the size by $\frac34$. Therefore

$$S_{\infty} = \lim_{n\to\infty} S_n = \frac{\frac{9}{16}}{\frac14} = \frac{9}{16}\cdot 4 = \frac94.$$

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-6
? Evaluate $\displaystyle\sum_{n=3}^{\infty} \left(\frac12\right)^{n}$. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The index starts at $3$, so the first term is $a_3 = \left(\frac12\right)^3 = \frac18$, and $r = \frac12$. Then $S_n = \frac18\cdot\frac{1-\left(\frac12\right)^n}{1-\frac12}$, and $\left(\frac12\right)^n \to 0$, so $S_n \to \frac{1/8}{1/2} = \frac14$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-6b
? Evaluate $\displaystyle\sum_{n=2}^{\infty} \left(\frac13\right)^{n}$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The first term is $a_2 = \left(\frac13\right)^2 = \frac19$ and $r = \frac13$. With $S_n = \frac19\cdot\frac{1-\left(\frac13\right)^n}{1-\frac13}$ and $\left(\frac13\right)^n \to 0$, the partial sums settle at $\frac{1/9}{2/3} = \frac16$.

---

## Example: a sum in non-standard form
:: role=example kp=infinite-geometric-sum

Evaluate $\displaystyle\sum_{n=2}^{\infty} 6\left(\frac13\right)^{2n}$.

The exponent $2n$ is not $n$, so the ratio is not $\frac13$. Compute two neighbouring terms to see what it is:

$$a_2 = 6\left(\frac13\right)^{4} = \frac{6}{81} = \frac{2}{27}, \qquad a_3 = 6\left(\frac13\right)^{6} = \frac{6}{729} = \frac{2}{243}.$$

Divide them:

$$r = \frac{a_3}{a_2} = \frac{2/243}{2/27} = \frac{2}{243}\cdot\frac{27}{2} = \frac{1}{9}.$$

Since $|r| = \frac19 < 1$, the series converges with first term $a_2 = \frac{2}{27}$. Its partial sums are

$$S_n = \frac{2}{27}\,\frac{1 - \left(\frac19\right)^n}{1 - \frac19},$$

and $\left(\frac19\right)^n \to 0$, so

$$S_{\infty} = \lim_{n\to\infty} S_n = \frac{\frac{2}{27}}{\frac89} = \frac{2}{27}\cdot\frac{9}{8} = \frac{1}{12}.$$

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-7
? Evaluate $\displaystyle\sum_{n=2}^{\infty} 8\left(\frac14\right)^{2n}$. Give an exact fraction.

**Answer:** \frac{1}{30}

**Solution:**
**Step:** The exponent $2n$ makes the ratio $\left(\frac14\right)^2 = \frac1{16}$, while the first term is $a_2 = 8\left(\frac14\right)^4 = \frac1{32}$.
**Step:** So $S_n = \frac1{32}\cdot\frac{1-\left(\frac1{16}\right)^n}{1-\frac1{16}}$, and $\left(\frac1{16}\right)^n \to 0$ because each step divides the size by $16$.
**Step:** The partial sums therefore settle at $\frac{1/32}{15/16} = \frac1{30}$.

---

:: role=check kp=infinite-geometric-sum id=infinite-geometric-sum-lesson-check-7b
? Evaluate $\displaystyle\sum_{n=1}^{\infty} 5\left(\frac12\right)^{3n}$. Give an exact fraction.

**Answer:** \frac{5}{7}

**Solution:**
**Step:** The ratio is $\left(\frac12\right)^3 = \frac18$ , while the first term is $a_1 = 5\left(\frac12\right)^3 = \frac58$. With $S_n = \frac58\cdot\frac{1-\left(\frac18\right)^n}{1-\frac18}$ and $\left(\frac18\right)^n \to 0$, the partial sums settle at $\frac{5/8}{7/8} = \frac57$.

---

## When a geometric series converges
:: role=tutorial

Everything depends on the size of $r$:

- $|r| < 1$: the partial sums $S_n = a_1\dfrac{1-r^{\,n}}{1-r}$ settle, because $r^{\,n} \to 0$. The series **converges** to $\dfrac{a_1}{1-r}$.
- $|r| \ge 1$: the size $|r|^{\,n}$ never drops below $1$, so the partial sums do not settle. When $|r| > 1$, $r^{\,n}$ grows without bound and so does $S_n$; when $r = 1$, $S_n = n\,a_1$; when $r = -1$, $S_n$ flips between $a_1$ and $0$. The series **diverges**. No sum exists, and the formula $a_1/(1-r)$ must not be used.

Two traps to watch. A ratio written as a power, such as $\left(\frac12\right)^{4n}$, has ratio $\left(\frac12\right)^{4} = \frac{1}{16}$, not $\frac12$. And a series like $\sum \frac{9^n}{3^{n+2}}$ is geometric only after you combine the powers: $\frac{9^n}{3^{n+2}} = \frac19 \cdot 3^{n}$, so $r = 3$.

---

## Example: convergence from sigma notation
:: role=example kp=geometric-series-convergence

Does $\displaystyle\sum_{n=1}^{\infty} 7\left(\frac14\right)^{n+2}$ converge or diverge?

The exponent is $n+2$, but consecutive terms still differ by one factor of $\frac14$. Test it directly with the first two terms:

$$a_1 = 7\left(\frac14\right)^{3} = \frac{7}{64}, \qquad a_2 = 7\left(\frac14\right)^{4} = \frac{7}{256},$$

$$r = \frac{a_2}{a_1} = \frac{7/256}{7/64} = \frac{1}{4}.$$

Since $|r| = \frac14 < 1$, the partial sums $S_n = a_1\dfrac{1-\left(\frac14\right)^n}{1-\frac14}$ settle: $\left(\frac14\right)^n \to 0$ as $n$ grows, so the series **converges**.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-1
? Does $\displaystyle\sum_{n=1}^{\infty} 9\left(\frac15\right)^{n+1}$ converge or diverge?

1. Converges, because $|r| = \frac15 < 1$
2. Diverges, because $|r| = \frac15 < 1$
3. Diverges, because the terms never reach $0$
4. Converges, because $9 > 0$
5. Inconclusive

**Correct:** 1

**Solution:**
**Step:** The shift in the exponent changes where the series begins, not the ratio: $r = \frac15$, whose size is below $1$, so the series converges.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-1b
? Does $\displaystyle\sum_{n=1}^{\infty} 4\left(3\right)^{n+1}$ converge or diverge?

1. Converges, because $|r| = 3 \ge 1$
2. Diverges, because $|r| = 3 \ge 1$
3. Converges, because the first term is positive
4. Inconclusive
5. Diverges, because $4 > 1$

**Correct:** 2

**Solution:**
**Step:** The terms grow by a factor of $3$ each step, so $|r| = 3 \ge 1$ and the series diverges.

---

## Example: convergence with a later starting index
:: role=example kp=geometric-series-convergence

Does $\displaystyle\sum_{n=0}^{\infty} 2\left(\frac52\right)^{n}$ converge or diverge?

Here the index starts at $n = 0$, so the first term is the $n = 0$ term, $2\left(\frac52\right)^0 = 2$, and the next is $2\left(\frac52\right)^1 = 5$. The ratio is

$$r = \frac{5}{2}.$$

Since $|r| = 2.5 \ge 1$, the partial sums are

$$S_n = 2\,\frac{1 - \left(\frac52\right)^n}{1 - \frac52} = \frac43\left(\left(\tfrac52\right)^n - 1\right),$$

and $\left(\frac52\right)^n$ grows without bound because each step multiplies it by $2.5$. So $S_n$ has no finite limit and the series **diverges**. Starting the index at $0$ does not change the ratio.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-2
? Does $\displaystyle\sum_{n=0}^{\infty} 3\left(\frac65\right)^{n}$ converge or diverge?

1. Converges, because $|r| = \frac65 \ge 1$
2. Converges, because the first term is positive
3. Diverges, because $|r| = \frac65 \ge 1$
4. Inconclusive
5. Diverges, because the first term is $3$

**Correct:** 3

**Solution:**
**Step:** The ratio is $\frac65$, whose size is at least $1$, so the terms grow and the series diverges.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-2b
? Does $\displaystyle\sum_{n=3}^{\infty} \left(\frac16\right)^{n}$ converge or diverge?

1. Converges, because $|r| = \frac16 < 1$
2. Diverges, because $|r| = \frac16 < 1$
3. Diverges, because the series starts late
4. Inconclusive
5. Converges, because the first term is small

**Correct:** 1

**Solution:**
**Step:** The ratio is $\frac16$, whose size is below $1$, so the terms shrink to $0$ and the series converges despite starting at $n = 3$.

---

## Example: sorting several series into convergent and divergent
:: role=example kp=geometric-series-convergence

Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} 3(-2)^{n}$

II. $\displaystyle\sum_{n=4}^{\infty} 18\left(\frac12\right)^{3n}$

III. $\displaystyle\sum_{n=0}^{\infty} \frac{9^{n}}{3^{\,n+2}}$

Take them one at a time.

**I.** The ratio is $r = -2$, so $|r| = 2 \ge 1$: divergent.

**II.** The exponent $3n$ means each step multiplies by $\left(\frac12\right)^3 = \frac18$, so $r = \frac18$. Since $|r| < 1$ we have $\left(\frac18\right)^n \to 0$, so the partial sums settle: convergent.

**III.** Combine the powers: $\dfrac{9^n}{3^{n+2}} = \dfrac{9^n}{9\cdot 3^{n}} = \dfrac19\cdot 3^{n}$, so $r = 3$. Here $|r|^{\,n}$ grows, so the partial sums grow without bound: divergent.

Only series **II** converges.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-3
? Which of the series below converge?

I. $\displaystyle\sum_{n=1}^{\infty} 2(-4)^{n}$

II. $\displaystyle\sum_{n=6}^{\infty} 8\left(\frac12\right)^{5n}$

III. $\displaystyle\sum_{n=0}^{\infty} \frac{8^{n}}{2^{\,n+3}}$

1. II only
2. I only
3. I and II only
4. II and III only
5. III only

**Correct:** 1

**Solution:**
**Step:** I has $r = -4$, size at least $1$, so it diverges. II has $r = \left(\frac12\right)^5 = \frac1{32} < 1$, so it converges. III simplifies to $\frac18 \cdot 4^{n}$ with $r = 4$, so it diverges. Only II converges.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-3b
? Which of the series below converge?

I. $\displaystyle\sum_{n=2}^{\infty} 7\left(\frac43\right)^{n}$

II. $\displaystyle\sum_{n=1}^{\infty} \left(\frac37\right)^{n}$

III. $\displaystyle\sum_{n=0}^{\infty} \frac{5^{n}}{5^{\,n+1}}$

1. II only
2. I only
3. I and II only
4. II and III only
5. III only

**Correct:** 1

**Solution:**
**Step:** I has $r = \frac43 \ge 1$, so it diverges. II has $r = \frac37 < 1$, so it converges. III reduces to the constant series $\sum \frac15$ with $r = 1$, which diverges. Only II converges.

---

## Example: a range of a parameter
:: role=example kp=geometric-series-convergence

For which values of $k$ does $\displaystyle\sum_{n=1}^{\infty} 2\,\frac{2^{\,kn}}{8^{\,n}}$ converge?

Rewrite the term so that the powers of $n$ are combined into one ratio:

$$\frac{2^{\,kn}}{8^{\,n}} = \left(\frac{2^{\,k}}{8}\right)^{n}, \qquad\text{so the series is } \sum_{n=1}^{\infty} 2\left(\frac{2^{\,k}}{8}\right)^{n}.$$

This is geometric with $r = \dfrac{2^{\,k}}{8}$, so it converges exactly when $|r| < 1$: then $r^{\,n} \to 0$ and the partial sums settle, while $|r| \ge 1$ means the partial sums do not settle and the series diverges. Since $2^{\,k} > 0$ the absolute value can be dropped:

$$\frac{2^{\,k}}{8} < 1 \quad\Longrightarrow\quad 2^{\,k} < 8 = 2^{3} \quad\Longrightarrow\quad k < 3.$$

So the series converges for $k < 3$ (and diverges for $k \ge 3$).

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-4
? For which values of $k$ does $\displaystyle\sum_{n=1}^{\infty} 3\,\frac{5^{\,kn}}{25^{\,n}}$ converge?

1. The series converges for $k < 2$
2. The series converges for $k > 2$
3. The series converges for $k < 5$
4. The series converges for $k > 0$
5. The series converges for $k < 0$

**Correct:** 1

**Solution:**
**Step:** The term is $3\left(\frac{5^k}{25}\right)^n$, so $r = \frac{5^k}{25}$ and convergence needs $5^k < 25 = 5^2$, giving $k < 2$.

---

:: role=check kp=geometric-series-convergence id=geometric-series-convergence-lesson-check-4b
? For which values of $k$ does $\displaystyle\sum_{n=1}^{\infty} \left(\frac{2^{\,k}}{32}\right)^{n}$ converge?

1. The series converges for $k < 5$
2. The series converges for $k > 5$
3. The series converges for $k < 2$
4. The series converges for $k > 0$
5. The series converges for $k < 32$

**Correct:** 1

**Solution:**
**Step:** Convergence needs $\frac{2^k}{32} < 1$, that is $2^k < 32 = 2^5$, so $k < 5$.

---

## Repeating decimals are geometric series
:: role=tutorial

A repeating decimal is an infinite geometric series in disguise, because each repeat of the block sits one place further left, which multiplies it by $\frac{1}{10}$ per digit. For a block of $d$ digits repeated from the start,

$$0.\overline{b_1b_2\cdots b_d} = \frac{N}{10^{d}} + \frac{N}{10^{2d}} + \frac{N}{10^{3d}} + \cdots = \sum_{n=1}^{\infty} N\left(\frac{1}{10^{d}}\right)^{n},$$

where $N$ is the integer formed by the block. If some digits do not repeat, split the decimal into a terminating part plus a pure repeating part and add.

---

## Example: a purely repeating decimal
:: role=example kp=repeating-decimals

Write $0.\overline{53}$ as a geometric series in the form $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$.

The block $53$ repeats every two digits, so each repeat is divided by $100$:

$$0.\overline{53} = 0.53 + 0.0053 + 0.000053 + \cdots = \frac{53}{100} + \frac{53}{10000} + \frac{53}{1000000} + \cdots.$$

The first term is $\dfrac{53}{100}$; the ratio is $\dfrac{1}{100}$, so with $N = 53$,

$$0.\overline{53} = \sum_{n=1}^{\infty} 53\left(\frac{1}{100}\right)^{n}.$$

To get its value, write the partial sums and take the limit:

$$S_n = \frac{53}{100}\cdot\frac{1 - \left(\frac1{100}\right)^n}{1 - \frac1{100}}.$$

Each step divides $\left(\frac1{100}\right)^n$ by $100$, so it shrinks to $0$, and

$$\lim_{n\to\infty} S_n = \frac{53}{100}\cdot\frac{1 - 0}{\frac{99}{100}} = \frac{53}{99}.$$

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1
? The decimal $0.\overline{38}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 38

**Solution:**
**Step:** The two-digit block $38$ is the numerator repeated at each step, so $N = 38$ (and indeed $0.\overline{38} = \frac{38}{99}$).

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1b
? The decimal $0.\overline{71}$ equals $\displaystyle\sum_{n=1}^{\infty} N\left(\frac{1}{100}\right)^{n}$. Find $N$.

**Answer:** 71

**Solution:**
**Step:** The repeating block is $71$, so $N = 71$ and the value is $\frac{71}{99}$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1c
? Write $0.\overline{27}$ as a fraction in lowest terms.

**Answer:** \frac{3}{11}

**Solution:**
**Step:** The block $27$ repeats every two digits, so the first term is $\frac{27}{100}$ and the ratio is $\frac1{100}$. The partial sums are

$$S_n = \frac{27}{100}\cdot\frac{1-\left(\frac1{100}\right)^n}{1-\frac1{100}}.$$

**Step:** Since $\left(\frac1{100}\right)^n \to 0$, the sum is $\frac{27/100}{99/100} = \frac{27}{99} = \frac{3}{11}$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-1d
? Write $0.\overline{18}$ as a fraction in lowest terms.

**Answer:** \frac{2}{11}

**Solution:**
**Step:** The first term is $\frac{18}{100}$ and the ratio is $\frac1{100}$. Since $\left(\frac1{100}\right)^n \to 0$, the sum is $\frac{18/100}{99/100} = \frac{18}{99} = \frac{2}{11}$.

---

## Example: a decimal with a non-repeating start
:: role=example kp=repeating-decimals

Write $0.2\overline{6}$ as a number plus a geometric series.

The digit $2$ does not repeat, so separate it from the repeating tail:

$$0.2\overline{6} = 0.2 + 0.0\overline{6} = \frac{2}{10} + \left(\frac{6}{100} + \frac{6}{1000} + \frac{6}{10000} + \cdots\right).$$

The bracket is geometric with first term $\dfrac{6}{100}$ and ratio $\dfrac{1}{10}$, so

$$0.2\overline{6} = \frac{2}{10} + \sum_{n=1}^{\infty} \frac{6}{100}\left(\frac{1}{10}\right)^{n-1} = \frac15 + \sum_{n=1}^{\infty} \frac{6}{10}\left(\frac{1}{10}\right)^{n}.$$

Its value is $\dfrac15 + \dfrac{6}{100}\cdot\dfrac{1}{1 - \frac1{10}} = \dfrac15 + \dfrac{6}{90} = \dfrac15 + \dfrac{1}{15} = \dfrac{4}{15}$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-2
? The decimal $0.5\overline{9}$ equals $\dfrac{5}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{100}\left(\frac{1}{10}\right)^{n-1}$. Find $M$.

**Answer:** 9

**Solution:**
**Step:** The non-repeating digit $5$ is split off, and the repeating digit $9$ starts in the hundredths place, so $M = 9$.

---

:: role=check kp=repeating-decimals id=repeating-decimals-lesson-check-2b
? The decimal $0.6\overline{3}$ equals $\dfrac{6}{10} + \displaystyle\sum_{n=1}^{\infty} \frac{M}{100}\left(\frac{1}{10}\right)^{n-1}$. Find $M$.

**Answer:** 3

**Solution:**
**Step:** The leading $6$ is split off and the repeating digit $3$ begins in the hundredths place, so $M = 3$.

---

# Lesson: recap
:: id=geometric-series-recap minutes=6

## The method in short
:: role=tutorial

A geometric series has a constant ratio $r$; find it by dividing consecutive terms. Write the series as $\sum a_1 r^{\,n-1}$ or, with the exponent on $n$ alone, as $\sum c\,r^{\,n}$ where $c = a_1/r$. It converges exactly when $|r| < 1$, and then its sum is $a_1/(1-r)$, using the first term at the starting index. A ratio given as $\left(\frac12\right)^{4n}$ means $r = \left(\frac12\right)^4$, and a ratio with a parameter gives an inequality to solve. Repeating decimals are geometric series with ratio $10^{-d}$.

---

## Ratio and first term
:: role=example kp=geometric-series-sigma-notation

The series $12 + 3 + \frac34 + \cdots$ has $r = \frac14$ and $a_1 = 12$, so it is $\sum 12\left(\frac14\right)^{n-1} = \sum 48\left(\frac14\right)^{n}$.

---

## Sum
:: role=example kp=infinite-geometric-sum

With $a_1 = 6$ and $r = -\frac12$: $\sum = \dfrac{6}{1 + \frac12} = 4$.

---

## Convergence
:: role=example kp=geometric-series-convergence

$\sum_{n=1}^{\infty} 3\left(\frac74\right)^{n}$ diverges because $r = \frac74 \ge 1$; $\sum_{n=1}^{\infty} 3\left(\frac47\right)^{n}$ converges because $r = \frac47 < 1$.

---

## Repeating decimals
:: role=example kp=repeating-decimals

$0.\overline{45} = \sum_{n=1}^{\infty} 45\left(\frac{1}{100}\right)^{n} = \dfrac{45}{99} = \dfrac{5}{11}$.
