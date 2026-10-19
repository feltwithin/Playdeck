:: id=gaussian-nxm-01 kp=gaussian-nxm d=1 section=gaussian-nxm-sec1
? Consider the system of linear equations

$$\begin{cases} x + y + 2z = 9 \\ 3x + y + 2z = 13 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 2
**Input:** $y =$
**Answer:** 7-2z

**Solution:**
**Step:** Two equations and three unknowns give a $2 \times 4$ augmented matrix, $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 9 \\ 3 & 1 & 2 & 13 \end{array}\right]$. Gauss-Jordan elimination reduces it in two phases: clear below the pivots, then clear above them.
**Step:** Forward phase: the first pivot is $1$. $R_2 := R_2 + (-3)R_1$ gives $[0\ \ -2\ \ -4\ |\ -14]$. Scale the second pivot with $R_2 := -\tfrac12 R_2$, giving $[0\ \ 1\ \ 2\ |\ 7]$.
**Step:** Backward phase: $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 0\ |\ 2]$. The RREF is $\left[\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 1 & 2 & 7 \end{array}\right]$, with pivots in columns $1$ and $2$, so $z$ is free.
**Step:** Row 1 says $x = 2$. Row 2 says $y + 2z = 7$, so $y = 7 - 2z$. Check with $z = 1$: $x = 2$, $y = 5$, and $2 + 5 + 2 = 9$ ✓.

---

:: id=gaussian-nxm-02 kp=gaussian-nxm d=1 section=gaussian-nxm-sec1
? Consider the system of linear equations

$$\begin{cases} x + 2z = -3 \\ x + y = 1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** -3-2z
**Input:** $y =$
**Answer:** 4+2z

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 0 & 2 & -3 \\ 1 & 1 & 0 & 1 \end{array}\right]$. The first pivot is already $1$, and there is a $1$ below it to clear.
**Step:** Forward phase: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 1\ \ -2\ |\ 4]$. The second pivot is $1$ already, and there is nothing above it to clear in column 2, so this is the RREF.
**Step:** The pivots are in columns $1$ and $2$, so $z$ is free. Row 1 says $x + 2z = -3$, so $x = -3 - 2z$. Row 2 says $y - 2z = 4$, so $y = 4 + 2z$. Check: $x + y = 1$ ✓.

---

