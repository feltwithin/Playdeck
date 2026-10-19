---
topic: gaussian-elimination-2x2
title: Solving 2×2 systems by Gaussian elimination
order: 140
kps:
  - key: gaussian-2x2
    title: "Reducing a 2×2 augmented matrix to row echelon form and solving the system"
    prerequisites: [elementary-row-operations/choose-row-operation, back-substitution/back-substitution]
---

# Lesson: full
:: id=gaussian-elimination-2x2-lesson minutes=22 title="Solving 2×2 systems by Gaussian elimination"

## The three steps of the method
:: role=tutorial kp=gaussian-2x2

We can already solve a system whose augmented matrix is in row echelon form, by back substitution. **Gaussian elimination** is the routine that uses elementary row operations to bring any augmented matrix into that form. For a $2 \times 2$ system $\left[\begin{array}{cc|c} a & b & c \\ d & e & f \end{array}\right]$ it takes three moves:

1. **Make the first leading entry $1$.** Scale row 1 with $R_1 := \dfrac1a R_1$. (The entry $a$ is called the first **pivot**.)
2. **Make the entry below it $0$.** Use $R_2 := R_2 + (-d')R_1$, where $d'$ is the entry now in the lower-left corner. Row 1 now has a $1$ in column 1, so this multiplier cancels that corner entry exactly.
3. **Make the second leading entry $1$.** Scale row 2 with $R_2 := \dfrac1{e'}R_2$, where $e'$ is the entry now in the second column of row 2.

The result has the shape $\left[\begin{array}{cc|c} 1 & * & * \\ 0 & 1 & * \end{array}\right]$. Read it as two equations: the last one gives $y$ directly, and back substitution gives $x$.

Row echelon form is not unique. After step 2 the matrix is already in echelon form, and step 3 is an extra tidy-up. We do it anyway because a leading $1$ makes back substitution simpler. If an entry is already $1$ or $0$, skip that move.

---

## Example: reducing and solving
:: role=example kp=gaussian-2x2 id=gaussian-2x2-sec1

Reduce $M = \left[\begin{array}{cc|c} 2 & -4 & 6 \\ 3 & 1 & 16 \end{array}\right]$ to row echelon form, then solve the system it represents in $x, y$.

**Step 1: make the first pivot 1.** The pivot is $2$, so use $R_1 := \dfrac12 R_1$. Every entry of row 1 is halved, including $6$:

$$\left[\begin{array}{cc|c} 1 & -2 & 3 \\ 3 & 1 & 16 \end{array}\right]$$

**Step 2: clear the entry below it.** The lower-left entry is $3$, so use $R_2 := R_2 + (-3)R_1$. In column 2: $1 + (-3)(-2) = 7$. After the bar: $16 + (-3)(3) = 7$.

$$\left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 7 & 7 \end{array}\right]$$

**Step 3: make the second pivot 1.** Use $R_2 := \dfrac17 R_2$:

$$\left[\begin{array}{cc|c} 1 & -2 & 3 \\ 0 & 1 & 1 \end{array}\right]$$

**Step 4: back substitution.** The system is $x - 2y = 3$ and $y = 1$. The last equation gives $y = 1$. Then $x - 2(1) = 3$, so $x = 5$.

**Step 5: check.** In the original system $2x - 4y = 6$ and $3x + y = 16$: $2(5) - 4(1) = 6$ ✓ and $3(5) + 1 = 16$ ✓. The solution is $x = 5$, $y = 1$.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-1a
? Use the standard method of Gaussian elimination (leading entries equal to $1$) to reduce

$$\left[\begin{array}{cc|c} 3 & -3 & 9 \\ 1 & 2 & -3 \end{array}\right]$$

to row echelon form. Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -1 & 3 \\ 0 & 1 & -2 \end{pmatrix}

**Solution:**
**Step:** The first pivot is $3$, so $R_1 := \tfrac13 R_1$ gives $[1\ \ -1\ |\ 3]$. The lower-left entry is $1$, so $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 3\ |\ -6]$, since $2 - (-1) = 3$ and $-3 - 3 = -6$.
**Step:** The second pivot is $3$, so $R_2 := \tfrac13 R_2$ gives $[0\ \ 1\ |\ -2]$. The matrix is $\left[\begin{array}{cc|c} 1 & -1 & 3 \\ 0 & 1 & -2 \end{array}\right]$.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-1b
? Reduce $\left[\begin{array}{cc|c} 1 & 3 & -3 \\ 2 & 5 & -4 \end{array}\right]$ to row echelon form, then solve. Enter the solution as a column vector $(x, y)$.

