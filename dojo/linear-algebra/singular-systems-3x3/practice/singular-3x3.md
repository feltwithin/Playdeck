:: id=singular-3x3-01 kp=singular-3x3 d=3 section=singular-3x3-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #5(b) (also "Linear Algebra" #5(b)).** Solve the system by Gaussian elimination:

$$\begin{cases} 2x + 2y + 2z = 0 \\ -2x + 5y + 2z = 1 \\ 8x + y + 4z = -1 \end{cases}$$

The system has infinitely many solutions, with $z$ free. Write $x$ and $y$ in terms of $z$, as fractions.

**Input:** $x =$
**Answer:** -\frac{1}{7}-\frac{3}{7}z
**Input:** $y =$
**Answer:** \frac{1}{7}-\frac{4}{7}z

**Solution:**
**Step:** When elimination leaves a zero row, the variables in pivot columns are basic and the others are free. The free variables stay as symbols, and each basic variable is solved from the echelon form, from the bottom row up. The augmented matrix is $\left[\begin{array}{ccc|c} 2 & 2 & 2 & 0 \\ -2 & 5 & 2 & 1 \\ 8 & 1 & 4 & -1 \end{array}\right]$.
**Step:** Column 1: $R_1 := \tfrac12 R_1$ gives $[1\ \ 1\ \ 1\ |\ 0]$. Then $R_2 := R_2 + 2R_1$ gives $[0\ \ 7\ \ 4\ |\ 1]$, and $R_3 := R_3 + (-8)R_1$ gives $[0\ \ -7\ \ -4\ |\ -1]$.
**Step:** Column 2: $R_2 := \tfrac17 R_2$ gives $\left[0\ \ 1\ \ \tfrac47\ \middle|\ \tfrac17\right]$. Row 3 is exactly the negative of the old row 2, so $R_3 := R_3 + 7R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$. The zero row is dropped.
**Step:** The pivots are in columns $1$ and $2$, so $z$ is free. Row 2 says $y + \tfrac47 z = \tfrac17$, so $y = \tfrac17 - \tfrac47 z$.
**Step:** Row 1 says $x + y + z = 0$, so $x = -y - z = -\tfrac17 + \tfrac47 z - z = -\tfrac17 - \tfrac37 z$.
**Step:** Check with $z = 0$: $(x, y, z) = \left(-\tfrac17, \tfrac17, 0\right)$. In the second equation: $\tfrac27 + \tfrac57 = 1$ ✓, and in the third: $-\tfrac87 + \tfrac17 = -1$ ✓.

---

:: id=singular-3x3-02 kp=singular-3x3 d=1 section=singular-3x3-sec1
? The augmented matrix of a system in $x, y, z$ has been reduced to

$$\left[\begin{array}{ccc|c} 1 & 0 & 4 & -3 \\ 0 & 1 & -2 & 5 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

Find the general solution, writing $x$ and $y$ in terms of the free variable $z$.

**Input:** $x =$
**Answer:** -3-4z
**Input:** $y =$
**Answer:** 5+2z

**Solution:**
**Step:** The last row is $[0\ \ 0\ \ 0\ |\ 0]$, which says $0 = 0$ and is dropped. The pivots are in columns $1$ and $2$, so $x$ and $y$ are basic and $z$ is free: it may be any number.
**Step:** Row 1 reads $x + 4z = -3$. Move the free-variable term across: $x = -3 - 4z$.
**Step:** Row 2 reads $y - 2z = 5$, so $y = 5 + 2z$. The signs flip when a term crosses the equals sign, which is where mistakes happen in these problems.

---

:: id=singular-3x3-03 kp=singular-3x3 d=2 section=singular-3x3-sec1
? Consider the system

$$\begin{cases} x + 2y + z = 4 \\ 2x + 4y + 3z = 9 \\ 3x + 6y + 4z = 13 \end{cases}$$

Use the standard method of Gaussian elimination to reduce its augmented matrix to row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & 1 & 4 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The standard method makes each pivot $1$ and clears the entries below it, column by column. If a column has no possible pivot, we skip it and look for the next pivot in the next column. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 4 \\ 2 & 4 & 3 & 9 \\ 3 & 6 & 4 & 13 \end{array}\right]$.
**Step:** Column 1: the pivot is $1$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 1\ |\ 1]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Column 2: both entries below row 1 are $0$, so column 2 has no pivot. Row 2 gets its pivot in column 3, where it is already $1$. Clear the entry below it with $R_3 := R_3 + (-1)R_2$, which gives $[0\ \ 0\ \ 0\ |\ 0]$. The matrix is the one shown above.

