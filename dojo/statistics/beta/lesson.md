---
topic: beta
title: The beta distribution
order: 312
kps:
  - key: beta
    title: "The beta distribution Beta(α, β) on (0, 1): the density constant Γ(α + β)/(Γ(α)Γ(β)), the mean α/(α + β), the variance αβ/((α + β)²(α + β + 1)), and probabilities for whole-number parameters"
    prerequisites: [gamma-function/gamma-function, fundamental-theorem/fundamental-theorem]
---

# Lesson: full
:: id=beta-lesson minutes=18 title="The beta distribution"

## A model for a proportion
:: role=tutorial kp=beta

Some quantities are proportions: the fraction of a batch that is defective, the share of time a server is busy, the fraction of a signal that gets through. They take values between $0$ and $1$ and nothing else. The normal and exponential distributions do not stay inside $(0, 1)$, so we need a model that does. The **beta distribution** is that model, and it can take many shapes: bunched near $0$, near $1$, symmetric in the middle, or flat.

A random variable $X$ has a **beta distribution** with shape parameters $\alpha > 0$ and $\beta > 0$ when its density is

$$f(x) = \frac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\,\Gamma(\beta)}\; x^{\alpha - 1}(1 - x)^{\beta - 1}, \qquad 0 < x < 1.$$

The fraction in front is a constant. Its only job is to make the total area under the curve equal to $1$. It is built from the gamma function, so for whole-number $\alpha$ and $\beta$ we use $\Gamma(n) = (n - 1)!$ and get a whole number. Be careful that the letter $\beta$ here is a parameter of the density, and has nothing to do with a Weibull shape.

Two special cases are worth knowing. With $\alpha = \beta = 1$ the constant is $\Gamma(2)/(\Gamma(1)\Gamma(1)) = 1$ and the density is $f(x) = 1$, the uniform distribution on $(0, 1)$. With $\alpha = \beta$ the density is symmetric about $\tfrac12$.

---

## Example: the density constant and a density value
:: role=example kp=beta id=beta-sec1

The fraction $X$ of defective parts in a batch has a beta distribution with $\alpha = 2$ and $\beta = 3$. Find the density constant, and the value of the density at $x = 0.5$.

**Step 1: name the formula.** The constant is
$$\frac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\,\Gamma(\beta)}.$$

**Step 2: find the gamma arguments.** $\alpha + \beta = 5$, so we need $\Gamma(5)$, $\Gamma(2)$ and $\Gamma(3)$.

**Step 3: use $\Gamma(n) = (n - 1)!$.** $\Gamma(5) = 4! = 24$, $\Gamma(2) = 1! = 1$ and $\Gamma(3) = 2! = 2$. So the constant is $\dfrac{24}{1\times2} = 12$, and the density is $f(x) = 12\,x(1 - x)^2$.

**Step 4: evaluate at $x = 0.5$.** $f(0.5) = 12\times0.5\times0.5^2 = 12\times0.5\times0.25 = 1.5$.

**Step 5: check.** A density value can be larger than $1$ on an interval of length $1$. What must equal $1$ is the whole area, and this curve is concentrated on the left half, so a height of $1.5$ at $0.5$ is reasonable.

---

:: role=check kp=beta id=beta-lesson-check-1a
? Find the density constant $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}$ of the beta distribution with $\alpha = 3$ and $\beta = 2$.

**Answer:** 12

**Solution:**
**Step:** The constant is $\Gamma(\alpha + \beta)/(\Gamma(\alpha)\Gamma(\beta))$. Here $\alpha + \beta = 5$, so it is $\Gamma(5)/(\Gamma(3)\Gamma(2))$.
**Step:** Use $\Gamma(n) = (n - 1)!$: $\Gamma(5) = 24$, $\Gamma(3) = 2$ and $\Gamma(2) = 1$, so the constant is $\dfrac{24}{2\times1} = 12$.

---

