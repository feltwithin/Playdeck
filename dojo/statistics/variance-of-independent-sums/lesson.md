---
topic: variance-of-independent-sums
title: Variance of sums of independent random variables
order: 361
kps:
  - key: variance-of-independent-sums
    title: "For independent X and Y, Var[aX + bY] = a²Var[X] + b²Var[Y], so variances add for sums and for differences"
    prerequisites: [expectation-of-sums/expectation-of-sums, independence-discrete/independence-discrete, variance-properties/linear-functions-of-rv]
---

# Lesson: full
:: id=variance-of-independent-sums-lesson minutes=18 title="Variance of sums of independent random variables"

## Variances add
:: role=tutorial kp=variance-of-independent-sums

Means add for every sum. Variances do not always. When $X$ and $Y$ are **independent**, the spreads combine in a simple way:

$$\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y].$$

The same holds for a difference:

$$\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y].$$

**Watch the minus sign.** Subtracting $Y$ does not subtract its variance. The variation in $Y$ still makes the difference less predictable, so it adds to the spread.

Here is why. In general $\mathrm{Var}[X \pm Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] \pm 2\,\mathrm{Cov}(X, Y)$, and independent variables have zero covariance, so the extra term vanishes. Independence is therefore a condition of the rule, so check that it is given before you use it.

---

## Example: a difference
:: role=example kp=variance-of-independent-sums id=variance-of-independent-sums-sec1

$X$ and $Y$ are independent with $\mathrm{Var}[X] = 7$ and $\mathrm{Var}[Y] = 3$. Find $\mathrm{Var}[X - Y]$.

