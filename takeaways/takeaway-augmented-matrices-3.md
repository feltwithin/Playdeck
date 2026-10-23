## Welcome

Parts 1 and 2 taught you to reduce an augmented matrix to row echelon form and solve the system. This lesson finishes the job. You will learn to read **which unknowns are fixed and which are free**, to reduce all the way to the **reduced row echelon form**, and to handle systems of any shape, including systems with a letter such as $a$ in them.

This matters for the rest of the course. Span, independence, null space, basis and rank are all read from **pivots** and **free variables**. So this is the most-used skill in the Vector Spaces series.

You will learn to:

- find the **pivots** and **pivot columns** of a matrix,
- tell **basic** variables from **free** variables,
- reduce a matrix to **reduced row echelon form** (Gauss-Jordan elimination),
- write the **general solution** when there are free variables,
- solve and classify systems with any number of equations and unknowns,
- decide for which values of a **parameter** a system has no, one or infinitely many solutions.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| row echelon form | dạng bậc thang |
| reduced row echelon form (RREF) | dạng bậc thang rút gọn |
| pivot, pivot column | phần tử trụ (phần tử dẫn đầu), cột trụ |
| basic variable, free variable | ẩn cơ sở, ẩn tự do |
| general solution | nghiệm tổng quát |
| consistent / inconsistent system | hệ có nghiệm / hệ vô nghiệm |
| parameter | tham số |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Pivots.** In row echelon form, the pivot of a row is its first non-zero entry. The columns with a pivot are the **pivot columns**.
2. **Basic and free variables.** Each column belongs to one unknown. An unknown with a pivot is **basic**. An unknown without a pivot is **free**: it can be any number.
3. **Reduced row echelon form.** Keep going after echelon form: make every pivot $1$ and clear the entries **above** it too. Then the solution can be read off directly.
4. **General solution.** Write each basic variable in terms of the free ones. This one formula describes all solutions.
5. **Any shape.** The same method works for $m$ equations in $n$ unknowns. Number of free variables = number of unknowns − number of pivots.
6. **Three outcomes.** A row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ means no solution. Otherwise: no free variable means one solution; a free variable means infinitely many.
7. **Parameters.** With a letter in the system, eliminate as usual, then ask which values make the last coefficient $0$.

---

## Pivots and Pivot Columns

In a matrix in row echelon form, the **pivot** of a row is its first non-zero entry, reading from the left. A zero row has no pivot.

The **pivot columns** are the columns that contain a pivot. The other columns are **non-pivot columns**.

**Example.**

$$A = \begin{bmatrix} 1 & 0 & -2 & 0 \\ 0 & 1 & 5 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

Row 1 has its pivot in column 1, row 2 in column 2, and row 3 in column 4. So the pivot columns are $1$, $2$ and $4$, and column $3$ is the only non-pivot column.

The $5$ and the $-2$ are non-zero, but they are not pivots, because they are not the **first** non-zero entry of their row. Also, a pivot does not have to be $1$. For pivot questions, only the **position** of the pivot matters.

Each pivot is to the right of the one above it. So there is at most one pivot in each row and at most one in each column.

---

## Worked Example: Finding Pivot Columns

? The matrix below is in row echelon form. Which are its pivot columns?

$$B = \begin{bmatrix} 0 & 4 & 1 & -2 & 0 \\ 0 & 0 & 0 & 3 & 7 \\ 0 & 0 & 0 & 0 & -2 \end{bmatrix}$$

**Step:** Go row by row. In each row, find the first non-zero entry, reading from the left.

**Step:** Row 1 starts with $0$, so keep going. The next entry is $4$. This is the pivot, in **column 2**. The $1$ after it does not count, because the $4$ comes first.

**Step:** Row 2 has zeros in columns 1 to 3. Its first non-zero entry is $3$, in **column 4**.

**Step:** Row 3 has zeros in columns 1 to 4. Its first non-zero entry is $-2$, in **column 5**.

**Step:** List the columns you found. The pivots are $4$, $3$ and $-2$. They are not $1$, and that is fine.

**Answer:** The pivot columns of $B$ are columns $2$, $4$ and $5$.

---

## Check: Pivot Columns

? The matrix below is in row echelon form. Which columns are its pivot columns?

$$\begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 5 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

1. Columns $1$ and $2$
2. Columns $1$, $2$ and $3$
3. Columns $1$ and $3$
4. Columns $1$, $3$ and $4$
5. Columns $3$ and $4$

**Correct:** 3

**Explain:** Row 1 starts with $1$, in column 1. Row 2 starts with two zeros, so its pivot is the $5$ in column 3. Row 3 is a zero row and has no pivot. So the pivot columns are $1$ and $3$. Option 1 is the trap: the $3$ in row 1 is non-zero, but it is not the first non-zero entry of its row.

---

## Basic and Free Variables

Now let the matrix be the augmented matrix of a system. Each column of the coefficient part belongs to one unknown: column $j$ belongs to $x_j$.

