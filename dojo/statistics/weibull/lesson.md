---
topic: weibull
title: The Weibull distribution
order: 310
kps:
  - key: weibull
    title: "The Weibull distribution W(β, δ): survival and cdf probabilities P(X > x) = e^{-(x/δ)^β}, intervals, and the mean δΓ(1 + 1/β)"
    prerequisites: [gamma-function/gamma-function, exponential-distribution/exponential-probabilities]
---

# Lesson: full
:: id=weibull-lesson minutes=18 title="The Weibull distribution"

## A lifetime model with a shape and a scale
:: role=tutorial kp=weibull

The exponential distribution says a part is just as likely to fail in the next hour whether it is new or old. Real parts often wear out (the failure risk rises with age) or have early failures (it falls with age). The **Weibull distribution** adds one number to the exponential so that it can bend either way.

A random variable $X > 0$ has a Weibull distribution with **shape** $\beta > 0$ and **scale** $\delta > 0$ when its density is

$$f(x) = \frac{\beta}{\delta}\left(\frac{x}{\delta}\right)^{\beta-1} e^{-(x/\delta)^{\beta}}, \qquad x > 0.$$

The scale $\delta$ is in the same unit as $x$ (hours, years), and the shape $\beta$ has no unit. Do not integrate this density by hand each time. The substitution $u = (t/\delta)^\beta$ turns $\frac{\beta}{\delta}(t/\delta)^{\beta-1}\,dt$ into $du$, so the integral from $x$ to $\infty$ becomes $\int e^{-u}\,du$, and the tail comes out in closed form:

$$P(X > x) = e^{-(x/\delta)^{\beta}}, \qquad P(X \le x) = 1 - e^{-(x/\delta)^{\beta}}.$$

To use it, compute $x/\delta$ first, raise it to the power $\beta$, then put a minus sign and exponentiate.

---

## Example: the probability of lasting longer
:: role=example kp=weibull id=weibull-sec1

The lifetime $X$ of a bearing, in hours, has a Weibull distribution with $\beta = 2$ and $\delta = 1000$. Find the probability that a bearing lasts more than $1500$ hours.

**Step 1: name the formula.** For a Weibull variable the survival probability is
$$P(X > x) = e^{-(x/\delta)^{\beta}},$$
where $\delta$ is the scale and $\beta$ the shape. "Lasts more than $1500$ hours" is $P(X > 1500)$, a survival probability, so the formula applies directly.

**Step 2: read the parameters.** $\beta = 2$, $\delta = 1000$, $x = 1500$.

**Step 3: form the ratio and power it.** $x/\delta = 1500/1000 = 1.5$, and $1.5^2 = 2.25$.

**Step 4: exponentiate.** $P(X > 1500) = e^{-2.25} \approx 0.1054$.

**Step 5: check.** The scale $\delta = 1000$ is the age at which the survival probability is $e^{-1} \approx 0.37$, whatever $\beta$ is. At $1500$ hours, further past $\delta$, a smaller probability, about $0.11$, is sensible.

---

:: role=check kp=weibull id=weibull-lesson-check-1a
? A sensor has a lifetime in hours with a Weibull distribution, $\beta = 0.5$ and $\delta = 100$. Find $P(X > 400)$. Round to 4 decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $P(X > x) = e^{-(x/\delta)^\beta}$. Here $x/\delta = 400/100 = 4$, and the power is $4^{0.5} = \sqrt4 = 2$.
**Step:** So $P(X > 400) = e^{-2} \approx 0.1353$. A shape below $1$ is easy to evaluate when the ratio is a perfect square.

---

:: role=check kp=weibull id=weibull-lesson-check-1b
? A valve has a lifetime in years with a Weibull distribution, $\beta = 3$ and $\delta = 2$. Find $P(X > 3)$. Round to 4 decimal places.

**Answer:** 0.0342
**Tolerance:** 0.0005

