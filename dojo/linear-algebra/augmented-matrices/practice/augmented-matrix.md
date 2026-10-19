:: id=augmented-matrix-01 kp=augmented-matrix d=3 section=augmented-matrix-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** Write the coefficient matrix of the system in $x_1, \dots, x_5$:

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

Enter a $3 \times 5$ matrix.

**Answer:** \begin{pmatrix} 1 & -7 & 2 & -5 & 8 \\ 0 & 1 & -3 & 3 & 1 \\ 0 & 0 & 0 & 1 & -1 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix has one row for each equation and one column for each variable, in the order $x_1, x_2, x_3, x_4, x_5$. Each entry is the number multiplying that variable. The right-hand sides are not part of it.
**Step:** Row 1 is already complete: $1, -7, 2, -5, 8$. In row 2 the variable $x_1$ is missing, so its coefficient is $0$, and the rest are $1, -3, 3, 1$ (the lone $x_2$ and $x_5$ have the unwritten coefficient $1$).
**Step:** Row 3 is $x_4 - x_5 = 4$, which is $0x_1 + 0x_2 + 0x_3 + 1x_4 - 1x_5$, so the row is $0, 0, 0, 1, -1$.
**Step:** Stack the rows. Count to check: $3$ equations and $5$ variables give a $3 \times 5$ matrix.

---

:: id=augmented-matrix-02 kp=augmented-matrix d=3 section=augmented-matrix-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** Write the augmented matrix of the system in $x_1, \dots, x_5$:

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

Enter a $3 \times 6$ matrix.

**Answer:** \begin{pmatrix} 1 & -7 & 2 & -5 & 8 & 10 \\ 0 & 1 & -3 & 3 & 1 & -5 \\ 0 & 0 & 0 & 1 & -1 & 4 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is the coefficient matrix with one extra column on the right holding the right-hand sides, $10, -5, 4$ in this case. The bar separates them from the coefficients.
**Step:** The equations are already in standard form (variables in order on the left, constant on the right). The coefficient rows are $[1, -7, 2, -5, 8]$, $[0, 1, -3, 3, 1]$ and $[0, 0, 0, 1, -1]$, where every missing variable counts as $0$.
**Step:** Attach the constants: the rows become $[1, -7, 2, -5, 8 \mid 10]$, $[0, 1, -3, 3, 1 \mid -5]$ and $[0, 0, 0, 1, -1 \mid 4]$.
**Step:** Check the shape: $5$ variables plus the constants column give $6$ columns, and $3$ equations give $3$ rows.

---

:: id=augmented-matrix-03 kp=augmented-matrix d=2 section=augmented-matrix-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** Write the coefficient matrix of the system in $x_1, \dots, x_4$:

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & -1 & 3 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix has a row per equation and a column per variable, in the order $x_1, x_2, x_3, x_4$. We copy the coefficients and write $0$ wherever a variable is missing.
**Step:** Row 1: the coefficients are $1, -2, -1, 3$ ($-x_3$ has coefficient $-1$). Row 2, $x_3 + x_4 = 3$, has no $x_1$ or $x_2$, so it is $0, 0, 1, 1$.
**Step:** Row 3, $x_4 = 5$, is $0, 0, 0, 1$. The constants $0, 3, 5$ stay out of the coefficient matrix.

---

:: id=augmented-matrix-04 kp=augmented-matrix d=2 section=augmented-matrix-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** Write the augmented matrix of the system in $x_1, \dots, x_4$:

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

Enter a $3 \times 5$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 1 & 5 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is the coefficient matrix plus a final column with the right-hand sides. Each equation is already in standard form.
**Step:** The coefficient rows are $[1, -2, -1, 3]$, $[0, 0, 1, 1]$ and $[0, 0, 0, 1]$, with $0$ for each missing variable.
**Step:** The right-hand sides are $0, 3, 5$, so the rows become $[1, -2, -1, 3 \mid 0]$, $[0, 0, 1, 1 \mid 3]$ and $[0, 0, 0, 1 \mid 5]$. Note that a right-hand side of $0$ must still be written as an entry.

---

:: id=augmented-matrix-05 kp=augmented-matrix d=2 section=augmented-matrix-sec1
? **From Algebra Final Exam WS20/21 Q3(a).** Write the coefficient matrix of the system in $x, y, z, t$:

