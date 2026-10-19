:: id=rref-01 kp=rref d=1 section=rref-sec1
? Consider the system

$$\begin{cases} x + 3y - 2z = 5 \\ y + 4z = -3 \\ z = 2 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 42 \\ 0 & 1 & 0 & -11 \\ 0 & 0 & 1 & 2 \end{pmatrix}

**Solution:**
**Step:** The reduced row echelon form (RREF) has every pivot equal to $1$ and every entry above and below a pivot equal to $0$. The system is already in echelon form with pivots $1$, so only the backward phase is needed: clear the entries above the pivots, from the last pivot back to the first. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\ 0 & 1 & 4 & -3 \\ 0 & 0 & 1 & 2 \end{array}\right]$.
**Step:** Use the pivot in row 3 to clear column 3. $R_2 := R_2 + (-4)R_3$ gives $[0\ \ 1\ \ 0\ |\ -11]$, because $-3 - 8 = -11$. $R_1 := R_1 + 2R_3$ gives $[1\ \ 3\ \ 0\ |\ 9]$.
**Step:** Use the pivot in row 2 to clear column 2. $R_1 := R_1 + (-3)R_2$ gives $[1\ \ 0\ \ 0\ |\ 9 + 33] = [1\ \ 0\ \ 0\ |\ 42]$. The matrix is the one shown.

---

:: id=rref-02 kp=rref d=1 section=rref-sec1
? Consider the system

$$\begin{cases} x - y + 2z = 9 \\ y + 3z = 8 \\ z = 2 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system.

**Input:** $x =$
**Answer:** 7
**Input:** $y =$
**Answer:** 2
**Input:** $z =$
**Answer:** 2

**Solution:**
**Step:** The system is already in echelon form, so we only clear above the pivots, bottom to top. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 2 & 9 \\ 0 & 1 & 3 & 8 \\ 0 & 0 & 1 & 2 \end{array}\right]$.
**Step:** Clear column 3 with the pivot in row 3. $R_2 := R_2 + (-3)R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$, and $R_1 := R_1 + (-2)R_3$ gives $[1\ \ -1\ \ 0\ |\ 5]$.
**Step:** Clear column 2 with the pivot in row 2. $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 0\ |\ 7]$. The RREF has $1$s on the diagonal, so it reads $x = 7$, $y = 2$, $z = 2$.
**Step:** Check in the first equation: $7 - 2 + 2(2) = 9$ ✓.

---

:: id=rref-03 kp=rref d=2 section=rref-sec2
? Consider the system

$$\begin{cases} x + y + z = 2 \\ 2x + y - z = 5 \\ 3x - y + 2z = -1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 0 & 2 \\ 0 & 0 & 1 & -1 \end{pmatrix}

**Solution:**
**Step:** Gauss-Jordan elimination has two phases. The forward phase makes each pivot $1$ and clears below it, left to right. The backward phase clears above each pivot, right to left. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 2 & 1 & -1 & 5 \\ 3 & -1 & 2 & -1 \end{array}\right]$.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ -3\ |\ 1]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ -4\ \ -1\ |\ -7]$.
**Step:** Forward phase, column 2: $R_2 := -R_2$ gives $[0\ \ 1\ \ 3\ |\ -1]$. Then $R_3 := R_3 + 4R_2$ gives $[0\ \ 0\ \ 11\ |\ -11]$, and $R_3 := \tfrac1{11}R_3$ gives $[0\ \ 0\ \ 1\ |\ -1]$.
**Step:** Backward phase: $R_2 := R_2 + (-3)R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$, and $R_1 := R_1 + (-1)R_3$ gives $[1\ \ 1\ \ 0\ |\ 3]$. Then $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ 0\ |\ 1]$. The matrix is the one shown.

---

:: id=rref-04 kp=rref d=2 section=rref-sec2
? Consider the system

$$\begin{cases} x + 2y - z = 3 \\ 2x + 5y - z = 8 \\ -x - y + 3z = 1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system.