:: id=gaussian-nxm-03 kp=gaussian-nxm d=3 section=gaussian-nxm-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(e) (also "Linear Algebra" #5(e)).** Solve the system with four equations in the unknowns $I_1, I_2, I_3, I_4$:

$$\begin{cases} 2I_1 - I_2 + 3I_3 + 4I_4 = 9 \\ I_1 - 2I_3 + 7I_4 = 11 \\ 3I_1 - 3I_2 + I_3 + 5I_4 = 8 \\ 2I_1 + I_2 + 4I_3 + 4I_4 = 10 \end{cases}$$

**Input:** $I_1 =$
**Answer:** -1
**Input:** $I_2 =$
**Answer:** 0
**Input:** $I_3 =$
**Answer:** 1
**Input:** $I_4 =$
**Answer:** 2

**Solution:**
**Step:** The augmented matrix is $4 \times 5$. To keep the numbers small, first swap $R_1 \leftrightarrow R_2$, so the top row is $[1\ \ 0\ \ -2\ \ 7\ |\ 11]$, which has a pivot $1$.
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ 7\ \ -10\ |\ -13]$, $R_3 := R_3 + (-3)R_1$ gives $[0\ \ -3\ \ 7\ \ -16\ |\ -25]$, and $R_4 := R_4 + (-2)R_1$ gives $[0\ \ 1\ \ 8\ \ -10\ |\ -12]$.
**Step:** Column 2: $R_2 := -R_2$ gives $[0\ \ 1\ \ -7\ \ 10\ |\ 13]$. Then $R_3 := R_3 + 3R_2$ gives $[0\ \ 0\ \ -14\ \ 14\ |\ 14]$, and $R_4 := R_4 + (-1)R_2$ gives $[0\ \ 0\ \ 15\ \ -20\ |\ -25]$.
**Step:** Column 3: $R_3 := -\tfrac1{14}R_3$ gives $[0\ \ 0\ \ 1\ \ -1\ |\ -1]$. Then $R_4 := R_4 + (-15)R_3$ gives $[0\ \ 0\ \ 0\ \ -5\ |\ -10]$, and $R_4 := -\tfrac15 R_4$ gives $[0\ \ 0\ \ 0\ \ 1\ |\ 2]$. There are four pivots, so there are no free variables.
**Step:** Backward phase. With the pivot in row 4: $R_3 := R_3 + R_4$ gives $[0\ \ 0\ \ 1\ \ 0\ |\ 1]$, $R_2 := R_2 + (-10)R_4$ gives $[0\ \ 1\ \ -7\ \ 0\ |\ -7]$, and $R_1 := R_1 + (-7)R_4$ gives $[1\ \ 0\ \ -2\ \ 0\ |\ -3]$. With the pivot in row 3: $R_2 := R_2 + 7R_3$ gives $[0\ \ 1\ \ 0\ \ 0\ |\ 0]$, and $R_1 := R_1 + 2R_3$ gives $[1\ \ 0\ \ 0\ \ 0\ |\ -1]$.
**Step:** So $(I_1, I_2, I_3, I_4) = (-1, 0, 1, 2)$. Check in the last equation: $2(-1) + 0 + 4(1) + 4(2) = 10$ ✓.

---

