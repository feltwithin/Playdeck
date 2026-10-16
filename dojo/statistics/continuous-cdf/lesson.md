---
topic: continuous-cdf
title: The CDF of a continuous variable
order: 243
kps:
  - key: continuous-cdf
    title: "The CDF of a continuous random variable"
    prerequisites: [pdf-infinite-domains/pdf-infinite-domains, discrete-cdf/cdf, second-fundamental-theorem/second-fundamental-theorem, exponential-derivatives/exponential-derivatives]
---

# Lesson: full
:: id=continuous-cdf-lesson minutes=18 title="The CDF of a continuous variable"

## Accumulating probability
:: role=tutorial kp=continuous-cdf

For a discrete variable the CDF adds up PMF values. The continuous version adds up *area*. The **cumulative distribution function** of $X$ is

$$F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt.$$

We write the integrand with a dummy variable $t$ because $x$ is already used as the upper limit.

Because $f$ is $0$ below the start of the support, the integral only begins to add area where the support begins. If the support starts at $0$, then $F(x) = 0$ for $x < 0$ and $F(x) = \int_0^x f(t)\,dt$ for $x \ge 0$. A CDF is always written piece by piece, one formula per region.

---

## Example: a density that starts at zero
:: role=example kp=continuous-cdf id=continuous-cdf-sec1

$X$ has pdf $f(x) = 2e^{-2x}$ for $x \ge 0$, and $0$ for $x < 0$. Find the CDF $F(x)$.

**Step 1: recall the definition.** $F(x) = \int_{-\infty}^x f(t)\,dt$. Below $x = 0$ the density is $0$, so no area has accumulated and $F(x) = 0$ for $x < 0$.

**Step 2: the region $x \ge 0$.** Here the area accumulates from $0$ up to $x$:

$$F(x) = \int_0^x 2e^{-2t}\,dt = \Big[-e^{-2t}\Big]_0^x = -e^{-2x} + 1.$$

**Step 3: write the full CDF.**

$$F(x) = \begin{cases} 0, & x < 0,\\ 1 - e^{-2x}, & x \ge 0.\end{cases}$$

**Step 4: check.** $F(0) = 1 - 1 = 0$, so the pieces join, and $F(x) \to 1$ as $x \to \infty$, as every CDF must.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-1
? $X$ has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ for $x < 1$. Its CDF is $F(x) = 0$ for $x < 1$ and $F(x) = h(x)$ for $x \ge 1$. Find $h(x)$.

**Answer:** 1-\frac{1}{x^4}

**Solution:**
**Step:** The density is $0$ below $1$, so for $x \ge 1$ the area accumulates from $1$: $h(x) = \displaystyle\int_1^x 4t^{-5}\,dt$.
**Step:** $\displaystyle\Big[-t^{-4}\Big]_1^x = -x^{-4} + 1 = 1 - \frac{1}{x^4}$. Check: $h(1) = 0$, so the pieces join.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-1b
? $X$ has pdf $f(x) = \dfrac13 e^{-x/3}$ for $x \ge 0$, and $0$ for $x < 0$. Its CDF is $F(x) = 0$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-e^{-x/3}

**Solution:**
**Step:** The area accumulates from $0$: $h(x) = \displaystyle\int_0^x \frac13 e^{-t/3}\,dt$.
**Step:** $\displaystyle\Big[-e^{-t/3}\Big]_0^x = -e^{-x/3} + 1 = 1 - e^{-x/3}$. Check: $h(0) = 0$ and $h(x) \to 1$.

---

## Example: a density on the whole line
:: role=example kp=continuous-cdf id=continuous-cdf-sec2

$X$ has pdf $f(x) = \dfrac14 e^{-|x|/2}$ for all real $x$. Find $F(x)$.

**Step 1: split at the point where the formula changes.** The absolute value means $f(x) = \frac14 e^{x/2}$ for $x < 0$ and $f(x) = \frac14 e^{-x/2}$ for $x \ge 0$. The CDF needs a formula for each region.

**Step 2: the region $x < 0$.** The area accumulates from $-\infty$:

$$F(x) = \int_{-\infty}^x \frac14 e^{t/2}\,dt = \Big[\tfrac12 e^{t/2}\Big]_{-\infty}^{x} = \frac12 e^{x/2}.$$

**Step 3: the region $x \ge 0$.** All the area to the left of $0$ is already $F(0) = \frac12$ (by symmetry, half the probability). From $0$ to $x$ we add

