:: id=inverse-cofactor-method-01 kp=inverse-by-cofactors d=2 section=inverse-by-cofactors-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #31(a).** Find the inverse of $A$ by calculating its cofactors, where
$$A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{pmatrix}

**Solution:**
**Step:** The cofactor method says $A^{-1} = \dfrac{1}{\det(A)}C^T$, where $C$ is the matrix of cofactors $C_{ij} = (-1)^{i+j}M_{ij}$. We start with the determinant, because if it is $0$ there is no inverse. Expanding along the top row, $\det(A) = 2(-3-0) - 5(-3-0) + 5(-4+2) = -6 + 15 - 10 = -1$.
**Step:** Next the matrix of minors: for each entry, cover its row and column and take the $2\times 2$ determinant that is left. This gives
$$M = \begin{bmatrix} -3 & -3 & -2 \\ -5 & -4 & -2 \\ 5 & 5 & 3 \end{bmatrix}.$$
**Step:** Apply the checkerboard $\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$, flipping the sign of the entries at $(1,2)$, $(2,1)$, $(2,3)$ and $(3,2)$:
$$C = \begin{bmatrix} -3 & 3 & -2 \\ 5 & -4 & 2 \\ 5 & -5 & 3 \end{bmatrix}.$$
**Step:** Transpose $C$ so that its rows become columns, and divide by $\det(A) = -1$. Dividing by $-1$ only changes every sign:
$$A^{-1} = \frac{1}{-1}\begin{bmatrix} -3 & 5 & 5 \\ 3 & -4 & -5 \\ -2 & 2 & 3 \end{bmatrix} = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}.$$
**Step:** Check with one product: row 1 of $A$ times column 1 of $A^{-1}$ is $2\cdot 3 + 5\cdot(-3) + 5\cdot 2 = 6 - 15 + 10 = 1$, as the top-left entry of $I$ should be.

---

:: id=inverse-cofactor-method-02 kp=inverse-by-cofactors d=2 section=inverse-by-cofactors-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #31(b).** Find the inverse of $A$ by calculating its cofactors, where
$$A = \begin{bmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & 0 & \frac{3}{2} \\ \frac{2}{3} & \frac{1}{3} & \frac{2}{3} \\ -1 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** The cofactor method says $A^{-1} = \dfrac{1}{\det(A)}C^T$. Column 2 of $A$ has two zeros, so expanding along it is quick: $\det(A) = 3\cdot\begin{vmatrix} 2 & 3 \\ -2 & -4 \end{vmatrix} = 3(-8+6) = -6$. The sign of the position $(2,2)$ is $+$. Since $\det(A)\neq 0$, the inverse exists.
**Step:** The matrix of minors, covering one row and column at a time, is
$$M = \begin{bmatrix} -12 & 4 & 6 \\ 0 & -2 & 0 \\ -9 & 4 & 6 \end{bmatrix}.$$
**Step:** Flip the signs at positions $(1,2)$, $(2,1)$, $(2,3)$ and $(3,2)$ to get the cofactors, then transpose:
$$C = \begin{bmatrix} -12 & -4 & 6 \\ 0 & -2 & 0 \\ -9 & -4 & 6 \end{bmatrix}, \qquad C^T = \begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix}.$$
**Step:** Divide every entry of $C^T$ by $\det(A) = -6$:
$$A^{-1} = -\frac16\begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix} = \begin{bmatrix} 2 & 0 & \tfrac32 \\ \tfrac23 & \tfrac13 & \tfrac23 \\ -1 & 0 & -1 \end{bmatrix}.$$
**Step:** Check with one product: row 3 of $A$ is $(-2, 0, -4)$ and column 1 of $A^{-1}$ is $(2, \tfrac23, -1)^T$, so their dot product is $-4 + 0 + 4 = 0$, as the entry $(3,1)$ of $I$ should be.

---

:: id=inverse-cofactor-method-03 kp=inverse-by-cofactors d=4 section=inverse-by-cofactors-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #32(a).** Evaluate $A^{-1}$ using its cofactors, where
$$A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 2 & 5 & 2 & 2 \\ 1 & 3 & 8 & 9 \\ 1 & 3 & 2 & 2 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{pmatrix}

