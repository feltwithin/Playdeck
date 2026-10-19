---
topic: gaussian-elimination-nxm
title: Gaussian elimination for n×m systems
order: 190
kps:
  - key: gaussian-nxm
    title: "Solving and classifying a system with any number of equations and unknowns by Gauss-Jordan elimination, including a constant in the system"
    prerequisites: [reduced-row-echelon-form/rref, singular-systems-3x3/singular-3x3]
---

# Lesson: full
:: id=gaussian-elimination-nxm-lesson minutes=24 title="Gaussian elimination for n×m systems"

## Systems of any shape
:: role=tutorial kp=gaussian-nxm

So far our systems had as many equations as unknowns. Nothing in Gauss-Jordan elimination needs that. A system of $m$ equations in $n$ unknowns has an augmented matrix with $m$ rows and $n + 1$ columns, and we reduce it to RREF with the same two phases as before: forward (clear below each pivot), then backward (clear above each pivot).

Two things change when the shape is not square:

- the pivots no longer sit on a diagonal, so we must look for them column by column, and
- the number of free variables is the number of unknowns minus the number of pivots, so a system with **more unknowns than equations** often has free variables.

The reading rule stays the same: pivot columns of the coefficient part are basic variables, the other columns are free. Each non-zero row of the RREF gives one basic variable in terms of the free ones.

---

## Example: more unknowns than equations
:: role=example kp=gaussian-nxm id=gaussian-nxm-sec1

Solve the system

$$\begin{cases} x + 2y - z = 3 \\ 2x + 4y + z = 3 \end{cases}$$

**Step 1: write the augmented matrix.** There are two equations and three unknowns, so the matrix is $2 \times 4$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 3 \end{array}\right]$$

**Step 2: forward phase, column 1.** The first pivot is already $1$. Clear below it: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 3\ |\ -3]$.

**Step 3: look for the next pivot.** Column 2 has no non-zero entry below row 1, so it has no pivot: we move right. Row 2 has its first non-zero entry in column 3, so that is the second pivot. Scale it: $R_2 := \tfrac13 R_2$ gives $[0\ \ 0\ \ 1\ |\ -1]$.

**Step 4: backward phase.** Clear above the pivot in column 3: $R_1 := R_1 + R_2$ gives $[1\ \ 2\ \ 0\ |\ 2]$. The RREF is

$$\left[\begin{array}{ccc|c} 1 & 2 & 0 & 2 \\ 0 & 0 & 1 & -1 \end{array}\right]$$

**Step 5: read the solution.** The pivots are in columns $1$ and $3$, so $x$ and $z$ are basic and $y$ is free. Row 1 says $x + 2y = 2$, so $x = 2 - 2y$. Row 2 says $z = -1$. The solutions are $(x, y, z) = (2 - 2y,\ y,\ -1)$ for any $y$.

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-1a
? Solve the system. The variables $z$ and $w$ are free. Write $x$ and $y$ in terms of $z$ and $w$.

$$\begin{cases} x - y + z + 2w = 3 \\ 2x - y + 3z + w = 7 \end{cases}$$

**Input:** $x =$
**Answer:** 4-2z+w
**Input:** $y =$
**Answer:** 1-z+3w

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cccc|c} 1 & -1 & 1 & 2 & 3 \\ 2 & -1 & 3 & 1 & 7 \end{array}\right]$. The first pivot is $1$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ \ -3\ |\ 1]$, whose pivot is already $1$ and sits in column 2.
**Step:** Backward phase: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 2\ \ -1\ |\ 4]$. The pivots are in columns $1$ and $2$, so $z$ and $w$ are free. Row 1 says $x + 2z - w = 4$, so $x = 4 - 2z + w$. Row 2 says $y + z - 3w = 1$, so $y = 1 - z + 3w$.

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-1b
? This system has four equations but only three unknowns. Solve it. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

$$\begin{cases} x + y = 3 \\ x - y + 2z = 1 \\ 2x + y + z = 5 \\ y - z = 1 \end{cases}$$

**Input:** $x =$
**Answer:** 2-z
**Input:** $y =$
**Answer:** 1+z

