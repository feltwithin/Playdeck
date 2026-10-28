---
topic: maximum-likelihood
title: Maximum likelihood estimation
order: 424
kps:
  - key: maximum-likelihood
    title: "Maximum likelihood estimates: set the derivative of l(θ) to zero, for Bernoulli, binomial, Poisson, exponential, geometric and normal samples"
    prerequisites: [log-likelihood-continuous, log-chain-rule]
---

# Lesson: full
:: id=maximum-likelihood-lesson minutes=20 title="Maximum likelihood estimation"

## The value of θ that makes the data most probable
:: role=tutorial kp=maximum-likelihood

You now know how to write the likelihood $L(\theta)$ and the log-likelihood $l(\theta) = \ln L(\theta)$ of a sample. The **maximum likelihood estimate** (MLE) $\hat\theta$ is the value of $\theta$ that makes $L(\theta)$ as large as possible: the parameter value under which the data we actually saw are most probable.

The logarithm is an increasing function, so the same $\theta$ that maximizes $L$ also maximizes $l$. We maximize $l$ because it is a sum, which is easy to differentiate. To find the peak of a smooth curve:

1. Differentiate: compute $\dfrac{dl}{d\theta}$.
2. Set the derivative equal to $0$.
3. Solve for $\theta$. The solution is $\hat\theta$.

(If $l$ rises and then falls, a single point with zero slope is its maximum, so there is nothing more to check in the cases we meet.)

