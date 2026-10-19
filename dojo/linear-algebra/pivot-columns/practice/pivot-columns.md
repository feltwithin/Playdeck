:: id=pivot-columns-01 kp=pivot-columns d=2 section=pivot-columns-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** The system

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

is in row echelon form. Enter the pivot columns of its coefficient matrix, one per box.

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** The pivot of a row is its first non-zero entry, and a pivot column is a column that contains one. The columns of the coefficient matrix are the columns of the unknowns $x_1, \dots, x_5$, in order, so we look at where each equation starts.
**Step:** Equation 1 starts with $x_1$ (coefficient $1$), so its pivot is in column $1$. Equation 2 has no $x_1$ term, and starts with $x_2$, so its pivot is in column $2$. Equation 3 has no $x_1, x_2, x_3$ terms and starts with $x_4$, so its pivot is in column $4$.
**Step:** The pivot columns are $1$, $2$ and $4$. The later coefficients, such as the $2$ of $x_3$ in equation 1, are not pivots, because they do not come first in their rows.

---

:: id=pivot-columns-02 kp=pivot-columns d=2 section=pivot-columns-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** The system

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

is in row echelon form. Which of $x_1, \dots, x_5$ are the free variables? Enter the numbers of their subscripts, one per box.

**Input:** $i =$
**Answer:** 3
**Input:** $i =$
**Answer:** 5
**Order:** any

**Solution:**
**Step:** A variable is **basic** when its column is a pivot column, and **free** when its column is a non-pivot column. Free variables can take any value, and then the basic variables are determined by back substitution.
**Step:** The pivot columns of this system are $1$, $2$ and $4$, because the equations start with $x_1$, $x_2$ and $x_4$. So $x_1$, $x_2$ and $x_4$ are basic.
**Step:** The remaining columns, $3$ and $5$, are the non-pivot columns. So the free variables are $x_3$ and $x_5$, and the subscripts are $3$ and $5$.
**Step:** Check by counting: there are $5$ unknowns and $3$ pivots, so there must be $5 - 3 = 2$ free variables ✓.

---

:: id=pivot-columns-03 kp=pivot-columns d=1 section=pivot-columns-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** The system

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

is in row echelon form. Enter the pivot columns of its coefficient matrix, one per box.

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 3
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Each equation gives one row of the coefficient matrix, and the pivot of a row is its first non-zero entry. The columns correspond to $x_1, x_2, x_3, x_4$.
**Step:** Equation 1 starts with $x_1$, so its pivot is in column $1$. Equation 2 has no $x_1$ and no $x_2$ term, so it starts with $x_3$, giving a pivot in column $3$. Equation 3 is just $x_4 = 5$, so its pivot is in column $4$.
**Step:** The pivot columns are $1$, $3$ and $4$. Column $2$ has no pivot, even though $x_2$ appears in equation 1.

---

:: id=pivot-columns-04 kp=pivot-columns d=1 section=pivot-columns-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** The system

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

is in row echelon form, and exactly one of its variables is free. Enter the subscript of the free variable.

**Answer:** 2

**Solution:**
**Step:** A variable is free exactly when its column is a non-pivot column. The pivots are the first non-zero entries of the rows: $x_1$ in equation 1, $x_3$ in equation 2, and $x_4$ in equation 3.
**Step:** So $x_1$, $x_3$ and $x_4$ are basic, and the only variable left over is $x_2$. It is free: it can be any number, and then $x_4 = 5$, $x_3 = -2$ and $x_1 = 2x_2 - 17$ follow by back substitution.
**Step:** The subscript of the free variable is $2$. Check by counting: $4$ unknowns minus $3$ pivots leaves $1$ free variable ✓.

---

:: id=pivot-columns-05 kp=pivot-columns d=3 section=pivot-columns-sec3
? **From Algebra Practice Test WS19/20 Q3(b).** Reduce the matrix

$$A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$$

to an echelon form. How many pivots does the echelon form have?

**Answer:** 3

