---
topic: geometric-and-monotonic-sequences
title: Geometric and Monotonic Sequences
order: 22
kps:
  - key: geometric-sequence-convergence
    title: When a geometric sequence converges, and to what
    prerequisites: [limits-of-sequences/limit-of-rational-sequence]
  - key: monotonic-by-difference-or-ratio
    title: Deciding monotonicity from consecutive differences or ratios
    prerequisites: []
  - key: monotonic-by-derivative
    title: Deciding monotonicity by differentiating the term formula
    prerequisites: [monotonic-by-difference-or-ratio]
mistakes:
  boundary-inclusion-slip: "The ratio $r = 1$ gives a constant sequence, which converges. The ratio $r = -1$ alternates between $\\pm 1$, which does not."
  negative-ratio-missed: "A negative ratio flips the sign each step, so the sequence alternates and cannot be monotonic."
  ratio-size-only: "Size of the ratio decides how fast terms grow or shrink. The sign of the ratio decides whether they alternate."
  difference-sign-reversed: "$a_{n+1} - a_n > 0$ means increasing. Check you subtracted in that order."
  turning-point-integer-slip: "The turning point of the formula need not be an integer. Compare the two nearest integers before naming the index."
  derivative-sign-slip: "A negative derivative means the terms are going down. Check the sign of $f'(x)$ on the range you care about, not at a single point."
  monotone-bounded-confusion: "Monotonic means always going one way. A sequence that is bounded can still be non-monotonic."
---

# Lesson: full
:: id=geometric-and-monotonic-sequences-lesson minutes=15 title="Geometric and monotonic sequences"

## Geometric sequences and their limits
:: role=tutorial

A **geometric sequence** multiplies by a fixed ratio $r$ each step: $a_n = a\,r^{\,n-1}$. Whether it settles depends only on $r$:

- $|r| < 1$: the terms shrink to $0$.
- $r = 1$: the sequence is constant, so it converges to $a$.
- $r > 1$: the terms grow without bound (diverge to $\pm\infty$ with the sign of $a$).
- $r \le -1$: the terms alternate in sign and do not settle (diverge).

In one line: $r^n$ converges exactly when $-1 < r \le 1$, to $0$ if $|r| < 1$ and to $1$ if $r = 1$.

---

## Example: reading the ratio
:: role=example kp=geometric-sequence-convergence

Does $a_n = 6\left(-\tfrac{3}{4}\right)^{n}$ converge? If so, to what?

The ratio is $-\tfrac34$ and $\left|-\tfrac34\right| < 1$, so $\left(-\tfrac34\right)^n \to 0$ (alternating in sign while shrinking). Hence $a_n \to 0$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \frac{2^{\,n}+5^{\,n}}{5^{\,n}}$.

**Answer:** 1
**Explain:** Split: $(2/5)^n + 1 \to 0 + 1 = 1$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \frac{3^{\,n+1} + 2^{\,n}}{3^{\,n}}$.

**Answer:** 3
**Explain:** The fraction is $3 + (2/3)^n \to 3$.

---

## Increasing and decreasing sequences
:: role=tutorial

A sequence is **increasing** if $a_{n+1} > a_n$ for every $n$ and **decreasing** if $a_{n+1} < a_n$. It is **monotonic** if it is one or the other (non-strict versions allow equality). Two direct tests:

- **Difference:** look at the sign of $a_{n+1} - a_n$.
- **Ratio** (positive terms only): compare $a_{n+1}/a_n$ with $1$.

Often a sequence is monotonic only **from some index on**: we say it is eventually increasing or decreasing.

---

## Example: difference test
:: role=example kp=monotonic-by-difference-or-ratio

Is $a_n = \dfrac{2n}{n+4}$ increasing?

$$a_{n+1} - a_n = \frac{2(n+1)}{n+5} - \frac{2n}{n+4} = \frac{2(n+1)(n+4) - 2n(n+5)}{(n+4)(n+5)} = \frac{8}{(n+4)(n+5)} > 0.$$

The difference is positive for every $n$, so the sequence is increasing.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-1
? For $a_n = \dfrac{5^n}{n!}$, the ratio is $\dfrac{a_{n+1}}{a_n} = \dfrac{5}{n+1}$. What is the smallest $N$ such that $a_{n+1} < a_n$ for every $n \ge N$?

**Answer:** 5
**Explain:** We need $5/(n+1) < 1$, so $n + 1 > 5$, so $n > 4$, giving $n \ge 5$.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-1b
? For $a_n = n^2 - 4n$, $a_{n+1} - a_n = 2n - 3$. What is the smallest $n$ with $a_{n+1} > a_n$?

