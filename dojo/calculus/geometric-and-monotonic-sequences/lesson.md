---
topic: geometric-and-monotonic-sequences
title: Geometric and Monotonic Sequences
order: 22
kps:
  - key: geometric-sequence-convergence
    title: When a geometric sequence converges, and to what
    prerequisites: [limits-of-sequences/limit-of-rational-sequence]
  - key: geometric-sequence-parameter
    title: Values of a parameter for which a geometric sequence converges
    prerequisites: [geometric-sequence-convergence]
  - key: monotonic-from-terms
    title: Reading increasing and decreasing from graphs and listed terms
    prerequisites: []
  - key: monotonic-by-difference-or-ratio
    title: Deciding monotonicity from consecutive differences or ratios
    prerequisites: [monotonic-from-terms]
  - key: monotonic-by-derivative
    title: Deciding monotonicity by differentiating the term formula
    prerequisites: [monotonic-by-difference-or-ratio]
---

# Lesson: full
:: id=geometric-and-monotonic-sequences-lesson minutes=45 title="Geometric and monotonic sequences"

## A geometric sequence is decided by its ratio
:: role=tutorial

A **geometric sequence** gets from each term to the next by multiplying by one fixed number, the **common ratio** $r$. If the first term is $a_1$, the $n$th term is $a_1 r^{\,n-1}$, and any formula of the shape $a\cdot r^{\,n}$ is a geometric sequence with ratio $r$. The only part of that formula that changes in an interesting way is the power $r^{\,n}$, so the long-run behaviour of the sequence depends on $r$ and on nothing else.

Start with $a_n = 3\left(\tfrac12\right)^{n}$. Its terms are

$$\tfrac32,\quad \tfrac34,\quad \tfrac38,\quad \tfrac{3}{16},\quad \dots$$

Each term is half of the one before, and halving again and again leaves a number as small as we like. So the terms get as close to $0$ as we please: the sequence **converges**, and its limit is $0$.

The same thing happens for every ratio with $|r| < 1$. Multiplying by $r$ multiplies the *size* of the term by $|r|$, which is below $1$, so the size shrinks at every step and eventually falls below any small number we name. A negative $r$ only flips the sign at each step: the terms jump from one side of $0$ to the other, but they are squeezed in toward $0$.