**Solution:**
**Step:** The number of pivots of an echelon form is the number of non-zero rows it has, and it is the same for every echelon form of $A$. So we reduce and count the non-zero rows that remain.
**Step:** Column 1: the top entry is $0$, so swap $R_1 \leftrightarrow R_2$ and scale with $R_1 := \tfrac12 R_1$. Row 1 becomes $\left[1\ \ \tfrac12\ \ -1\ \ 0\ \ 0\right]$. Clear the $-4$ with $R_3 := R_3 + 4R_1$, which gives $[0\ \ 0\ \ 0\ \ 0\ \ 0]$, a zero row.
**Step:** Column 2 has $0$ in all rows below row 1 (row 2 is $[0\ \ 0\ \ 0\ \ 3\ \ 1]$ and row 4 is $[0\ \ 0\ \ 2\ \ -3\ \ 0]$), so it has no pivot. Column 3: row 4 has the entry $2$, so swap it up to row 2 and scale: $[0\ \ 0\ \ 1\ \ -\tfrac32\ \ 0]$.
**Step:** Column 4: the remaining rows are the old row 2, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$, and the zero row. Swap them so the non-zero row sits third, and scale to $\left[0\ \ 0\ \ 0\ \ 1\ \ \tfrac13\right]$. The pivots are in columns $1$, $3$ and $4$.
**Step:** The echelon form has three non-zero rows, so it has $3$ pivots. Row 3 of the original matrix was $-2$ times row 2, which is why one row vanished.

---

:: id=pivot-columns-06 kp=pivot-columns d=1 section=pivot-columns-sec1
? The matrix below is in row echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 3 & -1 & 0 & 2 \\ 0 & 5 & 2 & -4 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** The pivot of each row is its first non-zero entry from the left, and a pivot column is a column that contains a pivot. Row 4 is all zeros and has no pivot.
**Step:** Row 1: the first entry is $3$, so its pivot is in column $1$. Row 2: the first entry is $0$ and the second is $5$, so its pivot is in column $2$. Row 3: the first three entries are $0$ and the fourth is $1$, so its pivot is in column $4$.
**Step:** The pivot columns are $1$, $2$ and $4$. Column $3$ holds a $2$ and a $0$, but neither is the first non-zero entry in its row, so column $3$ is not a pivot column.

---

:: id=pivot-columns-07 kp=pivot-columns d=1 section=pivot-columns-sec1
? The matrix below is in row echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 0 & 4 & -3 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Look at each row from the left and find the first non-zero entry. That entry is the pivot, and its column is a pivot column.
**Step:** Row 1 starts with $0$, so its pivot is the $4$ in column $2$. Row 2 starts with two zeros, so its pivot is the $2$ in column $3$. Row 3 has only zeros and no pivot.
**Step:** The pivot columns are $2$ and $3$. The first column is a column of zeros, so it can never contain a pivot.

---

:: id=pivot-columns-08 kp=pivot-columns d=1 section=pivot-columns-sec2
? The matrix below is in row echelon form. Enter its non-pivot columns, one per box.

$$\begin{bmatrix} 2 & 5 & 1 & 0 & -3 \\ 0 & 0 & 3 & -2 & 1 \\ 0 & 0 & 0 & 0 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** The non-pivot columns are the columns that contain no pivot. So we first find the pivots, the first non-zero entries of the rows, and then take the columns that are left over.
**Step:** Row 1: the first entry is $2$, so the pivot is in column $1$. Row 2: the first non-zero entry is $3$, in column $3$. Row 3: the first non-zero entry is $4$, in column $5$. Row 4 has no pivot.
**Step:** The pivot columns are $1$, $3$ and $5$, so the non-pivot columns are the other two, columns $2$ and $4$.

---

:: id=pivot-columns-09 kp=pivot-columns d=1 section=pivot-columns-sec2
? The matrix below is in row echelon form. Enter its non-pivot columns, one per box.

$$\begin{bmatrix} 0 & 1 & 6 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Find the pivots first. Only row 1 has a non-zero entry, and its first non-zero entry is the $1$ in column $2$. Rows 2 and 3 are zero rows and have no pivots.
**Step:** So the only pivot column is column $2$. Every other column is a non-pivot column, which gives columns $1$ and $3$.
**Step:** The $6$ in column 3 is non-zero, but it is not the first non-zero entry in its row, so it does not make column 3 a pivot column. Column 1 is all zeros.

---

:: id=pivot-columns-10 kp=pivot-columns d=2 section=pivot-columns-sec3
? Determine the number of pivot columns of the matrix

