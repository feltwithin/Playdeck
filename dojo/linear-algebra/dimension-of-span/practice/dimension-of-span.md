:: id=dimension-of-span-01 kp=dimension-of-span d=1 section=dimension-of-span-sec1
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 5 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ -3 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The dimension of a span is the number of pivot columns of the matrix whose columns are the given vectors. That matrix is $\begin{bmatrix} 5 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & -3 \end{bmatrix}$.
**Step:** To read the pivots, put the zero row last. Swapping $R_2$ and $R_3$ gives the echelon form $\begin{bmatrix} 5 & 0 & 0 \\ 0 & 0 & -3 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in column $1$ and column $3$. Column $2$ is the zero vector, which never adds anything to a span. So the dimension is $2$.

---

:: id=dimension-of-span-02 kp=dimension-of-span d=1 section=dimension-of-span-sec1
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \end{bmatrix} \right\}$.

**Answer:** 0

**Solution:**
**Step:** The dimension is the number of pivot columns of the matrix whose columns are the vectors. Here the matrix is $\begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$.
**Step:** Every entry is zero, so no column has a pivot. A pivot is a non-zero entry that starts a row, and there are none.
**Step:** So the dimension is $0$. The span is just $\{\mathbf{0}\}$, whose basis is the empty set, and an empty basis has $0$ vectors.

---

:: id=dimension-of-span-03 kp=dimension-of-span d=2 section=dimension-of-span-sec2
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 3 \\ -1 \\ 2 \end{bmatrix}, \begin{bmatrix} -6 \\ 2 \\ -4 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The dimension equals the number of pivot columns of the matrix with these vectors as columns: $\begin{bmatrix} 3 & -6 & 0 \\ -1 & 2 & 1 \\ 2 & -4 & 1 \end{bmatrix}$. We reduce it.
**Step:** Use the $3$ in the top left. $R_2 := R_2 + \tfrac13 R_1$ gives $[0\ \ 0\ \ 1]$, and $R_3 := R_3 - \tfrac23 R_1$ gives $[0\ \ 0\ \ 1]$.
**Step:** Now rows $2$ and $3$ are equal, so $R_3 := R_3 - R_2$ gives a zero row. The echelon form is $\begin{bmatrix} 3 & -6 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$, so the dimension is $2$. Column $2$ has no pivot because the second vector is $-2$ times the first.

---

:: id=dimension-of-span-04 kp=dimension-of-span d=1 section=dimension-of-span-sec2
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 4 \\ -2 \end{bmatrix}, \begin{bmatrix} -6 \\ 3 \end{bmatrix} \right\}$.

**Answer:** 1

**Solution:**
**Step:** Put the vectors in as columns: $\begin{bmatrix} 4 & -6 \\ -2 & 3 \end{bmatrix}$. The dimension is the number of pivot columns after reducing.
**Step:** $R_2 := R_2 + \tfrac12 R_1$ gives $[0\ \ 0]$, since $-2 + 2 = 0$ and $3 - 3 = 0$. The echelon form is $\begin{bmatrix} 4 & -6 \\ 0 & 0 \end{bmatrix}$.
**Step:** Only column $1$ has a pivot, so the dimension is $1$. Geometrically, $(-6, 3) = -\tfrac32 (4, -2)$, so both vectors lie on the same line through the origin.

---

:: id=dimension-of-span-05 kp=dimension-of-span d=2 section=dimension-of-span-sec2
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix}, \begin{bmatrix} 3 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 5 \\ -2 \\ 5 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The dimension is the number of pivot columns of $\begin{bmatrix} 1 & 3 & 5 \\ -1 & 0 & -2 \\ 2 & 1 & 5 \end{bmatrix}$, so we reduce it to echelon form.
**Step:** Clear column $1$: $R_2 := R_2 + R_1$ gives $[0\ \ 3\ \ 3]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ -5\ \ -5]$.
**Step:** Use the $3$ in row $2$ as the pivot of column $2$. $R_3 := R_3 + \tfrac53 R_2$ gives $[0\ \ 0\ \ 0]$.
**Step:** There are pivots in columns $1$ and $2$ only, so the dimension is $2$. Check: $2(1, -1, 2) + (3, 0, 1) = (5, -2, 5)$, so the third vector is redundant.

