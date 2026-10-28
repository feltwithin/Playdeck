---
topic: central-limit-theorem
title: The central limit theorem
order: 392
kps:
  - key: central-limit-theorem
    title: "For large n, X̄ ≈ N(μ, σ²/n) whatever the population; probabilities for X̄ and for sums when the population is not normal"
    prerequisites: [sample-mean-normal-population, continuous-variance/continuous-variance]
---

# Lesson: full
:: id=central-limit-theorem-lesson minutes=20 title="The central limit theorem"

## Why we need the central limit theorem
:: role=tutorial kp=central-limit-theorem

Last lesson the population was normal, and then $\overline{X} \sim N(\mu, \sigma^2/n)$ held exactly. Real measurements are rarely so tidy. Waiting times are skewed to the right, defect counts are whole numbers, and the weight of a part may have a long tail. For a general population there is no exact formula for the distribution of $\overline{X}$.

The **central limit theorem (CLT)** rescues us. Let $X_1, \dots, X_n$ be i.i.d. with mean $\mu$ and variance $\sigma^2$, from a population of **any shape** (discrete or continuous) as long as $\mu$ and $\sigma^2$ are finite. Then for large $n$

$$\boxed{\overline{X} \approx N\!\left(\mu,\ \frac{\sigma^2}{n}\right)} \qquad\text{equivalently}\qquad Z = \frac{\overline{X} - \mu}{\sigma/\sqrt n} \approx N(0, 1).$$

Three things to remember.

- **The shape of the population does not matter.** Averaging many values smooths out the skew and the jumps, and the result looks like a bell curve.
- **"Large" means about $n \ge 30$.** This is a rule of thumb: a nearly symmetric population needs fewer values, a very skewed one more.
- **It is an approximation.** (Only when the population is itself normal is $\overline{X}$ exactly normal for every $n$.)

