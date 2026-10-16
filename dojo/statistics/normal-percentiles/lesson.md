---
topic: normal-percentiles
title: Finding z from a probability
order: 274
kps:
  - key: percentage-points
    title: "Finding z from a probability: bisection on the Φ table, the percentage-points table and symmetry"
    prerequisites: [standard-normal-symmetry/standard-normal-symmetry]
---

# Lesson: full
:: id=normal-percentiles-lesson minutes=16 title="Finding z from a probability"

## Running the table backwards
:: role=tutorial kp=percentage-points

So far we picked a $z$ and read off the probability $\Phi(z)$. Often the question runs the other way. A scholarship goes to the top scorers, a factory rejects the lightest 5% of parts, a lab wants the cut-off that leaves 1% in a tail. Here the **probability is given** and we must find the **$z$** that produces it.

![Standard normal bell curve with the area p to the left of z shaded, so p = Phi(z)](https://posh-nightingale-269.convex.site/dojo/figures/afcbad3eb86a0f09.svg)

We are solving $\Phi(z) = p$ for $z$. The answer has a name, the **inverse** of $\Phi$:

$$\Phi(z) = p \quad\Longleftrightarrow\quad z = \Phi^{-1}(p).$$

Read $\Phi^{-1}(p)$ as "the $z$ whose left-hand area is $p$". It is the same table, read from the inside out: find the probability among the table entries, then read the $z$ from the row and column.

The catch is that the table lists only some probabilities. Suppose we want $z$ with $\Phi(z) = 0.91$.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |
| $1.3$ | 0.9082 | 0.9099 | 0.9115 |
| $1.4$ | 0.9236 | 0.9251 | 0.9265 |

The value $0.91$ is not listed, but two neighbours are: $\Phi(1.34) = 0.9099$ is just below it and $\Phi(1.35) = 0.9115$ is just above it. Since $\Phi$ only increases, the $z$ we want sits between $1.34$ and $1.35$. Taking the **midpoint** gives a good estimate. This is called **interval bisection**:

$$z \approx \frac{1.34 + 1.35}{2} = 1.345.$$

---

## Example: bisecting between two table entries
:: role=example kp=percentage-points id=percentage-points-sec1

Estimate $z$ such that $P(Z \le z) = 0.3200$. Part of the $\Phi$ table is below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.5$ | 0.2877 | 0.2843 | 0.2810 |
| $-0.4$ | 0.3228 | 0.3192 | 0.3156 |
| $-0.3$ | 0.3594 | 0.3557 | 0.3520 |

**Step 1: restate the goal.** $P(Z \le z) = \Phi(z)$, so we need the $z$ with $\Phi(z) = 0.3200$.

**Step 2: bracket the probability.** Scan the table for the two entries on either side of $0.3200$. They are $0.3192$ and $0.3228$:

$$0.3192 < 0.3200 < 0.3228.$$

**Step 3: turn the entries into $z$-values.** Row $-0.4$ and column $0.07$ is $z = -0.47$, and column $0.06$ is $z = -0.46$. So

$$\Phi(-0.47) < \Phi(z) < \Phi(-0.46).$$

The first entry is further left, so it has the smaller area. (Watch the order: with negative $z$ the column labels count *away* from zero, so a larger column means a *smaller* $z$.)

**Step 4: bisect.**

$$z \approx \frac{-0.47 + (-0.46)}{2} = -0.465.$$

**Step 5: check.** $0.32 < 0.5$, so $z$ must be negative. It is.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-1a
? Estimate $z$ such that $P(Z \le z) = 0.8740$, using interval bisection and the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $1.0$ | 0.8485 | 0.8508 | 0.8531 |
| $1.1$ | 0.8708 | 0.8729 | 0.8749 |
| $1.2$ | 0.8907 | 0.8925 | 0.8944 |

**Answer:** 1.145
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $\Phi(z) = 0.8740$. The neighbours in the table are $\Phi(1.14) = 0.8729$ and $\Phi(1.15) = 0.8749$, because $0.8729 < 0.8740 < 0.8749$.
**Step:** So $z$ lies between $1.14$ and $1.15$, and bisection gives $z \approx \dfrac{1.14 + 1.15}{2} = 1.145$.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-1b
? Estimate $z$ such that $P(Z \le z) = 0.1500$, using interval bisection and the table below.

| $z$ | 0.03 | 0.04 | 0.05 |
|---|---|---|---|
| $-1.2$ | 0.1093 | 0.1075 | 0.1056 |
| $-1.1$ | 0.1292 | 0.1271 | 0.1251 |
| $-1.0$ | 0.1515 | 0.1492 | 0.1469 |

**Answer:** -1.035
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $\Phi(z) = 0.1500$, which is below $0.5$, so $z$ is negative. The neighbours are $0.1492 = \Phi(-1.04)$ and $0.1515 = \Phi(-1.03)$, since $0.1492 < 0.1500 < 0.1515$.
**Step:** Bisect: $z \approx \dfrac{-1.04 + (-1.03)}{2} = -1.035$.

---

## The percentage-points table
:: role=tutorial kp=percentage-points

Bisection works, but it takes effort. The probabilities people ask about most (the top $5\%$, the middle $95\%$, the lowest $1\%$) come up so often that their $z$-values are printed in a **percentage-points table**. It is the $\Phi$ table turned around: the first row lists the probability $p$ and the second row lists $z = \Phi^{-1}(p)$.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

To use it, write the question in terms of $\Phi$, then look up $p$. For $P(Z \le z) = 0.990$ we have $\Phi(z) = 0.990$, so $z = \Phi^{-1}(0.990) = 2.3263$. No scanning and no bisection: the table already holds the answer.

---

## Example: reading the percentage-points table
:: role=example kp=percentage-points id=percentage-points-sec2

Find $z$ such that $P(Z \le z) = 0.70$, using the table below.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Step 1: write the ask with $\Phi$.** $P(Z \le z) = 0.70$ says $\Phi(z) = 0.70$.

**Step 2: invert.** Applying $\Phi^{-1}$ to both sides gives $z = \Phi^{-1}(0.70)$.

**Step 3: look up $p = 0.70$.** Find the column headed $0.70$. Its second-row entry is $0.5244$, so

$$z = \Phi^{-1}(0.70) = 0.5244.$$

**Step 4: check.** $p = 0.70$ is above $0.5$, so the answer must be positive, and it should be a little under $1$: the table says $\Phi(1.0) \approx 0.84$. Both hold.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-2a
? Find $z$ such that $P(Z \le z) = 0.990$, using the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 2.3263
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(Z \le z) = 0.990$ means $\Phi(z) = 0.990$, so $z = \Phi^{-1}(0.990)$.
**Step:** The column for $p = 0.990$ shows $\Phi^{-1}(0.990) = 2.3263$. Check: $0.99$ is far above $0.5$, so a $z$ well above $2$ is reasonable.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-2b
? Find $z$ such that $P(Z \le z) = 0.55$, using the table below.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Answer:** 0.1257
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(Z \le z) = 0.55$ means $\Phi(z) = 0.55$, so $z = \Phi^{-1}(0.55)$.
**Step:** The column for $p = 0.55$ gives $0.1257$. Check: $0.55$ is only a little above $0.5$, so $z$ should be a small positive number.

---

## When the probability is below one half or an upper tail
:: role=tutorial kp=percentage-points

The percentage-points table lists only $p \ge 0.5$, so every $z$ in it is positive. For any other probability we use the mirror symmetry from the last lesson, $\Phi(-a) = 1 - \Phi(a)$. There are two situations.

**A lower tail with $p < 0.5$.** If $P(Z \le z) = p$ and $p < 0.5$, then $z$ is negative. Its mirror image $-z$ is positive and has left-hand area $1 - p$, so

$$z = -\Phi^{-1}(1 - p).$$

**An upper tail.** If $P(Z > z) = q$, the area to the left of $z$ is $1 - q$, so

$$z = \Phi^{-1}(1 - q).$$

Whenever the table needs a probability that is not listed, ask: "what is the area to the left, and is it above $0.5$?" If it is below $0.5$, use $1 - p$ and flip the sign of the answer.

---

## Example: a probability below one half
:: role=example kp=percentage-points id=percentage-points-sec3

Find $z$ such that $P(Z \le z) = 0.35$, using the same table as before.

| $p$ | 0.55 | 0.60 | 0.65 | 0.70 | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 |
|---|---|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.1257 | 0.2533 | 0.3853 | 0.5244 | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 |

**Step 1: spot the problem.** $\Phi(z) = 0.35$, but $0.35$ is not in the table, and since $0.35 < 0.5$ we know $z$ is negative.

**Step 2: flip to the mirror image.** The area to the right of $z$ is $1 - 0.35 = 0.65$. By symmetry, the point $-z$ has $0.65$ of the area on its left:

$$\Phi(-z) = 1 - \Phi(z) = 0.65.$$

**Step 3: look up $0.65$.** The table gives $\Phi^{-1}(0.65) = 0.3853$, so $-z = 0.3853$.

**Step 4: flip the sign back.**

$$z = -0.3853.$$

**Step 5: check.** The answer is negative, as expected for $p < 0.5$. It is the negative of the $z$ that cuts off $65\%$, because $35\% + 65\% = 100\%$.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-3a
? Find $z$ such that $P(Z > z) = 0.05$, using the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 1.6449
**Tolerance:** 0.00005

**Solution:**
**Step:** The area to the right of $z$ is $0.05$, so the area to its left is $1 - 0.05 = 0.95$, and $\Phi(z) = 0.95$.
**Step:** The table gives $z = \Phi^{-1}(0.95) = 1.6449$. Check: a small upper tail means $z$ is well to the right of zero.

---

:: role=check kp=percentage-points id=percentage-points-lesson-check-3b
? Find $z$ such that $P(Z \le z) = 0.025$, using the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** -1.96
**Tolerance:** 0.00005

**Solution:**
**Step:** $p = 0.025$ is below $0.5$, so $z$ is negative. By symmetry, $\Phi(-z) = 1 - 0.025 = 0.975$, so $-z = \Phi^{-1}(0.975) = 1.9600$.
**Step:** Flip the sign: $z = -1.96$. Check: the lower $2.5\%$ and the upper $2.5\%$ are mirror images, so their cut-offs are $-1.96$ and $1.96$.

---

# Lesson: recap
:: id=normal-percentiles-recap minutes=3 title="Recap: finding z from a probability"

## Finding z from a probability
:: role=tutorial kp=percentage-points

- Solve $\Phi(z) = p$ with $z = \Phi^{-1}(p)$: find $p$ in the table, read off $z$.
- If $p$ falls between two table entries, take the two $z$-values that bracket it and average them (**bisection**).
- The percentage-points table lists $\Phi^{-1}(p)$ directly, for $p \ge 0.5$.
- For $p < 0.5$, use $z = -\Phi^{-1}(1 - p)$. For an upper tail $P(Z > z) = q$, use $z = \Phi^{-1}(1 - q)$.

Example: $P(Z \le z) = 0.10$ has $p < 0.5$, so $z = -\Phi^{-1}(0.90) = -1.2816$.
