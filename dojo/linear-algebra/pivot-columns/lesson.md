---
topic: pivot-columns
title: Pivot columns
order: 170
kps:
  - key: pivot-columns
    title: "Finding the pivots and pivot columns of a matrix, after reducing it to row echelon form"
    prerequisites: [row-echelon-form/row-echelon-form, gaussian-elimination-3x3/gaussian-3x3, back-substitution/free-variables-and-inconsistency]
---

# Lesson: full
:: id=pivot-columns-lesson minutes=24 title="Pivot columns"

## Pivots and pivot columns
:: role=tutorial kp=pivot-columns

In a matrix in row echelon form, the **pivot** of a row is its first non-zero entry, reading from the left. A row of zeros has no pivot. In

$$A = \begin{bmatrix} 1 & 0 & -2 & 0 \\ 0 & 1 & 5 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

row 1 has its pivot in column 1, row 2 in column 2, and row 3 in column 4. The $5$ and the $-2$ are non-zero too, but they are not the *first* non-zero entries of their rows, so they are not pivots.

The **pivot columns** are the columns that contain a pivot: here columns $1$, $2$ and $4$. The other columns are the **non-pivot columns**: here only column $3$. Each pivot sits one step to the right of the one above it, so a matrix in echelon form has at most one pivot in each row and in each column.

---

## Example: pivot columns of an echelon matrix
:: role=example kp=pivot-columns id=pivot-columns-sec1

The matrix below is in row echelon form. Which are its pivot columns?

$$B = \begin{bmatrix} 0 & 4 & 1 & -2 & 0 \\ 0 & 0 & 0 & 3 & 7 \\ 0 & 0 & 0 & 0 & -2 \end{bmatrix}$$

**Step 1: go row by row.** In each row, find the first non-zero entry from the left.

**Step 2: row 1.** Its first entry is $0$, so we keep going. The second entry is $4$. This is the pivot, in **column 2**. The $1$ after it in column 3 does not count, because the $4$ comes first.

**Step 3: row 2.** The entries in columns 1 to 3 are $0$, and the fourth is $3$. The pivot is in **column 4**.

**Step 4: row 3.** The first non-zero entry is the $-2$ in **column 5**.

**Step 5: conclude.** The pivots are $4$, $3$ and $-2$, and the pivot columns are columns $2$, $4$ and $5$. Notice that the pivot values do not have to be $1$ for this question: only their positions matter.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-1a
? The matrix below is in row echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 5 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** The pivot is the first non-zero entry of each row. Row 1 has $1$ in column 1. Row 2 has $5$ in column 3, because its first two entries are $0$. Row 3 is all zeros, so it has no pivot.
**Step:** The pivot columns are therefore columns $1$ and $3$. The $3$ in row 1 is not a pivot, since the $1$ comes before it.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-1b
? The matrix below is in row echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & 6 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 3
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Row 1 starts with two zeros, so its first non-zero entry is the $2$ in column 3. Row 2 starts with three zeros, so its first non-zero entry is the $6$ in column 4.
**Step:** Row 3 has no non-zero entry and no pivot. The pivot columns are columns $3$ and $4$. Columns $1$ and $2$ contain only zeros, so they are non-pivot columns.

---

## Non-pivot columns and free variables
:: role=tutorial kp=pivot-columns

The columns that are **not** pivot columns are just as useful. If the matrix is the coefficient part of a system, column $j$ belongs to the unknown $x_j$:

- a pivot column means $x_j$ is a **basic** variable, fixed by the other equations;
- a non-pivot column means $x_j$ is a **free** variable, which can be any number.

So finding the non-pivot columns of the echelon form tells you which variables are free, without solving anything.

---

## Example: non-pivot columns
:: role=example kp=pivot-columns id=pivot-columns-sec2

The matrix below is in row echelon form. Which are its **non**-pivot columns?

$$C = \begin{bmatrix} 3 & 1 & 0 & 4 & 2 \\ 0 & 0 & 2 & -1 & 1 \\ 0 & 0 & 0 & 0 & 5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

**Step 1: find the pivot columns first.** Row 1: the first non-zero entry is $3$, in column 1. Row 2: the first non-zero entry is $2$, in column 3. Row 3: the first non-zero entry is $5$, in column 5. Row 4 is all zeros and has no pivot.

**Step 2: list the pivot columns.** They are columns $1$, $3$ and $5$.

**Step 3: take the others.** The matrix has five columns, so the non-pivot columns are the remaining ones: columns $2$ and $4$.

