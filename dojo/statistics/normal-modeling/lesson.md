---
topic: normal-modeling
title: Modeling with the normal distribution
order: 277
kps:
  - key: normal-modeling
    title: "Deciding whether data could be normal, then using a normal model to find a probability or an unknown mean or standard deviation"
    prerequisites: [normal-distribution/standardizing, normal-percentiles/percentage-points]
---

# Lesson: full
:: id=normal-modeling-lesson minutes=20 title="Modeling with the normal distribution"

## Is a normal model sensible?
:: role=tutorial kp=normal-modeling

A normal distribution $N(\mu, \sigma^2)$ has a bell-shaped density. It is symmetric about $\mu$, and the mean, the median and the mode are all equal to $\mu$. Many real measurements look like this: people's weights, blood pressures, measurement errors and exam scores all pile up around a typical value and thin out evenly on both sides.

So before we use a normal model for a data set, we look at its **shape** (a histogram works well). A normal model is worth trying when the histogram has

- one peak, in the middle,
- two sides that mirror each other,
- thin tails that fall away smoothly.

Flat, U-shaped, two-peaked and lopsided (skewed) histograms are not normal.

One warning. Other distributions can also be bell-shaped, so a bell shape says the data **might** be normal, not that they are. Statisticians confirm it with extra checks called normality tests. The shape check is the first filter: it rules models out quickly.

---

## Example: picking the histogram that might be normal
:: role=example kp=normal-modeling id=normal-modeling-sec1

Five histograms of large data sets are shown. Which one might be normally distributed?

