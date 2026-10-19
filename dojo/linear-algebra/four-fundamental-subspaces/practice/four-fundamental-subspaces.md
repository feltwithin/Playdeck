:: id=four-fundamental-subspaces-01 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec1
? For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Col}(A)$?

I. $\operatorname{Null}(A)$

II. $\operatorname{Null}(A^T)$

III. $\operatorname{Col}(A^T)$

1. I and III only
2. II only
3. III only
4. I only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$, and the other subspace of $\mathbb{R}^m$ is $\operatorname{Null}(A^T)$. These two are orthogonal complements, so statement II is true.
**Step:** $\operatorname{Null}(A)$ and $\operatorname{Col}(A^T)$ are subspaces of $\mathbb{R}^n$, a different space, so statements I and III are false. The answer is option 2.
**Step:** The reason behind the pair: if $A^T\mathbf{y} = \mathbf{0}$, then $\mathbf{y}$ has dot product $0$ with every row of $A^T$, which is every column of $A$.

---

:: id=four-fundamental-subspaces-02 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec1
? For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Null}(A)$?

I. $\operatorname{Col}(A)$

II. $\operatorname{Col}(A^T)$

III. $\operatorname{Null}(A^T)$

1. I only
2. III only
3. I and II only
4. II only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** $\operatorname{Null}(A)$ lives in $\mathbb{R}^n$. If $A\mathbf{x} = \mathbf{0}$, then $\mathbf{x}$ has dot product $0$ with each row of $A$, so $\mathbf{x}$ is orthogonal to the row space $\operatorname{Col}(A^T)$. Statement II is true.
**Step:** $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ are subspaces of $\mathbb{R}^m$, so statements I and III are false. The answer is option 4.
**Step:** In general the two subspaces that share a space are the only orthogonal pairs, because vectors from different spaces have no dot product.

---

:: id=four-fundamental-subspaces-03 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec1
? For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Col}(A^T)$?

I. $\operatorname{Null}(A)$

II. $\operatorname{Col}(A)$

III. $\operatorname{Null}(A^T)$

1. II and III only
2. III only
3. I only
4. II only
5. I and III only

**Correct:** 3

**Solution:**
**Step:** $\operatorname{Col}(A^T)$ is the row space of $A$, a subspace of $\mathbb{R}^n$. The other subspace of $\mathbb{R}^n$ is $\operatorname{Null}(A)$.
**Step:** A vector $\mathbf{x}$ in $\operatorname{Null}(A)$ has $A\mathbf{x} = \mathbf{0}$, so it has dot product $0$ with each row of $A$ and with every combination of rows. So statement I is true.
**Step:** $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ are in $\mathbb{R}^m$, so statements II and III are false. The answer is option 3.

---

:: id=four-fundamental-subspaces-04 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec1
? For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Null}(A^T)$?

I. $\operatorname{Null}(A)$

II. $\operatorname{Col}(A^T)$

III. $\operatorname{Col}(A)$

1. I and II only
2. II only
3. I only
4. III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** $\operatorname{Null}(A^T)$ is the left null space, a subspace of $\mathbb{R}^m$. The other subspace of $\mathbb{R}^m$ is $\operatorname{Col}(A)$.
**Step:** If $A^T\mathbf{y} = \mathbf{0}$, then $\mathbf{y}$ has dot product $0$ with each row of $A^T$. These rows are the columns of $A$, so $\mathbf{y}$ is orthogonal to $\operatorname{Col}(A)$ and statement III is true.
**Step:** $\operatorname{Null}(A)$ and $\operatorname{Col}(A^T)$ are in $\mathbb{R}^n$, so statements I and II are false. The answer is option 4.

---

:: id=four-fundamental-subspaces-05 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec1
? For all compatible matrices $X$ and $Y$, which of the following subspaces must be orthogonal to $\operatorname{Null}(XY)$?

I. $\operatorname{Null}(Y^T X^T)$

II. $\operatorname{Col}(XY)$

III. $\operatorname{Col}(Y^T X^T)$

1. I and III only
2. II only
3. III only
4. II and III only
5. I only

**Correct:** 3

