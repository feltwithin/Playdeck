---
topic: independence-discrete
title: Independence of two discrete random variables
order: 334
kps:
  - key: independence-discrete
    title: "Independence of discrete random variables: test f(x, y) = f_X(x) f_Y(y) in every cell, and build the joint pmf from the margins when X and Y are independent"
    prerequisites: [marginal-discrete/marginal-discrete, independence/test-independence]
---

# Lesson: full
:: id=independence-discrete-lesson minutes=17 title="Independence of two discrete random variables"

## When does knowing $X$ tell us nothing about $Y$?
:: role=tutorial kp=independence-discrete

For two events, independence means $P(A \cap B) = P(A)\,P(B)$. Two random variables $X$ and $Y$ are **independent** when this holds for every pair of values they can take. In terms of the joint pmf $f(x, y)$ and the marginals $f_X(x)$ and $f_Y(y)$:

$$f(x, y) = f_X(x)\, f_Y(y) \quad \text{for every } x \text{ and every } y.$$

Here $f(x, y) = P(X = x, Y = y)$ is one cell of the table, $f_X(x)$ is its row total and $f_Y(y)$ is its column total. So to test independence we go through the table cell by cell and compare the cell with **(its row total) × (its column total)**.

Two points matter.

- The equation must hold in **every** cell. One cell that fails is enough to make $X$ and $Y$ **dependent**, and one cell that passes proves nothing.
- If the margins are not given, we find them first by adding rows and columns, as in the last topic.

---

## Example: verdict when the margins are given
:: role=example kp=independence-discrete id=independence-discrete-sec1

The joint pmf of $X$ and $Y$ is below, together with the marginal pmfs.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.12 & 0.18 & 0.3 \\ x=1 & 0.28 & 0.42 & 0.7 \\ \hline f_Y(y) & 0.4 & 0.6 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

**Step 1: recall the test.** $X$ and $Y$ are independent exactly when $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. Statement II says this holds for all cells, and statement III says $X$ and $Y$ are independent, which is the same claim.

**Step 2: statement I, one cell.** The cell is $f(0, 0) = 0.12$. Its row total is $f_X(0) = 0.3$ and its column total is $f_Y(0) = 0.4$, so the product is $0.3 \cdot 0.4 = 0.12$. They match, so I is true.

**Step 3: statement II, all cells.** The remaining cells are

$$f(0,1) = 0.18 = 0.3 \cdot 0.6, \qquad f(1,0) = 0.28 = 0.7 \cdot 0.4, \qquad f(1,1) = 0.42 = 0.7 \cdot 0.6.$$

All four cells match, so II is true.

**Step 4: statement III.** II says the product rule holds everywhere, and that is the definition of independence, so III is true.

**Step 5: answer.** I, II and III are all true. Notice that the order mattered: we only trust III after every cell passed.

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-1a
? The joint pmf of $X$ and $Y$ is below, together with the marginal pmfs.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.15 & 0.35 & 0.5 \\ x=1 & 0.15 & 0.35 & 0.5 \\ \hline f_Y(y) & 0.3 & 0.7 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 1) = P(X = 0)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. I only
2. II only
3. I and II only
4. I, II and III
5. None of the statements

**Correct:** 4

**Solution:**
**Step:** The test compares each cell with its row total times its column total. Cell $(0, 1)$: $0.5 \cdot 0.7 = 0.35 = f(0, 1)$, so I is true. The other cells: $0.5 \cdot 0.3 = 0.15$ twice and $0.5 \cdot 0.7 = 0.35$ again, all matching, so II is true, and then III is true. The answer is option 4.

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-1b
? The joint pmf of $X$ and $Y$ is below, together with the marginal pmfs.

$$\begin{array}{c|cc|c} f(x,y) & y=0 & y=1 & f_X(x) \\ \hline x=0 & 0.45 & 0.05 & 0.5 \\ x=1 & 0.25 & 0.25 & 0.5 \\ \hline f_Y(y) & 0.7 & 0.3 & 1 \end{array}$$

Which statements are true?

I. $P(X = 0, Y = 0) = P(X = 0)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. I only
3. II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Cell $(0, 0)$ is $0.45$, but $f_X(0)\,f_Y(0) = 0.5 \cdot 0.7 = 0.35$. They differ, so I is false. One failing cell already makes II false, and then III is false too, so none of the statements is true (option 1).

---

## Example: verdict from the joint table alone
:: role=example kp=independence-discrete id=independence-discrete-sec2

Now no margins are given. The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ is

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.2 & 0.3 \\ x=2 & 0.4 & 0.1 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 2) = P(X = 1)\,P(Y = 2)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

**Step 1: get the margins.** The test needs $f_X$ and $f_Y$, so we add rows and then columns:

$$f_X(1) = 0.2 + 0.3 = 0.5, \quad f_X(2) = 0.4 + 0.1 = 0.5, \quad f_Y(1) = 0.2 + 0.4 = 0.6, \quad f_Y(2) = 0.3 + 0.1 = 0.4.$$

**Step 2: statement I.** The cell is $f(1, 2) = 0.3$, while $f_X(1)\,f_Y(2) = 0.5 \cdot 0.4 = 0.2$. These differ, so I is false.

**Step 3: statements II and III.** A single cell that fails is enough to break the rule "in every cell", so II is false. Independence needs II, so III is false as well.