:: id=gaussian-nxm-04 kp=gaussian-nxm d=3 section=gaussian-nxm-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(f) (also "Linear Algebra" #5(f)).** Solve the system in the unknowns $u, v, w, z$:

$$\begin{cases} 2u - v = 0 \\ -u + 2v - w = 0 \\ -v + 2w - z = 0 \\ -w + 2z = 5 \end{cases}$$

**Input:** $u =$
**Answer:** 1
**Input:** $v =$
**Answer:** 2
**Input:** $w =$
**Answer:** 3
**Input:** $z =$
**Answer:** 4

**Solution:**
**Step:** This system has a banded shape: each equation involves only neighbouring unknowns, so each column has few non-zero entries below the pivot. The augmented matrix is $\left[\begin{array}{cccc|c} 2 & -1 & 0 & 0 & 0 \\ -1 & 2 & -1 & 0 & 0 \\ 0 & -1 & 2 & -1 & 0 \\ 0 & 0 & -1 & 2 & 5 \end{array}\right]$.
**Step:** Column 1: $R_1 := \tfrac12 R_1$ gives $\left[1\ \ -\tfrac12\ \ 0\ \ 0\ |\ 0\right]$. Then $R_2 := R_2 + R_1$ gives $\left[0\ \ \tfrac32\ \ -1\ \ 0\ |\ 0\right]$.
**Step:** Column 2: $R_2 := \tfrac23 R_2$ gives $\left[0\ \ 1\ \ -\tfrac23\ \ 0\ |\ 0\right]$. Then $R_3 := R_3 + R_2$ gives $\left[0\ \ 0\ \ \tfrac43\ \ -1\ |\ 0\right]$.
**Step:** Column 3: $R_3 := \tfrac34 R_3$ gives $\left[0\ \ 0\ \ 1\ \ -\tfrac34\ |\ 0\right]$. Then $R_4 := R_4 + R_3$ gives $\left[0\ \ 0\ \ 0\ \ \tfrac54\ |\ 5\right]$, and $R_4 := \tfrac45 R_4$ gives $[0\ \ 0\ \ 0\ \ 1\ |\ 4]$.
**Step:** Backward phase: $R_3 := R_3 + \tfrac34 R_4$ gives $[0\ \ 0\ \ 1\ \ 0\ |\ 3]$. Then $R_2 := R_2 + \tfrac23 R_3$ gives $[0\ \ 1\ \ 0\ \ 0\ |\ 2]$, and $R_1 := R_1 + \tfrac12 R_2$ gives $[1\ \ 0\ \ 0\ \ 0\ |\ 1]$.
**Step:** So $(u, v, w, z) = (1, 2, 3, 4)$. Check in the third equation: $-2 + 6 - 4 = 0$ ✓.

---

:: id=gaussian-nxm-05 kp=gaussian-nxm d=4 section=gaussian-nxm-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(c) (also "Linear Algebra" #5(c)).** Solve the system in the unknowns $x, y, z, t, w$:

$$\begin{cases} x + 2y - t + w = 1 \\ 3y + z - w = 2 \\ z + 7t = 1 \end{cases}$$

The variables $t$ and $w$ are free. Write $x$, $y$, $z$ in terms of $t$ and $w$.

**Input:** $x =$
**Answer:** \frac{1}{3}-\frac{11}{3}t-\frac{5}{3}w
**Input:** $y =$
**Answer:** \frac{1}{3}+\frac{7}{3}t+\frac{1}{3}w
**Input:** $z =$
**Answer:** 1-7t

**Solution:**
**Step:** The system has three equations and five unknowns, so the augmented matrix is $3 \times 6$, and it is already in echelon form. Its pivots are the leading entries $1$ (column 1), $3$ (column 2) and $1$ (column 3). So $x$, $y$, $z$ are basic and $t$, $w$ are free, as the problem says.
**Step:** Forward phase: make the second pivot $1$ with $R_2 := \tfrac13 R_2$, giving $\left[0\ \ 1\ \ \tfrac13\ \ 0\ \ -\tfrac13\ |\ \tfrac23\right]$.
**Step:** Backward phase with the pivot in row 3. Row 1 has $0$ in column 3, so it is unchanged. $R_2 := R_2 + \left(-\tfrac13\right)R_3$ gives $\left[0\ \ 1\ \ 0\ \ -\tfrac73\ \ -\tfrac13\ |\ \tfrac13\right]$, because $0 - \tfrac73 = -\tfrac73$ in column 4 and $\tfrac23 - \tfrac13 = \tfrac13$ on the right.
**Step:** With the pivot in row 2: $R_1 := R_1 + (-2)R_2$ gives $\left[1\ \ 0\ \ 0\ \ \tfrac{11}{3}\ \ \tfrac53\ |\ \tfrac13\right]$, because $-1 + \tfrac{14}3 = \tfrac{11}3$, $1 + \tfrac23 = \tfrac53$ and $1 - \tfrac23 = \tfrac13$.
**Step:** Read the rows. Row 1: $x + \tfrac{11}3 t + \tfrac53 w = \tfrac13$, so $x = \tfrac13 - \tfrac{11}3 t - \tfrac53 w$. Row 2: $y - \tfrac73 t - \tfrac13 w = \tfrac13$, so $y = \tfrac13 + \tfrac73 t + \tfrac13 w$. Row 3: $z + 7t = 1$, so $z = 1 - 7t$.
**Step:** Check with $t = 0$, $w = 1$: $x = -\tfrac43$, $y = \tfrac23$, $z = 1$. First equation: $-\tfrac43 + \tfrac43 - 0 + 1 = 1$ ✓.

---

:: id=gaussian-nxm-06 kp=gaussian-nxm d=4 section=gaussian-nxm-sec1
? **From Algebra Exercise Sheet "Matrices" #22.** Solve the system below. (In the sheet the unknowns are $x_1, x_2, x_3, x_4$. Here they are called $x, y, z, w$.) The variables $z$ and $w$ are free. Write $x$ and $y$ in terms of $z$ and $w$.

$$\begin{cases} x + 2y + 3z - 4w = 2 \\ x - 2y + z - 2w = -2 \\ 3x - 2y + 5z - 8w = -2 \\ 3x + 2y + 7z - 10w = 2 \end{cases}$$

**Input:** $x =$
**Answer:** -2z+3w
**Input:** $y =$
**Answer:** 1-\frac{1}{2}z+\frac{1}{2}w

**Solution:**
**Step:** The augmented matrix is $4 \times 5$. The first pivot is $1$. Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -4\ \ -2\ \ 2\ |\ -4]$, $R_3 := R_3 + (-3)R_1$ gives $[0\ \ -8\ \ -4\ \ 4\ |\ -8]$, and $R_4 := R_4 + (-3)R_1$ gives $[0\ \ -4\ \ -2\ \ 2\ |\ -4]$.
**Step:** Column 2: $R_2 := -\tfrac14 R_2$ gives $\left[0\ \ 1\ \ \tfrac12\ \ -\tfrac12\ |\ 1\right]$. Then $R_3 := R_3 + 8R_2$ gives a zero row, and $R_4 := R_4 + 4R_2$ gives a zero row. Rows 3 and 4 were multiples of row 2, so they carried no new information.
**Step:** Columns 3 and 4 have no pivot, so $z$ and $w$ are free, which matches the problem.
**Step:** Backward phase: $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 2\ \ -3\ |\ 0]$. The RREF is $\left[\begin{array}{cccc|c} 1 & 0 & 2 & -3 & 0 \\ 0 & 1 & \tfrac12 & -\tfrac12 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$.
**Step:** Row 1 says $x + 2z - 3w = 0$, so $x = -2z + 3w$. Row 2 says $y + \tfrac12 z - \tfrac12 w = 1$, so $y = 1 - \tfrac12 z + \tfrac12 w$. Check with $z = 2$, $w = 0$: $x = -4$, $y = 0$, and the first equation gives $-4 + 0 + 6 - 0 = 2$ ✓.

---

:: id=gaussian-nxm-07 kp=gaussian-nxm d=2 section=gaussian-nxm-sec1
? Consider the system of linear equations

$$\begin{cases} x + 2y - z + w = 4 \\ 2x + 5y - z + 3w = 9 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variables $z$ and $w$ are free. Write $x$ and $y$ in terms of $z$ and $w$.

**Input:** $x =$
**Answer:** 2+3z+w
**Input:** $y =$
**Answer:** 1-z-w

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cccc|c} 1 & 2 & -1 & 1 & 4 \\ 2 & 5 & -1 & 3 & 9 \end{array}\right]$. Forward phase: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ \ 1\ |\ 1]$, whose pivot is already $1$.
**Step:** Backward phase: $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ -3\ \ -1\ |\ 2]$. The pivots are in columns $1$ and $2$, so $z$ and $w$ are free.
**Step:** Row 1 says $x - 3z - w = 2$, so $x = 2 + 3z + w$. Row 2 says $y + z + w = 1$, so $y = 1 - z - w$. Check with $z = 0$, $w = 1$: $x = 3$, $y = 0$, and $3 + 0 - 0 + 1 = 4$ ✓.

