:: id=gaussian-3x3-01 kp=gaussian-3x3 d=3 section=gaussian-3x3-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(a) (also "Linear Algebra" #5(a)).** Solve the system by Gaussian elimination:

$$\begin{cases} x + y + 2z = 0 \\ 2x + 4y - 3z = 1 \\ 3x + 6y - 5z = 0 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -17 \\ 11 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Gaussian elimination works column by column. In each column it makes the pivot $1$, then clears the entries below it with a multiple of the pivot's row. The result is a staircase with $1$s on the diagonal, and back substitution then reads off $z$, $y$ and $x$ in that order. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 0 \\ 2 & 4 & -3 & 1 \\ 3 & 6 & -5 & 0 \end{array}\right]$.
**Step:** Column 1: the pivot is already $1$. Clear the $2$ with $R_2 := R_2 + (-2)R_1$, giving $[0\ \ 2\ \ -7\ |\ 1]$. Clear the $3$ with $R_3 := R_3 + (-3)R_1$, giving $[0\ \ 3\ \ -11\ |\ 0]$.
**Step:** Column 2: the pivot is $2$, so $R_2 := \tfrac12 R_2$ gives $\left[0\ \ 1\ \ -\tfrac72\ \middle|\ \tfrac12\right]$. Clear the $3$ below it with $R_3 := R_3 + (-3)R_2$: column 3 becomes $-11 + \tfrac{21}{2} = -\tfrac12$ and the constant becomes $0 - \tfrac32 = -\tfrac32$.
**Step:** Column 3: the pivot is $-\tfrac12$, so $R_3 := -2R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$. The staircase is $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 0 \\ 0 & 1 & -\tfrac72 & \tfrac12 \\ 0 & 0 & 1 & 3 \end{array}\right]$.
**Step:** Back substitution. The last row gives $z = 3$. The middle row $y - \tfrac72 z = \tfrac12$ gives $y = \tfrac12 + \tfrac{21}{2} = 11$. The first row $x + y + 2z = 0$ gives $x = -11 - 6 = -17$.
**Step:** Check in the second original equation: $2(-17) + 4(11) - 3(3) = -34 + 44 - 9 = 1$ ✓. Fractions appear because the pivot $2$ is not $1$. They are normal, and they cancel in the end.

---

:: id=gaussian-3x3-02 kp=gaussian-3x3 d=3 section=gaussian-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #29.** Solve the system by Gaussian elimination:

$$\begin{cases} x_1 + 2x_2 + x_3 = 1 \\ 2x_1 + 2x_2 + 8x_3 = -4 \\ x_1 - 2x_2 = 2 \end{cases}$$

Enter the solution as a column vector $(x_1, x_2, x_3)$.

**Answer:** \begin{pmatrix} 2 \\ 0 \\ -1 \end{pmatrix}

**Solution:**
**Step:** Write the augmented matrix and reduce it to row echelon form, with leading entries $1$ and zeros below them. Back substitution finishes the job. Note that $x_3$ is missing from the third equation, so its coefficient is $0$: the matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 1 \\ 2 & 2 & 8 & -4 \\ 1 & -2 & 0 & 2 \end{array}\right]$.
**Step:** Column 1: the pivot is $1$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -2\ \ 6\ |\ -6]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -4\ \ -1\ |\ 1]$.
**Step:** Column 2: make the pivot $1$ with $R_2 := -\tfrac12 R_2$, giving $[0\ \ 1\ \ -3\ |\ 3]$. Clear the $-4$ below with $R_3 := R_3 + 4R_2$: column 3 becomes $-1 - 12 = -13$ and the constant becomes $1 + 12 = 13$.
**Step:** Column 3: $R_3 := -\tfrac{1}{13}R_3$ gives $[0\ \ 0\ \ 1\ |\ -1]$.
**Step:** Back substitution: $x_3 = -1$. The middle row $x_2 - 3x_3 = 3$ gives $x_2 = 3 - 3 = 0$. The first row $x_1 + 2x_2 + x_3 = 1$ gives $x_1 = 1 - 0 + 1 = 2$.
**Step:** Check in the second equation: $2(2) + 2(0) + 8(-1) = 4 - 8 = -4$ ✓. The exam sheet may solve this with Gauss–Jordan elimination, which continues upward to clear above the pivots, but both routes reach the same solution.

