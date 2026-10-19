---
topic: matrix-transpose
title: The transpose of a matrix
order: 220
kps:
  - key: transpose-matrix
    title: "Transposing matrices and vectors, finding the size of a transpose, and using its rules"
    prerequisites: [scalar-multiply-matrices]
---

# Lesson: full
:: id=matrix-transpose-lesson minutes=18 title="The transpose of a matrix"

## Swapping rows and columns
:: role=tutorial kp=transpose-matrix

The **transpose** of a matrix $A$, written $A^T$, is the matrix whose **rows are the columns of $A$**. Column 1 of $A$ becomes row 1 of $A^T$, column 2 becomes row 2, and so on. In symbols, the entry in row $i$ and column $j$ of $A^T$ is the entry of $A$ in row $j$ and column $i$:

$$(A^T)_{ij} = a_{ji}.$$

A quick way to do it by hand: write the first column of $A$ as the first row of the answer, then the second column as the second row, and continue. Doing it row by row works equally well: the first row of $A$ becomes the first column of the answer.

---

## Example: transposing a matrix
:: role=example kp=transpose-matrix id=transpose-matrix-sec1

Find $C^T$, where

$$C = \begin{bmatrix} 2 & -3 & 0 \\ 5 & 1 & -4 \end{bmatrix}.$$

**Step 1: read the rule.** The rows of $C^T$ are the columns of $C$. $C$ has three columns, so $C^T$ will have three rows.

**Step 2: take the columns of $C$ one at a time.** Column 1 is $\begin{bmatrix} 2 \\ 5 \end{bmatrix}$, so row 1 of $C^T$ is $[2\ \ 5]$. Column 2 is $\begin{bmatrix} -3 \\ 1 \end{bmatrix}$, so row 2 of $C^T$ is $[-3\ \ 1]$. Column 3 is $\begin{bmatrix} 0 \\ -4 \end{bmatrix}$, so row 3 of $C^T$ is $[0\ \ -4]$.

**Step 3: stack the rows.**

$$C^T = \begin{bmatrix} 2 & 5 \\ -3 & 1 \\ 0 & -4 \end{bmatrix}$$

Notice that $C$ was $2 \times 3$ and $C^T$ is $3 \times 2$.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-1a
? Find $M^T$, where

$$M = \begin{bmatrix} 0 & -2 & 5 \\ 3 & 1 & -1 \\ 4 & 6 & 2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 3 & 4 \\ -2 & 1 & 6 \\ 5 & -1 & 2 \end{pmatrix}

**Solution:**
**Step:** The transpose has the columns of $M$ as its rows: $(M^T)_{ij} = m_{ji}$. Column 1 of $M$ is $0, 3, 4$, column 2 is $-2, 1, 6$ and column 3 is $5, -1, 2$.
**Step:** Write those as rows, in order, to get rows $[0\ \ 3\ \ 4]$, $[-2\ \ 1\ \ 6]$ and $[5\ \ -1\ \ 2]$. The diagonal entries $0, 1, 2$ stay where they were.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-1b
? Find $N^T$, where

$$N = \begin{bmatrix} 1 & -1 \\ 0 & 6 \\ -3 & 2 \\ 4 & 5 \end{bmatrix}.$$

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & -3 & 4 \\ -1 & 6 & 2 & 5 \end{pmatrix}

**Solution:**
**Step:** The rows of $N^T$ are the columns of $N$. $N$ is $4 \times 2$, so it has two columns and $N^T$ has two rows of four entries each.
**Step:** Column 1 of $N$ is $1, 0, -3, 4$, which is row 1 of $N^T$. Column 2 of $N$ is $-1, 6, 2, 5$, which is row 2 of $N^T$.

---

## Row vectors and column vectors
:: role=tutorial kp=transpose-matrix

A **row vector** is a matrix with one row, such as $[\,5\ \ -1\ \ 0\,]$, and a **column vector** is a matrix with one column. The same rule applies to them, and it gives a handy fact:

- the transpose of a **row** vector is a **column** vector with the same entries in the same order;
- the transpose of a **column** vector is a **row** vector.

A row has just one row, which becomes the one column of the transpose. Nothing is reordered, and no signs change.

---

## Example: transposing a row vector
:: role=example kp=transpose-matrix id=transpose-matrix-sec2