**Answer:** 2
**Explain:** $2n - 3 > 0$ means $n > 1.5$, so $n = 2$.

---

## Using the derivative
:: role=tutorial

If $a_n = f(n)$ for a differentiable function $f$, then the sign of $f'(x)$ on $[N, \infty)$ tells the story: $f' > 0$ means increasing, $f' < 0$ means decreasing. Because $n$ must be an integer, the turning point of $f$ (where $f' = 0$) may fall between two indices, so check the nearest integers.

---

## Example: eventually decreasing
:: role=example kp=monotonic-by-derivative

Show that $a_n = \dfrac{n}{n^2 + 16}$ is eventually decreasing, and find where.

Let $f(x) = \dfrac{x}{x^2+16}$. Then $f'(x) = \dfrac{16 - x^2}{(x^2+16)^2}$, which is negative for $x > 4$. So $a_n$ is decreasing from $n = 4$ on.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-1
? For $a_n = n e^{-n/2}$, $f'(x) = \left(1 - \tfrac{x}{2}\right)e^{-x/2}$. From which $n$ on is $a_{n+1} < a_n$ for all $n \ge N$? Give the smallest such $N$.

**Answer:** 2
**Explain:** $f'(x) < 0$ for $x > 2$, and $f'(2) = 0$. We have $a_2 = 2/e \approx 0.736$ and $a_3 = 3e^{-1.5} \approx 0.669$, so $a_3 < a_2$ and the decrease starts at $n = 2$.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-1b
? For $a_n = \dfrac{n}{n^2 + 25}$, $f'(x) = \dfrac{25 - x^2}{(x^2+25)^2}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 5
**Explain:** $f' < 0$ for $x > 5$; $a_4 = \tfrac{4}{41} < a_5 = \tfrac{5}{50} > a_6 = \tfrac{6}{61}$, so the decrease starts at $n = 5$.

---

# Lesson: recap
:: id=geometric-and-monotonic-sequences-recap minutes=4

## Recap
:: role=tutorial

$r^n$ converges iff $-1 < r \le 1$. To test monotonicity, look at $a_{n+1} - a_n$ (any sign) or $a_{n+1}/a_n$ (positive terms). For formulas in $n$, differentiate and find where $f'$ changes sign, then check the nearest integers.

---

## Geometric
:: role=example kp=geometric-sequence-convergence

$\dfrac{(-2)^n}{3^{n}} \to 0$ since the ratio $-\tfrac23$ has magnitude below $1$.

---

## Difference or ratio
:: role=example kp=monotonic-by-difference-or-ratio

$a_n = \dfrac{n}{2^{n}}$: ratio $\dfrac{n+1}{2n} \le 1$ for $n \ge 1$, so it is decreasing.

---

## Derivative
:: role=example kp=monotonic-by-derivative

$a_n = n^2 - 6n$: $f'(x) = 2x - 6 > 0$ for $x > 3$, so increasing from $n = 3$.

---

# Practice

:: id=geometric-sequence-convergence-01 kp=geometric-sequence-convergence d=1
? Find $\displaystyle\lim_{n\to\infty} \left(\frac12\right)^{n}$.

**Answer:** 0
**Explain:** The ratio has magnitude below $1$.

---

:: id=geometric-sequence-convergence-02 kp=geometric-sequence-convergence d=1
? Find $\displaystyle\lim_{n\to\infty} 5\left(\frac23\right)^{n}$.

**Answer:** 0
**Explain:** $(2/3)^n \to 0$, and the constant multiple does not change that.

---

:: id=geometric-sequence-convergence-03 kp=geometric-sequence-convergence d=1
? What happens to $a_n = (-3)^n$ as $n \to \infty$?

1. It converges to $0$ {mistake=ratio-size-only}
2. It diverges to $+\infty$ {mistake=negative-ratio-missed}
3. It converges to $-3$ {mistake=boundary-inclusion-slip}
4. It diverges, alternating with growing size
5. It converges to $1$ {mistake=boundary-inclusion-slip}

**Correct:** 4
**Explain:** The ratio $-3$ has magnitude above $1$ (terms grow) and is negative (signs alternate).

---

:: id=geometric-sequence-convergence-04 kp=geometric-sequence-convergence d=2
? Find $\displaystyle\lim_{n\to\infty} 4\left(-\frac13\right)^{n}$.