---

:: id=dimension-of-span-06 kp=dimension-of-span d=2 section=dimension-of-span-sec1
? Let $\mathbf{v}_1, \mathbf{v}_2$ be linearly independent vectors, and suppose the vector $\mathbf{w}$ is a linear combination of $\mathbf{v}_1$ and $\mathbf{v}_2$. Which of the following statements are true?

I. $\mathbf{v}_1, \mathbf{v}_2$ form a basis of $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$.

II. $\dim\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\} = 2$.

III. $\dim\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\} = 3$.

1. I, II and III
2. I and III only
3. III only
4. I and II only
5. I only

**Correct:** 4

**Solution:**
**Step:** Recall that a basis of a span is a set of vectors that is independent and spans it, and the dimension is the number of vectors in any basis.
**Step:** Statement I is true. $\mathbf{v}_1, \mathbf{v}_2$ span $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$ by definition, and they are independent by assumption, so they are a basis.
**Step:** Statement II is true. That basis has two vectors, so the dimension is $2$.
**Step:** Statement III is false. Since $\mathbf{w}$ is already a combination of $\mathbf{v}_1$ and $\mathbf{v}_2$, it adds nothing to the span, so $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{w}\} = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$ and the dimension is still $2$.
**Step:** Only I and II are true: option 4.

---

:: id=dimension-of-span-07 kp=dimension-of-span d=3 section=dimension-of-span-sec1
? Let $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ be vectors in $\mathbb{R}^4$ with $\mathbf{v}_3 = \mathbf{v}_1 - 2\mathbf{v}_2$, and suppose $\mathbf{v}_1, \mathbf{v}_2$ are linearly independent. Which of the following statements are true?

I. $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ form a basis of their span.

II. $\dim\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = 2$.

III. $\mathbf{v}_1, \mathbf{v}_2$ form a basis of $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that a basis must be independent and must span. The dimension is the number of vectors in a basis.
**Step:** Since $\mathbf{v}_3 = \mathbf{v}_1 - 2\mathbf{v}_2$, the third vector lies in $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$. So $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\} = \operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2\}$.
**Step:** Statement I is false. The relation $\mathbf{v}_1 - 2\mathbf{v}_2 - \mathbf{v}_3 = \mathbf{0}$ shows $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3$ are dependent, so they cannot be a basis.
**Step:** Statement III is true: $\mathbf{v}_1, \mathbf{v}_2$ are independent and span the same space. A basis with two vectors means the dimension is $2$, so statement II is true as well.
**Step:** Only II and III are true: option 4. Check the trap in I: a spanning set is not a basis unless it is also independent.

---

:: id=dimension-of-span-08 kp=dimension-of-span d=3 section=dimension-of-span-sec2
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 0 \\ 2 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 1 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ -1 \\ 3 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The dimension is the number of pivot columns of the matrix whose columns are the four vectors. Here the matrix is $\begin{bmatrix} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & -1 \\ 2 & 1 & 3 & 3 \end{bmatrix}$, with $3$ rows and $4$ columns.
**Step:** Column $1$ already has a pivot in row $1$. Clear below it with $R_3 := R_3 - 2R_1$, which gives $[0\ \ 1\ \ 1\ \ -1]$.
**Step:** Column $2$ has a pivot $1$ in row $2$. Now $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 0]$, a zero row. The echelon form is $\begin{bmatrix} 1 & 0 & 1 & 2 \\ 0 & 1 & 1 & -1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $2$, so the dimension is $2$. Check: $\mathbf{v}_3 = \mathbf{v}_1 + \mathbf{v}_2$ and $\mathbf{v}_4 = 2\mathbf{v}_1 - \mathbf{v}_2$, so both extra vectors are combinations of the first two. Four vectors, but only a plane.

---

:: id=dimension-of-span-09 kp=dimension-of-span d=4 section=dimension-of-span-sec2
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \\ 1 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \\ 2 \end{bmatrix}, \begin{bmatrix} 1 \\ 3 \\ 1 \\ 3 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ -1 \\ 0 \end{bmatrix} \right\}$.

**Answer:** 3