Find $v^T$, where $v = \begin{bmatrix} 2 & -7 & 1 \end{bmatrix}$.

**Step 1: read the shape.** $v$ is a matrix with one row and three columns. By the rule, the rows of $v^T$ are the columns of $v$, and $v$ has three columns, so $v^T$ has three rows.

**Step 2: each column of $v$ has one entry,** so each row of $v^T$ has one entry: $2$, then $-7$, then $1$, in that order.

$$v^T = \begin{bmatrix} 2 \\ -7 \\ 1 \end{bmatrix}$$

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-2a
? Find $w^T$, where

$$w = \begin{bmatrix} 6 \\ 0 \\ -3 \\ 1 \end{bmatrix}.$$

Enter a $1 \times 4$ matrix.

**Answer:** \begin{pmatrix} 6 & 0 & -3 & 1 \end{pmatrix}

**Solution:**
**Step:** $w$ is a column vector, so $w^T$ is a row vector with the same entries in the same order. The single column of $w$ becomes the single row of $w^T$.
**Step:** Reading down $w$ gives $6, 0, -3, 1$, so $w^T = [\,6\ \ 0\ \ -3\ \ 1\,]$.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-2b
? Find $u^T$, where $u = \begin{bmatrix} 1 & -2 & 3 & 5 & 0 \end{bmatrix}$.

Enter a $5 \times 1$ matrix.

**Answer:** \begin{pmatrix} 1 \\ -2 \\ 3 \\ 5 \\ 0 \end{pmatrix}

**Solution:**
**Step:** $u$ is a row vector, so its transpose is a column vector. The one row of $u$ becomes the one column of $u^T$.
**Step:** Reading along $u$ and writing downward: $1, -2, 3, 5, 0$. The order and signs are unchanged.

---

## The size of a transpose
:: role=tutorial kp=transpose-matrix

Because rows and columns swap places, **so do the dimensions.** If $A$ is $m \times n$ ($m$ rows, $n$ columns), then $A^T$ is $n \times m$. The number of rows of $A^T$ is the number of columns of $A$.

You can tell the size of $A^T$ without computing it. A $2 \times 5$ matrix has a $5 \times 2$ transpose. A square matrix keeps its size.

---

## Example: the size of the transpose
:: role=example kp=transpose-matrix id=transpose-matrix-sec3

What are the dimensions of $D^T$ if

$$D = \begin{bmatrix} 3 & 0 & 1 & -2 & 7 \\ 4 & 5 & -1 & 2 & 0 \end{bmatrix}?$$

**Step 1: find the size of $D$.** It has 2 rows and 5 columns, so $D$ is $2 \times 5$.

**Step 2: swap.** Transposing exchanges rows and columns, so $D^T$ has 5 rows and 2 columns. That is, $D^T$ is $5 \times 2$.

**Step 3: sanity check.** The five columns of $D$ are the five rows of $D^T$, and each column of $D$ has two entries, so each row of $D^T$ has two entries.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-3a
? What are the dimensions of $F^T$, where

$$F = \begin{bmatrix} 2 & 1 \\ 0 & -3 \\ 5 & 4 \end{bmatrix}?$$

**Input:** rows $=$
**Answer:** 2
**Input:** columns $=$
**Answer:** 3

**Solution:**
**Step:** If $F$ is $m \times n$, then $F^T$ is $n \times m$. $F$ has 3 rows and 2 columns, so it is $3 \times 2$.
**Step:** Swapping gives $2 \times 3$: two rows and three columns.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-3b
? What are the dimensions of $G^T$, where $G = \begin{bmatrix} 4 & -1 & 0 & 3 \end{bmatrix}$?

**Input:** rows $=$
**Answer:** 4
**Input:** columns $=$
**Answer:** 1

**Solution:**
**Step:** $G$ has one row and four columns, so it is $1 \times 4$. Transposing swaps the two numbers.
**Step:** $G^T$ is $4 \times 1$, a column vector with four rows and one column.

---

## Rules for the transpose
:: role=tutorial kp=transpose-matrix

Since $(A^T)_{ij} = a_{ji}$, the entries on the main diagonal ($i = j$) do not move, and every other entry is reflected across the diagonal.

Transposing twice puts everything back:

$$(A^T)^T = A.$$

The transpose also works well with scaling and with addition and subtraction. For scalars $c_1, c_2$ and matrices $A, B$ of the same size,

