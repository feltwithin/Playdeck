---
topic: matrix-multiplication
title: Multiplying matrices
order: 260
kps:
  - key: multiply-matrices
    title: "Multiplying two matrices, finding a single entry of a product, and multiplying a column by a row"
    prerequisites: [matrix-times-vector, conformable-products, transpose-matrix]
---

# Lesson: full
:: id=matrix-multiplication-lesson minutes=20 title="Multiplying matrices"

## Check the sizes, then dot rows with columns
:: role=tutorial kp=multiply-matrices

To multiply two matrices $A$ and $B$, we do two things in order.

1. **Check that $AB$ is defined.** The number of columns of $A$ must equal the number of rows of $B$. If $A$ is $m \times n$ and $B$ is $n \times p$, the product is defined and is an $m \times p$ matrix.
2. **Dot every row of $A$ with every column of $B$.** The dot product of row $i$ of $A$ with column $j$ of $B$ is the entry in row $i$ and column $j$ of the product:

$$c_{ij} = (\text{row } i \text{ of } A) \cdot (\text{column } j \text{ of } B).$$

This is the rule for $A\mathbf{x}$ from the last topic, repeated once for each column of $B$. The answer has one row for each row of $A$ and one column for each column of $B$, so there are $m \cdot p$ entries to find.

---

## Example: a 2×3 matrix times a 3×2 matrix
:: role=example kp=multiply-matrices id=multiply-matrices-sec1

Find $AB$, where

$$A = \begin{bmatrix} 2 & -1 & 3 \\ 0 & 4 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 \\ -2 & 0 \\ 3 & -1 \end{bmatrix}.$$

**Step 1: check the sizes.** $A$ is $2 \times 3$ and $B$ is $3 \times 2$. The inner numbers are both $3$, so $AB$ is defined. The outer numbers are $2$ and $2$, so $AB$ is a $2 \times 2$ matrix with four entries to find.

**Step 2: row 1 of $A$ with column 1 of $B$.** The row is $(2, -1, 3)$ and the column is $(1, -2, 3)$:

$$c_{11} = 2 \cdot 1 + (-1)(-2) + 3 \cdot 3 = 2 + 2 + 9 = 13.$$

**Step 3: row 1 of $A$ with column 2 of $B$.** The column is $(2, 0, -1)$:

$$c_{12} = 2 \cdot 2 + (-1) \cdot 0 + 3 \cdot (-1) = 4 + 0 - 3 = 1.$$

**Step 4: row 2 of $A$ with each column of $B$.** The row is $(0, 4, 1)$:

$$c_{21} = 0 \cdot 1 + 4 \cdot (-2) + 1 \cdot 3 = -5, \qquad c_{22} = 0 \cdot 2 + 4 \cdot 0 + 1 \cdot (-1) = -1.$$

**Step 5: assemble the matrix.**

$$AB = \begin{bmatrix} 13 & 1 \\ -5 & -1 \end{bmatrix}$$

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-1a
? Find $AB$, where

$$A = \begin{bmatrix} 3 & 1 \\ -2 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -1 & 2 \\ 4 & 2 & 0 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 7 & -1 & 6 \\ -2 & 2 & -4 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(2 \times 2)(2 \times 3)$. The inner numbers match, so $AB$ is defined, and it is $2 \times 3$. Row 1 of $A$ is $(3, 1)$, so the first row of the answer is $3 \cdot 1 + 1 \cdot 4 = 7$, then $3 \cdot (-1) + 1 \cdot 2 = -1$, then $3 \cdot 2 + 1 \cdot 0 = 6$.
**Step:** Row 2 of $A$ is $(-2, 0)$, so the second row of the answer is $-2 \cdot 1 + 0 \cdot 4 = -2$, then $(-2)(-1) + 0 \cdot 2 = 2$, then $(-2) \cdot 2 + 0 \cdot 0 = -4$.

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-1b
? Find $AB$, where

