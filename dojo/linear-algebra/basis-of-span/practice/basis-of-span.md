:: id=basis-of-span-01 kp=basis-of-span d=1 section=basis-of-span-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #6(a) (also "Linear Algebra" #51).** Is $\{(1, 2, 0),\ (0, 1, -1)\}$ a basis of $\mathbb{R}^3$?

1. Yes, because the two vectors are linearly independent.
2. No, because two vectors cannot span $\mathbb{R}^3$.
3. No, because the two vectors are linearly dependent.
4. Yes, because any two vectors form a basis of $\mathbb{R}^3$.
5. No, because both vectors contain a zero entry.

**Correct:** 2

**Solution:**
**Step:** A basis of $\mathbb{R}^3$ must do two things: span $\mathbb{R}^3$ and be linearly independent. Failing either one is enough to say no.
**Step:** The two vectors are independent (neither is a multiple of the other), so independence is fine. But a matrix with two columns and three rows has at most two pivots, and it needs a pivot in every row to reach every vector of $\mathbb{R}^3$.
**Step:** So the span of the two vectors is only a plane, and it cannot be all of $\mathbb{R}^3$. Option 2 is the reason. Option 1 forgets the spanning half, and option 3 is false because they are independent.

---

:: id=basis-of-span-02 kp=basis-of-span d=2 section=basis-of-span-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #6(b) (also "Linear Algebra" #51).** Is $\{(1, 1, -1),\ (2, 3, 4),\ (4, 1, -1),\ (0, 1, -1)\}$ a basis of $\mathbb{R}^3$?

1. Yes, because the four vectors span $\mathbb{R}^3$.
2. No, because more than three vectors in $\mathbb{R}^3$ are always linearly dependent.
3. No, because the four vectors do not span $\mathbb{R}^3$.
4. Yes, because no two of the vectors are parallel.
5. No, because the vectors contain negative entries.

**Correct:** 2

**Solution:**
**Step:** Put the four vectors in the columns of a $3 \times 4$ matrix. A matrix with only three rows has at most three pivots, so at least one of its four columns has no pivot.
**Step:** A column without a pivot is a combination of the columns before it, so the four vectors are linearly dependent. A basis must be independent, so the answer is no. Option 2 is exactly this reason.
**Step:** The vectors do span $\mathbb{R}^3$ (for example the first, second and fourth are independent), which is why option 3 is false and option 1 is true as a statement but not enough: a basis also needs independence. Option 4 only checks pairs, and independence needs more than pairs.

---

:: id=basis-of-span-03 kp=basis-of-span d=3 section=basis-of-span-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #6(c) (also "Linear Algebra" #51).** Is $\{(1, 2, 2),\ (-1, 2, 1),\ (0, 8, 0)\}$ a basis of $\mathbb{R}^3$?

1. Yes, because the matrix of these columns has a pivot in every column.
2. No, because the third vector is a multiple of the first.
3. No, because the matrix of these columns has only two pivots.
4. Yes, because the three vectors have the same number of entries as the dimension of $\mathbb{R}^3$, regardless of independence.
5. No, because three vectors cannot form a basis of $\mathbb{R}^3$.

**Correct:** 1

**Solution:**
**Step:** Three vectors in $\mathbb{R}^3$ form a basis exactly when the square matrix with these columns has three pivots. Write the rows: $[1\ \ -1\ \ 0]$, $[2\ \ 2\ \ 8]$, $[2\ \ 1\ \ 0]$.
**Step:** Clear column $1$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 4\ \ 8]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ 3\ \ 0]$. Then $R_3 := R_3 - \tfrac{3}{4}R_2$ gives $[0\ \ 0\ \ -6]$.
**Step:** The pivots are $1$, $4$ and $-6$, one in each column, so the three vectors are independent. Three independent vectors in $\mathbb{R}^3$ also span it, so they are a basis: option 1.
**Step:** Option 2 and option 3 describe dependence that is not there. Option 4 ignores independence, and option 5 is false because three is exactly the right number for $\mathbb{R}^3$.

---

:: id=basis-of-span-04 kp=basis-of-span d=3 section=basis-of-span-sec3
? **From Algebra Exercise Sheet "Vector Spaces" #6(d) (also "Linear Algebra" #51).** Is $\{(1, 2, 2),\ (-1, 2, 1),\ (0, 8, 6)\}$ a basis of $\mathbb{R}^3$?

1. Yes, because there are three vectors in $\mathbb{R}^3$.
2. No, because the third vector is a combination of the first two.
3. No, because the vectors are not orthogonal to each other.
4. Yes, because no two of the vectors are parallel.
5. No, because the third vector is a multiple of the second.