**Answer:** 0
**Explain:** $|-1/3| < 1$ so the powers shrink to $0$ while alternating in sign.

---

:: id=geometric-sequence-convergence-05 kp=geometric-sequence-convergence d=2
? Find $\displaystyle\lim_{n\to\infty} 7\cdot 1^{\,n}$.

**Answer:** 7
**Explain:** $1^n = 1$ for every $n$, so the sequence is the constant $7$.

---

:: id=geometric-sequence-convergence-06 kp=geometric-sequence-convergence d=2
? A sequence starts $a_1 = 6$ and satisfies $a_{n+1} = -\tfrac12 a_n$. Find $\lim a_n$.

**Answer:** 0
**Explain:** This is geometric with ratio $-\tfrac12$, so $a_n = 6(-\tfrac12)^{n-1} \to 0$.

---

:: id=geometric-sequence-convergence-07 kp=geometric-sequence-convergence d=2
? For which values of $r$ does $r^n$ converge?

1. $-1 < r < 1$ {mistake=boundary-inclusion-slip}
2. $-1 \le r \le 1$ {mistake=boundary-inclusion-slip}
3. $-1 < r \le 1$
4. $|r| > 1$ {mistake=ratio-size-only}
5. $r \ge 0$ {mistake=negative-ratio-missed}

**Correct:** 3
**Explain:** At $r = 1$ the sequence is constant and converges; at $r = -1$ it alternates between $1$ and $-1$ and does not.

---

:: id=geometric-sequence-convergence-08 kp=geometric-sequence-convergence d=3
? What is the largest integer $k$ for which $\left(\dfrac{k}{7}\right)^{n}$ converges?

**Answer:** 7
**Explain:** We need $-1 < k/7 \le 1$, so $k \le 7$. At $k = 7$ the ratio is exactly $1$, which converges.
**Solution:**
**Step:** Convergence needs $-1 < \dfrac{k}{7} \le 1$.
**Step:** The upper bound gives $k \le 7$.
**Step:** The ratio $1$ gives a constant sequence, so $k = 7$ is allowed.

---

:: id=geometric-sequence-convergence-09 kp=geometric-sequence-convergence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{4^{\,n} + 5^{\,n}}{5^{\,n}}$.

**Answer:** 1
**Explain:** $(4/5)^n + 1 \to 1$.
**Solution:**
**Step:** Split the fraction into $\left(\tfrac45\right)^n + 1$.
**Step:** $\left(\tfrac45\right)^n \to 0$.
**Step:** The limit is $1$.

---

:: id=geometric-sequence-convergence-10 kp=geometric-sequence-convergence d=3
? For how many integers $x$ does $(2x - 1)^n$ converge?

**Answer:** 1
**Explain:** We need $-1 < 2x - 1 \le 1$, so $0 < x \le 1$. The only integer is $x = 1$.
**Solution:**
**Step:** Require $-1 < 2x - 1 \le 1$.
**Step:** Add $1$: $0 < 2x \le 2$.
**Step:** Divide by $2$: $0 < x \le 1$, so the only integer is $x = 1$.

---

:: id=geometric-sequence-convergence-11 kp=geometric-sequence-convergence d=3
? A sequence satisfies $a_{n+1} = -\tfrac54\, a_n$ with $a_1 = 8$. What happens to $a_n$?

1. It converges to $0$ {mistake=ratio-size-only}
2. It diverges to $+\infty$ {mistake=negative-ratio-missed}
3. It diverges, alternating with growing size
4. It converges to $8$ {mistake=boundary-inclusion-slip}
5. It converges to $-8$ {mistake=boundary-inclusion-slip}

**Correct:** 3
**Explain:** The ratio $-\tfrac54$ has magnitude above $1$, so terms grow, and it is negative, so they alternate.

---

:: id=geometric-sequence-convergence-12 kp=geometric-sequence-convergence d=4
? Find $\displaystyle\lim_{n\to\infty} \frac{(-1)^n 2^{\,n} + 3^{\,n}}{3^{\,n} + 1}$.

**Answer:** 1
**Explain:** Divide by $3^n$: $\dfrac{(-2/3)^n + 1}{1 + 3^{-n}} \to 1$.
**Solution:**
**Step:** $(-1)^n 2^n = (-2)^n$.
**Step:** Divide numerator and denominator by $3^n$: $\dfrac{(-2/3)^n + 1}{1 + (1/3)^n}$.
**Step:** Both powers tend to $0$, so the limit is $1$.

---

