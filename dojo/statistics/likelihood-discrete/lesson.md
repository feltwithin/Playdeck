---
topic: likelihood-discrete
title: Likelihood functions for discrete distributions
order: 420
kps:
  - key: likelihood-discrete
    title: "Likelihood function L(θ) of an i.i.d. sample from a discrete distribution: Bernoulli, binomial and Poisson"
    prerequisites: [product-notation, point-estimates, binomial-pmf, poisson-pmf]
---

# Lesson: full
:: id=likelihood-discrete-lesson minutes=16 title="Likelihood functions for discrete distributions"

## A distribution with an unknown parameter
:: role=tutorial kp=likelihood-discrete

Often we know the *type* of distribution a population follows, but not its parameter. Perhaps each part off a production line is defective with some unknown probability $\theta$, or the number of calls per hour is Poisson with an unknown rate $\theta$. We then collect a sample and ask: **which value of $\theta$ makes this sample most believable?**

To answer, we first need a function that scores each possible $\theta$ by how well it explains the data. Take an i.i.d. sample $X_1, \dots, X_n$ whose probability mass function is $f(x;\theta)$. After the sample is collected, we know the numbers $x_1, \dots, x_n$. The **likelihood function** is the probability of getting exactly this sample, viewed as a function of $\theta$:

$$L(\theta) = P(X_1 = x_1, \dots, X_n = x_n).$$

The observations are independent, so the probabilities multiply, and they are identically distributed, so each one uses the same pmf:

$$L(\theta) = \prod_{i=1}^{n} f(x_i;\theta).$$

The data $x_i$ are fixed numbers. Only $\theta$ is a variable.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-0
? For one particular value of $\theta$, three independent observations had probabilities $f(x_1;\theta) = 0.5$, $f(x_2;\theta) = 0.2$ and $f(x_3;\theta) = 0.4$. What is the value of $L(\theta)$ at that $\theta$?

**Answer:** 0.04

**Solution:**
**Step:** The likelihood of an i.i.d. sample is the product $L(\theta) = \prod f(x_i;\theta)$, because the observations are independent and probabilities of independent events multiply.
**Step:** Multiply the three probabilities: $0.5 \cdot 0.2 \cdot 0.4 = 0.04$. The likelihood is small even though every factor is moderate, because a long product shrinks quickly.

---

## The Bernoulli likelihood
:: role=tutorial kp=likelihood-discrete

A Bernoulli observation records success ($1$) or failure ($0$), where $\theta$ is the probability of success. Its pmf is

$$f(x;\theta) = \theta^{x}(1-\theta)^{1-x}, \qquad x = 0, 1.$$

For $x = 1$ this gives $\theta$, and for $x = 0$ it gives $1 - \theta$. Put each observation into the product:

$$L(\theta) = \prod_{i=1}^{n} \theta^{x_i}(1-\theta)^{1-x_i} = \theta^{\sum x_i}\,(1-\theta)^{\sum (1 - x_i)}.$$

All the powers of $\theta$ combine into one power, and so do all the powers of $1-\theta$. Write $S = \sum x_i$ for the number of successes. The exponent of $1-\theta$ is $\sum(1-x_i) = n - S$, the number of failures. So

$$L(\theta) = \theta^{S}(1-\theta)^{n-S}.$$

**You never need to multiply $n$ factors out.** Only $n$ and $S$ matter.

---

## Example: Bernoulli sample
:: role=example kp=likelihood-discrete id=likelihood-discrete-sec1

Let $X_1, \dots, X_{8}$ be an i.i.d. sample with $X_i \sim \text{Bernoulli}(\theta)$, and suppose the sample contains $\sum x_i = 5$. Find $L(\theta)$.

**Step 1: recall the theory.** The likelihood is $L(\theta) = \prod f(x_i;\theta)$, and for Bernoulli data it collapses to
$$L(\theta) = \theta^{S}(1-\theta)^{n-S}, \qquad S = \sum x_i.$$

**Step 2: name the pieces.** There are $n = 8$ observations and $S = 5$ successes, so the number of failures is $n - S = 8 - 5 = 3$.

**Step 3: substitute.**
$$L(\theta) = \theta^{5}(1-\theta)^{3}.$$

**Step 4: sanity check.** The exponents add up to $5 + 3 = 8 = n$. Each observation contributes exactly one factor, either $\theta$ or $1-\theta$.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-1
? Let $X_1, \dots, X_{10}$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$ and $\sum x_i = 4$. Find $L(\theta)$.

