:: id=covariance-01 kp=covariance d=1 section=covariance-sec1
? $X \in \{0, 2\}$ and $Y \in \{1, 4\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=4 \\ \hline x=0 & 0.3 & 0.2 \\ x=2 & 0.1 & 0.4 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{1})(y - \blank{2.8})\, f(x, y)$

**Solution:**
**Step:** The covariance of a discrete pair is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$, where the sum runs over every cell. So the two blanks are the means $E(X)$ and $E(Y)$, and we find each from its marginal.

**Step:** For $X$, add each row: $f_X(0) = 0.3 + 0.2 = 0.5$ and $f_X(2) = 0.1 + 0.4 = 0.5$. Then $E(X) = 0(0.5) + 2(0.5) = 1$.

**Step:** For $Y$, add each column: $f_Y(1) = 0.3 + 0.1 = 0.4$ and $f_Y(4) = 0.2 + 0.4 = 0.6$. Then $E(Y) = 1(0.4) + 4(0.6) = 0.4 + 2.4 = 2.8$.

**Step:** The first blank is $E(X) = 1$ and the second is $E(Y) = 2.8$. Be careful not to swap them: the factor with $x$ takes the mean of $X$, and the factor with $y$ takes the mean of $Y$.

---

:: id=covariance-02 kp=covariance d=1 section=covariance-sec1
? $X \in \{1, 2\}$ and $Y \in \{3, 6\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=3 & y=6 \\ \hline x=1 & 0.25 & 0.15 \\ x=2 & 0.35 & 0.25 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{1.6})(y - \blank{4.2})\, f(x, y)$

**Solution:**
**Step:** By definition $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. Nothing can be substituted until both means are known, so we compute them from the marginals first.

**Step:** The row totals are $0.25 + 0.15 = 0.4$ and $0.35 + 0.25 = 0.6$, so $E(X) = 1(0.4) + 2(0.6) = 1.6$.

**Step:** The column totals are $0.25 + 0.35 = 0.6$ and $0.15 + 0.25 = 0.4$, so $E(Y) = 3(0.6) + 6(0.4) = 1.8 + 2.4 = 4.2$. The blanks are $1.6$ and $4.2$.

---

:: id=covariance-03 kp=covariance d=2 section=covariance-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.10 & 0.20 \\ x=2 & 0.25 & 0.15 \\ x=3 & 0.05 & 0.25 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{2})(y - \blank{0.6})\, f(x, y)$

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$, so we need $E(X)$ and $E(Y)$. Both come from the marginals: row totals for $X$ and column totals for $Y$.

**Step:** The row totals are $0.10 + 0.20 = 0.3$, $0.25 + 0.15 = 0.4$ and $0.05 + 0.25 = 0.3$. So $E(X) = 1(0.3) + 2(0.4) + 3(0.3) = 0.3 + 0.8 + 0.9 = 2$.

**Step:** The column totals are $0.10 + 0.25 + 0.05 = 0.4$ and $0.20 + 0.15 + 0.25 = 0.6$. So $E(Y) = 0(0.4) + 1(0.6) = 0.6$, which is just the probability that $Y = 1$.

**Step:** The blanks are $2$ and $0.6$. A quick check: each mean must lie between the smallest and the largest value of its variable, and both do.

---

:: id=covariance-04 kp=covariance d=2 section=covariance-sec1
? $X \in \{1, 4\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.1 & 0.2 & 0.1 \\ x=4 & 0.2 & 0.1 & 0.3 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{2.8})(y - \blank{1.1})\, f(x, y)$

**Solution:**
**Step:** Recall $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. The blanks are the two means, and the table has three columns this time, so we add three numbers for each column total.

**Step:** The row totals are $0.1 + 0.2 + 0.1 = 0.4$ and $0.2 + 0.1 + 0.3 = 0.6$. So $E(X) = 1(0.4) + 4(0.6) = 0.4 + 2.4 = 2.8$.

**Step:** The column totals are $0.1 + 0.2 = 0.3$, $0.2 + 0.1 = 0.3$ and $0.1 + 0.3 = 0.4$. So $E(Y) = 0(0.3) + 1(0.3) + 2(0.4) = 0.3 + 0.8 = 1.1$.

