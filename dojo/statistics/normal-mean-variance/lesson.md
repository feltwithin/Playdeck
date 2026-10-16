---
topic: normal-mean-variance
title: Finding the mean or variance of a normal distribution
order: 275
kps:
  - key: normal-unknown-parameter
    title: "Finding an unknown mean μ or standard deviation σ of a normal distribution from a given probability, including symmetric intervals"
    prerequisites: [normal-distribution/standardizing, normal-percentiles/percentage-points]
---

# Lesson: full
:: id=normal-mean-variance-lesson minutes=20 title="Finding the mean or variance of a normal distribution"

## Working backwards from a probability
:: role=tutorial kp=normal-unknown-parameter

Until now the normal model $X \sim N(\mu, \sigma^2)$ came with both numbers known, and we found probabilities. Real data often arrive the other way round: you know that a certain share of values lies below some cut-off, and you want to find the mean $\mu$ or the spread $\sigma$ that makes this true.

The tool is the same z-score as before. For any value $x$,

$$P(X \le x) = P\!\left(Z \le \frac{x - \mu}{\sigma}\right) = \Phi\!\left(\frac{x - \mu}{\sigma}\right).$$

If the probability $p = P(X \le x)$ is given, we can run the table backwards (the previous lesson). Applying $\Phi^{-1}$ to both sides turns the probability into a single equation in which $\mu$ or $\sigma$ is the only unknown:

$$\frac{x - \mu}{\sigma} = \Phi^{-1}(p).$$

The plan is always the same four moves:

1. Turn the given probability into a **left-hand** area $P(X \le x)$. Use the complement for an upper tail.
2. Standardize: write $\dfrac{x - \mu}{\sigma}$ for the $z$-value.
3. Read $z = \Phi^{-1}(p)$ from the table by finding $p$ among the entries.
4. Solve the equation $\dfrac{x - \mu}{\sigma} = z$ for the unknown.

---

## Example: finding the mean
:: role=example kp=normal-unknown-parameter id=normal-unknown-parameter-sec1

Given $X \sim N(\mu, 5^2)$ and $P(X > 8) = 0.2119$, find $\mu$. Part of the $\Phi$ table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Step 1: get a left-hand area.** The table works with $P(X \le x)$, so take the complement:

$$P(X \le 8) = 1 - P(X > 8) = 1 - 0.2119 = 0.7881.$$

**Step 2: standardize.** With $\sigma = 5$,

$$P(X \le 8) = \Phi\!\left(\frac{8 - \mu}{5}\right) = 0.7881.$$

**Step 3: read the table backwards.** Find $0.7881$ among the entries: it is in row $0.8$, column $0.00$, so $\Phi(0.80) = 0.7881$ and

$$\frac{8 - \mu}{5} = \Phi^{-1}(0.7881) = 0.80.$$

**Step 4: solve for $\mu$.** Multiply by $5$ to get $8 - \mu = 4$, so

$$\mu = 4.$$

**Step 5: check.** $P(X > 8)$ is less than half, so $8$ must lie above the mean. $8 > 4$.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-1a
? Given $X \sim N(\mu, 4^2)$ and $P(X < 10) = 0.8413$, find $\mu$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.0$ | 0.8413 | 0.8438 | 0.8461 |
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |

**Answer:** 6

**Solution:**
**Step:** Standardize: $P(X < 10) = \Phi\!\left(\dfrac{10 - \mu}{4}\right) = 0.8413$. The table has $\Phi(1.00) = 0.8413$, so $\dfrac{10 - \mu}{4} = 1.00$.
**Step:** Solve: $10 - \mu = 4$, so $\mu = 6$. Check: $10$ sits one standard deviation above $6$, which leaves about $84\%$ to its left.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-1b
? Given $X \sim N(\mu, 5^2)$ and $P(X > 1) = 0.9332$, find $\mu$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |
| $-1.5$ | 0.0668 | 0.0655 | 0.0643 |
| $-1.4$ | 0.0808 | 0.0793 | 0.0778 |

**Answer:** 8.5

**Solution:**
**Step:** The table gives left-hand areas, so $P(X \le 1) = 1 - 0.9332 = 0.0668$. Standardizing, $\Phi\!\left(\dfrac{1 - \mu}{5}\right) = 0.0668$, and the table shows $\Phi(-1.50) = 0.0668$.
**Step:** So $\dfrac{1 - \mu}{5} = -1.5$, giving $1 - \mu = -7.5$ and $\mu = 8.5$. Check: $P(X > 1)$ is large, so $1$ must lie well below the mean $8.5$.

---

## Example: finding the standard deviation or variance
:: role=example kp=normal-unknown-parameter id=normal-unknown-parameter-sec2

Given $X \sim N(10, \sigma^2)$ and $P(X < 13) = 0.9332$, find $\sigma^2$. Part of the table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Step 1: the probability is already a left-hand area**, so no complement is needed.

**Step 2: standardize.** The mean is $\mu = 10$ and the standard deviation $\sigma$ is unknown:

