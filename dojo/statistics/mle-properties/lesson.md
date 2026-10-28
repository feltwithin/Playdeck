---
topic: mle-properties
title: Properties of maximum likelihood estimators
order: 425
kps:
  - key: mle-properties
    title: "Invariance, the bias of the normal variance MLE, and the Cramér–Rao lower bound for Bernoulli and Poisson samples"
    prerequisites: [maximum-likelihood, estimator-bias]
---

# Lesson: full
:: id=mle-properties-lesson minutes=18 title="Properties of maximum likelihood estimators"

## Invariance: one MLE gives many
:: role=tutorial kp=mle-properties

Suppose you have found the MLE $\hat\theta$ of a parameter $\theta$. You often need an estimate of some **function** of $\theta$: the standard deviation $\sigma = \sqrt{\sigma^2}$, the mean waiting time $1/\lambda$, the probability $e^{-\lambda}$ of seeing no events. The **invariance property** says you do not need a new likelihood:

$$\text{if } \hat\theta \text{ is the MLE of } \theta, \text{ then the MLE of } h(\theta) \text{ is } h(\hat\theta).$$

So just plug the MLE into the function. For example, $\hat\sigma = \sqrt{\hat\sigma^2}$, and for an exponential rate the MLE of the mean $1/\lambda$ is $1/\hat\lambda = \bar{x}$.

Invariance holds for **MLEs** specifically. It is not true of every estimator: for instance, $\sqrt{s^2}$ is not an unbiased estimator of $\sigma$ even though $s^2$ is unbiased for $\sigma^2$.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-0
? For a sample, the MLE of a variance is $\hat\sigma^2 = 0.25$. What is the maximum likelihood estimate of the standard deviation $\sigma$?

**Answer:** 0.5

**Solution:**
**Step:** By invariance, the MLE of $h(\theta)$ is $h(\hat\theta)$. The standard deviation is $\sigma = \sqrt{\sigma^2}$, so $\hat\sigma = \sqrt{\hat\sigma^2}$.
**Step:** Therefore $\hat\sigma = \sqrt{0.25} = 0.5$.

---

## Example: estimating a function of a parameter
:: role=example kp=mle-properties id=mle-properties-sec1

A Poisson sample of counts has mean $\bar{x} = 1.5$. The probability that a count is zero is $P(X = 0) = e^{-\lambda}$. Find the maximum likelihood estimate of $P(X = 0)$.

**Step 1: recall the property.** If $\hat\theta$ is the MLE of $\theta$, then the MLE of $h(\theta)$ is $h(\hat\theta)$.

**Step 2: find the MLE of the parameter.** For a Poisson sample the MLE of the rate is the sample mean, so $\hat\lambda = \bar{x} = 1.5$.

**Step 3: apply the function.** Here $h(\lambda) = e^{-\lambda}$, so
$$\widehat{P(X=0)} = e^{-\hat\lambda} = e^{-1.5} \approx 0.2231.$$

**Step 4: sanity check.** The result is a probability between $0$ and $1$, as it must be. We did not have to write a new likelihood in terms of $e^{-\lambda}$.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-1
? A Bernoulli sample has MLE $\hat p = 0.6$. Find the maximum likelihood estimate of $p^2$.

**Answer:** 0.36

**Solution:**
**Step:** By invariance, the MLE of $h(p) = p^2$ is $h(\hat p) = \hat p^{\,2}$.
**Step:** So the estimate is $0.6^2 = 0.36$.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-1b
? An exponential sample has MLE $\hat\lambda = 0.4$ for the rate. Find the maximum likelihood estimate of the mean $1/\lambda$.

**Answer:** 2.5

**Solution:**
**Step:** The mean of an exponential variable is $h(\lambda) = 1/\lambda$, so by invariance its MLE is $1/\hat\lambda$.
**Step:** $1/0.4 = 2.5$. This equals the sample mean $\bar{x}$, since $\hat\lambda = 1/\bar{x}$.

---

## The normal variance MLE is biased
:: role=tutorial kp=mle-properties