---

:: id=singular-3x3-04 kp=singular-3x3 d=2 section=singular-3x3-sec1
? Use the standard method of Gaussian elimination to reduce

$$M = \left[\begin{array}{ccc|c} 1 & -1 & 3 & 2 \\ 3 & -2 & 10 & 8 \\ -2 & 1 & -7 & -6 \end{array}\right]$$

to row echelon form, and then find the general solution of the system it represents. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 4-4z
**Input:** $y =$
**Answer:** 2-z

**Solution:**
**Step:** The general solution comes from the echelon form: drop the zero rows, find the pivot columns, and solve for the basic variables in terms of the free ones. The first pivot is already $1$.
**Step:** Column 1: $R_2 := R_2 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$, and $R_3 := R_3 + 2R_1$ gives $[0\ \ -1\ \ -1\ |\ -2]$.
**Step:** Column 2: row 2 already has a pivot $1$. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$, a zero row, so $z$ is free.
**Step:** Row 2 says $y + z = 2$, so $y = 2 - z$. Row 1 says $x - y + 3z = 2$, so $x = 2 + y - 3z = 2 + (2 - z) - 3z = 4 - 4z$.

---

:: id=singular-3x3-05 kp=singular-3x3 d=1 section=singular-3x3-sec2
? The augmented matrix of a system in $x, y, z$ has been reduced to

$$\left[\begin{array}{ccc|c} 1 & -2 & 3 & -1 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

**Answer:** -1+2y-3z

**Solution:**
**Step:** Both zero rows say $0 = 0$ and are dropped. The only pivot is in column $1$, so $x$ is the one basic variable, and $y$ and $z$ are both free.
**Step:** The remaining equation is $x - 2y + 3z = -1$. Move the free-variable terms to the right-hand side, flipping their signs.
**Step:** This gives $x = -1 + 2y - 3z$. Check with $y = 1$ and $z = 1$: $x = -1 + 2 - 3 = -2$, and $-2 - 2 + 3 = -1$ ✓.

---

:: id=singular-3x3-06 kp=singular-3x3 d=2 section=singular-3x3-sec2
? Use the standard method of Gaussian elimination to reduce

$$M = \left[\begin{array}{ccc|c} 1 & -2 & 5 & 3 \\ -2 & 4 & -10 & -6 \\ 3 & -6 & 15 & 9 \end{array}\right]$$

to row echelon form, and then find the general solution of the system it represents. The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

**Answer:** 3+2y-5z

**Solution:**
**Step:** When every row is a multiple of the first, elimination leaves one pivot and two zero rows. Then there are two free variables. The first pivot is already $1$.
**Step:** Clear column 1: $R_2 := R_2 + 2R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$, because $-2 + 2 = 0$, $4 - 4 = 0$, $-10 + 10 = 0$ and $-6 + 6 = 0$. Also $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** The remaining equation is $x - 2y + 5z = 3$, with $x$ basic and $y$, $z$ free. So $x = 3 + 2y - 5z$.

---

:: id=singular-3x3-07 kp=singular-3x3 d=2 section=singular-3x3-sec3
? Consider the augmented matrix

$$M = \left[\begin{array}{ccc|c} 1 & 3 & -1 & 2 \\ 2 & 7 & -1 & 7 \\ 1 & 2 & -2 & 1 \end{array}\right].$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then find the general solution of the linear system represented by the matrix.

1. $\begin{bmatrix} -7 + 4z \\ 3 - z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
2. No solution
3. $\begin{bmatrix} -7 - 2z \\ 3 + z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
4. $\begin{bmatrix} -7 - 4z \\ 3 - z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
5. $\begin{bmatrix} -1 + 4z \\ 3 - z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$

**Correct:** 2

**Solution:**
**Step:** After elimination, a row $[0\ \ 0\ \ 0\ |\ c]$ with $c \ne 0$ means the system has no solution, and a row $[0\ \ 0\ \ 0\ |\ 0]$ means a free variable. So we must read the last row before we write any general solution.
**Step:** Column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 3]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -1\ \ -1\ |\ -1]$.
**Step:** Column 2: row 2 already has a pivot $1$. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ |\ 2]$, because $-1 + 1 = 0$, $-1 + 1 = 0$ and $-1 + 3 = 2$.
**Step:** The last row says $0 = 2$, which is false, so the system has **no solution**.
**Step:** The other options are what you get by ignoring the last row and solving the first two as if $z$ were free: $y = 3 - z$ and $x = 2 - 3y + z = -7 + 4z$, which is option 1. Options 3 to 5 are the same trap with a sign slip. They look like answers, but none of them satisfies the third original equation.