**Input:** $x =$
**Answer:** 5
**Input:** $y =$
**Answer:** 0
**Input:** $z =$
**Answer:** 2

**Solution:**
**Step:** We run the forward phase to reach echelon form with pivots $1$, and then the backward phase to clear above the pivots. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 5 & -1 & 8 \\ -1 & -1 & 3 & 1 \end{array}\right]$.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 1\ \ 2\ |\ 4]$.
**Step:** Forward phase, column 2: the pivot in row 2 is already $1$. $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 1\ |\ 2]$, a pivot equal to $1$.
**Step:** Backward phase: $R_2 := R_2 + (-1)R_3$ gives $[0\ \ 1\ \ 0\ |\ 0]$, and $R_1 := R_1 + R_3$ gives $[1\ \ 2\ \ 0\ |\ 5]$. Then $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 5]$.
**Step:** The RREF reads $x = 5$, $y = 0$, $z = 2$. Check in the third equation: $-5 - 0 + 6 = 1$ ✓.

---

:: id=rref-05 kp=rref d=3 section=rref-sec3
? Consider the system

$$\begin{cases} x - 2y + z = 3 \\ 2x - 3y + 4z = 8 \\ -x + y - 3z = -5 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 7-5z
**Input:** $y =$
**Answer:** 2-2z

**Solution:**
**Step:** In Gauss-Jordan elimination, the basic variables belong to the pivot columns, and the free variables to the other columns. After the forward phase we clear above the pivots only. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 3 \\ 2 & -3 & 4 & 8 \\ -1 & 1 & -3 & -5 \end{array}\right]$.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 2\ |\ 2]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -1\ \ -2\ |\ -2]$.
**Step:** Forward phase, column 2: $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Backward phase: $R_1 := R_1 + 2R_2$ gives $[1\ \ 0\ \ 5\ |\ 7]$. The RREF is $\left[\begin{array}{ccc|c} 1 & 0 & 5 & 7 \\ 0 & 1 & 2 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$.
**Step:** Row 1 says $x + 5z = 7$, so $x = 7 - 5z$. Row 2 says $y + 2z = 2$, so $y = 2 - 2z$. Check with $z = 1$: $x = 2$, $y = 0$, and $2 - 0 + 1 = 3$ ✓.

---

:: id=rref-06 kp=rref d=3 section=rref-sec3
? Consider the system

$$\begin{cases} x - y + 3z = 2 \\ 2x - y + 5z = 3 \\ -x + 3y - 5z = 1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & -1 & 0 \\ 0 & 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 3 & 2 \\ 2 & -1 & 5 & 3 \\ -1 & 3 & -5 & 1 \end{array}\right]$. The right-hand column is allowed to hold a pivot. When it does, we clear it like any other pivot column.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ -1\ |\ -1]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 2\ \ -2\ |\ 3]$.
**Step:** Forward phase, column 2: $R_3 := R_3 + (-2)R_2$ gives $[0\ \ 0\ \ 0\ |\ 5]$. Column 3 has no pivot, so the next pivot is the $5$ in column 4. Scale it: $R_3 := \tfrac15 R_3$ gives $[0\ \ 0\ \ 0\ |\ 1]$.
**Step:** Backward phase: clear above the pivot in column 4. $R_2 := R_2 + R_3$ gives $[0\ \ 1\ \ -1\ |\ 0]$, and $R_1 := R_1 + (-2)R_3$ gives $[1\ \ -1\ \ 3\ |\ 0]$. Then clear above the pivot in column 2: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 2\ |\ 0]$.
**Step:** The matrix is the one shown. Its last row reads $0 = 1$, so this system has no solution. A pivot in the right-hand column always means that.

---

:: id=rref-07 kp=rref d=2 section=rref-sec4
? Consider the system

$$\begin{cases} 2x - 4y + 2z = 6 \\ -3x + 6y - 3z = -9 \\ x - 2y + z = 3 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

