:: id=rank-nullity-01 kp=rank-nullity d=1 section=rank-nullity-sec1
? Consider a $5 \times 9$ matrix $A$. If $\operatorname{rank}(A) = 4$, then find $\operatorname{nullity}(A)$.

**Answer:** 5

**Solution:**
**Step:** The rank-nullity theorem says that for a matrix with $n$ columns, $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$. Every column is either a pivot column (counted by the rank) or a non-pivot column (counted by the nullity).
**Step:** A $5 \times 9$ matrix has $9$ columns, so $n = 9$. Then $4 + \operatorname{nullity}(A) = 9$, and $\operatorname{nullity}(A) = 9 - 4 = 5$.
**Step:** The $5$ rows were not needed. They only tell us the rank is at most $5$, and $4 \le 5$.

---

:: id=rank-nullity-02 kp=rank-nullity d=1 section=rank-nullity-sec1
? Consider a $4 \times 9$ matrix $A$. If $\operatorname{nullity}(A) = 6$, then find $\operatorname{rank}(A)$.

**Answer:** 3

**Solution:**
**Step:** The rank-nullity theorem says $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, where $n$ is the number of columns of $A$.
**Step:** The matrix has $9$ columns, so $\operatorname{rank}(A) + 6 = 9$, which gives $\operatorname{rank}(A) = 9 - 6 = 3$.
**Step:** Check: the rank cannot exceed the number of rows, $4$, and $3 \le 4$, so the data are consistent. A rank of $9 - 0 = 9$ would not be possible for a matrix with only $4$ rows.

---

:: id=rank-nullity-03 kp=rank-nullity d=2 section=rank-nullity-sec1
? A $7 \times 5$ matrix $A$ has $\operatorname{rank}(A) = 2$. Find $\operatorname{nullity}(A)$.

**Answer:** 3

**Solution:**
**Step:** The rank-nullity theorem is $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, and $n$ counts the columns. Here the matrix is $7 \times 5$, so it has $7$ rows and $n = 5$ columns.
**Step:** So $2 + \operatorname{nullity}(A) = 5$, and $\operatorname{nullity}(A) = 5 - 2 = 3$.
**Step:** A common slip is to subtract from $7$. The rows do not enter the theorem. The nullity counts free variables, and there is one variable for each column.

---

:: id=rank-nullity-04 kp=rank-nullity d=3 section=rank-nullity-sec1
? An $m \times 12$ matrix $A$ has $\operatorname{rank}(A) = \operatorname{nullity}(A)$. Find $\operatorname{rank}(A)$.

**Answer:** 6

**Solution:**
**Step:** The rank-nullity theorem gives $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$. A matrix of size $m \times 12$ has $n = 12$ columns, whatever $m$ is.
**Step:** Call the common value of the rank and the nullity $r$. Then $r + r = 12$.
**Step:** Solve: $2r = 12$, so $r = 6$. The rank is $6$ and the nullity is also $6$.
**Step:** Check: $6 + 6 = 12$. The number of rows $m$ must be at least $6$, since the rank cannot exceed it, but the question does not need $m$.

---

:: id=rank-nullity-05 kp=rank-nullity d=2 section=rank-nullity-sec2
? Let $A$ be a $6 \times 8$ matrix. The set $\{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3, \mathbf{u}_4, \mathbf{u}_5\}$ is a basis of $\operatorname{Col}(A)$. Find $\dim\operatorname{Null}(A)$.

**Answer:** 3

**Solution:**
**Step:** The rank of $A$ is the dimension of its column space. A basis of $\operatorname{Col}(A)$ with $5$ vectors means $\operatorname{rank}(A) = 5$.
**Step:** The matrix is $6 \times 8$, so it has $n = 8$ columns. By the rank-nullity theorem, $5 + \dim\operatorname{Null}(A) = 8$.
**Step:** So $\dim\operatorname{Null}(A) = 8 - 5 = 3$. The basis vectors live in $\mathbb{R}^6$, but only their number matters here.

---

:: id=rank-nullity-06 kp=rank-nullity d=2 section=rank-nullity-sec2
? Find $\operatorname{rank}(A)$, given that

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_1 \\ -2x_1 \\ 0 \\ 3x_1 \end{bmatrix} \;\middle|\; x_1 \in \mathbb{R} \right\}.$$