- If column $j$ is a pivot column, $x_j$ is a **basic variable**. Its value is fixed by the equations (or by the free variables).
- If column $j$ is a non-pivot column, $x_j$ is a **free variable**. It can be **any** number.

**Example.** Suppose the echelon form of a system in $x_1, x_2, x_3$ is

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\ 0 & 0 & 1 & 3 \end{array}\right].$$

The pivot columns are $1$ and $3$, so $x_1$ and $x_3$ are basic and $x_2$ is free. Row 2 says $x_3 = 3$. Row 1 says $x_1 = 4 - 2x_2 + x_3 = 7 - 2x_2$. For every choice of $x_2$ you get one solution.

The right-hand column (after the bar) is **not** an unknown, so it never makes a variable free. You read the free variables without solving anything.

---

## Worked Example: Finding the Free Variables

? The matrix $C$ is the echelon form of the coefficient matrix of a system in $x_1, \dots, x_5$. Which variables are free?

$$C = \begin{bmatrix} 3 & 1 & 0 & 4 & 2 \\ 0 & 0 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 & 5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

**Step:** Find the pivot columns first. Row 1 starts with $3$ in column 1.

**Step:** Row 2 starts with two zeros, so its pivot is the $2$ in column 3. Row 3 has its pivot, $5$, in column 5. Row 4 is a zero row and has no pivot.

**Step:** So the pivot columns are $1$, $3$ and $5$. The variables $x_1$, $x_3$ and $x_5$ are basic.

**Step:** The matrix has five columns. The non-pivot columns are the others: columns $2$ and $4$.

**Answer:** $x_2$ and $x_4$ are the free variables.

---

## Check: Free Variables

? The matrix below is the echelon form of the coefficient matrix of a system in $x_1, x_2, x_3$. Exactly one variable is free. Enter its subscript.

$$\begin{bmatrix} 1 & 5 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$$

**Answer:** $2$

**Explain:** The pivots are the $1$ in column 1 and the $3$ in column 3. So $x_1$ and $x_3$ are basic, and column 2 is the only non-pivot column. The free variable is $x_2$. The $5$ in column 2 is non-zero, but it is not the first non-zero entry of its row.

---

## Pivots of Any Matrix

Most matrices are not in echelon form to begin with. For these, the pivots are **defined by the echelon form**:

1. Reduce the matrix to row echelon form with Gaussian elimination.
2. Read the pivots and pivot columns from the result.

You **cannot** read them from the original matrix. A row operation can turn a non-zero entry into a zero, and a row swap can move a pivot to another row.

Two useful facts:

- Different correct reductions can give different echelon forms. But the pivot **columns** are always the same.
- The number of pivots equals the number of non-zero rows left after reduction.

---

## Worked Example: Pivot Columns of a Matrix

? Find the pivot columns of $B = \begin{bmatrix} 0 & 2 & 4 & 6 \\ 1 & 3 & 6 & 5 \\ 2 & 6 & 12 & 16 \end{bmatrix}$.

**Step:** The top-left entry is $0$, so it cannot be a pivot. Swap $R_1 \leftrightarrow R_2$. Row 1 is now $[1\ \ 3\ \ 6\ \ 5]$.

**Step:** Clear below the first pivot. Row 2 (the old row 1) already starts with $0$. For row 3, $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 6]$.

**Step:** The matrix is now

$$\begin{bmatrix} 1 & 3 & 6 & 5 \\ 0 & 2 & 4 & 6 \\ 0 & 0 & 0 & 6 \end{bmatrix}$$

This is in row echelon form, so you can read the pivots.

**Step:** Row 1 has its pivot in column 1, row 2 in column 2, and row 3 in column 4. Column 3 has no pivot.

**Answer:** The pivot columns are $1$, $2$ and $4$. Column 3 looked ordinary in $B$, but it is the non-pivot column.

---

## Check: Pivots of Any Matrix

? How many pivot columns does the matrix below have?

$$\begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 9 \\ 1 & 3 & 4 & 6 \\ 3 & 7 & 10 & 15 \end{bmatrix}$$

**Answer:** $3$

**Explain:** Clear column 1: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 1]$, $R_3 := R_3 - R_1$ gives $[0\ \ 1\ \ 1\ \ 2]$, and $R_4 := R_4 - 3R_1$ gives $[0\ \ 1\ \ 1\ \ 3]$. Swap $R_2 \leftrightarrow R_3$, then $R_4 := R_4 - R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$. Rows 3 and 4 are now equal, so $R_4 := R_4 - R_3$ gives a zero row. The pivots are in columns $1$, $2$ and $4$: that is $3$ pivot columns.

---

## Check: Pivots of Any Matrix

? Reduce the matrix below to row echelon form. Which columns are its pivot columns?

$$\begin{bmatrix} 2 & 1 & 0 & 4 \\ -4 & -2 & 1 & 0 \\ 6 & 3 & 2 & 7 \end{bmatrix}$$

1. Columns $1$, $2$ and $3$
2. Columns $1$ and $2$
3. Columns $1$ and $3$
4. Columns $2$, $3$ and $4$
5. Columns $1$, $3$ and $4$

**Correct:** 5

