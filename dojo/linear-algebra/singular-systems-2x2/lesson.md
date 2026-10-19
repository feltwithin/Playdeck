---
topic: singular-systems-2x2
title: Singular 2×2 systems
order: 145
kps:
  - key: singular-2x2
    title: "Solving a 2×2 system whose elimination leaves a zero row: infinitely many solutions or none"
    prerequisites: [gaussian-elimination-2x2/gaussian-2x2, back-substitution/free-variables-and-inconsistency]
---

# Lesson: full
:: id=singular-systems-2x2-lesson minutes=22 title="Singular 2×2 systems"

## When elimination leaves a zero row
:: role=tutorial kp=singular-2x2

Gaussian elimination does not always end with two pivots. When the two equations are multiples of each other on the left side (the coefficient matrix is **singular**), the second row loses both of its coefficients, and we get a row of the form $[0\ \ 0\ |\ c]$. Take

$$\left[\begin{array}{cc|c} 1 & -2 & -5 \\ -3 & 6 & 15 \end{array}\right] \xrightarrow{R_2 := R_2 + 3R_1} \left[\begin{array}{cc|c} 1 & -2 & -5 \\ 0 & 0 & 0 \end{array}\right].$$

The second row says $0x + 0y = 0$. This is true for every $x$ and $y$, so it gives no condition and we drop it. One equation is left, $x - 2y = -5$, with two unknowns.

The variable of the leading entry, $x$, is the **basic variable**. The other one, $y$, has no leading entry, so it is a **free variable**: it can be any number, and then $x$ is determined. Solve for the basic variable:

$$x = -5 + 2y, \qquad y \text{ is any number.}$$

This is the **general solution**. It describes infinitely many solutions, one for each choice of $y$. For example $y = 0$ gives $(x, y) = (-5, 0)$ and $y = 1$ gives $(-3, 1)$. In vector form it is $\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} -5 \\ 0 \end{bmatrix} + y \begin{bmatrix} 2 \\ 1 \end{bmatrix}$, a straight line in the plane.

---

## Example: a row of zeros
:: role=example kp=singular-2x2 id=singular-2x2-sec1

Reduce $M = \left[\begin{array}{cc|c} 2 & -6 & 4 \\ -3 & 9 & -6 \end{array}\right]$ to row echelon form and find the general solution of the system it represents, with $x$ in terms of $y$.

**Step 1: make the first pivot 1.** $R_1 := \tfrac12 R_1$ gives $[1\ \ -3\ |\ 2]$.

**Step 2: clear below it.** $R_2 := R_2 + 3R_1$. Column 1: $-3 + 3 = 0$. Column 2: $9 + 3(-3) = 0$. After the bar: $-6 + 3(2) = 0$. So row 2 becomes $[0\ \ 0\ |\ 0]$:

$$\left[\begin{array}{cc|c} 1 & -3 & 2 \\ 0 & 0 & 0 \end{array}\right]$$

**Step 3: drop the true equation.** Row 2 reads $0 = 0$, which is always true and says nothing. There is no second pivot, so we do not do the third move of the method.

**Step 4: the general solution.** What remains is $x - 3y = 2$. The leading entry is in the $x$ column, so $x$ is basic and $y$ is free:

$$x = 2 + 3y, \qquad y \text{ any number.}$$

**Step 5: check.** Pick $y = 1$, so $x = 5$. In the original equations: $2(5) - 6(1) = 4$ ✓ and $-3(5) + 9(1) = -6$ ✓.

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-1a
? Use the standard method to reduce $\left[\begin{array}{cc|c} 1 & 4 & 2 \\ -2 & -8 & -4 \end{array}\right]$ to row echelon form. The system has infinitely many solutions. Write $x$ in terms of $y$.

**Answer:** 2-4y

**Solution:**
**Step:** The first pivot is already $1$. $R_2 := R_2 + 2R_1$ gives $[0\ \ 0\ |\ 0]$, since $-2 + 2 = 0$, $-8 + 8 = 0$ and $-4 + 4 = 0$. The zero row is dropped.
**Step:** The remaining equation is $x + 4y = 2$, with $x$ basic and $y$ free. Solving for $x$ gives $x = 2 - 4y$.

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-1b
? The augmented matrix of a system in $x, y$ has been reduced to $\left[\begin{array}{cc|c} 1 & 3 & -6 \\ 0 & 0 & 0 \end{array}\right]$. Write the general solution, giving $x$ in terms of $y$.