:: role=check kp=beta id=beta-lesson-check-1b
? The beta distribution with $\alpha = 4$ and $\beta = 2$ has density $f(x) = c\,x^{3}(1 - x)$ on $(0, 1)$. Find $f(0.5)$.

**Answer:** 1.25

**Solution:**
**Step:** The constant is $c = \Gamma(6)/(\Gamma(4)\Gamma(2)) = 120/(6\times1) = 20$, using $\Gamma(n) = (n - 1)!$.
**Step:** Then $f(0.5) = 20\times0.5^3\times0.5 = 20\times0.125\times0.5 = 1.25$.

---

## The mean and the variance
:: role=tutorial kp=beta

The mean and the variance of a beta variable depend on the parameters in a simple way. Write $s = \alpha + \beta$. Then

$$E[X] = \frac{\alpha}{\alpha + \beta}, \qquad \operatorname{Var}[X] = \frac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}.$$

The mean is the share $\alpha$ has of the total $\alpha + \beta$. If $\alpha > \beta$ the mass leans toward $1$, and if $\alpha < \beta$ it leans toward $0$. For a given mean, a larger $s = \alpha + \beta$ makes the variance smaller, so the distribution is more tightly concentrated around its mean. The standard deviation is the square root of the variance.

---

## Example: the mean and the variance
:: role=example kp=beta id=beta-sec2

The fraction $X$ of a day that a router is busy has a beta distribution with $\alpha = 2$ and $\beta = 3$. Find the mean and the variance of $X$.

**Step 1: name the formulas.**
$$E[X] = \frac{\alpha}{\alpha + \beta}, \qquad \operatorname{Var}[X] = \frac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}.$$

**Step 2: the mean.** $\alpha + \beta = 5$, so $E[X] = \dfrac{2}{5} = 0.4$.

**Step 3: the variance.** The numerator is $\alpha\beta = 6$, and the denominator is $(\alpha + \beta)^2(\alpha + \beta + 1) = 25\times6 = 150$. So $\operatorname{Var}[X] = \dfrac{6}{150} = 0.04$.

**Step 4: the standard deviation.** $\sqrt{0.04} = 0.2$.

**Step 5: check.** A mean of $0.4$ is below $0.5$, as expected for $\alpha < \beta$. A standard deviation of $0.2$ is large for a proportion, which fits small parameters, where the curve is spread over most of $(0, 1)$.

---

:: role=check kp=beta id=beta-lesson-check-2a
? The fraction $X$ of a signal that is received has a beta distribution with $\alpha = 8$ and $\beta = 2$. Find $E[X]$.

**Answer:** 0.8

**Solution:**
**Step:** The mean is $E[X] = \alpha/(\alpha + \beta)$. Here $\alpha + \beta = 10$.
**Step:** So $E[X] = 8/10 = 0.8$. A mean near $1$ matches $\alpha$ being much larger than $\beta$.

---

:: role=check kp=beta id=beta-lesson-check-2b
? A beta distribution has $\alpha = 4$ and $\beta = 6$. Find $\operatorname{Var}[X]$. Round to 4 decimal places.

**Answer:** 0.0218
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance is $\alpha\beta/((\alpha + \beta)^2(\alpha + \beta + 1))$. The sum is $\alpha + \beta = 10$, and the numerator is $\alpha\beta = 24$.
**Step:** The denominator is $10^2\times11 = 1100$, so $\operatorname{Var}[X] = 24/1100 \approx 0.0218$.

---

## Probabilities for whole-number parameters
:: role=tutorial kp=beta

A probability is an area under the density, so $P(a < X < b) = \int_a^b f(x)\,dx$. When $\alpha$ and $\beta$ are whole numbers, $f(x)$ is a polynomial, and we integrate it term by term with the power rule, then use the fundamental theorem. Three shapes come up most often.

