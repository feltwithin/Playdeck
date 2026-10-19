---
topic: easy-inverses
title: Matrices with easy-to-find inverses
order: 470
kps:
  - key: easy-inverses
    title: "Writing down the inverse of a diagonal, permutation, Frobenius, scaled permutation or block diagonal matrix without row reduction"
    prerequisites: [inverse-intro/inverse-by-verification, matrix-transpose/transpose-matrix, special-matrices/classify-matrices]
---

# Lesson: full
:: id=easy-inverses-lesson minutes=22 title="Matrices with easy-to-find inverses"

## Diagonal matrices
:: role=tutorial kp=easy-inverses

Row reduction always works, but some matrices have so much structure that the inverse can be written down by sight. The simplest are **diagonal matrices**, whose only nonzero entries lie on the main diagonal.

A diagonal matrix is invertible exactly when **no diagonal entry is $0$**. Its inverse is again diagonal, and each diagonal entry is replaced by its reciprocal:
$$\begin{bmatrix} d_1 & & \\ & d_2 & \\ & & d_3 \end{bmatrix}^{-1} = \begin{bmatrix} 1/d_1 & & \\ & 1/d_2 & \\ & & 1/d_3 \end{bmatrix}.$$
Why: when you multiply two diagonal matrices, you multiply the entries in matching diagonal positions, so the product has $d_i \cdot \frac{1}{d_i} = 1$ in every diagonal position. That is the identity. If some $d_i = 0$, the product could never have a $1$ in that position, so there is no inverse.

---

## Example: inverting a diagonal matrix
:: role=example kp=easy-inverses id=easy-inverses-sec1

Find the inverse of $A = \begin{bmatrix} 6 & 0 & 0 \\ 0 & -\tfrac12 & 0 \\ 0 & 0 & 3 \end{bmatrix}$.

**Step 1: recognise the type.** Every entry off the main diagonal is $0$, so $A$ is diagonal. The diagonal entries are $6$, $-\tfrac12$ and $3$, none of them $0$, so $A$ is invertible.

**Step 2: take reciprocals.** $\tfrac16$ for the first, $1 \div \left(-\tfrac12\right) = -2$ for the second, and $\tfrac13$ for the third.

**Step 3: write the matrix.**
$$A^{-1} = \begin{bmatrix} \tfrac16 & 0 & 0 \\ 0 & -2 & 0 \\ 0 & 0 & \tfrac13 \end{bmatrix}.$$
The signs stay as they were, and the zeros stay in place.

---

:: role=check kp=easy-inverses id=easy-inverses-check-1a
? Find the inverse of $A = \begin{bmatrix} 4 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{4} & 0 & 0 \\ 0 & -\frac{1}{3} & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $A$ is diagonal with nonzero diagonal entries $4$, $-3$ and $1$, so it is invertible, and its inverse is the diagonal matrix of reciprocals.
**Step:** The reciprocals are $\tfrac14$, $-\tfrac13$ and $1$, so $A^{-1} = \begin{bmatrix} \tfrac14 & 0 & 0 \\ 0 & -\tfrac13 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. The entry $1$ is its own reciprocal.

---

:: role=check kp=easy-inverses id=easy-inverses-check-1b
? Find the inverse of $A = \begin{bmatrix} \tfrac12 & 0 & 0 & 0 \\ 0 & -\tfrac13 & 0 & 0 \\ 0 & 0 & 5 & 0 \\ 0 & 0 & 0 & -7 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 2 & 0 & 0 & 0 \\ 0 & -3 & 0 & 0 \\ 0 & 0 & \frac{1}{5} & 0 \\ 0 & 0 & 0 & -\frac{1}{7} \end{pmatrix}

**Solution:**
**Step:** $A$ is diagonal with entries $\tfrac12$, $-\tfrac13$, $5$ and $-7$, all nonzero. So the inverse is diagonal with the reciprocals of these entries.
**Step:** The reciprocal of $\tfrac12$ is $2$, of $-\tfrac13$ is $-3$, of $5$ is $\tfrac15$, and of $-7$ is $-\tfrac17$. These go on the diagonal in the same order.

---

## Permutation matrices
:: role=tutorial kp=easy-inverses

A **permutation matrix** is a matrix obtained by reordering the columns of the identity matrix. Each row and each column then contains exactly one $1$ and zeros everywhere else.

Its inverse is its **transpose**:
$$P^{-1} = P^{T}.$$
Why: the columns of $P$ are unit vectors, each one in a different position. The entry in row $i$, column $j$ of $P^TP$ is the dot product of column $i$ with column $j$. That is $1$ when $i = j$ and $0$ otherwise, because two different unit vectors have no position in common. So $P^TP = I$, and $P^T$ is the inverse.

To transpose, the entry in row $i$, column $j$ moves to row $j$, column $i$. So each $1$ at position $(i, j)$ goes to $(j, i)$.

---

## Example: inverting a permutation matrix
:: role=example kp=easy-inverses id=easy-inverses-sec2

