:: id=combining-two-normals-01 kp=combining-two-normals d=1 section=combining-two-normals-sec1
? $X_1 \sim N(15, 4)$ and $X_2 \sim N(6, 5)$ are independent. Let $Y = X_1 + X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 21
**Input:** variance:
**Answer:** 9

**Solution:**
**Step:** For independent normal variables, $X_1 + X_2 \sim N(\mu_1 + \mu_2, \sigma_1^2 + \sigma_2^2)$. The second parameters are already variances, so we add them as they are.

**Step:** The mean is $15 + 6 = 21$ and the variance is $4 + 5 = 9$.

**Step:** So $Y \sim N(21, 9)$. Its standard deviation is $3$.

---

:: id=combining-two-normals-02 kp=combining-two-normals d=1 section=combining-two-normals-sec1
? $X_1 \sim N(9, 2)$ and $X_2 \sim N(-4, 5)$ are independent. Let $Y = X_1 + X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 7

**Solution:**
**Step:** The sum of independent normals is normal, with $\mu_Y = \mu_1 + \mu_2$ and $\sigma_Y^2 = \sigma_1^2 + \sigma_2^2$. The negative mean is just a number to add.

**Step:** The mean is $9 + (-4) = 5$ and the variance is $2 + 5 = 7$.

**Step:** So $Y \sim N(5, 7)$, a normal variable whose spread is larger than either input's.

---

:: id=combining-two-normals-03 kp=combining-two-normals d=2 section=combining-two-normals-sec1
? $X_1 \sim N(30, 4^2)$ and $X_2 \sim N(14, 3^2)$ are independent. Let $Y = X_1 - X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 16
**Input:** variance:
**Answer:** 25

**Solution:**
**Step:** The second parameters are written as squares, $4^2$ and $3^2$, so the variances are $16$ and $9$ and the standard deviations are $4$ and $3$.

**Step:** For a difference, $\mu_Y = \mu_1 - \mu_2 = 30 - 14 = 16$.

**Step:** The variances add even for a difference: $\sigma_Y^2 = 16 + 9 = 25$. So $Y \sim N(16, 25)$, and its standard deviation is $5$, not $4 - 3 = 1$.

---

:: id=combining-two-normals-04 kp=combining-two-normals d=2 section=combining-two-normals-sec1
? $X_1 \sim N(8, 5)$ and $X_2 \sim N(11, 6)$ are independent. Let $Y = X_1 - X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** -3
**Input:** variance:
**Answer:** 11

**Solution:**
**Step:** For independent normals, $X_1 - X_2 \sim N(\mu_1 - \mu_2, \sigma_1^2 + \sigma_2^2)$. The means subtract and the variances add.

**Step:** The mean is $8 - 11 = -3$. It is negative because $X_2$ is centred higher than $X_1$.

**Step:** The variance is $5 + 6 = 11$, so $Y \sim N(-3, 11)$.

---

:: id=combining-two-normals-05 kp=combining-two-normals d=2 section=combining-two-normals-sec1
? $X_1 \sim N(100, 6^2)$ and $X_2 \sim N(80, 8^2)$ are independent. Let $Y = X_1 + X_2$. Find the standard deviation of $Y$.

**Answer:** 10

**Solution:**
**Step:** Standard deviations do not add, but variances do. The variances are $6^2 = 36$ and $8^2 = 64$.

**Step:** The variance of the sum is $36 + 64 = 100$.

**Step:** The standard deviation is $\sqrt{100} = 10$. Adding the two standard deviations would give $14$, which is wrong.

---

:: id=combining-two-normals-06 kp=combining-two-normals d=3 section=combining-two-normals-sec1
? $X_1 \sim N(\mu_1, \sigma_1^2)$ and $X_2 \sim N(\mu_2, \sigma_2^2)$ are independent. Let $Y = X_1 - X_2$. Which statement is correct?

1. $Y \sim N(\mu_1 - \mu_2,\ \sigma_1^2 - \sigma_2^2)$
2. $Y \sim N(\mu_1 - \mu_2,\ \sigma_1^2 + \sigma_2^2)$
3. $Y \sim N(\mu_1 + \mu_2,\ \sigma_1^2 + \sigma_2^2)$
4. $Y \sim N(\mu_1 - \mu_2,\ (\sigma_1 - \sigma_2)^2)$
5. $Y \sim N(\mu_1 - \mu_2,\ \sigma_1 + \sigma_2)$

**Correct:** 2

