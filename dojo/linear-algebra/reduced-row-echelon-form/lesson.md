---
topic: reduced-row-echelon-form
title: Reduced row echelon form
order: 180
kps:
  - key: rref
    title: "Gauss-Jordan elimination: reducing an augmented matrix to reduced row echelon form and reading the solution off it"
    prerequisites: [pivot-columns/pivot-columns, gaussian-elimination-3x3/gaussian-3x3, singular-systems-3x3/singular-3x3]
---

# Lesson: full
:: id=reduced-row-echelon-form-lesson minutes=26 title="Reduced row echelon form"

## Going one step further than echelon form
:: role=tutorial kp=rref

Gaussian elimination stops at row echelon form, where every pivot has zeros **below** it. Then we still have to do back substitution to find the unknowns. We can do that work with row operations instead, by also clearing the entries **above** each pivot. This is called **Gauss-Jordan elimination**, and its result is the **reduced row echelon form** (RREF).

A matrix is in reduced row echelon form when:

- it is in row echelon form,
- every pivot is equal to $1$, and
- every pivot is the **only** non-zero entry in its column.

For example, this matrix is in RREF:

$$\left[\begin{array}{ccc|c} 1 & 0 & 4 & 7 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

Its pivots are in columns $1$ and $2$. Column $3$ is not a pivot column, so the $4$ and the $-2$ in it may stay.

The reason for the extra work is that the system can be read off at once. In the matrix above, row 1 says $x + 4z = 7$ and row 2 says $y - 2z = 3$, so $x = 7 - 4z$ and $y = 3 + 2z$ with $z$ free. There is nothing left to substitute. Also, unlike row echelon form, the RREF of a matrix is **unique**: every correct reduction ends at the same matrix.

---

## Example: a 3×3 system that is already in echelon form
:: role=example kp=rref id=rref-sec1

Reduce the augmented matrix of the system below to RREF, and solve it.

$$\begin{cases} x + 2y - z = 4 \\ y + 3z = -5 \\ z = 2 \end{cases}$$

**Step 1: write the augmented matrix.** The system is already in echelon form, with three pivots equal to $1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\ 0 & 1 & 3 & -5 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

**Step 2: clear above the last pivot.** We work from the bottom pivot up, using each pivot row to remove the non-zero entries above it. The last pivot is the $1$ in row 3, column 3. Above it, row 2 has $3$, so $R_2 := R_2 + (-3)R_3$. The row becomes $[0\ \ 1\ \ 0\ |\ -11]$. Row 1 has $-1$, so $R_1 := R_1 + R_3$, which gives $[1\ \ 2\ \ 0\ |\ 6]$.

**Step 3: clear above the middle pivot.** The pivot of row 2 is the $1$ in column 2. Above it, row 1 has $2$, so $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 6 + 22] = [1\ \ 0\ \ 0\ |\ 28]$.

**Step 4: read the answer.** The matrix is now

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 28 \\ 0 & 1 & 0 & -11 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

and its rows say $x = 28$, $y = -11$, $z = 2$. We worked bottom to top for a reason: clearing above the *last* pivot first changes only the right-hand column in the rows above it, so it does not undo any zero we already made.

---

:: role=check kp=rref id=rref-lesson-check-1a
? Reduce the augmented matrix of this system to reduced row echelon form. Enter a $3 \times 4$ matrix.

$$\begin{cases} x - y + 2z = 3 \\ y + 2z = 1 \\ z = 2 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & 0 & 0 & -4 \\ 0 & 1 & 0 & -3 \\ 0 & 0 & 1 & 2 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 2 & 3 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 2 \end{array}\right]$. We clear above the pivots from the bottom up. With the pivot in row 3: $R_2 := R_2 + (-2)R_3$ gives $[0\ \ 1\ \ 0\ |\ -3]$, and $R_1 := R_1 + (-2)R_3$ gives $[1\ \ -1\ \ 0\ |\ -1]$.
**Step:** With the pivot in row 2: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 0\ |\ -4]$. The matrix is the one shown, and it reads $x = -4$, $y = -3$, $z = 2$.

---

:: role=check kp=rref id=rref-lesson-check-1b
? Reduce the augmented matrix of the system to reduced row echelon form, and solve it.

