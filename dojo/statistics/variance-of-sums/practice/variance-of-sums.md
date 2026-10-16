:: id=variance-of-sums-01 kp=variance-of-sums d=1 section=variance-of-sums-sec1
? $\mathrm{Var}[X] = 10$, $\mathrm{Var}[Y] = 4$ and $\mathrm{Cov}(X, Y) = 1$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 16

**Solution:**
**Step:** For any two random variables, $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$. The covariance is not $0$, so the cross term is needed.

**Step:** Substitute the three given numbers: $\mathrm{Var}[X + Y] = 10 + 4 + 2(1)$.

**Step:** The result is $16$. It is a little larger than $14$, the value for independent variables, because the positive covariance adds to the spread of a sum.

---

:: id=variance-of-sums-02 kp=variance-of-sums d=1 section=variance-of-sums-sec1
? $\mathrm{Var}[X] = 12$, $\mathrm{Var}[Y] = 5$ and $\mathrm{Cov}(X, Y) = 4$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 25

**Solution:**
**Step:** The rule for a sum is $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$, where the cross term is twice the covariance.

**Step:** Substitute: $\mathrm{Var}[X + Y] = 12 + 5 + 2(4) = 12 + 5 + 8$.

**Step:** The result is $25$. The cross term is large because the variables move strongly together, so their sum is much more spread out than $17$.

---

:: id=variance-of-sums-03 kp=variance-of-sums d=2 section=variance-of-sums-sec1
? $\mathrm{Var}[X] = 9$, $\mathrm{Var}[Y] = 6$ and $\mathrm{Cov}(X, Y) = 2.5$. Find $\mathrm{Var}[X - Y]$.

**Answer:** 10

**Solution:**
**Step:** For a difference, $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$. The variances add as always, and the cross term takes the minus sign.

**Step:** Substitute: $\mathrm{Var}[X - Y] = 9 + 6 - 2(2.5) = 15 - 5$.

**Step:** The result is $10$. The variables move together, so their difference is steadier than the independent value $15$.

---

:: id=variance-of-sums-04 kp=variance-of-sums d=2 section=variance-of-sums-sec1
? $\mathrm{Var}[X] = 4$, $\mathrm{Var}[Y] = 1$ and $\mathrm{Cov}(X, Y) = -1.5$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 2

**Solution:**
**Step:** The rule for a sum is $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$. The covariance is negative here, so the cross term will be negative.

**Step:** Substitute, keeping the sign of the covariance: $\mathrm{Var}[X + Y] = 4 + 1 + 2(-1.5) = 5 - 3$.

**Step:** The result is $2$. Because $X$ and $Y$ tend to move in opposite directions, the highs of one cancel the lows of the other and the sum is less spread out than $5$.

---

:: id=variance-of-sums-05 kp=variance-of-sums d=2 section=variance-of-sums-sec1
? $X$ and $Y$ are random variables that may be dependent. Which expression equals $\mathrm{Var}[X - Y]$?

1. $\mathrm{Var}[X] - \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$
2. $\mathrm{Var}[X] + \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$
3. $\mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$
4. $\mathrm{Var}[X] - \mathrm{Var}[Y] + 2\,\mathrm{Cov}(X, Y)$
5. $\mathrm{Var}[X] + \mathrm{Var}[Y]$

**Correct:** 3

**Solution:**
**Step:** Expanding $\big((X - \mu_X) - (Y - \mu_Y)\big)^2$ gives the two variances with plus signs, and a cross term $-2(X - \mu_X)(Y - \mu_Y)$. Its mean is $-2\,\mathrm{Cov}(X, Y)$. So $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$, option 3.

**Step:** Options 1 and 4 subtract $\mathrm{Var}[Y]$. The variance of $Y$ never subtracts, because the square of $-Y$'s deviation is positive.

**Step:** Option 2 is the formula for a sum, with the wrong sign on the cross term. Option 5 is the independent case, and it drops the covariance, which is only correct when $\mathrm{Cov}(X, Y) = 0$.

---

:: id=variance-of-sums-06 kp=variance-of-sums d=2 section=variance-of-sums-sec1
? $\mathrm{SD}[X] = 3$, $\mathrm{SD}[Y] = 4$ and $\mathrm{Cov}(X, Y) = 6$. Find $\mathrm{SD}[X - Y]$. Round to $3$ decimal places.

