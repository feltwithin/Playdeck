---
topic: iid-normals
title: Sums of i.i.d. normal random variables
order: 390
kps:
  - key: iid-normals
    title: "The sum of n i.i.d. N(μ, σ²) variables is N(nμ, nσ²): its distribution, and probabilities for the total"
    prerequisites: [combining-normals/combining-normals]
---

# Lesson: full
:: id=iid-normals-lesson minutes=18 title="Sums of i.i.d. normal random variables"

## Independent and identically distributed
:: role=tutorial kp=iid-normals

Many measurements come from repeating the same process: weigh one sack, then another, then another. If we treat these measurements as random variables $X_1, X_2, \dots, X_n$, two things are usually true.

- They are **independent**: knowing one value tells us nothing about the others.
- They are **identically distributed**: every one has the same distribution, so the same mean and the same variance.

We write this as **i.i.d.** (independent and identically distributed). Suppose each variable is normal:

$$X_i \sim N(\mu, \sigma^2), \qquad i = 1, \dots, n.$$

Last lesson we combined *different* independent normals. Now all $n$ of them are copies of one distribution, so the general rule collapses to something short. Let the total be

$$Y = X_1 + X_2 + \dots + X_n.$$

A sum of independent normals is normal, so we only need its mean and variance. The mean of a sum is the sum of the means, and the variance of a sum of independent variables is the sum of the variances:

$$E[Y] = \mu + \mu + \dots + \mu = n\mu, \qquad \mathrm{Var}[Y] = \sigma^2 + \sigma^2 + \dots + \sigma^2 = n\sigma^2.$$

$$\boxed{Y = X_1 + \dots + X_n \sim N(n\mu,\ n\sigma^2)}$$

Watch the second parameter. It is the **variance** that grows by a factor $n$. The standard deviation of the total is $\sigma\sqrt{n}$, not $n\sigma$.

---

## Example: the distribution of a total
:: role=example kp=iid-normals id=iid-normals-sec1

A stack is built from $20$ tiles. The thickness of one tile, in mm, is $N(8,\ 0.5^2)$, and the tiles are independent. What is the distribution of the height $Y$ of the stack?

**Step 1: restate the rule.** For i.i.d. $X_i \sim N(\mu, \sigma^2)$, the total $Y = X_1 + \dots + X_n$ is $N(n\mu,\ n\sigma^2)$. The total is normal because a sum of independent normals is normal.

**Step 2: name the pieces.** Here $n = 20$, $\mu = 8$ and $\sigma = 0.5$. The problem gives the standard deviation, so the variance is $\sigma^2 = 0.5^2 = 0.25$.

**Step 3: compute the mean.** $n\mu = 20 \times 8 = 160$ mm.

**Step 4: compute the variance.** $n\sigma^2 = 20 \times 0.25 = 5$. We multiply the *variance* by $n$, not the standard deviation.

**Step 5: state the answer.** $Y \sim N(160,\ 5)$. The stack is $160$ mm tall on average, with standard deviation $\sqrt5 \approx 2.24$ mm. That is much smaller than $20 \times 0.5 = 10$ mm, because tile errors partly cancel.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-1a
? Twelve independent cups are filled, and the volume of each, in ml, is $N(250,\ 6^2)$. Let $Y$ be the total volume. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 3000
**Input:** variance:
**Answer:** 432

**Solution:**
**Step:** The cups are i.i.d. with $\mu = 250$ and $\sigma = 6$, so $Y \sim N(n\mu,\ n\sigma^2)$ with $n = 12$. The mean is $12 \times 250 = 3000$.

**Step:** The variance uses $\sigma^2 = 6^2 = 36$, so $n\sigma^2 = 12 \times 36 = 432$. Do not multiply the standard deviation $6$ by $12$.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-1b
? Twenty-five independent measurements are taken, each $N(0.08,\ 0.0004)$ (the second number is the variance). Let $Y$ be their sum. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 2
**Input:** variance:
**Answer:** 0.01