**Solution:**
**Step:** The augmented matrix has four rows: $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 3 \\ 1 & -1 & 2 & 1 \\ 2 & 1 & 1 & 5 \\ 0 & 1 & -1 & 1 \end{array}\right]$. Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ \ 2\ |\ -2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -1\ \ 1\ |\ -1]$.
**Step:** Make the second pivot $1$: $R_2 := -\tfrac12 R_2$ gives $[0\ \ 1\ \ -1\ |\ 1]$. Now $R_3 := R_3 + R_2$ gives a zero row, and $R_4 := R_4 + (-1)R_2$ gives a zero row. So the two extra equations carry no new information.
**Step:** Backward phase: $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 1\ |\ 2]$. So $x = 2 - z$ and $y = 1 + z$, with $z$ free. More equations than unknowns does not force "no solution".

---

## Consistent and inconsistent systems
:: role=tutorial kp=gaussian-nxm

A system is **consistent** if it has at least one solution and **inconsistent** if it has none. A consistent system is **independent** if its solution is unique and **dependent** if it has infinitely many solutions. So there are exactly three outcomes.

You can tell which one you have from the echelon form of the augmented matrix:

- **Inconsistent:** some row is $[0\ \ \cdots\ \ 0\ |\ c]$ with $c \ne 0$. That row says $0 = c$, which is false. Equivalently, there is a pivot in the right-hand column.
- **Consistent independent:** no such row, and every unknown has a pivot, so there are no free variables.
- **Consistent dependent:** no such row, and at least one unknown has no pivot, so it is free.

Always check for a bad row **first**. A free variable only means infinitely many solutions if the system is consistent.

---

## Example: classifying a system
:: role=example kp=gaussian-nxm id=gaussian-nxm-sec2

Classify the system, with three equations in two unknowns.

$$\begin{cases} x - y = 1 \\ 2x + y = 5 \\ 3x + 2y = 9 \end{cases}$$

**Step 1: reduce.** The augmented matrix is $\left[\begin{array}{cc|c} 1 & -1 & 1 \\ 2 & 1 & 5 \\ 3 & 2 & 9 \end{array}\right]$. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 3\ |\ 3]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 5\ |\ 6]$.

**Step 2: second pivot.** Scale row 2: $R_2 := \tfrac13 R_2$ gives $[0\ \ 1\ |\ 1]$. Clear below it: $R_3 := R_3 + (-5)R_2$ gives $[0\ \ 0\ |\ 1]$.

**Step 3: read the last row.** It says $0x + 0y = 1$, which is impossible. There is a pivot in the right-hand column, so the system is **inconsistent**: it has no solution.

**Step 4: sense check.** The first two equations alone give $y = 1$ and $x = 2$. The third equation would need $3(2) + 2(1) = 9$, but it equals $8$, so the three lines in the plane do not meet at one point ✓.

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-2a
? Consider the system

$$\begin{cases} x + y + z = 3 \\ x - y + z = 1 \end{cases}$$

Which of the following statements are true?

I. The system is consistent dependent.

II. The system has no solution.

III. The system is consistent independent.

1. I only
2. II only
3. III only
4. I and II only
5. None

**Correct:** 1

**Solution:**
**Step:** Subtract the equations: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ \ 0\ |\ -2]$, so $y = 1$. Then $R_1 := R_1 + \tfrac12 R_2$ gives $x + z = 2$. There is no bad row, so the system is consistent. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Statement I is true: there is a free variable, so there are infinitely many solutions. Statement II is false, since the system is consistent. Statement III is false, since $z$ is free. So only I is true.

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-2b
? Consider the system

$$\begin{cases} x + y = 5 \\ x - y = 1 \\ 2x + y = 8 \end{cases}$$

Which of the following statements are true?

I. The system is consistent dependent.

II. The system has no solution.

III. The system is consistent independent.

1. I only
2. II only
3. III only
4. I and III only
5. None

**Correct:** 3

**Solution:**
**Step:** $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ |\ -4]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -1\ |\ -2]$. Scale row 2 by $-\tfrac12$ to get $[0\ \ 1\ |\ 2]$, and then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ |\ 0]$. That row is $0 = 0$, which is fine.
**Step:** There is no bad row, so the system is consistent. Both unknowns have pivots, so there is no free variable and the solution is unique: $y = 2$ and $x = 3$. Only III is true. Check in the third equation: $2(3) + 2 = 8$ ✓.

