---
topic: variance-of-sample-mean
title: The mean and variance of the sample mean
order: 363
kps:
  - key: variance-of-sample-mean
    title: "E[X̄] = μ and Var[X̄] = σ²/n for a random sample of size n, the standard error σ/√n, and the sample size that makes it small enough"
    prerequisites: [variance-of-independent-sums/variance-of-independent-sums, variance-of-rv/variance-of-rv]
---

# Lesson: full
:: id=variance-of-sample-mean-lesson minutes=18 title="The mean and variance of the sample mean"

## The sample mean is a random variable
:: role=tutorial kp=variance-of-sample-mean

Draw a **random sample** of size $n$ from a population with mean $\mu$ and variance $\sigma^2$. The observations $X_1, X_2, \dots, X_n$ are independent, and each has mean $\mu$ and variance $\sigma^2$. The sample mean is

$$\overline{X} = \frac{1}{n}\sum_{i=1}^n X_i.$$

A different sample gives a different $\overline{X}$, so $\overline{X}$ is itself a random variable, and we can ask for its mean and variance. The mean follows from linearity of expectation:

$$E[\overline{X}] = \frac{1}{n}\big(E[X_1] + \dots + E[X_n]\big) = \frac{1}{n}(n\mu) = \mu.$$

For the variance, the constant $\tfrac1n$ comes out squared. The observations are independent, so their variances add:

$$\mathrm{Var}[\overline{X}] = \frac{1}{n^2}\,\mathrm{Var}[X_1 + \dots + X_n] = \frac{1}{n^2}\,(n\sigma^2) = \frac{\sigma^2}{n}.$$

So the sample mean is centred on the population mean, and its variance is the population variance divided by the sample size.

To get $\sigma^2$ from a population described by its values and how often they occur, list the values and use $\sigma^2 = E[X^2] - \mu^2$. A ratio such as $3:1$ for two values means three out of every four items have the first value and one out of four has the second.

---

## Example: variance of a sample mean
:: role=example kp=variance-of-sample-mean id=variance-of-sample-mean-sec1

A factory's bolts are $10$ cm or $14$ cm long, in the ratio $3:1$. A sample of $n = 2$ bolts is drawn. Find $\mathrm{Var}[\overline{X}]$.

**Step 1: recall the rule.** $\mathrm{Var}[\overline{X}] = \sigma^2/n$, where $\sigma^2$ is the variance of the population, not of the sample.

**Step 2: list the population.** A ratio of $3:1$ is four bolts in a pool, with lengths $10, 10, 10, 14$.

**Step 3: the mean.** $\mu = \dfrac{10 + 10 + 10 + 14}{4} = 11$.

**Step 4: the variance.** $E[X^2] = \dfrac{100 + 100 + 100 + 196}{4} = 124$, so $\sigma^2 = 124 - 11^2 = 3$.

**Step 5: divide by $n$.** $\mathrm{Var}[\overline{X}] = \dfrac{3}{2} = 1.5$.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-1a
? A random sample of size $n = 100$ is drawn from a population with mean $\mu = 40$ and variance $\sigma^2 = 25$. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 0.25

**Solution:**
**Step:** For a random sample of size $n$ from a population with variance $\sigma^2$, $\mathrm{Var}[\overline{X}] = \sigma^2/n$. The mean $\mu$ does not matter here.

**Step:** $\mathrm{Var}[\overline{X}] = 25/100 = 0.25$.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-1b
? A population has values $2$ and $6$ in the ratio $1:3$. A sample of $n = 3$ is drawn. Find $\mathrm{Var}[\overline{X}]$.

**Answer:** 1

**Solution:**
**Step:** The population pool has four items: $2, 6, 6, 6$. The values add to $2 + 6 + 6 + 6 = 20$, so $\mu = 20/4 = 5$.

**Step:** $E[X^2] = (4 + 36 + 36 + 36)/4 = 28$, so $\sigma^2 = 28 - 25 = 3$. Then $\mathrm{Var}[\overline{X}] = 3/3 = 1$.

---

## The standard error
:: role=tutorial kp=variance-of-sample-mean

The standard deviation of the sample mean has its own name. It is the **standard error**:

$$\mathrm{SE}[\overline{X}] = \sqrt{\mathrm{Var}[\overline{X}]} = \frac{\sigma}{\sqrt{n}}.$$

It measures how far a typical sample mean lands from $\mu$. Notice the square root: the standard error falls like $1/\sqrt n$, so to cut it in half you need four times as many observations. Work from the variance first, then take the root at the end, and round only the final answer.

---

## Example: a standard error
:: role=example kp=variance-of-sample-mean id=variance-of-sample-mean-sec2

A random sample of size $n = 40$ comes from a population with variance $\sigma^2 = 10$. Find the standard error of $\overline{X}$.

**Step 1: recall the rule.** $\mathrm{SE}[\overline{X}] = \sigma/\sqrt{n} = \sqrt{\sigma^2/n}$.

**Step 2: the variance of the mean.** $\mathrm{Var}[\overline{X}] = 10/40 = 0.25$.

**Step 3: take the root.** $\mathrm{SE}[\overline{X}] = \sqrt{0.25} = 0.5$.

