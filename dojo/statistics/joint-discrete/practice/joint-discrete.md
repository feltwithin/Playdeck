:: id=joint-discrete-01 kp=joint-discrete d=1 section=joint-discrete-sec1
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ is given below, where $a$ is a constant. Find $a$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & a & 2a \\ x=1 & 3a & 6a \end{array}$$

**Answer:** \frac{1}{12}

**Solution:**
**Step:** A joint pmf must satisfy $\displaystyle\sum_{(x,y)\in S} f(x,y) = 1$: all the cells of the table add to $1$. Here the unknown $a$ is the only thing missing, so this rule gives an equation for it.

**Step:** Add the four cells: $a + 2a + 3a + 6a = 12a$.

**Step:** Set the total equal to $1$: $12a = 1$, so $a = \tfrac{1}{12}$.

**Step:** The cells are then $\tfrac1{12}, \tfrac2{12}, \tfrac3{12}, \tfrac6{12}$, each between $0$ and $1$, so the table is valid.

---

:: id=joint-discrete-02 kp=joint-discrete d=4 section=joint-discrete-sec1
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ is $f(x, y) = k\,x\,y^2$, and $0$ elsewhere. Find $k$.

**Answer:** \frac{1}{42}

**Solution:**
**Step:** The cells of a joint pmf add to $1$: $\displaystyle\sum_{(x,y)\in S} f(x,y) = 1$. The formula $f(x,y) = k\,x\,y^2$ gives the cells in terms of $k$, so we list them and add.

**Step:** For $x = 1$ the cells are $k\cdot1\cdot1,\ k\cdot1\cdot4,\ k\cdot1\cdot9$, which add to $14k$.

**Step:** For $x = 2$ every cell is twice as large: $2k, 8k, 18k$, which add to $28k$.

**Step:** The total is $14k + 28k = 42k$, so $42k = 1$ and $k = \tfrac{1}{42}$. A shortcut: since $x$ and $y^2$ multiply, the total factors as $k(1 + 2)(1 + 4 + 9) = 42k$.

**Step:** Check: the largest cell is $f(2, 3) = \tfrac{18}{42}$, which is below $1$, and every cell is positive, so the pmf is valid.

---

:: id=joint-discrete-03 kp=joint-discrete d=2 section=joint-discrete-sec1
? For one phone call, let $X \in \{0, 1\}$ be the number of dropped connections and $Y \in \{1, 2, 3\}$ the number of signal bars shown. Their joint pmf is below, where $a$ is a constant. Find $a$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & a & a & 2a \\ x=1 & 2a & 3a & 5a \end{array}$$

**Answer:** \frac{1}{14}

**Solution:**
**Step:** The joint pmf rule is that all cells add to $1$. The six cells are written in terms of $a$, so adding them gives a multiple of $a$.

**Step:** Row $x = 0$ adds to $a + a + 2a = 4a$. Row $x = 1$ adds to $2a + 3a + 5a = 10a$.

**Step:** The total is $4a + 10a = 14a$, and it must equal $1$, so $a = \tfrac{1}{14}$.

**Step:** The largest cell is $5a = \tfrac{5}{14}$, which is below $1$, so every cell is a valid probability.

---

:: id=joint-discrete-04 kp=joint-discrete d=2 section=joint-discrete-sec1
? The joint pmf of $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ is given below, where $a$ is a constant. Find $a$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 3a & 2a \\ x=2 & 4a & 3a \\ x=3 & a & 2a \end{array}$$

**Answer:** \frac{1}{15}

**Solution:**
**Step:** Every joint pmf has cells that add to $1$. We add the six cells and solve for $a$.

**Step:** Row by row: $3a + 2a = 5a$, then $4a + 3a = 7a$, then $a + 2a = 3a$.

**Step:** The total is $5a + 7a + 3a = 15a$, so $15a = 1$ and $a = \tfrac1{15}$.

**Step:** The largest cell is $4a = \tfrac{4}{15}$, which is less than $1$, so the table is valid.

---

