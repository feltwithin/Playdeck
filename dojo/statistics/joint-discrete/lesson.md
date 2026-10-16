---
topic: joint-discrete
title: Joint distributions of two discrete random variables
order: 330
kps:
  - key: joint-discrete
    title: "Joint pmf of two discrete random variables: read a joint table, find an unknown constant, and add cells to get a probability over a region"
    prerequisites: [discrete-random-variables/pmf]
---

# Lesson: full
:: id=joint-discrete-lesson minutes=18 title="Joint distributions of two discrete random variables"

## Two random variables at once
:: role=tutorial kp=joint-discrete

So far one random variable described one measurement. Often we record two things about the same experiment and want to know how they behave together: the number of retries $X$ and the signal strength $Y$ of one message, or the shift $X$ and the number of defects $Y$ on one board.

Take a simple case. A fair coin decides which of two servers handles a job, so $X \in \{0, 1\}$. A fair three-way spinner decides the channel, so $Y \in \{1, 2, 3\}$. The **joint support** is the set of all pairs $(x, y)$ that can happen together:

$$S = \{(0,1), (0,2), (0,3), (1,1), (1,2), (1,3)\}.$$

The **joint probability mass function** gives the probability of each pair,

$$f(x, y) = P(X = x,\ Y = y).$$

The comma means "and": both things happen at once. Because the coin and the spinner do not affect each other, each pair has probability $\tfrac12 \cdot \tfrac13 = \tfrac16$. We write $f$ as a table with one row per value of $X$ and one column per value of $Y$:

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & \tfrac16 & \tfrac16 & \tfrac16 \\ x=1 & \tfrac16 & \tfrac16 & \tfrac16 \end{array}$$

The table has one cell for every pair in the support, so the number of cells is (number of values of $X$) times (number of values of $Y$).

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-0
? $X$ takes the values $0, 1, 2$ and $Y$ takes the values $1, 2, 3, 4$. How many pairs are in the joint support?

**Answer:** 12

**Solution:**
**Step:** The joint support contains every pair $(x, y)$ with $x$ a possible value of $X$ and $y$ a possible value of $Y$, so its size is the number of values of $X$ times the number of values of $Y$.

**Step:** There are $3$ values of $X$ and $4$ values of $Y$, so there are $3 \times 4 = 12$ pairs. As a table, that is $3$ rows and $4$ columns of cells.

---

## What makes a table a joint pmf
:: role=tutorial kp=joint-discrete

A function $f(x, y)$ on a joint support $S$ is a valid joint pmf when it meets the same rules as a one-variable pmf, now applied to pairs:

- $0 \le f(x, y) \le 1$ for every pair $(x, y)$ in $S$. A probability is never negative and never above $1$.
- $\displaystyle\sum_{(x,y) \in S} f(x, y) = 1$. Adding every cell of the table gives $1$, because exactly one pair happens.

Probabilities over a region come from adding cells. For any set $A$ of pairs,

$$P\big((X, Y) \in A\big) = \sum_{(x,y) \in A} f(x, y).$$

Two habits help. First, write the cells you need as a list of pairs before adding, so none is missed. Second, when a table has an unknown constant, the second rule is the equation that finds it.

---

## Example: finding an unknown constant
:: role=example kp=joint-discrete id=joint-discrete-sec1

The number of retries $X \in \{1, 2\}$ and the signal quality $Y \in \{0, 1, 2\}$ of a message have the joint pmf below, where $a$ is a constant.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & a & 2a & a \\ x=2 & 3a & 2a & a \end{array}$$

Find $a$.

**Step 1: choose the rule.** The table is a joint pmf, so all its cells add to $1$:

$$\sum_{(x,y) \in S} f(x, y) = 1.$$

**Step 2: add every cell.** Row $x = 1$ gives $a + 2a + a = 4a$. Row $x = 2$ gives $3a + 2a + a = 6a$. So

$$4a + 6a = 10a = 1.$$

