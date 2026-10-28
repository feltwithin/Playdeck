---
topic: exponential-mean-variance
title: Mean and variance of the exponential distribution
order: 292
kps:
  - key: exponential-mean-variance
    title: "Mean, variance and standard deviation of X ~ Exp(λ): E[X] = 1/λ, Var[X] = 1/λ², SD[X] = 1/λ, and where the formulas come from"
    prerequisites: [exponential-distribution/exponential-probabilities, continuous-variance/continuous-variance, integration-by-parts-twice/integration-by-parts-twice]
---

# Lesson: full
:: id=exponential-mean-variance-lesson minutes=22 title="Mean and variance of the exponential distribution"

## Two formulas from one parameter
:: role=tutorial kp=exponential-mean-variance

An exponential random variable $X \sim \text{Exp}(\lambda)$ has density $\lambda e^{-\lambda x}$ for $x \ge 0$. Its single parameter $\lambda$ fixes everything, including the average wait and the spread of the waits:

$$E[X] = \frac{1}{\lambda}, \qquad \operatorname{Var}[X] = \frac{1}{\lambda^2}, \qquad \operatorname{SD}[X] = \sqrt{\operatorname{Var}[X]} = \frac{1}{\lambda}.$$

This fits what you already know. If events arrive at a rate of $\lambda$ per unit of time, the average wait between two events is $\tfrac1\lambda$ units: a rate of $4$ per hour means a quarter of an hour. A striking feature is that the mean and the standard deviation are **equal**, so an exponential wait is always "as spread out as it is long".

First we use the formulas as tools, then at the end we derive them from the definitions with integration by parts.

---

## Example: the mean
:: role=example kp=exponential-mean-variance id=exponential-mean-variance-sec1

Given $X \sim \text{Exp}\left(\dfrac16\right)$, find $E[X]$.

**Step 1: recall the formula.** If $X \sim \text{Exp}(\lambda)$, then $E[X] = \dfrac{1}{\lambda}$, where $\lambda$ is the rate parameter.

**Step 2: read off $\lambda$.** The distribution is $\text{Exp}\left(\dfrac16\right)$, so $\lambda = \dfrac16$.

**Step 3: substitute.** Dividing by a fraction means multiplying by its reciprocal:

$$E[X] = \frac{1}{1/6} = 6.$$

**Step 4: check.** A small rate means events are rare, so the average wait is long. $\lambda = \tfrac16$ is small, and a mean of $6$ is long.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-1a
? Given $X \sim \text{Exp}(0.8)$, find $E[X]$.

**Answer:** 1.25

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the mean is $E[X] = \dfrac1\lambda$. Here $\lambda = 0.8$.
**Step:** So $E[X] = \dfrac{1}{0.8} = 1.25$.
**Step:** Check: $\lambda$ is a bit under $1$, so the mean must be a bit over $1$. $1.25$ fits.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-1b
? Given $X \sim \text{Exp}\left(\dfrac23\right)$, find $E[X]$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The mean of an exponential variable is $E[X] = \dfrac1\lambda$, the reciprocal of the rate. Here $\lambda = \tfrac23$.
**Step:** The reciprocal of $\tfrac23$ is $\tfrac32$, so $E[X] = \dfrac32$.
**Step:** Check: $\lambda < 1$, so the mean is above $1$, and $\tfrac32 = 1.5$ is.

---

## Example: the mean in context
:: role=example kp=exponential-mean-variance id=exponential-mean-variance-sec2

The time $X$, in hours, between two orders at a pizza counter is modeled by $X \sim \text{Exp}(5)$. A customer has just ordered. What is the average time until the next order, in minutes?

**Step 1: recall the formula.** For $X \sim \text{Exp}(\lambda)$, $E[X] = \dfrac1\lambda$, in the same unit as $X$.

**Step 2: read off $\lambda$.** $X$ is measured in hours and $X \sim \text{Exp}(5)$, so $\lambda = 5$ orders per hour.

**Step 3: find the mean in hours.**

$$E[X] = \frac15 \text{ hour}.$$

**Step 4: convert to the unit asked.** One hour is $60$ minutes, so $\tfrac15$ hour is $\tfrac{60}{5} = 12$ minutes.

**Step 5: check.** Five orders per hour means one every $12$ minutes on average, which matches.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-2a
? The time $X$, in minutes, between two buses at a stop is modeled by $X \sim \text{Exp}(0.25)$. What is the average time between buses, in seconds?

**Answer:** 240