$$P(X < 13) = \Phi\!\left(\frac{13 - 10}{\sigma}\right) = \Phi\!\left(\frac{3}{\sigma}\right) = 0.9332.$$

**Step 3: read the table backwards.** $\Phi(1.50) = 0.9332$, so $\dfrac{3}{\sigma} = 1.50$.

**Step 4: solve for $\sigma$.** Swap $\sigma$ and $1.50$: $\sigma = \dfrac{3}{1.50} = 2$.

**Step 5: answer the question asked.** The question asks for the **variance**, so square: $\sigma^2 = 2^2 = 4$.

**Step 6: check.** $13$ is $1.5$ standard deviations above $10$ when $\sigma = 2$, which leaves about $93\%$ to the left.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-2a
? Given $X \sim N(20, \sigma^2)$ and $P(X < 26) = 0.9772$, find $\sigma$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |
| $2.0$ | 0.9772 | 0.9778 | 0.9783 |
| $2.1$ | 0.9821 | 0.9826 | 0.9830 |

**Answer:** 3

**Solution:**
**Step:** Standardize: $\Phi\!\left(\dfrac{26 - 20}{\sigma}\right) = \Phi\!\left(\dfrac{6}{\sigma}\right) = 0.9772$. The table has $\Phi(2.00) = 0.9772$, so $\dfrac{6}{\sigma} = 2$.
**Step:** Solve: $\sigma = \dfrac{6}{2} = 3$. Check: $26$ is $2$ standard deviations above the mean $20$.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-2b
? Given $X \sim N(5, \sigma^2)$ and $P(X > 1) = 0.8413$, find $\sigma^2$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

**Answer:** 16

**Solution:**
**Step:** Take the complement for a left-hand area: $P(X \le 1) = 1 - 0.8413 = 0.1587$. Standardize with $\mu = 5$: $\Phi\!\left(\dfrac{1 - 5}{\sigma}\right) = \Phi\!\left(\dfrac{-4}{\sigma}\right) = 0.1587$.
**Step:** The table has $\Phi(-1.00) = 0.1587$, so $\dfrac{-4}{\sigma} = -1$ and $\sigma = 4$. The question asks for the variance, so $\sigma^2 = 16$.

---

## Using symmetry about the mean
:: role=tutorial kp=normal-unknown-parameter

Many problems give the probability of an **interval centred on the mean**, such as $P(-2 < X < 4)$ for a normal variable with $\mu = 1$ (the interval runs $3$ below and $3$ above $1$). The normal curve is symmetric about $\mu$, so the shaded area splits into two equal halves.