**Answer:** 3+2y-z

**Solution:**
**Step:** Each equation is a multiple of $x - 2y + z = 3$: the first is $2$ times it, the second is $-3$ times it. So elimination should leave one pivot and two zero rows. The augmented matrix is $\left[\begin{array}{ccc|c} 2 & -4 & 2 & 6 \\ -3 & 6 & -3 & -9 \\ 1 & -2 & 1 & 3 \end{array}\right]$.
**Step:** Swap $R_1 \leftrightarrow R_3$ to put a $1$ at the top, giving $[1\ \ -2\ \ 1\ |\ 3]$. Then $R_2 := R_2 + 3R_1$ gives a zero row, and $R_3 := R_3 + (-2)R_1$ gives a zero row.
**Step:** There is one pivot and nothing above it, so the RREF is $\left[\begin{array}{ccc|c} 1 & -2 & 1 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$. Only $x$ is basic.
**Step:** Row 1 says $x - 2y + z = 3$, so $x = 3 + 2y - z$.

---

:: id=rref-08 kp=rref d=1 section=rref-sec4
? Consider the system

$$\begin{cases} -2x + 2y + 4z = 6 \\ x - y - 2z = -3 \\ 3x - 3y - 6z = -9 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form. Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -1 & -2 & -3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} -2 & 2 & 4 & 6 \\ 1 & -1 & -2 & -3 \\ 3 & -3 & -6 & -9 \end{array}\right]$. All three rows are multiples of one another, so we expect a single pivot.
**Step:** Make the pivot $1$ with $R_1 := -\tfrac12 R_1$, giving $[1\ \ -1\ \ -2\ |\ -3]$. This equals row 2, so $R_2 := R_2 + (-1)R_1$ gives a zero row. Also $R_3 := R_3 + (-3)R_1$ gives a zero row.
**Step:** One pivot with nothing above it means no backward phase is needed. The matrix is the one shown.

---

:: id=rref-09 kp=rref d=1 section=rref-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #4(a).** The augmented matrix of a system in $x, y, z$ is in reduced row echelon form:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 5 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 4 \end{array}\right]$$

Write the system it represents and solve it.

**Input:** $x =$
**Answer:** 5
**Input:** $y =$
**Answer:** -2
**Input:** $z =$
**Answer:** 4

**Solution:**
**Step:** Each row of an augmented matrix is one equation: the entries left of the bar are the coefficients of $x, y, z$, and the entry after the bar is the right-hand side.
**Step:** Row 1 is $1x + 0y + 0z = 5$, row 2 is $0x + 1y + 0z = -2$, and row 3 is $0x + 0y + 1z = 4$. So the system is $x = 5$, $y = -2$, $z = 4$.
**Step:** This is why we reduce all the way to RREF: the solution can be read off with no substitution at all.

---

:: id=rref-10 kp=rref d=2 section=rref-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #4(b).** The augmented matrix of a system in $x, y, z, t$ is in reduced row echelon form:

$$\left[\begin{array}{cccc|c} 1 & 0 & 0 & 4 & -1 \\ 0 & 1 & 0 & 2 & 6 \\ 0 & 0 & 1 & 3 & 2 \end{array}\right]$$

Solve the system. The variable $t$ is free. Write $x$, $y$, $z$ in terms of $t$.

**Input:** $x =$
**Answer:** -1-4t
**Input:** $y =$
**Answer:** 6-2t
**Input:** $z =$
**Answer:** 2-3t

**Solution:**
**Step:** The pivots are in columns $1$, $2$ and $3$, so $x$, $y$ and $z$ are basic. Column $4$ has no pivot, so $t$ is free: it may be any number.
**Step:** Row 1 reads $x + 4t = -1$. Move the free-variable term to the right, flipping its sign: $x = -1 - 4t$.
**Step:** Row 2 reads $y + 2t = 6$, so $y = 6 - 2t$. Row 3 reads $z + 3t = 2$, so $z = 2 - 3t$.
**Step:** Check with $t = 0$: $(x, y, z) = (-1, 6, 2)$, and each row holds ✓.