---

:: id=gaussian-nxm-08 kp=gaussian-nxm d=2 section=gaussian-nxm-sec1
? Consider the system of four equations in three unknowns

$$\begin{cases} x + y + z = 2 \\ x - y = -1 \\ y - z = 3 \\ 2x + z = 1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system.

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** 2
**Input:** $z =$
**Answer:** -1

**Solution:**
**Step:** The augmented matrix is $4 \times 4$: $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 1 & -1 & 0 & -1 \\ 0 & 1 & -1 & 3 \\ 2 & 0 & 1 & 1 \end{array}\right]$. With more equations than unknowns, we expect some rows to become zero rows. Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ \ -1\ |\ -3]$, and $R_4 := R_4 + (-2)R_1$ gives $[0\ \ -2\ \ -1\ |\ -3]$.
**Step:** Column 2: $R_2 := -\tfrac12 R_2$ gives $\left[0\ \ 1\ \ \tfrac12\ |\ \tfrac32\right]$. Then $R_3 := R_3 + (-1)R_2$ gives $\left[0\ \ 0\ \ -\tfrac32\ |\ \tfrac32\right]$, and $R_4 := R_4 + 2R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$, a zero row.
**Step:** Column 3: $R_3 := -\tfrac23 R_3$ gives $[0\ \ 0\ \ 1\ |\ -1]$. Backward phase: $R_2 := R_2 + \left(-\tfrac12\right)R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$, and $R_1 := R_1 + (-1)R_3$ gives $[1\ \ 1\ \ 0\ |\ 3]$. Then $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 0\ |\ 1]$.
**Step:** All three unknowns have pivots, so the solution is unique: $(x, y, z) = (1, 2, -1)$. Check in the last equation: $2(1) + (-1) = 1$ ✓.