$$\begin{cases} x + 2y = 3 \\ y - 3z = 4 \\ z = -1 \end{cases}$$

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** 1
**Input:** $z =$
**Answer:** -1

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 0 & 3 \\ 0 & 1 & -3 & 4 \\ 0 & 0 & 1 & -1 \end{array}\right]$. Clear above the last pivot. Row 1 already has $0$ in column 3, so only row 2 needs work: $R_2 := R_2 + 3R_3$ gives $[0\ \ 1\ \ 0\ |\ 1]$.
**Step:** Clear above the middle pivot: $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 1]$. The matrix has $1$s on the diagonal and zeros elsewhere, so $x = 1$, $y = 1$, $z = -1$.

---

## Doing the whole reduction
:: role=tutorial kp=rref

Most systems do not start in echelon form. Then Gauss-Jordan elimination has two phases:

1. **Forward phase.** Do ordinary Gaussian elimination, making each pivot $1$ and clearing the entries below it, column by column (with row exchanges when a pivot position holds a $0$).
2. **Backward phase.** Start at the last pivot and clear the entries above it. Then move to the pivot to its left, and so on until the first pivot.

In the forward phase we work left to right and top to bottom. In the backward phase we work in the opposite direction, right to left and bottom to top. Each phase uses only the three row operations you already know: swap two rows, scale a row, add a multiple of one row to another.

---

## Example: from a general system to RREF
:: role=example kp=rref id=rref-sec2

Use Gauss-Jordan elimination to solve

$$\begin{cases} x + 2y + z = 3 \\ 2x + 3y - z = -2 \\ -x + y + 4z = 9 \end{cases}$$

**Step 1: forward phase, column 1.** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 2 & 3 & -1 & -2 \\ -1 & 1 & 4 & 9 \end{array}\right]$. The first pivot is already $1$. Clear below it: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ -3\ |\ -8]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 3\ \ 5\ |\ 12]$.

**Step 2: forward phase, column 2.** Make the second pivot $1$ with $R_2 := -R_2$, giving $[0\ \ 1\ \ 3\ |\ 8]$. Clear below it: $R_3 := R_3 + (-3)R_2$ gives $[0\ \ 0\ \ -4\ |\ -12]$.

**Step 3: forward phase, column 3.** Scale the last pivot with $R_3 := -\tfrac14 R_3$, giving $[0\ \ 0\ \ 1\ |\ 3]$. The matrix is now in echelon form with all pivots equal to $1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 1 & 3 & 8 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

**Step 4: backward phase.** Clear above the last pivot: $R_2 := R_2 + (-3)R_3$ gives $[0\ \ 1\ \ 0\ |\ -1]$, and $R_1 := R_1 + (-1)R_3$ gives $[1\ \ 2\ \ 0\ |\ 0]$. Then clear above the middle pivot: $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 2]$.

**Step 5: read and check.** The RREF has $1$s on the diagonal and the right-hand column $2, -1, 3$, so $x = 2$, $y = -1$, $z = 3$. Check in the second equation: $2(2) + 3(-1) - 3 = -2$ ✓.

---

:: role=check kp=rref id=rref-lesson-check-2a
? Use Gauss-Jordan elimination to solve the system.

$$\begin{cases} x + y + 2z = 1 \\ 2x + 3y + z = 7 \\ x - y + 3z = -4 \end{cases}$$

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** 2
**Input:** $z =$
**Answer:** -1

**Solution:**
**Step:** Forward phase: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ -3\ |\ 5]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -2\ \ 1\ |\ -5]$. Then $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ -5\ |\ 5]$, and $R_3 := -\tfrac15 R_3$ gives $[0\ \ 0\ \ 1\ |\ -1]$.
**Step:** Backward phase: $R_2 := R_2 + 3R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$, and $R_1 := R_1 + (-2)R_3$ gives $[1\ \ 1\ \ 0\ |\ 3]$. Finally $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 0\ |\ 1]$, so $x = 1$, $y = 2$, $z = -1$.

---

:: role=check kp=rref id=rref-lesson-check-2b
? Reduce the augmented matrix of the system to reduced row echelon form. Enter a $3 \times 4$ matrix.

