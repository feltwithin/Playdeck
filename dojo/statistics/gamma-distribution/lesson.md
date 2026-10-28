---
topic: gamma-distribution
title: The gamma distribution
order: 301
kps:
  - key: gamma-distribution
    title: "The gamma distribution Γ(α, λ): the density, probabilities as integrals, E[X] = α/λ, Var[X] = α/λ², and modeling the wait for the αth event"
    prerequisites: [gamma-function/gamma-function, exponential-mean-variance/exponential-mean-variance, exponential-modeling/exponential-modeling]
---

# Lesson: full
:: id=gamma-distribution-lesson minutes=24 title="The gamma distribution"

## Waiting for the αth event
:: role=tutorial kp=gamma-distribution

The exponential distribution models the wait until the **first** event of a steady random stream. Often we want the wait until the **third** call, the **tenth** customer or the **fifth** failure. That wait follows the **gamma distribution**.

It has two parameters. The **shape** $\alpha$ says which event we wait for, and the **rate** $\lambda$ says how many events arrive per unit of time or space. We write $X \sim \Gamma(\alpha, \lambda)$. Its density is

$$f(x) = \frac{\lambda^{\alpha}}{\Gamma(\alpha)}\,x^{\alpha-1}e^{-\lambda x}, \qquad x > 0,$$

and $f(x) = 0$ otherwise. Here $\Gamma(\alpha)$ is the gamma function from the last lesson, and it only plays the role of a constant that makes the total area equal $1$.

For example, if a taxi rank gets $5$ calls per hour and we wait for the $8$th call, then $\alpha = 8$, $\lambda = 5$, and $X \sim \Gamma(8, 5)$ is measured in hours.

Setting $\alpha = 1$ gives $\Gamma(1)=1$ and $f(x) = \lambda e^{-\lambda x}$, the exponential density. So $\Gamma(1,\lambda) = \text{Exp}(\lambda)$: the gamma family contains the exponential. More generally, the wait for the $\alpha$th event is the sum of $\alpha$ independent exponential gaps, each with rate $\lambda$.

---

## Example: a probability as an integral
:: role=example kp=gamma-distribution id=gamma-distribution-sec1

Let $X \sim \Gamma(3, 2)$. Write $P(X < 5) = c\displaystyle\int_0^5 x^k e^{-mx}\,dx$ and find the constant $c$.

**Step 1: recall the density.** For $X \sim \Gamma(\alpha, \lambda)$ the density is $f(x) = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}$ for $x > 0$. Here $\alpha = 3$ and $\lambda = 2$.

**Step 2: substitute.** The power of $x$ is $\alpha - 1 = 2$ and the exponent is $-2x$, so $f(x) = \dfrac{2^3}{\Gamma(3)}\,x^2 e^{-2x}$.

**Step 3: evaluate the constant.** $\Gamma(3) = 2! = 2$ and $2^3 = 8$, so the constant is $\dfrac82 = 4$ and $f(x) = 4x^2e^{-2x}$.

**Step 4: write the probability.** A probability is the integral of the density over the event, and $X < 5$ means $0 < x < 5$:

$$P(X < 5) = \int_0^5 4x^2e^{-2x}\,dx = 4\int_0^5 x^2e^{-2x}\,dx.$$

So $c = 4$.

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-1a
? Let $X \sim \Gamma(4, 3)$. Write $P(X < 2) = c\displaystyle\int_0^2 x^k e^{-mx}\,dx$ and find $c$. Give an exact fraction.

**Answer:** \frac{27}{2}

**Solution:**
**Step:** The density of $\Gamma(\alpha, \lambda)$ has constant $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$. Here $\alpha = 4$, $\lambda = 3$.
**Step:** $\lambda^\alpha = 3^4 = 81$ and $\Gamma(4) = 3! = 6$, so $c = \dfrac{81}{6} = \dfrac{27}{2}$. (The integrand is $x^3e^{-3x}$.)

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-1b
? Let $X \sim \Gamma\left(5, \tfrac12\right)$. Write $P(X < 9) = c\displaystyle\int_0^9 x^k e^{-mx}\,dx$ and find $c$. Give an exact fraction.

