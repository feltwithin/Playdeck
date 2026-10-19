:: id=inverse-properties-01 kp=inverse-reasoning d=2 section=inverse-reasoning-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #21(a).** A $3\times 3$ matrix $A$ has row 1 + row 2 = row 3. Why can $A\mathbf{x} = (1, 0, 0)^T$ not have a solution?

1. For every $\mathbf{x}$, the third entry of $A\mathbf{x}$ is the sum of the first two, but $(1, 0, 0)$ has third entry $0$ and $1 + 0 = 1$.
2. Because the first entry of $A\mathbf{x}$ must always be $0$.
3. Because $(1, 0, 0)$ is a column of the identity matrix, and no matrix times a vector can produce it.
4. Because a system $A\mathbf{x} = \mathbf{b}$ can only be solved when $\mathbf{b}$ is the zero vector.
5. Because $A$ has a zero row, so the third equation reads $0 = 0$ and the system is inconsistent.

**Correct:** 1

**Solution:**
**Step:** The entries of $A\mathbf{x}$ are the dot products of the rows of $A$ with $\mathbf{x}$. Dot products add: $(\text{row 1} + \text{row 2})\cdot\mathbf{x} = \text{row 1}\cdot\mathbf{x} + \text{row 2}\cdot\mathbf{x}$.
**Step:** Since row 3 equals row 1 plus row 2, the third entry of $A\mathbf{x}$ always equals the first plus the second. For $\mathbf{b} = (1, 0, 0)$ this would need $0 = 1 + 0$, which is false. So there is no solution. That is option 1.
**Step:** The other options fail. Option 2 is false: nothing forces the first entry to be $0$. Option 3 is false: $(1, 0, 0)$ is reachable by many matrices. Option 4 is false: many right-hand sides can work. Option 5 is also wrong: row 3 of $A$ is not a zero row (it is row 1 + row 2), and a consistent third equation would read $0 = 0$ only after elimination.

---

:: id=inverse-properties-02 kp=inverse-reasoning d=2 section=inverse-reasoning-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #21(b).** A $3\times 3$ matrix $A$ has row 1 + row 2 = row 3. Which right-hand sides $\mathbf{b} = (b_1, b_2, b_3)^T$ might allow a solution of $A\mathbf{x} = \mathbf{b}$?

1. Those with $b_3 = b_1 + b_2$.
2. Those with $b_3 = b_1 - b_2$.
3. Those with $b_1 + b_2 + b_3 = 0$.
4. Every $\mathbf{b}$, since the third equation can always be satisfied by the right $\mathbf{x}$.
5. Only $\mathbf{b} = (0, 0, 0)$.

**Correct:** 1

**Solution:**
**Step:** The third entry of $A\mathbf{x}$ is the dot product of row 3 with $\mathbf{x}$. Because row 3 equals row 1 plus row 2, this dot product equals the dot product of row 1 with $\mathbf{x}$ plus that of row 2 with $\mathbf{x}$.
**Step:** So any $\mathbf{b}$ that has a solution satisfies $b_3 = b_1 + b_2$. That is option 1. For such $\mathbf{b}$ the third equation just repeats the first two, so the system can be solved (with infinitely many solutions, since $A$ is not invertible).
**Step:** The other options fail. Option 2 uses the wrong sign. Option 3 is a different relation. Option 4 ignores the relation completely. Option 5 is too small a set: for instance $(1, 1, 2)$ also works.

---

:: id=inverse-properties-03 kp=inverse-reasoning d=1 section=inverse-reasoning-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #21(c).** A $3\times 3$ matrix $A$ has row 1 + row 2 = row 3. What happens to row 3 during Gaussian elimination?

1. It becomes a zero row after subtracting row 1 and row 2 from it.
2. It becomes $(1, 1, 1)$.
3. It becomes row 1 plus row 2 again, with a pivot in the last column.
4. It is never changed, since it already has no zeros.
5. It becomes a zero row, but only if $\mathbf{b} = 0$.

**Correct:** 1

**Solution:**
**Step:** Elimination subtracts multiples of the earlier rows from the later ones. Row 3 is exactly row 1 plus row 2, so the operation $R_3 \to R_3 - R_1 - R_2$ turns it into $\text{row 1} + \text{row 2} - \text{row 1} - \text{row 2} = (0, 0, 0)$.
**Step:** A zero row means there is no pivot in the last row, so $A$ cannot be reduced to $I$. That is why $A$ is not invertible. The answer is option 1.
**Step:** The matrix of coefficients becomes a zero row whatever the right-hand side is, so option 5 is wrong. Only the constant on the right-hand side of the augmented matrix depends on $\mathbf{b}$.