**Answer:** \begin{pmatrix} 3 \\ -2 \end{pmatrix}

**Solution:**
**Step:** The first pivot is already $1$, so skip step 1. Clear the $2$ with $R_2 := R_2 + (-2)R_1$: column 2 becomes $5 - 6 = -1$ and the constant becomes $-4 + 6 = 2$, giving $[0\ \ -1\ |\ 2]$.
**Step:** Make the second pivot $1$ with $R_2 := (-1)R_2$, giving $[0\ \ 1\ |\ -2]$. So $y = -2$.
**Step:** Back substitute into $x + 3y = -3$: $x + 3(-2) = -3$, so $x = 3$. The solution is $(3, -2)$.

---

## Example: a system given as equations
:: role=example kp=gaussian-2x2 id=gaussian-2x2-sec2

Solve the system by Gaussian elimination:

$$\begin{cases} -x + 4y = 6 \\ 3x - 5y = -4 \end{cases}$$

**Step 1: write the augmented matrix.** The coefficients go left of the bar and the right-hand sides right of it:

$$\left[\begin{array}{cc|c} -1 & 4 & 6 \\ 3 & -5 & -4 \end{array}\right]$$

**Step 2: make the first pivot 1.** The pivot is $-1$, so use $R_1 := (-1)R_1$. Multiplying by $-1$ flips the sign of every entry:

$$\left[\begin{array}{cc|c} 1 & -4 & -6 \\ 3 & -5 & -4 \end{array}\right]$$

**Step 3: clear below it.** $R_2 := R_2 + (-3)R_1$ gives $-5 + (-3)(-4) = 7$ and $-4 + (-3)(-6) = 14$:

$$\left[\begin{array}{cc|c} 1 & -4 & -6 \\ 0 & 7 & 14 \end{array}\right]$$

**Step 4: make the second pivot 1.** $R_2 := \dfrac17 R_2$ gives $[0\ \ 1\ |\ 2]$.

**Step 5: back substitution and check.** From $y = 2$: $x - 4(2) = -6$, so $x = 2$. In the original equations: $-2 + 8 = 6$ ✓ and $6 - 10 = -4$ ✓. The solution is $x = 2$, $y = 2$.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-2a
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} -2x + 6y = -10 \\ 3x - y = -1 \end{cases}$$

to row echelon form with leading entries $1$. Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -3 & 5 \\ 0 & 1 & -2 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} -2 & 6 & -10 \\ 3 & -1 & -1 \end{array}\right]$. Make the first pivot $1$ with $R_1 := -\tfrac12 R_1$, giving $[1\ \ -3\ |\ 5]$.
**Step:** Clear the $3$ with $R_2 := R_2 + (-3)R_1$: $-1 + 9 = 8$ and $-1 - 15 = -16$, so row 2 is $[0\ \ 8\ |\ -16]$. Then $R_2 := \tfrac18 R_2$ gives $[0\ \ 1\ |\ -2]$.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-2b
? Solve by Gaussian elimination, and enter the solution as a column vector $(x, y)$:

$$\begin{cases} x - 4y = -5 \\ -3x + 5y = 1 \end{cases}$$

**Answer:** \begin{pmatrix} 3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 1 & -4 & -5 \\ -3 & 5 & 1 \end{array}\right]$ and the first pivot is already $1$. To clear $-3$ use $R_2 := R_2 + 3R_1$: $5 + 3(-4) = -7$ and $1 + 3(-5) = -14$, so row 2 is $[0\ \ -7\ |\ -14]$.
**Step:** $R_2 := -\tfrac17 R_2$ gives $[0\ \ 1\ |\ 2]$, so $y = 2$. Then $x - 4(2) = -5$ gives $x = 3$. Check in the second equation: $-9 + 10 = 1$ ✓.

---