**Explain:** $R_2 := R_2 + 2R_1$ gives $[0\ \ 0\ \ 1\ \ 8]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 2\ \ -5]$. Column 2 now has zeros below row 1, so it has no pivot. Row 2 has its pivot in column 3. Then $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 0\ \ -21]$, with its pivot in column 4. Option 1 reads the diagonal of the original matrix, which is not allowed.

---

## Reduced Row Echelon Form

Gaussian elimination stops at row echelon form, and then you still back-substitute. You can do that work with row operations instead. A matrix is in **reduced row echelon form** (**RREF**) when:

1. it is in row echelon form,
2. every pivot equals $1$,
3. every pivot is the **only** non-zero entry in its column.

**Example.** This matrix is in RREF:

$$\left[\begin{array}{ccc|c} 1 & 0 & 4 & 7 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

Its pivots are in columns $1$ and $2$. Column 3 is not a pivot column, so the $4$ and the $-2$ may stay.

Why bother? The system can now be read off at once. Row 1 says $x + 4z = 7$, and row 2 says $y - 2z = 3$. So $x = 7 - 4z$ and $y = 3 + 2z$, with $z$ free. Nothing is left to substitute.

One more fact: a matrix has many echelon forms, but only **one** RREF. Every correct reduction ends at the same matrix.

---

## Check: Reduced Row Echelon Form

? Which matrix is in reduced row echelon form?

1. $\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
2. $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
4. $\begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$
5. $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$

**Correct:** 1

**Explain:** In option 1 the pivots are the $1$ in column 1 and the $1$ in column 3, and each is the only non-zero entry of its column. The $2$ sits in a non-pivot column, so it may stay. Option 2 has a $3$ above the pivot in column 3. Option 3 has a pivot equal to $2$. Option 4 is not in echelon form: the pivot of row 2 is to the left of the pivot of row 1. Option 5 has a zero row above a non-zero row.

---

## Gauss-Jordan Elimination

**Gauss-Jordan elimination** reduces a matrix to RREF in two phases.

1. **Forward phase.** This is ordinary Gaussian elimination. Work left to right. Make each pivot $1$ and clear the entries **below** it. Swap rows when a pivot position holds a $0$.
2. **Backward phase.** Start at the **last** pivot and clear the entries **above** it. Then move to the pivot on its left, and so on up to the first pivot.

Why start at the last pivot? Its row has zeros to the left of the pivot. So when you add a multiple of it to a row above, you change only that row's entry in the pivot column and in the right-hand column. No zero that you made earlier is destroyed.

Both phases use only the three row operations you already know.

---

## Worked Example: The Backward Phase

? Reduce the augmented matrix of this system to RREF, and solve it.

$$\begin{cases} x + 2y - z = 4 \\ y + 3z = -5 \\ z = 2 \end{cases}$$

**Step:** Write the augmented matrix. It is already in echelon form, and every pivot is $1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\ 0 & 1 & 3 & -5 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

So only the backward phase is left.

**Step:** Start with the last pivot, the $1$ in row 3, column 3. Row 2 has $3$ above it, so $R_2 := R_2 - 3R_3$ gives $[0\ \ 1\ \ 0 \mid -11]$.

**Step:** Row 1 has $-1$ above that pivot, so $R_1 := R_1 + R_3$ gives $[1\ \ 2\ \ 0 \mid 6]$.

**Step:** Move to the middle pivot, the $1$ in row 2, column 2. Row 1 has $2$ above it, so $R_1 := R_1 - 2R_2$ gives $[1\ \ 0\ \ 0 \mid 6 + 22] = [1\ \ 0\ \ 0 \mid 28]$.

**Step:** The matrix is now in RREF:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 28 \\ 0 & 1 & 0 & -11 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

Each row gives one unknown directly.

**Answer:** $x = 28$, $y = -11$, $z = 2$.

---

## Check: The Backward Phase

? Reduce the augmented matrix of this system to reduced row echelon form. Enter the $3 \times 4$ matrix.

$$\begin{cases} x - y + 2z = 3 \\ y + 2z = 1 \\ z = 2 \end{cases}$$

**Answer:** $\begin{pmatrix} 1 & 0 & 0 & -4 \\ 0 & 1 & 0 & -3 \\ 0 & 0 & 1 & 2 \end{pmatrix}$

**Explain:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 2 & 3 \\ 0 & 1 & 2 & 1 \\ 0 & 0 & 1 & 2 \end{array}\right]$. Clear above the last pivot: $R_2 := R_2 - 2R_3$ gives $[0\ \ 1\ \ 0 \mid -3]$, and $R_1 := R_1 - 2R_3$ gives $[1\ \ -1\ \ 0 \mid -1]$. Clear above the middle pivot: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 0 \mid -4]$. So $x = -4$, $y = -3$, $z = 2$.

---

## Worked Example: Both Phases

? Use Gauss-Jordan elimination to solve

$$\begin{cases} x + 2y + z = 3 \\ 2x + 3y - z = -2 \\ -x + y + 4z = 9 \end{cases}$$

