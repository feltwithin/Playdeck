:: id=systems-as-matrix-equations-01 kp=system-as-matrix-equation d=2 section=system-as-matrix-equation-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #16(a).** (In the sheet the unknowns are $x_1, x_2, x_3$ and the equation is $AX = B$.) Write the system

$$\begin{cases} x_1 - 3x_2 + 5x_3 = 7 \\ 9x_1 - x_2 + x_3 = -1 \\ x_1 + 5x_2 + 4x_3 = 0 \end{cases}$$

as $A\mathbf{x} = \mathbf{b}$. Enter the coefficient matrix $A$ as a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -3 & 5 \\ 9 & -1 & 1 \\ 1 & 5 & 4 \end{pmatrix}

**Solution:**
**Step:** In $A\mathbf{x} = \mathbf{b}$, the coefficient matrix $A$ has one row per equation and one column per unknown. Row $i$ lists the coefficients of $x_1, x_2, x_3$ in equation $i$, in that order.
**Step:** Equation 1 is already in standard form, with coefficients $1, -3, 5$. Equation 2 has coefficients $9, -1, 1$: a bare $-x_2$ means $-1$ and a bare $x_3$ means $1$.
**Step:** Equation 3 has coefficients $1, 5, 4$. Stacking the three rows gives the matrix above, and $\mathbf{b} = (7, -1, 0)$ collects the right-hand sides, though only $A$ was asked for.

---

:: id=systems-as-matrix-equations-02 kp=system-as-matrix-equation d=3 section=system-as-matrix-equation-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #16(b).** The system has four equations in four unknowns:

$$\begin{cases} x_1 - 3x_3 + x_4 = 7 \\ 5x_1 + x_2 - 8x_4 = 3 \\ 2x_1 - 5x_2 + 9x_3 - x_4 = 0 \\ 3x_2 - x_3 + 7x_4 = 2 \end{cases}$$

Write it as $A\mathbf{x} = \mathbf{b}$ and enter the coefficient matrix $A$ as a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & -3 & 1 \\ 5 & 1 & 0 & -8 \\ 2 & -5 & 9 & -1 \\ 0 & 3 & -1 & 7 \end{pmatrix}

**Solution:**
**Step:** The rule does not depend on size: row $i$ of $A$ holds the coefficients of $x_1, x_2, x_3, x_4$ in equation $i$, and an unknown that does not appear gets coefficient $0$. Four equations and four unknowns give a $4 \times 4$ matrix.
**Step:** Equation 1 has no $x_2$, so its row is $(1, 0, -3, 1)$. Equation 2 has no $x_3$, so its row is $(5, 1, 0, -8)$.
**Step:** Equation 3 has all four unknowns, so its row is $(2, -5, 9, -1)$. Equation 4 has no $x_1$, so its row is $(0, 3, -1, 7)$.
**Step:** Check by counting: each row should have exactly four entries, one per unknown. A row with a missing $0$ would be one entry short, which is the usual slip in a system like this.

---

:: id=systems-as-matrix-equations-03 kp=system-as-matrix-equation d=1 section=system-as-matrix-equation-sec1
? The system

$$\begin{cases} 6x - 2y + z = 1 \\ x - 5y + 8z = 3 \\ 4x - 2y - z = 9 \end{cases}$$

is written as

$$\begin{bmatrix} 6 & a & 1 \\ 1 & b & c \\ 4 & -2 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 1 \\ 3 \\ 9 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** -2
**Input:** $b =$
**Answer:** -5
**Input:** $c =$
**Answer:** 8

**Solution:**
**Step:** Row $i$ of the coefficient matrix lists the coefficients of $x$, $y$, $z$ in equation $i$. So we read the blanks straight from the equations, which are already in standard form.
**Step:** Row 1 comes from $6x - 2y + z = 1$. Its $y$-coefficient is $-2$, so $a = -2$.
**Step:** Row 2 comes from $x - 5y + 8z = 3$, with coefficients $1, -5, 8$. So $b = -5$ and $c = 8$.

---

