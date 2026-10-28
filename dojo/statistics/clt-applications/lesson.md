---
topic: clt-applications
title: The CLT for common populations
order: 393
kps:
  - key: clt-applications
    title: "Approximate distribution of X̄ and of a sum when the population is uniform, binomial, geometric or Poisson"
    prerequisites: [central-limit-theorem, continuous-uniform-mean-variance, binomial-mean-variance, geometric-mean-variance, poisson-mean-variance]
---

# Lesson: full
:: id=clt-applications-lesson minutes=22 title="The CLT for common populations"

## From a named population to $N(\mu, \sigma^2/n)$
:: role=tutorial kp=clt-applications

The central limit theorem says that for i.i.d. $X_1, \dots, X_n$ with mean $\mu$ and variance $\sigma^2$, and $n$ large,

$$\overline{X} \approx N\!\left(\mu,\ \frac{\sigma^2}{n}\right).$$

In practice the population is usually named ("uniform on $[1, 5]$", "Poisson with rate $3$"), not described by $\mu$ and $\sigma^2$. So every problem in this lesson has the same two jobs.

**Job 1: get $\mu$ and $\sigma^2$ of one observation** from the formulas you already know for that distribution.

**Job 2: put them into the CLT** to describe $\overline{X}$ (or the total).

Sometimes the question is about the **sum** $X = X_1 + \dots + X_n$ instead of the mean. A sum is just $n$ times the mean, $X = n\overline{X}$, so

$$E[X] = n\mu, \qquad \mathrm{Var}[X] = n^2 \cdot \frac{\sigma^2}{n} = n\sigma^2, \qquad X \approx N\!\left(n\mu,\ n\sigma^2\right).$$

Watch the variance: for the mean it is $\sigma^2/n$ (it **shrinks**), for the sum it is $n\sigma^2$ (it **grows**).

---

## Example: a uniform population
:: role=example kp=clt-applications id=clt-applications-sec1

$X_1, \dots, X_{90}$ is an i.i.d. sample from the continuous uniform distribution on $[2, 8]$. Find the approximate distribution of the sum $X = X_1 + \dots + X_{90}$.

**Step 1: the recipe.** For $X_i \sim U[a, b]$ we know $\mu = \dfrac{a + b}{2}$ and $\sigma^2 = \dfrac{(b - a)^2}{12}$. For a sum of $n$ values the CLT gives $X \approx N(n\mu,\ n\sigma^2)$.

**Step 2: one observation.** With $a = 2$ and $b = 8$,

$$\mu = \frac{2 + 8}{2} = 5, \qquad \sigma^2 = \frac{(8 - 2)^2}{12} = \frac{36}{12} = 3.$$

**Step 3: the sum.** Here $n = 90$, which is well above $30$, so the CLT applies. The mean is $n\mu = 90 \times 5 = 450$ and the variance is $n\sigma^2 = 90 \times 3 = 270$.

**Step 4: state it.** $X \approx N(450,\ 270)$. For the sample mean we would have used $\sigma^2/n = 3/90 = 1/30$ instead, giving $\overline{X} \approx N(5,\ 1/30)$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-1a
? $X_1, \dots, X_{60}$ is an i.i.d. sample from the continuous uniform distribution on $[0, 6]$. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 3
**Input:** variance:
**Answer:** 0.05

**Solution:**
**Step:** For $U[a, b]$, $\mu = (a + b)/2 = 3$ and $\sigma^2 = (b - a)^2/12 = 36/12 = 3$. By the CLT $\overline{X} \approx N(\mu,\ \sigma^2/n)$, so the mean is $3$ and the variance is $3/60 = 0.05$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-1b
? $X_1, \dots, X_{50}$ is an i.i.d. sample from the continuous uniform distribution on $[1, 5]$. Find the mean and the variance of the approximate distribution of the sum $X = X_1 + \dots + X_{50}$.

**Input:** mean:
**Answer:** 150
**Input:** variance:
**Answer:** 66.667
**Tolerance:** 0.001

**Solution:**
**Step:** For $U[1, 5]$, $\mu = 3$ and $\sigma^2 = 16/12 = 4/3$. For a sum, the CLT gives $X \approx N(n\mu,\ n\sigma^2)$.

**Step:** The mean is $50 \times 3 = 150$. The variance is $50 \times 4/3 = 200/3 \approx 66.667$.

---

## Binomial observations
:: role=tutorial kp=clt-applications

Now suppose each observation is itself a count: $X_i \sim B(m, p)$, the number of successes in $m$ trials. (Use $m$ for the number of trials of one observation, so it is not confused with the sample size $n$.) The binomial facts are

