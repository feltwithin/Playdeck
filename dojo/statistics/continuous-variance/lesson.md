---
topic: continuous-variance
title: The variance of a continuous random variable
order: 252
kps:
  - key: continuous-variance
    title: "Variance and standard deviation of a continuous random variable, including Var(aX + b)"
    prerequisites: [continuous-moments/continuous-moments, variance-of-rv/variance-of-rv, variance-properties/linear-functions-of-rv]
---

# Lesson: full
:: id=continuous-variance-lesson minutes=15 title="The variance of a continuous random variable"

## Variance: the shortcut formula
:: role=tutorial kp=continuous-variance

The variance measures how far $X$ typically lies from its mean $\mu = E(X)$. Its definition is an expected squared distance:

$$\sigma^2 = V(X) = E\big[(X - \mu)^2\big] = \int_S (x - \mu)^2 f(x)\,dx.$$

Expanding the square and using linearity gives a shortcut that is easier to compute, because it uses two moments we already know how to find:

$$V(X) = E(X^2) - [E(X)]^2.$$

So: find $E(X)$ (first moment), find $E(X^2)$ (second moment), square the first and subtract. The standard deviation is $\sigma = \sqrt{V(X)}$, in the same units as $X$. Since a variance can never be negative, a negative result means an arithmetic slip.

---

## Example: variance when the mean is given
:: role=example kp=continuous-variance id=continuous-variance-sec1

A normalized sensor error $X$ has pdf $f(x) = 4x^3$ for $0 \le x \le 1$, and $0$ otherwise. It is known that $E(X) = \dfrac45$. Find $V(X)$.

**Step 1: recall the formula.** $V(X) = E(X^2) - [E(X)]^2$. We are given $E(X)$, so we only need the second moment.

**Step 2: the second moment.**

$$E(X^2) = \int_0^1 x^2 \cdot 4x^3\,dx = \int_0^1 4x^5\,dx = \Big[\frac{2x^6}{3}\Big]_0^1 = \frac23.$$

**Step 3: subtract the square of the mean.**

$$V(X) = \frac23 - \left(\frac45\right)^2 = \frac23 - \frac{16}{25} = \frac{50 - 48}{75} = \frac{2}{75} \approx 0.0267.$$

**Step 4: check.** The variance is positive, and small, which fits: all the density is crowded near $x = 1$, so $X$ stays close to its mean $0.8$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-1a
? $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise, and $E(X) = \dfrac43$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.222
**Tolerance:** 0.0005

**Solution:**
**Step:** The shortcut is $V(X) = E(X^2) - [E(X)]^2$. We have $E(X)$, so compute $E(X^2) = \int_0^2 x^2 \cdot \frac{x}{2}\,dx = \Big[\frac{x^4}{8}\Big]_0^2 = 2$.
**Step:** Subtract the square of the mean: $V(X) = 2 - \left(\frac43\right)^2 = 2 - \frac{16}{9} = \frac29 \approx 0.222$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-1b
? $X$ is spread evenly over $[0, 6]$, with pdf $f(x) = \dfrac16$ there and $0$ elsewhere, and $E(X) = 3$. Find $V(X)$. Give your answer as a decimal.

**Answer:** 3
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_0^6 x^2 \cdot \frac16\,dx = \Big[\frac{x^3}{18}\Big]_0^6 = \frac{216}{18} = 12$.
**Step:** Then $V(X) = E(X^2) - [E(X)]^2 = 12 - 3^2 = 3$.

---

## Piecewise densities and rounding
:: role=tutorial kp=continuous-variance

If the pdf has several pieces, the shortcut formula does not change. The two moments are each a sum of integrals, one per piece. When the numbers are not tidy fractions, keep a few extra digits while you work and round only at the end: if you square a rounded mean, the error in the variance grows, so carry at least four decimals through the squaring.

---

## Example: a variance from a two-piece density
:: role=example kp=continuous-variance id=continuous-variance-sec2

A job's service time $X$ has pdf

$$f(x) = \begin{cases} \dfrac16, & 0 \le x \le 3, \\[4pt] \dfrac{5 - x}{4}, & 3 < x \le 5, \\[4pt] 0, & \text{otherwise.} \end{cases}$$

It is known that $E(X) \approx 2.5833$. Find $V(X)$, rounded to $2$ decimal places.

**Step 1: recall the formula.** $V(X) = E(X^2) - [E(X)]^2$. We are given $E(X)$, so we need $E(X^2)$, computed in two pieces.

**Step 2: the first piece, $[0, 3]$.** The integrand is $x^2 \cdot \frac16$:

$$\int_0^3 \frac{x^2}{6}\,dx = \Big[\frac{x^3}{18}\Big]_0^3 = \frac{27}{18} = 1.5.$$

**Step 3: the second piece, $[3, 5]$.** The integrand is $x^2 \cdot \frac{5 - x}{4} = \frac{5x^2 - x^3}{4}$:

$$\int_3^5 \frac{5x^2 - x^3}{4}\,dx = \frac14\Big[\frac{5x^3}{3} - \frac{x^4}{4}\Big]_3^5 = \frac14\left(\frac{625}{12} - \frac{297}{12}\right) = \frac14 \cdot \frac{328}{12} = \frac{41}{6} \approx 6.8333.$$

**Step 4: add.** $E(X^2) = 1.5 + 6.8333 = 8.3333$.

