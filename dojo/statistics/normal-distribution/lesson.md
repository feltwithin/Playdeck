---
topic: normal-distribution
title: The normal distribution
order: 273
kps:
  - key: standardizing
    title: "Probabilities for X ~ N(μ, σ²) by standardizing to Z and reading Φ: lower tails, upper tails and intervals"
    prerequisites: [standard-normal/standard-normal, z-score/z-score]
---

# Lesson: full
:: id=normal-distribution-lesson minutes=20 title="The normal distribution"

## Normal curves with any centre and spread
:: role=tutorial kp=standardizing

The standard normal $Z \sim N(0, 1)$ is one bell curve, centred at $0$ with spread $1$. Real measurements rarely have that centre and spread: heights, test scores and machine fills each centre somewhere else and vary by their own amount.

A random variable $X$ is **normal** with mean $\mu$ and variance $\sigma^2$, written $X \sim N(\mu, \sigma^2)$, if its density is a bell curve centred at $\mu$. The larger $\sigma$ is, the wider and flatter the bell. Note that the second number in the brackets is the **variance**, so $X \sim N(10, 4)$ has $\sigma = 2$.

![Normal bell curve centred at mu with the area to the left of x shaded, ticks at mu minus sigma, mu, mu plus sigma and x](https://posh-nightingale-269.convex.site/dojo/figures/aae2159177aee9e8.svg)

Our table only covers $\Phi$ for the standard normal, so we need a way to reuse it. The trick is the z-score from the previous lesson. If $X \sim N(\mu, \sigma^2)$, then

$$Z = \frac{X - \mu}{\sigma} \sim N(0, 1).$$

Subtracting $\mu$ moves the centre to $0$, and dividing by $\sigma$ rescales the spread to $1$. A probability does not change when you apply the same transformation to both sides of an inequality, so

$$P(X < x) = P\!\left(Z < \frac{x - \mu}{\sigma}\right) = \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$

This is called **standardizing**.

---

## Example: a lower tail
:: role=example kp=standardizing id=normal-distribution-sec1

For $X \sim N(35, 6^2)$, find $P(X < 41.6)$. Part of the $\Phi$ table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Step 1: recall the rule.** For $X \sim N(\mu, \sigma^2)$, $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$.

**Step 2: read off $\mu$ and $\sigma$.** The notation $N(35, 6^2)$ gives $\mu = 35$ and $\sigma = 6$. (Had it been written with the variance $36$, we would still take $\sigma = \sqrt{36} = 6$.)

**Step 3: standardize.**

$$P(X < 41.6) = P\!\left(Z < \frac{41.6 - 35}{6}\right) = P(Z < 1.10).$$

**Step 4: read the table.** Row $1.1$ and column $0.00$ give $\Phi(1.10) = 0.8643$.

$$P(X < 41.6) = 0.8643.$$

**Step 5: check.** $41.6$ is above the mean $35$, so more than half of the probability lies to its left. $0.8643 > 0.5$.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-1a
? For $X \sim N(80, 10^2)$, find $P(X < 92.4)$, using the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |

**Answer:** 0.8925
**Tolerance:** 0.00005

**Solution:**
**Step:** Standardize: $P(X < 92.4) = P\!\left(Z < \dfrac{92.4 - 80}{10}\right) = P(Z < 1.24)$, using $\mu = 80$ and $\sigma = 10$.
**Step:** Row $1.2$ and column $0.04$ give $\Phi(1.24) = 0.8925$. Check: $92.4$ is above the mean, so the answer exceeds $0.5$.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-1b
? For $X \sim N(5, 3^2)$, find $P(X < 2.3)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |
| $-0.8$ | 0.2119 | 0.2090 | 0.2061 |

**Answer:** 0.1841
**Tolerance:** 0.00005

**Solution:**
**Step:** Standardize with $\mu = 5$ and $\sigma = 3$: $P(X < 2.3) = P\!\left(Z < \dfrac{2.3 - 5}{3}\right) = P(Z < -0.90)$.
**Step:** Row $-0.9$ and column $0.00$ give $\Phi(-0.90) = 0.1841$. Check: $2.3$ is below the mean, so less than half the probability is to its left.

---

## An upper tail
:: role=tutorial kp=standardizing

For an upper tail, standardize in the same way and then use the complement, because the table gives only the area to the left:

$$P(X > x) = P\!\left(Z > \frac{x - \mu}{\sigma}\right) = 1 - \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$

Since $X$ is continuous, $P(X \ge x)$ is the same number as $P(X > x)$. The z-value can be negative; that changes nothing in the rule.

---

## Example: an upper tail
:: role=example kp=standardizing id=normal-distribution-sec2

For $Y \sim N(18, 3^2)$, find $P(Y > 14.4)$. Part of the table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.3$ | 0.0968 | 0.0951 | 0.0934 |
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |

**Step 1: recall the rule.** $P(Y > y) = 1 - \Phi\!\left(\dfrac{y - \mu}{\sigma}\right)$.

**Step 2: standardize.** With $\mu = 18$ and $\sigma = 3$,

$$P(Y > 14.4) = P\!\left(Z > \frac{14.4 - 18}{3}\right) = P(Z > -1.20).$$

**Step 3: apply the complement.** $P(Z > -1.20) = 1 - \Phi(-1.20)$.

**Step 4: read the table.** Row $-1.2$ and column $0.00$ give $\Phi(-1.20) = 0.1151$.

$$P(Y > 14.4) = 1 - 0.1151 = 0.8849.$$

**Step 5: check.** $14.4$ is below the mean $18$, so the area to its right should be more than half. $0.8849$ is.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-2a
? For $Y \sim N(40, 5^2)$, find $P(Y > 48.5)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |
| $1.7$ | 0.9554 | 0.9564 | 0.9573 |
| $1.8$ | 0.9641 | 0.9649 | 0.9656 |

**Answer:** 0.0446
**Tolerance:** 0.00005

**Solution:**
**Step:** Standardize with $\mu = 40$ and $\sigma = 5$: $P(Y > 48.5) = P\!\left(Z > \dfrac{48.5 - 40}{5}\right) = P(Z > 1.70)$.
**Step:** The table gives left areas, so $P(Z > 1.70) = 1 - \Phi(1.70) = 1 - 0.9554 = 0.0446$. Check: a small upper tail, since $48.5$ is far above the mean.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-2b
? For $Y \sim N(12, 4)$, find $P(Y \ge 9.4)$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |
| $-1.3$ | 0.0968 | 0.0951 | 0.0934 |
| $-1.2$ | 0.1151 | 0.1131 | 0.1112 |

**Answer:** 0.9032
**Tolerance:** 0.00005

**Solution:**
**Step:** The second number in $N(12, 4)$ is the variance, so $\sigma = \sqrt{4} = 2$. Standardize: $P(Y \ge 9.4) = P\!\left(Z \ge \dfrac{9.4 - 12}{2}\right) = P(Z \ge -1.30)$.
**Step:** $P(Z \ge -1.30) = 1 - \Phi(-1.30) = 1 - 0.0968 = 0.9032$. Check: $9.4$ is below the mean, so most of the probability is to its right.

---

## An interval
:: role=tutorial kp=standardizing

For an interval, standardize **both** ends and then subtract the two values of $\Phi$:

$$P(a < X < b) = P\!\left(\frac{a - \mu}{\sigma} < Z < \frac{b - \mu}{\sigma}\right) = \Phi\!\left(\frac{b - \mu}{\sigma}\right) - \Phi\!\left(\frac{a - \mu}{\sigma}\right).$$

The z-value of the larger end $b$ is always the larger one, so the subtraction always comes out positive.

---

## Example: an interval
:: role=example kp=standardizing id=normal-distribution-sec3

For $X \sim N(60, 15^2)$, find $P(45 < X < 78)$. Parts of the table are below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

**Step 1: recall the rule.** $P(a < X < b) = \Phi\!\left(\dfrac{b - \mu}{\sigma}\right) - \Phi\!\left(\dfrac{a - \mu}{\sigma}\right)$.

**Step 2: standardize both ends** with $\mu = 60$ and $\sigma = 15$.

$$\frac{45 - 60}{15} = -1.00, \qquad \frac{78 - 60}{15} = 1.20.$$

So $P(45 < X < 78) = \Phi(1.20) - \Phi(-1.00)$.

**Step 3: read the table.** $\Phi(1.20) = 0.8849$ and $\Phi(-1.00) = 0.1587$.

**Step 4: subtract.**

$$P(45 < X < 78) = 0.8849 - 0.1587 = 0.7262.$$

**Step 5: check.** The interval runs from one standard deviation below the mean to a bit over one above, so a share near $70\%$ is sensible.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-3a
? For $X \sim N(100, 8^2)$, find $P(94 < X < 112)$, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-0.8$ | 0.2005 | 0.1977 | 0.1949 |
| $-0.7$ | 0.2296 | 0.2266 | 0.2236 |
| $-0.6$ | 0.2611 | 0.2578 | 0.2546 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Answer:** 0.7066
**Tolerance:** 0.0001

**Solution:**
**Step:** Standardize both ends with $\mu = 100$, $\sigma = 8$: $\dfrac{94 - 100}{8} = -0.75$ and $\dfrac{112 - 100}{8} = 1.50$. So $P = \Phi(1.50) - \Phi(-0.75)$.
**Step:** The tables give $\Phi(1.50) = 0.9332$ and $\Phi(-0.75) = 0.2266$, so $P = 0.9332 - 0.2266 = 0.7066$.

---

:: role=check kp=standardizing id=normal-distribution-lesson-check-3b
? For $X \sim N(2, 0.25)$, find $P(1.2 < X < 2.9)$, using the tables below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.7$ | 0.0446 | 0.0436 | 0.0427 |
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.7$ | 0.9554 | 0.9564 | 0.9573 |
| $1.8$ | 0.9641 | 0.9649 | 0.9656 |
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |

**Answer:** 0.9093
**Tolerance:** 0.0001

**Solution:**
**Step:** The second number in $N(2, 0.25)$ is the variance, so $\sigma = \sqrt{0.25} = 0.5$. Standardize: $\dfrac{1.2 - 2}{0.5} = -1.60$ and $\dfrac{2.9 - 2}{0.5} = 1.80$.
**Step:** $P = \Phi(1.80) - \Phi(-1.60) = 0.9641 - 0.0548 = 0.9093$. Check: almost all of the probability lies within about $2$ standard deviations of the mean.

---

# Lesson: recap
:: id=normal-distribution-recap minutes=3 title="Recap: the normal distribution"

## Standardizing
:: role=tutorial kp=standardizing

- $X \sim N(\mu, \sigma^2)$ has mean $\mu$ and **variance** $\sigma^2$, so take the square root of the second number to get $\sigma$.
- Standardize with $Z = \dfrac{X - \mu}{\sigma} \sim N(0, 1)$, then read $\Phi$ from the table.
- Lower tail: $P(X < x) = \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. Upper tail: $P(X > x) = 1 - \Phi\!\left(\dfrac{x - \mu}{\sigma}\right)$. Interval: $\Phi$ at the standardized $b$ minus $\Phi$ at the standardized $a$.

Example: for $X \sim N(50, 4^2)$, $P(X > 54) = P(Z > 1) = 1 - 0.8413 = 0.1587$.
