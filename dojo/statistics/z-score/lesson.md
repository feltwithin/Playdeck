---
topic: z-score
title: The z-score
order: 272
kps:
  - key: z-score
    title: "z-scores: z = (x − μ)/σ, and solving for x, the mean or the standard deviation"
    prerequisites: [sample-variance/variance-sd-range]
---

# Lesson: full
:: id=z-score-lesson minutes=18 title="The z-score"

## How far from the mean, in standard deviations
:: role=tutorial kp=z-score

A raw number means little without its surroundings. Scoring $68$ on a quiz is great if the class averages $50$ and terrible if it averages $80$. We need a measure that says **how unusual a value is for its own data set**.

The **z-score** does that. If a data set has mean $\mu$ and standard deviation $\sigma$, the z-score of an observation $x$ is

$$z = \frac{x - \mu}{\sigma}.$$

The top, $x - \mu$, is the distance from the mean, with a sign: positive above the mean and negative below it. Dividing by $\sigma$ counts that distance in units of standard deviations. So $z = 2$ means "two standard deviations above the mean" and $z = -0.5$ means "half a standard deviation below".

- A large positive $z$: the value is high for this data set.
- $z$ close to $0$: the value is typical.
- A large negative $z$: the value is low.

If you are given the **variance** $\sigma^2$ instead of $\sigma$, take the square root first. Because $z$ has no units, z-scores let you compare values from different scales.

---

## Example: from a value to a z-score
:: role=example kp=z-score id=z-score-sec1

A machine fills bags with a mean weight of $\mu = 480$ g and a variance of $\sigma^2 = 22.5$ g$^2$. Find the z-score of a bag weighing $x = 489$ g, to $2$ decimal places.

**Step 1: recall the formula.** The z-score is $z = \dfrac{x - \mu}{\sigma}$: the distance from the mean, measured in standard deviations.

**Step 2: get $\sigma$.** We were given the variance, and the formula needs the standard deviation, so $\sigma = \sqrt{22.5} \approx 4.7434$.

**Step 3: substitute.**

$$z = \frac{489 - 480}{\sqrt{22.5}} = \frac{9}{4.7434} \approx 1.90.$$

**Step 4: interpret and check.** The bag is about $1.9$ standard deviations above the mean. The sign is positive, matching $489 > 480$, and the size is plausible: the bag is $9$ g above the mean and $\sigma$ is a bit under $5$ g.

---

:: role=check kp=z-score id=z-score-lesson-check-1a
? A data set has mean $\mu = 64$ and standard deviation $\sigma = 5$. Find the z-score of $x = 53$.

**Answer:** -2.2
**Tolerance:** 0.005

**Solution:**
**Step:** The z-score is $z = \dfrac{x - \mu}{\sigma}$, so $z = \dfrac{53 - 64}{5} = \dfrac{-11}{5} = -2.2$.
**Step:** Check: $53$ is below the mean, so $z$ is negative. It is $2.2$ standard deviations below.

---

:: role=check kp=z-score id=z-score-lesson-check-1b
? A data set has mean $\mu = 7.2$ and variance $\sigma^2 = 0.64$. Find the z-score of $x = 8.6$.

**Answer:** 1.75
**Tolerance:** 0.005

**Solution:**
**Step:** The formula needs $\sigma$, not $\sigma^2$: $\sigma = \sqrt{0.64} = 0.8$.
**Step:** $z = \dfrac{8.6 - 7.2}{0.8} = \dfrac{1.4}{0.8} = 1.75$. Check: positive, since $8.6$ is above the mean.

---

## Going backwards: from a z-score to a value
:: role=tutorial kp=z-score

Sometimes you know the z-score and want the value. Start from the definition and solve for $x$:

$$z = \frac{x - \mu}{\sigma} \quad\Longrightarrow\quad x = \mu + z\,\sigma.$$

