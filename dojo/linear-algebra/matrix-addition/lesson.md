---
topic: matrix-addition
title: Adding and subtracting matrices
order: 210
kps:
  - key: add-subtract-matrices
    title: "Adding and subtracting matrices entry by entry, and knowing when the sizes allow it"
    prerequisites: [vector-arithmetic/vector-arithmetic, augmented-matrices/augmented-matrix]
---

# Lesson: full
:: id=matrix-addition-lesson minutes=14 title="Adding and subtracting matrices"

## Adding matrices entry by entry
:: role=tutorial kp=add-subtract-matrices

A **matrix** is a rectangular table of numbers. Its **size** (or dimensions) is written $m \times n$: $m$ rows and $n$ columns, rows first. The number in row $i$ and column $j$ is the **entry** $a_{ij}$.

Adding vectors meant adding matching components. Matrices work the same way: **add the entries that sit in the same position.** If $A$ and $B$ both have size $m \times n$, then $A + B$ is the $m \times n$ matrix whose entry in row $i$, column $j$ is

$$(A + B)_{ij} = a_{ij} + b_{ij}.$$

The sum of two matrices has the same size as both of them. For example, the top-left entry of the sum is the top-left entry of $A$ plus the top-left entry of $B$, and so on for every position.

---

## Example: adding two square matrices
:: role=example kp=add-subtract-matrices id=add-subtract-matrices-sec1

Calculate $A + B$, where

$$A = \begin{bmatrix} 4 & -2 \\ -3 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} -7 & 6 \\ 1 & -8 \end{bmatrix}.$$

**Step 1: check the sizes.** Both matrices have 2 rows and 2 columns, so both are $2 \times 2$. Matching entries exist in every position, so the sum is defined, and it is another $2 \times 2$ matrix.

**Step 2: add position by position.** Write the sum of each pair of matching entries in its own place:

$$A + B = \begin{bmatrix} 4 + (-7) & -2 + 6 \\ -3 + 1 & 5 + (-8) \end{bmatrix}.$$

**Step 3: do the arithmetic.** Take care with the signs: $4 + (-7) = -3$, $-2 + 6 = 4$, $-3 + 1 = -2$ and $5 + (-8) = -3$.

$$A + B = \begin{bmatrix} -3 & 4 \\ -2 & -3 \end{bmatrix}$$

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-1a
? Calculate $A + B$, where

$$A = \begin{bmatrix} 2 & 9 \\ -6 & 0 \end{bmatrix}, \qquad B = \begin{bmatrix} 5 & -4 \\ 3 & -1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 7 & 5 \\ -3 & -1 \end{pmatrix}

**Solution:**
**Step:** Both matrices are $2 \times 2$, so we can add them by adding the entries in matching positions: $(A+B)_{ij} = a_{ij} + b_{ij}$.
**Step:** Top row: $2 + 5 = 7$ and $9 + (-4) = 5$. Bottom row: $-6 + 3 = -3$ and $0 + (-1) = -1$.

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-1b
? Calculate $A + B$, where

$$A = \begin{bmatrix} -8 & 3 \\ 4 & -2 \end{bmatrix}, \qquad B = \begin{bmatrix} 8 & -3 \\ -4 & 2 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The matrices have the same size, so $A + B$ is found entry by entry: $(A+B)_{ij} = a_{ij} + b_{ij}$.
**Step:** Every pair of matching entries is a number and its opposite: $-8 + 8 = 0$, $3 + (-3) = 0$, $4 + (-4) = 0$ and $-2 + 2 = 0$. The sum has every entry $0$, so $B$ is the matrix that cancels $A$.

---

## Matrices that are not square, and matrices that cannot be added
:: role=tutorial kp=add-subtract-matrices

Nothing in the rule asks for a square matrix. Two $3 \times 2$ matrices, or two $2 \times 4$ matrices, add in exactly the same way.

What the rule does need is **the same size**. If $A$ is $2 \times 3$ and $B$ is $3 \times 2$, then the entry in row 2, column 3 of $A$ has no partner in $B$, because $B$ has no column 3. **Matrices of different sizes cannot be added.** We say the sum is *not defined*.

So before adding, compare the two sizes. If they are equal, add entry by entry. If they differ, stop: there is no answer. Multiplying a matrix by a number does not change its size, so $2B$ has the size of $B$, and that matters when a number is in the expression.

---

## Example: a matrix that is not square
:: role=example kp=add-subtract-matrices id=add-subtract-matrices-sec2

Calculate $A + B$, where

$$A = \begin{bmatrix} 2 & -1 & 5 \\ 0 & 4 & -3 \end{bmatrix}, \qquad B = \begin{bmatrix} -6 & 3 & 1 \\ 2 & -2 & 8 \end{bmatrix}.$$

**Step 1: compare the sizes.** $A$ has 2 rows and 3 columns, and so does $B$. Both are $2 \times 3$, so the sum exists and is also $2 \times 3$.

**Step 2: add matching entries.** Go along each row in turn:

$$A + B = \begin{bmatrix} 2 + (-6) & -1 + 3 & 5 + 1 \\ 0 + 2 & 4 + (-2) & -3 + 8 \end{bmatrix}.$$

**Step 3: simplify.**

$$A + B = \begin{bmatrix} -4 & 2 & 6 \\ 2 & 2 & 5 \end{bmatrix}$$

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-2a
? Calculate $A + B$, where

