:: id=independence-discrete-01 kp=independence-discrete d=1 section=independence-discrete-sec1
? The joint pmf of $X$ and $Y$ is below, together with the marginal pmfs.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.20 & 0.20 & 0.4 \\ x=1 & 0.30 & 0.30 & 0.6 \\ \hline f_Y(y) & 0.5 & 0.5 & 1 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 1) = P(X = 1)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. I, II and III
4. I and II only
5. None of the statements

**Correct:** 3

**Solution:**
**Step:** $X$ and $Y$ are independent exactly when $f(x, y) = f_X(x)\,f_Y(y)$ in every cell, that is, each cell equals its row total times its column total. Statement II says this for all cells and III is the same claim as II.

**Step:** Statement I: the cell is $f(1, 1) = 0.30$ and $f_X(1)\,f_Y(1) = 0.6 \cdot 0.5 = 0.30$. They match, so I is true.

**Step:** Statement II: the other cells are $f(0,0) = 0.20 = 0.4 \cdot 0.5$, $f(0,1) = 0.20 = 0.4 \cdot 0.5$ and $f(1,0) = 0.30 = 0.6 \cdot 0.5$. Every cell matches, so II is true.

**Step:** Statement III follows from II, since II is the definition. All three are true, which is option 3.

---

:: id=independence-discrete-02 kp=independence-discrete d=1 section=independence-discrete-sec1
? The joint pmf of $X$ and $Y$ is below, together with the marginal pmfs.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.15 & 0.35 & 0.5 \\ x=1 & 0.25 & 0.25 & 0.5 \\ \hline f_Y(y) & 0.4 & 0.6 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I and III only
2. None of the statements
3. III only
4. II only
5. I only

**Correct:** 2

**Solution:**
**Step:** The test for independence is $f(x, y) = f_X(x)\,f_Y(y)$ in every cell: each cell must equal its row total times its column total. A single cell that fails makes $X$ and $Y$ dependent.

**Step:** Statement I: the cell is $f(0, 0) = 0.15$, but $f_X(0)\,f_Y(0) = 0.5 \cdot 0.4 = 0.20$. These differ, so I is false.

**Step:** Statement II claims the rule in every cell, and the cell $(0, 0)$ already breaks it, so II is false. Then III, which needs II, is false.

**Step:** None of the statements is true, which is option 2.

---

:: id=independence-discrete-03 kp=independence-discrete d=2 section=independence-discrete-sec1
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf and marginals below.

$$\begin{array}{c|ccc|c} f(x,y) & y=0 & y=1 & y=2 & f_X(x) \\ \hline x=0 & 0.08 & 0.16 & 0.16 & 0.4 \\ x=1 & 0.12 & 0.14 & 0.34 & 0.6 \\ \hline f_Y(y) & 0.2 & 0.3 & 0.5 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. I only
3. II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Independence needs $f(x, y) = f_X(x)\,f_Y(y)$ in **every** cell. Passing one cell proves nothing, while failing one cell settles the question.

**Step:** Statement I: $f(0, 0) = 0.08$ and $f_X(0)\,f_Y(0) = 0.4 \cdot 0.2 = 0.08$. They match, so I is true.

**Step:** Statement II: try the next cell. $f(0, 1) = 0.16$, but $f_X(0)\,f_Y(1) = 0.4 \cdot 0.3 = 0.12$. These differ, so II is false, and so is III.

**Step:** Only I is true, option 2. This is the trap in the problem: the first cell passes, and a student who stops there would wrongly call the variables independent.

---

