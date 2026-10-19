---
topic: back-substitution
title: Back substitution
order: 120
kps:
  - key: back-substitution
    title: "Solving a system in row echelon form by back substitution"
    prerequisites: [row-echelon-form/row-echelon-form]
  - key: free-variables-and-inconsistency
    title: "Back substitution with free variables, and recognising a system with no solution"
    prerequisites: [back-substitution]
---

# Lesson: full
:: id=back-substitution-lesson minutes=28 title="Back substitution"

## Solving from the bottom up
:: role=tutorial kp=back-substitution

Look at this system and the augmented matrix beside it:

$$\begin{cases} x + 2y + z = 1 \\ y - z = 2 \\ z = 3 \end{cases} \qquad \left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

The matrix is in row echelon form, and that is exactly what makes the system easy. The last equation has only one unknown, so it already tells us $z$. The equation above it has two unknowns, but once $z$ is known it has only one. And so on upwards. This is **back substitution**:

1. Start with the **last** equation and solve it for its variable.
2. Substitute that value into the equation **above** and solve for the next variable.
3. Keep moving up, each time substituting everything found so far, until every variable has a value.

Here $z = 3$. The second equation becomes $y - 3 = 2$, so $y = 5$. The first becomes $x + 2(5) + 3 = 1$, so $x = -12$.

We write the answer as one **solution vector**, $\begin{pmatrix} -12 \\ 5 \\ 3 \end{pmatrix}$. The three numbers together form **one** solution. The system has one solution, not three.

---

## Example: solving a system
:: role=example kp=back-substitution id=back-substitution-sec1

Solve the system

$$\begin{cases} x + y + 2z = 7 \\ y - z = -1 \\ z = 3 \end{cases}$$

**Step 1: recall the method.** The system is already triangular (each equation has fewer unknowns than the one above), so we use back substitution, working from the last equation upwards.

**Step 2: the last equation.** It says $z = 3$ outright.

**Step 3: the middle equation.** Substitute $z = 3$ into $y - z = -1$ to get $y - 3 = -1$. Add $3$ to both sides: $y = 2$.

**Step 4: the first equation.** Substitute $y = 2$ and $z = 3$ into $x + y + 2z = 7$:

$$x + 2 + 2(3) = 7 \quad\Longrightarrow\quad x = 7 - 8 = -1.$$

**Step 5: answer and check.** The solution is $(x, y, z) = (-1, 2, 3)$. Check it in every equation: $-1 + 2 + 6 = 7$, $2 - 3 = -1$, $z = 3$. All three hold.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-1a
? Solve the system and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} x - 2y + z = 1 \\ y + 2z = 4 \\ z = 1 \end{cases}$$

**Answer:** \begin{pmatrix} 4 \\ 2 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Back substitution starts at the bottom: the last equation gives $z = 1$. Then $y + 2z = 4$ becomes $y + 2 = 4$, so $y = 2$.
**Step:** The first equation becomes $x - 2(2) + 1 = 1$, so $x - 3 = 1$ and $x = 4$. Check in the middle equation: $2 + 2 = 4$ ✓.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-1b
? Solve the system and enter the solution as a column vector $(x_1, x_2, x_3)$:

$$\begin{cases} x_1 + 3x_2 - x_3 = 2 \\ x_2 - 2x_3 = -5 \\ x_3 = 3 \end{cases}$$

**Answer:** \begin{pmatrix} 2 \\ 1 \\ 3 \end{pmatrix}

**Solution:**
**Step:** The last equation gives $x_3 = 3$. Substitute into the middle one: $x_2 - 6 = -5$, so $x_2 = 1$.
**Step:** Substitute both into the first: $x_1 + 3(1) - 3 = 2$, so $x_1 = 2$. Check in the first equation: $2 + 3 - 3 = 2$ ✓.

---

## Starting from an augmented matrix
:: role=example kp=back-substitution id=back-substitution-sec2

Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & -2 & 1 & 3 \\ 0 & 1 & 2 & -4 \\ 0 & 0 & 1 & -1 \end{array}\right].$$

**Step 1: turn the rows into equations.** Each row is one equation, and the columns before the bar belong to $x_1, x_2, x_3$:

$$\begin{cases} x_1 - 2x_2 + x_3 = 3 \\ x_2 + 2x_3 = -4 \\ x_3 = -1 \end{cases}$$