**Solution:**
**Step:** With $n = 25$, $\mu = 0.08$ and variance $\sigma^2 = 0.0004$, the sum is $N(n\mu,\ n\sigma^2)$. The mean is $25 \times 0.08 = 2$.

**Step:** This time the variance is given directly, so $n\sigma^2 = 25 \times 0.0004 = 0.01$. No squaring is needed.

---

## Probabilities for a total
:: role=tutorial kp=iid-normals

Once $Y \sim N(n\mu, n\sigma^2)$, a probability about the total is an ordinary normal probability. Standardize with the mean and standard deviation **of $Y$**:

$$Z = \frac{Y - n\mu}{\sigma\sqrt{n}} \sim N(0, 1).$$

Then read $\Phi(z) = P(Z \le z)$ from the table. The three shapes you need are

- $P(Y \le c) = \Phi(z_c)$,
- $P(Y > c) = 1 - \Phi(z_c)$,
- $P(a \le Y \le b) = \Phi(z_b) - \Phi(z_a)$,

where $z_c = (c - n\mu)/(\sigma\sqrt n)$. The usual mistake is to standardize with $\mu$ and $\sigma$ of *one* observation. Always use the mean and standard deviation of the thing in the probability, which here is the total.

---

## Example: a probability for a total
:: role=example kp=iid-normals id=iid-normals-sec2

Nine sacks are weighed independently, and the weight of each, in kg, is $N(25,\ 2^2)$. Find the probability that the nine sacks together weigh between $219$ kg and $234$ kg. Use $\Phi(1.5) = 0.9332$ and $\Phi(1) = 0.8413$.

**Step 1: find the distribution of the total.** With $n = 9$, $\mu = 25$ and $\sigma^2 = 4$, the total is $Y \sim N(9 \times 25,\ 9 \times 4) = N(225,\ 36)$. Its standard deviation is $\sqrt{36} = 6$.

**Step 2: standardize both ends.** Use $z = (y - 225)/6$:

$$z_{219} = \frac{219 - 225}{6} = -1, \qquad z_{234} = \frac{234 - 225}{6} = 1.5.$$

**Step 3: write the probability.** For a range, subtract the lower cumulative probability from the upper one:

$$P(219 \le Y \le 234) = \Phi(1.5) - \Phi(-1).$$

**Step 4: remove the negative argument.** The standard normal is symmetric, so $\Phi(-1) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

**Step 5: finish.** $0.9332 - 0.1587 = 0.7745$. There is about a $77\%$ chance that the nine sacks weigh between $219$ and $234$ kg.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-2a
? Four independent measurements are each $N(10,\ 3^2)$, and $Y$ is their sum. Find $P(Y \le 46)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** The total is $Y \sim N(4 \times 10,\ 4 \times 9) = N(40,\ 36)$, so its standard deviation is $6$.

**Step:** Standardize: $z = (46 - 40)/6 = 1$, so $P(Y \le 46) = \Phi(1) = 0.8413$.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-2b
? Sixteen independent measurements are each $N(3,\ 2^2)$, and $Y$ is their sum. Find $P(Y < 36)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** The total is $Y \sim N(16 \times 3,\ 16 \times 4) = N(48,\ 64)$, so its standard deviation is $8$.

**Step:** Standardize: $z = (36 - 48)/8 = -1.5$, so $P(Y < 36) = \Phi(-1.5)$.

**Step:** By symmetry $\Phi(-1.5) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. The answer is small because $36$ is well below the mean $48$.

---

## Totals with an extra piece
:: role=tutorial kp=iid-normals

Real totals are often not all copies of one variable. A shelf holds twenty identical books *and* one bookend. A carton holds ten eggs *and* the cardboard. The pieces are still independent normals, so the rule from the last lesson still works: add the means and add the variances.

The i.i.d. shortcut covers only the identical group. If there are $n$ i.i.d. $N(\mu, \sigma^2)$ items plus one independent $W \sim N(m, \tau^2)$, then the total $T$ is

