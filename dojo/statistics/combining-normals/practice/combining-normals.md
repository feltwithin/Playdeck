:: id=combining-normals-01 kp=combining-normals d=1 section=combining-normals-sec1
? $X_1 \sim N(4, 3)$, $X_2 \sim N(1, 2)$ and $X_3 \sim N(-2, 5)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 3
**Input:** variance:
**Answer:** 10

**Solution:**
**Step:** For mutually independent normal variables, $X_1 + X_2 + X_3 \sim N(\mu_1 + \mu_2 + \mu_3,\ \sigma_1^2 + \sigma_2^2 + \sigma_3^2)$. The second parameters are already variances, so we add them as they stand.

**Step:** The mean is $4 + 1 + (-2) = 3$.

**Step:** The variance is $3 + 2 + 5 = 10$, so $Y \sim N(3, 10)$. Its standard deviation is $\sqrt{10}$.

---

:: id=combining-normals-02 kp=combining-normals d=1 section=combining-normals-sec1
? $X_1 \sim N(6, 1)$, $X_2 \sim N(-3, 4)$ and $X_3 \sim N(2, 2)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 5
**Input:** variance:
**Answer:** 7

**Solution:**
**Step:** The sum of independent normals is normal with $\mu_Y = \sum \mu_i$ and $\sigma_Y^2 = \sum \sigma_i^2$. Each variable contributes its own mean and its own variance.

**Step:** The mean is $6 + (-3) + 2 = 5$. The negative mean is simply a number to add.

**Step:** The variance is $1 + 4 + 2 = 7$, so $Y \sim N(5, 7)$.

---

:: id=combining-normals-03 kp=combining-normals d=2 section=combining-normals-sec1
? $X_1 \sim N(1, 2^2)$, $X_2 \sim N(5, 3^2)$ and $X_3 \sim N(-4, 6)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 2
**Input:** variance:
**Answer:** 19

**Solution:**
**Step:** The sum of mutually independent normals has $\mu_Y = \sum \mu_i$ and $\sigma_Y^2 = \sum \sigma_i^2$. The key is to read each second parameter correctly: a square such as $2^2$ is a standard deviation squared, while a bare $6$ is already a variance.

**Step:** The variances are $2^2 = 4$, $3^2 = 9$ and $6$.

**Step:** The mean is $1 + 5 + (-4) = 2$ and the variance is $4 + 9 + 6 = 19$.

**Step:** So $Y \sim N(2, 19)$. Adding the numbers $2$, $3$ and $6$ as if they were variances would have given the wrong total.

---

:: id=combining-normals-04 kp=combining-normals d=2 section=combining-normals-sec1
? $X_1 \sim N(0, 1^2)$, $X_2 \sim N(2, 5^2)$ and $X_3 \sim N(7, 3^2)$ are mutually independent. Let $Y = X_1 + X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 9
**Input:** variance:
**Answer:** 35

**Solution:**
**Step:** For mutually independent normals, the means add and the variances add. All three second parameters are written as squares, so each variance is the square of the number shown.

**Step:** The variances are $1^2 = 1$, $5^2 = 25$ and $3^2 = 9$.

**Step:** The mean is $0 + 2 + 7 = 9$ and the variance is $1 + 25 + 9 = 35$.

**Step:** So $Y \sim N(9, 35)$. The standard deviation $\sqrt{35} \approx 5.9$ is not $1 + 5 + 3 = 9$: standard deviations never add.

---

:: id=combining-normals-05 kp=combining-normals d=2 section=combining-normals-sec1
? $X_1 \sim N(2, 1)$, $X_2 \sim N(3, 2)$, $X_3 \sim N(5, 3)$ and $X_4 \sim N(-1, 4)$ are mutually independent. Let $Y = X_1 + X_2 + X_3 + X_4$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 9
**Input:** variance:
**Answer:** 10

**Solution:**
**Step:** The rule does not care how many variables there are: for mutually independent normals, $\sum X_i \sim N(\sum \mu_i,\ \sum \sigma_i^2)$. Here there are four terms in each sum.

**Step:** The mean is $2 + 3 + 5 + (-1) = 9$.

**Step:** The variance is $1 + 2 + 3 + 4 = 10$, so $Y \sim N(9, 10)$.

---

:: id=combining-normals-06 kp=combining-normals d=3 section=combining-normals-sec1
? A machine fills three packets one after another. Each packet's weight is independent of the others and follows $N(5, 4)$ in grams. Let $S$ be the total weight of the three packets. Find the mean and the variance of $S$.