$$D = \begin{bmatrix} 1 & 0 & 0 & 0 & 0 \\ 0 & 2 & 0 & 0 & 0 \\ 0 & 0 & 3 & 1 & 0 \\ 0 & 0 & -6 & -2 & 4 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Answer:** 4

**Solution:**
**Step:** The pivots of a matrix are those of its row echelon form, so we reduce $D$ first. The first two rows already have their pivots in columns $1$ and $2$, with zeros below them, so we work on rows 3 and 4.
**Step:** Scale row 3 with $R_3 := \tfrac13 R_3$, giving $\left[0\ \ 0\ \ 1\ \ \tfrac13\ \ 0\right]$. Clear the $-6$ below it with $R_4 := R_4 + 6R_3$. Column 4 becomes $-2 + 2 = 0$ and column 5 stays $4$, so row 4 is $[0\ \ 0\ \ 0\ \ 0\ \ 4]$.
**Step:** Row 4 now has its pivot in column 5 (scaled to $1$ if we like), and row 5 is a zero row. The pivots are in columns $1$, $2$, $3$ and $5$.
**Step:** So $D$ has $4$ pivot columns. Column $4$ has a non-zero entry, but after reduction no pivot sits in it.

---

:: id=pivot-columns-11 kp=pivot-columns d=2 section=pivot-columns-sec3
? Determine the number of pivot columns of the matrix

$$B = \begin{bmatrix} 2 & 0 & 1 & 0 \\ 0 & 3 & 0 & 1 \\ 0 & 6 & 0 & 2 \end{bmatrix}.$$

**Answer:** 2

**Solution:**
**Step:** We reduce $B$ to echelon form and count the pivots. The first two rows already have their leading entries in columns $1$ and $2$: $R_1 := \tfrac12 R_1$ gives $\left[1\ \ 0\ \ \tfrac12\ \ 0\right]$, and $R_2 := \tfrac13 R_2$ gives $\left[0\ \ 1\ \ 0\ \ \tfrac13\right]$.
**Step:** Clear the $6$ in row 3 with $R_3 := R_3 + (-6)R_2$. Column 2: $6 - 6 = 0$. Column 3: $0 - 0 = 0$. Column 4: $2 - 2 = 0$. Row 3 becomes the zero row.
**Step:** Only two rows are non-zero, with pivots in columns $1$ and $2$, so $B$ has $2$ pivot columns. Row 3 was $2$ times row 2, which is why it disappeared.

---

:: id=pivot-columns-12 kp=pivot-columns d=3 section=pivot-columns-sec4
? What are the pivot columns of the matrix

$$P = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 2 & 4 & -2 \\ 0 & -4 & -8 & 6 \\ 0 & 0 & 1 & 5 \end{bmatrix}?$$

Enter them, one per box.

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 3
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** The matrix is not yet in echelon form, because the $-4$ in row 3 sits under the pivot of row 2. So we reduce first and read the pivots afterwards.
**Step:** Row 1 has pivot $1$ in column 1. Scale row 2 with $R_2 := \tfrac12 R_2$, giving $[0\ \ 1\ \ 2\ \ -1]$, and clear the $-4$ below with $R_3 := R_3 + 4R_2$, which gives $[0\ \ 0\ \ 0\ \ 2]$, because $-8 + 8 = 0$ and $6 - 4 = 2$.
**Step:** Row 3 now has $0$ in column 3, but row 4 has $1$ there. Swap $R_3 \leftrightarrow R_4$, so row 3 is $[0\ \ 0\ \ 1\ \ 5]$ and row 4 is $[0\ \ 0\ \ 0\ \ 2]$. Row 4 has its pivot in column 4.
**Step:** The pivots are in columns $1$, $2$, $3$ and $4$, so all four columns are pivot columns. The reduction was needed here: reading off the original rows would have given the wrong picture.

---

:: id=pivot-columns-13 kp=pivot-columns d=3 section=pivot-columns-sec4
? What are the pivot columns of the matrix

$$A = \begin{bmatrix} 0 & 0 & 0 & 0 \\ 0 & 2 & 4 & -6 \\ 0 & -1 & -2 & 5 \\ 1 & 3 & 0 & 2 \end{bmatrix}?$$