$$\int_0^x \frac14 e^{-t/2}\,dt = \Big[-\tfrac12 e^{-t/2}\Big]_0^x = \frac12 - \frac12 e^{-x/2}.$$

So $F(x) = \frac12 + \frac12 - \frac12 e^{-x/2} = 1 - \frac12 e^{-x/2}$.

**Step 4: write the full CDF.**

$$F(x) = \begin{cases} \tfrac12 e^{x/2}, & x < 0,\\ 1 - \tfrac12 e^{-x/2}, & x \ge 0.\end{cases}$$

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-2
? $X$ has pdf $f(x) = \dfrac12 e^{-|x|}$ for all real $x$. Its CDF is $F(x) = \tfrac12 e^{x}$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-\frac{1}{2}e^{-x}

**Solution:**
**Step:** For $x \ge 0$ the CDF is the area left of $0$, which is $F(0) = \frac12$, plus the area from $0$ to $x$: $h(x) = \frac12 + \displaystyle\int_0^x \frac12 e^{-t}\,dt$.
**Step:** $\displaystyle\int_0^x \frac12 e^{-t}\,dt = \frac12\left(1 - e^{-x}\right)$, so $h(x) = \frac12 + \frac12 - \frac12 e^{-x} = 1 - \frac12 e^{-x}$.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-2b
? $X$ has pdf $f(x) = \dfrac32 e^{-3|x|}$ for all real $x$. Find $F(x)$ for $x < 0$.

**Answer:** \frac{1}{2}e^{3x}

**Solution:**
**Step:** For $x < 0$ the density is $\frac32 e^{3t}$ (since $|t| = -t$), and the area accumulates from $-\infty$: $F(x) = \displaystyle\int_{-\infty}^x \frac32 e^{3t}\,dt$.
**Step:** $\displaystyle\Big[\tfrac12 e^{3t}\Big]_{-\infty}^x = \frac12 e^{3x}$. Check: at $x = 0$ this gives $\frac12$, which is half the area, as symmetry demands.

---

## Densities with a lower and an upper limit
:: role=tutorial kp=continuous-cdf

When the density lives on a bounded interval $[a, b]$, the CDF has **three** regions:

$$F(x) = \begin{cases} 0, & x < a,\\ \displaystyle\int_a^x f(t)\,dt, & a \le x \le b,\\ 1, & x > b.\end{cases}$$

Below $a$ no area has accumulated. Above $b$ all of it has, and the density adds nothing more, so $F$ stays at $1$. Only the middle formula needs integration.

---

## Example: a bounded density
:: role=example kp=continuous-cdf id=continuous-cdf-sec3

$X$ has pdf $f(x) = \dfrac{2x}{25}$ for $0 \le x \le 5$, and $0$ otherwise. Find $F(x)$.

**Step 1: recall the three regions.** $F(x) = 0$ below the start of the support, $F(x) = 1$ above its end, and in between $F(x) = \int_0^x f(t)\,dt$.

**Step 2: integrate for $0 \le x \le 5$.**

$$F(x) = \int_0^x \frac{2t}{25}\,dt = \frac{2}{25}\cdot\frac{t^2}{2}\Big|_0^x = \frac{x^2}{25}.$$

**Step 3: write the full CDF.**

$$F(x) = \begin{cases} 0, & x < 0,\\ \dfrac{x^2}{25}, & 0 \le x \le 5,\\ 1, & x > 5.\end{cases}$$

**Step 4: check.** At $x = 5$ the middle formula gives $\frac{25}{25} = 1$, so it meets the top piece. A mismatch there would mean a slip.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-3
? $X$ has pdf $f(x) = \dfrac{x + 2}{6}$ for $0 \le x \le 2$, and $0$ otherwise. Its CDF is $0$ for $x < 0$, $h(x)$ for $0 \le x \le 2$ and $1$ for $x > 2$. Find $h(x)$.

**Answer:** \frac{x^2+4x}{12}

**Solution:**
**Step:** In the middle region the area accumulates from $0$: $h(x) = \displaystyle\int_0^x \frac{t + 2}{6}\,dt$.
**Step:** $\displaystyle\frac16\left[\frac{t^2}{2} + 2t\right]_0^x = \frac16\left(\frac{x^2}{2} + 2x\right) = \frac{x^2 + 4x}{12}$. Check: $h(2) = \frac{4 + 8}{12} = 1$.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-3b
? $X$ has pdf $f(x) = \dfrac{4x^3}{15}$ for $1 \le x \le 2$, and $0$ otherwise. Its CDF is $0$ for $x < 1$, $h(x)$ for $1 \le x \le 2$ and $1$ for $x > 2$. Find $h(x)$.