**Input:** mean:
**Answer:** 15
**Input:** variance:
**Answer:** 12

**Solution:**
**Step:** The three packets are separate, independent variables $X_1, X_2, X_3$ with the same distribution. The total is $S = X_1 + X_2 + X_3$, and the reproductive property says $S \sim N(\sum \mu_i,\ \sum \sigma_i^2)$.

**Step:** The mean is $5 + 5 + 5 = 15$.

**Step:** Each packet adds its own variance, so the variance is $4 + 4 + 4 = 12$.

**Step:** So $S \sim N(15, 12)$. This is not $3X_1$: tripling one packet would give variance $3^2 \cdot 4 = 36$.

**Step:** Check by common sense. The three packets' errors partly cancel (one high, one low), so $S$ varies less than a single packet tripled. A variance of $12$ against $36$ matches that.

---

:: id=combining-normals-07 kp=combining-normals d=3 section=combining-normals-sec1
? $X_1, X_2, X_3$ are independent copies of the same normal variable with mean $\mu$ and variance $\sigma^2$. Let $S = X_1 + X_2 + X_3$ and $T = 3X_1$. Which statements are true?

I. $E[S] = E[T]$.

II. $\mathrm{Var}[S] = 3\sigma^2$ and $\mathrm{Var}[T] = 9\sigma^2$.

III. $S$ and $T$ have the same distribution.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I. Expectation is linear, so $E[S] = 3\mu$ and $E[T] = 3\mu$. The means agree, and I is true.

**Step:** Statement II. Independent variances add, so $\mathrm{Var}[S] = \sigma^2 + \sigma^2 + \sigma^2 = 3\sigma^2$. A constant comes out squared, so $\mathrm{Var}[T] = 3^2\sigma^2 = 9\sigma^2$. II is true.

**Step:** Statement III. Both $S$ and $T$ are normal with mean $3\mu$, but their variances are $3\sigma^2$ and $9\sigma^2$. Different variances mean different distributions, so III is false.

**Step:** Only I and II hold, which is option 3. The picture to keep: $S$ sums three separate draws that partly cancel, while $T$ multiplies one draw by three.

---

:: id=combining-normals-08 kp=combining-normals d=1 section=combining-normals-sec2
? $X_1 \sim N(3, 2)$, $X_2 \sim N(1, 1)$ and $X_3 \sim N(4, 2)$ are mutually independent. Let $Y = X_1 - X_2 - X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** -2
**Input:** variance:
**Answer:** 5

**Solution:**
**Step:** Write $Y = a_1X_1 + a_2X_2 + a_3X_3$ with $a_1 = 1$, $a_2 = -1$ and $a_3 = -1$. For independent normals, $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$.

**Step:** The mean keeps the signs: $3 - 1 - 4 = -2$.

**Step:** The variance squares each constant, so every sign becomes $+$: $1(2) + 1(1) + 1(2) = 5$. So $Y \sim N(-2, 5)$.

---

:: id=combining-normals-09 kp=combining-normals d=1 section=combining-normals-sec2
? $X_1 \sim N(5, 3)$, $X_2 \sim N(2, 2)$ and $X_3 \sim N(-1, 4)$ are mutually independent. Let $Y = X_1 - X_2 + X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 2
**Input:** variance:
**Answer:** 9

**Solution:**
**Step:** The constants are $1$, $-1$ and $1$, and the rule is $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$ for mutually independent normals.

**Step:** The mean is $5 - 2 + (-1) = 2$.

**Step:** The variance is $3 + 2 + 4 = 9$, because $(-1)^2 = 1$. The subtraction lowers the mean but does not lower the spread. So $Y \sim N(2, 9)$.

---

:: id=combining-normals-10 kp=combining-normals d=2 section=combining-normals-sec2
? $X_1 \sim N(2, 1)$, $X_2 \sim N(-3, 2)$ and $X_3 \sim N(1, 1)$ are mutually independent. Let $Y = 2X_1 - 3X_2 + 4X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 17
**Input:** variance:
**Answer:** 38

**Solution:**
**Step:** With constants $a_1 = 2$, $a_2 = -3$ and $a_3 = 4$, the rule is $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$ for independent normals. The mean uses the constants and the variance uses their squares.

**Step:** The mean is $2(2) + (-3)(-3) + 4(1) = 4 + 9 + 4 = 17$.

**Step:** The variance is $4(1) + 9(2) + 16(1) = 4 + 18 + 16 = 38$.