:: id=independence-discrete-04 kp=independence-discrete d=2 section=independence-discrete-sec1
? $X \in \{1, 2\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf and marginals below.

$$\begin{array}{c|ccc|c} f(x,y) & y=1 & y=2 & y=3 & f_X(x) \\ \hline x=1 & 0.05 & 0.05 & 0.15 & 0.25 \\ x=2 & 0.15 & 0.15 & 0.45 & 0.75 \\ \hline f_Y(y) & 0.2 & 0.2 & 0.6 & 1 \end{array}$$

Which statements are true?

I. $P(X = 2, Y = 3) = P(X = 2)\,P(Y = 3)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. I and II only
3. II only
4. None of the statements
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** $X$ and $Y$ are independent exactly when each of the six cells equals its row total times its column total: $f(x, y) = f_X(x)\,f_Y(y)$.

**Step:** Statement I: $f(2, 3) = 0.45$ and $0.75 \cdot 0.6 = 0.45$. They match, so I is true.

**Step:** Statement II, row $x = 1$: $0.25 \cdot 0.2 = 0.05$, $0.25 \cdot 0.2 = 0.05$ and $0.25 \cdot 0.6 = 0.15$. All three equal the cells of that row. Row $x = 2$: $0.75 \cdot 0.2 = 0.15$, $0.75 \cdot 0.2 = 0.15$ and $0.75 \cdot 0.6 = 0.45$, again all equal. So II is true.

**Step:** III follows from II, so I, II and III are all true (option 5). Notice that rows $1$ and $2$ are scaled copies of each other, which is what independence looks like in a table.

---

:: id=independence-discrete-05 kp=independence-discrete d=3 section=independence-discrete-sec1
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf and marginals below.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.3 & 0 & 0.3 \\ x=1 & 0.1 & 0.2 & 0.3 \\ x=2 & 0.1 & 0.3 & 0.4 \\ \hline f_Y(y) & 0.5 & 0.5 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 1) = P(X = 0)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. II only
2. I only
3. None of the statements
4. III only
5. I and II only

**Correct:** 3

**Solution:**
**Step:** Independence requires $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. In particular, if both margins are positive for a pair $(x, y)$, the cell cannot be $0$, because the product of two positive numbers is positive.

**Step:** Statement I: $f(0, 1) = 0$, but $f_X(0)\,f_Y(1) = 0.3 \cdot 0.5 = 0.15$. The cell is $0$ and the product is not, so I is false.

**Step:** Statement II claims every cell matches, and the cell $(0, 1)$ already fails, so II is false. Checking one more, $f(1, 0) = 0.1$ against $0.3 \cdot 0.5 = 0.15$, shows the failure is not a one-off.

**Step:** III is false because II is false. None of the statements is true (option 3). A zero cell sitting inside positive margins is the quickest sign of dependence: $Y = 1$ is impossible when $X = 0$, so knowing $X = 0$ does tell us something about $Y$.

---

:: id=independence-discrete-06 kp=independence-discrete d=1 section=independence-discrete-sec2
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ is

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.18 & 0.12 \\ x=1 & 0.42 & 0.28 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 0) = P(X = 1)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. I only
3. II only
4. I and II only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** The margins are not given, so we find them first. Row totals: $f_X(0) = 0.18 + 0.12 = 0.30$ and $f_X(1) = 0.42 + 0.28 = 0.70$. Column totals: $f_Y(0) = 0.18 + 0.42 = 0.60$ and $f_Y(1) = 0.12 + 0.28 = 0.40$.

**Step:** The test is $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. Statement I: $f(1, 0) = 0.42$ and $0.70 \cdot 0.60 = 0.42$, so I is true.

**Step:** Statement II, the other three cells: $0.30 \cdot 0.60 = 0.18$, $0.30 \cdot 0.40 = 0.12$ and $0.70 \cdot 0.40 = 0.28$. All equal the table entries, so II is true.

**Step:** III follows from II. All three statements are true, option 5.

---

:: id=independence-discrete-07 kp=independence-discrete d=2 section=independence-discrete-sec2
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ is

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.30 \\ x=1 & 0.40 & 0.20 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 1) = P(X = 0)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I and III only
2. III only
3. None of the statements
4. II only
5. I only

**Correct:** 3

**Solution:**
**Step:** The statements compare cells with products of margins, so we need the margins. Rows: $f_X(0) = 0.10 + 0.30 = 0.40$ and $f_X(1) = 0.40 + 0.20 = 0.60$. Columns: $f_Y(0) = 0.10 + 0.40 = 0.50$ and $f_Y(1) = 0.30 + 0.20 = 0.50$.