**Correct:** 2

**Solution:**
**Step:** The rows of the matrix with these columns are $[1\ \ -1\ \ 0]$, $[2\ \ 2\ \ 8]$, $[2\ \ 1\ \ 6]$. Clear column $1$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 4\ \ 8]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ 3\ \ 6]$.
**Step:** Then $R_3 := R_3 - \tfrac{3}{4}R_2$ gives $[0\ \ 0\ \ 0]$, a row of zeros.
**Step:** There are only two pivots (columns $1$ and $2$), so the third column has no pivot and the third vector is redundant.
**Step:** Indeed $2(1, 2, 2) + 2(-1, 2, 1) = (0, 8, 6)$. The set is dependent, so it is not a basis: option 2. Option 5 is wrong because $(0, 8, 6)$ is not a multiple of $(-1, 2, 1)$ alone, and option 4 is why checking pairs is not enough.

---

:: id=basis-of-span-05 kp=basis-of-span d=2 section=basis-of-span-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #7(c) (also "Linear Algebra" #52(c)).** True or false: the two vectors $(1, 1, -1)$ and $(-1, -1, 1)$ span $\mathbb{R}^3$.

1. True, because there are two independent vectors.
2. True, because each vector has three entries.
3. False, because the second vector is $-1$ times the first, so the span is only a line.
4. False, because the two vectors are perpendicular.
5. False, because they span a plane through the origin.

**Correct:** 3

**Solution:**
**Step:** Compare the vectors entry by entry. $(-1, -1, 1) = -1 \cdot (1, 1, -1)$, so the second vector is a multiple of the first.
**Step:** The second vector is redundant, so $\operatorname{Span}\{(1, 1, -1), (-1, -1, 1)\} = \operatorname{Span}\{(1, 1, -1)\}$. A basis of this span is the single vector $(1, 1, -1)$, so the span is a line through the origin with dimension $1$.
**Step:** A line cannot be all of $\mathbb{R}^3$, so the statement is false: option 3. Option 5 overcounts: the span of one direction is a line, not a plane.

---

:: id=basis-of-span-06 kp=basis-of-span d=3 section=basis-of-span-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #7(e) (also "Linear Algebra" #52(e)).** True or false: $\mathbb{R}^3$ is spanned by the columns of a $3 \times 5$ echelon matrix with $2$ pivots.

1. True, because there are five columns and five vectors are enough to span $\mathbb{R}^3$.
2. True, because the echelon matrix has three rows.
3. False, because five vectors of $\mathbb{R}^3$ are always dependent.
4. False, because the pivot columns give a basis with only two vectors, so the span is a plane.
5. False, because the matrix is not square.

**Correct:** 4

**Solution:**
**Step:** The pivot columns of the matrix are the vectors we keep when we build a basis of the span of the columns. Two pivots means a basis with two vectors.
**Step:** The other three columns are combinations of the pivot columns, so they add nothing to the span.
**Step:** The span of all five columns therefore equals the span of the two pivot columns, a plane through the origin.
**Step:** To span $\mathbb{R}^3$ we would need three pivots, one in each row. With only two the last row is zero, so every column has third entry $0$ and the span sits inside a plane. The statement is false: option 4. Having many vectors (option 1) does not help if they are dependent.

---

:: id=basis-of-span-07 kp=basis-of-span d=4 section=basis-of-span-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #52(f).** True or false: the set of all vectors in $\mathbb{R}^3$ with positive entries spans $\mathbb{R}^3$.

1. True, because for any vector $\mathbf{v}$ we can write $\mathbf{v} = (\mathbf{v} + M\mathbf{u}) - M\mathbf{u}$ with $\mathbf{u} = (1, 1, 1)$ and $M$ large, and both vectors in brackets have positive entries.
2. True, because the vector $(0, 0, 0)$ has all entries non-negative.
3. False, because a combination of positive vectors can never have a negative entry.
4. False, because the set is not a subspace.
5. False, because the set has no basis.

**Correct:** 1

**Solution:**
**Step:** The span of a set is the set of all combinations, and combinations may use negative scalars. That is the key difference from adding positive vectors only.
**Step:** Take any $\mathbf{v}$ in $\mathbb{R}^3$, even one with negative entries, and let $\mathbf{u} = (1, 1, 1)$. For $M$ large enough, $\mathbf{v} + M\mathbf{u}$ has all entries positive, and $M\mathbf{u}$ clearly does too.
**Step:** Then $\mathbf{v} = 1 \cdot (\mathbf{v} + M\mathbf{u}) + (-1) \cdot (M\mathbf{u})$ is a combination of two vectors of the set, so $\mathbf{v}$ is in the span. Every vector of $\mathbb{R}^3$ is, so the statement is true: option 1.
**Step:** Option 3 forgets that a scalar can be negative. Option 4 is true about the set itself but irrelevant: the question is about its span, and a span is always a subspace.