**Answer:** \frac{x^4-1}{15}

**Solution:**
**Step:** The support starts at $1$, so $h(x) = \displaystyle\int_1^x \frac{4t^3}{15}\,dt$.
**Step:** $\displaystyle\frac{4}{15}\cdot\frac{t^4}{4}\Big|_1^x = \frac{x^4 - 1}{15}$. Check: $h(1) = 0$ and $h(2) = \frac{15}{15} = 1$.

---

## Probabilities from a CDF
:: role=tutorial kp=continuous-cdf

If we already have $F$, we can get an interval probability without integrating. $F(b)$ is the area left of $b$ and $F(a)$ the area left of $a$, so the area *between* them is the difference:

$$P(a \le X \le b) = F(b) - F(a).$$

Since single values carry no probability, the same number is $P(a < X < b)$, $P(a \le X < b)$ and $P(a < X \le b)$. For an upper tail use $P(X > a) = 1 - F(a)$.

---

## Example: an interval from a CDF
:: role=example kp=continuous-cdf id=continuous-cdf-sec4

$X$ has CDF

$$F(x) = \begin{cases} 0, & x < 3,\\ \dfrac{x^2 - 9}{16}, & 3 \le x \le 5,\\ 1, & x > 5.\end{cases}$$

Find $P(3.5 \le X \le 4)$.

**Step 1: recall the rule.** $P(a \le X \le b) = F(b) - F(a)$, because $F(x)$ is the area to the left of $x$.

**Step 2: evaluate $F$ at both ends.** Both $3.5$ and $4$ lie in $[3, 5]$, so use the middle formula:

$$F(4) = \frac{16 - 9}{16} = \frac{7}{16}, \qquad F(3.5) = \frac{12.25 - 9}{16} = \frac{3.25}{16}.$$

**Step 3: subtract.** $\dfrac{7}{16} - \dfrac{3.25}{16} = \dfrac{3.75}{16} = \dfrac{15}{64}$.

**Step 4: check.** $\frac{15}{64} \approx 0.23$, a positive number below $1$, as an interval probability must be.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-4
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/2}$ for $x \ge 0$. Find $P(1 < X \le 3)$, to $4$ decimal places.

**Answer:** 0.3834
**Tolerance:** 0.00005

**Solution:**
**Step:** Use $P(a < X \le b) = F(b) - F(a)$ with $a = 1$ and $b = 3$, both in the region $x \ge 0$.
**Step:** $F(3) - F(1) = (1 - e^{-1.5}) - (1 - e^{-0.5}) = e^{-0.5} - e^{-1.5} \approx 0.6065 - 0.2231 = 0.3834$.

---

:: role=check kp=continuous-cdf id=continuous-cdf-lesson-check-4b
? $X$ has CDF $F(x) = 0$ for $x < 0$, $F(x) = \dfrac{x^2}{16}$ for $0 \le x \le 4$ and $F(x) = 1$ for $x > 4$. Find $P(X > 3)$.

**Answer:** \frac{7}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** An upper tail is the complement of $F$: $P(X > 3) = 1 - F(3)$, because $F(3)$ is the area to the left of $3$.
**Step:** $F(3) = \frac{9}{16}$, so $P(X > 3) = 1 - \frac{9}{16} = \frac{7}{16}$.

# Lesson: recap
:: id=continuous-cdf-recap minutes=3 title="The CDF of a continuous variable recap"

## The CDF
:: role=tutorial kp=continuous-cdf

$F(x) = P(X \le x) = \int_{-\infty}^x f(t)\,dt$, written piece by piece: $0$ before the support, an integral from the start of the support inside it, and $1$ after it (for a bounded support). On a whole-line density, carry the area already collected over the earlier pieces. Then $P(a \le X \le b) = F(b) - F(a)$ and $P(X > a) = 1 - F(a)$.

Example: $f(x) = \frac{2x}{9}$ on $[0, 3]$ gives $F(x) = \frac{x^2}{9}$ there, so $P(1 \le X \le 2) = \frac49 - \frac19 = \frac13$.