**Step 1: check the condition.** The variables are independent, so $\mathrm{Var}[X \pm Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$ applies.

**Step 2: note the sign.** The expression is a difference, but the rule is the same for $+$ and $-$. The variances are added.

**Step 3: substitute.** $\mathrm{Var}[X - Y] = 7 + 3 = 10$.

**Step 4: check.** The result is larger than either variance on its own. A negative or smaller result, such as $7 - 3 = 4$, would be impossible for a spread of a combination of two independent quantities.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-1a
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 6$ and $\mathrm{Var}[Y] = 9$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 15

**Solution:**
**Step:** For independent variables, $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. Independence is given, so the rule applies.

**Step:** $\mathrm{Var}[X + Y] = 6 + 9 = 15$.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-1b
? $X$ and $Y$ are independent with $\mathrm{SD}[X] = 2$ and $\mathrm{SD}[Y] = 3$. Find $\mathrm{SD}[X - Y]$. Round to $3$ decimal places.

**Answer:** 3.606
**Tolerance:** 0.001

**Solution:**
**Step:** Standard deviations do not add; variances do. First convert: $\mathrm{Var}[X] = 2^2 = 4$ and $\mathrm{Var}[Y] = 3^2 = 9$.

**Step:** For a difference of independent variables, $\mathrm{Var}[X - Y] = 4 + 9 = 13$, so $\mathrm{SD}[X - Y] = \sqrt{13} \approx 3.606$.

---

## Scaled combinations
:: role=tutorial kp=variance-of-independent-sums

You know that $\mathrm{Var}[aX] = a^2\mathrm{Var}[X]$: a constant multiplier is squared, because variance is measured in squared units. Combine this with the sum rule. For independent $X$ and $Y$ and constants $a$ and $b$,

$$\mathrm{Var}[aX + bY] = a^2\,\mathrm{Var}[X] + b^2\,\mathrm{Var}[Y].$$

A negative constant disappears when squared, so $\mathrm{Var}[aX - bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$ too. A constant added at the end shifts the values but does not change the spread, so it contributes nothing. For $n$ mutually independent variables,

$$\mathrm{Var}\Big[\sum_{i=1}^n a_iX_i\Big] = \sum_{i=1}^n a_i^2\,\mathrm{Var}[X_i].$$

---

## Example: a scaled difference
:: role=example kp=variance-of-independent-sums id=variance-of-independent-sums-sec2

$X$ and $Y$ are independent with $\mathrm{Var}[X] = 5$ and $\mathrm{Var}[Y] = 4$. Find $\mathrm{Var}[3X - 2Y]$.

**Step 1: recall the rule.** For independent $X$ and $Y$, $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$. Here $a = 3$ and $b = -2$.

**Step 2: square the constants.** $a^2 = 9$ and $b^2 = (-2)^2 = 4$. The minus sign has gone.

**Step 3: substitute.** $\mathrm{Var}[3X - 2Y] = 9(5) + 4(4) = 45 + 16 = 61$.

**Step 4: check.** The result is positive and larger than $9 \times 5 = 45$, as it must be, since the second term only adds.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-2a
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 2$ and $\mathrm{Var}[Y] = 10$. Find $\mathrm{Var}[5X + Y]$.

**Answer:** 60

**Solution:**
**Step:** The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$, with $a = 5$ and $b = 1$.

**Step:** $\mathrm{Var}[5X + Y] = 25(2) + 1(10) = 50 + 10 = 60$.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-2b
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 6$ and $\mathrm{Var}[Y] = 3$. Find $\mathrm{Var}[2X - 4Y - 3]$.

**Answer:** 72

**Solution:**
**Step:** A constant added at the end shifts every value equally, so it does not change the spread. The $-3$ drops out, and we need $\mathrm{Var}[2X - 4Y]$ with $a = 2$ and $b = -4$.

**Step:** $\mathrm{Var}[2X - 4Y] = 2^2(6) + (-4)^2(3) = 24 + 48 = 72$.

---

## Variances from pmfs and moments
:: role=tutorial kp=variance-of-independent-sums

Often the variances are not given. A problem may give raw moments $E[X]$ and $E[X^2]$, or a pmf. Use the computational formula first:

$$\mathrm{Var}[X] = E[X^2] - E[X]^2.$$

Find the variance of each variable separately, then combine them with the scaled-sum rule. Do not apply the rule to the second moments directly: it is for variances only.

---

## Example: from raw moments
:: role=example kp=variance-of-independent-sums id=variance-of-independent-sums-sec3

$X$ and $Y$ are independent with $E[X] = 3$, $E[X^2] = 11$, $E[Y] = 2$ and $E[Y^2] = 8$. Find $\mathrm{Var}[4X - 3Y]$.

**Step 1: the plan.** The combination rule needs $\mathrm{Var}[X]$ and $\mathrm{Var}[Y]$. We have moments, so we convert them with $\mathrm{Var}[W] = E[W^2] - E[W]^2$.

**Step 2: variance of $X$.** $\mathrm{Var}[X] = 11 - 3^2 = 2$.

**Step 3: variance of $Y$.** $\mathrm{Var}[Y] = 8 - 2^2 = 4$.

**Step 4: combine.** Independence is given, so $\mathrm{Var}[4X - 3Y] = 16(2) + 9(4) = 32 + 36 = 68$.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-3a
? $X$ and $Y$ are independent with $E[X] = 4$, $E[X^2] = 19$, $E[Y] = 1$ and $E[Y^2] = 5$. Find $\mathrm{Var}[2X + Y]$.

**Answer:** 16

**Solution:**
**Step:** Convert moments to variances: $\mathrm{Var}[X] = 19 - 4^2 = 3$ and $\mathrm{Var}[Y] = 5 - 1^2 = 4$.

**Step:** Independence is given, so $\mathrm{Var}[2X + Y] = 4(3) + 1(4) = 12 + 4 = 16$.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-3b
? $X$ and $Y$ are independent with the pmfs below. Find $\mathrm{Var}[3X - Y]$.

$$\begin{array}{c|cc} x & 0 & 2 \\ \hline f(x) & 0.5 & 0.5 \end{array} \qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f(y) & 0.25 & 0.75 \end{array}$$

**Answer:** 9.75

**Solution:**
**Step:** For each variable, compute $E[W]$ and $E[W^2]$ from the pmf. $E[X] = 1$ and $E[X^2] = 0(0.5) + 4(0.5) = 2$, so $\mathrm{Var}[X] = 2 - 1 = 1$. $E[Y] = 0.25 + 2.25 = 2.5$ and $E[Y^2] = 0.25 + 6.75 = 7$, so $\mathrm{Var}[Y] = 7 - 6.25 = 0.75$.

**Step:** $\mathrm{Var}[3X - Y] = 9(1) + 1(0.75) = 9.75$.

---

## Stacking independent parts
:: role=tutorial kp=variance-of-independent-sums

The rule explains why errors from independent sources pile up the way they do. If a part is made of several independent pieces, such as stacked layers in a thickness or a cost built from separate items, the **variances** of the pieces add. Standard deviations then come last, as $\mathrm{SD} = \sqrt{\mathrm{Var}}$. That is why the total SD is smaller than the sum of the SDs: for pieces with $\mathrm{SD}$ $0.3$ and $0.4$ the total is $\sqrt{0.09 + 0.16} = 0.5$, not $0.7$.

---

## Example: stacked tolerances
:: role=example kp=variance-of-independent-sums id=variance-of-independent-sums-sec4

Three layers are stacked to make a plate. Their thicknesses are independent with standard deviations $0.02$ mm, $0.03$ mm and $0.06$ mm. Find the standard deviation of the total thickness.

**Step 1: model it.** Let $T = L_1 + L_2 + L_3$, where the layers are independent. The variances of independent terms add.

**Step 2: convert each SD to a variance.** $0.02^2 = 0.0004$, $0.03^2 = 0.0009$ and $0.06^2 = 0.0036$.

**Step 3: add.** $\mathrm{Var}[T] = 0.0004 + 0.0009 + 0.0036 = 0.0049$.

**Step 4: take the root.** $\mathrm{SD}[T] = \sqrt{0.0049} = 0.07$ mm. Adding the SDs directly would give $0.11$, which overstates the spread.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-4a
? Two independent parts are joined end to end. Their lengths have standard deviations $0.3$ cm and $0.4$ cm. Find the standard deviation of the total length.

**Answer:** 0.5

**Solution:**
**Step:** Independent variances add, so first square the SDs: $0.3^2 = 0.09$ and $0.4^2 = 0.16$.

**Step:** $\mathrm{Var} = 0.09 + 0.16 = 0.25$, so $\mathrm{SD} = \sqrt{0.25} = 0.5$ cm.

---

:: role=check kp=variance-of-independent-sums id=variance-of-independent-sums-lesson-check-4b
? An inspector's cost is $C = 3X + 2Y$ dollars, where $X$ and $Y$ are independent with $\mathrm{SD}[X] = 1$ and $\mathrm{SD}[Y] = 2$. Find $\mathrm{SD}[C]$.

**Answer:** 5

**Solution:**
**Step:** Convert to variances, $\mathrm{Var}[X] = 1$ and $\mathrm{Var}[Y] = 4$, then use $\mathrm{Var}[3X + 2Y] = 9(1) + 4(4) = 9 + 16 = 25$.

**Step:** $\mathrm{SD}[C] = \sqrt{25} = 5$ dollars.

---

# Lesson: recap
:: id=variance-of-independent-sums-recap minutes=3 title="Recap: variance of independent sums"

## Variance of independent combinations
:: role=tutorial kp=variance-of-independent-sums

For **independent** $X_1, \dots, X_n$:

$$\mathrm{Var}\Big[\sum a_iX_i\Big] = \sum a_i^2\,\mathrm{Var}[X_i].$$

- Squared constants, so a minus sign makes no difference: variances add for sums and for differences.
- A constant added at the end changes nothing.
- Get each $\mathrm{Var}$ from $E[X^2] - E[X]^2$ or a pmf first. Add variances, then root for an SD.

For example, independent $X$ and $Y$ with variances $3$ and $2$ give $\mathrm{Var}[2X - Y] = 4(3) + 1(2) = 14$.