---

:: id=gaussian-3x3-03 kp=gaussian-3x3 d=1 section=gaussian-3x3-sec1
? Consider the system

$$\begin{cases} x + 3y - 2z = 4 \\ y + 5z = -3 \\ 2x + 7y + 2z = 5 \end{cases}$$

Use the standard method of Gaussian elimination to reduce its augmented matrix to row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 3 & -2 & 4 \\ 0 & 1 & 5 & -3 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The standard method makes each pivot $1$ and clears the entries below it, one column at a time. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 0 & 1 & 5 & -3 \\ 2 & 7 & 2 & 5 \end{array}\right]$. Row 2 has no $x$ term, so its first entry is already $0$.
**Step:** Column 1: the pivot is already $1$ and row 2 already has a $0$ below it. Only the $2$ in row 3 needs clearing: $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 1\ \ 6\ |\ -3]$.
**Step:** Column 2: the pivot in row 2 is already $1$. Clear the $1$ below it with $R_3 := R_3 + (-1)R_2$: column 3 becomes $6 - 5 = 1$ and the constant becomes $-3 + 3 = 0$, so row 3 is $[0\ \ 0\ \ 1\ |\ 0]$.
**Step:** The last pivot is already $1$, so we are done. Skipping moves whose goal is already met is part of the method.

---

:: id=gaussian-3x3-04 kp=gaussian-3x3 d=2 section=gaussian-3x3-sec1
? Consider the augmented matrix

$$M = \left[\begin{array}{ccc|c} 1 & -2 & 3 & 9 \\ -1 & 3 & 0 & -4 \\ 2 & -5 & 5 & 17 \end{array}\right].$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the system. Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Reduce column by column to a staircase of $1$s, then use back substitution from the bottom row up. The first pivot is already $1$.
**Step:** Column 1: $R_2 := R_2 + R_1$ gives $[0\ \ 1\ \ 3\ |\ 5]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -1\ \ -1\ |\ -1]$.
**Step:** Column 2: row 2 already has pivot $1$. Clear the $-1$ below with $R_3 := R_3 + R_2$: column 3 becomes $-1 + 3 = 2$ and the constant becomes $-1 + 5 = 4$, so row 3 is $[0\ \ 0\ \ 2\ |\ 4]$.
**Step:** Column 3: $R_3 := \tfrac12 R_3$ gives $[0\ \ 0\ \ 1\ |\ 2]$. The echelon form is $\left[\begin{array}{ccc|c} 1 & -2 & 3 & 9 \\ 0 & 1 & 3 & 5 \\ 0 & 0 & 1 & 2 \end{array}\right]$.
**Step:** Back substitution: $z = 2$, then $y + 3z = 5$ gives $y = -1$, then $x - 2y + 3z = 9$ gives $x = 9 - 2 - 6 = 1$. Check in the original third row: $2(1) - 5(-1) + 5(2) = 17$ ✓.

---

:: id=gaussian-3x3-05 kp=gaussian-3x3 d=2 section=gaussian-3x3-sec1
? Solve the system by Gaussian elimination:

$$\begin{cases} x + y = 2 \\ -x - 2y - z = -3 \\ -3x - y = -6 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Put the coefficients in an augmented matrix, writing $0$ for any unknown that is missing from an equation. The first equation has no $z$ and the third has no $z$ either, so the matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 0 & 2 \\ -1 & -2 & -1 & -3 \\ -3 & -1 & 0 & -6 \end{array}\right]$.
**Step:** Column 1: $R_2 := R_2 + R_1$ gives $[0\ \ -1\ \ -1\ |\ -1]$, and $R_3 := R_3 + 3R_1$ gives $[0\ \ 2\ \ 0\ |\ 0]$.
**Step:** Column 2: make the pivot $1$ with $R_2 := -R_2$, giving $[0\ \ 1\ \ 1\ |\ 1]$. Clear the $2$ below it with $R_3 := R_3 + (-2)R_2$: column 3 becomes $0 - 2 = -2$ and the constant becomes $0 - 2 = -2$.
**Step:** Column 3: $R_3 := -\tfrac12 R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Back substitution: $z = 1$, then $y + z = 1$ gives $y = 0$, then $x + y = 2$ gives $x = 2$. Check in the second equation: $-2 - 0 - 1 = -3$ ✓.

