---
topic: basis-of-span
title: Finding a basis of a span
order: 570
kps:
  - key: basis-of-span
    title: "Finding a basis of a span by removing redundant vectors (by inspection or with pivot columns) and writing a removed vector in terms of the basis"
    prerequisites: [linear-independence/linear-independence, span/span, reduced-row-echelon-form/rref]
---

# Lesson: full
:: id=basis-of-span-lesson minutes=22 title="Finding a basis of a span"

## What a basis is
:: role=tutorial kp=basis-of-span

A set of vectors can span a subspace and still carry vectors it does not need. A **basis** of a subspace $U$ is the leanest set that still does the job:

- the vectors **span** $U$, so every vector of $U$ is a combination of them, and
- the vectors are **linearly independent**, so none of them is wasted.

Suppose $U = \operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ and $\mathbf{a}_3$ is a combination of $\mathbf{a}_1$ and $\mathbf{a}_2$. Anything you build with $\mathbf{a}_3$ can be rebuilt with $\mathbf{a}_1$ and $\mathbf{a}_2$ alone, because you can replace $\mathbf{a}_3$ by its combination. So deleting $\mathbf{a}_3$ does not change the span:

$$\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\} = \operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}.$$

That is the whole method: **start with the spanning vectors and delete every vector that is a combination of the others.** What is left is independent and still spans, which is exactly a basis.

A subspace has many bases, so we fix one rule to get one answer. **Go through the vectors from left to right and delete a vector exactly when it is a combination of the vectors before it.** Keep the survivors in their original order. In this course we enter a basis as the **columns of one matrix**.

---

## Example: removing a vector by inspection
:: role=example kp=basis-of-span id=basis-of-span-sec1

Find a basis of $S = \operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 3 \\ 2 \end{pmatrix}$.

**Step 1: go left to right.** $\mathbf{a}_1$ is not the zero vector, so it stays. $\mathbf{a}_2$ is not a multiple of $\mathbf{a}_1$ (the ratios $2/1$ and $-1/3$ differ), so it stays too.

**Step 2: test $\mathbf{a}_3$.** Two vectors in $\mathbb{R}^2$ that are not parallel already span the whole plane, so $\mathbf{a}_3$ must be a combination of them. Here we can see it:

$$\mathbf{a}_1 + \mathbf{a}_2 = \begin{pmatrix} 1 + 2 \\ 3 - 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 2 \end{pmatrix} = \mathbf{a}_3.$$

So $\mathbf{a}_3$ is redundant and we delete it.

**Step 3: write the basis.** $\{\mathbf{a}_1, \mathbf{a}_2\}$ is independent (not parallel) and spans $S$. As a matrix of columns:

$$\begin{pmatrix} 1 & 2 \\ 3 & -1 \end{pmatrix}.$$

---

:: role=check kp=basis-of-span id=basis-of-span-check-1a
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 3 \\ -4 \end{pmatrix}$ by inspection. Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}

**Solution:**
**Step:** Going left to right, $\mathbf{a}_1$ stays, and $\mathbf{a}_2$ stays because it is not parallel to $\mathbf{a}_1$ (one has a zero second entry, the other a zero first entry).
**Step:** Two non-parallel vectors in $\mathbb{R}^2$ span the plane, so $\mathbf{a}_3$ is a combination of them. Matching entries: $\mathbf{a}_3 = 3\mathbf{a}_1 - 2\mathbf{a}_2 = (3,\ -4)$.
**Step:** $\mathbf{a}_3$ is redundant, so the basis is $\{\mathbf{a}_1, \mathbf{a}_2\}$, and the matrix of columns is the one above.

---

:: role=check kp=basis-of-span id=basis-of-span-check-1b
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 0 \\ 3 \end{pmatrix}$ by inspection. Enter the basis vectors as the columns of one matrix.

**Answer:** \begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}

**Solution:**
**Step:** $\mathbf{a}_1$ is not the zero vector, so it stays. Next, $\mathbf{a}_2 = (4, 2) = 2\mathbf{a}_1$, so $\mathbf{a}_2$ is a combination of the vector before it and we delete it.
**Step:** Now test $\mathbf{a}_3 = (0, 3)$ against the survivor $\mathbf{a}_1 = (2, 1)$. They are not parallel (the first entry of $\mathbf{a}_3$ is $0$, the first entry of $\mathbf{a}_1$ is not), so $\mathbf{a}_3$ stays.
**Step:** The basis is $\{\mathbf{a}_1, \mathbf{a}_3\}$. Notice we deleted $\mathbf{a}_2$, the vector that is a multiple of an earlier one, and not $\mathbf{a}_1$.

---

## When inspection is not enough: pivot columns
:: role=tutorial kp=basis-of-span

With three or four vectors in $\mathbb{R}^3$, it is hard to see which one is a combination of the others. Let the row reduction decide.

