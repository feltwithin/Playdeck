---
topic: pdf-infinite-domains
title: Densities on infinite domains
order: 242
kps:
  - key: pdf-infinite-domains
    title: "Densities on infinite domains: validity, constants and tail probabilities"
    prerequisites: [pdf-probabilities/pdf-probabilities, improper-exponential-integrals/improper-exponential-integrals]
---

# Lesson: full
:: id=pdf-infinite-domains-lesson minutes=14 title="Densities on infinite domains"

## Infinite intervals
:: role=tutorial kp=pdf-infinite-domains

Many engineering variables, such as lifetimes and waiting times, have no firm upper limit, so the support is an infinite interval like $[0, \infty)$. The two pdf conditions are unchanged ($f \ge 0$ and total area $1$), but the total-area condition becomes an **improper integral**: replace $\infty$ by a limit.

For example, $f(x) = 2e^{-2x}$ for $x \ge 0$ is nonnegative, and

$$\int_0^\infty 2e^{-2x}\,dx = \Big[-e^{-2x}\Big]_0^\infty = 0 - (-1) = 1.$$

The curve never reaches $0$, yet the area under all of it is finite.

![Graph of f(x) = 2e^(−2x) for x ≥ 0: it starts at 2 and decays towards 0 without reaching it; the shaded area under the whole curve is 1](https://posh-nightingale-269.convex.site/dojo/figures/76d288290043667b.svg)

The same idea gives probabilities over infinite intervals: $P(X > c) = \int_c^\infty f(x)\,dx$. If the integral does not settle to a finite number, the function cannot be a pdf.

---

## Example: validity on an infinite domain
:: role=example kp=pdf-infinite-domains id=pdf-infinite-domains-sec1

Let $f(x) = \dfrac{3}{(x + 1)^4}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

**Step 1: recall the conditions.** A pdf needs $f \ge 0$ and total area $1$. Over an infinite domain, the area is an improper integral.

**Step 2: statement I.** For $x \ge 0$ the denominator $(x + 1)^4$ is positive, so $f > 0$. Statement I is true.

**Step 3: statement II.** Rewrite $f$ as $3(x + 1)^{-4}$ and integrate:

$$\int_0^\infty 3(x + 1)^{-4}\,dx = \left[-\frac{1}{(x + 1)^3}\right]_0^\infty.$$

As $x \to \infty$, $\frac{1}{(x + 1)^3} \to 0$, and at $x = 0$ it equals $1$. So the integral is $0 - (-1) = 1$. Statement II is true.

**Step 4: statement III.** Both conditions hold, so $f$ is valid. Answer: "I, II and III".

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-1
? Let $f(x) = \dfrac{5}{x^6}$ for $x \ge 1$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x \ge 1$.

II. $\displaystyle\int_1^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** The two pdf conditions are $f \ge 0$ and total area $1$. For $x \ge 1$, $\frac{5}{x^6} > 0$, so I is true.
**Step:** $\displaystyle\int_1^\infty 5x^{-6}\,dx = \left[-x^{-5}\right]_1^\infty = 0 - (-1) = 1$, so II is true, and therefore III is true: option 5.

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-1b
? Let $f(x) = 3e^{-x}$ for $x \ge 0$, and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x \ge 0$.

II. $\displaystyle\int_0^\infty f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Check the two conditions in turn. For $x \ge 0$, $3e^{-x} > 0$, so statement I is true.
**Step:** $\displaystyle\int_0^\infty 3e^{-x}\,dx = \left[-3e^{-x}\right]_0^\infty = 0 - (-3) = 3$, not $1$. So II is false, and then III is false as well. Only I is true: option 1.

---

## Example: the constant on an infinite domain
:: role=example kp=pdf-infinite-domains id=pdf-infinite-domains-sec2

The function $f(x) = \dfrac{k}{(3x + 2)^2}$ for $x \ge 0$, and $0$ otherwise, is a pdf. Find $k$.

**Step 1: use the total-area condition.** $\displaystyle\int_0^\infty \frac{k}{(3x + 2)^2}\,dx = 1$.

**Step 2: integrate.** An antiderivative of $(3x + 2)^{-2}$ is $-\dfrac{1}{3(3x + 2)}$ (the $3$ in the denominator undoes the chain rule). So

$$k\left[-\frac{1}{3(3x + 2)}\right]_0^\infty = k\left(0 + \frac{1}{6}\right) = \frac{k}{6}.$$

**Step 3: solve.** $\frac{k}{6} = 1$, so $k = 6$.

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-2
? The function $f(x) = \dfrac{k}{x^3}$ for $x \ge 1$, and $0$ otherwise, is a pdf. Find $k$.

**Answer:** 2
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area is $\displaystyle\int_1^\infty kx^{-3}\,dx = k\left[-\frac{1}{2x^2}\right]_1^\infty = k\cdot\frac12$.
**Step:** Setting $\frac{k}{2} = 1$ gives $k = 2$. Positive $k$ keeps $f \ge 0$.

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-2b
? The function $f(x) = k e^{-x/10}$ for $x \ge 0$, and $0$ otherwise, is a pdf. Find $k$.

**Answer:** \frac{1}{10}
**Tolerance:** 0.00005

**Solution:**
**Step:** The area under $f$ must be $1$: $\displaystyle\int_0^\infty k e^{-x/10}\,dx = k\left[-10e^{-x/10}\right]_0^\infty = 10k$.
**Step:** Setting $10k = 1$ gives $k = \frac{1}{10}$.

---

## Example: a tail probability
:: role=example kp=pdf-infinite-domains id=pdf-infinite-domains-sec3

$X$ has pdf $f(x) = \dfrac14 e^{-x/4}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 8)$.