---

:: id=gaussian-3x3-06 kp=gaussian-3x3 d=2 section=gaussian-3x3-sec1
? Use the standard method of Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} -x + 2y = 0 \\ -x + y + z = 4 \\ -x - 2y - z = 1 \end{cases}$$

to row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 0 & 0 \\ 0 & 1 & -1 & -4 \\ 0 & 0 & 1 & 3 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} -1 & 2 & 0 & 0 \\ -1 & 1 & 1 & 4 \\ -1 & -2 & -1 & 1 \end{array}\right]$. The first pivot is $-1$, not $1$, so the first move is to scale row 1.
**Step:** Column 1: $R_1 := -R_1$ gives $[1\ \ -2\ \ 0\ |\ 0]$. Then $R_2 := R_2 + R_1$ gives $[0\ \ -1\ \ 1\ |\ 4]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -4\ \ -1\ |\ 1]$.
**Step:** Column 2: $R_2 := -R_2$ gives $[0\ \ 1\ \ -1\ |\ -4]$. Clear the $-4$ below it with $R_3 := R_3 + 4R_2$: column 3 becomes $-1 - 4 = -5$ and the constant becomes $1 - 16 = -15$.
**Step:** Column 3: $R_3 := -\tfrac15 R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$. The echelon form has $1$s on the diagonal, as the matrix above shows.

---

:: id=gaussian-3x3-07 kp=gaussian-3x3 d=2 section=gaussian-3x3-sec2
? Use the standard method of Gaussian elimination, including a row exchange if you need one, to solve

$$\begin{cases} x - 2z = -1 \\ x - z = 1 \\ y - 3z = -9 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 3 \\ -3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** A pivot cannot be $0$. If clearing a column leaves a $0$ where the next pivot should be, swap that row with a lower row that has a non-zero entry in the column. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 0 & -2 & -1 \\ 1 & 0 & -1 & 1 \\ 0 & 1 & -3 & -9 \end{array}\right]$.
**Step:** Column 1: the pivot is $1$. $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 0\ \ 1\ |\ 2]$. Row 3 already has a $0$ in column 1.
**Step:** Column 2: the entry in row 2, column 2 is $0$, but row 3 has $1$ there. Swap $R_2 \leftrightarrow R_3$:
$$\left[\begin{array}{ccc|c} 1 & 0 & -2 & -1 \\ 0 & 1 & -3 & -9 \\ 0 & 0 & 1 & 2 \end{array}\right]$$
This is already a staircase of $1$s, so no more moves are needed.
**Step:** Back substitution: $z = 2$, then $y - 3z = -9$ gives $y = -3$, then $x - 2z = -1$ gives $x = 3$. Check in the second original equation: $3 - 2 = 1$ ✓.

---

:: id=gaussian-3x3-08 kp=gaussian-3x3 d=3 section=gaussian-3x3-sec2
? Use the standard method of Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} x - 2y - 3z = -16 \\ x - 2y + 2z = -1 \\ y + 3z = 12 \end{cases}$$

to row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & -3 & -16 \\ 0 & 1 & 3 & 12 \\ 0 & 0 & 1 & 3 \end{pmatrix}

**Solution:**
**Step:** Recall that when a pivot position holds $0$, we swap in a lower row with a non-zero entry in that column. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -2 & -3 & -16 \\ 1 & -2 & 2 & -1 \\ 0 & 1 & 3 & 12 \end{array}\right]$.
**Step:** Column 1: the pivot is $1$. Row 3 already has $0$ below it. $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 0\ \ 5\ |\ 15]$, because $-2 + 2 = 0$, $2 + 3 = 5$ and $-1 + 16 = 15$.
**Step:** Column 2: row 2 now has $0$ where the pivot should be, and row 3 has $1$. Swap $R_2 \leftrightarrow R_3$. Row 2 is now $[0\ \ 1\ \ 3\ |\ 12]$, with pivot $1$ and a $0$ below it.
**Step:** Column 3: row 3 is $[0\ \ 0\ \ 5\ |\ 15]$, so $R_3 := \tfrac15 R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$.
**Step:** The result matches the matrix above. Row echelon form is not unique in general, but the standard method fixes one answer, so we follow its order: scale, clear, and swap only when the pivot is $0$. Check by back substitution: $z = 3$, $y = 12 - 9 = 3$, $x = -16 + 6 + 9 = -1$, and in the second original equation $-1 - 6 + 6 = -1$ ✓.