:: id=joint-discrete-05 kp=joint-discrete d=3 section=joint-discrete-sec1
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ is given below, where $a$ is a constant. Find $a$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.1 & a & 0.1 \\ x=1 & 0.2 & 2a & a \end{array}$$

**Answer:** 0.15

**Solution:**
**Step:** Recall that the cells of a joint pmf add to $1$. Some cells are numbers and some contain $a$, so we collect the numbers and the multiples of $a$ separately.

**Step:** The numbers are $0.1 + 0.1 + 0.2 = 0.4$. The multiples of $a$ are $a + 2a + a = 4a$.

**Step:** The equation is $0.4 + 4a = 1$, so $4a = 0.6$ and $a = 0.15$.

**Step:** Check by listing the cells: $0.1, 0.15, 0.1, 0.2, 0.3, 0.15$. They are all between $0$ and $1$ and add to $1$. Substituting a value of $a$ that made a cell negative would have been a warning sign.

---

:: id=joint-discrete-06 kp=joint-discrete d=3 section=joint-discrete-sec1
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ is $f(x, y) = k(x + y)$, and $0$ elsewhere. Find $k$.

**Answer:** \frac{1}{21}

**Solution:**
**Step:** The cells of a joint pmf add to $1$. The formula $f(x,y) = k(x+y)$ gives each cell as $k$ times the sum of its coordinates, so we list the six sums.

**Step:** For $x = 1$ the sums $x + y$ are $2, 3, 4$. For $x = 2$ they are $3, 4, 5$.

**Step:** Adding them all, $2 + 3 + 4 + 3 + 4 + 5 = 21$, so the total of the cells is $21k$.

**Step:** Setting $21k = 1$ gives $k = \tfrac{1}{21}$.

**Step:** Check: the largest cell is $f(2, 3) = \tfrac{5}{21}$, which is between $0$ and $1$, so the pmf is valid.

---

:: id=joint-discrete-07 kp=joint-discrete d=4 section=joint-discrete-sec1
? The joint pmf of $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ is $f(x, y) = k(2x + y)$, and $0$ elsewhere. Find $k$.

**Answer:** \frac{1}{27}

**Solution:**
**Step:** The cells of a joint pmf add to $1$, so $\displaystyle k\sum_{x=1}^{3}\sum_{y=0}^{1}(2x + y) = 1$. We find the sum of the bracket and then solve for $k$.

**Step:** For each $x$ there are two cells, with $y = 0$ and $y = 1$, so their values add to $(2x) + (2x + 1) = 4x + 1$.

**Step:** For $x = 1, 2, 3$ this gives $5, 9, 13$, which add to $27$.

**Step:** So $27k = 1$ and $k = \tfrac{1}{27}$.

**Step:** Check: the largest cell is $f(3, 1) = \tfrac{7}{27}$, which is below $1$, and all cells are positive.

---

:: id=joint-discrete-08 kp=joint-discrete d=2 section=joint-discrete-sec1
? $X \in \{1, 2\}$ is the shift of a wafer line and $Y \in \{2, 4, 6\}$ is its number of defects. Consider the function $f(x, y)$ in the table.

$$\begin{array}{c|ccc} f(x,y) & y=2 & y=4 & y=6 \\ \hline x=1 & 0.20 & 0.15 & 0.10 \\ x=2 & 0.25 & 0.10 & 0.30 \end{array}$$

Which of the following conditions are true?

I. $0 \le f(x, y) \le 1$ for every pair $(x, y)$ in the support.

II. $\displaystyle\sum_{(x,y) \in S} f(x, y) = 1$.

III. $f(x, y)$ is a valid joint pmf.

1. I and III only
2. I and II only
3. I, II and III
4. II only
5. I only

**Correct:** 5

**Solution:**
**Step:** A joint pmf must have every cell between $0$ and $1$ and all cells adding to $1$. Condition III is true only if I and II are both true.

**Step:** Condition I: the cells are $0.20, 0.15, 0.10, 0.25, 0.10, 0.30$, all between $0$ and $1$. So I is true.