$$\begin{cases} x + 2y - z + 2t = 0 \\ 2x + 4y + z - 2t = 0 \\ 3x + 6y + 2z - 6t = 0 \end{cases}$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -1 & 2 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 2 & -6 \end{pmatrix}

**Solution:**
**Step:** The variables come in the order $x, y, z, t$, so the columns of the coefficient matrix belong to $x, y, z, t$ in that order, and each row is one equation.
**Step:** Row 1 has coefficients $1, 2, -1, 2$; row 2 has $2, 4, 1, -2$; row 3 has $3, 6, 2, -6$. Pay attention to the signs: a term written as $-z$ has coefficient $-1$, and $-2t$ has coefficient $-2$.
**Step:** All the right-hand sides are $0$, so they would only add a column of zeros to the augmented matrix. The coefficient matrix is the $3 \times 4$ table above.

---

:: id=augmented-matrix-06 kp=augmented-matrix d=3 section=augmented-matrix-sec1
? **From Algebra Practice Test WS19/20 Q2(a).** Write the coefficient matrix of the system in $x_1, x_2, x_3$ (here $\lambda$ is a fixed number):

$$\begin{cases} x_1 + 2x_2 + \lambda x_3 = -3 \\ -2x_1 + x_2 - 2\lambda x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & \lambda \\ -2 & 1 & -2\lambda \\ 2 & 5 & -1 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix lists the numbers that multiply $x_1, x_2, x_3$ in each equation. A coefficient may contain a letter such as $\lambda$: it stands for a fixed number, and we copy it like any other entry.
**Step:** Row 1: $1, 2, \lambda$. Row 2: $-2, 1, -2\lambda$ (the coefficient of $x_3$ is the whole expression $-2\lambda$). Row 3: $2, 5, -1$ (from $-x_3$).
**Step:** The right-hand sides $-3, 6, 3$ are left out of the coefficient matrix.
**Step:** The matrix is $3 \times 3$, one column for each variable and one row for each equation.

---

:: id=augmented-matrix-07 kp=augmented-matrix d=4 section=augmented-matrix-sec2
? **From Algebra Practice Test WS19/20 Q2(a).** Write the augmented matrix of the system in $x_1, x_2, x_3$ (here $\lambda$ is a fixed number):

$$\begin{cases} x_1 + 2x_2 + \lambda x_3 = -3 \\ -2x_1 + x_2 - 2\lambda x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & \lambda & -3 \\ -2 & 1 & -2\lambda & 6 \\ 2 & 5 & -1 & 3 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is the coefficient matrix followed by a column with the right-hand sides. The equations are already in standard form, so we can read the numbers straight off.
**Step:** The coefficient part is $\begin{bmatrix} 1 & 2 & \lambda \\ -2 & 1 & -2\lambda \\ 2 & 5 & -1 \end{bmatrix}$. An entry may be an expression in $\lambda$, and it stays exactly as it appears.
**Step:** The right-hand sides are $-3, 6, 3$, and the sign of each must be kept. Appending them gives the $3 \times 4$ augmented matrix.
**Step:** A matrix with a letter in it describes a whole family of systems, one for each value of $\lambda$. Later we will ask for which $\lambda$ the system has one solution, none or many.

---

:: id=augmented-matrix-08 kp=augmented-matrix d=1 section=augmented-matrix-sec1
? Find the coefficient matrix of the system

$$\begin{cases} x - 2y = 4 \\ -3x + y = 0 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & -2 \\ -3 & 1 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix has one row per equation and one column per variable, in the order $x, y$. Each entry is the number multiplying that variable.
**Step:** In the first equation the coefficient of $x$ is $1$ (it is not written) and the coefficient of $y$ is $-2$. In the second, they are $-3$ and $1$.
**Step:** The right-hand sides $4$ and $0$ do not belong in the coefficient matrix.

---

:: id=augmented-matrix-09 kp=augmented-matrix d=2 section=augmented-matrix-sec1
? Find the coefficient matrix of the system

$$\begin{cases} -3x + y = 8 \\ 2y = -5 \end{cases}$$

**Answer:** \begin{pmatrix} -3 & 1 \\ 0 & 2 \end{pmatrix}

