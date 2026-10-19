:: id=determinant-row-operations-01 kp=determinant-row-operations d=1 section=determinant-row-operations-sec1
? Let $X$ be a $4\times 4$ matrix with $\det(X) = 84$. The matrix $Y$ is obtained from $X$ by the operation $R_2 \leftrightarrow R_4$. Find $\det(Y)$.

**Answer:** -84

**Solution:**
**Step:** The operation $R_2 \leftrightarrow R_4$ swaps two rows, and a swap changes the sign of the determinant: $\det(Y) = -\det(X)$.
**Step:** The result is $\det(Y) = -84$. The size of the matrix and the particular rows swapped do not matter.
**Step:** Check: swapping back $R_2 \leftrightarrow R_4$ flips the sign again and returns $\det(X) = 84$, as it should.

---

:: id=determinant-row-operations-02 kp=determinant-row-operations d=1 section=determinant-row-operations-sec1
? Let $A$ be a $5\times 5$ matrix with $\det(A) = -35$. The matrix $B$ is obtained from $A$ by the operation $R_5 \leftrightarrow R_2$. Find $\det(B)$.

**Answer:** 35

**Solution:**
**Step:** The operation swaps two rows, and a swap changes the sign of the determinant: $\det(B) = -\det(A)$.
**Step:** $\det(B) = -(-35) = 35$. Changing the sign of a negative number makes it positive.
**Step:** Check: swapping the same two rows again would return $-35$, so a single swap must give $35$.

---

:: id=determinant-row-operations-03 kp=determinant-row-operations d=3 section=determinant-row-operations-sec1
? **From Algebra Exercise Sheet "Matrices" #16(f).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find

$$\begin{vmatrix} a & g & d \\ b & h & e \\ c & i & f \end{vmatrix}.$$

**Answer:** -7

**Solution:**
**Step:** The transpose does not change a determinant, so we may work with the transpose of the given matrix. Its rows are $(a, b, c)$, $(g, h, i)$, $(d, e, f)$.
**Step:** Compare with $A$, whose rows are $(a, b, c)$, $(d, e, f)$, $(g, h, i)$. The transposed matrix is $A$ with rows $2$ and $3$ swapped.
**Step:** A swap changes the sign of the determinant, so the transposed matrix has determinant $-\det(A) = -7$.
**Step:** The given matrix has the same determinant as its transpose, so the answer is $-7$.

---

:: id=determinant-row-operations-04 kp=determinant-row-operations d=1 section=determinant-row-operations-sec2
? Let $C$ be a $6\times 6$ matrix with $\det(C) = -90$. The matrix $D$ is obtained from $C$ by $R_2 := \dfrac{7}{15}R_2$. Find $\det(D)$.

**Answer:** -42

**Solution:**
**Step:** The operation multiplies one row by $\frac{7}{15}$, so the determinant is multiplied by $\frac{7}{15}$.
**Step:** $\det(D) = \dfrac{7}{15}\cdot(-90)$. Divide first: $-90\div 15 = -6$.
**Step:** Then $-6\cdot 7 = -42$, so $\det(D) = -42$. The matrix size $6\times 6$ is not used.

---

:: id=determinant-row-operations-05 kp=determinant-row-operations d=1 section=determinant-row-operations-sec2
? Let $A$ be a $5\times 5$ matrix with $\det(A) = 28$. The matrix $B$ is obtained from $A$ by $R_1 := -\dfrac{3}{4}R_1$. Find $\det(B)$.

**Answer:** -21

**Solution:**
**Step:** The operation multiplies one row by $-\frac34$, so the determinant is multiplied by $-\frac34$.
**Step:** $\det(B) = -\dfrac34\cdot 28$. Divide first: $28\div 4 = 7$, and $7\cdot 3 = 21$.
**Step:** The sign is negative, so $\det(B) = -21$. Only one row was scaled, so the factor $-\frac34$ is used once.

---