**Step:** Condition II: the row sums are $0.20 + 0.15 + 0.10 = 0.45$ and $0.25 + 0.10 + 0.30 = 0.65$. The total is $1.10$, not $1$, so II is false.

**Step:** Because II fails, III fails as well. Only I is true, which is option 5.

---

:: id=joint-discrete-09 kp=joint-discrete d=3 section=joint-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the function $f(x, y)$ in the table.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.6 & -0.2 & 0.3 \\ x=1 & 0.1 & 0.1 & 0.1 \end{array}$$

Which of the following conditions are true?

I. $0 \le f(x, y) \le 1$ for every pair $(x, y)$ in the support.

II. $\displaystyle\sum_{(x,y) \in S} f(x, y) = 1$.

III. $f(x, y)$ is a valid joint pmf.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Two things make a table a joint pmf: no cell outside $[0, 1]$, and a total of $1$. The statements ask about each of these and about both together.

**Step:** Condition I: the cell $f(0, 2) = -0.2$ is negative, and a probability can never be negative. So I is false.

**Step:** Condition II: row $x = 0$ adds to $0.6 - 0.2 + 0.3 = 0.7$ and row $x = 1$ adds to $0.3$. The total is $1.0$, so II is true.

**Step:** Condition III needs both rules, and I fails, so III is false. Only II is true, which is option 2. Notice that a total of $1$ is not enough on its own.

---

:: id=joint-discrete-10 kp=joint-discrete d=3 section=joint-discrete-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have the function $f(x, y)$ in the table.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.10 & 0.20 \\ x=2 & 0.25 & 0.15 \\ x=3 & 0.20 & 0.10 \end{array}$$

Which of the following conditions are true?

I. $0 \le f(x, y) \le 1$ for every pair $(x, y)$ in the support.

II. $\displaystyle\sum_{(x,y) \in S} f(x, y) = 1$.

III. $f(x, y)$ is a valid joint pmf.

1. II only
2. I and III only
3. I, II and III
4. I only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** The two rules for a joint pmf are that each cell lies in $[0, 1]$ and that the cells add to $1$. If both hold, then III is true as well.

**Step:** Condition I: the cells are $0.10, 0.20, 0.25, 0.15, 0.20, 0.10$, all between $0$ and $1$. So I is true.

**Step:** Condition II: the rows add to $0.30$, $0.40$ and $0.30$, so the total is $0.30 + 0.40 + 0.30 = 1.00$. So II is true.

**Step:** With both rules satisfied, the function is a valid joint pmf and III is true. All three statements hold, which is option 3.

---

:: id=joint-discrete-11 kp=joint-discrete d=4 section=joint-discrete-sec1
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have the function $f(x, y) = \dfrac{xy}{20}$ on the pairs $(x, y)$ of the support.

Which of the following conditions are true?

I. $0 \le f(x, y) \le 1$ for every pair $(x, y)$ in the support.

II. $\displaystyle\sum_{(x,y) \in S} f(x, y) = 1$.

III. $f(x, y)$ is a valid joint pmf.

1. I and III only
2. I and II only
3. I, II and III
4. II only
5. I only

**Correct:** 5

**Solution:**
**Step:** The function is given by a formula, so we check the rules by listing its six values. The two rules are that every value lies in $[0, 1]$ and that all values add to $1$.

**Step:** Condition I: the values $\tfrac{xy}{20}$ are $\tfrac1{20}, \tfrac2{20}$ for $x = 1$, then $\tfrac2{20}, \tfrac4{20}$ for $x = 2$, then $\tfrac3{20}, \tfrac6{20}$ for $x = 3$. All are between $0$ and $1$, so I is true.

**Step:** Condition II: the numerators add to $1 + 2 + 2 + 4 + 3 + 6 = 18$, so the total is
$$\sum_{(x,y)\in S} f(x,y) = \frac{18}{20} = 0.9 \ne 1.$$
So II is false.

**Step:** Since II fails, III is false. Only I is true, which is option 5. The formula would be valid with $18$ in the denominator instead of $20$.

---

