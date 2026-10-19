:: id=classify-matrices-01 kp=classify-matrices d=3 section=classify-matrices-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #8(c).** Let

$$D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}, \qquad E = \begin{bmatrix} 6 & 1 & 3 \\ -1 & 1 & 2 \\ 4 & 1 & 3 \end{bmatrix}.$$

Find $\operatorname{tr}(3D - 2E^T)$.

**Answer:** -5

**Solution:**
**Step:** The trace of a square matrix is the sum of its diagonal entries, $\operatorname{tr}(A) = a_{11} + \cdots + a_{nn}$. It satisfies $\operatorname{tr}(cA \pm c'B) = c\operatorname{tr}(A) \pm c'\operatorname{tr}(B)$, and $\operatorname{tr}(A^T) = \operatorname{tr}(A)$ because transposing does not move the diagonal.
**Step:** Use the rules to split the problem: $\operatorname{tr}(3D - 2E^T) = 3\operatorname{tr}(D) - 2\operatorname{tr}(E^T) = 3\operatorname{tr}(D) - 2\operatorname{tr}(E)$. This avoids building the whole $3 \times 3$ matrix.
**Step:** The diagonal of $D$ is $1, 0, 4$, so $\operatorname{tr}(D) = 5$. The diagonal of $E$ is $6, 1, 3$, so $\operatorname{tr}(E) = 10$.
**Step:** Combine: $3 \cdot 5 - 2 \cdot 10 = 15 - 20 = -5$.
**Step:** Check by the long route. The diagonal of $3D - 2E^T$ has entries $3 \cdot 1 - 2 \cdot 6 = -9$, $3 \cdot 0 - 2 \cdot 1 = -2$ and $3 \cdot 4 - 2 \cdot 3 = 6$, and $-9 - 2 + 6 = -5$. Both routes agree.

---

:: id=classify-matrices-02 kp=classify-matrices d=1 section=classify-matrices-sec1
? Which of the following are zero matrices?

$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$$

$$C = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

1. $A$ only
2. $A$ and $B$ only
3. $B$ only
4. $A$, $B$ and $C$
5. $C$ only

**Correct:** 2

**Solution:**
**Step:** A zero matrix has every entry equal to $0$, whatever its size. One non-zero entry anywhere disqualifies a matrix. So we scan each matrix for an entry that is not $0$.
**Step:** $A$ is $4 \times 3$ and all twelve entries are $0$, so $A = O_{4 \times 3}$ is a zero matrix. It does not need to be square.
**Step:** $B$ is $2 \times 2$ with four zero entries, so it is a zero matrix.
**Step:** $C$ has a $1$ in row 2, column 2, so it is not a zero matrix.
**Step:** Combining the verdicts, $A$ and $B$ are zero matrices and $C$ is not.

---

:: id=classify-matrices-03 kp=classify-matrices d=1 section=classify-matrices-sec1
? Which of the following are zero matrices?

$$H = \begin{bmatrix} 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

$$K = \begin{bmatrix} 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$$

$$L = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 2 \end{bmatrix}$$

1. $H$, $K$ and $L$
2. $K$ only
3. $H$ and $K$ only
4. $L$ only
5. $H$ only

**Correct:** 3

**Solution:**
**Step:** The definition: an $m \times n$ matrix is a zero matrix, written $O_{m \times n}$, when all $mn$ of its entries are $0$. We check each matrix entry by entry.
**Step:** $H$ is a single row of five zeros, so it is $O_{1 \times 5}$: a zero matrix, even though it is not square.
**Step:** $K$ is $3 \times 2$ and all six entries are $0$, so it is a zero matrix.
**Step:** $L$ is almost all zeros, but its bottom-right entry is $2$. That single entry means $L$ is not a zero matrix.
**Step:** So the zero matrices are $H$ and $K$.

---

:: id=classify-matrices-04 kp=classify-matrices d=1 section=classify-matrices-sec2
? Which of the following are square matrices?

$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 3 & 1 & 4 \\ 1 & 5 & 9 \\ 2 & 6 & 5 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 2 \\ 3 & 4 \\ 5 & 6 \\ 7 & 8 \end{bmatrix}$$

1. $A$ and $C$ only
2. $B$ only
3. $A$ only
4. $B$ and $C$ only
5. None of them

**Correct:** 2

**Solution:**
**Step:** A matrix is square when its number of rows equals its number of columns. The values of the entries do not matter, so we only count rows and columns.
**Step:** $A$ has 2 rows and 3 columns, so it is $2 \times 3$: not square.
**Step:** $B$ has 3 rows and 3 columns, so it is $3 \times 3$: square.
**Step:** $C$ has 4 rows and 2 columns, so it is $4 \times 2$: not square.
**Step:** Only $B$ has equal row and column counts, so only $B$ is square.

---

:: id=classify-matrices-05 kp=classify-matrices d=1 section=classify-matrices-sec2
? Which of the following are square matrices?

$$H = \begin{bmatrix} 2 & -1 \\ 7 & 0 \end{bmatrix}$$

$$J = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$$

$$K = \begin{bmatrix} 4 & 4 & 4 \\ 4 & 4 & 4 \\ 4 & 4 & 4 \\ 4 & 4 & 4 \end{bmatrix}$$

1. $H$ and $J$ only
2. $H$ only
3. $J$ and $K$ only
4. $H$, $J$ and $K$
5. $K$ only

**Correct:** 1

**Solution:**
**Step:** A square matrix has equally many rows and columns. For each matrix we count both and compare.
**Step:** $H$ has 2 rows and 2 columns, so it is square.
**Step:** $J$ has 4 rows and 4 columns, so it is square.
**Step:** $K$ has 4 rows but only 3 columns, so it is $4 \times 3$ and not square. Its neat, repeating look does not change that.
**Step:** So $H$ and $J$ are the square matrices; $K$ fails the count.

---

:: id=classify-matrices-06 kp=classify-matrices d=1 section=classify-matrices-sec3
? Which of the following are identity matrices?

$$A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$$

1. $A$ and $B$ only
2. $B$ only
3. $C$ only
4. $B$ and $C$ only
5. $A$, $B$ and $C$

**Correct:** 2

**Solution:**
**Step:** An identity matrix $I_n$ is a square matrix with $1$s on the main diagonal and $0$s everywhere else. So there are two things to test: the matrix must be square, and its entries must be exactly that pattern.
**Step:** $A$ is $3 \times 2$, which is not square, so it is not an identity matrix, even though its first two rows look like $I_2$.
**Step:** $B$ is $3 \times 3$ with diagonal $1, 1, 1$ and zeros elsewhere, so $B = I_3$.
**Step:** $C$ is square and diagonal, but its second diagonal entry is $2$, not $1$. It is a diagonal matrix, not an identity matrix.
**Step:** Only $B$ is an identity matrix.

---

:: id=classify-matrices-07 kp=classify-matrices d=1 section=classify-matrices-sec3
? Which of the following are diagonal matrices?

$$P = \begin{bmatrix} 0 & 3 \\ 0 & 0 \end{bmatrix}$$

$$Q = \begin{bmatrix} 7 & 0 & 0 \\ 0 & 7 & 0 \\ 0 & 0 & 7 \end{bmatrix}$$

$$R = \begin{bmatrix} 2 & 0 & 0 & 5 \\ 0 & 2 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{bmatrix}$$

1. $P$ only
2. $P$ and $R$ only
3. $Q$ only
4. $Q$ and $R$ only
5. $P$ and $Q$ only

**Correct:** 3

**Solution:**
**Step:** A diagonal matrix is square and has $0$ in every position off the main diagonal. The diagonal entries themselves can be anything. For each matrix we confirm it is square and then look at the off-diagonal entries.
**Step:** $P$ is square, but its entry in row 1, column 2 is $3$, which is off the diagonal. So $P$ is not diagonal.
**Step:** $Q$ is $3 \times 3$, all off-diagonal entries are $0$, and the diagonal is $7, 7, 7$. So $Q$ is diagonal (but not an identity matrix, as the diagonal is not made of $1$s).
**Step:** $R$ is square, but the entry in row 1, column 4 is $5$, off the diagonal. So $R$ is not diagonal.
**Step:** Only $Q$ passes both tests, so only $Q$ is diagonal.

---

:: id=classify-matrices-08 kp=classify-matrices d=1 section=classify-matrices-sec4
? Which of the following are row vectors?

$$E = \begin{bmatrix} 3 \\ -1 \\ 0 \end{bmatrix}$$

$$F = \begin{bmatrix} 3 & -1 & 0 & 8 \end{bmatrix}$$

$$G = \begin{bmatrix} 3 & -1 \\ 0 & 8 \end{bmatrix}$$

1. $E$ only
2. $E$ and $G$ only
3. $G$ only
4. $E$ and $F$ only
5. $F$ only

**Correct:** 5

**Solution:**
**Step:** A row vector is a matrix with exactly one row. The number of columns is free. We count the rows of each matrix.
**Step:** $E$ has three rows and one column. That makes it a column vector, not a row vector.
**Step:** $F$ has one row of four entries, so it is a row vector.
**Step:** $G$ has two rows and two columns. It is a square matrix, not a vector.
**Step:** Only $F$ has a single row, so only $F$ is a row vector.

---

:: id=classify-matrices-09 kp=classify-matrices d=1 section=classify-matrices-sec4
? Which of the following best describes the matrix $N$?

$$N = \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \\ 0 \end{bmatrix}$$

1. a row vector
2. an identity matrix
3. a column vector
4. a zero matrix
5. a diagonal matrix

**Correct:** 3

**Solution:**
**Step:** To describe a matrix we read its shape first and its entries second. A matrix with one column is a column vector, and one with one row is a row vector.
**Step:** $N$ has five rows and a single column, so it is a column vector.
**Step:** The other labels do not fit. It has a non-zero entry, so it is not a zero matrix. Identity and diagonal matrices must be square, and $5 \times 1$ is not square. It is not a row vector because it has five rows, not one.

---

:: id=classify-matrices-10 kp=classify-matrices d=2 section=classify-matrices-sec2
? Which of the following are square matrices?

$$S = \begin{bmatrix} -6 \end{bmatrix}$$

$$T = \begin{bmatrix} 2 \\ 5 \\ 9 \end{bmatrix}$$

$$U = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

1. $S$ and $U$ only
2. $T$ only
3. $S$, $T$ and $U$
4. $U$ only
5. $S$ and $T$ only

**Correct:** 1

**Solution:**
**Step:** A matrix is square when its number of rows equals its number of columns, including the smallest case of one row and one column. We count rows and columns for each matrix.
**Step:** $S$ has 1 row and 1 column, so it is $1 \times 1$ and therefore square.
**Step:** $T$ has 3 rows and 1 column, so it is not square.
**Step:** $U$ has 3 rows and 3 columns, so it is square. (It is not an identity matrix, but that is a different question.)
**Step:** So $S$ and $U$ are the square matrices.

---

:: id=classify-matrices-11 kp=classify-matrices d=2 section=classify-matrices-sec3
? Which of the following are diagonal matrices?

$$A = \begin{bmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 5 & 0 \\ 0 & 0 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$$

1. $A$ only
2. $A$ and $B$ only
3. $B$ only
4. $A$, $B$ and $C$
5. $B$ and $C$ only

**Correct:** 2

**Solution:**
**Step:** A diagonal matrix is a square matrix with $0$ in every off-diagonal position. Nothing is required of the diagonal entries, so they may be $0$ too.
**Step:** $A$ is $3 \times 3$ and every entry is $0$, so all off-diagonal entries are $0$. The zero matrix $O_{3 \times 3}$ is therefore diagonal.
**Step:** $B$ is $2 \times 2$ with off-diagonal entries $0$ and $0$. A $0$ on the diagonal is allowed, so $B$ is diagonal.
**Step:** $C$ is $2 \times 3$. It is not square, so it is not diagonal.
**Step:** $A$ and $B$ are the diagonal matrices.

---

:: id=classify-matrices-12 kp=classify-matrices d=2 section=classify-matrices-sec5
? Find $\operatorname{tr}(M)$, where

$$M = \begin{bmatrix} 8 & 1 & 0 & 3 \\ 2 & -5 & 6 & 1 \\ 0 & 4 & 2 & 7 \\ 9 & 3 & 1 & -4 \end{bmatrix}.$$

**Answer:** 1

**Solution:**
**Step:** The trace of a square matrix is the sum of its diagonal entries, $\operatorname{tr}(M) = m_{11} + m_{22} + \cdots + m_{nn}$. It only uses the entries on the line from top-left to bottom-right.
**Step:** The diagonal of $M$ is $8, -5, 2, -4$. Nothing else in the matrix enters the sum.
**Step:** Adding: $8 + (-5) + 2 + (-4) = 1$.

---

:: id=classify-matrices-13 kp=classify-matrices d=4 section=classify-matrices-sec3
? Let $Z$ be the $3 \times 3$ zero matrix $O_{3 \times 3}$. Which of the following statements are true?

I. $Z$ is a square matrix.

II. $Z$ is a diagonal matrix.

III. $Z$ is an identity matrix.

1. I only
2. I and II only
3. II only
4. I, II and III
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Recall the definitions. Square: rows equal columns. Diagonal: square with $0$ in every off-diagonal position (diagonal entries are unrestricted). Identity: diagonal with $1$ in every diagonal position.
**Step:** Statement I: $O_{3 \times 3}$ has 3 rows and 3 columns, so it is square. True.
**Step:** Statement II: it is square and every off-diagonal entry is $0$. The diagonal entries are also $0$, but the definition allows that. So $Z$ is diagonal. True.
**Step:** Statement III: the diagonal entries of $Z$ are $0$, but an identity matrix needs them to be $1$. False.
**Step:** The true statements are I and II, so the answer is "I and II only". The trap is to think a diagonal matrix needs non-zero diagonal entries.

---

:: id=classify-matrices-14 kp=classify-matrices d=4 section=classify-matrices-sec5
? The matrix

$$A = \begin{bmatrix} x & 3 & 0 \\ 1 & 2x - 1 & 4 \\ 5 & 2 & 5 \end{bmatrix}$$

has trace $13$. Find $x$.

**Answer:** 3

**Solution:**
**Step:** The trace is the sum of the diagonal entries, $\operatorname{tr}(A) = a_{11} + a_{22} + a_{33}$, so only the entries in positions $(1,1)$, $(2,2)$ and $(3,3)$ matter. The entries $3, 0, 1, 4, 5, 2$ off the diagonal are not used.
**Step:** The diagonal entries are $x$, $2x - 1$ and $5$. Setting their sum equal to the given trace gives
$$x + (2x - 1) + 5 = 13.$$
**Step:** Combine like terms: $3x + 4 = 13$, so $3x = 9$ and $x = 3$.
**Step:** Check: with $x = 3$ the diagonal is $3, 5, 5$, which sums to $13$.
