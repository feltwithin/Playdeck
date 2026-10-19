:: id=nullity-01 kp=nullity d=2 section=nullity-sec1
? Let $R$ be a $7 \times 11$ matrix that has $7$ pivot columns. Find the nullity of $R$.

**Answer:** 4

**Solution:**
**Step:** The nullity is the dimension of the null space, and it equals the number of non-pivot columns. Every column of $R$ is either a pivot column or a non-pivot column.
**Step:** $R$ has $11$ columns, and $7$ of them are pivot columns. So the number of non-pivot columns is $11 - 7 = 4$.
**Step:** Therefore $\operatorname{nullity}(R) = 4$. The equation $R\mathbf{x} = \mathbf{0}$ has $4$ free variables, so a basis of $\operatorname{Null}(R)$ has $4$ vectors.

---

:: id=nullity-02 kp=nullity d=1 section=nullity-sec1
? A $6 \times 9$ matrix $A$ has $4$ non-pivot columns. Find $\operatorname{nullity}(A)$.

**Answer:** 4

**Solution:**
**Step:** The nullity of a matrix is the number of its non-pivot columns, because each non-pivot column gives one free variable in $A\mathbf{x} = \mathbf{0}$.
**Step:** The question gives the number of non-pivot columns directly: it is $4$. So $\operatorname{nullity}(A) = 4$.
**Step:** The sizes $6 \times 9$ are not needed. They only tell us the rank is at most $6$, and indeed the rank here is $9 - 4 = 5$.

---

:: id=nullity-03 kp=nullity d=2 section=nullity-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #69.** A matrix $A$ of size $6 \times 8$ has $4$ pivot columns. Find $\dim\operatorname{Null}(A)$.

**Answer:** 4

**Solution:**
**Step:** The dimension of the null space is the number of free variables of $A\mathbf{x} = \mathbf{0}$, which is the number of columns that do not have a pivot.
**Step:** $A$ has $8$ columns, and $4$ of them are pivot columns. So $8 - 4 = 4$ columns are non-pivot columns.
**Step:** Therefore $\dim\operatorname{Null}(A) = 4$. In the same way the rank is $4$, so here rank and nullity happen to be equal.

---

:: id=nullity-04 kp=nullity d=3 section=nullity-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #68.** Let $A$ be a $4 \times 7$ matrix with $\operatorname{rank}(A) = 3$. Find $\dim\operatorname{Null}(A)$.

**Answer:** 4

**Solution:**
**Step:** The rank is the number of pivot columns, and the nullity (the dimension of the null space) is the number of non-pivot columns. Together they account for every column, so $\operatorname{rank}(A) + \dim\operatorname{Null}(A)$ equals the number of columns.
**Step:** The matrix has $7$ columns. The number of pivot columns is $\operatorname{rank}(A) = 3$.
**Step:** So the number of non-pivot columns is $7 - 3 = 4$, and $\dim\operatorname{Null}(A) = 4$.
**Step:** Check: the matrix has $4$ rows, so the rank could be at most $4$, and $3$ is allowed. The nullity counts columns, so the number of rows plays no part in the subtraction.

---

:: id=nullity-05 kp=nullity d=4 section=nullity-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #68.** Let $A$ be a $4 \times 7$ matrix with $\operatorname{rank}(A) = r$. Write $\dim\operatorname{Null}(A)$ in terms of $r$.

**Answer:** 7-r

**Solution:**
**Step:** Every column of $A$ is either a pivot column or a non-pivot column. The number of pivot columns is the rank $r$, and the number of non-pivot columns is the dimension of the null space.
**Step:** $A$ has $7$ columns, because its size is $4 \times 7$ and the second number counts columns. So the number of non-pivot columns is $7 - r$.
**Step:** Therefore $\dim\operatorname{Null}(A) = 7 - r$.
**Step:** The range of $r$ is a check. The rank cannot exceed the number of rows, $4$, so $r$ is between $0$ and $4$. Then the nullity is between $3$ and $7$. In particular a $4 \times 7$ matrix always has a non-trivial null space.
**Step:** A common slip is to use the $4$: the nullity counts columns, so it is $7 - r$, not $4 - r$.

