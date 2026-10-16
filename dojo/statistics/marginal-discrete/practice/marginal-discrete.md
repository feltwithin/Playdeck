:: id=marginal-discrete-01 kp=marginal-discrete d=1 section=marginal-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X = 1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.30 & 0.10 \\ x=1 & 0.35 & 0.25 \end{array}$$

**Answer:** 0.6

**Solution:**
**Step:** The probability of a value of $X$ alone is the marginal $f_X(x) = \sum_y f(x, y)$: add the row for that value, over every value of $Y$.

**Step:** The row $x = 1$ holds the two cells $0.35$ (for $y = 1$) and $0.25$ (for $y = 2$).

**Step:** $P(X = 1) = 0.35 + 0.25 = 0.60$, with $Y$ ignored because the question asks only about $X$.

**Step:** Check: row $x = 0$ gives $0.40$, and $0.40 + 0.60 = 1$, so the margin is a valid pmf.

---

:: id=marginal-discrete-02 kp=marginal-discrete d=1 section=marginal-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $f_Y(0)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & \tfrac13 & \tfrac16 \\ x=1 & \tfrac16 & \tfrac13 \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \sum_x f(x, y)$: add the column for that value of $y$, over every value of $x$.

**Step:** Column $y = 0$ holds $\tfrac13$ and $\tfrac16$.

**Step:** $f_Y(0) = \tfrac13 + \tfrac16 = \tfrac26 + \tfrac16 = \tfrac36 = \tfrac12$.

**Step:** Check: column $y = 1$ gives $\tfrac16 + \tfrac13 = \tfrac12$, and the two columns add to $1$.

---

:: id=marginal-discrete-03 kp=marginal-discrete d=1 section=marginal-discrete-sec1
? On a wafer line, $X \in \{1, 2\}$ is the machine used and $Y \in \{0, 1\}$ is whether the wafer is defective. The joint pmf is below. Find $P(X = 2)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.22 & 0.18 \\ x=2 & 0.33 & 0.27 \end{array}$$

**Answer:** 0.6

**Solution:**
**Step:** $P(X = 2)$ is the marginal $f_X(2) = \sum_y f(2, y)$. The machine is $X$, so we add across the row for $x = 2$ and ignore whether the wafer is defective.

**Step:** Row $x = 2$ holds the cells $0.33$ (not defective) and $0.27$ (defective).

**Step:** $P(X = 2) = 0.33 + 0.27 = 0.60$, so machine $2$ made $60\%$ of the wafers.

**Step:** Check: row $x = 1$ gives $0.22 + 0.18 = 0.40$, and the two rows add to $1$.

---

:: id=marginal-discrete-04 kp=marginal-discrete d=2 section=marginal-discrete-sec1
? A help desk records $X \in \{0, 1, 2\}$ escalations and $Y \in \{1, 2, 3\}$ follow-up calls for each ticket. The joint pmf is below. Find $P(X = 1)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.05 & 0.10 & 0.05 \\ x=1 & 0.10 & 0.20 & 0.10 \\ x=2 & 0.15 & 0.15 & 0.10 \end{array}$$

**Answer:** 0.4

**Solution:**
**Step:** The marginal of $X$ is $f_X(x) = \sum_y f(x, y)$, so $P(X = 1)$ is the total of row $x = 1$, taken over all three values of $y$.

**Step:** Row $x = 1$ holds $0.10$, $0.20$ and $0.10$.

**Step:** $P(X = 1) = 0.10 + 0.20 + 0.10 = 0.40$.

**Step:** Check: the other rows add to $0.20$ and $0.40$, and $0.20 + 0.40 + 0.40 = 1$.

---

:: id=marginal-discrete-05 kp=marginal-discrete d=2 section=marginal-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $f_Y(2)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & \tfrac{1}{10} & \tfrac15 & \tfrac{1}{10} \\ x=1 & \tfrac15 & \tfrac15 & \tfrac15 \end{array}$$

**Answer:** \frac{3}{10}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \sum_x f(x, y)$, the total of the column for that value of $y$.

**Step:** Column $y = 2$ holds $\tfrac{1}{10}$ and $\tfrac15 = \tfrac{2}{10}$.