**Solution:**
**Step:** A difference of independent normals is normal. Its mean is $\mu_1 - \mu_2$, and its variance is $\mathrm{Var}[X_1] + \mathrm{Var}[(-1)X_2] = \sigma_1^2 + \sigma_2^2$. This is option 2.

**Step:** Option 1 subtracts the variances, which could give a negative variance, and that is impossible.

**Step:** Option 3 adds the means, which belongs to a sum. Option 4 subtracts standard deviations before squaring.

**Step:** Option 5 adds standard deviations and treats the result as a variance. Only the variances add, and the units of a variance are squared units.

---

:: id=combining-two-normals-07 kp=combining-two-normals d=3 section=combining-two-normals-sec1
? $X_1 \sim N(2, 3)$ and $X_2 \sim N(1, 4)$, but the problem does not say whether they are independent. What can be said about $X_1 + X_2$?

1. $X_1 + X_2 \sim N(3, 7)$
2. $X_1 + X_2 \sim N(3, 12)$
3. $X_1 + X_2 \sim N(3, 1)$
4. Its mean is $3$, but its variance cannot be found without $\mathrm{Cov}(X_1, X_2)$
5. Neither its mean nor its variance can be found

**Correct:** 4

**Solution:**
**Step:** The mean of a sum is the sum of the means for any random variables, independent or not, so $E[X_1 + X_2] = 2 + 1 = 3$. This rules out option 5.

**Step:** The variance of a sum is $\mathrm{Var}[X_1] + \mathrm{Var}[X_2] + 2\,\mathrm{Cov}(X_1, X_2)$. Without knowing the covariance we cannot evaluate it. This is option 4.

**Step:** Option 1 assumes independence, which would make the covariance $0$ and the variance $3 + 4 = 7$, but the problem does not give it.

**Step:** Options 2 and 3 are the values $3 + 4 + 2(\text{something})$ for two particular covariances, $2.5$ and $-3$. Nothing in the problem supports either. Independence is a condition that must be checked or given.

---

:: id=combining-two-normals-08 kp=combining-two-normals d=1 section=combining-two-normals-sec2
? $X_1 \sim N(5, 3)$ and $X_2 \sim N(4, 2)$ are independent. Let $Y = 2X_1 + X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 14
**Input:** variance:
**Answer:** 14

**Solution:**
**Step:** The rule is $aX_1 + bX_2 \sim N(a\mu_1 + b\mu_2, a^2\sigma_1^2 + b^2\sigma_2^2)$ with $a = 2$ and $b = 1$.

**Step:** The mean is $2(5) + 1(4) = 14$.

**Step:** The variance is $4(3) + 1(2) = 14$, so $Y \sim N(14, 14)$. The multiplier $2$ is squared in the variance.

---

:: id=combining-two-normals-09 kp=combining-two-normals d=2 section=combining-two-normals-sec2
? $X_1 \sim N(6, 2)$ and $X_2 \sim N(3, 5)$ are independent. Let $Y = 3X_1 + X_2$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 21
**Input:** variance:
**Answer:** 23

**Solution:**
**Step:** The constants are $a = 3$ and $b = 1$. The mean uses them as they are, and the variance uses their squares.

**Step:** The mean is $3(6) + 1(3) = 18 + 3 = 21$, found with the constants as they are.

**Step:** The variance is $9(2) + 1(5) = 18 + 5 = 23$, so $Y \sim N(21, 23)$. The squared constant $9$ multiplies the variance of the first variable only.

---

:: id=combining-two-normals-10 kp=combining-two-normals d=2 section=combining-two-normals-sec2
? $X \sim N(4, 3)$ and $Y \sim N(9, 2)$ are independent. Let $W = 2X - 5Y$. Find the mean and the variance of $W$.

**Input:** mean:
**Answer:** -37
**Input:** variance:
**Answer:** 62

**Solution:**
**Step:** Here $a = 2$ and $b = -5$. In the rule $aX + bY \sim N(a\mu_X + b\mu_Y, a^2\sigma_X^2 + b^2\sigma_Y^2)$ the signs matter in the mean but vanish in the variance.

**Step:** The mean is $2(4) + (-5)(9) = 8 - 45 = -37$.

**Step:** The variance is $4(3) + 25(2) = 12 + 50 = 62$. So $W \sim N(-37, 62)$.

---

:: id=combining-two-normals-11 kp=combining-two-normals d=3 section=combining-two-normals-sec2
? $X \sim N(1, 6)$ and $Y \sim N(2, 1)$ are independent. Let $W = X - 4Y$. Find the mean and the variance of $W$.

**Input:** mean:
**Answer:** -7
**Input:** variance:
**Answer:** 22