**Solution:**
**Step:** The mean of $\text{Exp}(\lambda)$ is $\dfrac1\lambda$, in the unit of $X$. Here $X$ is in minutes and $\lambda = 0.25$ per minute.
**Step:** $E[X] = \dfrac1{0.25} = 4$ minutes. The question asks for seconds, so multiply by $60$.
**Step:** $4 \cdot 60 = 240$ seconds. Check: a rate of one quarter of a bus per minute is one bus every $4$ minutes, which is $240$ seconds.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-2b
? The time $X$, in hours, between two calls at a help desk is modeled by $X \sim \text{Exp}(12)$. What is the average time between calls, in minutes?

**Answer:** 5

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the mean is $E[X] = \dfrac1\lambda$, in the unit of $X$. Here $\lambda = 12$ per hour.
**Step:** $E[X] = \tfrac1{12}$ hour. Converting, $\tfrac1{12} \cdot 60 = 5$ minutes.
**Step:** Check: $12$ calls an hour is one call every $5$ minutes.

---

## Variance and standard deviation
:: role=tutorial kp=exponential-mean-variance

The variance measures how far the waits typically stray from the mean, squared. For the exponential distribution it is

$$\operatorname{Var}[X] = \frac{1}{\lambda^2},$$

and the standard deviation is the square root, which undoes the square:

$$\operatorname{SD}[X] = \sqrt{\frac{1}{\lambda^2}} = \frac{1}{\lambda}.$$

Notice the difference in the exponent. The **variance** has $\lambda^2$ in the denominator, and the **standard deviation** and the **mean** have $\lambda$. The units follow: if $X$ is in minutes, $E[X]$ and $\operatorname{SD}[X]$ are in minutes and $\operatorname{Var}[X]$ is in minutes squared.

---

## Example: the variance and the standard deviation
:: role=example kp=exponential-mean-variance id=exponential-mean-variance-sec3

Given $X \sim \text{Exp}(0.125)$, find $\operatorname{Var}[X]$ and $\operatorname{SD}[X]$.

**Step 1: recall the formulas.** For $X \sim \text{Exp}(\lambda)$,

$$\operatorname{Var}[X] = \frac{1}{\lambda^2}, \qquad \operatorname{SD}[X] = \frac1\lambda.$$

**Step 2: read off $\lambda$.** Here $\lambda = 0.125 = \tfrac18$, so $\tfrac1\lambda = 8$.

**Step 3: the standard deviation.** $\operatorname{SD}[X] = \dfrac1\lambda = 8$.

**Step 4: the variance.** Square it: $\operatorname{Var}[X] = \dfrac{1}{\lambda^2} = 8^2 = 64$.

**Step 5: check.** The variance must be the square of the standard deviation, and $64 = 8^2$.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-3a
? Given $X \sim \text{Exp}(0.02)$, find $\operatorname{SD}[X]$.

**Answer:** 50

**Solution:**
**Step:** For $X \sim \text{Exp}(\lambda)$ the standard deviation is $\operatorname{SD}[X] = \sqrt{\operatorname{Var}[X]} = \dfrac1\lambda$. Here $\lambda = 0.02$.
**Step:** $\operatorname{SD}[X] = \dfrac1{0.02} = 50$.
**Step:** Check: the mean is also $50$, because the mean and the standard deviation of an exponential distribution are equal.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-3b
? Given $X \sim \text{Exp}\left(\dfrac35\right)$, find $\operatorname{Var}[X]$.

**Answer:** \frac{25}{9}

**Solution:**
**Step:** The variance of an exponential variable is $\operatorname{Var}[X] = \dfrac{1}{\lambda^2}$. Here $\lambda = \tfrac35$.
**Step:** $\lambda^2 = \tfrac{9}{25}$, so $\operatorname{Var}[X] = \dfrac{1}{9/25} = \dfrac{25}{9}$.
**Step:** Check: the standard deviation is $\tfrac53$, and $\left(\tfrac53\right)^2 = \tfrac{25}{9}$.

---

## Where the mean comes from
:: role=tutorial kp=exponential-mean-variance

By definition, $E[X] = \int_{-\infty}^{\infty} x f(x)\,dx$. The density is $0$ for $x < 0$, so for $X \sim \text{Exp}(\lambda)$ the integral starts at $0$:

$$E[X] = \int_0^{\infty} \lambda x e^{-\lambda x}\,dx.$$

The integrand is a product of $x$ and an exponential, so we use **integration by parts**, $\int u\,v'\,dx = uv - \int u'v\,dx$. Choose