**Step:** $f_Y(2) = \tfrac{1}{10} + \tfrac{2}{10} = \tfrac{3}{10}$.

**Step:** Check: the other columns give $\tfrac{3}{10}$ and $\tfrac{4}{10}$, and $\tfrac{3}{10} + \tfrac{4}{10} + \tfrac{3}{10} = 1$.

---

:: id=marginal-discrete-06 kp=marginal-discrete d=2 section=marginal-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have a joint pmf $f(x, y)$. Fill in the cells whose sum is the marginal value $f_X(1)$.

**Template:** $f_X(1) = f(\blank{1},\blank{0}) + f(\blank{1},\blank{1}) + f(\blank{1},\blank{2})$

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$: for one value of $x$, add the cells over every value of $y$.

**Step:** We want $f_X(1)$, so the first number of every cell is $x = 1$. This is row $x = 1$ of the table.

**Step:** The second number runs through every value of $Y$, which are $0$, $1$ and $2$. So $f_X(1) = f(1, 0) + f(1, 1) + f(1, 2)$.

**Step:** Keeping the order fixed matters, because $f(1, 0)$ is row $1$, column $0$, while $f(0, 1)$ is a different cell.

---

:: id=marginal-discrete-07 kp=marginal-discrete d=3 section=marginal-discrete-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have joint pmf $f(x, y) = \dfrac{x + y}{21}$. Find $f_Y(2)$.

**Answer:** \frac{4}{7}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \sum_x f(x, y)$. The formula gives every cell, so we add over $x = 1, 2, 3$ with $y = 2$ fixed.

**Step:** The cells are $f(1, 2) = \tfrac{3}{21}$, $f(2, 2) = \tfrac{4}{21}$ and $f(3, 2) = \tfrac{5}{21}$.

**Step:** $f_Y(2) = \tfrac{3 + 4 + 5}{21} = \tfrac{12}{21} = \tfrac47$.

**Step:** Check: $f_Y(1) = \tfrac{2 + 3 + 4}{21} = \tfrac{9}{21}$, and $\tfrac{9}{21} + \tfrac{12}{21} = 1$, so the formula is a valid pmf.

---

:: id=marginal-discrete-08 kp=marginal-discrete d=3 section=marginal-discrete-sec1
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have joint pmf $f(x, y) = k\,x\,y$, where $k$ is a constant. Find $P(X = 2)$.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** A joint pmf adds to $1$, which finds $k$: $\sum_{x,y} k\,x\,y = 1$. Then $P(X = 2) = f_X(2) = \sum_y f(2, y)$, a row total.

**Step:** The total factors as $k(1 + 2)(1 + 2 + 3) = 18k$, so $18k = 1$ and $k = \tfrac{1}{18}$.

**Step:** Row $x = 2$ has cells $\tfrac{2y}{18}$ for $y = 1, 2, 3$, which are $\tfrac{2}{18}$, $\tfrac{4}{18}$ and $\tfrac{6}{18}$.

**Step:** $P(X = 2) = \tfrac{2 + 4 + 6}{18} = \tfrac{12}{18} = \tfrac23$. Check: $f_X(1) = \tfrac{6}{18} = \tfrac13$, and $\tfrac13 + \tfrac23 = 1$.

---