**Step 3: solve.** Dividing by $10$ gives $a = \tfrac{1}{10}$.

**Step 4: check.** The cells are then $0.1, 0.2, 0.1, 0.3, 0.2, 0.1$. Each is between $0$ and $1$ and they add to $1$, so both rules hold. If a cell had come out negative, the table could not be a pmf for that value of $a$.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-1a
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ is given below. Find $a$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & a & 3a \\ x=2 & 2a & 2a \end{array}$$

**Answer:** \frac{1}{8}

**Solution:**
**Step:** The cells of a joint pmf add to $1$, so $a + 3a + 2a + 2a = 1$.

**Step:** The left side is $8a$, so $8a = 1$ and $a = \tfrac18$. Each cell is then between $0$ and $1$ (the largest is $\tfrac38$), so the table is valid.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-1b
? Consider the function $f(x, y)$ in the table.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.3 & 0.2 \\ x=2 & 0.1 & 0.2 \end{array}$$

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
**Step:** A valid joint pmf needs two things: every cell between $0$ and $1$, and the cells adding to $1$. Condition III is true only when I and II both are.

**Step:** Every cell ($0.3, 0.2, 0.1, 0.2$) is between $0$ and $1$, so I is true.

**Step:** The cells add to $0.3 + 0.2 + 0.1 + 0.2 = 0.8$, not $1$, so II is false. Then III is false too. Only I is true.

---

## Example: probability of a list of pairs
:: role=example kp=joint-discrete id=joint-discrete-sec2

The number of tickets $X \in \{1, 2, 3\}$ opened in an hour and the number of escalations $Y \in \{1, 2\}$ have this joint pmf.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.10 & 0.20 \\ x=2 & 0.15 & 0.05 \\ x=3 & 0.30 & 0.20 \end{array}$$

Find $P\big((X, Y) \in \{(1, 2), (3, 1)\}\big)$.

**Step 1: recall the rule.** The probability of a set $A$ of pairs is the sum of the cells in $A$:

$$P\big((X, Y) \in A\big) = \sum_{(x,y) \in A} f(x, y).$$

**Step 2: find each cell.** The first number of a pair picks the row and the second picks the column. The pair $(1, 2)$ is row $x = 1$, column $y = 2$, so $f(1, 2) = 0.20$. The pair $(3, 1)$ is row $x = 3$, column $y = 1$, so $f(3, 1) = 0.30$.

**Step 3: add.**

$$P = f(1, 2) + f(3, 1) = 0.20 + 0.30 = 0.50.$$

