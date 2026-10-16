:: id=bivariate-normal-01 kp=bivariate-normal d=1 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\mu_X = 5$, $\mu_Y = -2$, $\sigma_X = 3$, $\sigma_Y = 4$ and $\rho = 0.5$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** -2
**Input:** variance:
**Answer:** 16

**Solution:**
**Step:** Each coordinate of a bivariate normal pair is a normal variable on its own: $Y \sim N(\mu_Y, \sigma_Y^2)$. The other parameters, including $\rho$, do not change this marginal.

**Step:** The mean is the parameter $\mu_Y = -2$.

**Step:** The variance is the square of the standard deviation, $\sigma_Y^2 = 4^2 = 16$. So $Y \sim N(-2, 16)$.

---

:: id=bivariate-normal-02 kp=bivariate-normal d=1 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\mu_X = -3$, $\mu_Y = 10$, $\sigma_X = 6$, $\sigma_Y = 1$ and $\rho = -0.7$. Find the mean and the variance of $X$.

**Input:** mean:
**Answer:** -3
**Input:** variance:
**Answer:** 36

**Solution:**
**Step:** The marginal distribution of $X$ in a bivariate normal pair is $N(\mu_X, \sigma_X^2)$, whatever the correlation is.

**Step:** The mean is $\mu_X = -3$.

**Step:** The variance is $\sigma_X^2 = 6^2 = 36$. The value $\rho = -0.7$ and the numbers for $Y$ are not needed for this question.

---

:: id=bivariate-normal-03 kp=bivariate-normal d=2 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\mu_X = 100$, $\mu_Y = 30$, $\sigma_X = 10$, $\sigma_Y = 4$ and $\rho = 0.9$. Find $P(X > 115)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.0005

**Solution:**
**Step:** A question about $X$ alone uses its marginal, $X \sim N(100, 10^2)$, and the ordinary normal table. We standardize with $z = (x - \mu_X)/\sigma_X$ and use $P(X > x) = 1 - \Phi(z)$.

**Step:** $z = (115 - 100)/10 = 1.5$.

**Step:** $P(X > 115) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. The correlation $\rho = 0.9$ does not matter for a single coordinate.

---

:: id=bivariate-normal-04 kp=bivariate-normal d=2 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\mu_X = 8$, $\mu_Y = 30$, $\sigma_X = 2$, $\sigma_Y = 4$ and $\rho = -0.4$. Find $P(Y < 26)$. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.1587
**Tolerance:** 0.0005

**Solution:**
**Step:** The marginal of $Y$ is $N(\mu_Y, \sigma_Y^2) = N(30, 4^2)$, and a lower tail is $P(Y < y) = \Phi\big((y - \mu_Y)/\sigma_Y\big)$.

**Step:** The standardized boundary is $z = (26 - 30)/4 = -1$.

**Step:** So $P(Y < 26) = \Phi(-1) = 0.1587$, read directly from the table.

---

:: id=bivariate-normal-05 kp=bivariate-normal d=2 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\sigma_X = \sigma_Y = 1$ and $\rho = 0$. Find the height of its joint density at the peak, $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$, to $4$ decimal places.

**Answer:** 0.1592
**Tolerance:** 0.0002

**Solution:**
**Step:** The density peaks at $(\mu_X, \mu_Y)$, where the exponent is $0$. Its height is $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$, with the means playing no part.

**Step:** Substitute $\sigma_X = \sigma_Y = 1$ and $\rho = 0$. The square root is $\sqrt{1 - 0} = 1$, so the height is $\dfrac{1}{2\pi}$.

**Step:** $2\pi \approx 6.2832$, so the height is $1/6.2832 \approx 0.1592$.

---

:: id=bivariate-normal-06 kp=bivariate-normal d=3 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\sigma_X = 2$, $\sigma_Y = 3$ and $\rho = 0.6$. Find the height of its joint density at the peak, to $4$ decimal places.

**Answer:** 0.0332
**Tolerance:** 0.0002

**Solution:**
**Step:** At the peak $(\mu_X, \mu_Y)$ the exponent in the density is $0$, so the height is the constant in front: $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$.

**Step:** Work out the square root first. $1 - \rho^2 = 1 - 0.36 = 0.64$, so $\sqrt{0.64} = 0.8$.

**Step:** The product $\sigma_X\sigma_Y\sqrt{1 - \rho^2}$ is $2 \cdot 3 \cdot 0.8 = 4.8$, so the denominator is $2\pi \times 4.8 \approx 30.159$.

**Step:** The height is $1/30.159 \approx 0.0332$. A stronger correlation would make the ellipses thinner and the peak taller, because the same total probability sits in less area.