**Step 2: last equation.** $x_3 = -1$.

**Step 3: middle equation.** Substitute $x_3 = -1$: $x_2 + 2(-1) = -4$, so $x_2 = -4 + 2 = -2$.

**Step 4: first equation.** Substitute $x_2 = -2$ and $x_3 = -1$: $x_1 - 2(-2) + (-1) = 3$, which is $x_1 + 4 - 1 = 3$, so $x_1 = 0$.

**Step 5: answer.** The solution is $(0, -2, -1)$. A zero is a perfectly good value. Check in equation 1: $0 + 4 - 1 = 3$ ✓.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-2a
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 1 & -1 & 1 \\ 0 & 1 & 3 & 5 \\ 0 & 0 & 1 & 2 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} 4 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Read the rows as equations: $x_1 + x_2 - x_3 = 1$, $x_2 + 3x_3 = 5$ and $x_3 = 2$. The last one gives $x_3 = 2$.
**Step:** Then $x_2 + 6 = 5$, so $x_2 = -1$. Finally $x_1 + (-1) - 2 = 1$, so $x_1 = 4$. Check: $4 - 1 - 2 = 1$ ✓.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-2b
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 4 & 0 & -3 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 1 & 3 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} -15 \\ 3 \\ 3 \end{pmatrix}

**Solution:**
**Step:** The rows say $x_1 + 4x_2 = -3$, $x_2 - x_3 = 0$ and $x_3 = 3$. The last gives $x_3 = 3$, and then $x_2 - 3 = 0$ gives $x_2 = 3$.
**Step:** The first equation has no $x_3$, so $x_1 + 4(3) = -3$ and $x_1 = -15$. Check: $-15 + 12 = -3$ ✓.

---

## When a leading entry is not 1
:: role=tutorial kp=back-substitution

In row echelon form the leading entries do not have to be $1$. Then the step "solve for the variable" needs one extra move: **divide by the coefficient**. If the last row reads $3x_3 = 3$, then $x_3 = \dfrac33 = 1$. If a row reads $2x_1 + x_2 - x_3 = 0$ and we already know $x_2$ and $x_3$, we substitute them and divide by $2$ at the end.

Fractions may appear in the answer, and that is fine. Keep the working exact rather than rounding.

---

## Example: leading entries other than 1
:: role=example kp=back-substitution id=back-substitution-sec3

Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 2 & 1 & -1 & 0 \\ 0 & 3 & 1 & 0 \\ 0 & 0 & -2 & -6 \end{array}\right].$$

**Step 1: rows as equations.**

$$\begin{cases} 2x_1 + x_2 - x_3 = 0 \\ 3x_2 + x_3 = 0 \\ -2x_3 = -6 \end{cases}$$

**Step 2: last equation.** Divide by the coefficient $-2$: $x_3 = \dfrac{-6}{-2} = 3$.

**Step 3: middle equation.** Substitute $x_3 = 3$: $3x_2 + 3 = 0$, so $3x_2 = -3$ and, dividing by $3$, $x_2 = -1$.

**Step 4: first equation.** Substitute $x_2 = -1$ and $x_3 = 3$: $2x_1 - 1 - 3 = 0$, so $2x_1 = 4$ and $x_1 = 2$.

**Step 5: answer and check.** The solution is $(2, -1, 3)$. Check the middle equation: $3(-1) + 3 = 0$ ✓.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-3a
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & -3 \\ 0 & 2 & -1 & 5 \\ 0 & 0 & 3 & -3 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The last row says $3x_3 = -3$, so we divide by the coefficient: $x_3 = -1$. The middle row is $2x_2 - x_3 = 5$, so $2x_2 + 1 = 5$, giving $2x_2 = 4$ and $x_2 = 2$.
**Step:** The first row is $x_1 - x_2 + 2x_3 = -3$, so $x_1 - 2 - 2 = -3$ and $x_1 = 1$. Check in the middle row: $4 + 1 = 5$ ✓.

---

:: role=check kp=back-substitution id=back-substitution-lesson-check-3b
? Solve the system and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} 2x + y - z = 3 \\ 2y + 3z = -1 \\ -z = -1 \end{cases}$$

