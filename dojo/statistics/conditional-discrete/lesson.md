---
topic: conditional-discrete
title: Conditional distributions of two discrete random variables
order: 335
kps:
  - key: conditional-discrete
    title: "Conditional pmf of discrete random variables: f_{Y|X}(y|x) = f(x, y) / f_X(x), a conditional probability at a point or over an interval, and the whole conditional pmf"
    prerequisites: [independence-discrete/independence-discrete, conditional-probability/conditional-probability]
---

# Lesson: full
:: id=conditional-discrete-lesson minutes=19 title="Conditional distributions of two discrete random variables"

## Given one variable, what does the other do?
:: role=tutorial kp=conditional-discrete

For two events, the conditional probability is $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$. Random variables are built from events, so the same rule applies. Suppose we are told that $X = x$ has happened. The chance that $Y = y$ is then

$$P(Y = y \mid X = x) = \frac{P(X = x, Y = y)}{P(X = x)} = \frac{f(x, y)}{f_X(x)},$$

where $f(x, y)$ is the joint pmf and $f_X(x)$ is the marginal pmf of $X$, the row total. In words: take the cell, and divide by the total of the row we have been told we are in. Likewise, given $Y = y$,

$$P(X = x \mid Y = y) = \frac{f(x, y)}{f_Y(y)},$$

with $f_Y(y)$ the column total. The formula needs the denominator to be positive: we cannot condition on something that cannot happen.

---

## Example: a conditional probability at a point
:: role=example kp=conditional-discrete id=conditional-discrete-sec1

$X$ and $Y$ have the joint pmf

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.30 & 0.10 \\ x=1 & 0.20 & 0.40 \end{array}$$

Find $P(X = 1 \mid Y = 0)$.

**Step 1: write the rule.** The condition is on $Y$, so we divide by the column total:

$$P(X = 1 \mid Y = 0) = \frac{f(1, 0)}{f_Y(0)}.$$

**Step 2: the numerator.** The cell is $f(1, 0) = 0.20$.

**Step 3: the denominator.** $f_Y(0)$ is the total of column $y = 0$: $f_Y(0) = f(0, 0) + f(1, 0) = 0.30 + 0.20 = 0.50$.

**Step 4: divide.**

$$P(X = 1 \mid Y = 0) = \frac{0.20}{0.50} = \frac25.$$

**Step 5: check.** The other value gives $P(X = 0 \mid Y = 0) = \tfrac{0.30}{0.50} = \tfrac35$, and $\tfrac25 + \tfrac35 = 1$, as the conditional probabilities of all values must.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-1a
? The joint pmf of $X \in \{1, 2\}$ and $Y \in \{1, 2\}$ is below. Find $P(Y = 2 \mid X = 1)$. Give an exact fraction.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=1 & 0.15 & 0.25 \\ x=2 & 0.35 & 0.25 \end{array}$$

**Answer:** \frac{5}{8}

**Solution:**
**Step:** The condition is on $X$, so $P(Y = 2 \mid X = 1) = \dfrac{f(1, 2)}{f_X(1)}$, the cell over the row total.

**Step:** $f(1, 2) = 0.25$ and $f_X(1) = 0.15 + 0.25 = 0.40$, so the result is $\dfrac{0.25}{0.40} = \dfrac58$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-1b
? The joint pmf of $X \in \{0, 1, 2\}$ and $Y \in \{0, 1\}$ is below. Find $P(X = 2 \mid Y = 0)$.

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=0 & 0.10 & 0.20 \\ x=1 & 0.15 & 0.15 \\ x=2 & 0.25 & 0.15 \end{array}$$

**Answer:** 0.5

**Solution:**
**Step:** The condition is on $Y$, so $P(X = 2 \mid Y = 0) = \dfrac{f(2, 0)}{f_Y(0)}$, the cell over the column total.

**Step:** $f(2, 0) = 0.25$ and $f_Y(0) = 0.10 + 0.15 + 0.25 = 0.50$, so the result is $\dfrac{0.25}{0.50} = 0.5$.