$$A = \begin{bmatrix} 1 & 0 & 2 \\ -1 & 3 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 1 \\ 0 & -1 \\ 4 & 3 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 10 & 7 \\ 2 & -1 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(2 \times 3)(3 \times 2)$, so $AB$ is defined and is $2 \times 2$. Row 1 $(1, 0, 2)$ with column 1 $(2, 0, 4)$ gives $2 + 0 + 8 = 10$, and with column 2 $(1, -1, 3)$ gives $1 + 0 + 6 = 7$.
**Step:** Row 2 $(-1, 3, 1)$ with column 1 gives $-2 + 0 + 4 = 2$, and with column 2 gives $-1 - 3 + 3 = -1$.

---

## Naming one entry of the product
:: role=tutorial kp=multiply-matrices

Often we need only one entry of a product, not the whole matrix. The entry $c_{ij}$ sits in **row $i$, column $j$** of $C = AB$, and we find it from just **row $i$ of $A$** and **column $j$ of $B$**:

$$c_{ij} = a_{i1}b_{1j} + a_{i2}b_{2j} + \cdots + a_{in}b_{nj}.$$

The first index of $c_{ij}$ picks the row of $A$, and the second index picks the column of $B$. The other rows of $A$ and other columns of $B$ are never used, so we skip them.

---

## Example: finding one entry
:: role=example kp=multiply-matrices id=multiply-matrices-sec2

Let $C = AB$. Find $c_{23}$, where

$$A = \begin{bmatrix} 2 & -1 \\ 0 & 3 \\ 1 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 5 \\ -2 & 3 & 2 \end{bmatrix}.$$

**Step 1: decide which row and column we need.** The entry $c_{23}$ uses row $2$ of $A$ and column $3$ of $B$. Row 2 of $A$ is $(0, 3)$, and column 3 of $B$ is $(5, 2)$.

**Step 2: check that the dot product makes sense.** The row has 2 entries and the column has 2 entries, so they pair up. (This is the same as $A$ being $3 \times 2$ and $B$ being $2 \times 3$.)

**Step 3: dot them.**

$$c_{23} = 0 \cdot 5 + 3 \cdot 2 = 0 + 6 = 6.$$

We never touched rows 1 and 3 of $A$, or columns 1 and 2 of $B$.

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-2a
? Let $C = AB$. Find $c_{22}$, where

$$A = \begin{bmatrix} 4 & 1 & -2 \\ 3 & 0 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & -1 \\ 1 & 6 \\ -3 & 0 \end{bmatrix}.$$

**Answer:** -3

**Solution:**
**Step:** $c_{22}$ needs row 2 of $A$, which is $(3, 0, 5)$, and column 2 of $B$, which is $(-1, 6, 0)$. Both have 3 entries.
**Step:** Their dot product is $3 \cdot (-1) + 0 \cdot 6 + 5 \cdot 0 = -3 + 0 + 0 = -3$.

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-2b
? Let $C = AB$. Find $c_{32}$, where

$$A = \begin{bmatrix} 1 & -2 & 0 & 3 \\ 2 & 1 & -1 & 4 \\ 0 & 5 & 2 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 \\ 0 & -2 \\ 1 & 4 \\ 2 & 0 \end{bmatrix}.$$

**Answer:** -2

**Solution:**
**Step:** We need row 3 of $A$, which is $(0, 5, 2, -1)$, and column 2 of $B$, which is $(1, -2, 4, 0)$. Each has 4 entries, as the sizes $3 \times 4$ and $4 \times 2$ promise.
**Step:** $c_{32} = 0 \cdot 1 + 5 \cdot (-2) + 2 \cdot 4 + (-1) \cdot 0 = 0 - 10 + 8 + 0 = -2$.

---

## A column times a row
:: role=tutorial kp=multiply-matrices

Sizes alone can produce a surprising product. A $3 \times 1$ column times a $1 \times 2$ row has inner numbers $1$ and $1$, so the product is defined, and it is a $3 \times 2$ matrix. Each dot product is of a row with **one** entry and a column with **one** entry, so each is a single multiplication:

$$c_{ij} = (\text{entry } i \text{ of the column}) \cdot (\text{entry } j \text{ of the row}).$$

The other way round, a $1 \times 3$ row times a $3 \times 1$ column is a single dot product, a $1 \times 1$ matrix. So the order of the factors changes the answer's size, and in general $AB$ and $BA$ are different matrices, or one of them is not defined at all.

---

## Example: a column times a row
:: role=example kp=multiply-matrices id=multiply-matrices-sec3

Find

$$\begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix} \begin{bmatrix} 4 & 0 & -2 \end{bmatrix}.$$

**Step 1: check the sizes.** The first factor is $3 \times 1$ and the second is $1 \times 3$. The inner numbers are $1$ and $1$, so the product is defined, and it is $3 \times 3$.

**Step 2: multiply entry by entry.** Row $i$ of the first factor is the single number in position $i$ of the column, and column $j$ of the second is the single number in position $j$ of the row. So entry $(i, j)$ is that column entry times that row entry:

$$\begin{bmatrix} 2 \cdot 4 & 2 \cdot 0 & 2 \cdot (-2) \\ (-1) \cdot 4 & (-1) \cdot 0 & (-1)(-2) \\ 3 \cdot 4 & 3 \cdot 0 & 3 \cdot (-2) \end{bmatrix}$$

**Step 3: simplify.**

$$\begin{bmatrix} 8 & 0 & -4 \\ -4 & 0 & 2 \\ 12 & 0 & -6 \end{bmatrix}$$

Each row is the row $(4, 0, -2)$ scaled by the column entry beside it.

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-3a
? Find

$$\begin{bmatrix} 1 \\ 4 \end{bmatrix} \begin{bmatrix} 3 & -2 & 5 \end{bmatrix}.$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & -2 & 5 \\ 12 & -8 & 20 \end{pmatrix}

**Solution:**
**Step:** The sizes are $(2 \times 1)(1 \times 3)$, so the product is defined and is $2 \times 3$. Entry $(i, j)$ is entry $i$ of the column times entry $j$ of the row.
**Step:** Row 1 uses the column entry $1$: $(3, -2, 5)$. Row 2 uses the column entry $4$: $(12, -8, 20)$.

---

:: role=check kp=multiply-matrices id=multiply-matrices-lesson-check-3b
? Find

$$\begin{bmatrix} 5 & -3 & 2 \end{bmatrix} \begin{bmatrix} 1 \\ 2 \\ -4 \end{bmatrix}.$$

Enter the single entry of the result.

**Answer:** -9

**Solution:**
**Step:** The sizes are $(1 \times 3)(3 \times 1)$, so the result is $1 \times 1$: one dot product of the row with the column.
**Step:** $5 \cdot 1 + (-3) \cdot 2 + 2 \cdot (-4) = 5 - 6 - 8 = -9$. Compare with check 3a: putting the same kind of factors in the other order gives a whole matrix, not a number.

---

# Lesson: recap
:: id=matrix-multiplication-recap minutes=5 title="Recap: multiplying matrices"

## Matrix multiplication in one minute
:: role=tutorial kp=multiply-matrices

$AB$ is defined when the columns of $A$ equal the rows of $B$, and an $m \times n$ matrix times an $n \times p$ matrix is $m \times p$. Entry $c_{ij}$ is (row $i$ of $A$) $\cdot$ (column $j$ of $B$). To find just one entry, use only that row and that column. A column times a row is a full matrix, and a row times a column is a single number.

**Fresh example.** $\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 3 & 1 \\ 2 & 5 \end{bmatrix} = \begin{bmatrix} 3 + 4 & 1 + 10 \\ 0 - 2 & 0 - 5 \end{bmatrix} = \begin{bmatrix} 7 & 11 \\ -2 & -5 \end{bmatrix}$.