---

:: id=nullity-06 kp=nullity d=1 section=nullity-sec2
? Consider the matrices below. Find $\operatorname{nullity}(A) + \operatorname{nullity}(B) + \operatorname{nullity}(C)$.

$$A = \begin{bmatrix} 1 & 3 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}$$

$$B = \begin{bmatrix} 2 & 0 & 1 & 4 \\ 0 & 1 & 3 & 0 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

$$C = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 3 & 1 & 0 \\ 0 & 0 & 5 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Answer:** 4

**Solution:**
**Step:** All three matrices are in echelon form, so each nullity is the number of columns without a pivot. We find the three nullities one at a time and then add them.
**Step:** $A$ has pivots in columns $1$ and $3$. Column $2$ is the only non-pivot column, so $\operatorname{nullity}(A) = 1$.
**Step:** $B$ has pivots in columns $1$ and $2$. Columns $3$ and $4$ have none, so $\operatorname{nullity}(B) = 2$.
**Step:** $C$ has pivots in columns $1$, $2$ and $3$. Only column $4$ has none, so $\operatorname{nullity}(C) = 1$.
**Step:** The sum is $1 + 2 + 1 = 4$.

---

:: id=nullity-07 kp=nullity d=1 section=nullity-sec2
? Which of the following statements are true?

I. $\operatorname{nullity}(A) = 0$, where $A = \begin{bmatrix} 1 & 2 \\ 0 & 5 \end{bmatrix}$.

II. $\operatorname{nullity}(B) = 2$, where $B = \begin{bmatrix} 3 & 0 & 1 \\ 0 & 2 & 4 \\ 0 & 0 & 0 \end{bmatrix}$.

III. $\operatorname{nullity}(C) = 1$, where $C = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}$.

1. None
2. III only
3. I only
4. I and II only
5. I and III only

**Correct:** 5

**Solution:**
**Step:** Each matrix is in echelon form, so its nullity is the number of columns that have no pivot.
**Step:** Statement I is true. $A$ has a pivot in each of its two columns, so there are no non-pivot columns and the nullity is $0$.
**Step:** Statement II is false. $B$ has pivots in columns $1$ and $2$, so only column $3$ has no pivot. Its nullity is $1$, not $2$.
**Step:** Statement III is true. $C$ has pivots in columns $1$ and $3$, so column $2$ is the only non-pivot column and the nullity is $1$.
**Step:** So I and III are true: option 5.

---

:: id=nullity-08 kp=nullity d=2 section=nullity-sec2
? Find the nullity of $A = \begin{bmatrix} 2 & 1 & 0 & 3 & 1 & 0 \\ 0 & 0 & 4 & 1 & 2 & 1 \\ 0 & 0 & 0 & 0 & 0 & 5 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The nullity is the number of columns that have no pivot. The matrix is already in echelon form, so we can read the pivots directly.
**Step:** Row $1$ has its pivot ($2$) in column $1$, row $2$ has its pivot ($4$) in column $3$, and row $3$ has its pivot ($5$) in column $6$. Row $4$ is zero.
**Step:** The non-pivot columns are $2$, $4$ and $5$, so $\operatorname{nullity}(A) = 3$. Check: the rank is $3$ and the matrix has $6$ columns, and $6 - 3 = 3$.

---

:: id=nullity-09 kp=nullity d=2 section=nullity-sec3
? Find the nullity of $A = \begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\ 2 & 4 & 1 & 0 & 1 \\ 1 & 2 & 1 & -1 & -2 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The nullity is the number of non-pivot columns of an echelon form, so we reduce $A$. The first pivot is the $1$ in row $1$.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ -2\ \ -5]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ -2\ \ -5]$. Column $2$ has nothing below row $1$, so it has no pivot.
**Step:** The pivot of column $3$ is the $1$ in row $2$. $R_3 := R_3 - R_2$ gives a zero row, so the echelon form is $\begin{bmatrix} 1 & 2 & 0 & 1 & 3 \\ 0 & 0 & 1 & -2 & -5 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$. The non-pivot columns are $2$, $4$ and $5$, so $\operatorname{nullity}(A) = 3$.