**Solution:**
**Step:** Call the product $M = XY$. The transpose of a product reverses the order: $M^T = (XY)^T = Y^T X^T$. The null space $\operatorname{Null}(M)$ is orthogonal to the row space $\operatorname{Col}(M^T)$.
**Step:** Substituting $M^T = Y^T X^T$, the row space is $\operatorname{Col}(Y^T X^T)$. This is statement III, so III is true.
**Step:** $\operatorname{Null}(Y^T X^T)$ is $\operatorname{Null}(M^T)$ and $\operatorname{Col}(XY)$ is $\operatorname{Col}(M)$. Both are subspaces of the space $\operatorname{Col}(M)$ lives in, not of the space $\operatorname{Null}(M)$ lives in. So statements I and II are false and the answer is option 3.
**Step:** Check with sizes: if $X$ is $p \times m$ and $Y$ is $m \times n$, then $\operatorname{Null}(XY)$ and $\operatorname{Col}(Y^T X^T)$ are both in $\mathbb{R}^n$, while $\operatorname{Col}(XY)$ and $\operatorname{Null}(Y^T X^T)$ are both in $\mathbb{R}^p$.

---

:: id=four-fundamental-subspaces-06 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec1
? For all compatible matrices $X$ and $Y$, which of the following subspaces must be orthogonal to $\operatorname{Null}(Y^T X^T)$?

I. $\operatorname{Col}(XY)$

II. $\operatorname{Col}(Y^T X^T)$

III. $\operatorname{Null}(XY)$

1. II only
2. I and II only
3. III only
4. I only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Call the product $M = XY$, so $M^T = Y^T X^T$. The subspace in question is $\operatorname{Null}(M^T)$, the left null space of $M$.
**Step:** The left null space is orthogonal to the column space $\operatorname{Col}(M) = \operatorname{Col}(XY)$. This is statement I, so I is true.
**Step:** $\operatorname{Col}(Y^T X^T)$ and $\operatorname{Null}(XY)$ are the two subspaces of the other space, the one that $\operatorname{Null}(M)$ lives in. They are not in the same space as $\operatorname{Null}(M^T)$, so statements II and III are false. The answer is option 4.
**Step:** Check with sizes: if $X$ is $p \times m$ and $Y$ is $m \times n$, then $\operatorname{Null}(Y^T X^T)$ and $\operatorname{Col}(XY)$ are both in $\mathbb{R}^p$, while the other two are in $\mathbb{R}^n$.

---

:: id=four-fundamental-subspaces-07 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec1
? $A$ is a $5 \times 8$ matrix. The row space $\operatorname{Col}(A^T)$ is a subspace of $\mathbb{R}^k$. Find $k$.

**Answer:** 8

**Solution:**
**Step:** The columns of $A^T$ are the rows of $A$. A $5 \times 8$ matrix has rows with $8$ entries, so each column of $A^T$ is a vector in $\mathbb{R}^8$.
**Step:** The column space of $A^T$ is spanned by those vectors, so it lives in $\mathbb{R}^8$ and $k = 8$. 
**Step:** The number of rows, $5$, is the dimension of the other space. $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ live in $\mathbb{R}^5$.

---

:: id=four-fundamental-subspaces-08 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec1
? The null space of a matrix $A$ is $\operatorname{Null}(A) = \operatorname{Span}\{(-2, -1, 1)\}$, and $A$ has $3$ columns. The vector $(k, 3, 1)$ is in the row space of $A$. Find $k$.

**Answer:** -1

**Solution:**
**Step:** The row space $\operatorname{Col}(A^T)$ is orthogonal to $\operatorname{Null}(A)$. So $(k, 3, 1)$ has dot product $0$ with the vector $(-2, -1, 1)$ that spans the null space.
**Step:** Write out the dot product: $-2k + (-1)(3) + (1)(1) = 0$, that is $-2k - 3 + 1 = 0$.
**Step:** Solve: $-2k = 2$, so $k = -1$.
**Step:** Check with an example: the matrix $A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$ has this null space, and its row space contains $-1(1, 0, 2) + 3(0, 1, 1) = (-1, 3, 1)$.

---

:: id=four-fundamental-subspaces-09 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec2
? Let $A$ be an $m \times n$ matrix. What is the image of $\mathbb{R}^n$ under the action of $A$? Enter the number of the correct option.

Option 1: $\operatorname{Null}(A)$

Option 2: $\mathbb{R}^m$

Option 3: $\operatorname{Col}(A)$

Option 4: $\mathbf{0}$

Option 5: $\mathbb{R}^n$

**Answer:** 3