:: id=joint-discrete-12 kp=joint-discrete d=1 section=joint-discrete-sec2
? Calculate $P(X = 1, Y = 0)$, given that $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf $f(x, y)$ below.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & \tfrac38 & \tfrac14 \\ x=1 & \tfrac18 & \tfrac14 \end{array}$$

**Answer:** \frac{1}{8}

**Solution:**
**Step:** By definition $f(x, y) = P(X = x, Y = y)$, where the comma means both events at once. So the probability asked for is a single cell of the table.

**Step:** The pair $(1, 0)$ means $x = 1$ and $y = 0$. Row $x = 1$ is the second row and column $y = 0$ is the first column.

**Step:** The cell there is $\tfrac18$, so $P(X = 1, Y = 0) = \tfrac18$. Check: the four cells add to $\tfrac38 + \tfrac14 + \tfrac18 + \tfrac14 = 1$.

---

:: id=joint-discrete-13 kp=joint-discrete d=3 section=joint-discrete-sec2
? The joint pmf of $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ is $f(x, y) = \dfrac{x + 2y}{24}$, and $0$ elsewhere. Find $P(X = 2, Y = 2)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The probability $P(X = x, Y = y)$ is the value of the pmf at the pair $(x, y)$, so we substitute into the formula.

**Step:** The pair $(2, 2)$ is in the support, since $2 \in \{0, 1, 2\}$ and $2 \in \{1, 2\}$. So the formula applies there.

**Step:** Substitute $x = 2$ and $y = 2$: $f(2, 2) = \dfrac{2 + 2\cdot 2}{24} = \dfrac{6}{24} = \dfrac14$.

**Step:** Check that the formula is a pmf: the numerators $x + 2y$ are $2, 4$ for $x = 0$, then $3, 5$ for $x = 1$, then $4, 6$ for $x = 2$, which add to $24$. So the cells add to $1$.

---

:: id=joint-discrete-14 kp=joint-discrete d=2 section=joint-discrete-sec2
? A help desk records, for each ticket, its priority $X \in \{1, 2, 3\}$ and the number of replies $Y \in \{0, 1\}$ before it was resolved. The joint pmf is below.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.20 & 0.10 \\ x=2 & 0.25 & 0.15 \\ x=3 & 0.05 & 0.25 \end{array}$$

Find the probability that a ticket has priority $3$ and needs exactly one reply.

**Answer:** 0.25

**Solution:**
**Step:** Translate the words into the notation: "priority $3$ and exactly one reply" is $P(X = 3, Y = 1) = f(3, 1)$, a single cell.

**Step:** The row is $x = 3$, the third row, and the column is $y = 1$, the second column.

**Step:** The cell there is $0.25$, so the probability is $0.25$. Check that the table is valid: the rows add to $0.30$, $0.40$ and $0.30$, which total $1$.

---

:: id=joint-discrete-15 kp=joint-discrete d=2 section=joint-discrete-sec2
? $X \in \{1, 2\}$ and $Y \in \{2, 4, 6\}$ have the joint pmf $f(x, y)$ below. Compute $P\big((X, Y) \in \{(1, 4), (2, 2), (2, 6)\}\big)$.

$$\begin{array}{c|ccc} f(x,y) & y=2 & y=4 & y=6 \\ \hline x=1 & 0.08 & 0.22 & 0.10 \\ x=2 & 0.30 & 0.12 & 0.18 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** The probability of a set $A$ of pairs is the sum of the cells in $A$:
$$P\big((X,Y)\in A\big) = \sum_{(x,y)\in A} f(x,y).$$
Here $A$ has three pairs, so we need three cells.

**Step:** Find each cell, with the first number picking the row and the second the column: $f(1, 4) = 0.22$, $f(2, 2) = 0.30$ and $f(2, 6) = 0.18$.

**Step:** Add them: $0.22 + 0.30 + 0.18 = 0.70$.

**Step:** Check with the complement. The other three cells are $0.08 + 0.10 + 0.12 = 0.30$, and $1 - 0.30 = 0.70$.

---