$$A = \begin{bmatrix} 1 & -4 \\ 6 & 0 \\ -2 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 4 \\ -7 & 1 \\ 2 & -9 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & 0 \\ -1 & 1 \\ 0 & -4 \end{pmatrix}

**Solution:**
**Step:** Both matrices are $3 \times 2$, so the sum is defined and is a $3 \times 2$ matrix whose entries are $a_{ij} + b_{ij}$.
**Step:** Row by row: $[1 + 3,\ -4 + 4] = [4,\ 0]$, then $[6 + (-7),\ 0 + 1] = [-1,\ 1]$, then $[-2 + 2,\ 5 + (-9)] = [0,\ -4]$.

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-2b
? Which pair of matrices **can** be added?

1. a $2 \times 3$ matrix and a $3 \times 2$ matrix
2. a $3 \times 3$ matrix and a $3 \times 2$ matrix
3. a $2 \times 4$ matrix and another $2 \times 4$ matrix
4. a $1 \times 3$ matrix and a $3 \times 1$ matrix
5. a $4 \times 2$ matrix and a $2 \times 4$ matrix

**Correct:** 3

**Solution:**
**Step:** Two matrices can be added exactly when they have the same number of rows and the same number of columns. So we compare the two sizes in each pair, rows with rows and columns with columns.
**Step:** Pairs 1, 4 and 5 have the same numbers in swapped order ($2 \times 3$ against $3 \times 2$, and so on), which is a different size, since rows and columns have different roles. Pair 2 matches in rows but not in columns. Only pair 3, $2 \times 4$ and $2 \times 4$, has identical sizes.

---

## Subtracting matrices
:: role=tutorial kp=add-subtract-matrices

Subtraction is the same idea: **subtract the entries in matching positions.** If $A$ and $B$ are both $m \times n$, then

$$(A - B)_{ij} = a_{ij} - b_{ij},$$

and $A - B$ is again $m \times n$. The size condition is the same as for addition, and the order matters: $A - B$ and $B - A$ have opposite signs in every entry.

The common slip is a sign error when the entry being subtracted is negative: $3 - (-4) = 3 + 4 = 7$. Writing the bracket around the second number avoids it.

---

## Example: subtracting matrices
:: role=example kp=add-subtract-matrices id=add-subtract-matrices-sec3

Calculate $A - B$, where

$$A = \begin{bmatrix} 5 & -2 & 0 \\ 3 & 1 & -4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -6 & 2 \\ -3 & 4 & -5 \end{bmatrix}.$$

**Step 1: compare the sizes.** Both are $2 \times 3$, so the difference is defined and is $2 \times 3$.

**Step 2: subtract each entry of $B$ from the matching entry of $A$.** Keep $B$'s entries in brackets so the signs stay visible:

$$A - B = \begin{bmatrix} 5 - 1 & -2 - (-6) & 0 - 2 \\ 3 - (-3) & 1 - 4 & -4 - (-5) \end{bmatrix}.$$

**Step 3: simplify.** Subtracting a negative adds: $-2 - (-6) = 4$, $3 - (-3) = 6$ and $-4 - (-5) = 1$.

$$A - B = \begin{bmatrix} 4 & 4 & -2 \\ 6 & -3 & 1 \end{bmatrix}$$

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-3a
? Calculate $A - B$, where

$$A = \begin{bmatrix} 7 & 2 \\ -1 & 0 \\ 4 & -3 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & -5 \\ 3 & 0 \\ -6 & 1 \end{bmatrix}.$$

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 5 & 7 \\ -4 & 0 \\ 10 & -4 \end{pmatrix}

**Solution:**
**Step:** Both matrices are $3 \times 2$, so $A - B$ exists, and its entries are $a_{ij} - b_{ij}$.
**Step:** Row by row: $[7 - 2,\ 2 - (-5)] = [5,\ 7]$, then $[-1 - 3,\ 0 - 0] = [-4,\ 0]$, then $[4 - (-6),\ -3 - 1] = [10,\ -4]$.

---

:: role=check kp=add-subtract-matrices id=add-subtract-matrices-lesson-check-3b
? Calculate $A - B$, where

$$A = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 4 & -5 \\ -2 & 1 \end{bmatrix}.$$

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -3 & 4 \\ 4 & 2 \end{pmatrix}

**Solution:**
**Step:** Both are $2 \times 2$, so we subtract matching entries, always $A$'s entry minus $B$'s: $(A-B)_{ij} = a_{ij} - b_{ij}$.
**Step:** $1 - 4 = -3$, $-1 - (-5) = 4$, $2 - (-2) = 4$ and $3 - 1 = 2$. The two negative entries of $B$ turn into additions.

---

# Lesson: recap
:: id=matrix-addition-recap minutes=3 title="Recap: adding and subtracting matrices"

## Adding and subtracting in one minute
:: role=tutorial kp=add-subtract-matrices

Two matrices can be added or subtracted only when they have the same size ($m \times n$ and $m \times n$). The result has that size, and its entry in row $i$, column $j$ is $a_{ij} \pm b_{ij}$. Different sizes mean the sum is not defined.

**Fresh example.** $\begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix} - \begin{bmatrix} 1 & 4 \\ -2 & 2 \end{bmatrix} = \begin{bmatrix} 2 & -5 \\ 2 & 0 \end{bmatrix}$.