:: id=geometric-sequence-convergence-13 kp=geometric-sequence-convergence d=4
? Find the sum of all integers $k$ for which $\left(\dfrac{k-2}{3}\right)^{n}$ converges.

**Answer:** 15
**Explain:** We need $-1 < \tfrac{k-2}{3} \le 1$, so $-1 < k \le 5$ and $k \in \{0, 1, 2, 3, 4, 5\}$.
**Solution:**
**Step:** Multiply $-1 < \tfrac{k-2}{3} \le 1$ by $3$: $-3 < k - 2 \le 3$.
**Step:** Add $2$: $-1 < k \le 5$.
**Step:** The integers are $0$ through $5$ and they add to $15$.

---

:: id=geometric-sequence-convergence-14 kp=geometric-sequence-convergence d=4
? Find $\displaystyle\lim_{n\to\infty} \frac{2^{\,n+1} - 3^{\,n}}{3^{\,n+1} + 2^{\,n}}$. Give an exact fraction.

**Answer:** -\frac{1}{3}
**Explain:** Divide by $3^n$: $\dfrac{2(2/3)^n - 1}{3 + (2/3)^n} \to -\tfrac13$.
**Solution:**
**Step:** Divide numerator and denominator by $3^n$.
**Step:** $\dfrac{2(2/3)^n - 1}{3 + (2/3)^n}$.
**Step:** As $(2/3)^n \to 0$ the limit is $-\tfrac13$.

---

:: id=geometric-sequence-convergence-15 kp=geometric-sequence-convergence d=4
? A sequence has $a_1 = 100$ and $a_{n+1} = 0.9\,a_n$. What is the smallest $n$ with $a_n < 1$?

**Answer:** 45
**Explain:** $a_n = 100(0.9)^{n-1} < 1$ needs $(0.9)^{n-1} < 0.01$, which first holds at $n - 1 = 44$.
**Solution:**
**Step:** $100\,(0.9)^{n-1} < 1$ means $(0.9)^{n-1} < 0.01$.
**Step:** Take logs: $n - 1 > \dfrac{\ln 0.01}{\ln 0.9} \approx 43.7$.
**Step:** The smallest integer is $n - 1 = 44$, so $n = 45$.

---

:: id=geometric-sequence-convergence-16 kp=geometric-sequence-convergence d=5
? For how many integers $x$ does $\left(\dfrac{x^2 - 4}{5}\right)^{n}$ converge?

**Answer:** 7
**Explain:** We need $-1 < \tfrac{x^2-4}{5} \le 1$, which gives $-1 < x^2 \le 9$, so $x \in \{-3, \dots, 3\}$.
**Solution:**
**Step:** Multiply by $5$: $-5 < x^2 - 4 \le 5$.
**Step:** Add $4$: $-1 < x^2 \le 9$. The left inequality always holds.
**Step:** $x^2 \le 9$ gives $x \in \{-3, -2, -1, 0, 1, 2, 3\}$, seven integers.

---

:: id=monotonic-by-difference-or-ratio-01 kp=monotonic-by-difference-or-ratio d=1
? Is $a_n = 3n - 2$ increasing, decreasing, or neither?

1. Increasing
2. Decreasing {mistake=difference-sign-reversed}
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=difference-sign-reversed}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 1
**Explain:** $a_{n+1} - a_n = 3 > 0$ for every $n$.

---

:: id=monotonic-by-difference-or-ratio-02 kp=monotonic-by-difference-or-ratio d=1
? For $a_n = 7 - 2n$, find $a_{n+1} - a_n$.

**Answer:** -2
**Explain:** $\bigl(7 - 2(n+1)\bigr) - (7 - 2n) = -2$, so the sequence is decreasing.

---

:: id=monotonic-by-difference-or-ratio-03 kp=monotonic-by-difference-or-ratio d=1
? For $a_n = 2^{\,n}$, find $\dfrac{a_{n+1}}{a_n}$.

**Answer:** 2
**Explain:** $2^{n+1}/2^n = 2 > 1$, so the sequence is increasing.

---

:: id=monotonic-by-difference-or-ratio-04 kp=monotonic-by-difference-or-ratio d=2
? Is $a_n = \dfrac{1}{n + 2}$ increasing, decreasing, or neither?

1. Increasing {mistake=difference-sign-reversed}
2. Decreasing
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=difference-sign-reversed}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 2
**Explain:** The denominator grows, so each term is smaller than the last.

---

:: id=monotonic-by-difference-or-ratio-05 kp=monotonic-by-difference-or-ratio d=2
? Is $a_n = \dfrac{(-1)^n}{n}$ increasing, decreasing, or neither?