**Step:** So $Y \sim N(17, 38)$. The $-3$ made a positive contribution to the mean, because $X_2$ has a negative mean, and a positive one to the variance, as every square does.

---

:: id=combining-normals-11 kp=combining-normals d=2 section=combining-normals-sec2
? $X_1 \sim N(0, 2)$, $X_2 \sim N(5, 1)$ and $X_3 \sim N(4, 3)$ are mutually independent. Let $Y = 3X_1 + X_2 - 2X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** -3
**Input:** variance:
**Answer:** 31

**Solution:**
**Step:** The constants are $a_1 = 3$, $a_2 = 1$ and $a_3 = -2$. For mutually independent normals, $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$.

**Step:** The mean is $3(0) + 1(5) + (-2)(4) = 0 + 5 - 8 = -3$.

**Step:** The variance is $9(2) + 1(1) + 4(3) = 18 + 1 + 12 = 31$.

**Step:** So $Y \sim N(-3, 31)$. The weight $-2$ on $X_3$ pulls the mean down, while all three squared weights push the variance up.

---

:: id=combining-normals-12 kp=combining-normals d=3 section=combining-normals-sec2
? $X_1 \sim N(1, 2^2)$, $X_2 \sim N(6, 3^2)$ and $X_3 \sim N(-2, 1^2)$ are mutually independent. Let $Y = 4X_1 - X_2 + 2X_3 + 10$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 4
**Input:** variance:
**Answer:** 77

**Solution:**
**Step:** The combination is $Y = a_1X_1 + a_2X_2 + a_3X_3 + c$ with $a_1 = 4$, $a_2 = -1$, $a_3 = 2$ and $c = 10$. For independent normals, $Y \sim N(\sum a_i\mu_i + c,\ \sum a_i^2\sigma_i^2)$: the constant $c$ shifts the mean only.

**Step:** The variances are written as squares, so they are $2^2 = 4$, $3^2 = 9$ and $1^2 = 1$.

**Step:** The mean is $4(1) + (-1)(6) + 2(-2) + 10 = 4 - 6 - 4 + 10 = 4$.

**Step:** The variance is $16(4) + 1(9) + 4(1) = 64 + 9 + 4 = 77$. The $+10$ does not appear here.

**Step:** So $Y \sim N(4, 77)$. A quick check: the largest contribution to the variance is the $64$ from $X_1$, which carries the biggest constant, as expected.

---

:: id=combining-normals-13 kp=combining-normals d=3 section=combining-normals-sec2
? $X_1 \sim N(2, 3)$, $X_2 \sim N(5, 1)$ and $X_3 \sim N(1, 2)$ are given. Only $X_1$ and $X_2$ are known to be independent. Nothing is said about how $X_3$ relates to them. Let $Y = X_1 + X_2 + X_3$. What can be said about $Y$?

1. $Y \sim N(8, 6)$
2. $Y \sim N(8, 12)$
3. $Y \sim N(8, 36)$
4. Its mean is $8$, but its variance and its distribution cannot be found without more information about $X_3$
5. Neither its mean nor its variance can be found

**Correct:** 4

**Solution:**
**Step:** The mean of a sum is the sum of the means for any random variables, independent or not. So $E[Y] = 2 + 5 + 1 = 8$, and option 5 is wrong.

**Step:** The variance and the normality are different. The shortcut $\mathrm{Var}[Y] = \sum \sigma_i^2$ and the reproductive property both need the variables to be mutually independent. If $X_3$ may depend on $X_1$ or $X_2$, a covariance term is missing.

**Step:** Option 1 would be the variance $3 + 1 + 2 = 6$, and it is only correct if all three are mutually independent. Options 2 and 3 are arithmetic that comes from no rule at all.

**Step:** So only option 4 is safe: the mean is $8$, but the variance and even the shape of $Y$ need independence from $X_3$.

---

:: id=combining-normals-14 kp=combining-normals d=3 section=combining-normals-sec2
? $X_1, X_2, X_3$ are independent copies of $N(7, 9)$. Let $Y = 2X_1 - X_2 - X_3$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 0
**Input:** variance:
**Answer:** 54

**Solution:**
**Step:** The three variables are separate and independent, each with $\mu = 7$ and $\sigma^2 = 9$. The constants are $a_1 = 2$, $a_2 = -1$ and $a_3 = -1$, and the rule is $Y \sim N(\sum a_i\mu_i,\ \sum a_i^2\sigma_i^2)$.

**Step:** The mean is $2(7) - 7 - 7 = 14 - 14 = 0$.