**Answer:** \theta^{4}(1-\theta)^{6}

**Solution:**
**Step:** For Bernoulli data $L(\theta) = \theta^{S}(1-\theta)^{n-S}$, where $S$ counts the successes and $n - S$ the failures.
**Step:** Here $n = 10$ and $S = 4$, so $n - S = 6$ and $L(\theta) = \theta^{4}(1-\theta)^{6}$. The exponents add to $10 = n$, as they should.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-1b
? Let $X_1, \dots, X_6$ be i.i.d. with $X_i \sim \text{Bernoulli}(\theta)$. The observed sample is $1, 1, 0, 1, 0, 0$. Find $L(\theta)$.

**Answer:** \theta^{3}(1-\theta)^{3}

**Solution:**
**Step:** For Bernoulli data $L(\theta) = \theta^{S}(1-\theta)^{n-S}$. First read $n$ and $S$ from the sample.
**Step:** There are $n = 6$ values, and $S = 1+1+0+1+0+0 = 3$ of them are successes, so there are $6 - 3 = 3$ failures. Hence $L(\theta) = \theta^{3}(1-\theta)^{3}$.

---

## The binomial likelihood
:: role=tutorial kp=likelihood-discrete

Now each observation $x_i$ is a count of successes in $N$ trials, with $X_i \sim B(N, \theta)$. The pmf is

$$f(x;\theta) = \binom{N}{x}\theta^{x}(1-\theta)^{N-x}, \qquad x = 0, 1, \dots, N.$$

The binomial coefficient does not involve $\theta$. Multiplying $n$ of these pmfs, the coefficients collect into one constant, and the powers of $\theta$ and $1-\theta$ combine as before:

$$L(\theta) = \prod_{i=1}^{n}\binom{N}{x_i}\;\theta^{S}(1-\theta)^{Nn - S} = C\,\theta^{S}(1-\theta)^{Nn-S}.$$

Here $S = \sum x_i$ is the total number of successes, $Nn$ is the total number of trials, and $C = \prod \binom{N}{x_i}$ is a constant. We often leave the likelihood "up to the constant $C$", because $C$ does not depend on $\theta$ and so cannot change which $\theta$ fits the data best.

---

## Example: binomial sample
:: role=example kp=likelihood-discrete id=likelihood-discrete-sec2

Let $X_1, \dots, X_{9}$ be i.i.d. with $X_i \sim B(5, \theta)$, and suppose $\sum x_i = 21$. Find $L(\theta)$ up to a constant $C$.

**Step 1: recall the theory.** For a $B(N,\theta)$ sample of size $n$,
$$L(\theta) = C\,\theta^{S}(1-\theta)^{Nn - S}.$$

**Step 2: name the pieces.** Each variable has $N = 5$ trials and there are $n = 9$ variables, so the total number of trials is $Nn = 45$. The total number of successes is $S = 21$, so the total number of failures is $45 - 21 = 24$.

**Step 3: substitute.**
$$L(\theta) = C\,\theta^{21}(1-\theta)^{24}.$$

**Step 4: sanity check.** The exponents add to $21 + 24 = 45$, the total number of trials. Compare with the Bernoulli case, where they added to $n$.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-2
? Let $X_1, \dots, X_{7}$ be i.i.d. with $X_i \sim B(4, \theta)$ and $\sum x_i = 12$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{12}(1-\theta)^{16}

**Solution:**
**Step:** For binomial data $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn - S}$, where $Nn$ is the total number of trials.
**Step:** Here $N = 4$ and $n = 7$, so $Nn = 28$, and $S = 12$. The exponent of $1-\theta$ is $28 - 12 = 16$, giving $L(\theta) = C\,\theta^{12}(1-\theta)^{16}$.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-2b
? Let $X_1, X_2, X_3, X_4$ be i.i.d. with $X_i \sim B(3, \theta)$. The observed sample is $2, 3, 0, 1$. Find $L(\theta)$ up to a constant $C$.

**Answer:** C\theta^{6}(1-\theta)^{6}

**Solution:**
**Step:** Use $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn - S}$ with $S$ the sum of the sample and $Nn$ the total number of trials.
**Step:** The sum is $S = 2 + 3 + 0 + 1 = 6$, and $Nn = 3 \cdot 4 = 12$, so the exponent of $1-\theta$ is $12 - 6 = 6$. Hence $L(\theta) = C\,\theta^{6}(1-\theta)^{6}$.

---

## The Poisson likelihood
:: role=tutorial kp=likelihood-discrete