**Answer:** \frac{1}{768}

**Solution:**
**Step:** The constant is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$, with $\alpha = 5$ and $\lambda = \tfrac12$.
**Step:** $\lambda^\alpha = \left(\tfrac12\right)^5 = \tfrac1{32}$ and $\Gamma(5) = 4! = 24$. So $c = \dfrac{1/32}{24} = \dfrac{1}{768}$.

---

## Mean and variance
:: role=tutorial kp=gamma-distribution

For $X \sim \Gamma(\alpha, \lambda)$,

$$E[X] = \frac{\alpha}{\lambda}, \qquad \operatorname{Var}[X] = \frac{\alpha}{\lambda^2}.$$

With $\alpha = 1$ these are the exponential formulas $\tfrac1\lambda$ and $\tfrac1{\lambda^2}$. The mean also has an easy reading: if events come $\lambda$ per hour, one event takes $\tfrac1\lambda$ hours on average, so $\alpha$ events take $\tfrac\alpha\lambda$ hours. The units of $E[X]$ are those of $X$, and the units of the variance are those squared.

---

## Example: mean and variance
:: role=example kp=gamma-distribution id=gamma-distribution-sec2

Let $X \sim \Gamma(6, 3)$. Find $E[X]$ and $\operatorname{Var}[X]$.

**Step 1: recall the formulas.** For $X \sim \Gamma(\alpha, \lambda)$: $E[X] = \dfrac\alpha\lambda$ and $\operatorname{Var}[X] = \dfrac{\alpha}{\lambda^2}$.

**Step 2: read the parameters.** $\alpha = 6$ is the shape and $\lambda = 3$ is the rate.

**Step 3: the mean.** $E[X] = \dfrac63 = 2$.

**Step 4: the variance.** The rate is squared in the denominator, so $\operatorname{Var}[X] = \dfrac{6}{3^2} = \dfrac69 = \dfrac23$.

**Step 5: check.** The wait for $6$ events at $3$ per unit is about $2$ units. For one event the mean would be $\tfrac13$, and six of them add up to $\tfrac63 = 2$. It agrees.

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-2a
? Given $X \sim \Gamma(7, 2)$, find $E[X]$. Give an exact fraction.

**Answer:** \frac{7}{2}

**Solution:**
**Step:** For a gamma variable $E[X] = \dfrac\alpha\lambda$. Here $\alpha = 7$ and $\lambda = 2$.
**Step:** So $E[X] = \dfrac72 = 3.5$. Check: one event takes $\tfrac12$ on average and seven take $7 \times \tfrac12 = 3.5$.

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-2b
? Given $X \sim \Gamma(10, 5)$, find $\operatorname{Var}[X]$. Give an exact fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The variance of $\Gamma(\alpha, \lambda)$ is $\dfrac{\alpha}{\lambda^2}$. Here $\alpha = 10$ and $\lambda = 5$.
**Step:** $\operatorname{Var}[X] = \dfrac{10}{5^2} = \dfrac{10}{25} = \dfrac25$. Take care to square only the rate, not the shape.

---

## Example: modeling a wait
:: role=example kp=gamma-distribution id=gamma-distribution-sec3

A help desk receives $12$ calls per hour on average. What is the probability that the $3$rd call arrives within $15$ minutes of opening? Assume calls arrive independently at a constant rate. Round to 3 decimal places. You may use $\displaystyle\int_0^{0.25}x^2e^{-12x}\,dx \approx 0.000\,668$.

**Step 1: recognise the model.** We wait for the $3$rd event of a steady random stream, so the wait is gamma with $\alpha = 3$. The rate must use the same time unit as the wait. Calls come $12$ per hour, so measure $X$ in hours and take $\lambda = 12$. Then $X \sim \Gamma(3, 12)$.