$$(c_1 A \pm c_2 B)^T = c_1 A^T \pm c_2 B^T.$$

So we can transpose first and combine afterwards, as long as all the sizes then agree.

A square matrix with $A^T = A$ is called **symmetric**: every entry equals its mirror image across the diagonal, $a_{ij} = a_{ji}$. A symmetric matrix must be square, and its entries off the diagonal come in equal pairs.

---

## Example: a transpose inside a combination
:: role=example kp=transpose-matrix id=transpose-matrix-sec4

Calculate $2A^T - B$, where

$$A = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 5 & -4 \end{bmatrix}.$$

**Step 1: check that the sizes can work.** $A$ is $2 \times 3$, so $A^T$ is $3 \times 2$. $B$ is $3 \times 2$. The combination $2A^T - B$ has two matrices of equal size, so it is defined. (Without the transpose, $2A - B$ would not be defined.)

**Step 2: transpose $A$.** Its columns become rows:

$$A^T = \begin{bmatrix} 1 & 0 \\ -2 & 4 \\ 3 & -1 \end{bmatrix}.$$

**Step 3: scale and subtract.** $2A^T = \begin{bmatrix} 2 & 0 \\ -4 & 8 \\ 6 & -2 \end{bmatrix}$. Subtracting $B$ entry by entry gives

$$2A^T - B = \begin{bmatrix} 2 - 3 & 0 - 0 \\ -4 - (-1) & 8 - 2 \\ 6 - 5 & -2 - (-4) \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ -3 & 6 \\ 1 & 2 \end{bmatrix}.$$

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-4a
? Calculate $C^T - 2D$, where

$$C = \begin{bmatrix} 2 & 1 \\ 0 & -3 \end{bmatrix}, \qquad D = \begin{bmatrix} 4 & -2 \\ 1 & 5 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -6 & 4 \\ -1 & -13 \end{pmatrix}

**Solution:**
**Step:** Transpose $C$ first, swapping the off-diagonal entries: $C^T = \begin{bmatrix} 2 & 0 \\ 1 & -3 \end{bmatrix}$. Then scale $D$: $2D = \begin{bmatrix} 8 & -4 \\ 2 & 10 \end{bmatrix}$.
**Step:** Subtract entry by entry: $2 - 8 = -6$, $0 - (-4) = 4$, $1 - 2 = -1$ and $-3 - 10 = -13$.

---

:: role=check kp=transpose-matrix id=transpose-matrix-lesson-check-4b
? Which of these matrices is symmetric?

1. $\begin{bmatrix} 1 & 3 \\ 2 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 2 & -5 \\ 5 & 2 \end{bmatrix}$
3. $\begin{bmatrix} 0 & 4 \\ 4 & 0 \end{bmatrix}$
4. $\begin{bmatrix} 3 & 1 \\ -1 & 3 \end{bmatrix}$
5. $\begin{bmatrix} 1 & 2 \\ 2 & 1 \\ 3 & 3 \end{bmatrix}$

**Correct:** 3

**Solution:**
**Step:** A matrix is symmetric when it equals its transpose, $A^T = A$. It has to be square, and each entry off the diagonal must equal its mirror image: $a_{ij} = a_{ji}$.
**Step:** Option 5 is $3 \times 2$, so it is not square and cannot be symmetric. In options 1, 2 and 4 the two off-diagonal entries differ ($3$ and $2$, $-5$ and $5$, $1$ and $-1$). In option 3 both are $4$, so the matrix equals its transpose.

---

# Lesson: recap
:: id=matrix-transpose-recap minutes=4 title="Recap: the transpose"

## The transpose in one minute
:: role=tutorial kp=transpose-matrix

$A^T$ has the columns of $A$ as its rows, $(A^T)_{ij} = a_{ji}$, so an $m \times n$ matrix has an $n \times m$ transpose; a row vector turns into a column vector and back. $(A^T)^T = A$ and $(c_1 A \pm c_2 B)^T = c_1 A^T \pm c_2 B^T$. A matrix with $A^T = A$ is symmetric.

**Fresh example.** $\begin{bmatrix} 1 & 4 & -2 \\ 0 & 3 & 5 \end{bmatrix}^T = \begin{bmatrix} 1 & 0 \\ 4 & 3 \\ -2 & 5 \end{bmatrix}$.
