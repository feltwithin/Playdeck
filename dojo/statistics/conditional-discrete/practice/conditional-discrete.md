:: id=conditional-discrete-01 kp=conditional-discrete d=1 section=conditional-discrete-sec1
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ is below. Find $P(Y = 1 \mid X = 0)$. Give an exact fraction.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.30 \\ x=1 & 0.20 & 0.40 \end{array}$$

**Answer:** \frac{3}{4}

**Solution:**
**Step:** For a conditional probability we divide the joint probability by the probability of the condition: $P(Y = 1 \mid X = 0) = \dfrac{f(0, 1)}{f_X(0)}$. The condition is on $X$, so the denominator is a row total.

**Step:** The cell is $f(0, 1) = 0.30$. The row total is $f_X(0) = 0.10 + 0.30 = 0.40$.

**Step:** $P(Y = 1 \mid X = 0) = \dfrac{0.30}{0.40} = \dfrac34$.

**Step:** Check: the other value is $P(Y = 0 \mid X = 0) = \tfrac{0.10}{0.40} = \tfrac14$, and $\tfrac34 + \tfrac14 = 1$.

---

:: id=conditional-discrete-02 kp=conditional-discrete d=1 section=conditional-discrete-sec1
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ is below. Find $P(X = 2 \mid Y = 1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.12 & 0.18 \\ x=2 & 0.28 & 0.42 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** The conditional probability is $P(X = 2 \mid Y = 1) = \dfrac{f(2, 1)}{f_Y(1)}$, a cell divided by the total of the column we are told we are in.

**Step:** The cell is $f(2, 1) = 0.28$. The column total is $f_Y(1) = 0.12 + 0.28 = 0.40$.

**Step:** $P(X = 2 \mid Y = 1) = \dfrac{0.28}{0.40} = 0.7$.

**Step:** Check: $P(X = 1 \mid Y = 1) = \tfrac{0.12}{0.40} = 0.3$, and $0.7 + 0.3 = 1$.

---

:: id=conditional-discrete-03 kp=conditional-discrete d=2 section=conditional-discrete-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $P(X = 3 \mid Y = 0)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.05 & 0.15 \\ x=2 & 0.20 & 0.10 \\ x=3 & 0.25 & 0.25 \end{array}$$

**Answer:** 0.5

**Solution:**
**Step:** The condition $Y = 0$ restricts us to column $y = 0$. The rule is $P(X = 3 \mid Y = 0) = \dfrac{f(3, 0)}{f_Y(0)}$.

**Step:** The column total is $f_Y(0) = 0.05 + 0.20 + 0.25 = 0.50$, which sums all three rows of that column.

**Step:** The cell is $f(3, 0) = 0.25$, so $P(X = 3 \mid Y = 0) = \dfrac{0.25}{0.50} = 0.5$.

**Step:** Check: the three conditional values are $0.1$, $0.4$ and $0.5$, which add to $1$.

---

:: id=conditional-discrete-04 kp=conditional-discrete d=2 section=conditional-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $P(Y = 2 \mid X = 1)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.1 & 0.2 & 0.1 \\ x=1 & 0.3 & 0.2 & 0.1 \end{array}$$

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The condition is $X = 1$, so we work in row $x = 1$ and divide by its total: $P(Y = 2 \mid X = 1) = \dfrac{f(1, 2)}{f_X(1)}$.

**Step:** The row total is $f_X(1) = 0.3 + 0.2 + 0.1 = 0.6$. The cell is $f(1, 2) = 0.1$.

**Step:** $P(Y = 2 \mid X = 1) = \dfrac{0.1}{0.6} = \dfrac16$.

**Step:** Notice that the unconditional $P(Y = 2) = 0.2$ is larger than $\tfrac16$. Learning that $X = 1$ made $Y = 2$ slightly less likely, which is the sign of dependence.

---

:: id=conditional-discrete-05 kp=conditional-discrete d=2 section=conditional-discrete-sec1
? A shop records $X \in \{1, 2, 3\}$, the register used, and $Y \in \{0, 5\}$, the tip in dollars. The joint pmf is below. Find $P(Y = 5 \mid X = 2)$, rounded to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=5 \\ \hline x=1 & 0.12 & 0.08 \\ x=2 & 0.20 & 0.15 \\ x=3 & 0.18 & 0.27 \end{array}$$

**Answer:** 0.43
**Tolerance:** 0.005

**Solution:**
**Step:** We are told that the register is $2$, so the sample space shrinks to row $x = 2$. The rule is $P(Y = 5 \mid X = 2) = \dfrac{f(2, 5)}{f_X(2)}$.

**Step:** The row total is $f_X(2) = 0.20 + 0.15 = 0.35$ and the cell is $f(2, 5) = 0.15$.

**Step:** $P(Y = 5 \mid X = 2) = \dfrac{0.15}{0.35} = \dfrac37 \approx 0.4286$, which rounds to $0.43$.

**Step:** Check: the other value is $\tfrac{0.20}{0.35} = \tfrac47 \approx 0.57$, and $0.43 + 0.57 = 1$.

---

:: id=conditional-discrete-06 kp=conditional-discrete d=3 section=conditional-discrete-sec1
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have joint pmf $f(x, y) = \dfrac{x + y}{15}$. Find $P(Y = 2 \mid X = 1)$. Give an exact fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** The formula gives every cell, so we can build what the rule needs: $P(Y = 2 \mid X = 1) = \dfrac{f(1, 2)}{f_X(1)}$, with $f_X(1) = f(1, 1) + f(1, 2)$.

**Step:** The cells are $f(1, 1) = \tfrac{2}{15}$ and $f(1, 2) = \tfrac{3}{15}$, so $f_X(1) = \tfrac{5}{15}$.

**Step:** $P(Y = 2 \mid X = 1) = \dfrac{3/15}{5/15} = \dfrac35$. The common denominator $15$ cancels, so we can just divide the numerators $3$ and $5$.

**Step:** Check that the formula is a pmf: $\tfrac{(1 + 2) + (2 + 3) + (3 + 4)}{15} = \tfrac{15}{15} = 1$.

---

:: id=conditional-discrete-07 kp=conditional-discrete d=2 section=conditional-discrete-sec2
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2, 3\}$ have the joint pmf below. Find $P(1 \le Y \le 2 \mid X = 0)$. Give an exact fraction.