1. Increasing {mistake=monotone-bounded-confusion}
2. Decreasing {mistake=monotone-bounded-confusion}
3. Neither, because the signs alternate
4. Constant {mistake=difference-sign-reversed}
5. Both increasing and decreasing {mistake=monotone-bounded-confusion}

**Correct:** 3
**Explain:** The terms are $-1, \tfrac12, -\tfrac13, \tfrac14, \dots$, going down then up forever.

---

:: id=monotonic-by-difference-or-ratio-06 kp=monotonic-by-difference-or-ratio d=2
? For $a_n = n^2 - 6n$, $a_{n+1} - a_n = 2n - 5$. What is the smallest $n$ with $a_{n+1} > a_n$?

**Answer:** 3
**Explain:** $2n - 5 > 0$ means $n > 2.5$, so $n = 3$.

---

:: id=monotonic-by-difference-or-ratio-07 kp=monotonic-by-difference-or-ratio d=2
? Is $a_n = \dfrac{n}{n+1}$ increasing, decreasing, or neither?

1. Increasing
2. Decreasing {mistake=difference-sign-reversed}
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=difference-sign-reversed}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 1
**Explain:** $a_{n+1} - a_n = \dfrac{1}{(n+1)(n+2)} > 0$. The sequence is also bounded by $1$, but that is a separate fact.

---

:: id=monotonic-by-difference-or-ratio-08 kp=monotonic-by-difference-or-ratio d=3
? For $a_n = \dfrac{4^{\,n}}{n!}$, find the smallest $N$ such that $a_{n+1} < a_n$ for every $n \ge N$.

**Answer:** 4
**Explain:** The ratio is $\dfrac{4}{n+1}$, which is below $1$ when $n > 3$.
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{4^{n+1}}{(n+1)!}\cdot\dfrac{n!}{4^n} = \dfrac{4}{n+1}$.
**Step:** The ratio is $<1$ exactly when $n + 1 > 4$, i.e. $n \ge 4$.
**Step:** At $n = 3$ the ratio equals $1$, so equality, not a strict decrease: $N = 4$.

---

:: id=monotonic-by-difference-or-ratio-09 kp=monotonic-by-difference-or-ratio d=3
? For $a_n = \dfrac{2n+1}{n+3}$, $a_{n+1} - a_n = \dfrac{c}{(n+3)(n+4)}$ for a constant $c$. Find $c$.

**Answer:** 5
**Explain:** $(2n+3)(n+3) - (2n+1)(n+4) = (2n^2 + 9n + 9) - (2n^2 + 9n + 4) = 5$.
**Solution:**
**Step:** Put the difference over the common denominator $(n+3)(n+4)$.
**Step:** The numerator is $(2n+3)(n+3) - (2n+1)(n+4)$.
**Step:** Expand: $2n^2 + 9n + 9 - 2n^2 - 9n - 4 = 5$.

---

:: id=monotonic-by-difference-or-ratio-10 kp=monotonic-by-difference-or-ratio d=3
? For $a_n = \dfrac{n^2}{2^{\,n}}$, find the smallest $N$ such that $a_{n+1} < a_n$ for every $n \ge N$.

**Answer:** 3
**Explain:** The ratio $\dfrac{(n+1)^2}{2n^2}$ is below $1$ once $(n+1)^2 < 2n^2$, i.e. $n \ge 3$.
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^2}{2n^2}$.
**Step:** At $n = 2$ it is $\tfrac98 > 1$; at $n = 3$ it is $\tfrac{16}{18} < 1$.
**Step:** For larger $n$ the ratio keeps shrinking toward $\tfrac12$, so $N = 3$.

---

:: id=monotonic-by-difference-or-ratio-11 kp=monotonic-by-difference-or-ratio d=3
? What is true of $a_n = (-2)^{\,n}$?

1. Increasing, since $|{-2}| > 1$ {mistake=ratio-size-only}
2. Decreasing, since the ratio is negative {mistake=difference-sign-reversed}
3. Not monotonic, since the ratio is negative
4. Converges to $0$ {mistake=ratio-size-only}
5. Constant {mistake=difference-sign-reversed}

**Correct:** 3
**Explain:** The terms $-2, 4, -8, 16, \dots$ alternate in sign, so the sequence goes down then up.

---

:: id=monotonic-by-difference-or-ratio-12 kp=monotonic-by-difference-or-ratio d=4
? For $a_n = n^2 - 10n + 3$, find the smallest $n$ with $a_{n+1} > a_n$.