**Answer:** 3

**Solution:**
**Step:** The rank-nullity theorem is $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$. We need $n$ and the nullity, and both can be read from the description of the null space.
**Step:** The vectors of $\operatorname{Null}(A)$ have $4$ components, so $A$ has $n = 4$ columns. The null space is $x_1(1, -2, 0, 3)$, which is the span of one nonzero vector, so $\operatorname{nullity}(A) = 1$.
**Step:** Then $\operatorname{rank}(A) + 1 = 4$, so $\operatorname{rank}(A) = 3$.

---

:: id=rank-nullity-07 kp=rank-nullity d=3 section=rank-nullity-sec2
? Find $\operatorname{rank}(A)$, given that

$$\operatorname{Null}(A) = \left\{ \begin{bmatrix} x_1 \\ x_2 \\ -x_1 \\ x_3 \\ x_1 + x_2 \end{bmatrix} \;\middle|\; x_1, x_2, x_3 \in \mathbb{R} \right\}.$$

**Answer:** 2

**Solution:**
**Step:** The vectors of the null space have $5$ components, so $A$ has $n = 5$ columns. We still need the nullity, which is the number of independent vectors needed to build the null space.
**Step:** Split the description by the free parameters:

$$x_1 \begin{bmatrix} 1 \\ 0 \\ -1 \\ 0 \\ 1 \end{bmatrix} + x_2 \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \\ 1 \end{bmatrix} + x_3 \begin{bmatrix} 0 \\ 0 \\ 0 \\ 1 \\ 0 \end{bmatrix}.$$

**Step:** These three vectors are independent. Position $1$ is nonzero only in the first vector, position $2$ only in the second and position $4$ only in the third, so a combination can be $\mathbf{0}$ only when all three coefficients are $0$. So $\operatorname{nullity}(A) = 3$.
**Step:** By the theorem, $\operatorname{rank}(A) + 3 = 5$, so $\operatorname{rank}(A) = 2$.

---

:: id=rank-nullity-08 kp=rank-nullity d=3 section=rank-nullity-sec2
? Let $A$ be a $5 \times 6$ matrix. A basis of $\operatorname{Null}(A)$ has $2$ vectors. Find $\operatorname{rank}(A)$.

**Answer:** 4

**Solution:**
**Step:** A basis of $\operatorname{Null}(A)$ with $2$ vectors means $\operatorname{nullity}(A) = 2$. The rank-nullity theorem is $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$.
**Step:** The matrix is $5 \times 6$, so it has $n = 6$ columns.
**Step:** Substitute: $\operatorname{rank}(A) + 2 = 6$, and $\operatorname{rank}(A) = 4$.
**Step:** Check: the rank $4$ is at most the number of rows, $5$, so such a matrix can exist. Its column space is a $4$-dimensional subspace of $\mathbb{R}^5$.

---

:: id=rank-nullity-09 kp=rank-nullity d=2 section=rank-nullity-sec3
? Which of the following statements are true, given that $A$ is a $4 \times 4$ matrix with $2$ pivot columns?

I. $\operatorname{nullity}(A) = 2$

II. $\operatorname{rank}(A) = 2$

III. $A$ is invertible

1. II and III only
2. I and II only
3. I only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The rank is the number of pivot columns, so $\operatorname{rank}(A) = 2$ and statement II is true.
**Step:** $A$ has $4$ columns, so by the rank-nullity theorem $\operatorname{nullity}(A) = 4 - 2 = 2$, and statement I is true.
**Step:** A square matrix is invertible only when its nullity is $0$. Here the nullity is $2$, so statement III is false. So I and II are true: option 2.

---

:: id=rank-nullity-10 kp=rank-nullity d=3 section=rank-nullity-sec3
? Which of the following statements are true, given that $A$ is a $5 \times 5$ matrix and

$$\operatorname{Null}(A) = \operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 1 \\ -1 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 0 \\ 0 \\ 4 \end{bmatrix} \right\}?$$

I. The number of non-pivot columns of $A$ is $3$

II. $\operatorname{Col}(A) = \mathbb{R}^5$

III. $\operatorname{rank}(A) = 3$

1. None
2. II only
3. III only
4. I and II only
5. I only

**Correct:** 5