**Answer:** 3.606
**Tolerance:** 0.001

**Solution:**
**Step:** The rule works with variances, not standard deviations. Convert first: $\mathrm{Var}[X] = 3^2 = 9$ and $\mathrm{Var}[Y] = 4^2 = 16$.

**Step:** Then $\mathrm{Var}[X - Y] = 9 + 16 - 2(6) = 25 - 12 = 13$.

**Step:** Take the square root to get back to the units of the data: $\mathrm{SD}[X - Y] = \sqrt{13} \approx 3.606$.

---

:: id=variance-of-sums-07 kp=variance-of-sums d=1 section=variance-of-sums-sec2
? $\mathrm{Var}[X] = 4$, $\mathrm{Var}[Y] = 3$ and $\mathrm{Cov}(X, Y) = 1$. Find $\mathrm{Var}[3X + 2Y]$.

**Answer:** 60

**Solution:**
**Step:** The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$, with $a = 3$ and $b = 2$.

**Step:** Substitute: $\mathrm{Var}[3X + 2Y] = 9(4) + 4(3) + 2(3)(2)(1) = 36 + 12 + 12$.

**Step:** The total is $60$. The three parts are the contribution of $X$, the contribution of $Y$ and the cross term.

---

:: id=variance-of-sums-08 kp=variance-of-sums d=1 section=variance-of-sums-sec2
? $\mathrm{Var}[X] = 2$, $\mathrm{Var}[Y] = 5$ and $\mathrm{Cov}(X, Y) = 1$. Find $\mathrm{Var}[2X + Y]$.

**Answer:** 17

**Solution:**
**Step:** Use $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$ with $a = 2$ and $b = 1$.

**Step:** Substitute: $\mathrm{Var}[2X + Y] = 4(2) + 1(5) + 2(2)(1)(1) = 8 + 5 + 4$.

**Step:** The total is $17$. All three terms are positive, so the result is above the independent value $13$.

---

:: id=variance-of-sums-09 kp=variance-of-sums d=2 section=variance-of-sums-sec2
? $\mathrm{Var}[X] = 6$, $\mathrm{Var}[Y] = 7$ and $\mathrm{Cov}(X, Y) = 3$. Find $\mathrm{Var}[2X - 3Y]$.

**Answer:** 51

**Solution:**
**Step:** The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$. Here $a = 2$ and $b = -3$, so $2ab = 2(2)(-3) = -12$.

**Step:** The variance terms are $a^2\mathrm{Var}[X] = 4(6) = 24$ and $b^2\mathrm{Var}[Y] = 9(7) = 63$.

**Step:** Add the cross term $-12(3) = -36$: $\mathrm{Var}[2X - 3Y] = 24 + 63 - 36 = 51$.

---

:: id=variance-of-sums-10 kp=variance-of-sums d=2 section=variance-of-sums-sec2
? $\mathrm{Var}[X] = 5$, $\mathrm{Var}[Y] = 4$ and $\mathrm{Cov}(X, Y) = -2$. Find $\mathrm{Var}[X - 2Y]$.

**Answer:** 29

**Solution:**
**Step:** Write $X - 2Y = aX + bY$ with $a = 1$ and $b = -2$, so the rule is $\mathrm{Var} = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$ and $2ab = -4$.

**Step:** The variance terms are $1(5) = 5$ and $4(4) = 16$.

**Step:** The cross term is $-4 \times (-2) = +8$, because both the constants' product and the covariance are negative. So $\mathrm{Var}[X - 2Y] = 5 + 16 + 8 = 29$.

---

:: id=variance-of-sums-11 kp=variance-of-sums d=3 section=variance-of-sums-sec2
? $\mathrm{Var}[X] = 2$, $\mathrm{Var}[Y] = 1.5$ and $\mathrm{Cov}(X, Y) = 0.5$. Find $\mathrm{Var}[3X - 4Y + 7]$.

**Answer:** 30

**Solution:**
**Step:** Adding a constant shifts every value by the same amount, so it does not change the spread: $\mathrm{Var}[3X - 4Y + 7] = \mathrm{Var}[3X - 4Y]$.

