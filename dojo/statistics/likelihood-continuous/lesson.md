---
topic: likelihood-continuous
title: Likelihood functions for continuous distributions
order: 422
kps:
  - key: likelihood-continuous
    title: "Likelihood function L(θ) of an i.i.d. sample from a continuous distribution: a given pdf, the exponential and the normal with unknown mean"
    prerequisites: [likelihood-discrete, exponential-probabilities, standardizing]
---

# Lesson: full
:: id=likelihood-continuous-lesson minutes=16 title="Likelihood functions for continuous distributions"

## Densities instead of masses
:: role=tutorial kp=likelihood-continuous

In the discrete case the likelihood was the probability of the observed sample. A continuous variable has no probability at a single point, since $P(X = x) = 0$. Its **probability density function** $f(x;\theta)$ plays the part that the pmf played. The likelihood of an i.i.d. sample $x_1, \dots, x_n$ is again a product, now of densities:

$$L(\theta) = \prod_{i=1}^{n} f(x_i;\theta).$$

The recipe does not change. Write the density with the unknown parameter $\theta$, put each data value $x_i$ into it, multiply, and collect the factors that look alike. Two algebra facts do most of the collecting:

$$\prod_{i=1}^{n} c = c^{n}, \qquad \prod_{i=1}^{n} x_i^{\,p} = \left(\prod_{i=1}^{n} x_i\right)^{p}.$$

The first says a constant appearing in every factor is raised to the power $n$. The second says that if every factor carries the same exponent $p$, we can multiply the bases first and apply the exponent once.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-0
? Three independent observations are $x_1 = 2$, $x_2 = 3$ and $x_3 = 5$. Each enters a density as a factor $x_i^{\,p}$ with the same exponent $p$. Collect these three factors as $\left(P\right)^{p}$. What is $P$?

**Answer:** 30

**Solution:**
**Step:** When every factor has the same exponent, $\prod x_i^{\,p} = \left(\prod x_i\right)^{p}$, so $P$ is the product of the three bases.
**Step:** $P = 2 \cdot 3 \cdot 5 = 30$, and the three factors collect into $30^{p}$.

---

## A density given by a formula
:: role=tutorial kp=likelihood-continuous

Sometimes the problem simply gives a density with an unknown parameter. For example,

$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$

Multiply the density over the sample. The constant $\theta$ appears in every factor, giving $\theta^{n}$. The $x_i^{-\theta-1}$ all share the exponent $-\theta-1$:

$$L(\theta) = \prod_{i=1}^{n}\theta\,x_i^{-\theta-1} = \theta^{n}\left(\prod_{i=1}^{n} x_i\right)^{-\theta-1}.$$

Only two numbers from the data matter: the sample size $n$ and the product of the observations.

---

## Example: a given density
:: role=example kp=likelihood-continuous id=likelihood-continuous-sec1

Let $X_1, X_2, X_3$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. The observed sample is $2.0, 3.0, 1.5$. Find $L(\theta)$.

**Step 1: recall the theory.** For i.i.d. data $L(\theta) = \prod f(x_i;\theta)$. For this density,
$$L(\theta) = \theta^{n}\left(\prod_{i=1}^{n} x_i\right)^{-\theta-1}.$$

**Step 2: name the pieces.** The sample size is $n = 3$. The product of the observations is
$$\prod x_i = 2.0 \cdot 3.0 \cdot 1.5 = 9.$$

**Step 3: substitute.**
$$L(\theta) = \theta^{3}\cdot 9^{-\theta-1}.$$

**Step 4: sanity check.** Each of the three factors contributed one $\theta$ and one power of its own $x_i$, so the exponent of $\theta$ must be $n = 3$. The exponent $-\theta-1$ is inherited unchanged from the density.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-1
? Let $X_1, \dots, X_5$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. For the observed sample, $\prod x_i = 7$. Find $L(\theta)$.

**Answer:** \theta^{5}\cdot 7^{-\theta-1}

