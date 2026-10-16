---
topic: continuous-expected-value
title: The mean of a continuous random variable
order: 250
kps:
  - key: continuous-expected-value
    title: "Expected value E[X] of a continuous random variable, including E[aX + b]"
    prerequisites: [pdf-infinite-domains/pdf-infinite-domains, mean-and-variance-of-rv/expected-value, expectation-properties/linear-expectation, integration-by-parts/integration-by-parts]
---

# Lesson: full
:: id=continuous-expected-value-lesson minutes=16 title="The mean of a continuous random variable"

## From a sum to an integral
:: role=tutorial kp=continuous-expected-value

For a discrete variable, the mean is a weighted average: each value $x$ is weighted by its probability $p(x)$, and we add up.

$$E(X) = \sum x\,p(x).$$

A continuous variable has no point probabilities, only a density $f(x)$. The weight of a thin slice of width $dx$ at $x$ is $f(x)\,dx$, so the sum becomes an integral over the support $S$ (the set where $f$ is not zero):

$$\mu = E(X) = \int_S x\,f(x)\,dx.$$

Here $S$ may be a finite interval, or run to $\infty$ for a tail. The mean is the balance point of the density curve: if the area under $f$ were a thin plate of metal, it would balance on a pivot at $\mu$.

Notice that we only multiply the density by an extra factor of $x$. Everything else (integrate over the support, use the antiderivative) is what you did to check that $\int f = 1$.

---

## Example: the mean from a simple density
:: role=example kp=continuous-expected-value id=continuous-expected-value-sec1

A particle's normalized position $X$ on a unit track has pdf $f(x) = 4x^3$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(X)$.

**Step 1: recall the formula.** For a continuous variable with support $S$, $E(X) = \int_S x\,f(x)\,dx$.

**Step 2: set up.** The support is $[0, 1]$ and $f(x) = 4x^3$, so we integrate $x \cdot 4x^3$ from $0$ to $1$:

$$E(X) = \int_0^1 x \cdot 4x^3\,dx = \int_0^1 4x^4\,dx.$$

**Step 3: integrate.** The antiderivative of $4x^4$ is $\frac{4x^5}{5}$, so

$$E(X) = \Big[\tfrac{4x^5}{5}\Big]_0^1 = \tfrac45.$$

**Step 4: check.** The density $4x^3$ grows with $x$, so the mass is piled near $1$. A mean of $0.8$, well above the midpoint $0.5$ and still inside $[0, 1]$, is what we expect.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-1a
? $X$ has pdf $f(x) = 2(1 - x)$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 0.333
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. Here that is $\int_0^1 x \cdot 2(1-x)\,dx = \int_0^1 (2x - 2x^2)\,dx$.
**Step:** The antiderivative is $x^2 - \frac{2x^3}{3}$. At $x = 1$ it equals $1 - \frac23 = \frac13$, and at $0$ it is $0$. So $E(X) = \frac13 \approx 0.333$, which is below $0.5$ as it should be, since this density is largest near $0$.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-1b
? A decay time $X$ has pdf $f(x) = \dfrac{8}{x^9}$ for $x \ge 1$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.143
**Tolerance:** 0.0005

**Solution:**
**Step:** The support runs to $\infty$, so the integral is improper: $E(X) = \int_1^\infty x \cdot \frac{8}{x^9}\,dx = \int_1^\infty 8x^{-8}\,dx$.
**Step:** The antiderivative of $8x^{-8}$ is $-\frac{8}{7}x^{-7}$. At $\infty$ it tends to $0$, and at $1$ it is $-\frac87$. So $E(X) = 0 - \left(-\frac87\right) = \frac87 \approx 1.143$.

---

## Piecewise densities
:: role=tutorial kp=continuous-expected-value

When the density has a different formula on different parts of the support, the mean is still one integral of $x f(x)$ over the whole support, but you cannot integrate it in one go. Split it at the points where the formula changes and add the pieces:

$$E(X) = \int_a^c x\,f_1(x)\,dx + \int_c^b x\,f_2(x)\,dx.$$

Use each piece's own formula on its own interval, and be sure the intervals together cover the whole support exactly once.

---

## Example: a two-piece density
:: role=example kp=continuous-expected-value id=continuous-expected-value-sec2

A queue's waiting time $X$ (in minutes) has pdf

$$f(x) = \begin{cases} \dfrac25, & 0 \le x \le 1, \\[4pt] \dfrac{3x}{20}, & 1 < x \le 3, \\[4pt] 0, & \text{otherwise.} \end{cases}$$

Find $E(X)$.

**Step 1: recall the formula.** $E(X) = \int_S x f(x)\,dx$, and because $f$ changes formula at $x = 1$ we integrate each piece separately and add.

**Step 2: first piece.** On $[0, 1]$ the integrand is $x \cdot \frac25 = \frac{2x}{5}$:

$$\int_0^1 \frac{2x}{5}\,dx = \Big[\tfrac{x^2}{5}\Big]_0^1 = \tfrac15.$$

**Step 3: second piece.** On $[1, 3]$ the integrand is $x \cdot \frac{3x}{20} = \frac{3x^2}{20}$:

$$\int_1^3 \frac{3x^2}{20}\,dx = \Big[\tfrac{x^3}{20}\Big]_1^3 = \tfrac{27 - 1}{20} = \tfrac{13}{10}.$$

