---
topic: bivariate-normal
title: The bivariate normal distribution
order: 372
kps:
  - key: bivariate-normal
    title: "The five parameters of a bivariate normal, its normal marginals and elliptical contours, ρ = 0 meaning independence here, and Var(aX + bY) with probabilities for the combination"
    prerequisites: [rv-correlation/rv-correlation, combining-normals/combining-normals, variance-of-sums/variance-of-sums]
---

# Lesson: full
:: id=bivariate-normal-lesson minutes=20 title="The bivariate normal distribution"

## Two normals that can move together
:: role=tutorial kp=bivariate-normal

Sometimes two measurements are each normal and also linked: a person's height and weight, the temperature and the pressure in a chamber, a sensor's reading at two nearby times. The **bivariate normal** distribution models such a pair $(X, Y)$ with five numbers:

- $\mu_X$ and $\mu_Y$, the two means;
- $\sigma_X$ and $\sigma_Y$, the two standard deviations;
- $\rho$, the correlation between $X$ and $Y$, with $-1 < \rho < 1$.

Its joint density is

$$f(x, y) = \frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}\exp\!\left(-\frac{1}{2(1 - \rho^2)}\left[z_x^2 - 2\rho\, z_x z_y + z_y^2\right]\right), \quad z_x = \frac{x - \mu_X}{\sigma_X},\ z_y = \frac{y - \mu_Y}{\sigma_Y}.$$

You will never integrate this by hand. What you need from it:

- The **peak** sits at $(\mu_X, \mu_Y)$, where the exponent is $0$, so the height is $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$.
- Each coordinate **on its own is normal**: $X \sim N(\mu_X, \sigma_X^2)$ and $Y \sim N(\mu_Y, \sigma_Y^2)$. These are the marginals. Any question about $X$ alone uses the ordinary normal table, whatever $\rho$ is.

---

## Example: marginals of a bivariate normal
:: role=example kp=bivariate-normal id=bivariate-normal-sec1

$(X, Y)$ is bivariate normal with $\mu_X = 50$, $\mu_Y = 20$, $\sigma_X = 4$, $\sigma_Y = 3$ and $\rho = 0.6$. Find the distribution of $Y$ and the probability $P(X > 54)$. Use $\Phi(1) = 0.8413$.

**Step 1: recall that the marginals are normal.** Each coordinate of a bivariate normal is a normal variable with its own mean and standard deviation. The correlation $\rho$ does not change either marginal.

**Step 2: the distribution of $Y$.** $Y \sim N(\mu_Y, \sigma_Y^2) = N(20, 3^2) = N(20, 9)$. The variance is the square of the standard deviation.

**Step 3: standardize $X$.** $X \sim N(50, 4^2)$, so $z = (54 - 50)/4 = 1$.

**Step 4: the upper tail.** $P(X > 54) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$. The value $\rho = 0.6$ never entered.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-1a
? $(X, Y)$ is bivariate normal with $\mu_X = 12$, $\mu_Y = 7$, $\sigma_X = 5$, $\sigma_Y = 2$ and $\rho = -0.3$. Find the mean and the variance of $X$.

**Input:** mean:
**Answer:** 12
**Input:** variance:
**Answer:** 25

**Solution:**
**Step:** The marginal of a bivariate normal is $X \sim N(\mu_X, \sigma_X^2)$, and $\rho$ plays no part. So the mean is $12$.

**Step:** The variance is the square of the standard deviation, $5^2 = 25$, not $5$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-1b
? $(X, Y)$ is bivariate normal with $\sigma_X = 1$, $\sigma_Y = 2$ and $\rho = 0$. Find the height of its density at the peak, $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$, to $4$ decimal places.

**Answer:** 0.0796
**Tolerance:** 0.0002

**Solution:**
**Step:** With $\rho = 0$ the square root is $\sqrt{1 - 0} = 1$, so the height is $\dfrac{1}{2\pi \cdot 1 \cdot 2} = \dfrac{1}{4\pi}$.

**Step:** $4\pi \approx 12.566$, so the height is $1/12.566 \approx 0.0796$.

---

## Shape, and when uncorrelated means independent
:: role=tutorial kp=bivariate-normal

Slice the density at a fixed height and you get a closed curve: the **contours**. For a bivariate normal they are **ellipses** centred at $(\mu_X, \mu_Y)$.

- $\rho = 0$: the ellipses line up with the axes. If also $\sigma_X = \sigma_Y$, they are circles.
- $\rho > 0$: the ellipses tilt upward. When $X$ is above its mean, $Y$ tends to be above its mean.
- $\rho < 0$: the ellipses tilt downward.
- $|\rho|$ near $1$: the ellipses are long and thin, so the points hug a line.

Now the special fact. For **any** two random variables, independence gives $\rho = 0$, but $\rho = 0$ does not give independence. For a **bivariate normal** the second direction also holds:

$$\rho = 0 \iff X \text{ and } Y \text{ are independent.}$$

So when a pair is known to be bivariate normal with $\rho = 0$, joint probabilities multiply: $P(X \in A,\ Y \in B) = P(X \in A)\,P(Y \in B)$. The warning is that this needs the pair to be bivariate normal. Two normal marginals alone are not enough.

---

## Example: joint probability when $\rho = 0$
:: role=example kp=bivariate-normal id=bivariate-normal-sec2

$(X, Y)$ is bivariate normal with $X \sim N(60, 5^2)$, $Y \sim N(40, 4^2)$ and $\rho = 0$. Find $P(X < 55 \text{ and } Y > 44)$. Use $\Phi(-1) = 0.1587$ and $\Phi(1) = 0.8413$.

**Step 1: decide whether to multiply.** The pair is bivariate normal and $\rho = 0$, so $X$ and $Y$ are independent. The joint probability is the product of the two marginal probabilities.

**Step 2: the first factor.** $z = (55 - 60)/5 = -1$, so $P(X < 55) = \Phi(-1) = 0.1587$.

**Step 3: the second factor.** $z = (44 - 40)/4 = 1$, so $P(Y > 44) = 1 - \Phi(1) = 0.1587$.

**Step 4: multiply.** $0.1587 \times 0.1587 \approx 0.0252$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-2a
? $(X, Y)$ is bivariate normal and the correlation is $\rho = -0.8$. Which description of the contours is correct?

1. Circles centred at the means
2. Ellipses aligned with the axes
3. Ellipses tilting upward
4. Ellipses tilting downward
5. Straight lines through the means

**Correct:** 4

**Solution:**
**Step:** A bivariate normal has elliptical contours. A negative $\rho$ means $Y$ tends to be low when $X$ is high, so the ellipses tilt downward. Circles and axis-aligned ellipses need $\rho = 0$, and an upward tilt needs $\rho > 0$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-2b
? $(X, Y)$ is bivariate normal with $X \sim N(0, 1)$, $Y \sim N(5, 2^2)$ and $\rho = 0$. Find $P(X > 0.5 \text{ and } Y < 7)$. Use $\Phi(0.5) = 0.6915$ and $\Phi(1) = 0.8413$.

**Answer:** 0.2595
**Tolerance:** 0.0005

**Solution:**
**Step:** The pair is bivariate normal with $\rho = 0$, so the coordinates are independent and the joint probability is the product $P(X > 0.5)\,P(Y < 7)$.

**Step:** $P(X > 0.5) = 1 - 0.6915 = 0.3085$. For $Y$, $z = (7 - 5)/2 = 1$, so $P(Y < 7) = 0.8413$. The product is $0.3085 \times 0.8413 \approx 0.2595$.

---

## Covariance and combinations of the pair
:: role=tutorial kp=bivariate-normal

The correlation fixes the covariance: since $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\sigma_X\sigma_Y}$,

$$\mathrm{Cov}(X, Y) = \rho\,\sigma_X\sigma_Y.$$

A combination $aX + bY$ of a bivariate normal pair is again **normal**, even though $X$ and $Y$ are not independent. Its mean is $a\mu_X + b\mu_Y$. Its variance keeps the cross term you met for correlated variables:

$$\mathrm{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\,\rho\,\sigma_X\sigma_Y.$$

Compare with the independent case: there the last term was $0$. A positive $\rho$ makes $X + Y$ vary more and $X - Y$ vary less. A negative $\rho$ does the reverse.

---

## Example: variance of a sum and a difference
:: role=example kp=bivariate-normal id=bivariate-normal-sec3

$(X, Y)$ is bivariate normal with $\sigma_X = 4$, $\sigma_Y = 5$ and $\rho = 0.3$. Find $\mathrm{Cov}(X, Y)$, $\mathrm{Var}(X + Y)$ and $\mathrm{Var}(X - Y)$.

**Step 1: the covariance.** $\mathrm{Cov}(X, Y) = \rho\sigma_X\sigma_Y = 0.3 \cdot 4 \cdot 5 = 6$.

**Step 2: the sum.** With $a = b = 1$, $\mathrm{Var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2\,\mathrm{Cov} = 16 + 25 + 12 = 53$.

**Step 3: the difference.** With $a = 1$ and $b = -1$ the cross term changes sign: $\mathrm{Var}(X - Y) = 16 + 25 - 12 = 29$.

**Step 4: compare.** Because the correlation is positive, the sum varies more than the difference ($53$ against $29$). Had $X$ and $Y$ been independent, both would equal $41$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-3a
? $(X, Y)$ is bivariate normal with $\sigma_X = 3$, $\sigma_Y = 2$ and $\rho = -0.5$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** -3

**Solution:**
**Step:** The covariance is $\rho\sigma_X\sigma_Y = (-0.5)(3)(2) = -3$. The negative sign comes from $\rho$, since the standard deviations are positive.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-3b
? $(X, Y)$ is bivariate normal with $\sigma_X = 2$, $\sigma_Y = 2$ and $\rho = 0.5$. Find $\mathrm{Var}(X - Y)$.

**Answer:** 4

**Solution:**
**Step:** $\mathrm{Cov}(X, Y) = 0.5 \cdot 2 \cdot 2 = 2$, and the variance of a difference is $\sigma_X^2 + \sigma_Y^2 - 2\,\mathrm{Cov}$.

**Step:** That gives $4 + 4 - 4 = 4$. For independent variables it would have been $8$; the positive correlation shrinks a difference.

---

## Probabilities for a combination
:: role=tutorial kp=bivariate-normal

To find a probability about $aX + bY$, get its mean and its variance, with the cross term, and standardize as for any normal. Questions such as "is $X$ less than $Y$?" are $P(X - Y < 0)$. If a third variable $W$ is independent of the pair, its variance simply adds, and if the combination includes $-W$, the variance still adds.

---

## Example: is $X$ below $Y$?
:: role=example kp=bivariate-normal id=bivariate-normal-sec4

$(X, Y)$ is bivariate normal with $\mu_X = 70$, $\mu_Y = 67$, $\sigma_X = 5$, $\sigma_Y = 4$ and $\rho = 0.8$. Find $P(X < Y)$. Use $\Phi(-1) = 0.1587$.

**Step 1: one combination.** $X < Y$ means $D = X - Y < 0$. $D$ is normal because the pair is bivariate normal.

**Step 2: the mean.** $\mu_D = 70 - 67 = 3$.

**Step 3: the variance with the cross term.** $\mathrm{Cov} = 0.8 \cdot 5 \cdot 4 = 16$, so $\mathrm{Var}(D) = 25 + 16 - 2(16) = 9$ and $\sigma_D = 3$.

**Step 4: standardize and read the table.** $z = (0 - 3)/3 = -1$, so $P(D < 0) = \Phi(-1) = 0.1587$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-4a
? $(X, Y)$ is bivariate normal with $\mu_X = 5$, $\mu_Y = 7$, $\sigma_X = \sigma_Y = 2$ and $\rho = -0.5$. Find $P(X + Y < 9)$. Use $\Phi(-1.5) = 0.0668$.

**Answer:** 0.0668
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean of $X + Y$ is $12$. The covariance is $-0.5 \cdot 2 \cdot 2 = -2$, so the variance is $4 + 4 + 2(-2) = 4$ and $\sigma = 2$.

**Step:** $z = (9 - 12)/2 = -1.5$, so $P(X + Y < 9) = \Phi(-1.5) = 0.0668$.

---

:: role=check kp=bivariate-normal id=bivariate-normal-lesson-check-4b
? $(X, Y)$ is bivariate normal with $\mu_X = 20$, $\mu_Y = 15$, $\sigma_X = 3$, $\sigma_Y = 4$ and $\rho = 0.5$. $W \sim N(28, 12)$ is independent of the pair. Find $P(X + Y > W)$. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.8413
**Tolerance:** 0.0005

**Solution:**
**Step:** The event is $D = X + Y - W > 0$. The mean is $20 + 15 - 28 = 7$. The pair's covariance is $0.5 \cdot 3 \cdot 4 = 6$, so $\mathrm{Var}(X + Y) = 9 + 16 + 12 = 37$.

**Step:** $W$ is independent of the pair, so its variance adds: $\mathrm{Var}(D) = 37 + 12 = 49$ and $\sigma_D = 7$. Then $z = (0 - 7)/7 = -1$ and $P(D > 0) = 1 - \Phi(-1) = 0.8413$.

---

# Lesson: recap
:: id=bivariate-normal-recap minutes=3 title="Recap: the bivariate normal"

## The bivariate normal
:: role=tutorial kp=bivariate-normal

A bivariate normal pair has five parameters, $\mu_X, \mu_Y, \sigma_X, \sigma_Y, \rho$.

- Each coordinate is normal on its own: $X \sim N(\mu_X, \sigma_X^2)$, $Y \sim N(\mu_Y, \sigma_Y^2)$.
- Contours are ellipses centred at the means. $\rho > 0$ tilts them up, $\rho < 0$ down, $\rho = 0$ aligns them with the axes.
- Here, and only here, $\rho = 0$ means independent, so joint probabilities multiply.
- $\mathrm{Cov} = \rho\sigma_X\sigma_Y$ and $\mathrm{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\rho\sigma_X\sigma_Y$, and $aX + bY$ is normal.

For example, $\sigma_X = \sigma_Y = 1$ and $\rho = 0.5$ give $\mathrm{Var}(X + Y) = 1 + 1 + 1 = 3$.