**Answer:** 5
**Explain:** $a_{n+1} - a_n = 2n - 9 > 0$ when $n \ge 5$.
**Solution:**
**Step:** $a_{n+1} - a_n = \bigl((n+1)^2 - 10(n+1) + 3\bigr) - \bigl(n^2 - 10n + 3\bigr) = 2n - 9$.
**Step:** $2n - 9 > 0$ means $n > 4.5$.
**Step:** The smallest integer is $5$.

---

:: id=monotonic-by-difference-or-ratio-13 kp=monotonic-by-difference-or-ratio d=4
? For $a_n = \dfrac{n!}{3^{\,n}}$, find the smallest $N$ such that $a_{n+1} > a_n$ for every $n \ge N$.

**Answer:** 3
**Explain:** The ratio is $\dfrac{n+1}{3}$, which exceeds $1$ when $n > 2$. At $n = 2$ the terms are equal.
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{n!}\cdot\dfrac{3^n}{3^{n+1}} = \dfrac{n+1}{3}$.
**Step:** $\dfrac{n+1}{3} > 1$ exactly when $n \ge 3$.
**Step:** At $n = 2$ the ratio is $1$ (equal terms), so strict increase starts at $N = 3$.

---

:: id=monotonic-by-difference-or-ratio-14 kp=monotonic-by-difference-or-ratio d=4
? The sequence $a_n = n + \dfrac{k}{n}$ is strictly increasing for all $n \ge 1$. What is the largest integer $k$ that allows this?

**Answer:** 1
**Explain:** $a_{n+1} - a_n = 1 - \dfrac{k}{n(n+1)}$, which is positive for all $n \ge 1$ iff $k < 2$.
**Solution:**
**Step:** $\dfrac{k}{n+1} - \dfrac{k}{n} = -\dfrac{k}{n(n+1)}$, so $a_{n+1} - a_n = 1 - \dfrac{k}{n(n+1)}$.
**Step:** The worst case is $n = 1$, where this is $1 - k/2$. It must be positive: $k < 2$.
**Step:** The largest integer is $k = 1$.

---

:: id=monotonic-by-difference-or-ratio-15 kp=monotonic-by-difference-or-ratio d=4
? The sequence $a_n = \dfrac{n + 5}{n + c}$ (with $c > 0$) is strictly decreasing for all $n \ge 1$. What is the largest integer $c$ that allows this?

**Answer:** 4
**Explain:** $a_{n+1} - a_n = \dfrac{c - 5}{(n+c)(n+c+1)}$, negative iff $c < 5$.
**Solution:**
**Step:** The numerator of the difference is $(n+6)(n+c) - (n+5)(n+c+1) = c - 5$.
**Step:** The denominator is positive, so the sign is that of $c - 5$.
**Step:** Decreasing needs $c < 5$, so the largest integer is $4$.

---

:: id=monotonic-by-difference-or-ratio-16 kp=monotonic-by-difference-or-ratio d=5
? Let $a_n = \dfrac{10^{\,n}}{n!}$. Find the smallest index $n$ at which $a_n$ attains its largest value.

**Answer:** 9
**Explain:** The ratio $\dfrac{a_{n+1}}{a_n} = \dfrac{10}{n+1}$ is above $1$ for $n < 9$ and equals $1$ at $n = 9$, so $a_9 = a_{10}$ is the maximum.
**Solution:**
**Step:** $\dfrac{a_{n+1}}{a_n} = \dfrac{10}{n+1}$.
**Step:** While $n < 9$ the ratio exceeds $1$ so terms increase; at $n = 9$ the ratio is exactly $1$ so $a_{10} = a_9$.
**Step:** After that the terms decrease. The maximum is first reached at $n = 9$.

---

:: id=monotonic-by-derivative-01 kp=monotonic-by-derivative d=1
? Is $a_n = n^2 + 3n$ (for $n \ge 1$) increasing, decreasing, or neither?

1. Increasing
2. Decreasing {mistake=derivative-sign-slip}
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=derivative-sign-slip}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 1
**Explain:** $f(x) = x^2 + 3x$ has $f'(x) = 2x + 3 > 0$ for $x \ge 1$.

---

:: id=monotonic-by-derivative-02 kp=monotonic-by-derivative d=1
? For $a_n = n^2 - 8n$, $f'(x) = 2x - 8$. At what value of $x$ is $f'(x) = 0$?

**Answer:** 4
**Explain:** $2x - 8 = 0$ gives $x = 4$.

