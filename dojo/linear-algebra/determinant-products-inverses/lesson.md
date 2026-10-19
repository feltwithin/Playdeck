---
topic: determinant-products-inverses
title: Determinants of products, inverses and sums of rows
order: 360
kps:
  - key: determinant-products-inverses
    title: "Using det(MN) = det(M)det(N), det(A^-1) = 1/det(A) and linearity in a row or column to find determinants"
    prerequisites: [determinant-properties/determinant-properties, matrix-multiplication/multiply-matrices]
---

# Lesson: full
:: id=determinant-products-inverses-lesson minutes=16 title="Determinants of products, inverses and sums of rows"

## The determinant of a product
:: role=tutorial kp=determinant-products-inverses

Multiplying two big matrices and then taking the determinant is slow. There is a shortcut: for two square matrices $M$ and $N$ of the same size,

$$\det(MN) = \det(M)\cdot\det(N).$$

The determinant of a product is the **product of the determinants**. So we find each determinant on its own, which is often easy because the factors are triangular, and multiply the two numbers. We never form $MN$.

This works for a product only. It does **not** work for a sum: $\det(M+N)$ is usually different from $\det(M)+\det(N)$.

---

## Example: a product of two matrices
:: role=example kp=determinant-products-inverses id=determinant-products-inverses-sec1

Given

$$A = \begin{bmatrix} 2 & 1 & 7 \\ 0 & -3 & 4 \\ 0 & 0 & 5 \end{bmatrix}\begin{bmatrix} -1 & 3 & 2 \\ 0 & 4 & -1 \\ 0 & 6 & -2 \end{bmatrix},$$

find $\det(A)$.

**Step 1: split the product.** $A = MN$, where $M$ is the first matrix and $N$ is the second, so $\det(A) = \det(M)\cdot\det(N)$.

**Step 2: the first factor.** $M$ has zeros below its diagonal, so it is upper triangular. Its determinant is the product of the diagonal: $2\cdot(-3)\cdot 5 = -30$.

**Step 3: the second factor.** $N$ is not triangular, but its first column is $-1,\ 0,\ 0$. Expanding down column $1$ gives $\det(N) = -1\cdot(-1)^{1+1}\begin{vmatrix} 4 & -1 \\ 6 & -2 \end{vmatrix}$.

**Step 4: the small determinant.** $\begin{vmatrix} 4 & -1 \\ 6 & -2 \end{vmatrix} = 4(-2) - (-1)(6) = -8 + 6 = -2$, so $\det(N) = -1\cdot(-2) = 2$.

**Step 5: multiply.** $\det(A) = (-30)\cdot 2 = -60$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-1a
? Given

$$A = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 0 \\ 5 & 4 & 2 \end{bmatrix}\begin{bmatrix} 1 & 6 & -3 \\ 0 & 2 & 9 \\ 0 & 0 & -4 \end{bmatrix},$$

find $\det(A)$.

**Answer:** 48

**Solution:**
**Step:** For square matrices of the same size, $\det(MN) = \det(M)\cdot\det(N)$, so we find the two determinants separately.
**Step:** The first matrix is lower triangular, so its determinant is $3\cdot(-1)\cdot 2 = -6$. The second is upper triangular, so its determinant is $1\cdot 2\cdot(-4) = -8$.
**Step:** $\det(A) = (-6)\cdot(-8) = 48$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-1b
? Given

$$A = \begin{bmatrix} 2 & -3 \\ 1 & 4 \end{bmatrix}\begin{bmatrix} 5 & 1 \\ -2 & 3 \end{bmatrix},$$

find $\det(A)$.

**Answer:** 187

**Solution:**
**Step:** For square matrices of the same size, $\det(MN) = \det(M)\cdot\det(N)$. For a $2\times 2$ matrix, $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$.
**Step:** The first determinant is $2\cdot 4 - (-3)\cdot 1 = 8 + 3 = 11$. The second is $5\cdot 3 - 1\cdot(-2) = 15 + 2 = 17$.
**Step:** $\det(A) = 11\cdot 17 = 187$.

---