**Answer:** \begin{pmatrix} 3 \\ -2 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The last equation $-z = -1$ gives $z = 1$ (divide both sides by $-1$). Then $2y + 3 = -1$, so $2y = -4$ and $y = -2$.
**Step:** The first equation becomes $2x - 2 - 1 = 3$, so $2x = 6$ and $x = 3$. Check: $6 - 2 - 1 = 3$ ✓.

---

## Variables that are not determined
:: role=tutorial kp=free-variables-and-inconsistency

So far every step of the staircase had a leading entry in a new column, and the number of equations equalled the number of variables. Often there are **more variables than leading entries**. Then some columns have no leading entry. The variables of those columns are called **free variables**. Nothing in the equations forces a value on a free variable, so we may give it **any** value, and we write its value as a letter, a **parameter** such as $s$ or $t$.

The method is the same as before, with one change at the start:

1. Name the free variables (the columns with no leading entry) and set each equal to a parameter.
2. Back-substitute from the bottom as usual. Each step now gives a variable in terms of the parameters.

Each choice of the parameters gives a different solution, so the system has **infinitely many solutions**. We usually write them as a particular solution (all parameters $0$) plus parameter times direction vector for each free variable.

---

## Example: a free variable
:: role=example kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-sec1

Solve the system whose augmented matrix is

$$\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 3 \\ 0 & 0 & 1 & -2 & 1 \end{array}\right],$$

in the variables $x_1, x_2, x_3, x_4$.

**Step 1: find the free variables.** The leading entries are in columns $1$ and $3$. Columns $2$ and $4$ have none, so $x_2$ and $x_4$ are free. Set $x_2 = s$ and $x_4 = t$.

**Step 2: last equation.** Row 2 is $x_3 - 2x_4 = 1$, so $x_3 = 1 + 2t$.

**Step 3: first equation.** Row 1 is $x_1 + 2x_2 - x_3 + x_4 = 3$. Substitute $x_2 = s$, $x_3 = 1 + 2t$ and $x_4 = t$:

$$x_1 + 2s - (1 + 2t) + t = 3 \quad\Longrightarrow\quad x_1 = 4 - 2s + t.$$

**Step 4: write the answer.** Collect the four variables as one vector, then split it by the parameters:

$$\begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix} = \begin{pmatrix} 4 \\ 0 \\ 1 \\ 0 \end{pmatrix} + s\begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix} + t\begin{pmatrix} 1 \\ 0 \\ 2 \\ 1 \end{pmatrix}.$$

**Step 5: check one case.** With $s = t = 1$ the solution is $(3, 1, 3, 1)$. Row 1: $3 + 2 - 3 + 1 = 3$ ✓. Row 2: $3 - 2 = 1$ ✓.

---

:: role=check kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-lesson-check-1a
? The system with augmented matrix

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & 4 \\ 0 & 1 & 1 & 1 \end{array}\right]$$

has the free variable $x_3$. Find the solution with $x_3 = 2$. Enter it as a column vector $(x_1, x_2, x_3)$.

**Answer:** \begin{pmatrix} -1 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Back substitution with $x_3 = 2$. Row 2 is $x_2 + x_3 = 1$, so $x_2 = 1 - 2 = -1$. Row 1 is $x_1 - x_2 + 2x_3 = 4$, so $x_1 + 1 + 4 = 4$ and $x_1 = -1$.
**Step:** In general, with $x_3 = t$ we get $x_2 = 1 - t$ and $x_1 = 5 - 3t$, and $t = 2$ gives $(-1, -1, 2)$ ✓.

---

:: role=check kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-lesson-check-1b
? The system with augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 3 & 1 & 5 \\ 0 & 0 & 2 & 4 \end{array}\right]$$

has the free variable $x_2$. Find the solution with $x_2 = -1$. Enter it as a column vector $(x_1, x_2, x_3)$.

**Answer:** \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The leading entries are in columns $1$ and $3$, so $x_2$ is free. Row 2 is $2x_3 = 4$, so $x_3 = 2$ whatever $x_2$ is.
**Step:** Row 1 is $x_1 + 3x_2 + x_3 = 5$. With $x_2 = -1$ and $x_3 = 2$ this is $x_1 - 3 + 2 = 5$, so $x_1 = 6$. The solution is $(6, -1, 2)$.

---

## A row that says 0 = something
:: role=tutorial kp=free-variables-and-inconsistency