1. Write the vectors as the **columns** of a matrix $[\mathbf{a}_1\ \mathbf{a}_2\ \cdots\ \mathbf{a}_n]$.
2. Row-reduce to an echelon form and find the **pivot columns**.
3. A column with a pivot is independent of the columns before it. A column without a pivot is a combination of the columns before it, so it is redundant.
4. The basis is the vectors in the pivot positions, **taken from the original matrix**. Row operations change the columns, so the reduced columns are not vectors of the span.

This is exactly the rule "delete a vector when it is a combination of the earlier ones", carried out by elimination.

---

## Example: a basis from the pivot columns
:: role=example kp=basis-of-span id=basis-of-span-sec2

Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$ with $\mathbf{a}_1 = (1, 2, 1)$, $\mathbf{a}_2 = (2, 4, 2)$, $\mathbf{a}_3 = (0, 1, 1)$, $\mathbf{a}_4 = (1, 3, 2)$.

**Step 1: build the matrix.** The vectors are the columns:

$$\begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 3 \\ 1 & 2 & 1 & 2 \end{bmatrix}.$$

**Step 2: reduce.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$, and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row:

$$\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 3: find the pivots.** The pivots sit in columns $1$ and $3$. Columns $2$ and $4$ have no pivot, so $\mathbf{a}_2$ and $\mathbf{a}_4$ are redundant.

**Step 4: take the vectors from the original matrix.** Columns $1$ and $3$ of the original are $\mathbf{a}_1 = (1, 2, 1)$ and $\mathbf{a}_3 = (0, 1, 1)$. So

$$\begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 1 & 1 \end{pmatrix}$$

has the basis vectors as columns. (Check: $\mathbf{a}_2 = 2\mathbf{a}_1$ and $\mathbf{a}_4 = \mathbf{a}_1 + \mathbf{a}_3$, so both really were redundant.)

---

:: role=check kp=basis-of-span id=basis-of-span-check-2a
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$ with $\mathbf{a}_1 = (1, 1, 0)$, $\mathbf{a}_2 = (2, 1, 1)$, $\mathbf{a}_3 = (3, 2, 1)$, $\mathbf{a}_4 = (0, 1, 2)$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 2 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}

**Solution:**
**Step:** Put the vectors in the columns: rows $[1\ \ 2\ \ 3\ \ 0]$, $[1\ \ 1\ \ 2\ \ 1]$, $[0\ \ 1\ \ 1\ \ 2]$. Then $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ -1\ \ 1]$.
**Step:** $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ 3]$. The echelon form has pivots in columns $1$, $2$ and $4$, and column $3$ has none, so $\mathbf{a}_3$ is redundant (indeed $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$).
**Step:** Take columns $1$, $2$, $4$ from the original matrix: $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_4$. These three vectors span all of $\mathbb{R}^3$, and they are the columns of the matrix above.

---

:: role=check kp=basis-of-span id=basis-of-span-check-2b
? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$ with $\mathbf{a}_1 = (0, 0, 0)$, $\mathbf{a}_2 = (1, 2, 2)$, $\mathbf{a}_3 = (2, 4, 4)$, $\mathbf{a}_4 = (0, 1, 3)$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{pmatrix}

**Solution:**
**Step:** The matrix has rows $[0\ \ 1\ \ 2\ \ 0]$, $[0\ \ 2\ \ 4\ \ 1]$, $[0\ \ 2\ \ 4\ \ 3]$. Column $1$ is all zeros, so it can never hold a pivot: the zero vector is always redundant.
**Step:** Use row $1$ to clear column $2$: $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 1]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 3]$. Then $R_3 := R_3 - 3R_2$ gives zeros. The pivots are in columns $2$ and $4$.
**Step:** Take columns $2$ and $4$ of the original matrix: $\mathbf{a}_2 = (1, 2, 2)$ and $\mathbf{a}_4 = (0, 1, 3)$. Column $3$ has no pivot because $\mathbf{a}_3 = 2\mathbf{a}_2$.

---

## Writing a removed vector in terms of the basis
:: role=tutorial kp=basis-of-span

Sometimes we are told a set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ and asked whether it is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$, and, if it is, for the combination $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

Put all four vectors in one matrix and reduce it **completely**, to reduced row echelon form:

$$[\mathbf{a}_1\ \mathbf{a}_2\ \mathbf{a}_3\ |\ \mathbf{a}_4] \sim \text{RREF}.$$

- If the first three columns all have pivots, they are independent. If the last column has **no** pivot, $\mathbf{a}_4$ is a combination of them. Together these say the three vectors are a basis of the span.
- Then the entries of the last column of the RREF are the coefficients $x_1, x_2, x_3$. Each pivot column of the RREF is a unit vector, so the last column is read off directly.
- If a first-three column has no pivot, or the last column has a pivot, the set is **not** a basis.

The RREF is needed, not just an echelon form: the coefficients are only visible when the pivots are $1$ and the entries above them are $0$.

---

## Example: is it a basis, and what are the coefficients?
:: role=example kp=basis-of-span id=basis-of-span-sec3