$$\begin{array}{c|cccc} f(x,y) & y=0 & y=1 & y=2 & y=3 \\ \hline x=0 & 0.05 & 0.10 & 0.10 & 0.05 \\ x=1 & 0.10 & 0.20 & 0.25 & 0.15 \end{array}$$

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The event $1 \le Y \le 2$ is $Y = 1$ or $Y = 2$, which are disjoint, so with the condition $X = 0$ we have $P(1 \le Y \le 2 \mid X = 0) = \dfrac{f(0, 1) + f(0, 2)}{f_X(0)}$.

**Step:** Numerator: the cells of row $x = 0$ with $y = 1, 2$ are $0.10 + 0.10 = 0.20$. Denominator: the whole row, $0.05 + 0.10 + 0.10 + 0.05 = 0.30$.

**Step:** $P(1 \le Y \le 2 \mid X = 0) = \dfrac{0.20}{0.30} = \dfrac23$.

**Step:** Check: the part outside the interval is $0.05 + 0.05 = 0.10$, and $\tfrac{0.10}{0.30} = \tfrac13$, which adds to $\tfrac23$ to give $1$.

---

:: id=conditional-discrete-08 kp=conditional-discrete d=2 section=conditional-discrete-sec2
? $X \in \{0, 1, 2, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X \ge 2 \mid Y = 1)$. Give an exact fraction.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.05 \\ x=1 & 0.15 & 0.10 \\ x=2 & 0.20 & 0.15 \\ x=3 & 0.10 & 0.15 \end{array}$$

**Answer:** \frac{6}{11}

