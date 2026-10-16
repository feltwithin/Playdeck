:: id=lotus-two-variables-01 kp=lotus-two-variables d=1 section=lotus-two-variables-sec1
? $X \in \{1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $E[XY]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.20 & 0.30 \\ x=2 & 0.10 & 0.40 \end{array}$$

**Answer:** 1.1

**Solution:**
**Step:** The rule of the lazy statistician says $E[h(X, Y)] = \sum\sum h(x, y)\,f(x, y)$, a sum over every cell of the table. Here $h(x, y) = xy$.

**Step:** Compute $xy$ in each cell: it is $0$ whenever $y = 0$, it is $1$ at $(1, 1)$ and it is $2$ at $(2, 1)$.

**Step:** Weight each value by its cell probability and add: $E[XY] = 0(0.20) + 1(0.30) + 0(0.10) + 2(0.40) = 0.30 + 0.80 = 1.1$.

**Step:** Check: the probabilities add to $1$, and $1.1$ lies between $0$ and $2$, the smallest and largest values of $xy$.

---

:: id=lotus-two-variables-02 kp=lotus-two-variables d=2 section=lotus-two-variables-sec1
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $E[X^2Y]$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.20 \\ x=1 & 0.20 & 0.10 \\ x=2 & 0.25 & 0.15 \end{array}$$

**Answer:** 2.6

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \sum\sum h(x, y)\,f(x, y)$ with $h(x, y) = x^2 y$. We do not need the marginals.

**Step:** Compute $x^2y$ in each cell. For $x = 0$ it is $0$. For $x = 1$ it is $1$ and $2$. For $x = 2$ it is $4$ and $8$.

**Step:** Weight and add, skipping the $x = 0$ row:
$$E[X^2Y] = 1(0.20) + 2(0.10) + 4(0.25) + 8(0.15) = 0.20 + 0.20 + 1.00 + 1.20 = 2.6.$$

**Step:** Check: the answer lies between $0$ and $8$, and the larger values $4$ and $8$ carry a total probability of $0.40$, which pulls the mean well above $1$.

---

:: id=lotus-two-variables-03 kp=lotus-two-variables d=1 section=lotus-two-variables-sec1
? $X \in \{0, \pi\}$ and $Y \in \{0, \tfrac\pi2\}$ have the joint pmf below. Find $E[\sin(X + Y)]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=\frac\pi2 \\ \hline x=0 & 0.20 & 0.30 \\ x=\pi & 0.10 & 0.40 \end{array}$$

**Answer:** -0.1

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \sum\sum h(x, y)\,f(x, y)$ with $h(x, y) = \sin(x + y)$. We evaluate $h$ in each cell first.

**Step:** The four values are $\sin 0 = 0$, $\sin\tfrac\pi2 = 1$, $\sin\pi = 0$ and $\sin\tfrac{3\pi}{2} = -1$, for the cells $(0, 0)$, $(0, \tfrac\pi2)$, $(\pi, 0)$ and $(\pi, \tfrac\pi2)$ in that order.

**Step:** Weight and add: $E[\sin(X + Y)] = 0(0.20) + 1(0.30) + 0(0.10) + (-1)(0.40) = 0.30 - 0.40 = -0.1$.

**Step:** Check: the answer lies between the smallest value $-1$ and the largest $1$, and the cell with value $-1$ is slightly more likely than the cell with value $1$, so a small negative mean is right.

---

:: id=lotus-two-variables-04 kp=lotus-two-variables d=2 section=lotus-two-variables-sec1
? $X \in \{0, \tfrac\pi2, \pi\}$ and $Y \in \{0, \tfrac\pi2\}$ have the joint pmf below. Find $E[\cos(X - Y)]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=\frac\pi2 \\ \hline x=0 & 0.10 & 0.20 \\ x=\frac\pi2 & 0.15 & 0.25 \\ x=\pi & 0.20 & 0.10 \end{array}$$

**Answer:** 0.15

**Solution:**
**Step:** With $h(x, y) = \cos(x - y)$, the rule is $E[\cos(X - Y)] = \sum\sum \cos(x - y)\,f(x, y)$. We first evaluate $h$ in each cell.

**Step:** In row $x = 0$: $\cos 0 = 1$ and $\cos(-\tfrac\pi2) = 0$. In row $x = \tfrac\pi2$: $\cos\tfrac\pi2 = 0$ and $\cos 0 = 1$. In row $x = \pi$: $\cos\pi = -1$ and $\cos\tfrac\pi2 = 0$.

**Step:** Only three cells give a non-zero value: $E[\cos(X - Y)] = 1(0.10) + 1(0.25) + (-1)(0.20) = 0.10 + 0.25 - 0.20 = 0.15$.

**Step:** Check: the answer is between $-1$ and $1$. The two cells with $h = 1$ carry total probability $0.35$ and the one with $h = -1$ carries $0.20$, so a small positive mean is expected.

---

:: id=lotus-two-variables-05 kp=lotus-two-variables d=2 section=lotus-two-variables-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{0, \ln 2\}$ have the joint pmf below. Find $E\big[Xe^{Y}\big]$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=\ln 2 \\ \hline x=1 & 0.10 & 0.20 \\ x=2 & 0.30 & 0.10 \\ x=3 & 0.10 & 0.20 \end{array}$$

**Answer:** 3

**Solution:**
**Step:** With $h(x, y) = x e^{y}$ the rule is $E[Xe^Y] = \sum\sum x e^{y} f(x, y)$. The exponential takes only two values here: $e^0 = 1$ and $e^{\ln 2} = 2$.

**Step:** The values of $h$ in the column $y = 0$ are $1, 2, 3$. In the column $y = \ln 2$ they are doubled: $2, 4, 6$.

**Step:** Weight and add:
$$E[Xe^Y] = 1(0.10) + 2(0.30) + 3(0.10) + 2(0.20) + 4(0.10) + 6(0.20) = 0.1 + 0.6 + 0.3 + 0.4 + 0.4 + 1.2 = 3.$$

**Step:** Check: the values range from $1$ to $6$ and the probabilities add to $1$, so a mean of $3$ is plausible.

---

:: id=lotus-two-variables-06 kp=lotus-two-variables d=2 section=lotus-two-variables-sec1
? $X \in \{0, \ln 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $E\big[Ye^{X}\big]$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.25 & 0.25 \\ x=\ln 3 & 0.10 & 0.40 \end{array}$$

**Answer:** 3.45

**Solution:**
**Step:** With $h(x, y) = y e^{x}$, the rule is $E[Ye^X] = \sum\sum y e^{x} f(x, y)$. The roles are reversed from usual: the exponential is in $x$ and the plain factor is $y$.

**Step:** For $x = 0$, $e^x = 1$, so $h = y$: the values are $1$ and $2$. For $x = \ln 3$, $e^x = 3$, so $h = 3y$: the values are $3$ and $6$.

**Step:** Weight and add: $E[Ye^X] = 1(0.25) + 2(0.25) + 3(0.10) + 6(0.40) = 0.25 + 0.50 + 0.30 + 2.40 = 3.45$.

**Step:** Check: the biggest value, $6$, has the largest probability $0.40$, so a mean well above the middle value is expected.

---

:: id=lotus-two-variables-07 kp=lotus-two-variables d=3 section=lotus-two-variables-sec1
? $X$ and $Y$ each take the values $1, 2, 3$ with the joint pmf below, written in twentieths. Find $E[\max(X, Y)]$.

$$\begin{array}{c|ccc} 20\,f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 2 & 1 & 1 \\ x=2 & 1 & 3 & 2 \\ x=3 & 2 & 3 & 5 \end{array}$$

**Answer:** 2.55

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \sum\sum h(x, y)\,f(x, y)$ with $h(x, y) = \max(x, y)$. This function is not a formula in $x$ and $y$, but we only need its value in each cell.

**Step:** The table of $\max(x, y)$ has rows $(1, 2, 3)$, $(2, 2, 3)$ and $(3, 3, 3)$.

**Step:** Add up row by row, using the twentieths. Row $x = 1$: $1\cdot2 + 2\cdot1 + 3\cdot1 = 7$. Row $x = 2$: $2\cdot1 + 2\cdot3 + 3\cdot2 = 14$. Row $x = 3$: $3(2 + 3 + 5) = 30$.

**Step:** The total is $7 + 14 + 30 = 51$, so $E[\max(X, Y)] = \dfrac{51}{20} = 2.55$.

**Step:** Check: the maximum is never below $1$ or above $3$, and since $\tfrac{10}{20}$ of the probability is on cells with $\max = 3$, a mean of $2.55$ is reasonable.

---

:: id=lotus-two-variables-08 kp=lotus-two-variables d=3 section=lotus-two-variables-sec1
? Two sensors give readings $X$ and $Y$, each in $\{0, 1, 2\}$, with the joint pmf below. Find $E\big[(X - Y)^2\big]$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.10 & 0.05 \\ x=1 & 0.10 & 0.20 & 0.10 \\ x=2 & 0.05 & 0.10 & 0.20 \end{array}$$

**Answer:** 0.8

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \sum\sum h(x, y)\,f(x, y)$ with $h(x, y) = (x - y)^2$, the squared gap between the readings.

**Step:** On the diagonal $x = y$ the gap is $0$, so those cells add nothing. Cells with $|x - y| = 1$ give $1$, and cells with $|x - y| = 2$ give $4$.

**Step:** The cells with $|x - y| = 1$ are $(0,1)$, $(1,0)$, $(1,2)$ and $(2,1)$, with total probability $0.10 + 0.10 + 0.10 + 0.10 = 0.40$. The cells with $|x - y| = 2$ are $(0,2)$ and $(2,0)$, with total probability $0.05 + 0.05 = 0.10$.

**Step:** $E[(X - Y)^2] = 1(0.40) + 4(0.10) = 0.40 + 0.40 = 0.8$.

**Step:** Check: the readings agree in $0.10 + 0.20 + 0.20 = 0.50$ of the cases, so the mean squared gap should be modest, and $0.8$ is.

---

:: id=lotus-two-variables-09 kp=lotus-two-variables d=1 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 1$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The rule for continuous variables is $E[h(X, Y)] = \iint h(x, y)\,f(x, y)\,dx\,dy$ over the support. Here $h(x, y) = x^2y$ and $f = 1$ on the unit square.

**Step:** Write the repeated integral: $E[X^2Y] = \displaystyle\int_0^1\!\!\int_0^1 x^2y\,dy\,dx$. On a rectangle with a product integrand, the two integrals separate.

**Step:** $\displaystyle\int_0^1 x^2\,dx = \tfrac13$ and $\displaystyle\int_0^1 y\,dy = \tfrac12$, so the answer is $\tfrac13\cdot\tfrac12 = \tfrac16$.

**Step:** Check: $E(X^2) = \tfrac13$ and $E(Y) = \tfrac12$ for independent uniform variables, and their product is $\tfrac16$, in agreement.

---

:: id=lotus-two-variables-10 kp=lotus-two-variables d=2 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac14$ for $0 \le x \le 2$ and $0 \le y \le 2$, and $0$ elsewhere. Find $E\big[X(Y + 2)\big]$.

**Answer:** 3

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \iint h(x, y) f(x, y)\,dx\,dy$ with $h(x, y) = x(y + 2)$, over the square $[0, 2]\times[0, 2]$.

**Step:** The integrand $x(y + 2)\cdot\tfrac14$ is a function of $x$ times a function of $y$, so
$$E[X(Y + 2)] = \frac14\int_0^2 x\,dx\int_0^2 (y + 2)\,dy.$$

**Step:** $\displaystyle\int_0^2 x\,dx = 2$ and $\displaystyle\int_0^2 (y + 2)\,dy = \Big[\tfrac{y^2}{2} + 2y\Big]_0^2 = 2 + 4 = 6$.

**Step:** $E[X(Y + 2)] = \tfrac14 \cdot 2 \cdot 6 = 3$. Check: $E(X) = 1$ and $E(Y + 2) = 3$ for independent uniform variables, and $1\cdot 3 = 3$.

---

:: id=lotus-two-variables-11 kp=lotus-two-variables d=2 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \iint h(x, y) f(x, y)\,dx\,dy$. With $h(x, y) = x^2y$ the integrand is $x^2y \cdot 6xy^2 = 6x^3y^3$.

**Step:** On the unit square the integral separates: $E[X^2Y] = 6\displaystyle\int_0^1 x^3\,dx\int_0^1 y^3\,dy$.

**Step:** Each integral is $\tfrac14$, so $E[X^2Y] = 6\cdot\tfrac14\cdot\tfrac14 = \tfrac{6}{16} = \tfrac38$.

**Step:** Check: both factors are at most $1$ and weight is towards the upper end of each range, so a mean of $0.375$ is reasonable.

---

:: id=lotus-two-variables-12 kp=lotus-two-variables d=2 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 1$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E\big[e^{X + Y}\big]$, rounded to $4$ decimal places.

**Answer:** 2.9525

**Tolerance:** 0.0005

**Solution:**
**Step:** The rule gives $E\big[e^{X + Y}\big] = \displaystyle\int_0^1\!\!\int_0^1 e^{x + y}\cdot 1\,dy\,dx$.

**Step:** Split the exponential, $e^{x + y} = e^x e^y$, so the integral separates into a product of two single integrals.

**Step:** $\displaystyle\int_0^1 e^x\,dx = e - 1$, and the same for $y$. So $E\big[e^{X + Y}\big] = (e - 1)^2$.

**Step:** $e - 1 \approx 1.71828$, so $(e - 1)^2 \approx 2.9525$. Check: $e^{X + Y}$ ranges from $e^0 = 1$ to $e^2 \approx 7.39$, and the mean is near the lower third, as the exponential grows quickly only near the top corner.

---

:: id=lotus-two-variables-13 kp=lotus-two-variables d=2 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E[XY]$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The rule is $E[XY] = \displaystyle\int_0^1\!\!\int_0^1 xy(x + y)\,dy\,dx$. Expanding the integrand gives $x^2y + xy^2$, a sum of two products.

**Step:** The first term gives $\displaystyle\int_0^1 x^2\,dx\int_0^1 y\,dy = \tfrac13\cdot\tfrac12 = \tfrac16$.

**Step:** The second term is the same with the roles swapped: $\displaystyle\int_0^1 x\,dx\int_0^1 y^2\,dy = \tfrac12\cdot\tfrac13 = \tfrac16$.

**Step:** Adding, $E[XY] = \tfrac16 + \tfrac16 = \tfrac13$. Note that this pdf is not a product, so $X$ and $Y$ are not independent.

---

:: id=lotus-two-variables-14 kp=lotus-two-variables d=3 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac13(x + y)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Find $E[XY^2]$. Give an exact fraction.

**Answer:** \frac{26}{27}

**Solution:**
**Step:** The rule is $E[XY^2] = \displaystyle\int_0^1\!\!\int_0^2 xy^2\cdot\tfrac13(x + y)\,dy\,dx$, with $y$ running over $0$ to $2$ and $x$ over $0$ to $1$.

**Step:** Expand the integrand into $\tfrac13\big(x^2y^2 + xy^3\big)$. Each term is a function of $x$ times a function of $y$.

**Step:** $\displaystyle\int_0^1 x^2\,dx\int_0^2 y^2\,dy = \tfrac13\cdot\tfrac83 = \tfrac89$ and $\displaystyle\int_0^1 x\,dx\int_0^2 y^3\,dy = \tfrac12\cdot 4 = 2$.

**Step:** $E[XY^2] = \tfrac13\Big(\tfrac89 + 2\Big) = \tfrac13\cdot\tfrac{26}{9} = \tfrac{26}{27}$.

**Step:** Check: $XY^2$ ranges from $0$ to $4$, and $\tfrac{26}{27} \approx 0.96$ is a believable average since $y^2$ is small for most of the range.

---

:: id=lotus-two-variables-15 kp=lotus-two-variables d=3 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac13 xy$ for $0 \le x \le 2$ and $1 \le y \le 2$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{28}{9}

**Solution:**
**Step:** The rule is $E[X^2Y] = \iint x^2y\,f(x, y)\,dx\,dy$ over the rectangle $0 \le x \le 2$, $1 \le y \le 2$. Notice that the range of $y$ starts at $1$, not $0$.

**Step:** The integrand is $x^2y\cdot\tfrac13 xy = \tfrac13 x^3y^2$, which separates: $E[X^2Y] = \tfrac13\displaystyle\int_0^2 x^3\,dx\int_1^2 y^2\,dy$.

**Step:** $\displaystyle\int_0^2 x^3\,dx = \tfrac{16}{4} = 4$ and $\displaystyle\int_1^2 y^2\,dy = \tfrac{8 - 1}{3} = \tfrac73$.

**Step:** $E[X^2Y] = \tfrac13\cdot4\cdot\tfrac73 = \tfrac{28}{9}$. Check: $x^2y$ ranges from $0$ to $8$, and $\tfrac{28}{9} \approx 3.1$ is a plausible average since the weight pushes towards large $x$.

---

:: id=lotus-two-variables-16 kp=lotus-two-variables d=3 section=lotus-two-variables-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{4y}{x^2}$ for $1 \le x \le 2$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E\big[X^2(Y + 1)\big]$. Give an exact fraction.

**Answer:** \frac{10}{3}

**Solution:**
**Step:** The rule is $E[h(X, Y)] = \iint h(x, y) f(x, y)\,dx\,dy$ with $h(x, y) = x^2(y + 1)$, over the rectangle $1 \le x \le 2$, $0 \le y \le 1$.

**Step:** Multiply $h$ by $f$. The factor $x^2$ cancels the $x^2$ in the denominator, leaving $4y(y + 1)$, which depends on $y$ only.

**Step:** So the integral is $\displaystyle\int_1^2 1\,dx\int_0^1 4y(y + 1)\,dy$. The first integral is $1$ and the second is $4\Big(\tfrac13 + \tfrac12\Big) = \tfrac{10}{3}$.

**Step:** $E\big[X^2(Y + 1)\big] = \tfrac{10}{3}$. Check: the pdf is valid, since $\displaystyle\int_1^2 4x^{-2}\,dx\int_0^1 y\,dy = 2\cdot\tfrac12 = 1$. Also $X^2(Y+1)$ lies between $1$ and $8$, and $\tfrac{10}{3}$ is inside that range.

---

:: id=lotus-two-variables-17 kp=lotus-two-variables d=2 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $E[XY^2]$. Give an exact fraction.

**Answer:** \frac{2}{15}

**Solution:**
**Step:** The rule is $E[XY^2] = \iint xy^2 f(x, y)\,dx\,dy$ over the triangle $0 \le y \le x \le 1$. For each $x$ between $0$ and $1$, $y$ runs from $0$ to $x$, so the inner limits contain $x$.

**Step:** $E[XY^2] = \displaystyle\int_0^1\!\!\int_0^x 2xy^2\,dy\,dx$. The inner integral is $2x\cdot\dfrac{x^3}{3} = \dfrac{2x^4}{3}$.

**Step:** The outer integral is $\displaystyle\int_0^1 \dfrac{2x^4}{3}\,dx = \dfrac23\cdot\dfrac15 = \dfrac{2}{15}$.

**Step:** Check: since $y \le x \le 1$, we have $xy^2 \le 1$ and typically much smaller, so $\tfrac{2}{15} \approx 0.13$ is plausible.

---

:: id=lotus-two-variables-18 kp=lotus-two-variables d=2 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac12$ for $0 \le y \le x \le 2$, and $0$ elsewhere. Find $E[XY]$.

**Answer:** 1

**Solution:**
**Step:** The rule is $E[XY] = \iint xy\,f(x, y)\,dx\,dy$ over the triangle $0 \le y \le x \le 2$. For each $x$ in $[0, 2]$, $y$ runs from $0$ to $x$.

**Step:** The inner integral is $\displaystyle\int_0^x xy\cdot\tfrac12\,dy = \tfrac12 x\cdot\tfrac{x^2}{2} = \tfrac{x^3}{4}$.

**Step:** The outer integral is $\displaystyle\int_0^2 \tfrac{x^3}{4}\,dx = \tfrac14\cdot\tfrac{16}{4} = 1$.

**Step:** Check: the triangle has area $2$ and $f = \tfrac12$, so $f$ integrates to $1$. A mean product of $1$ is believable when $x$ goes up to $2$ and $y \le x$.

---

:: id=lotus-two-variables-19 kp=lotus-two-variables d=3 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 3$ for $0 \le y \le 1$ and $0 \le x \le y^2$, and $0$ elsewhere. Find $E[XY^2]$. Give an exact fraction.

**Answer:** \frac{3}{14}

**Solution:**
**Step:** The support is the region between the $y$-axis side and the curve $x = y^2$. For each $y$ in $[0, 1]$, $x$ runs from $0$ to $y^2$, so it is natural to integrate $x$ first and then $y$.

**Step:** The repeated integral is $E[XY^2] = \displaystyle\int_0^1\!\!\int_0^{y^2} x y^2\cdot 3\,dx\,dy$.

**Step:** The inner integral is $3y^2\cdot\dfrac{(y^2)^2}{2} = \dfrac{3y^6}{2}$.

**Step:** The outer integral is $\displaystyle\int_0^1 \dfrac{3y^6}{2}\,dy = \dfrac32\cdot\dfrac17 = \dfrac{3}{14}$.

**Step:** Check: $x \le y^2 \le 1$ and $y^2 \le 1$, so $xy^2 \le 1$, and the answer $\tfrac{3}{14} \approx 0.21$ is inside that range.

---

:: id=lotus-two-variables-20 kp=lotus-two-variables d=4 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 8xy$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{8}{21}

**Solution:**
**Step:** The rule is $E[X^2Y] = \iint x^2y\,f(x, y)\,dx\,dy$ over the triangle $0 \le y \le x \le 1$. The integrand is $x^2y\cdot 8xy = 8x^3y^2$.

**Step:** For each $x$, $y$ runs from $0$ to $x$: $E[X^2Y] = \displaystyle\int_0^1\!\!\int_0^x 8x^3y^2\,dy\,dx$.

**Step:** The inner integral is $8x^3\cdot\dfrac{x^3}{3} = \dfrac{8x^6}{3}$.

**Step:** The outer integral is $\displaystyle\int_0^1 \dfrac{8x^6}{3}\,dx = \dfrac83\cdot\dfrac17 = \dfrac{8}{21}$.

**Step:** Check: this pdf is $0$ near the origin and large near $(1, 1)$, where $x^2y$ is close to $1$, so a mean near $0.38$ is plausible.

---

:: id=lotus-two-variables-21 kp=lotus-two-variables d=4 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{2}{\pi^2}$ for $0 \le y \le x \le \pi$, and $0$ elsewhere. Find $E[\sin Y]$, rounded to $4$ decimal places.

**Answer:** 0.6366

**Tolerance:** 0.0005

**Solution:**
**Step:** The rule is $E[\sin Y] = \iint \sin y\,f(x, y)\,dx\,dy$ over the triangle $0 \le y \le x \le \pi$. For each $x$, $y$ runs from $0$ to $x$.

**Step:** The inner integral uses $\displaystyle\int \sin y\,dy = -\cos y$: $\displaystyle\int_0^x \sin y\,dy = 1 - \cos x$.

**Step:** The outer integral is $\displaystyle\frac{2}{\pi^2}\int_0^\pi (1 - \cos x)\,dx = \frac{2}{\pi^2}\Big[x - \sin x\Big]_0^\pi = \frac{2}{\pi^2}\cdot\pi = \frac{2}{\pi}$.

**Step:** $\dfrac{2}{\pi} \approx 0.6366$. Check: $\sin y \le 1$, and $y$ tends to be small compared with $x$ here, so a mean between $0$ and $1$ is right.

---

:: id=lotus-two-variables-22 kp=lotus-two-variables d=4 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $E\big[e^{X - Y}\big]$, rounded to $4$ decimal places.

**Answer:** 1.4366

**Tolerance:** 0.0005

**Solution:**
**Step:** The rule is $E\big[e^{X - Y}\big] = \iint e^{x - y}\,f(x, y)\,dx\,dy$ over the triangle $0 \le y \le x \le 1$. For each $x$, $y$ runs from $0$ to $x$.

**Step:** Split $e^{x - y} = e^x e^{-y}$. Treating $x$ as a constant, the inner integral is
$$\int_0^x 2e^x e^{-y}\,dy = 2e^x\big[-e^{-y}\big]_0^x = 2e^x\big(1 - e^{-x}\big) = 2\big(e^x - 1\big).$$

**Step:** The outer integral is $\displaystyle\int_0^1 2\big(e^x - 1\big)\,dx = 2\big[e^x - x\big]_0^1 = 2\big(e - 1 - 1\big) = 2(e - 2)$.

**Step:** $2(e - 2) \approx 2(0.71828) = 1.4366$. Check: $x - y$ lies in $[0, 1]$, so $e^{x - y}$ lies in $[1, e]$, and the mean $1.44$ is inside that range, near the lower end because $x - y$ is usually small.

---

:: id=lotus-two-variables-23 kp=lotus-two-variables d=5 section=lotus-two-variables-sec3
? $X$ and $Y$ have joint pdf $f(x, y) = 24xy$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere. Find $E[X^2Y]$. Give an exact fraction.

**Answer:** \frac{2}{35}

**Solution:**
**Step:** The rule is $E[X^2Y] = \iint x^2y\,f(x, y)\,dx\,dy$ over the triangle with corners $(0,0)$, $(1,0)$ and $(0,1)$. The integrand is $x^2y\cdot24xy = 24x^3y^2$.

**Step:** Describe the region: for each $x$ in $[0, 1]$, $y$ runs from $0$ to $1 - x$. So $E[X^2Y] = \displaystyle\int_0^1\!\!\int_0^{1-x} 24x^3y^2\,dy\,dx$.

**Step:** The inner integral is $24x^3\cdot\dfrac{(1 - x)^3}{3} = 8x^3(1 - x)^3$.

**Step:** For the outer integral expand $(1 - x)^3 = 1 - 3x + 3x^2 - x^3$, so $x^3(1 - x)^3 = x^3 - 3x^4 + 3x^5 - x^6$ and
$$\int_0^1 \big(x^3 - 3x^4 + 3x^5 - x^6\big)dx = \frac14 - \frac35 + \frac12 - \frac17 = \frac{1}{140}.$$

**Step:** Multiply by the $8$ from the inner step: $E[X^2Y] = \dfrac{8}{140} = \dfrac{2}{35}$.

**Step:** Check: $x^2y$ is small on this triangle because $x + y \le 1$ forces at least one of them to be small, so $\tfrac{2}{35} \approx 0.057$ is reasonable.

---

:: id=lotus-two-variables-24 kp=lotus-two-variables d=2 section=lotus-two-variables-sec3
? $X$ and $Y$ are random variables with a joint distribution. Which statements are true?

I. $E[X + Y] = E(X) + E(Y)$ for every joint distribution.

II. $E[XY] = E(X)\,E(Y)$ for every joint distribution.

III. $E[X^2 + Y^2]$ can be found by summing $(x^2 + y^2)f(x, y)$ over the table, without first finding the pmf of $X^2 + Y^2$.

1. I only
2. I and III only
3. II and III only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I is linearity of expectation. It follows from the rule with $h(x, y) = x + y$ and needs no assumption about independence, so it is true.

**Step:** Statement II is the product rule. It holds only when $X$ and $Y$ are independent, because only then does $f(x, y)$ factor into $f_X(x) f_Y(y)$ and the double integral separate. For the pdf $f = 2$ on $0 \le y \le x \le 1$ we found $E[XY] = \tfrac14$ but $E(X)E(Y) = \tfrac23\cdot\tfrac13 = \tfrac29$. So II is false.

**Step:** Statement III is exactly the rule of the lazy statistician with $h(x, y) = x^2 + y^2$: the mean of a function of $(X, Y)$ is the sum of $h$ times the joint pmf, so III is true.

**Step:** I and III are true and II is false, which is option 2.

---

:: id=lotus-two-variables-25 kp=lotus-two-variables d=2 section=lotus-two-variables-sec2
? $X$ and $Y$ are independent. $X$ has pdf $f_X(x) = 2x$ for $0 \le x \le 1$ and $Y$ has pdf $f_Y(y) = 3y^2$ for $0 \le y \le 1$. Find $E[XY]$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** When $X$ and $Y$ are independent, the joint pdf is the product $f(x, y) = f_X(x)f_Y(y)$, so the rule gives $E[XY] = \int x f_X(x)\,dx\cdot\int y f_Y(y)\,dy = E(X)\,E(Y)$. This is the product rule for independent variables.

**Step:** $E(X) = \displaystyle\int_0^1 x\cdot 2x\,dx = \tfrac23$.

**Step:** $E(Y) = \displaystyle\int_0^1 y\cdot 3y^2\,dy = \tfrac34$.

**Step:** $E[XY] = \tfrac23\cdot\tfrac34 = \tfrac12$. Check: the double integral is $\displaystyle\int_0^1\!\!\int_0^1 xy\cdot 6xy^2\,dy\,dx = 6\cdot\tfrac13\cdot\tfrac14 = \tfrac12$, the same.