## The determinant of an inverse
:: role=tutorial kp=determinant-products-inverses

The inverse $A^{-1}$ of a square matrix $A$ is the matrix with $A\,A^{-1} = I$. It exists only when $\det(A) \neq 0$.

Take the determinant of both sides of $A\,A^{-1} = I$. The product rule on the left and $\det(I) = 1$ on the right give

$$\det(A)\cdot\det(A^{-1}) = 1, \qquad\text{so}\qquad \det(A^{-1}) = \frac{1}{\det(A)}.$$

To find $\det(A^{-1})$ we never compute $A^{-1}$: we find $\det(A)$ and take its reciprocal.

---

## Example: the determinant of an inverse
:: role=example kp=determinant-products-inverses id=determinant-products-inverses-sec2

Find $\det(A^{-1})$ for

$$A = \begin{bmatrix} 1 & 3 & 0 \\ 2 & -1 & 4 \\ 0 & 5 & 0 \end{bmatrix}.$$

**Step 1: the rule.** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so we first need $\det(A)$.

**Step 2: pick a line.** Row $3$ is $0,\ 5,\ 0$, so expanding along it leaves one term, the one with the $5$ in position $(3,2)$.

**Step 3: expand.** The sign is $(-1)^{3+2} = -1$, so $\det(A) = 5\cdot(-1)\begin{vmatrix} 1 & 0 \\ 2 & 4 \end{vmatrix} = -5\cdot 4 = -20$.

**Step 4: invert.** $\det(A) = -20 \neq 0$, so $A$ is invertible, and $\det(A^{-1}) = \dfrac{1}{-20} = -\dfrac{1}{20}$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-2a
? Find $\det(A^{-1})$ for

$$A = \begin{bmatrix} 4 & -2 \\ 3 & 5 \end{bmatrix}.$$

**Answer:** 1/26

**Solution:**
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so we need $\det(A)$ first.
**Step:** For a $2\times 2$ matrix, $\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc$, so $\det(A) = 4\cdot 5 - (-2)\cdot 3 = 20 + 6 = 26$.
**Step:** $\det(A) = 26 \neq 0$, so $\det(A^{-1}) = \dfrac{1}{26}$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-2b
? Find $\det(A^{-1})$ for

$$A = \begin{bmatrix} 3 & 0 & 1 \\ 2 & 4 & 5 \\ 0 & 0 & -2 \end{bmatrix}.$$

**Answer:** -1/24

**Solution:**
**Step:** For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$, so we need $\det(A)$ first.
**Step:** Row $3$ is $0,\ 0,\ -2$. Expanding along it leaves the entry $-2$ in position $(3,3)$, with sign $(-1)^{3+3} = +1$.
**Step:** $\det(A) = -2\begin{vmatrix} 3 & 0 \\ 2 & 4 \end{vmatrix} = -2\cdot 12 = -24$.
**Step:** $\det(A) \neq 0$, so $\det(A^{-1}) = \dfrac{1}{-24} = -\dfrac{1}{24}$.

---

## Linearity in a row or column
:: role=tutorial kp=determinant-products-inverses

The determinant is **linear in each row and each column**. If one row is a sum of two rows, the determinant splits into two determinants that differ only in that row:

$$\begin{vmatrix} p_1 + q_1 & p_2 + q_2 \\ x & y \end{vmatrix} = \begin{vmatrix} p_1 & p_2 \\ x & y \end{vmatrix} + \begin{vmatrix} q_1 & q_2 \\ x & y \end{vmatrix}.$$

All other rows stay the same. The same holds for a column that is a sum.

To use it on a **given** determinant, write the changed row as (the row of the given determinant) plus (a leftover row), and split. The given determinant is a known number. The leftover determinant is usually easy, because the leftover row has many zeros.

One more fact helps: a determinant with **two equal rows** (or two equal columns) is $0$. You will see why in a later lesson.

---

## Example: splitting off a leftover row
:: role=example kp=determinant-products-inverses id=determinant-products-inverses-sec3

Given

$$\begin{vmatrix} x & y & z \\ 2 & 1 & 0 \\ 1 & 3 & 4 \end{vmatrix} = 5,$$