**Step:** Forward phase, column 1. The first pivot is already $1$. $R_2 := R_2 - 2R_1$ gives $[0\ \ -1\ \ -3 \mid -8]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 3\ \ 5 \mid 12]$.

**Step:** Forward phase, column 2. Make the pivot $1$: $R_2 := -R_2$ gives $[0\ \ 1\ \ 3 \mid 8]$. Clear below it: $R_3 := R_3 - 3R_2$ gives $[0\ \ 0\ \ -4 \mid -12]$.

**Step:** Forward phase, column 3. $R_3 := -\tfrac14 R_3$ gives $[0\ \ 0\ \ 1 \mid 3]$. The matrix is in echelon form with every pivot $1$:

$$\left[\begin{array}{ccc|c} 1 & 2 & 1 & 3 \\ 0 & 1 & 3 & 8 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

**Step:** Backward phase, last pivot. $R_2 := R_2 - 3R_3$ gives $[0\ \ 1\ \ 0 \mid -1]$, and $R_1 := R_1 - R_3$ gives $[1\ \ 2\ \ 0 \mid 0]$.

**Step:** Backward phase, middle pivot. $R_1 := R_1 - 2R_2$ gives $[1\ \ 0\ \ 0 \mid 2]$.

**Step:** Read and check. The RREF says $x = 2$, $y = -1$, $z = 3$. Check in the second equation: $2(2) + 3(-1) - 3 = -2$ ✓.

**Answer:** $(x, y, z) = (2, -1, 3)$.

---

## Check: Both Phases

? Use Gauss-Jordan elimination to solve the system. Enter the solution as a column vector $\begin{pmatrix} x \\ y \\ z \end{pmatrix}$.

$$\begin{cases} x + y + 2z = 1 \\ 2x + 3y + z = 7 \\ x - y + 3z = -4 \end{cases}$$

**Answer:** $\begin{pmatrix} 1 \\ 2 \\ -1 \end{pmatrix}$

**Explain:** Forward phase: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -3 \mid 5]$, and $R_3 := R_3 - R_1$ gives $[0\ \ -2\ \ 1 \mid -5]$. Then $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ -5 \mid 5]$, so $z = -1$. Backward phase: $R_2 := R_2 + 3R_3$ gives $y = 2$, and then row 1 gives $x = 1 - 2 - 2(-1) = 1$. Check the third equation: $1 - 2 - 3 = -4$ ✓.

---

## The General Solution

When a system has free variables, it has infinitely many solutions. You cannot list them, but you can describe all of them with one formula, the **general solution**.

The recipe, from the RREF:

1. Each non-zero row contains exactly one basic variable. Solve that row for it.
2. Move every free variable to the right-hand side.
3. Write the solution as a vector, with each free variable standing for itself.

**Example.** The RREF $\left[\begin{array}{ccc|c} 1 & 0 & 4 & 7 \\ 0 & 1 & -2 & 3 \\ 0 & 0 & 0 & 0 \end{array}\right]$ gives $x = 7 - 4z$ and $y = 3 + 2z$, with $z$ free:

$$\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 7 - 4z \\ 3 + 2z \\ z \end{pmatrix}.$$

Each value of $z$ gives one solution: $z = 0$ gives $(7, 3, 0)$, and $z = 1$ gives $(3, 5, 1)$.

In the backward phase, clear above the **pivots only**. A non-pivot column has no pivot to clear with, so its entries stay. They become the coefficients of the free variables.

---

## Worked Example: Two Pivots, One Free Variable

? Solve the system with Gauss-Jordan elimination.

$$\begin{cases} x + 2y - z = 4 \\ 2x + 5y - z = 9 \\ -x - 3y = -5 \end{cases}$$

**Step:** Forward phase, column 1. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1 \mid 1]$, and $R_3 := R_3 + R_1$ gives $[0\ \ -1\ \ -1 \mid -1]$.

**Step:** Forward phase, column 2. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0 \mid 0]$, a zero row.

**Step:** Find the pivots. They are in columns $1$ and $2$. Column 3 has no pivot. So $x$ and $y$ are basic, and $z$ is free.

**Step:** Backward phase. Clear above the pivot in column 2 only: $R_1 := R_1 - 2R_2$ gives $[1\ \ 0\ \ -3 \mid 2]$. The $-3$ is in the non-pivot column, so it stays:

$$\left[\begin{array}{ccc|c} 1 & 0 & -3 & 2 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

**Step:** Read the rows. Row 1 says $x - 3z = 2$, so $x = 2 + 3z$. Row 2 says $y + z = 1$, so $y = 1 - z$.

**Step:** Check with $z = 1$: $(5, 0, 1)$ gives $5 + 0 - 1 = 4$ ✓ in the first equation.

**Answer:** $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 2 + 3z \\ 1 - z \\ z \end{pmatrix}$, with $z$ any real number.

---

## Check: The General Solution

? Find the general solution of the system. The variable $z$ is free. Enter the solution as a column vector $\begin{pmatrix} x \\ y \\ z \end{pmatrix}$, with $x$ and $y$ written in terms of $z$.

$$\begin{cases} x + y - 2z = 3 \\ 2x + 3y - z = 8 \\ 3x + 4y - 3z = 11 \end{cases}$$

**Answer:** $\begin{pmatrix} 1 + 5z \\ 2 - 3z \\ z \end{pmatrix}$

**Explain:** Forward phase: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 3 \mid 2]$, and $R_3 := R_3 - 3R_1$ gives the same row, so $R_3 := R_3 - R_2$ gives a zero row. Backward phase: $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -5 \mid 1]$. Row 1 says $x - 5z = 1$, so $x = 1 + 5z$. Row 2 says $y + 3z = 2$, so $y = 2 - 3z$.