**Solution:**
**Step:** For this density $L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$.
**Step:** Here $n = 5$ and $\prod x_i = 7$, so $L(\theta) = \theta^{5}\cdot 7^{-\theta-1}$.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-1b
? Let $X_1, X_2, X_3$ be i.i.d. with density $f(x;\theta) = \theta\,x^{-\theta-1}$ for $x \ge 1$. The observed sample is $2, 2, 5$. Find $L(\theta)$.

**Answer:** \theta^{3}\cdot 20^{-\theta-1}

**Solution:**
**Step:** The likelihood for this density is $L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$, so we need $n$ and the product of the data.
**Step:** Here $n = 3$ and $\prod x_i = 2 \cdot 2 \cdot 5 = 20$, giving $L(\theta) = \theta^{3}\cdot 20^{-\theta-1}$.

---

## The exponential likelihood
:: role=tutorial kp=likelihood-continuous

For an exponential variable with unknown rate $\theta$, the density is

$$f(x;\theta) = \theta\,e^{-\theta x}, \qquad x \ge 0.$$

Multiply over the sample. The $n$ copies of $\theta$ give $\theta^{n}$. The exponentials multiply by *adding their exponents*, since $e^{a}e^{b} = e^{a+b}$:

$$L(\theta) = \prod_{i=1}^{n}\theta\,e^{-\theta x_i} = \theta^{n}\,e^{-\theta(x_1 + x_2 + \cdots + x_n)} = \theta^{n}\,e^{-S\theta}, \qquad S = \sum x_i.$$

So an exponential sample enters through its size $n$ and its **sum** $S$. Compare with the first density, which used the product.

---

## Example: exponential sample
:: role=example kp=likelihood-continuous id=likelihood-continuous-sec2

Let $X_1, \dots, X_4$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $2, 3, 1, 4$. Find $L(\theta)$.

**Step 1: recall the theory.** With $f(x;\theta) = \theta e^{-\theta x}$, the likelihood is
$$L(\theta) = \theta^{n}e^{-S\theta}, \qquad S = \sum x_i.$$

**Step 2: name the pieces.** There are $n = 4$ observations, and their sum is $S = 2 + 3 + 1 + 4 = 10$.

**Step 3: substitute.**
$$L(\theta) = \theta^{4}e^{-10\theta}.$$

**Step 4: sanity check.** The rate $\theta$ is the number of events per unit of time and the $x_i$ are waiting times. The exponent of $e$ has $\theta$ times a total time, which is a pure number, as it should be.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-2
? Let $X_1, \dots, X_6$ be i.i.d. exponential with unknown rate $\theta$. For the observed sample, $\sum x_i = 15$. Find $L(\theta)$.

**Answer:** \theta^{6}e^{-15\theta}

**Solution:**
**Step:** The exponential likelihood is $L(\theta) = \theta^{n}e^{-S\theta}$ with $S = \sum x_i$.
**Step:** Here $n = 6$ and $S = 15$, so $L(\theta) = \theta^{6}e^{-15\theta}$.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-2b
? Let $X_1, X_2, X_3$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $0.5, 1.5, 2.0$. Find $L(\theta)$.

**Answer:** \theta^{3}e^{-4\theta}

**Solution:**
**Step:** For an exponential sample $L(\theta) = \theta^{n}e^{-S\theta}$. We compute $n$ and $S$ from the data.
**Step:** There are $n = 3$ values and $S = 0.5 + 1.5 + 2.0 = 4$. So $L(\theta) = \theta^{3}e^{-4\theta}$.

---

## The normal likelihood
:: role=tutorial kp=likelihood-continuous

Now let $X_i \sim N(\theta, 1)$: the mean $\theta$ is unknown and the variance is known to be $1$. The density is

$$f(x;\theta) = \frac{1}{\sqrt{2\pi}}\,e^{-(x-\theta)^2/2}.$$

Multiplying $n$ of these gives $n$ copies of $\dfrac{1}{\sqrt{2\pi}}$, that is $(2\pi)^{-n/2}$, and the exponents add:

$$L(\theta) = (2\pi)^{-n/2}\exp\left(-\frac{1}{2}\sum_{i=1}^{n}(x_i-\theta)^2\right).$$