![A right-skewed exponential population curve next to the nearly normal bell curve of the sample mean for n = 30, both centred at mu](https://posh-nightingale-269.convex.site/dojo/figures/a50297af1985d4a3.svg)

To use the CLT you need only the population's $\mu$, $\sigma$ and the sample size $n$. Then the work is the same as for a normal population: standard error $\sigma/\sqrt n$, a $z$-score, and the table.

---

## Example: a CLT probability when μ and σ are given
:: role=example kp=central-limit-theorem id=central-limit-theorem-sec1

The waiting time at a counter is strongly right-skewed, with mean $\mu = 18$ minutes and standard deviation $\sigma = 9$ minutes. A random sample of $n = 81$ customers is taken. Find the approximate probability that the mean waiting time of the sample is between $17$ and $19.5$ minutes. Use $\Phi(1.5) = 0.9332$ and $\Phi(1) = 0.8413$.

**Step 1: check that the CLT applies.** The population is not normal, but $n = 81 \ge 30$ and the mean and variance are finite. So by the CLT, $\overline{X} \approx N(\mu,\ \sigma^2/n)$.

**Step 2: find the approximate distribution.** The standard error is $\sigma/\sqrt n = 9/\sqrt{81} = 1$, so $\overline{X} \approx N(18,\ 1)$.

**Step 3: standardize both limits.**

$$z_{17} = \frac{17 - 18}{1} = -1, \qquad z_{19.5} = \frac{19.5 - 18}{1} = 1.5.$$

**Step 4: write the probability as a difference.** $P(17 < \overline{X} < 19.5) \approx \Phi(1.5) - \Phi(-1)$.

**Step 5: finish.** Using $\Phi(-1) = 1 - 0.8413 = 0.1587$, the answer is $0.9332 - 0.1587 = 0.7745$. About $77\%$ of the time, a sample of $81$ customers has a mean wait in that range, although individual waits are far from normal.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-1a
? A population has mean $\mu = 60$ and standard deviation $\sigma = 25$, with an unknown skewed shape. A random sample of $n = 100$ is taken. Find the approximate probability that $\overline{X} > 65$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The sample is large ($n = 100 \ge 30$), so by the CLT $\overline{X} \approx N(\mu,\ \sigma^2/n)$. The standard error is $25/\sqrt{100} = 2.5$.

**Step:** Standardize: $z = (65 - 60)/2.5 = 2$. So $P(\overline{X} > 65) \approx 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-1b
? A population has mean $\mu = 8$ and standard deviation $\sigma = 30$, with an unknown shape. A random sample of $n = 100$ is taken. Find the approximate probability that $|\overline{X} - 8| > 4.5$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.1336
**Tolerance:** 0.001

**Solution:**
**Step:** By the CLT, $\overline{X} \approx N(8,\ 900/100) = N(8,\ 9)$, so the standard error is $3$.

**Step:** The event $|\overline{X} - 8| > 4.5$ has two tails, and the limits standardize to $z = \pm 4.5/3 = \pm 1.5$.

**Step:** Each tail is $1 - 0.9332 = 0.0668$, so the probability is $2 \times 0.0668 = 0.1336$.

---

## Populations given by a distribution
:: role=tutorial kp=central-limit-theorem

Often the population is not described by $\mu$ and $\sigma$ but by its distribution. Then you must find $\mu$ and $\sigma^2$ first.

For a **discrete** population with pmf $f(x)$:

$$\mu = \sum x\,f(x), \qquad \sigma^2 = \sum x^2 f(x) - \mu^2.$$

For a **continuous** population with pdf $f(x)$:

$$\mu = \int x\,f(x)\,dx, \qquad \sigma^2 = \int x^2 f(x)\,dx - \mu^2.$$

Once you have $\mu$ and $\sigma^2$, the CLT gives $\overline{X} \approx N(\mu,\ \sigma^2/n)$ and the rest is a $z$-score. Notice that the CLT only ever uses these two numbers: two very different populations with the same $\mu$ and $\sigma^2$ give the same approximate distribution for $\overline{X}$.

---

## Example: a discrete population
:: role=example kp=central-limit-theorem id=central-limit-theorem-sec2

A random variable $X$ has the pmf below. A random sample of $n = 100$ values is drawn. Find the approximate probability that $\overline{X} > 1.15$. Use $\Phi(1.5) = 0.9332$.

$$\begin{array}{c|cccc} x & 0 & 1 & 2 & 3 \\ \hline f(x) & 0.4 & 0.3 & 0.2 & 0.1 \end{array}$$

**Step 1: the population mean.** $\mu = \sum x f(x) = 0(0.4) + 1(0.3) + 2(0.2) + 3(0.1) = 0 + 0.3 + 0.4 + 0.3 = 1$.

**Step 2: the population variance.** First $E[X^2] = 0^2(0.4) + 1^2(0.3) + 2^2(0.2) + 3^2(0.1) = 0.3 + 0.8 + 0.9 = 2$. Then $\sigma^2 = E[X^2] - \mu^2 = 2 - 1 = 1$.

**Step 3: apply the CLT.** With $n = 100 \ge 30$, $\overline{X} \approx N(1,\ 1/100) = N(1,\ 0.01)$, so the standard error is $0.1$.

**Step 4: standardize.** $z = (1.15 - 1)/0.1 = 1.5$.

**Step 5: finish.** $P(\overline{X} > 1.15) \approx 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. The population only takes the values $0, 1, 2, 3$, yet the mean of $100$ of them is well described by a normal curve.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-2a
? A random variable has the pmf below, and a random sample of $n = 61$ values is drawn. Find the approximate probability that $\overline{X} > 1.8$. Use $\Phi(1) = 0.8413$.

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f(x) & 0.5 & 0.3 & 0.2 \end{array}$$

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The mean is $\mu = 1(0.5) + 2(0.3) + 3(0.2) = 1.7$. Also $E[X^2] = 0.5 + 1.2 + 1.8 = 3.5$, so $\sigma^2 = 3.5 - 1.7^2 = 3.5 - 2.89 = 0.61$.

**Step:** By the CLT, $\overline{X} \approx N(1.7,\ 0.61/61) = N(1.7,\ 0.01)$, with standard error $0.1$.

**Step:** $z = (1.8 - 1.7)/0.1 = 1$, so $P(\overline{X} > 1.8) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-2b
? A random variable has the pmf below, and a random sample of $n = 50$ values is drawn. Find the approximate probability that $|\overline{X}| > 0.3$. Use $\Phi(1.5) = 0.9332$.

$$\begin{array}{c|ccc} x & -2 & 0 & 2 \\ \hline f(x) & 0.25 & 0.5 & 0.25 \end{array}$$

**Answer:** 0.1336
**Tolerance:** 0.001

**Solution:**
**Step:** By symmetry the mean is $\mu = -2(0.25) + 0 + 2(0.25) = 0$. Then $E[X^2] = 4(0.25) + 0 + 4(0.25) = 2$, so $\sigma^2 = 2 - 0 = 2$.

**Step:** By the CLT, $\overline{X} \approx N(0,\ 2/50) = N(0,\ 0.04)$, so the standard error is $0.2$ and the limits standardize to $z = \pm 0.3/0.2 = \pm 1.5$.

**Step:** The event has two equal tails, each $1 - 0.9332 = 0.0668$, so the probability is $2 \times 0.0668 = 0.1336$.

---

## Example: a continuous population
:: role=example kp=central-limit-theorem id=central-limit-theorem-sec3

A random variable $X$ has pdf $f(x) = 2x$ for $0 \le x \le 1$ and $0$ otherwise. A random sample of $n = 50$ values is drawn. Find the approximate probability that $\overline{X} > 0.7$. Use $\Phi(1) = 0.8413$.

**Step 1: the population mean.** For a continuous variable, $\mu = \int x\,f(x)\,dx$:

$$\mu = \int_0^1 x \cdot 2x\,dx = \int_0^1 2x^2\,dx = \left[\frac{2x^3}{3}\right]_0^1 = \frac23.$$

**Step 2: the population variance.** First $E[X^2] = \int_0^1 x^2 \cdot 2x\,dx = \int_0^1 2x^3\,dx = \tfrac12$. Then

$$\sigma^2 = E[X^2] - \mu^2 = \frac12 - \frac49 = \frac{9 - 8}{18} = \frac{1}{18}.$$

**Step 3: apply the CLT.** With $n = 50 \ge 30$, $\overline{X} \approx N\!\left(\tfrac23,\ \tfrac{1}{18 \cdot 50}\right) = N\!\left(\tfrac23,\ \tfrac{1}{900}\right)$, so the standard error is $\tfrac1{30}$.

**Step 4: standardize.** $z = (0.7 - \tfrac23)\big/\tfrac1{30} = 30 \times \tfrac{1}{30} = 1$, because $0.7 - \tfrac23 = \tfrac1{30}$.

**Step 5: finish.** $P(\overline{X} > 0.7) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-3a
? A random variable has pdf $f(x) = 3x^2$ for $0 \le x \le 1$ and $0$ otherwise. Its variance is $\sigma^2 = 0.0375$. A random sample of $n = 60$ values is drawn. Find the approximate probability that $\overline{X} < 0.7$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The mean is $\mu = \int_0^1 x \cdot 3x^2\,dx = \left[\tfrac{3x^4}{4}\right]_0^1 = 0.75$.

**Step:** By the CLT, $\overline{X} \approx N(0.75,\ 0.0375/60) = N(0.75,\ 0.000625)$, so the standard error is $0.025$.

**Step:** $z = (0.7 - 0.75)/0.025 = -2$, so $P(\overline{X} < 0.7) \approx \Phi(-2) = 1 - 0.9772 = 0.0228$.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-3b
? A random variable has pdf $f(x) = \tfrac12 x$ for $0 \le x \le 2$ and $0$ otherwise. Its variance is $\sigma^2 = \tfrac29$. A random sample of $n = 50$ values is drawn. Find the approximate probability that $1.3 < \overline{X} < 1.4$. Use $\Phi(1) = 0.8413$ and $\Phi(0.5) = 0.6915$.

**Answer:** 0.5328
**Tolerance:** 0.001

**Solution:**
**Step:** The mean is $\mu = \int_0^2 x \cdot \tfrac12 x\,dx = \left[\tfrac{x^3}{6}\right]_0^2 = \tfrac86 = \tfrac43 \approx 1.3333$.

**Step:** By the CLT, $\overline{X} \approx N\!\left(\tfrac43,\ \tfrac{2/9}{50}\right) = N\!\left(\tfrac43,\ \tfrac1{225}\right)$, so the standard error is $\tfrac1{15}$.

**Step:** The limits standardize to $z = (1.3 - \tfrac43) \times 15 = -0.5$ and $z = (1.4 - \tfrac43) \times 15 = 1$.

**Step:** $P \approx \Phi(1) - \Phi(-0.5) = 0.8413 - (1 - 0.6915) = 0.8413 - 0.3085 = 0.5328$.

---

## Sums of many i.i.d. variables
:: role=tutorial kp=central-limit-theorem

A total is just the mean in disguise: $T = X_1 + \dots + X_n = n\overline{X}$. Multiplying the approximately normal $\overline{X} \approx N(\mu, \sigma^2/n)$ by $n$ gives

$$T = X_1 + \dots + X_n \approx N(n\mu,\ n\sigma^2).$$

The mean is $n\mu$, and the variance is $n^2 \cdot \sigma^2/n = n\sigma^2$, the same as for normal variables. So for $n \ge 30$ the **total** of i.i.d. variables from any population is also approximately normal, with standard deviation $\sigma\sqrt n$.

The CLT has several equivalent forms. All of these say the same thing:

$$\overline{X} \approx N\!\left(\mu, \tfrac{\sigma^2}{n}\right), \qquad \frac{\overline{X} - \mu}{\sigma/\sqrt n} \approx N(0,1), \qquad \frac{T - n\mu}{\sigma\sqrt n} \approx N(0, 1).$$

Use whichever matches the question: the mean of the sample, or the total.

---

## Example: the total of many measurements
:: role=example kp=central-limit-theorem id=central-limit-theorem-sec4

A server processes $64$ independent requests. The processing time of one request is right-skewed, with mean $5$ seconds and standard deviation $2$ seconds. Find the approximate probability that the total processing time exceeds $336$ seconds. Use $\Phi(1) = 0.8413$.

**Step 1: choose the quantity.** The question is about the total $T = X_1 + \dots + X_{64}$. Since $n = 64 \ge 30$, the CLT gives $T \approx N(n\mu,\ n\sigma^2)$.

**Step 2: the parameters.** $n\mu = 64 \times 5 = 320$ and $n\sigma^2 = 64 \times 4 = 256$, so $T \approx N(320,\ 256)$ and its standard deviation is $\sqrt{256} = 16$.

**Step 3: standardize.** $z = (336 - 320)/16 = 1$.

**Step 4: finish.** $P(T > 336) \approx 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

**Step 5: cross-check with the mean.** $T > 336$ is the same event as $\overline{X} > 336/64 = 5.25$. The standard error is $2/\sqrt{64} = 0.25$, so $z = (5.25 - 5)/0.25 = 1$: the same answer.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-4a
? The delay of one packet is skewed, with mean $4$ ms and standard deviation $3$ ms. A flow of $100$ independent packets is observed. Find the approximate probability that the total delay is less than $430$ ms. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** For $n = 100$ the total is $T \approx N(n\mu,\ n\sigma^2) = N(400,\ 900)$, so its standard deviation is $30$.

**Step:** $z = (430 - 400)/30 = 1$, so $P(T < 430) \approx \Phi(1) = 0.8413$.

---

:: role=check kp=central-limit-theorem id=central-limit-theorem-lesson-check-4b
? The weight of one item is skewed, with mean $10$ kg and standard deviation $5$ kg. A crate holds $36$ independent items. Find the approximate probability that the total weight is between $330$ and $405$ kg. Use $\Phi(1.5) = 0.9332$ and $\Phi(1) = 0.8413$.

**Answer:** 0.7745
**Tolerance:** 0.001

**Solution:**
**Step:** The total is $T \approx N(36 \times 10,\ 36 \times 25) = N(360,\ 900)$, so its standard deviation is $30$.

**Step:** The limits standardize to $z = (330 - 360)/30 = -1$ and $z = (405 - 360)/30 = 1.5$.

**Step:** $P(330 < T < 405) \approx \Phi(1.5) - \Phi(-1) = 0.9332 - 0.1587 = 0.7745$.

---

# Lesson: recap
:: id=central-limit-theorem-recap minutes=5 title="Recap: the central limit theorem"

## The central limit theorem
:: role=tutorial kp=central-limit-theorem

- For i.i.d. $X_1, \dots, X_n$ with mean $\mu$ and variance $\sigma^2$, from **any** population, $\overline{X} \approx N(\mu,\ \sigma^2/n)$ when $n$ is large (rule of thumb $n \ge 30$).
- Standardize with the standard error: $z = (\overline{X} - \mu)/(\sigma/\sqrt n)$, then use $\Phi$.
- If the population is given by a pmf or pdf, first compute $\mu = \sum x f(x)$ or $\int x f(x)\,dx$, and $\sigma^2 = E[X^2] - \mu^2$.
- A total is approximately $N(n\mu,\ n\sigma^2)$ for large $n$.
- If the population is normal, the result is exact for every $n$.

For example, a skewed population with $\mu = 10$, $\sigma = 4$ and $n = 64$ gives $\overline{X} \approx N(10,\ 0.25)$, so $P(\overline{X} > 11) \approx 1 - \Phi(2)$.