---

## Systems of Any Shape

So far most systems had as many equations as unknowns. Gauss-Jordan elimination does not need that. A system of $m$ equations in $n$ unknowns has an augmented matrix with $m$ rows and $n + 1$ columns. You reduce it with the same two phases.

Two things to watch:

- The pivots no longer sit on a diagonal. Look for them column by column. If a column has no non-zero entry in the rows still available, it has no pivot: move one column to the right.
- **Number of free variables = number of unknowns − number of pivots.** So a system with **more unknowns than equations** always has a free variable, if it has any solution at all.

A system with **more equations than unknowns** is not automatically "no solution". Some equations may be combinations of the others and turn into zero rows.

---

## Worked Example: More Unknowns than Equations

? Solve the system

$$\begin{cases} x + 2y - z = 3 \\ 2x + 4y + z = 3 \end{cases}$$

**Step:** Write the augmented matrix. Two equations and three unknowns give a $2 \times 4$ matrix:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 3 \end{array}\right]$$

**Step:** Forward phase, column 1. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 3 \mid -3]$.

**Step:** Look for the next pivot. Column 2 has $0$ in row 2, so column 2 has no pivot: move right. Row 2 has its first non-zero entry in column 3. Scale it: $R_2 := \tfrac13 R_2$ gives $[0\ \ 0\ \ 1 \mid -1]$.

**Step:** Backward phase. Clear above the pivot in column 3: $R_1 := R_1 + R_2$ gives $[1\ \ 2\ \ 0 \mid 2]$.

**Step:** Read the RREF $\left[\begin{array}{ccc|c} 1 & 2 & 0 & 2 \\ 0 & 0 & 1 & -1 \end{array}\right]$. The pivots are in columns $1$ and $3$, so $y$ is free. Row 1 gives $x = 2 - 2y$, and row 2 gives $z = -1$.

**Answer:** $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 2 - 2y \\ y \\ -1 \end{pmatrix}$, with $y$ any real number.

---

## Check: Systems of Any Shape

? Solve the system. The variables $z$ and $w$ are free. Enter the solution as a column vector $\begin{pmatrix} x \\ y \\ z \\ w \end{pmatrix}$, with $x$ and $y$ in terms of $z$ and $w$.

$$\begin{cases} x - y + z + 2w = 3 \\ 2x - y + 3z + w = 7 \end{cases}$$

**Answer:** $\begin{pmatrix} 4 - 2z + w \\ 1 - z + 3w \\ z \\ w \end{pmatrix}$

**Explain:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1\ \ -3 \mid 1]$, with its pivot $1$ in column 2. Backward phase: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 2\ \ -1 \mid 4]$. Row 1 says $x + 2z - w = 4$, so $x = 4 - 2z + w$. Row 2 says $y + z - 3w = 1$, so $y = 1 - z + 3w$. Four unknowns minus two pivots gives two free variables, as expected.

---

## Three Possible Outcomes

A system is **consistent** if it has at least one solution, and **inconsistent** if it has none. Every system has exactly one of three outcomes, and the echelon form shows which:

| Echelon form of the augmented matrix | Outcome |
|---|---|
| a row $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ | **no solution** (inconsistent) |
| no such row, and every unknown has a pivot | **exactly one** solution |
| no such row, and some unknown has no pivot | **infinitely many** solutions |

The row $[0\ \cdots\ 0 \mid c]$ says $0 = c$, which is false. Another way to say it: there is a pivot in the right-hand column.

Always look for this bad row **first**. A free variable means infinitely many solutions **only** if the system is consistent.

Some books call a consistent system with one solution **independent**, and one with infinitely many solutions **dependent**.

---

## Worked Example: Classifying a System

? How many solutions does this system of three equations in two unknowns have?

$$\begin{cases} x - y = 1 \\ 2x + y = 5 \\ 3x + 2y = 9 \end{cases}$$

**Step:** Write the augmented matrix $\left[\begin{array}{cc|c} 1 & -1 & 1 \\ 2 & 1 & 5 \\ 3 & 2 & 9 \end{array}\right]$.

**Step:** Clear column 1. $R_2 := R_2 - 2R_1$ gives $[0\ \ 3 \mid 3]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 5 \mid 6]$.

**Step:** Clear column 2. $R_2 := \tfrac13 R_2$ gives $[0\ \ 1 \mid 1]$. Then $R_3 := R_3 - 5R_2$ gives $[0\ \ 0 \mid 1]$.

