---
topic: combining-normals
title: Combining several independent normal random variables
order: 371
kps:
  - key: combining-normals
    title: "a₁X₁ + … + aₙXₙ is normal with mean Σaᵢμᵢ and variance Σaᵢ²σᵢ² for independent normals, and probabilities for the combination"
    prerequisites: [combining-two-normals/combining-two-normals, normal-distribution/standardizing]
---

# Lesson: full
:: id=combining-normals-lesson minutes=18 title="Combining several independent normal random variables"

## Sums of any number of normals
:: role=tutorial kp=combining-normals

Two normals combine into a normal. The same holds for three, four or fifty, as long as the variables are **mutually independent**: no one of them may help predict another.

If $X_1 \sim N(\mu_1, \sigma_1^2)$, $X_2 \sim N(\mu_2, \sigma_2^2)$, …, $X_n \sim N(\mu_n, \sigma_n^2)$ are mutually independent, then

$$X_1 + X_2 + \dots + X_n \sim N\big(\mu_1 + \mu_2 + \dots + \mu_n,\ \sigma_1^2 + \sigma_2^2 + \dots + \sigma_n^2\big).$$

The means add and the variances add. This is called the **reproductive property** of the normal: add independent normals and you get a normal again, with no change of shape.

Two reminders from the two-variable case:

- The second number in $N(\mu, \sigma^2)$ is a variance. A variable written $N(9, 2^2)$ has variance $4$.
- Independence is not a formality. It is what lets the variances simply add. If it is missing, a covariance term appears and the shortcut fails.

---

## Example: a sum of three normals
:: role=example kp=combining-normals id=combining-normals-sec1

$A \sim N(12, 2^2)$, $B \sim N(-5, 3)$ and $C \sim N(7, 6)$ are mutually independent. Find the distribution of $Y = A + B + C$.

**Step 1: recall the rule.** For mutually independent normals, $Y = A + B + C$ is normal with $\mu_Y = \mu_A + \mu_B + \mu_C$ and $\sigma_Y^2 = \sigma_A^2 + \sigma_B^2 + \sigma_C^2$. All three terms are used, one after the other.

**Step 2: read the variances.** $A$ is written with a square, so its variance is $2^2 = 4$. $B$ and $C$ already show their variances, $3$ and $6$.

**Step 3: the mean.** $12 + (-5) + 7 = 14$.

**Step 4: the variance.** $4 + 3 + 6 = 13$.

**Step 5: write the answer.** $Y \sim N(14, 13)$. Its standard deviation is $\sqrt{13} \approx 3.6$, which is more than any single input's spread.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-1a
? $X_1 \sim N(1, 2)$, $X_2 \sim N(8, 3)$ and $X_3 \sim N(-4, 1)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 6

**Solution:**
**Step:** For mutually independent normals, $\sum X_i \sim N(\sum \mu_i, \sum \sigma_i^2)$. The mean is $1 + 8 + (-4) = 5$ and the variance is $2 + 3 + 1 = 6$, so $Y \sim N(5, 6)$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-1b
? $X_1 \sim N(10, 1^2)$, $X_2 \sim N(3, 2^2)$ and $X_3 \sim N(2, 5)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 15
**Input:** variance:
**Answer:** 10

**Solution:**
**Step:** The first two variances are written as squares, so they are $1^2 = 1$ and $2^2 = 4$. The third is already a variance, $5$.

**Step:** The mean is $10 + 3 + 2 = 15$ and the variance is $1 + 4 + 5 = 10$, so $Y \sim N(15, 10)$.

---

## Linear combinations, and copies of one variable
:: role=tutorial kp=combining-normals

With constants $a_1, \dots, a_n$ the combination stays normal. The means keep each constant as it is, and the variances use its **square**:

$$a_1X_1 + \dots + a_nX_n \sim N\big(a_1\mu_1 + \dots + a_n\mu_n,\ a_1^2\sigma_1^2 + \dots + a_n^2\sigma_n^2\big).$$

A minus sign changes the mean but never the variance, because $(-a)^2 = a^2$. So $X_1 - X_2 - X_3$ has the same variance as $X_1 + X_2 + X_3$. A constant added at the end, as in $\dots + c$, only shifts the mean.

One trap deserves its own warning. Let $X_1, X_2, X_3$ be three **independent copies** of $N(\mu, \sigma^2)$, such as three separate packets from the same machine. Then $X_1 + X_2 + X_3$ is **not** the same as $3X_1$:

- $X_1 + X_2 + X_3 \sim N(3\mu,\ 3\sigma^2)$, because three independent variances add.
- $3X_1 \sim N(3\mu,\ 9\sigma^2)$, because one variable tripled is squared.

