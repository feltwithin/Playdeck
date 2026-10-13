---
topic: variance-properties
title: Properties of Variance for Discrete Random Variables
order: 186
kps:
  - key: linear-functions-of-rv
    title: Variance of a constant, of aX and of aX + b
    prerequisites: [variance-of-rv/variance-of-rv, expectation-properties/linear-expectation]
---

# Lesson: full
:: id=variance-properties-lesson minutes=20 title="Properties of Variance for Discrete Random Variables"

## The variance of a constant
:: role=tutorial kp=linear-functions-of-rv

A constant never varies. Every value equals the mean, so every squared distance from the mean is $0$, and so is their average. For any constant $a$:

$$\operatorname{Var}[a] = 0.$$

---

## Example: the variance of a constant
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec2

Let $k = 4$ be a constant. Find $\operatorname{Var}[2k + 1]$.

**Plan.** Again $2k + 1 = 9$ is a fixed number. The variance measures how far a quantity strays from its mean, and a constant never strays.

**The answer.** $\operatorname{Var}[9] = 0$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-6
? Let $k = 5$ be a constant. Find $\operatorname{Var}[k^2 + 7]$.

**Answer:** 0

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. The expression $k^2 + 7 = 32$ is a fixed number, so it never varies.
**Step:** A constant has no spread, so $\operatorname{Var}[32] = 0$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-6b
? Let $k = 2$ be a constant. Find $\operatorname{Var}[3k - 1]$.

**Answer:** 0

**Solution:**
**Step:** Recall that a constant $c$ never varies: $E[c] = c$ and $\operatorname{Var}[c] = 0$. Since $k$ is fixed, $3k - 1 = 5$ is a fixed number, with no randomness in it.
**Step:** A constant has no spread around its mean, so $\operatorname{Var}[5] = 0$.

---

## The variance of $aX$ and $aX + b$
:: role=tutorial kp=linear-functions-of-rv

Scaling stretches the distribution, and distances grow by the factor $|a|$. The variance averages *squared* distances, so it grows by $a^2$:

$$\operatorname{Var}[aX] = a^2 \operatorname{Var}[X].$$

A shift slides every value by the same amount and leaves the distances between values alone, so it does not change the spread:

$$\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X].$$

The shift $b$ drops out, and so does the sign of $a$, because $a^2$ is never negative. Compare with the mean, where both $a$ and $b$ matter.

---

## Example: the variance of $aX$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec5

$X$ has this PMF and $E[X] = 2$.

| $x$ | 1 | 2 | 3 |
|---|---|---|---|
| $f(x)$ | 0.3 | 0.4 | 0.3 |

Find $\operatorname{Var}[-4X]$.

**Plan.** The scaling rule gives $\operatorname{Var}[-4X] = (-4)^2 \operatorname{Var}[X]$, so we need $\operatorname{Var}[X]$.

**The variance of $X$.** Use the shortcut. $E[X^2] = 1(0.3) + 4(0.4) + 9(0.3) = 0.3 + 1.6 + 2.7 = 4.6$. Then $\operatorname{Var}[X] = 4.6 - 2^2 = 0.6$.

**Scale it.** $(-4)^2 = 16$, so $\operatorname{Var}[-4X] = 16(0.6) = 9.6$.

The answer is positive even though the factor is negative.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-4
? $\operatorname{Var}[X] = 5$. Find $\operatorname{Var}[3X]$.

**Answer:** 45

**Solution:**
**Step:** Recall the scaling rule for the variance, $\operatorname{Var}[aX] = a^2 \operatorname{Var}[X]$. The factor $3$ comes out squared, so $\operatorname{Var}[3X] = 3^2 \operatorname{Var}[X]$.
**Step:** Substitute the given variance: $9 \cdot 5 = 45$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-4b
? $X$ equals $0$ or $2$ with probability $0.5$ each, and $E[X] = 1$. Find $\operatorname{Var}[6X]$.

**Answer:** 36

**Solution:**
**Step:** Recall $\operatorname{Var}[X] = E[X^2] - (E[X])^2$ and $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. First, $E[X^2] = 0(0.5) + 4(0.5) = 2$, so $\operatorname{Var}[X] = 2 - 1^2 = 1$.
**Step:** The factor $6$ comes out squared, so $\operatorname{Var}[6X] = 36 \cdot 1 = 36$.

---

## Example: the variance of $aX + b$
:: role=example kp=linear-functions-of-rv id=linear-functions-of-rv-sec6

If $\operatorname{Var}[X] = 7$, find $\operatorname{Var}[2 - 3X]$.

**Plan.** Write $2 - 3X = (-3)X + 2$, so $a = -3$ and $b = 2$. Only $a$ matters for the variance.

**Apply.**

$$\operatorname{Var}[2 - 3X] = (-3)^2 \operatorname{Var}[X] = 9(7) = 63.$$

The $+2$ vanished: sliding all values by $2$ changes where the distribution sits, but not how wide it is.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-5
? $\operatorname{Var}[X] = 2.5$. Find $\operatorname{Var}[4X + 9]$.

**Answer:** 40

**Solution:**
**Step:** Recall the variance rule $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. Here $a = 4$ and $b = 9$. Only $a$ affects the variance, and it enters squared.
**Step:** $\operatorname{Var}[4X + 9] = 16(2.5) = 40$.

---

:: role=check kp=linear-functions-of-rv id=linear-functions-of-rv-lesson-check-5b
? $\operatorname{Var}[X] = 12$. Find $\operatorname{Var}\left[5 - \tfrac12 X\right]$.

**Answer:** 3

**Solution:**
**Step:** Recall the variance rule $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. Write it as $-\tfrac12 X + 5$, so $a = -\tfrac12$. The $5$ does not affect the variance.
**Step:** $\left(-\tfrac12\right)^2 = \tfrac14$, so the variance is $\tfrac14(12) = 3$.

---

# Lesson: recap
:: id=variance-properties-recap minutes=3 title="Properties of variance: recap"

## The rules
:: role=tutorial kp=linear-functions-of-rv

$\operatorname{Var}[a] = 0$ for a constant, and $\operatorname{Var}[aX + b] = a^2 \operatorname{Var}[X]$. The shift $b$ drops out, and the sign of $a$ does not matter because it is squared.

---

## Example: a linear change
:: role=example kp=linear-functions-of-rv

For $Y = 2X + 3$: $E[Y] = 2(1.1) + 3 = 5.2$ and $\operatorname{Var}[Y] = 2^2(0.49) = 1.96$.