---

:: id=bivariate-normal-07 kp=bivariate-normal d=3 section=bivariate-normal-sec1
? $(X, Y)$ is bivariate normal with $\sigma_X = \sigma_Y = 1$ and $\rho = 0.8$. Find the height of its joint density at the peak, to $4$ decimal places.

**Answer:** 0.2653
**Tolerance:** 0.0002

**Solution:**
**Step:** The peak height is $\dfrac{1}{2\pi\sigma_X\sigma_Y\sqrt{1 - \rho^2}}$, the constant in front of the exponential, because the exponent is $0$ at the means.

**Step:** The correlation enters through $1 - \rho^2 = 1 - 0.64 = 0.36$, and $\sqrt{0.36} = 0.6$.

**Step:** The denominator is $2\pi \cdot 1 \cdot 1 \cdot 0.6 = 3.7699$, so the height is $1/3.7699 \approx 0.2653$.

**Step:** Compare with $\rho = 0$, where the height is $0.1592$. A correlation of $0.8$ squeezes the ellipses, so the peak is higher, as the larger answer shows.

---

:: id=bivariate-normal-08 kp=bivariate-normal d=1 section=bivariate-normal-sec2
? $(X, Y)$ is bivariate normal and its correlation is $\rho = 0.7$. Which description of its contours is correct?

1. Circles centred at the means
2. Ellipses aligned with the axes
3. Ellipses tilting upward
4. Ellipses tilting downward
5. Straight lines through the means

**Correct:** 3

**Solution:**
**Step:** The contours of a bivariate normal are ellipses centred at $(\mu_X, \mu_Y)$. Their tilt follows the sign of $\rho$: upward for $\rho > 0$, downward for $\rho < 0$ and axis-aligned for $\rho = 0$.

**Step:** Here $\rho = 0.7 > 0$, so $X$ and $Y$ tend to be high together and the ellipses tilt upward, which is option 3.

**Step:** Options 1 and 2 need $\rho = 0$, option 4 needs $\rho < 0$, and straight lines would be the limit $\rho = \pm 1$, which is not an ellipse.

---

:: id=bivariate-normal-09 kp=bivariate-normal d=2 section=bivariate-normal-sec2
? $(X, Y)$ is bivariate normal with $\sigma_X = \sigma_Y = 3$ and $\rho = 0$. What do its contours look like?

1. Circles centred at the means
2. Ellipses tilting upward
3. Ellipses tilting downward
4. Thin ellipses almost along a line
5. Ellipses with different centres for each contour

**Correct:** 1

**Solution:**
**Step:** The contours are ellipses centred at $(\mu_X, \mu_Y)$. The correlation sets the tilt, and the standard deviations set how stretched the ellipse is along each axis.

**Step:** With $\rho = 0$ there is no tilt, so the ellipses line up with the axes.

**Step:** With $\sigma_X = \sigma_Y$ they are equally stretched in both directions, so the ellipses are circles. That is option 1.

**Step:** Options 2 and 3 need $\rho \neq 0$, option 4 needs $|\rho|$ near $1$, and all contours of one density share the same centre, so option 5 is wrong.

---

:: id=bivariate-normal-10 kp=bivariate-normal d=2 section=bivariate-normal-sec2
? $(X, Y)$ is bivariate normal with correlation $\rho = 0$. Which statement is correct?

1. $X$ and $Y$ are independent, because for a bivariate normal $\rho = 0$ gives independence
2. $X$ and $Y$ may still be dependent, because $\rho = 0$ never implies independence
3. $X$ and $Y$ are independent only if $\sigma_X = \sigma_Y$
4. $X$ and $Y$ are independent only if $\mu_X = \mu_Y$
5. $X$ and $Y$ are dependent, because the contours are ellipses

**Correct:** 1

**Solution:**
**Step:** For general random variables, $\rho = 0$ does not imply independence. A bivariate normal is the special case where it does: $\rho = 0$ if and only if $X$ and $Y$ are independent.

**Step:** So option 1 is correct. The word "bivariate normal" in the stem matters, since two normal marginals on their own would not be enough.

**Step:** Option 2 states the general rule, which does not apply to a bivariate normal. Options 3 and 4 add conditions on the SDs or the means that play no part in independence.

**Step:** Option 5 confuses the ellipse with dependence. With $\rho = 0$ the ellipses just line up with the axes.

---

:: id=bivariate-normal-11 kp=bivariate-normal d=2 section=bivariate-normal-sec2
? A bivariate normal pair has contours that are long, thin ellipses sloping downward. Which correlation is the most plausible?

