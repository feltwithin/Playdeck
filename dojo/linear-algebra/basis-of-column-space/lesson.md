---
topic: basis-of-column-space
title: A basis of the column space
order: 580
kps:
  - key: basis-of-column-space
    title: "Finding a basis of the column space of a matrix from its pivot columns, and writing a non-pivot column in terms of the pivot columns"
    prerequisites: [basis-of-span/basis-of-span, column-space/column-space]
---

# Lesson: full
:: id=basis-of-column-space-lesson minutes=20 title="A basis of the column space"

## The column space is a span of the columns
:: role=tutorial kp=basis-of-column-space

The column space $\operatorname{Col}(A)$ is the span of the columns of $A$. So finding a basis of $\operatorname{Col}(A)$ is the problem you already solved: find a basis of a span. The vectors are the columns themselves, so there is no need to build a new matrix. Use $A$.

1. Row-reduce $A$ to an echelon form and find the pivot columns.
2. The basis is the set of **pivot columns of the original matrix $A$**.

Take the pivot columns from $A$, not from the echelon form. Row operations change the columns, and the reduced columns usually do not even lie in $\operatorname{Col}(A)$.

The number of vectors in the basis is the number of pivots. This count is the **dimension** of $\operatorname{Col}(A)$.

---

## Example: a basis of $\operatorname{Col}(A)$
:: role=example kp=basis-of-column-space id=basis-of-column-space-sec1

Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \\ 1 & 2 & 4 \end{bmatrix}$.

**Step 1: reduce.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1]$, and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row:

$$\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 2: find the pivot columns.** There is a pivot in column $1$ and one in column $3$. Column $2$ has none, so it is a combination of the column before it (it is twice column $1$).

**Step 3: pick from the original.** Columns $1$ and $3$ of $A$ are $(1, 2, 1)$ and $(3, 7, 4)$. So a basis is $\{(1, 2, 1), (3, 7, 4)\}$, and $\dim \operatorname{Col}(A) = 2$. As a matrix of columns:

$$\begin{pmatrix} 1 & 3 \\ 2 & 7 \\ 1 & 4 \end{pmatrix}.$$

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-1a
? Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 2 & 4 & 1 \\ 1 & 2 & 3 \\ 3 & 6 & 0 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 2 & 1 \\ 1 & 3 \\ 3 & 0 \end{pmatrix}

**Solution:**
**Step:** Column $2$ is $(4, 2, 6) = 2 \cdot (2, 1, 3)$, twice column $1$, so it will have no pivot. Check by reducing: swap $R_1$ and $R_2$ so the first pivot is $1$. The rows are $[1\ \ 2\ \ 3]$, $[2\ \ 4\ \ 1]$, $[3\ \ 6\ \ 0]$.
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ -5]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ -9]$. Then $R_3 := R_3 - \tfrac{9}{5}R_2$ gives a zero row. The pivots are in column $1$ and column $3$.
**Step:** Take columns $1$ and $3$ of the original $A$: $(2, 1, 3)$ and $(1, 3, 0)$. These are the columns of the matrix above, and $\dim \operatorname{Col}(A) = 2$.

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-1b
? Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 1 & 5 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** \begin{pmatrix} 0 & 2 \\ 0 & 0 \\ 1 & 5 \end{pmatrix}

**Solution:**
**Step:** Column $1$ is the zero vector, so it can never hold a pivot. Reorder the rows so the non-zero rows come first and the leading entries move right as we go down: $[0\ \ 1\ \ 5]$, $[0\ \ 0\ \ 2]$, $[0\ \ 0\ \ 0]$.
**Step:** This is an echelon form with pivots in column $2$ (the $1$) and column $3$ (the $2$). Column $1$ has none.
**Step:** The basis is columns $2$ and $3$ of the original $A$: $(0, 0, 1)$ and $(2, 0, 5)$, the columns of the matrix above.

---

## Writing a non-pivot column as a combination
:: role=tutorial kp=basis-of-column-space

A column without a pivot is a combination of the pivot columns before it. To find the exact coefficients, reduce $A$ **all the way to RREF**. A non-pivot column of the RREF lists the coefficients, one for each earlier pivot column, in order.

For example, if the third column of the RREF is $(5, 2)$ and columns $1$ and $2$ are the pivot columns, then

$$\mathbf{a}_3 = 5\,\mathbf{a}_1 + 2\,\mathbf{a}_2.$$