## When the first entry is zero
:: role=tutorial kp=gaussian-2x2

Step 1 needs a nonzero first pivot, because we cannot scale $0$ into $1$. If the entry in the top-left corner is $0$, swap the two rows first, $R_1 \leftrightarrow R_2$, and then carry on as usual. Often the swap also makes the next move unnecessary, since the entry below the new pivot is then $0$ already.

---

## Example: a zero in the corner
:: role=example kp=gaussian-2x2 id=gaussian-2x2-sec3

Solve $\begin{cases} 2y = 6 \\ x - y = 1 \end{cases}$ by Gaussian elimination.

**Step 1: write the augmented matrix.** The first equation has no $x$, so its coefficient is $0$:

$$\left[\begin{array}{cc|c} 0 & 2 & 6 \\ 1 & -1 & 1 \end{array}\right]$$

**Step 2: fix the corner.** The top-left entry is $0$, so scaling cannot make it $1$. Swap the rows with $R_1 \leftrightarrow R_2$:

$$\left[\begin{array}{cc|c} 1 & -1 & 1 \\ 0 & 2 & 6 \end{array}\right]$$

**Step 3: the rest is quick.** The pivot is now $1$ and the entry below it is already $0$, so skip steps 1 and 2 of the method. Make the second pivot $1$ with $R_2 := \tfrac12 R_2$, giving $[0\ \ 1\ |\ 3]$.

**Step 4: back substitution.** $y = 3$, then $x - 3 = 1$, so $x = 4$. Check: $2(3) = 6$ ✓ and $4 - 3 = 1$ ✓.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-3a
? Solve $\begin{cases} 4y = 8 \\ x + y = 5 \end{cases}$ by Gaussian elimination. Enter the solution as a column vector $(x, y)$.

**Answer:** \begin{pmatrix} 3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 0 & 4 & 8 \\ 1 & 1 & 5 \end{array}\right]$. The corner is $0$, so swap: $R_1 \leftrightarrow R_2$ gives $\left[\begin{array}{cc|c} 1 & 1 & 5 \\ 0 & 4 & 8 \end{array}\right]$.
**Step:** $R_2 := \tfrac14 R_2$ gives $[0\ \ 1\ |\ 2]$, so $y = 2$. Then $x + 2 = 5$ gives $x = 3$.

---

:: role=check kp=gaussian-2x2 id=gaussian-2x2-lesson-check-3b
? Solve $\begin{cases} -3y = 9 \\ 2x + 5y = 1 \end{cases}$ by Gaussian elimination. Enter the solution as a column vector $(x, y)$.

**Answer:** \begin{pmatrix} 8 \\ -3 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 0 & -3 & 9 \\ 2 & 5 & 1 \end{array}\right]$, with $0$ in the corner. Swap the rows, then scale: $R_1 := \tfrac12 R_1$ gives $\left[\begin{array}{cc|c} 1 & \tfrac52 & \tfrac12 \\ 0 & -3 & 9 \end{array}\right]$.
**Step:** $R_2 := -\tfrac13 R_2$ gives $[0\ \ 1\ |\ -3]$, so $y = -3$. Then $x + \tfrac52(-3) = \tfrac12$, so $x = \tfrac12 + \tfrac{15}{2} = 8$.

---

# Lesson: recap
:: id=gaussian-elimination-2x2-recap minutes=5 title="Recap: Gaussian elimination for 2×2 systems"

## Gaussian elimination in one minute
:: role=tutorial kp=gaussian-2x2

Write the augmented matrix. If the top-left entry is $0$, swap the rows. Then: scale row 1 to make its leading entry $1$; add a multiple of row 1 to row 2 to make the entry below it $0$; scale row 2 to make its leading entry $1$. Read the last row for $y$ and back-substitute for $x$.

**Fresh example.** $\left[\begin{array}{cc|c} 1 & 2 & 7 \\ 3 & 5 & 18 \end{array}\right] \to \left[\begin{array}{cc|c} 1 & 2 & 7 \\ 0 & -1 & -3 \end{array}\right] \to \left[\begin{array}{cc|c} 1 & 2 & 7 \\ 0 & 1 & 3 \end{array}\right]$, so $y = 3$ and $x = 7 - 6 = 1$.