**Step 4: answer.** None of the statements is true. The margins gave no warning: each looked harmless alone, and the failure only showed up when we compared a cell with its row and column totals.

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-2a
? The joint pmf of $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ is

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.30 & 0.15 & 0.15 \\ x=1 & 0.20 & 0.10 & 0.10 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 1) = P(X = 1)\,P(Y = 1)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. I only
3. II only
4. I and II only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** The row totals are $f_X(0) = 0.6$ and $f_X(1) = 0.4$, and the column totals are $f_Y = 0.5, 0.25, 0.25$. Every cell equals its product: row $0$ gives $0.6 \cdot 0.5 = 0.30$ and $0.6 \cdot 0.25 = 0.15$ twice, row $1$ gives $0.4 \cdot 0.5 = 0.20$ and $0.4 \cdot 0.25 = 0.10$ twice. So I, II and III are all true (option 5).

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-2b
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{0, 1, 2\}$ is

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.10 & 0.20 & 0.20 \\ x=2 & 0.10 & 0.30 & 0.10 \end{array}$$

Which statements are true?

I. $P(X = 1, Y = 0) = P(X = 1)\,P(Y = 0)$.

II. $P(X = x, Y = y) = P(X = x)\,P(Y = y)$ for every $x$ and $y$.

III. $X$ and $Y$ are independent.

1. None of the statements
2. II only
3. I and II only
4. I and III only
5. I only

**Correct:** 5

**Solution:**
**Step:** The row totals are $0.5$ and $0.5$, and the column totals are $f_Y(0) = 0.2$, $f_Y(1) = 0.5$, $f_Y(2) = 0.3$. Statement I: $0.5 \cdot 0.2 = 0.10 = f(1, 0)$, so I is true. Statement II: cell $(1, 1)$ is $0.20$ but $0.5 \cdot 0.5 = 0.25$, so II fails, and so does III. Only I is true: one matching cell does not prove independence.

---

## Building the joint pmf from the margins
:: role=tutorial kp=independence-discrete

Independence also works in reverse. If we **know** that $X$ and $Y$ are independent, then the joint pmf is the product of the margins:

$$f(x, y) = f_X(x)\, f_Y(y).$$

So from two short lists of marginal probabilities we can write down any cell, or the whole table.

The words "independent" must be given (or justified). Two variables with the same margins can have very different joint tables, so without independence the margins alone do not determine any cell.

---

## Example: a joint probability from the margins
:: role=example kp=independence-discrete id=independence-discrete-sec3

$X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.2 & 0.5 & 0.3 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.6 & 0.4 \end{array}$$

Find $f(2, 1)$.

**Step 1: choose the rule.** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$ in every cell. The cell $(2, 1)$ is the case $x = 2$, $y = 1$.

**Step 2: read the margins.** $f_X(2) = 0.5$ and $f_Y(1) = 0.4$.

**Step 3: multiply.**

$$f(2, 1) = f_X(2)\, f_Y(1) = 0.5 \cdot 0.4 = 0.2.$$

**Step 4: check.** Doing the same for the other cells of row $x = 2$ gives $0.5 \cdot 0.6 = 0.3$, and $0.3 + 0.2 = 0.5 = f_X(2)$. The row adds back to its margin, as it must.

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-3a
? $X$ and $Y$ are independent, with marginal pmfs

$$\begin{array}{c|cc} x & 0 & 1 \\ \hline f_X(x) & 0.7 & 0.3 \end{array} \qquad\qquad \begin{array}{c|cc} y & 1 & 2 \\ \hline f_Y(y) & 0.1 & 0.9 \end{array}$$

Find $f(1, 2)$.

**Answer:** 0.27

**Solution:**
**Step:** The variables are independent, so $f(x, y) = f_X(x)\,f_Y(y)$. For $x = 1$ and $y = 2$ we need $f_X(1) = 0.3$ and $f_Y(2) = 0.9$.

**Step:** $f(1, 2) = 0.3 \cdot 0.9 = 0.27$. Check: the other cell of that row is $0.3 \cdot 0.1 = 0.03$, and $0.27 + 0.03 = 0.3 = f_X(1)$.

---

:: role=check kp=independence-discrete id=independence-discrete-lesson-check-3b
? The marginal pmfs of $X$ and $Y$ are below. We are not told whether $X$ and $Y$ are independent. Find $f(1, 0)$.

$$\begin{array}{c|cc} x & 1 & 2 \\ \hline f_X(x) & 0.4 & 0.6 \end{array} \qquad\qquad \begin{array}{c|cc} y & 0 & 1 \\ \hline f_Y(y) & 0.5 & 0.5 \end{array}$$

1. $0.2$
2. $0.4$
3. $0.1$
4. Impossible to determine from the given information
5. $0.5$

**Correct:** 4

**Solution:**
**Step:** The product $0.4 \cdot 0.5 = 0.2$ is the answer only if $X$ and $Y$ are independent, and we were not told that. Different joint tables can share these margins: $f(1, 0)$ could be $0.2$, $0.3$ or other values.

**Step:** Without independence the margins do not fix any cell, so the value is impossible to determine (option 4). The tempting $0.2$ is the answer to a different question.

---

# Lesson: recap
:: id=independence-discrete-recap minutes=3 title="Recap: independence of two discrete random variables"

## Testing independence and using it
:: role=tutorial kp=independence-discrete

$X$ and $Y$ are independent exactly when every cell of the joint table equals the product of its margins:

$$f(x, y) = f_X(x)\, f_Y(y) \quad \text{for every } x, y.$$

To test it, get the margins (row and column totals) and compare cell by cell. One failing cell means dependent. One passing cell proves nothing, and a cell with probability $0$ under positive margins always fails.

If $X$ and $Y$ are known to be independent, the same equation builds any cell: $f(x, y) = f_X(x)\,f_Y(y)$. Without independence the margins do not determine the joint pmf.

For example, with $f_X(0) = 0.4$ and $f_Y(1) = 0.5$ and independence, $f(0, 1) = 0.2$.