**Solution:**
**Step:** The formula is $P(X > x) = e^{-(x/\delta)^\beta}$. The ratio is $x/\delta = 3/2 = 1.5$, and cubing it gives $1.5^3 = 3.375$.
**Step:** So $P(X > 3) = e^{-3.375} \approx 0.0342$. The large shape makes the survival probability fall quickly once $x$ passes $\delta$.

---

## The cdf and probabilities between two values
:: role=tutorial kp=weibull

Everything else comes from the survival formula, in the same way as for the exponential distribution.

- **Less than:** $P(X \le x) = 1 - P(X > x) = 1 - e^{-(x/\delta)^\beta}$.
- **Between:** $P(a < X < b) = P(X > a) - P(X > b)$, the survival probability at the lower end minus the one at the upper end.

Because $X$ is continuous, it does not matter whether the endpoints are included.

---

## Example: the probability of failing in a window
:: role=example kp=weibull id=weibull-sec2

A cable's lifetime $X$ in months has a Weibull distribution with $\beta = 1.5$ and $\delta = 50$. Find the probability that it fails between month $20$ and month $60$.

**Step 1: name the rule.** For an interval we subtract survival probabilities:
$$P(a < X < b) = P(X > a) - P(X > b).$$
Surviving past $a$ includes both failing in $(a, b)$ and surviving past $b$, so removing the second leaves exactly the window.

**Step 2: the lower end.** $x = 20$ gives $20/50 = 0.4$, and $0.4^{1.5} = 0.4\sqrt{0.4} \approx 0.2530$. So $P(X > 20) = e^{-0.2530} \approx 0.7765$.

**Step 3: the upper end.** $x = 60$ gives $60/50 = 1.2$, and $1.2^{1.5} = 1.2\sqrt{1.2} \approx 1.3145$. So $P(X > 60) = e^{-1.3145} \approx 0.2686$.

**Step 4: subtract.** $0.7765 - 0.2686 = 0.5079$.

**Step 5: check.** The answer is positive and smaller than $P(X > 20)$, as it must be. Failing within the window is a bit more likely than not.

---

:: role=check kp=weibull id=weibull-lesson-check-2a
? A pump has a lifetime in years with a Weibull distribution, $\beta = 2$ and $\delta = 8$. Find $P(X \le 6)$. Round to 4 decimal places.

**Answer:** 0.4302
**Tolerance:** 0.0005

**Solution:**
**Step:** For "at most" use the cdf, $P(X \le x) = 1 - e^{-(x/\delta)^\beta}$. Here $x/\delta = 6/8 = 0.75$, and $0.75^2 = 0.5625$.
**Step:** $P(X \le 6) = 1 - e^{-0.5625} \approx 1 - 0.5698 = 0.4302$.

---

:: role=check kp=weibull id=weibull-lesson-check-2b
? A relay has a lifetime in years with a Weibull distribution, $\beta = 1$ and $\delta = 10$. Find $P(5 < X < 20)$. Round to 4 decimal places.

**Answer:** 0.4712
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $P(a < X < b) = P(X > a) - P(X > b)$. At $a = 5$ the power is $(0.5)^1 = 0.5$, so $P(X > 5) = e^{-0.5} \approx 0.6065$.
**Step:** At $b = 20$ the power is $2^1 = 2$, so $P(X > 20) = e^{-2} \approx 0.1353$. The difference is $0.6065 - 0.1353 = 0.4712$. Note that $\beta = 1$ gives the exponential distribution with rate $\tfrac1{10}$.

---

## The mean, and the link to the gamma function
:: role=tutorial kp=weibull

The mean is $E[X] = \int_0^\infty x f(x)\,dx$. The same substitution $u = (x/\delta)^\beta$, which gives $x = \delta u^{1/\beta}$, turns this into

$$E[X] = \delta\int_0^\infty u^{1/\beta}e^{-u}\,du = \delta\,\Gamma\!\left(1 + \frac1\beta\right),$$