---

:: id=inverse-properties-04 kp=inverse-reasoning d=2 section=inverse-reasoning-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #24(a).** Which pair of $2\times 2$ matrices has $A$ and $B$ both invertible, but $A + B$ not invertible?

1. $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix}$
2. $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$
3. $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix},\ B = \begin{bmatrix} -1 & -2 \\ -2 & -4 \end{bmatrix}$
4. $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$
5. $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$

**Correct:** 4

**Solution:**
**Step:** A $2\times 2$ matrix is invertible exactly when its determinant is not $0$. We look for a pair where $\det(A) \ne 0$, $\det(B) \ne 0$ and $\det(A + B) = 0$.
**Step:** Option 4: $A = I$ and $B = -I$ both have determinant $\pm 1$, so both are invertible, and $A + B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$ has determinant $0$. This pair works.
**Step:** The others fail. Option 1: $A + B = 3I$ is invertible. Option 2: neither $A$ nor $B$ is invertible (each has a zero row). Option 3: $\det(A) = 4 - 4 = 0$, so $A$ is not invertible. Option 5: $A + B = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ has determinant $4$, so it is invertible.

---

:: id=inverse-properties-05 kp=inverse-reasoning d=2 section=inverse-reasoning-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #24(b).** Which pair of $2\times 2$ matrices has $A$ and $B$ both **not** invertible, but $A + B$ invertible?

1. $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix},\ B = \begin{bmatrix} -1 & -2 \\ -2 & -4 \end{bmatrix}$
2. $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$
3. $A = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix},\ B = \begin{bmatrix} 0 & 0 \\ 0 & 3 \end{bmatrix}$
4. $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},\ B = \begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$
5. $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ B = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}$

**Correct:** 3

**Solution:**
**Step:** We need $\det(A) = 0$, $\det(B) = 0$ and $\det(A + B) \ne 0$. A matrix with a zero row (or column) has determinant $0$.
**Step:** Option 3: $A$ has a zero second row and $B$ has a zero first row, so neither is invertible. But $A + B = \begin{bmatrix} 2 & 0 \\ 0 & 3 \end{bmatrix}$ has determinant $6 \ne 0$, so the sum is invertible. This pair works.
**Step:** The others fail. Option 1: the sum is the zero matrix. Option 2: $A$ and $B$ are both invertible. Option 4: the sum $\begin{bmatrix} 3 & 3 \\ 3 & 3 \end{bmatrix}$ has determinant $0$. Option 5: the sum $\begin{bmatrix} 3 & 0 \\ 0 & 0 \end{bmatrix}$ has a zero row, so it is not invertible.

---

:: id=inverse-properties-06 kp=inverse-reasoning d=2 section=inverse-reasoning-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #24(c).** Which pair of $2\times 2$ matrices has all three of $A$, $B$ and $A + B$ invertible?

1. $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$
2. $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$
3. $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$
4. $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix},\ B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$
5. $A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix},\ B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$

**Correct:** 3

**Solution:**
**Step:** We check the determinant of $A$, of $B$ and of their sum for each pair; all three must be non-zero.
**Step:** Option 3: $\det(A) = 2$ and $\det(B) = 2$, and $A + B = \begin{bmatrix} 3 & 0 \\ 0 & 3 \end{bmatrix}$ has determinant $9$. All three are non-zero, so this pair works.
**Step:** The others fail. Option 1: $A + B = 0$. Option 2: $A$ and $B$ each have a zero row. Option 4: $\det(A) = 1 - 1 = 0$. Option 5: $\det(A) = 6 - 6 = 0$.

---

:: id=inverse-properties-07 kp=inverse-reasoning d=4 section=inverse-reasoning-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #24(d).** Let $A$, $B$ and $A + B$ all be invertible, and let $C = B^{-1} + A^{-1}$. Which argument correctly shows that $C$ is invertible and finds $C^{-1}$?

1. $A^{-1}(A + B)B^{-1} = B^{-1} + A^{-1} = C$ is a product of three invertible matrices, so $C$ is invertible, and $C^{-1} = B\,(A + B)^{-1}A$.
2. $C = A^{-1} + B^{-1} = (A + B)^{-1}$, so $C$ is invertible and $C^{-1} = A + B$.
3. $A^{-1}(A + B)B^{-1} = C$, so $C^{-1} = A^{-1}(A + B)B^{-1}$.
4. $A^{-1}(A + B)B^{-1} = C$, but a sum of invertible matrices need not be invertible, so nothing can be said about $C$.
5. $C$ is invertible because $A^{-1}$ and $B^{-1}$ are, and $C^{-1} = A + B$.