**Solution:**
**Step:** The event $X \ge 2$ is $X = 2$ or $X = 3$. Given $Y = 1$ we stay in column $y = 1$, so $P(X \ge 2 \mid Y = 1) = \dfrac{f(2, 1) + f(3, 1)}{f_Y(1)}$.

**Step:** Numerator: $0.20 + 0.10 = 0.30$. Denominator: the whole column, $0.10 + 0.15 + 0.20 + 0.10 = 0.55$.

**Step:** $P(X \ge 2 \mid Y = 1) = \dfrac{0.30}{0.55} = \dfrac{30}{55} = \dfrac{6}{11}$.

**Step:** Check: $\tfrac{6}{11} \approx 0.55$, which is more than half, and indeed the cells with $x \ge 2$ hold $0.30$ of the $0.55$ in the column.

---

:: id=conditional-discrete-09 kp=conditional-discrete d=2 section=conditional-discrete-sec2
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3, 4\}$ have the joint pmf below. Find $P(Y \ge 3 \mid X = 2)$. Give an exact fraction.

$$\begin{array}{c|cccc} f(x,y) & y=1 & y=2 & y=3 & y=4 \\ \hline x=1 & 0.06 & 0.04 & 0.10 & 0.10 \\ x=2 & 0.12 & 0.08 & 0.20 & 0.10 \\ x=3 & 0.04 & 0.08 & 0.04 & 0.04 \end{array}$$

**Answer:** \frac{3}{5}

**Solution:**
**Step:** The condition $X = 2$ picks row $x = 2$. The event $Y \ge 3$ is $Y = 3$ or $Y = 4$, so $P(Y \ge 3 \mid X = 2) = \dfrac{f(2, 3) + f(2, 4)}{f_X(2)}$.

**Step:** Numerator: $0.20 + 0.10 = 0.30$. Denominator: the row total $0.12 + 0.08 + 0.20 + 0.10 = 0.50$.

**Step:** $P(Y \ge 3 \mid X = 2) = \dfrac{0.30}{0.50} = \dfrac35$.

**Step:** Check with the complement: $P(Y \le 2 \mid X = 2) = \tfrac{0.12 + 0.08}{0.50} = \tfrac25$, and $\tfrac35 + \tfrac25 = 1$.

---

:: id=conditional-discrete-10 kp=conditional-discrete d=3 section=conditional-discrete-sec2
? $X \in \{1, 2\}$ and $Y \in \{0, 2, 4, 6\}$ have the joint pmf below. Find $P(2 \le Y \le 6 \mid X = 2)$. Give an exact fraction.

$$\begin{array}{c|cccc} f(x,y) & y=0 & y=2 & y=4 & y=6 \\ \hline x=1 & \tfrac{1}{12} & \tfrac16 & \tfrac14 & \tfrac{1}{12} \\ x=2 & \tfrac{1}{12} & \tfrac{1}{12} & \tfrac{1}{12} & \tfrac16 \end{array}$$

**Answer:** \frac{4}{5}

**Solution:**
**Step:** The event $2 \le Y \le 6$ contains the values $2, 4, 6$ (the table has no odd values). With the condition $X = 2$, $P(2 \le Y \le 6 \mid X = 2) = \dfrac{f(2, 2) + f(2, 4) + f(2, 6)}{f_X(2)}$.

**Step:** Write everything in twelfths. Row $x = 2$ is $\tfrac{1}{12}, \tfrac{1}{12}, \tfrac{1}{12}, \tfrac{2}{12}$, so $f_X(2) = \tfrac{5}{12}$.

**Step:** The numerator, the cells with $y = 2, 4, 6$, is $\tfrac{1 + 1 + 2}{12} = \tfrac{4}{12}$.

**Step:** $P(2 \le Y \le 6 \mid X = 2) = \dfrac{4/12}{5/12} = \dfrac45$. Check: the only excluded value is $y = 0$, with $\tfrac{1/12}{5/12} = \tfrac15$, and $\tfrac45 + \tfrac15 = 1$.

