---
topic: sample-mean-normal-population
title: The sample mean from a normal population
order: 391
kps:
  - key: sample-mean-normal-population
    title: "X̄ ~ N(μ, σ²/n) exactly when the population is normal, and probabilities for the sample mean"
    prerequisites: [iid-normals, variance-of-sample-mean/variance-of-sample-mean, normal-distribution/standardizing]
---

# Lesson: full
:: id=sample-mean-normal-population-lesson minutes=18 title="The sample mean from a normal population"

## The distribution of X̄
:: role=tutorial kp=sample-mean-normal-population

A random sample $X_1, X_2, \dots, X_n$ from a normal population $N(\mu, \sigma^2)$ is a list of i.i.d. normal variables. The sample mean

$$\overline{X} = \frac{1}{n}\sum_{i=1}^{n} X_i$$

is a random variable, because a new sample gives a new value. What is its distribution? We already know three facts.

- The sum $Y = X_1 + \dots + X_n$ of i.i.d. normals is normal: $Y \sim N(n\mu,\ n\sigma^2)$.
- Multiplying a normal variable by a constant gives a normal variable, so $\overline{X} = \frac1n Y$ is normal.
- The sample mean has $E[\overline{X}] = \mu$ and $\mathrm{Var}[\overline{X}] = \sigma^2/n$.

Put these together and we get an **exact** result, valid for every sample size $n$:

$$\boxed{\overline{X} \sim N\!\left(\mu,\ \frac{\sigma^2}{n}\right)}$$

The mean of $\overline{X}$ is the population mean, but its variance is $n$ times *smaller* than that of one observation. Its standard deviation, called the **standard error**, is $\sigma/\sqrt{n}$. Averaging makes the result less variable.