:: id=joint-discrete-16 kp=joint-discrete d=3 section=joint-discrete-sec2
? A battery plant records the line $X \in \{1, 2, 3\}$ that made a cell and whether it failed the test, $Y = 1$, or passed, $Y = 0$. The joint pmf is below.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.15 & 0.05 \\ x=2 & 0.30 & 0.10 \\ x=3 & 0.25 & 0.15 \end{array}$$

Compute $P\big((X, Y) \in \{(1, 0), (2, 1), (3, 0)\}\big)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that the probability of a set of pairs is the sum of the cells of those pairs. The set here is "line $1$ and passed", "line $2$ and failed" and "line $3$ and passed".

**Step:** Read each cell. $f(1, 0) = 0.15$ in row $x = 1$, column $y = 0$. $f(2, 1) = 0.10$ in row $x = 2$, column $y = 1$. $f(3, 0) = 0.25$ in row $x = 3$, column $y = 0$.

**Step:** Add: $0.15 + 0.10 + 0.25 = 0.50$.

**Step:** Check: the three cells left out are $0.05, 0.30, 0.15$, which add to $0.50$, and $0.50 + 0.50 = 1$.

---

:: id=joint-discrete-17 kp=joint-discrete d=2 section=joint-discrete-sec2
? $X \in \{1, 2\}$ and $Y \in \{2, 4, 6\}$ have a joint pmf $f(x, y)$. Fill in the cells whose sum is $P\big((X, Y) \in \{(1, 4), (2, 2), (2, 6)\}\big)$.

**Template:** $P\big((X,Y) \in \{(1,4),(2,2),(2,6)\}\big) = f(\blank{1},\blank{4}) + f(\blank{2},\blank{2}) + f(\blank{2},\blank{6})$

**Solution:**
**Step:** The probability of a set of pairs is the sum of the cell for each pair: $\displaystyle P\big((X,Y)\in A\big) = \sum_{(x,y)\in A} f(x,y)$, where $f(x,y) = P(X = x, Y = y)$.

**Step:** Each pair in the set becomes one term, with the same two numbers in the same order. The first pair $(1, 4)$ gives $f(1, 4)$.

**Step:** The second pair $(2, 2)$ gives $f(2, 2)$ and the third pair $(2, 6)$ gives $f(2, 6)$.

**Step:** The order matters, because $f(1, 4)$ is the cell in row $x = 1$ and column $y = 4$, while $f(4, 1)$ would be a different cell (it is not even in this support).

---

:: id=joint-discrete-18 kp=joint-discrete d=3 section=joint-discrete-sec2
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf $f(x, y)$ below. Compute $P\big((X, Y) \in \{(0, 0), (1, 1), (2, 2), (0, 2)\}\big)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.12 & 0.08 & 0.05 \\ x=1 & 0.10 & 0.15 & 0.10 \\ x=2 & 0.05 & 0.20 & 0.15 \end{array}$$

**Answer:** 0.47

**Solution:**
**Step:** The probability of a set of pairs is the sum of the cells for those pairs. With $9$ cells it is easy to pick the wrong row or column, so read each pair carefully: the first number is the row $x$ and the second is the column $y$.

**Step:** The three diagonal pairs give $f(0, 0) = 0.12$, $f(1, 1) = 0.15$ and $f(2, 2) = 0.15$.

**Step:** The fourth pair $(0, 2)$ is row $x = 0$, column $y = 2$, so $f(0, 2) = 0.05$. Be careful not to read $f(2, 0) = 0.05$ by mistake. Here the two cells happen to be equal, but they are different cells.

**Step:** Add the four cells: $0.12 + 0.15 + 0.15 + 0.05 = 0.47$.

**Step:** Check that the table is valid first: the rows add to $0.25$, $0.35$ and $0.40$, which total $1$.

---