:: id=determinant-row-operations-06 kp=determinant-row-operations d=1 section=determinant-row-operations-sec3
? Let $A$ be a $3\times 3$ matrix with $\det(A) = 6$. Find $\det(4A)$.

**Answer:** 384

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$: every one of the $n$ rows brings out a factor $k$. Here $k = 4$ and $n = 3$.
**Step:** $4^3 = 4\cdot 4\cdot 4 = 64$.
**Step:** $\det(4A) = 64\cdot 6 = 384$. Scaling only one row would give $4\cdot 6 = 24$, which is not what $4A$ does.

---

:: id=determinant-row-operations-07 kp=determinant-row-operations d=1 section=determinant-row-operations-sec3
? Let $B$ be a $2\times 2$ matrix with $\det(B) = -3$. Find $\det(5B)$.

**Answer:** -75

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$. Here $k = 5$ and $n = 2$.
**Step:** $5^2 = 25$, because $B$ is $2\times 2$ and so has two rows to scale.
**Step:** $\det(5B) = 25\cdot(-3) = -75$, and the sign of $\det(B)$ is kept because $25$ is positive.

---

:: id=determinant-row-operations-08 kp=determinant-row-operations d=2 section=determinant-row-operations-sec3
? **From Algebra Exercise Sheet "Matrices" #16(a).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find $\det(3A)$.

**Answer:** 189

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$, because $kA$ multiplies each of the $n$ rows by $k$. Here $k = 3$ and $n = 3$.
**Step:** $\det(3A) = 3^3\cdot 7 = 27\cdot 7 = 189$.
**Step:** The common mistake is to answer $3\cdot 7 = 21$, which scales only one row.

---

:: id=determinant-row-operations-09 kp=determinant-row-operations d=3 section=determinant-row-operations-sec3
? **From Algebra Midterm WS23/24.** Let $A$ be a $5\times 5$ matrix with $\det(A) = 2$. Find $\det\!\left(\tfrac12 A^T\right)$.

**Answer:** 1/16

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kM) = k^n\det(M)$. Here $M = A^T$, $k = \frac12$ and $n = 5$, so $\det\!\left(\tfrac12 A^T\right) = \left(\tfrac12\right)^5\det(A^T)$.
**Step:** The transpose does not change a determinant, so $\det(A^T) = \det(A) = 2$.
**Step:** $\left(\tfrac12\right)^5 = \tfrac{1}{32}$.
**Step:** $\det\!\left(\tfrac12 A^T\right) = \tfrac{1}{32}\cdot 2 = \tfrac{1}{16}$.

---

:: id=determinant-row-operations-10 kp=determinant-row-operations d=3 section=determinant-row-operations-sec3
? **From Algebra Practice Test WS19/20 Q1(d).** Let $M$ be a $5\times 5$ matrix with $\det(M) = 2$. Find $\det(-2M^2)$.

**Answer:** -128

**Solution:**
**Step:** The matrix $-2M^2$ is $kN$ with $k = -2$ and $N = M^2$. For an $n\times n$ matrix, $\det(kN) = k^n\det(N)$, and here $n = 5$, so $\det(-2M^2) = (-2)^5\det(M^2)$.
**Step:** The product rule gives $\det(M^2) = \det(M)\cdot\det(M) = 2\cdot 2 = 4$.
**Step:** $(-2)^5 = -32$, because an odd power of a negative number is negative.
**Step:** $\det(-2M^2) = -32\cdot 4 = -128$.

---

:: id=determinant-row-operations-11 kp=determinant-row-operations d=4 section=determinant-row-operations-sec3
? **From Algebra Exercise Sheet "Matrices" #16(b).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find $\det(2A^{-1})$.

**Answer:** 8/7

**Solution:**
**Step:** Treat $2A^{-1}$ as $kN$ with $k = 2$ and $N = A^{-1}$. For an $n\times n$ matrix, $\det(kN) = k^n\det(N)$, and here $n = 3$, so $\det(2A^{-1}) = 2^3\det(A^{-1})$.
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)} = \dfrac17$.
**Step:** Here $2^3 = 8$, because $A^{-1}$ is $3\times 3$ and each of its three rows brings out a factor $2$.
**Step:** $\det(2A^{-1}) = 8\cdot\dfrac17 = \dfrac87$.

