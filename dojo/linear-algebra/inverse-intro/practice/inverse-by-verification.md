:: id=inverse-intro-01 kp=inverse-by-verification d=4 section=inverse-intro-sec4
? **From Algebra Exercise Sheet "Matrices" #14(a) (also "Linear Algebra" #18(a)).** Let $A$ be an invertible matrix. Which of the following shows that $A^T$ is invertible, with $(A^T)^{-1} = (A^{-1})^T$?

1. $(A^T)^{-1} = A^{-1}$, because transposing does not change an inverse, so no product has to be checked.
2. $A^T(A^{-1})^T = (AA^{-1})^T = I^T = I$, using $(XY)^T = X^TY^T$.
3. $A^T(A^{-1})^T = (A^{-1}A)^T = I^T = I$, and $(A^{-1})^TA^T = (AA^{-1})^T = I^T = I$.
4. $A^T(A^{-1})^T = A^TA^{-1} = I$, because $A^{-1}$ is its own transpose.
5. $A^T(A^{-1})^T = A\,A^{-1} = I$, because transposing a product does nothing.

**Correct:** 3

**Solution:**
**Step:** To show that $(A^{-1})^T$ is the inverse of $A^T$ we must show that the two products $A^T(A^{-1})^T$ and $(A^{-1})^TA^T$ are both $I$. The tool is the transpose law for products, $(XY)^T = Y^TX^T$: transposing a product **reverses the order** of the factors.
**Step:** Apply the law backwards to $A^T(A^{-1})^T$. The product has the form $Y^TX^T$ with $Y = A$ and $X = A^{-1}$, so it equals $(XY)^T = (A^{-1}A)^T$. Since $A^{-1}A = I$, this is $I^T = I$.
**Step:** Do the same for the other order. $(A^{-1})^TA^T$ has the form $Y^TX^T$ with $Y = A^{-1}$ and $X = A$, so it equals $(AA^{-1})^T = I^T = I$. Both products are $I$, so $A^T$ is invertible and its inverse is $(A^{-1})^T$. This is option 3.
**Step:** Why the others fail. Option 2 uses $(XY)^T = X^TY^T$, which is false because it forgets the order reversal. Option 4 claims $A^{-1}$ is its own transpose, which is false in general. Option 5 claims that transposing a product does nothing, which is false. Option 1 asserts the result without checking either product, so it shows nothing.

---

:: id=inverse-intro-02 kp=inverse-by-verification d=4 section=inverse-intro-sec4
? **From Algebra Exercise Sheet "Matrices" #14(b) (also "Linear Algebra" #18(b)).** Let $A$ and $B$ be invertible $n\times n$ matrices. Which of the following shows that $(AB)^{-1} = B^{-1}A^{-1}$?

1. $(AB)(A^{-1}B^{-1}) = (AA^{-1})(BB^{-1}) = I\cdot I = I$.
2. $(AB)(B^{-1}A^{-1}) = A\,B\,B^{-1}A^{-1} = B$, after cancelling $A$ with $A^{-1}$.
3. $(AB)(B^{-1}A^{-1}) = I$, because $AB = I$ and $B^{-1}A^{-1} = I$.
4. $(AB)^{-1} = A^{-1}B^{-1}$, because the inverse of a product is the product of the inverses, so nothing needs to be checked.
5. $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AA^{-1} = I$, and $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}B = I$.

**Correct:** 5

**Solution:**
**Step:** The inverse of $AB$ is the matrix $M$ with $(AB)M = M(AB) = I$. We test the candidate $M = B^{-1}A^{-1}$ in both orders. We may regroup factors with the associative law, but we may not swap them.
**Step:** First order: $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1}$. The middle pair $BB^{-1}$ is next to each other, so it collapses to $I$, leaving $AIA^{-1} = AA^{-1} = I$.
**Step:** Second order: $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B$. Now $A^{-1}A$ sits in the middle and collapses to $I$, leaving $B^{-1}B = I$. Both products are $I$, so $(AB)^{-1} = B^{-1}A^{-1}$. This is option 5.
**Step:** Why the others fail. Option 1 swaps $B$ and $A^{-1}$ in the middle, which is not allowed for matrices. Option 2 cancels $A$ with $A^{-1}$, but they are not neighbours. Option 3 says $AB = I$, which is not given. Option 4 states the result in the wrong order and checks nothing. Note the order reversal: $B^{-1}$ comes first.

---

:: id=inverse-intro-03 kp=inverse-by-verification d=2 section=inverse-intro-sec3
? **From Algebra Exercise Sheet "Matrices" #15(a) (also "Linear Algebra" #20).** Consider the statement: a $4\times 4$ matrix with a row of zeros is invertible. Which verdict and reason is correct?

