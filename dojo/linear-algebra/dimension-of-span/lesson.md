---
topic: dimension-of-span
title: The dimension of a span
order: 600
kps:
  - key: dimension-of-span
    title: "Finding the dimension of a span as the number of pivot columns of the matrix whose columns are the vectors"
    prerequisites: [basis-of-span/basis-of-span, basis-of-null-space/basis-of-null-space]
---

# Lesson: full
:: id=dimension-of-span-lesson minutes=16 title="The dimension of a span"

## Every basis of a space has the same size
:: role=tutorial kp=dimension-of-span

A space can have many different bases. In $\mathbb{R}^2$, both $\{(1, 0), (0, 1)\}$ and $\{(1, 1), (1, -1)\}$ are bases. They are different vectors, but notice that each one has **two** vectors.

That is no accident. It is a theorem:

> If a space $V$ has a basis with $n$ vectors, then **every** basis of $V$ has exactly $n$ vectors.

So the number of vectors in a basis tells us something about the space itself, not about the particular basis we chose. We call it the **dimension** of $V$ and write $\dim(V)$.

For a span, the recipe comes straight from the last topic. Put the vectors as the **columns** of a matrix and reduce it to echelon form. The pivot columns are a basis, so

$$\dim\big(\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}\big) = \text{the number of pivot columns.}$$

A space with a finite basis is called **finite-dimensional**. All the spaces in this course are.

---

## Example: a matrix that is already in echelon form
:: role=example kp=dimension-of-span id=dimension-of-span-sec1

Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ 4 \\ 0 \end{bmatrix} \right\}$.

**Step 1: build the matrix.** The dimension is the number of pivot columns of the matrix whose columns are the three vectors:

$$\begin{bmatrix} 1 & 1 & 2 \\ 0 & 2 & 4 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 2: look for pivots.** This matrix is already in echelon form, so no row operations are needed. The first non-zero entry of row $1$ is in column $1$, and the first non-zero entry of row $2$ is in column $2$. Row $3$ is zero. So the pivot columns are columns $1$ and $2$.

**Step 3: count.** The first two vectors are a basis, so the dimension is $2$. This makes sense: the third vector is $\begin{bmatrix} 2 \\ 4 \\ 0 \end{bmatrix} = 2 \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}$, so it adds nothing new to the span.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-1a
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 0 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 5 \\ 0 \end{bmatrix} \right\}$.

**Answer:** 1

**Solution:**
**Step:** The dimension is the number of pivot columns of the matrix whose columns are the vectors. That matrix is $\begin{bmatrix} 0 & 0 & 0 \\ 2 & 0 & 5 \\ 0 & 0 & 0 \end{bmatrix}$. Swap $R_1$ and $R_2$ to get an echelon form: $\begin{bmatrix} 2 & 0 & 5 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$.
**Step:** Only column $1$ has a pivot, so the dimension is $1$. The zero vector never helps, and $(0, 5, 0)$ is $\tfrac{5}{2}$ times $(0, 2, 0)$, so all three vectors lie on one line.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-1b
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 2 \\ 0 \\ 0 \end{bmatrix}, \begin{bmatrix} 3 \\ 4 \\ 0 \end{bmatrix} \right\}$.

**Answer:** 2

**Solution:**
**Step:** The matrix whose columns are the vectors is $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 4 \\ 0 & 0 & 0 \end{bmatrix}$, which is already in echelon form.
**Step:** The pivots are the $1$ in column $1$ and the $4$ in column $3$. Column $2$ has no pivot, because $(2, 0, 0) = 2 (1, 0, 0)$. So the vectors $(1, 0, 0)$ and $(3, 4, 0)$ are a basis, and the dimension is $2$.

---

## Example: reducing first
:: role=example kp=dimension-of-span id=dimension-of-span-sec2

Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix}, \begin{bmatrix} 4 \\ 5 \\ 1 \end{bmatrix} \right\}$.

**Step 1: build the matrix.** Put the vectors in as columns:

$$\begin{bmatrix} 1 & 2 & 4 \\ 2 & 1 & 5 \\ 1 & -1 & 1 \end{bmatrix}.$$

**Step 2: reduce.** The matrix is not in echelon form, so we use row operations. Clear column $1$ with $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - R_1$. Both new rows become $[0\ \ -3\ \ -3]$. Then $R_3 := R_3 - R_2$ makes row $3$ zero:

$$\begin{bmatrix} 1 & 2 & 4 \\ 0 & -3 & -3 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 3: count the pivots.** There is a pivot in column $1$ and one in column $2$, and none in column $3$. So the dimension is $2$.

**Step 4: sanity check.** The third vector should be a combination of the first two. Indeed $2(1, 2, 1) + (2, 1, -1) = (4, 5, 1)$. So three vectors span only a plane, and the dimension is $2$.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-2a
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ -2 \\ 3 \\ 0 \end{bmatrix}, \begin{bmatrix} -2 \\ 4 \\ -6 \\ 0 \end{bmatrix} \right\}$.

**Answer:** 1