---

:: id=determinant-row-operations-12 kp=determinant-row-operations d=4 section=determinant-row-operations-sec3
? **From Algebra Exercise Sheet "Matrices" #16(c).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find $\det\big((2A)^{-1}\big)$.

**Answer:** 1/56

**Solution:**
**Step:** For an invertible matrix $N$, $\det(N^{-1}) = \dfrac{1}{\det(N)}$. Here $N = 2A$, so $\det\big((2A)^{-1}\big) = \dfrac{1}{\det(2A)}$.
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$. With $k = 2$ and $n = 3$, $\det(2A) = 2^3\cdot 7 = 56$.
**Step:** $\det\big((2A)^{-1}\big) = \dfrac{1}{56}$.
**Step:** Compare with the previous item: scaling before or after inverting gives different answers, $\frac{1}{56}$ against $\frac{8}{7}$.

---

:: id=determinant-row-operations-13 kp=determinant-row-operations d=3 section=determinant-row-operations-sec3
? **From Algebra Midterm WS23/24.** Let $A$ be a $4\times 4$ matrix with $\det(A) = -2$. Find $\det(4A)$.

**Answer:** -512

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$. Here $k = 4$ and $n = 4$.
**Step:** $4^4 = 4\cdot 4\cdot 4\cdot 4 = 256$, since all four rows each bring out a factor $4$.
**Step:** $\det(4A) = 256\cdot(-2) = -512$.
**Step:** The sign comes only from $\det(A) = -2$, because $256$ is positive, so the answer is negative.

---

:: id=determinant-row-operations-14 kp=determinant-row-operations d=4 section=determinant-row-operations-sec3
? **From Algebra Midterm WS23/24.** Let $A$ be an invertible $4\times 4$ matrix with $\det(A) = -2$. Find $\det(4A^{-1})$.

**Answer:** -128

**Solution:**
**Step:** Treat $4A^{-1}$ as $kN$ with $k = 4$ and $N = A^{-1}$. For an $n\times n$ matrix, $\det(kN) = k^n\det(N)$, and here $n = 4$, so $\det(4A^{-1}) = 4^4\det(A^{-1})$.
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)} = \dfrac{1}{-2} = -\dfrac12$.
**Step:** Here $4^4 = 256$, because all four rows of $A^{-1}$ each bring out a factor $4$.
**Step:** $\det(4A^{-1}) = 256\cdot\left(-\dfrac12\right) = -128$.

---

:: id=determinant-row-operations-15 kp=determinant-row-operations d=2 section=determinant-row-operations-sec4
? Let $A$ be a $4\times 4$ matrix with $\det(A) = 12$. The matrix $B$ is obtained from $A$ by $R_1 \leftrightarrow R_3$ and then $R_2 := R_2 + 5R_4$. Find $\det(B)$.

**Answer:** -12

**Solution:**
**Step:** Take the operations one at a time. $R_1 \leftrightarrow R_3$ is a swap, so the sign flips and the running value is $-12$.
**Step:** $R_2 := R_2 + 5R_4$ adds a multiple of another row, which does not change the determinant. The running value stays $-12$.
**Step:** Rows $1$ and $3$ were swapped once and nothing else changed the size, so $\det(B) = -12$.

---

:: id=determinant-row-operations-16 kp=determinant-row-operations d=2 section=determinant-row-operations-sec4
? Let $U$ be a $4\times 4$ matrix with $\det(U) = 14$. The matrix $V$ is obtained from $U$ by $R_3 := \dfrac{1}{7}R_3$ and then $R_4 := R_4 + 3R_1$. Find $\det(V)$.

**Answer:** 2

**Solution:**
**Step:** Take the operations one at a time. $R_3 := \frac17 R_3$ scales one row by $\frac17$, so the determinant is multiplied by $\frac17$: $14\cdot\frac17 = 2$.
**Step:** $R_4 := R_4 + 3R_1$ adds a multiple of another row, which does not change the determinant.
**Step:** Nothing else changes the value, so $\det(V) = 2$.