**Step:** Independence needs $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. Statement I: $f(0, 1) = 0.30$, but $f_X(0)\,f_Y(1) = 0.40 \cdot 0.50 = 0.20$. They differ, so I is false.

**Step:** One failing cell is enough: II is false, and then III is false. None of the statements is true (option 3).

---

:: id=independence-discrete-08 kp=independence-discrete d=3 section=independence-discrete-sec2
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{0, 1, 2\}$ is

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.04 & 0.20 & 0.16 \\ x=2 & 0.06 & 0.30 & 0.24 \end{array}$$

Which statements are true?

I. $P(X = 2, Y = 1) = P(X = 2)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I and II only
2. I only
3. II only
4. I, II and III
5. None of the statements

**Correct:** 4

**Solution:**
**Step:** The test is $f(x, y) = f_X(x)\,f_Y(y)$ in every cell, so we first need the margins. Rows: $f_X(1) = 0.04 + 0.20 + 0.16 = 0.40$ and $f_X(2) = 0.06 + 0.30 + 0.24 = 0.60$. Columns: $f_Y(0) = 0.10$, $f_Y(1) = 0.50$ and $f_Y(2) = 0.40$.

**Step:** Statement I: $f(2, 1) = 0.30$ and $f_X(2)\,f_Y(1) = 0.60 \cdot 0.50 = 0.30$. They match, so I is true.

**Step:** Statement II, the other cells. Row $1$: $0.40 \cdot 0.10 = 0.04$, $0.40 \cdot 0.50 = 0.20$, $0.40 \cdot 0.40 = 0.16$. Row $2$: $0.60 \cdot 0.10 = 0.06$ and $0.60 \cdot 0.40 = 0.24$. Every product equals its cell, so II is true.

**Step:** III follows from II, so all three are true (option 4). A quick shortcut for confirming it: the second row is $1.5$ times the first row in every column, and $0.60 / 0.40 = 1.5$.

---

:: id=independence-discrete-09 kp=independence-discrete d=4 section=independence-discrete-sec2
? The joint pmf of $X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ is

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.08 & 0.12 \\ x=2 & 0.15 & 0.15 \\ x=3 & 0.17 & 0.33 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 0) = P(X = 1)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I, II and III
2. None of the statements
3. II only
4. I only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** The table gives no margins, so we add them. Rows: $f_X(1) = 0.20$, $f_X(2) = 0.30$, $f_X(3) = 0.50$. Columns: $f_Y(0) = 0.08 + 0.15 + 0.17 = 0.40$ and $f_Y(1) = 0.12 + 0.15 + 0.33 = 0.60$. Both lists add to $1$, which is a good check on the arithmetic.

**Step:** Independence requires $f(x, y) = f_X(x)\,f_Y(y)$ in every one of the six cells. Statement I: $f(1, 0) = 0.08$ and $0.20 \cdot 0.40 = 0.08$. They match, so I is true.

**Step:** Statement II: the cell $(2, 0)$ has $f(2, 0) = 0.15$, while $f_X(2)\,f_Y(0) = 0.30 \cdot 0.40 = 0.12$. These differ, so II is false.

**Step:** III is false because II is false. Only I is true, option 4. The row $x = 1$ passes, but row $2$ does not, so the check must continue through the whole table before concluding anything.

**Step:** For comparison, a confirming check on row $3$ would read $0.50 \cdot 0.40 = 0.20$, but the table has $f(3, 0) = 0.17$, which is a second failure.

---

:: id=independence-discrete-10 kp=independence-discrete d=1 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|cc} x & 1 & 2 \\ \hline f_X(x) & 0.4 & 0.6 \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 2 \\ \hline f_Y(y) & 0.5 & 0.5 \end{array}$$

Find $f(2, 2)$.

**Answer:** 0.3

**Solution:**
**Step:** For independent variables the joint pmf is the product of the margins: $f(x, y) = f_X(x)\,f_Y(y)$. So the cell $(2, 2)$ needs $f_X(2)$ and $f_Y(2)$.

**Step:** From the tables, $f_X(2) = 0.6$ and $f_Y(2) = 0.5$.