**Step 4: interpret.** If $C$ were the coefficient matrix of a system in $x_1, \dots, x_5$, then $x_2$ and $x_4$ would be the free variables.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-2a
? The matrix below is in row echelon form. Which column is its non-pivot column? Enter its number.

$$\begin{bmatrix} 1 & 5 & 2 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$$

**Answer:** 2

**Solution:**
**Step:** The pivots are the first non-zero entries of the non-zero rows: the $1$ in column 1 and the $3$ in column 3. So the pivot columns are $1$ and $3$.
**Step:** The only other column is column $2$, so it is the non-pivot column. The $5$ in it is non-zero, but a non-zero entry is not a pivot unless it comes first in its row.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-2b
? The matrix below is in row echelon form. Enter its non-pivot columns, one per box.

$$\begin{bmatrix} 0 & 3 & 1 & 4 \\ 0 & 0 & 0 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Row 1 starts with $0$, so its pivot is the $3$ in column 2. Row 2 has its first non-zero entry, $2$, in column 4. Row 3 has no pivot.
**Step:** The pivot columns are $2$ and $4$, so the non-pivot columns are the other two, columns $1$ and $3$.

---

## Matrices that are not yet in echelon form
:: role=tutorial kp=pivot-columns

Most matrices are not in echelon form to begin with. For these, the pivots are **defined by the echelon form**: reduce the matrix with Gaussian elimination first, and then read off the pivots and pivot columns of the result.

You cannot read them from the original matrix. A row operation can create a zero where there was a non-zero entry, and a row exchange can move a pivot to another row. The pivot columns do not depend on which echelon form you reach, and the **number** of pivots is the same for all of them, so any correct reduction gives the same answer. The count of pivot columns is the number of non-zero rows left after reduction.

---

## Example: counting pivot columns
:: role=example kp=pivot-columns id=pivot-columns-sec3

How many pivot columns does $A = \begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 2 & 0 & -1 \\ 0 & -4 & 1 & 2 \end{bmatrix}$ have?

**Step 1: reduce to echelon form.** Row 1 already starts with a $1$ and has $0$ below it. Row 2 has $2$ in column 2. Make it $1$: $R_2 := \tfrac12 R_2$ gives $\left[0\ \ 1\ \ 0\ \ -\tfrac12\right]$.

**Step 2: clear below the second pivot.** $R_3 := R_3 + 4R_2$. Column 2: $-4 + 4 = 0$. Column 3: $1 + 0 = 1$. Column 4: $2 + 4\left(-\tfrac12\right) = 0$. Row 3 becomes $[0\ \ 0\ \ 1\ \ 0]$:

$$\begin{bmatrix} 1 & 0 & 2 & 0 \\ 0 & 1 & 0 & -\tfrac12 \\ 0 & 0 & 1 & 0 \end{bmatrix}$$

**Step 3: count.** This is in echelon form, with pivots in columns $1$, $2$ and $3$. So $A$ has **3** pivot columns.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-3a
? How many pivot columns does the matrix below have?

$$\begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 0 & 4 & 1 \\ 0 & 0 & -8 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Answer:** 3

**Solution:**
**Step:** Row 1 has its pivot in column 1, and row 2 has $4$ in column 3. Make that pivot $1$ with $R_2 := \tfrac14 R_2$, giving $\left[0\ \ 0\ \ 1\ \ \tfrac14\right]$, and clear the $-8$ below with $R_3 := R_3 + 8R_2$. Column 4 becomes $5 + 2 = 7$, so row 3 is $[0\ \ 0\ \ 0\ \ 7]$.
**Step:** Row 3 now has its pivot in column 4, and row 4 is a zero row. The pivots are in columns $1$, $3$ and $4$, so there are $3$ pivot columns.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-3b
? How many pivot columns does the matrix below have?

$$\begin{bmatrix} 1 & 2 & 3 & 4 \\ 2 & 4 & 6 & 9 \\ 1 & 3 & 4 & 6 \\ 3 & 7 & 10 & 15 \end{bmatrix}$$

**Answer:** 3

**Solution:**
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ \ 1]$, $R_3 := R_3 + (-1)R_1$ gives $[0\ \ 1\ \ 1\ \ 2]$, and $R_4 := R_4 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ \ 3]$.
**Step:** Column 2 has $0$ in row 2, so swap $R_2 \leftrightarrow R_3$. Row 2 is now $[0\ \ 1\ \ 1\ \ 2]$. Clear below it: $R_4 := R_4 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** Rows 3 and 4 are now both $[0\ \ 0\ \ 0\ \ 1]$, so $R_4 := R_4 + (-1)R_3$ gives a zero row. The pivots are in columns $1$, $2$ and $4$, so there are $3$ pivot columns. Column 3 has no pivot, even though no column of the original matrix is all zeros.