---

## Example: a conditional probability over several values
:: role=example kp=conditional-discrete id=conditional-discrete-sec2

$X \in \{0, 1\}$ and $Y \in \{0, 1, 2, 3\}$ have the joint pmf

$$\begin{array}{c|cccc} f(x,y) & y=0 & y=1 & y=2 & y=3 \\ \hline x=0 & 0.10 & 0.05 & 0.15 & 0.10 \\ x=1 & 0.20 & 0.15 & 0.05 & 0.20 \end{array}$$

Find $P(1 \le Y \le 2 \mid X = 0)$.

**Step 1: write the rule for an event.** The event $1 \le Y \le 2$ is the two outcomes $Y = 1$ and $Y = 2$, which cannot happen together. So with the condition $X = 0$,

$$P(1 \le Y \le 2 \mid X = 0) = \frac{P(X = 0,\ 1 \le Y \le 2)}{P(X = 0)} = \frac{f(0, 1) + f(0, 2)}{f_X(0)}.$$

**Step 2: the numerator.** Add the cells of row $x = 0$ that lie in the interval: $f(0, 1) + f(0, 2) = 0.05 + 0.15 = 0.20$.

**Step 3: the denominator.** The row total is $f_X(0) = 0.10 + 0.05 + 0.15 + 0.10 = 0.40$.

**Step 4: divide.**

$$P(1 \le Y \le 2 \mid X = 0) = \frac{0.20}{0.40} = \frac12.$$

**Step 5: check.** The part of row $0$ outside the interval is $0.10 + 0.10 = 0.20$, giving $\tfrac12$ too, so the two parts add to $1$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-2a
? $X \in \{1, 2, 3\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $P(Y \ge 1 \mid X = 2)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.10 & 0.10 & 0.10 \\ x=2 & 0.05 & 0.20 & 0.15 \\ x=3 & 0.05 & 0.15 & 0.10 \end{array}$$

**Answer:** \frac{7}{8}

**Solution:**
**Step:** The event $Y \ge 1$ is $Y = 1$ or $Y = 2$, so $P(Y \ge 1 \mid X = 2) = \dfrac{f(2, 1) + f(2, 2)}{f_X(2)}$.

**Step:** The numerator is $0.20 + 0.15 = 0.35$ and the row total is $0.05 + 0.20 + 0.15 = 0.40$, so the result is $\dfrac{0.35}{0.40} = \dfrac78$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-2b
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $P(X \le 1 \mid Y = 2)$. Give an exact fraction.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.10 & 0.20 \\ x=1 & 0.15 & 0.05 \\ x=2 & 0.25 & 0.25 \end{array}$$

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The condition is on $Y$, so we use the column $y = 2$. The event $X \le 1$ is $X = 0$ or $X = 1$, so the probability is $\dfrac{f(0, 2) + f(1, 2)}{f_Y(2)}$.

**Step:** The numerator is $0.20 + 0.05 = 0.25$ and the column total is $0.20 + 0.05 + 0.25 = 0.50$, so the result is $\dfrac{0.25}{0.50} = \dfrac12$.

---

## The conditional pmf
:: role=tutorial kp=conditional-discrete

Doing this for **every** value gives a whole distribution, the **conditional pmf**:

$$f_{Y \mid X}(y \mid x) = P(Y = y \mid X = x) = \frac{f(x, y)}{f_X(x)}, \qquad f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}.$$

For a fixed $x$, the numbers $f_{Y \mid X}(y \mid x)$ are the row of the table for $x$, scaled so that it adds to $1$. So a conditional pmf is a real pmf.

Two warnings.

- The order matters. $f_{X \mid Y}(x \mid y)$ divides by a column total and $f_{Y \mid X}(y \mid x)$ divides by a row total, so in general $f_{X \mid Y}(x \mid y) \ne f_{Y \mid X}(y \mid x)$.
- If $X$ and $Y$ are independent, then $f(x, y) = f_X(x)\,f_Y(y)$, and the formula gives $f_{Y \mid X}(y \mid x) = f_Y(y)$. Knowing $X$ changes nothing about $Y$.