**Step 4: check.** The population standard deviation is $\sqrt{10} \approx 3.16$, and $0.5$ is much smaller, as it should be for a mean of $40$ observations.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-2a
? A random sample of size $n = 50$ comes from a population with variance $\sigma^2 = 18$. Find $\mathrm{SE}[\overline{X}]$.

**Answer:** 0.6

**Solution:**
**Step:** $\mathrm{Var}[\overline{X}] = \sigma^2/n = 18/50 = 0.36$.

**Step:** The standard error is the square root: $\mathrm{SE}[\overline{X}] = \sqrt{0.36} = 0.6$.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-2b
? A population has values $20$ and $30$ in the ratio $1:3$. A sample of $n = 5$ is drawn. Find $\mathrm{SE}[\overline{X}]$. Round to $2$ decimal places.

**Answer:** 1.94
**Tolerance:** 0.005

**Solution:**
**Step:** The pool is $20, 30, 30, 30$. Its mean is $\mu = 110/4 = 27.5$ and $E[X^2] = (400 + 2700)/4 = 775$, so $\sigma^2 = 775 - 756.25 = 18.75$.

**Step:** $\mathrm{Var}[\overline{X}] = 18.75/5 = 3.75$, so $\mathrm{SE}[\overline{X}] = \sqrt{3.75} \approx 1.94$.

---

## A big enough sample
:: role=tutorial kp=variance-of-sample-mean

Both $E[\overline{X}] = \mu$ and $E[X_1] = \mu$, so a single observation is also an unbiased estimate of $\mu$. The sample mean is better because of its spread. A single $X_1$ has variance $\sigma^2$ no matter what, while $\mathrm{Var}[\overline{X}] = \sigma^2/n$ shrinks to $0$ as $n$ grows. Larger samples give estimates that land closer to $\mu$.

To find how large a sample must be, set the standard error against the target and solve for $n$:

$$\frac{\sigma}{\sqrt{n}} < c \iff n > \frac{\sigma^2}{c^2}.$$

If $\sigma^2/c^2$ is not a whole number, round **up**. If it is a whole number and the inequality is strict, the next integer is needed, since equality is not enough.

---

## Example: choosing the sample size
:: role=example kp=variance-of-sample-mean id=variance-of-sample-mean-sec3

A population has values $10$ and $12$ in the ratio $1:3$. Find the smallest sample size for which the standard error of $\overline{X}$ is less than $0.1$.

**Step 1: the population variance.** The pool is $10, 12, 12, 12$, so $\mu = 46/4 = 11.5$, $E[X^2] = (100 + 432)/4 = 133$ and $\sigma^2 = 133 - 132.25 = 0.75$.

**Step 2: set up the inequality.** We need $\sqrt{0.75/n} < 0.1$. Squaring both sides, which is safe because both are positive, gives $0.75/n < 0.01$.

**Step 3: solve for $n$.** $n > 0.75/0.01 = 75$.

**Step 4: the smallest whole number.** $n = 75$ gives a standard error of exactly $0.1$, which is not less than $0.1$. So the smallest sample size is $n = 76$.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-3a
? A population has variance $\sigma^2 = 36$. Find the smallest sample size for which the standard error of the mean is less than $0.5$.

**Answer:** 145

**Solution:**
**Step:** We need $\sqrt{36/n} < 0.5$, that is $36/n < 0.25$, so $n > 36/0.25 = 144$.

**Step:** At $n = 144$ the standard error is exactly $0.5$, which is not less than $0.5$. So the smallest sample size is $n = 145$.

---

:: role=check kp=variance-of-sample-mean id=variance-of-sample-mean-lesson-check-3b
? A population has variance $\sigma^2 = 9$. Find the smallest sample size for which the standard error of the mean is less than $0.2$.

**Answer:** 226

**Solution:**
**Step:** The condition $\sqrt{9/n} < 0.2$ gives $9/n < 0.04$, so $n > 9/0.04 = 225$.

**Step:** Exactly $225$ gives a standard error of $0.2$, which is not strictly less. So the smallest sample size is $n = 226$.

---

# Lesson: recap
:: id=variance-of-sample-mean-recap minutes=3 title="Recap: variance of the sample mean"

## The sample mean
:: role=tutorial kp=variance-of-sample-mean

For a random sample of size $n$ from a population with mean $\mu$ and variance $\sigma^2$:

$$E[\overline{X}] = \mu, \qquad \mathrm{Var}[\overline{X}] = \frac{\sigma^2}{n}, \qquad \mathrm{SE}[\overline{X}] = \frac{\sigma}{\sqrt n}.$$

- Get $\sigma^2$ of the population first ($E[X^2] - \mu^2$ from its values and ratios), then divide by $n$.
- Four times the sample size halves the standard error.
- For a target $\mathrm{SE} < c$, solve $n > \sigma^2/c^2$ and round up (strictly more than a whole number needs the next one).

For example, $\sigma^2 = 12$ and $n = 48$ give $\mathrm{Var}[\overline{X}] = 0.25$ and $\mathrm{SE}[\overline{X}] = 0.5$.