$$u = x, \quad v' = \lambda e^{-\lambda x}, \qquad\text{so}\qquad u' = 1, \quad v = -e^{-\lambda x}.$$

Then

$$E[X] = \Big[-x e^{-\lambda x}\Big]_0^{\infty} + \int_0^{\infty} e^{-\lambda x}\,dx.$$

The boundary term is $0$ at both ends: at $0$ because of the factor $x$, and at $\infty$ because the exponential shrinks faster than $x$ grows. What remains is $\int_0^\infty e^{-\lambda x}\,dx = \dfrac1\lambda$. So $E[X] = \dfrac1\lambda$.

---

## Example: deriving the mean for a given rate
:: role=example kp=exponential-mean-variance id=exponential-mean-variance-sec4

For $X \sim \text{Exp}(5)$, evaluate $E[X] = \displaystyle\int_0^\infty 5x e^{-5x}\,dx$ by integration by parts.

**Step 1: recall integration by parts.** $\int u\,v'\,dx = uv - \int u'v\,dx$. We choose $u$ to be the factor that gets simpler when differentiated.

**Step 2: choose $u$ and $v'$.** Let $u = x$ and $v' = 5e^{-5x}$. Then $u' = 1$ and $v = -e^{-5x}$, since differentiating $-e^{-5x}$ gives $5e^{-5x}$.

**Step 3: apply the formula.**

$$\int_0^\infty 5x e^{-5x}\,dx = \Big[-x e^{-5x}\Big]_0^\infty + \int_0^\infty e^{-5x}\,dx.$$

**Step 4: the boundary term.** At $x = 0$ it is $0$. As $x \to \infty$, $x e^{-5x} \to 0$ because the exponential decays faster than $x$ grows. So the boundary term is $0 - 0 = 0$.

**Step 5: the remaining integral.**

$$\int_0^\infty e^{-5x}\,dx = \Big[-\tfrac15 e^{-5x}\Big]_0^\infty = 0 + \tfrac15 = \tfrac15.$$

**Step 6: conclude.** $E[X] = \tfrac15$, which is $\tfrac1\lambda$ for $\lambda = 5$.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-4a
? Evaluate $\displaystyle\int_0^\infty 10x e^{-10x}\,dx$.

**Answer:** 0.1

**Solution:**
**Step:** This is $E[X]$ for $X \sim \text{Exp}(10)$. By parts with $u = x$, $v' = 10e^{-10x}$, $v = -e^{-10x}$, the integral equals $\Big[-xe^{-10x}\Big]_0^\infty + \int_0^\infty e^{-10x}\,dx$.
**Step:** The boundary term is $0$ at both ends, and $\int_0^\infty e^{-10x}\,dx = \tfrac1{10}$.
**Step:** So the integral is $\tfrac1{10} = 0.1$. Check: it matches $\tfrac1\lambda$ for $\lambda = 10$.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-4b
? Evaluate $\displaystyle\int_0^\infty 1.25\,x e^{-1.25x}\,dx$.

**Answer:** 0.8

**Solution:**
**Step:** This is $E[X]$ for $X \sim \text{Exp}(1.25)$. Integration by parts with $u = x$ and $v' = 1.25e^{-1.25x}$ turns it into a boundary term plus $\int_0^\infty e^{-1.25x}\,dx$.
**Step:** The boundary term $\Big[-xe^{-1.25x}\Big]_0^\infty$ is $0$, and $\int_0^\infty e^{-1.25x}\,dx = \tfrac1{1.25}$.
**Step:** So the value is $\tfrac1{1.25} = 0.8$. Check: it equals $\tfrac1\lambda$.

---

## Where the variance comes from
:: role=tutorial kp=exponential-mean-variance

We use the shortcut $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. We know $E[X] = \tfrac1\lambda$, so we need $E[X^2] = \displaystyle\int_0^\infty \lambda x^2 e^{-\lambda x}\,dx$.

Integrate by parts again, with $u = x^2$ and $v' = \lambda e^{-\lambda x}$, so $u' = 2x$ and $v = -e^{-\lambda x}$:

$$E[X^2] = \Big[-x^2 e^{-\lambda x}\Big]_0^{\infty} + 2\int_0^{\infty} x e^{-\lambda x}\,dx.$$

The boundary term is $0$. In the remaining integral, pull out $\tfrac2\lambda$ so that it looks like the mean integral:

$$2\int_0^\infty x e^{-\lambda x}\,dx = \frac{2}{\lambda}\int_0^\infty \lambda x e^{-\lambda x}\,dx = \frac2\lambda\, E[X] = \frac{2}{\lambda^2}.$$