The means agree, but the sum of copies varies less: independent errors partly cancel.

---

## Example: a linear combination of three normals
:: role=example kp=combining-normals id=combining-normals-sec2

$X_1 \sim N(4, 2)$, $X_2 \sim N(-1, 3)$ and $X_3 \sim N(6, 1)$ are mutually independent. Find the distribution of $Y = X_1 - 3X_2 - 2X_3$.

**Step 1: the constants.** $Y = a_1X_1 + a_2X_2 + a_3X_3$ with $a_1 = 1$, $a_2 = -3$ and $a_3 = -2$. The rule is $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$.

**Step 2: the mean.** Keep the signs: $1(4) + (-3)(-1) + (-2)(6) = 4 + 3 - 12 = -5$.

**Step 3: the variance.** Square each constant, so the signs vanish: $1(2) + 9(3) + 4(1) = 2 + 27 + 4 = 33$.

**Step 4: write the answer.** $Y \sim N(-5, 33)$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-2a
? $X_1 \sim N(1, 2)$, $X_2 \sim N(5, 3)$ and $X_3 \sim N(3, 1)$ are mutually independent. Let $Y = 2X_1 + X_2 - X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 4
**Input:** variance:
**Answer:** 12

**Solution:**
**Step:** The constants are $2$, $1$ and $-1$. The mean is $2(1) + 1(5) - 1(3) = 4$.

**Step:** The variance uses the squares $4$, $1$ and $1$: $4(2) + 1(3) + 1(1) = 12$, so $Y \sim N(4, 12)$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-2b
? $X_1, X_2, X_3$ are three independent copies of $N(4, 9)$. Let $S = X_1 + X_2 + X_3$. Find the mean and the variance of $S$.

**Input:** mean:
**Answer:** 12
**Input:** variance:
**Answer:** 27

**Solution:**
**Step:** The three copies are independent, so their means add to $3 \cdot 4 = 12$ and their variances add to $3 \cdot 9 = 27$, giving $S \sim N(12, 27)$.

**Step:** Compare with $3X_1$, which has the same mean but variance $3^2 \cdot 9 = 81$. Adding separate copies varies less than tripling a single one.

---

## Probabilities for a combination
:: role=tutorial kp=combining-normals

Once the combination $Y$ is known to be $N(\mu, \sigma^2)$, a probability needs the standard normal table. Standardize with the **standard deviation** $\sigma = \sqrt{\text{variance}}$:

$$Z = \frac{Y - \mu}{\sigma} \sim N(0, 1), \qquad P(Y < y) = \Phi\!\left(\frac{y - \mu}{\sigma}\right).$$

Upper tails use $P(Y > y) = 1 - \Phi(z)$, and intervals use $P(c < Y < d) = \Phi(z_d) - \Phi(z_c)$.

An **absolute value** is an interval in disguise. $|Y| < c$ means $-c < Y < c$, so $P(|Y| < c) = \Phi(z_c) - \Phi(z_{-c})$. Likewise $|Y| > c$ means $Y < -c$ or $Y > c$, so it is the sum of two tails. Standardize each end with the same mean and the same $\sigma$.

---

## Example: an absolute-value probability
:: role=example kp=combining-normals id=combining-normals-sec3

$X_1 \sim N(6, 4)$, $X_2 \sim N(3, 3)$ and $X_3 \sim N(2, 2)$ are mutually independent, and $Y = X_1 - X_2 - X_3$. Find $P(|Y| < 4)$. Use $\Phi(1) = 0.8413$ and $\Phi(-1.67) = 0.0475$.

**Step 1: the distribution of $Y$.** The mean is $6 - 3 - 2 = 1$. The variance is $4 + 3 + 2 = 9$, since the minus signs square away. So $Y \sim N(1, 9)$ and $\sigma = 3$.

**Step 2: turn the absolute value into an interval.** $|Y| < 4$ means $-4 < Y < 4$.

**Step 3: standardize both ends.** $z_4 = \dfrac{4 - 1}{3} = 1$ and $z_{-4} = \dfrac{-4 - 1}{3} \approx -1.67$.

**Step 4: subtract the $\Phi$ values.** $P(-4 < Y < 4) = \Phi(1) - \Phi(-1.67) = 0.8413 - 0.0475 = 0.7938$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-3a
? $X_1 \sim N(10, 2)$, $X_2 \sim N(4, 3)$ and $X_3 \sim N(6, 4)$ are mutually independent, and $Y = X_1 + X_2 + X_3$. Find $P(Y < 17)$. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.1587
**Tolerance:** 0.0005

**Solution:**
**Step:** $Y$ has mean $10 + 4 + 6 = 20$ and variance $2 + 3 + 4 = 9$, so $\sigma = 3$.