---

:: id=gaussian-nxm-09 kp=gaussian-nxm d=2 section=gaussian-nxm-sec2
? Consider the system

$$\begin{cases} x + 2y = 1 \\ 2x - y = 7 \\ x + y = 2 \end{cases}$$

Which of the following statements are true?

I. The system is consistent dependent.

II. The system is inconsistent.

III. The system has a unique solution.

1. I only
2. II only
3. III only
4. I and II only
5. None

**Correct:** 3

**Solution:**
**Step:** To classify a system, reduce its augmented matrix and look for two things: a row $[0\ \ 0\ |\ c]$ with $c \ne 0$ (no solution), and unknowns with no pivot (free variables). The matrix is $\left[\begin{array}{cc|c} 1 & 2 & 1 \\ 2 & -1 & 7 \\ 1 & 1 & 2 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -5\ |\ 5]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -1\ |\ 1]$. Scale $R_2 := -\tfrac15 R_2$ to get $[0\ \ 1\ |\ -1]$, and then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ |\ 0]$.
**Step:** The last row says $0 = 0$, so there is no bad row and the system is consistent. Both unknowns have pivots, so there is no free variable: $y = -1$ and $x = 3$.
**Step:** Statement I is false (there are no free variables). Statement II is false (the system is consistent). Statement III is true. So only III is true.

---

:: id=gaussian-nxm-10 kp=gaussian-nxm d=2 section=gaussian-nxm-sec2
? Consider the system

$$\begin{cases} x + 2y - z = 3 \\ 2x + 4y - 2z = 6 \end{cases}$$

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
**Step:** Reduce the augmented matrix $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 4 & -2 & 6 \end{array}\right]$. The second row is exactly twice the first, so $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** There is no bad row, so the system is consistent. There is one pivot, in column 1, so $y$ and $z$ are free.
**Step:** With free variables, there are infinitely many solutions. Statement I is true, statement II is false, and statement III is false. So only I is true.

---

:: id=gaussian-nxm-11 kp=gaussian-nxm d=3 section=gaussian-nxm-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(d) (also "Linear Algebra" #5(d)).** Consider the system in $x, y, z, t$:

$$\begin{cases} x - 2y + z - 4t = 1 \\ x + 3y + 7z + 2t = 2 \\ x - 12y - 11z - 16t = 5 \end{cases}$$

Which of the following statements are true?

I. The system is consistent dependent.

II. The system has no solution.

III. The system is consistent independent.

1. I only
2. II only
3. III only
4. I and III only
5. None

**Correct:** 2

**Solution:**
**Step:** With three equations and four unknowns, we cannot have a unique solution unless the system is consistent *and* has no free variable, which is impossible here. So the real question is whether it is consistent. We reduce and look for a bad row. The matrix is $\left[\begin{array}{cccc|c} 1 & -2 & 1 & -4 & 1 \\ 1 & 3 & 7 & 2 & 2 \\ 1 & -12 & -11 & -16 & 5 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 5\ \ 6\ \ 6\ |\ 1]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -10\ \ -12\ \ -12\ |\ 4]$.
**Step:** $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 0\ |\ 6]$. This row says $0 = 6$, which is false. The system is inconsistent.
**Step:** Statement II is true. Statements I and III are false, because both need at least one solution. Note that the free variables $z$ and $t$ do not give infinitely many solutions here: free variables only matter when the system is consistent.