**Solution:**
**Step:** For $\mathbf{x}$ in $\mathbb{R}^n$, the product $A\mathbf{x} = x_1\mathbf{a}_1 + \dots + x_n\mathbf{a}_n$ is a combination of the columns of $A$.
**Step:** Every combination of the columns arises this way, and nothing else does. So the image of $\mathbb{R}^n$ is the span of the columns, which is $\operatorname{Col}(A)$.
**Step:** That is option 3. The image is not all of $\mathbb{R}^m$, because the columns may span only part of it.

---

:: id=four-fundamental-subspaces-10 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec2
? Let $A$ be an $m \times n$ matrix. What is the image of $\mathbb{R}^m$ under the action of $A^T$? Enter the number of the correct option.

Option 1: $\operatorname{Col}(A)$

Option 2: $\operatorname{Null}(A^T)$

Option 3: $\mathbb{R}^n$

Option 4: $\operatorname{Col}(A^T)$

Option 5: $\mathbf{0}$

**Answer:** 4

**Solution:**
**Step:** $A^T$ is an $n \times m$ matrix, so it accepts vectors of $\mathbb{R}^m$. For $\mathbf{y}$ in $\mathbb{R}^m$, $A^T\mathbf{y}$ is a combination of the columns of $A^T$.
**Step:** So the image of $\mathbb{R}^m$ is the span of the columns of $A^T$, which is $\operatorname{Col}(A^T)$, the row space of $A$.
**Step:** That is option 4. The set $\operatorname{Null}(A^T)$ in option 2 is the part of $\mathbb{R}^m$ that $A^T$ sends to $\mathbf{0}$, not the output.

---

:: id=four-fundamental-subspaces-11 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec2
? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Col}(A)$ under the action of $A^T$? Enter the number of the correct option.

Option 1: $\operatorname{Null}(A)$

Option 2: $\operatorname{Col}(A^T)$

Option 3: $\operatorname{Col}(A)$

Option 4: $\mathbf{0}$

Option 5: $\operatorname{Null}(A^T)$

**Answer:** 2

**Solution:**
**Step:** $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$, so $A^T$ accepts it. The image of all of $\mathbb{R}^m$ under $A^T$ is $\operatorname{Col}(A^T)$.
**Step:** $\mathbb{R}^m$ is made of $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$, and $A^T$ sends the second piece to $\mathbf{0}$. So $\operatorname{Col}(A)$ gives all of $\operatorname{Col}(A^T)$.
**Step:** That is option 2. Option 3 is wrong because $\operatorname{Col}(A)$ lives in $\mathbb{R}^m$, while the outputs of $A^T$ live in $\mathbb{R}^n$.

---

:: id=four-fundamental-subspaces-12 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec2
? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Col}(A^T)$ under the action of $A$? Enter the number of the correct option.

Option 1: $\operatorname{Col}(A)$

Option 2: $\operatorname{Col}(A^T)$

Option 3: $\mathbf{0}$

Option 4: $\operatorname{Null}(A^T)$

Option 5: $\operatorname{Null}(A)$

**Answer:** 1

**Solution:**
**Step:** $\operatorname{Col}(A^T)$ is a subspace of $\mathbb{R}^n$, so $A$ accepts it. The image of all of $\mathbb{R}^n$ under $A$ is $\operatorname{Col}(A)$.
**Step:** $\mathbb{R}^n$ is made of $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$, and $A$ sends the second piece to $\mathbf{0}$. So $\operatorname{Col}(A^T)$ gives all of $\operatorname{Col}(A)$.
**Step:** That is option 1. Option 3 would be the image of $\operatorname{Null}(A)$ instead, which is the piece $A$ sends to $\mathbf{0}$.

---

:: id=four-fundamental-subspaces-13 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec2
? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Null}(A)$ under the action of $A$? Enter the number of the correct option.

Option 1: $\operatorname{Col}(A)$

Option 2: $\operatorname{Col}(A^T)$

Option 3: $\operatorname{Null}(A^T)$

Option 4: $\mathbb{R}^m$

Option 5: $\{\mathbf{0}\}$

**Answer:** 5

**Solution:**
**Step:** A vector $\mathbf{x}$ is in $\operatorname{Null}(A)$ exactly when $A\mathbf{x} = \mathbf{0}$. This is the definition of the null space.
**Step:** So every vector of $\operatorname{Null}(A)$ goes to the zero vector, and the image is the set $\{\mathbf{0}\}$ with one element.
**Step:** That is option 5. No other option can be the image, since any of them would contain a nonzero vector.

---