**Step:** The blanks are $2.8$ and $1.1$. The column totals add to $1$, which confirms that no cell was missed.

---

:: id=covariance-05 kp=covariance d=3 section=covariance-sec1
? A trader's daily gain $X$ (in thousands, either a loss of $1$ or a gain of $1$) and a fund's value $Y$ (in thousands, either $10$ or $20$) have the joint pmf below. Fill in the means so that the sum is $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=10 & y=20 \\ \hline x=-1 & 0.4 & 0.1 \\ x=1 & 0.2 & 0.3 \end{array}$$

**Template:** $\mathrm{Cov}(X, Y) = \displaystyle\sum_{(x, y)} (x - \blank{0})(y - \blank{14})\, f(x, y)$

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. The blanks are the means, found from the row totals and the column totals.

**Step:** The row totals are $0.4 + 0.1 = 0.5$ for $x = -1$ and $0.2 + 0.3 = 0.5$ for $x = 1$. So $E(X) = (-1)(0.5) + (1)(0.5) = 0$. A mean of $0$ is allowed and the factor is then just $x - 0 = x$.

**Step:** The column totals are $0.4 + 0.2 = 0.6$ for $y = 10$ and $0.1 + 0.3 = 0.4$ for $y = 20$. So $E(Y) = 10(0.6) + 20(0.4) = 6 + 8 = 14$.

**Step:** The blanks are $0$ and $14$. Check: the means are weighted averages, so $E(Y) = 14$ must lie between $10$ and $20$, and $E(X) = 0$ lies between $-1$ and $1$.

---

:: id=covariance-06 kp=covariance d=1 section=covariance-sec2
? $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below. It can be shown that $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.24 & 0.36 \\ x=1 & 0.16 & 0.24 \end{array}$$

**Answer:** 0

**Solution:**
**Step:** The hint says the joint pmf equals the product of the marginal pmfs in every cell. That is the definition of independence, so $X$ and $Y$ are independent.

**Step:** For independent variables the covariance is $0$: the deviations $X - E(X)$ and $Y - E(Y)$ average out separately, so $E[(X - E(X))(Y - E(Y))] = E(X - E(X))\,E(Y - E(Y)) = 0 \cdot 0$. So $\mathrm{Cov}(X, Y) = 0$.

**Step:** The hint does hold here. The row totals are $0.6$ and $0.4$, the column totals are $0.4$ and $0.6$, and for example $0.6 \cdot 0.4 = 0.24$ matches the cell $(0, 0)$. Note that we did not need any arithmetic with the means.

---