**Step:** $z = (17 - 20)/3 = -1$, so $P(Y < 17) = \Phi(-1) = 0.1587$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-3b
? $X_1 \sim N(7, 1)$, $X_2 \sim N(3, 1)$ and $X_3 \sim N(-2, 0.5)$ are mutually independent, and $Y = X_1 - X_2 + 2X_3$. Find $P(|Y| < 2)$. Use $\Phi(1) = 0.8413$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.6826
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $7 - 3 + 2(-2) = 0$. The variance is $1 + 1 + 4(0.5) = 4$, so $\sigma = 2$.

**Step:** $|Y| < 2$ means $-2 < Y < 2$, so the standardized ends are $\pm 1$. Then $P = \Phi(1) - \Phi(-1) = 0.8413 - 0.1587 = 0.6826$.

---

## Combinations in context
:: role=tutorial kp=combining-normals

In a word problem, the weights come from the story: a part used twice, a quantity that doubles, a grade that counts for $30\%$. Name one variable per **separate** item, write the total or the comparison as a linear combination, and note any independence the problem gives. A product used twice is two independent copies, $X_1 + X_2$, unless the story says it is the same single item doubled. Then find the distribution and standardize as before.

---

## Example: a weighted outcome
:: role=example kp=combining-normals id=combining-normals-sec4

Dough $A$ weighs $N(2, 0.01)$ kg and dough $B$ weighs $N(1, 0.04)$ kg, independently. On baking, $A$ triples in volume and $B$ doubles. One portion of each is baked. Find the probability that the baked volume exceeds $8.75$ units, where one unit is the volume of one kilogram of unbaked dough. Use $\Phi(1.5) = 0.9332$.

**Step 1: write the volume.** Let $V$ be the baked volume. Then $V = 3A + 2B$, a linear combination with $a = 3$ and $b = 2$.

**Step 2: the distribution.** The mean is $3(2) + 2(1) = 8$. The variance is $9(0.01) + 4(0.04) = 0.09 + 0.16 = 0.25$, so $V \sim N(8, 0.25)$ and $\sigma = 0.5$.

**Step 3: standardize.** $z = (8.75 - 8)/0.5 = 1.5$.

**Step 4: the upper tail.** $P(V > 8.75) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-4a
? A rod assembly is one long rod and two short rods, all independent. The long rod has length $N(100, 8)$ mm and each short rod has length $N(20, 4)$ mm. Find the probability that the assembly is longer than $146$ mm. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.0005

**Solution:**
**Step:** The two short rods are separate items, so the length is $L + S_1 + S_2$ with mean $100 + 20 + 20 = 140$ and variance $8 + 4 + 4 = 16$, giving $\sigma = 4$.

**Step:** $z = (146 - 140)/4 = 1.5$, so $P(\text{length} > 146) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=combining-normals id=combining-normals-lesson-check-4b
? A tea blend uses one double-size scoop of leaf $A$ and one standard scoop of leaf $B$. A standard scoop of $A$ weighs $N(5, 0.04)$ g and a standard scoop of $B$ weighs $N(4, 0.09)$ g, independently. The double-size scoop of $A$ weighs exactly twice a standard one. Find the probability that the blend weighs less than $13.5$ g. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.1587
**Tolerance:** 0.0005

**Solution:**
**Step:** A single double-size scoop is one variable doubled, so the blend is $W = 2A + B$. This is the case where the constant, not a second copy, applies.

**Step:** The mean is $2(5) + 4 = 14$ and the variance is $4(0.04) + 0.09 = 0.25$, so $\sigma = 0.5$. Then $z = (13.5 - 14)/0.5 = -1$ and $P(W < 13.5) = \Phi(-1) = 0.1587$.

---

# Lesson: recap
:: id=combining-normals-recap minutes=3 title="Recap: combining several normals"

## Combining independent normals
:: role=tutorial kp=combining-normals

For mutually independent $X_i \sim N(\mu_i, \sigma_i^2)$:

$$\sum a_iX_i \sim N\Big(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2\Big).$$

- Means keep the signs of the constants. Variances use their squares, so they always add.
- Two independent copies are $X_1 + X_2$, with variance $2\sigma^2$. One variable doubled is $2X$, with variance $4\sigma^2$.
- For a probability, find the distribution, standardize with $\sigma = \sqrt{\text{variance}}$, then use $\Phi$. $|Y| < c$ is the interval $-c < Y < c$.

For example, independent $X \sim N(2, 3)$, $Y \sim N(1, 1)$ and $W \sim N(4, 2)$ give $X + Y - W \sim N(-1, 6)$.