**Solution:**
**Step:** Write $W = aX + bY$ with $a = 1$ and $b = -4$.

**Step:** The mean is $a\mu_X + b\mu_Y = 1(1) + (-4)(2) = 1 - 8 = -7$.

**Step:** The variance is $a^2\sigma_X^2 + b^2\sigma_Y^2 = 1(6) + 16(1) = 22$.

**Step:** So $W \sim N(-7, 22)$. A subtraction never subtracts variance: the $-4$ squares to $+16$ and the spread grows.

---

:: id=combining-two-normals-12 kp=combining-two-normals d=3 section=combining-two-normals-sec2
? $X \sim N(10, 3^2)$ and $Y \sim N(5, 2^2)$ are independent. Let $W = 4X - 3Y + 7$. Find the mean and the variance of $W$.

**Input:** mean:
**Answer:** 32
**Input:** variance:
**Answer:** 180

**Solution:**
**Step:** The variances are $3^2 = 9$ and $2^2 = 4$. The constants are $a = 4$ and $b = -3$, and the $+7$ at the end shifts the mean only.

**Step:** The mean is $4(10) - 3(5) + 7 = 40 - 15 + 7 = 32$.

**Step:** The variance is $16(9) + 9(4) = 144 + 36 = 180$. The added $7$ contributes nothing.

**Step:** Together, $W \sim N(32, 180)$, so its standard deviation is $\sqrt{180} \approx 13.4$.

---

:: id=combining-two-normals-13 kp=combining-two-normals d=3 section=combining-two-normals-sec2
? $X_1$ and $X_2$ are independent and both are $N(50, 16)$. Let $M = \dfrac{X_1 + X_2}{2}$. Find the mean and the variance of $M$.

**Input:** mean:
**Answer:** 50
**Input:** variance:
**Answer:** 8

**Solution:**
**Step:** Write the average as $M = \tfrac12X_1 + \tfrac12X_2$, so $a = b = \tfrac12$.

**Step:** The mean is $\tfrac12(50) + \tfrac12(50) = 50$. Averaging does not move the centre.

**Step:** The variance is $\tfrac14(16) + \tfrac14(16) = 8$, half of one variable's variance.

**Step:** So $M \sim N(50, 8)$. This matches the sample-mean rule $\sigma^2/n$ with $n = 2$.

---

:: id=combining-two-normals-14 kp=combining-two-normals d=2 section=combining-two-normals-sec2
? $X \sim N(8, 2)$ and $Y \sim N(5, 3)$ are independent. What is the distribution of $3X - Y$?

1. $N(19, 15)$
2. $N(19, 21)$
3. $N(29, 21)$
4. $N(19, 9)$
5. $N(19, 5)$

**Correct:** 2

**Solution:**
**Step:** The mean is $3(8) - 5 = 19$. For the variance, each constant is squared: $3^2(2) + (-1)^2(3) = 18 + 3 = 21$. This gives $N(19, 21)$, option 2.

**Step:** Option 1 subtracts the variance of $Y$, which is a mistake for a difference. Option 3 has the wrong mean: it adds $5$ instead of subtracting it.

**Step:** Option 4 forgets to square the constant $3$, giving $3(2) + 3 = 9$. Option 5 ignores the constants altogether and adds $2 + 3$.

---

:: id=combining-two-normals-15 kp=combining-two-normals d=1 section=combining-two-normals-sec3
? $X_1 \sim N(30, 5^2)$ and $X_2 \sim N(20, 12^2)$ are independent, and $Y = X_1 + X_2$. Find $P(Y \ge 63)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.00005

**Solution:**
**Step:** The sum has mean $30 + 20 = 50$ and variance $25 + 144 = 169$, so $Y \sim N(50, 169)$ and $\sigma = 13$.

**Step:** Standardize: $z = (63 - 50)/13 = 1$.

**Step:** The question asks for the upper tail, so $P(Y \ge 63) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=combining-two-normals-16 kp=combining-two-normals d=1 section=combining-two-normals-sec3
? $X_1 \sim N(12, 3^2)$ and $X_2 \sim N(8, 4^2)$ are independent, and $Y = X_1 + X_2$. Find $P(Y < 25)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.00005

**Solution:**
**Step:** The sum of independent normals is normal. It has mean $12 + 8 = 20$ and variance $9 + 16 = 25$, so $\sigma = 5$.

**Step:** Standardize the boundary by subtracting the mean and dividing by $\sigma$: $z = (25 - 20)/5 = 1$.

**Step:** The question asks for a lower tail, so $P(Y < 25) = \Phi(1) = 0.8413$. The value is above one half because $25$ is above the mean.

