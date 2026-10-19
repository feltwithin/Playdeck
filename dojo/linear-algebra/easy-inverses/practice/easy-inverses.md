:: id=easy-inverses-01 kp=easy-inverses d=1 section=easy-inverses-sec1
? Find the inverse of the matrix
$$A = \begin{bmatrix} -3 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{1}{3} & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \frac{1}{4} \end{pmatrix}

**Solution:**
**Step:** Every entry off the main diagonal is $0$, so $A$ is diagonal. A diagonal matrix is invertible when no diagonal entry is $0$, and here the entries are $-3$, $1$ and $4$.
**Step:** The inverse of a diagonal matrix is the diagonal matrix of reciprocals, so the diagonal entries become $-\tfrac13$, $1$ and $\tfrac14$. The sign of $-3$ is kept.
**Step:** $A^{-1} = \begin{bmatrix} -\tfrac13 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & \tfrac14 \end{bmatrix}$. Check: the $(1,1)$ entry of $AA^{-1}$ is $(-3)\left(-\tfrac13\right) = 1$.

---

:: id=easy-inverses-02 kp=easy-inverses d=1 section=easy-inverses-sec1
? Find the inverse of the matrix
$$A = \begin{bmatrix} \tfrac12 & 0 & 0 & 0 \\ 0 & -\tfrac13 & 0 & 0 \\ 0 & 0 & -\tfrac14 & 0 \\ 0 & 0 & 0 & \tfrac16 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 2 & 0 & 0 & 0 \\ 0 & -3 & 0 & 0 \\ 0 & 0 & -4 & 0 \\ 0 & 0 & 0 & 6 \end{pmatrix}

**Solution:**
**Step:** $A$ is diagonal, and its diagonal entries $\tfrac12$, $-\tfrac13$, $-\tfrac14$ and $\tfrac16$ are all nonzero, so $A$ is invertible.
**Step:** The inverse has the reciprocals on the diagonal. The reciprocal of a fraction $\tfrac1n$ is $n$, and the sign is kept, so we get $2$, $-3$, $-4$ and $6$.
**Step:** $A^{-1} = \operatorname{diag}(2,\ -3,\ -4,\ 6)$, with zeros everywhere else.

---

:: id=easy-inverses-03 kp=easy-inverses d=1 section=easy-inverses-sec2
? Find the inverse of the matrix
$$P = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** Each row and each column of $P$ has exactly one $1$ and the rest zeros, so $P$ is a permutation matrix. For a permutation matrix the inverse is the transpose: $P^{-1} = P^T$.
**Step:** The ones of $P$ are at positions $(1,3)$, $(2,1)$ and $(3,2)$. Transposing moves each position $(i, j)$ to $(j, i)$, so the ones are at $(3,1)$, $(1,2)$ and $(2,3)$.
**Step:** $P^{-1} = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 1 & 0 & 0 \end{bmatrix}$. Check: row 1 of $P$ is $(0, 0, 1)$ and column 1 of $P^{-1}$ is $(0, 0, 1)^T$, with dot product $1$.

---

:: id=easy-inverses-04 kp=easy-inverses d=1 section=easy-inverses-sec2
? Find the inverse of the matrix
$$P = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** $P$ has exactly one $1$ in each row and column, so it is a permutation matrix and $P^{-1} = P^T$. We transpose by moving each $1$ from $(i, j)$ to $(j, i)$.
**Step:** The ones are at $(1,3)$, $(2,2)$, $(3,4)$ and $(4,1)$. After transposing they are at $(3,1)$, $(2,2)$, $(4,3)$ and $(1,4)$.
**Step:** That gives the matrix shown. The $1$ at $(2,2)$ is on the diagonal, so it does not move.

---