---

:: id=monotonic-by-derivative-03 kp=monotonic-by-derivative d=1
? Is $a_n = e^{-n}$ increasing, decreasing, or neither?

1. Increasing {mistake=derivative-sign-slip}
2. Decreasing
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=derivative-sign-slip}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 2
**Explain:** $f(x) = e^{-x}$ has $f'(x) = -e^{-x} < 0$.

---

:: id=monotonic-by-derivative-04 kp=monotonic-by-derivative d=2
? For $a_n = n e^{-n}$, $f'(x) = (1 - x)e^{-x}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 1
**Explain:** $f'(x) < 0$ for $x > 1$, and $a_2 \approx 0.271 < a_1 \approx 0.368$.

---

:: id=monotonic-by-derivative-05 kp=monotonic-by-derivative d=2
? For $a_n = \dfrac{n}{n^2 + 9}$, $f'(x) = \dfrac{9 - x^2}{(x^2+9)^2}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 3
**Explain:** $f' < 0$ for $x > 3$, and $a_3 = \tfrac{3}{18} > a_4 = \tfrac{4}{25}$, while $a_2 = \tfrac{2}{13} < a_3$.

---

:: id=monotonic-by-derivative-06 kp=monotonic-by-derivative d=2
? Is $a_n = \dfrac{n+1}{n}$ increasing, decreasing, or neither?

1. Increasing {mistake=derivative-sign-slip}
2. Decreasing
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=derivative-sign-slip}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 2
**Explain:** $a_n = 1 + \tfrac1n$ and $f'(x) = -1/x^2 < 0$.

---

:: id=monotonic-by-derivative-07 kp=monotonic-by-derivative d=3
? For $a_n = n^2 e^{-n}$, $f'(x) = (2x - x^2)e^{-x}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 2
**Explain:** $f' < 0$ for $x > 2$; $a_2 \approx 0.541$ and $a_3 \approx 0.448$.
**Solution:**
**Step:** $2x - x^2 = x(2 - x) < 0$ when $x > 2$.
**Step:** So $f$ is decreasing on $[2, \infty)$.
**Step:** Check $a_1 \approx 0.368 < a_2 \approx 0.541$, so the decrease starts at $n = 2$.

---

:: id=monotonic-by-derivative-08 kp=monotonic-by-derivative d=3
? For $a_n = n^3 - 12n$, find the smallest $N$ with $a_{n+1} > a_n$ for all $n \ge N$.

**Answer:** 2
**Explain:** $f'(x) = 3x^2 - 12 = 3(x-2)(x+2) > 0$ for $x > 2$; also $a_2 = -16 < a_3 = -9$.
**Solution:**
**Step:** $f'(x) = 3x^2 - 12$, which is zero at $x = 2$.
**Step:** For $x > 2$, $f' > 0$, so the terms increase from $n = 2$.
**Step:** Check $a_1 = -11 > a_2 = -16$, so $n = 1$ does not increase.

---

:: id=monotonic-by-derivative-09 kp=monotonic-by-derivative d=3
? For $a_n = \dfrac{\ln n}{n}$, $f'(x) = \dfrac{1 - \ln x}{x^2}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 3
**Explain:** $f' < 0$ for $x > e \approx 2.718$. Compare $a_2 \approx 0.3466$, $a_3 \approx 0.3662$, $a_4 \approx 0.3466$.
**Solution:**
**Step:** $1 - \ln x < 0$ exactly when $x > e$.
**Step:** The turning point $e \approx 2.72$ lies between $2$ and $3$.
**Step:** $a_3 > a_2$ but $a_4 < a_3$, so the decrease starts at $n = 3$.

---

:: id=monotonic-by-derivative-10 kp=monotonic-by-derivative d=3
? Is $a_n = \dfrac{n^2}{n+1}$ increasing, decreasing, or neither?

1. Increasing
2. Decreasing {mistake=derivative-sign-slip}
3. Neither {mistake=monotone-bounded-confusion}
4. Constant {mistake=derivative-sign-slip}
5. Alternating {mistake=negative-ratio-missed}

**Correct:** 1
**Explain:** $f'(x) = \dfrac{2x(x+1) - x^2}{(x+1)^2} = \dfrac{x^2 + 2x}{(x+1)^2} > 0$ for $x > 0$.

---