---

## Example: one value of a conditional pmf
:: role=example kp=conditional-discrete id=conditional-discrete-sec3

$X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & \tfrac16 & \tfrac{1}{12} \\ x=2 & \tfrac14 & \tfrac16 \\ x=3 & \tfrac{1}{12} & \tfrac14 \end{array}$$

Find $f_{X \mid Y}(2 \mid 1)$.

**Step 1: read the notation.** $f_{X \mid Y}(2 \mid 1)$ is $P(X = 2 \mid Y = 1)$: we are given $Y = 1$ and want the chance that $X = 2$. By the rule,

$$f_{X \mid Y}(2 \mid 1) = \frac{f(2, 1)}{f_Y(1)}.$$

**Step 2: the denominator.** Add column $y = 1$: $f_Y(1) = \tfrac{1}{12} + \tfrac16 + \tfrac14 = \tfrac{1 + 2 + 3}{12} = \tfrac12$.

**Step 3: divide.** The cell is $f(2, 1) = \tfrac16$, so

$$f_{X \mid Y}(2 \mid 1) = \frac{1/6}{1/2} = \frac13.$$

**Step 4: check.** The other values are $f_{X \mid Y}(1 \mid 1) = \tfrac{1/12}{1/2} = \tfrac16$ and $f_{X \mid Y}(3 \mid 1) = \tfrac{1/4}{1/2} = \tfrac12$, and $\tfrac16 + \tfrac13 + \tfrac12 = 1$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-3a
? $X \in \{0, 1\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find $f_{Y \mid X}(2 \mid 1)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.12 & 0.18 & 0.20 \\ x=1 & 0.08 & 0.12 & 0.30 \end{array}$$

**Answer:** \frac{3}{5}

**Solution:**
**Step:** $f_{Y \mid X}(2 \mid 1) = P(Y = 2 \mid X = 1) = \dfrac{f(1, 2)}{f_X(1)}$, the cell over the row total.

**Step:** $f(1, 2) = 0.30$ and $f_X(1) = 0.08 + 0.12 + 0.30 = 0.50$, so the value is $\dfrac{0.30}{0.50} = \dfrac35$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-3b
? For the same joint pmf, find $f_{X \mid Y}(1 \mid 0)$. Give an exact fraction.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=0 & 0.12 & 0.18 & 0.20 \\ x=1 & 0.08 & 0.12 & 0.30 \end{array}$$

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Now the condition is on $Y$, so $f_{X \mid Y}(1 \mid 0) = \dfrac{f(1, 0)}{f_Y(0)}$, the cell over the column total.

**Step:** $f(1, 0) = 0.08$ and $f_Y(0) = 0.12 + 0.08 = 0.20$, so the value is $\dfrac{0.08}{0.20} = \dfrac25$. It is not the $\tfrac35$ of the previous check, so the order of conditioning matters.

---

## Example: the whole conditional pmf
:: role=example kp=conditional-discrete id=conditional-discrete-sec4

$X \in \{1, 2, 3\}$ and $Y \in \{0, 1\}$ have the joint pmf

$$\begin{array}{c|cc} f(x,y) & y=0 & y=1 \\ \hline x=1 & 0.10 & 0.15 \\ x=2 & 0.20 & 0.05 \\ x=3 & 0.20 & 0.30 \end{array}$$

Find the conditional pmf $f_{X \mid Y}(x \mid 1)$.

**Step 1: the rule.** For each value of $x$,

$$f_{X \mid Y}(x \mid 1) = \frac{f(x, 1)}{f_Y(1)}.$$

The denominator is the same for all three values, so we find it once.

**Step 2: the column total.** $f_Y(1) = 0.15 + 0.05 + 0.30 = 0.50$.

**Step 3: divide each cell of the column.**

$$f_{X \mid Y}(1 \mid 1) = \frac{0.15}{0.50} = 0.3, \qquad f_{X \mid Y}(2 \mid 1) = \frac{0.05}{0.50} = 0.1, \qquad f_{X \mid Y}(3 \mid 1) = \frac{0.30}{0.50} = 0.6.$$

**Step 4: write it as a table and check.**

$$\begin{array}{c|ccc} x & 1 & 2 & 3 \\ \hline f_{X \mid Y}(x \mid 1) & 0.3 & 0.1 & 0.6 \end{array}$$

The three values add to $1$, so it is a valid pmf: we scaled the column by the one number $f_Y(1)$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-4a
? $X \in \{1, 2\}$ and $Y \in \{0, 1, 2\}$ have the joint pmf below. Find the conditional pmf of $Y$ given $X = 2$.

$$\begin{array}{c|ccc} f(x,y) & y=0 & y=1 & y=2 \\ \hline x=1 & 0.1 & 0.3 & 0.1 \\ x=2 & 0.2 & 0.1 & 0.2 \end{array}$$

**Input:** $f_{Y \mid X}(0 \mid 2)$:
**Answer:** 0.4
**Input:** $f_{Y \mid X}(1 \mid 2)$:
**Answer:** 0.2
**Input:** $f_{Y \mid X}(2 \mid 2)$:
**Answer:** 0.4

**Solution:**
**Step:** Given $X = 2$ we use row $x = 2$: $f_{Y \mid X}(y \mid 2) = \dfrac{f(2, y)}{f_X(2)}$, with $f_X(2) = 0.2 + 0.1 + 0.2 = 0.5$.

**Step:** Divide each cell by $0.5$: $\tfrac{0.2}{0.5} = 0.4$, $\tfrac{0.1}{0.5} = 0.2$ and $\tfrac{0.2}{0.5} = 0.4$. Check: $0.4 + 0.2 + 0.4 = 1$.

---

:: role=check kp=conditional-discrete id=conditional-discrete-lesson-check-4b
? $X \in \{0, 1, 2\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find the conditional pmf of $X$ given $Y = 2$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.05 & 0.15 \\ x=1 & 0.20 & 0.10 \\ x=2 & 0.25 & 0.25 \end{array}$$

**Input:** $f_{X \mid Y}(0 \mid 2)$:
**Answer:** 0.3
**Input:** $f_{X \mid Y}(1 \mid 2)$:
**Answer:** 0.2
**Input:** $f_{X \mid Y}(2 \mid 2)$:
**Answer:** 0.5

**Solution:**
**Step:** Given $Y = 2$ we use column $y = 2$: $f_{X \mid Y}(x \mid 2) = \dfrac{f(x, 2)}{f_Y(2)}$, with $f_Y(2) = 0.15 + 0.10 + 0.25 = 0.50$.

**Step:** Divide each cell by $0.50$: $0.3$, $0.2$ and $0.5$. Check: they add to $1$.

---

# Lesson: recap
:: id=conditional-discrete-recap minutes=3 title="Recap: conditional distributions of two discrete random variables"

## Conditional pmf from a joint table
:: role=tutorial kp=conditional-discrete

Conditioning on $X = x$ means dividing by the row total, and conditioning on $Y = y$ means dividing by the column total:

$$f_{Y \mid X}(y \mid x) = \frac{f(x, y)}{f_X(x)}, \qquad f_{X \mid Y}(x \mid y) = \frac{f(x, y)}{f_Y(y)}.$$

For an event such as $1 \le Y \le 2$, add the cells in the event inside the given row (or column) first, then divide. For the whole conditional pmf, divide every cell of that row (or column) by its total, and the results add to $1$. The two directions are different, and if $X$ and $Y$ are independent the conditional pmf equals the marginal.

For example, with row $x = 0$ equal to $0.1$ and $0.3$, we get $f_{Y \mid X}(0 \mid 0) = \tfrac{0.1}{0.4} = 0.25$ and $f_{Y \mid X}(1 \mid 0) = 0.75$.