---

:: id=gaussian-3x3-09 kp=gaussian-3x3 d=3 section=gaussian-3x3-sec2
? Consider the augmented matrix

$$M = \left[\begin{array}{ccc|c} 1 & 3 & 1 & 4 \\ 0 & 0 & 1 & 0 \\ 2 & -1 & 2 & -6 \end{array}\right].$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then solve the system. Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -2 \\ 2 \\ 0 \end{pmatrix}

**Solution:**
**Step:** Row 2 already has a $0$ in column 1, and its second entry is also $0$, so we should expect trouble at the second pivot. We begin with column 1, whose pivot is $1$.
**Step:** Column 1: row 2 needs no clearing. $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -7\ \ 0\ |\ -14]$, because $-1 - 6 = -7$, $2 - 2 = 0$ and $-6 - 8 = -14$.
**Step:** Column 2: row 2 has $0$ in the pivot position, and row 3 has $-7$. Swap $R_2 \leftrightarrow R_3$, then scale with $R_2 := -\tfrac17 R_2$ to get $[0\ \ 1\ \ 0\ |\ 2]$. The matrix is now $\left[\begin{array}{ccc|c} 1 & 3 & 1 & 4 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & 0 \end{array}\right]$, and the third pivot is already $1$.
**Step:** Back substitution: $z = 0$, then $y = 2$, then $x + 3y + z = 4$ gives $x = 4 - 6 - 0 = -2$.
**Step:** Check in the third original row: $2(-2) - 2 + 2(0) = -6$ ✓.

---

:: id=gaussian-3x3-10 kp=gaussian-3x3 d=4 section=gaussian-3x3-sec1
? Solve the system by Gaussian elimination:

$$\begin{cases} 2x + 3y - 3z = -6 \\ -2x + 3y + z = 18 \\ -3x - y + 3z = 15 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -3 \\ 3 \\ 3 \end{pmatrix}

**Solution:**
**Step:** The method is the same as with small pivots, but here the pivots are not $1$ and fractions will appear. Fractions are not a sign of a mistake. Work with them carefully, one row at a time. The augmented matrix is $\left[\begin{array}{ccc|c} 2 & 3 & -3 & -6 \\ -2 & 3 & 1 & 18 \\ -3 & -1 & 3 & 15 \end{array}\right]$.
**Step:** Column 1: $R_1 := \tfrac12 R_1$ gives $\left[1\ \ \tfrac32\ \ -\tfrac32\ \middle|\ -3\right]$. Then $R_2 := R_2 + 2R_1$ gives $[0\ \ 6\ \ -2\ |\ 12]$, and $R_3 := R_3 + 3R_1$ gives $\left[0\ \ \tfrac72\ \ -\tfrac32\ \middle|\ 6\right]$, since $-1 + \tfrac92 = \tfrac72$, $3 - \tfrac92 = -\tfrac32$ and $15 - 9 = 6$.
**Step:** Column 2: $R_2 := \tfrac16 R_2$ gives $\left[0\ \ 1\ \ -\tfrac13\ \middle|\ 2\right]$. Clear the $\tfrac72$ below it with $R_3 := R_3 + \left(-\tfrac72\right)R_2$. Column 3 becomes $-\tfrac32 + \tfrac76 = -\tfrac13$ and the constant becomes $6 - 7 = -1$.
**Step:** Column 3: $R_3 := -3R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$. The echelon form is $\left[\begin{array}{ccc|c} 1 & \tfrac32 & -\tfrac32 & -3 \\ 0 & 1 & -\tfrac13 & 2 \\ 0 & 0 & 1 & 3 \end{array}\right]$.
**Step:** Back substitution: $z = 3$. Then $y - \tfrac13 z = 2$ gives $y = 3$. Then $x + \tfrac32 y - \tfrac32 z = -3$ gives $x = -3 - \tfrac92 + \tfrac92 = -3$.
**Step:** Check in the third original equation: $-3(-3) - 3 + 3(3) = 9 - 3 + 9 = 15$ ✓. A good habit is to check in an equation that you did not use for the last step.