**Step:** With $a = 3$ and $b = -4$ the rule gives $a^2\mathrm{Var}[X] = 9(2) = 18$ and $b^2\mathrm{Var}[Y] = 16(1.5) = 24$.

**Step:** The cross term is $2ab\,\mathrm{Cov}(X, Y) = 2(3)(-4)(0.5) = -12$.

**Step:** The total is $18 + 24 - 12 = 30$.

---

:: id=variance-of-sums-12 kp=variance-of-sums d=3 section=variance-of-sums-sec1
? $\mathrm{Var}[X] = \mathrm{Var}[Y] = 4$ and $\mathrm{Cov}(X, Y) = 3$. Consider these statements.

I. $\mathrm{Var}[X + Y] = 14$
II. $\mathrm{Var}[X - Y] = 2$
III. $\mathrm{Var}[X - Y] = 14$

Which statements are true?

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** For a sum, $\mathrm{Var}[X + Y] = 4 + 4 + 2(3) = 14$. Statement I is true.

**Step:** For a difference, $\mathrm{Var}[X - Y] = 4 + 4 - 2(3) = 2$. Statement II is true.

**Step:** Statement III uses the sum formula for a difference. The cross term must be subtracted, so $14$ is wrong.

**Step:** The true statements are I and II, option 3. This makes sense because $X$ and $Y$ move strongly together: their sum swings widely and their difference barely moves.

---

:: id=variance-of-sums-13 kp=variance-of-sums d=4 section=variance-of-sums-sec2
? $\mathrm{SD}[X] = 2$, $\mathrm{SD}[Y] = 1$ and $\mathrm{Cov}(X, Y) = -0.5$. Find $\mathrm{SD}[2X + 3Y]$. Round to $3$ decimal places.

**Answer:** 4.359
**Tolerance:** 0.001

**Solution:**
**Step:** The rule needs variances, so convert the standard deviations first: $\mathrm{Var}[X] = 2^2 = 4$ and $\mathrm{Var}[Y] = 1^2 = 1$.

**Step:** The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$ with $a = 2$ and $b = 3$. The variance terms are $4(4) = 16$ and $9(1) = 9$.

**Step:** The cross term is $2(2)(3)(-0.5) = -6$, so $\mathrm{Var}[2X + 3Y] = 16 + 9 - 6 = 19$.

**Step:** Take the square root to return to the units of the data: $\mathrm{SD}[2X + 3Y] = \sqrt{19} \approx 4.359$.

---

:: id=variance-of-sums-14 kp=variance-of-sums d=2 section=variance-of-sums-sec3
? $E[X] = 3$, $E[X^2] = 13$, $E[Y] = 1$, $E[Y^2] = 4$ and $E[XY] = 5$. Find $\mathrm{Var}[2X - 3Y]$.

**Answer:** 19

**Solution:**
**Step:** The rule needs $\mathrm{Var}[X]$, $\mathrm{Var}[Y]$ and $\mathrm{Cov}(X, Y)$, so we convert the moments first: $\mathrm{Var}[X] = 13 - 3^2 = 4$ and $\mathrm{Var}[Y] = 4 - 1^2 = 3$.

**Step:** The covariance is $\mathrm{Cov}(X, Y) = E[XY] - E[X]E[Y] = 5 - 3(1) = 2$.

**Step:** With $a = 2$ and $b = -3$, $\mathrm{Var}[2X - 3Y] = 4(4) + 9(3) + 2(2)(-3)(2) = 16 + 27 - 24 = 19$.

---

:: id=variance-of-sums-15 kp=variance-of-sums d=2 section=variance-of-sums-sec3
? $E[X] = 1$, $E[X^2] = 3$, $E[Y] = 2$, $E[Y^2] = 7$ and $E[XY] = 3$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 7

**Solution:**
**Step:** Convert the moments: $\mathrm{Var}[X] = 3 - 1^2 = 2$ and $\mathrm{Var}[Y] = 7 - 2^2 = 3$.

**Step:** The covariance is $E[XY] - E[X]E[Y] = 3 - 1(2) = 1$.

**Step:** For a sum, $\mathrm{Var}[X + Y] = 2 + 3 + 2(1) = 7$. The positive covariance adds $2$ to the independent value $5$.

---