---

:: id=combining-two-normals-17 kp=combining-two-normals d=2 section=combining-two-normals-sec3
? $X_1 \sim N(24, 6^2)$ and $X_2 \sim N(10, 8^2)$ are independent, and $Y = X_1 - X_2$. Find $P(Y < -6)$. Use $\Phi(-2) = 0.0228$.

**Answer:** 0.0228
**Tolerance:** 0.00005

**Solution:**
**Step:** The difference has mean $24 - 10 = 14$ and variance $36 + 64 = 100$, so $\sigma = 10$. The variances add for a difference.

**Step:** Standardize: $z = (-6 - 14)/10 = -2$.

**Step:** $P(Y < -6) = \Phi(-2) = 0.0228$. It is a small tail because $-6$ is two standard deviations below the mean.

---

:: id=combining-two-normals-18 kp=combining-two-normals d=3 section=combining-two-normals-sec3
? $X_1 \sim N(5, 3^2)$ and $X_2 \sim N(7, 4^2)$ are independent, and $Y = 2X_1 + 2X_2$. Find $P(14 < Y < 34)$. Use $\Phi(1) = 0.8413$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.6826
**Tolerance:** 0.00005

**Solution:**
**Step:** The mean is $2(5) + 2(7) = 24$ and the variance is $4(9) + 4(16) = 100$, so $Y \sim N(24, 100)$ and $\sigma = 10$.

**Step:** Standardize both ends: $z_{14} = (14 - 24)/10 = -1$ and $z_{34} = (34 - 24)/10 = 1$.

**Step:** An interval is a difference of $\Phi$ values: $P(14 < Y < 34) = \Phi(1) - \Phi(-1)$.

**Step:** $0.8413 - 0.1587 = 0.6826$. This is the familiar probability within one standard deviation of the mean.

---

:: id=combining-two-normals-19 kp=combining-two-normals d=3 section=combining-two-normals-sec3
? $X_1 \sim N(20, 3^2)$ and $X_2 \sim N(7, 2^2)$ are independent, and $Y = X_1 - 2X_2$. Find $P(Y > 3)$. Use $\Phi(-0.6) = 0.2743$.

**Answer:** 0.7257
**Tolerance:** 0.00005

**Solution:**
**Step:** The mean is $20 - 2(7) = 6$ and the variance is $1(9) + 4(4) = 25$, so $Y \sim N(6, 25)$ and $\sigma = 5$.

**Step:** Standardize the boundary: $z = (3 - 6)/5 = -0.6$, so $3$ is $0.6$ standard deviations below the mean.

**Step:** The question asks for an upper tail, so $P(Y > 3) = 1 - \Phi(-0.6)$.

**Step:** $1 - 0.2743 = 0.7257$. The answer is above one half because $3$ lies below the mean $6$.

---

:: id=combining-two-normals-20 kp=combining-two-normals d=4 section=combining-two-normals-sec3
? $X_1 \sim N(30, 5^2)$ and $X_2 \sim N(10, 4^2)$ are independent, and $Y = X_1 - 3X_2$. Find $P(-13 < Y < 26)$. Use $\Phi(2) = 0.9772$ and $\Phi(-1) = 0.1587$.

**Answer:** 0.8185
**Tolerance:** 0.00005

**Solution:**
**Step:** The mean is $30 - 3(10) = 0$. The variance is $1(25) + 9(16) = 169$, so $Y \sim N(0, 169)$ and $\sigma = 13$.

**Step:** Standardize the lower end of the interval: $z = (-13 - 0)/13 = -1$.

**Step:** Standardize the upper end of the interval: $z = (26 - 0)/13 = 2$.

**Step:** An interval is a difference of two $\Phi$ values, so $P(-13 < Y < 26) = \Phi(2) - \Phi(-1) = 0.9772 - 0.1587 = 0.8185$.

---

:: id=combining-two-normals-21 kp=combining-two-normals d=3 section=combining-two-normals-sec3
? $X_1 \sim N(3, 3^2)$ and $X_2 \sim N(8, 4^2)$ are independent, and $Y = X_1 - X_2$. Find $P(Y > -8.5)$. Use $\Phi(-0.7) = 0.2420$.

**Answer:** 0.758
**Tolerance:** 0.00005

**Solution:**
**Step:** The mean is $3 - 8 = -5$ and the variance is $9 + 16 = 25$, so $Y \sim N(-5, 25)$ and $\sigma = 5$.

**Step:** Standardize the boundary, taking care with the two minus signs: $z = (-8.5 - (-5))/5 = -3.5/5 = -0.7$.

