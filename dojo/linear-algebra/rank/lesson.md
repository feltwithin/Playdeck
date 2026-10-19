---
topic: rank
title: The rank of a matrix
order: 610
kps:
  - key: rank
    title: "Finding the rank of a matrix as its number of pivot columns, from the pivot count, by inspection of an echelon form, or by row reduction"
    prerequisites: [dimension-of-span/dimension-of-span, pivot-columns/pivot-columns, column-space/column-space]
---

# Lesson: full
:: id=rank-lesson minutes=16 title="The rank of a matrix"

## The rank is the dimension of the column space
:: role=tutorial kp=rank

The **rank** of a matrix $A$ is the dimension of its column space:

$$\operatorname{rank}(A) = \dim\operatorname{Col}(A).$$

You already know how to find that dimension. The pivot columns of $A$ are a basis of $\operatorname{Col}(A)$, and the dimension is the number of vectors in a basis. So

$$\operatorname{rank}(A) = \text{the number of pivot columns of } A.$$

**Example.** Let $A = \begin{bmatrix} 1 & 2 & 0 \\ 2 & 4 & 3 \\ 3 & 6 & 3 \end{bmatrix}$. Subtracting multiples of row $1$ gives $R_2 := R_2 - 2R_1 = [0\ \ 0\ \ 3]$ and $R_3 := R_3 - 3R_1 = [0\ \ 0\ \ 3]$. Then $R_3 := R_3 - R_2$ gives a zero row:

$$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 0 & 3 \\ 0 & 0 & 0 \end{bmatrix}.$$

The pivots are in columns $1$ and $3$, so $\operatorname{rank}(A) = 2$.

---

## Example: from the pivot count
:: role=example kp=rank id=rank-sec1

A $7 \times 10$ matrix $A$ has $4$ non-pivot columns. Find $\operatorname{rank}(A)$.

**Step 1: recall the rule.** The rank is the number of pivot columns.

**Step 2: count.** Every one of the $10$ columns either has a pivot or does not. If $4$ have no pivot, the other $10 - 4 = 6$ do.

**Step 3: answer.** So $\operatorname{rank}(A) = 6$. The number of rows, $7$, only tells us the rank cannot be more than $7$. It does not change the count.

---

:: role=check kp=rank id=rank-check-1a
? A $5 \times 9$ matrix $A$ has $6$ non-pivot columns. Find $\operatorname{rank}(A)$.

**Answer:** 3

**Solution:**
**Step:** The rank is the number of pivot columns. The matrix has $9$ columns, and $6$ of them have no pivot, so $9 - 6 = 3$ columns have a pivot.
**Step:** So $\operatorname{rank}(A) = 3$. The number of rows is not needed, but it is a check: the rank cannot exceed $5$, and $3 \le 5$.

---

:: role=check kp=rank id=rank-check-1b
? A $6 \times 4$ matrix $A$ has a pivot in every one of its columns. Find $\operatorname{rank}(A)$.

**Answer:** 4

**Solution:**
**Step:** The rank is the number of pivot columns. All $4$ columns are pivot columns, so $\operatorname{rank}(A) = 4$.
**Step:** This is the largest rank a $6 \times 4$ matrix can have. The rank can never exceed the number of columns, and a pivot in every column is the extreme case.

---

## Reading the rank from the rows
:: role=tutorial kp=rank

In an echelon form, every non-zero row has exactly one pivot, and every pivot sits in a non-zero row. So there is a second way to count:

> $\operatorname{rank}(A)$ is the number of **non-zero rows** of an echelon form of $A$.

This gives two limits. Each pivot uses up a different row and a different column, so

$$\operatorname{rank}(A) \le \text{number of rows} \quad\text{and}\quad \operatorname{rank}(A) \le \text{number of columns}.$$

A matrix of rank $3$ therefore needs at least $3$ rows **and** at least $3$ columns.

---

## Example: choosing by inspection
:: role=example kp=rank id=rank-sec2

Which of these matrices have rank $3$?

$$P = \begin{bmatrix} 2 & 1 & 0 & 5 \\ 0 & 3 & 1 & 1 \\ 0 & 0 & 0 & 4 \end{bmatrix}, \quad Q = \begin{bmatrix} 1 & 4 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}, \quad R = \begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 1 \end{bmatrix}$$

**Step 1: rule out by size.** A matrix of rank $3$ needs at least $3$ rows. $R$ has only $2$ rows, so its rank is at most $2$. It is out.

**Step 2: count the pivots.** All three matrices are already in echelon form. $P$ has pivots $2$, $3$ and $4$, in columns $1$, $2$ and $4$, so $\operatorname{rank}(P) = 3$. $Q$ has pivots $1$ and $2$, in columns $1$ and $3$, so $\operatorname{rank}(Q) = 2$.

**Step 3: answer.** Only $P$ has rank $3$.

---

:: role=check kp=rank id=rank-check-2a
? Which of the following matrices have rank $2$?

I. $S = \begin{bmatrix} 3 & 1 & 0 \\ 0 & 0 & 4 \\ 0 & 0 & 0 \end{bmatrix}$