**Solution:**
**Step:** Every row of the coefficient matrix must show a coefficient for every variable, so first we make the missing ones visible. The second equation has no $x$, so it is $0x + 2y = -5$.
**Step:** Now read the coefficients in the order $x, y$. Row 1: $-3, 1$ (the unwritten coefficient of $y$ is $1$). Row 2: $0, 2$.
**Step:** The coefficient matrix is $\begin{bmatrix} -3 & 1 \\ 0 & 2 \end{bmatrix}$. If we had skipped the zero, the second row would have had one entry too few and the columns would no longer line up with the variables.

---

:: id=augmented-matrix-10 kp=augmented-matrix d=1 section=augmented-matrix-sec2
? Find the augmented matrix of the system

$$\begin{cases} x + 3y = 5 \\ -2x + y = 4 \end{cases}$$

**Answer:** \begin{pmatrix} 1 & 3 & 5 \\ -2 & 1 & 4 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is the coefficient matrix with an extra column on the right for the constants. The equations are already in standard form.
**Step:** The coefficients, in the order $x, y$, are $[1, 3]$ and $[-2, 1]$. The right-hand sides are $5$ and $4$.
**Step:** Put each constant at the end of its own row: $[1, 3 \mid 5]$ and $[-2, 1 \mid 4]$.

---

:: id=augmented-matrix-11 kp=augmented-matrix d=2 section=augmented-matrix-sec2
? Find the augmented matrix of the system in the variables $x, y, z$:

$$\begin{cases} 4x + z = 7 \\ x - 2y + z = 0 \end{cases}$$

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 4 & 0 & 1 & 7 \\ 1 & -2 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix has a column for each of $x, y, z$ and then a column for the constants. A variable that does not appear in an equation has coefficient $0$.
**Step:** Equation 1 has no $y$, so it is $4x + 0y + 1z = 7$ with row $[4, 0, 1 \mid 7]$. Equation 2 is $1x - 2y + 1z = 0$ with row $[1, -2, 1 \mid 0]$.
**Step:** A common slip is to leave the $0$ out and shift the $z$ coefficient into the $y$ column. Writing the equation with all three variables first prevents it.

---

:: id=augmented-matrix-12 kp=augmented-matrix d=1 section=augmented-matrix-sec3
? The augmented matrix of a system in $x, y$ is

$$\left[\begin{array}{cc|c} 2 & -1 & 5 \\ 3 & 4 & -2 \end{array}\right].$$

Which system is it?

1. $2x + y = 5$ and $3x + 4y = -2$
2. $2x - y = 5$ and $3x + 4y = 2$
3. $x - 2y = 5$ and $4x + 3y = -2$
4. $2x - y = 5$ and $3x + 4y = -2$
5. $2x - y = -5$ and $3x + 4y = 2$

**Correct:** 4

**Solution:**
**Step:** Each row of an augmented matrix is one equation. The entries before the bar are the coefficients of $x$ and $y$, in that order, and the entry after the bar is the right-hand side.
**Step:** Row 1 is $[2, -1 \mid 5]$, which reads $2x - y = 5$. Row 2 is $[3, 4 \mid -2]$, which reads $3x + 4y = -2$.
**Step:** The wrong options each break one reading rule: option 1 changes a sign, 2 changes the sign of a constant, 3 swaps the columns of $x$ and $y$, and 5 negates both constants.

---

:: id=augmented-matrix-13 kp=augmented-matrix d=2 section=augmented-matrix-sec3
? The augmented matrix of a system in $x, y, z$ is

$$\left[\begin{array}{ccc|c} 0 & \tfrac13 & -1 & 2 \\ 2 & 0 & 1 & 0 \\ 1 & -1 & 0 & 4 \end{array}\right].$$

Which system is it?

1. $\tfrac13y + z = 2$; $2x + z = 0$; $x - y = 4$
2. $\tfrac13y - z = 2$; $2x + y = 0$; $x - y = 4$
3. $\tfrac13y - z = 2$; $2x + z = 0$; $x - y = 4$
4. $\tfrac13x - z = 2$; $2y + z = 0$; $x - y = 4$
5. $\tfrac13y - z = 2$; $2x + z = 0$; $x + y = 4$

**Correct:** 3

