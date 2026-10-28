---
topic: log-likelihood-discrete
title: Log-likelihood functions for discrete distributions
order: 421
kps:
  - key: log-likelihood-discrete
    title: "Log-likelihood l(θ) = ln L(θ) for an i.i.d. sample from a Bernoulli, binomial or Poisson distribution"
    prerequisites: [likelihood-discrete]
---

# Lesson: full
:: id=log-likelihood-discrete-lesson minutes=16 title="Log-likelihood functions for discrete distributions"

## From a product to a sum
:: role=tutorial kp=log-likelihood-discrete

A likelihood is a product of $n$ factors, and products are awkward to work with. Later we will want to differentiate $L(\theta)$ to find its peak, and the product rule on $n$ factors is painful. The fix is to take the natural logarithm. The **log-likelihood function** is

$$l(\theta) = \ln L(\theta) = \ln\left(\prod_{i=1}^{n} f(x_i;\theta)\right) = \sum_{i=1}^{n}\ln f(x_i;\theta).$$

The step from the log of a product to a sum of logs uses the first of two log laws. Here are both of them, for $a, b > 0$:

$$\ln(ab) = \ln a + \ln b, \qquad \ln\left(a^{b}\right) = b\ln a.$$

The first turns a product into a sum, and the second brings an exponent down in front. Together they turn $\theta^{S}(1-\theta)^{n-S}$ into something with no exponents at all.

Why is this allowed? The function $\ln$ is increasing, so $L(\theta)$ and $\ln L(\theta)$ rise and fall together. They reach their maximum at the **same** $\theta$, even though their graphs look very different. Taking the log changes the shape, not the answer to "which $\theta$ fits best?".

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-0
? A likelihood is $L(\theta) = \theta^{4}(1-\theta)^{2}$. Its log-likelihood has the form $l(\theta) = \ln L(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 4
**Input:** b:
**Answer:** 2

**Solution:**
**Step:** Apply the product law first: $\ln\left(\theta^{4}(1-\theta)^{2}\right) = \ln\left(\theta^{4}\right) + \ln\left((1-\theta)^{2}\right)$.
**Step:** Then apply the power law to each term, bringing the exponent down in front: $\ln\left(\theta^{4}\right) = 4\ln\theta$ and $\ln\left((1-\theta)^{2}\right) = 2\ln(1-\theta)$. So $l(\theta) = 4\ln\theta + 2\ln(1-\theta)$.

---

## The Bernoulli log-likelihood
:: role=tutorial kp=log-likelihood-discrete

For a Bernoulli sample we know $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, with $S = \sum x_i$ the number of successes. Taking the log with the two laws gives

$$l(\theta) = S\ln\theta + (n-S)\ln(1-\theta).$$

The number of successes multiplies $\ln\theta$ and the number of failures multiplies $\ln(1-\theta)$.

---

## Example: Bernoulli sample
:: role=example kp=log-likelihood-discrete id=log-likelihood-discrete-sec1

Let $X_1, \dots, X_{12}$ be i.i.d. $\text{Bernoulli}(\theta)$, and suppose the sample contains $9$ successes. Find the log-likelihood function.

**Step 1: recall the theory.** The log-likelihood is $l(\theta) = \ln L(\theta)$, which for a Bernoulli sample is
$$l(\theta) = S\ln\theta + (n-S)\ln(1-\theta).$$

**Step 2: name the pieces.** The sample size is $n = 12$ and the number of successes is $S = 9$, so there are $n - S = 3$ failures.

**Step 3: substitute.**
$$l(\theta) = 9\ln\theta + 3\ln(1-\theta).$$

**Step 4: sanity check.** Exponentiating gives back $L(\theta) = \theta^{9}(1-\theta)^{3}$, the likelihood from the previous lesson. The two coefficients $9$ and $3$ are just the old exponents.

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-1
? Let $X_1, \dots, X_{10}$ be i.i.d. $\text{Bernoulli}(\theta)$ with $7$ successes in the sample. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 7
**Input:** b:
**Answer:** 3

**Solution:**
**Step:** For Bernoulli data $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$, with $S$ successes in a sample of size $n$.
**Step:** Here $n = 10$ and $S = 7$, so $n - S = 3$ and $l(\theta) = 7\ln\theta + 3\ln(1-\theta)$.

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-1b
? Let $X_1, \dots, X_{5}$ be i.i.d. $\text{Bernoulli}(\theta)$ with observed sample $0, 1, 0, 0, 1$. The log-likelihood is $l(\theta) = a\ln\theta + b\ln(1-\theta)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 2
**Input:** b:
**Answer:** 3

**Solution:**
**Step:** The Bernoulli log-likelihood is $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$. Read $S$ and $n$ off the sample.
**Step:** The sample has $n = 5$ values and $S = 0 + 1 + 0 + 0 + 1 = 2$ successes, so there are $3$ failures. Hence $l(\theta) = 2\ln\theta + 3\ln(1-\theta)$.

---

## The binomial log-likelihood
:: role=tutorial kp=log-likelihood-discrete

For $X_i \sim B(N,\theta)$ the likelihood is $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ with $C = \prod\binom{N}{x_i}$. The constant $C$ is a positive number, and the product law splits it off as its own term:

$$l(\theta) = \ln C + S\ln\theta + (Nn - S)\ln(1-\theta).$$

Unlike before, the constant does not disappear: it appears as a number $\ln C$ with no $\theta$ in it. To compute it, multiply the binomial coefficients first, then take one log of the product:

$$\ln C = \ln\left(\prod_{i=1}^{n}\binom{N}{x_i}\right).$$

---

## Example: binomial sample
:: role=example kp=log-likelihood-discrete id=log-likelihood-discrete-sec2

Let $X_1, X_2, X_3$ be i.i.d. $B(4,\theta)$ with observed sample $1, 3, 2$. The log-likelihood has the form
$$l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta).$$
Find $a + b + c$.

