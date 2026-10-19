---
topic: gaussian-elimination-3x3
title: Solving 3×3 systems by Gaussian elimination
order: 150
kps:
  - key: gaussian-3x3
    title: "Reducing a 3×3 augmented matrix to row echelon form (with row exchanges) and solving the system"
    prerequisites: [gaussian-elimination-2x2/gaussian-2x2]
---

# Lesson: full
:: id=gaussian-elimination-3x3-lesson minutes=26 title="Solving 3×3 systems by Gaussian elimination"

## The method, one column at a time
:: role=tutorial kp=gaussian-3x3

For a $2 \times 2$ system, Gaussian elimination clears one entry. A $3 \times 3$ system has three unknowns, so the same idea is repeated once for each column. We build a "staircase": a $1$ at the top of each column, with zeros underneath it.

For $\left[\begin{array}{ccc|c} a_{11} & a_{12} & a_{13} & b_1 \\ a_{21} & a_{22} & a_{23} & b_2 \\ a_{31} & a_{32} & a_{33} & b_3 \end{array}\right]$, work through these moves in order:

1. **Column 1, make the pivot $1$.** Scale row 1: $R_1 := \dfrac{1}{a_{11}}R_1$.
2. **Column 1, clear below.** $R_2 := R_2 + (-a_{21})R_1$ and $R_3 := R_3 + (-a_{31})R_1$, where $a_{21}$ and $a_{31}$ are the entries now in that column.
3. **Column 2, make the pivot $1$.** Scale row 2 by one over its entry in column 2.
4. **Column 2, clear below.** $R_3 := R_3 + (-a_{32})R_2$.
5. **Column 3, make the pivot $1$.** Scale row 3 by one over its entry in column 3.

A move is skipped when its goal is already true: if an entry is already $1$ or already $0$, there is nothing to do. Each clearing move uses only the row above it, so it cannot undo a zero that was made earlier. That is why we work column by column, left to right.

The finished matrix has the shape $\left[\begin{array}{ccc|c} 1 & \ast & \ast & \ast \\ 0 & 1 & \ast & \ast \\ 0 & 0 & 1 & \ast \end{array}\right]$. Its last row says $z = c$ for some number $c$, and back substitution finds $y$ and then $x$.

---

## Example: reducing and solving a system
:: role=example kp=gaussian-3x3 id=gaussian-3x3-sec1

Use the standard method of Gaussian elimination to reduce the augmented matrix of the system below to row echelon form, then solve it.

$$\begin{cases} x - y + 2z = -2 \\ 2x - y + 3z = -1 \\ -x + 3y + z = -2 \end{cases}$$

**Step 1: write the augmented matrix.**

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & -2 \\ 2 & -1 & 3 & -1 \\ -1 & 3 & 1 & -2 \end{array}\right]$$

**Step 2: column 1.** The pivot is already $1$. Clear the $2$ below it with $R_2 := R_2 + (-2)R_1$: the row becomes $[0\ \ 1\ \ -1\ |\ 3]$, because $-1 + 2 = 1$, $3 - 4 = -1$ and $-1 + 4 = 3$. Clear the $-1$ in row 3 with $R_3 := R_3 + R_1$: the row becomes $[0\ \ 2\ \ 3\ |\ -4]$.

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & -2 \\ 0 & 1 & -1 & 3 \\ 0 & 2 & 3 & -4 \end{array}\right]$$

**Step 3: column 2.** The pivot in row 2 is already $1$. Clear the $2$ below it with $R_3 := R_3 + (-2)R_2$. Column 3 becomes $3 + 2 = 5$ and the constant becomes $-4 - 6 = -10$:

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & -2 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 5 & -10 \end{array}\right]$$

**Step 4: column 3.** The pivot is $5$, so use $R_3 := \dfrac15 R_3$, which gives $[0\ \ 0\ \ 1\ |\ -2]$:

$$\left[\begin{array}{ccc|c} 1 & -1 & 2 & -2 \\ 0 & 1 & -1 & 3 \\ 0 & 0 & 1 & -2 \end{array}\right]$$

**Step 5: back substitution.** The last row says $z = -2$. The middle row says $y - z = 3$, so $y = 3 + (-2) = 1$. The first row says $x - y + 2z = -2$, so $x = -2 + 1 - 2(-2) = 3$.