Why? Row operations do not change which combinations of columns give which column. In the RREF the pivot columns are the unit vectors $\mathbf{e}_1, \mathbf{e}_2, \dots$, so a column $(5, 2)$ is plainly $5\mathbf{e}_1 + 2\mathbf{e}_2$. The same relation holds in $A$.

To check a claim like "$\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$", look at the pivots. The first two columns are independent exactly when both have pivots, and they span the whole column space exactly when there are no other pivots. So it is a basis exactly when columns $1$ and $2$ are the pivot columns, and **only** those.

---

## Example: a basis and a coefficient product (two rows)
:: role=example kp=basis-of-column-space id=basis-of-column-space-sec2

Let $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 1 & 4 \end{bmatrix}$ with columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$. Is $\{\mathbf{a}_1, \mathbf{a}_2\}$ a basis of $\operatorname{Col}(A)$? If so, find $x_1 \cdot x_2$ where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Step 1: reduce to RREF.** $R_2 := R_2 - 2R_1$ gives $[0\ \ -3\ \ 6]$. Then $R_2 := -\tfrac{1}{3}R_2$ gives $[0\ \ 1\ \ -2]$, and $R_1 := R_1 - 2R_2$ gives $[1\ \ 0\ \ 3]$:

$$\begin{bmatrix} 1 & 0 & 3 \\ 0 & 1 & -2 \end{bmatrix}.$$

**Step 2: decide.** The pivot columns are columns $1$ and $2$ and nothing else, so $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$.

**Step 3: read the coefficients.** Column $3$ of the RREF is $(3, -2)$, so $\mathbf{a}_3 = 3\mathbf{a}_1 - 2\mathbf{a}_2$. Check: $3(1, 2) - 2(2, 1) = (-1, 4)$ ✓. Hence $x_1 \cdot x_2 = 3 \cdot (-2) = -6$.

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-2a
? Let $A = \begin{bmatrix} 2 & -6 & 1 \\ 1 & -3 & 4 \end{bmatrix}$ with columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$. The set $\{\mathbf{a}_1, \mathbf{a}_3\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_3$ where $\mathbf{a}_2 = x_1\mathbf{a}_1 + x_3\mathbf{a}_3$.

**Answer:** 0

**Solution:**
**Step:** Reduce to RREF. Swap the rows to get a leading $1$: $[1\ \ -3\ \ 4]$ and $[2\ \ -6\ \ 1]$. Then $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ -7]$.
**Step:** $R_2 := -\tfrac{1}{7}R_2$ gives $[0\ \ 0\ \ 1]$, and $R_1 := R_1 - 4R_2$ gives $[1\ \ -3\ \ 0]$. The RREF is $\begin{bmatrix} 1 & -3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, with pivots in columns $1$ and $3$, so $\{\mathbf{a}_1, \mathbf{a}_3\}$ is indeed the set of pivot columns.
**Step:** Column $2$ of the RREF is $(-3, 0)$, so $\mathbf{a}_2 = -3\mathbf{a}_1 + 0\,\mathbf{a}_3$. Check: $-3(2, 1) = (-6, -3)$ ✓. Then $x_1 \cdot x_3 = (-3)(0) = 0$.

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-2b
? Let $A = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 3 & 6 \end{bmatrix}$ with columns $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_2$ where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -4

**Solution:**
**Step:** The matrix already has a pivot in column $1$ (the $1$) and column $2$ (the $3$). To read coefficients we need the RREF, so scale $R_2 := \tfrac{1}{3}R_2$ to get $[0\ \ 1\ \ 2]$.
**Step:** The RREF is $\begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 2 \end{bmatrix}$. The non-pivot column $3$ reads $(-2, 2)$.
**Step:** So $\mathbf{a}_3 = -2\mathbf{a}_1 + 2\mathbf{a}_2$. Check: $-2(1, 0) + 2(0, 3) = (-2, 6)$ ✓. Then $x_1 \cdot x_2 = (-2)(2) = -4$.

---

## A larger matrix, and when the claim fails
:: role=tutorial kp=basis-of-column-space

The same two steps work for any size. Reduce to RREF, list the pivot columns, and compare with the claim in the question.

- If the claimed columns are exactly the pivot columns, they are a basis, and every other column is a combination of them with the coefficients in the RREF.
- If a claimed column has no pivot, it is a combination of earlier columns, so the claimed set is dependent and is **not** a basis.
- If every claimed column has a pivot but another column has a pivot too, the claimed columns are independent but do not span, so they are **not** a basis.

