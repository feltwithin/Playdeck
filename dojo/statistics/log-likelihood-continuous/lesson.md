---
topic: log-likelihood-continuous
title: Log-likelihood functions for continuous distributions
order: 423
kps:
  - key: log-likelihood-continuous
    title: "Log-likelihood l(θ) of an i.i.d. sample from a continuous distribution: a given pdf, the exponential and the normal with unknown mean"
    prerequisites: [likelihood-continuous, log-likelihood-discrete]
---

# Lesson: full
:: id=log-likelihood-continuous-lesson minutes=16 title="Log-likelihood functions for continuous distributions"

## From a product of densities to a sum of logs
:: role=tutorial kp=log-likelihood-continuous

For a continuous sample the likelihood is a product of **densities**, $L(\theta) = \prod_{i=1}^{n} f(x_i;\theta)$. Products with an unknown $\theta$ inside every factor are awkward to work with, so we take the natural logarithm. The **log-likelihood** is

$$l(\theta) = \ln L(\theta) = \ln\prod_{i=1}^{n} f(x_i;\theta) = \sum_{i=1}^{n}\ln f(x_i;\theta).$$

The last step is the log law $\ln(ab) = \ln a + \ln b$ applied $n$ times: the log of a product is the sum of the logs. This is exactly what you did for discrete data, with a density where the pmf used to be.

The recipe has two stages:

1. Write the **log-density** $\ln f(x;\theta)$ and simplify it with $\ln(ab) = \ln a + \ln b$ and $\ln a^{b} = b\ln a$.
2. Add it over the sample. A term without $x$ is repeated $n$ times and becomes $n$ times itself. A term with $x_i$ becomes a sum over the data.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-0
? A log-density simplifies to $\ln f(x;\theta) = \ln\theta - 2x$. For a sample of $n = 5$ observations, the log-likelihood contains the term $a\ln\theta$ that comes from the first part of the log-density. What is $a$?

**Answer:** 5

**Solution:**
**Step:** The log-likelihood is the sum of the log-density over the sample, $l(\theta) = \sum \ln f(x_i;\theta)$. A term that does not depend on $x_i$ is added once per observation.
**Step:** So $\ln\theta$ is added $n = 5$ times and becomes $5\ln\theta$. Hence $a = 5$.

---

## A density given by a formula
:: role=tutorial kp=log-likelihood-continuous

Take the density from the previous lesson,

$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$

Stage 1, the log-density. The log of a product is a sum, and the log of a power brings the exponent in front:

$$\ln f(x;\theta) = \ln\theta + \ln\left(x^{-(\theta+1)}\right) = \ln\theta - (\theta+1)\ln x.$$

Stage 2, add over the sample. The constant $\ln\theta$ is added $n$ times and the factor $(\theta+1)$ can be pulled out of the sum:

$$l(\theta) = n\ln\theta - (\theta+1)\sum_{i=1}^{n}\ln x_i.$$

Only two numbers from the data are needed: $n$ and the sum of the **logs** of the observations.

---

## Example: a given density
:: role=example kp=log-likelihood-continuous id=log-likelihood-continuous-sec1

Let $X_1, X_2, X_3$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. The observed sample is $2, 3, 6$. Write $l(\theta) = a\ln\theta - b(\theta+1)$ and find $a$ and $b$.

**Step 1: recall the theory.** The log-likelihood is the sum of the log-density over the sample,
$$l(\theta) = \sum_{i=1}^{n}\ln f(x_i;\theta),$$
and for this density
$$l(\theta) = n\ln\theta - (\theta+1)\sum_{i=1}^{n}\ln x_i.$$

**Step 2: name the pieces.** The sample size is $n = 3$. By the log law, the sum of the logs is the log of the product:
$$\sum\ln x_i = \ln 2 + \ln 3 + \ln 6 = \ln(2\cdot 3\cdot 6) = \ln 36 \approx 3.58.$$

**Step 3: substitute and read off the coefficients.**
$$l(\theta) \approx 3\ln\theta - 3.58(\theta+1).$$
So $a = 3$ and $b \approx 3.58$.

**Step 4: sanity check.** The coefficient of $\ln\theta$ is always the sample size $n$, because each observation contributes one $\ln\theta$. The sum of the logs is positive since every $x_i \ge 1$ has $\ln x_i \ge 0$.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-1
? Let $X_1, \dots, X_5$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. For the observed sample, $\sum\ln x_i = 6.2$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 5
**Input:** b:
**Answer:** 6.2