**Answer:** -6-3y

**Solution:**
**Step:** The row $[0\ \ 0\ |\ 0]$ says $0 = 0$ and is dropped. The first row says $x + 3y = -6$, where $x$ is the basic variable and $y$ is free.
**Step:** Move the free-variable term to the other side: $x = -6 - 3y$, where $y$ can be any number.

---

## A row that says 0 = c
:: role=tutorial kp=singular-2x2

The zero row is not always $[0\ \ 0\ |\ 0]$. If the right-hand side comes out as a nonzero number, for example

$$\left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 0 & 10 \end{array}\right],$$

then the last row reads $0x + 0y = 10$, that is $0 = 10$. That is false for every $x$ and $y$, so **no pair $(x, y)$ satisfies the system**: it has **no solution**. Such a system is called **inconsistent**. The other equation does not matter, because one false equation is enough.

So after elimination a zero-coefficient row decides the case: $0 = 0$ means a free variable and infinitely many solutions, and $0 = c$ with $c \neq 0$ means no solution.

---

## Example: deciding between the two cases
:: role=example kp=singular-2x2 id=singular-2x2-sec2

Use Gaussian elimination to decide whether the system $\begin{cases} 3x - 6y = 9 \\ -2x + 4y = 5 \end{cases}$ has a solution, and find it if it does.

**Step 1: write the augmented matrix and make the first pivot 1.** The matrix is $\left[\begin{array}{cc|c} 3 & -6 & 9 \\ -2 & 4 & 5 \end{array}\right]$, and $R_1 := \tfrac13 R_1$ gives $[1\ \ -2\ |\ 3]$.

**Step 2: clear below it.** $R_2 := R_2 + 2R_1$. Column 1: $-2 + 2 = 0$. Column 2: $4 + 2(-2) = 0$. After the bar: $5 + 2(3) = 11$.

$$\left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 0 & 11 \end{array}\right]$$

**Step 3: read the last row.** It says $0x + 0y = 11$, that is $0 = 11$, which is false.

**Step 4: conclude.** The system is inconsistent: it has **no solution**. Geometrically, both equations describe parallel lines ($x - 2y = 3$ and $x - 2y = -\tfrac52$) that never meet.

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-2a
? Reduce the augmented matrix of $\begin{cases} 4x - 2y = 6 \\ -6x + 3y = -9 \end{cases}$ by Gaussian elimination. The system has infinitely many solutions. Write $x$ in terms of $y$.

**Answer:** \frac{3}{2}+\frac{1}{2}y

**Solution:**
**Step:** $R_1 := \tfrac14 R_1$ gives $\left[1\ \ -\tfrac12\ \middle|\ \tfrac32\right]$. Then $R_2 := R_2 + 6R_1$ gives $-6 + 6 = 0$, $3 + 6\left(-\tfrac12\right) = 0$ and $-9 + 6 \cdot \tfrac32 = 0$, so row 2 is $[0\ \ 0\ |\ 0]$, which is dropped.
**Step:** The equation $x - \tfrac12 y = \tfrac32$ gives $x = \tfrac32 + \tfrac12 y$, with $y$ free.

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-2b
? Reduce the augmented matrix of $\begin{cases} 2x - 6y = 1 \\ -x + 3y = 2 \end{cases}$ by Gaussian elimination. What does it say about the system?

1. It has exactly one solution
2. It has no solution
3. It has infinitely many solutions, with $y$ free
4. It has infinitely many solutions, with $x$ free
5. It has exactly two solutions

**Correct:** 2

**Solution:**
**Step:** $R_1 := \tfrac12 R_1$ gives $\left[1\ \ -3\ \middle|\ \tfrac12\right]$. Then $R_2 := R_2 + R_1$ gives $-1 + 1 = 0$, $3 - 3 = 0$ and $2 + \tfrac12 = \tfrac52$, so row 2 is $\left[0\ \ 0\ \middle|\ \tfrac52\right]$.
**Step:** That row says $0 = \tfrac52$, which is false, so there is no solution. A linear system never has exactly two solutions: it has none, one, or infinitely many.