:: id=covariance-07 kp=covariance d=2 section=covariance-sec2
? $X \in \{1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.2 & 0.3 \\ x=2 & 0.4 & 0.1 \end{array}$$

**Answer:** -0.1

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$, a sum over the four cells. We first need the two means.

**Step:** The row totals are $0.5$ and $0.5$, so $E(X) = 1(0.5) + 2(0.5) = 1.5$. The column totals are $0.6$ and $0.4$, so $E(Y) = 0(0.6) + 1(0.4) = 0.4$.

**Step:** Now compute one term per cell, (deviation of $x$)(deviation of $y$)(probability):

$$(-0.5)(-0.4)(0.2) = 0.04, \qquad (-0.5)(0.6)(0.3) = -0.09,$$
$$(0.5)(-0.4)(0.4) = -0.08, \qquad (0.5)(0.6)(0.1) = 0.03.$$

**Step:** Add the four terms: $0.04 - 0.09 - 0.08 + 0.03 = -0.1$. The covariance is negative.

---

:: id=covariance-08 kp=covariance d=3 section=covariance-sec2
? $X \in \{0, 1\}$ and $Y \in \{1, 3\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=3 \\ \hline x=0 & 0.15 & 0.35 \\ x=1 & 0.30 & 0.20 \end{array}$$

**Answer:** -0.15

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$, where $E(X)$ and $E(Y)$ are the means of the two variables. We start by finding them from the marginals.

**Step:** The row totals are $0.15 + 0.35 = 0.5$ and $0.30 + 0.20 = 0.5$, so $E(X) = 0(0.5) + 1(0.5) = 0.5$. The column totals are $0.15 + 0.30 = 0.45$ and $0.35 + 0.20 = 0.55$, so $E(Y) = 1(0.45) + 3(0.55) = 0.45 + 1.65 = 2.1$.

**Step:** The deviations of $x$ are $-0.5$ and $0.5$, and the deviations of $y$ are $-1.1$ and $0.9$. The four terms are:

$$(-0.5)(-1.1)(0.15) = 0.0825, \qquad (-0.5)(0.9)(0.35) = -0.1575,$$
$$(0.5)(-1.1)(0.30) = -0.165, \qquad (0.5)(0.9)(0.20) = 0.09.$$

**Step:** Their sum is $0.0825 - 0.1575 - 0.165 + 0.09 = -0.15$.

**Step:** Check with the shortcut: $E(XY) = (1)(1)(0.30) + (1)(3)(0.20) = 0.9$ and $E(X)E(Y) = 0.5 \times 2.1 = 1.05$, so $E(XY) - E(X)E(Y) = -0.15$, the same value.

---

:: id=covariance-09 kp=covariance d=3 section=covariance-sec2
? A shop records the number of items $X \in \{1, 2, 3\}$ in a basket and the discount $Y \in \{0, 2\}$ in dollars. Their joint pmf is below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=2 \\ \hline x=1 & 0.15 & 0.15 \\ x=2 & 0.30 & 0.10 \\ x=3 & 0.10 & 0.20 \end{array}$$

**Answer:** 0.1

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$. Both means come from the marginals.

**Step:** The row totals are $0.30$, $0.40$ and $0.30$, so $E(X) = 1(0.3) + 2(0.4) + 3(0.3) = 2$. The column totals are $0.55$ and $0.45$, so $E(Y) = 0(0.55) + 2(0.45) = 0.9$.

**Step:** The deviations of $x$ are $-1$, $0$, $1$ and the deviations of $y$ are $-0.9$ and $1.1$. The six terms are:

$$(-1)(-0.9)(0.15) = 0.135, \qquad (-1)(1.1)(0.15) = -0.165,$$
$$(0)(-0.9)(0.30) = 0, \qquad (0)(1.1)(0.10) = 0,$$
$$(1)(-0.9)(0.10) = -0.09, \qquad (1)(1.1)(0.20) = 0.22.$$

**Step:** The sum is $0.135 - 0.165 - 0.09 + 0.22 = 0.1$. The row $x = 2$ contributes nothing because $x = E(X)$ there, so its deviation is $0$.

**Step:** Check with the shortcut. Only the column $y = 2$ has $xy \ne 0$, so $E(XY) = 1\cdot 2\cdot 0.15 + 2\cdot 2\cdot 0.10 + 3\cdot 2\cdot 0.20 = 0.3 + 0.4 + 1.2 = 1.9$, and $E(XY) - E(X)E(Y) = 1.9 - 2(0.9) = 0.1$, the same value.

---

:: id=covariance-10 kp=covariance d=4 section=covariance-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{-1, 0, 1\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$ from the definition.

$$\begin{array}{c|ccc} f(x,y) & y=-1 & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.05 & 0.15 \\ x=1 & 0.05 & 0.20 & 0.05 \\ x=2 & 0.15 & 0.05 & 0.20 \end{array}$$

**Answer:** -0.01

**Solution:**
**Step:** The definition is $\mathrm{Cov}(X, Y) = \sum (x - E(X))(y - E(Y))\,f(x, y)$ over all nine cells. First we need the two means, from the marginals.

**Step:** The row totals are $0.30$, $0.30$ and $0.40$, so $E(X) = 0(0.3) + 1(0.3) + 2(0.4) = 1.1$. The column totals are $0.30$, $0.30$ and $0.40$, so $E(Y) = (-1)(0.3) + 0(0.3) + 1(0.4) = 0.1$.

**Step:** The deviations of $x$ are $-1.1$, $-0.1$, $0.9$ and the deviations of $y$ are $-1.1$, $-0.1$, $0.9$. Row $x = 0$ gives
$$(-1.1)(-1.1)(0.10) + (-1.1)(-0.1)(0.05) + (-1.1)(0.9)(0.15) = 0.121 + 0.0055 - 0.1485 = -0.022.$$

**Step:** Row $x = 1$ gives
$$(-0.1)(-1.1)(0.05) + (-0.1)(-0.1)(0.20) + (-0.1)(0.9)(0.05) = 0.0055 + 0.002 - 0.0045 = 0.003.$$

**Step:** Row $x = 2$ gives
$$(0.9)(-1.1)(0.15) + (0.9)(-0.1)(0.05) + (0.9)(0.9)(0.20) = -0.1485 - 0.0045 + 0.162 = 0.009.$$

**Step:** Add the three rows: $-0.022 + 0.003 + 0.009 = -0.01$. A shorter route is the shortcut: $E(XY) = 1(-1)(0.05) + 1(1)(0.05) + 2(-1)(0.15) + 2(1)(0.20) = 0.1$ and $E(X)E(Y) = 0.11$, so $0.1 - 0.11 = -0.01$.

---

:: id=covariance-11 kp=covariance d=1 section=covariance-sec3
? Two random variables have $E(X) = 15$, $E(Y) = 4$ and $E(XY) = 57.5$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** -2.5

**Solution:**
**Step:** The shortcut formula is $\mathrm{Cov}(X, Y) = E(XY) - E(X)\,E(Y)$: the average of the product minus the product of the averages. All three quantities are given.

**Step:** The product of the means is $E(X)E(Y) = 15 \times 4 = 60$.

**Step:** Subtract: $\mathrm{Cov}(X, Y) = 57.5 - 60 = -2.5$. The covariance is negative because the average product is smaller than it would be for independent variables.

---

:: id=covariance-12 kp=covariance d=1 section=covariance-sec3
? Two random variables have $E(X) = -2$, $E(Y) = 5$ and $E(XY) = -7$. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 3

**Solution:**
**Step:** Use $\mathrm{Cov}(X, Y) = E(XY) - E(X)\,E(Y)$, the average of the product minus the product of the averages. The values may be negative, so we keep track of signs.

**Step:** The product of the means is $E(X)E(Y) = (-2)(5) = -10$.

**Step:** Subtract a negative number, which adds: $\mathrm{Cov}(X, Y) = -7 - (-10) = -7 + 10 = 3$.

---

:: id=covariance-13 kp=covariance d=2 section=covariance-sec3
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, with $E(X) = 1.6$ and $E(Y) = 1.95$. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 0.10 & 0.20 & 0.10 \\ x=2 & 0.25 & 0.15 & 0.20 \end{array}$$

**Answer:** -0.02

**Solution:**
**Step:** The shortcut is $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. The means are given, so what is missing is $E(XY)$, which the rule of the lazy statistician gives as $\sum xy\,f(x, y)$.

**Step:** Row $x = 1$ gives $1\cdot1(0.10) + 1\cdot2(0.20) + 1\cdot3(0.10) = 0.10 + 0.40 + 0.30 = 0.80$.

**Step:** Row $x = 2$ gives $2\cdot1(0.25) + 2\cdot2(0.15) + 2\cdot3(0.20) = 0.50 + 0.60 + 1.20 = 2.30$. So $E(XY) = 0.80 + 2.30 = 3.1$.

**Step:** $E(X)E(Y) = 1.6 \times 1.95 = 3.12$, so $\mathrm{Cov}(X, Y) = 3.1 - 3.12 = -0.02$. The value is small because $X$ and $Y$ here are almost independent.

---

:: id=covariance-14 kp=covariance d=3 section=covariance-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 5\}$ have the joint pmf below, with $E(X) = 2$ and $E(Y) = 2.5$. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=5 \\ \hline x=1 & 0.1 & 0.2 \\ x=2 & 0.1 & 0.3 \\ x=3 & 0.3 & 0.0 \end{array}$$

**Answer:** -1

**Solution:**
**Step:** The shortcut is $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$, and the means are given, so we need only $E(XY) = \sum xy\,f(x, y)$.

**Step:** Every cell in the column $y = 0$ has $xy = 0$, so only the column $y = 5$ contributes. It has probabilities $0.2$, $0.3$ and $0.0$ for $x = 1, 2, 3$.

**Step:** $E(XY) = 1\cdot5(0.2) + 2\cdot5(0.3) + 3\cdot5(0.0) = 1 + 3 + 0 = 4$.

**Step:** $E(X)E(Y) = 2 \times 2.5 = 5$, so $\mathrm{Cov}(X, Y) = 4 - 5 = -1$. The sign makes sense: the only way to get $y = 5$ with $x = 3$ has probability $0$, so large $y$ goes with small $x$.

---

:: id=covariance-15 kp=covariance d=4 section=covariance-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $\mathrm{Cov}(X, Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.05 & 0.10 & 0.15 \\ x=2 & 0.10 & 0.20 & 0.10 \\ x=3 & 0.20 & 0.05 & 0.05 \end{array}$$

**Answer:** -0.25

**Solution:**
**Step:** The shortcut is $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. No means are given, so we need three averages: $E(X)$ and $E(Y)$ from the marginals, and $E(XY) = \sum xy\,f(x, y)$ from the table.

**Step:** The row totals are $0.30$, $0.40$ and $0.30$, so $E(X) = 1(0.3) + 2(0.4) + 3(0.3) = 2$. The column totals are $0.35$, $0.35$ and $0.30$, so $E(Y) = 0(0.35) + 1(0.35) + 2(0.30) = 0.95$.

**Step:** For $E(XY)$, take the rows one at a time. Row $x = 1$: $1(0\cdot0.05 + 1\cdot0.10 + 2\cdot0.15) = 0.40$. Row $x = 2$: $2(0 + 0.20 + 0.20) = 0.80$. Row $x = 3$: $3(0 + 0.05 + 0.10) = 0.45$.

**Step:** So $E(XY) = 0.40 + 0.80 + 0.45 = 1.65$.

**Step:** Finally $E(X)E(Y) = 2 \times 0.95 = 1.9$, and $\mathrm{Cov}(X, Y) = 1.65 - 1.9 = -0.25$.

**Step:** Check the sign: the largest cell $(2, 1)$ is in the middle, but the heavy cell $(3, 0)$ has large $x$ with small $y$ and the cell $(1, 2)$ has small $x$ with large $y$, so a negative covariance is what we expect.

---

:: id=covariance-16 kp=covariance d=1 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = 6e^{-3x - 2y}$ for $x > 0$ and $y > 0$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 0

**Solution:**
**Step:** The support is $x > 0$, $y > 0$, a rectangle: each variable has its own range, unrelated to the other. When the pdf also factors into an $x$-part times a $y$-part on such a rectangle, $X$ and $Y$ are independent, and independent variables have $\mathrm{Cov}(X, Y) = 0$.

**Step:** Here $e^{-3x - 2y} = e^{-3x}\,e^{-2y}$, so $f(x, y) = (6e^{-3x})(e^{-2y})$, which is $g(x)\,h(y)$.

**Step:** So $X$ and $Y$ are independent and $\mathrm{Cov}(X, Y) = 0$, with no integration needed.

---

:: id=covariance-17 kp=covariance d=2 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14 x^2 y$ for $0 \le x \le 2$ and $1 \le y \le 2$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$.

**Answer:** 0

**Solution:**
**Step:** The support is the rectangle $[0, 2] \times [1, 2]$. If a pdf on a rectangle can be written as $g(x)\,h(y)$, then $X$ and $Y$ are independent, and $\mathrm{Cov}(X, Y) = 0$.

**Step:** Here $f(x, y) = \big(\tfrac14 x^2\big)\cdot(y)$, an $x$-part times a $y$-part, and the limits for $y$ do not depend on $x$.

**Step:** So $X$ and $Y$ are independent and $\mathrm{Cov}(X, Y) = 0$. (Computing it the long way would give $E(XY) = \tfrac73 = E(X)E(Y)$, since $E(X) = \tfrac32$ and $E(Y) = \tfrac{14}{9}$.)

---

:: id=covariance-18 kp=covariance d=3 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac23(x + 2y)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere, with $E(X) = \tfrac59$ and $E(Y) = \tfrac{11}{18}$. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** -\frac{1}{162}

**Solution:**
**Step:** The pdf is a sum, so it does not factor and we cannot conclude independence. Use the shortcut $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$. The means are given, so we compute $E(XY) = \iint xy\,f(x, y)\,dx\,dy$.

**Step:** Expand the integrand: $xy \cdot \tfrac23(x + 2y) = \tfrac23\big(x^2 y + 2x y^2\big)$.

**Step:** Integrate over the unit square, using $\int_0^1 x^2\,dx = \tfrac13$, $\int_0^1 y\,dy = \tfrac12$, $\int_0^1 x\,dx = \tfrac12$ and $\int_0^1 y^2\,dy = \tfrac13$:

$$E(XY) = \tfrac23\Big(\tfrac13\cdot\tfrac12 + 2\cdot\tfrac12\cdot\tfrac13\Big) = \tfrac23\Big(\tfrac16 + \tfrac13\Big) = \tfrac23\cdot\tfrac12 = \tfrac13.$$

**Step:** The product of the means is $\tfrac59\cdot\tfrac{11}{18} = \tfrac{55}{162}$, and $\tfrac13 = \tfrac{54}{162}$.

**Step:** So $\mathrm{Cov}(X, Y) = \tfrac{54}{162} - \tfrac{55}{162} = -\tfrac1{162}$. The covariance is tiny and negative: the pdf has a small interaction between $x$ and $y$.

---

:: id=covariance-19 kp=covariance d=3 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac18(x + y)$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere, with $E(X) = E(Y) = \tfrac76$. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** -\frac{1}{36}

**Solution:**
**Step:** The pdf $\tfrac18(x + y)$ is a sum, so it does not factor. We use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ with $E(XY) = \iint xy\,f(x, y)\,dx\,dy$ over the square $[0, 2]^2$.

**Step:** The integrand is $xy \cdot \tfrac18(x + y) = \tfrac18\big(x^2 y + x y^2\big)$.

**Step:** On the square $\int_0^2 x^2\,dx = \tfrac83$ and $\int_0^2 y\,dy = 2$. The two terms are equal by symmetry, so

$$E(XY) = \tfrac18\Big(\tfrac83\cdot2 + 2\cdot\tfrac83\Big) = \tfrac18\cdot\tfrac{32}{3} = \tfrac43.$$

**Step:** The product of the means is $\tfrac76\cdot\tfrac76 = \tfrac{49}{36}$, and $\tfrac43 = \tfrac{48}{36}$. So $\mathrm{Cov}(X, Y) = \tfrac{48}{36} - \tfrac{49}{36} = -\tfrac1{36}$.

---

:: id=covariance-20 kp=covariance d=3 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = 8xy$ for $0 \le y \le x \le 1$, and $0$ elsewhere, with $E(X) = \tfrac45$ and $E(Y) = \tfrac{8}{15}$. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** \frac{4}{225}

**Solution:**
**Step:** Although $8xy$ looks like a product, the support is a triangle: the range of $y$ depends on $x$. So the pdf does not give independence, and we use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$.

**Step:** For each $x$ in $[0, 1]$, $y$ runs from $0$ to $x$. So $E(XY) = \displaystyle\int_0^1\!\!\int_0^x xy\cdot 8xy\,dy\,dx = \int_0^1\!\!\int_0^x 8x^2y^2\,dy\,dx$.

**Step:** The inner integral is $8x^2\cdot\dfrac{x^3}{3} = \dfrac{8x^5}{3}$, and the outer integral is $\displaystyle\int_0^1 \dfrac{8x^5}{3}\,dx = \dfrac{8}{3}\cdot\dfrac16 = \dfrac49$.

**Step:** The product of the means is $\tfrac45\cdot\tfrac8{15} = \tfrac{32}{75}$. Then $\mathrm{Cov}(X, Y) = \tfrac49 - \tfrac{32}{75} = \tfrac{100}{225} - \tfrac{96}{225} = \tfrac4{225}$.

---

:: id=covariance-21 kp=covariance d=4 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = 3x$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** \frac{3}{160}

**Solution:**
**Step:** The support is a triangle, so $X$ and $Y$ are not independent, and no means are given. We use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ and compute three integrals over the region where $y$ runs from $0$ to $x$ and $x$ from $0$ to $1$.

**Step:** For $E(X)$: $\displaystyle\int_0^1\!\!\int_0^x x\cdot3x\,dy\,dx = \int_0^1 3x^2\cdot x\,dx = \int_0^1 3x^3\,dx = \tfrac34$.

**Step:** For $E(Y)$: $\displaystyle\int_0^1\!\!\int_0^x y\cdot3x\,dy\,dx = \int_0^1 3x\cdot\tfrac{x^2}{2}\,dx = \tfrac32\int_0^1 x^3\,dx = \tfrac38$.

**Step:** For $E(XY)$: $\displaystyle\int_0^1\!\!\int_0^x xy\cdot3x\,dy\,dx = \int_0^1 3x^2\cdot\tfrac{x^2}{2}\,dx = \tfrac32\int_0^1 x^4\,dx = \tfrac3{10}$.

**Step:** Combine: $\mathrm{Cov}(X, Y) = \tfrac3{10} - \tfrac34\cdot\tfrac38 = \tfrac3{10} - \tfrac9{32} = \tfrac{48}{160} - \tfrac{45}{160} = \tfrac3{160}$.

**Step:** Check the sign: on this triangle $y \le x$, and the density $3x$ puts more weight at large $x$, where $y$ can be large too, so $X$ and $Y$ tend to rise together and a small positive value is expected.

---

:: id=covariance-22 kp=covariance d=5 section=covariance-sec4
? $X$ and $Y$ have joint pdf $f(x, y) = 24xy$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere. Find $\mathrm{Cov}(X, Y)$. Give an exact fraction.

**Answer:** -\frac{2}{75}

**Solution:**
**Step:** The support is the triangle with corners $(0, 0)$, $(1, 0)$ and $(0, 1)$. For each $x$ in $[0, 1]$, $y$ runs from $0$ to $1 - x$. The pdf $24xy$ looks like a product, but the triangle ties $y$ to $x$, so the variables are dependent. We use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$.

**Step:** For $E(X)$, the inner integral is $\displaystyle\int_0^{1-x} x\cdot24xy\,dy = 24x^2\cdot\tfrac{(1-x)^2}{2} = 12x^2(1-x)^2$. Then
$$E(X) = 12\int_0^1 \big(x^2 - 2x^3 + x^4\big)\,dx = 12\Big(\tfrac13 - \tfrac12 + \tfrac15\Big) = 12\cdot\tfrac1{30} = \tfrac25.$$

**Step:** The pdf and the triangle are both symmetric in $x$ and $y$ (swapping them changes nothing), so $E(Y) = E(X) = \tfrac25$.

**Step:** For $E(XY)$, the inner integral is $\displaystyle\int_0^{1-x} xy\cdot24xy\,dy = 24x^2\cdot\tfrac{(1-x)^3}{3} = 8x^2(1-x)^3$. Expanding $(1-x)^3 = 1 - 3x + 3x^2 - x^3$,
$$E(XY) = 8\int_0^1 \big(x^2 - 3x^3 + 3x^4 - x^5\big)\,dx = 8\Big(\tfrac13 - \tfrac34 + \tfrac35 - \tfrac16\Big) = 8\cdot\tfrac1{60} = \tfrac2{15}.$$

**Step:** Combine: $\mathrm{Cov}(X, Y) = \tfrac2{15} - \tfrac25\cdot\tfrac25 = \tfrac{10}{75} - \tfrac{12}{75} = -\tfrac2{75}$.

**Step:** Check the sign: on the triangle $x + y \le 1$, a large $x$ forces $y$ to be small, so the variables move in opposite directions. A negative covariance is the expected answer.

---

:: id=covariance-23 kp=covariance d=2 section=covariance-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Which statement is true?

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.3 & 0.1 \\ x=1 & 0.1 & 0.5 \end{array}$$

1. $\mathrm{Cov}(X, Y) < 0$, so $X$ and $Y$ are negatively correlated
2. $\mathrm{Cov}(X, Y) > 0$, so $X$ and $Y$ are positively correlated
3. $\mathrm{Cov}(X, Y) = 0$, so $X$ and $Y$ are independent
4. $\mathrm{Cov}(X, Y) = 0$, but $X$ and $Y$ may still be dependent
5. The sign cannot be found without knowing $E(X)$ and $E(Y)$

**Correct:** 2

**Solution:**
**Step:** The sign of $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ says whether the variables tend to move together (positive) or in opposite directions (negative). We compute it from the table, because the means are not given.

**Step:** The row totals are $0.4$ and $0.6$, so $E(X) = 0.6$. The column totals are $0.4$ and $0.6$, so $E(Y) = 0.6$. The only cell with $xy \ne 0$ is $(1, 1)$, so $E(XY) = 1\cdot1(0.5) = 0.5$.

**Step:** $\mathrm{Cov}(X, Y) = 0.5 - 0.6 \times 0.6 = 0.5 - 0.36 = 0.14 > 0$. The cells on the diagonal, where $x$ and $y$ are equal, carry most of the probability, which is why they move together.

**Step:** Option 1 has the wrong sign. Options 3 and 4 claim a covariance of zero, which is false. Option 5 is wrong because the means can be found from the marginals. The true statement is option 2.

---

:: id=covariance-24 kp=covariance d=3 section=covariance-sec2
? Which statements are true?

I. If $X$ and $Y$ are independent, then $\mathrm{Cov}(X, Y) = 0$.

II. If $\mathrm{Cov}(X, Y) = 0$, then $X$ and $Y$ are independent.

III. $\mathrm{Cov}(X, X) = \mathrm{Var}(X)$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I. The joint pmf of independent variables factors, so the deviations $X - E(X)$ and $Y - E(Y)$ average out separately, and each average is $0$. So $\mathrm{Cov}(X, Y) = 0$. Statement I is true.

**Step:** Statement II. This is the converse of statement I, and it fails. Covariance measures only a *linear* relationship, so a pair can be strongly dependent and still have covariance $0$ (for example $Y = X^2$ with $X$ symmetric about $0$). Statement II is false.

**Step:** Statement III. With $Y = X$ the definition becomes $E[(X - E(X))(X - E(X))] = E[(X - E(X))^2]$, which is the definition of the variance. Statement III is true.

**Step:** So I and III are true and II is false, which is option 3. The trap is statement II: independence implies zero covariance, never the other way round.

---

:: id=covariance-25 kp=covariance d=4 section=covariance-sec2
? $X \in \{-1, 0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Which statement is true?

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=-1 & 0 & 0.25 \\ x=0 & 0.5 & 0 \\ x=1 & 0 & 0.25 \end{array}$$

1. $\mathrm{Cov}(X, Y) = 0$, so $X$ and $Y$ are independent
2. $\mathrm{Cov}(X, Y) = 0$, but $X$ and $Y$ are dependent
3. $\mathrm{Cov}(X, Y) > 0$, so $X$ and $Y$ are positively correlated
4. $\mathrm{Cov}(X, Y) < 0$, so $X$ and $Y$ are negatively correlated
5. $\mathrm{Cov}(X, Y) \ne 0$, so $X$ and $Y$ are dependent

**Correct:** 2

**Solution:**
**Step:** We use $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$ and separately test independence by comparing each cell with the product of its marginals.

**Step:** The row totals are $0.25$, $0.5$ and $0.25$, so $E(X) = (-1)(0.25) + 0 + (1)(0.25) = 0$. Since $E(X) = 0$, the product $E(X)E(Y)$ is $0$ whatever $E(Y)$ is.

**Step:** $E(XY)$ has only two non-zero cells: $(-1)(1)(0.25) + (1)(1)(0.25) = -0.25 + 0.25 = 0$. So $\mathrm{Cov}(X, Y) = 0 - 0 = 0$.

**Step:** Now test independence in the cell $(0, 0)$. The row total is $f_X(0) = 0.5$ and the column total is $f_Y(0) = 0.5$, so independence would need $f(0, 0) = 0.5 \times 0.5 = 0.25$. But $f(0, 0) = 0.5$, so $X$ and $Y$ are dependent.

**Step:** So the covariance is $0$ but the variables are dependent, which is option 2. Here $Y = 1$ exactly when $X \ne 0$, so $Y = X^2$: a perfect but non-linear relationship that covariance cannot see.
