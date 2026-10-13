---
topic: geometric-mean-variance
title: Mean and Variance of the Geometric Distribution
order: 213
kps:
  - key: geometric-mean-variance
    title: Mean and variance of a geometric variable
    prerequisites: [geometric-modeling/geometric-modeling, variance-of-rv/variance-of-rv]
---

# Lesson: full
:: id=geometric-mean-variance-lesson minutes=20 title="Mean and Variance of the Geometric Distribution"

## The mean and variance of a geometric variable
:: role=tutorial kp=geometric-mean-variance

If each trial succeeds with probability $p$, we expect to wait about $1/p$ trials for the first success: one success in every $6$ rolls of a die on average means about $6$ rolls. For $X \sim \text{Geom}(p)$:

$$E[X] = \frac{1}{p}, \qquad \text{Var}[X] = \frac{1-p}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{1-p}}{p}.$$

A small $p$ gives both a long expected wait and a large spread, so the variance explodes as $p \to 0$.

---

## Example: the mean
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec1

For $X \sim \text{Geom}(0.04)$, find $E[X]$.

**Step 1: recall the rule.** For a geometric variable, $E[X] = \dfrac{1}{p}$.

**Step 2: substitute.** $p = 0.04$, so $E[X] = \dfrac{1}{0.04} = 25$.

**Step 3: interpret.** A success on $4\%$ of the trials takes, on average, $25$ trials.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-1
? For $X \sim \text{Geom}\left(\dfrac18\right)$, find $E[X]$.

**Answer:** 8

**Solution:**
**Step:** Recall $E[X] = \dfrac1p$ for $X \sim \text{Geom}(p)$. Here $p = \tfrac18$, so $E[X] = \dfrac{1}{1/8} = 8$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-1b
? For $X \sim \text{Geom}(0.16)$, find $E[X]$.

**Answer:** 6.25

**Solution:**
**Step:** Recall $E[X] = \dfrac1p$. With $p = 0.16$, $E[X] = \dfrac{1}{0.16} = 6.25$. A mean need not be a whole number even though $X$ itself is.

---

## Example: the mean in context
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec2

A bag holds $2$ yellow and $16$ green beads. Beads are drawn at random, with replacement, until a yellow one appears. On average, how many draws are needed?

**Step 1: find $p$.** A success is a yellow bead. With replacement every draw has the same chance, $p = \dfrac{2}{18} = \dfrac19$.

**Step 2: model it.** Let $X$ be the number of draws until the first yellow bead, so $X \sim \text{Geom}\left(\tfrac19\right)$.

**Step 3: recall the rule and substitute.** $E[X] = \dfrac1p = \dfrac{1}{1/9} = 9$ draws.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-2
? A fair $20$-sided die is rolled until it shows a $20$. On average, how many rolls are needed?

**Answer:** 20

**Solution:**
**Step:** A success is rolling a $20$, so $p = \tfrac{1}{20}$ and the number of rolls is geometric. Recall $E[X] = 1/p$, so $E[X] = \dfrac{1}{1/20} = 20$ rolls.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-2b
? A communication symbol is corrupted with probability $0.005$, independently. On average, how many symbols are sent until the first corrupted one?

**Answer:** 200

**Solution:**
**Step:** The number of symbols until the first corruption is geometric with $p = 0.005$. Recall $E[X] = 1/p$.
**Step:** $E[X] = \dfrac{1}{0.005} = 200$ symbols.

---

## Example: the variance
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec3

For $X \sim \text{Geom}(0.25)$, find $\text{Var}[X]$.

**Step 1: recall the rule.** For a geometric variable, $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.

**Step 2: substitute.** With $p = 0.25$ we have $1 - p = 0.75$ and $p^2 = 0.0625$.

**Step 3: divide.** $\text{Var}[X] = \dfrac{0.75}{0.0625} = 12$.

**Step 4: standard deviation.** $\text{SD}[X] = \sqrt{12} \approx 3.46$, close to the mean $E[X] = 4$, a sign of how spread out waiting times are.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-3
? For $X \sim \text{Geom}(0.5)$, find $\text{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$. With $p = 0.5$: $\dfrac{0.5}{0.25} = 2$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-3b
? For $X \sim \text{Geom}(0.05)$, find $\text{Var}[X]$.

**Answer:** 380

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$. With $p = 0.05$, $1 - p = 0.95$ and $p^2 = 0.0025$.
**Step:** $\text{Var}[X] = \dfrac{0.95}{0.0025} = 380$.

---

## Example: the variance in context
:: role=example kp=geometric-mean-variance id=geometric-mean-variance-sec4

A fair $9$-sided die is rolled until it shows a $4$. Find the variance of the number of rolls.

**Step 1: find $p$.** Rolling a $4$ is the success, so $p = \dfrac19$ and $X \sim \text{Geom}\left(\tfrac19\right)$.

**Step 2: recall the rule.** $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.

**Step 3: substitute.** $1 - p = \tfrac89$ and $p^2 = \tfrac1{81}$, so

$$\text{Var}[X] = \frac{8/9}{1/81} = \frac89 \times 81 = 72.$$

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-4
? A fair $4$-sided die is rolled until it shows a $1$. Find the variance of the number of rolls.

**Answer:** 12

**Solution:**
**Step:** The success probability is $p = \tfrac14$, so $X \sim \text{Geom}\left(\tfrac14\right)$ and $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{3/4}{1/16} = \dfrac34 \times 16 = 12$.

---

:: role=check kp=geometric-mean-variance id=geometric-mean-variance-lesson-check-4b
? Beads are drawn with replacement from a bag with $3$ red beads out of $30$ until a red bead is drawn. Find the variance of the number of draws.

**Answer:** 90

**Solution:**
**Step:** The success probability is $p = \tfrac{3}{30} = 0.1$, so $X \sim \text{Geom}(0.1)$. Recall $\text{Var}[X] = \dfrac{1-p}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{0.9}{0.01} = 90$.

---

# Lesson: recap
:: id=geometric-mean-variance-recap minutes=3 title="Mean and Variance of the Geometric Distribution: recap"

## Mean and variance of a geometric variable
:: role=tutorial kp=geometric-mean-variance

$$E[X] = \frac1p, \qquad \text{Var}[X] = \frac{1-p}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{1-p}}{p}.$$

Find $p$ from the story first (a fair die and one face gives $p = \tfrac16$), then substitute.

---

## Example: mean and variance
:: role=example kp=geometric-mean-variance

A fair $10$-sided die is rolled until a $7$ shows. Then $p = 0.1$, $E[X] = 10$ rolls and $\text{Var}[X] = \dfrac{0.9}{0.01} = 90$.