:: id=easy-inverses-05 kp=easy-inverses d=2 section=easy-inverses-sec3
? Find the inverse of the matrix
$$F = \begin{bmatrix} 1 & 0 & 0 \\ -3 & 1 & 0 \\ 5 & 0 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 3 & 1 & 0 \\ -5 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The diagonal is all ones, and the only other nonzero entries, $-3$ and $5$, are in column 1 below the diagonal. So $F$ is a Frobenius matrix.
**Step:** The inverse of a Frobenius matrix has the same shape, with the sign of each entry below the diagonal changed: $-3 \to 3$ and $5 \to -5$.
**Step:** $F^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 3 & 1 & 0 \\ -5 & 0 & 1 \end{bmatrix}$. Check: row 2 of $F$ is $(-3, 1, 0)$ and column 1 of $F^{-1}$ is $(1, 3, -5)^T$, with dot product $-3 + 3 = 0$.

---

:: id=easy-inverses-06 kp=easy-inverses d=2 section=easy-inverses-sec3
? Find the inverse of the matrix
$$F = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & -4 & 1 & 0 \\ 0 & 6 & 0 & 1 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 4 & 1 & 0 \\ 0 & -6 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The diagonal is all ones, and the nonzero entries off the diagonal, $-4$ and $6$, are both in column 2, below the diagonal. So $F$ is a Frobenius matrix whose special column is column 2.
**Step:** To invert it, keep the entries where they are and change their signs: $-4 \to 4$ and $6 \to -6$.
**Step:** The inverse is the matrix shown. Check: row 3 of $F$ is $(0, -4, 1, 0)$ and column 2 of $F^{-1}$ is $(0, 1, 4, -6)^T$, with dot product $-4 + 4 = 0$.

---

:: id=easy-inverses-07 kp=easy-inverses d=2 section=easy-inverses-sec1
? **From Algebra Exercise Sheet "Matrices" #27(b).** Find the inverse of the diagonal matrix
$$A = \operatorname{diag}(2,\ 4,\ 8,\ 16,\ 32).$$

Enter a $5 \times 5$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & 0 & 0 & 0 & 0 \\ 0 & \frac{1}{4} & 0 & 0 & 0 \\ 0 & 0 & \frac{1}{8} & 0 & 0 \\ 0 & 0 & 0 & \frac{1}{16} & 0 \\ 0 & 0 & 0 & 0 & \frac{1}{32} \end{pmatrix}

**Solution:**
**Step:** $A$ is the $5\times 5$ matrix with $2, 4, 8, 16, 32$ on the main diagonal and zeros elsewhere. All five diagonal entries are nonzero, so $A$ is invertible.
**Step:** The inverse of a diagonal matrix is the diagonal matrix of reciprocals, so $A^{-1} = \operatorname{diag}\left(\tfrac12,\ \tfrac14,\ \tfrac18,\ \tfrac1{16},\ \tfrac1{32}\right)$.
**Step:** Check one entry of the product: $32\cdot\tfrac1{32} = 1$ in position $(5,5)$, and every off-diagonal entry of $AA^{-1}$ is $0$.

---

