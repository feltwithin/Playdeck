---
topic: expectation-properties
title: Properties of Expectation for Discrete Random Variables
order: 184
kps:
  - key: linear-expectation
    title: Expected value of a constant, of aX and of aX + b
    prerequisites: [mean-and-variance-of-rv/expected-value]
    from: [linear-functions-of-rv]
---

# Lesson: full
:: id=expectation-properties-lesson minutes=20 title="Properties of Expectation for Discrete Random Variables"

## Constants
:: role=tutorial kp=linear-expectation

A constant never varies, so the average of a constant is that constant. For any constant $a$:

$$E[a] = a.$$

---

## Example: the mean of a constant
:: role=example kp=linear-expectation id=linear-expectation-sec1

Let $k = 4$ be a constant. Find $E[2k + 1]$.

**Plan.** The number $k$ is fixed, so $2k + 1$ is just a fixed number, with no randomness left.

**The value.** $2k + 1 = 2(4) + 1 = 9$.

**The answer.** The expected value of a constant is itself, so $E[9] = 9$.

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-1
? Let $c = 3$ be a constant. Find $E[c^2 - 1]$.

**Answer:** 8

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. The expression $c^2 - 1 = 3^2 - 1 = 8$ is a fixed number, with nothing random in it.
**Step:** The expected value of a constant is that constant, so $E[8] = 8$.

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-1b
? Let $k = 6$ be a constant. Find $E[3k - 7]$.

**Answer:** 11

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. Since $k$ is fixed, $3k - 7 = 3(6) - 7 = 11$ is a fixed number, so nothing random is left.
**Step:** The expected value of a constant is that constant, so $E[11] = 11$.

---

## Scaling a random variable
:: role=tutorial kp=linear-expectation

If every value of $X$ is multiplied by a constant $a$, the average is multiplied by $a$ too, and the constant factors out of the sum:

$$E[aX] = \sum a x\, f(x) = a \sum x\, f(x) = a\,E[X].$$

---

## Example: the mean of $aX$
:: role=example kp=linear-expectation id=linear-expectation-sec2

The number $X$ of failed units in a small batch has this PMF.

| $x$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $f(x)$ | 0.1 | 0.4 | 0.3 | 0.2 |

Each failed unit costs $\$5$ to replace. Find the expected cost, $E[5X]$.

**Plan.** The scaling rule says $E[5X] = 5E[X]$, so we need $E[X]$ first.

**The mean.** $E[X] = 0(0.1) + 1(0.4) + 2(0.3) + 3(0.2) = 0.4 + 0.6 + 0.6 = 1.6$.

**Scale it.** $E[5X] = 5(1.6) = 8$.

The expected cost is $\$8$. We could have multiplied every value by $5$ first and then averaged, and we would get the same $8$. The rule just saves work.

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-2
? $E[X] = 2$. Find $E[-3X]$.

**Answer:** -6

**Solution:**
**Step:** Recall the scaling rule $E[aX] = a\,E[X]$. The scaling rule holds for negative constants too, so $E[-3X] = -3\,E[X]$.
**Step:** Substitute the given mean: $E[-3X] = -3(2) = -6$. The sign of the factor carries through to the answer.

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-2b
? $X$ has this PMF.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.5 | 0.25 | 0.25 |

Find $E[4X]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$ and the mean $E[X] = \sum x f(x)$. First the mean: $E[X] = 1(0.5) + 2(0.25) + 3(0.25) = 0.5 + 0.5 + 0.75 = 1.75$.
**Step:** Then scale it: $E[4X] = 4(1.75) = 7$.

---

## Scaling and shifting
:: role=tutorial kp=linear-expectation

A shift by $b$ adds $b$ to every value, so it adds $b$ to the average. Together with scaling:

$$E[aX + b] = a\,E[X] + b.$$

---

## Example: the mean of $aX + b$
:: role=example kp=linear-expectation id=linear-expectation-sec3

If $E[X] = 4$, find $E[3 - 2X]$.

**Plan.** Write the expression in the form $aX + b$, so that we can see $a$ and $b$ clearly.

**Identify.** $3 - 2X = (-2)X + 3$, so $a = -2$ and $b = 3$. The minus sign belongs to $a$.

**Apply.**

$$E[3 - 2X] = -2\,E[X] + 3 = -2(4) + 3 = -8 + 3 = -5.$$

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-3
? $E[X] = \tfrac13$. Find $E[6X + 1]$.

**Answer:** 3

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$. Here $a = 6$ and $b = 1$, so $E[6X + 1] = 6\,E[X] + 1$.
**Step:** Substitute the mean: $6\left(\tfrac13\right) + 1 = 2 + 1 = 3$.

---

:: role=check kp=linear-expectation id=linear-functions-of-rv-lesson-check-3b
? $E[X] = 6$. Find $E\left[10 - \tfrac12 X\right]$.

**Answer:** 7

**Solution:**
**Step:** Recall the rule $E[aX + b] = a\,E[X] + b$. Write it as $-\tfrac12 X + 10$, so $a = -\tfrac12$ and $b = 10$.
**Step:** $E = -\tfrac12(6) + 10 = -3 + 10 = 7$.

---

# Lesson: recap
:: id=expectation-properties-recap minutes=3 title="Properties of expectation: recap"

## The rules
:: role=tutorial kp=linear-expectation

$E[a] = a$ for a constant, $E[aX] = a\,E[X]$, and $E[aX + b] = a\,E[X] + b$. Scaling multiplies the mean, and a shift adds to it.

---

## Example: a linear change
:: role=example kp=linear-expectation

If $E[X] = 1.1$ and $Y = 2X + 3$, then $E[Y] = 2(1.1) + 3 = 5.2$.