find

$$\begin{vmatrix} x & y & z - 2 \\ 2 & 1 & 0 \\ 1 & 3 & 4 \end{vmatrix}.$$

**Step 1: compare.** Only row $1$ changed: it was $(x,\ y,\ z)$ and is now $(x,\ y,\ z-2)$. We write it as $(x,\ y,\ z) + (0,\ 0,\ -2)$.

**Step 2: split.** By linearity in row $1$, the new determinant equals

$$\begin{vmatrix} x & y & z \\ 2 & 1 & 0 \\ 1 & 3 & 4 \end{vmatrix} + \begin{vmatrix} 0 & 0 & -2 \\ 2 & 1 & 0 \\ 1 & 3 & 4 \end{vmatrix}.$$

**Step 3: the given part.** The first determinant is the given one, so it equals $5$.

**Step 4: the leftover part.** Expand the second along row $1$. Only the $-2$ in position $(1,3)$ survives, with sign $(-1)^{1+3} = +1$: it equals $-2\begin{vmatrix} 2 & 1 \\ 1 & 3 \end{vmatrix} = -2\cdot 5 = -10$.

**Step 5: add.** The answer is $5 + (-10) = -5$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-3a
? Given

$$\begin{vmatrix} a + 2 & 3 \\ b & 5 \end{vmatrix} = 9,$$

find

$$\begin{vmatrix} a + 1 & 3 \\ b + 3 & 5 \end{vmatrix}.$$

**Answer:** -5

**Solution:**
**Step:** Only column $1$ changed: it was $(a+2,\ b)$ and is now $(a+1,\ b+3)$. We write it as $(a+2,\ b) + (-1,\ 3)$.
**Step:** By linearity in column $1$, the new determinant is $\begin{vmatrix} a+2 & 3 \\ b & 5 \end{vmatrix} + \begin{vmatrix} -1 & 3 \\ 3 & 5 \end{vmatrix}$.
**Step:** The first determinant is the given $9$. The second is $(-1)\cdot 5 - 3\cdot 3 = -5 - 9 = -14$.
**Step:** The answer is $9 + (-14) = -5$.

---

:: role=check kp=determinant-products-inverses id=determinant-products-inverses-check-3b
? Find

$$\begin{vmatrix} 52 & 31 & 40 \\ 5 & 2 & 7 \\ 52 & 31 & 41 \end{vmatrix}.$$

**Answer:** -51

**Solution:**
**Step:** Rows $1$ and $3$ differ only in the last entry. Write row $3$ as $(52,\ 31,\ 40) + (0,\ 0,\ 1)$, so row $3$ is row $1$ plus a leftover row.
**Step:** By linearity in row $3$, the determinant is $\begin{vmatrix} 52 & 31 & 40 \\ 5 & 2 & 7 \\ 52 & 31 & 40 \end{vmatrix} + \begin{vmatrix} 52 & 31 & 40 \\ 5 & 2 & 7 \\ 0 & 0 & 1 \end{vmatrix}$.
**Step:** The first determinant has two equal rows, so it is $0$. The second expands along row $3$ to $1\cdot\begin{vmatrix} 52 & 31 \\ 5 & 2 \end{vmatrix} = 104 - 155 = -51$.
**Step:** The answer is $0 + (-51) = -51$.

---

# Lesson: recap
:: id=determinant-products-inverses-recap minutes=3

## Method
:: role=tutorial kp=determinant-products-inverses

For square matrices of the same size, $\det(MN) = \det(M)\det(N)$: find each determinant separately and multiply. This fails for sums. For an invertible matrix, $\det(A^{-1}) = \dfrac{1}{\det(A)}$: find $\det(A)$ and take the reciprocal. The determinant is linear in each row and column: if a row of the new matrix is a row of the given matrix plus a leftover row, split it, use the given value for the first part and evaluate the small leftover determinant. A determinant with two equal rows is $0$.

Example: if $\det(A) = 4$ and $\det(B) = -3$, then $\det(AB) = -12$ and $\det(A^{-1}) = \dfrac14$.
