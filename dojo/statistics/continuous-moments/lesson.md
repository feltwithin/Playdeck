---
topic: continuous-moments
title: Moments of a continuous random variable
order: 251
kps:
  - key: continuous-moments
    title: "Moments E[X^n] and E[g(X)] of a continuous random variable"
    prerequisites: [continuous-expected-value/continuous-expected-value, integration-by-parts-twice/integration-by-parts-twice]
---

# Lesson: full
:: id=continuous-moments-lesson minutes=16 title="Moments of a continuous random variable"

## The second moment
:: role=tutorial kp=continuous-moments

The mean $E(X) = \int_S x f(x)\,dx$ is only the first of a family of numbers called **moments**. To get the mean of any function $g(X)$, replace $x$ by $g(x)$ inside the integral and keep the density:

$$E[g(X)] = \int_S g(x)\,f(x)\,dx.$$

The most useful case after the mean is $g(x) = x^2$, which gives the **second moment**:

$$E(X^2) = \int_S x^2 f(x)\,dx.$$

It is not the square of the mean: $E(X^2)$ and $[E(X)]^2$ are different numbers, and the gap between them is the variance (the next lesson). For a piecewise pdf, split the integral at the breakpoints and add, exactly as for the mean. The support may include negative numbers, so the lower limit may be negative.

---

## Example: the second moment of a two-piece density
:: role=example kp=continuous-moments id=continuous-moments-sec1

A signal offset $X$ has pdf

$$f(x) = \begin{cases} \dfrac{1}{10}, & -2 \le x < 0, \\[4pt] \dfrac{2x}{5}, & 0 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$

Find $E(X^2)$.

**Step 1: recall the formula.** $E(X^2) = \int_S x^2 f(x)\,dx$. The density changes formula at $x = 0$, so we integrate each piece and add.

**Step 2: the piece on $[-2, 0)$.** The integrand is $x^2 \cdot \frac{1}{10} = \frac{x^2}{10}$:

$$\int_{-2}^{0} \frac{x^2}{10}\,dx = \Big[\frac{x^3}{30}\Big]_{-2}^{0} = 0 - \frac{-8}{30} = \frac{4}{15}.$$

The lower limit is negative, so $x^3 = -8$ there, and subtracting it adds a positive amount. (Because $x^2 \ge 0$, a second-moment integral is never negative.)

**Step 3: the piece on $[0, 2]$.** The integrand is $x^2 \cdot \frac{2x}{5} = \frac{2x^3}{5}$:

$$\int_0^2 \frac{2x^3}{5}\,dx = \Big[\frac{x^4}{10}\Big]_0^2 = \frac{16}{10} = \frac85.$$

**Step 4: add.** $E(X^2) = \frac{4}{15} + \frac85 = \frac{4 + 24}{15} = \frac{28}{15} \approx 1.867$.

**Step 5: check.** $X$ lies in $[-2, 2]$, so $X^2 \le 4$, and $1.867$ is a plausible average of values of $X^2$ between $0$ and $4$.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-1a
? A decay time $X$ has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ otherwise. Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 2
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$, and the support $x \ge 1$ makes it an improper integral: $\int_1^\infty x^2 \cdot \frac{4}{x^5}\,dx = \int_1^\infty 4x^{-3}\,dx$.
**Step:** The antiderivative of $4x^{-3}$ is $-2x^{-2}$. It tends to $0$ at $\infty$ and equals $-2$ at $1$, so $E(X^2) = 0 - (-2) = 2$.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-1b
? A normalized strain $X$ has pdf $f(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$, and $0$ otherwise. Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 5.4
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $E(X^2) = \int_S x^2 f(x)\,dx$. The integrand is $x^2 \cdot \frac{x^2}{9} = \frac{x^4}{9}$, to be integrated over $[0, 3]$.
**Step:** The antiderivative is $\frac{x^5}{45}$, so $E(X^2) = \frac{243}{45} - 0 = \frac{27}{5} = 5.4$.

---

## Higher moments
:: role=tutorial kp=continuous-moments

Nothing stops us from using $g(x) = x^n$ for any positive integer $n$. The **$n$th moment** (or $n$th raw moment) of $X$ is

$$E(X^n) = \int_S x^n f(x)\,dx.$$

The first moment is the mean and the second moment is $E(X^2)$. Third, fourth and higher moments follow the same recipe: multiply the density by $x^n$, integrate over each piece, add. Keep an eye on a tail that runs to $\infty$: the integral only converges if the density shrinks faster than $x^{-(n+1)}$, so heavier tails need a faster-decaying pdf.

---

## Example: a higher moment of a piecewise density
:: role=example kp=continuous-moments id=continuous-moments-sec2

A load $X$ has pdf

$$f(x) = \begin{cases} \dfrac{3x^2}{16}, & 0 \le x \le 2, \\[4pt] \dfrac14, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise.} \end{cases}$$

Find $E(X^3)$.

**Step 1: recall the formula.** The third moment is $E(X^3) = \int_S x^3 f(x)\,dx$. The density changes at $x = 2$, so we split there.

**Step 2: first piece, $[0, 2]$.** The integrand is $x^3 \cdot \frac{3x^2}{16} = \frac{3x^5}{16}$:

$$\int_0^2 \frac{3x^5}{16}\,dx = \Big[\frac{x^6}{32}\Big]_0^2 = \frac{64}{32} = 2.$$

**Step 3: second piece, $[2, 4]$.** The integrand is $x^3 \cdot \frac14 = \frac{x^3}{4}$:

$$\int_2^4 \frac{x^3}{4}\,dx = \Big[\frac{x^4}{16}\Big]_2^4 = \frac{256 - 16}{16} = 15.$$

