---
topic: combining-two-normals
title: Combining two independent normal random variables
order: 370
kps:
  - key: combining-two-normals
    title: "aX₁ + bX₂ is normal with mean aμ₁ + bμ₂ and variance a²σ₁² + b²σ₂² for independent normals, and probabilities from the standard normal table"
    prerequisites: [normal-distribution/standardizing, variance-of-independent-sums/variance-of-independent-sums]
---

# Lesson: full
:: id=combining-two-normals-lesson minutes=18 title="Combining two independent normal random variables"

## Sums and differences stay normal
:: role=tutorial kp=combining-two-normals

Let $X_1 \sim N(\mu_1, \sigma_1^2)$ and $X_2 \sim N(\mu_2, \sigma_2^2)$ be **independent**. The notation $N(\mu, \sigma^2)$ gives the mean and the **variance**. Their sum and their difference are again normal:

$$X_1 \pm X_2 \sim N(\mu_1 \pm \mu_2,\ \sigma_1^2 + \sigma_2^2).$$

The mean and variance come straight from what you already know about expectations and independent variances. The new fact is that the shape stays a normal curve.

Two cautions:

- For a **difference**, the means subtract but the variances **add**. The same independence rule that made $\mathrm{Var}[X_1 - X_2] = \mathrm{Var}[X_1] + \mathrm{Var}[X_2]$ applies here.
- Independence is required. Without it the variance is missing a covariance term.

If a variable is given as $N(10, 3^2)$, the second number is a standard deviation squared. The variance is $9$, and that is the number that goes into the sum.

---

## Example: a sum of two normals
:: role=example kp=combining-two-normals id=combining-two-normals-sec1

$X_1 \sim N(8, 3)$ and $X_2 \sim N(-3, 6)$ are independent. Find the distribution of $Y = X_1 + X_2$.