**Solution:**
**Step:** Put the two vectors in as columns: $\begin{bmatrix} 1 & -2 \\ -2 & 4 \\ 3 & -6 \\ 0 & 0 \end{bmatrix}$. We reduce to count the pivot columns.
**Step:** $R_2 := R_2 + 2R_1$ gives $[0\ \ 0]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0]$. The echelon form is $\begin{bmatrix} 1 & -2 \\ 0 & 0 \\ 0 & 0 \\ 0 & 0 \end{bmatrix}$.
**Step:** Only column $1$ has a pivot, so the dimension is $1$. Indeed the second vector is $-2$ times the first, so two vectors give only a line.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-2b
? Find the dimension of $\operatorname{Span}\left\{ \begin{bmatrix} 1 \\ 2 \\ 0 \end{bmatrix}, \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}, \begin{bmatrix} 2 \\ 0 \\ 1 \end{bmatrix} \right\}$.

**Answer:** 3

**Solution:**
**Step:** The matrix with these columns is $\begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$. Start in column $1$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -4]$.
**Step:** Now column $2$ has a pivot $1$ in row $2$, and $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 5]$. The echelon form is $\begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -4 \\ 0 & 0 & 5 \end{bmatrix}$.
**Step:** All three columns have a pivot, so the dimension is $3$. The three vectors are independent and span all of $\mathbb{R}^3$.

---

## How large can the dimension be?
:: role=tutorial kp=dimension-of-span

The standard basis of $\mathbb{R}^n$ has $n$ vectors, so $\dim(\mathbb{R}^n) = n$. A point is $\mathbb{R}^0$ (dimension $0$), a line is dimension $1$, a plane is dimension $2$.

For $k$ vectors in $\mathbb{R}^n$, the matrix has $k$ columns and $n$ rows. The number of pivots cannot exceed the number of columns, and cannot exceed the number of rows. So

$$\dim\big(\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}\big) \le \min(k, n).$$

The dimension equals $k$ exactly when the vectors are independent. Adding a vector that is already in the span does not change the dimension.

A subspace given by **equations** is the null space of the coefficient matrix. Its dimension is the number of **free variables**, because a basis of the null space has one vector for each free variable.

---

## Example: a subspace given by an equation
:: role=example kp=dimension-of-span id=dimension-of-span-sec3

Find the dimension of $H = \{ \mathbf{x} \in \mathbb{R}^4 : x_1 = 3x_3 \}$.

**Step 1: write it as a null space.** The condition is $x_1 - 3x_3 = 0$. So $H$ is the null space of the one-row matrix $\begin{bmatrix} 1 & 0 & -3 & 0 \end{bmatrix}$.

**Step 2: find the free variables.** The matrix has one pivot, in column $1$. So $x_1$ is basic, and $x_2$, $x_3$, $x_4$ are free.

**Step 3: count.** Each free variable gives one basis vector: 

$$\mathbf{x} = x_2 \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \end{bmatrix} + x_3 \begin{bmatrix} 3 \\ 0 \\ 1 \\ 0 \end{bmatrix} + x_4 \begin{bmatrix} 0 \\ 0 \\ 0 \\ 1 \end{bmatrix}.$$

So $\dim(H) = 3$. As a check, one equation removes one degree of freedom from $\mathbb{R}^4$, and $4 - 1 = 3$.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-3a
? Find the dimension of $H = \{ \mathbf{x} \in \mathbb{R}^3 : 2x_1 - x_2 + x_3 = 0 \}$.

**Answer:** 2

**Solution:**
**Step:** $H$ is the null space of the matrix $\begin{bmatrix} 2 & -1 & 1 \end{bmatrix}$. Its dimension is the number of free variables.
**Step:** The matrix has one pivot, in column $1$. So $x_2$ and $x_3$ are free, and $x_1 = \tfrac12 x_2 - \tfrac12 x_3$. That is two free variables, so $\dim(H) = 2$: a plane through the origin in $\mathbb{R}^3$.

---

:: role=check kp=dimension-of-span id=dimension-of-span-check-3b
? Find the dimension of $H = \{ \mathbf{x} \in \mathbb{R}^5 : x_1 + x_2 = 0 \text{ and } x_3 - x_5 = 0 \}$.

**Answer:** 3

**Solution:**
**Step:** $H$ is the null space of $\begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & -1 \end{bmatrix}$. This matrix is already in echelon form.
**Step:** The pivots are in columns $1$ and $3$, so $x_1$ and $x_3$ are basic and $x_2$, $x_4$, $x_5$ are free.
**Step:** There are three free variables, so $\dim(H) = 3$. Two independent equations cut the five dimensions of $\mathbb{R}^5$ down by two.

---

# Lesson: recap
:: id=dimension-of-span-recap minutes=4 title="Recap: the dimension of a span"

## Dimension in one minute
:: role=tutorial kp=dimension-of-span

Every basis of a space has the same number of vectors, and that number is the **dimension**. To find $\dim\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$, put the vectors in as columns, reduce to echelon form and count the pivot columns. The dimension is at most the number of vectors and at most the number of rows. A subspace given by equations has dimension equal to the number of free variables of its coefficient matrix.

**Fresh example.** For $\operatorname{Span}\{(1, 2), (3, 6), (0, 1)\}$, the matrix $\begin{bmatrix} 1 & 3 & 0 \\ 2 & 6 & 1 \end{bmatrix}$ reduces with $R_2 := R_2 - 2R_1$ to $\begin{bmatrix} 1 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. The pivots are in columns $1$ and $3$, so the dimension is $2$, and the span is all of $\mathbb{R}^2$.
