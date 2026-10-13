---
topic: variance-of-rv
title: Variance of Discrete Random Variables
order: 182
kps:
  - key: variance-of-rv
    title: Variance and standard deviation of a random variable
    prerequisites: [mean-and-variance-of-rv/expected-value]
---

# Lesson: full
:: id=variance-of-rv-lesson minutes=25 title="Variance of Discrete Random Variables"

## How spread out is the distribution?
:: role=tutorial kp=variance-of-rv

Two PMFs can have the same mean and still look very different. Both of these have mean $3$:

![Stem plot of a PMF with 0.25, 0.5, 0.25 at x = 2, 3, 4](https://posh-nightingale-269.convex.site/dojo/figures/39ede10bf72f566d.svg)

![Stem plot of a PMF with 0.25, 0.5, 0.25 at x = 1, 3, 5](https://posh-nightingale-269.convex.site/dojo/figures/d058edcbc391d894.svg)

The second one is more spread out, and the mean cannot tell them apart. We measure the spread with the **variance**: the average squared distance from the mean,

$$\operatorname{Var}[X] = E\big[(X - \mu)^2\big] = \sum_{x \in S} (x - \mu)^2 \cdot f(x), \qquad \mu = E[X].$$

For every value, find how far it sits from $\mu$, square that distance so that values on both sides count as positive, then weight by the probability. A distribution that is clumped near $\mu$ has a small variance, and a spread-out one has a large variance. Variance is written $\sigma^2$ as well.

---

## Example: variance from the definition
:: role=example kp=variance-of-rv id=variance-of-rv-sec1

The number $X$ of retries before a sensor connects has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.2 | 0.5 | 0.3 |

Find $\operatorname{Var}[X]$.

**Plan.** The definition needs $\mu$ first, because every term measures the distance from it. So: find the mean, then the squared distances, then the weighted sum.

**The mean.** $\mu = 1(0.2) + 2(0.5) + 3(0.3) = 0.2 + 1.0 + 0.9 = 2.1$.

**The squared distances.** $(1 - 2.1)^2 = 1.21$, $(2 - 2.1)^2 = 0.01$ and $(3 - 2.1)^2 = 0.81$.

**The weighted sum.**

$$\operatorname{Var}[X] = 1.21(0.2) + 0.01(0.5) + 0.81(0.3) = 0.242 + 0.005 + 0.243 = 0.49.$$

The value $2$ is nearly at the mean and is the likeliest, so it adds almost nothing. The variance is small, about $0.49$, which says $X$ stays close to $2.1$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-1
? $X$ has this PMF.

| $x$ | 0 | 1 | 2 |
|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.3 |

Find $\operatorname{Var}[X]$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the variance $\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $\mu = E[X] = \sum x f(x)$. The mean is $0(0.3) + 1(0.4) + 2(0.3) = 1$. The PMF is symmetric about $1$, so this is no surprise.
**Step:** The squared distances from $1$ are $1$, $0$ and $1$, so $\operatorname{Var}[X] = 1(0.3) + 0(0.4) + 1(0.3) = 0.6$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-1b
? $X$ takes the values $2$, $4$ and $6$ with probabilities $0.25$, $0.5$ and $0.25$. Find $\operatorname{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall the variance $\operatorname{Var}[X] = \sum_x (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $\mu = E[X] = \sum x f(x)$. The mean is $2(0.25) + 4(0.5) + 6(0.25) = 0.5 + 2 + 1.5 = 4$.
**Step:** The squared distances from $4$ are $4$, $0$ and $4$, so $\operatorname{Var}[X] = 4(0.25) + 0(0.5) + 4(0.25) = 2$.

---

## A shortcut for the variance
:: role=tutorial kp=variance-of-rv

The definition needs a squared distance for every value, and it is easy to slip on those subtractions. Expanding the square gives a formula that is quicker:

$$\operatorname{Var}[X] = E[X^2] - (E[X])^2.$$

Why it works: expand $(X - \mu)^2 = X^2 - 2\mu X + \mu^2$, then take the expected value of each piece. Since $\mu$ is a constant, $E[2\mu X] = 2\mu \cdot \mu$ and $E[\mu^2] = \mu^2$, which leaves $E[X^2] - 2\mu^2 + \mu^2 = E[X^2] - \mu^2$.

Here $E[X^2] = \sum x^2 f(x)$: square the *values*, keep the probabilities, and add. Notice that $E[X^2]$ and $(E[X])^2$ are different numbers. So the recipe is: find $E[X]$, find $E[X^2]$, subtract the square of the first from the second.

---

## Example: variance from $E[X]$ and $E[X^2]$
:: role=example kp=variance-of-rv id=variance-of-rv-sec2

For a certain random variable, $E[X] = 5$ and $E[X^2] = 31$. Find $\operatorname{Var}[X]$.

**Plan.** Both ingredients of the shortcut are given, so we only substitute.

**Substitute.** The mean is squared: $(E[X])^2 = 5^2 = 25$. Then

$$\operatorname{Var}[X] = E[X^2] - (E[X])^2 = 31 - 25 = 6.$$

**Check.** A variance can never be negative. If we had got $E[X^2] < (E[X])^2$ we would know something was wrong.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-2
? $E[X] = 2$ and $E[X^2] = 9$. Find $\operatorname{Var}[X]$.

**Answer:** 5

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. Use $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. The square of the mean is $2^2 = 4$.
**Step:** $\operatorname{Var}[X] = 9 - 4 = 5$, which is positive, as a variance must be.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-2b
? $E[X] = \tfrac12$ and $E[X^2] = \tfrac34$. Find $\operatorname{Var}[X]$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. Square the mean first: $\left(\tfrac12\right)^2 = \tfrac14$.
**Step:** $\operatorname{Var}[X] = \tfrac34 - \tfrac14 = \tfrac12$. It is positive, so the numbers are consistent.

---

## Example: variance from a PMF with the shortcut
:: role=example kp=variance-of-rv id=variance-of-rv-sec3

A selector is set to one of the values $2, 4, 6, 8, 10$, each equally likely. Find $\operatorname{Var}[X]$ for the value $X$ it shows.

**Plan.** We need $E[X]$ and $E[X^2]$ and then the shortcut. Both come from the PMF, so we find that first.

**The PMF.** Five equally likely values, so $f(x) = \tfrac15$ for each.

**The mean.**

$$E[X] = \frac{2 + 4 + 6 + 8 + 10}{5} = \frac{30}{5} = 6.$$

**The mean of the squares.** Square the values and keep the same probabilities:

$$E[X^2] = \frac{4 + 16 + 36 + 64 + 100}{5} = \frac{220}{5} = 44.$$

**The variance.**

$$\operatorname{Var}[X] = 44 - 6^2 = 44 - 36 = 8.$$

Use this route whenever the mean is not a round number, because squaring the values is easier than squaring each distance.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-3
? A selector shows one of the eight values $1, 2, \dots, 8$, each equally likely. Find $\operatorname{Var}[X]$.

**Answer:** 5.25

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The mean is $\dfrac{36}{8} = 4.5$. The squares are $1, 4, 9, 16, 25, 36, 49, 64$, which add to $204$, so $E[X^2] = \dfrac{204}{8} = 25.5$.
**Step:** $\operatorname{Var}[X] = 25.5 - 4.5^2 = 25.5 - 20.25 = 5.25$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-3b
? $X$ equals $0$, $10$ or $20$ with equal probability. Find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{200}{3}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. Each value has probability $\tfrac13$. The mean is $\dfrac{0 + 10 + 20}{3} = 10$, and $E[X^2] = \dfrac{0 + 100 + 400}{3} = \dfrac{500}{3}$.
**Step:** $\operatorname{Var}[X] = \dfrac{500}{3} - 10^2 = \dfrac{500}{3} - \dfrac{300}{3} = \dfrac{200}{3}$.

---

## Standard deviation
:: role=tutorial kp=variance-of-rv

The variance is in squared units: if $X$ is in days, $\operatorname{Var}[X]$ is in days$^2$. To get back to the units of $X$, take the square root. This is the **standard deviation**:

$$\operatorname{SD}[X] = \sigma = \sqrt{\operatorname{Var}[X]}.$$

It is the usual distance of a value of $X$ from the mean. In later lessons we use it to judge how surprising an observation is.

---

## Example: a standard deviation
:: role=example kp=variance-of-rv id=variance-of-rv-sec4

A selector shows one of the four values $1, 3, 5, 7$, each equally likely. Find $\operatorname{SD}[X]$.

**Plan.** The standard deviation is the square root of the variance, so we compute the variance with the shortcut and take the root at the end.

**The mean.** $E[X] = \dfrac{1 + 3 + 5 + 7}{4} = 4$.

**The mean of the squares.** $E[X^2] = \dfrac{1 + 9 + 25 + 49}{4} = \dfrac{84}{4} = 21$.

**The variance.** $\operatorname{Var}[X] = 21 - 4^2 = 5$.

**The root.**

$$\operatorname{SD}[X] = \sqrt{5} \approx 2.24.$$

Take the root only at the very end. Taking square roots of the earlier pieces would give a wrong answer.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-4
? $X$ equals $0$, $2$ or $4$ with probabilities $0.25$, $0.5$ and $0.25$. Find $\operatorname{SD}[X]$, as an exact value.

**Answer:** \sqrt{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The mean is $0 + 2(0.5) + 4(0.25) = 2$, and $E[X^2] = 0 + 4(0.5) + 16(0.25) = 2 + 4 = 6$.
**Step:** $\operatorname{Var}[X] = 6 - 2^2 = 2$, so $\operatorname{SD}[X] = \sqrt{2}$.

---

:: role=check kp=variance-of-rv id=variance-of-rv-lesson-check-4b
? Four boards were inspected: three had $0$ defects and one had $2$ defects. Let $X$ be the number of defects on a randomly chosen board. Find $\operatorname{SD}[X]$, as an exact value.

**Answer:** \frac{\sqrt{3}}{2}

**Solution:**
**Step:** Recall the shortcut formula $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X] = \sum x f(x)$ and $E[X^2] = \sum x^2 f(x)$. The probabilities are $\tfrac34$ for $0$ and $\tfrac14$ for $2$. So $E[X] = 2\cdot\tfrac14 = \tfrac12$ and $E[X^2] = 4\cdot\tfrac14 = 1$.
**Step:** $\operatorname{Var}[X] = 1 - \tfrac14 = \tfrac34$, so $\operatorname{SD}[X] = \sqrt{\tfrac34} = \dfrac{\sqrt3}{2}$.

---

# Lesson: recap
:: id=variance-of-rv-recap minutes=3 title="Variance of discrete random variables: recap"

## The rules
:: role=tutorial kp=variance-of-rv

$\operatorname{Var}[X] = \sum (x - \mu)^2 f(x) = E[X^2] - (E[X])^2$, with $E[X^2] = \sum x^2 f(x)$. The standard deviation is $\sqrt{\operatorname{Var}[X]}$, taken last.

---

## Example: the variance
:: role=example kp=variance-of-rv

$X = 0, 1, 2$ with probabilities $0.2, 0.5, 0.3$ has $E[X] = 1.1$ and $E[X^2] = 0 + 0.5 + 1.2 = 1.7$, so $\operatorname{Var}[X] = 1.7 - 1.1^2 = 1.7 - 1.21 = 0.49$ and $\operatorname{SD}[X] = 0.7$.