**Solution:**
**Step:** The three spanning vectors are independent, because each has a nonzero entry in a position where the others have none. So $\operatorname{nullity}(A) = 3$. The nullity is the number of non-pivot columns, so statement I is true.
**Step:** $A$ has $5$ columns, so $\operatorname{rank}(A) = 5 - 3 = 2$.
**Step:** Statement III says the rank is $3$, so it is false.
**Step:** $\operatorname{Col}(A)$ has dimension $2$, but $\mathbb{R}^5$ has dimension $5$, so $\operatorname{Col}(A) \ne \mathbb{R}^5$ and statement II is false. Only I is true: option 5.

---

:: id=rank-nullity-11 kp=rank-nullity d=2 section=rank-nullity-sec1
? A matrix $A$ has $\operatorname{rank}(A) = 5$ and $\operatorname{nullity}(A) = 3$. Find the number of columns of $A$.

**Answer:** 8

**Solution:**
**Step:** The rank-nullity theorem is $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, where $n$ is the number of columns. Here both numbers on the left are known, so $n$ is their sum.
**Step:** $n = 5 + 3 = 8$, so $A$ has $8$ columns. Five of them are pivot columns and three are non-pivot columns.
**Step:** The number of rows is not determined: any matrix with at least $5$ rows and $8$ columns could have this rank and nullity.

---

:: id=rank-nullity-12 kp=rank-nullity d=4 section=rank-nullity-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #49(a).** Let $A$ be an $m \times n$ matrix with $\operatorname{rank}(A) = r$. Suppose that $A\mathbf{x} = \mathbf{b}$ has no solution for some $\mathbf{b}$ in $\mathbb{R}^m$. Which relation is guaranteed?

1. $r = m < n$
2. $r = n < m$
3. $r = m = n$
4. $r < m$
5. $r < n$

**Correct:** 4

**Solution:**
**Step:** $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col}(A)$, and $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$ of dimension $r$. A $\mathbf{b}$ with no solution is a vector of $\mathbb{R}^m$ that is outside $\operatorname{Col}(A)$.
**Step:** So $\operatorname{Col}(A) \ne \mathbb{R}^m$, and its dimension is smaller than the dimension of $\mathbb{R}^m$.
**Step:** That means $r < m$, which is option 4.
**Step:** Option 5 does not follow. A $4 \times 2$ matrix of rank $2$ has $r = n$, and still misses most $\mathbf{b}$ in $\mathbb{R}^4$. Options 1, 2 and 3 each add conditions that this fact alone does not give.

---

:: id=rank-nullity-13 kp=rank-nullity d=4 section=rank-nullity-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #49(b).** Let $A$ be an $m \times n$ matrix with $\operatorname{rank}(A) = r$. Suppose that $A\mathbf{x} = \mathbf{b}$ has infinitely many solutions for every $\mathbf{b}$ in $\mathbb{R}^m$. Which relation is guaranteed?

1. $r = n < m$
2. $r < m$ and $r < n$
3. $r = m = n$
4. $r < m$ and $r = n$
5. $r = m < n$

**Correct:** 5

**Solution:**
**Step:** "A solution for every $\mathbf{b}$" means $\operatorname{Col}(A) = \mathbb{R}^m$, so the rank equals the number of rows: $r = m$.
**Step:** "Infinitely many solutions" means $\operatorname{Null}(A)$ contains nonzero vectors, because two solutions of the same system differ by a null-space vector. So $\operatorname{nullity}(A) = n - r > 0$, which gives $r < n$.
**Step:** Together, $r = m$ and $r < n$ give $r = m < n$, which is option 5.
**Step:** The other options each say that $r < m$, or that $r = n$, and both are ruled out by the two facts above.

---

:: id=rank-nullity-14 kp=rank-nullity d=4 section=rank-nullity-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #49(c).** Let $A$ be an $m \times n$ matrix with $\operatorname{rank}(A) = r$. Suppose that $A\mathbf{x} = \mathbf{b}$ has exactly one solution for some $\mathbf{b}$, and no solution for other $\mathbf{b}$. Which relation is guaranteed?

1. $r = m < n$
2. $r = m = n$
3. $r < m$ and $r < n$
4. $r < n < m$
5. $r = n < m$

**Correct:** 5