---

:: id=singular-3x3-08 kp=singular-3x3 d=2 section=singular-3x3-sec3
? Consider the system

$$\begin{cases} x + 2y - z = 3 \\ 2x + 5y - z = 8 \\ 3x + 7y - 2z = 10 \end{cases}$$

Use the standard method of Gaussian elimination to reduce its augmented matrix to row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -1 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** The standard method makes each pivot $1$ and clears below it. A row $[0\ \ 0\ \ 0\ |\ c]$ is not scaled, because its leading entry would be the constant, which is not a pivot. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 5 & -1 & 8 \\ 3 & 7 & -2 & 10 \end{array}\right]$.
**Step:** Column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ |\ 1]$.
**Step:** Column 2: row 2 already has a pivot $1$. $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ -1]$.
**Step:** The matrix is the one shown above. Its last row says $0 = -1$, so this system has no solution.

---

:: id=singular-3x3-09 kp=singular-3x3 d=3 section=singular-3x3-sec3
? Consider the augmented matrix

$$M = \left[\begin{array}{ccc|c} 1 & 1 & -2 & 3 \\ 2 & 3 & -3 & 8 \\ 3 & 4 & -5 & 11 \end{array}\right].$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then find the general solution of the linear system represented by the matrix.

1. $\begin{bmatrix} 1 - 3z \\ 2 + z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
2. No solution
3. $\begin{bmatrix} 5 - z \\ 2 - z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
4. $\begin{bmatrix} 1 + 3z \\ 2 - z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$
5. $\begin{bmatrix} 1 + 3z \\ 2 + z \\ z \end{bmatrix}, \quad z \in (-\infty, \infty)$

**Correct:** 4

**Solution:**
**Step:** Reduce first, then read the last row. If it is $[0\ \ 0\ \ 0\ |\ 0]$ the system is consistent and has free variables. If it is $[0\ \ 0\ \ 0\ |\ c]$ with $c \ne 0$, there is no solution.
**Step:** Column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$.
**Step:** Column 2: row 2 already has a pivot $1$. $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$. The last row is $0 = 0$, so the system is consistent. The pivots are in columns $1$ and $2$, and $z$ is free.
**Step:** Row 2 says $y + z = 2$, so $y = 2 - z$. Row 1 says $x + y - 2z = 3$, so $x = 3 - y + 2z = 3 - (2 - z) + 2z = 1 + 3z$. This is option 4.
**Step:** Check with $z = 1$: $(x, y, z) = (4, 1, 1)$. In the third original equation, $3(4) + 4(1) - 5(1) = 11$ ✓. Option 2 is tempting because a zero row appeared, but a zero row only means no solution when its right-hand side is not $0$.

