:: id=variance-of-independent-sums-01 kp=variance-of-independent-sums d=1 section=variance-of-independent-sums-sec1
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 8$ and $\mathrm{Var}[Y] = 3$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 11

**Solution:**
**Step:** For independent random variables, $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. The problem says they are independent, so the rule applies.

**Step:** Substitute the two variances into the rule: $\mathrm{Var}[X + Y] = 8 + 3$.

**Step:** The result is $11$, larger than either variance alone, as a combined spread should be.

---

:: id=variance-of-independent-sums-02 kp=variance-of-independent-sums d=1 section=variance-of-independent-sums-sec1
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 9$ and $\mathrm{Var}[Y] = 4$. Find $\mathrm{Var}[X - Y]$.

**Answer:** 13

**Solution:**
**Step:** For independent $X$ and $Y$, $\mathrm{Var}[X \pm Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. The rule has the same sign for sums and for differences.

**Step:** Substitute: $\mathrm{Var}[X - Y] = 9 + 4$. Do not subtract: the variation in $Y$ makes the difference less predictable, not more.

**Step:** The result is $13$, which is larger than both given variances, as a spread of a difference should be.

---

:: id=variance-of-independent-sums-03 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec1
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 2.5$ and $\mathrm{Var}[Y] = 1.5$. Find $\mathrm{Var}[X - Y]$.

**Answer:** 4

**Solution:**
**Step:** Independence is given, so $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. The reason is that $\mathrm{Var}[X - Y] = \mathrm{Var}[X] + \mathrm{Var}[Y] - 2\,\mathrm{Cov}(X, Y)$ and independent variables have zero covariance.

**Step:** Substitute the two variances: $\mathrm{Var}[X - Y] = 2.5 + 1.5$.

**Step:** The result is $4$. Subtracting by mistake would give $1$, which is smaller than either variance, so it is easy to spot as wrong.

---

:: id=variance-of-independent-sums-04 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec1
? $X$ and $Y$ are independent with $\mathrm{SD}[X] = 3$ and $\mathrm{SD}[Y] = 4$. Find $\mathrm{SD}[X + Y]$.

**Answer:** 5

**Solution:**
**Step:** The rule is for variances, not standard deviations. So convert first: $\mathrm{Var}[X] = 3^2 = 9$ and $\mathrm{Var}[Y] = 4^2 = 16$.

**Step:** Independence is given, so $\mathrm{Var}[X + Y] = 9 + 16 = 25$.

**Step:** Take the square root to return to the units of the data: $\mathrm{SD}[X + Y] = \sqrt{25} = 5$. The SDs do not add, because $3 + 4 = 7$ is wrong.

---

:: id=variance-of-independent-sums-05 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec1
? $X$ and $Y$ are independent. Which expression equals $\mathrm{Var}[X - Y]$?

1. $\mathrm{Var}[X] - \mathrm{Var}[Y]$
2. $\mathrm{Var}[X] + \mathrm{Var}[Y]$
3. $\mathrm{Var}[Y] - \mathrm{Var}[X]$
4. $\mathrm{SD}[X] + \mathrm{SD}[Y]$
5. $\big(\mathrm{SD}[X] - \mathrm{SD}[Y]\big)^2$

**Correct:** 2

**Solution:**
**Step:** For independent variables, $\mathrm{Var}[X \pm Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. In particular, the variances add for a difference, as they do for a sum. This is option 2.

**Step:** Options 1 and 3 subtract the variances, which could even give a negative number, and a variance is never negative.

**Step:** Option 4 adds standard deviations, which are not additive. Option 5 squares a difference of SDs, which is the wrong combination and can be $0$ for two spread-out variables.

---

:: id=variance-of-independent-sums-06 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with the pmfs below. Find $\mathrm{Var}[X + Y]$.

$$\begin{array}{c|cc} x & 0 & 1 \\ \hline f(x) & 0.4 & 0.6 \end{array} \qquad \begin{array}{c|ccc} y & 1 & 2 & 4 \\ \hline f(y) & 0.2 & 0.5 & 0.3 \end{array}$$

**Answer:** 1.48

**Solution:**
**Step:** Independence is given, so $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. We need the two variances, which come from $\mathrm{Var}[W] = E[W^2] - E[W]^2$.

**Step:** For $X$: $E[X] = 0.6$ and $E[X^2] = 0.6$, so $\mathrm{Var}[X] = 0.6 - 0.36 = 0.24$.

**Step:** For $Y$: $E[Y] = 1(0.2) + 2(0.5) + 4(0.3) = 2.4$ and $E[Y^2] = 1(0.2) + 4(0.5) + 16(0.3) = 7$, so $\mathrm{Var}[Y] = 7 - 5.76 = 1.24$.

**Step:** Add: $\mathrm{Var}[X + Y] = 0.24 + 1.24 = 1.48$.

---

:: id=variance-of-independent-sums-07 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec1
? $X$, $Y$ and $Z$ are mutually independent with $\mathrm{Var}[X] = 4$, $\mathrm{Var}[Y] = 5$ and $\mathrm{Var}[Z] = 6$. Find $\mathrm{Var}[X + Y - Z]$.

**Answer:** 15

**Solution:**
**Step:** The rule extends to any number of mutually independent variables: $\mathrm{Var}[\sum a_iX_i] = \sum a_i^2\mathrm{Var}[X_i]$. The constants here are $1$, $1$ and $-1$.

**Step:** The squares are $1^2 = 1$, $1^2 = 1$ and $(-1)^2 = 1$. The minus sign on $Z$ disappears when squared.

**Step:** Substitute: $\mathrm{Var}[X + Y - Z] = 1(4) + 1(5) + 1(6)$.

**Step:** The total is $4 + 5 + 6 = 15$. Every term adds, even the one that is subtracted in the combination.

---

:: id=variance-of-independent-sums-08 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec2
? $X_1, \dots, X_8$ and $Y_1, \dots, Y_3$ are all independent. Each $X_i$ has variance $2$ and each $Y_j$ has variance $5$. Find $\mathrm{Var}\Big[\sum_{i=1}^8 X_i - \sum_{j=1}^3 Y_j\Big]$.

**Answer:** 31

**Solution:**
**Step:** The rule for independent variables is $\mathrm{Var}[\sum a_iX_i] = \sum a_i^2\mathrm{Var}[X_i]$. The eight $X$ terms each have constant $1$ and the three $Y$ terms each have constant $-1$.

**Step:** Every constant squares to $1$, so every variance is added once, and none is subtracted.

**Step:** The eight $X$ terms contribute $8 \times 2 = 16$, and the three $Y$ terms contribute $3 \times 5 = 15$.

**Step:** The total is $16 + 15 = 31$. The independent copies are all separate terms, which is different from a single $X$ multiplied by $8$, whose variance would be $64\,\mathrm{Var}[X]$.

---

:: id=variance-of-independent-sums-09 kp=variance-of-independent-sums d=1 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 3$ and $\mathrm{Var}[Y] = 2$. Find $\mathrm{Var}[2X + 5Y]$.

**Answer:** 62

**Solution:**
**Step:** For independent $X$ and $Y$, $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$. Here $a = 2$ and $b = 5$.

**Step:** Square each constant and multiply by its variance: $\mathrm{Var}[2X + 5Y] = 4(3) + 25(2)$.

**Step:** Add the two contributions: $12 + 50 = 62$. The second term dominates because its constant is larger.

---

:: id=variance-of-independent-sums-10 kp=variance-of-independent-sums d=1 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 5$ and $\mathrm{Var}[Y] = 4$. Find $\mathrm{Var}[3X - 2Y]$.

**Answer:** 61

**Solution:**
**Step:** The rule is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$, with $a = 3$ and $b = -2$ for this combination.

**Step:** The squares are $a^2 = 9$ and $b^2 = (-2)^2 = 4$, since the negative sign vanishes in the square.

**Step:** $\mathrm{Var}[3X - 2Y] = 9(5) + 4(4) = 45 + 16 = 61$.

---

:: id=variance-of-independent-sums-11 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 2$ and $\mathrm{Var}[Y] = 5$. Find $\mathrm{Var}[4X - 3Y]$.

**Answer:** 77

**Solution:**
**Step:** Independence is given, so $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$, with $a = 4$ and $b = -3$.

**Step:** Square the constants: $4^2 = 16$ and $(-3)^2 = 9$. The signs do not matter after squaring.

**Step:** $\mathrm{Var}[4X - 3Y] = 16(2) + 9(5) = 32 + 45 = 77$.

---

:: id=variance-of-independent-sums-12 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 0.5$ and $\mathrm{Var}[Y] = 1.2$. Find $\mathrm{Var}[10X + 5Y]$.

**Answer:** 80

**Solution:**
**Step:** The rule for independent variables is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$, with $a = 10$ and $b = 5$.

**Step:** Square the constants, which grows them quickly: $10^2 = 100$ and $5^2 = 25$.

**Step:** $\mathrm{Var}[10X + 5Y] = 100(0.5) + 25(1.2) = 50 + 30 = 80$.

---

:: id=variance-of-independent-sums-13 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec2
? $X$, $Y$ and $Z$ are mutually independent with $\mathrm{Var}[X] = 1$, $\mathrm{Var}[Y] = 2$ and $\mathrm{Var}[Z] = 0.5$. Find $\mathrm{Var}[2X - 3Y + 4Z + 7]$.

**Answer:** 30

**Solution:**
**Step:** The rule is $\mathrm{Var}[\sum a_iX_i + c] = \sum a_i^2\mathrm{Var}[X_i]$. The constant $c$ added at the end shifts every value by $7$ and leaves the spread unchanged.

**Step:** So the $+7$ contributes nothing, and the constants that matter are $a = 2$, $-3$ and $4$, with squares $4$, $9$ and $16$.

**Step:** Multiply each by its variance: $4(1) = 4$, $9(2) = 18$ and $16(0.5) = 8$.

**Step:** Add the three contributions: $4 + 18 + 8 = 30$.

---

:: id=variance-of-independent-sums-14 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{SD}[X] = 2$ and $\mathrm{SD}[Y] = 3$. Find $\mathrm{SD}[3X - 2Y]$. Round to $3$ decimal places.

**Answer:** 8.485
**Tolerance:** 0.001

**Solution:**
**Step:** The combination rule is for variances. Convert the standard deviations: $\mathrm{Var}[X] = 2^2 = 4$ and $\mathrm{Var}[Y] = 3^2 = 9$.

**Step:** Independence is given, so $\mathrm{Var}[3X - 2Y] = 3^2(4) + (-2)^2(9) = 36 + 36 = 72$.

**Step:** Take the square root to return to the units of the data: $\mathrm{SD}[3X - 2Y] = \sqrt{72} \approx 8.485$.

**Step:** Check: the SD is less than $3(2) + 2(3) = 12$, the sum of the scaled SDs, as it should be for independent variables, where the pieces partly cancel in the root.

---

:: id=variance-of-independent-sums-15 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent with $\mathrm{Var}[X] = 8$ and $\mathrm{Var}[Y] = 12$. Find $\mathrm{Var}\!\left[\dfrac{X + Y}{2}\right]$.

**Answer:** 5

**Solution:**
**Step:** Write the average as a scaled sum: $\dfrac{X + Y}{2} = \tfrac12 X + \tfrac12 Y$, so $a = b = \tfrac12$.

**Step:** The rule for independent variables is $\mathrm{Var}[aX + bY] = a^2\mathrm{Var}[X] + b^2\mathrm{Var}[Y]$, and $\left(\tfrac12\right)^2 = \tfrac14$.

**Step:** $\mathrm{Var}\!\left[\dfrac{X + Y}{2}\right] = \tfrac14(8) + \tfrac14(12) = 2 + 3 = 5$.

**Step:** The average is less spread out than $Y$ alone, whose variance is $12$, because the two independent errors partly cancel.

---

:: id=variance-of-independent-sums-16 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec2
? $X$ and $Y$ are independent, $\mathrm{Var}[X] = 4$ and $\mathrm{Var}[2X + 3Y] = 52$. Find $\mathrm{Var}[Y]$.

**Answer:** 4

**Solution:**
**Step:** The rule for independent variables is $\mathrm{Var}[2X + 3Y] = 2^2\mathrm{Var}[X] + 3^2\mathrm{Var}[Y]$. This time the unknown is $\mathrm{Var}[Y]$, so write it as a letter $v$.

**Step:** Substitute the known values: $52 = 4(4) + 9v = 16 + 9v$.

**Step:** Subtract $16$ from both sides, which leaves $9v = 36$.

**Step:** Divide by $9$ to get $v = \mathrm{Var}[Y] = 4$. Check: $16 + 9(4) = 52$.

---

:: id=variance-of-independent-sums-17 kp=variance-of-independent-sums d=1 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 3$, $E[X^2] = 13$, $E[Y] = 2$ and $E[Y^2] = 7$. Find $\mathrm{Var}[X + Y]$.

**Answer:** 7

**Solution:**
**Step:** The sum rule needs variances, and we have moments, so use $\mathrm{Var}[W] = E[W^2] - E[W]^2$. For $X$: $13 - 3^2 = 4$.

**Step:** For $Y$: $\mathrm{Var}[Y] = 7 - 2^2 = 3$.

**Step:** Independence is given, so $\mathrm{Var}[X + Y] = 4 + 3 = 7$.

---

:: id=variance-of-independent-sums-18 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 4$, $E[X^2] = 20$, $E[Y] = 3$ and $E[Y^2] = 14$. Find $\mathrm{Var}[3X + 2Y]$.

**Answer:** 56

**Solution:**
**Step:** The combination rule needs variances, so convert the moments with $\mathrm{Var}[W] = E[W^2] - E[W]^2$: $\mathrm{Var}[X] = 20 - 16 = 4$ and $\mathrm{Var}[Y] = 14 - 9 = 5$.

**Step:** For independent variables, $\mathrm{Var}[3X + 2Y] = 3^2\mathrm{Var}[X] + 2^2\mathrm{Var}[Y]$.

**Step:** $9(4) + 4(5) = 36 + 20 = 56$.

---

:: id=variance-of-independent-sums-19 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with the pmfs below. Find $\mathrm{Var}[2X + 3Y]$. Round to $2$ decimal places.

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f(x) & 0.2 & 0.5 & 0.3 \end{array} \qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f(y) & 0.6 & 0.4 \end{array}$$

**Answer:** 10.6
**Tolerance:** 0.005

**Solution:**
**Step:** Independence is given, so $\mathrm{Var}[2X + 3Y] = 4\,\mathrm{Var}[X] + 9\,\mathrm{Var}[Y]$. Find each variance from its pmf with $E[W^2] - E[W]^2$.

**Step:** For $X$: $E[X] = 0.5 + 0.6 = 1.1$ and $E[X^2] = 0.5 + 1.2 = 1.7$, so $\mathrm{Var}[X] = 1.7 - 1.21 = 0.49$.

**Step:** For $Y$: $E[Y] = 0.6 + 1.2 = 1.8$ and $E[Y^2] = 0.6 + 3.6 = 4.2$, so $\mathrm{Var}[Y] = 4.2 - 3.24 = 0.96$.

**Step:** $4(0.49) + 9(0.96) = 1.96 + 8.64 = 10.6$.

---

:: id=variance-of-independent-sums-20 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with $E[X] = 6$, $E[X^2] = 40$, $E[Y] = 5$ and $E[Y^2] = 30$. Find $\mathrm{Var}[2X - 5Y]$.

**Answer:** 141

**Solution:**
**Step:** Convert the moments to variances with $\mathrm{Var}[W] = E[W^2] - E[W]^2$. For $X$: $40 - 6^2 = 4$.

**Step:** For $Y$: $30 - 5^2 = 5$. The raw moments alone are not the variances, so do not skip this conversion.

**Step:** For independent variables, $\mathrm{Var}[2X - 5Y] = 2^2\mathrm{Var}[X] + (-5)^2\mathrm{Var}[Y]$. The minus sign disappears when $-5$ is squared.

**Step:** $4(4) + 25(5) = 16 + 125 = 141$.

---

:: id=variance-of-independent-sums-21 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec3
? A fair six-sided die is rolled, giving $X$, and a fair coin is tossed independently, giving $Y = 1$ for heads and $Y = 0$ for tails. Find $\mathrm{Var}[X + Y]$. Round to $4$ decimal places.

**Answer:** 3.1667
**Tolerance:** 0.0001

**Solution:**
**Step:** The roll and the toss are independent, so $\mathrm{Var}[X + Y] = \mathrm{Var}[X] + \mathrm{Var}[Y]$. Find each variance from $E[W^2] - E[W]^2$.

**Step:** For the die, $E[X] = 3.5$ and $E[X^2] = \dfrac{1 + 4 + 9 + 16 + 25 + 36}{6} = \dfrac{91}{6}$. So $\mathrm{Var}[X] = \dfrac{91}{6} - \dfrac{49}{4} = \dfrac{35}{12} \approx 2.9167$.

**Step:** For the coin, $E[Y] = 0.5$ and $E[Y^2] = 0.5$, so $\mathrm{Var}[Y] = 0.5 - 0.25 = 0.25$.

**Step:** Add: $\dfrac{35}{12} + \dfrac14 = \dfrac{38}{12} = \dfrac{19}{6} \approx 3.1667$.

---

:: id=variance-of-independent-sums-22 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec3
? $X$ and $Y$ are independent with the pmfs below. Find $\mathrm{Var}[3X - 4Y]$. Round to $2$ decimal places.

$$\begin{array}{c|ccc} x & -1 & 0 & 2 \\ \hline f(x) & 0.3 & 0.2 & 0.5 \end{array} \qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f(y) & 0.5 & 0.5 \end{array}$$

**Answer:** 32.29
**Tolerance:** 0.005

**Solution:**
**Step:** Independence is given, so $\mathrm{Var}[3X - 4Y] = 3^2\mathrm{Var}[X] + (-4)^2\mathrm{Var}[Y]$. We need each variance from its pmf.

**Step:** For $X$: $E[X] = (-1)(0.3) + 0 + 2(0.5) = 0.7$ and $E[X^2] = 1(0.3) + 0 + 4(0.5) = 2.3$, so $\mathrm{Var}[X] = 2.3 - 0.49 = 1.81$.

**Step:** For $Y$: $E[Y] = 0.5 + 1.5 = 2$ and $E[Y^2] = 0.5 + 4.5 = 5$, so $\mathrm{Var}[Y] = 5 - 4 = 1$.

**Step:** Combine, squaring the constants so the minus sign on $4Y$ disappears: $9(1.81) + 16(1) = 16.29 + 16 = 32.29$.

---

:: id=variance-of-independent-sums-23 kp=variance-of-independent-sums d=2 section=variance-of-independent-sums-sec4
? A washer and a bolt are stacked, and their thicknesses are independent. The washer has standard deviation $0.03$ mm and the bolt head $0.04$ mm. Find the standard deviation of the total thickness.

**Answer:** 0.05

**Solution:**
**Step:** The total thickness is $W + B$ with $W$ and $B$ independent. Independent variances add, and standard deviations do not, so convert: $0.03^2 = 0.0009$ and $0.04^2 = 0.0016$.

**Step:** $\mathrm{Var}[W + B] = 0.0009 + 0.0016 = 0.0025$.

**Step:** $\mathrm{SD} = \sqrt{0.0025} = 0.05$ mm. Adding the SDs would give $0.07$, which overstates the spread.

---

:: id=variance-of-independent-sums-24 kp=variance-of-independent-sums d=4 section=variance-of-independent-sums-sec4
? An inspection costs $C = 50 + 4X + 3Y$ dollars, where $X$ and $Y$ are independent with $\mathrm{SD}[X] = 2$ and $\mathrm{SD}[Y] = 1.5$. Find $\mathrm{SD}[C]$. Round to $3$ decimal places.

**Answer:** 9.179
**Tolerance:** 0.001

**Solution:**
**Step:** The fixed $50$ shifts every cost by the same amount, so it does not change the spread. The spread comes from $4X + 3Y$.

**Step:** Convert the standard deviations to variances: $\mathrm{Var}[X] = 2^2 = 4$ and $\mathrm{Var}[Y] = 1.5^2 = 2.25$.

**Step:** For independent variables, $\mathrm{Var}[C] = 4^2(4) + 3^2(2.25) = 64 + 20.25 = 84.25$.

**Step:** Take the root: $\mathrm{SD}[C] = \sqrt{84.25} \approx 9.179$ dollars.

---

:: id=variance-of-independent-sums-25 kp=variance-of-independent-sums d=3 section=variance-of-independent-sums-sec4
? A stack is made of $16$ identical independent plates, each with thickness standard deviation $0.5$ mm. Find the standard deviation of the stack's total thickness.

**Answer:** 2

**Solution:**
**Step:** Let $T = X_1 + \dots + X_{16}$, where the plates are independent. Independent variances add, so $\mathrm{Var}[T] = 16\,\mathrm{Var}[X]$.

**Step:** One plate has $\mathrm{Var}[X] = 0.5^2 = 0.25$, so $\mathrm{Var}[T] = 16 \times 0.25 = 4$.

**Step:** The standard deviation is $\sqrt{4} = 2$ mm.

**Step:** This is $4$ times a single plate's SD, not $16$ times: with $n$ independent copies the SD of the sum grows like $\sqrt{n}$, here $\sqrt{16} = 4$.