**Step 1: recall the rule.** $P(X > 8) = \displaystyle\int_8^\infty f(x)\,dx$, the area under the curve to the right of $8$.

**Step 2: integrate.** An antiderivative of $\frac14 e^{-x/4}$ is $-e^{-x/4}$ (check by differentiating: the chain rule brings down $-\frac14$, and the minus sign cancels it). So

$$\int_8^\infty \frac14 e^{-x/4}\,dx = \Big[-e^{-x/4}\Big]_8^\infty = 0 + e^{-2}.$$

**Step 3: evaluate.** $e^{-2} \approx 0.1353$.

**Step 4: check.** The mean of this variable is $4$, so exceeding $8$ should be fairly unlikely, about one in seven. That matches.

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-3
? $X$ has pdf $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and $0$ otherwise. Find $P(X > 5)$.

**Answer:** \frac{1}{25}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area to the right of $5$: $\displaystyle\int_5^\infty 2x^{-3}\,dx$.
**Step:** $\displaystyle\Big[-x^{-2}\Big]_5^\infty = 0 + \frac{1}{25} = \frac{1}{25}$.

---

:: role=check kp=pdf-infinite-domains id=pdf-infinite-domains-lesson-check-3b
? $X$ has pdf $f(x) = \dfrac12 e^{-x/2}$ for $x \ge 0$, and $0$ otherwise. Find $P(X > 3)$, to $4$ decimal places.

**Answer:** 0.2231
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area to the right of $3$: $\displaystyle\int_3^\infty \frac12 e^{-x/2}\,dx$.
**Step:** An antiderivative is $-e^{-x/2}$, so the integral is $0 + e^{-3/2} = e^{-1.5} \approx 0.2231$.

# Lesson: recap
:: id=pdf-infinite-domains-recap minutes=3 title="Densities on infinite domains recap"

## Improper integrals
:: role=tutorial kp=pdf-infinite-domains

On an infinite support the pdf conditions are the same, $f \ge 0$ and total area $1$, but the area is an improper integral: integrate up to $b$, then let $b \to \infty$. A curve that decays toward $0$ is not enough; the integral must settle to a finite number. Constants and tail probabilities $P(X > c) = \int_c^\infty f(x)\,dx$ work the same way.

Example: $f(x) = k e^{-x/5}$ on $x \ge 0$ has area $5k$, so $k = \frac15$, and then $P(X > 5) = e^{-1} \approx 0.368$.