---

:: id=singular-3x3-10 kp=singular-3x3 d=3 section=singular-3x3-sec1
? Solve the system by Gaussian elimination:

$$\begin{cases} 2x - 6y + z = 4 \\ -x + 3y + 2z = 3 \\ x - 3y + 3z = 7 \end{cases}$$

The variable $y$ is free. Write $x$ and $z$ in terms of $y$.

**Input:** $x =$
**Answer:** 1+3y
**Input:** $z =$
**Answer:** 2

**Solution:**
**Step:** A zero row means a free variable. A column with no pivot gives the free variable, and here the column of $y$ will turn out to have none. The augmented matrix is $\left[\begin{array}{ccc|c} 2 & -6 & 1 & 4 \\ -1 & 3 & 2 & 3 \\ 1 & -3 & 3 & 7 \end{array}\right]$.
**Step:** Column 1: $R_1 := \tfrac12 R_1$ gives $\left[1\ \ -3\ \ \tfrac12\ \middle|\ 2\right]$. Then $R_2 := R_2 + R_1$ gives $\left[0\ \ 0\ \ \tfrac52\ \middle|\ 5\right]$, and $R_3 := R_3 + (-1)R_1$ gives $\left[0\ \ 0\ \ \tfrac52\ \middle|\ 5\right]$.
**Step:** Column 2 has no pivot, because both entries below row 1 are $0$. In column 3, $R_2 := \tfrac25 R_2$ gives $[0\ \ 0\ \ 1\ |\ 2]$. Rows 2 and 3 are equal, so $R_3 := R_3 + \left(-\tfrac52\right)R_2$ gives a zero row.
**Step:** The pivots are in columns $1$ and $3$, so $y$ is free. Row 2 says $z = 2$. Row 1 says $x - 3y + \tfrac12 z = 2$, so $x = 2 + 3y - 1 = 1 + 3y$.
**Step:** Check with $y = 0$: $(x, y, z) = (1, 0, 2)$. In the first original equation: $2(1) - 0 + 2 = 4$ ✓. In the third: $1 - 0 + 6 = 7$ ✓.

---

:: id=singular-3x3-11 kp=singular-3x3 d=4 section=singular-3x3-sec2
? Use Gaussian elimination on the augmented matrix of

$$\begin{cases} 4x - 2y + 6z = 10 \\ -6x + 3y - 9z = -15 \\ 2x - y + 3z = 5 \end{cases}$$

The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$, using fractions.

**Answer:** \frac{5}{2}+\frac{1}{2}y-\frac{3}{2}z

**Solution:**
**Step:** If every equation is a multiple of the first, elimination leaves one pivot and two zero rows. Here the second equation is $-\tfrac32$ times the first and the third is $\tfrac12$ times the first, but this is not obvious at a glance. The augmented matrix is $\left[\begin{array}{ccc|c} 4 & -2 & 6 & 10 \\ -6 & 3 & -9 & -15 \\ 2 & -1 & 3 & 5 \end{array}\right]$.
**Step:** Make the pivot $1$ with $R_1 := \tfrac14 R_1$, giving $\left[1\ \ -\tfrac12\ \ \tfrac32\ \middle|\ \tfrac52\right]$.
**Step:** Clear below: $R_2 := R_2 + 6R_1$ gives $-6 + 6 = 0$, $3 - 3 = 0$, $-9 + 9 = 0$ and $-15 + 15 = 0$. Also $R_3 := R_3 + (-2)R_1$ gives $2 - 2 = 0$, $-1 + 1 = 0$, $3 - 3 = 0$ and $5 - 5 = 0$. Both rows are zero rows.
**Step:** The only equation is $x - \tfrac12 y + \tfrac32 z = \tfrac52$, with $y$ and $z$ free. Solving for $x$ gives $x = \tfrac52 + \tfrac12 y - \tfrac32 z$.
**Step:** Check with $y = 1$ and $z = 1$: $x = \tfrac52 + \tfrac12 - \tfrac32 = \tfrac32$. In the second original equation: $-6\left(\tfrac32\right) + 3 - 9 = -15$ ✓.