**Solution:**
**Step:** The dimension is the number of pivot columns of $\begin{bmatrix} 1 & 0 & 1 & 2 \\ 2 & 1 & 3 & 1 \\ 0 & 1 & 1 & -1 \\ 1 & 2 & 3 & 0 \end{bmatrix}$, whose columns are the four vectors. There are four rows and four columns, so the dimension could be as large as $4$.
**Step:** Clear column $1$ using the $1$ in row $1$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1\ \ -3]$, and $R_4 := R_4 - R_1$ gives $[0\ \ 2\ \ 2\ \ -2]$. Row $3$ is $[0\ \ 1\ \ 1\ \ -1]$ already.
**Step:** Column $2$ has a pivot $1$ in row $2$. $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 2]$ and $R_4 := R_4 - 2R_2$ gives $[0\ \ 0\ \ 0\ \ 4]$.
**Step:** Column $3$ now has no non-zero entry below row $2$, so it has no pivot. Column $4$ has a pivot in row $3$. Finally $R_4 := R_4 - 2R_3$ gives a zero row, so the echelon form has rows $[1\ \ 0\ \ 1\ \ 2]$, $[0\ \ 1\ \ 1\ \ -3]$, $[0\ \ 0\ \ 0\ \ 2]$, $[0\ \ 0\ \ 0\ \ 0]$.
**Step:** The pivots are in columns $1$, $2$ and $4$, so the dimension is $3$. Check: the third vector is the sum of the first two, $(1, 2, 0, 1) + (0, 1, 1, 2) = (1, 3, 1, 3)$, so it is redundant. The pivot columns are the ones that are not combinations of the earlier ones.

---

:: id=dimension-of-span-10 kp=dimension-of-span d=4 section=dimension-of-span-sec1
? Let $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4$ be four vectors in $\mathbb{R}^3$. Which of the following statements must be true?

I. The vectors $\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4$ are linearly dependent.

II. $\dim\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\} \le 3$.

III. $\dim\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\} = 3$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Put the vectors in as columns. The matrix has $3$ rows and $4$ columns, and the dimension of the span is the number of pivot columns. Each row holds at most one pivot, so there are at most $3$ pivots.
**Step:** Statement II is true. The number of pivots is at most the number of rows, which is $3$.
**Step:** Statement I is true. There are $4$ columns but at most $3$ pivots, so at least one column has no pivot. A column with no pivot is a combination of the earlier ones, so the vectors are dependent.
**Step:** Statement III is false. The dimension is $3$ only if there is a pivot in every row. The vectors could all be multiples of one vector, and then the dimension is $1$, or even $0$ if they are all zero.
**Step:** So I and II must be true, and III only sometimes: option 3. The dimension is bounded by $\min(k, n) = \min(4, 3)$, but the bound is not always reached.

---

:: id=dimension-of-span-11 kp=dimension-of-span d=2 section=dimension-of-span-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #71(a).** Find the dimension of the subspace $H = \{ \mathbf{x} \in \mathbb{R}^4 : x_1 = 2x_4 \}$.

**Answer:** 3

**Solution:**
**Step:** A subspace described by equations is the null space of its coefficient matrix, and the dimension of a null space is the number of free variables. Write the condition as $x_1 - 2x_4 = 0$.
**Step:** The coefficient matrix is the single row $\begin{bmatrix} 1 & 0 & 0 & -2 \end{bmatrix}$. It is in echelon form, with one pivot in column $1$.
**Step:** So $x_1$ is the only basic variable. The variables $x_2$, $x_3$, $x_4$ are free, which is three of them. Hence $\dim(H) = 3$.

---

:: id=dimension-of-span-12 kp=dimension-of-span d=3 section=dimension-of-span-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #71(b).** Find the dimension of the subspace $H = \{ \mathbf{x} \in \mathbb{R}^4 : x_1 + x_2 + x_3 = 0 \text{ and } x_3 + x_4 = 0 \}$.

**Answer:** 2