![Normal bell curve centred at mu with the interval from mu minus c to mu plus c shaded, split into two equal halves at mu](https://posh-nightingale-269.convex.site/dojo/figures/c15ac838d5983fc0.svg)

That is exactly why the interval is easy to handle. If $P(\mu - c < X < \mu + c) = P$, the left tail outside the interval and the right tail outside it each hold $\dfrac{1 - P}{2}$, so the area to the left of $\mu + c$ is

$$P(X < \mu + c) = P + \frac{1 - P}{2} = \frac{1 + P}{2}.$$

Standardizing, $P(X < \mu + c) = \Phi\!\left(\dfrac{c}{\sigma}\right)$, which gives the working rule

$$\Phi\!\left(\frac{c}{\sigma}\right) = \frac{1 + P}{2}.$$

Here $c$ is the half-width of the interval (its distance from the mean). Check that the interval really is symmetric before using this: the endpoints must be equally far from $\mu$.

---

## Example: a symmetric interval when the mean is zero
:: role=example kp=normal-unknown-parameter id=normal-unknown-parameter-sec3

Given $X \sim N(0, \sigma^2)$ and $P(-6 < X < 6) = 0.8664$, find $\sigma$. Part of the table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |
| $1.6$ | 0.9452 | 0.9463 | 0.9474 |

**Step 1: check the symmetry.** The mean is $0$ and the endpoints $\pm 6$ are equally far from it, so the half-width is $c = 6$.

**Step 2: recall the rule.** $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.

**Step 3: find the left-hand area.**

$$\Phi\!\left(\frac{6}{\sigma}\right) = \frac{1 + 0.8664}{2} = 0.9332.$$

**Step 4: read the table backwards.** $\Phi(1.50) = 0.9332$, so $\dfrac{6}{\sigma} = 1.5$.

**Step 5: solve.** $\sigma = \dfrac{6}{1.5} = 4$.

**Step 6: check.** With $\sigma = 4$, the interval $\pm 6$ is $\pm 1.5$ standard deviations, and the middle $87\%$ of a normal lies within about $\pm 1.5$ standard deviations. That matches.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-3a
? Given $X \sim N(0, \sigma^2)$ and $P(-5 < X < 5) = 0.7888$, find $\sigma$, using the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |

**Answer:** 4

**Solution:**
**Step:** The interval is symmetric about $0$ with half-width $c = 5$, so $\Phi\!\left(\dfrac{5}{\sigma}\right) = \dfrac{1 + 0.7888}{2} = 0.8944$.
**Step:** The table has $\Phi(1.25) = 0.8944$, so $\dfrac{5}{\sigma} = 1.25$ and $\sigma = 4$. Check: $\pm 5$ is $\pm 1.25$ standard deviations.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-3b
? Given $X \sim N(0, \sigma^2)$ and $P(|X| < 6) = 0.4514$, find $\sigma^2$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |

**Answer:** 100

**Solution:**
**Step:** $|X| < 6$ is the interval $-6 < X < 6$, symmetric about $0$ with half-width $6$. So $\Phi\!\left(\dfrac{6}{\sigma}\right) = \dfrac{1 + 0.4514}{2} = 0.7257$.
**Step:** The table gives $\Phi(0.60) = 0.7257$, so $\dfrac{6}{\sigma} = 0.6$ and $\sigma = 10$. The question asks for the variance, so $\sigma^2 = 100$.

---

## Example: a symmetric interval when the mean is not zero
:: role=example kp=normal-unknown-parameter id=normal-unknown-parameter-sec4

Given $X \sim N(\mu, 2^2)$ and $P(-3\mu < X < 5\mu) = 0.6318$ for some $\mu > 0$, find $\mu$. Part of the table is below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.7$ | 0.7580 | 0.7611 | 0.7642 |
| $0.8$ | 0.7881 | 0.7910 | 0.7939 |
| $0.9$ | 0.8159 | 0.8186 | 0.8212 |

**Step 1: find the half-width.** The endpoints are $-3\mu = \mu - 4\mu$ and $5\mu = \mu + 4\mu$. Both are $4\mu$ away from the mean, so the interval is symmetric about $\mu$ and the half-width is $c = 4\mu$.

**Step 2: recall the rule.** $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$.

**Step 3: substitute $\sigma = 2$ and $P = 0.6318$.**

$$\Phi\!\left(\frac{4\mu}{2}\right) = \Phi(2\mu) = \frac{1 + 0.6318}{2} = 0.8159.$$

**Step 4: read the table backwards.** $\Phi(0.90) = 0.8159$, so $2\mu = 0.90$.

**Step 5: solve.** $\mu = 0.45$.

**Step 6: check.** With $\mu = 0.45$ the interval is $-1.35 < X < 2.25$, with half-width $1.8$. Since $\sigma = 2$, that is $0.9$ standard deviations on each side of the mean, and a band of $\pm 0.9$ standard deviations holds about $63\%$ of the area. That matches $0.6318$.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-4a
? Given $X \sim N(1, \sigma^2)$ and $P(-3 < X < 5) = 0.9544$, find $\sigma$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.9$ | 0.9713 | 0.9719 | 0.9726 |
| $2.0$ | 0.9772 | 0.9778 | 0.9783 |
| $2.1$ | 0.9821 | 0.9826 | 0.9830 |

**Answer:** 2

**Solution:**
**Step:** The mean is $1$, and the endpoints $-3$ and $5$ are both $4$ away from it, so the half-width is $c = 4$. Then $\Phi\!\left(\dfrac{4}{\sigma}\right) = \dfrac{1 + 0.9544}{2} = 0.9772$.
**Step:** The table gives $\Phi(2.00) = 0.9772$, so $\dfrac{4}{\sigma} = 2$ and $\sigma = 2$.

---

:: role=check kp=normal-unknown-parameter id=normal-unknown-parameter-lesson-check-4b
? Given $X \sim N(\mu, 2^2)$ and $P(-2\mu < X < 4\mu) = 0.7698$ for some $\mu > 0$, find $\mu$, using the table below.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.1$ | 0.8643 | 0.8665 | 0.8686 |
| $1.2$ | 0.8849 | 0.8869 | 0.8888 |
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |

**Answer:** 0.8

**Solution:**
**Step:** The endpoints are $\mu - 3\mu$ and $\mu + 3\mu$, so the interval is symmetric about $\mu$ with half-width $c = 3\mu$. Then $\Phi\!\left(\dfrac{3\mu}{2}\right) = \dfrac{1 + 0.7698}{2} = 0.8849$.
**Step:** The table gives $\Phi(1.20) = 0.8849$, so $\dfrac{3\mu}{2} = 1.2$, which means $3\mu = 2.4$ and $\mu = 0.8$.

---

# Lesson: recap
:: id=normal-mean-variance-recap minutes=3 title="Recap: finding the mean or variance of a normal distribution"

## Finding an unknown mean or standard deviation
:: role=tutorial kp=normal-unknown-parameter

- One-sided probability: turn it into a left-hand area $p = P(X \le x)$ (use the complement for an upper tail), then $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$. Find $p$ in the table, read $z$, and solve for the unknown.
- If $\sigma$ is the unknown, remember to square at the end when the question asks for the **variance**.
- Symmetric interval $\mu - c < X < \mu + c$ with probability $P$: $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1 + P}{2}$. Check first that the endpoints are equally far from $\mu$.

Example: $X \sim N(0, \sigma^2)$ with $P(|X| < 3) = 0.6826$ gives $\Phi(3/\sigma) = 0.8413$, so $3/\sigma = 1$ and $\sigma = 3$.