---

:: id=nullity-10 kp=nullity d=1 section=nullity-sec3
? If $D = \begin{bmatrix} 1 & -2 & 3 \\ 2 & -4 & 6 \\ 1 & 0 & 5 \end{bmatrix}$, find $\operatorname{nullity}(D)$.

**Answer:** 1

**Solution:**
**Step:** The nullity is the number of non-pivot columns of an echelon form of $D$. The first pivot is the $1$ in the top left.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0]$, and $R_3 := R_3 - R_1$ gives $[0\ \ 2\ \ 2]$. Swapping rows $2$ and $3$ puts the zero row last: $\begin{bmatrix} 1 & -2 & 3 \\ 0 & 2 & 2 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $2$, so column $3$ is the only non-pivot column. Hence $\operatorname{nullity}(D) = 1$.

---

:: id=nullity-11 kp=nullity d=2 section=nullity-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(a).** How many free variables does the system $A\mathbf{x} = \mathbf{0}$ have, where $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 1 & 2 & 0 & 0 \end{bmatrix}$?

**Answer:** 1

**Solution:**
**Step:** In $A\mathbf{x} = \mathbf{0}$ the variables of non-pivot columns are free, so the number of free variables is the number of non-pivot columns of $A$.
**Step:** Reduce: $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 0\ \ -1]$. The echelon form is $\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & -1 \end{bmatrix}$.
**Step:** The pivots are in columns $1$, $2$ and $4$. Column $3$ has none, so $x_3$ is the only free variable, and there is $1$ free variable.

---

:: id=nullity-12 kp=nullity d=2 section=nullity-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(b).** Find the nullity of $A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$.

**Answer:** 1

**Solution:**
**Step:** The nullity is the number of non-pivot columns, so we reduce $A$ to echelon form and look at its pivots.
**Step:** $R_2 := R_2 - 4R_1$ gives $[0\ \ -3\ \ -6]$ and $R_3 := R_3 - 7R_1$ gives $[0\ \ -6\ \ -12]$.
**Step:** $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ 0]$. The echelon form has pivots in columns $1$ and $2$ only.
**Step:** Column $3$ has no pivot, so $\operatorname{nullity}(A) = 1$. A basis of $\operatorname{Null}(A)$ is the single vector $(1, -2, 1)$, since $x_3$ is free and $x_2 = -2x_3$, $x_1 = x_3$.

---

:: id=nullity-13 kp=nullity d=3 section=nullity-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(c).** Find the nullity of $A = \begin{bmatrix} 1 & 3 & -2 & 2 \\ -1 & -2 & -1 & -1 \\ -1 & -5 & 8 & -3 \end{bmatrix}$.

**Answer:** 1

**Solution:**
**Step:** The nullity is the number of non-pivot columns of an echelon form of $A$. We reduce $A$, starting with the $1$ in row $1$.
**Step:** $R_2 := R_2 + R_1$ gives $[0\ \ 1\ \ -3\ \ 1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ -2\ \ 6\ \ -1]$.
**Step:** Use the $1$ in row $2$ as the pivot of column $2$. $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** The pivots are in columns $1$, $2$ and $4$, so column $3$ is the only non-pivot column and $\operatorname{nullity}(A) = 1$.
**Step:** Check: $\operatorname{rank}(A) = 3$, and $3 + 1 = 4$, the number of columns.

---

:: id=nullity-14 kp=nullity d=3 section=nullity-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #45(d).** Find $\dim\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 1 & 2 \\ 1 & 1 & 4 & 0 \\ -1 & -1 & -4 & 1 \end{bmatrix}$.

**Answer:** 1

**Solution:**
**Step:** The dimension of $\operatorname{Null}(A)$ is the number of free variables of $A\mathbf{x} = \mathbf{0}$, the number of non-pivot columns. We reduce $A$ to find them.
**Step:** $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ 3\ \ -2]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 1\ \ -3\ \ 3]$.
**Step:** With the $-1$ in row $2$ as the pivot of column $2$, $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ 1]$.
**Step:** The pivots are in columns $1$, $2$ and $4$. Column $3$ has none, so $\dim\operatorname{Null}(A) = 1$.