Let $\mathbf{a}_1 = (1, 0, 2)$, $\mathbf{a}_2 = (0, 1, 1)$, $\mathbf{a}_3 = (1, 1, 0)$ and $\mathbf{a}_4 = (5, 2, 3)$. Is $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$? If so, find $x_1 + x_2 + x_3$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

**Step 1: write the augmented matrix.** The first three vectors fill the left block and $\mathbf{a}_4$ is the right-hand column.

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 5 \\ 0 & 1 & 1 & 2 \\ 2 & 1 & 0 & 3 \end{array}\right].$$

**Step 2: reduce to RREF.** $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ -2\ \ -7]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ -3\ \ -9]$, and $R_3 := -\tfrac{1}{3}R_3$ gives $[0\ \ 0\ \ 1\ \ 3]$. Finally clear above the last pivot with $R_1 := R_1 - R_3$ and $R_2 := R_2 - R_3$:

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 3 \end{array}\right].$$

**Step 3: decide.** The first three columns each have a pivot and the last column has none. So $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is a basis of the span.

**Step 4: read the coefficients.** $x_1 = 2$, $x_2 = -1$, $x_3 = 3$. Check the first entry: $2(1) - 1(0) + 3(1) = 5$ ✓. So $x_1 + x_2 + x_3 = 2 - 1 + 3 = 4$.

---

:: role=check kp=basis-of-span id=basis-of-span-check-3a
? Let $\mathbf{a}_1 = (1, 2)$, $\mathbf{a}_2 = (3, -1)$ and $\mathbf{a}_3 = (-7, 7)$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$. Find $x_1 \cdot x_2$ where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** -6

**Solution:**
**Step:** Put the vectors in the augmented matrix $\left[\begin{array}{cc|c} 1 & 3 & -7 \\ 2 & -1 & 7 \end{array}\right]$ and reduce to RREF. $R_2 := R_2 - 2R_1$ gives $[0\ \ -7\ \ 21]$.
**Step:** $R_2 := -\tfrac{1}{7}R_2$ gives $[0\ \ 1\ \ -3]$, and $R_1 := R_1 - 3R_2$ gives $[1\ \ 0\ \ 2]$. The RREF is $\left[\begin{array}{cc|c} 1 & 0 & 2 \\ 0 & 1 & -3 \end{array}\right]$.
**Step:** So $x_1 = 2$ and $x_2 = -3$. Check: $2(1, 2) - 3(3, -1) = (2 - 9,\ 4 + 3) = (-7, 7)$ ✓. Then $x_1 \cdot x_2 = 2 \cdot (-3) = -6$.

---

:: role=check kp=basis-of-span id=basis-of-span-check-3b
? Let $\mathbf{a}_1 = (1, 1, 0)$, $\mathbf{a}_2 = (0, 1, 1)$, $\mathbf{a}_3 = (1, 0, 1)$ and $\mathbf{a}_4 = (0, 3, 1)$. The set $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$. Find $x_1 + x_2 + x_3$ where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

**Answer:** 2

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 3 \\ 0 & 1 & 1 & 1 \end{array}\right]$. Start with $R_2 := R_2 - R_1$, which gives $[0\ \ 1\ \ -1\ \ 3]$.
**Step:** $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 2\ \ -2]$, then $R_3 := \tfrac{1}{2}R_3$ gives $[0\ \ 0\ \ 1\ \ -1]$. Clear above: $R_1 := R_1 - R_3$ gives $[1\ \ 0\ \ 0\ \ 1]$ and $R_2 := R_2 + R_3$ gives $[0\ \ 1\ \ 0\ \ 2]$.
**Step:** The RREF has pivots in the first three columns and none in the last, so the set is a basis, with $x_1 = 1$, $x_2 = 2$, $x_3 = -1$. Check the second entry: $1 + 2 + 0 = 3$ ✓. So $x_1 + x_2 + x_3 = 2$.

---

# Lesson: recap
:: id=basis-of-span-recap minutes=5 title="Recap: a basis of a span"

## A basis of a span in one minute
:: role=tutorial kp=basis-of-span

A **basis** of a subspace is a set that spans it and is linearly independent. To get one from spanning vectors, delete every vector that is a combination of the others. Going left to right, delete a vector when it is a combination of the earlier ones. By inspection, look for a zero vector, a multiple of an earlier vector, or an obvious sum. Otherwise write the vectors as the columns of a matrix, row-reduce, and keep the vectors **from the original matrix** in the pivot columns. To write a removed vector $\mathbf{a}_4$ in terms of a basis, reduce $[\mathbf{a}_1\ \cdots\ \mathbf{a}_k\ |\ \mathbf{a}_4]$ all the way to RREF and read the last column.

**Fresh example.** For $\mathbf{a}_1 = (1, 2)$, $\mathbf{a}_2 = (2, 4)$, $\mathbf{a}_3 = (0, 1)$: $\mathbf{a}_2 = 2\mathbf{a}_1$ goes, $\mathbf{a}_3$ stays, so the basis is $\{(1, 2), (0, 1)\}$.