---

:: id=basis-of-span-08 kp=basis-of-span d=2 section=basis-of-span-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #8(b) (also "Linear Algebra" #53).** Let $\mathbf{v}_1 = (1, 0, 0)$ and $\mathbf{v}_2 = (0, 1, 0)$, and let $H = \{(s, s, 0) : s \in \mathbb{R}\}$. Is $\{\mathbf{v}_1, \mathbf{v}_2\}$ a basis for $H$?

1. Yes, because both vectors have third entry $0$.
2. Yes, because the two vectors are linearly independent.
3. No, because the two vectors are linearly dependent.
4. No, because $\mathbf{v}_1$ is not in $H$, and a basis of $H$ must consist of vectors of $H$.
5. No, because $H$ has no basis.

**Correct:** 4

**Solution:**
**Step:** A basis of $H$ must be a set of vectors that lie in $H$, span $H$, and are independent. Vectors of $H$ have the form $(s, s, 0)$, so the first two entries are equal.
**Step:** $\mathbf{v}_1 = (1, 0, 0)$ has unequal first two entries, so it is not in $H$. The set fails at the first requirement.
**Step:** The two vectors are independent (option 2 is true as a fact) but they span the whole $xy$-plane, which is bigger than $H$. Independence alone does not make a basis, so the answer is no: option 4.

---

:: id=basis-of-span-09 kp=basis-of-span d=2 section=basis-of-span-sec1
? **From Algebra Exercise Sheet "Vector Spaces" #8(c) (also "Linear Algebra" #53).** Find a basis for $H = \{(s, s, 0) : s \in \mathbb{R}\}$. Enter the single basis vector, with first entry $1$, as a column.

**Answer:** \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}

**Solution:**
**Step:** Every vector of $H$ is $(s, s, 0) = s \cdot (1, 1, 0)$. So $H$ is the span of the single vector $(1, 1, 0)$.
**Step:** One non-zero vector is linearly independent, because it is not a multiple of anything earlier. So $\{(1, 1, 0)\}$ is independent and spans $H$.
**Step:** That makes $\{(1, 1, 0)\}$ a basis of $H$, and $H$ is a line through the origin with dimension $1$.

---

:: id=basis-of-span-10 kp=basis-of-span d=4 section=basis-of-span-sec2
? **From Algebra Exercise Sheet "Vector Spaces" #9(b) (also "Linear Algebra" #54(b)).** Let $\mathbf{v}_1 = (0, 2, -1)$, $\mathbf{v}_2 = (2, 2, 0)$ and $\mathbf{v}_3 = (6, 16, -5)$. Find a basis of $\operatorname{Span}\{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ using the pivot columns. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 0 & 2 \\ 2 & 2 \\ -1 & 0 \end{pmatrix}

**Solution:**
**Step:** Put the vectors in the columns: rows $[0\ \ 2\ \ 6]$, $[2\ \ 2\ \ 16]$, $[-1\ \ 0\ \ -5]$. Swap $R_1$ and $R_3$ so that the first pivot is non-zero, and scale: $[-1\ \ 0\ \ -5]$ becomes $[1\ \ 0\ \ 5]$ after multiplying by $-1$.
**Step:** The rows are now $[1\ \ 0\ \ 5]$, $[2\ \ 2\ \ 16]$, $[0\ \ 2\ \ 6]$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 2\ \ 6]$, and $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0]$.
**Step:** Only columns $1$ and $2$ have pivots, so $\mathbf{v}_3$ is redundant. Check: $5\mathbf{v}_1 + 3\mathbf{v}_2 = (6,\ 10 + 6,\ -5) = (6, 16, -5) = \mathbf{v}_3$ ✓.
**Step:** Take columns $1$ and $2$ of the original matrix, not the reduced one. The basis is $\{(0, 2, -1), (2, 2, 0)\}$, which are the columns of the matrix above. (Any two of the three vectors also form a basis, but the pivot rule picks these.)

---

:: id=basis-of-span-11 kp=basis-of-span d=1 section=basis-of-span-sec1
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 5 \\ -1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 6 \\ 1 \end{pmatrix}$ by inspection. Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 5 & 1 \\ -1 & 2 \end{pmatrix}