---

## A constant in the system
:: role=tutorial kp=gaussian-nxm

Sometimes a coefficient is an unknown constant $k$, and we ask for which $k$ the system is inconsistent or dependent. Eliminate as usual, treating $k$ as a number. The last row then looks like $[0\ \ \ (\text{something with } k)\ |\ c]$ with a coefficient that depends on $k$, and the answer comes from the value of $k$ that makes that coefficient $0$:

- if the coefficient is $0$ and $c \ne 0$, the row says $0 = c$ and the system is **inconsistent**;
- if the coefficient is $0$ and $c = 0$, the row says $0 = 0$ and the system is **consistent dependent**;
- if the coefficient is not $0$, we can divide by it and the solution is unique.

Do not divide by an expression in $k$ until you know it is not $0$. That value of $k$ is exactly the special case.

---

## Example: finding the value of a constant
:: role=example kp=gaussian-nxm id=gaussian-nxm-sec3

For which value of $k$ is the system inconsistent?

$$\begin{cases} 3x - 6y = 2 \\ 6x + ky = 1 \end{cases}$$

**Step 1: eliminate.** The augmented matrix is $\left[\begin{array}{cc|c} 3 & -6 & 2 \\ 6 & k & 1 \end{array}\right]$. Clear below the first pivot: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ k + 12\ |\ -3]$, because $k - 2(-6) = k + 12$ and $1 - 2(2) = -3$.

**Step 2: read the second equation.** It is $(k + 12)y = -3$. If $k + 12 \ne 0$, we can divide and get a unique value of $y$, so the system is consistent.

**Step 3: find the special case.** If $k + 12 = 0$, the equation becomes $0 = -3$, which is false. So the system is inconsistent exactly when $k = -12$.

**Step 4: why not dependent?** The right-hand side $-3$ is not $0$, so no value of $k$ can turn this row into $0 = 0$. The system is never dependent. (If the second equation had ended in $= 4$ instead of $= 1$, the right-hand side would have become $4 - 2(2) = 0$, and $k = -12$ would have made it dependent.)

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-3a
? For which value of $k$ is the system inconsistent?

$$\begin{cases} x + 4y = 3 \\ 2x + ky = -1 \end{cases}$$

**Answer:** 8

**Solution:**
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ k - 8\ |\ -7]$, because $k - 2(4) = k - 8$ and $-1 - 2(3) = -7$. The second equation is $(k - 8)y = -7$.
**Step:** It is false exactly when $k - 8 = 0$, since then it says $0 = -7$. So the system is inconsistent for $k = 8$.

---

:: role=check kp=gaussian-nxm id=gaussian-nxm-lesson-check-3b
? For which value of $k$ is the system consistent dependent?

$$\begin{cases} 2x + 3y = 6 \\ 4x + ky = 12 \end{cases}$$

**Answer:** 6

**Solution:**
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ k - 6\ |\ 0]$, because $k - 2(3) = k - 6$ and $12 - 2(6) = 0$. The second equation is $(k - 6)y = 0$.
**Step:** If $k \ne 6$, then $y = 0$ and the solution is unique. If $k = 6$, the equation is $0 = 0$, so $y$ is free and there are infinitely many solutions. The system is dependent for $k = 6$.

---

# Lesson: recap
:: id=gaussian-elimination-nxm-recap minutes=5 title="Recap: n×m systems"

## n×m systems in one minute
:: role=tutorial kp=gaussian-nxm

Any system of $m$ equations in $n$ unknowns has an $m \times (n+1)$ augmented matrix, solved by Gauss-Jordan elimination. A row $[0\ \cdots\ 0\ |\ c]$ with $c \ne 0$ means no solution. Otherwise, every unknown with a pivot is basic and every other unknown is free: no free variables means one solution, any free variable means infinitely many. With a constant $k$, find the value that makes a coefficient $0$ and see whether the right-hand side is then $0$ (dependent) or not (inconsistent).

**Fresh example.** $x + y + z = 2$, $2x + 2y + 2z = 5$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ |\ 1]$, which says $0 = 1$, so the system is inconsistent, even though it has free-looking variables.