1. $\rho = -0.95$
2. $\rho = -0.2$
3. $\rho = 0$
4. $\rho = 0.2$
5. $\rho = 0.95$

**Correct:** 1

**Solution:**
**Step:** A downward slope means that when $X$ is high, $Y$ tends to be low, so $\rho$ is negative. That rules out options 3, 4 and 5.

**Step:** Long, thin ellipses mean the points hug a line, so $|\rho|$ is close to $1$. A value like $-0.2$ would give nearly round contours with only a faint tilt.

**Step:** Combining both clues gives $\rho = -0.95$, option 1.

---

:: id=bivariate-normal-12 kp=bivariate-normal d=3 section=bivariate-normal-sec2
? $(X, Y)$ is bivariate normal. Which statements are true?

I. $X$ is normally distributed on its own.

II. If $\rho = 0$, then $X$ and $Y$ are independent.

III. If $X$ and $Y$ are independent, then $\rho \neq 0$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I. Both marginals of a bivariate normal are normal, $X \sim N(\mu_X, \sigma_X^2)$, so I is true.

**Step:** Statement II. For a bivariate normal pair, $\rho = 0$ is equivalent to independence, so II is true.

**Step:** Statement III. Independent variables always have $\mathrm{Cov} = 0$ and so $\rho = 0$, never $\rho \neq 0$. III is false.

**Step:** Only I and II hold, which is option 2.

---

:: id=bivariate-normal-13 kp=bivariate-normal d=3 section=bivariate-normal-sec2
? $(X, Y)$ is bivariate normal with $X \sim N(10, 2^2)$, $Y \sim N(20, 3^2)$ and $\rho = 0$. Find $P(X > 13 \text{ and } Y < 17)$. Use $\Phi(1.5) = 0.9332$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.0106
**Tolerance:** 0.0002

**Solution:**
**Step:** The pair is bivariate normal and $\rho = 0$, so $X$ and $Y$ are independent. Then $P(X \in A \text{ and } Y \in B) = P(X \in A)\,P(Y \in B)$.

**Step:** For $X$, $z = (13 - 10)/2 = 1.5$, so $P(X > 13) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

**Step:** For $Y$, $z = (17 - 20)/3 = -1$, so $P(Y < 17) = \Phi(-1) = 0.1587$.

**Step:** Multiply: $0.0668 \times 0.1587 \approx 0.0106$. Both events are tails, so a small product is reasonable.

---

:: id=bivariate-normal-14 kp=bivariate-normal d=4 section=bivariate-normal-sec2
? Let $Z \sim N(0, 1)$ and $W = Z^2$. Then $\mathrm{Cov}(Z, W) = E[Z^3] = 0$, so $\rho = 0$. Is $(Z, W)$ a bivariate normal pair?

1. Yes, because $\rho = 0$ implies independence for any pair
2. Yes, because $Z$ is normal
3. No: $W$ is fully determined by $Z$, so they are dependent even though $\rho = 0$, and a bivariate normal would then be impossible
4. No, but only because $W$ has a different mean from $Z$
5. Yes, because every pair with $\rho = 0$ is bivariate normal

**Correct:** 3

**Solution:**
**Step:** Recall the special fact: for a bivariate normal pair, $\rho = 0$ if and only if the variables are independent. So if $\rho = 0$ and the variables are dependent, the pair cannot be bivariate normal.

**Step:** Here $W = Z^2$ is determined by $Z$. Knowing $Z = 2$ tells us $W = 4$ exactly, so the two are strongly dependent.

**Step:** Yet the covariance is $0$, because $E[Z^3] = 0$ by symmetry. So $\rho = 0$ and dependent: the pair is not bivariate normal. Also, $W \geq 0$, so $W$ cannot even be normal. This is option 3.

**Step:** Options 1 and 5 claim $\rho = 0$ always gives independence, which is only true for bivariate normals. Option 2 forgets that both marginals must be normal. Option 4 gives a wrong reason, since means play no part.

---

:: id=bivariate-normal-15 kp=bivariate-normal d=1 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 2$, $\sigma_Y = 5$ and $\rho = 0.4$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 4

**Solution:**
**Step:** The correlation is $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\sigma_X\sigma_Y}$, so rearranging gives $\mathrm{Cov}(X, Y) = \rho\,\sigma_X\sigma_Y$.

**Step:** Substitute the standard deviations and the correlation: $0.4 \cdot 2 \cdot 5$.

**Step:** The product is $0.4 \cdot 10 = 4$. The covariance is positive because $\rho$ is.

---