:: id=variance-of-sums-16 kp=variance-of-sums d=3 section=variance-of-sums-sec3
? The joint pmf of $X$ and $Y$ is below. Find $\mathrm{Var}[X + 2Y]$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=3 \\ \hline x=0 & 0.2 & 0.2 \\ x=1 & 0.1 & 0.5 \end{array}$$

**Answer:** 4.24

**Solution:**
**Step:** Find the marginals first. The row totals are $f_X(0) = 0.4$ and $f_X(1) = 0.6$, and the column totals are $f_Y(1) = 0.3$ and $f_Y(3) = 0.7$.

**Step:** For $X$, $E[X] = 0.6$ and $E[X^2] = 0.6$, so $\mathrm{Var}[X] = 0.6 - 0.36 = 0.24$. For $Y$, $E[Y] = 0.3 + 2.1 = 2.4$ and $E[Y^2] = 0.3 + 6.3 = 6.6$, so $\mathrm{Var}[Y] = 6.6 - 5.76 = 0.84$.

**Step:** For the covariance, $E[XY] = 1(1)(0.1) + 1(3)(0.5) = 1.6$, so $\mathrm{Cov}(X, Y) = 1.6 - 0.6(2.4) = 0.16$.

**Step:** With $a = 1$ and $b = 2$, $\mathrm{Var}[X + 2Y] = 0.24 + 4(0.84) + 2(1)(2)(0.16) = 0.24 + 3.36 + 0.64 = 4.24$.

---

:: id=variance-of-sums-17 kp=variance-of-sums d=3 section=variance-of-sums-sec3
? The joint pmf of $X$ and $Y$ is below. Find $\mathrm{Var}[3X - Y]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=2 \\ \hline x=1 & 0.3 & 0.1 \\ x=2 & 0.2 & 0.4 \end{array}$$

**Answer:** 1.96

**Solution:**
**Step:** The row totals are $f_X(1) = 0.4$ and $f_X(2) = 0.6$, and the column totals are $f_Y(0) = f_Y(2) = 0.5$.

**Step:** For $X$, $E[X] = 0.4 + 1.2 = 1.6$ and $E[X^2] = 0.4 + 2.4 = 2.8$, so $\mathrm{Var}[X] = 2.8 - 2.56 = 0.24$. For $Y$, $E[Y] = 1$ and $E[Y^2] = 2$, so $\mathrm{Var}[Y] = 1$.

**Step:** Only the cells with $y = 2$ contribute to $E[XY]$: $1(2)(0.1) + 2(2)(0.4) = 1.8$. So $\mathrm{Cov}(X, Y) = 1.8 - 1.6(1) = 0.2$.

**Step:** With $a = 3$ and $b = -1$, $\mathrm{Var}[3X - Y] = 9(0.24) + 1(1) + 2(3)(-1)(0.2) = 2.16 + 1 - 1.2 = 1.96$.

---

:: id=variance-of-sums-18 kp=variance-of-sums d=4 section=variance-of-sums-sec3
? The joint pmf of $X$ and $Y$ is below. Find $\mathrm{Var}[2X + 4Y]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.20 \\ x=1 & 0.25 & 0.15 \\ x=2 & 0.20 & 0.10 \end{array}$$

**Answer:** 4.76

**Solution:**
**Step:** The row totals are $f_X(0) = 0.3$, $f_X(1) = 0.4$ and $f_X(2) = 0.3$. The column totals are $f_Y(0) = 0.55$ and $f_Y(1) = 0.45$.

**Step:** For $X$, $E[X] = 0.4 + 0.6 = 1$ and $E[X^2] = 0.4 + 1.2 = 1.6$, so $\mathrm{Var}[X] = 0.6$. For $Y$, $E[Y] = E[Y^2] = 0.45$, so $\mathrm{Var}[Y] = 0.45 - 0.2025 = 0.2475$.

**Step:** For the covariance, only the cells with $y = 1$ and $x \neq 0$ count: $E[XY] = 1(1)(0.15) + 2(1)(0.10) = 0.35$. So $\mathrm{Cov}(X, Y) = 0.35 - 1(0.45) = -0.1$.