**Step:** The variance squares each constant: $4(9) + 1(9) + 1(9) = 36 + 9 + 9 = 54$.

**Step:** So $Y \sim N(0, 54)$. The mean is $0$ because the positive and negative weights balance.

**Step:** Notice that a mean of $0$ does not mean a variance of $0$. The weights cancel in the mean but square into the variance, so the spread is large.

---

:: id=combining-normals-15 kp=combining-normals d=2 section=combining-normals-sec3
? $X_1 \sim N(10, 4)$, $X_2 \sim N(5, 3)$ and $X_3 \sim N(2, 2)$ are mutually independent, and $Y = X_1 + X_2 + X_3$. Find $P(Y > 20)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.1587
**Tolerance:** 0.0005

**Solution:**
**Step:** For a normal $Y \sim N(\mu, \sigma^2)$, standardize with $z = (y - \mu)/\sigma$, and use $P(Y > y) = 1 - \Phi(z)$. First we need the distribution of $Y$.

**Step:** The mean is $10 + 5 + 2 = 17$ and the variance is $4 + 3 + 2 = 9$, so $Y \sim N(17, 9)$ and $\sigma = 3$.

**Step:** Standardize the boundary: $z = (20 - 17)/3 = 1$.

**Step:** The event is an upper tail, so $P(Y > 20) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.

---

:: id=combining-normals-16 kp=combining-normals d=2 section=combining-normals-sec3
? $X_1 \sim N(10, 4)$, $X_2 \sim N(3, 5)$ and $X_3 \sim N(6, 4)$ are mutually independent, and $Y = 2X_1 - X_2 - X_3$. Find $P(Y < 16)$. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.0005

**Solution:**
**Step:** The combination is normal because the variables are independent. Its parameters are $\mu = \sum a_i\mu_i$ and $\sigma^2 = \sum a_i^2\sigma_i^2$, and then a probability comes from $P(Y < y) = \Phi\big((y - \mu)/\sigma\big)$.

**Step:** The mean is $2(10) - 3 - 6 = 11$. The variance is $4(4) + 5 + 4 = 25$, so $\sigma = 5$.

**Step:** Standardize the boundary: $z = (16 - 11)/5 = 1$.

**Step:** The event is a lower tail, so $P(Y < 16) = \Phi(1) = 0.8413$ directly from the table.

---

:: id=combining-normals-17 kp=combining-normals d=3 section=combining-normals-sec3
? $X_1 \sim N(1, 3)$, $X_2 \sim N(2, 1)$ and $X_3 \sim N(3, 2)$ are mutually independent, and $Y = X_1 - 2X_2 + X_3$. Find $P(|Y| < 4.5)$. Use $\Phi(1.5) = 0.9332$ and $\Phi(-1.5) = 0.0668$.

**Answer:** 0.8664
**Tolerance:** 0.0005

**Solution:**
**Step:** $|Y| < 4.5$ is the same as $-4.5 < Y < 4.5$, and a probability over an interval is $\Phi(z_{\text{upper}}) - \Phi(z_{\text{lower}})$ once $Y$ is standardized. The first job is the distribution of $Y$.

**Step:** The mean is $1 - 2(2) + 3 = 0$. The variance is $1(3) + 4(1) + 1(2) = 9$, so $Y \sim N(0, 9)$ and $\sigma = 3$.

**Step:** The ends standardize to $z = \pm 4.5/3 = \pm 1.5$.

**Step:** $P(-4.5 < Y < 4.5) = \Phi(1.5) - \Phi(-1.5) = 0.9332 - 0.0668 = 0.8664$.

**Step:** Check: the interval is $\pm 1.5$ standard deviations around the mean. Between $\pm 1$ and $\pm 2$ SDs the probability should lie between $68\%$ and $95\%$, and $86.6\%$ does.

---

:: id=combining-normals-18 kp=combining-normals d=3 section=combining-normals-sec3
? $X_1 \sim N(4, 2)$ and $X_2 \sim N(8, 8)$ are independent, and $Y = 2X_1 - X_2$. Find $P(|Y| > 6)$. Use $\Phi(-1.5) = 0.0668$.

**Answer:** 0.1336
**Tolerance:** 0.0005

**Solution:**
**Step:** $|Y| > 6$ means $Y < -6$ or $Y > 6$, so we need both tails and add them. First find the distribution of $Y$.

**Step:** The mean is $2(4) - 8 = 0$. The variance is $4(2) + 1(8) = 16$, so $Y \sim N(0, 16)$ and $\sigma = 4$.