**Step:** Read the last row. It says $0x + 0y = 1$, which is impossible. So the system is inconsistent.

**Step:** Sense check. The first two equations alone give $x = 2$, $y = 1$. The third would need $3(2) + 2(1) = 9$, but that is $8$. The three lines do not meet at one point ✓.

**Answer:** No solution.

---

## Check: Three Possible Outcomes

? How many solutions does the system have?

$$\begin{cases} x + y + z = 3 \\ x - y + z = 1 \end{cases}$$

1. No solution
2. Exactly one solution
3. No solution, because there are fewer equations than unknowns
4. Infinitely many solutions, with one free variable
5. Infinitely many solutions, with two free variables

**Correct:** 4

**Explain:** $R_2 := R_2 - R_1$ gives $[0\ \ -2\ \ 0 \mid -2]$, so $y = 1$. There is no bad row, so the system is consistent. The pivots are in columns $1$ and $2$, so only $z$ is free: three unknowns minus two pivots. The solutions are $x = 2 - z$, $y = 1$. Fewer equations than unknowns never forces "no solution".

---

## Check: Three Possible Outcomes

? How many solutions does the system have?

$$\begin{cases} x + y = 5 \\ x - y = 1 \\ 2x + y = 8 \end{cases}$$

1. No solution, because there are three equations in two unknowns
2. Exactly one solution: $(x, y) = (3, 2)$
3. Infinitely many solutions, because a zero row appears
4. Exactly one solution: $(x, y) = (2, 3)$
5. Infinitely many solutions, with $y$ free

**Correct:** 2

**Explain:** $R_2 := R_2 - R_1$ gives $[0\ \ -2 \mid -4]$, so $y = 2$, and $R_3 := R_3 - 2R_1$ gives $[0\ \ -1 \mid -2]$. Then $R_3 := R_3 - \tfrac12 R_2$ gives $[0\ \ 0 \mid 0]$, which says $0 = 0$ and is harmless. Both unknowns have pivots, so the solution is unique: $y = 2$, $x = 3$. Check the third equation: $6 + 2 = 8$ ✓. A zero row alone does not mean infinitely many solutions: you must count the free variables.

---

## Systems with a Parameter

Sometimes a letter such as $a$ stands for a number you may choose. The question is then: **for which values of $a$** does the system have no solution, one solution, or infinitely many?

Eliminate as usual, treating $a$ like a number. At the end, look at the last non-zero row. It has the form

$$(\text{coefficient}) \cdot z = (\text{right side}),$$

where both sides may contain $a$. There are three cases:

- **Coefficient $\neq 0$:** you can divide, so $z$ has one value. If every other unknown has a pivot, the solution is **unique**.
- **Coefficient $= 0$ and right side $\neq 0$:** the row says $0 = c$. **No solution.**
- **Coefficient $= 0$ and right side $= 0$:** the row says $0 = 0$. $z$ is free, so **infinitely many** solutions.

So: factor the coefficient and find where it is $0$. Test each such value in the right side. Every other value of $a$ gives a unique solution.

**Never divide by an expression in $a$** before you know it is not $0$. If the letter is only on the right-hand side, the coefficient is a plain number, and the question becomes "for which $a$ is the last right side $0$?"

---

## Worked Example: A Parameter on the Right

? For which value of $a$ does the system have a solution? Solve it for that value.

$$\begin{cases} x + y + z = 2 \\ 2x + y - z = 1 \\ 3x + 2y = a \end{cases}$$

**Step:** Clear column 1. $R_2 := R_2 - 2R_1$ gives $[0\ \ -1\ \ -3 \mid -3]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ -1\ \ -3 \mid a - 6]$.

**Step:** Rows 2 and 3 now have the same left side. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0 \mid a - 3]$.

**Step:** Decide. The last row says $0 = a - 3$. This is true only for $a = 3$. For every other $a$ the system has no solution.

**Step:** Solve for $a = 3$. The last row is now a zero row. $R_2 := -R_2$ gives $[0\ \ 1\ \ 3 \mid 3]$, and $R_1 := R_1 - R_2$ gives $[1\ \ 0\ \ -2 \mid -1]$.

**Step:** The pivots are in columns $1$ and $2$, so $z$ is free: $x = -1 + 2z$ and $y = 3 - 3z$.

**Answer:** Only $a = 3$. Then $\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} -1 + 2z \\ 3 - 3z \\ z \end{pmatrix}$.

---

## Check: A Parameter on the Right

? For which value of $b$ does the system have a solution?

$$\begin{cases} x + 2y = 3 \\ 2x + 3y = 5 \\ 3x + 5y = b \end{cases}$$

**Answer:** $8$

**Explain:** $R_2 := R_2 - 2R_1$ gives $[0\ \ -1 \mid -1]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ -1 \mid b - 9]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0 \mid b - 8]$. That row says $0 = b - 8$, which holds only for $b = 8$. You can also see it directly: adding the first two equations gives $3x + 5y = 8$.

---

## Worked Example: Three Cases for $a$