**Solution:**
**Step:** The recipe is the same as for $3\times 3$ matrices, $A^{-1} = \dfrac{1}{\det(A)}C^T$, except that every minor is now a $3\times 3$ determinant and the checkerboard has four columns. First the determinant. Subtract multiples of row 1 from the others: $R_2 - 2R_1 = (0,-1,0,0)$, $R_3 - R_1 = (0,0,7,8)$ and $R_4 - R_1 = (0,0,1,1)$. These operations do not change the determinant, and the result is block triangular, so $\det(A) = 1\cdot(-1)\cdot\begin{vmatrix} 7 & 8 \\ 1 & 1 \end{vmatrix} = -(7-8) = 1$.
**Step:** Now the sixteen minors. Each one is the determinant of the $3\times 3$ matrix left after covering a row and a column. For example, covering row 1 and column 1 leaves $\begin{bmatrix} 5 & 2 & 2 \\ 3 & 8 & 9 \\ 3 & 2 & 2 \end{bmatrix}$, whose determinant is $5(16-18) - 2(6-27) + 2(6-24) = -10 + 42 - 36 = -4$. A shortcut helps: columns 1 and 2 of $A$ are proportional ($c_2 = 3c_1$) in every row except row 2, so a minor that keeps both of those columns and drops row 2 has two proportional columns and equals $0$. Computing all sixteen gives
$$M = \begin{bmatrix} -4 & -2 & -7 & -6 \\ -3 & -1 & 0 & 0 \\ 0 & 0 & -1 & -1 \\ 1 & 0 & -8 & -7 \end{bmatrix}.$$
**Step:** Apply the checkerboard $\begin{bmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{bmatrix}$ to get the matrix of cofactors:
$$C = \begin{bmatrix} -4 & 2 & -7 & 6 \\ 3 & -1 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ -1 & 0 & 8 & -7 \end{bmatrix}.$$
**Step:** Transpose $C$ and divide by $\det(A) = 1$. Dividing by $1$ changes nothing, so
$$A^{-1} = C^T = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}.$$
**Step:** Check with one product: row 1 of $A$ is $(1,3,1,1)$ and column 1 of $A^{-1}$ is $(-4,2,-7,6)^T$, so their dot product is $-4 + 6 - 7 + 6 = 1$. Row 2 of $A$ times column 1 is $-8 + 10 - 14 + 12 = 0$, as the identity requires.

---

:: id=inverse-cofactor-method-04 kp=inverse-by-cofactors d=4 section=inverse-by-cofactors-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #32(b).** Evaluate $A^{-1}$ using the elimination method, where
$$A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 2 & 5 & 2 & 2 \\ 1 & 3 & 8 & 9 \\ 1 & 3 & 2 & 2 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{pmatrix}

**Solution:**
**Step:** The elimination method row-reduces the augmented matrix $[A \mid I]$ until the left half is $I$. The right half is then $A^{-1}$, because the same row operations that turn $A$ into $I$ turn $I$ into $A^{-1}$. We clear column 1 first: $R_2 \to R_2 - 2R_1$, $R_3 \to R_3 - R_1$, $R_4 \to R_4 - R_1$. The left half becomes rows $(1,3,1,1)$, $(0,-1,0,0)$, $(0,0,7,8)$, $(0,0,1,1)$, and the right half records the operations: $(1,0,0,0)$, $(-2,1,0,0)$, $(-1,0,1,0)$, $(-1,0,0,1)$.
**Step:** Make the second pivot $1$ and clear above it: $R_2 \to -R_2$ gives the row $(0,1,0,0 \mid 2,-1,0,0)$, and $R_1 \to R_1 - 3R_2$ gives $(1,0,1,1 \mid -5,3,0,0)$.
**Step:** For the third pivot, swap $R_3$ and $R_4$ so the row with the small entries $(0,0,1,1 \mid -1,0,0,1)$ comes first, then $R_4 \to R_4 - 7R_3$. The old row $(0,0,7,8 \mid -1,0,1,0)$ becomes $(0,0,0,1 \mid 6,0,1,-7)$.
**Step:** Back-substitute upwards: $R_3 \to R_3 - R_4$ gives $(0,0,1,0 \mid -7,0,-1,8)$. Finally $R_1 \to R_1 - R_3 - R_4$ gives $(1,0,0,0 \mid -5+7-6,\ 3,\ 0+1-1,\ 0-8+7) = (1,0,0,0 \mid -4,3,0,-1)$.
**Step:** The left half is now $I$, so the right half is $A^{-1}$ with rows $(-4,3,0,-1)$, $(2,-1,0,0)$, $(-7,0,-1,8)$ and $(6,0,1,-7)$. This agrees with the cofactor method, which is a good way to check either computation.