**Step:** The tail ends are $z = \pm 6/4 = \pm 1.5$. The lower tail is $P(Y < -6) = \Phi(-1.5) = 0.0668$.

**Step:** By symmetry about the mean $0$, the upper tail $P(Y > 6)$ is also $0.0668$. Adding the two tails gives $0.0668 + 0.0668 = 0.1336$.

---

:: id=combining-normals-19 kp=combining-normals d=3 section=combining-normals-sec3
? $X_1 \sim N(8, 1)$, $X_2 \sim N(3, 1)$ and $X_3 \sim N(4, 4)$ are mutually independent, and $Y = X_1 + 2X_2 - X_3$. Find $P(10 < Y < 16)$. Use $\Phi(2) = 0.9772$ and $\Phi(0) = 0.5$.

**Answer:** 0.4772
**Tolerance:** 0.0005

**Solution:**
**Step:** First find the distribution of the combination, then standardize both ends of the interval and subtract: $P(c < Y < d) = \Phi(z_d) - \Phi(z_c)$.

**Step:** The mean is $8 + 2(3) - 4 = 10$. The variance is $1(1) + 4(1) + 1(4) = 9$, so $Y \sim N(10, 9)$ and $\sigma = 3$.

**Step:** The lower end is $z = (10 - 10)/3 = 0$ and the upper end is $z = (16 - 10)/3 = 2$.

**Step:** $P(10 < Y < 16) = \Phi(2) - \Phi(0) = 0.9772 - 0.5 = 0.4772$.

**Step:** Check: the interval runs from the mean up to two standard deviations above it, which is half of the $95\%$ band. Half of about $0.954$ is about $0.477$.

---

:: id=combining-normals-20 kp=combining-normals d=2 section=combining-normals-sec4
? A phone case is made from one shell and two soft pads, all independent. The shell weighs $N(50, 17)$ g and each pad weighs $N(12, 4)$ g. Find the probability that a finished case weighs more than $84$ g. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.0005

**Solution:**
**Step:** The two pads are separate items, so they are two independent variables, $P_1$ and $P_2$. The case weight is $W = S + P_1 + P_2$, and a sum of independent normals is normal.

**Step:** The mean is $50 + 12 + 12 = 74$. The variance is $17 + 4 + 4 = 25$, so $W \sim N(74, 25)$ and $\sigma = 5$.

**Step:** Standardize the boundary: $z = (84 - 74)/5 = 2$.

**Step:** The event is an upper tail, so $P(W > 84) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

---

:: id=combining-normals-21 kp=combining-normals d=3 section=combining-normals-sec4
? Resin $A$ weighs $N(2, 0.01)$ kg and resin $B$ weighs $N(1.5, 0.0225)$ kg, independently. When mixed and cured, $A$ expands to four times its volume and $B$ to twice its volume. One batch of each is cured. Let one unit of volume be the volume of $1$ kg of uncured resin. Find the probability that the cured volume is less than $10$ units. Use $\Phi(-2) = 0.0228$.

**Answer:** 0.0228
**Tolerance:** 0.0005

**Solution:**
**Step:** The cured volume is $V = 4A + 2B$, a linear combination of two independent normals with constants $4$ and $2$. Its parameters are $\mu = 4\mu_A + 2\mu_B$ and $\sigma^2 = 16\sigma_A^2 + 4\sigma_B^2$.

**Step:** The mean is $4(2) + 2(1.5) = 8 + 3 = 11$.

**Step:** The variance is $16(0.01) + 4(0.0225) = 0.16 + 0.09 = 0.25$, so $V \sim N(11, 0.25)$ and $\sigma = 0.5$.

**Step:** $z = (10 - 11)/0.5 = -2$, so $P(V < 10) = \Phi(-2) = 0.0228$.

**Step:** The answer is small because $10$ is two standard deviations below the mean, and a lower tail that far out should be a few percent at most.

---

:: id=combining-normals-22 kp=combining-normals d=3 section=combining-normals-sec4
? A course grade is $40\%$ of the quiz score plus $60\%$ of the exam score. Quiz scores are $N(60, 10^2)$ and exam scores are $N(72, 5^2)$, independently. Find the probability that a student's grade is above $72$. Use $\Phi(0.96) = 0.8315$.

**Answer:** 0.1685
**Tolerance:** 0.0005

**Solution:**
**Step:** The grade is $G = 0.4Q + 0.6E$, a linear combination of independent normals with constants $0.4$ and $0.6$. So $G \sim N(0.4\mu_Q + 0.6\mu_E,\ 0.4^2\sigma_Q^2 + 0.6^2\sigma_E^2)$.