---

:: id=nullity-15 kp=nullity d=3 section=nullity-sec3
? **From Algebra Practice Test WS19/20 Q3(b).** Find the nullity of $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** The nullity is the number of non-pivot columns of an echelon form of $A$, so we reduce. The first column has a zero in row $1$, so swap $R_1$ and $R_2$ to get the pivot $2$ on top.
**Step:** The rows are now $[2\ \ 1\ \ -2\ \ 0\ \ 0]$, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$, $[-4\ \ -2\ \ 4\ \ 0\ \ 0]$, $[0\ \ 0\ \ 2\ \ -3\ \ 0]$. Then $R_3 := R_3 + 2R_1$ gives a zero row, because row $3$ is $-2$ times row $1$.
**Step:** Column $2$ has nothing below row $1$, so it has no pivot. The next pivot is the $2$ of the last row in column $3$, so swap $R_2$ and $R_4$. The echelon form has rows $[2\ \ 1\ \ -2\ \ 0\ \ 0]$, $[0\ \ 0\ \ 2\ \ -3\ \ 0]$, $[0\ \ 0\ \ 0\ \ 3\ \ 1]$ and a zero row.
**Step:** The pivots are in columns $1$, $3$ and $4$. The non-pivot columns are $2$ and $5$, so $\operatorname{nullity}(A) = 2$. Check: $\operatorname{rank}(A) = 3$, and $3 + 2 = 5$ columns.

---

:: id=nullity-16 kp=nullity d=4 section=nullity-sec1
? Let $A$ be a $6 \times 9$ matrix. Which of the following statements must be true?

I. $\operatorname{nullity}(A) \ge 3$.

II. $\operatorname{nullity}(A) = 0$ is possible.

III. $\operatorname{nullity}(A) = 9 - \operatorname{rank}(A)$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that every column of $A$ is a pivot column or a non-pivot column, so $\operatorname{nullity}(A) = 9 - \operatorname{rank}(A)$, where the $9$ counts columns. Also $\operatorname{rank}(A)$ is at most the number of rows, $6$.
**Step:** Statement III is true. It is exactly the count of non-pivot columns.
**Step:** Statement I is true. Since $\operatorname{rank}(A) \le 6$, the nullity is $9 - \operatorname{rank}(A) \ge 9 - 6 = 3$. Here there are always at least $3$ free variables.
**Step:** Statement II is false. A nullity of $0$ would need a pivot in every column, that is $9$ pivots, but the matrix has only $6$ rows and so at most $6$ pivots.
**Step:** So I and III are true: option 3.

---

:: id=nullity-17 kp=nullity d=4 section=nullity-sec3
? Find the nullity of $A = \begin{bmatrix} 2 & 1 & -1 & 3 & 0 \\ 4 & 2 & 0 & 2 & 1 \\ -2 & -1 & 3 & -7 & 1 \\ 0 & 0 & 2 & -4 & 1 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The nullity is the number of non-pivot columns of an echelon form, and the matrix has $5$ columns. We reduce, using the $2$ in the top left as the first pivot.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 2\ \ -4\ \ 1]$ and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 2\ \ -4\ \ 1]$. Row $4$ is already $[0\ \ 0\ \ 2\ \ -4\ \ 1]$. So rows $2$, $3$ and $4$ are now all equal.
**Step:** Column $2$ has no pivot, since it has only zeros below row $1$. The next pivot is the $2$ in column $3$ of row $2$.
**Step:** $R_3 := R_3 - R_2$ and $R_4 := R_4 - R_2$ both give zero rows. The echelon form is $\begin{bmatrix} 2 & 1 & -1 & 3 & 0 \\ 0 & 0 & 2 & -4 & 1 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.
**Step:** The pivots are in columns $1$ and $3$. The non-pivot columns are $2$, $4$ and $5$, so $\operatorname{nullity}(A) = 3$. Check: $\operatorname{rank}(A) = 2$, and $2 + 3 = 5$ columns.