---

:: id=rref-11 kp=rref d=4 section=rref-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #4(c).** The augmented matrix of a system in $x, y, z, w, v$ is in reduced row echelon form:

$$\left[\begin{array}{ccccc|c} 1 & 6 & 0 & 0 & 4 & -2 \\ 0 & 0 & 1 & 0 & 3 & 1 \\ 0 & 0 & 0 & 1 & 5 & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]$$

Solve the system. The variables $y$ and $v$ are free. Write $x$, $z$, $w$ in terms of $y$ and $v$.

**Input:** $x =$
**Answer:** -2-6y-4v
**Input:** $z =$
**Answer:** 1-3v
**Input:** $w =$
**Answer:** 2-5v

**Solution:**
**Step:** The pivots are the leading $1$s, in columns $1$, $3$ and $4$. So $x$, $z$ and $w$ are basic. Columns $2$ and $5$ have no pivot, so $y$ and $v$ are free. The zero row says $0 = 0$ and is dropped.
**Step:** Row 1 reads $x + 6y + 4v = -2$. The entries $6$ and $4$ sit in the non-pivot columns, so they go to the right with flipped signs: $x = -2 - 6y - 4v$.
**Step:** Row 2 reads $z + 3v = 1$ (there is no $y$ term, because the entry in column 2 is $0$), so $z = 1 - 3v$.
**Step:** Row 3 reads $w + 5v = 2$, so $w = 2 - 5v$. Check with $y = 0$, $v = 1$: $x = -6$, $z = -2$, $w = -3$, and row 1 gives $-6 + 0 + 4 = -2$ ✓.

---

:: id=rref-12 kp=rref d=4 section=rref-sec4
? **From Algebra Exercise Sheet "Linear Equation Systems" #4(d).** The augmented matrix of a system in $x, y, z, t, w$ is in reduced row echelon form:

$$\left[\begin{array}{ccccc|c} 1 & 2 & 0 & 3 & 0 & 7 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array}\right]$$

Solve the system. The variables $y$ and $t$ are free. Write $x$, $z$, $w$ in terms of $y$ and $t$.

**Input:** $x =$
**Answer:** 7-2y-3t
**Input:** $z =$
**Answer:** 1
**Input:** $w =$
**Answer:** 2

**Solution:**
**Step:** The leading $1$s are in columns $1$, $3$ and $5$, so $x$, $z$ and $w$ are basic, and the variables of columns $2$ and $4$, namely $y$ and $t$, are free.
**Step:** Row 1 reads $x + 2y + 3t = 7$, so $x = 7 - 2y - 3t$.
**Step:** Row 2 reads $z = 1$, because its entries in the free columns $2$ and $4$ are both $0$. Row 3 reads $w = 2$ for the same reason. A basic variable can be a constant when its row has no free-variable terms.
**Step:** Check by counting: five unknowns minus three pivots gives two free variables ✓.

---

:: id=rref-13 kp=rref d=3 section=rref-sec2
? Consider the system

$$\begin{cases} y + 2z = 8 \\ x + 2y = 5 \\ 2x + y + 3z = 13 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system.

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** 2
**Input:** $z =$
**Answer:** 3

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 0 & 1 & 2 & 8 \\ 1 & 2 & 0 & 5 \\ 2 & 1 & 3 & 13 \end{array}\right]$. The top-left entry is $0$, so the first pivot needs a row exchange: swap $R_1 \leftrightarrow R_2$, which puts $[1\ \ 2\ \ 0\ |\ 5]$ on top.
**Step:** Forward phase, column 1: $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -3\ \ 3\ |\ 3]$. Row 2, $[0\ \ 1\ \ 2\ |\ 8]$, already has $0$ in column 1.
**Step:** Forward phase, column 2: the pivot in row 2 is $1$. $R_3 := R_3 + 3R_2$ gives $[0\ \ 0\ \ 9\ |\ 27]$, and $R_3 := \tfrac19 R_3$ gives $[0\ \ 0\ \ 1\ |\ 3]$.
**Step:** Backward phase: $R_2 := R_2 + (-2)R_3$ gives $[0\ \ 1\ \ 0\ |\ 2]$. Then $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 1]$. The RREF reads $x = 1$, $y = 2$, $z = 3$.
**Step:** Check in the third equation: $2(1) + 2 + 3(3) = 13$ ✓.