$$\begin{cases} x - y + z = 2 \\ 3x - 2y + 4z = 9 \\ -2x + 3y + z = -1 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 5 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Forward phase: $R_2 := R_2 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ |\ 3]$, and $R_3 := R_3 + 2R_1$ gives $[0\ \ 1\ \ 3\ |\ 3]$. Then $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 2\ |\ 0]$, and $R_3 := \tfrac12 R_3$ gives $[0\ \ 0\ \ 1\ |\ 0]$.
**Step:** Backward phase: $R_2 := R_2 + (-1)R_3$ gives $[0\ \ 1\ \ 0\ |\ 3]$, and $R_1 := R_1 + (-1)R_3$ gives $[1\ \ -1\ \ 0\ |\ 2]$. Then $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 0\ |\ 5]$. The matrix is the one shown.

---

## When there are fewer than three pivots
:: role=tutorial kp=rref

If elimination leaves a zero row, the system has fewer pivots than unknowns. Gauss-Jordan elimination still works, with one change: **only the pivots get cleared**. A non-pivot column has no pivot to clear against, so the entries that sit in it above (or beside) a pivot row stay as they are.

The variables of the pivot columns are the **basic** variables, and the others are **free**. Each non-zero row of the RREF gives one equation with exactly one basic variable in it, so we solve it for that variable in terms of the free ones.

---

## Example: two pivots
:: role=example kp=rref id=rref-sec3

Solve the system, using Gauss-Jordan elimination.

$$\begin{cases} x + 2y - z = 4 \\ 2x + 5y - z = 9 \\ -x - 3y = -5 \end{cases}$$

**Step 1: forward phase.** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\ 2 & 5 & -1 & 9 \\ -1 & -3 & 0 & -5 \end{array}\right]$. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 1]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -1\ \ -1\ |\ -1]$. Then clear column 2: $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$.

**Step 2: find the pivots.** The pivots are in columns $1$ and $2$. Column 3 has no pivot, since row 3 is all zeros, so $x$ and $y$ are basic and $z$ is free.

**Step 3: backward phase.** We only clear above the pivots. The pivot in row 2 has $2$ above it, so $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ -3\ |\ 2]$. The $-3$ is in the non-pivot column, so it stays:

$$\left[\begin{array}{ccc|c} 1 & 0 & -3 & 2 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

**Step 4: read the general solution.** Row 1 says $x - 3z = 2$, so $x = 2 + 3z$. Row 2 says $y + z = 1$, so $y = 1 - z$. With $z$ free, the solutions are $(x, y, z) = (2 + 3z,\ 1 - z,\ z)$. Check with $z = 1$: $x = 5$, $y = 0$, and $5 + 0 - 1 = 4$ ✓.

---

:: role=check kp=rref id=rref-lesson-check-3a
? Use Gauss-Jordan elimination to find the general solution of the system. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

$$\begin{cases} x + y - 2z = 3 \\ 2x + 3y - z = 8 \\ 3x + 4y - 3z = 11 \end{cases}$$

**Input:** $x =$
**Answer:** 1+5z
**Input:** $y =$
**Answer:** 2-3z

**Solution:**
**Step:** Forward phase: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 3\ |\ 2]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ 3\ |\ 2]$. Then $R_3 := R_3 + (-1)R_2$ gives a zero row, so $z$ is free.
**Step:** Backward phase: $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ -5\ |\ 1]$. Row 1 says $x - 5z = 1$, so $x = 1 + 5z$. Row 2 says $y + 3z = 2$, so $y = 2 - 3z$.

---

:: role=check kp=rref id=rref-lesson-check-3b
? Reduce the augmented matrix of the system to reduced row echelon form. Enter a $3 \times 4$ matrix.

$$\begin{cases} x - 2y + z = 0 \\ 2x - 3y + 4z = 5 \\ -x + y - 3z = -5 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & 0 & 5 & 10 \\ 0 & 1 & 2 & 5 \\ 0 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Forward phase: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 2\ |\ 5]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -1\ \ -2\ |\ -5]$. Then $R_3 := R_3 + R_2$ gives a zero row. The pivots are in columns $1$ and $2$.
**Step:** Backward phase: $R_1 := R_1 + 2R_2$ gives $[1\ \ 0\ \ 5\ |\ 10]$. Column 3 is not a pivot column, so its entries stay. The matrix is the one shown.