**Solution:**
**Step:** For this density $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$, so $a$ is the sample size and $b$ is the sum of the logs.
**Step:** Here $n = 5$ and $\sum\ln x_i = 6.2$, so $a = 5$ and $b = 6.2$.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-1b
? Let $X_1, X_2, X_3$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. The observed sample is $2, 2, 5$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 3.00
**Tolerance:** 0.01

**Solution:**
**Step:** The log-likelihood is $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$, so we need $n$ and the sum of the logs of the data.
**Step:** There are $n = 3$ values. The sum of the logs is $\ln 2 + \ln 2 + \ln 5 = \ln 20 \approx 3.00$. So $a = 3$ and $b \approx 3.00$.

---

## The exponential log-likelihood
:: role=tutorial kp=log-likelihood-continuous

For an exponential variable with unknown rate $\theta$ the density is $f(x;\theta) = \theta e^{-\theta x}$ for $x \ge 0$. Its log-density is

$$\ln f(x;\theta) = \ln\theta + \ln\left(e^{-\theta x}\right) = \ln\theta - \theta x.$$

Here the logarithm and the exponential cancel, since $\ln e^{u} = u$. That is why the exponential is the friendliest case. Adding over the sample, $\ln\theta$ is repeated $n$ times and $\theta$ comes out of the sum:

$$l(\theta) = n\ln\theta - \theta\sum_{i=1}^{n}x_i = n\ln\theta - S\theta, \qquad S = \sum x_i.$$

Compare with the likelihood $\theta^{n}e^{-S\theta}$ from the previous lesson. The log-likelihood is just its logarithm, and now the data enter through the plain **sum** $S$.

---

## Example: exponential sample
:: role=example kp=log-likelihood-continuous id=log-likelihood-continuous-sec2

Let $X_1, \dots, X_4$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $3, 1, 4, 2$. Write $l(\theta) = a\ln\theta + b\theta$ and find $a$ and $b$.

**Step 1: recall the theory.** With $f(x;\theta) = \theta e^{-\theta x}$ the log-density is $\ln\theta - \theta x$, and over the sample
$$l(\theta) = n\ln\theta - S\theta, \qquad S = \sum x_i.$$

**Step 2: name the pieces.** There are $n = 4$ observations and $S = 3 + 1 + 4 + 2 = 10$.

**Step 3: substitute.**
$$l(\theta) = 4\ln\theta - 10\theta.$$
Matching with $a\ln\theta + b\theta$ gives $a = 4$ and $b = -10$. The coefficient $b$ is negative because the formula has $-S\theta$.

**Step 4: sanity check.** As $\theta \to 0^{+}$ the $\ln\theta$ term goes to $-\infty$, and for large $\theta$ the term $-10\theta$ dominates and goes to $-\infty$ too. So $l(\theta)$ rises and then falls, which means it has a peak. Finding that peak is the next lesson.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-2
? Let $X_1, \dots, X_6$ be i.i.d. exponential with unknown rate $\theta$. For the observed sample, $\sum x_i = 15$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 6
**Input:** b:
**Answer:** -15

**Solution:**
**Step:** For an exponential sample $l(\theta) = n\ln\theta - S\theta$ with $S = \sum x_i$.
**Step:** Here $n = 6$ and $S = 15$, so $l(\theta) = 6\ln\theta - 15\theta$. Hence $a = 6$ and $b = -15$.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-2b
? Let $X_1, X_2, X_3$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $0.5, 1.5, 2.0$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** -4

**Solution:**
**Step:** The exponential log-likelihood is $l(\theta) = n\ln\theta - S\theta$, so we compute $n$ and the sum of the data.
**Step:** There are $n = 3$ values and $S = 0.5 + 1.5 + 2.0 = 4$. So $l(\theta) = 3\ln\theta - 4\theta$, giving $a = 3$ and $b = -4$.

---

## The normal log-likelihood
:: role=tutorial kp=log-likelihood-continuous

Now let $X_i \sim N(\theta, 1)$ with unknown mean $\theta$. The density is $f(x;\theta) = \dfrac{1}{\sqrt{2\pi}}e^{-(x-\theta)^2/2}$, and its log-density is

$$\ln f(x;\theta) = -\frac{1}{2}\ln(2\pi) - \frac{(x-\theta)^2}{2}.$$

Adding over the sample, the constant is repeated $n$ times. Expanding each square as $(x_i-\theta)^2 = x_i^2 - 2\theta x_i + \theta^2$ and adding gives

$$l(\theta) = -\frac{n}{2}\ln(2\pi) - \frac{1}{2}\left(C - 2S\theta + n\theta^2\right), \qquad S = \sum x_i,\quad C = \sum x_i^2.$$