---

:: id=determinant-row-operations-17 kp=determinant-row-operations d=3 section=determinant-row-operations-sec4
? Let $A$ be a $5\times 5$ matrix with $\det(A) = -4$. The matrix $B$ is obtained from $A$ by $R_2 := 3R_2$, $R_1 \leftrightarrow R_4$ and $R_5 := R_5 - R_3$. Then $C = 2B$. Find $\det(C)$.

**Answer:** 384

**Solution:**
**Step:** First find $\det(B)$ one operation at a time. $R_2 := 3R_2$ multiplies one row by $3$, so the running value is $3\cdot(-4) = -12$.
**Step:** $R_1 \leftrightarrow R_4$ is a swap, so the sign flips and the value is $12$. $R_5 := R_5 - R_3$ adds a multiple of another row, so nothing changes: $\det(B) = 12$.
**Step:** Now $C = 2B$ scales the whole $5\times 5$ matrix, and for an $n\times n$ matrix $\det(kB) = k^n\det(B)$. Here $k = 2$ and $n = 5$.
**Step:** $\det(C) = 2^5\cdot 12 = 32\cdot 12 = 384$.

---

:: id=determinant-row-operations-18 kp=determinant-row-operations d=1 section=determinant-row-operations-sec5
? Consider the matrices below. $X$ and $Y$ are row equivalent and $\det(X) = 6$. Find $\det(Y)$.

$$X = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 1 & 0 \\ -3 & 4 & 5 \end{bmatrix}, \qquad Y = \begin{bmatrix} 0 & 1 & 0 \\ 2 & 0 & 1 \\ -3 & 4 & 5 \end{bmatrix}$$

**Answer:** -6

**Solution:**
**Step:** Compare the rows. Row $3$ is the same. Rows $1$ and $2$ of $X$ appear in $Y$ in the opposite order, so $Y$ comes from $X$ by one swap, $R_1 \leftrightarrow R_2$.
**Step:** A swap changes the sign of the determinant: $\det(Y) = -\det(X) = -6$.
**Step:** Check: no row was scaled and nothing was added, so the size of the determinant stays $6$.

---

:: id=determinant-row-operations-19 kp=determinant-row-operations d=2 section=determinant-row-operations-sec5
? The matrices $A$ and $B$ have the same determinant. Fill in the row operation that takes $A$ to $B$.

$$A = \begin{bmatrix} 1 & 3 & 2 \\ 4 & 2 & -1 \\ 2 & 0 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 3 & 2 \\ 0 & -10 & -9 \\ 2 & 0 & 5 \end{bmatrix}$$

**Template:** $R_{\blank{2}} := R_{\blank{2}} + \left(\blank{-4}\right)R_{\blank{1}}$

**Solution:**
**Step:** Equal determinants mean the operation adds a multiple of one row to another, $R_j := R_j + kR_i$. Rows $1$ and $3$ are the same in $A$ and $B$, so only row $2$ changed and $j = 2$.
**Step:** The first entry of row $2$ went from $4$ to $0$. Row $1$ starts with $1$, so $4 + k\cdot 1 = 0$ gives $k = -4$.
**Step:** Check the other columns: $2 + (-4)(3) = -10$ and $-1 + (-4)(2) = -9$. So the operation is $R_2 := R_2 + (-4)R_1$.
**Step:** Row $3$ cannot be the helper. Its first entry is $2$, so $4 + 2k = 0$ forces $k = -2$, but then column $2$ would give $2 + (-2)\cdot 0 = 2$, not $-10$.

---