**Step 4: add.** $E(X) = \frac15 + \frac{13}{10} = \frac{15}{10} = \frac32$ minutes.

**Step 5: check.** The mean $1.5$ lies inside the support $[0, 3]$, and more than half the probability ($\frac35$) is spent on $[1, 3]$, so a mean past the midpoint of $[0, 1]$ makes sense.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-2a
? $X$ has pdf $f(x) = \dfrac13$ for $0 \le x \le 1$, $f(x) = \dfrac{4x}{9}$ for $1 < x \le 2$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.204
**Tolerance:** 0.0005

**Solution:**
**Step:** Split at $x = 1$. First piece: $\int_0^1 x \cdot \frac13\,dx = \Big[\frac{x^2}{6}\Big]_0^1 = \frac16$.
**Step:** Second piece: $\int_1^2 x \cdot \frac{4x}{9}\,dx = \Big[\frac{4x^3}{27}\Big]_1^2 = \frac{4(8 - 1)}{27} = \frac{28}{27}$.
**Step:** Add: $E(X) = \frac16 + \frac{28}{27} = \frac{9 + 56}{54} = \frac{65}{54} \approx 1.204$.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-2b
? $X$ has pdf $f(x) = \dfrac12$ for $0 \le x \le 1$, $f(x) = \dfrac{1}{x^3}$ for $x > 1$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.25
**Tolerance:** 0.0005

**Solution:**
**Step:** Split at $x = 1$. First piece: $\int_0^1 x \cdot \frac12\,dx = \Big[\frac{x^2}{4}\Big]_0^1 = \frac14$.
**Step:** Second piece, an improper integral: $\int_1^\infty x \cdot x^{-3}\,dx = \int_1^\infty x^{-2}\,dx = \big[-x^{-1}\big]_1^\infty = 0 - (-1) = 1$.
**Step:** Add: $E(X) = \frac14 + 1 = \frac54 = 1.25$.

---

## The mean of aX + b
:: role=tutorial kp=continuous-expected-value

To find the mean of a linear function such as $3X + 5$, you do not need a new integral. The linearity rule from the discrete case holds for every random variable:

$$E(aX + b) = a\,E(X) + b.$$

So find $E(X)$ first, then scale by $a$ and shift by $b$. The shift $b$ moves the mean by $b$, and the scale $a$ stretches it by $a$.

---

## Example: the mean of a linear function
:: role=example kp=continuous-expected-value id=continuous-expected-value-sec3

A sensor's normalized error $X$ has pdf $f(x) = 3(1 - x)^2$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(4X + 2)$.

**Step 1: recall the rule.** $E(aX + b) = aE(X) + b$. Here $a = 4$ and $b = 2$, so we need $E(X)$ first.

**Step 2: find $E(X)$.** Expand $x \cdot 3(1-x)^2 = 3x - 6x^2 + 3x^3$, then integrate over $[0, 1]$:

$$E(X) = \Big[\tfrac{3x^2}{2} - 2x^3 + \tfrac{3x^4}{4}\Big]_0^1 = \tfrac32 - 2 + \tfrac34 = \tfrac14.$$

**Step 3: apply the rule.** $E(4X + 2) = 4 \cdot \frac14 + 2 = 3$.

**Step 4: check.** The density is largest at $0$, so $X$ is small on average ($\frac14$), and $4 \cdot \frac14 + 2 = 3$ sits just above the shift $2$, as expected.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-3a
? $X$ has pdf $f(x) = 2x$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(6X - 1)$.

**Answer:** 3
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $E(aX + b) = aE(X) + b$ with $a = 6$, $b = -1$. First, $E(X) = \int_0^1 x \cdot 2x\,dx = \Big[\frac{2x^3}{3}\Big]_0^1 = \frac23$.
**Step:** Then $E(6X - 1) = 6 \cdot \frac23 - 1 = 4 - 1 = 3$.

---

:: role=check kp=continuous-expected-value id=continuous-expected-value-lesson-check-3b
? $X$ has pdf $f(x) = \dfrac{x}{4}$ for $1 \le x \le 3$, and $0$ otherwise. Find $E(3 - 2X)$, to $3$ decimal places.

**Answer:** -1.333
**Tolerance:** 0.0005

**Solution:**
**Step:** $E(X) = \int_1^3 x \cdot \frac{x}{4}\,dx = \Big[\frac{x^3}{12}\Big]_1^3 = \frac{27 - 1}{12} = \frac{13}{6}$.
**Step:** The linear rule works with a negative $a$ too: $E(3 - 2X) = 3 - 2 \cdot \frac{13}{6} = 3 - \frac{13}{3} = -\frac43 \approx -1.333$.

---

# Lesson: recap
:: id=continuous-expected-value-recap minutes=4 title="Recap: the mean of a continuous random variable"

## The mean
:: role=tutorial kp=continuous-expected-value

- $E(X) = \int_S x\,f(x)\,dx$, the integral of $x$ times the density over the support (it may run to $\infty$).
- If $f$ has several pieces, integrate $x f(x)$ on each piece with its own formula and add.
- $E(aX + b) = aE(X) + b$: find $E(X)$ once, then scale and shift.

Example: $f(x) = \dfrac{x}{2}$ on $[0, 2]$. Then $E(X) = \int_0^2 \dfrac{x^2}{2}\,dx = \dfrac{8}{6} = \dfrac43$, and $E(3X - 1) = 3 \cdot \dfrac43 - 1 = 3$.