**Step 6: check.** In the original equations: $3 - 1 + 2(-2) = -2$ ✓, $2(3) - 1 + 3(-2) = -1$ ✓ and $-3 + 3(1) + (-2) = -2$ ✓. The solution is $(x, y, z) = (3, 1, -2)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-1a
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} x + 2y - z = -3 \\ 2x + 3y + z = 4 \\ -x + y + 2z = 3 \end{cases}$$

to row echelon form, then solve the system. Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Clear column 1. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ 3\ |\ 10]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 3\ \ 1\ |\ 0]$. Then make the second pivot $1$ with $R_2 := (-1)R_2$, giving $[0\ \ 1\ \ -3\ |\ -10]$.
**Step:** Clear column 2 with $R_3 := R_3 + (-3)R_2$: column 3 becomes $1 + 9 = 10$ and the constant becomes $0 + 30 = 30$. Then $R_3 := \tfrac{1}{10}R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$.
**Step:** Back substitution: $z = 3$, then $y - 3z = -10$ gives $y = -1$, then $x + 2y - z = -3$ gives $x = -3 + 2 + 3 = 2$. The solution is $(2, -1, 3)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-1b
? Reduce the augmented matrix

$$\left[\begin{array}{ccc|c} 2 & 4 & -2 & 6 \\ 1 & 3 & 0 & 1 \\ -3 & -5 & 1 & -5 \end{array}\right]$$

to row echelon form with the standard method, then solve the system it represents. Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ 0 \\ -2 \end{pmatrix}

**Solution:**
**Step:** The first pivot is $2$, so $R_1 := \tfrac12 R_1$ gives $[1\ \ 2\ \ -1\ |\ 3]$. Clear below it with $R_2 := R_2 + (-1)R_1$, giving $[0\ \ 1\ \ 1\ |\ -2]$, and $R_3 := R_3 + 3R_1$, giving $[0\ \ 1\ \ -2\ |\ 4]$.
**Step:** Row 2 already has a pivot $1$. Clear the entry below it with $R_3 := R_3 + (-1)R_2$, giving $[0\ \ 0\ \ -3\ |\ 6]$, and then $R_3 := -\tfrac13 R_3$ gives $[0\ \ 0\ \ 1\ |\ -2]$.
**Step:** Back substitution: $z = -2$, then $y + z = -2$ gives $y = 0$, then $x + 2y - z = 3$ gives $x = 3 - 0 - 2 = 1$. The solution is $(1, 0, -2)$.

---

## When a pivot position holds a zero
:: role=tutorial kp=gaussian-3x3

Sometimes, after clearing a column, the entry that should be the next pivot is $0$. Then no scaling can turn it into a $1$, because $0$ times anything is $0$. We cannot divide by it either.

The fix is a **row exchange**, $R_i \leftrightarrow R_j$. Look in the same column, *below* the zero, for a row with a non-zero entry, and swap that row up into the pivot position. Only rows **below** the pivot may be used. Rows above it are already finished: a swap with them would bring back non-zero entries we worked to remove.

A swap only changes the order in which the equations are listed, so it never changes the solution. After the swap the method continues as before.

---

## Example: a zero in the second pivot position
:: role=example kp=gaussian-3x3 id=gaussian-3x3-sec2

Solve the system below by Gaussian elimination.

$$\begin{cases} x + 2y - z = -1 \\ 2x + 4y + z = 4 \\ x + y + 3z = 8 \end{cases}$$

**Step 1: column 1.** The pivot is already $1$. Use $R_2 := R_2 + (-2)R_1$ and $R_3 := R_3 + (-1)R_1$. Row 2 becomes $[0\ \ 0\ \ 3\ |\ 6]$ and row 3 becomes $[0\ \ -1\ \ 4\ |\ 9]$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & -1 \\ 0 & 0 & 3 & 6 \\ 0 & -1 & 4 & 9 \end{array}\right]$$

**Step 2: notice the zero.** The second pivot should sit in row 2, column 2, but that entry is $0$. Below it, row 3 has $-1$ in column 2, which is non-zero, so we swap rows 2 and 3 with $R_2 \leftrightarrow R_3$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & -1 \\ 0 & -1 & 4 & 9 \\ 0 & 0 & 3 & 6 \end{array}\right]$$