1. True, because every square matrix has an inverse.
2. True, because zeros do not affect a matrix product.
3. False, because $AB$ would have a zero row for every $B$, while $I_4$ has no zero row.
4. False, because a matrix with a zero row is not square.
5. False, because the inverse of such a matrix would have to be the zero matrix.

**Correct:** 3

**Solution:**
**Step:** A matrix $A$ is invertible when some matrix $B$ satisfies $AB = BA = I_4$. We test whether a matrix with a zero row can ever satisfy that.
**Step:** Suppose row $i$ of $A$ is all zeros. Row $i$ of $AB$ is (row $i$ of $A$) times $B$, which is the zero row, whatever $B$ is. But every row of $I_4$ has a $1$ in it, so $AB = I_4$ is impossible. So the statement is false.
**Step:** The other options. Option 1 is false: square matrices can be singular. Option 2 is false for products, because a zero row has a real effect, it forces a zero row in the product. Option 4 is wrong: the matrix is $4\times 4$, so it is square. Option 5 gives a wrong reason, since the zero matrix times $A$ is not $I_4$ either. The reason is option 3.

---

:: id=inverse-intro-04 kp=inverse-by-verification d=2 section=inverse-intro-sec4
? **From Algebra Exercise Sheet "Matrices" #15(b) (also "Linear Algebra" #20).** Consider the statement: if $A$ is invertible, then $A^{-1}$ is invertible. Which verdict and reason is correct?

1. False, because an inverse cannot itself be inverted.
2. True, because $A$ is the inverse of $A^{-1}$ when $A$ has an inverse.
3. True, because $A^{-1} = A$.
4. False, because $A^{-1}$ is not square.
5. True, but only when $A$ is symmetric.

**Correct:** 2

**Solution:**
**Step:** The definition says $B$ is the inverse of $A$ when $AB = BA = I$. This condition is symmetric in $A$ and $B$: if it holds for the pair $(A, B)$, it holds for the pair $(B, A)$.
**Step:** Apply it to $B = A^{-1}$. We know $AA^{-1} = A^{-1}A = I$, and read from the point of view of $A^{-1}$, this says that $A$ is a matrix whose product with $A^{-1}$ is $I$ in both orders. So $A$ is the inverse of $A^{-1}$ and $A^{-1}$ is invertible, with $(A^{-1})^{-1} = A$. The statement is true, option 2.
**Step:** The others. Option 1 is false, because nothing stops an inverse from having an inverse. Option 3 is false in general, for instance $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ has $A^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix} \ne A$. Option 4 is false since $A^{-1}$ has the same size as $A$. Option 5 adds a condition that is not needed.

---

:: id=inverse-intro-05 kp=inverse-by-verification d=4 section=inverse-intro-sec4
? **From Algebra Exercise Sheet "Matrices" #15(c) (also "Linear Algebra" #20).** Consider the statement: if $A^T$ is invertible, then $A$ is invertible. Which verdict and reason is correct?

1. False, because a matrix with a zero row has an invertible transpose.
2. True, because $A^T = A$ for every matrix.
3. False, because $A$ might not be square.
4. True, because $A^T$ and $A$ always have the same inverse.
5. True, because $A = (A^T)^T$ and the transpose of an invertible matrix is invertible.

**Correct:** 5

**Solution:**
**Step:** We are told that $A^T$ is invertible. The fact we can use is: the transpose of an invertible matrix is invertible, because if $M$ is invertible then $M^T(M^{-1})^T = (M^{-1}M)^T = I$ and the other order works in the same way.
**Step:** Apply this fact to $M = A^T$, which is invertible by assumption. Then $M^T = (A^T)^T$ is invertible. But transposing twice gives back the original matrix, $(A^T)^T = A$, so $A$ is invertible. The statement is true, and the reason is option 5.
**Step:** Why the others fail. Option 1 is false: a zero row in $A$ becomes a zero column in $A^T$, which also rules out an inverse. Option 2 is false, since $A^T = A$ only for symmetric matrices. Option 3 is false, because $A^T$ invertible means $A^T$ is square, and then so is $A$. Option 4 is false: the inverse of $A^T$ is $(A^{-1})^T$, not $A^{-1}$.
**Step:** The same result can be reached from the definition. If $C$ is the inverse of $A^T$, then $A^TC = CA^T = I$. Transposing everything gives $C^TA = AC^T = I$, so $C^T$ is the inverse of $A$.

---

:: id=inverse-intro-06 kp=inverse-by-verification d=3 section=inverse-intro-sec4
? **From Algebra Final Exam WS20/21 Q1.** Consider the statement: the transpose of an invertible matrix is invertible. Which verdict and reason is correct?