---

:: id=gaussian-3x3-11 kp=gaussian-3x3 d=4 section=gaussian-3x3-sec2
? Solve the system by Gaussian elimination, using a row exchange where it is needed:

$$\begin{cases} 3x - 3y - 2z = 11 \\ -2x + 2y - 2z = -4 \\ y + 2z = -2 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 3 \\ 0 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The method scales, clears below, and swaps only when a pivot position holds $0$. Because the leading coefficient $3$ is not $1$, fractions will appear before the zero does. The augmented matrix is $\left[\begin{array}{ccc|c} 3 & -3 & -2 & 11 \\ -2 & 2 & -2 & -4 \\ 0 & 1 & 2 & -2 \end{array}\right]$.
**Step:** Column 1: $R_1 := \tfrac13 R_1$ gives $\left[1\ \ -1\ \ -\tfrac23\ \middle|\ \tfrac{11}{3}\right]$. Clear the $-2$ with $R_2 := R_2 + 2R_1$: column 2 becomes $2 - 2 = 0$, column 3 becomes $-2 - \tfrac43 = -\tfrac{10}{3}$ and the constant becomes $-4 + \tfrac{22}{3} = \tfrac{10}{3}$. Row 3 already has $0$ in column 1.
**Step:** Column 2: row 2 now has $0$ in the pivot position, and row 3 has $1$. Swap $R_2 \leftrightarrow R_3$. Row 2 is $[0\ \ 1\ \ 2\ |\ -2]$, which already has pivot $1$, and row 3 is $\left[0\ \ 0\ \ -\tfrac{10}{3}\ \middle|\ \tfrac{10}{3}\right]$.
**Step:** Column 3: $R_3 := -\tfrac{3}{10}R_3$ gives $[0\ \ 0\ \ 1\ |\ -1]$.
**Step:** Back substitution: $z = -1$. Then $y + 2z = -2$ gives $y = 0$. Then $x - y - \tfrac23 z = \tfrac{11}{3}$ gives $x = \tfrac{11}{3} - \tfrac23 = 3$.
**Step:** Check in the first original equation: $3(3) - 3(0) - 2(-1) = 11$ ✓.

---

:: id=gaussian-3x3-12 kp=gaussian-3x3 d=5 section=gaussian-3x3-sec3
? Solve the system by Gaussian elimination:

$$\begin{cases} 3z = 3 \\ x + 2z = 3 \\ 3x + y + 2z = 2 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ -3 \\ 1 \end{pmatrix}

**Solution:**
**Step:** A pivot cannot be $0$, so whenever the position for the next pivot holds $0$ we swap in a lower row that has a non-zero entry in that column. This system needs a swap twice. The augmented matrix is $\left[\begin{array}{ccc|c} 0 & 0 & 3 & 3 \\ 1 & 0 & 2 & 3 \\ 3 & 1 & 2 & 2 \end{array}\right]$.
**Step:** Column 1: the top-left entry is $0$. Row 2 has a $1$ in column 1, so swap $R_1 \leftrightarrow R_2$. Row 1 is now $[1\ \ 0\ \ 2\ |\ 3]$. Row 2 (the old row 1) already has $0$ in column 1. Clear the $3$ in row 3 with $R_3 := R_3 + (-3)R_1$, giving $[0\ \ 1\ \ -4\ |\ -7]$.
**Step:** Column 2: row 2 is $[0\ \ 0\ \ 3\ |\ 3]$, so its entry in column 2 is $0$, and row 3 has $1$. Swap $R_2 \leftrightarrow R_3$:
$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & 3 \\ 0 & 1 & -4 & -7 \\ 0 & 0 & 3 & 3 \end{array}\right]$$
**Step:** Column 3: $R_3 := \tfrac13 R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Back substitution: $z = 1$. Then $y - 4z = -7$ gives $y = -3$. Then $x + 2z = 3$ gives $x = 1$.
**Step:** Check in the third original equation: $3(1) + (-3) + 2(1) = 2$ ✓. Row exchanges never change the solution set, because they only change the order in which the equations are written.