**Step:** The mean is $0.4(60) + 0.6(72) = 24 + 43.2 = 67.2$.

**Step:** The variances are $10^2 = 100$ and $5^2 = 25$, so the variance is $0.16(100) + 0.36(25) = 16 + 9 = 25$ and $\sigma = 5$.

**Step:** $z = (72 - 67.2)/5 = 0.96$.

**Step:** $P(G > 72) = 1 - \Phi(0.96) = 1 - 0.8315 = 0.1685$.

---

:: id=combining-normals-23 kp=combining-normals d=4 section=combining-normals-sec4
? Two shifts each produce a daily output that is $N(100, 8)$ units, independently of each other. A rival plant's daily output is $N(190, 9)$ units, independent of both shifts. Find the probability that our two shifts together out-produce the rival. Use $\Phi(-2) = 0.0228$.

**Answer:** 0.9772
**Tolerance:** 0.0005

**Solution:**
**Step:** "Out-produce" means $S_1 + S_2 > R$, which is the same as $D = S_1 + S_2 - R > 0$. The two shifts are separate independent variables, and so is the rival, so $D$ is a linear combination with constants $1$, $1$ and $-1$.

**Step:** The mean is $100 + 100 - 190 = 10$.

**Step:** The variance is $8 + 8 + 9 = 25$ (the minus sign on $R$ squares away), so $D \sim N(10, 25)$ and $\sigma = 5$.

**Step:** $z = (0 - 10)/5 = -2$, so $P(D > 0) = 1 - \Phi(-2) = 1 - 0.0228 = 0.9772$.

**Step:** Sanity check: the mean margin is $10$ units, which is two standard deviations above $0$, so a win is very likely.

---

:: id=combining-normals-24 kp=combining-normals d=5 section=combining-normals-sec4
? $X_1 \sim N(30, 8)$ is the output of one line and $X_2 \sim N(12, 2)$ is the output of another, independently. Find the probability that the first line's output is more than **twice** the second line's. Use $\Phi(-1.5) = 0.0668$.

**Answer:** 0.9332
**Tolerance:** 0.0005

**Solution:**
**Step:** Translate the event into one inequality about a single combination: $X_1 > 2X_2$ is the same as $D = X_1 - 2X_2 > 0$. $D$ is a linear combination of two independent normals with constants $1$ and $-2$, so it is normal.

**Step:** The mean is $30 - 2(12) = 6$.

**Step:** The variance squares the constants: $1(8) + 4(2) = 16$, so $D \sim N(6, 16)$ and $\sigma = 4$. Using $2X_2$ means the constant $2$ enters the variance as $4$.

**Step:** Standardize the boundary $0$: $z = (0 - 6)/4 = -1.5$.

**Step:** The event is an upper tail: $P(D > 0) = 1 - \Phi(-1.5) = 1 - 0.0668 = 0.9332$.

**Step:** Check: the mean of $D$ is positive, $1.5$ standard deviations above $0$, so the event should be likely. $0.93$ agrees.

---

:: id=combining-normals-25 kp=combining-normals d=4 section=combining-normals-sec3
? $X_1 \sim N(9, 0.5)$, $X_2 \sim N(10, 1)$ and $X_3 \sim N(6, 1)$ are mutually independent, and $Y = 2X_1 - X_2 - X_3$. Find $P(|Y| < 3)$. Use $\Phi(0.5) = 0.6915$ and $\Phi(-2.5) = 0.0062$.

**Answer:** 0.6853
**Tolerance:** 0.0005

**Solution:**
**Step:** $|Y| < 3$ means $-3 < Y < 3$. Because the distribution of $Y$ may not be centred at $0$, the two ends will have different $z$-values. First the distribution of $Y$.

**Step:** The mean is $2(9) - 10 - 6 = 2$. The variance is $4(0.5) + 1 + 1 = 4$, so $Y \sim N(2, 4)$ and $\sigma = 2$.

**Step:** The upper end gives $z = (3 - 2)/2 = 0.5$. The lower end gives $z = (-3 - 2)/2 = -2.5$.

**Step:** $P(-3 < Y < 3) = \Phi(0.5) - \Phi(-2.5) = 0.6915 - 0.0062 = 0.6853$.

**Step:** The interval is not symmetric about the mean $2$: it extends $1$ above it and $5$ below, so the probability is not just $2\Phi(z) - 1$ for one $z$.