To see how $\theta$ enters, expand each square, $(x_i-\theta)^2 = x_i^2 - 2\theta x_i + \theta^2$, and add over $i$:

$$\sum (x_i-\theta)^2 = C - 2S\theta + n\theta^2, \qquad S = \sum x_i,\quad C = \sum x_i^2.$$

Therefore the exponent is a quadratic in $\theta$:

$$L(\theta) = (2\pi)^{-n/2}\,e^{\,g(\theta)}, \qquad g(\theta) = -\frac{C}{2} + S\theta - \frac{n}{2}\theta^{2}.$$

---

## Example: normal sample
:: role=example kp=likelihood-continuous id=likelihood-continuous-sec3

Let $X_1, \dots, X_5$ be i.i.d. $N(\theta, 1)$. For the observed sample, $\sum x_i = 3$ and $\sum x_i^2 = 9$. The likelihood is $L(\theta) = (2\pi)^{-5/2}e^{g(\theta)}$. Find $g(\theta)$.

**Step 1: recall the theory.** For $N(\theta,1)$ data the exponent of the likelihood is
$$g(\theta) = -\frac{C}{2} + S\theta - \frac{n}{2}\theta^{2}, \qquad S = \sum x_i,\quad C = \sum x_i^2.$$

**Step 2: name the pieces.** The sample size is $n = 5$. We are given $S = 3$ and $C = 9$.

**Step 3: substitute.** The constant term is $-\dfrac{9}{2} = -4.5$, the linear term is $3\theta$ and the quadratic term is $-\dfrac{5}{2}\theta^{2} = -2.5\theta^{2}$:
$$g(\theta) = -4.5 + 3\theta - 2.5\theta^{2}.$$

**Step 4: sanity check.** The coefficient of $\theta^2$ is negative, so $L(\theta)$ is a bell-shaped function of $\theta$ with a single peak, near $\bar{x} = S/n = 0.6$.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-3
? Let $X_1, \dots, X_4$ be i.i.d. $N(\theta, 1)$ with $\sum x_i = 2$ and $\sum x_i^2 = 6$. The likelihood is $L(\theta) = (2\pi)^{-2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -3+2\theta-2\theta^{2}

**Solution:**
**Step:** For $N(\theta,1)$ data $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^{2}$, with $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** Here $n = 4$, $S = 2$ and $C = 6$, so $g(\theta) = -3 + 2\theta - 2\theta^{2}$.

---

:: role=check kp=likelihood-continuous id=likelihood-continuous-lesson-check-3b
? Let $X_1, X_2, X_3$ be i.i.d. $N(\theta, 1)$ with observed sample $1, -1, 2$. The likelihood is $L(\theta) = (2\pi)^{-3/2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -3+2\theta-1.5\theta^{2}

**Solution:**
**Step:** The exponent is $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^{2}$, so we first compute $S$ and $C$ from the sample.
**Step:** $S = 1 + (-1) + 2 = 2$ and $C = 1^2 + (-1)^2 + 2^2 = 6$, with $n = 3$. Then $g(\theta) = -3 + 2\theta - 1.5\theta^{2}$.

---

# Lesson: recap
:: id=likelihood-continuous-recap minutes=4 title="Likelihood functions for continuous distributions: recap"

## Likelihood of a continuous sample
:: role=tutorial kp=likelihood-continuous

For continuous data the likelihood is the product of **densities**: $L(\theta) = \prod f(x_i;\theta)$. Collect equal constants as $c^{n}$, and equal exponents as $\left(\prod x_i\right)^{p}$.

- **Density $\theta x^{-\theta-1}$, $x \ge 1$:** $L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$.
- **Exponential:** $L(\theta) = \theta^{n}e^{-S\theta}$ with $S = \sum x_i$.
- **Normal $N(\theta,1)$:** $L(\theta) = (2\pi)^{-n/2}e^{g(\theta)}$ with $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$ and $C = \sum x_i^2$.

**Fresh example.** An exponential sample of size $n = 7$ with sum $S = 12$ has $L(\theta) = \theta^{7}e^{-12\theta}$.