Distributing the $-\tfrac12$ shows that $l(\theta)$ is a quadratic in $\theta$:

$$l(\theta) = -\frac{n}{2}\ln(2\pi) \;\underbrace{-\frac{C}{2}}_{a} \;+\; \underbrace{S}_{b}\,\theta \;\underbrace{-\frac{n}{2}}_{c}\,\theta^{2}.$$

The leading term does not involve $\theta$ at all, and the quadratic part carries the whole story.

---

## Example: normal sample
:: role=example kp=log-likelihood-continuous id=log-likelihood-continuous-sec3

Let $X_1, \dots, X_6$ be i.i.d. $N(\theta,1)$. For the observed sample, $\sum x_i = 9$ and $\sum x_i^2 = 20$. Write $l(\theta) = -3\ln(2\pi) + a + b\theta + c\theta^2$ and find $a$, $b$ and $c$.

**Step 1: recall the theory.** For $N(\theta,1)$ data
$$l(\theta) = -\frac{n}{2}\ln(2\pi) - \frac{C}{2} + S\theta - \frac{n}{2}\theta^{2}, \qquad S = \sum x_i,\quad C = \sum x_i^2.$$

**Step 2: name the pieces.** The sample size is $n = 6$, so $-\tfrac{n}{2}\ln(2\pi) = -3\ln(2\pi)$, which matches the given first term. We are given $S = 9$ and $C = 20$.

**Step 3: read off the coefficients.** The constant is $a = -\dfrac{C}{2} = -10$. The linear coefficient is $b = S = 9$. The quadratic coefficient is $c = -\dfrac{n}{2} = -3$:
$$l(\theta) = -3\ln(2\pi) - 10 + 9\theta - 3\theta^{2}.$$

**Step 4: sanity check.** The coefficient $c$ is negative, so $l(\theta)$ is a downward parabola with one peak. The peak is near $\bar{x} = S/n = 1.5$, the sample mean, which is where the data are centred.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-3
? Let $X_1, \dots, X_4$ be i.i.d. $N(\theta,1)$ with $\sum x_i = 2$ and $\sum x_i^2 = 6$. The log-likelihood is $l(\theta) = -2\ln(2\pi) + a + b\theta + c\theta^2$. Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -3
**Input:** b:
**Answer:** 2
**Input:** c:
**Answer:** -2

**Solution:**
**Step:** For $N(\theta,1)$ data $l(\theta) = -\dfrac{n}{2}\ln(2\pi) - \dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$ with $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** Here $n = 4$, $S = 2$ and $C = 6$, so $a = -\dfrac{6}{2} = -3$, $b = 2$ and $c = -\dfrac{4}{2} = -2$.

---

:: role=check kp=log-likelihood-continuous id=log-likelihood-continuous-lesson-check-3b
? Let $X_1, X_2, X_3$ be i.i.d. $N(\theta,1)$ with observed sample $1, -1, 2$. The log-likelihood is $l(\theta) = -\tfrac{3}{2}\ln(2\pi) + a + b\theta + c\theta^2$. Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -3
**Input:** b:
**Answer:** 2
**Input:** c:
**Answer:** -1.5

**Solution:**
**Step:** The coefficients are $a = -\dfrac{C}{2}$, $b = S$ and $c = -\dfrac{n}{2}$, so we first compute $S$ and $C$ from the sample.
**Step:** $S = 1 + (-1) + 2 = 2$ and $C = 1^2 + (-1)^2 + 2^2 = 6$, with $n = 3$. So $a = -3$, $b = 2$ and $c = -1.5$.

---

# Lesson: recap
:: id=log-likelihood-continuous-recap minutes=4 title="Log-likelihood functions for continuous distributions: recap"

## Log-likelihood of a continuous sample
:: role=tutorial kp=log-likelihood-continuous

The log-likelihood is the sum of the log-density over the sample: $l(\theta) = \sum\ln f(x_i;\theta)$. Simplify the log-density first, then add: constants are repeated $n$ times and terms with $x_i$ become sums over the data.

- **Density $\theta x^{-\theta-1}$, $x \ge 1$:** $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$.
- **Exponential:** $l(\theta) = n\ln\theta - S\theta$ with $S = \sum x_i$.
- **Normal $N(\theta,1)$:** $l(\theta) = -\dfrac{n}{2}\ln(2\pi) - \dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$ with $C = \sum x_i^2$.

**Fresh example.** An exponential sample of size $n = 7$ with sum $S = 12$ has $l(\theta) = 7\ln\theta - 12\theta$.