**Solution:**
**Step:** Go left to right. $\mathbf{a}_1$ is non-zero and stays. $\mathbf{a}_2 = (1, 2)$ is not parallel to $\mathbf{a}_1 = (5, -1)$ (the ratios $1/5$ and $2/(-1)$ differ), so it stays.
**Step:** Two non-parallel vectors span $\mathbb{R}^2$, so $\mathbf{a}_3$ is a combination of them. Adding entries, $\mathbf{a}_1 + \mathbf{a}_2 = (6, 1) = \mathbf{a}_3$.
**Step:** So $\mathbf{a}_3$ is redundant and the basis is $\{\mathbf{a}_1, \mathbf{a}_2\}$, written as the columns of the matrix above.

---

:: id=basis-of-span-12 kp=basis-of-span d=1 section=basis-of-span-sec1
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -3 \\ -6 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ by inspection. Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}

**Solution:**
**Step:** $\mathbf{a}_1 = (1, 2)$ is non-zero, so it stays. Then $\mathbf{a}_2 = (-3, -6) = -3\mathbf{a}_1$, so it is a multiple of the earlier vector and is deleted.
**Step:** Test $\mathbf{a}_3 = (0, 1)$ against $\mathbf{a}_1$: the first entry of $\mathbf{a}_3$ is $0$ but the first entry of $\mathbf{a}_1$ is not, so they are not parallel and $\mathbf{a}_3$ stays.
**Step:** The basis is $\{\mathbf{a}_1, \mathbf{a}_3\}$, and the matrix of columns is the one above.

---

:: id=basis-of-span-13 kp=basis-of-span d=2 section=basis-of-span-sec2
? Find a basis $\mathcal{B}$ of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -6 \\ 4 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 5 \end{pmatrix}$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 3 & 1 \\ -2 & 5 \end{pmatrix}

**Solution:**
**Step:** Write the vectors as columns: $\begin{bmatrix} 3 & -6 & 1 \\ -2 & 4 & 5 \end{bmatrix}$. Scale $R_1 := \tfrac{1}{3}R_1$ to get $[1\ \ -2\ \ \tfrac{1}{3}]$.
**Step:** Then $R_2 := R_2 + 2R_1$ gives $[0\ \ 0\ \ \tfrac{17}{3}]$. The pivots are in columns $1$ and $3$, and column $2$ has none.
**Step:** So $\mathbf{a}_2$ is redundant (indeed $\mathbf{a}_2 = -2\mathbf{a}_1$). Take columns $1$ and $3$ from the original matrix: $\{(3, -2), (1, 5)\}$, the columns of the matrix above.

---

:: id=basis-of-span-14 kp=basis-of-span d=1 section=basis-of-span-sec2
? Find a basis $\mathcal{B}$ of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 0 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ -4 \\ 0 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} -3 \\ 12 \\ 0 \end{pmatrix}$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 2 & 1 \\ 0 & -4 \\ 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The matrix of columns is $\begin{bmatrix} 2 & 1 & -3 \\ 0 & -4 & 12 \\ 0 & 0 & 0 \end{bmatrix}$. It is already in echelon form, with a pivot in column $1$ (the $2$) and a pivot in column $2$ (the $-4$).
**Step:** Column $3$ has no pivot, because the last row is zero and the second row has its leading entry in column $2$. So $\mathbf{a}_3$ is redundant: $\mathbf{a}_3 = -3\mathbf{a}_2$.
**Step:** The basis is columns $1$ and $2$ of the original matrix, $\{(2, 0, 0), (1, -4, 0)\}$.

---

:: id=basis-of-span-15 kp=basis-of-span d=3 section=basis-of-span-sec3
? Let $\mathbf{a}_1 = (1, 1, 2)$, $\mathbf{a}_2 = (0, 1, -1)$, $\mathbf{a}_3 = (2, 0, 1)$ and $\mathbf{a}_4 = (7, 2, 9)$. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$. Find $x_1 + x_2 + x_3$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

**Answer:** 4

**Solution:**
**Step:** The augmented matrix has $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ on the left and $\mathbf{a}_4$ on the right: rows $[1\ \ 0\ \ 2\ |\ 7]$, $[1\ \ 1\ \ 0\ |\ 2]$, $[2\ \ -1\ \ 1\ |\ 9]$.
**Step:** Clear column $1$: $R_2 := R_2 - R_1$ gives $[0\ \ 1\ \ -2\ |\ -5]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ -1\ \ -3\ |\ -5]$. Then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ -5\ |\ -10]$, so $R_3 := -\tfrac{1}{5}R_3$ gives $[0\ \ 0\ \ 1\ |\ 2]$.
**Step:** Clear above the last pivot: $R_1 := R_1 - 2R_3$ gives $[1\ \ 0\ \ 0\ |\ 3]$, and $R_2 := R_2 + 2R_3$ gives $[0\ \ 1\ \ 0\ |\ -1]$. The RREF reads $x_1 = 3$, $x_2 = -1$, $x_3 = 2$.
**Step:** Check the third entry: $3(2) - 1(-1) + 2(1) = 9$ ✓. So $x_1 + x_2 + x_3 = 3 - 1 + 2 = 4$.