For a normal sample with both parameters unknown, the MLE of the variance divides by $n$:

$$\hat\sigma^2 = \frac{1}{n}\sum(x_i-\bar{x})^2 = \frac{n-1}{n}\,s^2.$$

The second form shows how it relates to $s^2$, which divides by $n-1$ and is unbiased: $E(s^2) = \sigma^2$. Therefore

$$E(\hat\sigma^2) = \frac{n-1}{n}\,\sigma^2, \qquad \text{Bias}(\hat\sigma^2) = E(\hat\sigma^2) - \sigma^2 = -\frac{\sigma^2}{n}.$$

The MLE is biased **low**: on average it underestimates $\sigma^2$ by $\sigma^2/n$. The bias shrinks as $n$ grows, so the MLE is still *asymptotically unbiased*. This is why an MLE is not always unbiased, even though it is usually a good estimator.

To convert between the two estimates for the same data, multiply or divide by $\dfrac{n}{n-1}$:

$$s^2 = \frac{n}{n-1}\,\hat\sigma^2.$$

---

## Example: bias of the variance MLE
:: role=example kp=mle-properties id=mle-properties-sec2

A normal sample of size $n = 12$ comes from a population with $\sigma^2 = 36$. Find $E(\hat\sigma^2)$ and the bias of $\hat\sigma^2$.

**Step 1: recall the formulas.** For the MLE of the normal variance,
$$E(\hat\sigma^2) = \frac{n-1}{n}\sigma^2, \qquad \text{Bias} = -\frac{\sigma^2}{n}.$$

**Step 2: expected value.** $E(\hat\sigma^2) = \dfrac{11}{12}\cdot 36 = 33$.

**Step 3: bias.** $\text{Bias}(\hat\sigma^2) = 33 - 36 = -3$, which agrees with $-\dfrac{36}{12} = -3$.

**Step 4: interpret.** On average the MLE gives $33$ when the truth is $36$, so it is biased low by $3$. With $n = 120$ the bias would be only $-0.3$, which shows how it vanishes as $n$ grows.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-2
? A normal sample has size $n = 4$ and the population variance is $\sigma^2 = 8$. Find $E(\hat\sigma^2)$ for the MLE of the variance.

**Answer:** 6

**Solution:**
**Step:** The MLE of the normal variance has $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$.
**Step:** With $n = 4$ and $\sigma^2 = 8$, $E(\hat\sigma^2) = \dfrac{3}{4}\cdot 8 = 6$.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-2b
? A normal sample of $n = 5$ values has $\sum(x_i-\bar{x})^2 = 20$. Find $\hat\sigma^2$ (the MLE) and $s^2$ (the sample variance).

**Input:** $\hat\sigma^2$:
**Answer:** 4
**Input:** $s^2$:
**Answer:** 5

**Solution:**
**Step:** The MLE divides the sum of squared deviations by $n$ and the sample variance divides it by $n-1$.
**Step:** $\hat\sigma^2 = \dfrac{20}{5} = 4$ and $s^2 = \dfrac{20}{4} = 5$. As expected, the MLE is the smaller of the two.

---

## The Cramér–Rao lower bound
:: role=tutorial kp=mle-properties

Large-sample theory says that, under mild conditions, an MLE has five properties:

1. **Asymptotically unbiased:** $E(\hat\theta) \to \theta$ as $n \to \infty$.
2. **Consistent:** $\hat\theta$ gets closer to the true $\theta$ as $n$ grows.
3. **Asymptotically efficient:** for large $n$ its variance reaches the **Cramér–Rao lower bound** (CRLB), the smallest variance any unbiased estimator can have.
4. **Asymptotically normal:** $\hat\theta \approx N(\theta, \text{CRLB})$ for large $n$.
5. **Invariant:** the MLE of $h(\theta)$ is $h(\hat\theta)$.

The general CRLB needs a derivative calculation, so here we use the two results that matter most:

$$\text{Bernoulli: } \text{CRLB} = \frac{p(1-p)}{n}, \qquad \text{Poisson: } \text{CRLB} = \frac{\lambda}{n}.$$