**Step 5: subtract the square of the mean.** $V(X) \approx 8.3333 - (2.5833)^2 = 8.3333 - 6.6736 = 1.6597 \approx 1.66$.

**Step 6: check.** The variance is positive, and the standard deviation $\sqrt{1.66} \approx 1.29$ is a reasonable spread for a variable living on $[0, 5]$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-2a
? $X$ has pdf $f(x) = \dfrac14$ for $0 \le x \le 2$, $f(x) = \dfrac12$ for $2 < x \le 3$, and $0$ otherwise, and $E(X) = 1.75$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.771
**Tolerance:** 0.0005

**Solution:**
**Step:** $V(X) = E(X^2) - [E(X)]^2$. Find $E(X^2)$ piece by piece: $\int_0^2 \frac{x^2}{4}\,dx = \Big[\frac{x^3}{12}\Big]_0^2 = \frac23$, and $\int_2^3 \frac{x^2}{2}\,dx = \Big[\frac{x^3}{6}\Big]_2^3 = \frac{27 - 8}{6} = \frac{19}{6}$.
**Step:** So $E(X^2) = \frac23 + \frac{19}{6} = \frac{23}{6} \approx 3.8333$, and $V(X) = 3.8333 - 1.75^2 = 3.8333 - 3.0625 = 0.7708 \approx 0.771$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-2b
? $X$ has the triangular pdf $f(x) = x$ for $0 \le x \le 1$, $f(x) = 2 - x$ for $1 < x \le 2$, and $0$ otherwise, and $E(X) = 1$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.167
**Tolerance:** 0.0005

**Solution:**
**Step:** $E(X^2)$ in two pieces: $\int_0^1 x^2 \cdot x\,dx = \frac14$, and $\int_1^2 x^2(2 - x)\,dx = \Big[\frac{2x^3}{3} - \frac{x^4}{4}\Big]_1^2 = \left(\frac{16}{3} - 4\right) - \left(\frac23 - \frac14\right) = \frac43 - \frac{5}{12} = \frac{11}{12}$.
**Step:** So $E(X^2) = \frac14 + \frac{11}{12} = \frac{7}{6}$, and $V(X) = \frac76 - 1^2 = \frac16 \approx 0.167$.

---

## Scaling and shifting a variable
:: role=tutorial kp=continuous-variance

Variance behaves differently from the mean when you rescale. For constants $a$ and $b$,

$$V(aX + b) = a^2\,V(X).$$

Adding $b$ slides every value by the same amount, so the spread does not change. Multiplying by $a$ stretches the distances from the mean by $|a|$, so the squared distances grow by $a^2$. Notice that a negative $a$ still gives a positive variance, because $a^2 > 0$. For the standard deviation, $\sigma_{aX+b} = |a|\,\sigma_X$.

---

## Example: the variance of a linear function
:: role=example kp=continuous-variance id=continuous-variance-sec3

Use the sensor error $X$ from the first example, with $V(X) = \dfrac{2}{75}$. Find $V(5X + 2)$ and the standard deviation of $5X + 2$.

**Step 1: recall the rule.** $V(aX + b) = a^2 V(X)$. Here $a = 5$ and $b = 2$.

**Step 2: apply it.** The shift $b = 2$ disappears, and $a^2 = 25$:

$$V(5X + 2) = 25 \cdot \frac{2}{75} = \frac23 \approx 0.667.$$

**Step 3: the standard deviation.** $\sigma = \sqrt{2/3} \approx 0.816$. It is $5$ times the original standard deviation $\sqrt{2/75} \approx 0.163$.

**Step 4: check.** The ratio $0.816 / 0.163 = 5$, which matches $|a| = 5$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-3a
? $X$ has $V(X) = \dfrac29$. Find $V(3X - 1)$. Give your answer as a decimal.

**Answer:** 2
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $V(aX + b) = a^2 V(X)$ with $a = 3$ and $b = -1$. The shift $-1$ has no effect on variance.
**Step:** $V(3X - 1) = 3^2 \cdot \frac29 = 9 \cdot \frac29 = 2$.

---

:: role=check kp=continuous-variance id=continuous-variance-lesson-check-3b
? $X$ has $V(X) = \dfrac29$. Find the standard deviation of $2 - 6X$, to $3$ decimal places.

**Answer:** 2.828
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance is $V(2 - 6X) = (-6)^2 \cdot \frac29 = 36 \cdot \frac29 = 8$. The negative sign of $a$ disappears when squared.
**Step:** The standard deviation is the square root: $\sqrt{8} = 2\sqrt2 \approx 2.828$.

---

# Lesson: recap
:: id=continuous-variance-recap minutes=4 title="Recap: the variance of a continuous random variable"

## Variance
:: role=tutorial kp=continuous-variance

- $V(X) = E(X^2) - [E(X)]^2$, where $E(X^2) = \int_S x^2 f(x)\,dx$ and $E(X) = \int_S x f(x)\,dx$; $\sigma = \sqrt{V(X)}$.
- For a piecewise pdf, each moment is a sum of one integral per piece. Carry extra decimals and round at the end.
- $V(aX + b) = a^2 V(X)$ and $\sigma_{aX+b} = |a|\sigma_X$.

Example: $f(x) = \dfrac{x}{2}$ on $[0, 2]$ gives $E(X) = \dfrac43$, $E(X^2) = 2$, $V(X) = \dfrac29$, so $V(6X) = 8$.