---

:: id=basis-of-span-16 kp=basis-of-span d=3 section=basis-of-span-sec3
? Let $\mathbf{a}_1 = (1, 2, 3)$, $\mathbf{a}_2 = (2, 4, 6)$, $\mathbf{a}_3 = (1, 0, 1)$ and $\mathbf{a}_4 = (1, 1, 1)$. Is $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$?

1. Yes, because $\mathbf{a}_4$ is a combination of the other three.
2. Yes, because the three vectors are not all parallel.
3. No, because $\mathbf{a}_2 = 2\mathbf{a}_1$, so $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is linearly dependent.
4. No, because $\mathbf{a}_4$ has all entries equal.
5. No, because a basis of a span in $\mathbb{R}^3$ needs four vectors.

**Correct:** 3

**Solution:**
**Step:** A set is a basis of a span when it is independent and spans. So we first test independence of $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$.
**Step:** $\mathbf{a}_2 = (2, 4, 6) = 2(1, 2, 3) = 2\mathbf{a}_1$. One vector is a multiple of another, so the set is linearly dependent, and a dependent set is never a basis.
**Step:** Equivalently, in the augmented matrix the second column has no pivot (it is twice the first), so the first three columns do not all carry pivots.
**Step:** Option 3 is the reason. Option 1 would only deal with spanning, not independence, and option 5 is false because a basis may have any number of vectors up to the dimension.

---

:: id=basis-of-span-17 kp=basis-of-span d=2 section=basis-of-span-sec3
? Let $\mathbf{a}_1 = (2, 1)$, $\mathbf{a}_2 = (1, -1)$ and $\mathbf{a}_3 = (0, 6)$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$. Find $x_1 \cdot x_2$ where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -8

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 2 & 1 & 0 \\ 1 & -1 & 6 \end{array}\right]$. Swap the rows to get a leading $1$: $\left[\begin{array}{cc|c} 1 & -1 & 6 \\ 2 & 1 & 0 \end{array}\right]$.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 3\ \ -12]$, so $R_2 := \tfrac{1}{3}R_2$ gives $[0\ \ 1\ \ -4]$. Then $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 2]$.
**Step:** So $x_1 = 2$ and $x_2 = -4$. Check: $2(2, 1) - 4(1, -1) = (4 - 4,\ 2 + 4) = (0, 6)$ ✓. Then $x_1 \cdot x_2 = 2 \cdot (-4) = -8$.

---

:: id=basis-of-span-18 kp=basis-of-span d=4 section=basis-of-span-sec2
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \dots, \mathbf{a}_5\}$ with $\mathbf{a}_1 = (1, 0, 2)$, $\mathbf{a}_2 = (0, 1, 1)$, $\mathbf{a}_3 = (1, 1, 3)$, $\mathbf{a}_4 = (2, 1, 5)$ and $\mathbf{a}_5 = (1, 2, 3)$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 1 \\ 0 & 1 & 2 \\ 2 & 1 & 3 \end{pmatrix}

**Solution:**
**Step:** Put the five vectors in the columns: rows $[1\ \ 0\ \ 1\ \ 2\ \ 1]$, $[0\ \ 1\ \ 1\ \ 1\ \ 2]$, $[2\ \ 1\ \ 3\ \ 5\ \ 3]$. Clear column $1$ with $R_3 := R_3 - 2R_1$, which gives $[0\ \ 1\ \ 1\ \ 1\ \ 1]$.
**Step:** Clear column $2$ with $R_3 := R_3 - R_2$, which gives $[0\ \ 0\ \ 0\ \ 0\ \ -1]$. The echelon form has pivots in columns $1$, $2$ and $5$.
**Step:** Columns $3$ and $4$ have no pivot, so $\mathbf{a}_3$ and $\mathbf{a}_4$ are redundant. Indeed $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$ and $\mathbf{a}_4 = 2\mathbf{a}_1 + \mathbf{a}_2$.
**Step:** Take columns $1$, $2$ and $5$ from the original matrix: $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_5$. Three independent vectors in $\mathbb{R}^3$ span all of it, so the span is $\mathbb{R}^3$ and this is a basis.