For a Poisson sample, $X_i \sim \text{Po}(\theta)$ with unknown rate $\theta$, the pmf is

$$f(x;\theta) = \frac{\theta^{x}e^{-\theta}}{x!}, \qquad x = 0, 1, 2, \dots$$

Multiply $n$ of these. The $\theta^{x_i}$ combine into $\theta^{\sum x_i}$. There are $n$ copies of $e^{-\theta}$, which combine into $e^{-n\theta}$. The factorials stay in the denominator as a product:

$$L(\theta) = \frac{\theta^{S}\,e^{-n\theta}}{\prod_{i=1}^{n} x_i!} = \frac{1}{C}\,\theta^{S}e^{-n\theta}, \qquad S = \sum x_i,\quad C = \prod x_i!.$$

The constant $C$ comes from the data, not from $\theta$. Unlike the binomial case it sits in the denominator, and for a sample we compute it explicitly, remembering that $0! = 1$.

---

## Example: Poisson sample
:: role=example kp=likelihood-discrete id=likelihood-discrete-sec3

Let $X_1, \dots, X_5$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The observed sample is $2, 0, 3, 1, 2$. Find $L(\theta)$.

**Step 1: recall the theory.** For a Poisson sample,
$$L(\theta) = \frac{1}{C}\,\theta^{S}e^{-n\theta}, \qquad S = \sum x_i, \quad C = \prod x_i!.$$

**Step 2: compute $n$, $S$ and $C$.** There are $n = 5$ values. Their sum is $S = 2 + 0 + 3 + 1 + 2 = 8$. The product of factorials is
$$C = 2!\cdot 0!\cdot 3!\cdot 1!\cdot 2! = 2 \cdot 1 \cdot 6 \cdot 1 \cdot 2 = 24.$$

**Step 3: substitute.**
$$L(\theta) = \frac{1}{24}\,\theta^{8}e^{-5\theta}.$$

**Step 4: sanity check.** The exponent of $e$ uses $n$ (the number of observations), while the exponent of $\theta$ uses the sum $S$. They are different numbers, so make sure each is in its own place.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-3
? Let $X_1, \dots, X_4$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. The observed sample is $1, 3, 0, 2$. Find $L(\theta)$.

**Answer:** \frac{1}{12}\theta^{6}e^{-4\theta}

**Solution:**
**Step:** For a Poisson sample $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$ with $S = \sum x_i$ and $C = \prod x_i!$.
**Step:** Here $n = 4$, $S = 1 + 3 + 0 + 2 = 6$ and $C = 1!\cdot 3!\cdot 0!\cdot 2! = 1 \cdot 6 \cdot 1 \cdot 2 = 12$. So $L(\theta) = \dfrac{1}{12}\theta^{6}e^{-4\theta}$.

---

:: role=check kp=likelihood-discrete id=likelihood-discrete-lesson-check-3b
? Let $X_1, \dots, X_{12}$ be i.i.d. with $X_i \sim \text{Po}(\theta)$. For the observed sample, $\sum x_i = 20$ and $\prod x_i! = 96$. Find $L(\theta)$.

**Answer:** \frac{1}{96}\theta^{20}e^{-12\theta}

**Solution:**
**Step:** The Poisson likelihood is $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$, where $C = \prod x_i!$ is already given.
**Step:** Read off $n = 12$, $S = 20$ and $C = 96$. Then $L(\theta) = \dfrac{1}{96}\theta^{20}e^{-12\theta}$.

---

# Lesson: recap
:: id=likelihood-discrete-recap minutes=4 title="Likelihood functions for discrete distributions: recap"

## Likelihood of a discrete sample
:: role=tutorial kp=likelihood-discrete

The likelihood of an i.i.d. sample is $L(\theta) = \prod f(x_i;\theta)$: the probability of the observed data as a function of $\theta$. Collect the powers of $\theta$, and of the other factors, into single powers.

- **Bernoulli:** $L(\theta) = \theta^{S}(1-\theta)^{n-S}$.
- **Binomial $B(N,\theta)$:** $L(\theta) = C\,\theta^{S}(1-\theta)^{Nn-S}$ with $C = \prod\binom{N}{x_i}$.
- **Poisson:** $L(\theta) = \dfrac{1}{C}\theta^{S}e^{-n\theta}$ with $C = \prod x_i!$.

Here $S = \sum x_i$.

**Fresh example.** For a Bernoulli sample with $n = 11$ and $S = 6$, $L(\theta) = \theta^{6}(1-\theta)^{5}$.