---

:: id=singular-3x3-12 kp=singular-3x3 d=4 section=singular-3x3-sec1
? Solve the system by Gaussian elimination:

$$\begin{cases} y + 2z = 3 \\ 2y + 5z = 4 \\ y + 3z = 1 \end{cases}$$

None of the equations contains $x$, so $x$ is free. Write $y$ and $z$ as numbers.

**Input:** $y =$
**Answer:** 7
**Input:** $z =$
**Answer:** -2

**Solution:**
**Step:** The free variable is the one whose column has no pivot. Here the column of $x$ is all zeros, so it never gets a pivot: $x$ can be any number, and it does not appear in the conditions on $y$ and $z$. The augmented matrix is $\left[\begin{array}{ccc|c} 0 & 1 & 2 & 3 \\ 0 & 2 & 5 & 4 \\ 0 & 1 & 3 & 1 \end{array}\right]$.
**Step:** Column 1 has no pivot, so skip it. In column 2, row 1 already has a pivot $1$. Clear below it: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 1\ |\ -2]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ 0\ \ 1\ |\ -2]$.
**Step:** Column 3: row 2 has the pivot $1$ already. $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** The pivots are in columns $2$ and $3$. Row 2 says $z = -2$. Row 1 says $y + 2z = 3$, so $y = 3 + 4 = 7$.
**Step:** The general solution is $x$ any number, $y = 7$, $z = -2$, a line parallel to the $x$-axis. Check in the third equation: $7 + 3(-2) = 1$ ✓.

---

:: id=singular-3x3-13 kp=singular-3x3 d=4 section=singular-3x3-sec3
? Consider the augmented matrix

$$M = \left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 1 & 2 & 3 & 5 \\ 2 & 4 & 4 & 9 \end{array}\right].$$

Use the standard method of Gaussian elimination to reduce $M$ to row echelon form, and then find the general solution of the linear system represented by the matrix.

1. $\begin{bmatrix} 2 - 2y \\ y \\ 1 \end{bmatrix}, \quad y \in (-\infty, \infty)$
2. $\begin{bmatrix} 3 - 2y - z \\ y \\ z \end{bmatrix}, \quad y, z \in (-\infty, \infty)$
3. No solution
4. $\begin{bmatrix} 2 + 2y \\ y \\ 1 \end{bmatrix}, \quad y \in (-\infty, \infty)$
5. $\begin{bmatrix} 1 - 2y \\ y \\ 2 \end{bmatrix}, \quad y \in (-\infty, \infty)$

**Correct:** 3

**Solution:**
**Step:** To find the general solution we first reduce $M$ and read the last row: a row $[0\ \ 0\ \ 0\ |\ c]$ with $c \ne 0$ means no solution, whatever the other rows say.
**Step:** Column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 0\ \ 2\ |\ 2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 2\ |\ 3]$.
**Step:** Column 2 has no pivot, since both entries below row 1 are $0$. The pivot of row 2 is in column 3: $R_2 := \tfrac12 R_2$ gives $[0\ \ 0\ \ 1\ |\ 1]$. Clear below with $R_3 := R_3 + (-2)R_2$, which gives $[0\ \ 0\ \ 0\ |\ 1]$, since $2 - 2 = 0$ and $3 - 2 = 1$.
**Step:** The last row says $0 = 1$, so there is no solution. The echelon form is $\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{array}\right]$.
**Step:** Option 1 is what you get by ignoring the last row: $z = 1$ and $x = 3 - 2y - 1 = 2 - 2y$. Option 2 comes from keeping only the first equation. Both ignore the contradiction, and it is easy to miss when a column has no pivot, so always read the right-hand side of the last row.
