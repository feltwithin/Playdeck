---
topic: lognormal
title: The lognormal distribution
order: 311
kps:
  - key: lognormal
    title: "The lognormal distribution: X = e^W with W ~ N(θ, ω²), so P(X ≤ x) = Φ((ln x − θ)/ω), the median is e^θ, E[X] = e^(θ + ω²/2) and Var[X] = e^(2θ + ω²)(e^(ω²) − 1)"
    prerequisites: [normal-distribution/standardizing]
---

# Lesson: full
:: id=lognormal-lesson minutes=18 title="The lognormal distribution"

## A positive quantity whose logarithm is normal
:: role=tutorial kp=lognormal

Many engineering quantities are positive and skewed to the right: a repair time, the size of a crack, the time a material takes to fatigue. They are often the result of many small multiplicative effects, each making the quantity a bit larger or a bit smaller by some percentage. Multiplying many factors is the same as adding their logarithms, and sums of many small effects are close to normal. So the **logarithm** of the quantity is normal.

A random variable $X > 0$ is **lognormal** with parameters $\theta$ and $\omega$ when

$$W = \ln X \sim N(\theta, \omega^2), \qquad\text{that is,}\qquad X = e^{W}.$$

Take care with the two parameters. $\theta$ is the **mean** and $\omega$ the **standard deviation** of $\ln X$, not of $X$. They are in the units of the logarithm, so they have no unit of hours or millimetres. When a problem gives the variance of $\ln X$, take the square root first to get $\omega$.

Because $e^w$ is always positive, $X$ is always positive, so a lognormal model never predicts a negative time or length.

---

## Example: the probability of being at most a value
:: role=example kp=lognormal id=lognormal-sec1

The time $X$, in hours, to repair a pump is lognormal with $\theta = 1$ and $\omega = 0.5$. Find the probability that a repair takes at most $12.18$ hours.

**Step 1: turn the question into one about the normal variable.** The log is an increasing function, so $X \le x$ happens exactly when $\ln X \le \ln x$. That gives
$$P(X \le x) = P(\ln X \le \ln x) = P(W \le \ln x), \qquad W \sim N(\theta, \omega^2).$$

**Step 2: standardize $W$.** Subtracting the mean $\theta$ and dividing by the standard deviation $\omega$ gives a standard normal $Z$:
$$P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right).$$
This is the formula for every lognormal probability. Notice that $\ln x$ replaces $x$.

**Step 3: take the log of the value.** $x = 12.18$ gives $\ln 12.18 \approx 2.5$.

**Step 4: find $z$.** $z = \dfrac{2.5 - 1}{0.5} = 3$.

**Step 5: read the table.** $P(X \le 12.18) = \Phi(3) \approx 0.9987$.

**Step 6: check.** The median repair time is $e^{\theta} = e^{1} \approx 2.72$ hours, so $12.18$ hours is well into the right tail, and a probability close to $1$ makes sense.

---

:: role=check kp=lognormal id=lognormal-lesson-check-1a
? The length $X$ of a crack in millimetres is lognormal with $\theta = 2$ and $\omega = 0.5$. Find $P(X \le 12.18)$. Use $\ln 12.18 \approx 2.5$, and round to 4 decimal places.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** For a lognormal variable $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, where $\theta$ and $\omega$ are the mean and standard deviation of $\ln X$.
**Step:** Here $\ln x \approx 2.5$, so $z = \dfrac{2.5 - 2}{0.5} = 1$.
**Step:** $P(X \le 12.18) = \Phi(1) \approx 0.8413$.

---

:: role=check kp=lognormal id=lognormal-lesson-check-1b
? The time $X$ in minutes to load a page is lognormal with $\theta = 1$ and $\omega = 2$. Find $P(X > 54.6)$. Use $\ln 54.6 \approx 4$, and round to 4 decimal places.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** "More than" is the upper tail, so first find the lower tail with $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$. Here $z = \dfrac{4 - 1}{2} = 1.5$, and $\Phi(1.5) \approx 0.9332$.
**Step:** $P(X > 54.6) = 1 - \Phi(1.5) \approx 1 - 0.9332 = 0.0668$.

---

## Probabilities between two values, the median and percentiles
:: role=tutorial kp=lognormal

Between two values, subtract two cdf values as for any continuous variable:

$$P(a < X < b) = \Phi\!\left(\frac{\ln b - \theta}{\omega}\right) - \Phi\!\left(\frac{\ln a - \theta}{\omega}\right).$$

The median of $X$ is the value that $\ln X$ exceeds half the time. The median of $\ln X$ is its mean $\theta$, so the median of $X$ is $e^{\theta}$.

To find a **percentile** $x_p$, run the formula backwards. Find the $z$ with $\Phi(z) = p$, undo the standardizing to get $\ln x_p = \theta + z\omega$, then undo the log:

$$x_p = e^{\theta + z\omega}.$$

---

## Example: a probability between two values
:: role=example kp=lognormal id=lognormal-sec2

The fatigue life $X$ of a part, in thousands of cycles, is lognormal with $\theta = 3$ and $\omega = 0.5$. Find $P(12.18 < X < 54.6)$.

**Step 1: write the interval as a difference.** We use
$$P(a < X < b) = P(X \le b) - P(X \le a),$$
and find each cdf value by the lognormal formula.

**Step 2: the upper end.** $\ln 54.6 \approx 4$, so $z_b = \dfrac{4 - 3}{0.5} = 2$ and $\Phi(2) \approx 0.9772$.

**Step 3: the lower end.** $\ln 12.18 \approx 2.5$, so $z_a = \dfrac{2.5 - 3}{0.5} = -1$ and $\Phi(-1) = 1 - \Phi(1) \approx 0.1587$.