For both, the MLE ($\hat p = \bar{x}$ and $\hat\lambda = \bar{x}$) has variance $\sigma^2/n$ with $\sigma^2 = p(1-p)$ and $\sigma^2 = \lambda$ respectively. That is exactly the bound, so these MLEs **attain** the CRLB for every $n$.

Caveats: with a small sample an MLE can be biased (the $\hat\sigma^2$ above) and need not have the smallest mean squared error. It also assumes the chosen family of distributions is right. If the model is wrong, the answer can be confidently wrong.

---

## Example: the bound for a proportion
:: role=example kp=mle-properties id=mle-properties-sec3

A Bernoulli sample of size $n = 50$ has true success probability $p = 0.2$. Find the Cramér–Rao lower bound for estimating $p$, and say whether $\hat p = \bar{x}$ attains it.

**Step 1: recall the bound.** For a Bernoulli sample
$$\text{CRLB} = \frac{p(1-p)}{n}.$$

**Step 2: substitute.**
$$\text{CRLB} = \frac{0.2\cdot 0.8}{50} = \frac{0.16}{50} = 0.0032.$$

**Step 3: compare with the MLE.** Since $\hat p = \bar{x}$ and each $X_i$ has variance $p(1-p)$, we get $V(\hat p) = \dfrac{p(1-p)}{n} = 0.0032$. This is the same as the bound, so $\hat p$ attains the CRLB: no unbiased estimator of $p$ can do better.

**Step 4: sanity check.** The standard deviation of $\hat p$ is $\sqrt{0.0032} \approx 0.057$, a small number compared with $p = 0.2$ but not negligible for $n = 50$. With a larger $n$ the bound, and the spread of $\hat p$, would shrink.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-3
? A Poisson sample of size $n = 30$ has true rate $\lambda = 6$. Find the Cramér–Rao lower bound for estimating $\lambda$.

**Answer:** 0.2

**Solution:**
**Step:** For a Poisson sample the Cramér–Rao lower bound is $\dfrac{\lambda}{n}$.
**Step:** With $\lambda = 6$ and $n = 30$ the bound is $\dfrac{6}{30} = 0.2$.

---

:: role=check kp=mle-properties id=mle-properties-lesson-check-3b
? A Bernoulli sample of size $n = 200$ has true success probability $p = 0.1$. Find the Cramér–Rao lower bound for estimating $p$.

**Answer:** 0.00045
**Tolerance:** 0.000005

**Solution:**
**Step:** For a Bernoulli sample $\text{CRLB} = \dfrac{p(1-p)}{n}$.
**Step:** With $p = 0.1$ and $n = 200$: $\dfrac{0.1\cdot 0.9}{200} = \dfrac{0.09}{200} = 0.00045$.

---

# Lesson: recap
:: id=mle-properties-recap minutes=4 title="Properties of maximum likelihood estimators: recap"

## MLE properties
:: role=tutorial kp=mle-properties

- **Invariance:** the MLE of $h(\theta)$ is $h(\hat\theta)$. Examples: $\hat\sigma = \sqrt{\hat\sigma^2}$, $\widehat{1/\lambda} = 1/\hat\lambda$, $\widehat{e^{-\lambda}} = e^{-\hat\lambda}$.
- **Normal variance:** $\hat\sigma^2$ divides by $n$, so $E(\hat\sigma^2) = \dfrac{n-1}{n}\sigma^2$ and the bias is $-\dfrac{\sigma^2}{n}$. Also $s^2 = \dfrac{n}{n-1}\hat\sigma^2$.
- **CRLB:** Bernoulli $\dfrac{p(1-p)}{n}$, Poisson $\dfrac{\lambda}{n}$; the MLEs $\hat p$ and $\hat\lambda = \bar{x}$ attain them.
- **Large samples:** asymptotically unbiased, consistent, efficient and normal. Small samples can be biased, and a wrong model gives a wrong answer.

**Fresh example.** A normal sample with $n = 20$ and $\sigma^2 = 40$ has $E(\hat\sigma^2) = \dfrac{19}{20}\cdot 40 = 38$.