Read it as a recipe: start at the mean and move $z$ standard deviations. For example, with $\mu = 50$ and $\sigma = 4$, the value with $z = -1.5$ is $x = 50 + (-1.5)(4) = 44$.

The same equation has four letters, $x$, $\mu$, $\sigma$ and $z$. If you know any three, you can find the fourth by solving it. That is how we find an unknown mean or an unknown standard deviation in the next examples.

---

## Example: finding the mean or the standard deviation
:: role=example kp=z-score id=z-score-sec2

A data set has standard deviation $\sigma = 2.5$ and an unknown mean $\mu$. An observation $x = 31$ has z-score $z = -1.2$. Find $\mu$.

**Step 1: recall the relation.** Between a value and its z-score, $x = \mu + z\sigma$.

**Step 2: substitute what we know.** $31 = \mu + (-1.2)(2.5) = \mu - 3$.

**Step 3: solve for the unknown.** Add $3$ to both sides: $\mu = 34$.

**Step 4: check.** A value $1.2$ standard deviations below the mean should be below the mean. $31 < 34$, and $34 - 31 = 3 = 1.2 \times 2.5$.

If instead $\sigma$ were unknown, the same equation $x = \mu + z\sigma$ would be solved for $\sigma$ by moving $\mu$ across and dividing by $z$.

---

:: role=check kp=z-score id=z-score-lesson-check-2a
? A data set has standard deviation $\sigma = 4$ and an unknown mean. An observation $x = 47$ has z-score $z = 1.5$. Find the mean.

**Answer:** 41

**Solution:**
**Step:** Use $x = \mu + z\sigma$: $47 = \mu + (1.5)(4) = \mu + 6$, so $\mu = 41$.
**Step:** Check: $47$ is above the mean $41$ by $6$, which is $1.5$ standard deviations of size $4$.

---

:: role=check kp=z-score id=z-score-lesson-check-2b
? A data set has mean $\mu = 20$ and an unknown standard deviation. An observation $x = 14$ has z-score $z = -2$. Find the standard deviation.

**Answer:** 3

**Solution:**
**Step:** Use $x = \mu + z\sigma$: $14 = 20 + (-2)\sigma$, so $-6 = -2\sigma$ and $\sigma = 3$.
**Step:** Check: $14$ is $6$ below the mean, which is $2$ standard deviations of size $3$. A standard deviation is never negative, so $3$ is sensible.

---

## Two observations, two unknowns
:: role=tutorial kp=z-score

What if both the mean and the standard deviation are unknown, but you know two observations and their z-scores? Each observation gives one equation $x = \mu + z\sigma$, and there are two unknowns, so you have a small system of equations.

The quickest way to solve it: **subtract** the two equations. The $\mu$ cancels, which leaves an equation in $\sigma$ alone:

$$x_1 - x_2 = (z_1 - z_2)\,\sigma \quad\Longrightarrow\quad \sigma = \frac{x_1 - x_2}{z_1 - z_2}.$$

Then put $\sigma$ back into either equation to get $\mu$.

---

## Example: a system for $\mu$ and $\sigma$
:: role=example kp=z-score id=z-score-sec3

A data set contains the observations $x_1 = 26$ and $x_2 = 14$, with z-scores $z_1 = 2.5$ and $z_2 = 0.5$. Find the standard deviation and the mean.

**Step 1: write one equation per observation.** Each follows $x = \mu + z\sigma$:

$$26 = \mu + 2.5\sigma, \qquad 14 = \mu + 0.5\sigma.$$

**Step 2: subtract to cancel $\mu$.** The first minus the second gives $26 - 14 = (2.5 - 0.5)\sigma$, so $12 = 2\sigma$ and $\sigma = 6$.

**Step 3: back-substitute.** From the second equation, $14 = \mu + 0.5(6) = \mu + 3$, so $\mu = 11$.

**Step 4: check both equations.** $11 + 2.5(6) = 26$ and $11 + 0.5(6) = 14$. Both agree.