![The likelihood L(p) for 7 successes in 10 Bernoulli trials: a single peak at p-hat = 0.7](https://posh-nightingale-269.convex.site/dojo/figures/fd9dacb2c182c92a.svg)

Two derivatives do most of the work:

$$\frac{d}{d\theta}\ln\theta = \frac{1}{\theta}, \qquad \frac{d}{d\theta}\ln(1-\theta) = \frac{-1}{1-\theta}.$$

The second has the minus sign from the chain rule: the inside function $1 - \theta$ has derivative $-1$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-0
? A log-likelihood is $l(\theta) = 7\ln\theta + 2\ln(1-\theta)$. Write $\dfrac{dl}{d\theta} = \dfrac{a}{\theta} - \dfrac{b}{1-\theta}$. Find $a$ and $b$.

**Input:** a:
**Answer:** 7
**Input:** b:
**Answer:** 2

**Solution:**
**Step:** The derivative of $\ln\theta$ is $1/\theta$, and the derivative of $\ln(1-\theta)$ is $-1/(1-\theta)$ because the inside function $1-\theta$ has derivative $-1$.
**Step:** Constants in front stay, so $\dfrac{dl}{d\theta} = \dfrac{7}{\theta} - \dfrac{2}{1-\theta}$. Hence $a = 7$ and $b = 2$.

---

## Bernoulli and binomial samples
:: role=tutorial kp=maximum-likelihood

Suppose a Bernoulli or binomial sample has log-likelihood $l(\theta) = a\ln\theta + b\ln(1-\theta)$ plus possibly a constant. Here $a$ is the number of successes and $b$ the number of failures. Differentiate and set the result to zero:

$$\frac{dl}{d\theta} = \frac{a}{\theta} - \frac{b}{1-\theta} = 0.$$

Move the second fraction across and cross-multiply:

$$a(1-\theta) = b\theta \;\Longrightarrow\; a = (a+b)\theta \;\Longrightarrow\; \hat\theta = \frac{a}{a+b}.$$

So the MLE of a success probability is $\dfrac{\text{successes}}{\text{trials}}$, the sample proportion. A constant such as $\ln 27$ in $l$ disappears when we differentiate, so it never changes $\hat\theta$.

---

## Example: from a log-likelihood to the estimate
:: role=example kp=maximum-likelihood id=maximum-likelihood-sec1

The log-likelihood of a Bernoulli sample is $l(\theta) = 5\ln\theta + 3\ln(1-\theta)$. Find the maximum likelihood estimate $\hat\theta$.

**Step 1: recall the method.** The MLE is the point where the slope of $l$ is zero: differentiate $l$, set the derivative to $0$ and solve for $\theta$.

**Step 2: differentiate.** Using $\dfrac{d}{d\theta}\ln\theta = \dfrac{1}{\theta}$ and $\dfrac{d}{d\theta}\ln(1-\theta) = \dfrac{-1}{1-\theta}$,
$$\frac{dl}{d\theta} = \frac{5}{\theta} - \frac{3}{1-\theta}.$$

**Step 3: set to zero and solve.**
$$\frac{5}{\theta} = \frac{3}{1-\theta} \;\Longrightarrow\; 5(1-\theta) = 3\theta \;\Longrightarrow\; 5 = 8\theta \;\Longrightarrow\; \hat\theta = \frac{5}{8}.$$

**Step 4: sanity check.** The sample has $5$ successes and $3$ failures, so the proportion of successes is $5/8$. The MLE agrees with it, as the general formula $a/(a+b)$ promised.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-1
? The log-likelihood of a Bernoulli sample is $l(\theta) = 2\ln\theta + 6\ln(1-\theta)$. Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Differentiate and set to zero: $\dfrac{2}{\theta} - \dfrac{6}{1-\theta} = 0$, so $2(1-\theta) = 6\theta$.
**Step:** That gives $2 = 8\theta$, so $\hat\theta = \dfrac{2}{8} = \dfrac14$, the proportion of successes.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-1b
? The log-likelihood of a binomial sample is $l(\theta) = \ln 10 + 4\ln\theta + 6\ln(1-\theta)$. Find the maximum likelihood estimate $\hat\theta$ as a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The constant $\ln 10$ has derivative $0$, so $\dfrac{dl}{d\theta} = \dfrac{4}{\theta} - \dfrac{6}{1-\theta}$. Setting it to zero gives $4(1-\theta) = 6\theta$.
**Step:** Then $4 = 10\theta$, so $\hat\theta = \dfrac{4}{10} = \dfrac25$.

---

## Exponential and normal samples
:: role=tutorial kp=maximum-likelihood

The same three steps work for any log-likelihood. Two shapes appear again and again.

**Exponential**, $l(\theta) = n\ln\theta - S\theta$. The derivative is $\dfrac{n}{\theta} - S$. Setting it to zero gives

$$\hat\theta = \frac{n}{S} = \frac{1}{\bar{x}}.$$

**Normal with known variance 1**, $l(\theta) = \text{const} + b\theta + c\theta^2$ with $c < 0$. The derivative is $b + 2c\theta$, which is zero at

$$\hat\theta = -\frac{b}{2c}.$$

For the normal log-likelihood $b = S$ and $c = -n/2$, so $\hat\theta = S/n = \bar{x}$: the MLE of a normal mean is the sample mean. The terms without $\theta$, such as $-\tfrac{n}{2}\ln(2\pi)$, vanish in the derivative.

---

## Example: a normal log-likelihood
:: role=example kp=maximum-likelihood id=maximum-likelihood-sec2

The log-likelihood of an $N(\theta,1)$ sample is $l(\theta) = -4\ln(2\pi) - 6.5 + 10\theta - 4\theta^2$. Find $\hat\theta$.

**Step 1: recall the method.** Differentiate $l$, set the derivative to $0$ and solve. Terms with no $\theta$ have derivative $0$, and $\dfrac{d}{d\theta}\theta^2 = 2\theta$.

**Step 2: differentiate.** The terms $-4\ln(2\pi)$ and $-6.5$ are constants, so
$$\frac{dl}{d\theta} = 10 - 8\theta.$$

**Step 3: set to zero and solve.**
$$10 - 8\theta = 0 \;\Longrightarrow\; \hat\theta = \frac{10}{8} = 1.25.$$

**Step 4: sanity check.** The coefficient of $\theta^2$ is negative, so $l$ is a downward parabola and the zero-slope point is its peak. Its value is also $S/n$ with $n = 8$ (since $c = -n/2 = -4$) and $S = 10$, so $\bar{x} = 1.25$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-2
? The log-likelihood of an exponential sample is $l(\theta) = 9\ln\theta - 12\theta$. Find the maximum likelihood estimate $\hat\theta$.

**Answer:** 0.75

**Solution:**
**Step:** Differentiate: $\dfrac{dl}{d\theta} = \dfrac{9}{\theta} - 12$. Setting this to zero gives $\dfrac{9}{\theta} = 12$.
**Step:** So $\hat\theta = \dfrac{9}{12} = 0.75$. In the form $n/S$, this is $9$ observations with a total of $12$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-2b
? The log-likelihood of an $N(\theta,1)$ sample is $l(\theta) = -3\ln(2\pi) - 5 + 9\theta - 3\theta^2$. Find $\hat\theta$.

**Answer:** 1.5

**Solution:**
**Step:** The constants vanish when we differentiate, so $\dfrac{dl}{d\theta} = 9 - 6\theta$.
**Step:** Setting it to zero gives $6\theta = 9$, so $\hat\theta = 1.5$.

---

## Reading the MLE straight from the data
:: role=tutorial kp=maximum-likelihood

Working through the derivative for each common family gives a short list of results. Each can be derived exactly as above, so you can use them directly. Here $n$ is the number of observations, $\bar{x}$ their mean and $S = \sum x_i$.

| Model | Unknown parameter | MLE $\hat\theta$ |
|---|---|---|
| Bernoulli | success probability $p$ | $\bar{x}$ = proportion of successes |
| Binomial $B(N,p)$ | success probability $p$ | $\dfrac{S}{Nn} = \dfrac{\bar{x}}{N}$ |
| Poisson | rate $\lambda$ | $\bar{x}$ |
| Exponential | rate $\lambda$ | $\dfrac{1}{\bar{x}}$ |
| Geometric | success probability $p$ | $\dfrac{1}{\bar{x}}$ |

The pattern: the MLE matches the natural estimate. The proportion estimates a probability, the mean estimates a Poisson rate, and an exponential or geometric mean is $1/\text{rate}$, so the MLE of the rate is the reciprocal of $\bar{x}$.

---

## Example: from the data
:: role=example kp=maximum-likelihood id=maximum-likelihood-sec3

Out of $60$ tested units, $9$ fail. Model each unit as Bernoulli with failure probability $p$. Find the MLE $\hat p$.

**Step 1: recall the result.** For a Bernoulli sample the log-likelihood is $l(p) = S\ln p + (n-S)\ln(1-p)$ with $S$ the number of failures, and the MLE is
$$\hat{p} = \frac{S}{n} = \bar{x}.$$

**Step 2: name the pieces.** There are $n = 60$ units and $S = 9$ failures.

**Step 3: substitute.**
$$\hat{p} = \frac{9}{60} = 0.15.$$

**Step 4: sanity check.** Setting the derivative $\dfrac{9}{p} - \dfrac{51}{1-p}$ to zero gives $9(1-p) = 51p$, so $9 = 60p$ and $p = 0.15$ again. The shortcut and the derivation agree.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-3
? A Poisson sample of four counts is $2, 5, 3, 2$. Find the maximum likelihood estimate $\hat\lambda$ of the rate.

**Answer:** 3

**Solution:**
**Step:** For a Poisson sample the MLE of the rate is the sample mean, $\hat\lambda = \bar{x}$.
**Step:** The mean is $\bar{x} = \dfrac{2 + 5 + 3 + 2}{4} = \dfrac{12}{4} = 3$, so $\hat\lambda = 3$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-3b
? An exponential sample of four waiting times is $1, 2, 4, 5$. Find the maximum likelihood estimate $\hat\lambda$ of the rate as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** For an exponential sample the MLE of the rate is $\hat\lambda = 1/\bar{x}$, the reciprocal of the sample mean.
**Step:** The mean is $\bar{x} = \dfrac{1 + 2 + 4 + 5}{4} = 3$, so $\hat\lambda = \dfrac13$.

---

## The normal mean and variance together
:: role=tutorial kp=maximum-likelihood

When both parameters of a normal population are unknown, the log-likelihood has two unknowns, $\mu$ and $\sigma^2$, and we set **both** partial derivatives to zero. The solution, which the slides derive, is

$$\hat\mu = \bar{x}, \qquad \hat\sigma^{2} = \frac{1}{n}\sum_{i=1}^{n}(x_i-\bar{x})^2.$$

The MLE of the variance divides by $n$, not $n-1$. It is the "divide by $n$" variance from earlier, which is slightly biased low for small $n$. The sample variance $s^2$ divides by $n-1$.

To compute it: find $\bar{x}$, then the sum of squared deviations $\sum(x_i-\bar{x})^2$, and divide by $n$. If you are given $\sum x_i$ and $\sum x_i^2$, use $\sum(x_i-\bar{x})^2 = \sum x_i^2 - \dfrac{(\sum x_i)^2}{n}$.

---

## Example: shaft diameters
:: role=example kp=maximum-likelihood id=maximum-likelihood-sec4

Five measurements (mm) are modeled as $N(\mu,\sigma^2)$ with both parameters unknown: $8, 10, 9, 13, 5$. Find $\hat\mu$ and $\hat\sigma^2$.

**Step 1: recall the result.** The MLEs are
$$\hat\mu = \bar{x}, \qquad \hat\sigma^2 = \frac{1}{n}\sum(x_i - \bar{x})^2.$$

**Step 2: the mean.** $\bar{x} = \dfrac{8 + 10 + 9 + 13 + 5}{5} = \dfrac{45}{5} = 9$, so $\hat\mu = 9$.

**Step 3: squared deviations.** The deviations from $9$ are $-1, 1, 0, 4, -4$, so
$$\sum(x_i-\bar{x})^2 = 1 + 1 + 0 + 16 + 16 = 34.$$

**Step 4: divide by $n$.** $\hat\sigma^2 = \dfrac{34}{5} = 6.8$.

**Step 5: compare with $s^2$.** The ordinary sample variance divides by $n - 1 = 4$ and gives $s^2 = 8.5$. The MLE is smaller, as expected from dividing by the larger number $n$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-4
? A normal sample is $2, 4, 6$, with both $\mu$ and $\sigma^2$ unknown. Find $\hat\mu$ and $\hat\sigma^2$, rounding $\hat\sigma^2$ to three decimal places.

**Input:** $\hat\mu$:
**Answer:** 4
**Input:** $\hat\sigma^2$:
**Answer:** 2.667
**Tolerance:** 0.001

**Solution:**
**Step:** The MLEs are $\hat\mu = \bar{x}$ and $\hat\sigma^2 = \dfrac1n\sum(x_i-\bar{x})^2$, with division by $n$.
**Step:** The mean is $4$, the squared deviations are $4, 0, 4$ with sum $8$, and $n = 3$, so $\hat\sigma^2 = \dfrac{8}{3} \approx 2.667$.

---

:: role=check kp=maximum-likelihood id=maximum-likelihood-lesson-check-4b
? A normal sample of $n = 8$ values has sum of squared deviations $\sum(x_i-\bar{x})^2 = 20$. Find the maximum likelihood estimate $\hat\sigma^2$.

**Answer:** 2.5

**Solution:**
**Step:** The MLE of the variance is the sum of squared deviations divided by $n$: $\hat\sigma^2 = \dfrac{1}{n}\sum(x_i-\bar{x})^2$.
**Step:** So $\hat\sigma^2 = \dfrac{20}{8} = 2.5$. Dividing by $n-1 = 7$ would give $s^2 \approx 2.857$, which is a different estimator.

---

# Lesson: recap
:: id=maximum-likelihood-recap minutes=4 title="Maximum likelihood estimation: recap"

## Maximum likelihood estimates
:: role=tutorial kp=maximum-likelihood

To find $\hat\theta$: differentiate $l(\theta)$, set $\dfrac{dl}{d\theta} = 0$, solve for $\theta$. Constants drop out. Remember $\dfrac{d}{d\theta}\ln(1-\theta) = \dfrac{-1}{1-\theta}$.

- $l = a\ln\theta + b\ln(1-\theta)$: $\hat\theta = \dfrac{a}{a+b}$.
- $l = n\ln\theta - S\theta$ (exponential): $\hat\theta = n/S = 1/\bar{x}$.
- $l = \text{const} + b\theta + c\theta^2$: $\hat\theta = -\dfrac{b}{2c}$.
- Data: Bernoulli, Poisson: $\bar{x}$. Exponential, geometric: $1/\bar{x}$. Binomial: $\bar{x}/N$. Normal: $\hat\mu = \bar{x}$ and $\hat\sigma^2 = \tfrac1n\sum(x_i-\bar{x})^2$.

**Fresh example.** For $l(\theta) = 6\ln\theta + 14\ln(1-\theta)$, $\hat\theta = \dfrac{6}{20} = 0.3$.
