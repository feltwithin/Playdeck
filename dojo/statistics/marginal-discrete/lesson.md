---
topic: marginal-discrete
title: Marginal distributions of two discrete random variables
order: 332
kps:
  - key: marginal-discrete
    title: "Marginal pmf from a joint table: add a row to get f_X, add a column to get f_Y, and add the right margins for events like X ≥ 2"
    prerequisites: [joint-discrete/joint-discrete, law-of-total-probability/total-probability-cases]
---

# Lesson: full
:: id=marginal-discrete-lesson minutes=16 title="Marginal distributions of two discrete random variables"

## Looking at one variable on its own
:: role=tutorial kp=marginal-discrete

A joint pmf describes two variables together. Often we only care about one of them: the number of retries $X$ regardless of the signal quality $Y$. The pmf of $X$ alone, found from the joint table, is called the **marginal pmf** of $X$, written $f_X(x)$.

Here is the idea on a small table, where $X$ is the number of retries and $Y$ the number of signal bars.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.30 \\ x=1 & 0.25 & 0.35 \end{array}$$

The event $X = 0$ happens in exactly two ways: $Y = 1$ or $Y = 2$. These ways cannot overlap and together they cover everything, so by the law of total probability we add them:

$$P(X = 0) = f(0, 1) + f(0, 2) = 0.10 + 0.30 = 0.40.$$

That is the sum of row $x = 0$. In general, to remove one variable we add over all its values:

$$f_X(x) = \sum_{y} f(x, y), \qquad f_Y(y) = \sum_{x} f(x, y).$$

So $f_X$ is the **row totals** and $f_Y$ is the **column totals**. Writing them in the margins of the table, which is where the name comes from, gives

$$\begin{array}{c|cc|c} f(x,y) & y=1 & y=2 & f_X(x) \\ \hline x=0 & 0.10 & 0.30 & 0.40 \\ x=1 & 0.25 & 0.35 & 0.60 \\ \hline f_Y(y) & 0.35 & 0.65 & 1 \end{array}$$

Each margin adds to $1$, so a margin is itself a valid pmf.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-0
? $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $f_X(2)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.2 & 0.1 \\ x=2 & 0.3 & 0.4 \end{array}$$

**Answer:** 0.7

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$: add the row for that value of $x$, over every value of $y$.

**Step:** Row $x = 2$ holds $0.3$ and $0.4$, so $f_X(2) = 0.3 + 0.4 = 0.7$.

**Step:** Check: row $x = 1$ gives $f_X(1) = 0.3$, and $0.3 + 0.7 = 1$.

---

## Example: one marginal probability
:: role=example kp=marginal-discrete id=marginal-discrete-sec1

A help-desk ticket has $X \in \{0, 1\}$ escalations and $Y \in \{0, 1, 2\}$ follow-up calls, with joint pmf

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.15 & 0.20 \\ x=1 & 0.25 & 0.20 & 0.10 \end{array}$$

Find $P(Y = 1)$.

**Step 1: choose the margin.** The event is about $Y$ only, so we want $f_Y(1) = P(Y = 1)$. The formula is

$$f_Y(y) = \sum_x f(x, y),$$

which adds down a column, over all values of $x$.

**Step 2: find the column.** The value $Y = 1$ is the middle column, with entries $0.15$ (for $x = 0$) and $0.20$ (for $x = 1$).

**Step 3: add.**

$$P(Y = 1) = f(0, 1) + f(1, 1) = 0.15 + 0.20 = 0.35.$$