:: id=bivariate-normal-16 kp=bivariate-normal d=2 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 6$, $\sigma_Y = 4$ and $\rho = -0.5$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** -12

**Solution:**
**Step:** From $\rho = \mathrm{Cov}(X, Y)/(\sigma_X\sigma_Y)$ we get $\mathrm{Cov}(X, Y) = \rho\,\sigma_X\sigma_Y$.

**Step:** The product of the standard deviations is $6 \cdot 4 = 24$, and it is always positive.

**Step:** Multiply by $\rho$: $-0.5 \cdot 24 = -12$. The sign of the covariance is the sign of $\rho$.

---

:: id=bivariate-normal-17 kp=bivariate-normal d=2 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 3$, $\sigma_Y = 6$ and $\mathrm{Cov}(X, Y) = 9$. Find $\rho$.

**Answer:** 0.5

**Solution:**
**Step:** The correlation is $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\sigma_X\sigma_Y}$. Here we know the covariance and both standard deviations, so we divide.

**Step:** The denominator is $\sigma_X\sigma_Y = 3 \cdot 6 = 18$.

**Step:** $\rho = 9/18 = 0.5$. This lies between $-1$ and $1$, as every correlation must, which is a quick check on the arithmetic.

---

:: id=bivariate-normal-18 kp=bivariate-normal d=2 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 3$, $\sigma_Y = 4$ and $\rho = 0.5$. Find $\mathrm{Var}(X + Y)$.

**Answer:** 37

**Solution:**
**Step:** For a correlated pair, $\mathrm{Var}(X + Y) = \sigma_X^2 + \sigma_Y^2 + 2\,\mathrm{Cov}(X, Y)$, with $\mathrm{Cov}(X, Y) = \rho\sigma_X\sigma_Y$. The cross term is zero only for independent variables.

**Step:** The covariance is $0.5 \cdot 3 \cdot 4 = 6$.

**Step:** $\mathrm{Var}(X + Y) = 9 + 16 + 2(6) = 37$. Without the correlation we would have found $25$, which is too small because the two move together.

---

:: id=bivariate-normal-19 kp=bivariate-normal d=3 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 3$, $\sigma_Y = 4$ and $\rho = 0.5$. Find $\mathrm{Var}(X - Y)$.

**Answer:** 13