:: id=easy-inverses-08 kp=easy-inverses d=3 section=easy-inverses-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #22(a).** Find the inverse of
$$A = \begin{bmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 2 & 0 \\ 0 & 3 & 0 & 0 \\ 4 & 0 & 0 & 0 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 0 & \frac{1}{4} \\ 0 & 0 & \frac{1}{3} & 0 \\ 0 & \frac{1}{2} & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** $A$ has exactly one nonzero entry in each row and column, but they are not all $1$, so it is a scaled permutation. Its nonzero entries are $1$ at $(1,4)$, $2$ at $(2,3)$, $3$ at $(3,2)$ and $4$ at $(4,1)$.
**Step:** For a scaled permutation, transpose the positions and replace each entry by its reciprocal. The positions become $(4,1)$, $(3,2)$, $(2,3)$ and $(1,4)$, and the values become $1$, $\tfrac12$, $\tfrac13$ and $\tfrac14$.
**Step:** The entry $1$ goes to $(4,1)$, $\tfrac12$ to $(3,2)$, $\tfrac13$ to $(2,3)$ and $\tfrac14$ to $(1,4)$, which gives the matrix shown. Notice that the entry $4$ of $A$ gave the entry $\tfrac14$ of $A^{-1}$ in the mirrored position.
**Step:** Check: row 1 of $A$ is $(0, 0, 0, 1)$ and column 1 of $A^{-1}$ is $(0, 0, 0, 1)^T$, with dot product $1$. Row 4 of $A$ is $(4, 0, 0, 0)$ and column 4 of $A^{-1}$ is $\left(\tfrac14, 0, 0, 0\right)^T$, with dot product $1$.

---

:: id=easy-inverses-09 kp=easy-inverses d=4 section=easy-inverses-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #22(b) (with $a = 2$, $b = 1$, $c = 5$, $d = 3$).** Find the inverse of
$$A = \begin{bmatrix} 2 & 1 & 0 & 0 \\ 5 & 3 & 0 & 0 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 5 & 3 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 3 & -1 & 0 & 0 \\ -5 & 2 & 0 & 0 \\ 0 & 0 & 3 & -1 \\ 0 & 0 & -5 & 2 \end{pmatrix}

**Solution:**
**Step:** $A$ is block diagonal with two copies of the same $2\times 2$ block, $M = \begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}$, and zeros elsewhere. The inverse of a block diagonal matrix has the inverse of each block in the same positions.
**Step:** For $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the inverse is $\dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. Here $\det(M) = 2\cdot 3 - 1\cdot 5 = 1$, which is not $0$, so $M$ is invertible.
**Step:** $M^{-1} = \dfrac11\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix} = \begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix}$. The same block appears twice on the diagonal.
**Step:** Placing $M^{-1}$ in both diagonal positions gives the matrix shown. Check: row 1 of $A$ is $(2, 1, 0, 0)$ and column 1 of $A^{-1}$ is $(3, -5, 0, 0)^T$, with dot product $6 - 5 = 1$.

---

:: id=easy-inverses-10 kp=easy-inverses d=4 section=easy-inverses-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #22(b).** Let $a, b, c, d$ be numbers with $ad - bc \neq 0$, and let
$$A = \begin{bmatrix} a & b & 0 & 0 \\ c & d & 0 & 0 \\ 0 & 0 & a & b \\ 0 & 0 & c & d \end{bmatrix}.$$
Which statement about $A^{-1}$ is correct?

1. $A^{-1}$ is block diagonal, and each block is $\dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$
2. $A^{-1}$ is block diagonal, and each block is $\begin{bmatrix} \tfrac1a & \tfrac1b \\ \tfrac1c & \tfrac1d \end{bmatrix}$
3. $A^{-1}$ is block diagonal, and each block is $\dfrac{1}{ad - bc}\begin{bmatrix} a & -b \\ -c & d \end{bmatrix}$
4. $A^{-1}$ is not block diagonal, because the two blocks interact
5. $A^{-1}$ is block diagonal, and each block is $(ad - bc)\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$

**Correct:** 1

**Solution:**
**Step:** A block diagonal matrix is inverted block by block, and the inverse is block diagonal with the inverse of each block. Here both blocks equal $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, which has $\det(M) = ad - bc \neq 0$.
**Step:** The $2\times 2$ inverse formula swaps the diagonal entries, changes the signs of the off-diagonal entries and divides by the determinant: $M^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. This is option 1.
**Step:** Option 2 takes the reciprocal of each entry, which works only for diagonal matrices. Option 3 forgets to swap the diagonal entries, so it fails to give $I$ when multiplied by $M$. Option 5 multiplies by the determinant instead of dividing.
**Step:** Option 4 is false: the zero blocks stay zero, because multiplying a matrix with zero blocks off the diagonal by another such matrix keeps those blocks zero. Check option 1 on the $(1,1)$ entry of $MM^{-1}$: $\dfrac{ad - bc}{ad - bc} = 1$ ✓.