**Step 1: recall the theory.** For a $B(N,\theta)$ sample, $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$, where $C = \prod\binom{N}{x_i}$ and $S = \sum x_i$. So $a = C$, $b = S$ and $c = Nn - S$.

**Step 2: the constant.** With $N = 4$,
$$a = \binom{4}{1}\binom{4}{3}\binom{4}{2} = 4 \cdot 4 \cdot 6 = 96.$$

**Step 3: the two coefficients.** The sum of the sample is $b = S = 1 + 3 + 2 = 6$. There are $Nn = 4 \cdot 3 = 12$ trials, so $c = 12 - 6 = 6$.

**Step 4: add them up.**
$$a + b + c = 96 + 6 + 6 = 108.$$

**Step 5: sanity check.** Be sure that $a$ is the value *inside* the logarithm ($96$), not $\ln 96$.

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-2
? Let $X_1, X_2, X_3$ be i.i.d. $B(3,\theta)$ with observed sample $2, 1, 3$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 18

**Solution:**
**Step:** For a $B(N,\theta)$ sample, $a = \prod\binom{N}{x_i}$, $b = \sum x_i$ and $c = Nn - \sum x_i$.
**Step:** Here $a = \binom{3}{2}\binom{3}{1}\binom{3}{3} = 3 \cdot 3 \cdot 1 = 9$, $b = 2 + 1 + 3 = 6$, and $c = 3\cdot 3 - 6 = 3$.
**Step:** So $a + b + c = 9 + 6 + 3 = 18$, and the key is $18$.

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-2b
? Let $X_1, X_2, X_3, X_4$ be i.i.d. $B(2,\theta)$ with observed sample $1, 0, 2, 1$. The log-likelihood is $l(\theta) = \ln a + b\ln\theta + c\ln(1-\theta)$. Find $a + b + c$.

**Answer:** 12

**Solution:**
**Step:** Use $a = \prod\binom{N}{x_i}$, $b = \sum x_i$ and $c = Nn - \sum x_i$, with $N = 2$ and $n = 4$.
**Step:** The constant is $a = \binom{2}{1}\binom{2}{0}\binom{2}{2}\binom{2}{1} = 2 \cdot 1 \cdot 1 \cdot 2 = 4$. The sum is $b = 4$, and $c = 8 - 4 = 4$.
**Step:** So $a + b + c = 4 + 4 + 4 = 12$, and the key is $12$.

---

## The Poisson log-likelihood
:: role=tutorial kp=log-likelihood-discrete