So $E[X^2] = \dfrac{2}{\lambda^2}$, and

$$\operatorname{Var}[X] = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}.$$

---

## Example: deriving the second moment and the variance
:: role=example kp=exponential-mean-variance id=exponential-mean-variance-sec5

For $X \sim \text{Exp}(2)$, find $E[X^2]$ by integration by parts, then $\operatorname{Var}[X]$.

**Step 1: recall the plan.** $\operatorname{Var}[X] = E[X^2] - (E[X])^2$, with $E[X^2] = \displaystyle\int_0^\infty 2x^2 e^{-2x}\,dx$.

**Step 2: integrate by parts.** Let $u = x^2$ and $v' = 2e^{-2x}$, so $u' = 2x$ and $v = -e^{-2x}$:

$$\int_0^\infty 2x^2 e^{-2x}\,dx = \Big[-x^2 e^{-2x}\Big]_0^\infty + \int_0^\infty 2x e^{-2x}\,dx.$$

**Step 3: the boundary term.** At $0$ it is $0$, and as $x \to \infty$ the exponential beats $x^2$, so it is $0$ there too.

**Step 4: recognise the mean.** The remaining integral, $\int_0^\infty 2x e^{-2x}\,dx$, is exactly $E[X]$ for $\lambda = 2$, which is $\tfrac12$. So $E[X^2] = \tfrac12$.

**Step 5: the variance.** $\operatorname{Var}[X] = \tfrac12 - \left(\tfrac12\right)^2 = \tfrac12 - \tfrac14 = \tfrac14$.

**Step 6: check.** The formula $\tfrac1{\lambda^2}$ with $\lambda = 2$ gives $\tfrac14$, which agrees.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-5a
? Evaluate $\displaystyle\int_0^\infty 4x^2 e^{-4x}\,dx$.

**Answer:** 0.125

**Solution:**
**Step:** This is $E[X^2]$ for $X \sim \text{Exp}(4)$. By parts with $u = x^2$ and $v' = 4e^{-4x}$, it equals $\Big[-x^2e^{-4x}\Big]_0^\infty + \int_0^\infty 2x e^{-4x}\,dx$, and the boundary term is $0$.
**Step:** Write $2\int_0^\infty xe^{-4x}\,dx = \dfrac24\int_0^\infty 4xe^{-4x}\,dx = \dfrac12 E[X]$, and $E[X] = \tfrac14$.
**Step:** So the integral is $\tfrac12 \cdot \tfrac14 = \tfrac18 = 0.125$. Check: it agrees with $\dfrac{2}{\lambda^2} = \dfrac2{16}$.

---

:: role=check kp=exponential-mean-variance id=exponential-mean-variance-lesson-check-5b
? Given $X \sim \text{Exp}(0.5)$ with $E[X^2] = 8$, find $\operatorname{Var}[X]$.

**Answer:** 4

**Solution:**
**Step:** The shortcut is $\operatorname{Var}[X] = E[X^2] - (E[X])^2$. We are given $E[X^2] = 8$, so we need $E[X]$.
**Step:** For $\text{Exp}(\lambda)$, $E[X] = \tfrac1\lambda = \tfrac1{0.5} = 2$, so $(E[X])^2 = 4$.
**Step:** $\operatorname{Var}[X] = 8 - 4 = 4$. Check: the formula $\tfrac1{\lambda^2} = \tfrac1{0.25} = 4$ agrees.

# Lesson: recap
:: id=exponential-mean-variance-recap minutes=3 title="Recap: mean and variance of the exponential distribution"

## Mean, variance and standard deviation of $\text{Exp}(\lambda)$
:: role=tutorial kp=exponential-mean-variance

For $X \sim \text{Exp}(\lambda)$:

$$E[X] = \frac1\lambda, \qquad \operatorname{Var}[X] = \frac1{\lambda^2}, \qquad \operatorname{SD}[X] = \frac1\lambda.$$

The mean and the standard deviation are equal and carry the unit of $X$. Convert units after taking the reciprocal. The formulas come from $\int_0^\infty \lambda x e^{-\lambda x}\,dx = \tfrac1\lambda$ and, by parts twice, $E[X^2] = \tfrac2{\lambda^2}$, so $\operatorname{Var}[X] = \tfrac2{\lambda^2} - \tfrac1{\lambda^2}$.

Fresh example: $X \sim \text{Exp}(4)$ has $E[X] = \tfrac14$, $\operatorname{Var}[X] = \tfrac1{16}$ and $\operatorname{SD}[X] = \tfrac14$.