:: id=marginal-discrete-09 kp=marginal-discrete d=1 section=marginal-discrete-sec2
? $X \in \{0, 1\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find the marginal pmf of $Y$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.3 & 0.2 \\ x=1 & 0.1 & 0.4 \end{array}$$

**Input:** $f_Y(1)$:
**Answer:** 0.4
**Input:** $f_Y(2)$:
**Answer:** 0.6

**Solution:**
**Step:** The marginal pmf of $Y$ is $f_Y(y) = \sum_x f(x, y)$: one column total for each value of $y$.

**Step:** Column $y = 1$ holds $0.3$ (for $x = 0$) and $0.1$ (for $x = 1$), so $f_Y(1) = 0.3 + 0.1 = 0.4$.

**Step:** Column $y = 2$ holds $0.2$ and $0.4$, so $f_Y(2) = 0.2 + 0.4 = 0.6$.

**Step:** Check: $0.4 + 0.6 = 1$, as the values of a pmf must add to.

---

:: id=marginal-discrete-10 kp=marginal-discrete d=1 section=marginal-discrete-sec2
? $X \in \{1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find the marginal pmf of $X$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.25 & 0.15 \\ x=2 & 0.35 & 0.25 \end{array}$$

**Input:** $f_X(1)$:
**Answer:** 0.4
**Input:** $f_X(2)$:
**Answer:** 0.6

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$: one row total for each value of $x$.

**Step:** Row $x = 1$ holds $0.25$ and $0.15$, so $f_X(1) = 0.25 + 0.15 = 0.4$.

**Step:** Row $x = 2$ holds $0.35$ and $0.25$, so $f_X(2) = 0.35 + 0.25 = 0.6$.

**Step:** Check: $0.4 + 0.6 = 1$, as the values of a pmf must add to.

---

:: id=marginal-discrete-11 kp=marginal-discrete d=2 section=marginal-discrete-sec2
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find the marginal pmf of $Y$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.05 & 0.25 & 0.10 \\ x=1 & 0.30 & 0.20 & 0.10 \end{array}$$

**Input:** $f_Y(1)$:
**Answer:** 0.35
**Input:** $f_Y(2)$:
**Answer:** 0.45
**Input:** $f_Y(3)$:
**Answer:** 0.2

**Solution:**
**Step:** The marginal pmf of $Y$ is $f_Y(y) = \sum_x f(x, y)$. With three values of $y$ there are three column totals.

**Step:** Column $y = 1$: $0.05 + 0.30 = 0.35$. Column $y = 2$: $0.25 + 0.20 = 0.45$. Column $y = 3$: $0.10 + 0.10 = 0.20$.

**Step:** Check: $0.35 + 0.45 + 0.20 = 1$.

---

:: id=marginal-discrete-12 kp=marginal-discrete d=2 section=marginal-discrete-sec2
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find the marginal pmf of $X$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & \tfrac{1}{10} & \tfrac15 \\ x=2 & \tfrac15 & \tfrac{1}{10} \\ x=3 & \tfrac15 & \tfrac15 \end{array}$$

**Input:** $f_X(1)$:
**Answer:** \frac{3}{10}
**Input:** $f_X(2)$:
**Answer:** \frac{3}{10}
**Input:** $f_X(3)$:
**Answer:** \frac{2}{5}

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$, one row total per value of $x$. Writing every cell in tenths makes the sums easy.

**Step:** In tenths the table is $\tfrac{1}{10}, \tfrac{2}{10}$ for $x = 1$, then $\tfrac{2}{10}, \tfrac{1}{10}$ for $x = 2$, then $\tfrac{2}{10}, \tfrac{2}{10}$ for $x = 3$.

**Step:** Row totals: $f_X(1) = \tfrac{3}{10}$, $f_X(2) = \tfrac{3}{10}$ and $f_X(3) = \tfrac{4}{10} = \tfrac25$.

**Step:** Check: $\tfrac{3}{10} + \tfrac{3}{10} + \tfrac{4}{10} = 1$.

---

:: id=marginal-discrete-13 kp=marginal-discrete d=3 section=marginal-discrete-sec2
? For one phone call, $X \in \{0, 1\}$ is the number of dropped connections and $Y \in \{1, 2, 3\}$ the number of signal bars. The joint pmf is below. Find the marginal pmf of $Y$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.12 & 0.18 & 0.10 \\ x=1 & 0.08 & 0.22 & 0.30 \end{array}$$

**Input:** $f_Y(1)$:
**Answer:** 0.2
**Input:** $f_Y(2)$:
**Answer:** 0.4
**Input:** $f_Y(3)$:
**Answer:** 0.4

**Solution:**
**Step:** The marginal pmf of $Y$ is $f_Y(y) = \sum_x f(x, y)$. We ignore whether the call dropped, and add each column over both values of $x$.

**Step:** Column $y = 1$: $0.12 + 0.08 = 0.20$.

**Step:** Column $y = 2$: $0.18 + 0.22 = 0.40$. Column $y = 3$: $0.10 + 0.30 = 0.40$.

**Step:** Check: $0.20 + 0.40 + 0.40 = 1$, so the three column totals form a valid pmf.

---

:: id=marginal-discrete-14 kp=marginal-discrete d=3 section=marginal-discrete-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have joint pmf $f(x, y) = \dfrac{2x + y}{21}$. Find the marginal pmf of $X$.

**Input:** $f_X(0)$:
**Answer:** \frac{1}{7}
**Input:** $f_X(1)$:
**Answer:** \frac{1}{3}
**Input:** $f_X(2)$:
**Answer:** \frac{11}{21}

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$. For each $x$ the formula gives two cells, one for $y = 1$ and one for $y = 2$.

**Step:** In general $f_X(x) = \tfrac{(2x + 1) + (2x + 2)}{21} = \tfrac{4x + 3}{21}$.

**Step:** At $x = 0$ this is $\tfrac{3}{21} = \tfrac17$. At $x = 1$ it is $\tfrac{7}{21} = \tfrac13$. At $x = 2$ it is $\tfrac{11}{21}$.

**Step:** Check: $\tfrac{3}{21} + \tfrac{7}{21} + \tfrac{11}{21} = \tfrac{21}{21} = 1$.

---

:: id=marginal-discrete-15 kp=marginal-discrete d=3 section=marginal-discrete-sec2
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, where $a$ is a constant. Find the marginal pmf of $X$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 2a & a & 3a \\ x=2 & a & 2a & 5a \end{array}$$

**Input:** $f_X(1)$:
**Answer:** \frac{3}{7}
**Input:** $f_X(2)$:
**Answer:** \frac{4}{7}

**Solution:**
**Step:** The cells of a joint pmf add to $1$, which finds $a$. Then the marginal is $f_X(x) = \sum_y f(x, y)$, a row total.

**Step:** The rows add to $2a + a + 3a = 6a$ and $a + 2a + 5a = 8a$, so $14a = 1$ and $a = \tfrac{1}{14}$.

**Step:** The row totals are then $f_X(1) = 6a = \tfrac{6}{14} = \tfrac37$ and $f_X(2) = 8a = \tfrac{8}{14} = \tfrac47$.

**Step:** Check: $\tfrac37 + \tfrac47 = 1$.

---

:: id=marginal-discrete-16 kp=marginal-discrete d=4 section=marginal-discrete-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, where $a$ is a constant. Find $f_Y(3)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & a & 2a & 3a \\ x=1 & 2a & 2a & a \\ x=2 & a & a & 3a \end{array}$$

**Answer:** \frac{7}{16}

**Solution:**
**Step:** The cells add to $1$, which gives $a$. Then $f_Y(3) = \sum_x f(x, 3)$ is the total of column $y = 3$.

**Step:** The row totals are $6a$, $5a$ and $5a$, so $16a = 1$ and $a = \tfrac{1}{16}$.

**Step:** Column $y = 3$ holds $3a$, $a$ and $3a$, which add to $7a$.

**Step:** $f_Y(3) = 7a = \tfrac{7}{16}$. Check: the other columns give $f_Y(1) = 4a$ and $f_Y(2) = 5a$, and $4a + 5a + 7a = 16a = 1$.

---

:: id=marginal-discrete-17 kp=marginal-discrete d=2 section=marginal-discrete-sec3
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $P(Y \le 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.08 & 0.22 & 0.10 \\ x=1 & 0.12 & 0.28 & 0.20 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** The event $Y \le 2$ is $Y = 1$ or $Y = 2$, which cannot both happen. So $P(Y \le 2) = f_Y(1) + f_Y(2)$, and each marginal is a column total.

**Step:** $f_Y(1) = 0.08 + 0.12 = 0.20$ and $f_Y(2) = 0.22 + 0.28 = 0.50$.

**Step:** $P(Y \le 2) = 0.20 + 0.50 = 0.70$.

**Step:** Check with the complement: $f_Y(3) = 0.10 + 0.20 = 0.30$, and $1 - 0.30 = 0.70$.

---

:: id=marginal-discrete-18 kp=marginal-discrete d=2 section=marginal-discrete-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X > 1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & \tfrac{1}{12} & \tfrac16 \\ x=2 & \tfrac14 & \tfrac{1}{12} \\ x=3 & \tfrac16 & \tfrac14 \end{array}$$

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The event $X > 1$ is $X = 2$ or $X = 3$, so $P(X > 1) = f_X(2) + f_X(3)$, and each marginal is a row total. In twelfths the table is $1, 2$ for $x = 1$, then $3, 1$ for $x = 2$, then $2, 3$ for $x = 3$.

**Step:** $f_X(2) = \tfrac{3 + 1}{12} = \tfrac{4}{12}$ and $f_X(3) = \tfrac{2 + 3}{12} = \tfrac{5}{12}$.

**Step:** $P(X > 1) = \tfrac{4}{12} + \tfrac{5}{12} = \tfrac{9}{12} = \tfrac34$.

**Step:** Check with the complement: $f_X(1) = \tfrac{3}{12}$, and $1 - \tfrac{3}{12} = \tfrac{9}{12}$.

---

:: id=marginal-discrete-19 kp=marginal-discrete d=3 section=marginal-discrete-sec3
? On a wafer line, $X \in \{0, 1, 2\}$ is the shift and $Y \in \{1, 2, 3\}$ the number of defects found. The joint pmf is below. Find $P(Y \ge 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.04 & 0.06 & 0.10 \\ x=1 & 0.08 & 0.12 & 0.20 \\ x=2 & 0.06 & 0.14 & 0.20 \end{array}$$

**Answer:** 0.82

**Solution:**
**Step:** The event $Y \ge 2$ is $Y = 2$ or $Y = 3$, so $P(Y \ge 2) = f_Y(2) + f_Y(3)$. Each marginal is a column total over all three shifts.

**Step:** $f_Y(2) = 0.06 + 0.12 + 0.14 = 0.32$ and $f_Y(3) = 0.10 + 0.20 + 0.20 = 0.50$.

**Step:** $P(Y \ge 2) = 0.32 + 0.50 = 0.82$.

**Step:** Check with the complement: $f_Y(1) = 0.04 + 0.08 + 0.06 = 0.18$, and $1 - 0.18 = 0.82$.

---

:: id=marginal-discrete-20 kp=marginal-discrete d=3 section=marginal-discrete-sec3
? $X \in \{0, 1, 2, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X < 2)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.05 & 0.10 \\ x=1 & 0.10 & 0.15 \\ x=2 & 0.15 & 0.20 \\ x=3 & 0.10 & 0.15 \end{array}$$

**Answer:** 0.4

**Solution:**
**Step:** The event $X < 2$ is $X = 0$ or $X = 1$, so $P(X < 2) = f_X(0) + f_X(1)$, with each marginal a row total.

**Step:** $f_X(0) = 0.05 + 0.10 = 0.15$ and $f_X(1) = 0.10 + 0.15 = 0.25$.

**Step:** $P(X < 2) = 0.15 + 0.25 = 0.40$.

**Step:** Check with the complement: $f_X(2) = 0.35$ and $f_X(3) = 0.25$, which add to $0.60$, and $1 - 0.60 = 0.40$.

---

:: id=marginal-discrete-21 kp=marginal-discrete d=3 section=marginal-discrete-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have joint pmf $f(x, y) = \dfrac{x\,y}{18}$. Find $P(X \ge 2)$.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** The event $X \ge 2$ is $X = 2$ or $X = 3$, so $P(X \ge 2) = f_X(2) + f_X(3)$. Each marginal is $f_X(x) = \sum_y f(x, y)$.

**Step:** For each $x$ the two cells are $\tfrac{x}{18}$ and $\tfrac{2x}{18}$, so $f_X(x) = \tfrac{3x}{18} = \tfrac{x}{6}$.

**Step:** $f_X(2) = \tfrac26$ and $f_X(3) = \tfrac36$, so $P(X \ge 2) = \tfrac56$.

**Step:** Check: $f_X(1) = \tfrac16$, and $1 - \tfrac16 = \tfrac56$.

---

:: id=marginal-discrete-22 kp=marginal-discrete d=4 section=marginal-discrete-sec3
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have joint pmf $f(x, y) = k\,(x + 2y)$, where $k$ is a constant. Find $P(X \ge 1)$.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The cells add to $1$, which finds $k$. Then $P(X \ge 1) = f_X(1) + f_X(2) = 1 - f_X(0)$, and the complement needs only one row.

**Step:** The cells are $2k, 4k$ for $x = 0$, then $3k, 5k$ for $x = 1$, then $4k, 6k$ for $x = 2$. They add to $24k$, so $k = \tfrac{1}{24}$.

**Step:** Row $x = 0$ gives $f_X(0) = 2k + 4k = 6k = \tfrac{6}{24} = \tfrac14$.

**Step:** $P(X \ge 1) = 1 - \tfrac14 = \tfrac34$. Check by adding rows: $f_X(1) = \tfrac{8}{24}$ and $f_X(2) = \tfrac{10}{24}$, which add to $\tfrac{18}{24} = \tfrac34$.

---

:: id=marginal-discrete-23 kp=marginal-discrete d=4 section=marginal-discrete-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, where $a$ is a constant. Find $P(Y \le 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & a & 2a & 2a \\ x=2 & a & a & 3a \\ x=3 & 2a & a & a \end{array}$$

**Answer:** \frac{4}{7}

**Solution:**
**Step:** The cells add to $1$, which gives $a$. Then $P(Y \le 2) = f_Y(1) + f_Y(2)$, a sum of two column totals.

**Step:** The rows add to $5a$, $5a$ and $4a$, so $14a = 1$ and $a = \tfrac{1}{14}$.

**Step:** The columns give $f_Y(1) = a + a + 2a = 4a$ and $f_Y(2) = 2a + a + a = 4a$.

**Step:** $P(Y \le 2) = 8a = \tfrac{8}{14} = \tfrac47$. Check: $f_Y(3) = 2a + 3a + a = 6a$, and $4a + 4a + 6a = 14a = 1$.

---

:: id=marginal-discrete-24 kp=marginal-discrete d=5 section=marginal-discrete-sec3
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below, where $a$ and $b$ are constants. It is also known that $P(X = 0) = 0.4$. Find $P(Y \ge 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & a & 0.1 & 2a \\ x=1 & 0.2 & b & 0.3 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** There are two unknowns, and two facts: $P(X = 0) = f_X(0)$ is the row total for $x = 0$, and all cells add to $1$. Use the first fact for $a$ and the second for $b$.

**Step:** Row $x = 0$ gives $a + 0.1 + 2a = 0.4$, so $3a = 0.3$ and $a = 0.1$. The row is then $0.1, 0.1, 0.2$.

**Step:** The cells add to $1$, so $0.4 + (0.2 + b + 0.3) = 1$, which gives $b = 0.1$.

**Step:** $P(Y \ge 2) = f_Y(2) + f_Y(3)$. Column $y = 2$ is $0.1 + b = 0.2$ and column $y = 3$ is $2a + 0.3 = 0.5$, so $P(Y \ge 2) = 0.7$.

**Step:** Check with the complement: column $y = 1$ is $a + 0.2 = 0.3$, and $1 - 0.3 = 0.7$.

---

:: id=marginal-discrete-25 kp=marginal-discrete d=2 section=marginal-discrete-sec1
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $f_Y(1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & \tfrac{3}{24} & \tfrac{5}{24} \\ x=1 & \tfrac{4}{24} & \tfrac{4}{24} \\ x=2 & \tfrac{6}{24} & \tfrac{2}{24} \end{array}$$

**Answer:** \frac{13}{24}

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \sum_x f(x, y)$, so $f_Y(1)$ is the total of column $y = 1$, over all three values of $x$.

**Step:** The column holds $\tfrac{3}{24}$, $\tfrac{4}{24}$ and $\tfrac{6}{24}$.

**Step:** $f_Y(1) = \tfrac{3 + 4 + 6}{24} = \tfrac{13}{24}$.

**Step:** Check: column $y = 2$ gives $\tfrac{5 + 4 + 2}{24} = \tfrac{11}{24}$, and $\tfrac{13}{24} + \tfrac{11}{24} = 1$.