Enter them, one per box.

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** The pivots are read from the echelon form, so we reduce $A$. Column 1 has a non-zero entry only in row 4, so we swap that row to the top.
**Step:** $R_1 \leftrightarrow R_4$ gives rows $[1\ \ 3\ \ 0\ \ 2]$, $[0\ \ 2\ \ 4\ \ -6]$, $[0\ \ -1\ \ -2\ \ 5]$ and the zero row. The first column is done, since all entries below the pivot are $0$.
**Step:** Column 2: $R_2 := \tfrac12 R_2$ gives $[0\ \ 1\ \ 2\ \ -3]$. Clear the $-1$ below with $R_3 := R_3 + R_2$, which gives $[0\ \ 0\ \ 0\ \ 2]$, because $-1 + 1 = 0$, $-2 + 2 = 0$ and $5 - 3 = 2$.
**Step:** Column 3 has no pivot: rows 3 and 4 have $0$ there. Row 3 has its pivot in column 4. The pivot columns are $1$, $2$ and $4$.

---

:: id=pivot-columns-14 kp=pivot-columns d=4 section=pivot-columns-sec4
? What are the pivot columns of the matrix

$$M = \begin{bmatrix} 0 & 2 & 1 & 3 & 4 \\ 1 & 2 & 0 & 1 & 1 \\ 2 & 4 & 1 & 5 & 6 \\ 0 & -2 & 3 & 1 & 2 \end{bmatrix}?$$

Enter them, one per box.

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 3
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** We reduce $M$ with Gaussian elimination and read the pivots from the result. The top-left entry is $0$, so swap $R_1 \leftrightarrow R_2$ to get the first pivot $1$ in column 1.
**Step:** Clear column 1: $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 1\ \ 3\ \ 4]$. The other rows already have $0$ in column 1. The rows are now $[1\ \ 2\ \ 0\ \ 1\ \ 1]$, $[0\ \ 2\ \ 1\ \ 3\ \ 4]$, $[0\ \ 0\ \ 1\ \ 3\ \ 4]$ and $[0\ \ -2\ \ 3\ \ 1\ \ 2]$.
**Step:** Column 2: $R_2 := \tfrac12 R_2$ gives $\left[0\ \ 1\ \ \tfrac12\ \ \tfrac32\ \ 2\right]$. Clear the $-2$ in row 4 with $R_4 := R_4 + 2R_2$, which gives $[0\ \ 0\ \ 4\ \ 4\ \ 6]$.
**Step:** Column 3: row 3 already has a pivot $1$. Clear below with $R_4 := R_4 + (-4)R_3$, which gives $[0\ \ 0\ \ 0\ \ -8\ \ -10]$. Its first non-zero entry is in column 4, so row 4 has its pivot there.
**Step:** The pivots are in columns $1$, $2$, $3$ and $4$, and column $5$ is the non-pivot column. A $4 \times 5$ matrix can have at most $4$ pivots, so this is the largest possible count.

---

:: id=pivot-columns-15 kp=pivot-columns d=4 section=pivot-columns-sec3
? Determine the number of pivot columns of the matrix

$$N = \begin{bmatrix} 1 & -1 & 2 & 0 & 3 \\ 2 & -2 & 4 & 1 & 7 \\ -1 & 1 & -2 & 2 & 0 \\ 3 & -3 & 6 & 4 & 10 \end{bmatrix}.$$

**Answer:** 3

**Solution:**
**Step:** The number of pivot columns is the number of non-zero rows of an echelon form of $N$. The first pivot is $1$ in column 1. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ \ 1\ \ 1]$, $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 0\ \ 2\ \ 3]$, and $R_4 := R_4 + (-3)R_1$ gives $[0\ \ 0\ \ 0\ \ 4\ \ 1]$.
**Step:** Columns 2 and 3 are now $0$ in every row below row 1, so neither has a pivot. The next pivot is in column 4: row 2 already has a $1$ there.
**Step:** Clear below it: $R_3 := R_3 + (-2)R_2$ gives $[0\ \ 0\ \ 0\ \ 0\ \ 1]$, and $R_4 := R_4 + (-4)R_2$ gives $[0\ \ 0\ \ 0\ \ 0\ \ -3]$.
**Step:** Column 5: row 3 has the pivot $1$. Clear below with $R_4 := R_4 + 3R_3$, which gives a zero row.
**Step:** The pivots are in columns $1$, $4$ and $5$, so $N$ has $3$ pivot columns. Columns $2$ and $3$ are copies of column $1$ up to a factor, so they could not give a new pivot.