**Step 4: sanity check.** The two cells are $2$ of the $6$ and together hold half the probability, which is plausible because $f(3,1)$ is the largest cell in the table.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-2a
? $X \in \{0, 1\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Compute $P(X = 1, Y = 1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & \tfrac16 & \tfrac13 \\ x=1 & \tfrac14 & \tfrac14 \end{array}$$

**Answer:** \frac{1}{4}

**Solution:**
**Step:** $P(X = x, Y = y)$ is the single cell $f(x, y)$. The comma means both events happen at once, so we read one cell.

**Step:** Row $x = 1$, column $y = 1$ holds $\tfrac14$, so $P(X = 1, Y = 1) = \tfrac14$.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-2b
? $X \in \{2, 4\}$ and $Y \in \{1, 3, 5\}$ have the joint pmf below. Compute $P\big((X, Y) \in \{(2, 3), (4, 1), (4, 5)\}\big)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=3 & y=5 \\ \hline x=2 & 0.10 & 0.20 & 0.05 \\ x=4 & 0.25 & 0.15 & 0.25 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** The probability of a set of pairs is the sum of its cells: $\sum_{(x,y)\in A} f(x,y)$. Look up each pair by row ($x$) and column ($y$).

**Step:** $f(2, 3) = 0.20$, $f(4, 1) = 0.25$ and $f(4, 5) = 0.25$.

**Step:** Adding, $0.20 + 0.25 + 0.25 = 0.70$.

---

## Example: regions described by inequalities
:: role=example kp=joint-discrete id=joint-discrete-sec3

$X \in \{1, 2, 3\}$ and $Y \in \{1, 2, 3\}$ have this joint pmf.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=1 & 0.05 & 0.10 & 0.15 \\ x=2 & 0.10 & 0.20 & 0.10 \\ x=3 & 0.05 & 0.10 & 0.15 \end{array}$$

Compute $P(X + Y \ge 5)$.

**Step 1: turn the inequality into a list of pairs.** The event $X + Y \ge 5$ is the set of pairs whose coordinates add to at least $5$. Go through the table row by row. In row $x = 1$ the largest sum is $1 + 3 = 4$, so no cell counts. In row $x = 2$ only $y = 3$ works ($2 + 3 = 5$). In row $x = 3$ both $y = 2$ ($3 + 2 = 5$) and $y = 3$ ($3 + 3 = 6$) work. So

$$A = \{(2, 3), (3, 2), (3, 3)\}.$$

**Step 2: add the cells.** The rule is $P\big((X,Y) \in A\big) = \sum_{(x,y) \in A} f(x,y)$, so

$$P(X + Y \ge 5) = f(2,3) + f(3,2) + f(3,3) = 0.10 + 0.10 + 0.15 = 0.35.$$

**Step 3: a warning about "and" and "or".** "$X = 2$ and $Y \le 2$" keeps only cells that satisfy both conditions. "$X = 2$ or $Y \le 2$" keeps every cell that satisfies at least one, and a cell that satisfies both is added once. Listing the pairs first makes this easy to get right.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-3a
? Using the table from the example above, compute $P(X = 2 \text{ and } Y \le 2)$.

**Answer:** 0.3

**Solution:**
**Step:** "And" keeps only the pairs that meet both conditions. $X = 2$ is the row $x = 2$, and $Y \le 2$ keeps the columns $y = 1$ and $y = 2$. So $A = \{(2, 1), (2, 2)\}$.

**Step:** $P = f(2, 1) + f(2, 2) = 0.10 + 0.20 = 0.30$.

---

:: role=check kp=joint-discrete id=joint-discrete-lesson-check-3b
? Using the same table, compute $P(X = 1 \text{ or } Y = 3)$.

**Answer:** 0.55

**Solution:**
**Step:** "Or" keeps every pair that meets at least one condition. Row $x = 1$ gives $(1,1), (1,2), (1,3)$. Column $y = 3$ gives $(1,3), (2,3), (3,3)$. The pair $(1, 3)$ appears in both lists, so it is added once.

**Step:** The distinct pairs are $(1,1), (1,2), (1,3), (2,3), (3,3)$, so

$$P = 0.05 + 0.10 + 0.15 + 0.10 + 0.15 = 0.55.$$

**Step:** Check with the complement. The other pairs are $(2,1), (2,2), (3,1), (3,2)$ with total $0.10 + 0.20 + 0.05 + 0.10 = 0.45$, and $1 - 0.45 = 0.55$.

---

# Lesson: recap
:: id=joint-discrete-recap minutes=4 title="Recap: joint distributions of two discrete random variables"

## Joint pmf of two discrete random variables
:: role=tutorial kp=joint-discrete

The joint pmf is $f(x, y) = P(X = x, Y = y)$, shown as a table with one cell per pair. It is valid when every cell is between $0$ and $1$ and all the cells add to $1$. An unknown constant is found from "all cells add to $1$". The probability of a region is the sum of its cells:

$$P\big((X,Y) \in A\big) = \sum_{(x,y) \in A} f(x,y).$$

For an inequality or an "and" or "or" condition, first write the pairs that satisfy it, then add their cells once each.

For example, with $f(0,0) = 0.2$, $f(0,1) = 0.3$, $f(1,0) = 0.1$ and $f(1,1) = 0.4$, the event $X + Y \ge 1$ is the three pairs other than $(0, 0)$, so its probability is $0.3 + 0.1 + 0.4 = 0.8$.