---

## Example: which columns are pivot columns?
:: role=example kp=pivot-columns id=pivot-columns-sec4

Find the pivot columns of $B = \begin{bmatrix} 0 & 2 & 4 & 6 \\ 1 & 3 & 6 & 5 \\ 2 & 6 & 12 & 16 \end{bmatrix}$.

**Step 1: put a pivot in column 1.** The top-left entry is $0$, so swap $R_1 \leftrightarrow R_2$. Row 1 is now $[1\ \ 3\ \ 6\ \ 5]$, which has a pivot $1$.

**Step 2: clear below it.** Row 2 (the old row 1, $[0\ \ 2\ \ 4\ \ 6]$) already has $0$ in column 1. For row 3, $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ \ 6]$:

$$\begin{bmatrix} 1 & 3 & 6 & 5 \\ 0 & 2 & 4 & 6 \\ 0 & 0 & 0 & 6 \end{bmatrix}$$

**Step 3: column 2.** Row 2 has $2$ in column 2, so $R_2 := \tfrac12 R_2$ gives $[0\ \ 1\ \ 2\ \ 3]$. Row 3 has $0$ there already.

**Step 4: column 3.** Row 3 is $[0\ \ 0\ \ 0\ \ 6]$, so column 3 has no entry that can become a pivot. Column 3 is a non-pivot column.

**Step 5: column 4.** Row 3 has its first non-zero entry, $6$, in column 4, so $R_3 := \tfrac16 R_3$ gives $[0\ \ 0\ \ 0\ \ 1]$.

**Step 6: conclude.** The pivots are in columns $1$, $2$ and $4$, so these are the pivot columns of $B$. Column 3 is the non-pivot column, and it is the one that looked "normal" in the original matrix.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-4a
? Reduce the matrix below to echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 2 & 1 & 0 & 4 \\ -4 & -2 & 1 & 0 \\ 6 & 3 & 2 & 7 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 3
**Input:** $\text{column} =$
**Answer:** 4
**Order:** any

**Solution:**
**Step:** Scale with $R_1 := \tfrac12 R_1$, giving $\left[1\ \ \tfrac12\ \ 0\ \ 2\right]$. Clear column 1: $R_2 := R_2 + 4R_1$ gives $[0\ \ 0\ \ 1\ \ 8]$, and $R_3 := R_3 + (-6)R_1$ gives $[0\ \ 0\ \ 2\ \ -5]$.
**Step:** Column 2 has $0$ in both rows below row 1, so it has no pivot. The pivot of row 2 is the $1$ in column 3. Clear below with $R_3 := R_3 + (-2)R_2$, which gives $[0\ \ 0\ \ 0\ \ -21]$.
**Step:** Row 3 now has its pivot in column 4. The pivot columns are $1$, $3$ and $4$.

---

:: role=check kp=pivot-columns id=pivot-columns-lesson-check-4b
? Reduce the matrix below to echelon form. Enter its pivot columns, one per box.

$$\begin{bmatrix} 0 & 0 & 2 & 4 \\ 0 & 1 & 3 & 5 \\ 1 & 2 & 0 & 3 \end{bmatrix}$$

**Input:** $\text{column} =$
**Answer:** 1
**Input:** $\text{column} =$
**Answer:** 2
**Input:** $\text{column} =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Column 1 has a non-zero entry only in row 3, so swap $R_1 \leftrightarrow R_3$. The matrix becomes $\begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 1 & 3 & 5 \\ 0 & 0 & 2 & 4 \end{bmatrix}$, which is already in echelon form, apart from scaling the last pivot.
**Step:** The pivots are in columns $1$, $2$ and $3$, so those are the pivot columns, and column $4$ is the non-pivot column. The original matrix had no pivot-looking entry in column 1, which shows why we must reduce first.

---

# Lesson: recap
:: id=pivot-columns-recap minutes=5 title="Recap: pivot columns"

## Pivot columns in one minute
:: role=tutorial kp=pivot-columns

Reduce the matrix to row echelon form. The pivot of a row is its first non-zero entry, and the pivot columns are the columns that contain a pivot. The others are non-pivot columns, which for a coefficient matrix are the free variables. The number of pivot columns is the number of non-zero rows left after reduction.

**Fresh example.** $\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 3 \\ 0 & 0 & 1 \end{bmatrix}$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 1]$, and then $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0]$. The pivots are in columns $1$ and $3$, so column $2$ is the non-pivot column.