---

## Counting solutions
:: role=tutorial kp=singular-2x2

Putting both cases together, a $2 \times 2$ system has exactly one of three outcomes, and elimination tells you which one:

- **Two pivots:** exactly one solution. The coefficient matrix is non-singular (its determinant is not $0$). The system is **consistent and independent**.
- **A zero row $[0\ \ 0\ |\ 0]$:** infinitely many solutions, with one free variable. The system is **consistent and dependent**.
- **A row $[0\ \ 0\ |\ c]$ with $c \neq 0$:** no solution. The system is **inconsistent**.

There is never a system with exactly two or three solutions. A system with all right-hand sides $0$ is called **homogeneous**, and it always has the solution $x = y = 0$, so it is never inconsistent.

---

## Example: classify from the echelon form
:: role=example kp=singular-2x2 id=singular-2x2-sec3

How many solutions does each system have, given the echelon form of its augmented matrix?

$$\text{(a)}\ \left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 1 & -3 \end{array}\right] \qquad \text{(b)}\ \left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 0 & 0 \end{array}\right] \qquad \text{(c)}\ \left[\begin{array}{cc|c} 1 & 4 & 2 \\ 0 & 0 & 7 \end{array}\right]$$

**Step 1: read the last row of each.**

**Step 2: (a).** The last row is $[0\ \ 1\ |\ -3]$, so there are two pivots and $y = -3$. Back substitution gives one value of $x$. **Exactly one solution.**

**Step 3: (b).** The last row is $[0\ \ 0\ |\ 0]$, which is $0 = 0$. The column of $y$ has no pivot, so $y$ is free. **Infinitely many solutions.**

**Step 4: (c).** The last row is $[0\ \ 0\ |\ 7]$, which is $0 = 7$. **No solution.**

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-3a
? The echelon form of the augmented matrix of a system is $\left[\begin{array}{cc|c} 1 & -5 & 8 \\ 0 & 0 & 0 \end{array}\right]$. How many solutions does the system have?

1. Exactly one
2. None
3. Exactly two
4. Infinitely many
5. It cannot be decided from the echelon form

**Correct:** 4

**Solution:**
**Step:** The last row is $[0\ \ 0\ |\ 0]$, which says $0 = 0$. It is true for all $x, y$, so it adds no condition, and $y$ has no pivot, so it is free. There are infinitely many solutions, $x = 8 + 5y$.
**Step:** Echelon form always settles the case. A system with two pivots has one solution, and a row $[0\ \ 0\ |\ c]$ with $c \ne 0$ has none.

---

:: role=check kp=singular-2x2 id=singular-2x2-lesson-check-3b
? The echelon form of the augmented matrix of a system is $\left[\begin{array}{cc|c} 1 & 2 & 5 \\ 0 & 0 & -4 \end{array}\right]$. How many solutions does the system have?

1. Exactly one
2. None
3. Exactly two
4. Infinitely many
5. It cannot be decided from the echelon form

**Correct:** 2

**Solution:**
**Step:** The last row is $[0\ \ 0\ |\ -4]$, which says $0 = -4$. That is false for every $x$ and $y$, so no pair can satisfy it.
**Step:** The first row is irrelevant once one row is contradictory, so the system has no solution. It is inconsistent.

---

# Lesson: recap
:: id=singular-systems-2x2-recap minutes=5 title="Recap: singular 2×2 systems"

## Singular systems in one minute
:: role=tutorial kp=singular-2x2

Reduce the augmented matrix with Gaussian elimination. Two pivots: one solution. A row $[0\ \ 0\ |\ 0]$: drop it, then the variable without a pivot is free, and you solve the remaining equation for the basic variable to get the general solution. A row $[0\ \ 0\ |\ c]$ with $c \neq 0$: no solution.

**Fresh example.** $\left[\begin{array}{cc|c} 1 & -2 & 1 \\ 2 & -4 & 2 \end{array}\right] \to \left[\begin{array}{cc|c} 1 & -2 & 1 \\ 0 & 0 & 0 \end{array}\right]$, so $x = 1 + 2y$ with $y$ free. Changing the last $2$ to $5$ would leave $[0\ \ 0\ |\ 3]$ and no solution.