---

:: id=rref-14 kp=rref d=3 section=rref-sec2
? Consider the system

$$\begin{cases} 2x + y = 3 \\ x + 2y + z = 1 \\ y + 2z = 1 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system.

**Input:** $x =$
**Answer:** 2
**Input:** $y =$
**Answer:** -1
**Input:** $z =$
**Answer:** 1

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 2 & 1 & 0 & 3 \\ 1 & 2 & 1 & 1 \\ 0 & 1 & 2 & 1 \end{array}\right]$. We could scale row 1 by $\tfrac12$, but swapping $R_1 \leftrightarrow R_2$ gives a pivot $1$ without fractions: row 1 becomes $[1\ \ 2\ \ 1\ |\ 1]$ and row 2 becomes $[2\ \ 1\ \ 0\ |\ 3]$.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -3\ \ -2\ |\ 1]$. Row 3 already has $0$ in column 1.
**Step:** Forward phase, column 2: make the pivot $1$ with $R_2 := -\tfrac13 R_2$, giving $\left[0\ \ 1\ \ \tfrac23\ |\ -\tfrac13\right]$. Then $R_3 := R_3 + (-1)R_2$ gives $\left[0\ \ 0\ \ \tfrac43\ |\ \tfrac43\right]$, and $R_3 := \tfrac34 R_3$ gives $[0\ \ 0\ \ 1\ |\ 1]$.
**Step:** Backward phase: $R_2 := R_2 + \left(-\tfrac23\right)R_3$ gives $[0\ \ 1\ \ 0\ |\ -1]$, and $R_1 := R_1 + (-1)R_3$ gives $[1\ \ 2\ \ 0\ |\ 0]$. Then $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 0\ \ 0\ |\ 2]$.
**Step:** The RREF reads $x = 2$, $y = -1$, $z = 1$. Check in the first equation: $2(2) + (-1) = 3$ ✓.

---

:: id=rref-15 kp=rref d=3 section=rref-sec3
? Consider the system

$$\begin{cases} x + 3y - 2z = 4 \\ 2x + 5y + z = 9 \\ -x - 4y + 7z = -3 \end{cases}$$

Use the standard Gauss-Jordan method to reduce its augmented matrix to reduced row echelon form, and then solve the system. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 7-13z
**Input:** $y =$
**Answer:** -1+5z

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 3 & -2 & 4 \\ 2 & 5 & 1 & 9 \\ -1 & -4 & 7 & -3 \end{array}\right]$. The first pivot is already $1$, so we clear below it.
**Step:** Forward phase, column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ 5\ |\ 1]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -1\ \ 5\ |\ 1]$. These two rows are equal.
**Step:** Forward phase, column 2: make the pivot $1$ with $R_2 := -R_2$, giving $[0\ \ 1\ \ -5\ |\ -1]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Backward phase: $R_1 := R_1 + (-3)R_2$ gives $[1\ \ 0\ \ 13\ |\ 7]$. The RREF is $\left[\begin{array}{ccc|c} 1 & 0 & 13 & 7 \\ 0 & 1 & -5 & -1 \\ 0 & 0 & 0 & 0 \end{array}\right]$.
**Step:** Row 1 says $x + 13z = 7$, so $x = 7 - 13z$. Row 2 says $y - 5z = -1$, so $y = -1 + 5z$. Check with $z = 1$: $x = -6$, $y = 4$, and $-6 + 12 - 2 = 4$ ✓.