? For which values of $a$ does the system have no solution, exactly one solution, and infinitely many solutions?

$$\begin{cases} x + y + z = 2 \\ 2x + 3y + z = 5 \\ 3x + 4y + (a^2 - 2)z = a + 5 \end{cases}$$

**Step:** Clear column 1. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -1 \mid 1]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ a^2 - 5 \mid a - 1]$.

**Step:** Clear column 2. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ a^2 - 4 \mid a - 2]$.

**Step:** Read the last row and factor: $(a - 2)(a + 2)\,z = a - 2$. The coefficient is $0$ only for $a = 2$ and $a = -2$.

**Step:** Test $a = 2$. The row becomes $0 \cdot z = 0$, which is always true. So $z$ is free: infinitely many solutions.

**Step:** Test $a = -2$. The row becomes $0 \cdot z = -4$, which is false: no solution.

**Step:** Every other $a$ gives a non-zero coefficient. Then $z$ has one value, and $x$, $y$ have pivots: exactly one solution.

**Answer:** No solution for $a = -2$; infinitely many for $a = 2$; exactly one for every $a \neq \pm 2$.

---

## Check: Three Cases for $a$

? For which value of $a$ does the system have **no** solution?

$$\begin{cases} x + 2y + z = 4 \\ 2x + 3y + z = 5 \\ 3x + 5y + (a^2 - 7)z = a + 6 \end{cases}$$

**Answer:** $-3$

**Explain:** The first two equations add up to $3x + 5y + 2z = 9$. So $R_3 := R_3 - R_1 - R_2$ gives $[0\ \ 0\ \ a^2 - 9 \mid a - 3]$, that is, $(a - 3)(a + 3)z = a - 3$. The coefficient is $0$ at $a = 3$ and $a = -3$. At $a = 3$ the row is $0 = 0$ (infinitely many solutions). At $a = -3$ it is $0 = -6$: no solution.

---

## Check: Three Cases for $a$

? For which value of $a$ does the system have **infinitely many** solutions?

$$\begin{cases} x - y + z = 2 \\ 2x + y + z = 3 \\ 3x + (a^2 - 23)z = a \end{cases}$$

**Answer:** $5$

**Explain:** The first two equations add up to $3x + 0y + 2z = 5$. So $R_3 := R_3 - R_1 - R_2$ gives $[0\ \ 0\ \ a^2 - 25 \mid a - 5]$, that is, $(a - 5)(a + 5)z = a - 5$. At $a = 5$ the row is $0 = 0$, so $z$ is free: infinitely many solutions. At $a = -5$ it is $0 = -10$: no solution. So the answer is $a = 5$.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets. They use exactly the skills of this lesson, but with less help in the question. The method is always the same:

1. Write the augmented matrix and reduce it (to RREF when you need the general solution).
2. Look for a bad row $[0\ \cdots\ 0 \mid c]$, $c \neq 0$, first.
3. Mark the pivot columns. The other unknowns are free.
4. With a parameter, find where the last coefficient is $0$ and test the right side.

Take your time and write the matrix on paper.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** The system below is in row echelon form. Which variables are free?

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

1. $x_2$ and $x_3$
2. $x_4$ and $x_5$
3. $x_5$ only
4. $x_3$ and $x_5$
5. $x_1$, $x_2$ and $x_4$

**Correct:** 4

**Explain:** Equation 1 starts with $x_1$, equation 2 with $x_2$, and equation 3 with $x_4$. These are the pivots, so $x_1$, $x_2$, $x_4$ are basic (option 5 lists the basic variables, not the free ones). The unknowns with no pivot are $x_3$ and $x_5$. Five unknowns minus three pivots gives two free variables ✓.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Equation Systems" #4(c).** The augmented matrix of a system in $x, y, z, w, v$ is in reduced row echelon form:

$$\left[\begin{array}{ccccc|c} 1 & 6 & 0 & 0 & 4 & -2 \\ 0 & 0 & 1 & 0 & 3 & 1 \\ 0 & 0 & 0 & 1 & 5 & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]$$

The variables $y$ and $v$ are free. Enter the general solution as a column vector $\begin{pmatrix} x \\ y \\ z \\ w \\ v \end{pmatrix}$.

**Answer:** $\begin{pmatrix} -2 - 6y - 4v \\ y \\ 1 - 3v \\ 2 - 5v \\ v \end{pmatrix}$

**Explain:** The pivots are in columns $1$, $3$ and $4$, so $x$, $z$, $w$ are basic and $y$, $v$ are free. Row 1 says $x + 6y + 4v = -2$, so $x = -2 - 6y - 4v$. Row 2 says $z + 3v = 1$, so $z = 1 - 3v$. Row 3 says $w + 5v = 2$, so $w = 2 - 5v$. The free variables stand for themselves in the vector.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Equation Systems" #6 (also "Linear Algebra" #6).** Consider the system

$$\begin{cases} x + 2y - 3z = 4 \\ 3x - y + 5z = 2 \\ 4x + y + (a^2 - 14)z = a + 2 \end{cases}$$

For which values of $a$ does the system have exactly one solution?