:: id=four-fundamental-subspaces-14 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec2
? Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 6 \end{bmatrix}$. The vector $(5, k)$ is in the image of $\mathbb{R}^2$ under the action of $A$. Find $k$.

**Answer:** 15

**Solution:**
**Step:** The image of $\mathbb{R}^2$ under $A$ is $\operatorname{Col}(A)$, the span of the columns of $A$.
**Step:** The second column $(2, 6)$ is twice the first column $(1, 3)$, so $\operatorname{Col}(A) = \operatorname{Span}\{(1, 3)\}$. Every vector in the image is a multiple $t(1, 3)$.
**Step:** For the first entry to be $5$ we need $t = 5$, so the vector is $5(1, 3) = (5, 15)$ and $k = 15$.
**Step:** Check: $A\mathbf{x} = (5, 15)$ has the solution $\mathbf{x} = (5, 0)$.

---

:: id=four-fundamental-subspaces-15 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec2
? Let $A$ be a $6 \times 9$ matrix with $\dim\operatorname{Null}(A) = 7$. Find the dimension of the image of $\mathbb{R}^6$ under the action of $A^T$.

**Answer:** 2

**Solution:**
**Step:** The image of $\mathbb{R}^6$ under $A^T$ is $\operatorname{Col}(A^T)$, the row space of $A$. We need its dimension, which is the rank $r$.
**Step:** $A$ has $n = 9$ columns, so by rank-nullity $r + 7 = 9$ and $r = 2$.
**Step:** So the image has dimension $\dim\operatorname{Col}(A^T) = r = 2$.
**Step:** The number of rows, $6$, does not enter. It only bounds the rank, and $2 \le 6$ holds.

---

:: id=four-fundamental-subspaces-16 kp=four-fundamental-subspaces d=1 section=four-fundamental-subspaces-sec3
? Consider an $8 \times 5$ matrix $A$. If $\dim\operatorname{Col}(A) = 3$, then find $\dim\operatorname{Null}(A^T)$.

**Answer:** 5

**Solution:**
**Step:** The dimension of the column space is the rank, so $r = 3$. The matrix has $m = 8$ rows and $n = 5$ columns.
**Step:** The null space of $A^T$ lives in $\mathbb{R}^8$, so its dimension is the size of that space minus the rank: $\dim\operatorname{Null}(A^T) = m - r = 8 - 3 = 5$.
**Step:** Check: the rank $3$ is at most $\min(8, 5) = 5$, so the data are possible.

---

:: id=four-fundamental-subspaces-17 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec3
? Consider a $6 \times 9$ matrix $A$. If $\dim\operatorname{Null}(A^T) = 2$, then find $\dim\operatorname{Col}(A)$.

**Answer:** 4

**Solution:**
**Step:** $\dim\operatorname{Null}(A^T) = m - r$ and $A$ has $m = 6$ rows, so $6 - r = 2$.
**Step:** So the rank is $r = 4$, and $\dim\operatorname{Col}(A) = r = 4$.
**Step:** The $9$ columns are not needed here. They would only give $\dim\operatorname{Null}(A) = 9 - 4 = 5$.

---

:: id=four-fundamental-subspaces-18 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec3
? Consider a $9 \times 7$ matrix $A$. If $\dim\operatorname{Null}(A) = 4$, then find $\dim\operatorname{Col}(A^T)$.

**Answer:** 3

**Solution:**
**Step:** $\dim\operatorname{Null}(A) = n - r$ and $A$ has $n = 7$ columns, so $7 - r = 4$.
**Step:** So $r = 3$, and the row space has dimension $\dim\operatorname{Col}(A^T) = r = 3$. The row space and the column space always have the same dimension.
**Step:** Check: the rank $3$ is at most $\min(9, 7) = 7$, so such a matrix can exist.

---

:: id=four-fundamental-subspaces-19 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec3
? $A$ is a $7 \times n$ matrix with $\dim\operatorname{Null}(A^T) = 3$ and $\dim\operatorname{Null}(A) = 5$. Find $\operatorname{rank}(A)$.

**Answer:** 4

**Solution:**
**Step:** The matrix has $m = 7$ rows. The left null space has dimension $m - r$, so $7 - r = 3$.
**Step:** This gives $r = 4$ directly, so $\operatorname{rank}(A) = 4$.
**Step:** The number of columns is not given, but we can find it: $\dim\operatorname{Null}(A) = n - r$ gives $n - 4 = 5$, so $n = 9$. We did not need it for the rank.
**Step:** Check: $r = 4$ is below both $m = 7$ and $n = 9$, so a matrix like this can exist.