:: id=joint-discrete-19 kp=joint-discrete d=1 section=joint-discrete-sec3
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf $f(x, y)$ below. Compute $P(X = 1 \text{ and } Y \ge 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.10 & 0.15 & 0.05 \\ x=1 & 0.30 & 0.25 & 0.15 \end{array}$$

**Answer:** 0.4

**Solution:**
**Step:** "And" keeps only the pairs where both conditions hold, and then we add their cells: $P\big((X,Y)\in A\big) = \sum_{(x,y)\in A} f(x,y)$.

**Step:** $X = 1$ is the row $x = 1$. $Y \ge 2$ keeps the columns $y = 2$ and $y = 3$. So the pairs are $A = \{(1, 2), (1, 3)\}$.

**Step:** Add the cells: $f(1, 2) + f(1, 3) = 0.25 + 0.15 = 0.40$.

---

:: id=joint-discrete-20 kp=joint-discrete d=1 section=joint-discrete-sec3
? $X \in \{1, 2\}$ and $Y \in \{1, 3, 5\}$ have the joint pmf $f(x, y)$ below. Compute $P(X = 2 \text{ and } Y \le 3)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=3 & y=5 \\ \hline x=1 & 0.12 & 0.18 & 0.20 \\ x=2 & 0.25 & 0.05 & 0.20 \end{array}$$

**Answer:** 0.3

**Solution:**
**Step:** With "and", a pair counts only if both conditions hold. The probability is the sum of the cells of those pairs, $\sum_{(x,y)\in A} f(x,y)$.

**Step:** $X = 2$ is the row $x = 2$, and $Y \le 3$ keeps the columns $y = 1$ and $y = 3$ (the column $y = 5$ is too large). So $A = \{(2, 1), (2, 3)\}$.

**Step:** Add the cells: $f(2, 1) + f(2, 3) = 0.25 + 0.05 = 0.30$.

---

:: id=joint-discrete-21 kp=joint-discrete d=3 section=joint-discrete-sec3
? $X \in \{1, 2\}$ and $Y \in \{2, 4, 6\}$ have the joint pmf $f(x, y)$ below. Compute $P(X = 1 \text{ or } Y = 6)$.

$$\begin{array}{c|ccc} f(x,y) & y=2 & y=4 & y=6 \\ \hline x=1 & 0.08 & 0.22 & 0.10 \\ x=2 & 0.30 & 0.12 & 0.18 \end{array}$$

**Answer:** 0.58

**Solution:**
**Step:** With "or", a pair counts if at least one condition holds. The probability is the sum of the cells of those pairs, each added once: $\sum_{(x,y)\in A} f(x,y)$.

**Step:** $X = 1$ gives the whole row $x = 1$: $(1,2), (1,4), (1,6)$. $Y = 6$ gives the whole column $y = 6$: $(1,6), (2,6)$. The pair $(1, 6)$ is in both lists, so it is counted once. So $A = \{(1,2), (1,4), (1,6), (2,6)\}$.

**Step:** Add the four cells: $0.08 + 0.22 + 0.10 + 0.18 = 0.58$.

**Step:** Check with the complement. The pairs left out are $(2, 2)$ and $(2, 4)$, with $0.30 + 0.12 = 0.42$, and $1 - 0.42 = 0.58$. Adding the row total $0.40$ and the column total $0.28$ would double-count $f(1,6) = 0.10$ and give $0.68$.

---

:: id=joint-discrete-22 kp=joint-discrete d=3 section=joint-discrete-sec3
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 2, 4\}$ have the joint pmf $f(x, y)$ below. Compute $P(X \cdot Y \ge 4)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=2 & y=4 \\ \hline x=0 & 0.10 & 0.05 & 0.15 \\ x=1 & 0.20 & 0.10 & 0.05 \\ x=2 & 0.05 & 0.10 & 0.20 \end{array}$$

**Answer:** 0.35

**Solution:**
**Step:** An event given by an inequality is a set of pairs, so we find the pairs with $x\,y \ge 4$ and add their cells: $\sum_{(x,y)\in A} f(x,y)$.

**Step:** Compute $x\,y$ in each row. Row $x = 0$: all products are $0$, so none counts. Row $x = 1$: the products are $0, 2, 4$, so only $y = 4$ counts. Row $x = 2$: the products are $0, 4, 8$, so $y = 2$ and $y = 4$ count.

**Step:** So $A = \{(1, 4), (2, 2), (2, 4)\}$.