**Step 3: finish the staircase.** The entry below the second pivot is already $0$, because the swap brought up a row that has none, so there is nothing to clear. Scale with $R_2 := (-1)R_2$ and $R_3 := \dfrac13 R_3$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & -1 \\ 0 & 1 & -4 & -9 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

**Step 4: back substitution.** $z = 2$. Then $y - 4z = -9$ gives $y = -9 + 8 = -1$. Then $x + 2y - z = -1$ gives $x = -1 + 2 + 2 = 3$.

**Step 5: check.** In the original equations: $3 - 2 - 2 = -1$ ✓, $6 - 4 + 2 = 4$ ✓ and $3 - 1 + 6 = 8$ ✓. The solution is $(3, -1, 2)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-2a
? Use Gaussian elimination to solve

$$\begin{cases} x - y + 2z = 5 \\ x - y + 5z = 14 \\ 2x + y - z = 1 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 0\ \ 3\ |\ 9]$ and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 3\ \ -5\ |\ -9]$. The second pivot position holds $0$, and row 3 has $3$ below it, so swap $R_2 \leftrightarrow R_3$.
**Step:** Scale row 2 with $R_2 := \tfrac13 R_2$, giving $[0\ \ 1\ \ -\tfrac53\ |\ -3]$, and row 3 with $R_3 := \tfrac13 R_3$, giving $[0\ \ 0\ \ 1\ |\ 3]$.
**Step:** Back substitution: $z = 3$, then $y - \tfrac53(3) = -3$ gives $y = 2$, then $x - y + 2z = 5$ gives $x = 5 + 2 - 6 = 1$. The solution is $(1, 2, 3)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-2b
? Reduce the augmented matrix of

$$\begin{cases} 3x + 3y - 6z = 15 \\ x + y + 2z = 1 \\ 2x + 3y + z = 6 \end{cases}$$

to row echelon form, then solve. Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}

**Solution:**
**Step:** Scale with $R_1 := \tfrac13 R_1$, giving $[1\ \ 1\ \ -2\ |\ 5]$. Then $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 0\ \ 4\ |\ -4]$ and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 1\ \ 5\ |\ -4]$.
**Step:** The entry in row 2, column 2 is $0$, so swap $R_2 \leftrightarrow R_3$. Row 2 is now $[0\ \ 1\ \ 5\ |\ -4]$, which already has a pivot $1$. Scale row 3 with $R_3 := \tfrac14 R_3$, giving $[0\ \ 0\ \ 1\ |\ -1]$.
**Step:** Back substitution: $z = -1$, then $y + 5z = -4$ gives $y = 1$, then $x + y - 2z = 5$ gives $x = 5 - 1 - 2 = 2$. The solution is $(2, 1, -1)$.

---

## When the very first entry is zero
:: role=tutorial kp=gaussian-3x3

The same repair works in column 1. If $a_{11} = 0$, there is no pivot at the top, so we start by swapping row 1 with a lower row that has a non-zero entry in column 1. After that, the method is exactly the one you know. A system where $x$ is missing from the first equation is the usual case.

---

## Example: a zero in the top-left corner
:: role=example kp=gaussian-3x3 id=gaussian-3x3-sec3

Solve the system below by Gaussian elimination.

$$\begin{cases} 3y - 3z = 6 \\ x - 2y - 3z = -7 \\ -x + z = -1 \end{cases}$$

**Step 1: write the augmented matrix and spot the problem.**

$$\left[\begin{array}{ccc|c} 0 & 3 & -3 & 6 \\ 1 & -2 & -3 & -7 \\ -1 & 0 & 1 & -1 \end{array}\right]$$

The top-left entry is $0$. Row 2 has a non-zero entry in column 1, and it happens to be $1$, so $R_1 \leftrightarrow R_2$ gives us the pivot we want right away:

$$\left[\begin{array}{ccc|c} 1 & -2 & -3 & -7 \\ 0 & 3 & -3 & 6 \\ -1 & 0 & 1 & -1 \end{array}\right]$$

**Step 2: clear column 1.** Row 2 already has $0$ in column 1. Use $R_3 := R_3 + R_1$ for row 3, which gives $[0\ \ -2\ \ -2\ |\ -8]$.