- $\alpha = k$, $\beta = 1$: the constant is $\Gamma(k + 1)/(\Gamma(k)\Gamma(1)) = k$, so $f(x) = k\,x^{k-1}$ and $P(X \le x) = x^{k}$.
- $\alpha = 1$, $\beta = k$: $f(x) = k(1 - x)^{k-1}$ and $P(X \le x) = 1 - (1 - x)^{k}$.
- $\alpha = \beta = 2$: $f(x) = 6x(1 - x) = 6x - 6x^2$, whose antiderivative gives the cdf $F(x) = 3x^2 - 2x^3$.

For any of these, $P(a < X < b) = F(b) - F(a)$.

---

## Example: a probability from the density
:: role=example kp=beta id=beta-sec3

The fraction $X$ of a coating that has cured has a beta distribution with $\alpha = 2$ and $\beta = 1$. Find $P(0.2 < X < 0.6)$.

**Step 1: find the density.** The constant is $\Gamma(3)/(\Gamma(2)\Gamma(1)) = 2/(1\times1) = 2$, so $f(x) = 2x^{1}(1 - x)^{0} = 2x$ on $(0, 1)$.

**Step 2: integrate.** $\displaystyle P(a < X < b) = \int_a^b 2x\,dx = \big[x^2\big]_a^b = b^2 - a^2$, because $x^2$ is an antiderivative of $2x$.

**Step 3: substitute the limits.** $P(0.2 < X < 0.6) = 0.6^2 - 0.2^2 = 0.36 - 0.04 = 0.32$.

**Step 4: check.** The density $2x$ is larger near $1$, so the interval $(0.2, 0.6)$, which sits in the left part of the range, gets less than its share of length $0.4$, and $0.32 < 0.4$ agrees. Also the total area $1^2 - 0^2 = 1$.

---

:: role=check kp=beta id=beta-lesson-check-3a
? The fraction $X$ of a fuel tank used in a day has a beta distribution with $\alpha = 3$ and $\beta = 1$. Find $P(X \le 0.5)$. Round to 4 decimal places.

**Answer:** 0.125

**Solution:**
**Step:** The constant is $\Gamma(4)/(\Gamma(3)\Gamma(1)) = 6/(2\times1) = 3$, so $f(x) = 3x^2$ and $F(x) = x^3$.
**Step:** $P(X \le 0.5) = 0.5^3 = 0.125$.

---

:: role=check kp=beta id=beta-lesson-check-3b
? A beta distribution has $\alpha = 1$ and $\beta = 2$. Find $P(X > 0.5)$. Round to 4 decimal places.

**Answer:** 0.25

**Solution:**
**Step:** For $\alpha = 1$ and $\beta = k$ the density is $k(1 - x)^{k-1}$, here $f(x) = 2(1 - x)$, with $P(X \le x) = 1 - (1 - x)^2$.
**Step:** The upper tail is the complement: $P(X > 0.5) = (1 - 0.5)^2 = 0.25$.

---

# Lesson: recap
:: id=beta-recap minutes=3 title="Recap: the beta distribution"

## Constant, mean, variance, areas
:: role=tutorial kp=beta

$X \sim$ Beta$(\alpha, \beta)$ lives on $(0, 1)$, with density $\dfrac{\Gamma(\alpha + \beta)}{\Gamma(\alpha)\Gamma(\beta)}x^{\alpha-1}(1 - x)^{\beta-1}$.

$$E[X] = \frac{\alpha}{\alpha + \beta}, \qquad \operatorname{Var}[X] = \frac{\alpha\beta}{(\alpha + \beta)^2(\alpha + \beta + 1)}.$$

For whole-number parameters, find the constant with $\Gamma(n) = (n - 1)!$ and integrate the polynomial for probabilities.

Fresh example: Beta$(2, 2)$ has constant $\Gamma(4)/(\Gamma(2)\Gamma(2)) = 6$, mean $\tfrac12$ and variance $\dfrac{4}{16\times5} = 0.05$.