---

## Example: a $3 \times 4$ matrix
:: role=example kp=basis-of-column-space id=basis-of-column-space-sec3

Let $A = \begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 1 & 3 \\ 2 & 1 & 5 & 11 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. Is $\{\mathbf{a}_1, \mathbf{a}_2\}$ a basis of $\operatorname{Col}(A)$? If so, find $x_1 \cdot x_2$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Step 1: reduce.** $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ 1\ \ 3]$. Then $R_3 := R_3 - R_2$ gives a zero row. The matrix is already in RREF:

$$\begin{bmatrix} 1 & 0 & 2 & 4 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 2: decide.** The pivots are in columns $1$ and $2$ only, so $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis.

**Step 3: read column 4.** The fourth column of the RREF is $(4, 3, 0)$, so $\mathbf{a}_4 = 4\mathbf{a}_1 + 3\mathbf{a}_2$. Check the third entry: $4(2) + 3(1) = 11$ ✓. So $x_1 \cdot x_2 = 12$.

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-3a
? Let $A = \begin{bmatrix} 1 & 2 & 5 & 5 \\ 0 & 1 & 1 & 3 \\ 1 & 0 & 3 & -1 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Col}(A)$. Find $x_1 \cdot x_2$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -3

**Solution:**
**Step:** Reduce. $R_3 := R_3 - R_1$ gives $[0\ \ -2\ \ -2\ \ -6]$. Then $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 0]$, a zero row.
**Step:** Clear above the second pivot with $R_1 := R_1 - 2R_2$, which gives $[1\ \ 0\ \ 3\ \ -1]$. The RREF is $\begin{bmatrix} 1 & 0 & 3 & -1 \\ 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.
**Step:** Column $4$ of the RREF is $(-1, 3, 0)$, so $\mathbf{a}_4 = -\mathbf{a}_1 + 3\mathbf{a}_2$. Check the third entry: $-1(1) + 3(0) = -1$ ✓. So $x_1 \cdot x_2 = (-1)(3) = -3$.

---

:: role=check kp=basis-of-column-space id=basis-of-column-space-check-3b
? Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 2 & 4 & 1 & 1 \\ 1 & 2 & 1 & 4 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. Is $\{\mathbf{a}_1, \mathbf{a}_2\}$ a basis of $\operatorname{Col}(A)$?

1. Yes, because $\mathbf{a}_1$ and $\mathbf{a}_2$ are the first two columns.
2. No, because $\mathbf{a}_2 = 2\mathbf{a}_1$ has no pivot and $\mathbf{a}_3, \mathbf{a}_4$ are needed.
3. No, because $\mathbf{a}_1$ has no pivot.
4. Yes, because they are both non-zero.
5. No, because a basis of a column space needs three vectors.

**Correct:** 2

**Solution:**
**Step:** Reduce. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ -5]$ and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 6]$.
**Step:** The pivots are in columns $1$, $3$ and $4$. Column $2$ has no pivot because $\mathbf{a}_2 = 2\mathbf{a}_1$.
**Step:** The pivot columns are $\{\mathbf{a}_1, \mathbf{a}_3, \mathbf{a}_4\}$, so that is the basis, and $\dim \operatorname{Col}(A) = 3$. The claimed set $\{\mathbf{a}_1, \mathbf{a}_2\}$ contains a redundant vector and misses two pivot columns: option 2.

---

# Lesson: recap
:: id=basis-of-column-space-recap minutes=4 title="Recap: a basis of the column space"

## A basis of $\operatorname{Col}(A)$ in one minute
:: role=tutorial kp=basis-of-column-space

Row-reduce $A$ and find the pivot columns. The **pivot columns of the original $A$** are a basis of $\operatorname{Col}(A)$, and their number is the dimension. To write a non-pivot column in terms of the pivot columns, reduce all the way to RREF: the non-pivot column of the RREF lists the coefficients, in order. A claimed set is a basis only if it is exactly the set of pivot columns.

**Fresh example.** For $A = \begin{bmatrix} 1 & 3 & 0 \\ 2 & 6 & 1 \end{bmatrix}$ the RREF is $\begin{bmatrix} 1 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. The pivots are in columns $1$ and $3$, so a basis is $\{(1, 2), (0, 1)\}$, and column $2$ is $3 \cdot$ column $1$.