**Step:** $f(2, 2) = 0.6 \cdot 0.5 = 0.3$. Check: the cell beside it is $f(2, 1) = 0.6 \cdot 0.5 = 0.3$, and the two add to $0.6 = f_X(2)$.

---

:: id=independence-discrete-11 kp=independence-discrete d=1 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|cc} x & 0 & 1 \\ \hline f_X(x) & 0.2 & 0.8 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.3 & 0.7 \end{array}$$

Find $f(1, 0)$.

**Answer:** 0.24

**Solution:**
**Step:** Because $X$ and $Y$ are independent, $f(x, y) = f_X(x)\,f_Y(y)$. The cell $(1, 0)$ means $x = 1$ and $y = 0$.

**Step:** Read $f_X(1) = 0.8$ and $f_Y(0) = 0.3$ from the tables.

**Step:** $f(1, 0) = 0.8 \cdot 0.3 = 0.24$. Check: $f(1, 1) = 0.8 \cdot 0.7 = 0.56$, and $0.24 + 0.56 = 0.8 = f_X(1)$.

---

:: id=independence-discrete-12 kp=independence-discrete d=1 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.5 & 0.3 & 0.2 \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 2 \\ \hline f_Y(y) & 0.4 & 0.6 \end{array}$$

Find $f(3, 2)$.

**Answer:** 0.12

**Solution:**
**Step:** Independence means $f(x, y) = f_X(x)\,f_Y(y)$ in every cell, so the joint probability is the product of the two marginal values.

**Step:** For $x = 3$ and $y = 2$ the marginals are $f_X(3) = 0.2$ and $f_Y(2) = 0.6$.

**Step:** $f(3, 2) = 0.2 \cdot 0.6 = 0.12$. Check: the other cell of that row is $0.2 \cdot 0.4 = 0.08$, and $0.12 + 0.08 = 0.2 = f_X(3)$.

---

:: id=independence-discrete-13 kp=independence-discrete d=2 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|cc} x & 1 & 2 \\ \hline f_X(x) & \tfrac13 & \tfrac23 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & \tfrac14 & \tfrac34 \end{array}$$

Find $f(2, 1)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** For independent $X$ and $Y$, $f(x, y) = f_X(x)\,f_Y(y)$. We want the cell $x = 2$, $y = 1$.

**Step:** From the tables, $f_X(2) = \tfrac23$ and $f_Y(1) = \tfrac34$.

**Step:** Multiply the fractions: $f(2, 1) = \tfrac23 \cdot \tfrac34 = \tfrac{6}{12} = \tfrac12$.

**Step:** Check: the cell $f(2, 0) = \tfrac23 \cdot \tfrac14 = \tfrac16$, and $\tfrac12 + \tfrac16 = \tfrac23 = f_X(2)$.

---

:: id=independence-discrete-14 kp=independence-discrete d=2 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|ccc} x & 2 & 4 & 6 \\ \hline f_X(x) & 0.10 & 0.40 & 0.50 \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f_Y(y) & 0.35 & 0.65 \end{array}$$

Find $f(4, 3)$.

**Answer:** 0.26

**Solution:**
**Step:** The joint pmf of independent variables is $f(x, y) = f_X(x)\,f_Y(y)$. The cell asked for has $x = 4$ and $y = 3$. The numbers $4$ and $3$ are values of the variables, not positions in the table.

**Step:** Find them in the marginals: $f_X(4) = 0.40$ and $f_Y(3) = 0.65$.

**Step:** $f(4, 3) = 0.40 \cdot 0.65 = 0.26$.

**Step:** Check: $f(4, 1) = 0.40 \cdot 0.35 = 0.14$, and $0.26 + 0.14 = 0.40 = f_X(4)$.

---

:: id=independence-discrete-15 kp=independence-discrete d=2 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|cc} x & 1 & 2 \\ \hline f_X(x) & 0.6 & 0.4 \end{array} \qquad\qquad \begin{array}{c|ccc} y & 1 & 2 & 3 \\ \hline f_Y(y) & 0.2 & 0.5 & 0.3 \end{array}$$