**Solution:**
**Step:** "Exactly one solution" for one $\mathbf{b}$ means $\operatorname{Null}(A) = \{\mathbf{0}\}$, since another solution would be a shifted copy by a null-space vector. So $\operatorname{nullity}(A) = 0$, and by rank-nullity $r = n$.
**Step:** "No solution for other $\mathbf{b}$" means $\operatorname{Col}(A) \ne \mathbb{R}^m$, so $r < m$.
**Step:** Together, $r = n$ and $r < m$ give $r = n < m$, which is option 5.
**Step:** Example: a tall matrix with independent columns fits: for a $3 \times 2$ matrix of rank $2$, the solvable $\mathbf{b}$ form a plane inside $\mathbb{R}^3$.

---

:: id=rank-nullity-15 kp=rank-nullity d=4 section=rank-nullity-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #49(d).** Let $A$ be an $m \times n$ matrix with $\operatorname{rank}(A) = r$. Suppose that $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$ in $\mathbb{R}^m$. Which relation is guaranteed?

1. $r = m < n$
2. $r = n < m$
3. $r < m$ and $r < n$
4. $r < n = m$
5. $r = m = n$

**Correct:** 5

**Solution:**
**Step:** "A solution for every $\mathbf{b}$" means $\operatorname{Col}(A) = \mathbb{R}^m$, so $r = m$.
**Step:** "Exactly one solution" means $\operatorname{nullity}(A) = 0$, so by the rank-nullity theorem $r = n$.
**Step:** Both hold, so $r = m = n$, which is option 5.
**Step:** The matrix is square, and $A\mathbf{x} = \mathbf{b}$ has one solution for every $\mathbf{b}$. This is exactly the situation of an invertible matrix.

---

:: id=rank-nullity-16 kp=rank-nullity d=3 section=rank-nullity-sec4
? Let $A$ be a $5 \times 8$ matrix with $\operatorname{rank}(A) = 5$. The system $A\mathbf{x} = \mathbf{b}$ is consistent. How many free parameters does its general solution have?

**Answer:** 3

**Solution:**
**Step:** The solutions of $A\mathbf{x} = \mathbf{b}$ form one particular solution plus the whole null space, so the number of free parameters equals $\operatorname{nullity}(A)$.
**Step:** $A$ has $8$ columns, so by the rank-nullity theorem $\operatorname{nullity}(A) = 8 - 5 = 3$.
**Step:** So the general solution has $3$ free parameters.
**Step:** Because the rank equals the number of rows, the system is consistent for every $\mathbf{b}$, not only for this one.

---

:: id=rank-nullity-17 kp=rank-nullity d=3 section=rank-nullity-sec1
? A square matrix $A$ has $\operatorname{rank}(A) = 6$ and $\operatorname{nullity}(A) = 2$. Find the number of rows of $A$.

**Answer:** 8

**Solution:**
**Step:** The rank-nullity theorem says $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, where $n$ is the number of columns of $A$.
**Step:** Substitute the two given numbers: $n = 6 + 2 = 8$, so $A$ has $8$ columns.
**Step:** A square matrix has as many rows as columns, so $A$ has $8$ rows.
**Step:** Without the word "square", the rows could not be found from the rank and the nullity, since the theorem counts only columns.

---

:: id=rank-nullity-18 kp=rank-nullity d=5 section=rank-nullity-sec3
? Which of the following statements are true, given that $A$ is a $6 \times 6$ matrix with $\operatorname{nullity}(A) = 1$?

I. $A$ is not invertible

II. $\operatorname{rank}(A) = 5$

III. $\operatorname{Col}(A) = \mathbb{R}^6$

1. I and II only
2. II only
3. I, II and III
4. III only
5. I only

**Correct:** 1

**Solution:**
**Step:** The key fact for a square matrix is this: $A$ is invertible only when $\operatorname{nullity}(A) = 0$, which is the same as $\operatorname{rank}(A) = n$.
**Step:** $A$ is square with $n = 6$ columns, and its nullity is $1$, not $0$. So $A$ is not invertible and statement I is true.
**Step:** By the rank-nullity theorem, $\operatorname{rank}(A) = 6 - 1 = 5$, so statement II is true.
**Step:** $\operatorname{Col}(A)$ has dimension $5$, and $\mathbb{R}^6$ has dimension $6$, so $\operatorname{Col}(A) \ne \mathbb{R}^6$ and statement III is false.
**Step:** So I and II are true and III is false: option 1.