**Step:** The question asks for the upper tail, so $P(Y > -8.5) = 1 - \Phi(-0.7)$.

**Step:** Subtract the given table value: $1 - 0.2420 = 0.7580$. It is above one half because $-8.5$ is below the mean $-5$.

---

:: id=combining-two-normals-22 kp=combining-two-normals d=2 section=combining-two-normals-sec4
? A commuter's trip by route $A$ takes $N(30, 3^2)$ minutes and by route $B$ takes $N(35, 4^2)$ minutes. The two times are independent. Find the probability that route $B$ takes longer than route $A$. Use $\Phi(-1) = 0.1587$.

**Answer:** 0.8413
**Tolerance:** 0.00005

**Solution:**
**Step:** "Route $B$ takes longer" means $D = B - A > 0$. The mean is $35 - 30 = 5$ and the variance is $16 + 9 = 25$, so $\sigma = 5$.

**Step:** Standardize the boundary $0$: $z = (0 - 5)/5 = -1$.

**Step:** $P(D > 0) = 1 - \Phi(-1) = 1 - 0.1587 = 0.8413$.

---

:: id=combining-two-normals-23 kp=combining-two-normals d=4 section=combining-two-normals-sec4
? A painter covers $20\ \mathrm{m^2}$ per litre of primer and $10\ \mathrm{m^2}$ per litre of paint. The litres of primer in a can are $V_1 \sim N(0.5, 0.003^2)$ and the litres of paint in a can are $V_2 \sim N(1.0, 0.008^2)$, independent. The area covered by one can of each is $A = 20V_1 + 10V_2$. Find $P(A < 20.2)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.9772
**Tolerance:** 0.00005

**Solution:**
**Step:** $A$ is a combination of independent normals, so it is normal. Its mean is $20(0.5) + 10(1.0) = 20$ square metres.

**Step:** The variance squares the constants and the standard deviations: $20^2(0.003^2) + 10^2(0.008^2) = 400(0.000009) + 100(0.000064) = 0.0036 + 0.0064 = 0.01$, so $\sigma = 0.1$.

**Step:** Standardize the boundary: $z = (20.2 - 20)/0.1 = 2$.

**Step:** The question asks for a lower tail, so $P(A < 20.2) = \Phi(2) = 0.9772$.

---

:: id=combining-two-normals-24 kp=combining-two-normals d=4 section=combining-two-normals-sec4
? A shop earns $2$ dollars for each of $X$ orders and loses $3$ dollars for each of $Y$ returns, so its weekly profit is $P = 2X - 3Y$. Here $X \sim N(150, 6^2)$ and $Y \sim N(90, 3^2)$ are independent. Find the probability that the profit is more than $9$ dollars. Use $\Phi(-1.4) = 0.0808$.

**Answer:** 0.9192
**Tolerance:** 0.00005

**Solution:**
**Step:** The mean profit is $2(150) - 3(90) = 300 - 270 = 30$.

**Step:** The variance is $2^2(36) + 3^2(9) = 144 + 81 = 225$, so $\sigma = 15$ and $P \sim N(30, 225)$.

**Step:** Standardize the threshold with the mean and standard deviation of the profit: $z = (9 - 30)/15 = -1.4$.

**Step:** For an upper tail, $P(P > 9) = 1 - \Phi(-1.4) = 1 - 0.0808 = 0.9192$.

---

:: id=combining-two-normals-25 kp=combining-two-normals d=5 section=combining-two-normals-sec4
? A machine's output quality is $Q = 3X - 4Y + 25$, where $X \sim N(40, 4^2)$ and $Y \sim N(30, 4^2)$ are independent. Find $P(Q < 61)$. Use $\Phi(1.8) = 0.9641$.

**Answer:** 0.9641
**Tolerance:** 0.00005

**Solution:**
**Step:** $Q$ is a combination $aX + bY + c$ of independent normals with $a = 3$, $b = -4$ and $c = 25$, so $Q$ is normal. We need its mean and variance.

**Step:** The mean is $3(40) - 4(30) + 25 = 120 - 120 + 25 = 25$. The $+25$ moves the mean and nothing else.

**Step:** The variance is $9(16) + 16(16) = 144 + 256 = 400$. The constant $25$ and the minus sign on $Y$ do not matter. So $Q \sim N(25, 400)$ and $\sigma = 20$.

**Step:** Standardize: $z = (61 - 25)/20 = 36/20 = 1.8$.

**Step:** $P(Q < 61) = \Phi(1.8) = 0.9641$.