Find $P(X = 2, Y = 3)$.

**Answer:** 0.12

**Solution:**
**Step:** The probability that both $X = 2$ and $Y = 3$ happen is the joint pmf value $f(2, 3)$. For independent variables, $P(X = x, Y = y) = P(X = x)\,P(Y = y)$.

**Step:** The marginals give $P(X = 2) = 0.4$ and $P(Y = 3) = 0.3$.

**Step:** $P(X = 2, Y = 3) = 0.4 \cdot 0.3 = 0.12$.

**Step:** Check: the three cells of the row $x = 2$ are $0.08$, $0.20$ and $0.12$, which add to $0.4 = f_X(2)$.

---

:: id=independence-discrete-16 kp=independence-discrete d=2 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f_X(x) & 0.15 & 0.35 & 0.50 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.6 & 0.4 \end{array}$$

Find $f(2, 0)$.

**Answer:** 0.3

**Solution:**
**Step:** Independence gives the joint pmf as the product of the margins, $f(x, y) = f_X(x)\,f_Y(y)$. The cell $(2, 0)$ uses $x = 2$ and $y = 0$.

**Step:** $f_X(2) = 0.50$ and $f_Y(0) = 0.6$.

**Step:** $f(2, 0) = 0.50 \cdot 0.6 = 0.30$.

**Step:** Check: $f(2, 1) = 0.50 \cdot 0.4 = 0.20$, and $0.30 + 0.20 = 0.50 = f_X(2)$.

---

:: id=independence-discrete-17 kp=independence-discrete d=3 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$f_X(x) = \frac{x}{6}, \ x = 1, 2, 3 \qquad\qquad f_Y(y) = \frac{4 - y}{6}, \ y = 1, 2, 3.$$

Find $f(3, 1)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The margins are given by formulas instead of tables, but the rule is the same: for independent variables $f(x, y) = f_X(x)\,f_Y(y)$. We evaluate each formula at the needed value.

**Step:** At $x = 3$: $f_X(3) = \tfrac36 = \tfrac12$. At $y = 1$: $f_Y(1) = \tfrac{4 - 1}{6} = \tfrac36 = \tfrac12$.

**Step:** Multiply: $f(3, 1) = \tfrac12 \cdot \tfrac12 = \tfrac14$.

**Step:** Check that the formulas are valid margins: $\tfrac{1 + 2 + 3}{6} = 1$ for $X$, and $\tfrac{3 + 2 + 1}{6} = 1$ for $Y$. Both add to $1$, so the product is a legitimate joint probability.

---

:: id=independence-discrete-18 kp=independence-discrete d=3 section=independence-discrete-sec3
? $X$ and $Y$ are independent, with marginal pmfs

$$f_X(x) = \frac{x}{10}, \ x = 1, 2, 3, 4 \qquad\qquad f_Y(y) = \frac{y}{3}, \ y = 1, 2.$$

Find $f(4, 2)$.

**Answer:** \frac{4}{15}

**Solution:**
**Step:** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$. Each margin is a formula, so we substitute the needed value into each.

**Step:** At $x = 4$: $f_X(4) = \tfrac{4}{10} = \tfrac25$. At $y = 2$: $f_Y(2) = \tfrac23$.

**Step:** Multiply: $f(4, 2) = \tfrac25 \cdot \tfrac23 = \tfrac{4}{15}$.

**Step:** Check the margins first. $\tfrac{1 + 2 + 3 + 4}{10} = 1$ and $\tfrac{1 + 2}{3} = 1$, so both are valid pmfs. As a decimal, $\tfrac{4}{15} \approx 0.267$, a sensible probability for one cell of an eight-cell table.

---

:: id=independence-discrete-19 kp=independence-discrete d=3 section=independence-discrete-sec3
? $X$ and $Y$ are independent. The marginal pmf of $X$ has a missing value:

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f_X(x) & ? & 0.35 & 0.40 \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 3 \\ \hline f_Y(y) & 0.7 & 0.3 \end{array}$$

Find $f(0, 1)$.

**Answer:** 0.175