:: id=monotonic-by-derivative-11 kp=monotonic-by-derivative d=3
? For $a_n = \dfrac{\ln n}{n^2}$, $f'(x) = \dfrac{1 - 2\ln x}{x^3}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 2
**Explain:** $f' < 0$ for $x > e^{1/2} \approx 1.65$; $a_1 = 0 < a_2 \approx 0.173 > a_3 \approx 0.122$.
**Solution:**
**Step:** $1 - 2\ln x < 0$ when $x > e^{1/2} \approx 1.65$.
**Step:** So the sequence rises from $n = 1$ to $n = 2$.
**Step:** From $n = 2$ on it decreases: $a_3 < a_2$.

---

:: id=monotonic-by-derivative-12 kp=monotonic-by-derivative d=4
? For $a_n = n e^{-n/3}$, $f'(x) = \left(1 - \tfrac{x}{3}\right)e^{-x/3}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 3
**Explain:** $f' < 0$ for $x > 3$. Check $a_2 \approx 1.027$, $a_3 \approx 1.104$, $a_4 \approx 1.054$.
**Solution:**
**Step:** $f'(x) < 0$ exactly when $x > 3$.
**Step:** The turning point $3$ is an integer.
**Step:** $a_3 > a_2$ and $a_4 < a_3$, so $N = 3$.

---

:: id=monotonic-by-derivative-13 kp=monotonic-by-derivative d=4
? For $a_n = n^{1/n}$, $f'(x) = x^{1/x}\,\dfrac{1 - \ln x}{x^2}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 3
**Explain:** $f' < 0$ for $x > e$. Values: $a_2 \approx 1.414$, $a_3 \approx 1.442$, $a_4 \approx 1.414$.
**Solution:**
**Step:** The sign is that of $1 - \ln x$, negative for $x > e \approx 2.718$.
**Step:** Between $2$ and $3$ the sequence still rises: $a_3 > a_2$.
**Step:** From $n = 3$ it decreases: $a_4 < a_3$. So $N = 3$.

---

:: id=monotonic-by-derivative-14 kp=monotonic-by-derivative d=4
? For $a_n = \dfrac{\ln n}{\sqrt{n}}$, $f'(x) = \dfrac{2 - \ln x}{2x^{3/2}}$. Find the smallest $N$ with $a_{n+1} < a_n$ for all $n \ge N$.

**Answer:** 7
**Explain:** $f' < 0$ for $x > e^2 \approx 7.39$, but integers only: $a_7 \approx 0.73548 > a_8 \approx 0.73516$ while $a_6 \approx 0.7315 < a_7$.
**Solution:**
**Step:** The maximum of $f$ is at $x = e^2 \approx 7.389$, not an integer.
**Step:** Compare the neighbours: $a_6 \approx 0.7315$, $a_7 \approx 0.7355$, $a_8 \approx 0.7352$.
**Step:** The terms rise up to $a_7$ and fall after it, so $N = 7$.

---

:: id=monotonic-by-derivative-15 kp=monotonic-by-derivative d=4
? For $a_n = \dfrac{e^{\,n}}{n^2}$, $f'(x) = \dfrac{e^x(x^2 - 2x)}{x^4}$. Find the smallest $N$ with $a_{n+1} > a_n$ for all $n \ge N$.

**Answer:** 2
**Explain:** $f' > 0$ for $x > 2$, and $a_2 \approx 1.847 < a_3 \approx 2.23$; but $a_1 \approx 2.718 > a_2$.
**Solution:**
**Step:** $x^2 - 2x = x(x-2) > 0$ for $x > 2$.
**Step:** So the sequence increases from $n = 2$ on.
**Step:** At $n = 1$, $a_2 < a_1$, so $N = 2$.

---

:: id=monotonic-by-derivative-16 kp=monotonic-by-derivative d=5
? Let $a_n = \dfrac{n}{n^2 + k}$ with $k$ a positive integer. Find the largest $k$ for which $a_{n+1} < a_n$ for every $n \ge 5$.

**Answer:** 29
**Explain:** The difference is $a_{n+1} - a_n = \dfrac{k - n(n+1)}{\bigl((n+1)^2 + k\bigr)(n^2 + k)}$, negative iff $k < n(n+1)$. Over all $n \ge 5$ the binding case is $n = 5$: $k < 30$.
**Solution:**
**Step:** Compute the numerator: $(n+1)(n^2 + k) - n\bigl((n+1)^2 + k\bigr) = k - n(n+1)$.
**Step:** The denominator is positive, so $a_{n+1} < a_n$ iff $k < n(n+1)$.
**Step:** For every $n \ge 5$ this holds iff $k < 5\cdot 6 = 30$, so the largest integer is $29$.