**Step 1: recall the rule.** For independent normals, $X_1 + X_2 \sim N(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$. The second parameter is already a variance, so nothing needs squaring.

**Step 2: the mean.** $\mu_1 + \mu_2 = 8 + (-3) = 5$.

**Step 3: the variance.** $\sigma_1^2 + \sigma_2^2 = 3 + 6 = 9$.

**Step 4: write the answer.** $Y \sim N(5, 9)$, a normal variable with mean $5$ and standard deviation $3$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-1a
? $X_1 \sim N(20, 5)$ and $X_2 \sim N(12, 7)$ are independent. Let $Y = X_1 - X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 8
**Input:** variance:
**Answer:** 12

**Solution:**
**Step:** For independent normals, $X_1 - X_2 \sim N(\mu_1 - \mu_2, \sigma_1^2 + \sigma_2^2)$: the means subtract and the variances add.

**Step:** The mean is $20 - 12 = 8$ and the variance is $5 + 7 = 12$, so $Y \sim N(8, 12)$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-1b
? $X_1 \sim N(10, 3^2)$ and $X_2 \sim N(4, 2^2)$ are independent. Let $Y = X_1 - X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 6
**Input:** variance:
**Answer:** 13

**Solution:**
**Step:** The second numbers are written as squares, $3^2$ and $2^2$, so the variances are $9$ and $4$.

**Step:** The mean is $10 - 4 = 6$ and the variance is $9 + 4 = 13$, so $Y \sim N(6, 13)$. The standard deviation is $\sqrt{13}$, not $3 + 2$.

---

## Scaled combinations
:: role=tutorial kp=combining-two-normals

With constants $a$ and $b$, the result is still normal. The mean uses the constants as they are, and the variance uses their squares:

$$aX_1 + bX_2 \sim N\big(a\mu_1 + b\mu_2,\ a^2\sigma_1^2 + b^2\sigma_2^2\big).$$

A negative constant flips the sign in the mean but not in the variance, because $(-b)^2 = b^2$. A constant added at the end, as in $aX_1 + bX_2 + c$, moves the mean by $c$ and leaves the variance alone.

---

## Example: scaled normals
:: role=example kp=combining-two-normals id=combining-two-normals-sec2

$X \sim N(3, 5)$ and $Y \sim N(4, 2)$ are independent. Find the distribution of $W = 2X - Y$.

**Step 1: constants.** $W = aX + bY$ with $a = 2$ and $b = -1$.

**Step 2: the mean.** $a\mu_X + b\mu_Y = 2(3) + (-1)(4) = 6 - 4 = 2$.

**Step 3: the variance.** $a^2\sigma_X^2 + b^2\sigma_Y^2 = 4(5) + 1(2) = 22$. The minus sign has disappeared.

**Step 4: write the answer.** $W \sim N(2, 22)$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-2a
? $X_1 \sim N(7, 3)$ and $X_2 \sim N(2, 1)$ are independent. Let $W = 3X_1 + 2X_2$. Find the mean and the variance of $W$.

**Input:** mean:
**Answer:** 25
**Input:** variance:
**Answer:** 31

**Solution:**
**Step:** The rule is $aX_1 + bX_2 \sim N(a\mu_1 + b\mu_2, a^2\sigma_1^2 + b^2\sigma_2^2)$ with $a = 3$ and $b = 2$.

**Step:** The mean is $3(7) + 2(2) = 25$ and the variance is $9(3) + 4(1) = 31$, so $W \sim N(25, 31)$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-2b
? $X \sim N(10, 4^2)$ and $Y \sim N(5, 3^2)$ are independent. Let $W = X - 2Y + 6$. Find the mean and the variance of $W$.

**Input:** mean:
**Answer:** 6
**Input:** variance:
**Answer:** 52

**Solution:**
**Step:** The variances are $16$ and $9$. The constants are $a = 1$ and $b = -2$, and the $+6$ only shifts the mean.

**Step:** The mean is $10 - 2(5) + 6 = 6$. The variance is $1(16) + 4(9) = 52$, so $W \sim N(6, 52)$.

---

## Probabilities of a combination
:: role=tutorial kp=combining-two-normals

Once a combination $Y$ is known to be $N(\mu, \sigma^2)$, any probability about it comes from the standard normal table by **standardizing**: subtract the mean and divide by the standard deviation,

$$Z = \frac{Y - \mu}{\sigma} \sim N(0, 1), \qquad P(Y < y) = \Phi\!\left(\frac{y - \mu}{\sigma}\right).$$

Use $\sigma = \sqrt{\text{variance}}$ here, not the variance itself. For an upper tail, $P(Y > y) = 1 - \Phi(z)$, and for an interval, $P(c < Y < d) = \Phi(z_d) - \Phi(z_c)$. A question such as "is $X_1$ larger than $X_2$?" becomes $P(X_1 - X_2 > 0)$, so you only need the distribution of the difference.

---

## Example: a probability for a combination
:: role=example kp=combining-two-normals id=combining-two-normals-sec3

$X_1 \sim N(10, 1^2)$ and $X_2 \sim N(6, 2^2)$ are independent, and $Y = 3X_1 - 2X_2$. Find $P(15 < Y < 23)$. Use $\Phi(1) = 0.8413$ and $\Phi(-0.6) = 0.2743$.

**Step 1: the distribution of $Y$.** With $a = 3$ and $b = -2$, the mean is $3(10) - 2(6) = 18$ and the variance is $9(1) + 4(4) = 25$. So $Y \sim N(18, 25)$ and $\sigma = 5$.

**Step 2: standardize the ends.** $z_{15} = \dfrac{15 - 18}{5} = -0.6$ and $z_{23} = \dfrac{23 - 18}{5} = 1$.

**Step 3: an interval is a difference of $\Phi$ values.** $P(15 < Y < 23) = \Phi(1) - \Phi(-0.6)$.

**Step 4: finish.** $0.8413 - 0.2743 = 0.5670$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-3a
? $X_1 \sim N(40, 3^2)$ and $X_2 \sim N(30, 4^2)$ are independent, and $Y = X_1 + X_2$. Find $P(Y \ge 80)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.00005

**Solution:**
**Step:** $Y$ has mean $40 + 30 = 70$ and variance $9 + 16 = 25$, so $Y \sim N(70, 25)$ and $\sigma = 5$.

**Step:** $z = (80 - 70)/5 = 2$, so $P(Y \ge 80) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-3b
? $X_1 \sim N(20, 5^2)$ and $X_2 \sim N(8, 12^2)$ are independent, and $Y = X_1 - X_2$. Find $P(Y < -1)$. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.1587
**Tolerance:** 0.00005

**Solution:**
**Step:** $Y$ has mean $20 - 8 = 12$ and variance $25 + 144 = 169$, so $\sigma = 13$. The variances add even for a difference.

**Step:** $z = (-1 - 12)/13 = -1$, so $P(Y < -1) = \Phi(-1) = 0.1587$.

---

## Probabilities in context
:: role=tutorial kp=combining-two-normals

Word problems give the pieces in context: two test scores, two delivery times, a total and a difference. Name the variables, decide which combination the question asks about (a total, a difference, or "$A$ beats $B$"), find its distribution, and only then standardize. State the assumption that the pieces are independent whenever the problem allows it.

---

## Example: two test scores
:: role=example kp=combining-two-normals id=combining-two-normals-sec4

Scores on a math test are $N(61, 9^2)$ and scores on a history test are $N(70, 12^2)$. A student's two scores are independent. Find the probability that the **combined** score is above $116$. Use $\Phi(-1) = 0.1587$.

**Step 1: name the variables.** Let $M$ be the math score and $H$ the history score. The combined score is $T = M + H$.

**Step 2: its distribution.** The mean is $61 + 70 = 131$ and the variance is $81 + 144 = 225$, so $T \sim N(131, 225)$ and $\sigma = 15$.

**Step 3: standardize.** $z = (116 - 131)/15 = -1$.

**Step 4: the upper tail.** $P(T > 116) = 1 - \Phi(-1) = 1 - 0.1587 = 0.8413$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-4a
? A student's reading score is $N(75, 6^2)$ and the writing score is $N(80, 8^2)$, independent of each other. Find the probability that the **total** is at least $170$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.00005

**Solution:**
**Step:** The total has mean $75 + 80 = 155$ and variance $36 + 64 = 100$, so $\sigma = 10$.

**Step:** $z = (170 - 155)/10 = 1.5$, so $P(\text{total} \ge 170) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

---

:: role=check kp=combining-two-normals id=combining-two-normals-lesson-check-4b
? Battery $A$ lasts $N(50, 6^2)$ hours and battery $B$ lasts $N(44, 8^2)$ hours, independently. Find the probability that $A$ lasts longer than $B$. Use $\Phi(-0.6) = 0.2743$.

**Answer:** 0.7257
**Tolerance:** 0.00005

**Solution:**
**Step:** "$A$ lasts longer" means $D = A - B > 0$. The mean of $D$ is $50 - 44 = 6$ and the variance is $36 + 64 = 100$, so $\sigma = 10$.

**Step:** $z = (0 - 6)/10 = -0.6$, so $P(D > 0) = 1 - \Phi(-0.6) = 1 - 0.2743 = 0.7257$.

---

# Lesson: recap
:: id=combining-two-normals-recap minutes=3 title="Recap: combining two normals"

## Combining independent normals
:: role=tutorial kp=combining-two-normals

For independent $X_1 \sim N(\mu_1, \sigma_1^2)$ and $X_2 \sim N(\mu_2, \sigma_2^2)$:

$$aX_1 + bX_2 \sim N\big(a\mu_1 + b\mu_2,\ a^2\sigma_1^2 + b^2\sigma_2^2\big).$$

- Means use $a$ and $b$ with their signs. Variances use $a^2$ and $b^2$, so they always add, even for a difference.
- Read $N(\mu, \sigma^2)$ as a variance. If the problem gives an SD, square it first.
- For a probability, find the distribution of the combination, standardize with $\sigma = \sqrt{\text{variance}}$, then use $\Phi$. "$A$ beats $B$" means $P(A - B > 0)$.

For example, $X \sim N(3, 4)$ and $Y \sim N(1, 5)$ independent give $X - Y \sim N(2, 9)$.
