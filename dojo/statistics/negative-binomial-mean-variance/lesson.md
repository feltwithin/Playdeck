---
topic: negative-binomial-mean-variance
title: Mean and Variance of the Negative Binomial Distribution
order: 216
kps:
  - key: negative-binomial-mean-variance
    title: Mean and variance of a negative binomial variable
    prerequisites: [negative-binomial-modeling/negative-binomial-modeling, geometric-mean-variance/geometric-mean-variance]
---

# Lesson: full
:: id=negative-binomial-mean-variance-lesson minutes=20 title="Mean and Variance of the Negative Binomial Distribution"

## The mean and variance of a negative binomial variable
:: role=tutorial kp=negative-binomial-mean-variance

Waiting for $r$ successes is the same as waiting for the first success, then the next, and so on $r$ times. Each wait is a geometric variable, so a negative binomial variable is the **sum of $r$ independent geometric variables**. Their means add, and, because they are independent, so do their variances. For $X \sim \text{NB}(r, p)$:

$$E[X] = \frac{r}{p}, \qquad \text{Var}[X] = \frac{r(1-p)}{p^{2}}, \qquad \text{SD}[X] = \frac{\sqrt{r(1-p)}}{p}.$$

These are just $r$ times the geometric mean $1/p$ and variance $(1-p)/p^2$. For $r = 1$ they reduce to the geometric formulas.

---

## Example: the mean
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec1

For $X \sim \text{NB}(5, 0.25)$, find $E[X]$.

**Step 1: recall the rule.** $E[X] = \dfrac{r}{p}$, which is $r$ geometric waits of mean $1/p$ each.

**Step 2: substitute.** $r = 5$ and $p = 0.25$, so $E[X] = \dfrac{5}{0.25} = 20$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-1
? For $X \sim \text{NB}\left(6, \dfrac13\right)$, find $E[X]$.

**Answer:** 18

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$. With $r = 6$ and $p = \tfrac13$, $E[X] = \dfrac{6}{1/3} = 18$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-1b
? For $X \sim \text{NB}(9, 0.45)$, find $E[X]$.

**Answer:** 20

**Solution:**
**Step:** Recall $E[X] = \dfrac{r}{p}$. With $r = 9$ and $p = 0.45$, $E[X] = \dfrac{9}{0.45} = 20$.

---

## Example: the mean in context
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec2

A fair $8$-sided die is rolled until the number $8$ has appeared $4$ times. What is the expected number of rolls?

**Step 1: model it.** A success is rolling an $8$, so $p = \tfrac18$, and we wait for $r = 4$ successes. So $X \sim \text{NB}\left(4, \tfrac18\right)$.

**Step 2: recall the rule and substitute.** $E[X] = \dfrac{r}{p} = \dfrac{4}{1/8} = 32$ rolls.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-2
? About $10\%$ of the bolts in a crate are defective. On average, how many bolts must be inspected to find $5$ defective ones?

**Answer:** 50

**Solution:**
**Step:** A success is a defective bolt with $p = 0.1$, and we wait for $r = 5$ of them, so $X \sim \text{NB}(5, 0.1)$. Recall $E[X] = r/p$.
**Step:** $E[X] = \dfrac{5}{0.1} = 50$ bolts.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-2b
? A fair coin is tossed until $7$ heads have appeared. What is the expected number of tosses?

**Answer:** 14

**Solution:**
**Step:** A head has probability $p = 0.5$ and we wait for $r = 7$ heads, so $X \sim \text{NB}(7, 0.5)$ and $E[X] = r/p = \dfrac{7}{0.5} = 14$ tosses.

---

## Example: the variance
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec3

For $X \sim \text{NB}(5, 0.2)$, find $\text{Var}[X]$.

**Step 1: recall the rule.** $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$, which is $r$ times the geometric variance $\dfrac{1-p}{p^2}$.

**Step 2: substitute.** $r = 5$, $1 - p = 0.8$ and $p^2 = 0.04$.

**Step 3: compute.**

$$\text{Var}[X] = \frac{5 \times 0.8}{0.04} = \frac{4}{0.04} = 100.$$

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-3
? For $X \sim \text{NB}(2, 0.4)$, find $\text{Var}[X]$.

**Answer:** 7.5

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$. With $r = 2$ and $p = 0.4$: $\dfrac{2 \times 0.6}{0.16} = \dfrac{1.2}{0.16} = 7.5$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-3b
? For $X \sim \text{NB}(8, 0.5)$, find $\text{Var}[X]$.

**Answer:** 16

**Solution:**
**Step:** Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$. With $r = 8$ and $p = 0.5$: $\dfrac{8 \times 0.5}{0.25} = \dfrac{4}{0.25} = 16$.

---

## Example: the variance in context
:: role=example kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-sec4

A fair die is rolled until the number $6$ has appeared $5$ times. Find the variance of the number of rolls.

**Step 1: model it.** A success is a six, $p = \tfrac16$, and $r = 5$, so $X \sim \text{NB}\left(5, \tfrac16\right)$.

**Step 2: recall the rule.** $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.

**Step 3: substitute.** $1 - p = \tfrac56$ and $p^2 = \tfrac1{36}$:

$$\text{Var}[X] = \frac{5\times\tfrac56}{\tfrac1{36}} = 5 \times \frac56 \times 36 = 150.$$

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-4
? A fair coin is tossed until $12$ heads have appeared. Find the variance of the number of tosses.

**Answer:** 24

**Solution:**
**Step:** $X \sim \text{NB}(12, 0.5)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$, so $\text{Var}[X] = \dfrac{12\times 0.5}{0.25} = \dfrac{6}{0.25} = 24$.

---

:: role=check kp=negative-binomial-mean-variance id=negative-binomial-mean-variance-lesson-check-4b
? A $4\%$ defect rate holds on a production line. Items are inspected until the $3$rd defective one is found. Find the variance of the number of items inspected.

**Answer:** 1800

**Solution:**
**Step:** A success is a defect with $p = 0.04$, and $r = 3$, so $X \sim \text{NB}(3, 0.04)$. Recall $\text{Var}[X] = \dfrac{r(1-p)}{p^{2}}$.
**Step:** $\text{Var}[X] = \dfrac{3 \times 0.96}{0.0016} = \dfrac{2.88}{0.0016} = 1800$.

---

# Lesson: recap
:: id=negative-binomial-mean-variance-recap minutes=3 title="Mean and Variance of the Negative Binomial Distribution: recap"

## Mean and variance of a negative binomial variable
:: role=tutorial kp=negative-binomial-mean-variance

$X$ is a sum of $r$ independent geometric waits, so

$$E[X] = \frac{r}{p}, \qquad \text{Var}[X] = \frac{r(1-p)}{p^{2}}.$$

---

## Example: mean and variance
:: role=example kp=negative-binomial-mean-variance

A fair coin is tossed until $4$ heads appear. $X \sim \text{NB}(4, 0.5)$, so $E[X] = \dfrac{4}{0.5} = 8$ tosses and $\text{Var}[X] = \dfrac{4 \times 0.5}{0.25} = 8$.