---

:: id=four-fundamental-subspaces-20 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec3
? $A$ is a $10 \times 14$ matrix. Find $\dim\operatorname{Col}(A^T) + \dim\operatorname{Null}(A)$.

**Answer:** 14

**Solution:**
**Step:** Let $r$ be the rank of $A$. The row space has dimension $r$, and the null space has dimension $n - r = 14 - r$.
**Step:** The sum is $r + (14 - r) = 14$, whatever the rank is. This is because $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$ are orthogonal complements in $\mathbb{R}^{14}$.
**Step:** The number of rows, $10$, is not used. It would matter for the pair $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$, whose dimensions add up to $10$.

---

:: id=four-fundamental-subspaces-21 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #72.** Let $A = \begin{bmatrix} 1 & 2 & 0 & 2 & 1 \\ -1 & -2 & 1 & 1 & 0 \\ 1 & 2 & -3 & -7 & -2 \end{bmatrix}$. Reduce $A$ to echelon form and find the dimensions of the four fundamental subspaces.

**Input:** $\dim\operatorname{Col}(A^T) =$
**Answer:** 2
**Input:** $\dim\operatorname{Col}(A) =$
**Answer:** 2
**Input:** $\dim\operatorname{Null}(A) =$
**Answer:** 3
**Input:** $\dim\operatorname{Null}(A^T) =$
**Answer:** 1

**Solution:**
**Step:** $A$ is $3 \times 5$, so $m = 3$ and $n = 5$. Reduce: $R_2 := R_2 + R_1$ gives $[0\ \ 0\ \ 1\ \ 3\ \ 1]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ -3\ \ -9\ \ -3]$.
**Step:** Then $R_3 := R_3 + 3R_2$ gives a zero row. The echelon form is $U = \begin{bmatrix} 1 & 2 & 0 & 2 & 1 \\ 0 & 0 & 1 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$, with pivots in columns $1$ and $3$, so the rank is $r = 2$.
**Step:** The row space and the column space both have dimension $r = 2$.
**Step:** $\dim\operatorname{Null}(A) = n - r = 5 - 2 = 3$ and $\dim\operatorname{Null}(A^T) = m - r = 3 - 2 = 1$.

---

:: id=four-fundamental-subspaces-22 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #68.** Let $A$ be a $4 \times 7$ matrix with rank $r = 3$. Find the dimensions of the following subspaces and the rank of $A^T$.

**Input:** $\dim\operatorname{Null}(A) =$
**Answer:** 4
**Input:** $\dim\operatorname{Col}(A^T) =$
**Answer:** 3
**Input:** $\operatorname{rank}(A^T) =$
**Answer:** 3
**Input:** $\dim\operatorname{Null}(A^T) =$
**Answer:** 1

**Solution:**
**Step:** The matrix has $m = 4$ rows and $n = 7$ columns, and rank $r = 3$. The null space of $A$ has dimension $n - r = 7 - 3 = 4$.
**Step:** The row space $\operatorname{Col}(A^T)$ has dimension $r = 3$. The rank of $A^T$ is the dimension of its column space, which is this same space, so $\operatorname{rank}(A^T) = 3$.
**Step:** The left null space has dimension $m - r = 4 - 3 = 1$.
**Step:** In general, for any rank $r$, the four answers are $7 - r$, $r$, $r$ and $4 - r$, and $r$ can be at most $4$.

---

:: id=four-fundamental-subspaces-23 kp=four-fundamental-subspaces d=2 section=four-fundamental-subspaces-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #73(d).** Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Find $\operatorname{rank}(A^T)$.

**Answer:** 2

**Solution:**
**Step:** The rank of $A^T$ equals the rank of $A$, so we can row reduce $A$ itself.
**Step:** $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5]$. The nonzero rows are row $1$ and this new row, with pivots in columns $1$ and $4$, and the zero row $R_2$ does not count. So $\operatorname{rank}(A) = 2$.
**Step:** Hence $\operatorname{rank}(A^T) = \operatorname{rank}(A) = 2$.

---

:: id=four-fundamental-subspaces-24 kp=four-fundamental-subspaces d=4 section=four-fundamental-subspaces-sec4
? Let $A = \begin{bmatrix} 1 & 2 & k \\ 2 & 4 & 6 \\ 1 & 2 & 3 \end{bmatrix}$. For which $k$ is $\dim\operatorname{Null}(A^T) = 2$?