**Step 3: column 2.** Scale with $R_2 := \dfrac13 R_2$, giving $[0\ \ 1\ \ -1\ |\ 2]$. Clear below with $R_3 := R_3 + 2R_2$: column 3 becomes $-2 - 2 = -4$ and the constant becomes $-8 + 4 = -4$.

**Step 4: column 3.** $R_3 := -\dfrac14 R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$:

$$\left[\begin{array}{ccc|c} 1 & -2 & -3 & -7 \\ 0 & 1 & -1 & 2 \\ 0 & 0 & 1 & 1 \end{array}\right]$$

**Step 5: back substitution.** $z = 1$. Then $y - z = 2$ gives $y = 3$. Then $x - 2y - 3z = -7$ gives $x = -7 + 6 + 3 = 2$.

**Step 6: check.** In the original equations: $3(3) - 3(1) = 6$ ✓, $2 - 6 - 3 = -7$ ✓ and $-2 + 1 = -1$ ✓. The solution is $(2, 3, 1)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-3a
? Solve by Gaussian elimination, and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} 3y + 3z = 3 \\ -2x + 2z = 6 \\ 2y + z = 1 \end{cases}$$

**Answer:** \begin{pmatrix} -2 \\ 0 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The top-left entry is $0$, so swap $R_1 \leftrightarrow R_2$, which puts $[-2\ \ 0\ \ 2\ |\ 6]$ on top. Make the pivot $1$ with $R_1 := -\tfrac12 R_1$, giving $[1\ \ 0\ \ -1\ |\ -3]$. Column 1 already has zeros below the pivot.
**Step:** Scale row 2 with $R_2 := \tfrac13 R_2$, giving $[0\ \ 1\ \ 1\ |\ 1]$. Clear the $2$ below it with $R_3 := R_3 + (-2)R_2$: column 3 becomes $1 - 2 = -1$ and the constant becomes $1 - 2 = -1$. Then $R_3 := -R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Back substitution: $z = 1$, then $y + z = 1$ gives $y = 0$, then $x - z = -3$ gives $x = -2$. The solution is $(-2, 0, 1)$.

---

:: role=check kp=gaussian-3x3 id=gaussian-3x3-lesson-check-3b
? Solve by Gaussian elimination, and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} -3y - 3z = -3 \\ x - 2y - z = 0 \\ 2x + 2y + 2z = 4 \end{cases}$$

**Answer:** \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The top-left entry is $0$, and row 2 has a $1$ in column 1, so swap $R_1 \leftrightarrow R_2$. The first row is now $[1\ \ -2\ \ -1\ |\ 0]$. Clear the $2$ in row 3 with $R_3 := R_3 + (-2)R_1$, giving $[0\ \ 6\ \ 4\ |\ 4]$.
**Step:** Scale row 2 (now $[0\ \ -3\ \ -3\ |\ -3]$) with $R_2 := -\tfrac13 R_2$, giving $[0\ \ 1\ \ 1\ |\ 1]$. Clear below it with $R_3 := R_3 + (-6)R_2$: column 3 becomes $4 - 6 = -2$ and the constant becomes $4 - 6 = -2$. Then $R_3 := -\tfrac12 R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Back substitution: $z = 1$, then $y + z = 1$ gives $y = 0$, then $x - 2y - z = 0$ gives $x = 1$. The solution is $(1, 0, 1)$.

---

# Lesson: recap
:: id=gaussian-elimination-3x3-recap minutes=5 title="Recap: 3×3 Gaussian elimination"

## Gaussian elimination in one minute
:: role=tutorial kp=gaussian-3x3

Work column by column. In each column make the pivot $1$ (scale its row), then clear the entries below it using the pivot's row. If a pivot position holds $0$, swap it with a lower row that has a non-zero entry in that column. When you reach a staircase of $1$s, back substitute from the bottom row up.

**Fresh example.** $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\ 2 & 2 & 5 & 21 \\ 1 & 2 & 3 & 13 \end{array}\right]$. Clearing column 1 gives rows $[0\ \ 0\ \ 3\ |\ 9]$ and $[0\ \ 1\ \ 2\ |\ 7]$. The second pivot is $0$, so swap rows 2 and 3, then scale row 3 by $\tfrac13$ to reach $z = 3$. Back substitution gives $y = 1$ and $x = 2$.
