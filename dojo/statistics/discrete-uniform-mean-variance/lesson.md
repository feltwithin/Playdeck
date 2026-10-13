---
topic: discrete-uniform-mean-variance
title: Mean and Variance of the Discrete Uniform Distribution
order: 192
kps:
  - key: discrete-uniform-mean-variance
    title: Mean and variance of a discrete uniform variable
    prerequisites: [discrete-uniform/discrete-uniform, variance-properties/linear-functions-of-rv]
---

# Lesson: full
:: id=discrete-uniform-mean-variance-lesson minutes=20 title="Mean and Variance of the Discrete Uniform Distribution"

## The mean and variance of a uniform variable
:: role=tutorial kp=discrete-uniform-mean-variance

Take $X \sim U\{a, a+1, \dots, b\}$, every integer from $a$ to $b$. Let $n = |S| = b - a + 1$.

**The mean.** The values are spread evenly, so the PMF balances at its middle:

$$E[X] = \frac{a + b}{2}.$$

Why? Pair the smallest and largest values: $a + b$. Pair the second smallest and second largest: $(a+1) + (b-1) = a + b$ again. Every pair adds to $a + b$, so the average of the values is $\dfrac{a+b}{2}$, the midpoint of the list.

**The variance.**

$$\operatorname{Var}[X] = \frac{n^2 - 1}{12}, \qquad n = b - a + 1.$$

Notice that it depends only on $n$, the number of values, not on where they sit. That makes sense: moving every value up by $c$ shifts the mean by $c$ but leaves the spread unchanged, since $\operatorname{Var}[X + c] = \operatorname{Var}[X]$. So $U\{1, 2, 3\}$ and $U\{101, 102, 103\}$ have the same variance.

Check the formula on $U\{1, 2, 3\}$. The mean is $2$, $E[X^2] = \dfrac{1 + 4 + 9}{3} = \dfrac{14}{3}$, so $\operatorname{Var}[X] = \dfrac{14}{3} - 4 = \dfrac{2}{3}$. The formula gives $\dfrac{3^2 - 1}{12} = \dfrac{8}{12} = \dfrac23$. ✓.

The standard deviation is $\sigma = \sqrt{\operatorname{Var}[X]}$. If a decimal is asked for, take the square root first and round only at the end.

---

## Example: the mean
:: role=example kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-sec1

A test fixture has $24$ slots numbered $1$ to $24$, and one is chosen at random. What is the expected slot number?

**Step 1: the model.** The choice is finite and equally likely, so $X \sim U\{1, 2, \dots, 24\}$ with $a = 1$ and $b = 24$.

**Step 2: apply the formula.**

$$E[X] = \frac{a + b}{2} = \frac{1 + 24}{2} = 12.5.$$

**Step 3: interpret.** The mean is the midpoint of the list. It is not a slot number, which is fine: it is the long-run average of many draws.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-1
? An 8-bit ADC code is equally likely to be any integer from $0$ to $255$. Find the expected code.

**Answer:** 127.5

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $E(X) = \dfrac{a + b}{2}$ and $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. The code is $X \sim U\{0, 1, \dots, 255\}$, so $a = 0$ and $b = 255$.
**Step:** $E[X] = \dfrac{0 + 255}{2} = 127.5$, the midpoint of the range.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-1b
? A temperature offset, in whole degrees, is equally likely to be any integer from $-4$ to $10$. Find its expected value.

**Answer:** 3

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $E(X) = \dfrac{a + b}{2}$ and $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. $X \sim U\{-4, -3, \dots, 10\}$, so $a = -4$ and $b = 10$. A negative end point just goes into the formula as it is.
**Step:** $E[X] = \dfrac{-4 + 10}{2} = \dfrac{6}{2} = 3$.

---

## Example: the variance
:: role=example kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-sec2

A fair $10$-sided die has faces labelled $11$ through $20$. What is the variance of the number rolled?

**Step 1: the model.** $X \sim U\{11, 12, \dots, 20\}$.

**Step 2: count the values.** The variance formula needs $n$, not the labels:

$$n = 20 - 11 + 1 = 10.$$

**Step 3: apply the formula.**

$$\operatorname{Var}[X] = \frac{n^2 - 1}{12} = \frac{10^2 - 1}{12} = \frac{99}{12} = \frac{33}{4} = 8.25.$$

**Step 4: sanity check.** The spread is the same as that of $U\{1, \dots, 10\}$, because the labels have only been shifted by $10$, and shifting does not change the variance.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-2
? A fair die has faces labelled $1$ to $6$. Find the variance of the number rolled.

**Answer:** \frac{35}{12}

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. $X \sim U\{1, \dots, 6\}$, so $n = 6 - 1 + 1 = 6$.
**Step:** $\operatorname{Var}[X] = \dfrac{6^2 - 1}{12} = \dfrac{35}{12}$, about $2.92$.

---

:: role=check kp=discrete-uniform-mean-variance id=discrete-uniform-mean-variance-lesson-check-2b
? A signed offset is equally likely to be any integer from $-3$ to $3$. Find its variance.

**Answer:** 4

**Solution:**
**Step:** Recall that for a discrete uniform variable on $a, \dots, b$ with $n = b - a + 1$ values, $\operatorname{Var}(X) = \dfrac{n^2 - 1}{12}$. The values are $-3, -2, \dots, 3$, so $n = 3 - (-3) + 1 = 7$. Be careful with the double negative when counting.
**Step:** $\operatorname{Var}[X] = \dfrac{7^2 - 1}{12} = \dfrac{48}{12} = 4$.

---

# Lesson: recap
:: id=discrete-uniform-mean-variance-recap minutes=3 title="Mean and variance of the discrete uniform distribution: recap"

## The formulas
:: role=tutorial kp=discrete-uniform-mean-variance

For $X \sim U\{a, \dots, b\}$ with $n = b - a + 1$ values:

$$E[X] = \frac{a + b}{2}, \qquad \operatorname{Var}[X] = \frac{n^2 - 1}{12}.$$

The mean is the midpoint of the two ends. The variance depends only on how many values there are, not on where they start.

---

## Example: mean and variance
:: role=example kp=discrete-uniform-mean-variance

$X \sim U\{3, 4, \dots, 14\}$. Here $n = 12$, so $E[X] = \dfrac{3 + 14}{2} = 8.5$ and $\operatorname{Var}[X] = \dfrac{12^2 - 1}{12} = \dfrac{143}{12}$.