**Solution:**
**Step:** Read the rows in turn. The columns before the bar belong to $x, y, z$ in that order, so a $0$ means the variable is absent from that equation, and the last column is the right-hand side.
**Step:** Row 1, $[0, \tfrac13, -1 \mid 2]$, is $0x + \tfrac13y - z = 2$, which is $\tfrac13y - z = 2$. Row 2, $[2, 0, 1 \mid 0]$, is $2x + z = 0$. Row 3, $[1, -1, 0 \mid 4]$, is $x - y = 4$.
**Step:** Check the others: option 1 flips the sign of $z$, option 2 puts the $z$ coefficient on $y$, option 4 shifts the variables by one column, and option 5 flips the sign of $y$ in equation 3.

---

:: id=augmented-matrix-14 kp=augmented-matrix d=1 section=augmented-matrix-sec4
? Find the augmented matrix, with the variables in the order $a, b$, of the system

$$\begin{cases} 3a + b = 4 \\ a - 2b = 1 \end{cases}$$

**Answer:** \begin{pmatrix} 3 & 1 & 4 \\ 1 & -2 & 1 \end{pmatrix}

**Solution:**
**Step:** The names of the variables do not change anything. The variables are $a, b$ in alphabetical order, so the first column is for $a$, the second for $b$, and the third is the constants.
**Step:** Equation 1 gives $[3, 1 \mid 4]$ and equation 2 gives $[1, -2 \mid 1]$. The unwritten coefficient of $b$ in equation 1 is $1$.
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 3 & 1 & 4 \\ 1 & -2 & 1 \end{array}\right]$.

---

:: id=augmented-matrix-15 kp=augmented-matrix d=2 section=augmented-matrix-sec4
? Find the augmented matrix, with the variables in the order $a, b, c, d$, of the system

$$\begin{cases} \dfrac b2 = d \\ a + 3 = c - b \\ c = 5 \end{cases}$$

Enter a $3 \times 5$ matrix. Move terms only by adding or subtracting.

**Answer:** \begin{pmatrix} 0 & \frac{1}{2} & 0 & -1 & 0 \\ 1 & 1 & -1 & 0 & -3 \\ 0 & 0 & 1 & 0 & 5 \end{pmatrix}

**Solution:**
**Step:** First put each equation in standard form: variables on the left in the order $a, b, c, d$, the constant on the right. All four variables must be accounted for, with $0$ for a missing one.
**Step:** Equation 1: subtract $d$ from both sides to get $\tfrac12b - d = 0$, which is $0a + \tfrac12 b + 0c - 1d = 0$. Equation 3 is simply $0a + 0b + 1c + 0d = 5$.
**Step:** Equation 2: add $b$ to both sides and subtract $c$ and $3$, giving $a + b - c = -3$, which is $1a + 1b - 1c + 0d = -3$.
**Step:** Read the rows: $\left[0, \tfrac12, 0, -1 \mid 0\right]$, $[1, 1, -1, 0 \mid -3]$ and $[0, 0, 1, 0 \mid 5]$.

---

:: id=augmented-matrix-16 kp=augmented-matrix d=4 section=augmented-matrix-sec2
? Find the augmented matrix, in the order $x, y, z$, of the system

$$\begin{cases} 2(x - y) = 3z + 1 \\ y - 4(x + z) = 2 - x \\ 5 = 2(x + y) - z \end{cases}$$

Enter a $3 \times 4$ matrix. Expand the brackets, then move terms only by adding or subtracting.

**Answer:** \begin{pmatrix} 2 & -2 & -3 & 1 \\ -3 & 1 & -4 & 2 \\ -2 & -2 & 1 & -5 \end{pmatrix}

**Solution:**
**Step:** Standard form needs every variable term on the left, in the order $x, y, z$, and the constant alone on the right. Brackets must be expanded first, because the coefficients are the numbers in front of each variable after expanding.
**Step:** Equation 1: expanding gives $2x - 2y = 3z + 1$. Subtract $3z$: $2x - 2y - 3z = 1$.
**Step:** Equation 2: expanding gives $y - 4x - 4z = 2 - x$. Add $x$ to both sides, then order the terms: $-3x + y - 4z = 2$.
**Step:** Equation 3: expanding gives $5 = 2x + 2y - z$. The variables are on the right, so subtract $2x + 2y - z$ from both sides and then subtract $5$: $-2x - 2y + z = -5$.
**Step:** The rows are $[2, -2, -3 \mid 1]$, $[-3, 1, -4 \mid 2]$ and $[-2, -2, 1 \mid -5]$. Check equation 2: $-3x + y - 4z$ has the right signs because the $-4z$ came from $-4(x+z)$.

---