$$T \sim N\big(n\mu + m,\ n\sigma^2 + \tau^2\big).$$

Add the variances of every piece, and never subtract them. After that it is the same routine: standardize with the mean and standard deviation of $T$, then use $\Phi$.

---

## Example: identical items plus one extra piece
:: role=example kp=iid-normals id=iid-normals-sec3

A shelf holds $9$ books and one bookend, all independent. Each book weighs $N(150,\ 4^2)$ grams, and the bookend weighs $N(40,\ 5^2)$ grams. Find the probability that the shelf load $T$ exceeds $1403$ g. Use $\Phi(1) = 0.8413$.

**Step 1: split the load into groups.** The nine books are i.i.d., so together they are $N(9 \times 150,\ 9 \times 16) = N(1350,\ 144)$. The bookend is a separate independent piece, $N(40,\ 25)$.

**Step 2: add the pieces.** The means add and so do the variances:

$$E[T] = 1350 + 40 = 1390, \qquad \mathrm{Var}[T] = 144 + 25 = 169.$$

So $T \sim N(1390,\ 169)$ and its standard deviation is $\sqrt{169} = 13$.

**Step 3: standardize.** $z = (1403 - 1390)/13 = 1$.

**Step 4: pick the tail.** We want more than $1403$ g, an upper tail, so $P(T > 1403) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

**Step 5: interpret.** About $16\%$ of shelves carry more than $1403$ g. Notice that the bookend, one piece among ten, still added its own variance of $25$.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-3a
? A box holds $16$ candles and one lid, all independent. Each candle weighs $N(30,\ 3^2)$ g and the lid weighs $N(40,\ 5^2)$ g. Let $T$ be the total weight. Find $P(T < 507)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** The candles together are $N(16 \times 30,\ 16 \times 9) = N(480,\ 144)$. Adding the lid $N(40,\ 25)$ gives $T \sim N(520,\ 169)$, with standard deviation $13$.

**Step:** Standardize: $z = (507 - 520)/13 = -1$, so $P(T < 507) = \Phi(-1) = 1 - 0.8413 = 0.1587$.

---

:: role=check kp=iid-normals id=iid-normals-lesson-check-3b
? A load has $4$ identical bags and one container, all independent. Each bag weighs $N(10,\ 1.5^2)$ kg and the container weighs $N(12,\ 4^2)$ kg. Let $T$ be the total weight. Find $P(47 < T < 62)$. Use $\Phi(2) = 0.9772$ and $\Phi(1) = 0.8413$.

**Answer:** 0.8185
**Tolerance:** 0.001

**Solution:**
**Step:** The four bags give $N(40,\ 4 \times 2.25) = N(40,\ 9)$. Adding the container $N(12,\ 16)$ gives $T \sim N(52,\ 25)$, with standard deviation $5$.

**Step:** The limits standardize to $(47 - 52)/5 = -1$ and $(62 - 52)/5 = 2$.

**Step:** $P(47 < T < 62) = \Phi(2) - \Phi(-1) = 0.9772 - (1 - 0.8413) = 0.9772 - 0.1587 = 0.8185$.

---

# Lesson: recap
:: id=iid-normals-recap minutes=4 title="Recap: sums of i.i.d. normals"

## The sum of i.i.d. normals
:: role=tutorial kp=iid-normals

- **i.i.d.** means independent with the same distribution. If $X_i \sim N(\mu, \sigma^2)$, then $Y = X_1 + \dots + X_n \sim N(n\mu,\ n\sigma^2)$.
- The **variance** is multiplied by $n$. The standard deviation of the total is $\sigma\sqrt n$.
- For a probability, standardize with the mean and standard deviation **of the total**, $z = (y - n\mu)/(\sigma\sqrt n)$, then use $\Phi$.
- With extra independent pieces, add all the means and add all the variances.

For example, $10$ i.i.d. $N(3, 4)$ values total $N(30, 40)$, so $P(Y > 36) = 1 - \Phi(6/\sqrt{40}) = 1 - \Phi(0.95)$.