1. False, because transposing can turn a square matrix into a non-square matrix.
2. True, because $A^T = A^{-1}$.
3. False, because $A^TA$ is not $I$ in general, so $A^T$ has no inverse.
4. True, because $A^T(A^{-1})^T = (A^{-1}A)^T = I^T = I$.
5. False, because $(A^T)^{-1}$ would have to equal $A^{-1}$, which fails in general.

**Correct:** 4

**Solution:**
**Step:** Suppose $A$ is invertible, so $AA^{-1} = A^{-1}A = I$. We look for an inverse of $A^T$, and the natural candidate is $(A^{-1})^T$. We use the transpose law $(XY)^T = Y^TX^T$.
**Step:** Compute $A^T(A^{-1})^T$. Reading the law backwards, this is $(A^{-1}A)^T = I^T = I$. In the other order, $(A^{-1})^TA^T = (AA^{-1})^T = I^T = I$. Both products are $I$, so $A^T$ is invertible and the statement is true.
**Step:** A quick numerical check: for $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}$ we have $A^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$, and $A^T = \begin{bmatrix} 1 & 0 \\ 1 & 1 \end{bmatrix}$ times $(A^{-1})^T = \begin{bmatrix} 1 & 0 \\ -1 & 1 \end{bmatrix}$ gives $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.
**Step:** Option 4 is exactly this argument. Option 1 is wrong because transposing a square matrix gives a square matrix. Option 2 is false in general, since $A^T = A^{-1}$ holds only for special matrices. Option 3 only says $A^TA \ne I$, but an inverse does not have to be $A$ itself. Option 5 mistakes which matrix is the inverse: it is $(A^{-1})^T$, and the true statement is that it exists.

---

:: id=inverse-intro-07 kp=inverse-by-verification d=1 section=inverse-intro-sec1
? Consider the matrices

$$X = \begin{bmatrix} 2 & 5 \\ 1 & 3 \end{bmatrix}, \quad Y = \begin{bmatrix} 3 & -5 \\ -1 & 2 \end{bmatrix}, \quad Z = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}.$$

Which of the following statements are true?

I. $XZ = ZX = I_2$.

II. $XY = YX = I_2$.

III. $Y = X^{-1}$.

1. None
2. I only
3. II only
4. II and III only
5. I and III only

**Correct:** 4

**Solution:**
**Step:** $B$ is the inverse of $A$ exactly when $AB = BA = I_2$. So each statement is tested by multiplying in both orders and comparing with $I_2$.
**Step:** Statement I: $XZ = \begin{bmatrix} 6+5 & 10+10 \\ 3+3 & 5+6 \end{bmatrix} = \begin{bmatrix} 11 & 20 \\ 6 & 11 \end{bmatrix}$, which is not $I_2$. So I is false.
**Step:** Statement II: $XY = \begin{bmatrix} 6-5 & -10+10 \\ 3-3 & -5+6 \end{bmatrix} = I_2$ and $YX = \begin{bmatrix} 6-5 & 15-15 \\ -2+2 & -5+6 \end{bmatrix} = I_2$. So II is true.
**Step:** Statement III says $Y = X^{-1}$, which is what II shows. III is true. II and III are true, so the answer is option 4.

---

:: id=inverse-intro-08 kp=inverse-by-verification d=1 section=inverse-intro-sec1
? Consider the matrices

$$A = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} -1 & 0 \\ -2 & -1 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 0 \\ -2 & 1 \end{bmatrix}.$$

Which of the following statements are true?

I. $AB = BA = I_2$.

II. $AC = CA = I_2$.

III. $B = A^{-1}$.

1. I only
2. None
3. III only
4. I and III only
5. II only

**Correct:** 5

**Solution:**
**Step:** The matrix $M$ is the inverse of $A$ exactly when $AM = MA = I_2$, so we multiply in both orders. Statement I: $AB = \begin{bmatrix} -1 & 0 \\ -2-2 & -1 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ -4 & -1 \end{bmatrix}$, which is not $I_2$. So I is false.
**Step:** Statement II: $AC = \begin{bmatrix} 1 & 0 \\ 2-2 & 1 \end{bmatrix} = I_2$ and $CA = \begin{bmatrix} 1 & 0 \\ -2+2 & 1 \end{bmatrix} = I_2$. So II is true.
**Step:** Statement III says $B = A^{-1}$. Since $AB \ne I_2$ by the work for I, $B$ is not the inverse. III is false. Only II is true, which is option 5. Note that $B = -A$ is a tempting guess, but a sign change does not invert a matrix.