![Five histograms labelled A to E: one is a symmetric bell shape, the others are flat, skewed, U-shaped or two-peaked](https://posh-nightingale-269.convex.site/dojo/figures/d9743132cf920a3c.svg)

**Step 1: recall the cue.** A normal model needs a single central peak and a symmetric shape with thin tails.

**Step 2: test each histogram against that cue.**

- A leans to the right: the peak is near the left end and a long tail trails off to the right. Not symmetric.
- B leans the other way: a long tail to the left. Not symmetric.
- C is flat. It has no peak at all.
- D has one peak in the middle, the two halves mirror each other, and the bars shrink smoothly on both sides.
- E has two separate peaks.

**Step 3: answer.** Only **D** might be normal.

**Step 4: remember the limit.** Other distributions are bell-shaped too, so D is a candidate, not proof. A normality test would be the next step.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-1a
? Which histogram might be normally distributed?

![Five histograms labelled A to E: one is a symmetric bell shape, the others are flat, skewed, U-shaped or two-peaked](https://posh-nightingale-269.convex.site/dojo/figures/bab8239623c95497.svg)

1. A
2. B
3. C
4. D
5. E

**Correct:** 1

**Solution:**
**Step:** A normal model needs one central peak with two mirror-image sides and thin tails. A has exactly that.
**Step:** B decays from the left edge, C is U-shaped, D leans to the right and E is flat. None of them is symmetric about a central peak, so only A might be normal.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-1b
? The histogram of 600 measured tablet masses has one central peak, mirror-image sides and thin tails. What does this tell us?

1. The masses are certainly normal, because only a normal distribution is bell-shaped.
2. A normal model is sensible to try, but other bell-shaped distributions exist, so the shape alone does not confirm it.
3. The masses cannot be normal, because real data are never perfectly symmetric.
4. The mean of the masses must be $0$.
5. The masses are normal only if the histogram has exactly seven bars.

**Correct:** 2

**Solution:**
**Step:** The shape check can rule a normal model out, but it cannot prove one in. A symmetric single-peaked histogram says the data **might** be normal.
**Step:** Option 1 forgets that other distributions are bell-shaped too. Option 3 is too strict, since a real sample only needs to look roughly symmetric. Options 4 and 5 confuse the shape with the mean and with how many bars the histogram happens to use. Option 2 is correct.

---

## Using the model to find a probability
:: role=tutorial kp=normal-modeling

Once a normal model is accepted, a question about the real quantity becomes a normal-probability question. The routine has four moves.

1. **Name the variable and the model.** Say what $X$ measures and write $X \sim N(\mu, \sigma^2)$ with the given mean and standard deviation. Note that $\sigma^2$ is the *variance*, so a standard deviation of $4$ gives $N(\mu, 4^2)$.
2. **Write the event in terms of $X$.** For example, $P(a < X < b)$.
3. **Standardize** each endpoint with $z = \dfrac{x - \mu}{\sigma}$, rounded to $2$ decimal places so the table can be used.
4. **Express it with $\Phi$ and read the table.** Recall that $\Phi(z) = P(Z \le z)$ is a left-hand area, so
$$P(a < X < b) = \Phi(z_b) - \Phi(z_a), \qquad P(X > b) = 1 - \Phi(z_b).$$

---

## Example: a probability from a normal model
:: role=example kp=normal-modeling id=normal-modeling-sec2

The finishing times of runners in a marathon are normally distributed with mean $250$ minutes and standard deviation $30$ minutes. What is the probability that a randomly chosen runner finishes in more than $220$ but less than $265$ minutes? Part of the $\Phi$ table:

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.1$ | 0.1357 | 0.1335 | 0.1314 |
| $-1.0$ | 0.1587 | 0.1562 | 0.1539 |
| $-0.9$ | 0.1841 | 0.1814 | 0.1788 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |
| $0.6$ | 0.7257 | 0.7291 | 0.7324 |

**Step 1: name the model.** Let $X$ be a runner's finishing time in minutes. Then $X \sim N(250, 30^2)$, and we want $P(220 < X < 265)$.

**Step 2: standardize both endpoints.** Recall $z = \dfrac{x - \mu}{\sigma}$:

$$z_1 = \frac{220 - 250}{30} = -1, \qquad z_2 = \frac{265 - 250}{30} = 0.5.$$

So $P(220 < X < 265) = P(-1 < Z < 0.5)$.

**Step 3: write it with $\Phi$.** The area between two values is the left area of the upper one minus the left area of the lower one:

$$P(-1 < Z < 0.5) = \Phi(0.5) - \Phi(-1).$$

**Step 4: read the tables.** Row $-1.0$, column $0.00$ gives $\Phi(-1) = 0.1587$. Row $0.5$, column $0.00$ gives $\Phi(0.5) = 0.6915$.

**Step 5: subtract.** $0.6915 - 0.1587 = 0.5328$, so the probability is about $0.53$.

**Step 6: check.** $220$ is one standard deviation below the mean and $265$ is half a standard deviation above it, and a window that spans one and a half standard deviations around the mean holds a bit over half of the area.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-2a
? The daily step counts (in thousands) of an office's staff are normally distributed with mean $45$ and standard deviation $6$. What is the probability that a randomly chosen person's count is below $52$? Use the table below and round to $2$ decimal places.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $1.0$ | 0.8554 | 0.8577 | 0.8599 |
| $1.1$ | 0.8770 | 0.8790 | 0.8810 |
| $1.2$ | 0.8962 | 0.8980 | 0.8997 |

**Answer:** 0.88
**Tolerance:** 0.005

**Solution:**
**Step:** With $X \sim N(45, 6^2)$ we want $P(X < 52) = \Phi(z)$ where $z = \dfrac{52 - 45}{6} = 1.1667 \approx 1.17$.
**Step:** The table has row $1.1$, column $0.07$: $\Phi(1.17) = 0.8790$, so the probability is about $0.88$. Check: $52$ is a little more than one standard deviation above the mean, so a bit under $0.9$ lies to its left.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-2b
? The lifetimes of a type of bulb (in days) are normally distributed with mean $80$ and standard deviation $10$. What is the probability that a randomly chosen bulb lasts more than $63$ days? Use the table below and round to $2$ decimal places.

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-1.8$ | 0.0359 | 0.0351 | 0.0344 |
| $-1.7$ | 0.0446 | 0.0436 | 0.0427 |
| $-1.6$ | 0.0548 | 0.0537 | 0.0526 |

**Answer:** 0.96
**Tolerance:** 0.005

**Solution:**
**Step:** With $X \sim N(80, 10^2)$ we want $P(X > 63)$. The table gives left areas, so we use the complement: $P(X > 63) = 1 - \Phi(z)$ where $z = \dfrac{63 - 80}{10} = -1.7$.
**Step:** The table gives $\Phi(-1.70) = 0.0446$, so $P(X > 63) = 1 - 0.0446 = 0.9554 \approx 0.96$. Check: $63$ is well below the mean, so most bulbs last longer than that.

---

## When the mean or the spread is unknown
:: role=tutorial kp=normal-modeling

Sometimes the model has an unknown number, and the problem gives you a **percentage** that pins it down. For example: the mean is $450$, and $5\%$ of the values are below $430$. What is $\sigma$?

Recall the inverse table. If $P(X \le x) = p$, then standardizing gives
$$\Phi\!\left(\frac{x - \mu}{\sigma}\right) = p \quad\Longrightarrow\quad \frac{x - \mu}{\sigma} = \Phi^{-1}(p).$$
Read $\Phi^{-1}(p)$ from the percentage-points table, then solve the equation for the one unknown.

Two things to watch:

- The table needs a **left-hand** probability $p$. If the problem says "$10\%$ of the values are *above* $x$", then $P(X \le x) = 0.90$.
- When $\sigma$ is the unknown it sits in a denominator, so solving gives $\sigma = \dfrac{x - \mu}{\Phi^{-1}(p)}$. Both the top and the bottom are negative when $x$ is below the mean, and the signs cancel.

---

## Example: finding a standard deviation
:: role=example kp=normal-modeling id=normal-modeling-sec3

A bakery's loaves have a mean mass of $450$ g, and $5\%$ of the loaves weigh less than $430$ g. Assuming the masses are normally distributed, find the standard deviation, to $1$ decimal place. Part of the percentage-points table:

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Step 1: name the model.** Let $X$ be the mass of a loaf. Then $X \sim N(450, \sigma^2)$ with $\sigma$ unknown, and we know $P(X < 430) = 0.05$.

**Step 2: standardize.** The probability is already a left-hand area, so
$$\Phi\!\left(\frac{430 - 450}{\sigma}\right) = \Phi\!\left(\frac{-20}{\sigma}\right) = 0.05.$$

**Step 3: apply the inverse.** $\dfrac{-20}{\sigma} = \Phi^{-1}(0.05)$, and the table says $\Phi^{-1}(0.05) = -1.6449$.

**Step 4: solve for $\sigma$.** The minus signs cancel: $\dfrac{20}{\sigma} = 1.6449$, so
$$\sigma = \frac{20}{1.6449} \approx 12.16 \approx 12.2 \text{ g}.$$

**Step 5: check.** $430$ is $1.64$ standard deviations below the mean $450$, which leaves about $5\%$ to its left.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-3a
? The masses of a type of eggs are normally distributed with a standard deviation of $4$ g, and $15\%$ of the eggs weigh less than $50$ g. Find the mean mass, to $1$ decimal place. Use the table below.

| $p$ | 0.01 | 0.03 | 0.05 | 0.10 | 0.15 | 0.20 | 0.25 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | -2.3263 | -1.8808 | -1.6449 | -1.2816 | -1.0364 | -0.8416 | -0.6745 |

**Answer:** 54.1
**Tolerance:** 0.05

**Solution:**
**Step:** With $X \sim N(\mu, 4^2)$ and $P(X < 50) = 0.15$, standardizing gives $\dfrac{50 - \mu}{4} = \Phi^{-1}(0.15) = -1.0364$.
**Step:** Multiply by $4$: $50 - \mu = -4.1456$, so $\mu = 54.1456 \approx 54.1$ g. Check: only $15\%$ lie below $50$, so $50$ must be below the mean.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-3b
? The lengths of a type of rope have a mean of $60$ m, and $1\%$ of the ropes are longer than $75$ m. Assuming the lengths are normally distributed, find the standard deviation, to $1$ decimal place. Use the table below.

| $p$ | 0.900 | 0.950 | 0.975 | 0.990 | 0.995 | 0.999 | 0.9995 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 1.2816 | 1.6449 | 1.9600 | 2.3263 | 2.5758 | 3.0902 | 3.2905 |

**Answer:** 6.4
**Tolerance:** 0.05

**Solution:**
**Step:** "$1\%$ are longer than $75$" means $P(X < 75) = 0.99$, because the table needs a left-hand probability. Then $\dfrac{75 - 60}{\sigma} = \Phi^{-1}(0.99) = 2.3263$.
**Step:** Solve: $\sigma = \dfrac{15}{2.3263} \approx 6.45 \approx 6.4$ m. (The value $6.448$ rounds down to $6.4$.) Check: $75$ is $2.33$ standard deviations above the mean, which leaves about $1\%$ above it.

---

## When the unknown hides inside the interval
:: role=tutorial kp=normal-modeling

The hardest problems give a percentage for an interval **around the unknown mean**, and then ask for a different probability. The mean appears in the interval's endpoints, such as $0.9\mu$ and $1.1\mu$. The work splits into two stages.

**Stage 1: find the unknown.** The endpoints $\mu \pm c$ are the same distance from the mean, so the area outside the interval splits equally into the two tails. If $P(\mu - c < X < \mu + c) = P$, then
$$P(X < \mu + c) = \frac{1 + P}{2}.$$
Standardize the right endpoint, $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1+P}{2}$, apply $\Phi^{-1}$, and solve for $\mu$. Here $c$ is the half-width, for example $c = 0.1\mu$ for the endpoints $0.9\mu$ and $1.1\mu$.

**Stage 2: answer the question.** Now $\mu$ is known, so this is the ordinary routine again: standardize and read $\Phi$.

---

## Example: a probability when the mean is unknown
:: role=example kp=normal-modeling id=normal-modeling-sec4

The speeds of cars on a road are normally distributed with mean $\mu$ km/h and standard deviation $3$ km/h. Also, $60\%$ of the cars travel between $0.85\mu$ and $1.15\mu$ km/h. Find the percentage of cars travelling below $15$ km/h, to $1$ decimal place. Part of two tables:

| $p$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.97 | 0.99 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.8808 | 2.3263 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $-0.7$ | 0.2420 | 0.2389 | 0.2358 |
| $-0.6$ | 0.2743 | 0.2709 | 0.2676 |
| $-0.5$ | 0.3085 | 0.3050 | 0.3015 |

**Step 1: name the model.** $X \sim N(\mu, 3^2)$. We know $P(0.85\mu < X < 1.15\mu) = 0.6$, and we want $P(X < 15)$.

**Step 2: stage 1, find $\mu$.** The endpoints are $\mu - 0.15\mu$ and $\mu + 0.15\mu$, so the interval is symmetric about the mean with half-width $c = 0.15\mu$. The left area up to the right endpoint is
$$P(X < 1.15\mu) = \frac{1 + 0.6}{2} = 0.8.$$

**Step 3: standardize and invert.**
$$\Phi\!\left(\frac{0.15\mu}{3}\right) = 0.8 \quad\Longrightarrow\quad \frac{0.15\mu}{3} = \Phi^{-1}(0.8) = 0.8416.$$

**Step 4: solve.** $0.05\mu = 0.8416$, so $\mu = 16.832$.

**Step 5: stage 2, the asked probability.** Now $X \sim N(16.832, 3^2)$:
$$z = \frac{15 - 16.832}{3} = -0.61, \qquad P(X < 15) = \Phi(-0.61).$$

**Step 6: read the table.** Row $-0.6$, column $0.01$ gives $\Phi(-0.61) = 0.2709$, so about $27.1\%$ of the cars travel below $15$ km/h.

**Step 7: check.** $15$ is a bit below the mean $16.8$, so a bit under half of the cars should be slower than that.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-4a
? The pulse rates of a group are normally distributed with mean $\mu$ and standard deviation $2$. Also, $50\%$ of the group have a rate between $0.95\mu$ and $1.05\mu$ (take $\mu > 0$). Find the percentage with a rate below $25$, to $1$ decimal place. Use the two tables below.

| $p$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.97 | 0.99 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.8808 | 2.3263 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |
| $-0.9$ | 0.1660 | 0.1635 | 0.1611 |
| $-0.8$ | 0.1922 | 0.1894 | 0.1867 |

**Answer:** 16.1
**Tolerance:** 0.1

**Solution:**
**Step:** The interval $0.95\mu$ to $1.05\mu$ is symmetric about $\mu$ with half-width $0.05\mu$, so the left area up to $1.05\mu$ is $\dfrac{1 + 0.5}{2} = 0.75$. Then $\dfrac{0.05\mu}{2} = \Phi^{-1}(0.75) = 0.6745$, giving $\mu = \dfrac{0.6745 \times 2}{0.05} = 26.98$.
**Step:** Now $z = \dfrac{25 - 26.98}{2} = -0.99$ and $P(X < 25) = \Phi(-0.99) = 0.1611$, so about $16.1\%$ have a rate below $25$. Check: $25$ is a bit under one standard deviation below the mean.

---

:: role=check kp=normal-modeling id=normal-modeling-lesson-check-4b
? The ages (in years) of a fleet of buses are normally distributed with mean $\mu$ and standard deviation $4$. Also, $90\%$ of the buses are between $0.8\mu$ and $1.2\mu$ years old (take $\mu > 0$). Find the percentage of buses younger than $28$ years, to $1$ decimal place. Use the two tables below.

| $p$ | 0.75 | 0.80 | 0.85 | 0.90 | 0.95 | 0.97 | 0.99 |
|---|---|---|---|---|---|---|---|
| $\Phi^{-1}(p)$ | 0.6745 | 0.8416 | 1.0364 | 1.2816 | 1.6449 | 1.8808 | 2.3263 |

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-1.3$ | 0.0951 | 0.0934 | 0.0918 |
| $-1.2$ | 0.1131 | 0.1112 | 0.1093 |
| $-1.1$ | 0.1335 | 0.1314 | 0.1292 |

**Answer:** 11.1
**Tolerance:** 0.1

**Solution:**
**Step:** The interval is symmetric about $\mu$ with half-width $0.2\mu$, so $P(X < 1.2\mu) = \dfrac{1 + 0.9}{2} = 0.95$. Then $\dfrac{0.2\mu}{4} = \Phi^{-1}(0.95) = 1.6449$, so $\mu = \dfrac{1.6449 \times 4}{0.2} = 32.898$.
**Step:** Then $z = \dfrac{28 - 32.898}{4} = -1.22$, and $\Phi(-1.22) = 0.1112$. About $11.1\%$ of the buses are younger than $28$ years.

---

# Lesson: recap
:: id=normal-modeling-recap minutes=3 title="Recap: modeling with the normal distribution"

## Modeling with the normal distribution
:: role=tutorial kp=normal-modeling

- **Is it normal?** A normal model needs one central peak, two mirror-image sides and thin tails. A bell shape means the data *might* be normal. Confirming it takes a normality test.
- **A probability:** name $X \sim N(\mu, \sigma^2)$, standardize with $z = \dfrac{x - \mu}{\sigma}$, then use $\Phi$: $P(a < X < b) = \Phi(z_b) - \Phi(z_a)$ and $P(X > b) = 1 - \Phi(z_b)$.
- **An unknown $\mu$ or $\sigma$:** turn the given percentage into a left-hand $p = P(X \le x)$, then solve $\dfrac{x - \mu}{\sigma} = \Phi^{-1}(p)$ for the unknown.
- **The unknown inside an interval:** for $P(\mu - c < X < \mu + c) = P$, use $\Phi\!\left(\dfrac{c}{\sigma}\right) = \dfrac{1+P}{2}$ to find $\mu$, then answer the question as usual.

Example: $X \sim N(100, \sigma^2)$ with $P(X > 110) = 0.05$ means $P(X < 110) = 0.95$, so $\dfrac{10}{\sigma} = 1.6449$ and $\sigma \approx 6.1$.