**Step:** With $a = 2$ and $b = 4$, $\mathrm{Var}[2X + 4Y] = 4(0.6) + 16(0.2475) + 2(2)(4)(-0.1) = 2.4 + 3.96 - 1.6 = 4.76$. The negative covariance lowers the result below the independent value $6.36$.

---

:: id=variance-of-sums-19 kp=variance-of-sums d=1 section=variance-of-sums-sec4
? $\mathrm{Var}[X_1] = 4$, $\mathrm{Var}[X_2] = 6$, $\mathrm{Var}[X_3] = 5$, and $\mathrm{Cov}(X_1, X_2) = 2$, $\mathrm{Cov}(X_1, X_3) = 1$, $\mathrm{Cov}(X_2, X_3) = 3$. Find $\mathrm{Var}[X_1 + X_2 + X_3]$.

**Answer:** 27

**Solution:**
**Step:** All constants are $1$, so the variance part is $4 + 6 + 5 = 15$, and each pair adds twice its covariance.

**Step:** The cross terms are $2(2) + 2(1) + 2(3) = 4 + 2 + 6 = 12$.

**Step:** The total is $\mathrm{Var}[X_1 + X_2 + X_3] = 15 + 12 = 27$.

---

:: id=variance-of-sums-20 kp=variance-of-sums d=2 section=variance-of-sums-sec4
? $\mathrm{Var}[X_1] = 3$, $\mathrm{Var}[X_2] = 2$, $\mathrm{Var}[X_3] = 4$, and $\mathrm{Cov}(X_1, X_2) = 1$, $\mathrm{Cov}(X_1, X_3) = 2$, $\mathrm{Cov}(X_2, X_3) = 1$. Find $\mathrm{Var}[2X_1 + X_2 + 3X_3]$.

**Answer:** 84

**Solution:**
**Step:** The constants are $2$, $1$ and $3$. The variance part is $4(3) + 1(2) + 9(4) = 12 + 2 + 36 = 50$.

**Step:** Each pair adds $2a_ia_j\,\mathrm{Cov}$. Pair $(1,2)$ gives $2(2)(1)(1) = 4$, pair $(1,3)$ gives $2(2)(3)(2) = 24$ and pair $(2,3)$ gives $2(1)(3)(1) = 6$.

**Step:** The total is $50 + 4 + 24 + 6 = 84$.

---

:: id=variance-of-sums-21 kp=variance-of-sums d=3 section=variance-of-sums-sec4
? $\mathrm{Var}[X_1] = 5$, $\mathrm{Var}[X_2] = 3$, $\mathrm{Var}[X_3] = 2$, and $\mathrm{Cov}(X_1, X_2) = 1$, $\mathrm{Cov}(X_1, X_3) = -1$, $\mathrm{Cov}(X_2, X_3) = 2$. Find $\mathrm{Var}[X_1 - X_2 + X_3]$.

**Answer:** 2

**Solution:**
**Step:** The constants are $a_1 = 1$, $a_2 = -1$ and $a_3 = 1$. Every constant squares to $1$, so the variance part is $5 + 3 + 2 = 10$.

**Step:** The pair $(1,2)$ has $2a_1a_2 = -2$, so it adds $-2(1) = -2$. The pair $(1,3)$ has $2a_1a_3 = 2$, so it adds $2(-1) = -2$. The pair $(2,3)$ has $2a_2a_3 = -2$, so it adds $-2(2) = -4$.

**Step:** The cross terms total $-2 - 2 - 4 = -8$.

**Step:** The result is $\mathrm{Var}[X_1 - X_2 + X_3] = 10 - 8 = 2$. The positive covariance of $X_2$ with $X_3$ is being worked against by the opposite signs of their constants, which is why the spread shrinks so much.

---

:: id=variance-of-sums-22 kp=variance-of-sums d=4 section=variance-of-sums-sec4
? $X_1$, $X_2$ and $X_3$ have variances $3$, $4$ and $5$. $X_2$ is independent of both $X_1$ and $X_3$, and $\mathrm{Cov}(X_1, X_3) = 2$. Find $\mathrm{Var}[2X_1 + X_2 - X_3]$.

**Answer:** 13

**Solution:**
**Step:** Independent variables have covariance $0$, so two of the three cross terms vanish: $\mathrm{Cov}(X_1, X_2) = 0$ and $\mathrm{Cov}(X_2, X_3) = 0$. Only the pair $(1,3)$ remains.

