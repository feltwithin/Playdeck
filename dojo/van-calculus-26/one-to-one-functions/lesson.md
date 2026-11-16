---
topic: one-to-one-functions
title: One-to-one functions and inverse values
order: 230
kps:
  - key: one-to-one-and-inverse-values
    title: "Deciding whether a function is one-to-one, and reading inverse values and the inverse's domain and range"
    prerequisites: [domain-and-range/domain-and-range]
---

# Lesson: full
:: id=one-to-one-lesson minutes=12 title="One-to-one functions and inverse values"

## One-to-one functions
:: role=tutorial kp=one-to-one-and-inverse-values

A function $f$ is **one-to-one** if it never takes the same value twice:

$$x_1 \ne x_2 \implies f(x_1) \ne f(x_2).$$

On a graph this is the **horizontal line test**: no horizontal line meets the graph more than once.

Only a one-to-one function can be undone. If $f(1) = f(5) = 3$, an "undo" machine fed $3$ would not know whether to return $1$ or $5$.

Strictly increasing or strictly decreasing functions are one-to-one. $x^2$ is not ($f(-2) = f(2)$), but $x^2$ restricted to $x \ge 0$ is. Periodic functions like $\sin x$ are never one-to-one on all of $\mathbb{R}$.

---

## Example: testing for one-to-one
:: role=example kp=one-to-one-and-inverse-values id=one-to-one-sec1

Which of $f(x) = 2x - 3$, $g(x) = x^4 - 16$ and $h(x) = 1 + \cos x$ ($0 \le x \le \pi$) are one-to-one?

**Step 1: the test.** Look for two different inputs with the same output; one such pair means "not one-to-one".

**Step 2: $f$.** A line with slope $2 \ne 0$ is strictly increasing, so different inputs give different outputs: one-to-one.

**Step 3: $g$.** $g(-1) = g(1) = -15$: even powers forget the sign. **Not** one-to-one.

**Step 4: $h$.** On $[0, \pi]$, $\cos x$ decreases strictly from $1$ to $-1$, so $h$ decreases from $2$ to $0$: one-to-one. On all of $\mathbb{R}$ it would not be, since it repeats every $2\pi$.

---

:: role=check kp=one-to-one-and-inverse-values id=one-to-one-check-1a
? Which function is **not** one-to-one?

1. $f(x) = \sqrt[3]{x}$
2. $f(x) = 5 - 4x$
3. $f(x) = 1 - \sin x$
4. $f(x) = e^x$
5. $f(x) = x^3 + x$

**Correct:** 3

**Solution:**
**Step:** $1 - \sin x$ is periodic: $f(0) = f(\pi) = 1$, so a horizontal line meets it many times. The others are strictly increasing or decreasing, so they are one-to-one.

---

:: role=check kp=one-to-one-and-inverse-values id=one-to-one-check-1b
? A function is given by a table: $f(1) = 1.5$, $f(2) = 2.0$, $f(3) = 3.6$, $f(4) = 5.3$, $f(5) = 2.8$, $f(6) = 2.0$. Is $f$ one-to-one?

1. Yes, because every input has an output.
2. Yes, because the outputs are all positive.
3. No, because $f(2) = f(6)$.
4. No, because $f$ is not increasing.
5. Yes, because no input is repeated.

**Correct:** 3

**Solution:**
**Step:** One-to-one forbids two inputs with the same output, and $f(2) = f(6) = 2.0$. Option 5 only checks that $f$ is a function. Option 4 is not the reason: a function can rise and fall and still be one-to-one, if it never repeats a value.

---

## The inverse function
:: role=tutorial kp=one-to-one-and-inverse-values

If $f$ is one-to-one with domain $A$ and range $B$, its **inverse** $f^{-1}$ has domain $B$ and range $A$, and

$$f^{-1}(y) = x \iff f(x) = y.$$

So the inverse **swaps** inputs and outputs: $D(f^{-1}) = R(f)$ and $R(f^{-1}) = D(f)$. It undoes $f$:

$$f^{-1}(f(x)) = x, \qquad f(f^{-1}(y)) = y.$$

To find $f^{-1}(b)$ without a formula, solve $f(x) = b$, often by spotting a nice $x$. Note: $f^{-1}(x)$ does **not** mean $\frac{1}{f(x)}$.

---

## Example: an inverse value with no formula
:: role=example kp=one-to-one-and-inverse-values id=one-to-one-sec2

Let $f(x) = x^5 + x^3 + x$. Find $f^{-1}(3)$ and $f\big(f^{-1}(2)\big)$.

**Step 1: why an inverse exists.** Each term is increasing, so $f$ is strictly increasing and one-to-one.

**Step 2: $f^{-1}(3)$.** We need the $x$ with $f(x) = 3$. Try small numbers: $f(1) = 1 + 1 + 1 = 3$. So $f^{-1}(3) = 1$.

**Step 3: $f(f^{-1}(2))$.** $f$ undoes $f^{-1}$, so this is $2$, even though $f^{-1}(2)$ itself is not a nice number.

**Step 4: the trap.** $f^{-1}(3)$ is not $\frac{1}{f(3)} = \frac{1}{273}$.

---

:: role=check kp=one-to-one-and-inverse-values id=one-to-one-check-2a
? If $f$ is one-to-one and $f(6) = 17$, find $f^{-1}(17)$.

**Answer:** 6

**Solution:**
**Step:** $f^{-1}(17) = x$ means $f(x) = 17$, and that happens at $x = 6$. The inverse sends the output back to its input.

---

:: role=check kp=one-to-one-and-inverse-values id=one-to-one-check-2b
? Let $h(x) = x + \sqrt{x}$. Find $h^{-1}(6)$.

**Answer:** 4

**Solution:**
**Step:** Solve $x + \sqrt x = 6$ by trying perfect squares: $h(4) = 4 + 2 = 6$. So $h^{-1}(6) = 4$; $h$ is increasing, so it is the only solution.

---

# Lesson: recap
:: id=one-to-one-recap minutes=3

## Method
:: role=tutorial kp=one-to-one-and-inverse-values

One-to-one: no output repeats (horizontal line test). Strictly monotone functions qualify; even and periodic functions don't, unless restricted.

$f^{-1}(b)$ is the $x$ with $f(x) = b$. The inverse swaps domain and range, and $f^{-1}(f(x)) = x$, $f(f^{-1}(y)) = y$. $f^{-1}(x) \ne \frac{1}{f(x)}$.

Example: if $f^{-1}(3) = 2$, then $f(2) = 3$.