---

:: id=gaussian-nxm-12 kp=gaussian-nxm d=3 section=gaussian-nxm-sec2
? Consider the system

$$\begin{cases} x + y = 3 \\ 2x - y = 0 \\ x - 2y = 4 \end{cases}$$

Which of the following statements are true?

I. The system is consistent dependent.

II. The system has no solution.

III. The system is consistent independent.

1. I only
2. II only
3. III only
4. I and II only
5. None

**Correct:** 2

**Solution:**
**Step:** The matrix is $\left[\begin{array}{cc|c} 1 & 1 & 3 \\ 2 & -1 & 0 \\ 1 & -2 & 4 \end{array}\right]$. We reduce and look for a bad row. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -3\ |\ -6]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -3\ |\ 1]$.
**Step:** Scale $R_2 := -\tfrac13 R_2$ to get $[0\ \ 1\ |\ 2]$. Then $R_3 := R_3 + 3R_2$ gives $[0\ \ 0\ |\ 7]$.
**Step:** The last row says $0 = 7$, so the system is inconsistent. Only II is true.
**Step:** Sense check: the first two equations give $y = 2$ and $x = 1$. The third equation would need $1 - 4 = 4$, which is false ✓.

---

:: id=gaussian-nxm-13 kp=gaussian-nxm d=3 section=gaussian-nxm-sec3
? Determine the value of $k$ for which the following system of linear equations is consistent dependent.

$$\begin{cases} 2x + 5y = 10 \\ x + ky = 5 \end{cases}$$

**Answer:** \frac{5}{2}

**Solution:**
**Step:** A $2 \times 2$ system is consistent dependent when elimination leaves the row $0 = 0$. The augmented matrix is $\left[\begin{array}{cc|c} 2 & 5 & 10 \\ 1 & k & 5 \end{array}\right]$.
**Step:** Put the simpler pivot on top: swap $R_1 \leftrightarrow R_2$, giving $[1\ \ k\ |\ 5]$ and $[2\ \ 5\ |\ 10]$.
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 5 - 2k\ |\ 10 - 10] = [0\ \ 5 - 2k\ |\ 0]$. The second equation is $(5 - 2k)y = 0$.
**Step:** It becomes $0 = 0$ exactly when $5 - 2k = 0$, so $k = \tfrac52$. For any other $k$ it forces $y = 0$ and the solution is unique. Because the right-hand side is already $0$, no value of $k$ can make the system inconsistent.

---

:: id=gaussian-nxm-14 kp=gaussian-nxm d=2 section=gaussian-nxm-sec3
? Determine the value of $k$ for which the following system of linear equations is inconsistent.

$$\begin{cases} 3x + 2y = 1 \\ 9x + (k + 2)y = -4 \end{cases}$$

**Answer:** 4

**Solution:**
**Step:** The system is inconsistent when elimination leaves a row $0 = c$ with $c \ne 0$. The augmented matrix is $\left[\begin{array}{cc|c} 3 & 2 & 1 \\ 9 & k + 2 & -4 \end{array}\right]$.
**Step:** $R_2 := R_2 + (-3)R_1$ gives $[0\ \ k + 2 - 6\ |\ -4 - 3] = [0\ \ k - 4\ |\ -7]$. The second equation is $(k - 4)y = -7$.
**Step:** If $k = 4$, it says $0 = -7$, which is false, so the system is inconsistent. For any other $k$, we can divide by $k - 4$ and find $y$, so the system has a solution. The answer is $k = 4$.