Find the inverse of $P = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \end{bmatrix}$.

**Step 1: recognise the type.** Each row and each column has exactly one $1$, so $P$ is a permutation matrix and $P^{-1} = P^T$.

**Step 2: locate the ones.** They are at positions $(1,3)$, $(2,1)$, $(3,4)$ and $(4,2)$.

**Step 3: transpose.** Each position $(i, j)$ becomes $(j, i)$. So the ones move to $(3,1)$, $(1,2)$, $(4,3)$ and $(2,4)$:
$$P^{-1} = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{bmatrix}.$$

**Step 4: check one product.** Row 1 of $P$ is $(0, 0, 1, 0)$, and column 1 of $P^{-1}$ is $(0, 0, 1, 0)^T$. Their dot product is $1$, as the $(1,1)$ entry of $I$ should be.

---

:: role=check kp=easy-inverses id=easy-inverses-check-2a
? Find the inverse of $P = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Each row and column has exactly one $1$, so $P$ is a permutation matrix and $P^{-1} = P^T$. The ones are at $(1,3)$, $(2,2)$, $(3,4)$ and $(4,1)$.
**Step:** Transposing moves them to $(3,1)$, $(2,2)$, $(4,3)$ and $(1,4)$, which gives the matrix shown.

---

:: role=check kp=easy-inverses id=easy-inverses-check-2b
? Find the inverse of $P = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 0 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** $P$ is a permutation matrix, so $P^{-1} = P^T$. Its ones are at $(1,2)$, $(2,4)$, $(3,3)$ and $(4,1)$.
**Step:** Transposing swaps each position: $(2,1)$, $(4,2)$, $(3,3)$ and $(1,4)$. Placing the ones there gives the matrix shown. The $1$ at $(3,3)$ stays where it is, because a diagonal position is its own transpose.

---

## Frobenius matrices
:: role=tutorial kp=easy-inverses

A **Frobenius matrix** (or atomic triangular matrix) is a square matrix that equals the identity except for **one column below the diagonal**. All diagonal entries are $1$, and the only other nonzero entries lie in a single column, under its diagonal $1$.

Its inverse is another Frobenius matrix: **keep the same positions and change the sign of each entry below the diagonal.**

Why: row reduction of such a matrix needs only one operation per nonzero entry, namely subtracting that entry times the pivot row. The pivot row is a unit row, so each operation only cancels one entry, and nothing is passed on to other rows. The same operations written on the identity give the entries with the opposite signs.

---

## Example: inverting a Frobenius matrix
:: role=example kp=easy-inverses id=easy-inverses-sec3

Find the inverse of $F = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 3 & 1 & 0 & 0 \\ -5 & 0 & 1 & 0 \\ \tfrac12 & 0 & 0 & 1 \end{bmatrix}$.

**Step 1: recognise the type.** The diagonal is all ones, and the only other nonzero entries, $3$, $-5$ and $\tfrac12$, are all in column 1, below the diagonal. So $F$ is a Frobenius matrix.

**Step 2: change the signs.** Keep every entry where it is, and change the sign of each of the three entries below the diagonal: $3 \to -3$, $-5 \to 5$, $\tfrac12 \to -\tfrac12$.

**Step 3: write the matrix.**
$$F^{-1} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ -3 & 1 & 0 & 0 \\ 5 & 0 & 1 & 0 \\ -\tfrac12 & 0 & 0 & 1 \end{bmatrix}.$$

**Step 4: check one entry.** Row 2 of $F$ is $(3, 1, 0, 0)$ and column 1 of $F^{-1}$ is $(1, -3, 5, -\tfrac12)^T$. Their dot product is $3 - 3 = 0$, as the $(2,1)$ entry of $I$ should be.

---

:: role=check kp=easy-inverses id=easy-inverses-check-3a
? Find the inverse of $F = \begin{bmatrix} 1 & 0 & 0 \\ \tfrac13 & 1 & 0 \\ -2 & 0 & 1 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ -\frac{1}{3} & 1 & 0 \\ 2 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The diagonal is all ones and the other nonzero entries, $\tfrac13$ and $-2$, are in column 1 below the diagonal. So $F$ is a Frobenius matrix.
**Step:** Change the signs of those two entries and keep them in place: $F^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -\tfrac13 & 1 & 0 \\ 2 & 0 & 1 \end{bmatrix}$. The reciprocal is **not** taken: only the sign changes.

---

:: role=check kp=easy-inverses id=easy-inverses-check-3b
? Find the inverse of $F = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & -8 & 1 & 0 \\ 0 & 3 & 0 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 8 & 1 & 0 \\ 0 & -3 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The nonzero entries off the diagonal, $-8$ and $3$, are both in column 2, below its diagonal $1$. So $F$ is a Frobenius matrix, and the column does not have to be the first.
**Step:** Change the sign of each entry in that column: $-8 \to 8$ and $3 \to -3$. The inverse is the matrix shown.

---

## Scaled permutations and block matrices
:: role=tutorial kp=easy-inverses