---

:: id=conditional-discrete-11 kp=conditional-discrete d=3 section=conditional-discrete-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $P(Y \ge 2 \mid X = 1)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.08 & 0.12 & 0.10 \\ x=1 & 0.14 & 0.06 & 0.20 \\ x=2 & 0.10 & 0.12 & 0.08 \end{array}$$

**Answer:** 0.65

**Solution:**
**Step:** We condition on $X = 1$, so we only look at row $x = 1$. The event $Y \ge 2$ is $Y = 2$ or $Y = 3$, so $P(Y \ge 2 \mid X = 1) = \dfrac{f(1, 2) + f(1, 3)}{f_X(1)}$.

**Step:** Row $x = 1$ is $0.14, 0.06, 0.20$, so $f_X(1) = 0.40$. The numerator is $0.06 + 0.20 = 0.26$.

**Step:** $P(Y \ge 2 \mid X = 1) = \dfrac{0.26}{0.40} = 0.65$.

**Step:** Check with the complement: $P(Y = 1 \mid X = 1) = \tfrac{0.14}{0.40} = 0.35$, and $0.65 + 0.35 = 1$. A trap here is to divide by the total of the whole table, which is $1$, or by the sum of the event's own cells.

---

:: id=conditional-discrete-12 kp=conditional-discrete d=4 section=conditional-discrete-sec2
? $X \in \{0, 2, 4, 6\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $P(2 \le X \le 4 \mid Y = 1)$. Give an exact fraction.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.05 \\ x=2 & 0.05 & 0 \\ x=4 & 0.15 & 0.25 \\ x=6 & 0.10 & 0.30 \end{array}$$

**Answer:** \frac{5}{12}

**Solution:**
**Step:** The condition $Y = 1$ restricts us to column $y = 1$. The event $2 \le X \le 4$ contains the values $X = 2$ and $X = 4$, so the probability is $P(2 \le X \le 4 \mid Y = 1) = \dfrac{f(2, 1) + f(4, 1)}{f_Y(1)}$.

**Step:** Denominator: the whole column, $0.05 + 0 + 0.25 + 0.30 = 0.60$. The cell $f(2, 1) = 0$ is still part of the column, it simply adds nothing to the total.

**Step:** Numerator: $f(2, 1) + f(4, 1) = 0 + 0.25 = 0.25$.

**Step:** $P(2 \le X \le 4 \mid Y = 1) = \dfrac{0.25}{0.60} = \dfrac{5}{12}$.

**Step:** Check: the values outside the interval hold $0.05 + 0.30 = 0.35$ of the column, and $\tfrac{0.25 + 0.35}{0.60} = 1$.

---

:: id=conditional-discrete-13 kp=conditional-discrete d=1 section=conditional-discrete-sec3
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $f_{X \mid Y}(1 \mid 0)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.20 & 0.10 & 0.10 \\ x=1 & 0.10 & 0.30 & 0.20 \end{array}$$

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The conditional pmf is $f_{X \mid Y}(x \mid y) = \dfrac{f(x, y)}{f_Y(y)}$, which is $P(X = x \mid Y = y)$. We are given $Y = 0$ and want $X = 1$.

**Step:** The cell is $f(1, 0) = 0.10$. The column total is $f_Y(0) = 0.20 + 0.10 = 0.30$.

**Step:** $f_{X \mid Y}(1 \mid 0) = \dfrac{0.10}{0.30} = \dfrac13$.

**Step:** Check: $f_{X \mid Y}(0 \mid 0) = \tfrac{0.20}{0.30} = \tfrac23$, and $\tfrac13 + \tfrac23 = 1$.

---

:: id=conditional-discrete-14 kp=conditional-discrete d=1 section=conditional-discrete-sec3
? For the same joint pmf, find $f_{Y \mid X}(1 \mid 1)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.20 & 0.10 & 0.10 \\ x=1 & 0.10 & 0.30 & 0.20 \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The notation $f_{Y \mid X}(y \mid x) = \dfrac{f(x, y)}{f_X(x)}$ conditions on the variable after the bar, here $X = 1$, so we divide by a row total.

**Step:** The cell is $f(1, 1) = 0.30$. The row total is $f_X(1) = 0.10 + 0.30 + 0.20 = 0.60$.

**Step:** $f_{Y \mid X}(1 \mid 1) = \dfrac{0.30}{0.60} = \dfrac12$.

**Step:** Check: the whole conditional pmf is $\tfrac16, \tfrac12, \tfrac13$, which adds to $1$.

---

:: id=conditional-discrete-15 kp=conditional-discrete d=2 section=conditional-discrete-sec3
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $f_{Y \mid X}(3 \mid 2)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & \tfrac18 & \tfrac14 & \tfrac18 \\ x=2 & \tfrac14 & \tfrac18 & \tfrac18 \end{array}$$

**Answer:** \frac{1}{4}

**Solution:**
**Step:** $f_{Y \mid X}(3 \mid 2) = P(Y = 3 \mid X = 2) = \dfrac{f(2, 3)}{f_X(2)}$: the cell over the total of row $x = 2$.

**Step:** In eighths, row $x = 2$ is $\tfrac28, \tfrac18, \tfrac18$, so $f_X(2) = \tfrac48 = \tfrac12$.

**Step:** The cell is $f(2, 3) = \tfrac18$, so $f_{Y \mid X}(3 \mid 2) = \dfrac{1/8}{1/2} = \dfrac14$.

**Step:** Check: the three values of the conditional pmf are $\tfrac12, \tfrac14, \tfrac14$, which add to $1$.

---

:: id=conditional-discrete-16 kp=conditional-discrete d=2 section=conditional-discrete-sec3
? For the same joint pmf, find $f_{X \mid Y}(2 \mid 3)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & \tfrac18 & \tfrac14 & \tfrac18 \\ x=2 & \tfrac14 & \tfrac18 & \tfrac18 \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Now the condition is $Y = 3$, so $f_{X \mid Y}(2 \mid 3) = \dfrac{f(2, 3)}{f_Y(3)}$: the same cell as before, but over a column total instead of a row total.

**Step:** Column $y = 3$ holds $\tfrac18$ and $\tfrac18$, so $f_Y(3) = \tfrac14$. The cell is $f(2, 3) = \tfrac18$.

**Step:** $f_{X \mid Y}(2 \mid 3) = \dfrac{1/8}{1/4} = \dfrac12$.

**Step:** Compare with the previous item: $f_{Y \mid X}(3 \mid 2) = \tfrac14$ but $f_{X \mid Y}(2 \mid 3) = \tfrac12$. The two directions give different answers, because they divide by different totals.

---

:: id=conditional-discrete-17 kp=conditional-discrete d=2 section=conditional-discrete-sec3
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $f_{X \mid Y}(1 \mid 2)$, rounded to $2$ decimal places.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.12 & 0.08 & 0.10 \\ x=1 & 0.15 & 0.10 & 0.05 \\ x=2 & 0.09 & 0.16 & 0.15 \end{array}$$

**Answer:** 0.17
**Tolerance:** 0.005

**Solution:**
**Step:** $f_{X \mid Y}(1 \mid 2) = \dfrac{f(1, 2)}{f_Y(2)}$. We are given $Y = 2$, so the denominator is the total of the last column.

**Step:** $f_Y(2) = f(0, 2) + f(1, 2) + f(2, 2) = 0.10 + 0.05 + 0.15 = 0.30$.

**Step:** The cell is $f(1, 2) = 0.05$, so $f_{X \mid Y}(1 \mid 2) = \dfrac{0.05}{0.30} = \dfrac16 \approx 0.1667$, which rounds to $0.17$.

**Step:** Check: the other values are $\tfrac{0.10}{0.30} \approx 0.33$ and $\tfrac{0.15}{0.30} = 0.50$, and $0.33 + 0.17 + 0.50 = 1$.

---

:: id=conditional-discrete-18 kp=conditional-discrete d=3 section=conditional-discrete-sec3
? A factory has three machines, $X \in \{1, 2, 3\}$, and each part is either good ($Y = 0$) or defective ($Y = 1$). The joint pmf is below. Find $f_{Y \mid X}(1 \mid 3)$, the chance a part is defective given it came from machine $3$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.27 & 0.03 \\ x=2 & 0.36 & 0.04 \\ x=3 & 0.18 & 0.12 \end{array}$$

**Answer:** 0.4

**Solution:**
**Step:** The notation $f_{Y \mid X}(1 \mid 3)$ means $P(Y = 1 \mid X = 3)$, so we are told the machine and ask about the defect. The rule is $\dfrac{f(3, 1)}{f_X(3)}$, a cell over a row total.

**Step:** Machine $3$ made $f_X(3) = 0.18 + 0.12 = 0.30$ of all parts, and $f(3, 1) = 0.12$ of all parts were defective parts from machine $3$.

**Step:** $f_{Y \mid X}(1 \mid 3) = \dfrac{0.12}{0.30} = 0.4$, so $40\%$ of the parts from machine $3$ are defective.

**Step:** Check: machine $1$ gives $\tfrac{0.03}{0.30} = 0.1$ and machine $2$ gives $\tfrac{0.04}{0.40} = 0.1$, so machine $3$ is far worse than the others, which matches $0.4$.

---

:: id=conditional-discrete-19 kp=conditional-discrete d=4 section=conditional-discrete-sec3
? Using the same joint pmf from the factory, find $f_{X \mid Y}(3 \mid 1)$: the chance a defective part came from machine $3$. Round to $2$ decimal places.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.27 & 0.03 \\ x=2 & 0.36 & 0.04 \\ x=3 & 0.18 & 0.12 \end{array}$$

**Answer:** 0.63
**Tolerance:** 0.005

**Solution:**
**Step:** This time the condition is on the defect: $f_{X \mid Y}(3 \mid 1) = P(X = 3 \mid Y = 1) = \dfrac{f(3, 1)}{f_Y(1)}$, the cell over a column total. This reverses the previous item, and the answer will differ.

**Step:** The defective parts come from all three machines, so $f_Y(1) = 0.03 + 0.04 + 0.12 = 0.19$.

**Step:** The cell is $f(3, 1) = 0.12$, so $f_{X \mid Y}(3 \mid 1) = \dfrac{0.12}{0.19} = \dfrac{12}{19} \approx 0.6316$, which rounds to $0.63$.

**Step:** Interpret: about $63\%$ of defective parts come from machine $3$, even though $\tfrac{0.12}{0.30} = 40\%$ of machine $3$'s parts are defective. The two conditional probabilities answer different questions, and $f_{X \mid Y} \ne f_{Y \mid X}$.

---

:: id=conditional-discrete-20 kp=conditional-discrete d=2 section=conditional-discrete-sec4
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find the conditional pmf of $Y$ given $X = 1$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.20 & 0.10 \\ x=1 & 0.20 & 0.30 & 0.10 \end{array}$$

**Input:** $f_{Y \mid X}(0 \mid 1)$:
**Answer:** \frac{1}{3}
**Input:** $f_{Y \mid X}(1 \mid 1)$:
**Answer:** \frac{1}{2}
**Input:** $f_{Y \mid X}(2 \mid 1)$:
**Answer:** \frac{1}{6}

**Solution:**
**Step:** The conditional pmf of $Y$ given $X = 1$ is $f_{Y \mid X}(y \mid 1) = \dfrac{f(1, y)}{f_X(1)}$ for each value $y$. It lists the row $x = 1$, divided by that row's total.

**Step:** The row total is $f_X(1) = 0.20 + 0.30 + 0.10 = 0.60$.

**Step:** Divide each cell: $\tfrac{0.20}{0.60} = \tfrac13$, $\tfrac{0.30}{0.60} = \tfrac12$ and $\tfrac{0.10}{0.60} = \tfrac16$.

**Step:** Check: $\tfrac13 + \tfrac12 + \tfrac16 = \tfrac{2 + 3 + 1}{6} = 1$, as every pmf must.

---

:: id=conditional-discrete-21 kp=conditional-discrete d=2 section=conditional-discrete-sec4
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find the conditional pmf of $X$ given $Y = 0$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.06 & 0.14 \\ x=1 & 0.18 & 0.22 \\ x=2 & 0.16 & 0.24 \end{array}$$

**Input:** $f_{X \mid Y}(0 \mid 0)$:
**Answer:** 0.15
**Input:** $f_{X \mid Y}(1 \mid 0)$:
**Answer:** 0.45
**Input:** $f_{X \mid Y}(2 \mid 0)$:
**Answer:** 0.4

**Solution:**
**Step:** Given $Y = 0$ we use column $y = 0$: $f_{X \mid Y}(x \mid 0) = \dfrac{f(x, 0)}{f_Y(0)}$ for each $x$.

**Step:** The column total is $f_Y(0) = 0.06 + 0.18 + 0.16 = 0.40$.

**Step:** Divide each cell by $0.40$: $\tfrac{0.06}{0.40} = 0.15$, $\tfrac{0.18}{0.40} = 0.45$ and $\tfrac{0.16}{0.40} = 0.40$.

**Step:** Check: $0.15 + 0.45 + 0.40 = 1$.

---

:: id=conditional-discrete-22 kp=conditional-discrete d=4 section=conditional-discrete-sec4
? $X \in \{0, 2, 4\}$ and $Y \in \{1, 3\}$ have the joint pmf below. Find the conditional pmf of $X$ given $Y = 3$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=3 \\ \hline x=0 & 0.1 & 0 \\ x=2 & 0.3 & 0.2 \\ x=4 & 0.2 & 0.2 \end{array}$$

**Input:** $f_{X \mid Y}(0 \mid 3)$:
**Answer:** 0
**Input:** $f_{X \mid Y}(2 \mid 3)$:
**Answer:** 0.5
**Input:** $f_{X \mid Y}(4 \mid 3)$:
**Answer:** 0.5

**Solution:**
**Step:** Given $Y = 3$ we work in column $y = 3$: $f_{X \mid Y}(x \mid 3) = \dfrac{f(x, 3)}{f_Y(3)}$ for every value $x$ of $X$, including the ones with probability $0$.

**Step:** The column total is $f_Y(3) = 0 + 0.2 + 0.2 = 0.4$.

**Step:** For $x = 0$ the cell is $0$, so $f_{X \mid Y}(0 \mid 3) = \tfrac{0}{0.4} = 0$. For $x = 2$ and $x = 4$ the cells are both $0.2$, so each value is $\tfrac{0.2}{0.4} = 0.5$.

**Step:** Check: $0 + 0.5 + 0.5 = 1$. The conditional pmf drops the value $x = 0$: once we know $Y = 3$, $X = 0$ cannot happen, while without the condition $P(X = 0) = 0.1$.

---

:: id=conditional-discrete-23 kp=conditional-discrete d=3 section=conditional-discrete-sec4
? $X \in \{1, 2\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find the conditional pmf of $Y$ given $X = 1$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & \tfrac{1}{10} & \tfrac15 & \tfrac{1}{10} \\ x=2 & \tfrac15 & \tfrac15 & \tfrac15 \end{array}$$

**Input:** $f_{Y \mid X}(0 \mid 1)$:
**Answer:** \frac{1}{4}
**Input:** $f_{Y \mid X}(1 \mid 1)$:
**Answer:** \frac{1}{2}
**Input:** $f_{Y \mid X}(2 \mid 1)$:
**Answer:** \frac{1}{4}

**Solution:**
**Step:** Given $X = 1$ we use row $x = 1$: $f_{Y \mid X}(y \mid 1) = \dfrac{f(1, y)}{f_X(1)}$. In tenths the row is $\tfrac{1}{10}, \tfrac{2}{10}, \tfrac{1}{10}$.

**Step:** The row total is $f_X(1) = \tfrac{1 + 2 + 1}{10} = \tfrac{4}{10} = \tfrac25$.

**Step:** Divide each cell by $\tfrac{4}{10}$, which is the same as dividing the numerators by $4$: $\tfrac14$, $\tfrac24 = \tfrac12$ and $\tfrac14$.

**Step:** Check: $\tfrac14 + \tfrac12 + \tfrac14 = 1$. The second row is $\tfrac15$ in every column, so its conditional pmf would be uniform, which is a different distribution.

---

:: id=conditional-discrete-24 kp=conditional-discrete d=4 section=conditional-discrete-sec4
? $X \in \{1, 2\}$ and $Y \in \{0, 1, 2\}$ have joint pmf $f(x, y) = \dfrac{x + 2y}{21}$. Find the conditional pmf of $Y$ given $X = 2$.

**Input:** $f_{Y \mid X}(0 \mid 2)$:
**Answer:** \frac{1}{6}
**Input:** $f_{Y \mid X}(1 \mid 2)$:
**Answer:** \frac{1}{3}
**Input:** $f_{Y \mid X}(2 \mid 2)$:
**Answer:** \frac{1}{2}

**Solution:**
**Step:** The conditional pmf is $f_{Y \mid X}(y \mid 2) = \dfrac{f(2, y)}{f_X(2)}$, and the formula gives each cell, so we first list the row $x = 2$.

**Step:** The cells are $f(2, 0) = \tfrac{2}{21}$, $f(2, 1) = \tfrac{4}{21}$ and $f(2, 2) = \tfrac{6}{21}$. Their total is $f_X(2) = \tfrac{12}{21}$.

**Step:** Divide each cell by $\tfrac{12}{21}$. The $21$ cancels, leaving the numerators over $12$: $\tfrac{2}{12} = \tfrac16$, $\tfrac{4}{12} = \tfrac13$ and $\tfrac{6}{12} = \tfrac12$.

**Step:** Check: $\tfrac16 + \tfrac13 + \tfrac12 = 1$. Also, the whole table adds to $\tfrac{9 + 12}{21} = 1$, so the formula is a valid joint pmf.

---

:: id=conditional-discrete-25 kp=conditional-discrete d=5 section=conditional-discrete-sec4
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find the conditional pmf of $X$ given $Y = 2$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 0.08 & 0.12 & 0.05 \\ x=2 & 0.12 & 0.06 & 0.15 \\ x=3 & 0.04 & 0.12 & 0.26 \end{array}$$

**Input:** $f_{X \mid Y}(1 \mid 2)$:
**Answer:** 0.4
**Input:** $f_{X \mid Y}(2 \mid 2)$:
**Answer:** 0.2
**Input:** $f_{X \mid Y}(3 \mid 2)$:
**Answer:** 0.4

**Solution:**
**Step:** The conditional pmf of $X$ given $Y = 2$ is $f_{X \mid Y}(x \mid 2) = \dfrac{f(x, 2)}{f_Y(2)}$. The words "given $Y = 2$" mean we only look at the middle column and ignore the rest of the table.

**Step:** The middle column holds $0.12$, $0.06$ and $0.12$, so the denominator is $f_Y(2) = 0.12 + 0.06 + 0.12 = 0.30$. It is not the row total, since the condition is on $Y$.

**Step:** Divide each cell by $0.30$: $\tfrac{0.12}{0.30} = 0.4$, $\tfrac{0.06}{0.30} = 0.2$ and $\tfrac{0.12}{0.30} = 0.4$.

**Step:** Check that it is a pmf: $0.4 + 0.2 + 0.4 = 1$.

**Step:** Interpret: unconditionally $P(X = 2) = 0.33$, and given $Y = 2$ it falls to $0.2$. So $X$ and $Y$ are dependent, since for independent variables the conditional pmf would equal the marginal.
