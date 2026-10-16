:: id=rv-correlation-01 kp=rv-correlation d=1 section=rv-correlation-sec1
? $\mathrm{Cov}(X, Y) = 6$, $\mathrm{SD}(X) = 3$ and $\mathrm{SD}(Y) = 4$. Find the correlation coefficient $\rho$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The correlation coefficient is the covariance divided by the product of the standard deviations:
$$\rho = \frac{\mathrm{Cov}(X, Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}.$$
All three quantities are given, so we only substitute.

**Step:** The denominator is $\mathrm{SD}(X)\,\mathrm{SD}(Y) = 3 \times 4 = 12$.

**Step:** So $\rho = \dfrac{6}{12} = \dfrac12$. This is positive, as the covariance is, and it lies between $-1$ and $1$.

---

:: id=rv-correlation-02 kp=rv-correlation d=1 section=rv-correlation-sec1
? $\mathrm{Cov}(X, Y) = -10$, $\mathrm{SD}(X) = 2$ and $\mathrm{SD}(Y) = 8$. Find the correlation coefficient $\rho$. Give an exact fraction.

**Answer:** -\frac{5}{8}

**Solution:**
**Step:** The formula is $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$: the covariance divided by the product of the two standard deviations. The covariance is negative here, so $\rho$ will be negative too.

**Step:** The denominator is $2 \times 8 = 16$.

**Step:** $\rho = \dfrac{-10}{16} = -\dfrac58$. The sign comes from the covariance, since the standard deviations are always positive.

---

:: id=rv-correlation-03 kp=rv-correlation d=2 section=rv-correlation-sec1
? The variances of $X$ and $Y$ are $16$ and $9$, and $\mathrm{Cov}(X, Y) = 9$. Find the correlation coefficient $\rho$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The correlation coefficient is $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$. It uses **standard deviations**, but the problem gives **variances**, so the first move is to take square roots.

**Step:** $\mathrm{SD}(X) = \sqrt{16} = 4$ and $\mathrm{SD}(Y) = \sqrt9 = 3$.

**Step:** Substitute: $\rho = \dfrac{9}{4 \times 3} = \dfrac{9}{12} = \dfrac34$. Check: $\rho$ lies between $-1$ and $1$, and its sign is that of the covariance. Since $\tfrac34 > 0.7$, the relationship is strong.

---

:: id=rv-correlation-04 kp=rv-correlation d=2 section=rv-correlation-sec1
? The variances of $X$ and $Y$ are $8$ and $2$, and $\mathrm{Cov}(X, Y) = 1$. Find the correlation coefficient $\rho$. Give an exact fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The correlation coefficient is $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$, and the standard deviations are the square roots of the variances.

**Step:** $\mathrm{SD}(X) = \sqrt8 = 2\sqrt2$ and $\mathrm{SD}(Y) = \sqrt2$. Their product is $2\sqrt2 \cdot \sqrt2 = 2 \cdot 2 = 4$. Multiplying the variances first gives the same answer: $\sqrt{8 \cdot 2} = \sqrt{16} = 4$.

**Step:** So $\rho = \dfrac14$. Since $0.25 < 0.3$, the linear relationship is negligible.

---

:: id=rv-correlation-05 kp=rv-correlation d=3 section=rv-correlation-sec1
? The variances of $X$ and $Y$ are $25$ and $36$, and $\mathrm{Cov}(X, Y) = -21$. Find the correlation coefficient $\rho$. Give an exact fraction.

**Answer:** -\frac{7}{10}

**Solution:**
**Step:** Recall $\rho = \mathrm{Cov}(X, Y) / (\mathrm{SD}(X)\,\mathrm{SD}(Y))$. The inputs are variances, so we convert to standard deviations: $\mathrm{SD}(X) = \sqrt{25} = 5$ and $\mathrm{SD}(Y) = \sqrt{36} = 6$.

**Step:** The product is $5 \times 6 = 30$, so $\rho = \dfrac{-21}{30}$.

**Step:** Simplify by dividing top and bottom by $3$: $\rho = -\dfrac{7}{10} = -0.7$.

**Step:** Interpret and check. The value is in $[-1, 1]$, and the covariance $-21$ is smaller in size than $\mathrm{SD}(X)\mathrm{SD}(Y) = 30$, as it must be. A value of exactly $-0.7$ sits on the boundary between a weak and a strong relationship, so it is classified as weak.

---

:: id=rv-correlation-06 kp=rv-correlation d=1 section=rv-correlation-sec2
? $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below, with $E(X) = 0.4$, $E(Y) = 0.5$, $\mathrm{SD}(X) \approx 0.4899$ and $\mathrm{SD}(Y) = 0.5$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.4 & 0.2 \\ x=1 & 0.1 & 0.3 \end{array}$$

**Answer:** 0.41
**Tolerance:** 0.005

**Solution:**
**Step:** The formula is $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$. The means and standard deviations are given, so the missing piece is $E(XY) = \sum xy\,f(x, y)$.

**Step:** Only the cell $(1, 1)$ has $xy \ne 0$, so $E(XY) = (1)(1)(0.3) = 0.3$.

**Step:** The covariance is $0.3 - (0.4)(0.5) = 0.3 - 0.2 = 0.1$.

**Step:** Divide: $\rho \approx \dfrac{0.1}{0.4899 \times 0.5} = \dfrac{0.1}{0.24495} \approx 0.41$.

---

:: id=rv-correlation-07 kp=rv-correlation d=1 section=rv-correlation-sec2
? $X \in \{0, 1\}$ and $Y \in \{-1, 1\}$ have the joint pmf below, with $E(X) = 0.4$, $E(Y) = 0.2$, $\mathrm{SD}(X) \approx 0.4899$ and $\mathrm{SD}(Y) \approx 0.9798$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=-1 & y=1 \\ \hline x=0 & 0.1 & 0.5 \\ x=1 & 0.3 & 0.1 \end{array}$$

**Answer:** -0.58
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$. The means and standard deviations are given, so we need $E(XY)$ from the table.

**Step:** The row $x = 0$ gives $xy = 0$. In the row $x = 1$ the products are $(1)(-1) = -1$ and $(1)(1) = 1$, so $E(XY) = (-1)(0.3) + (1)(0.1) = -0.2$.

**Step:** The covariance is $-0.2 - (0.4)(0.2) = -0.2 - 0.08 = -0.28$.

**Step:** $\rho \approx \dfrac{-0.28}{0.4899 \times 0.9798} = \dfrac{-0.28}{0.48} \approx -0.58$. The negative sign shows that large $X$ goes with small $Y$ (the heavy cells are $(0, 1)$ and $(1, -1)$).

---

:: id=rv-correlation-08 kp=rv-correlation d=2 section=rv-correlation-sec2
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below, with $E(X) = 0.5$, $E(Y) = 0.9$, $\mathrm{SD}(X) = 0.5$ and $\mathrm{SD}(Y) \approx 0.8307$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.1 & 0.2 & 0.2 \\ x=1 & 0.3 & 0.1 & 0.1 \end{array}$$

**Answer:** -0.36
**Tolerance:** 0.005

**Solution:**
**Step:** The formula is $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$, and we need $E(XY) = \sum xy\,f(x, y)$ first.

**Step:** The row $x = 0$ contributes nothing, and the column $y = 0$ contributes nothing. So $E(XY) = (1)(1)(0.1) + (1)(2)(0.1) = 0.1 + 0.2 = 0.3$.

**Step:** The covariance is $0.3 - (0.5)(0.9) = 0.3 - 0.45 = -0.15$.

**Step:** $\rho \approx \dfrac{-0.15}{0.5 \times 0.8307} = \dfrac{-0.15}{0.41535} \approx -0.36$. The magnitude is between $0.3$ and $0.7$, so the negative relationship is weak.

---

:: id=rv-correlation-09 kp=rv-correlation d=2 section=rv-correlation-sec2
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below, with $E(X) = 0.5$, $E(Y) = 1$, $\mathrm{SD}(X) = 0.5$ and $\mathrm{SD}(Y) \approx 0.8944$. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.3 & 0.1 & 0.1 \\ x=1 & 0.1 & 0.1 & 0.3 \end{array}$$

**Answer:** 0.45
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$. The means and standard deviations are given. The new piece is $E(XY)$, which is the sum of $xy\,f(x, y)$ over the cells.

**Step:** Only the row $x = 1$ contributes: $E(XY) = (1)(0)(0.1) + (1)(1)(0.1) + (1)(2)(0.3) = 0 + 0.1 + 0.6 = 0.7$.

**Step:** The covariance is $0.7 - (0.5)(1) = 0.2$.

**Step:** $\rho \approx \dfrac{0.2}{0.5 \times 0.8944} = \dfrac{0.2}{0.4472} \approx 0.45$. It is positive: when $X = 1$ the larger value of $Y$ is much more likely.

---

:: id=rv-correlation-10 kp=rv-correlation d=3 section=rv-correlation-sec2
? $X \in \{1, 3\}$ and $Y \in \{2, 4\}$ have the joint pmf below. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=2 & y=4 \\ \hline x=1 & 0.2 & 0.3 \\ x=3 & 0.1 & 0.4 \end{array}$$

**Answer:** 0.22
**Tolerance:** 0.005

**Solution:**
**Step:** Nothing is given this time, so we need the three ingredients of $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$: the covariance $E(XY) - E(X)E(Y)$, and the variances $E(X^2) - E(X)^2$ and $E(Y^2) - E(Y)^2$.

**Step:** The row totals are $0.5$ and $0.5$, so $E(X) = 1(0.5) + 3(0.5) = 2$ and $E(X^2) = 1(0.5) + 9(0.5) = 5$, so $\mathrm{Var}(X) = 5 - 4 = 1$. The column totals are $0.3$ and $0.7$, so $E(Y) = 2(0.3) + 4(0.7) = 3.4$ and $E(Y^2) = 4(0.3) + 16(0.7) = 12.4$, so $\mathrm{Var}(Y) = 12.4 - 11.56 = 0.84$.

**Step:** $E(XY) = (1)(2)(0.2) + (1)(4)(0.3) + (3)(2)(0.1) + (3)(4)(0.4) = 0.4 + 1.2 + 0.6 + 4.8 = 7$. So $\mathrm{Cov}(X, Y) = 7 - (2)(3.4) = 0.2$.

**Step:** The standard deviations are $\mathrm{SD}(X) = 1$ and $\mathrm{SD}(Y) = \sqrt{0.84} \approx 0.9165$.

**Step:** $\rho \approx \dfrac{0.2}{1 \times 0.9165} \approx 0.22$. This is below $0.3$, so the linear relationship is negligible.

---

:: id=rv-correlation-11 kp=rv-correlation d=4 section=rv-correlation-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $\rho$ to $2$ decimal places.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.2 & 0.1 & 0 \\ x=1 & 0.1 & 0.2 & 0.1 \\ x=2 & 0 & 0.1 & 0.2 \end{array}$$

**Answer:** 0.67
**Tolerance:** 0.005

**Solution:**
**Step:** We need $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$, so we compute the two means, the two variances and $E(XY)$.

**Step:** The row totals are $0.3$, $0.4$ and $0.3$, so $E(X) = 0 + 0.4 + 0.6 = 1$ and $E(X^2) = 0 + 0.4 + 1.2 = 1.6$, giving $\mathrm{Var}(X) = 1.6 - 1 = 0.6$. The column totals are also $0.3$, $0.4$ and $0.3$, so $E(Y) = 0.3 + 0.8 + 0.9 = 2$ and $E(Y^2) = 0.3 + 1.6 + 2.7 = 4.6$, giving $\mathrm{Var}(Y) = 4.6 - 4 = 0.6$.

**Step:** $E(XY)$ row by row. Row $x = 1$: $1(1\cdot0.1 + 2\cdot0.2 + 3\cdot0.1) = 0.8$. Row $x = 2$: $2(1\cdot0 + 2\cdot0.1 + 3\cdot0.2) = 2(0.8) = 1.6$. Row $x = 0$ gives $0$. So $E(XY) = 2.4$.

**Step:** The covariance is $2.4 - (1)(2) = 0.4$. The standard deviations are equal, so the product of them is $\sqrt{0.6}\sqrt{0.6} = 0.6$.

**Step:** $\rho = \dfrac{0.4}{0.6} = \dfrac23 \approx 0.67$. This is below $0.7$, so it just misses the "strong" threshold.

**Step:** Check: both variables have the same variance, so $\rho$ equals the covariance divided by that variance, which matches.

---

:: id=rv-correlation-12 kp=rv-correlation d=4 section=rv-correlation-sec2
? $X \in \{1, 2\}$ and $Y \in \{3, 7\}$ have the joint pmf below. Find $\rho$.

$$\begin{array}{c|cc} f(x,y) & y=3 & y=7 \\ \hline x=1 & 0.4 & 0 \\ x=2 & 0 & 0.6 \end{array}$$

**Answer:** 1

**Solution:**
**Step:** We use $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$ and compute each part. Only the cells $(1, 3)$ and $(2, 7)$ carry probability.

**Step:** The means: $E(X) = 1(0.4) + 2(0.6) = 1.6$ and $E(Y) = 3(0.4) + 7(0.6) = 5.4$. The second moments: $E(X^2) = 0.4 + 2.4 = 2.8$ and $E(Y^2) = 9(0.4) + 49(0.6) = 33$. So $\mathrm{Var}(X) = 2.8 - 2.56 = 0.24$ and $\mathrm{Var}(Y) = 33 - 29.16 = 3.84$.

**Step:** $E(XY) = (1)(3)(0.4) + (2)(7)(0.6) = 1.2 + 8.4 = 9.6$, so $\mathrm{Cov}(X, Y) = 9.6 - (1.6)(5.4) = 9.6 - 8.64 = 0.96$.

**Step:** The product of the standard deviations is $\sqrt{0.24 \times 3.84} = \sqrt{0.9216} = 0.96$. So $\rho = 0.96 / 0.96 = 1$.

**Step:** Interpret. Here $Y = 4X - 1$ exactly (since $x = 1$ gives $y = 3$ and $x = 2$ gives $y = 7$), so the points lie exactly on an increasing straight line. That is why $\rho$ reaches its maximum value $1$. A pmf with only two points always has $\rho = \pm1$.

---

:: id=rv-correlation-13 kp=rv-correlation d=1 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 2e^{-x - 2y}$ for $x > 0$ and $y > 0$, and $0$ elsewhere. Find the correlation coefficient $\rho$.

**Answer:** 0

**Solution:**
**Step:** The support $x > 0$, $y > 0$ is a rectangle: the range of each variable does not depend on the other. If the pdf is also a product $g(x)\,h(y)$ on such a support, then $X$ and $Y$ are independent, and independent variables have $\mathrm{Cov}(X, Y) = 0$.

**Step:** Here $f(x, y) = 2e^{-x}e^{-2y} = (e^{-x})(2e^{-2y})$, an $x$-part times a $y$-part.

**Step:** So the covariance is $0$, which makes the numerator of $\rho$ zero, and $\rho = 0$. No integral is needed.

---

:: id=rv-correlation-14 kp=rv-correlation d=2 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac18(x + y)$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere, with $E(X) = E(Y) = \tfrac76$ and $\mathrm{SD}(X) = \mathrm{SD}(Y) \approx 0.5528$. Find $\rho$ to $2$ decimal places.

**Answer:** -0.09
**Tolerance:** 0.005

**Solution:**
**Step:** The pdf is a sum, so it does not factor and the variables may be dependent. The formula is $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$, and the missing piece is $E(XY) = \iint xy\,f\,dx\,dy$.

**Step:** The integrand is $xy \cdot \tfrac18(x + y) = \tfrac18(x^2 y + x y^2)$. On the square $[0, 2]^2$, $\int_0^2 x^2\,dx = \tfrac83$ and $\int_0^2 y\,dy = 2$, and the second term is the same by symmetry:

$$E(XY) = \tfrac18\Big(\tfrac83\cdot2 + 2\cdot\tfrac83\Big) = \tfrac18\cdot\tfrac{32}{3} = \tfrac43.$$

**Step:** The covariance is $\tfrac43 - \tfrac76\cdot\tfrac76 = \tfrac{48}{36} - \tfrac{49}{36} = -\tfrac1{36} \approx -0.02778$.

**Step:** $\rho \approx \dfrac{-0.02778}{0.5528 \times 0.5528} = \dfrac{-0.02778}{0.30559} \approx -0.09$. This is tiny and negative: the variables are nearly uncorrelated.

---

:: id=rv-correlation-15 kp=rv-correlation d=2 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 6(x - y)$ for $0 \le y \le x \le 1$, and $0$ elsewhere, with $E(X) = \tfrac34$, $E(Y) = \tfrac14$ and $\mathrm{SD}(X) = \mathrm{SD}(Y) \approx 0.1936$. Find $\rho$ to $2$ decimal places.

**Answer:** 0.33
**Tolerance:** 0.005

**Solution:**
**Step:** The support is a triangle, so the pdf does not give independence. We use $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$ and compute $E(XY)$ over the region where $y$ runs from $0$ to $x$.

**Step:** The inner integral is $\displaystyle\int_0^x xy\cdot6(x - y)\,dy = 6x\Big(x\cdot\tfrac{x^2}{2} - \tfrac{x^3}{3}\Big) = 6x\cdot\tfrac{x^3}{6} = x^4$.

**Step:** The outer integral is $\displaystyle E(XY) = \int_0^1 x^4\,dx = \tfrac15$.

**Step:** The covariance is $\tfrac15 - \tfrac34\cdot\tfrac14 = \tfrac{16}{80} - \tfrac{15}{80} = \tfrac1{80} = 0.0125$.

**Step:** $\rho \approx \dfrac{0.0125}{0.1936 \times 0.1936} = \dfrac{0.0125}{0.03748} \approx 0.33$.

---

:: id=rv-correlation-16 kp=rv-correlation d=3 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3x$ for $0 \le y \le x \le 1$, and $0$ elsewhere, with $E(X) = \tfrac34$, $E(Y) = \tfrac38$, $\mathrm{SD}(X) \approx 0.1936$ and $\mathrm{SD}(Y) \approx 0.2437$. Find $\rho$ to $2$ decimal places.

**Answer:** 0.4
**Tolerance:** 0.005

**Solution:**
**Step:** The support is a triangle, so we compute the covariance from $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ and then divide by the standard deviations. For each $x$ in $[0, 1]$, $y$ runs from $0$ to $x$.

**Step:** The inner integral is $\displaystyle\int_0^x xy\cdot3x\,dy = 3x^2\cdot\tfrac{x^2}{2} = \tfrac32x^4$.

**Step:** The outer integral is $E(XY) = \displaystyle\int_0^1 \tfrac32x^4\,dx = \tfrac3{10}$.

**Step:** The covariance is $\tfrac3{10} - \tfrac34\cdot\tfrac38 = \tfrac{48}{160} - \tfrac{45}{160} = \tfrac3{160} = 0.01875$.

**Step:** $\rho \approx \dfrac{0.01875}{0.1936 \times 0.2437} = \dfrac{0.01875}{0.04718} \approx 0.40$. A weak positive relationship (between $0.3$ and $0.7$).

---

:: id=rv-correlation-17 kp=rv-correlation d=3 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac32(x^2 + y^2)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere, with $E(X) = E(Y) = \tfrac58$ and $\mathrm{SD}(X) = \mathrm{SD}(Y) \approx 0.2758$. Find $\rho$ to $2$ decimal places.

**Answer:** -0.21
**Tolerance:** 0.005

**Solution:**
**Step:** The pdf is a sum of an $x$-part and a $y$-part, so it does not factor. Use $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$, with $E(XY) = \iint xy\,f\,dx\,dy$ over the unit square.

**Step:** The integrand is $\tfrac32\big(x^3 y + x y^3\big)$. Using $\int_0^1 x^3\,dx = \tfrac14$ and $\int_0^1 y\,dy = \tfrac12$ (and the same for the second term),

$$E(XY) = \tfrac32\Big(\tfrac14\cdot\tfrac12 + \tfrac12\cdot\tfrac14\Big) = \tfrac32\cdot\tfrac14 = \tfrac38.$$

**Step:** The covariance is $\tfrac38 - \tfrac58\cdot\tfrac58 = \tfrac{24}{64} - \tfrac{25}{64} = -\tfrac1{64} = -0.015625$.

**Step:** $\rho \approx \dfrac{-0.015625}{0.2758 \times 0.2758} = \dfrac{-0.015625}{0.07607} \approx -0.21$. This is a negligible negative correlation.

---

:: id=rv-correlation-18 kp=rv-correlation d=4 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 4x^2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $\rho$ to $2$ decimal places.

**Answer:** 0.33
**Tolerance:** 0.005

**Solution:**
**Step:** Nothing is given, so we need $E(X)$, $E(Y)$, $E(XY)$, $E(X^2)$ and $E(Y^2)$, all over the triangle where $y$ runs from $0$ to $x$. The inner integral $\int_0^x 4x^2\,dy = 4x^3$ will be reused for the quantities that depend on $x$ only.

**Step:** $E(X) = \int_0^1 x\cdot4x^3\,dx = \tfrac45$ and $E(X^2) = \int_0^1 x^2\cdot4x^3\,dx = \tfrac46 = \tfrac23$. So $\mathrm{Var}(X) = \tfrac23 - \tfrac{16}{25} = \tfrac{2}{75}$.

**Step:** For $Y$, the inner integral $\int_0^x y\cdot4x^2\,dy = 2x^4$ gives $E(Y) = \int_0^1 2x^4\,dx = \tfrac25$, and $\int_0^x y^2\cdot4x^2\,dy = \tfrac43x^5$ gives $E(Y^2) = \int_0^1 \tfrac43x^5\,dx = \tfrac29$. So $\mathrm{Var}(Y) = \tfrac29 - \tfrac4{25} = \tfrac{14}{225}$.

**Step:** For the product, $\int_0^x xy\cdot4x^2\,dy = 4x^3\cdot\tfrac{x^2}{2} = 2x^5$, so $E(XY) = \int_0^1 2x^5\,dx = \tfrac13$ and $\mathrm{Cov}(X, Y) = \tfrac13 - \tfrac45\cdot\tfrac25 = \tfrac13 - \tfrac8{25} = \tfrac1{75}$.

**Step:** Now $\mathrm{SD}(X)\,\mathrm{SD}(Y) = \sqrt{\tfrac2{75}\cdot\tfrac{14}{225}} \approx \sqrt{0.0016593} \approx 0.04073$, so $\rho \approx \dfrac{0.013333}{0.04073} \approx 0.33$.

**Step:** Check: the value is positive and weak, consistent with a small positive covariance relative to the spreads.

---

:: id=rv-correlation-19 kp=rv-correlation d=5 section=rv-correlation-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 24xy$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere. Find $\rho$. Give an exact fraction.

**Answer:** -\frac{2}{3}

**Solution:**
**Step:** The support is the triangle with corners $(0, 0)$, $(1, 0)$ and $(0, 1)$, so for each $x$, $y$ runs from $0$ to $1 - x$. The variables are dependent. We need $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ and the variances $E(X^2) - E(X)^2$ and $E(Y^2) - E(Y)^2$.

**Step:** The inner integral $\displaystyle\int_0^{1-x} y\,dy = \tfrac{(1 - x)^2}{2}$ gives $E(X) = \displaystyle\int_0^1 24x^2\cdot\tfrac{(1-x)^2}{2}\,dx = 12\Big(\tfrac13 - \tfrac12 + \tfrac15\Big) = \tfrac25$, and $E(X^2) = 12\displaystyle\int_0^1 x^3(1-x)^2\,dx = 12\Big(\tfrac14 - \tfrac25 + \tfrac16\Big) = \tfrac15$. So $\mathrm{Var}(X) = \tfrac15 - \tfrac4{25} = \tfrac1{25}$.

**Step:** The pdf and the triangle are symmetric in $x$ and $y$, so $E(Y) = \tfrac25$ and $\mathrm{Var}(Y) = \tfrac1{25}$ as well. Then $\mathrm{SD}(X) = \mathrm{SD}(Y) = \tfrac15$.

**Step:** For the product, the inner integral is $\displaystyle\int_0^{1-x} xy\cdot24xy\,dy = 24x^2\cdot\tfrac{(1-x)^3}{3} = 8x^2(1-x)^3$, and expanding $(1-x)^3$ gives
$$E(XY) = 8\int_0^1 \big(x^2 - 3x^3 + 3x^4 - x^5\big)\,dx = 8\Big(\tfrac13 - \tfrac34 + \tfrac35 - \tfrac16\Big) = \tfrac2{15}.$$

**Step:** The covariance is $\tfrac2{15} - \tfrac25\cdot\tfrac25 = \tfrac{10}{75} - \tfrac{12}{75} = -\tfrac2{75}$.

**Step:** So $\rho = \dfrac{-2/75}{\tfrac15\cdot\tfrac15} = \dfrac{-2/75}{1/25} = -\dfrac{2}{3}$. The sign is negative because a large $x$ leaves little room for $y$ under the line $x + y = 1$, and $|\rho| \approx 0.67$ is a weak-to-strong boundary case.

---

:: id=rv-correlation-20 kp=rv-correlation d=2 section=rv-correlation-sec2
? Four pairs of random variables have the correlation coefficients below. Which pair has the strongest linear relationship?

$\rho_A = 0.65$

$\rho_B = -0.85$

$\rho_C = 0.40$

$\rho_D = -0.15$

1. Pair A
2. Pair B
3. Pair C
4. Pair D
5. None of them, because the strongest relationships are the positive ones

**Correct:** 2

**Solution:**
**Step:** The strength of a linear relationship is the **size** of $\rho$, $|\rho|$, which is the distance from $0$. The sign gives only the direction (up or down), not the strength.

**Step:** The sizes are $|\rho_A| = 0.65$, $|\rho_B| = 0.85$, $|\rho_C| = 0.40$ and $|\rho_D| = 0.15$. The largest is pair B, with $0.85 > 0.7$, which the rule of thumb calls strong.

**Step:** Option 5 is the usual trap: a negative correlation is not weaker, it is a line that slopes downward. Pair A is only weak ($0.3 \le 0.65 \le 0.7$), pair C is weak, and pair D is negligible.

---

:: id=rv-correlation-21 kp=rv-correlation d=3 section=rv-correlation-sec2
? Which statements are true?

I. The correlation coefficient of any two random variables lies between $-1$ and $1$.

II. If $\rho = 0$, then $X$ and $Y$ are independent.

III. Converting $X$ from metres to centimetres does not change $\rho$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I. Dividing the covariance by $\mathrm{SD}(X)\,\mathrm{SD}(Y)$ always gives a number with $|\rho| \le 1$. If a calculation gives a value outside this range, it contains a mistake. Statement I is true.

**Step:** Statement II. Independent variables have $\rho = 0$, but the converse fails. $\rho$ detects only a linear relationship, so variables with a curved relationship (such as $Y = X^2$ with $X$ symmetric about $0$) can have $\rho = 0$ and still be dependent. Statement II is false.

**Step:** Statement III. Multiplying $X$ by $100$ multiplies $\mathrm{Cov}(X, Y)$ by $100$ and $\mathrm{SD}(X)$ by $100$, and the two factors cancel in $\rho$. So $\rho$ is unchanged: it has no units. Statement III is true.

**Step:** So I and III are true and II is false, which is option 3.

---

:: id=rv-correlation-22 kp=rv-correlation d=3 section=rv-correlation-sec2
? Heights $X$ (in metres) and weights $Y$ (in kg) have $\mathrm{Cov}(X, Y) = 0.9$ and $\rho = 0.6$. Heights are now recorded in centimetres, $X' = 100X$. What are the new covariance and correlation coefficient?

1. $\mathrm{Cov} = 0.9$ and $\rho = 60$
2. $\mathrm{Cov} = 90$ and $\rho = 60$
3. $\mathrm{Cov} = 90$ and $\rho = 0.6$
4. $\mathrm{Cov} = 0.9$ and $\rho = 0.6$
5. $\mathrm{Cov} = 0.009$ and $\rho = 0.6$

**Correct:** 3

**Solution:**
**Step:** The covariance is the average of $(X - \mu_X)(Y - \mu_Y)$. Replacing $X$ by $100X$ multiplies the first deviation by $100$, so the covariance is multiplied by $100$: $\mathrm{Cov}(X', Y) = 100 \times 0.9 = 90$.

**Step:** The standard deviation of $X'$ is also $100$ times that of $X$: $\mathrm{SD}(X') = 100\,\mathrm{SD}(X)$. In $\rho = \mathrm{Cov}/(\mathrm{SD}(X)\mathrm{SD}(Y))$ the numerator and the denominator are both multiplied by $100$, so the factors cancel and $\rho$ stays $0.6$.

**Step:** So the covariance changes to $90$ but the correlation stays $0.6$, which is option 3. This is exactly why $\rho$ is preferred to the covariance for comparing relationships: it does not depend on the units.

**Step:** Check the other options. Options 1 and 2 give $\rho = 60$, which is impossible because $\rho$ must lie between $-1$ and $1$. Options 4 and 5 leave the covariance unchanged or shrink it, but multiplying a variable by $100$ cannot shrink its covariance.

---

:: id=rv-correlation-23 kp=rv-correlation d=3 section=rv-correlation-sec2
? A student finds $\mathrm{Cov}(X, Y) = 15$, $\mathrm{SD}(X) = 3$ and $\mathrm{SD}(Y) = 4$, and writes $\rho = 15/12 = 1.25$. Which statement is correct?

1. $\rho = 1.25$ is a very strong positive correlation
2. A mistake was made, because $\rho$ must lie between $-1$ and $1$
3. There is no mistake, because $\rho$ can exceed $1$ when the covariance is large
4. A mistake was made, because $\rho$ must lie below $0.7$
5. $X$ and $Y$ must be independent

**Correct:** 2

**Solution:**
**Step:** The correlation coefficient always satisfies $-1 \le \rho \le 1$. Equivalently, $|\mathrm{Cov}(X, Y)| \le \mathrm{SD}(X)\,\mathrm{SD}(Y)$. Here $\mathrm{SD}(X)\,\mathrm{SD}(Y) = 12$, so no pair of variables with these spreads can have a covariance of $15$.

**Step:** So the value $\rho = 1.25$ shows that an error was made earlier, either in the covariance or in the standard deviations. That rules out options 1 and 3.

**Step:** The bound is not a matter of how large the covariance is: dividing by the standard deviations is exactly what scales it into $[-1, 1]$. A value of $1.25$ therefore cannot be "a very strong correlation".

**Step:** Option 4 invents a bound ($0.7$ is only the threshold between weak and strong, not an upper limit). Option 5 is wrong because independent variables have $\rho = 0$, not $1.25$. So the answer is option 2.

---

:: id=rv-correlation-24 kp=rv-correlation d=3 section=rv-correlation-sec4
? $(X, Y)$ is equally likely to be each of the four points in the table (probability $0.25$ each, zero in every other cell). Find $\rho$.

$$\begin{array}{c|ccc} f(x,y) & y=-3 & y=0 & y=3 \\ \hline x=-3 & 0 & 0.25 & 0 \\ x=0 & 0.25 & 0 & 0.25 \\ x=3 & 0 & 0.25 & 0 \end{array}$$

**Answer:** 0

**Solution:**
**Step:** The correlation is $\rho = \dfrac{E(XY) - E(X)E(Y)}{\mathrm{SD}(X)\,\mathrm{SD}(Y)}$. We look first at the numerator.

**Step:** The row totals are $0.25$, $0.5$ and $0.25$, so $E(X) = (-3)(0.25) + 0 + (3)(0.25) = 0$, and in the same way $E(Y) = 0$.

**Step:** Every non-zero cell has $x = 0$ or $y = 0$, so $xy = 0$ there and $E(XY) = 0$. The covariance is $0 - 0 \cdot 0 = 0$.

**Step:** The standard deviations are not zero: $E(X^2) = 9(0.25) + 9(0.25) = 4.5$, so $\mathrm{SD}(X) \approx 2.12$. A zero numerator over a non-zero denominator gives $\rho = 0$, even though the points are clearly related (they sit on a diamond).

---

:: id=rv-correlation-25 kp=rv-correlation d=4 section=rv-correlation-sec4
? $X$ is equally likely to be $-2$, $-1$, $1$ or $2$, and $Y = X^2$. The joint pmf is below. Which statement is true?

$$\begin{array}{c|cc} f(x,y) & y=1 & y=4 \\ \hline x=-2 & 0 & 0.25 \\ x=-1 & 0.25 & 0 \\ x=1 & 0.25 & 0 \\ x=2 & 0 & 0.25 \end{array}$$

1. $\rho = 0$, so $X$ and $Y$ are independent
2. $\rho = 0$, but $X$ and $Y$ are dependent
3. $\rho > 0$, because $Y$ increases with $|X|$
4. $\rho < 0$, because $Y$ is a function of $X$
5. $\rho = 1$, because $Y$ is a function of $X$

**Correct:** 2

**Solution:**
**Step:** We compute $\rho$ from $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ and then test independence separately. The row totals are all $0.25$, so $E(X) = \tfrac14(-2 - 1 + 1 + 2) = 0$, which makes $E(X)E(Y) = 0$.

**Step:** $E(XY) = E(X^3) = \tfrac14\big((-8) + (-1) + 1 + 8\big) = 0$, because the cubes of $x$ and $-x$ cancel. So $\mathrm{Cov}(X, Y) = 0$ and $\rho = 0$, as the standard deviations are not zero.

**Step:** Now independence. We would need $f(x, y) = f_X(x)f_Y(y)$. In the cell $(1, 4)$ we have $f(1, 4) = 0$, but $f_X(1) = 0.25$ and $f_Y(4) = 0.5$, whose product is $0.125$. So $X$ and $Y$ are dependent.

**Step:** So $\rho = 0$ but the variables are dependent (option 2). Even though $Y$ is a function of $X$, the function is curved, so no straight line fits and $\rho$ cannot see the relationship. Option 5 would need a linear $Y = aX + b$.