---

## Example: one pivot
:: role=example kp=rref id=rref-sec4

Find the RREF of the system below, and solve it.

$$\begin{cases} 3x - 6y + 9z = 12 \\ -x + 2y - 3z = -4 \\ 2x - 4y + 6z = 8 \end{cases}$$

**Step 1: look for the pattern.** Each equation is a multiple of $x - 2y + 3z = 4$: the first is $3$ times it, the second is $-1$ times it, the third is $2$ times it. We expect a single pivot, and so two free variables.

**Step 2: forward phase.** The augmented matrix is $\left[\begin{array}{ccc|c} 3 & -6 & 9 & 12 \\ -1 & 2 & -3 & -4 \\ 2 & -4 & 6 & 8 \end{array}\right]$. Make the pivot $1$ with $R_1 := \tfrac13 R_1$, giving $[1\ \ -2\ \ 3\ |\ 4]$. Clear below it: $R_2 := R_2 + R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$.

**Step 3: backward phase.** There is only one pivot and nothing above it, so there is nothing to clear. The matrix is already in RREF:

$$\left[\begin{array}{ccc|c} 1 & -2 & 3 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

**Step 4: solve.** The only pivot is in column 1, so $x$ is basic and $y$, $z$ are free. Row 1 says $x - 2y + 3z = 4$, so $x = 4 + 2y - 3z$.

---

:: role=check kp=rref id=rref-lesson-check-4a
? Use Gauss-Jordan elimination to solve the system. The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

$$\begin{cases} x - 2y + 4z = 5 \\ -2x + 4y - 8z = -10 \\ 3x - 6y + 12z = 15 \end{cases}$$

**Answer:** 5+2y-4z

**Solution:**
**Step:** The pivot of row 1 is already $1$. $R_2 := R_2 + 2R_1$ gives a zero row, because $-2 + 2 = 0$, $4 - 4 = 0$, $-8 + 8 = 0$ and $-10 + 10 = 0$. $R_3 := R_3 + (-3)R_1$ gives a zero row too.
**Step:** One pivot, in column 1, so $x$ is basic. Row 1 says $x - 2y + 4z = 5$, so $x = 5 + 2y - 4z$.

---

:: role=check kp=rref id=rref-lesson-check-4b
? Reduce the augmented matrix of the system to reduced row echelon form. Enter a $3 \times 4$ matrix.

$$\begin{cases} -2x + 2y + 2z = 4 \\ x - y - z = -2 \\ 3x - 3y - 3z = -6 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & -1 & -1 & -2 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Make the first pivot $1$ with $R_1 := -\tfrac12 R_1$, giving $[1\ \ -1\ \ -1\ |\ -2]$. This is the same as row 2.
**Step:** $R_2 := R_2 + (-1)R_1$ gives a zero row, and $R_3 := R_3 + (-3)R_1$ gives a zero row. There is one pivot and nothing above it to clear, so this is the RREF.

---

# Lesson: recap
:: id=reduced-row-echelon-form-recap minutes=5 title="Recap: reduced row echelon form"

## Gauss-Jordan in one minute
:: role=tutorial kp=rref

RREF is echelon form where every pivot is $1$ and is the only non-zero entry of its column. To get there: first do the forward phase (make each pivot $1$ and clear **below** it, left to right), then the backward phase (clear **above** each pivot, from the last pivot back to the first). Only pivot columns get cleared. The RREF is unique, and the system can be read straight from it: basic variables from the pivot columns, free variables from the others.

**Fresh example.** $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 6 \\ 0 & 1 & 3 & 5 \\ 0 & 0 & 1 & 1 \end{array}\right]$. Backward phase: $R_2 := R_2 + (-3)R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$, $R_1 := R_1 + (-2)R_3$ gives $[1\ \ 1\ \ 0\ |\ 4]$, then $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 0\ |\ 2]$. So $(x, y, z) = (2, 2, 1)$.