**Correct:** 1

**Solution:**
**Step:** Start from the identity. Distribute $A^{-1}$ on the left and $B^{-1}$ on the right: $A^{-1}(A + B)B^{-1} = A^{-1}AB^{-1} + A^{-1}BB^{-1}$. The first product collapses because $A^{-1}A = I$, and the second because $BB^{-1} = I$, so the result is $B^{-1} + A^{-1} = C$.
**Step:** The left side is a product of three invertible matrices: $A^{-1}$, $A + B$ and $B^{-1}$. A product of invertible matrices is invertible, so $C$ is invertible. (The earlier warning about sums does not apply, because we found $C$ as a product.)
**Step:** The inverse of a product reverses the order: $(XYZ)^{-1} = Z^{-1}Y^{-1}X^{-1}$. So $C^{-1} = (B^{-1})^{-1}(A + B)^{-1}(A^{-1})^{-1} = B\,(A + B)^{-1}A$. That is option 1.
**Step:** The other options fail. Option 2 claims $C = (A+B)^{-1}$, which is false because inverses do not add. Option 3 forgets to invert the product: it is $C$ itself. Option 4 is true that sums can fail, but this particular sum equals a product of invertible matrices. Option 5 again treats inverses as additive.

---

:: id=inverse-properties-08 kp=inverse-reasoning d=3 section=inverse-reasoning-sec2
? Let $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$, and let $C = A^{-1} + B^{-1}$. Find $C^{-1}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{2}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{2}{3} \end{pmatrix}

**Solution:**
**Step:** We can use the formula $C^{-1} = B(A + B)^{-1}A$, which holds whenever $A$, $B$ and $A + B$ are invertible. Here $\det(A) = \det(B) = 1$, and $A + B = \begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$ has determinant $3$, so all three are invertible.
**Step:** The $2\times 2$ inverse formula gives $(A + B)^{-1} = \tfrac13\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$.
**Step:** Multiply from the left: $B(A+B)^{-1} = \tfrac13\begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix} = \tfrac13\begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}$. Then multiply by $A$ on the right: $\tfrac13\begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix} = \tfrac13\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$.
**Step:** Check the other way: $A^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$ and $B^{-1} = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}$, so $C = \begin{bmatrix} 2 & -1 \\ -1 & 2 \end{bmatrix}$. Its inverse is $\tfrac13\begin{bmatrix} 2 & 1 \\ 1 & 2 \end{bmatrix}$, the same answer.

---

:: id=inverse-properties-09 kp=inverse-reasoning d=1 section=inverse-reasoning-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #25.** Which of these matrices is non-zero and satisfies $A^2 = 0$? (This shows that $A^2 = 0$ is possible for $A \neq 0$.)

1. $A = \begin{bmatrix} 0 & 0 \\ 3 & 0 \end{bmatrix}$
2. $A = \begin{bmatrix} 0 & 3 \\ 3 & 0 \end{bmatrix}$
3. $A = \begin{bmatrix} 3 & 0 \\ 0 & 0 \end{bmatrix}$
4. $A = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$
5. $A = \begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$

**Correct:** 1

**Solution:**
**Step:** Square each matrix and look for the zero matrix. For option 1, $A^2 = \begin{bmatrix} 0\cdot 0 + 0\cdot 3 & 0\cdot 0 + 0\cdot 0 \\ 3\cdot 0 + 0\cdot 3 & 3\cdot 0 + 0\cdot 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, and $A \ne 0$. So option 1 works.
**Step:** The others fail. Option 2 squares to $9I$. Option 3 squares to $\begin{bmatrix} 9 & 0 \\ 0 & 0 \end{bmatrix}$. Option 4 squares to $I$. Option 5 squares to $\begin{bmatrix} 4 & 4 \\ 0 & 4 \end{bmatrix}$.
**Step:** Matrices of this kind, with a single non-zero entry off the diagonal, are the simplest examples. They show that matrices can multiply to zero even though neither factor is zero, unlike numbers.

---

:: id=inverse-properties-10 kp=inverse-reasoning d=4 section=inverse-reasoning-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #25.** Which argument correctly shows that $A^TA = 0$ is impossible unless $A$ is the zero matrix?