**Step 2: convert the time.** $15$ minutes is $0.25$ hours, so we want $P(X < 0.25)$.

**Step 3: write the density.** The constant is $\dfrac{12^3}{\Gamma(3)} = \dfrac{1728}{2} = 864$, and $f(x) = 864\,x^2e^{-12x}$.

**Step 4: integrate.** $P(X < 0.25) = 864\displaystyle\int_0^{0.25}x^2e^{-12x}\,dx$. Using the given value, $864 \times 0.000\,668 \approx 0.577$.

**Step 5: check.** The mean wait for $3$ calls is $\tfrac{3}{12} = 0.25$ hours, which is exactly the cutoff. A probability a bit above one half is reasonable, since the gamma density is skewed with its median below its mean.

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-3a
? A shop gets $6$ customers per hour on average. Find the probability that the $4$th customer arrives within the first hour. Assume independent arrivals at a constant rate. Round to 4 decimal places. You may use $\displaystyle\int_0^{1}x^3e^{-6x}\,dx \approx 0.003\,930$.

**Answer:** 0.8488
**Tolerance:** 0.002

**Solution:**
**Step:** The wait for the $4$th event is gamma with $\alpha = 4$. Arrivals are $6$ per hour and the time is in hours, so $\lambda = 6$ and $X \sim \Gamma(4, 6)$. We need $P(X < 1)$.
**Step:** The constant is $\dfrac{6^4}{\Gamma(4)} = \dfrac{1296}{6} = 216$, so $P(X<1) = 216\displaystyle\int_0^1 x^3e^{-6x}\,dx \approx 216\times0.003\,930 \approx 0.8489$. With the exact integral $0.0039296$ it is $0.8488$.

---

:: role=check kp=gamma-distribution id=gamma-distribution-lesson-check-3b
? On a certain fault line a quake occurs every $2$ months on average. Find the probability that the $2$nd quake occurs more than $3$ months after observation starts. Assume independent quakes at a constant rate. Round to 4 decimal places. You may use $\displaystyle\int_3^{\infty}x\,e^{-x/2}\,dx \approx 2.231\,302$.

**Answer:** 0.5578
**Tolerance:** 0.0005

**Solution:**
**Step:** A quake every $2$ months means a rate of $\lambda = \tfrac12$ per month. The wait for the $2$nd quake is $X \sim \Gamma\left(2, \tfrac12\right)$, in months. We need $P(X > 3)$, an integral to $\infty$.
**Step:** The constant is $\dfrac{(1/2)^2}{\Gamma(2)} = \dfrac{1/4}{1} = \dfrac14$ and the density is $\tfrac14\,x\,e^{-x/2}$. Then $P(X > 3) = \tfrac14\displaystyle\int_3^\infty x e^{-x/2}\,dx \approx \tfrac14\times 2.231\,302 \approx 0.5578$.

---

# Lesson: recap
:: id=gamma-distribution-recap minutes=4 title="Recap: the gamma distribution"

## Γ(α, λ) in four lines
:: role=tutorial kp=gamma-distribution

$X \sim \Gamma(\alpha, \lambda)$ is the wait for the $\alpha$th event of a stream with rate $\lambda$. Its density is

$$f(x) = \frac{\lambda^\alpha}{\Gamma(\alpha)}\,x^{\alpha-1}e^{-\lambda x}\quad (x>0),\qquad E[X] = \frac\alpha\lambda,\qquad \operatorname{Var}[X] = \frac\alpha{\lambda^2}.$$

For a probability, write the density, convert the time to the unit of the rate, and integrate over the event. $\Gamma(1,\lambda)$ is the exponential.

Fresh example: $X \sim \Gamma(2, 4)$ has density $16\,x e^{-4x}$, mean $\tfrac24 = \tfrac12$ and variance $\tfrac2{16} = \tfrac18$.