1. $a = 4$ only
2. $a = -4$ only
3. Every $a$ except $4$
4. Every $a$ except $-4$
5. Every $a$ except $4$ and $-4$

**Correct:** 5

**Explain:** The first two equations add up to $4x + y + 2z = 6$. So $R_3 := R_3 - R_1 - R_2$ gives $[0\ \ 0\ \ a^2 - 16 \mid a - 4]$, that is, $(a - 4)(a + 4)z = a - 4$. When $a \neq \pm 4$ the coefficient is not $0$, and the solution is unique. At $a = 4$ the row is $0 = 0$ (infinitely many solutions). At $a = -4$ it is $0 = -8$ (no solution). Options 3 and 4 each forget one of the two special values.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #23.** (In the sheet the unknowns are $x_1, x_2, x_3$. Here they are $x, y, z$.) For which value of $a$ does the system have a solution?

$$\begin{cases} x + 2y + 3z = 2 \\ x - 2y + z = 2 \\ x + 2z = a \end{cases}$$

**Answer:** $2$

**Explain:** $R_2 := R_2 - R_1$ gives $[0\ \ -4\ \ -2 \mid 0]$, and $R_3 := R_3 - R_1$ gives $[0\ \ -2\ \ -1 \mid a - 2]$. Then $R_3 := R_3 - \tfrac12 R_2$ gives $[0\ \ 0\ \ 0 \mid a - 2]$. That row says $0 = a - 2$, so a solution exists only for $a = 2$. (Then $z$ is free: $x = 2 - 2z$, $y = -\tfrac12 z$.)

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #24.** Consider the system

$$\begin{cases} x - y + z = a \\ x + y + 3z = a + 2 \\ 2x - 2y + (a + 1)z = a + 1 \end{cases}$$

For $a \neq 1$ the solution is unique. Enter it as a column vector $\begin{pmatrix} x \\ y \\ z \end{pmatrix}$, with entries in terms of $a$.

**Answer:** $\begin{pmatrix} a + 3 \\ 2 \\ -1 \end{pmatrix}$

**Explain:** $R_2 := R_2 - R_1$ gives $[0\ \ 2\ \ 2 \mid 2]$, so $y + z = 1$. $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ a - 1 \mid 1 - a]$. For $a \neq 1$ divide by $a - 1$: $z = -1$. Then $y = 1 - z = 2$, and the first equation gives $x = a + y - z = a + 3$. Check the second equation: $(a + 3) + 2 - 3 = a + 2$ ✓. (For $a = 1$ the last row is $0 = 0$, and $z$ is free.)

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Pivot:** the first non-zero entry of a row in **echelon form**. Reduce first; never read pivots from the original matrix.
- **Pivot column → basic variable. Non-pivot column → free variable.** Free variables can be any number.
- **RREF:** echelon form + every pivot $1$ + zeros above and below each pivot. It is unique.
- **Gauss-Jordan:** forward phase (clear below, left to right), then backward phase (clear above, from the **last** pivot back). Clear pivot columns only.
- **General solution:** solve each non-zero row for its basic variable; free variables stand for themselves, e.g. $(x, y, z) = (2 + 3z,\ 1 - z,\ z)$.
- **Count:** free variables = unknowns − pivots.
- **Outcomes:** bad row $[0 \cdots 0 \mid c \neq 0]$ → none. Otherwise no free variable → one; a free variable → infinitely many.
- **Parameter:** reduce to $(\text{coefficient})\,z = (\text{right side})$. Coefficient $\neq 0$ → one; coefficient $= 0$ and right side $\neq 0$ → none; both $0$ → infinitely many.

Next up: **Vector Spaces, Part 1: Linear Combinations and Span.** Every question there becomes a linear system, and you will solve it with exactly these tools.

---

## Check: Final

? The RREF of the augmented matrix of a system in $x_1, x_2, x_3, x_4$ is

$$\left[\begin{array}{cccc|c} 1 & 0 & 2 & 0 & 3 \\ 0 & 1 & -1 & 0 & 1 \\ 0 & 0 & 0 & 1 & 4 \end{array}\right].$$

Which statement is true?

1. The system has no solution.
2. Infinitely many solutions: $x_3$ is free and $x_1 = 3 - 2x_3$.
3. Exactly one solution: $(x_1, x_2, x_3, x_4) = (3, 1, 0, 4)$.
4. Infinitely many solutions: $x_3$ and $x_4$ are free.
5. Infinitely many solutions: $x_3$ is free and $x_1 = 3 + 2x_3$.

**Correct:** 2

**Explain:** There is no row $[0\ 0\ 0\ 0 \mid c]$ with $c \neq 0$, so the system is consistent. The pivots are in columns $1$, $2$ and $4$, so $x_3$ is the only free variable. Row 1 says $x_1 + 2x_3 = 3$, so $x_1 = 3 - 2x_3$ (option 5 has the wrong sign). Also $x_2 = 1 + x_3$ and $x_4 = 4$. Option 3 is only the one solution with $x_3 = 0$. Option 4 is wrong because column 4 has a pivot.