:: id=determinant-row-operations-20 kp=determinant-row-operations d=2 section=determinant-row-operations-sec5
? **From Algebra Exercise Sheet "Matrices" #17(b).** The columns of the first matrix are $\mathbf a = (a_1, a_2, a_3)$, $\mathbf b = (b_1, b_2, b_3)$ and $\mathbf c = (c_1, c_2, c_3)$. The second matrix has columns $\mathbf a$, $\mathbf b$ and $\mathbf a + \mathbf b + \mathbf c$. Without evaluating either determinant, fill in the column operation that takes the second matrix to the first, so the two determinants are equal.

$$\begin{vmatrix} a_1 & b_1 & a_1+b_1+c_1 \\ a_2 & b_2 & a_2+b_2+c_2 \\ a_3 & b_3 & a_3+b_3+c_3 \end{vmatrix} = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix}$$

**Template:** $C_3 := C_3 + \left(\blank{-1}\right)C_1 + \left(\blank{-1}\right)C_2$

**Solution:**
**Step:** Adding a multiple of one column to another column does not change a determinant, and the same holds for adding multiples of several other columns. So we look for an operation of the form $C_3 := C_3 + pC_1 + qC_2$.
**Step:** Only column $3$ differs. In the left matrix it is $\mathbf a + \mathbf b + \mathbf c$, and in the right matrix it is $\mathbf c$.
**Step:** To turn $\mathbf a + \mathbf b + \mathbf c$ into $\mathbf c$ we subtract $\mathbf a$ and $\mathbf b$: $C_3 := C_3 - C_1 - C_2$, so $p = q = -1$.
**Step:** This operation leaves the determinant unchanged, so the two determinants are equal.

---

:: id=determinant-row-operations-21 kp=determinant-row-operations d=3 section=determinant-row-operations-sec5
? **From Algebra Exercise Sheet "Matrices" #17(c).** For a $3\times 3$ matrix with columns $\mathbf a$, $\mathbf b$, $\mathbf c$, write $\det[\mathbf a\ \mathbf b\ \mathbf c]$ for its determinant. Without evaluating, find the number $k$ such that

$$\det[\,\mathbf a + \mathbf b\ \ \ \mathbf a - \mathbf b\ \ \ \mathbf c\,] = k\cdot\det[\,\mathbf a\ \ \ \mathbf b\ \ \ \mathbf c\,].$$

**Input:** $k =$

**Answer:** -2

**Solution:**
**Step:** We turn the columns $\mathbf a + \mathbf b$, $\mathbf a - \mathbf b$, $\mathbf c$ into $\mathbf a$, $\mathbf b$, $\mathbf c$ with column operations, tracking how each changes the determinant. Adding a multiple of a column changes nothing, and scaling a column by $k$ scales the determinant by $k$.
**Step:** Apply $C_2 := C_2 - C_1$. Column $2$ becomes $(\mathbf a - \mathbf b) - (\mathbf a + \mathbf b) = -2\mathbf b$, and the determinant is unchanged.
**Step:** Apply $C_1 := C_1 + \frac12 C_2$. Column $1$ becomes $(\mathbf a + \mathbf b) + \frac12(-2\mathbf b) = \mathbf a$, and the determinant is again unchanged. The columns are now $\mathbf a$, $-2\mathbf b$, $\mathbf c$.
**Step:** Pull the factor $-2$ out of column $2$. The determinant is $-2\cdot\det[\mathbf a\ \mathbf b\ \mathbf c]$, so $k = -2$.

---

:: id=determinant-row-operations-22 kp=determinant-row-operations d=2 section=determinant-row-operations-sec5
? Let $A$ be a $4\times 4$ matrix with $\det(A) = 5$. The matrix $B$ is obtained from $A$ by the column operations $C_1 := 2C_1$ and $C_3 \leftrightarrow C_4$. Find $\det(B)$.

**Answer:** -10

**Solution:**
**Step:** Column operations change a determinant exactly as row operations do. Scaling one column by $k$ multiplies the determinant by $k$, and a swap flips the sign.
**Step:** $C_1 := 2C_1$ multiplies one column by $2$, so the running value is $2\cdot 5 = 10$.
**Step:** $C_3 \leftrightarrow C_4$ swaps two columns, so the sign flips and $\det(B) = -10$.