because $\Gamma(z) = \int_0^\infty u^{z-1}e^{-u}\,du$ with $z - 1 = \tfrac1\beta$. So the mean is the scale $\delta$ times one value of the gamma function. For some shapes that value is a factorial, such as $\Gamma(3) = 2$, and for others you use a value you are given, such as $\Gamma(1.5) = \tfrac{\sqrt\pi}{2} \approx 0.8862$.

Special case: $\beta = 1$ gives $f(x) = \frac1\delta e^{-x/\delta}$, the **exponential distribution** with rate $\lambda = \frac1\delta$, and the formula gives the familiar mean $\delta\,\Gamma(2) = \delta$.

---

## Example: the mean lifetime
:: role=example kp=weibull id=weibull-sec3

A bearing has a lifetime in hours with a Weibull distribution, $\beta = 2$ and $\delta = 100$. Find its mean lifetime.

**Step 1: name the formula.** For a Weibull variable with shape $\beta$ and scale $\delta$,
$$E[X] = \delta\,\Gamma\!\left(1 + \frac1\beta\right).$$

**Step 2: find the argument of Γ.** $1 + \frac1\beta = 1 + \frac12 = \frac32$.

**Step 3: evaluate Γ.** From the gamma-function lesson, $\Gamma(\tfrac32) = \tfrac12\Gamma(\tfrac12) = \tfrac12\sqrt\pi \approx 0.8862$.

**Step 4: multiply.** $E[X] = 100\times0.8862 = 88.62$ hours.

**Step 5: check.** The mean is a little below the scale $\delta = 100$. That fits a shape $\beta = 2$, where the density is skewed to the right but wear-out failures cluster near $\delta$.

---

:: role=check kp=weibull id=weibull-lesson-check-3a
? A fuse has a lifetime in hours with a Weibull distribution, $\beta = 0.5$ and $\delta = 7$. Find $E[X]$.

**Answer:** 14

**Solution:**
**Step:** The mean is $E[X] = \delta\,\Gamma(1 + 1/\beta)$. With $\beta = 0.5$, $1 + 1/\beta = 1 + 2 = 3$, so $E[X] = 7\,\Gamma(3)$.
**Step:** $\Gamma(3) = 2! = 2$, so $E[X] = 7\times2 = 14$ hours.

---

:: role=check kp=weibull id=weibull-lesson-check-3b
? A seal has a lifetime in years with a Weibull distribution, $\beta = 1.25$ and $\delta = 40$. Given $\Gamma(1.8) \approx 0.9314$, find $E[X]$. Round to 2 decimal places.

**Answer:** 37.26
**Tolerance:** 0.02

**Solution:**
**Step:** Use $E[X] = \delta\,\Gamma(1 + 1/\beta)$. Since $1/\beta = 1/1.25 = 0.8$, the argument is $1.8$, which is the value we were given.
**Step:** $E[X] = 40\times0.9314 = 37.26$ years. The mean is a bit below $\delta = 40$, as for most shapes above $1$.

---

# Lesson: recap
:: id=weibull-recap minutes=3 title="Recap: the Weibull distribution"

## Shape, scale and three formulas
:: role=tutorial kp=weibull

For $X \sim$ Weibull with shape $\beta$ and scale $\delta$:

$$P(X > x) = e^{-(x/\delta)^\beta},\qquad P(X \le x) = 1 - e^{-(x/\delta)^\beta},\qquad P(a < X < b) = P(X > a) - P(X > b),$$

$$E[X] = \delta\,\Gamma\!\left(1 + \tfrac1\beta\right).$$

With $\beta = 1$ it is the exponential distribution with rate $1/\delta$.

Fresh example: $\beta = 2$, $\delta = 10$: $P(X > 20) = e^{-4} \approx 0.0183$, and $E[X] = 10\,\Gamma(1.5) \approx 8.862$.