Two more patterns follow from the ones above.

A **scaled permutation** matrix has exactly one nonzero entry in each row and each column, but the nonzero entries need not be $1$. Its inverse is found in two moves: **transpose it, then replace each nonzero entry by its reciprocal.** (It is a permutation matrix times a diagonal matrix, and we undo each part.)

A **block diagonal** matrix has square blocks along the diagonal and zeros elsewhere. Its inverse is block diagonal with the **inverse of each block**. Each block is smaller, so we can use the $2\times 2$ formula, or any of the methods above.

---

## Example: a scaled permutation and a block matrix
:: role=example kp=easy-inverses id=easy-inverses-sec4

Find the inverse of $A = \begin{bmatrix} 0 & 0 & 3 \\ 2 & 0 & 0 \\ 0 & -1 & 0 \end{bmatrix}$ and of $B = \begin{bmatrix} 3 & 1 & 0 \\ 5 & 2 & 0 \\ 0 & 0 & 4 \end{bmatrix}$.

**Step 1: $A$ is a scaled permutation.** The nonzero entries are $3$ at $(1,3)$, $2$ at $(2,1)$ and $-1$ at $(3,2)$, one per row and column.

**Step 2: transpose and invert the entries of $A$.** The positions become $(3,1)$, $(1,2)$ and $(2,3)$, and the values become $\tfrac13$, $\tfrac12$ and $-1$:
$$A^{-1} = \begin{bmatrix} 0 & \tfrac12 & 0 \\ 0 & 0 & -1 \\ \tfrac13 & 0 & 0 \end{bmatrix}.$$
Check: row 1 of $A$ is $(0, 0, 3)$ and column 1 of $A^{-1}$ is $(0, 0, \tfrac13)^T$, which gives $1$.

**Step 3: $B$ is block diagonal.** It has a $2\times 2$ block $\begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$ and a $1\times 1$ block $[4]$.

**Step 4: invert each block.** The $2\times 2$ block has determinant $3\cdot 2 - 1\cdot 5 = 1$, so its inverse is $\begin{bmatrix} 2 & -1 \\ -5 & 3 \end{bmatrix}$. The $1\times 1$ block has inverse $\left[\tfrac14\right]$. Therefore
$$B^{-1} = \begin{bmatrix} 2 & -1 & 0 \\ -5 & 3 & 0 \\ 0 & 0 & \tfrac14 \end{bmatrix}.$$

---

:: role=check kp=easy-inverses id=easy-inverses-check-4a
? Find the inverse of $A = \begin{bmatrix} 0 & 0 & 4 \\ 0 & 3 & 0 \\ -2 & 0 & 0 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & -\frac{1}{2} \\ 0 & \frac{1}{3} & 0 \\ \frac{1}{4} & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** $A$ has one nonzero entry in each row and column, so it is a scaled permutation. Its nonzero entries are $4$ at $(1,3)$, $3$ at $(2,2)$ and $-2$ at $(3,1)$.
**Step:** Transpose the positions to $(3,1)$, $(2,2)$ and $(1,3)$, and replace each value by its reciprocal: $\tfrac14$, $\tfrac13$ and $-\tfrac12$. This gives the matrix shown.

---

:: role=check kp=easy-inverses id=easy-inverses-check-4b
? Find the inverse of $B = \begin{bmatrix} 4 & 0 & 0 \\ 0 & 1 & 2 \\ 0 & 3 & 7 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{4} & 0 & 0 \\ 0 & 7 & -2 \\ 0 & -3 & 1 \end{pmatrix}

**Solution:**
**Step:** $B$ is block diagonal with a $1\times 1$ block $[4]$ and a $2\times 2$ block $\begin{bmatrix} 1 & 2 \\ 3 & 7 \end{bmatrix}$. We invert each block.
**Step:** The $2\times 2$ block has determinant $1\cdot 7 - 2\cdot 3 = 1$, so its inverse is $\begin{bmatrix} 7 & -2 \\ -3 & 1 \end{bmatrix}$. The $1\times 1$ block inverts to $\left[\tfrac14\right]$. Placing them on the diagonal gives the matrix shown.

---

# Lesson: recap
:: id=easy-inverses-recap minutes=4

## Method
:: role=tutorial kp=easy-inverses

Look at the shape before you reduce. A **diagonal** matrix with no zero on the diagonal has the diagonal of reciprocals as its inverse. A **permutation** matrix has $P^{-1} = P^T$. A **Frobenius** matrix (ones on the diagonal, one column of entries below it) has the same matrix with those entries' signs changed. A **scaled permutation** is transposed and each entry is replaced by its reciprocal. A **block diagonal** matrix is inverted block by block.

Example: $\begin{bmatrix} 0 & 5 \\ \tfrac12 & 0 \end{bmatrix}^{-1} = \begin{bmatrix} 0 & 2 \\ \tfrac15 & 0 \end{bmatrix}$, because it is a scaled permutation with entries $5$ at $(1,2)$ and $\tfrac12$ at $(2,1)$.