**Step:** Add the cells: $0.05 + 0.10 + 0.20 = 0.35$.

**Step:** Check with the complement: the other six cells are $0.10 + 0.05 + 0.15 + 0.20 + 0.10 + 0.05 = 0.65$, and $1 - 0.65 = 0.35$.

---

:: id=joint-discrete-23 kp=joint-discrete d=3 section=joint-discrete-sec3
? A wafer comes from line $X \in \{1, 2\}$ and has $Y \in \{0, 1, 2\}$ defects. The joint pmf is below. Compute $P(Y \ge X)$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.30 & 0.15 & 0.05 \\ x=2 & 0.20 & 0.20 & 0.10 \end{array}$$

**Answer:** 0.3

**Solution:**
**Step:** The event $Y \ge X$ compares the two variables, so we check each row to see which values of $y$ are at least $x$. Then we add those cells: $\sum_{(x,y)\in A} f(x,y)$.

**Step:** In row $x = 1$ we need $y \ge 1$, which gives $y = 1$ and $y = 2$. In row $x = 2$ we need $y \ge 2$, which gives only $y = 2$.

**Step:** So $A = \{(1, 1), (1, 2), (2, 2)\}$.

**Step:** Add the cells: $0.15 + 0.05 + 0.10 = 0.30$.

**Step:** Check with the complement: the other three cells are $0.30 + 0.20 + 0.20 = 0.70$, and $1 - 0.70 = 0.30$.

---

:: id=joint-discrete-24 kp=joint-discrete d=4 section=joint-discrete-sec3
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf $f(x, y)$ below. Compute $P(X \ge Y \text{ and } X + Y \le 4)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 0.08 & 0.06 & 0.04 \\ x=2 & 0.10 & 0.14 & 0.06 \\ x=3 & 0.12 & 0.10 & 0.30 \end{array}$$

**Answer:** 0.44

**Solution:**
**Step:** "And" means both conditions must hold. We find the pairs that satisfy each condition and keep the ones in both, then add their cells: $\sum_{(x,y)\in A} f(x,y)$.

**Step:** The condition $X \ge Y$ keeps the pairs on or below the diagonal: $(1,1), (2,1), (2,2), (3,1), (3,2), (3,3)$.

**Step:** For each of these, test $x + y \le 4$. The sums are $2, 3, 4, 4, 5, 6$, so the first four pass and $(3, 2)$ and $(3, 3)$ fail. So $A = \{(1,1), (2,1), (2,2), (3,1)\}$.

**Step:** Add the cells: $0.08 + 0.10 + 0.14 + 0.12 = 0.44$.

**Step:** Check that the table is valid first: the rows add to $0.18$, $0.30$ and $0.52$, which total $1$.

---

:: id=joint-discrete-25 kp=joint-discrete d=5 section=joint-discrete-sec3
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below, where $a$ is a constant. Compute $P(X + Y \ge 2)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & a & 2a \\ x=1 & 3a & 2a \\ x=2 & a & 3a \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The table has an unknown constant, so before we can add cells we need the value of $a$. The rule is that all cells of a joint pmf add to $1$.

**Step:** The rows add to $a + 2a = 3a$, then $3a + 2a = 5a$, then $a + 3a = 4a$. The total is $12a = 1$, so $a = \tfrac1{12}$.

**Step:** Now find the pairs with $x + y \ge 2$. In row $x = 0$ the largest sum is $1$, so none counts. In row $x = 1$ we need $y = 1$ (sum $2$). In row $x = 2$ both $y = 0$ (sum $2$) and $y = 1$ (sum $3$) count. So $A = \{(1, 1), (2, 0), (2, 1)\}$.

**Step:** Add their cells: $f(1,1) + f(2,0) + f(2,1) = 2a + a + 3a = 6a$.

**Step:** Substitute $a = \tfrac{1}{12}$: $P(X + Y \ge 2) = 6 \cdot \tfrac1{12} = \tfrac12$.

**Step:** Check with the complement: the other three cells are $a + 2a + 3a = 6a = \tfrac12$, and $\tfrac12 + \tfrac12 = 1$.