**Step 4: subtract.** $0.9772 - 0.1587 = 0.8185$.

**Step 5: check.** The median is $e^3 \approx 20.1$, which lies inside the interval from $12.18$ to $54.6$, and the interval is wide, so a probability near $0.8$ is reasonable.

---

:: role=check kp=lognormal id=lognormal-lesson-check-2a
? A fibre breaks at a stress $X$ that is lognormal with $\theta = 2$ and $\omega = 1$. Find $P(7.389 < X < 54.6)$. Use $\ln 7.389 \approx 2$ and $\ln 54.6 \approx 4$, and round to 4 decimal places.

**Answer:** 0.4772
**Tolerance:** 0.001

**Solution:**
**Step:** Use $P(a < X < b) = \Phi\!\left(\frac{\ln b - \theta}{\omega}\right) - \Phi\!\left(\frac{\ln a - \theta}{\omega}\right)$. At the lower end $z = \dfrac{2 - 2}{1} = 0$ and $\Phi(0) = 0.5$.
**Step:** At the upper end $z = \dfrac{4 - 2}{1} = 2$ and $\Phi(2) \approx 0.9772$, so the probability is $0.9772 - 0.5 = 0.4772$.

---

:: role=check kp=lognormal id=lognormal-lesson-check-2b
? A delay $X$ in seconds is lognormal with $\theta = 3$ and $\omega = 0.4$. Find the 84.13th percentile of $X$, that is, the value $c$ with $P(X \le c) = 0.8413$. Use $\Phi(1) = 0.8413$ and round to 1 decimal place.

**Answer:** 30
**Tolerance:** 0.1

**Solution:**
**Step:** A percentile reverses the formula: $\Phi(z) = 0.8413$ gives $z = 1$, then $\ln c = \theta + z\omega = 3 + 1\times0.4 = 3.4$.
**Step:** Undo the log: $c = e^{3.4} \approx 29.96$, which is $30.0$ to one decimal place.

---

## The mean and the variance
:: role=tutorial kp=lognormal

The mean and the variance of $X$ are not $\theta$ and $\omega^2$. Those describe $\ln X$. Averaging $e^{W}$ over a normal $W$ gives

$$E[X] = e^{\theta + \omega^2/2}, \qquad \operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right).$$

The mean is larger than the median $e^{\theta}$ by the factor $e^{\omega^2/2}$, which is above $1$ for every $\omega > 0$. This is the right skew: a few very large values pull the mean above the median. The bigger $\omega$ is, the stronger the skew.

---

## Example: the mean and the variance
:: role=example kp=lognormal id=lognormal-sec3

The time $X$ in hours to restore a network link is lognormal with $\theta = 0.5$ and $\omega = 1$. Find the mean and the variance of $X$.

**Step 1: name the formulas.**
$$E[X] = e^{\theta + \omega^2/2}, \qquad \operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right).$$

**Step 2: the mean.** $\theta + \omega^2/2 = 0.5 + 0.5 = 1$, so $E[X] = e^{1} \approx 2.718$ hours.

**Step 3: the variance.** $2\theta + \omega^2 = 1 + 1 = 2$ and $e^{\omega^2} - 1 = e - 1 \approx 1.718$. So $\operatorname{Var}[X] = e^{2}\times1.718 \approx 7.389\times1.718 \approx 12.70$.

**Step 4: check.** The median is $e^{0.5} \approx 1.65$ hours, below the mean $2.718$, as the skew predicts. A variance larger than the squared mean is typical when $\omega = 1$.

---

:: role=check kp=lognormal id=lognormal-lesson-check-3a
? A response time $X$ in milliseconds is lognormal with $\theta = 1$ and $\omega = 2$. Find $E[X]$. Round to 2 decimal places.

**Answer:** 20.09
**Tolerance:** 0.01

**Solution:**
**Step:** The mean is $E[X] = e^{\theta + \omega^2/2}$. Here $\omega^2/2 = 4/2 = 2$, so the exponent is $1 + 2 = 3$.
**Step:** $E[X] = e^{3} \approx 20.09$ milliseconds. The median $e^1 \approx 2.72$ is far below this because $\omega$ is large.

---

:: role=check kp=lognormal id=lognormal-lesson-check-3b
? The strength $X$ of a ceramic in MPa is lognormal with $\theta = 0$ and $\omega = 1$. Find $\operatorname{Var}[X]$. Round to 3 decimal places.

**Answer:** 4.671
**Tolerance:** 0.005

**Solution:**
**Step:** The variance is $\operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right)$. With $\theta = 0$ and $\omega = 1$, the first factor is $e^{0 + 1} = e$.
**Step:** The second factor is $e - 1$, so $\operatorname{Var}[X] = e(e - 1) \approx 2.718\times1.718 \approx 4.671$.

---

# Lesson: recap
:: id=lognormal-recap minutes=3 title="Recap: the lognormal distribution"

## Log first, then standardize
:: role=tutorial kp=lognormal

$X$ is lognormal$(\theta, \omega)$ when $\ln X \sim N(\theta, \omega^2)$; $\omega$ is a standard deviation.

$$P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right), \qquad \text{median} = e^{\theta}, \qquad x_p = e^{\theta + z_p\omega},$$

$$E[X] = e^{\theta + \omega^2/2}, \qquad \operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right).$$

Fresh example: $\theta = 2$, $\omega = 1$. Then $P(X \le e^3) = \Phi(1) \approx 0.8413$, the median is $e^2 \approx 7.39$, and the mean is $e^{2.5} \approx 12.18$.