---

:: role=check kp=z-score id=z-score-lesson-check-3a
? A data set contains the observations $x_1 = 30$ and $x_2 = 18$ with z-scores $z_1 = 3$ and $z_2 = 1$. Find the standard deviation.

**Answer:** 6

**Solution:**
**Step:** Subtracting $x = \mu + z\sigma$ for the two observations cancels $\mu$: $30 - 18 = (3 - 1)\sigma$, so $12 = 2\sigma$.
**Step:** So $\sigma = 6$. Check: the two values are $12$ apart and their z-scores are $2$ apart, so one unit of $z$ is $6$.

---

:: role=check kp=z-score id=z-score-lesson-check-3b
? A data set contains the observations $x_1 = 30$ and $x_2 = 18$ with z-scores $z_1 = 3$ and $z_2 = 1$. Find the mean.

**Answer:** 12

**Solution:**
**Step:** From the previous check $\sigma = 6$. Use the second equation: $18 = \mu + 1\cdot 6$, so $\mu = 12$.
**Step:** Check in the first equation: $12 + 3(6) = 30$. It agrees.

---

## Example: z-scores in context
:: role=example kp=z-score id=z-score-sec4

The mean number of emails an office worker answers in a day is $38$. One worker answered $29$ emails, and that worker's z-score is $z = -0.9$. Find the standard deviation of the number of emails.

**Step 1: name the quantities.** $\mu = 38$, $x = 29$, $z = -0.9$, and $\sigma$ is unknown. The relation to use is $x = \mu + z\sigma$.

**Step 2: substitute.** $29 = 38 + (-0.9)\sigma$.

**Step 3: solve.** Subtract $38$: $-9 = -0.9\sigma$. Divide by $-0.9$: $\sigma = 10$ emails.

**Step 4: check.** The worker is $9$ below the mean, and $9 / 10 = 0.9$ standard deviations, with a negative sign. That matches $z = -0.9$.

---

:: role=check kp=z-score id=z-score-lesson-check-4a
? The mean battery life of a phone model is $\mu = 14.2$ hours with standard deviation $\sigma = 1.6$ hours. Find the z-score of a battery that lasts $16.6$ hours.

**Answer:** 1.5

**Solution:**
**Step:** $z = \dfrac{x - \mu}{\sigma} = \dfrac{16.6 - 14.2}{1.6} = \dfrac{2.4}{1.6} = 1.5$.
**Step:** Check: it lasts longer than average, so the z-score is positive.

---

:: role=check kp=z-score id=z-score-lesson-check-4b
? A group of runners has a mean race time of $52$ minutes. One runner finished in $46$ minutes, and the runner's z-score is $-1.5$. Find the standard deviation of the times.

**Answer:** 4

**Solution:**
**Step:** Use $x = \mu + z\sigma$: $46 = 52 + (-1.5)\sigma$, so $-6 = -1.5\sigma$ and $\sigma = 4$ minutes.
**Step:** Check: $6$ minutes below the mean is $6/4 = 1.5$ standard deviations, with a negative sign.

---

# Lesson: recap
:: id=z-score-recap minutes=3 title="Recap: the z-score"

## z-scores
:: role=tutorial kp=z-score

- $z = \dfrac{x - \mu}{\sigma}$ counts how many standard deviations $x$ is above ($z > 0$) or below ($z < 0$) the mean. Take $\sqrt{\ }$ of the variance first if that is what you are given.
- The same relation solved for $x$ is $x = \mu + z\sigma$. Use it to find a value, or to solve for an unknown $\mu$ or $\sigma$.
- Two observations with known z-scores give two equations. Subtracting them gives $\sigma = \dfrac{x_1 - x_2}{z_1 - z_2}$, and then $\mu$ follows by substitution.

Example: if $\mu = 30$ and $\sigma = 8$, then $x = 42$ has $z = 1.5$, and $z = -0.25$ corresponds to $x = 28$.