**Solution:**
**Step:** A marginal pmf must add to $1$. So the missing value is $f_X(0) = 1 - 0.35 - 0.40 = 0.25$.

**Step:** Independence gives $f(x, y) = f_X(x)\,f_Y(y)$, so for the cell $(0, 1)$ we need $f_X(0) = 0.25$ and $f_Y(1) = 0.7$.

**Step:** $f(0, 1) = 0.25 \cdot 0.7 = 0.175$.

**Step:** Check: $f(0, 3) = 0.25 \cdot 0.3 = 0.075$, and $0.175 + 0.075 = 0.25 = f_X(0)$. We could not have written this cell until the missing margin was found.

---

:: id=independence-discrete-20 kp=independence-discrete d=4 section=independence-discrete-sec3
? $X$ and $Y$ are independent. Each marginal pmf has a missing value:

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.30 & ? & 0.45 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & ? & 0.55 \end{array}$$

Find $f(2, 0)$.

**Answer:** 0.1125

**Solution:**
**Step:** Each marginal pmf adds to $1$, which lets us fill the blanks. For $X$: $f_X(2) = 1 - 0.30 - 0.45 = 0.25$.

**Step:** For $Y$: $f_Y(0) = 1 - 0.55 = 0.45$.

**Step:** Because $X$ and $Y$ are independent, $f(x, y) = f_X(x)\,f_Y(y)$, so $f(2, 0) = f_X(2)\,f_Y(0)$. Here $x = 2$ and $y = 0$, which are exactly the two blanks we just filled.

**Step:** $f(2, 0) = 0.25 \cdot 0.45 = 0.1125$.

**Step:** Check: $f(2, 1) = 0.25 \cdot 0.55 = 0.1375$, and $0.1125 + 0.1375 = 0.25 = f_X(2)$.

---

:: id=independence-discrete-21 kp=independence-discrete d=4 section=independence-discrete-sec3
? $X$ and $Y$ are independent. Each marginal pmf has a missing value:

$$\begin{array}{c|ccc} x & 0 & 1 & 2 \\ \hline f_X(x) & \tfrac16 & \tfrac12 & ? \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 2 \\ \hline f_Y(y) & \tfrac25 & ? \end{array}$$

Find $f(2, 2)$.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** A marginal pmf adds to $1$. For $X$: $f_X(2) = 1 - \tfrac16 - \tfrac12 = 1 - \tfrac23 = \tfrac13$.

**Step:** For $Y$: $f_Y(2) = 1 - \tfrac25 = \tfrac35$.

**Step:** Independence gives $f(x, y) = f_X(x)\,f_Y(y)$, so $f(2, 2) = f_X(2)\,f_Y(2)$.

**Step:** $f(2, 2) = \tfrac13 \cdot \tfrac35 = \tfrac{3}{15} = \tfrac15$.

**Step:** Check: $f(2, 1) = \tfrac13 \cdot \tfrac25 = \tfrac{2}{15}$, and $\tfrac{2}{15} + \tfrac{3}{15} = \tfrac13 = f_X(2)$.

---

:: id=independence-discrete-22 kp=independence-discrete d=5 section=independence-discrete-sec3
? $X$ and $Y$ are independent, each taking the values $1, 2, 3$, with marginal pmfs

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.2 & 0.3 & 0.5 \end{array} \qquad\qquad \begin{array}{c|ccc} y & 1 & 2 & 3 \\ \hline f_Y(y) & 0.5 & 0.3 & 0.2 \end{array}$$

Find $P(X = Y)$.

**Answer:** 0.29

**Solution:**
**Step:** The event $X = Y$ happens in exactly three disjoint ways: $(1, 1)$, $(2, 2)$ and $(3, 3)$. Disjoint events add, so $P(X = Y) = f(1, 1) + f(2, 2) + f(3, 3)$.

**Step:** Each cell is a joint probability, and the variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$. We need only the three diagonal cells, not the whole table.