$$\mu = mp, \qquad \sigma^2 = mp(1 - p).$$

You then feed these into the same recipe. Be careful that two sample sizes appear. For example, $25$ boxes, each holding $12$ items that are defective with probability $0.1$, gives $n = 25$ observations, each $B(12, 0.1)$. The CLT's $n$ is the number of **observations** ($25$), and $m$ is only used to find $\mu$ and $\sigma^2$.

---

## Example: a binomial population
:: role=example kp=clt-applications id=clt-applications-sec2

$X_i \sim B(16, 0.25)$ for $i = 1, \dots, 72$ are independent. Find the approximate distribution of the sample mean $\overline{X}$.

**Step 1: the recipe.** For $B(m, p)$ the mean is $mp$ and the variance is $mp(1 - p)$. Then the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step 2: one observation.** Here $m = 16$ and $p = 0.25$, so

$$\mu = 16 \times 0.25 = 4, \qquad \sigma^2 = 16 \times 0.25 \times 0.75 = 3.$$

**Step 3: the sample mean.** The sample size is $n = 72$, so the variance of $\overline{X}$ is $\sigma^2/n = 3/72 = 1/24$.

**Step 4: state it.** $\overline{X} \approx N\!\left(4,\ \dfrac{1}{24}\right)$. The centre is the same as one observation's mean, but averaging $72$ of them cuts the variance by a factor of $72$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-2a
? $X_i \sim B(20, 0.4)$ for $i = 1, \dots, 100$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 8
**Input:** variance:
**Answer:** 0.048

**Solution:**
**Step:** For $B(20, 0.4)$, $\mu = mp = 8$ and $\sigma^2 = mp(1 - p) = 20 \times 0.4 \times 0.6 = 4.8$.

**Step:** With $n = 100$ observations, $\overline{X} \approx N(8,\ 4.8/100)$, so the variance is $0.048$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-2b
? $X_i \sim B(10, 0.3)$ for $i = 1, \dots, 40$ are independent. Find the mean and the variance of the approximate distribution of the sum $X = X_1 + \dots + X_{40}$.

**Input:** mean:
**Answer:** 120
**Input:** variance:
**Answer:** 84

**Solution:**
**Step:** For $B(10, 0.3)$, $\mu = 3$ and $\sigma^2 = 10 \times 0.3 \times 0.7 = 2.1$.

**Step:** For the sum of $n = 40$ values, $X \approx N(n\mu,\ n\sigma^2)$: the mean is $40 \times 3 = 120$ and the variance is $40 \times 2.1 = 84$.

---

## Geometric observations
:: role=tutorial kp=clt-applications

A geometric variable $X_i \sim \mathrm{Geom}(p)$ counts the number of trials until the first success, so it takes the values $1, 2, 3, \dots$. It is strongly skewed, which makes it a good test of the CLT. Its facts are

$$\mu = \frac{1}{p}, \qquad \sigma^2 = \frac{1 - p}{p^2}.$$

Be careful with the second formula: the denominator is $p^2$, not $p$. Once you have $\mu$ and $\sigma^2$ the rest is the same recipe, even though one geometric value looks nothing like a bell curve.

---

## Example: a geometric population
:: role=example kp=clt-applications id=clt-applications-sec3

$X_i \sim \mathrm{Geom}(0.25)$ for $i = 1, \dots, 100$ are independent, and $X = X_1 + \dots + X_{100}$. Find the approximate distribution of $X$.

**Step 1: the recipe.** For $\mathrm{Geom}(p)$, $\mu = 1/p$ and $\sigma^2 = (1 - p)/p^2$. For the sum, $X \approx N(n\mu,\ n\sigma^2)$.

**Step 2: one observation.** With $p = 0.25$,

$$\mu = \frac{1}{0.25} = 4, \qquad \sigma^2 = \frac{1 - 0.25}{0.25^2} = \frac{0.75}{0.0625} = 12.$$

**Step 3: the sum.** With $n = 100 \ge 30$, the mean is $100 \times 4 = 400$ and the variance is $100 \times 12 = 1200$.

**Step 4: state it.** $X \approx N(400,\ 1200)$, whose standard deviation is $\sqrt{1200} \approx 34.6$. One geometric value is skewed, but the total of $100$ of them is close to normal.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-3a
? $X_i \sim \mathrm{Geom}(0.5)$ for $i = 1, \dots, 40$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 2
**Input:** variance:
**Answer:** 0.05

**Solution:**
**Step:** For $\mathrm{Geom}(0.5)$, $\mu = 1/p = 2$ and $\sigma^2 = (1 - p)/p^2 = 0.5/0.25 = 2$.