For $X_i \sim \text{Po}(\theta)$ the likelihood is $L(\theta) = \dfrac{\theta^{S}e^{-n\theta}}{\prod x_i!}$. Take the log of this fraction in three moves. The log of a quotient is a difference, $\ln\dfrac{A}{B} = \ln A - \ln B$. The log of $\theta^{S}e^{-n\theta}$ is $S\ln\theta + \ln e^{-n\theta}$, and $\ln e^{-n\theta} = -n\theta$ because $\ln$ undoes $e^{\,\cdot}$. So

$$l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod_{i=1}^{n} x_i!\right).$$

The three terms are, in order, a multiple of $\theta$, a multiple of $\ln\theta$, and a constant that is subtracted.

---

## Example: Poisson sample
:: role=example kp=log-likelihood-discrete id=log-likelihood-discrete-sec3

Let $X_1, \dots, X_4$ be i.i.d. $\text{Po}(\theta)$ with observed sample $2, 3, 1, 3$. The log-likelihood is
$$l(\theta) = a\theta + b\ln\theta - \ln c.$$
Find $a + b + c$.

**Step 1: recall the theory.** For a Poisson sample $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$. Matching terms: $a = -n$, $b = S$ and $c = \prod x_i!$.

**Step 2: the coefficient of $\theta$.** The sample size is $n = 4$, so $a = -4$. It is negative, because the term is $-n\theta$.

**Step 3: the coefficient of $\ln\theta$.** $b = S = 2 + 3 + 1 + 3 = 9$.

**Step 4: the constant.** $c = 2!\cdot 3!\cdot 1!\cdot 3! = 2 \cdot 6 \cdot 1 \cdot 6 = 72$.

**Step 5: add them up.**
$$a + b + c = -4 + 9 + 72 = 77.$$

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-3
? Let $X_1, X_2, X_3$ be i.i.d. $\text{Po}(\theta)$ with observed sample $1, 2, 3$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 15

**Solution:**
**Step:** For a Poisson sample $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$, so $a = -n$, $b = S$, $c = \prod x_i!$.
**Step:** Here $a = -3$, $b = 1 + 2 + 3 = 6$ and $c = 1!\cdot 2!\cdot 3! = 12$. So $a + b + c = -3 + 6 + 12 = 15$.

---

:: role=check kp=log-likelihood-discrete id=log-likelihood-discrete-lesson-check-3b
? Let $X_1, \dots, X_4$ be i.i.d. $\text{Po}(\theta)$ with observed sample $0, 2, 2, 1$. The log-likelihood is $l(\theta) = a\theta + b\ln\theta - \ln c$. Find $a + b + c$.

**Answer:** 5

**Solution:**
**Step:** Use $a = -n$, $b = \sum x_i$ and $c = \prod x_i!$, as in the Poisson formula $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$.
**Step:** Here $a = -4$, $b = 0 + 2 + 2 + 1 = 5$ and $c = 0!\cdot 2!\cdot 2!\cdot 1! = 1 \cdot 2 \cdot 2 \cdot 1 = 4$. So $a + b + c = -4 + 5 + 4 = 5$.

---

# Lesson: recap
:: id=log-likelihood-discrete-recap minutes=4 title="Log-likelihood functions for discrete distributions: recap"

## Log-likelihood of a discrete sample
:: role=tutorial kp=log-likelihood-discrete

The log-likelihood is $l(\theta) = \ln L(\theta) = \sum\ln f(x_i;\theta)$. Use $\ln(ab) = \ln a + \ln b$ and $\ln a^{b} = b\ln a$ to remove the product and the exponents. It peaks at the same $\theta$ as $L(\theta)$.

- **Bernoulli:** $l(\theta) = S\ln\theta + (n-S)\ln(1-\theta)$.
- **Binomial $B(N,\theta)$:** $l(\theta) = \ln C + S\ln\theta + (Nn-S)\ln(1-\theta)$ with $C = \prod\binom{N}{x_i}$.
- **Poisson:** $l(\theta) = -n\theta + S\ln\theta - \ln\left(\prod x_i!\right)$.

**Fresh example.** A Poisson sample $1, 1, 4$ has $n = 3$, $S = 6$ and $\prod x_i! = 24$, so $l(\theta) = -3\theta + 6\ln\theta - \ln 24$.