**Step:** The cell $(1, 1)$: $f_X(1)\,f_Y(1) = 0.2 \cdot 0.5 = 0.10$. The cell $(2, 2)$: $f_X(2)\,f_Y(2) = 0.3 \cdot 0.3 = 0.09$. The cell $(3, 3)$: $f_X(3)\,f_Y(3) = 0.5 \cdot 0.2 = 0.10$.

**Step:** Add: $P(X = Y) = 0.10 + 0.09 + 0.10 = 0.29$.

**Step:** Sanity check: the six off-diagonal cells carry the rest, $1 - 0.29 = 0.71$. The two cells of row $x = 3$ that are off the diagonal alone add to $0.5 \cdot (0.5 + 0.3) = 0.40$, so a diagonal total of $0.29$ is believable.

---

:: id=independence-discrete-23 kp=independence-discrete d=2 section=independence-discrete-sec3
? A chip carries two sensors that fail independently. Let $X = 1$ if sensor A is faulty and $X = 0$ otherwise, and $Y = 1$ if sensor B is faulty and $Y = 0$ otherwise. The marginal pmfs are

$$\begin{array}{c|cc} x & 0 & 1 \\ \hline f_X(x) & 0.9 & 0.1 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.8 & 0.2 \end{array}$$

Find the probability that both sensors are faulty.

**Answer:** 0.02

**Solution:**
**Step:** Both sensors faulty is the event $X = 1$ and $Y = 1$, with probability $f(1, 1)$. The sensors fail independently, so $f(x, y) = f_X(x)\,f_Y(y)$.

**Step:** $f_X(1) = 0.1$ and $f_Y(1) = 0.2$.

**Step:** $f(1, 1) = 0.1 \cdot 0.2 = 0.02$.

**Step:** Check: the four cells are $0.72$, $0.18$, $0.08$ and $0.02$, which add to $1$.

---

:: id=independence-discrete-24 kp=independence-discrete d=2 section=independence-discrete-sec3
? The marginal pmfs of $X$ and $Y$ are below. We are not told whether $X$ and $Y$ are independent. Find $f(1, 1)$.

$$\begin{array}{c|cc} x & 0 & 1 \\ \hline f_X(x) & 0.3 & 0.7 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.6 & 0.4 \end{array}$$

1. $0.28$
2. $0.42$
3. Impossible to determine from the given information
4. $0.12$
5. $0.18$

**Correct:** 3

**Solution:**
**Step:** The product rule $f(x, y) = f_X(x)\,f_Y(y)$ holds only when $X$ and $Y$ are independent. Here independence is not given, so the product $0.7 \cdot 0.4 = 0.28$ is only the answer under an assumption we may not make.

**Step:** Many different joint tables have these margins. For example, $f(1, 1)$ could be $0.28$ (independent), or $0.4$ (when $Y = 1$ happens only with $X = 1$), and the margins stay the same.

**Step:** So the margins alone do not determine $f(1, 1)$: it is impossible to determine (option 3). The other options are products or complements of the margins that would come from a wrong assumption.

---

:: id=independence-discrete-25 kp=independence-discrete d=3 section=independence-discrete-sec3
? A data centre logs $X \in \{1, 2, 3\}$, the rack that failed, and $Y \in \{0, 1\}$, whether a failover happened. The marginal pmfs are below, and the logs say nothing about whether the two are related. Find $f(2, 0)$.

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.2 & 0.3 & 0.5 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.5 & 0.5 \end{array}$$

1. $0.15$
2. $0.30$
3. $0.25$
4. $0.50$
5. Impossible to determine from the given information

**Correct:** 5

**Solution:**
**Step:** The joint probability equals the product of the margins only for independent variables. The problem tells us nothing about a relationship, so we cannot use $f(x, y) = f_X(x)\,f_Y(y)$.

**Step:** Under independence the answer would be $0.3 \cdot 0.5 = 0.15$. But a rack failure could well make a failover more likely, in which case $f(2, 0)$ would be a different number with the same margins.

**Step:** Two joint tables can agree in both margins yet disagree in a cell, so the margins do not pin the cell down. The value is impossible to determine (option 5).

**Step:** The tempting option $0.15$ is correct only after adding the assumption of independence, and a missing assumption is exactly what the question tests.