1. The entry in row $j$, column $j$ of $A^TA$ is the sum of the squares of the entries of column $j$ of $A$. If this is $0$ for every $j$, every entry of $A$ must be $0$.
2. If $A^TA = 0$, then $A^T = 0$ or $A = 0$, because a product is zero only when one of its factors is zero.
3. Multiply both sides of $A^TA = 0$ on the left by $(A^T)^{-1}$ to get $A = 0$.
4. $A^TA$ is always symmetric, and a symmetric matrix that equals $0$ forces $A$ to be $0$.
5. Because $A^2 = 0$ is possible for $A \ne 0$, the same is true for $A^TA$.

**Correct:** 1

**Solution:**
**Step:** The entry in row $j$, column $j$ of $A^TA$ is row $j$ of $A^T$ dotted with column $j$ of $A$. Row $j$ of $A^T$ is column $j$ of $A$, so this entry is column $j$ dotted with itself: $a_{1j}^2 + a_{2j}^2 + \dots + a_{nj}^2$.
**Step:** A sum of squares of real numbers is $0$ only if every term is $0$. So if $A^TA = 0$, all its diagonal entries are $0$, which forces every entry of every column of $A$ to be $0$. That is option 1.
**Step:** Why options 2 and 3 fail. Option 2 treats matrices like numbers, but a product of matrices can be zero with both factors non-zero, as $A^2 = 0$ shows. Option 3 assumes $A^T$ is invertible, which we do not know; it would only prove the claim for invertible $A$.
**Step:** Why options 4 and 5 fail. Option 4 states a true fact ($A^TA$ is symmetric) but gives no link from it to $A$ being zero, so it proves nothing. Option 5 is the opposite of the claim: $A^TA = 0$ is not possible for $A \ne 0$, because squares cannot cancel.

---

:: id=inverse-properties-11 kp=inverse-reasoning d=4 section=inverse-reasoning-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #26.** The inverse of $A^2$ is $B$, where $A$ and $B$ are $n\times n$ matrices. Which argument correctly shows that $A$ is invertible with $A^{-1} = AB$?

1. $A^2B = I$, and $A^2B = A(AB)$, so $A(AB) = I$. Hence $AB$ is the inverse of $A$.
2. $(A^2)^{-1} = (A^{-1})^2$, so $B = (A^{-1})^2$ and $A^{-1} = \sqrt{B}$.
3. $A^2B = I$, so cancelling one $A$ from both sides gives $AB = I$, and so $B = A^{-1}$.
4. The inverse of a square is the inverse itself, so $A^{-1} = B$, and $AB$ is just another name for it.
5. $A^2B = I$, so $A^{-1} = A^2B$.

**Correct:** 1

**Solution:**
**Step:** "The inverse of $A^2$ is $B$" means $A^2B = I$ (and $BA^2 = I$). We want a matrix $X$ with $AX = I$. If we find one, $X$ is the inverse of $A$, because for square matrices a one-sided inverse is enough.
**Step:** Regroup the factors by associativity: $A^2B = A\cdot A\cdot B = A(AB)$. Since this equals $I$, the matrix $X = AB$ satisfies $AX = I$. So $A$ is invertible and $A^{-1} = AB$. That is option 1.
**Step:** Why options 2 and 3 fail. Option 2 starts from a true fact, $(A^2)^{-1} = (A^{-1})^2$, but then "takes a square root" of a matrix, which is not a valid step and does not give the formula $AB$. Option 3 "cancels" an $A$ as if it were a number, but matrices cannot be cancelled this way; it would give $AB = I$, which is not true.
**Step:** Why options 4 and 5 fail. Option 4 says $B = A^{-1}$, which is wrong: $B$ is the inverse of $A^2$, not of $A$. Option 5 writes $A^2B$, which equals $I$.

---

:: id=inverse-properties-12 kp=inverse-reasoning d=2 section=inverse-reasoning-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #26 (a numerical check).** Let $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$. Its square $A^2$ has inverse $B = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$. Find the matrix $AB$, which should be the inverse of $A$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}

**Solution:**
**Step:** The rule is: if $B$ is the inverse of $A^2$, then $A(AB) = A^2B = I$, so $AB = A^{-1}$. We can compute $AB$ directly and then confirm with the $2\times 2$ inverse formula.
**Step:** Multiply: $AB = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix} = \begin{bmatrix} 4 - 3 & -6 + 5 \\ 2 - 3 & -3 + 5 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.
**Step:** Check with the formula: $\det(A) = 2 - 1 = 1$, so $A^{-1} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$, which agrees with $AB$.