:: id=systems-as-matrix-equations-04 kp=system-as-matrix-equation d=1 section=system-as-matrix-equation-sec1
? The system

$$\begin{cases} 3x + 7y + 2z = 4 \\ x - y + 5z = 8 \\ 2x + 4y - z = 6 \end{cases}$$

is written as

$$\begin{bmatrix} 3 & 7 & a \\ b & -1 & 5 \\ 2 & c & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 4 \\ 8 \\ 6 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** 2
**Input:** $b =$
**Answer:** 1
**Input:** $c =$
**Answer:** 4

**Solution:**
**Step:** Each row of the matrix lists the coefficients of $x$, $y$, $z$ in one equation, in that order, and the three equations are already in standard form.
**Step:** Row 1 is $3x + 7y + 2z = 4$, so its $z$-coefficient is $a = 2$.
**Step:** Row 2 is $x - y + 5z = 8$. A bare $x$ means $1x$, so $b = 1$. Row 3 is $2x + 4y - z = 6$, so its $y$-coefficient is $c = 4$.

---

:: id=systems-as-matrix-equations-05 kp=system-as-matrix-equation d=2 section=system-as-matrix-equation-sec2
? The system

$$\begin{cases} 3y - z = 2 + x \\ 2x = 5y + 4 \\ z + 6 - 2x = 0 \end{cases}$$

is written as

$$\begin{bmatrix} -1 & 3 & -1 \\ 2 & a & 0 \\ b & 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 2 \\ c \\ -6 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** -5
**Input:** $b =$
**Answer:** -2
**Input:** $c =$
**Answer:** 4

**Solution:**
**Step:** The coefficients can only be read once each equation is in standard form: unknowns on the left in the order $x, y, z$, only a number on the right. Moving a term across the equals sign flips its sign.
**Step:** Equation 2 is $2x = 5y + 4$. Subtract $5y$ from both sides to get $2x - 5y + 0z = 4$. So $a = -5$ and $c = 4$.
**Step:** Equation 3 is $z + 6 - 2x = 0$. Subtract $6$ from both sides and write the unknowns in order: $-2x + 0y + z = -6$. So $b = -2$, and the $-6$ agrees with the constant given in the matrix.
**Step:** Equation 1 gives a check of the method: $3y - z = 2 + x$ becomes $-x + 3y - z = 2$, which matches the first row we were shown.

---

:: id=systems-as-matrix-equations-06 kp=system-as-matrix-equation d=2 section=system-as-matrix-equation-sec2
? The system

$$\begin{cases} z = 7 \\ x + y = 2z - 1 \\ 5y - 3x + 2 = 4 \end{cases}$$

is written as

$$\begin{bmatrix} a & 0 & 1 \\ 1 & 1 & -2 \\ -3 & b & 0 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 7 \\ -1 \\ c \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** 0
**Input:** $b =$
**Answer:** 5
**Input:** $c =$
**Answer:** 2

**Solution:**
**Step:** Put each equation into standard form first: $x$, $y$, $z$ in order on the left, a single number on the right. An unknown that is missing gets coefficient $0$.
**Step:** Equation 1 is just $z = 7$, which is $0x + 0y + z = 7$. So $a = 0$.
**Step:** Equation 3 is $5y - 3x + 2 = 4$. Subtract $2$ from both sides and reorder: $-3x + 5y + 0z = 2$. So $b = 5$ and $c = 2$.
**Step:** Equation 2 is $x + y = 2z - 1$, which becomes $x + y - 2z = -1$. This matches the second row and the given $-1$, so the reorganizing is consistent.

---

:: id=systems-as-matrix-equations-07 kp=system-as-matrix-equation d=3 section=system-as-matrix-equation-sec2
? The system

$$\begin{cases} 2x + y - x + 3z = 4 + 2y \\ 3z - y = 2x + 7 + z \\ 4y - x + z = 3y + 8 \end{cases}$$

is written as

$$\begin{bmatrix} 1 & a & 3 \\ -2 & -1 & b \\ -1 & 1 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 4 \\ 7 \\ c \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** -1
**Input:** $b =$
**Answer:** 2
**Input:** $c =$
**Answer:** 8