Free variables are one thing that can happen. The other is a row in which every coefficient is $0$ but the constant is not, such as

$$\left[\begin{array}{ccc|c} 0 & 0 & 0 & 5 \end{array}\right], \quad\text{which is the equation}\quad 0x_1 + 0x_2 + 0x_3 = 5.$$

No values of the variables can make $0 = 5$, so the system has **no solution**. We call it **inconsistent**. One such row is enough, whatever the other rows say.

A zero row with a zero constant, $[0\ 0\ 0 \mid 0]$, says $0 = 0$, which is always true and changes nothing.

So, for a system in row echelon form, look at the rows that have a zero coefficient part:

- a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$: **no solution**;
- otherwise, if there are no free variables: **exactly one solution**;
- otherwise: **infinitely many solutions**, one parameter for each free variable.

---

## Example: a contradictory row
:: role=example kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-sec2

Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & 3 \\ 0 & 1 & 4 & 1 \\ 0 & 0 & 0 & 5 \end{array}\right].$$

**Step 1: look at the bottom row first.** Its coefficient part is $0, 0, 0$ and its constant is $5$, so it reads $0x_1 + 0x_2 + 0x_3 = 5$, that is, $0 = 5$.

**Step 2: decide.** That equation is false for every choice of $x_1, x_2, x_3$. Since a solution must satisfy all three equations, there is no solution at all.

**Step 3: say what we did not need.** The other two rows look perfectly solvable (they would have a free variable $x_3$). But a solution to the whole system must satisfy every row, so the contradiction in row 3 wins. The system is **inconsistent**.

---

:: role=check kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-lesson-check-2a
? How many solutions does the system with this augmented matrix have?

$$\left[\begin{array}{cc|c} 2 & 1 & 4 \\ 0 & 3 & 6 \\ 0 & 0 & 0 \end{array}\right]$$

1. No solution
2. Infinitely many solutions, with one free variable
3. Exactly one solution
4. Infinitely many solutions, with two free variables
5. Exactly two solutions

**Correct:** 3

**Solution:**
**Step:** The last row is $[0\ 0 \mid 0]$, which says $0 = 0$. It is always true, so it does not rule anything out and does not add a free variable.
**Step:** The leading entries are in columns $1$ and $2$, so there are no free variables. Back substitution gives $3x_2 = 6$, so $x_2 = 2$, and $2x_1 + 2 = 4$, so $x_1 = 1$. There is exactly one solution.

---

:: role=check kp=free-variables-and-inconsistency id=free-variables-and-inconsistency-lesson-check-2b
? How many solutions does the system with this augmented matrix have?

$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & 1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 2 \end{array}\right]$$

1. Exactly one solution
2. Infinitely many solutions, with one free variable
3. Exactly two solutions
4. Infinitely many solutions, with two free variables
5. No solution

**Correct:** 5

**Solution:**
**Step:** Check the bottom row first. Its coefficients are $0, 0, 0$ and its constant is $2$, so it says $0 = 2$. That is false for every choice of the variables.
**Step:** The system has no solution. It is tempting to count the free variable $x_2$ (column 2 has no leading entry) and answer "infinitely many", but a contradictory row overrides that.

---

# Lesson: recap
:: id=back-substitution-recap minutes=5 title="Recap: back substitution"

## Back substitution in one minute
:: role=tutorial kp=back-substitution

When the augmented matrix is in row echelon form, solve from the last equation upwards. Each equation, once the variables below it are known, has one unknown left: substitute and solve, dividing by the coefficient when the leading entry is not $1$. Write the answer as one solution vector.

**Fresh example.** For $x + y = 5$, $2y = 6$: $y = 3$, then $x = 5 - 3 = 2$, so the solution is $(2, 3)$.

---

## Free variables and inconsistency in one minute
:: role=tutorial kp=free-variables-and-inconsistency

Columns without a leading entry belong to free variables: give each a parameter and back-substitute to express the others. A row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means $0 = c$, so there is no solution. A row of all zeros is harmless. No contradiction and no free variable gives exactly one solution; no contradiction and at least one free variable gives infinitely many.

**Fresh example.** $\left[\begin{array}{cc|c} 1 & 1 & 2 \\ 0 & 0 & 0 \end{array}\right]$: $x_2 = t$ is free and $x_1 = 2 - t$, so there are infinitely many solutions.