**Solution:**
**Step:** The two conditions are linear equations, so $H$ is the null space of the matrix of their coefficients, and its dimension is the number of free variables.
**Step:** The coefficient matrix is $\begin{bmatrix} 1 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \end{bmatrix}$. It is already in echelon form.
**Step:** The pivots are in column $1$ (the $1$ in row $1$) and column $3$ (the $1$ in row $2$). So $x_1$ and $x_3$ are basic.
**Step:** The free variables are $x_2$ and $x_4$, so $\dim(H) = 2$. Check: two independent equations remove two dimensions from $\mathbb{R}^4$, and $4 - 2 = 2$.

---

:: id=dimension-of-span-13 kp=dimension-of-span d=3 section=dimension-of-span-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #71(c).** Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix}, \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The dimension is the number of pivot columns of the $4 \times 3$ matrix $\begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 1 & 3 & 4 \\ 1 & 4 & 5 \end{bmatrix}$, whose columns are the three vectors.
**Step:** Clear column $1$: subtracting $R_1$ from each other row gives rows $[0\ \ 1\ \ 1]$, $[0\ \ 2\ \ 2]$, $[0\ \ 3\ \ 3]$.
**Step:** Column $2$ has a pivot $1$ in row $2$. Then $R_3 := R_3 - 2R_2$ and $R_4 := R_4 - 3R_2$ both give zero rows. The echelon form is $\begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $2$, so the dimension is $2$. Check: the first two vectors add up to the third, $(1, 1, 1, 1) + (1, 2, 3, 4) = (2, 3, 4, 5)$.

---

:: id=dimension-of-span-14 kp=dimension-of-span d=3 section=dimension-of-span-sec2
? **From Algebra Exercise Sheet "Linear Algebra" #71(c).** Let $H = \operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 1 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \\ 3 \\ 4 \end{bmatrix}, \begin{bmatrix} 2 \\ 3 \\ 4 \\ 5 \end{bmatrix} \right\}$. Find a basis of $H$ made of the given vectors. Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 1 \\ 1 & 2 \\ 1 & 3 \\ 1 & 4 \end{pmatrix}

**Solution:**
**Step:** A basis of a span is given by the pivot columns of the matrix whose columns are the vectors, taken from the original matrix. The matrix is $\begin{bmatrix} 1 & 1 & 2 \\ 1 & 2 & 3 \\ 1 & 3 & 4 \\ 1 & 4 & 5 \end{bmatrix}$.
**Step:** Reducing, each row below row $1$ loses $R_1$, giving $[0\ \ 1\ \ 1]$, $[0\ \ 2\ \ 2]$, $[0\ \ 3\ \ 3]$. Rows $3$ and $4$ then become zero after subtracting multiples of row $2$.
**Step:** The pivots are in columns $1$ and $2$. Column $3$ has none: it is the sum of columns $1$ and $2$.
**Step:** So the basis is the first two vectors, $(1, 1, 1, 1)$ and $(1, 2, 3, 4)$, taken from the original matrix. This agrees with the dimension $2$.

---

:: id=dimension-of-span-15 kp=dimension-of-span d=4 section=dimension-of-span-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #71(a).** Find a basis of $H = \{ \mathbf{x} \in \mathbb{R}^4 : x_1 = 2x_4 \}$. Enter the basis vectors as the columns of one matrix, ordered by the free variables $x_2, x_3, x_4$.

**Answer:** \begin{pmatrix} 0 & 0 & 2 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** $H$ is the null space of $\begin{bmatrix} 1 & 0 & 0 & -2 \end{bmatrix}$. A basis of a null space has one vector for each free variable: set that variable to $1$, the other free variables to $0$, and solve for the basic variable.
**Step:** The pivot is in column $1$, so $x_1$ is basic and $x_2$, $x_3$, $x_4$ are free. The equation gives $x_1 = 2x_4$.
**Step:** For $x_2 = 1$, $x_3 = 0$, $x_4 = 0$ we get $x_1 = 0$, so the vector is $(0, 1, 0, 0)$. For $x_3 = 1$ the vector is $(0, 0, 1, 0)$.
**Step:** For $x_4 = 1$ we get $x_1 = 2$, so the vector is $(2, 0, 0, 1)$. These are the three columns, in the order of the free variables.
**Step:** Check: the basis has $3$ vectors, matching $\dim(H) = 3$, and each vector satisfies $x_1 = 2x_4$.