**Solution:**
**Step:** Each equation must reach standard form before we read anything: move all unknowns left, all numbers right, then **combine like terms** so each unknown appears once, in the order $x, y, z$.
**Step:** Equation 1: the left side has $2x - x = x$, and subtracting $2y$ from both sides turns $y - 2y$ into $-y$. The result is $x - y + 3z = 4$, so $a = -1$.
**Step:** Equation 2: subtract $2x$ and $z$ from both sides, and add $y$ to both sides: $-2x - y + (3z - z) = 7$, that is $-2x - y + 2z = 7$. So $b = 2$.
**Step:** Equation 3: subtract $3y$ from both sides, which turns $4y - 3y$ into $y$. The result is $-x + y + z = 8$, so $c = 8$.
**Step:** The three standard-form rows agree with the numbers already shown in the matrix, which is a quick check that no sign slipped.

---

:: id=systems-as-matrix-equations-08 kp=system-as-matrix-equation d=4 section=system-as-matrix-equation-sec2
? Write the system

$$\begin{cases} 5x - 2y = 3z + 1 \\ y + 4z = 2x - 9 \\ 3x + z - 2y = x + 6 \end{cases}$$

as $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = (x, y, z)$. Enter the coefficient matrix $A$ as a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 5 & -2 & -3 \\ -2 & 1 & 4 \\ 2 & -2 & 1 \end{pmatrix}

**Solution:**
**Step:** The coefficient matrix has one row per equation, and row $i$ lists the coefficients of $x, y, z$ in equation $i$ once it is in standard form: unknowns on the left in that order (like terms combined), a number on the right.
**Step:** Equation 1: subtract $3z$ from both sides, giving $5x - 2y - 3z = 1$. The row is $(5, -2, -3)$.
**Step:** Equation 2: subtract $2x$ from both sides, giving $-2x + y + 4z = -9$. The row is $(-2, 1, 4)$. The $y$ is a bare $y$, so its coefficient is $1$.
**Step:** Equation 3 has $x$ on both sides. Subtract $x$ from both sides, so $3x - x = 2x$, and the equation is $2x - 2y + z = 6$. The row is $(2, -2, 1)$.
**Step:** Stack the rows. The common slip is to read $3x$ as the coefficient of $x$ in the third row, forgetting the $x$ on the right-hand side; combining first gives $2$.

---

:: id=systems-as-matrix-equations-09 kp=system-as-matrix-equation d=3 section=system-as-matrix-equation-sec2
? Write the system

$$\begin{cases} 4 - z = 2x + y \\ 3y = x + 5 + 2z \\ z + 7 = y \end{cases}$$

as $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = (x, y, z)$. Enter the constant vector $\mathbf{b}$ as a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 4 \\ 5 \\ -7 \end{pmatrix}

**Solution:**
**Step:** The constant vector $\mathbf{b}$ holds, in order, the number on the right-hand side of each equation once it is in standard form (unknowns left, numbers right).
**Step:** Equation 1: move $z$ and $2x$ and $y$ so the unknowns are on the left, leaving the $4$ alone on the right: $2x + y + z = 4$. The first entry of $\mathbf{b}$ is $4$.
**Step:** Equation 2: subtract $x$ and $2z$ from both sides, giving $-x + 3y - 2z = 5$. The second entry is $5$.
**Step:** Equation 3: subtract $7$ and $y$ so that $y$ moves left and $7$ moves right: $-y + z = -7$. The third entry is $-7$, with a sign flip because the $7$ crossed the equals sign.

---

:: id=systems-as-matrix-equations-10 kp=system-as-matrix-equation d=5 section=system-as-matrix-equation-sec2
? Write the system

$$\begin{cases} x_1 + 2x_2 = x_3 + 5 \\ 3x_4 - x_2 = 2x_1 + 4 \\ x_3 + x_4 - x_1 = 3x_3 - 2 \\ 2x_2 + x_3 = 6 - x_4 \end{cases}$$