![The sampling distribution of the sample mean of a normal population: bell curves centred at mu that get narrower and taller as n goes 1, 4, 16](https://posh-nightingale-269.convex.site/dojo/figures/c874db860e9375a6.svg)

Be careful with the second parameter. If the problem gives $\sigma = 10$ and $n = 25$, the variance of $\overline{X}$ is $10^2/25 = 4$, so the standard error is $2$ (not $10/25$).

---

## Example: stating the distribution of the sample mean
:: role=example kp=sample-mean-normal-population id=sample-mean-normal-population-sec1

A random sample of size $n = 36$ is drawn from a normal population $N(40,\ 12^2)$. What is the distribution of the sample mean $\overline{X}$?

**Step 1: restate the result.** For a sample of size $n$ from $N(\mu, \sigma^2)$, the sample mean satisfies $\overline{X} \sim N(\mu,\ \sigma^2/n)$. This is exact because the population is normal.

**Step 2: name the pieces.** Here $\mu = 40$, $\sigma = 12$ and $n = 36$. The population is given with its standard deviation, so the variance is $\sigma^2 = 12^2 = 144$.

**Step 3: the mean.** $E[\overline{X}] = \mu = 40$. The sample size does not move the centre.

**Step 4: the variance.** $\mathrm{Var}[\overline{X}] = \sigma^2/n = 144/36 = 4$. The standard error is $\sqrt{4} = 2$, which is $12/\sqrt{36}$.

**Step 5: state the answer.** $\overline{X} \sim N(40,\ 4)$. A single observation can wander $12$ units from $40$ typically, but the mean of $36$ of them stays within about $2$.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-1a
? A random sample of size $n = 25$ is drawn from a normal population $N(10,\ 5^2)$. Find the mean and the variance of the sample mean $\overline{X}$.

**Input:** mean:
**Answer:** 10
**Input:** variance:
**Answer:** 1

**Solution:**
**Step:** For a normal population, $\overline{X} \sim N(\mu,\ \sigma^2/n)$. The mean is the population mean, $\mu = 10$.

**Step:** The variance is $\sigma^2/n = 5^2/25 = 25/25 = 1$, so $\overline{X} \sim N(10,\ 1)$.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-1b
? A random sample of size $n = 16$ is drawn from a normal population $N(-3,\ 8)$, where the second number is the variance. Find the mean and the variance of $\overline{X}$.

**Input:** mean:
**Answer:** -3
**Input:** variance:
**Answer:** 0.5

**Solution:**
**Step:** The sample mean has $E[\overline{X}] = \mu = -3$. A negative population mean gives a negative mean for $\overline{X}$.

**Step:** The variance of $N(-3, 8)$ is already $\sigma^2 = 8$, so $\mathrm{Var}[\overline{X}] = 8/16 = 0.5$. Hence $\overline{X} \sim N(-3,\ 0.5)$.

---

## Probabilities for the sample mean
:: role=tutorial kp=sample-mean-normal-population

Once we know $\overline{X} \sim N(\mu,\ \sigma^2/n)$, a probability about $\overline{X}$ is a normal probability. Standardize with the mean and standard error **of $\overline{X}$**:

$$Z = \frac{\overline{X} - \mu}{\sigma/\sqrt{n}} \sim N(0, 1).$$

Then use $\Phi(z) = P(Z \le z)$ from the table:

- $P(\overline{X} \le c) = \Phi(z_c)$,
- $P(\overline{X} > c) = 1 - \Phi(z_c)$,
- $P(a < \overline{X} < b) = \Phi(z_b) - \Phi(z_a)$,
- $P(|\overline{X} - \mu| > d)$ is two tails: $2\big(1 - \Phi(d/(\sigma/\sqrt n))\big)$.

The classic mistake is dividing by $\sigma$ instead of $\sigma/\sqrt n$. That answers a question about a *single* observation. A question about the *mean* of $n$ needs the standard error.

---

## Example: a probability about the sample mean
:: role=example kp=sample-mean-normal-population id=sample-mean-normal-population-sec2

A random sample of size $36$ is drawn from a normal population $N(20,\ 6^2)$. Find $P(18.5 < \overline{X} < 21)$. Use $\Phi(1) = 0.8413$ and $\Phi(1.5) = 0.9332$.

**Step 1: find the distribution of $\overline{X}$.** With $\mu = 20$, $\sigma = 6$ and $n = 36$, we get $\overline{X} \sim N(20,\ 36/36) = N(20,\ 1)$. The standard error is $1$.

**Step 2: standardize both limits.** With $z = (x - 20)/1$:

$$z_{18.5} = \frac{18.5 - 20}{1} = -1.5, \qquad z_{21} = \frac{21 - 20}{1} = 1.$$

**Step 3: write the probability as a difference.**

$$P(18.5 < \overline{X} < 21) = \Phi(1) - \Phi(-1.5).$$

**Step 4: remove the negative argument.** By symmetry $\Phi(-1.5) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

**Step 5: finish.** $0.8413 - 0.0668 = 0.7745$. There is about a $77\%$ chance that the mean of $36$ observations falls in that interval.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-2a
? A random sample of size $25$ is drawn from a normal population $N(50,\ 10^2)$. Find $P(\overline{X} > 53)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean is $\overline{X} \sim N(50,\ 100/25) = N(50,\ 4)$, so the standard error is $2$.

**Step:** Standardize: $z = (53 - 50)/2 = 1.5$. For an upper tail, $P(\overline{X} > 53) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-2b
? A random sample of size $36$ is drawn from a normal population $N(0,\ 18^2)$. Find $P(|\overline{X}| > 6)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0456
**Tolerance:** 0.001

**Solution:**
**Step:** The sample mean is $\overline{X} \sim N(0,\ 324/36) = N(0,\ 9)$, so the standard error is $3$.

**Step:** The event $|\overline{X}| > 6$ means $\overline{X} > 6$ or $\overline{X} < -6$. The limits standardize to $z = \pm 6/3 = \pm 2$.

**Step:** Each tail is $1 - \Phi(2) = 0.0228$, so the probability is $2 \times 0.0228 = 0.0456$.

---

## The sample mean in context
:: role=tutorial kp=sample-mean-normal-population

Word problems hide the same structure. A population is described in words ("the weight of an adult man is normal with mean 80 kg and standard deviation 10 kg"), then a sample is taken ("20 men are chosen at random"), and the question is about the **average** of the sample.

Read the problem in this order:

1. Which quantity is the population, and what are $\mu$ and $\sigma$?
2. What is $n$?
3. Is the question about one observation or about the sample mean? A phrase like "the mean weight of the sample" or "on average" means $\overline{X}$, so use $\sigma/\sqrt n$.

The sample mean of a bigger sample is less variable. That is why the same cutoff can be likely for one person yet unlikely for the average of many.

---

## Example: the sample mean in context
:: role=example kp=sample-mean-normal-population id=sample-mean-normal-population-sec3

The resting pulse of adults in a town is normal, with mean $72$ beats per minute and standard deviation $12$. A clinic picks $16$ adults at random. Find the probability that their mean pulse is below $69$, and compare it with the chance that one random adult has a pulse below $69$. Use $\Phi(1) = 0.8413$ and $\Phi(0.25) = 0.5987$.

**Step 1: identify the population and the sample.** The population is $N(72,\ 12^2)$ and the sample has $n = 16$. The question is about the sample mean, so $\overline{X} \sim N(72,\ 144/16) = N(72,\ 9)$ and the standard error is $3$.

**Step 2: standardize.** $z = (69 - 72)/3 = -1$.

**Step 3: read the tail.** $P(\overline{X} < 69) = \Phi(-1) = 1 - 0.8413 = 0.1587$.

**Step 4: compare with one person.** For a single adult we standardize with $\sigma = 12$: $z = (69 - 72)/12 = -0.25$, so $P(X < 69) = \Phi(-0.25) = 1 - 0.5987 = 0.4013$.

**Step 5: interpret.** About $40\%$ of individuals are below $69$, but only $16\%$ of $16$-person averages are. The extremes of individuals cancel inside an average.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-3a
? The length of a bolt, in mm, is normal with mean $120$ and standard deviation $6$. A sample of $9$ bolts is chosen at random. Find the probability that the mean length of the sample is more than $123$ mm. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The question is about the mean of $9$ bolts, so $\overline{X} \sim N(120,\ 36/9) = N(120,\ 4)$ and the standard error is $2$.

**Step:** $z = (123 - 120)/2 = 1.5$, so $P(\overline{X} > 123) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=sample-mean-normal-population id=sample-mean-normal-population-lesson-check-3b
? The weight of a goose, in kg, is normal with mean $7$ and standard deviation $1$. Four geese are chosen at random. Find the probability that their mean weight is between $6.5$ and $7.5$ kg. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** For $n = 4$ geese, $\overline{X} \sim N(7,\ 1/4)$, so the standard error is $\sqrt{0.25} = 0.5$.

**Step:** The limits standardize to $z = (6.5 - 7)/0.5 = -1$ and $z = (7.5 - 7)/0.5 = 1$.

**Step:** $P(6.5 < \overline{X} < 7.5) = \Phi(1) - \Phi(-1) = 2(0.8413) - 1 = 0.6826$.

---

# Lesson: recap
:: id=sample-mean-normal-population-recap minutes=4 title="Recap: the sample mean from a normal population"

## X̄ from a normal population
:: role=tutorial kp=sample-mean-normal-population

- If $X_1, \dots, X_n$ is a sample from $N(\mu, \sigma^2)$, then $\overline{X} \sim N(\mu,\ \sigma^2/n)$ **exactly**, for every $n$.
- The standard error is $\sigma/\sqrt n$. Divide by it, not by $\sigma$, when you standardize a probability about $\overline{X}$.
- $P(\overline{X} > c) = 1 - \Phi(z)$ and $P(a < \overline{X} < b) = \Phi(z_b) - \Phi(z_a)$ with $z = (x - \mu)/(\sigma/\sqrt n)$.
- A larger $n$ means a smaller standard error, so the sample mean concentrates around $\mu$.

For example, from $N(10, 4^2)$ with $n = 16$: $\overline{X} \sim N(10, 1)$, so $P(\overline{X} > 11) = 1 - \Phi(1)$.