---

:: id=inverse-cofactor-method-05 kp=inverse-by-cofactors d=2 section=inverse-by-cofactors-sec1
? Find the inverse of the matrix
$$A = \begin{bmatrix} 1 & 3 & 0 \\ 2 & 1 & -1 \\ 0 & 2 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -1 & 1 & 1 \\ \frac{2}{3} & -\frac{1}{3} & -\frac{1}{3} \\ -\frac{4}{3} & \frac{2}{3} & \frac{5}{3} \end{pmatrix}

**Solution:**
**Step:** We use the cofactor formula $A^{-1} = \dfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = 1(1+2) - 3(2-0) + 0 = 3 - 6 = -3$. This is not $0$, so $A$ is invertible.
**Step:** The matrix of minors (cover each entry's row and column, take the $2\times 2$ determinant) is
$$M = \begin{bmatrix} 3 & 2 & 4 \\ 3 & 1 & 2 \\ -3 & -1 & -5 \end{bmatrix}.$$
**Step:** Flipping the signs at $(1,2)$, $(2,1)$, $(2,3)$ and $(3,2)$ gives $C = \begin{bmatrix} 3 & -2 & 4 \\ -3 & 1 & -2 \\ -3 & 1 & -5 \end{bmatrix}$, and transposing gives $C^T = \begin{bmatrix} 3 & -3 & -3 \\ -2 & 1 & 1 \\ 4 & -2 & -5 \end{bmatrix}$.
**Step:** Divide by $-3$, which is the same as multiplying by $-\tfrac13$:
$$A^{-1} = -\frac13\begin{bmatrix} 3 & -3 & -3 \\ -2 & 1 & 1 \\ 4 & -2 & -5 \end{bmatrix} = \begin{bmatrix} -1 & 1 & 1 \\ \tfrac23 & -\tfrac13 & -\tfrac13 \\ -\tfrac43 & \tfrac23 & \tfrac53 \end{bmatrix}.$$

---

:: id=inverse-cofactor-method-06 kp=inverse-by-cofactors d=1 section=inverse-by-cofactors-sec1
? Find the inverse of the matrix
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 2 & 1 \\ 1 & 0 & 3 \end{bmatrix}$$
given that $\det(A) = 7$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{6}{7} & -\frac{3}{7} & \frac{1}{7} \\ \frac{1}{7} & \frac{3}{7} & -\frac{1}{7} \\ -\frac{2}{7} & \frac{1}{7} & \frac{2}{7} \end{pmatrix}

**Solution:**
**Step:** The determinant is given, so steps 2 to 5 of the cofactor method remain: minors, signs, transpose, and division by $\det(A) = 7$. The formula is $A^{-1} = \dfrac{1}{7}C^T$.
**Step:** The matrix of minors is $M = \begin{bmatrix} 6 & -1 & -2 \\ 3 & 3 & -1 \\ 1 & 1 & 2 \end{bmatrix}$. For instance, the top-left minor covers row 1 and column 1 and leaves $\begin{vmatrix} 2 & 1 \\ 0 & 3 \end{vmatrix} = 6$.
**Step:** The checkerboard signs turn this into $C = \begin{bmatrix} 6 & 1 & -2 \\ -3 & 3 & 1 \\ 1 & -1 & 2 \end{bmatrix}$, and the transpose is $C^T = \begin{bmatrix} 6 & -3 & 1 \\ 1 & 3 & -1 \\ -2 & 1 & 2 \end{bmatrix}$.
**Step:** Dividing every entry by $7$ gives the matrix shown. A quick check: row 1 of $A$ times column 1 of $A^{-1}$ is $\tfrac67 + \tfrac17 + 0 = 1$.

---

:: id=inverse-cofactor-method-07 kp=inverse-by-cofactors d=1 section=inverse-by-cofactors-sec2
? Find the entry $a'_{33}$ of the inverse of
$$A = \begin{bmatrix} 1 & -1 & 2 \\ 0 & 3 & 1 \\ 2 & 1 & 0 \end{bmatrix}.$$

**Answer:** -\frac{1}{5}

**Solution:**
**Step:** The entry in row $i$, column $j$ of the inverse is $a'_{ij} = C_{ji}/\det(A)$. For $a'_{33}$ both indices are $3$, so the swap changes nothing and we need $C_{33}$.
**Step:** Expanding along the top row, $\det(A) = 1(0-1) + 1(0-2) + 2(0-6) = -1 - 2 - 12 = -15$.
**Step:** To get $C_{33}$ cover row 3 and column 3. That leaves $\begin{bmatrix} 1 & -1 \\ 0 & 3 \end{bmatrix}$ with determinant $3$, and the sign $(-1)^{3+3} = +1$ keeps it, so $C_{33} = 3$. Therefore $a'_{33} = \dfrac{3}{-15} = -\dfrac15$.

---

:: id=inverse-cofactor-method-08 kp=inverse-by-cofactors d=1 section=inverse-by-cofactors-sec2
? Find the entry $a'_{23}$ of the inverse of
$$A = \begin{bmatrix} 3 & 1 & 0 \\ -1 & 2 & 2 \\ 1 & 0 & -1 \end{bmatrix}.$$

**Answer:** \frac{6}{5}

**Solution:**
**Step:** The formula is $a'_{ij} = C_{ji}/\det(A)$. For $a'_{23}$ we have $i = 2$ and $j = 3$, so the indices swap and we need $C_{32}$, the cofactor of the entry in row 3, column 2.
**Step:** The determinant, expanding along the top row, is $\det(A) = 3(-2-0) - 1(1-2) + 0 = -6 + 1 = -5$.
**Step:** For $C_{32}$ cover row 3 and column 2. That leaves $\begin{bmatrix} 3 & 0 \\ -1 & 2 \end{bmatrix}$ with determinant $6$, and the sign $(-1)^{3+2} = -1$ gives $C_{32} = -6$. So $a'_{23} = \dfrac{-6}{-5} = \dfrac65$.

---

:: id=inverse-cofactor-method-09 kp=inverse-by-cofactors d=3 section=inverse-by-cofactors-sec3
? The entry $a'_{13}$ of the inverse of
$$A = \begin{bmatrix} 1 & -2 & k \\ 2 & 1 & 0 \\ 0 & 3 & 1 \end{bmatrix}$$
equals $-1$. Find the value of $k$.

**Answer:** -1

**Solution:**
**Step:** The entry of the inverse is $a'_{ij} = C_{ji}/\det(A)$, and $\det(A)$ and the cofactor will both contain $k$. For $a'_{13}$ the indices swap, so we need $C_{31}$, the cofactor of the entry in row 3, column 1.
**Step:** The determinant, expanding along the top row, is $\det(A) = 1(1-0) + 2(2-0) + k(6-0) = 1 + 4 + 6k = 6k + 5$.
**Step:** For $C_{31}$ cover row 3 and column 1. That leaves $\begin{bmatrix} -2 & k \\ 1 & 0 \end{bmatrix}$ with determinant $0 - k = -k$, and the sign $(-1)^{3+1} = +1$, so $C_{31} = -k$. The entry is therefore $a'_{13} = \dfrac{-k}{6k+5}$.
**Step:** Set this equal to $-1$: $-k = -(6k+5)$, so $k = 6k + 5$ and $-5k = 5$, which gives $k = -1$.
**Step:** Check: with $k = -1$, $\det(A) = -1 \ne 0$ and $C_{31} = 1$, so $a'_{13} = \dfrac{1}{-1} = -1$ as required.

---

:: id=inverse-cofactor-method-10 kp=inverse-by-cofactors d=2 section=inverse-by-cofactors-sec3
? The entry $a'_{21}$ of the inverse of
$$A = \begin{bmatrix} 1 & k & 0 \\ 2 & 1 & 1 \\ 1 & 0 & 2 \end{bmatrix}$$
equals $3$, and $\det(A) = 2 - 3k$. Find the value of $k$.

**Answer:** 1

**Solution:**
**Step:** The formula is $a'_{ij} = C_{ji}/\det(A)$, so for $a'_{21}$ we need $C_{12}$, the cofactor of the entry in row 1, column 2 (the entry $k$). The determinant is given as $2 - 3k$, so only the cofactor is left to compute.
**Step:** Cover row 1 and column 2. That leaves $\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ with determinant $4 - 1 = 3$, and the sign $(-1)^{1+2} = -1$ gives $C_{12} = -3$. The entry is $a'_{21} = \dfrac{-3}{2-3k}$.
**Step:** Set this equal to $3$: $-3 = 3(2 - 3k) = 6 - 9k$, so $9k = 9$ and $k = 1$. Then $\det(A) = -1 \ne 0$, so the inverse exists and the answer is valid.

---

:: id=inverse-cofactor-method-11 kp=inverse-by-cofactors d=2 section=inverse-by-cofactors-sec1
? The matrix of cofactors of a matrix $A$ is
$$C = \begin{bmatrix} -7 & -1 & 2 \\ -1 & 2 & -4 \\ 3 & -6 & -3 \end{bmatrix},$$
and $\det(A) = -15$. Find $A^{-1}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{7}{15} & \frac{1}{15} & -\frac{1}{5} \\ \frac{1}{15} & -\frac{2}{15} & \frac{2}{5} \\ -\frac{2}{15} & \frac{4}{15} & \frac{1}{5} \end{pmatrix}

**Solution:**
**Step:** The matrix of cofactors and the determinant are given, so only the last two steps of the method remain. The formula is $A^{-1} = \dfrac{1}{\det(A)}C^T$, with a **transpose** of $C$ before dividing.
**Step:** Transposing $C$ turns its rows into columns:
$$C^T = \begin{bmatrix} -7 & -1 & 3 \\ -1 & 2 & -6 \\ 2 & -4 & -3 \end{bmatrix}.$$
**Step:** Divide every entry by $-15$, which is the same as multiplying by $-\tfrac{1}{15}$, so each sign flips: $-7 \to \tfrac{7}{15}$, $-1 \to \tfrac1{15}$, $3 \to -\tfrac{3}{15} = -\tfrac15$, and so on. This gives the matrix shown.
**Step:** The trap here is to forget the transpose: using $C$ directly would put $C_{13}/\det(A) = \tfrac{2}{-15}$ at position $(1,3)$ instead of the correct $\tfrac{3}{-15} = -\tfrac15$.

---

:: id=inverse-cofactor-method-12 kp=inverse-by-cofactors d=3 section=inverse-by-cofactors-sec1
? A student tries to find the inverse of
$$A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 0 & 1 & 5 \end{bmatrix}$$
with the cofactor method. What happens?

1. Step 1 gives $\det(A) = 0$, so the formula would divide by zero and $A$ has no inverse.
2. Step 1 gives $\det(A) = 0$, but the method still works because we can divide $C^T$ by $1$ instead.
3. Step 3 fails, because $A$ has a negative cofactor.
4. The method gives an inverse with a row of zeros.
5. The method works only if the matrix has no zero entries, so it cannot be used.

**Correct:** 1

**Solution:**
**Step:** The cofactor method ends with the division $A^{-1} = \dfrac{1}{\det(A)}C^T$. So the very first thing to find is $\det(A)$: if it is $0$, the formula has no meaning.
**Step:** Row 2 of $A$ is $(2, 4, 6) = 2\cdot(1, 2, 3)$, which is twice row 1. Two proportional rows make the determinant $0$. Direct expansion agrees: $\det(A) = 1(20-6) - 2(10-0) + 3(2-0) = 14 - 20 + 6 = 0$.
**Step:** A matrix with determinant $0$ is not invertible, so no inverse exists, and the method correctly reports this by dividing by zero. This is option 1.
**Step:** The other options fail. Option 2 invents a substitute for $\det(A)$, which is not allowed. Option 3 is wrong because negative cofactors are normal and cause no trouble. Option 4 is wrong because there is no inverse to find. Option 5 is wrong because zero entries (like the $0$ in $A$ here) are harmless; it is a zero *determinant* that blocks the method.