**Step:** The constants are $2$, $1$ and $-1$. The variance part is $4(3) + 1(4) + 1(5) = 12 + 4 + 5 = 21$.

**Step:** The pair $(1,3)$ adds $2a_1a_3\,\mathrm{Cov}(X_1, X_3) = 2(2)(-1)(2) = -8$.

**Step:** The total is $\mathrm{Var}[2X_1 + X_2 - X_3] = 21 - 8 = 13$.

---

:: id=variance-of-sums-23 kp=variance-of-sums d=4 section=variance-of-sums-sec4
? $X_1$, $X_2$ and $X_3$ each have variance $9$, and every pair has covariance $3$. Find the variance of their mean, $\mathrm{Var}\Big[\dfrac{X_1 + X_2 + X_3}{3}\Big]$.

**Answer:** 5

**Solution:**
**Step:** The mean is $\tfrac13X_1 + \tfrac13X_2 + \tfrac13X_3$, so each constant is $a_i = \tfrac13$ and each $a_i^2 = \tfrac19$. The variance part is $3 \times \tfrac19 \times 9 = 3$.

**Step:** There are three pairs, each with $2a_ia_j = \tfrac29$ and covariance $3$, so each pair adds $\tfrac29 \times 3 = \tfrac23$.

**Step:** The three cross terms add to $3 \times \tfrac23 = 2$.

**Step:** The variance of the mean is $3 + 2 = 5$. If the three variables were independent, the answer would be $3$. The positive covariances keep it from shrinking as much.

---

:: id=variance-of-sums-24 kp=variance-of-sums d=3 section=variance-of-sums-sec2
? Two assets have yearly returns $X$ and $Y$ with $\mathrm{Var}[X] = 0.04$, $\mathrm{Var}[Y] = 0.09$ and $\mathrm{Cov}(X, Y) = -0.02$. A portfolio puts $60\%$ in the first asset and $40\%$ in the second, so its return is $V = 0.6X + 0.4Y$. Find $\mathrm{Var}[V]$.

**Answer:** 0.0192
**Tolerance:** 0.00005

**Solution:**
**Step:** The return is a combination $aX + bY$ with $a = 0.6$ and $b = 0.4$. The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y] + 2ab\,\mathrm{Cov}(X, Y)$.

**Step:** The variance terms are $0.36(0.04) = 0.0144$ and $0.16(0.09) = 0.0144$.

**Step:** The cross term is $2(0.6)(0.4)(-0.02) = -0.0096$.

**Step:** The total is $0.0144 + 0.0144 - 0.0096 = 0.0192$. The negative covariance makes the portfolio steadier than either asset's variance would suggest, which is the point of mixing assets that move in opposite directions.

---

:: id=variance-of-sums-25 kp=variance-of-sums d=5 section=variance-of-sums-sec4
? $X_1, X_2, X_3, X_4$ each have variance $4$, and every pair has covariance $1$. Find $\mathrm{Var}[2X_1 + X_2 - X_3 + X_4]$.

**Answer:** 30

**Solution:**
**Step:** The rule for $n$ variables is $\mathrm{Var}[\sum a_iX_i] = \sum a_i^2\mathrm{Var}[X_i] + 2\sum_{i<j} a_ia_j\,\mathrm{Cov}(X_i, X_j)$. The constants are $2$, $1$, $-1$ and $1$, and there are $\binom42 = 6$ pairs.

**Step:** The variance part uses the squares $4$, $1$, $1$ and $1$, which add to $7$. Then $7 \times 4 = 28$.

**Step:** Every covariance is $1$, so the cross part is $2$ times the sum of the six products $a_ia_j$. They are $2$, $-2$, $2$, $-1$, $1$ and $-1$, in the order $(1,2), (1,3), (1,4), (2,3), (2,4), (3,4)$.

**Step:** Those products add to $1$, so the cross part is $2(1)(1) = 2$.

**Step:** The total is $\mathrm{Var}[2X_1 + X_2 - X_3 + X_4] = 28 + 2 = 30$. A quick check: the products also equal $\tfrac12\big((\sum a_i)^2 - \sum a_i^2\big) = \tfrac12(9 - 7) = 1$, which agrees.
