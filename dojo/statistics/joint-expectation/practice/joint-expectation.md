:: id=joint-expectation-01 kp=joint-expectation d=1 section=joint-expectation-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $E(Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.20 & 0.10 \\ x=1 & 0.20 & 0.30 & 0.10 \end{array}$$

**Answer:** 0.9

**Solution:**
**Step:** The mean of $Y$ is $E(Y) = \sum_y y\,f_Y(y)$, where $f_Y$ is the marginal pmf of $Y$. In a joint table the marginal of $Y$ is the column totals.

**Step:** Add each column: $f_Y(0) = 0.10 + 0.20 = 0.30$, $f_Y(1) = 0.20 + 0.30 = 0.50$ and $f_Y(2) = 0.10 + 0.10 = 0.20$. These add to $1$, so the table was read correctly.

**Step:** Apply the formula: $E(Y) = 0 \cdot 0.30 + 1 \cdot 0.50 + 2 \cdot 0.20 = 0.50 + 0.40 = 0.9$.

**Step:** Check: $Y$ takes values from $0$ to $2$ and most of the probability sits on $0$ and $1$, so a mean of $0.9$ is reasonable.

---

:: id=joint-expectation-02 kp=joint-expectation d=1 section=joint-expectation-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $E(X)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.15 & 0.20 \\ x=2 & 0.25 & 0.10 \\ x=3 & 0.10 & 0.20 \end{array}$$

**Answer:** 1.95

**Solution:**
**Step:** The mean of $X$ is $E(X) = \sum_x x\,f_X(x)$, where $f_X$ is the marginal pmf of $X$. In a joint table the marginal of $X$ is the row totals, because each row is one value of $x$.

**Step:** Add each row: $f_X(1) = 0.15 + 0.20 = 0.35$, $f_X(2) = 0.25 + 0.10 = 0.35$ and $f_X(3) = 0.10 + 0.20 = 0.30$.

**Step:** Apply the formula: $E(X) = 1 \cdot 0.35 + 2 \cdot 0.35 + 3 \cdot 0.30 = 0.35 + 0.70 + 0.90 = 1.95$.

**Step:** Check: the answer lies between the smallest value $1$ and the largest value $3$.

---

:: id=joint-expectation-03 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X \in \{-1, 0, 2\}$ and $Y \in \{1, 3\}$ have the joint pmf below. Find $E(X)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=3 \\ \hline x=-1 & 0.20 & 0.10 \\ x=0 & 0.15 & 0.25 \\ x=2 & 0.05 & 0.25 \end{array}$$

**Answer:** 0.3

**Solution:**
**Step:** $E(X) = \sum_x x\,f_X(x)$ needs the marginal of $X$, which is the row totals of the table.

**Step:** Add each row: $f_X(-1) = 0.20 + 0.10 = 0.30$, $f_X(0) = 0.15 + 0.25 = 0.40$ and $f_X(2) = 0.05 + 0.25 = 0.30$.

**Step:** Apply the formula. The negative value contributes a negative term: $E(X) = (-1)(0.30) + 0(0.40) + 2(0.30) = -0.30 + 0 + 0.60 = 0.3$.

**Step:** Check: the value $0$ adds nothing, and the positive value $2$ carries the same probability as $-1$ but is twice as far from $0$, so a small positive mean is expected.

---

:: id=joint-expectation-04 kp=joint-expectation d=2 section=joint-expectation-sec1
? A shop records the number of staff $X \in \{0, 1, 2\}$ on shift and the number of orders $Y \in \{10, 20, 30\}$ in an hour, with the joint pmf below. Find $E(Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=10 & y=20 & y=30 \\ \hline x=0 & 0.05 & 0.10 & 0.05 \\ x=1 & 0.10 & 0.20 & 0.15 \\ x=2 & 0.10 & 0.05 & 0.20 \end{array}$$

**Answer:** 21.5

**Solution:**
**Step:** The mean of $Y$ uses the marginal pmf of $Y$: $E(Y) = \sum_y y\,f_Y(y)$. The marginal of $Y$ is the column totals.

**Step:** Add each column: $f_Y(10) = 0.05 + 0.10 + 0.10 = 0.25$, $f_Y(20) = 0.10 + 0.20 + 0.05 = 0.35$ and $f_Y(30) = 0.05 + 0.15 + 0.20 = 0.40$.

**Step:** Apply the formula: $E(Y) = 10(0.25) + 20(0.35) + 30(0.40) = 2.5 + 7 + 12 = 21.5$.

**Step:** Check: the answer lies between $10$ and $30$, and the heaviest column is $y = 30$, so the mean sits above the middle value $20$.

---

:: id=joint-expectation-05 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $E(Y)$ as an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & \tfrac{1}{12} & \tfrac{2}{12} & \tfrac{3}{12} \\ x=2 & \tfrac{2}{12} & \tfrac{1}{12} & \tfrac{3}{12} \end{array}$$

**Answer:** \frac{9}{4}

**Solution:**
**Step:** $E(Y) = \sum_y y\,f_Y(y)$, so first take the marginal of $Y$ by adding each column.

**Step:** $f_Y(1) = \tfrac{1}{12} + \tfrac{2}{12} = \tfrac{3}{12}$, $f_Y(2) = \tfrac{2}{12} + \tfrac{1}{12} = \tfrac{3}{12}$ and $f_Y(3) = \tfrac{3}{12} + \tfrac{3}{12} = \tfrac{6}{12}$. These add to $1$.

**Step:** Apply the formula: $E(Y) = \dfrac{1 \cdot 3 + 2 \cdot 3 + 3 \cdot 6}{12} = \dfrac{27}{12} = \dfrac94$.

**Step:** Check: $\tfrac94 = 2.25$ lies between $1$ and $3$, and half the probability is on $y = 3$, which pulls the mean above $2$.

---

:: id=joint-expectation-06 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $E(3X + 2Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.15 & 0.10 & 0.15 \\ x=1 & 0.20 & 0.25 & 0.15 \end{array}$$

**Answer:** 3.7

**Solution:**
**Step:** Expectation is linear: $E(aX + bY) = aE(X) + bE(Y)$ for any constants, so $E(3X + 2Y) = 3E(X) + 2E(Y)$. We need the two means separately, each from its own marginal.

**Step:** Row totals: $f_X(0) = 0.40$ and $f_X(1) = 0.60$. So $E(X) = 0 \cdot 0.40 + 1 \cdot 0.60 = 0.6$.

**Step:** Column totals: $f_Y(0) = 0.35$, $f_Y(1) = 0.35$ and $f_Y(2) = 0.30$. So $E(Y) = 0 + 0.35 + 0.60 = 0.95$.

**Step:** Combine: $E(3X + 2Y) = 3(0.6) + 2(0.95) = 1.8 + 1.9 = 3.7$.

---

:: id=joint-expectation-07 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X \in \{1, 2\}$ and $Y \in \{0, 2, 4\}$ have the joint pmf below. Find $E(5X - 2Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=2 & y=4 \\ \hline x=1 & 0.10 & 0.20 & 0.10 \\ x=2 & 0.25 & 0.15 & 0.20 \end{array}$$

**Answer:** 4.2

**Solution:**
**Step:** By linearity of expectation, $E(5X - 2Y) = 5E(X) - 2E(Y)$. Each mean comes from its own marginal pmf.

**Step:** Row totals: $f_X(1) = 0.40$ and $f_X(2) = 0.60$. So $E(X) = 1(0.40) + 2(0.60) = 1.6$.

**Step:** Column totals: $f_Y(0) = 0.35$, $f_Y(2) = 0.35$ and $f_Y(4) = 0.30$. So $E(Y) = 0 + 0.70 + 1.20 = 1.9$.

**Step:** Combine, keeping the minus sign on the second term: $E(5X - 2Y) = 5(1.6) - 2(1.9) = 8 - 3.8 = 4.2$.

---

:: id=joint-expectation-08 kp=joint-expectation d=3 section=joint-expectation-sec1
? $X \in \{-2, 1, 3\}$ and $Y \in \{0, 1, 2, 4\}$ have the joint pmf below. Find $E(2X - 3Y)$.

$$\begin{array}{c|cccc} f(x,y) & y=0 & y=1 & y=2 & y=4 \\ \hline x=-2 & 0.05 & 0.10 & 0.10 & 0.05 \\ x=1 & 0.10 & 0.05 & 0.10 & 0.10 \\ x=3 & 0.10 & 0.10 & 0.05 & 0.10 \end{array}$$

**Answer:** -3.65

**Solution:**
**Step:** Expectation is linear, so $E(2X - 3Y) = 2E(X) - 3E(Y)$. We find $E(X)$ from the row totals and $E(Y)$ from the column totals.

**Step:** Row totals: $f_X(-2) = 0.30$, $f_X(1) = 0.35$ and $f_X(3) = 0.35$. Then $E(X) = (-2)(0.30) + 1(0.35) + 3(0.35) = -0.60 + 0.35 + 1.05 = 0.8$.

**Step:** Column totals: each of $f_Y(0)$, $f_Y(1)$, $f_Y(2)$ and $f_Y(4)$ equals $0.25$. Then $E(Y) = 0.25(0 + 1 + 2 + 4) = 1.75$.

**Step:** Combine: $E(2X - 3Y) = 2(0.8) - 3(1.75) = 1.6 - 5.25 = -3.65$.

**Step:** Check: the answer is negative, as expected, because $Y$ is multiplied by the larger coefficient $-3$ and has the larger typical size here.

---

:: id=joint-expectation-09 kp=joint-expectation d=3 section=joint-expectation-sec1
? A kiosk sells $X \in \{0, 1, 2\}$ drinks and $Y \in \{1, 3\}$ snacks per visit, with the joint pmf below. Each drink earns $10$, each snack earns $4$, and there is a fixed $5$ fee. Find $E(10X + 4Y + 5)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=3 \\ \hline x=0 & 0.20 & 0.10 \\ x=1 & 0.15 & 0.25 \\ x=2 & 0.20 & 0.10 \end{array}$$

**Answer:** 22.6

**Solution:**
**Step:** By linearity, $E(10X + 4Y + 5) = 10E(X) + 4E(Y) + 5$. The constant $5$ passes straight through, because the mean of a constant is that constant.

**Step:** Row totals: $f_X(0) = 0.30$, $f_X(1) = 0.40$ and $f_X(2) = 0.30$, so $E(X) = 0.40 + 0.60 = 1.0$.

**Step:** Column totals: $f_Y(1) = 0.55$ and $f_Y(3) = 0.45$, so $E(Y) = 0.55 + 1.35 = 1.9$.

**Step:** Combine: $10(1.0) + 4(1.9) + 5 = 10 + 7.6 + 5 = 22.6$.

**Step:** Check: with about one drink and two snacks per visit, $10 + 8 + 5 = 23$ is close to the answer.

---

:: id=joint-expectation-10 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $E(X - Y)$ as a decimal.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & \tfrac{2}{20} & \tfrac{3}{20} \\ x=2 & \tfrac{5}{20} & \tfrac{4}{20} \\ x=3 & \tfrac{3}{20} & \tfrac{3}{20} \end{array}$$

**Answer:** 0.55

**Solution:**
**Step:** By linearity, $E(X - Y) = E(X) - E(Y)$. Each comes from its own marginal pmf.

**Step:** Row totals: $f_X(1) = \tfrac{5}{20}$, $f_X(2) = \tfrac{9}{20}$ and $f_X(3) = \tfrac{6}{20}$. So $E(X) = \dfrac{5 + 18 + 18}{20} = \dfrac{41}{20}$.

**Step:** Column totals: $f_Y(1) = \tfrac{10}{20}$ and $f_Y(2) = \tfrac{10}{20}$. So $E(Y) = \dfrac{10 + 20}{20} = \dfrac{30}{20}$.

**Step:** Subtract: $E(X - Y) = \dfrac{41 - 30}{20} = \dfrac{11}{20} = 0.55$.

---

:: id=joint-expectation-11 kp=joint-expectation d=2 section=joint-expectation-sec1
? $X$ and $Y$ are discrete random variables with a joint pmf shown as a table. Which statements are true?

I. $E(X) = \sum_x x\,f_X(x)$, where $f_X(x)$ is the total of row $x$.

II. $E(Y) = \sum_y y\,f_Y(y)$, where $f_Y(y)$ is the total of row $y$.

III. $E(X + Y) = E(X) + E(Y)$, even when $X$ and $Y$ are dependent.

1. I only
2. I and III only
3. II and III only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The mean of a variable uses its own marginal pmf: $E(X) = \sum_x x\,f_X(x)$ and $E(Y) = \sum_y y\,f_Y(y)$. In a table with $x$ down the rows, the marginal of $X$ is the row totals and the marginal of $Y$ is the column totals.

**Step:** Statement I is the definition with the correct marginal, so it is true.

**Step:** Statement II names the wrong totals. The marginal of $Y$ is the column totals, because a column is one value of $y$. So II is false.

**Step:** Statement III is linearity of expectation. It needs no independence, so it is true.

**Step:** I and III are true and II is false, which is option 2.

---

:: id=joint-expectation-12 kp=joint-expectation d=2 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** For a continuous variable, $E(Y) = \int y\,f_Y(y)\,dy$, where $f_Y$ is the marginal pdf of $Y$. We get it by integrating $x$ out of the joint pdf over its range $0 \le x \le 1$.

**Step:** The factor $6y^2$ does not involve $x$: $f_Y(y) = 6y^2\displaystyle\int_0^1 x\,dx = 6y^2 \cdot \tfrac12 = 3y^2$ for $0 \le y \le 1$.

**Step:** Now integrate $y$ times the marginal: $E(Y) = \displaystyle\int_0^1 y \cdot 3y^2\,dy = 3\Big[\tfrac{y^4}{4}\Big]_0^1 = \tfrac34$.

**Step:** Check: the marginal piles its weight towards $y = 1$, so a mean above the midpoint $\tfrac12$ is expected.

---

:: id=joint-expectation-13 kp=joint-expectation d=2 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac13(x + y)$ for $0 \le x \le 1$ and $0 \le y \le 2$, and $0$ elsewhere. Find $E(X)$. Give an exact fraction.

**Answer:** \frac{5}{9}

**Solution:**
**Step:** $E(X) = \int x\,f_X(x)\,dx$, so first find the marginal of $X$ by integrating out $y$ over its range $0 \le y \le 2$.

**Step:** $f_X(x) = \tfrac13\displaystyle\int_0^2 (x + y)\,dy = \tfrac13\Big[xy + \tfrac{y^2}{2}\Big]_0^2 = \tfrac{2x + 2}{3}$ for $0 \le x \le 1$.

**Step:** Integrate $x$ times the marginal over $0 \le x \le 1$: $E(X) = \displaystyle\int_0^1 x\cdot\frac{2x + 2}{3}\,dx = \frac13\Big[\frac{2x^3}{3} + x^2\Big]_0^1 = \frac13\cdot\frac53 = \frac59$.

**Step:** Check: the marginal has more weight for larger $x$, and $\tfrac59 \approx 0.56$ is just above the midpoint $0.5$.

---

:: id=joint-expectation-14 kp=joint-expectation d=2 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** $E(Y) = \int y\,f_Y(y)\,dy$, so we need the marginal of $Y$: integrate out $x$. The support is the triangle $0 \le y \le x \le 1$, so for a given $y$ the value $x$ runs from $y$ up to $1$.

**Step:** $f_Y(y) = \displaystyle\int_y^1 2\,dx = 2(1 - y)$ for $0 \le y \le 1$.

**Step:** $E(Y) = \displaystyle\int_0^1 y \cdot 2(1 - y)\,dy = \Big[y^2 - \tfrac{2y^3}{3}\Big]_0^1 = 1 - \tfrac23 = \tfrac13$.

**Step:** Check: $Y$ never exceeds $X$, and $E(X) = \tfrac23$, so a smaller mean for $Y$ is expected.

---

:: id=joint-expectation-15 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 1$ for $0 \le x \le 1$ and $0 \le y \le 2x$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** $E(Y) = \int y\,f_Y(y)\,dy$, so we need $f_Y$. The support is $0 \le x \le 1$ with $0 \le y \le 2x$, so $y$ ranges over $[0, 2]$. For a given $y$, the condition $y \le 2x$ means $x \ge \tfrac{y}{2}$, and $x \le 1$.

**Step:** So for a given $y$, $x$ runs from $\tfrac y2$ to $1$: $f_Y(y) = \displaystyle\int_{y/2}^{1} 1\,dx = 1 - \tfrac y2$ for $0 \le y \le 2$.

**Step:** Check this marginal: $\displaystyle\int_0^2 \Big(1 - \tfrac y2\Big)dy = 2 - 1 = 1$.

**Step:** $E(Y) = \displaystyle\int_0^2 y\Big(1 - \tfrac y2\Big)dy = \Big[\tfrac{y^2}{2} - \tfrac{y^3}{6}\Big]_0^2 = 2 - \tfrac43 = \tfrac23$.

---

:: id=joint-expectation-16 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{10}{x^6 y^3}$ for $x \ge 1$ and $y \ge 1$, and $0$ elsewhere. Find $E(X)$. Give an exact fraction.

**Answer:** \frac{5}{4}

**Solution:**
**Step:** $E(X) = \int x\,f_X(x)\,dx$, so first integrate $y$ out over $1 \le y < \infty$. The factor $\dfrac{10}{x^6}$ is a constant for this integral.

**Step:** $\displaystyle\int_1^\infty y^{-3}\,dy = \Big[-\tfrac{1}{2y^2}\Big]_1^\infty = \tfrac12$, so $f_X(x) = \dfrac{10}{x^6}\cdot\dfrac12 = \dfrac{5}{x^6}$ for $x \ge 1$.

**Step:** Integrate $x$ times the marginal, again with an infinite upper limit:
$$E(X) = \int_1^\infty x \cdot \frac{5}{x^6}\,dx = 5\int_1^\infty x^{-5}\,dx = 5\Big[-\frac{1}{4x^4}\Big]_1^\infty = \frac54.$$

**Step:** Check: $f_X$ integrates to $1$, since $\displaystyle\int_1^\infty 5x^{-6}\,dx = 1$, and the mean $\tfrac54$ is at least $1$ because $X \ge 1$.

---

:: id=joint-expectation-17 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{12}{x^5 y^4}$ for $x \ge 1$ and $y \ge 1$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** $E(Y) = \int y\,f_Y(y)\,dy$, so integrate $x$ out over $1 \le x < \infty$. The factor $\dfrac{12}{y^4}$ is a constant for this integral.

**Step:** $\displaystyle\int_1^\infty x^{-5}\,dx = \Big[-\tfrac{1}{4x^4}\Big]_1^\infty = \tfrac14$, so $f_Y(y) = \dfrac{12}{y^4}\cdot\dfrac14 = \dfrac{3}{y^4}$ for $y \ge 1$.

**Step:** Integrate $y$ times the marginal:
$$E(Y) = \int_1^\infty y\cdot\frac{3}{y^4}\,dy = 3\int_1^\infty y^{-3}\,dy = 3\Big[-\frac{1}{2y^2}\Big]_1^\infty = \frac32.$$

**Step:** Check: the mean is at least $1$ because $Y \ge 1$, and it is finite because the marginal decays like $y^{-4}$, faster than $y^{-2}$.

---

:: id=joint-expectation-18 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2(x + y)$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** $E(Y) = \int y\,f_Y(y)\,dy$, so we need the marginal of $Y$. The support $0 \le x \le y \le 1$ says that for a given $y$, $x$ runs from $0$ to $y$.

**Step:** $f_Y(y) = \displaystyle\int_0^y 2(x + y)\,dx = 2\Big[\tfrac{x^2}{2} + xy\Big]_0^y = 2\Big(\tfrac{y^2}{2} + y^2\Big) = 3y^2$ for $0 \le y \le 1$.

**Step:** Check: $\displaystyle\int_0^1 3y^2\,dy = 1$, so this is a valid marginal.

**Step:** $E(Y) = \displaystyle\int_0^1 y \cdot 3y^2\,dy = 3\Big[\tfrac{y^4}{4}\Big]_0^1 = \tfrac34$.

---

:: id=joint-expectation-19 kp=joint-expectation d=4 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2(x + y)$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Find $E(X)$. Give an exact fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** $E(X) = \int x\,f_X(x)\,dx$. For the marginal of $X$ we integrate $y$ out. The support $0 \le x \le y \le 1$ says that, for a given $x$, $y$ runs from $x$ up to $1$. This is the other variable's range from the previous marginal, so the limits are different.

**Step:** $f_X(x) = \displaystyle\int_x^1 2(x + y)\,dy = 2\Big[xy + \tfrac{y^2}{2}\Big]_x^1 = 2\Big(x + \tfrac12 - x^2 - \tfrac{x^2}{2}\Big) = 1 + 2x - 3x^2$.

**Step:** Check: $\displaystyle\int_0^1 (1 + 2x - 3x^2)\,dx = 1 + 1 - 1 = 1$, so the marginal is valid.

**Step:** $E(X) = \displaystyle\int_0^1 x(1 + 2x - 3x^2)\,dx = \int_0^1 (x + 2x^2 - 3x^3)\,dx = \tfrac12 + \tfrac23 - \tfrac34 = \tfrac{6 + 8 - 9}{12} = \tfrac{5}{12}$.

**Step:** Check: $X \le Y$ and $E(Y) = \tfrac34$, so $E(X) = \tfrac{5}{12}$ being smaller is as expected.

---

:: id=joint-expectation-20 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Which statements are true?

I. $f_X(x) = 2x$ for $0 \le x \le 1$.

II. $E(X) = \tfrac23$.

III. $E(Y) = \tfrac23$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I: integrate out $y$, which runs from $0$ to $x$: $f_X(x) = \displaystyle\int_0^x 2\,dy = 2x$ for $0 \le x \le 1$. So I is true.

**Step:** Statement II: use the marginal from I. $E(X) = \displaystyle\int_0^1 x \cdot 2x\,dx = \tfrac23$, so II is true.

**Step:** Statement III: integrate out $x$, which runs from $y$ to $1$, so $f_Y(y) = 2(1 - y)$ and $E(Y) = \displaystyle\int_0^1 2y(1 - y)\,dy = 1 - \tfrac23 = \tfrac13$. So III is false.

**Step:** A quick plausibility check for III: $Y \le X$ always, so $E(Y)$ must be below $E(X) = \tfrac23$. I and II are true, which is option 2.

---

:: id=joint-expectation-21 kp=joint-expectation d=2 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2$ for $0 \le y \le x \le 1$, and $0$ elsewhere. Given that $E(X) = \tfrac23$, find $E(3X + 6Y)$.

**Answer:** 4

**Solution:**
**Step:** By linearity, $E(3X + 6Y) = 3E(X) + 6E(Y)$. We are given $E(X) = \tfrac23$, so only $E(Y)$ is missing.

**Step:** For $E(Y)$ we need the marginal of $Y$. For a given $y$, $x$ runs from $y$ to $1$, so $f_Y(y) = \displaystyle\int_y^1 2\,dx = 2(1 - y)$.

**Step:** $E(Y) = \displaystyle\int_0^1 2y(1 - y)\,dy = 1 - \tfrac23 = \tfrac13$.

**Step:** Combine: $E(3X + 6Y) = 3\cdot\tfrac23 + 6\cdot\tfrac13 = 2 + 2 = 4$.

---

:: id=joint-expectation-22 kp=joint-expectation d=4 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = \dfrac{12}{x^5 y^4}$ for $x \ge 1$ and $y \ge 1$, and $0$ elsewhere. Given that $E(X) = \tfrac43$, find $E(3X - 2Y)$.

**Answer:** 1

**Solution:**
**Step:** By linearity, $E(3X - 2Y) = 3E(X) - 2E(Y)$. We are given $E(X) = \tfrac43$, so we only need to find $E(Y)$.

**Step:** The marginal of $Y$ integrates $x$ out over $1 \le x < \infty$: $\displaystyle\int_1^\infty x^{-5}\,dx = \tfrac14$, so $f_Y(y) = \dfrac{12}{y^4}\cdot\dfrac14 = \dfrac{3}{y^4}$ for $y \ge 1$.

**Step:** $E(Y) = \displaystyle\int_1^\infty y\cdot\frac{3}{y^4}\,dy = 3\Big[-\frac{1}{2y^2}\Big]_1^\infty = \frac32$.

**Step:** Combine: $E(3X - 2Y) = 3\cdot\tfrac43 - 2\cdot\tfrac32 = 4 - 3 = 1$.

**Step:** Check: both means exceed $1$ because $X, Y \ge 1$. The result $1$ is the small difference of $4$ and $3$, with the signs applied in the right order.

---

:: id=joint-expectation-23 kp=joint-expectation d=4 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 2(x + y)$ for $0 \le x \le y \le 1$, and $0$ elsewhere. Given that $E(X) = \tfrac{5}{12}$, find $E(12X + 4Y)$.

**Answer:** 8

**Solution:**
**Step:** By linearity, $E(12X + 4Y) = 12E(X) + 4E(Y)$. We are given $E(X) = \tfrac{5}{12}$, so we need $E(Y)$.

**Step:** For the marginal of $Y$, $x$ runs from $0$ to $y$: $f_Y(y) = \displaystyle\int_0^y 2(x + y)\,dx = 2\Big(\tfrac{y^2}{2} + y^2\Big) = 3y^2$.

**Step:** $E(Y) = \displaystyle\int_0^1 y\cdot 3y^2\,dy = \tfrac34$.

**Step:** Combine: $E(12X + 4Y) = 12\cdot\tfrac{5}{12} + 4\cdot\tfrac34 = 5 + 3 = 8$.

**Step:** Check: both $X$ and $Y$ lie in $[0, 1]$ and $X \le Y$, so the means $\tfrac{5}{12} < \tfrac34$ are in the right order, and the result is between $0$ and $16$.

---

:: id=joint-expectation-24 kp=joint-expectation d=3 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 6xy^2$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Given that $E(X) = \tfrac23$, find $E(9X + 8Y)$.

**Answer:** 12

**Solution:**
**Step:** By linearity, $E(9X + 8Y) = 9E(X) + 8E(Y)$. We are given $E(X) = \tfrac23$, so we still need $E(Y)$.

**Step:** Integrate $x$ out over $0 \le x \le 1$: $f_Y(y) = 6y^2\displaystyle\int_0^1 x\,dx = 3y^2$ for $0 \le y \le 1$.

**Step:** $E(Y) = \displaystyle\int_0^1 y \cdot 3y^2\,dy = \tfrac34$.

**Step:** Combine: $E(9X + 8Y) = 9\cdot\tfrac23 + 8\cdot\tfrac34 = 6 + 6 = 12$.

---

:: id=joint-expectation-25 kp=joint-expectation d=5 section=joint-expectation-sec2
? $X$ and $Y$ have joint pdf $f(x, y) = 24xy$ for $x \ge 0$, $y \ge 0$ and $x + y \le 1$, and $0$ elsewhere. Find $E(5X + 10Y)$.

**Answer:** 6

**Solution:**
**Step:** By linearity, $E(5X + 10Y) = 5E(X) + 10E(Y)$. Nothing is given, so we need both means, each from its own marginal on the triangle $x + y \le 1$.

**Step:** For $E(X)$: for a given $x$, $y$ runs from $0$ to $1 - x$, so $f_X(x) = \displaystyle\int_0^{1-x} 24xy\,dy = 12x(1 - x)^2$ for $0 \le x \le 1$.

**Step:** Then $E(X) = \displaystyle\int_0^1 12x^2(1 - x)^2\,dx = 12\int_0^1 (x^2 - 2x^3 + x^4)\,dx = 12\Big(\tfrac13 - \tfrac12 + \tfrac15\Big) = 12\cdot\tfrac{1}{30} = \tfrac25$.

**Step:** For $E(Y)$: the density $24xy$ and the region are unchanged if $x$ and $y$ swap, so $f_Y(y) = 12y(1 - y)^2$ and $E(Y) = \tfrac25$ as well.

**Step:** Combine: $E(5X + 10Y) = 5\cdot\tfrac25 + 10\cdot\tfrac25 = 2 + 4 = 6$.

**Step:** Check: $E(X) + E(Y) = \tfrac45 < 1$, consistent with $X + Y \le 1$ on the whole support.