![Two dot plots for n from 1 to 6: a_n = 3(1/2)^n sinks toward the n-axis and b_n = 2^n climbs steeply](https://posh-nightingale-269.convex.site/dojo/figures/4fe2dad6b8b4c1ea.svg)

---

## When the ratio is larger than 1 in size
:: role=tutorial

Now take $b_n = 2^{\,n}$, with terms $2, 4, 8, 16, \dots$. Each term is double the previous one, so the terms grow past every bound we could name. No single number is being approached, so the sequence **diverges**.

The same holds for every ratio with $|r| > 1$. The size is multiplied by something bigger than $1$ at every step, so $|r|^{\,n}$ keeps growing, and the terms grow without bound. When $r$ is also negative, the signs alternate as well, so the terms swing between huge positive and huge negative values.

---

## The two borderline ratios
:: role=tutorial

Two ratios sit exactly on the boundary $|r| = 1$.

- **$r = 1$.** Every term equals the previous one, so the sequence is constant: $a_n = a_1$ for all $n$. A constant sequence converges, to $a_1$.
- **$r = -1$.** The terms alternate between $a_1$ and $-a_1$, for example $2, -2, 2, -2, \dots$. A sequence has a limit only if, past some point, all its values stay close to one fixed number. Here neighbouring terms are always $2|a_1|$ apart, so no such number exists and the sequence diverges.

![Two dot plots for n from 1 to 6: c_n = 2(1)^n stays at 2 and d_n = 2(-1)^n alternates between -2 and 2](https://posh-nightingale-269.convex.site/dojo/figures/692dd556636d6fb6.svg)

Putting the cases together, for a geometric sequence with first term $a_1$ and ratio $r$:

- if $|r| < 1$, the sequence converges to $0$;
- if $r = 1$, it converges to $a_1$;
- if $r = -1$ or $|r| > 1$, it diverges.

In one line: $r^{\,n}$ settles exactly when $-1 < r \le 1$.

---

## Example: a geometric sequence given as a list of terms
:: role=example kp=geometric-sequence-convergence

Does the sequence $12,\ -8,\ \tfrac{16}{3},\ -\tfrac{32}{9},\ \dots$ converge or diverge? If it converges, find its limit.

The terms are listed, so first we need the common ratio. Each term should be the previous one times a fixed number, so divide the second term by the first:

$$r = \frac{a_2}{a_1} = \frac{-8}{12} = -\frac23.$$

To be sure the pattern really is geometric, test the next pair: $\dfrac{16/3}{-8} = -\dfrac{16}{24} = -\dfrac23$. It matches, so the ratio is $r = -\tfrac23$.

Now compare $|r|$ with $1$. Here $|r| = \tfrac23 < 1$. Each step multiplies the size of the term by $\tfrac23$, so the sizes go $12,\ 8,\ \tfrac{16}{3} \approx 5.3,\ \tfrac{32}{9} \approx 3.6$ and keep dropping. A number shrunk by the factor $\tfrac23$ over and over becomes as small as we like. The minus sign makes the terms alternate in sign, but they are squeezed in toward $0$ from both sides. By the rule for $|r| < 1$, the sequence converges and

$$\lim_{n\to\infty} a_n = 0.$$

The dropping sizes agree with this.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-1
? Find the limit of the geometric sequence

$$90,\quad -30,\quad 10,\quad -\tfrac{10}{3},\quad \dots$$

**Answer:** 0

**Solution:**
**Step:** Find the ratio by dividing the second term by the first: $r = \dfrac{-30}{90} = -\dfrac13$. The next pair agrees, since $\dfrac{10}{-30} = -\dfrac13$, so the sequence is geometric.
**Step:** Here $|r| = \tfrac13 < 1$, so each term has one third of the size of the one before it, with alternating signs. The sizes shrink as far as we like, so the limit is $0$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-1b
? Determine whether the geometric sequence

$$4,\quad 6,\quad 9,\quad \tfrac{27}{2},\quad \dots$$

converges or diverges. If it converges, find the limit.

1. It diverges
2. It converges, and the limit is $0$
3. It converges, and the limit is $4$
4. It converges, and the limit is $\tfrac32$
5. It converges, and the limit is $\tfrac{27}{2}$

**Correct:** 1

**Solution:**
**Step:** The ratio is $r = \dfrac{6}{4} = \dfrac32$, and the next pair agrees: $\dfrac{9}{6} = \dfrac32$. Since $|r| = \tfrac32 > 1$, every step multiplies the size of the term by more than $1$, so the terms grow without bound ($4,\ 6,\ 9,\ 13.5,\ 20.25,\ \dots$) and the sequence diverges.

---

## Example: a geometric sequence given by its $n$th term
:: role=example kp=geometric-sequence-convergence

Does $a_n = 3\left(\dfrac75\right)^{n-1}$ converge or diverge? If it converges, find its limit.

The formula is already in the shape $a_1\, r^{\,n-1}$, a first term times a power of one fixed number. So we can read the ratio straight off: $r = \tfrac75$, and the first term is $a_1 = 3$.

Compare $|r|$ with $1$: $|r| = \tfrac75 = 1.4 > 1$. Every step multiplies the size of the term by $1.4$, so the terms are

$$3,\quad 4.2,\quad 5.88,\quad 8.232,\quad \dots$$

and each one is bigger than the last, with nothing to stop the growth. By the rule for $|r| > 1$, the terms grow without bound, so the sequence **diverges**.

Notice that we did not need a number for the limit: a sequence that grows without bound has no limit, and "diverges" is the whole answer.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-2
? Find $\displaystyle\lim_{n\to\infty} 6\left(-\frac45\right)^{n}$.

**Answer:** 0

**Solution:**
**Step:** The expression has the shape $a\cdot r^{\,n}$ with first factor $6$ and ratio $r = -\tfrac45$. Since $|r| = \tfrac45 < 1$, the powers $r^{\,n}$ shrink in size at every step, and the constant factor $6$ only scales the result.
**Step:** So the terms get as close to $0$ as we like, alternating in sign as they do, and the limit is $0$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-2b
? Does the sequence $a_n = 5(-1)^{n+1}$ converge or diverge? If it converges, find its limit.

1. It converges, and the limit is $0$
2. It converges, and the limit is $5$
3. It diverges
4. It converges, and the limit is $-5$
5. It converges, and the limit is $1$

**Correct:** 3

**Solution:**
**Step:** Write $(-1)^{n+1} = (-1)^n \cdot (-1)$, so $a_n = -5\,(-1)^n$ is geometric with ratio $r = -1$. At $r = -1$ the terms alternate, $5,\ -5,\ 5,\ -5,\ \dots$, and neighbouring terms stay $10$ apart, so they never settle near one number. The sequence diverges.

---

## Example: a geometric sequence given recursively
:: role=example kp=geometric-sequence-convergence

Let $a_{n+1} = -\tfrac35\, a_n$ with $a_1 = 20$. Does the sequence converge or diverge? If it converges, find its limit.

The rule says that each term is the previous term times $-\tfrac35$. That is exactly how a geometric sequence is built: dividing both sides of the rule by $a_n$ gives

$$\frac{a_{n+1}}{a_n} = -\frac35,$$

so the common ratio is $r = -\tfrac35$.

Now $|r| = \tfrac35 < 1$. The first few terms are $20,\ -12,\ 7.2,\ -4.32,\ \dots$, and the sizes shrink by the factor $0.6$ each time. So the sequence converges, and the limit is $0$.

The starting value $a_1 = 20$ only sets the scale of the terms. Whenever $|r| < 1$, the limit is $0$ no matter which first term we start from.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-3
? A sequence satisfies $a_{n+1} = \tfrac12\, a_n$ with $a_1 = 40$. Find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** 0

**Solution:**
**Step:** Dividing the rule by $a_n$ gives $\dfrac{a_{n+1}}{a_n} = \dfrac12$, so the sequence is geometric with ratio $r = \tfrac12$. The terms are $40,\ 20,\ 10,\ 5,\ \dots$, halving each time.
**Step:** Since $|r| = \tfrac12 < 1$, the terms become as small as we like, so the limit is $0$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-3b
? Consider the sequence $a_{n+1} = -\tfrac43\, a_n$ with $a_1 = 3$. Does it converge or diverge? If it converges, find its limit.

1. It converges, and the limit is $0$
2. It converges, and the limit is $3$
3. It converges, and the limit is $-\tfrac43$
4. It diverges
5. It converges, and the limit is $\tfrac43$

**Correct:** 4

**Solution:**
**Step:** The rule says each term is the previous one times $-\tfrac43$, so the ratio is $r = -\tfrac43$. Here $|r| = \tfrac43 > 1$, so each step makes the size of the term bigger: $3,\ -4,\ \tfrac{16}{3},\ -\tfrac{64}{9},\ \dots$. The sizes grow without bound while the signs alternate, so the sequence diverges.

---

## Rewriting a general term into the shape $a\cdot r^{\,n}$
:: role=tutorial

Often the formula for a geometric sequence is not in the shape $a\cdot r^{\,n}$ yet: the exponents are $n+1$ or $n-2$, or the powers sit in a fraction. Two exponent rules rewrite it:

- $x^{\,n+k} = x^{k}\cdot x^{\,n}$, which pulls a constant exponent out as a plain factor;
- $\dfrac{x^{\,n}}{y^{\,n}} = \left(\dfrac{x}{y}\right)^{n}$, which merges two powers of $n$ into one.

After using them, the formula is a constant times $r^{\,n}$ and the ratio $r$ is the base of that power. Then the three-case rule applies as before.

---

## Example: a general term that needs rewriting
:: role=example kp=geometric-sequence-convergence

Does $a_n = \dfrac{4\cdot 3^{\,n+1}}{7^{\,n}}$ converge or diverge? If it converges, find its limit.

This is not yet in the shape $a\cdot r^{\,n}$, because the exponent $n+1$ is in the way. Pull the extra factor out of the power with $3^{\,n+1} = 3\cdot 3^{\,n}$:

$$a_n = \frac{4\cdot 3\cdot 3^{\,n}}{7^{\,n}} = 12\cdot\frac{3^{\,n}}{7^{\,n}}.$$

Now the two powers of $n$ merge into one:

$$a_n = 12\left(\frac37\right)^{n}.$$

So the ratio is $r = \tfrac37$. Since $|r| = \tfrac37 < 1$, the powers $\left(\tfrac37\right)^{n}$ shrink to $0$, and the constant factor $12$ does not change that. The sequence converges and its limit is $0$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-4
? Find $\displaystyle\lim_{n\to\infty} \frac{6\cdot 4^{\,n}}{4^{\,n+1}}$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Pull the extra factor out of the power in the denominator: $4^{\,n+1} = 4\cdot 4^{\,n}$. Then $\dfrac{6\cdot 4^{\,n}}{4\cdot 4^{\,n}} = \dfrac64 = \dfrac32$ for every $n$, because $4^{\,n}$ cancels completely.
**Step:** Equivalently, the ratio is $r = \tfrac44 = 1$, so the sequence is constant. A constant sequence converges to its value, so the limit is $\tfrac32$.

---

:: role=check kp=geometric-sequence-convergence id=geometric-sequence-convergence-lesson-check-4b
? Does the sequence $a_n = \dfrac{3\cdot(-4)^{\,n}}{2^{\,n+1}}$ converge or diverge? If it converges, find its limit.

1. It converges, and the limit is $0$
2. It diverges
3. It converges, and the limit is $\tfrac32$
4. It converges, and the limit is $-2$
5. It converges, and the limit is $3$

**Correct:** 2

**Solution:**
**Step:** Pull out the extra factor, $2^{\,n+1} = 2\cdot 2^{\,n}$, and merge the powers: $a_n = \dfrac32\cdot\dfrac{(-4)^{\,n}}{2^{\,n}} = \dfrac32\,(-2)^{\,n}$.
**Step:** The ratio is $r = -2$, and $|r| = 2 > 1$, so the terms grow in size without bound while alternating in sign. The sequence diverges.

---

## When the ratio contains an unknown
:: role=tutorial

Sometimes the ratio is built from a letter, and the question becomes: for which values of $x$ does the sequence converge? The rule is the same, now used as a condition on $r$:

$$-1 < r \le 1.$$

When $x$ is positive, a ratio made from powers and quotients of $x$ is positive too, so the left half of the condition holds automatically and only $0 < r \le 1$ remains. That is an inequality in $x$ to solve. Multiplying both sides of an inequality by a positive quantity, such as $x^2$, keeps its direction, which is what makes this solvable in one move. The endpoint $r = 1$ belongs to the answer, because the sequence is then constant and converges.

---

## Example: the ratio contains the unknown
:: role=example kp=geometric-sequence-parameter

Let $a_n = \dfrac{x^3}{4}\left(\dfrac{27}{x^3}\right)^{n}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

The formula is already in the shape $a\cdot r^{\,n}$, with first factor $\dfrac{x^3}{4}$ and ratio $r = \dfrac{27}{x^3}$. The first factor only scales the terms, so only the ratio decides convergence.

Since $x > 0$, the ratio $\dfrac{27}{x^3}$ is positive, and the condition $-1 < r \le 1$ becomes

$$0 < \frac{27}{x^3} \le 1.$$

The left inequality is always true. For the right one, multiply both sides by $x^3$, which is positive, so the direction stays:

$$27 \le x^3.$$

Taking the cube root of both sides keeps the direction too, since the cube root is increasing, so $3 \le x$. The sequence converges exactly for $x \ge 3$.

Check with sample values. At $x = 3$ the ratio is $\tfrac{27}{27} = 1$, so the sequence is constant and converges. At $x = 2$ the ratio is $\tfrac{27}{8} > 1$, which diverges. At $x = 6$ the ratio is $\tfrac{27}{216} = \tfrac18$, which converges. All three fit.

---

:: role=check kp=geometric-sequence-parameter id=geometric-sequence-parameter-lesson-check-1
? Let $a_n = 5x\left(\dfrac{2}{x}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 2

**Solution:**
**Step:** The ratio is $r = \dfrac2x$, which is positive, so we need $0 < \dfrac2x \le 1$. The left inequality always holds.
**Step:** Multiply the right inequality by $x > 0$: $2 \le x$. So the sequence converges exactly for $x \ge 2$, and $c = 2$. At $x = 2$ the ratio is $1$, so the sequence is constant and converges.

---

:: role=check kp=geometric-sequence-parameter id=geometric-sequence-parameter-lesson-check-1b
? Let $a_n = 2x\left(\dfrac{x^2}{25}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 5

**Solution:**
**Step:** The ratio is $r = \dfrac{x^2}{25}$, which is positive, so we need $\dfrac{x^2}{25} \le 1$. The condition $r > 0$ holds for every $x > 0$.
**Step:** Multiply by $25$: $x^2 \le 25$. Since $x > 0$, taking square roots gives $x \le 5$. So the sequence converges exactly for $0 < x \le 5$, and $c = 5$.

---

## Example: the unknown appears in a quotient of powers
:: role=example kp=geometric-sequence-parameter

Let $a_n = \dfrac{x^{\,n+2}}{x^{\,3n-1}}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

The unknown sits in both the top and the bottom, so first combine them into a single power of $x$. Dividing powers of the same base subtracts the exponents:

$$a_n = x^{(n+2)-(3n-1)} = x^{\,3-2n}.$$

Now split the exponent so a constant factor comes out and a power of $n$ remains, using $x^{\,3-2n} = x^{3}\cdot x^{-2n}$ and $x^{-2n} = \left(x^{-2}\right)^{n}$:

$$a_n = x^{3}\left(\frac{1}{x^{2}}\right)^{n}.$$

The ratio is $r = \dfrac1{x^2}$, which is positive. The condition $0 < r \le 1$ becomes $\dfrac{1}{x^2} \le 1$. Multiply both sides by $x^2 > 0$ to get $1 \le x^2$, and since $x > 0$ this means $x \ge 1$.

So the sequence converges exactly for $x \ge 1$. A quick check at $x = 2$ gives $r = \tfrac14$, which converges, and at $x = \tfrac12$ gives $r = 4$, which diverges.

---

:: role=check kp=geometric-sequence-parameter id=geometric-sequence-parameter-lesson-check-2
? Let $a_n = \dfrac{x^{\,2n+1}}{9^{\,n}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 3

**Solution:**
**Step:** Pull the extra exponent out, $x^{\,2n+1} = x\cdot\left(x^2\right)^{n}$, and merge the powers of $n$: $a_n = x\left(\dfrac{x^2}{9}\right)^{n}$. So the ratio is $r = \dfrac{x^2}{9}$.
**Step:** For $x > 0$ the ratio is positive, so we need $\dfrac{x^2}{9} \le 1$, that is $x^2 \le 9$, so $x \le 3$. The sequence converges exactly for $0 < x \le 3$, and $c = 3$.

---

:: role=check kp=geometric-sequence-parameter id=geometric-sequence-parameter-lesson-check-2b
? Let $a_n = \dfrac{8^{\,n}}{x^{\,3n-2}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 2

**Solution:**
**Step:** Split the denominator, $x^{\,3n-2} = \dfrac{x^{\,3n}}{x^{2}}$, so that $\dfrac{1}{x^{\,3n-2}} = \dfrac{x^2}{\left(x^3\right)^{n}}$. Then $a_n = x^{2}\left(\dfrac{8}{x^{3}}\right)^{n}$, and the ratio is $r = \dfrac{8}{x^3}$.
**Step:** For $x > 0$ the ratio is positive, so we need $\dfrac{8}{x^3} \le 1$. Multiplying by $x^3 > 0$ gives $8 \le x^3$, so $x \ge 2$. The sequence converges exactly for $x \ge 2$, and $c = 2$.

---

## Increasing, decreasing and monotonic sequences
:: role=tutorial

A sequence is **increasing** if no term is smaller than the one before it, that is $a_{n+1} \ge a_n$ for every $n \ge 1$. It is **decreasing** if no term is larger than the one before it, that is $a_{n+1} \le a_n$ for every $n \ge 1$. A sequence that is one or the other is **monotonic**. Staying equal for a step is allowed in both cases.

The words "for every $n$" matter. A sequence that rises for a while and then falls is neither increasing nor decreasing. Take $c_n = (n-3)^2$, with terms $4, 1, 0, 1, 4, 9, \dots$: it falls for the first three terms and rises afterwards, so it is neither.

A **constant** sequence is both increasing and decreasing, because every term is at least as big as, and at most as big as, the previous one.

![Three dot plots for n from 1 to 5: 1/n decreasing, n increasing, (n-3)^2 neither](https://posh-nightingale-269.convex.site/dojo/figures/7d733e71d465bf58.svg)

---

## Example: reading monotonicity from graphs
:: role=example kp=monotonic-from-terms

Four sequences are plotted below, for $n = 1, 2, \dots, 9$. Which of the graphs I, II, III and IV show a decreasing sequence?

![Four dot plots I to IV of nine terms each: rising then falling, steadily decreasing, increasing faster, decreasing and levelling off](https://posh-nightingale-269.convex.site/dojo/figures/adf08bd9f5b06e0b.svg)

To be decreasing, a sequence must never go up: every dot has to sit at or below the dot before it. So read each graph from left to right and look for a single step upward.

- **Graph I** climbs at first, from $3$ up to $13$, and only then falls. It goes up, so it is not decreasing.
- **Graph II** drops by $2$ at every step, from $18$ down to $2$. It never goes up, so it is decreasing.
- **Graph III** rises at every step, so it is not decreasing.
- **Graph IV** drops quickly and then flattens out, $9,\ 6,\ 4,\ 3,\ 2.3,\ \dots$. The drops become tiny, but each dot is still below the one before, so it is decreasing.

The decreasing sequences are II and IV.

---

:: role=check kp=monotonic-from-terms id=monotonic-from-terms-lesson-check-1
? The four graphs from the worked example are shown again below. Which of them represent sequences that are neither increasing nor decreasing?

![Four dot plots I to IV of nine terms each: rising then falling, steadily decreasing, increasing faster, decreasing and levelling off](https://posh-nightingale-269.convex.site/dojo/figures/adf08bd9f5b06e0b.svg)

1. I only
2. III only
3. I and III only
4. II and IV only
5. I, II and IV only

**Correct:** 1

**Solution:**
**Step:** A sequence is neither increasing nor decreasing when it goes up somewhere and down somewhere. Graph I climbs from $3$ to $13$ and then falls back to $3$, so it does both. Graph II only falls, graph III only rises, and graph IV only falls, so each of those is monotonic. Only graph I is neither.

---

:: role=check kp=monotonic-from-terms id=monotonic-from-terms-lesson-check-1b
? The four graphs from the worked example are shown again below. Which of them represent increasing sequences?

![Four dot plots I to IV of nine terms each: rising then falling, steadily decreasing, increasing faster, decreasing and levelling off](https://posh-nightingale-269.convex.site/dojo/figures/adf08bd9f5b06e0b.svg)

1. I and III only
2. III only
3. II and IV only
4. I only
5. None of the graphs

**Correct:** 2

**Solution:**
**Step:** An increasing sequence never goes down, so every dot sits at or above the one before. Graph III rises at every step ($1,\ 2,\ 4,\ 7,\ 11,\ \dots$), so it is increasing. Graph I falls after its peak, and graphs II and IV fall throughout, so none of those is increasing. Only graph III is.

---

## Example: monotonicity of simple formulas, from the first few terms
:: role=example kp=monotonic-from-terms

Which of the following sequences, defined for $n \ge 1$, are decreasing?

I. $a_n = 10 - n^2$

II. $b_n = \dfrac{n}{n+1}$

III. $c_n = \left(\dfrac12\right)^{n}$

For simple formulas we can write out the first few terms and look at the trend. Take the sequences one at a time.

For **I**, the terms are $9,\ 6,\ 1,\ -6,\ \dots$. Each is smaller than the last, and the reason is clear from the formula: we subtract a square that gets larger with every $n$. So $a_n$ is decreasing.

For **II**, the terms are $\tfrac12,\ \tfrac23,\ \tfrac34,\ \tfrac45,\ \dots$, and they climb. The formula explains it: $\dfrac{n}{n+1} = 1 - \dfrac{1}{n+1}$, and the subtracted piece $\dfrac1{n+1}$ shrinks, so the total grows. So $b_n$ is increasing, not decreasing.

For **III**, the terms are $\tfrac12,\ \tfrac14,\ \tfrac18,\ \tfrac1{16},\ \dots$, halving each time, so $c_n$ is decreasing.

Statements I and III are decreasing, so the answer is "I and III only". Listing terms is a quick way to see a trend, but it only shows the terms we wrote down. For harder formulas the next sections give a test that covers every $n$.

---

:: role=check kp=monotonic-from-terms id=monotonic-from-terms-lesson-check-2
? Which of the following sequences, defined for $n \ge 1$, are increasing?

I. $a_n = 4n - 1$

II. $b_n = \dfrac{6}{n}$

III. $c_n = n^2 + n$

1. $a_n$ only
2. $a_n$ and $c_n$ only
3. $b_n$ and $c_n$ only
4. $a_n$, $b_n$ and $c_n$
5. None of the sequences

**Correct:** 2

**Solution:**
**Step:** The terms of $a_n$ are $3,\ 7,\ 11,\ \dots$, growing by $4$ each time, so it is increasing. The terms of $b_n$ are $6,\ 3,\ 2,\ \tfrac32,\ \dots$, because dividing $6$ by a larger number gives a smaller result, so it is decreasing.
**Step:** The terms of $c_n$ are $2,\ 6,\ 12,\ 20,\ \dots$, and $n^2 + n$ grows with $n$, so it is increasing. The increasing ones are $a_n$ and $c_n$.

---

:: role=check kp=monotonic-from-terms id=monotonic-from-terms-lesson-check-2b
? Which of the following sequences, defined for $n \ge 1$, are decreasing?

I. $a_n = 7$

II. $b_n = -n^3$

III. $c_n = 2^{\,n}$

1. $b_n$ only
2. $c_n$ only
3. $a_n$ and $b_n$ only
4. $b_n$ and $c_n$ only
5. $a_n$, $b_n$ and $c_n$

**Correct:** 3

**Solution:**
**Step:** The sequence $a_n = 7$ is constant. Each term is at most as big as the one before it, so it counts as decreasing (and as increasing). The terms of $b_n$ are $-1,\ -8,\ -27,\ \dots$, getting smaller, so it is decreasing.
**Step:** The terms of $c_n$ are $2,\ 4,\ 8,\ \dots$, which grow, so it is not decreasing. The decreasing ones are $a_n$ and $b_n$.

---

## Testing monotonicity with the difference of consecutive terms
:: role=tutorial

Listing terms is fine for simple formulas. For anything messier we need a test that covers every $n$ at once. The definitions translate directly into signs of the **difference** of consecutive terms:

- increasing means $a_{n+1} \ge a_n$, which is the same as $a_{n+1} - a_n \ge 0$ for every $n \ge 1$;
- decreasing means $a_{n+1} \le a_n$, which is the same as $a_{n+1} - a_n \le 0$ for every $n \ge 1$;
- if the difference is positive for some $n$ and negative for others, the sequence is neither.

To use it, write $a_{n+1}$ by replacing $n$ with $n+1$ everywhere, subtract $a_n$, simplify, and decide the sign of the result for all $n \ge 1$.

For example, take $a_n = n^2 + n$. Then $a_{n+1} = (n+1)^2 + (n+1) = n^2 + 3n + 2$, so

$$a_{n+1} - a_n = (n^2 + 3n + 2) - (n^2 + n) = 2n + 2.$$

For $n \ge 1$ this is at least $4$, so it is positive and the sequence is increasing.

---

## Example: a quadratic sequence by the difference
:: role=example kp=monotonic-by-difference-or-ratio

Given $a_n = n^2 + 3n - 1$ for $n \ge 1$, which of the following statements are true?

I. $a_{n+1} - a_n \ge 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

All three statements are decided by the sign of $a_{n+1} - a_n$, so compute it once. Replace $n$ by $n+1$ in the formula and expand:

$$a_{n+1} = (n+1)^2 + 3(n+1) - 1 = n^2 + 5n + 3.$$

Now subtract $a_n$. The $n^2$ terms cancel, and the rest simplifies to

$$a_{n+1} - a_n = (n^2 + 5n + 3) - (n^2 + 3n - 1) = 2n + 4.$$

For $n \ge 1$ we have $2n + 4 \ge 6$, so the difference is positive for every $n$.

- **Statement I** says exactly that the difference is $\ge 0$ for all $n \ge 1$. It is true.
- **Statement II** is true, because a difference that is never negative means each term is at least as big as the one before.
- **Statement III** is false, since a decreasing sequence needs differences $\le 0$ and ours are all positive.

The true statements are I and II.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-1
? Given $a_n = 6n - n^2$ for $n \ge 1$, which of the following statements are true?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and III only
4. I and II only
5. None of the statements is true

**Correct:** 5

**Solution:**
**Step:** Replace $n$ by $n+1$: $a_{n+1} = 6(n+1) - (n+1)^2 = -n^2 + 4n + 5$. Subtract $a_n$: $a_{n+1} - a_n = (-n^2 + 4n + 5) - (6n - n^2) = 5 - 2n$.
**Step:** The difference changes sign. At $n = 1$ it is $3 > 0$ and at $n = 3$ it is $-1 < 0$, so the sequence rises at first and falls later ($5,\ 8,\ 9,\ 8,\ \dots$). Statement I fails at $n = 1$, statement II fails at $n = 3$, and statement III fails at $n = 1$, so none of the statements is true.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-1b
? Given $a_n = 8 - 5n - n^2$ for $n \ge 1$, which of the following statements are true?

I. $a_{n+1} - a_n \le 0$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. I and III only
4. II only
5. None of the statements is true

**Correct:** 3

**Solution:**
**Step:** Replace $n$ by $n+1$: $a_{n+1} = 8 - 5(n+1) - (n+1)^2 = 2 - 7n - n^2$. Subtract $a_n$: $a_{n+1} - a_n = (2 - 7n - n^2) - (8 - 5n - n^2) = -2n - 6$.
**Step:** For $n \ge 1$ this is at most $-8$, so it is negative for every $n$. Statement I is true, statement II is false, and statement III is true, so the answer is "I and III only".

---

## Testing monotonicity with the ratio of consecutive terms
:: role=tutorial

When the terms are **positive** and built from powers or factorials, dividing consecutive terms is often easier than subtracting them, because the common pieces cancel. If $a_n > 0$, we may divide the inequality $a_{n+1} \ge a_n$ by $a_n$ without flipping it, so for a positive sequence:

- if $\dfrac{a_{n+1}}{a_n} \ge 1$ for every $n \ge 1$, the sequence is increasing;
- if $\dfrac{a_{n+1}}{a_n} \le 1$ for every $n \ge 1$, the sequence is decreasing.

Positivity is essential: dividing by a negative number would flip the inequality and the test would give wrong answers. Write the ratio as a fraction, flip the bottom one to multiply, and cancel what is common.

---

## Example: a rational sequence by the ratio
:: role=example kp=monotonic-by-difference-or-ratio

Given $a_n = \dfrac{6}{(n+1)^2}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

The terms are positive for every $n \ge 1$, so the ratio test applies. Write $a_{n+1}$ by replacing $n$ with $n+1$, then divide, flipping the bottom fraction:

$$\frac{a_{n+1}}{a_n} = \frac{6}{(n+2)^2}\cdot\frac{(n+1)^2}{6} = \left(\frac{n+1}{n+2}\right)^{2}.$$

The factor $6$ cancelled. Inside the bracket the numerator $n+1$ is smaller than the denominator $n+2$, so the fraction is between $0$ and $1$, and squaring a number between $0$ and $1$ keeps it between $0$ and $1$. So $0 < \dfrac{a_{n+1}}{a_n} < 1$ for every $n \ge 1$.

- **Statement I** says the ratio is at least $1$, which is false.
- **Statement II** is false, since an increasing sequence needs ratios $\ge 1$.
- **Statement III** is true: all ratios are at most $1$.

The answer is "III only".

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-2
? Given $a_n = n^4$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. I and III only
4. I and II only
5. III only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)^4}{n^4} = \left(\dfrac{n+1}{n}\right)^4 = \left(1 + \dfrac1n\right)^4$.
**Step:** Since $1 + \tfrac1n > 1$, its fourth power is above $1$ for every $n \ge 1$. So statement I is true, the sequence is increasing (statement II is true), and statement III is false.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-2b
? Given $a_n = \dfrac{2}{n^3}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. III only
2. I only
3. I and II only
4. I and III only
5. II only

**Correct:** 4

**Solution:**
**Step:** The terms are positive, so use the ratio: $\dfrac{a_{n+1}}{a_n} = \dfrac{2}{(n+1)^3}\cdot\dfrac{n^3}{2} = \left(\dfrac{n}{n+1}\right)^3$.
**Step:** The fraction $\dfrac{n}{n+1}$ lies between $0$ and $1$, and so does its cube. So the ratio is below $1$ for every $n \ge 1$: statement I is true, the sequence is decreasing (statement III is true), and statement II is false.

---

## Example: a geometric sequence by the ratio
:: role=example kp=monotonic-by-difference-or-ratio

Given $a_n = 7\left(\dfrac25\right)^{n}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

Every term is positive, since $7$ and a power of $\tfrac25$ are positive. So divide consecutive terms:

$$\frac{a_{n+1}}{a_n} = \frac{7\left(\tfrac25\right)^{n+1}}{7\left(\tfrac25\right)^{n}} = \left(\tfrac25\right)^{(n+1)-n} = \frac25.$$

For a geometric sequence the ratio of consecutive terms is just the common ratio, the same for every $n$. Here it is $\tfrac25$, which is below $1$.

- **Statement I** is false, since $\tfrac25 < 1$.
- **Statement II** is false: an increasing sequence needs ratios $\ge 1$.
- **Statement III** is true: the ratio is at most $1$ for every $n$.

The answer is "III only".

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-3
? Given $a_n = 3\cdot 2^{\,n+1}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** The terms are positive. Divide consecutive terms: $\dfrac{a_{n+1}}{a_n} = \dfrac{3\cdot 2^{\,n+2}}{3\cdot 2^{\,n+1}} = 2$. For a geometric sequence this is the common ratio, and it is the same for every $n$.
**Step:** Since $2 \ge 1$, statement I is true and the sequence is increasing, so statement II is true. Statement III is false.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-3b
? Given $a_n = \dfrac{5^{\,n}}{8^{\,n}}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. III only
3. I and III only
4. II only
5. None of the statements is true

**Correct:** 3

**Solution:**
**Step:** Merge the powers first: $a_n = \left(\tfrac58\right)^{n}$, which is positive. The ratio of consecutive terms is the common ratio, $\dfrac{a_{n+1}}{a_n} = \tfrac58$, for every $n$.
**Step:** Since $\tfrac58 \le 1$, statement I is true and the sequence is decreasing, so statement III is true. Statement II is false.

---

## Example: a sequence with factorials by the ratio
:: role=example kp=monotonic-by-difference-or-ratio

Given $a_n = \dfrac{5^{\,n}}{(n+3)!}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \le 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

Powers and factorials are the cue for the ratio test: they cancel almost completely. The terms are positive, and $a_{n+1} = \dfrac{5^{\,n+1}}{(n+4)!}$, so

$$\frac{a_{n+1}}{a_n} = \frac{5^{\,n+1}}{(n+4)!}\cdot\frac{(n+3)!}{5^{\,n}}.$$

Pull the extra pieces out: $5^{\,n+1} = 5\cdot 5^{\,n}$ and $(n+4)! = (n+4)\cdot(n+3)!$. Then $5^{\,n}$ and $(n+3)!$ cancel:

$$\frac{a_{n+1}}{a_n} = \frac{5\cdot 5^{\,n}\cdot (n+3)!}{(n+4)\cdot(n+3)!\cdot 5^{\,n}} = \frac{5}{n+4}.$$

For $n \ge 1$ the denominator $n + 4$ is at least $5$, so the ratio is at most $1$. It equals $1$ exactly at $n = 1$, where $a_1 = \tfrac{5}{24}$ and $a_2 = \tfrac{25}{120} = \tfrac{5}{24}$ are equal. Equal neighbours are allowed for a decreasing sequence.

- **Statement I** is true.
- **Statement II** is false: at $n = 2$ the ratio is $\tfrac56 < 1$, so the sequence goes down.
- **Statement III** is true, because all the ratios are at most $1$.

The answer is "I and III only".

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-4
? Given $a_n = \dfrac{(n+2)!}{4^{\,n}}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** The terms are positive. Write $(n+3)! = (n+3)\cdot(n+2)!$ and $4^{\,n+1} = 4\cdot 4^{\,n}$, so $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+3)!}{4^{\,n+1}}\cdot\dfrac{4^{\,n}}{(n+2)!} = \dfrac{n+3}{4}$.
**Step:** For $n \ge 1$ we have $n + 3 \ge 4$, so the ratio is at least $1$ (it equals $1$ at $n = 1$). Statement I is true, the sequence is increasing (statement II is true), and statement III is false.

---

:: role=check kp=monotonic-by-difference-or-ratio id=monotonic-by-difference-or-ratio-lesson-check-4b
? Given $a_n = \dfrac{n!}{(2n)!}$ for $n \ge 1$, which of the following statements are true?

I. $\dfrac{a_{n+1}}{a_n} \ge 1$ for all $n \ge 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** The terms are positive. Write $(n+1)! = (n+1)\cdot n!$ and $(2n+2)! = (2n+2)(2n+1)\cdot(2n)!$, so $\dfrac{a_{n+1}}{a_n} = \dfrac{(n+1)!}{(2n+2)!}\cdot\dfrac{(2n)!}{n!} = \dfrac{n+1}{(2n+2)(2n+1)}$.
**Step:** Since $2n + 2 = 2(n+1)$, the factor $n+1$ cancels, leaving $\dfrac{1}{2(2n+1)}$. For $n \ge 1$ this is at most $\tfrac16$, far below $1$. So statement I is false, the sequence is decreasing, and only statement III is true.

---

## Testing monotonicity with the derivative
:: role=tutorial

Sometimes the difference and the ratio are awkward, for instance for a fraction of two polynomials. Then we can borrow the derivative. Suppose $f(x)$ is a function with $f(n) = a_n$ for every $n \ge 1$, so the sequence lists the values of $f$ at the whole numbers. If $f$ is continuous for $x \ge 1$ and differentiable for $x > 1$, then:

- if $f'(x) \ge 0$ for all $x > 1$, the function rises, so the sequence is **increasing**;
- if $f'(x) \le 0$ for all $x > 1$, the function falls, so the sequence is **decreasing**;
- if $f'$ takes both signs on $x > 1$, the sequence is **neither**, because the function rises somewhere and falls somewhere.

The condition must hold for *all* $x > 1$, not just at the whole numbers: we test the sign of $f'$ on the whole interval, usually by factoring $f'(x)$ and checking a sign chart.

To see it on a picture, take $c_n = (n-3)^2$ with $f(x) = (x-3)^2$ and $f'(x) = 2(x-3)$. The derivative is negative for $x < 3$ and positive for $x > 3$, and the interval $x > 1$ contains both kinds of $x$. So $c_n$ is neither increasing nor decreasing, matching its terms $4, 1, 0, 1, 4$.

![Graph of f(x) = (x-3)^2 with dots at x = 1 to 5 labelled c_1 to c_5 and the turning point at x = 3](https://posh-nightingale-269.convex.site/dojo/figures/34221e871a1bdf9d.svg)

---

## Example: a quadratic sequence by the derivative
:: role=example kp=monotonic-by-derivative

Let $a_n = n^2 - 7n + 2$ for $n \ge 1$ and let $f(x) = x^2 - 7x + 2$. Which of the following statements are true?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

The function $f$ is a polynomial, so it is continuous and differentiable everywhere, and $f(n) = a_n$ for every $n \ge 1$. The derivative test applies. Differentiate:

$$f'(x) = 2x - 7.$$

Now find where the derivative is non-negative: $2x - 7 \ge 0$ exactly when $x \ge \tfrac72$. So $f'(x) \le 0$ for $x \le \tfrac72$ and $f'(x) \ge 0$ for $x \ge \tfrac72$.

The interval $x > 1$ contains numbers on both sides of $\tfrac72$. For example $f'(2) = -3 < 0$ and $f'(5) = 3 > 0$.

- **Statement I** is false: $f'(2) < 0$.
- **Statement II** is false, since $f'$ is not $\ge 0$ for all $x > 1$.
- **Statement III** is false, since $f'$ is not $\le 0$ for all $x > 1$.

None of the statements is true. The terms confirm it: $a_1 = -4,\ a_2 = -8,\ a_3 = -10,\ a_4 = -10,\ a_5 = -8$, so the sequence first falls and later rises.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-1
? Let $a_n = 2n^2 + n + 4$ for $n \ge 1$ and let $f(x) = 2x^2 + x + 4$. Which of the following statements are true?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. None of the statements is true

**Correct:** 4

**Solution:**
**Step:** Differentiate: $f'(x) = 4x + 1$. For $x > 1$ this is larger than $5$, so it is positive. That makes statement I true and, by the derivative test, the sequence increasing, so statement II is true. Statement III is false.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-1b
? Let $a_n = 20 - 3n - n^2$ for $n \ge 1$ and let $f(x) = 20 - 3x - x^2$. Which of the following statements are true?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Differentiate: $f'(x) = -3 - 2x$. For $x > 1$ we have $2x > 2$, so $f'(x) < -5$, which is negative. Statement I is true, the sequence is decreasing (statement III is true), and statement II is false.

---

## Example: a cubic sequence by the derivative
:: role=example kp=monotonic-by-derivative

Let $a_n = n^3 + 3n^2 - 9n$ for $n \ge 1$ and let $f(x) = x^3 + 3x^2 - 9x$. Which of the following statements are true?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

The function is a polynomial, so the derivative test applies. Differentiate and factor, because a factored form makes the sign easy to read:

$$f'(x) = 3x^2 + 6x - 9 = 3\left(x^2 + 2x - 3\right) = 3(x+3)(x-1).$$

The derivative is zero at $x = -3$ and $x = 1$. Check the sign in each region.

- For $x < -3$ both factors $(x+3)$ and $(x-1)$ are negative, so their product is positive and $f' > 0$.
- For $-3 < x < 1$ the factor $(x+3)$ is positive and $(x-1)$ is negative, so $f' < 0$.
- For $x > 1$ both factors are positive, so $f' > 0$.

Our interval $x > 1$ lies entirely in the last region. So $f'(x) > 0$ for all $x > 1$.

- **Statement I** is true.
- **Statement II** is true: the derivative is never negative on $x > 1$.
- **Statement III** is false.

The answer is "I and II only". As a check, $a_1 = -5,\ a_2 = 2,\ a_3 = 27$ is climbing.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-2
? Let $a_n = n^3 - 48n$ for $n \ge 1$ and let $f(x) = x^3 - 48x$. Which of the following statements are true?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. None of the statements is true

**Correct:** 5

**Solution:**
**Step:** Differentiate and factor: $f'(x) = 3x^2 - 48 = 3(x-4)(x+4)$. The derivative is zero at $x = 4$ (and at $x = -4$, outside our interval).
**Step:** For $1 < x < 4$ the factor $(x-4)$ is negative and $(x+4)$ is positive, so $f' < 0$; for $x > 4$ both are positive, so $f' > 0$. The sign changes inside $x > 1$, so the sequence is neither increasing nor decreasing, and none of the statements is true.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-2b
? Let $a_n = 90 - n^3$ for $n \ge 1$ and let $f(x) = 90 - x^3$. Which of the following statements are true?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Differentiate: $f'(x) = -3x^2$. A square is never negative, so $-3x^2 \le 0$ for every $x$, and in particular for all $x > 1$. Statement I is true and the sequence is decreasing, so statement III is true. Statement II is false.

---

## Example: a rational sequence by the derivative
:: role=example kp=monotonic-by-derivative

Let $a_n = \dfrac{n^2}{n+3}$ for $n \ge 1$ and let $f(x) = \dfrac{x^2}{x+3}$. Which of the following statements are true?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

The function $f$ is continuous and differentiable wherever $x + 3 \neq 0$, which includes all $x \ge 1$, and $f(n) = a_n$. A fraction of polynomials calls for the quotient rule:

$$f'(x) = \frac{2x\,(x+3) - x^2\cdot 1}{(x+3)^2} = \frac{x^2 + 6x}{(x+3)^2} = \frac{x\,(x+6)}{(x+3)^2}.$$

Now read the sign. The denominator $(x+3)^2$ is positive. For $x > 1$ both factors $x$ and $x + 6$ in the numerator are positive. So $f'(x) > 0$ for all $x > 1$.

- **Statement I** is false, since $f'$ is positive.
- **Statement II** is true.
- **Statement III** is false.

The answer is "II only". The terms $\tfrac14,\ \tfrac45,\ \tfrac32,\ \tfrac{16}{7},\ \dots$ do climb.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-3
? Let $a_n = \dfrac{n+4}{n^2}$ for $n \ge 1$ and let $f(x) = \dfrac{x+4}{x^2}$. Which of the following statements are true?

I. $f'(x) \le 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Use the quotient rule: $f'(x) = \dfrac{1\cdot x^2 - (x+4)\cdot 2x}{x^4} = \dfrac{-x^2 - 8x}{x^4} = -\dfrac{x+8}{x^3}$.
**Step:** For $x > 1$ both $x + 8$ and $x^3$ are positive, so $f'(x) < 0$. Statement I is true, the sequence is decreasing (statement III is true), and statement II is false.

---

:: role=check kp=monotonic-by-derivative id=monotonic-by-derivative-lesson-check-3b
? Let $a_n = 3n + \dfrac{12}{n}$ for $n \ge 1$ and let $f(x) = 3x + \dfrac{12}{x}$. Which of the following statements are true?

I. $f'(x) \ge 0$ for all $x > 1$

II. $a_n$ is an increasing sequence

III. $a_n$ is a decreasing sequence

1. I only
2. II only
3. III only
4. I and II only
5. None of the statements is true

**Correct:** 5

**Solution:**
**Step:** Differentiate: $f'(x) = 3 - \dfrac{12}{x^2} = \dfrac{3\left(x^2 - 4\right)}{x^2} = \dfrac{3(x-2)(x+2)}{x^2}$.
**Step:** For $1 < x < 2$ the factor $(x-2)$ is negative, so $f' < 0$; for $x > 2$ every factor is positive, so $f' > 0$. The sign changes inside $x > 1$, so the sequence is neither increasing nor decreasing and none of the statements is true.

---

# Lesson: recap
:: id=geometric-and-monotonic-sequences-recap minutes=8

## Geometric sequence convergence
:: role=example kp=geometric-sequence-convergence

Read the ratio $r$ (divide two neighbouring terms, read it off the formula after rewriting it as $a\cdot r^{\,n}$, or divide the recursion by $a_n$). Then: $|r| < 1$ gives the limit $0$; $r = 1$ gives the constant $a_1$; $r = -1$ or $|r| > 1$ diverges.

Fresh example: $a_n = \dfrac{5\cdot 2^{\,n+2}}{3^{\,n}} = 20\left(\tfrac23\right)^{n}$, so $r = \tfrac23$ and $|r| < 1$: the sequence converges to $0$.

---

## Parameter for geometric convergence
:: role=example kp=geometric-sequence-parameter

Rewrite the term as a constant times $r^{\,n}$ with $r$ in terms of $x$. For $x > 0$ the ratio is positive, so solve $0 < r \le 1$, multiplying by positive quantities to keep the direction.

Fresh example: $a_n = \dfrac{x^{\,2n}}{x^{\,n-3}} = x^{3}\cdot x^{\,n}$, so $r = x$, and the sequence converges exactly for $0 < x \le 1$.

---

## Increasing and decreasing from graphs and terms
:: role=example kp=monotonic-from-terms

Increasing means no term is smaller than the one before; decreasing means no term is larger; a constant sequence is both. Scan a graph left to right for any step up or any step down, or write out the first terms of a simple formula.

Fresh example: $a_n = \dfrac{4}{n}$ gives $4,\ 2,\ \tfrac43,\ 1,\ \dots$, so it is decreasing; $b_n = n^2 - 4n$ gives $-3,\ -4,\ -3,\ 0,\ \dots$, which falls and then rises, so it is neither.

---

## Difference or ratio
:: role=example kp=monotonic-by-difference-or-ratio

The difference test: the sign of $a_{n+1} - a_n$ for all $n \ge 1$. The ratio test (positive terms only): compare $\dfrac{a_{n+1}}{a_n}$ with $1$ for all $n \ge 1$. Use the ratio when powers and factorials cancel.

Fresh example: $a_n = \dfrac{3^{\,n}}{(n+1)!}$ has $\dfrac{a_{n+1}}{a_n} = \dfrac{3}{n+2} \le 1$ for $n \ge 1$, so it is decreasing.

---

## Derivative
:: role=example kp=monotonic-by-derivative

Let $f(n) = a_n$ and check the sign of $f'(x)$ for all $x > 1$: $f' \ge 0$ throughout means increasing, $f' \le 0$ throughout means decreasing, a change of sign means neither.

Fresh example: $a_n = n^2 - 10n$ has $f'(x) = 2x - 10$, which changes sign at $x = 5$ inside $x > 1$, so the sequence is neither increasing nor decreasing.