**Step 4: check.** The other columns add to $0.10 + 0.25 = 0.35$ and $0.20 + 0.10 = 0.30$. Then $0.35 + 0.35 + 0.30 = 1$, as the margin must.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-1a
? $X \in \{0, 1\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find $P(X = 0)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & \tfrac15 & \tfrac{3}{10} \\ x=1 & \tfrac{1}{10} & \tfrac25 \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** $P(X = 0)$ is the marginal $f_X(0) = \sum_y f(0, y)$, the total of row $x = 0$.

**Step:** The row holds $\tfrac15 = \tfrac{2}{10}$ and $\tfrac{3}{10}$, so $f_X(0) = \tfrac{2}{10} + \tfrac{3}{10} = \tfrac{5}{10} = \tfrac12$.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-1b
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $f_Y(1)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.05 & 0.20 & 0.15 \\ x=1 & 0.25 & 0.10 & 0.25 \end{array}$$

**Answer:** 0.3

**Solution:**
**Step:** The marginal of $Y$ is $f_Y(y) = \sum_x f(x, y)$, so $f_Y(1)$ is the total of column $y = 1$, over both values of $x$.

**Step:** The column holds $0.05$ and $0.25$, so $f_Y(1) = 0.05 + 0.25 = 0.30$.

---

## Example: the whole marginal distribution
:: role=example kp=marginal-discrete id=marginal-discrete-sec2

A battery plant records $X \in \{1, 2, 3\}$, the line that made a cell, and $Y \in \{0, 1\}$, whether it failed the test ($1$ means failed). The joint pmf is

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.12 & 0.18 \\ x=2 & 0.20 & 0.30 \\ x=3 & 0.08 & 0.12 \end{array}$$

Find the marginal pmf of $X$.

**Step 1: recall the rule.** The marginal pmf of $X$ lists $f_X(x) = \sum_y f(x, y)$ for every value of $x$. That is one row total per value of $x$.

**Step 2: add each row.**

$$f_X(1) = 0.12 + 0.18 = 0.30, \quad f_X(2) = 0.20 + 0.30 = 0.50, \quad f_X(3) = 0.08 + 0.12 = 0.20.$$

**Step 3: write the table.**

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_X(x) & 0.30 & 0.50 & 0.20 \end{array}$$

**Step 4: check.** A marginal pmf is a pmf, so it must add to $1$: $0.30 + 0.50 + 0.20 = 1$. For $Y$ we would add columns instead, giving $f_Y(0) = 0.40$ and $f_Y(1) = 0.60$.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-2a
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find the marginal pmf of $Y$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.10 & 0.20 & 0.10 \\ x=1 & 0.30 & 0.15 & 0.15 \end{array}$$

**Input:** $f_Y(1)$:
**Answer:** 0.4
**Input:** $f_Y(2)$:
**Answer:** 0.35
**Input:** $f_Y(3)$:
**Answer:** 0.25

**Solution:**
**Step:** The marginal pmf of $Y$ is $f_Y(y) = \sum_x f(x, y)$: one column total for each value of $y$.

**Step:** Column $y = 1$: $0.10 + 0.30 = 0.40$. Column $y = 2$: $0.20 + 0.15 = 0.35$. Column $y = 3$: $0.10 + 0.15 = 0.25$.

**Step:** Check: $0.40 + 0.35 + 0.25 = 1$.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-2b
? $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ have the joint pmf below. Find the marginal pmf of $X$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.15 & 0.05 \\ x=1 & 0.20 & 0.20 \\ x=2 & 0.10 & 0.30 \end{array}$$

**Input:** $f_X(0)$:
**Answer:** 0.2
**Input:** $f_X(1)$:
**Answer:** 0.4
**Input:** $f_X(2)$:
**Answer:** 0.4

**Solution:**
**Step:** The marginal pmf of $X$ is $f_X(x) = \sum_y f(x, y)$: one row total for each value of $x$.

**Step:** Row $x = 0$: $0.15 + 0.05 = 0.20$. Row $x = 1$: $0.20 + 0.20 = 0.40$. Row $x = 2$: $0.10 + 0.30 = 0.40$.

**Step:** Check: $0.20 + 0.40 + 0.40 = 1$.

---

## Example: events described by one variable
:: role=example kp=marginal-discrete id=marginal-discrete-sec3

The joint pmf of $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ is

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.10 & 0.15 \\ x=2 & 0.20 & 0.25 \\ x=3 & 0.20 & 0.10 \end{array}$$

Find $P(X \ge 2)$.

**Step 1: turn it into values of $X$.** The event $X \ge 2$ is $X = 2$ or $X = 3$. These cannot happen together, so their probabilities add:

$$P(X \ge 2) = f_X(2) + f_X(3).$$

**Step 2: get the margin.** Add the rows: $f_X(2) = 0.20 + 0.25 = 0.45$ and $f_X(3) = 0.20 + 0.10 = 0.30$.

**Step 3: add.**

$$P(X \ge 2) = 0.45 + 0.30 = 0.75.$$

**Step 4: check with the complement.** $P(X \ge 2) = 1 - P(X = 1) = 1 - 0.25 = 0.75$. Once we have a margin, an event about one variable is a one-variable pmf problem.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-3a
? $X \in \{0, 1\}$ and $Y \in \{1, 2, 3\}$ have the joint pmf below. Find $P(Y \le 2)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=3 \\ \hline x=0 & 0.10 & 0.20 & 0.10 \\ x=1 & 0.20 & 0.25 & 0.15 \end{array}$$

**Answer:** 0.75

**Solution:**
**Step:** $Y \le 2$ means $Y = 1$ or $Y = 2$, so $P(Y \le 2) = f_Y(1) + f_Y(2)$, with each marginal a column total.

**Step:** $f_Y(1) = 0.10 + 0.20 = 0.30$ and $f_Y(2) = 0.20 + 0.25 = 0.45$.

**Step:** $P(Y \le 2) = 0.30 + 0.45 = 0.75$. Check: $1 - f_Y(3) = 1 - 0.25 = 0.75$.

---

:: role=check kp=marginal-discrete id=marginal-discrete-lesson-check-3b
? $X \in \{1, 2, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X > 1)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & \tfrac18 & \tfrac18 \\ x=2 & \tfrac14 & \tfrac18 \\ x=3 & \tfrac18 & \tfrac14 \end{array}$$

**Answer:** \frac{3}{4}

**Solution:**
**Step:** $X > 1$ means $X = 2$ or $X = 3$, so $P(X > 1) = f_X(2) + f_X(3)$, with each marginal a row total.

**Step:** $f_X(2) = \tfrac14 + \tfrac18 = \tfrac38$ and $f_X(3) = \tfrac18 + \tfrac14 = \tfrac38$.

**Step:** $P(X > 1) = \tfrac38 + \tfrac38 = \tfrac34$. Check: $f_X(1) = \tfrac14$ and $1 - \tfrac14 = \tfrac34$.

---

# Lesson: recap
:: id=marginal-discrete-recap minutes=3 title="Recap: marginal distributions of two discrete random variables"

## Marginal pmf from a joint table
:: role=tutorial kp=marginal-discrete

The marginal pmf of one variable adds the joint pmf over the other:

$$f_X(x) = \sum_y f(x, y) \ (\text{row totals}), \qquad f_Y(y) = \sum_x f(x, y) \ (\text{column totals}).$$

Each marginal is a valid pmf and adds to $1$. An event about one variable, such as $X \ge 2$ or $Y \le 2$, is found by adding the marginal values it contains, or by taking the complement.

For example, with $f(0,0) = 0.1$, $f(0,1) = 0.3$, $f(1,0) = 0.4$ and $f(1,1) = 0.2$, we get $f_X(0) = 0.4$, $f_X(1) = 0.6$, $f_Y(0) = 0.5$ and $f_Y(1) = 0.5$.