**Step:** For the mean, the variance is $\sigma^2/n = 2/40 = 0.05$, so $\overline{X} \approx N(2,\ 0.05)$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-3b
? $X_i \sim \mathrm{Geom}(0.1)$ for $i = 1, \dots, 50$ are independent. Find the mean and the variance of the approximate distribution of the sum $X = X_1 + \dots + X_{50}$.

**Input:** mean:
**Answer:** 500
**Input:** variance:
**Answer:** 4500

**Solution:**
**Step:** For $\mathrm{Geom}(0.1)$, $\mu = 1/0.1 = 10$ and $\sigma^2 = 0.9/0.01 = 90$.

**Step:** For the sum of $n = 50$ values the mean is $50 \times 10 = 500$ and the variance is $50 \times 90 = 4500$.

---

## Poisson observations
:: role=tutorial kp=clt-applications

For a Poisson variable $X_i \sim \mathrm{Po}(\lambda)$ the mean and the variance are the **same number**:

$$\mu = \lambda, \qquad \sigma^2 = \lambda.$$

That makes the Poisson the quickest case. For $n$ i.i.d. values, $\overline{X} \approx N(\lambda,\ \lambda/n)$ and the sum is approximately $N(n\lambda,\ n\lambda)$. (Here the sum is itself Poisson with rate $n\lambda$, and the CLT says that a Poisson with a large rate looks normal.)

---

## Example: a Poisson population
:: role=example kp=clt-applications id=clt-applications-sec4

$X_i \sim \mathrm{Po}(9)$ for $i = 1, \dots, 45$ are independent. Find the approximate distribution of the sample mean $\overline{X}$.

**Step 1: the recipe.** For $\mathrm{Po}(\lambda)$, $\mu = \sigma^2 = \lambda$. The CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step 2: one observation.** $\lambda = 9$, so $\mu = 9$ and $\sigma^2 = 9$.

**Step 3: the sample mean.** With $n = 45$, the variance of $\overline{X}$ is $\sigma^2/n = 9/45 = 1/5$.

**Step 4: state it.** $\overline{X} \approx N\!\left(9,\ \dfrac{1}{5}\right)$. Notice that the variance is the **population variance divided by $n$**, not $\lambda$ divided by anything else: $\mu$ and $\sigma^2$ just happen to share a value.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-4a
? $X_i \sim \mathrm{Po}(4)$ for $i = 1, \dots, 80$ are independent. Find the mean and the variance of the approximate distribution of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 4
**Input:** variance:
**Answer:** 0.05

**Solution:**
**Step:** For $\mathrm{Po}(4)$, $\mu = \sigma^2 = 4$.

**Step:** The CLT gives $\overline{X} \approx N(4,\ 4/80)$, so the mean is $4$ and the variance is $4/80 = 0.05$.

---

:: role=check kp=clt-applications id=clt-applications-lesson-check-4b
? $X_i \sim \mathrm{Po}(2.5)$ for $i = 1, \dots, 120$ are independent. Find the mean and the variance of the approximate distribution of the sum $X = X_1 + \dots + X_{120}$.

**Input:** mean:
**Answer:** 300
**Input:** variance:
**Answer:** 300

**Solution:**
**Step:** For $\mathrm{Po}(2.5)$, $\mu = \sigma^2 = 2.5$. For a sum of $n = 120$ values, $X \approx N(n\mu,\ n\sigma^2)$.

**Step:** The mean is $120 \times 2.5 = 300$ and the variance is $120 \times 2.5 = 300$.

---

# Lesson: recap
:: id=clt-applications-recap minutes=5 title="Recap: the CLT for common populations"

## The CLT for common populations
:: role=tutorial kp=clt-applications

- Find $\mu$ and $\sigma^2$ of **one** observation, then use the CLT: $\overline{X} \approx N(\mu,\ \sigma^2/n)$ and a sum $\approx N(n\mu,\ n\sigma^2)$.
- Uniform $U[a, b]$: $\mu = \dfrac{a + b}{2}$, $\sigma^2 = \dfrac{(b - a)^2}{12}$.
- Binomial $B(m, p)$: $\mu = mp$, $\sigma^2 = mp(1 - p)$. (The CLT's $n$ counts observations, not trials.)
- Geometric $\mathrm{Geom}(p)$: $\mu = \dfrac1p$, $\sigma^2 = \dfrac{1 - p}{p^2}$.
- Poisson $\mathrm{Po}(\lambda)$: $\mu = \sigma^2 = \lambda$.

For example, $n = 50$ values from $\mathrm{Po}(2)$ give $\overline{X} \approx N(2,\ 2/50) = N(2,\ 0.04)$ and a sum $\approx N(100,\ 100)$.