**Solution:**
**Step:** The general rule is $\mathrm{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\,\mathrm{Cov}(X, Y)$. For a difference, $a = 1$ and $b = -1$, so $2ab = -2$.

**Step:** The covariance is $\rho\sigma_X\sigma_Y = 0.5 \cdot 3 \cdot 4 = 6$.

**Step:** $\mathrm{Var}(X - Y) = 9 + 16 - 2(6) = 13$.

**Step:** Compare with the sum of the same pair, $37$. A positive correlation makes the two rise and fall together, so their difference is steadier than their sum, and $13 < 37$ agrees.

---

:: id=bivariate-normal-20 kp=bivariate-normal d=3 section=bivariate-normal-sec3
? $(X, Y)$ is bivariate normal with $\sigma_X = 1$, $\sigma_Y = 2$ and $\rho = -0.5$. Find $\mathrm{Var}(2X + 3Y)$.

**Answer:** 28

**Solution:**
**Step:** Use $\mathrm{Var}(aX + bY) = a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\,\mathrm{Cov}(X, Y)$ with $a = 2$ and $b = 3$.

**Step:** The covariance is $\rho\sigma_X\sigma_Y = (-0.5)(1)(2) = -1$.

**Step:** The squared terms are $4(1) = 4$ and $9(4) = 36$. The cross term is $2(2)(3)(-1) = -12$.

**Step:** The total is $4 + 36 - 12 = 28$. The negative correlation partly cancels the variation, so $28$ is less than the $40$ we would get for independent variables.

---

:: id=bivariate-normal-21 kp=bivariate-normal d=3 section=bivariate-normal-sec4
? $(X, Y)$ is bivariate normal with $\mu_X = 8$, $\mu_Y = 4$, $\sigma_X = 2$, $\sigma_Y = 3$ and $\rho = 0.25$. Find $P(X + Y > 16)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.0005

**Solution:**
**Step:** A combination of a bivariate normal pair is normal, so we need its mean and its variance, with the cross term. Then standardize and use the table.

**Step:** The mean of $X + Y$ is $8 + 4 = 12$. The covariance is $0.25 \cdot 2 \cdot 3 = 1.5$.

**Step:** The variance is $4 + 9 + 2(1.5) = 16$, so $X + Y \sim N(12, 16)$ and $\sigma = 4$.

**Step:** $z = (16 - 12)/4 = 1$, so $P(X + Y > 16) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=bivariate-normal-22 kp=bivariate-normal d=4 section=bivariate-normal-sec4
? $(X, Y)$ is bivariate normal with $\mu_X = 8$, $\mu_Y = 4$, $\sigma_X = 2$, $\sigma_Y = 3$ and $\rho = 0.75$. Find $P(X > Y)$. Use $\Phi(-2) = 0.0228$.

**Answer:** 0.9772
**Tolerance:** 0.0005

**Solution:**
**Step:** "$X$ is larger than $Y$" is $D = X - Y > 0$. $D$ is normal because the pair is bivariate normal. We need its mean and its variance with the cross term.

**Step:** The mean is $8 - 4 = 4$. The covariance is $0.75 \cdot 2 \cdot 3 = 4.5$.

**Step:** For a difference the cross term is subtracted: $\mathrm{Var}(D) = 4 + 9 - 2(4.5) = 4$, so $D \sim N(4, 4)$ and $\sigma_D = 2$.

**Step:** $z = (0 - 4)/2 = -2$, and the event is an upper tail, so $P(D > 0) = 1 - \Phi(-2) = 1 - 0.0228 = 0.9772$.

**Step:** The strong correlation makes the difference steady, with variance only $4$. Had $X$ and $Y$ been independent, the variance would be $13$ and the probability smaller.

---

:: id=bivariate-normal-23 kp=bivariate-normal d=4 section=bivariate-normal-sec4
? $(X, Y)$ is bivariate normal with $\mu_X = 5$, $\mu_Y = 4$, $\sigma_X = 1$, $\sigma_Y = 2$ and $\rho = 0.5$. Find $P(2X - Y < 3)$. Use $\Phi(-1.5) = 0.0668$.

**Answer:** 0.0668
**Tolerance:** 0.0005

**Solution:**
**Step:** The combination is $2X - Y$, so $a = 2$ and $b = -1$. It is normal, with mean $a\mu_X + b\mu_Y$ and variance $a^2\sigma_X^2 + b^2\sigma_Y^2 + 2ab\,\mathrm{Cov}(X, Y)$.

**Step:** The mean is $2(5) - 4 = 6$. The covariance is $0.5 \cdot 1 \cdot 2 = 1$.

**Step:** The variance is $4(1) + 1(4) + 2(2)(-1)(1) = 4 + 4 - 4 = 4$, so $\sigma = 2$.

**Step:** $z = (3 - 6)/2 = -1.5$, so $P(2X - Y < 3) = \Phi(-1.5) = 0.0668$.

---

:: id=bivariate-normal-24 kp=bivariate-normal d=5 section=bivariate-normal-sec4
? $(X, Y)$ is bivariate normal with $\mu_X = 8$, $\mu_Y = 4$, $\sigma_X = 2$, $\sigma_Y = 3$ and $\rho = 0.25$. $W \sim N(10, 9)$ is independent of the pair. Find $P(X + Y < W)$. Use $\Phi(-0.4) = 0.3446$.

**Answer:** 0.3446
**Tolerance:** 0.0005

**Solution:**
**Step:** Turn the event into one combination, $D = X + Y - W$, and ask for $P(D < 0)$. $D$ is normal, since $X + Y$ is normal and $W$ is an independent normal.

**Step:** The mean is $8 + 4 - 10 = 2$.

**Step:** First the variance of the pair's sum. The covariance is $0.25 \cdot 2 \cdot 3 = 1.5$, so $\mathrm{Var}(X + Y) = 4 + 9 + 2(1.5) = 16$.

**Step:** $W$ is independent of the pair, so no cross term appears, and the minus sign squares away: $\mathrm{Var}(D) = 16 + 9 = 25$ and $\sigma_D = 5$.

**Step:** $z = (0 - 2)/5 = -0.4$. The event $D < 0$ is a lower tail, so $P(D < 0) = \Phi(-0.4) = 0.3446$.

**Step:** Check: the mean of $D$ is $2$, positive, so $D < 0$ should be less likely than half. $0.34$ agrees.

---

:: id=bivariate-normal-25 kp=bivariate-normal d=1 section=bivariate-normal-sec1
? How many numbers (parameters) specify a bivariate normal distribution?

**Answer:** 5

**Solution:**
**Step:** A bivariate normal needs a mean for each variable, $\mu_X$ and $\mu_Y$, which locate the centre of the ellipses.

**Step:** It needs a standard deviation for each variable, $\sigma_X$ and $\sigma_Y$, which set the spread along each axis.

**Step:** It also needs the correlation $\rho$, which sets the tilt. That makes $2 + 2 + 1 = 5$ parameters.