as $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = (x_1, x_2, x_3, x_4)$. Enter the coefficient matrix $A$ as a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -1 & 0 \\ -2 & -1 & 0 & 3 \\ -1 & 0 & -2 & 1 \\ 0 & 2 & 1 & 1 \end{pmatrix}

**Solution:**
**Step:** For any size, row $i$ of $A$ holds the coefficients of $x_1, \dots, x_4$ in equation $i$ after it is put in standard form: unknowns on the left in order, like terms combined, a number on the right. A missing unknown has coefficient $0$.
**Step:** Equation 1: subtract $x_3$ from both sides, giving $x_1 + 2x_2 - x_3 = 5$. There is no $x_4$, so the row is $(1, 2, -1, 0)$.
**Step:** Equation 2: subtract $2x_1$ from both sides and reorder, giving $-2x_1 - x_2 + 3x_4 = 4$. There is no $x_3$, so the row is $(-2, -1, 0, 3)$.
**Step:** Equation 3 has $x_3$ on both sides. Subtract $3x_3$ from both sides: $x_3 - 3x_3 = -2x_3$. The equation becomes $-x_1 - 2x_3 + x_4 = -2$, with no $x_2$, so the row is $(-1, 0, -2, 1)$.
**Step:** Equation 4: add $x_4$ to both sides, giving $2x_2 + x_3 + x_4 = 6$. There is no $x_1$, so the row is $(0, 2, 1, 1)$.
**Step:** Stack the rows. Check: every row has four entries, and the constant vector would be $(5, 4, -2, 6)$.

---

:: id=systems-as-matrix-equations-11 kp=system-as-matrix-equation d=4 section=system-as-matrix-equation-sec2
? The system

$$\begin{cases} 3x - 2y + z - x = 2y + 5 \\ y - z = 4x - 3 + 2z \\ 2z + 5x = y - 2x + 9 \end{cases}$$

is written as

$$\begin{bmatrix} 2 & a & 1 \\ -4 & 1 & b \\ c & -1 & 2 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 5 \\ -3 \\ 9 \end{bmatrix}.$$

Find $a$, $b$ and $c$.

**Input:** $a =$
**Answer:** -4
**Input:** $b =$
**Answer:** -3
**Input:** $c =$
**Answer:** 7

**Solution:**
**Step:** Every entry is a coefficient in the standard form of its equation: unknowns on the left in the order $x, y, z$ with like terms combined, a number on the right. Here several equations have the same unknown on both sides, so combining is the main task.
**Step:** Equation 1: on the left $3x - x = 2x$. Subtract $2y$ from both sides, so the $y$-terms are $-2y - 2y = -4y$. The equation is $2x - 4y + z = 5$, so $a = -4$.
**Step:** Equation 2: subtract $4x$ and $2z$ from both sides, so the $z$-terms are $-z - 2z = -3z$. The equation is $-4x + y - 3z = -3$, so $b = -3$.
**Step:** Equation 3: add $2x$ to both sides, so the $x$-terms are $5x + 2x = 7x$, and subtract $y$. The equation is $7x - y + 2z = 9$, so $c = 7$.
**Step:** Compare with the given entries: the $5$, $-3$, $9$ on the right and the entries $2, 1, -4, 1, -1, 2$ all agree, which confirms the signs.

---

:: id=systems-as-matrix-equations-12 kp=system-as-matrix-equation d=1 section=system-as-matrix-equation-sec1
? Write the system

$$\begin{cases} 2x - y + 3z = 5 \\ 4y - z = -3 \\ x + z = 0 \end{cases}$$

as $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = (x, y, z)$. Enter the constant vector $\mathbf{b}$ as a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 5 \\ -3 \\ 0 \end{pmatrix}

**Solution:**
**Step:** In $A\mathbf{x} = \mathbf{b}$, the vector $\mathbf{b}$ is the column of right-hand sides, one entry per equation, in the order the equations are written.
**Step:** The three equations are already in standard form, with only a number on the right. Their right-hand sides are $5$, $-3$ and $0$.
**Step:** Stack them as a column. The $0$ is a real entry and must be written: dropping it would leave a $2 \times 1$ vector that no longer matches the three rows of $A$.