II. $T = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 5 & 6 & 7 \\ 0 & 0 & 8 & 9 \end{bmatrix}$

III. $U = \begin{bmatrix} 2 & 0 & 1 \\ 0 & 1 & 0 \end{bmatrix}$

1. None
2. I only
3. II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** All three matrices are in echelon form, so the rank is the number of pivots, which is the number of non-zero rows.
**Step:** $S$ has two non-zero rows, with pivots $3$ (column $1$) and $4$ (column $3$), so $\operatorname{rank}(S) = 2$. $T$ has three non-zero rows, so $\operatorname{rank}(T) = 3$. $U$ has two non-zero rows, with pivots $2$ and $1$, so $\operatorname{rank}(U) = 2$.
**Step:** The matrices of rank $2$ are $S$ and $U$: option 4. Size does not decide the rank: $T$ is the biggest matrix, and its rank $3$ is the biggest too, but only because it has no zero row.

---

:: role=check kp=rank id=rank-check-2b
? Find the rank of $\begin{bmatrix} 1 & 2 & 0 & 3 & 1 & 0 \\ 0 & 0 & 4 & 1 & 0 & 2 \\ 0 & 0 & 0 & 0 & 5 & 1 \\ 0 & 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The matrix is already in echelon form, so the rank is the number of non-zero rows.
**Step:** Rows $1$, $2$ and $3$ are non-zero, with pivots in columns $1$, $3$ and $5$. Rows $4$ and $5$ are zero. So the rank is $3$, even though the matrix has $5$ rows and $6$ columns.

---

## Example: by row reduction
:: role=example kp=rank id=rank-sec3

Find the rank of $A = \begin{bmatrix} 1 & 2 & 0 \\ -2 & -3 & 1 \\ 3 & 5 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.

**Step 1: plan.** The matrix is not in echelon form, so we reduce it and then count the pivots. It has $3$ columns, so the rank is at most $3$.

**Step 2: clear column 1.** $R_2 := R_2 + 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ -1\ \ 1]$. Row $4$ is already $[0\ \ 1\ \ 2]$.

**Step 3: clear column 2.** Use the $1$ in row $2$. $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 2]$ and $R_4 := R_4 - R_2$ gives $[0\ \ 0\ \ 1]$.

**Step 4: clear column 3.** $R_4 := R_4 - \tfrac12 R_3$ gives $[0\ \ 0\ \ 0]$. The echelon form is

$$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 5: count.** There are three pivots, so $\operatorname{rank}(A) = 3$, the largest value possible for $3$ columns.

---

:: role=check kp=rank id=rank-check-3a
? Find the rank of $A = \begin{bmatrix} 1 & 3 & 2 & 0 \\ 2 & 6 & 5 & 1 \\ 3 & 9 & 7 & 1 \end{bmatrix}$.

**Answer:** 2

**Solution:**
**Step:** Reduce column $1$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$.
**Step:** Column $2$ now has nothing below row $1$, so it has no pivot. The next pivot is the $1$ in column $3$ of row $2$. $R_3 := R_3 - R_2$ gives a zero row.
**Step:** The echelon form is $\begin{bmatrix} 1 & 3 & 2 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$, with two pivots, in columns $1$ and $3$. So $\operatorname{rank}(A) = 2$.

---

:: role=check kp=rank id=rank-check-3b
? Find the rank of $A = \begin{bmatrix} 0 & 2 & 1 \\ 1 & 0 & 3 \\ 2 & 1 & 0 \end{bmatrix}$.

**Answer:** 3

**Solution:**
**Step:** The entry in the top left is $0$, so first swap $R_1$ and $R_2$ to get a non-zero pivot: $\begin{bmatrix} 1 & 0 & 3 \\ 0 & 2 & 1 \\ 2 & 1 & 0 \end{bmatrix}$.
**Step:** $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ -6]$. Then $R_3 := R_3 - \tfrac12 R_2$ gives $[0\ \ 0\ \ -\tfrac{13}{2}]$.
**Step:** The echelon form has a pivot in every column ($1$, $2$ and $-\tfrac{13}{2}$), so $\operatorname{rank}(A) = 3$.

---

# Lesson: recap
:: id=rank-recap minutes=4 title="Recap: the rank of a matrix"

## Rank in one minute
:: role=tutorial kp=rank

The rank of $A$ is $\dim\operatorname{Col}(A)$. It equals the number of pivot columns, which equals the number of non-zero rows of an echelon form. It is never more than the number of rows or the number of columns. If you know how many columns have no pivot, subtract that from the number of columns. If the matrix is not in echelon form, reduce it first.

**Fresh example.** For $A = \begin{bmatrix} 1 & 1 & 2 \\ 2 & 2 & 4 \\ 0 & 1 & 1 \end{bmatrix}$, $R_2 := R_2 - 2R_1$ gives a zero row, and after swapping $R_2$ and $R_3$ the echelon form is $\begin{bmatrix} 1 & 1 & 2 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$. There are two non-zero rows, so $\operatorname{rank}(A) = 2$.