**Step 4: add.** $E(X^3) = 2 + 15 = 17$.

**Step 5: check.** $X$ takes values up to $4$, so $X^3$ goes up to $64$. Half the probability is on $[2, 4]$, where $X^3$ lies between $8$ and $64$, so an average of $17$ is plausible.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-2a
? A pulse height $X$ has pdf $f(x) = 4x^3$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(X^3)$, to $3$ decimal places.

**Answer:** 0.571
**Tolerance:** 0.0005

**Solution:**
**Step:** The third moment is $\int_S x^3 f(x)\,dx = \int_0^1 x^3 \cdot 4x^3\,dx = \int_0^1 4x^6\,dx$.
**Step:** The antiderivative is $\frac{4x^7}{7}$, so $E(X^3) = \frac47 \approx 0.571$.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-2b
? A relay's lifetime $X$ has pdf $f(x) = \dfrac{6}{x^7}$ for $x \ge 1$, and $0$ otherwise. Find $E(X^3)$. Give your answer as a decimal.

**Answer:** 2
**Tolerance:** 0.0005

**Solution:**
**Step:** The third moment is $\int_1^\infty x^3 \cdot \frac{6}{x^7}\,dx = \int_1^\infty 6x^{-4}\,dx$. The tail decays as $x^{-7}$, which beats the $x^{-4}$ needed, so the integral converges.
**Step:** An antiderivative of $6x^{-4}$ is $-2x^{-3}$. It tends to $0$ at $\infty$ and equals $-2$ at $1$, so $E(X^3) = 2$.

---

## Moments of a transformed variable
:: role=tutorial kp=continuous-moments

Expected value is linear, so for constants $a$, $b$, $c$,

$$E(aX^2 + bX + c) = a\,E(X^2) + b\,E(X) + c.$$

You rarely need to integrate $(ax^2 + bx + c)f(x)$ directly. Compute each moment you need once ($E(X)$, $E(X^2)$, and so on), then combine them. If the problem hands you one of the moments, use it and compute only the missing ones.

---

## Example: E of a quadratic in X
:: role=example kp=continuous-moments id=continuous-moments-sec3

A drift $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise, and it is known that $E(X) = \dfrac43$. Find $E(3X^2 - 2X)$.

**Step 1: split by linearity.** $E(3X^2 - 2X) = 3E(X^2) - 2E(X)$. We were given $E(X)$, so only $E(X^2)$ is missing.

**Step 2: compute the second moment.**

$$E(X^2) = \int_0^2 x^2 \cdot \frac{x}{2}\,dx = \int_0^2 \frac{x^3}{2}\,dx = \Big[\frac{x^4}{8}\Big]_0^2 = 2.$$

**Step 3: combine.** $E(3X^2 - 2X) = 3 \cdot 2 - 2 \cdot \frac43 = 6 - \frac83 = \frac{10}{3} \approx 3.333$.

**Step 4: check.** $X$ is between $0$ and $2$, so $3X^2 - 2X$ goes from $0$ up to $12 - 4 = 8$; an average of $3.33$ fits.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-3a
? $X$ has pdf $f(x) = 4x^3$ for $0 \le x \le 1$, and $0$ otherwise, and $E(X) = \dfrac45$. Find $E(6X^2 + X - 2)$, to $3$ decimal places.

**Answer:** 2.8
**Tolerance:** 0.0005

**Solution:**
**Step:** By linearity, $E(6X^2 + X - 2) = 6E(X^2) + E(X) - 2$. We have $E(X) = \frac45$ and need $E(X^2)$.
**Step:** $E(X^2) = \int_0^1 x^2 \cdot 4x^3\,dx = \Big[\frac{4x^6}{6}\Big]_0^1 = \frac23$.
**Step:** Combine: $6 \cdot \frac23 + \frac45 - 2 = 4 + 0.8 - 2 = 2.8$.

---

:: role=check kp=continuous-moments id=continuous-moments-lesson-check-3b
? $X$ has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise, and $E(X) = \dfrac32$. Find $E(2X^2 - 4X + 1)$, to $3$ decimal places.

**Answer:** -0.2
**Tolerance:** 0.0005

**Solution:**
**Step:** By linearity, $E(2X^2 - 4X + 1) = 2E(X^2) - 4E(X) + 1$, with $E(X) = \frac32$ given.
**Step:** $E(X^2) = \int_0^2 x^2 \cdot \frac{3x^2}{8}\,dx = \Big[\frac{3x^5}{40}\Big]_0^2 = \frac{96}{40} = \frac{12}{5}$.
**Step:** Combine: $2 \cdot \frac{12}{5} - 4 \cdot \frac32 + 1 = 4.8 - 6 + 1 = -0.2$. The result is negative because the linear term outweighs the quadratic one; that is fine, since it is a mean of a quantity that can be negative.

---

# Lesson: recap
:: id=continuous-moments-recap minutes=4 title="Recap: moments of a continuous random variable"

## Moments
:: role=tutorial kp=continuous-moments

- The $n$th moment is $E(X^n) = \int_S x^n f(x)\,dx$; $n = 1$ gives the mean and $n = 2$ the second moment.
- For any function, $E[g(X)] = \int_S g(x) f(x)\,dx$. Split the integral at each breakpoint of a piecewise pdf, and use improper integrals for tails.
- By linearity, $E(aX^2 + bX + c) = aE(X^2) + bE(X) + c$. Compute each needed moment once, reuse any that are given.

Example: $f(x) = \dfrac{x}{2}$ on $[0, 2]$. Then $E(X^3) = \int_0^2 \dfrac{x^4}{2}\,dx = \dfrac{16}{5}$.