**Answer:** 3

**Solution:**
**Step:** $A$ is $3 \times 3$, so $\dim\operatorname{Null}(A^T) = 3 - r$. The value $2$ means $r = 1$, so all rows must be multiples of one row.
**Step:** Rows $2$ and $3$ are $(2, 4, 6)$ and $(1, 2, 3)$, and $(2, 4, 6) = 2(1, 2, 3)$. So they span one line, and the rank is at least $1$.
**Step:** The rank is exactly $1$ when row $1$, $(1, 2, k)$, is also a multiple of $(1, 2, 3)$. Its first entry is $1$, so the multiple is $1$ and we need $k = 3$.
**Step:** For any other $k$, row $1$ is not in the line spanned by $(1, 2, 3)$, the rank is $2$, and $\dim\operatorname{Null}(A^T) = 1$.

---

:: id=four-fundamental-subspaces-25 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec5
? **From Algebra Exercise Sheet "Linear Algebra" #73(a).** Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$ and $\mathbf{b} = (b_1, b_2, b_3)$. The system $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $b_2$ satisfies a condition. Find the value of $b_2$.

**Input:** $b_2 =$
**Answer:** 0

**Solution:**
**Step:** The system is solvable exactly when $\mathbf{b}$ is orthogonal to every vector $\mathbf{y}$ of $\operatorname{Null}(A^T)$. The rank of $A$ is $2$, so $\dim\operatorname{Null}(A^T) = 3 - 2 = 1$.
**Step:** Row $2$ of $A$ is zero, so $\mathbf{y} = (0, 1, 0)$ satisfies $\mathbf{y}^T A = \mathbf{0}$. It spans the left null space.
**Step:** The condition $\mathbf{y} \cdot \mathbf{b} = 0$ reads $b_2 = 0$. 
**Step:** This matches the direct view. Row $2$ of $A$ is zero, so the second equation of the system reads $0 = b_2$, and it can only hold when $b_2 = 0$.

---

:: id=four-fundamental-subspaces-26 kp=four-fundamental-subspaces d=3 section=four-fundamental-subspaces-sec5
? Let $A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \\ 1 & 3 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = \mathbf{b}$ have a solution when $\mathbf{b} = (3, k, 1)$?

**Answer:** -2

**Solution:**
**Step:** $A$ has rank $2$ and $3$ rows, so $\operatorname{Null}(A^T)$ is one-dimensional. We need $\mathbf{y}$ with $y_1 + y_3 = 0$ (column $1$) and $2y_1 + y_2 + 3y_3 = 0$ (column $2$).
**Step:** The first equation gives $y_3 = -y_1$. Then $2y_1 + y_2 - 3y_1 = 0$ gives $y_2 = y_1$. Take $y_1 = 1$: $\mathbf{y} = (1, 1, -1)$.
**Step:** The system is solvable exactly when $\mathbf{y} \cdot \mathbf{b} = 0$: $3 + k - 1 = 0$, so $k = -2$.
**Step:** Check: $(3, -2, 1) = 7(1, 0, 1) - 2(2, 1, 3)$, a combination of the columns.

---

:: id=four-fundamental-subspaces-27 kp=four-fundamental-subspaces d=5 section=four-fundamental-subspaces-sec5
? Let $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 3 & 1 \end{bmatrix}$. The system $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (k, 2, k^2)$ has a solution for exactly two values of $k$. Find the positive one.

**Answer:** 2

**Solution:**
**Step:** Row $3$ is row $1$ plus row $2$, and rows $1$ and $2$ are independent, so $r = 2$. Then $\operatorname{Null}(A^T)$ is one-dimensional and the relation $R_1 + R_2 - R_3 = \mathbf{0}$ gives $\mathbf{y} = (1, 1, -1)$.
**Step:** The system is solvable exactly when $\mathbf{y} \cdot \mathbf{b} = 0$. Here that is $k + 2 - k^2 = 0$.
**Step:** Rearrange: $k^2 - k - 2 = 0$, which factors as $(k - 2)(k + 1) = 0$.
**Step:** The two values are $k = 2$ and $k = -1$, and the positive one is $k = 2$.
**Step:** Check with $k = 2$: $\mathbf{b} = (2, 2, 4) = -2(1, 0, 1) + 2(2, 1, 3)$, a combination of columns $1$ and $2$ of $A$.

---