---

:: id=inverse-intro-09 kp=inverse-by-verification d=2 section=inverse-intro-sec2
? Consider the matrices

$$P = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 1 \\ 1 & 2 & 2 \end{bmatrix}, \quad Q = \begin{bmatrix} 0 & -2 & 1 \\ 1 & 1 & -1 \\ -1 & 0 & 1 \end{bmatrix}, \quad R = \begin{bmatrix} 0 & -2 & 1 \\ 1 & 1 & 1 \\ -1 & 0 & 1 \end{bmatrix}.$$

Which of the following statements are true?

I. $PR = RP = I_3$.

II. $PQ = QP = I_3$.

III. $R = P^{-1}$.

1. None
2. I only
3. II only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** $M$ is the inverse of $P$ when $PM = MP = I_3$. We compute the products row by row: row $i$ of $PM$ is the combination of the rows of $M$ with the entries of row $i$ of $P$ as weights.
**Step:** Statement II. Row $1$ of $PQ$ is $1(0,-2,1) + 2(1,1,-1) + 1(-1,0,1) = (1,0,0)$. Row $2$ is $(1,1,-1) + (-1,0,1) = (0,1,0)$. Row $3$ is $(0,-2,1) + 2(1,1,-1) + 2(-1,0,1) = (0,0,1)$. So $PQ = I_3$. In the other order, row $1$ of $QP$ is $-2(0,1,1) + 1(1,2,2) = (1,0,0)$, row $2$ is $(1,2,1) + (0,1,1) - (1,2,2) = (0,1,0)$ and row $3$ is $-(1,2,1) + (1,2,2) = (0,0,1)$. So $QP = I_3$ and II is true.
**Step:** Statement I. $R$ differs from $Q$ in one entry only. Row $1$ of $PR$ is $1(0,-2,1) + 2(1,1,1) + 1(-1,0,1) = (1,0,4)$, which is not $(1,0,0)$. So $PR \ne I_3$ and I is false.
**Step:** Statement III says $R = P^{-1}$. Since $PR \ne I_3$, it is false. Only II is true, which is option 3. A single wrong entry is enough to break the identity.

---

:: id=inverse-intro-10 kp=inverse-by-verification d=3 section=inverse-intro-sec2
? Consider the matrices

$$A = \begin{bmatrix} 2 & 1 & 0 & 0 \\ 5 & 3 & 0 & 0 \\ 0 & 0 & 4 & 3 \\ 0 & 0 & 1 & 1 \end{bmatrix}, \quad B = \begin{bmatrix} 3 & -1 & 0 & 0 \\ -5 & 2 & 0 & 0 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & -1 & 4 \end{bmatrix}, \quad C = \begin{bmatrix} 3 & 1 & 0 & 0 \\ 5 & 2 & 0 & 0 \\ 0 & 0 & 1 & -3 \\ 0 & 0 & -1 & 4 \end{bmatrix}.$$

Which of the following statements are true?

I. $AB = BA = I_4$.

II. $AC = CA = I_4$.

III. $C = A^{-1}$.

1. II only
2. None
3. I only
4. I and III only
5. II and III only

**Correct:** 3

**Solution:**
**Step:** All three matrices are block diagonal: a $2\times 2$ block in the top left and another in the bottom right, with zeros elsewhere. Multiplying block diagonal matrices multiplies the blocks separately, so $AB = I_4$ exactly when each pair of blocks multiplies to $I_2$.
**Step:** Statement I, top left blocks: $\begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}\begin{bmatrix} 3 & -1 \\ -5 & 2 \end{bmatrix} = \begin{bmatrix} 6-5 & -2+2 \\ 15-15 & -5+6 \end{bmatrix} = I_2$, and the product in the other order is also $I_2$. Bottom right blocks: $\begin{bmatrix} 4 & 3 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} 1 & -3 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} 4-3 & -12+12 \\ 1-1 & -3+4 \end{bmatrix} = I_2$, and again the other order gives $I_2$. So $AB = BA = I_4$ and I is true.
**Step:** Statement II. $C$ has the same bottom right block as $B$, but its top left block is $\begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix}$. Then $\begin{bmatrix} 2 & 1 \\ 5 & 3 \end{bmatrix}\begin{bmatrix} 3 & 1 \\ 5 & 2 \end{bmatrix} = \begin{bmatrix} 11 & 4 \\ 30 & 11 \end{bmatrix}$, which is not $I_2$. So $AC \ne I_4$ and II is false.
**Step:** Statement III says $C = A^{-1}$, which would need $AC = I_4$. It does not hold, so III is false. Only I is true, which is option 3.
