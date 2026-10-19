---
topic: determinant-row-operations
title: Row and column operations on determinants
order: 370
kps:
  - key: determinant-row-operations
    title: "Tracking how swapping, scaling and adding multiples of rows or columns change a determinant"
    prerequisites: [determinant-properties/determinant-properties, elementary-row-operations/apply-row-operation]
---

# Lesson: full
:: id=determinant-row-operations-lesson minutes=22 title="Row and column operations on determinants"

## Three operations, three effects
:: role=tutorial kp=determinant-row-operations

A matrix has three elementary row operations: swap two rows, multiply a row by a nonzero number, and add a multiple of one row to another. Each one changes the determinant in its own, predictable way.

- **Swap two rows:** the determinant changes **sign**.
- **Multiply a row by $k$:** the determinant is multiplied by $k$.
- **Add a multiple of one row to another row:** the determinant does **not change**.

Test it on $\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = -2$. Swapping the rows gives $\begin{vmatrix} 3 & 4 \\ 1 & 2 \end{vmatrix} = 2$, the opposite sign. Doubling row $1$ gives $\begin{vmatrix} 2 & 4 \\ 3 & 4 \end{vmatrix} = -4$, twice the old value. Adding twice row $1$ to row $2$ gives $\begin{vmatrix} 1 & 2 \\ 5 & 8 \end{vmatrix} = -2$, unchanged.

---

## Example: swapping rows
:: role=example kp=determinant-row-operations id=determinant-row-operations-sec1

Let $A$ be a $4\times 4$ matrix with $\det(A) = 9$. The matrix $B$ is obtained from $A$ by the operation $R_2 \leftrightarrow R_4$. Find $\det(B)$.

**Step 1: name the operation.** $R_2 \leftrightarrow R_4$ swaps two rows.

**Step 2: apply the rule.** A swap changes the sign of the determinant, so $\det(B) = -\det(A)$.

**Step 3: substitute.** $\det(B) = -9$.

**Step 4: note.** Which rows were swapped, and the size $4\times 4$, make no difference.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-1a
? Let $A$ be a $3\times 3$ matrix with $\det(A) = 14$. The matrix $B$ is obtained from $A$ by the operation $R_1 \leftrightarrow R_3$. Find $\det(B)$.

**Answer:** -14

**Solution:**
**Step:** The operation $R_1 \leftrightarrow R_3$ swaps two rows, and a swap changes the sign of the determinant.
**Step:** $\det(B) = -\det(A) = -14$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-1b
? Let $A$ be a $4\times 4$ matrix with $\det(A) = 6$. The matrix $B$ is obtained from $A$ by the operations $R_1 \leftrightarrow R_2$ and then $R_2 \leftrightarrow R_3$. Find $\det(B)$.

**Answer:** 6

**Solution:**
**Step:** Each swap changes the sign of the determinant. There are two swaps, so the sign changes twice.
**Step:** $\det(B) = -(-6) = 6$. An even number of swaps leaves the determinant as it was.

---

## Scaling one row
:: role=tutorial kp=determinant-row-operations

If you multiply **one row** by a number $k$, the determinant is multiplied by $k$. In the other direction, a common factor in one row can be **pulled out** in front of the determinant:

$$\begin{vmatrix} k\,p & k\,q \\ r & s \end{vmatrix} = k\begin{vmatrix} p & q \\ r & s \end{vmatrix}.$$

Only that row is scaled. The other rows do not change, and neither does the factor in front of them.

---

## Example: scaling a row
:: role=example kp=determinant-row-operations id=determinant-row-operations-sec2

Let $A$ be a $5\times 5$ matrix with $\det(A) = 24$. The matrix $B$ is obtained from $A$ by $R_2 := \dfrac{1}{6}R_2$. Find $\det(B)$.

**Step 1: name the operation.** $R_2 := \frac16 R_2$ multiplies one row by $\frac16$.

**Step 2: apply the rule.** The determinant is multiplied by the same number: $\det(B) = \dfrac16\det(A)$.

**Step 3: substitute.** $\det(B) = \dfrac16\cdot 24 = 4$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-2a
? Let $A$ be a $4\times 4$ matrix with $\det(A) = 15$. The matrix $B$ is obtained from $A$ by $R_3 := -\dfrac{2}{3}R_3$. Find $\det(B)$.

**Answer:** -10

**Solution:**
**Step:** The operation multiplies one row by $-\frac23$, so the determinant is multiplied by $-\frac23$.
**Step:** $\det(B) = -\dfrac23\cdot 15 = -10$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-2b
? Let $A$ be a $6\times 6$ matrix with $\det(A) = -40$. The matrix $B$ is obtained from $A$ by $R_1 := 5R_1$. Find $\det(B)$.

**Answer:** -200

**Solution:**
**Step:** The operation multiplies one row by $5$, so the determinant is multiplied by $5$.
**Step:** $\det(B) = 5\cdot(-40) = -200$. Only one row was scaled, so we use the factor $5$ once, not $5^6$.

---

## Scaling the whole matrix
:: role=tutorial kp=determinant-row-operations

Multiplying a **whole** $n\times n$ matrix by $k$ multiplies **every** row by $k$. Each of the $n$ rows brings out one factor of $k$, so

$$\det(kA) = k^n\det(A).$$

Compare the two cases: one row scaled gives one factor $k$, and the whole matrix scaled gives $k^n$. The exponent is the **size** of the matrix. The same rule makes sense for a transpose or an inverse inside $kA$: first use $k^n$, then the other rules.

---

## Example: scaling the whole matrix
:: role=example kp=determinant-row-operations id=determinant-row-operations-sec3

Let $A$ be a $4\times 4$ matrix with $\det(A) = 3$. Find $\det(-2A)$.

**Step 1: the rule.** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$.

**Step 2: read $k$ and $n$.** Here $k = -2$ and $n = 4$.

**Step 3: compute.** $\det(-2A) = (-2)^4\cdot 3 = 16\cdot 3 = 48$.

**Step 4: note.** The exponent $4$ is even, so the sign of $k$ vanishes. For a $3\times 3$ matrix, $(-2)^3 = -8$ would keep it.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-3a
? Let $A$ be a $3\times 3$ matrix with $\det(A) = 6$. Find $\det(4A)$.

**Answer:** 384

**Solution:**
**Step:** For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$. Here $k = 4$ and $n = 3$.
**Step:** $\det(4A) = 4^3\cdot 6 = 64\cdot 6 = 384$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-3b
? Let $A$ be a $5\times 5$ matrix with $\det(A) = 3$. Find $\det(-A)$.

**Answer:** -3

**Solution:**
**Step:** The matrix $-A$ is $kA$ with $k = -1$. For an $n\times n$ matrix, $\det(kA) = k^n\det(A)$, and here $n = 5$.
**Step:** $\det(-A) = (-1)^5\cdot 3 = -3$, because an odd power of $-1$ is $-1$.

---

## Several operations at once
:: role=tutorial kp=determinant-row-operations

To find the determinant after **several** operations, take them one at a time and keep a running answer. Start with $\det(A)$. A swap flips its sign. Scaling a row by $k$ multiplies it by $k$. Adding a multiple of a row changes nothing, so skip it.

---

## Example: three operations in a row
:: role=example kp=determinant-row-operations id=determinant-row-operations-sec4

Let $A$ be a $6\times 6$ matrix with $\det(A) = 4$. The matrix $B$ is obtained from $A$ by $R_2 \leftrightarrow R_3$, then $R_1 := 3R_1$, then $R_5 := R_5 - 2R_4$. Find $\det(B)$.

**Step 1: the swap.** $R_2 \leftrightarrow R_3$ changes the sign: the running value goes from $4$ to $-4$.

**Step 2: the scaling.** $R_1 := 3R_1$ multiplies by $3$: $-4\cdot 3 = -12$.

**Step 3: the addition.** $R_5 := R_5 - 2R_4$ adds a multiple of another row, which does not change the determinant. The value stays $-12$.

**Step 4: result.** $\det(B) = -12$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-4a
? Let $A$ be a $4\times 4$ matrix with $\det(A) = 9$. The matrix $B$ is obtained from $A$ by $R_3 \leftrightarrow R_4$ and $R_1 := R_1 - 4R_2$. Find $\det(B)$.

**Answer:** -9

**Solution:**
**Step:** $R_3 \leftrightarrow R_4$ is a swap, so the sign changes: $9 \to -9$.
**Step:** $R_1 := R_1 - 4R_2$ adds a multiple of another row, so the determinant stays unchanged, and $\det(B) = -9$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-4b
? Let $A$ be a $5\times 5$ matrix with $\det(A) = 10$. The matrix $B$ is obtained from $A$ by $R_1 \leftrightarrow R_5$, $R_3 := \dfrac{1}{2}R_3$ and $R_2 := R_2 - 7R_4$. Find $\det(B)$.

**Answer:** -5

**Solution:**
**Step:** $R_1 \leftrightarrow R_5$ is a swap: the running value goes from $10$ to $-10$.
**Step:** $R_3 := \frac12 R_3$ multiplies the determinant by $\frac12$: $-10\cdot\frac12 = -5$.
**Step:** $R_2 := R_2 - 7R_4$ adds a multiple of another row, so nothing changes and $\det(B) = -5$.

---

## Which operation was used, and columns too
:: role=tutorial kp=determinant-row-operations

If two matrices have the **same** determinant, the operation between them cannot be a swap or a scaling (unless $k = 1$). It must be of the form

$$R_j := R_j + k\,R_i, \qquad i \neq j.$$

To find it, look for the **one row that changed** ($j$), then find the helper row $i$ and the number $k$ that turn the old row into the new one.

Everything above works for **columns** as well, because $\det(A^T) = \det(A)$ turns a column operation into a row operation. Swapping two columns changes the sign, scaling a column by $k$ multiplies the determinant by $k$, and adding a multiple of one column to another changes nothing.

---

## Example: finding the operation
:: role=example kp=determinant-row-operations id=determinant-row-operations-sec5

The matrices $X$ and $Y$ have the same determinant. Which row operation takes $X$ to $Y$?

$$X = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 1 \\ 4 & 1 & 6 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 1 \\ 0 & -7 & -6 \end{bmatrix}$$

**Step 1: the type.** Equal determinants mean the operation is $R_j := R_j + kR_i$.

**Step 2: the row that changed.** Rows $1$ and $2$ are the same, so only row $3$ changed: $j = 3$.

**Step 3: the multiplier.** The first entry went from $4$ to $0$. Row $1$ starts with $1$, so $4 + k\cdot 1 = 0$ gives $k = -4$.

**Step 4: check.** Row $3$ is $(4,\ 1,\ 6)$ and $-4$ times row $1$ is $(-4,\ -8,\ -12)$. Their sum is $(0,\ -7,\ -6)$, which is row $3$ of $Y$.

**Step 5: answer.** $R_3 := R_3 + (-4)R_1$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-5a
? The matrices $X$ and $Y$ have the same determinant. Fill in the row operation that takes $X$ to $Y$.

$$X = \begin{bmatrix} 1 & -1 & 4 \\ 2 & 0 & 1 \\ 3 & 5 & -2 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 & -1 & 4 \\ 5 & -3 & 13 \\ 3 & 5 & -2 \end{bmatrix}$$

**Template:** $R_{\blank{2}} := R_{\blank{2}} + \left(\blank{3}\right)R_{\blank{1}}$

**Solution:**
**Step:** Equal determinants mean the operation has the form $R_j := R_j + kR_i$. Rows $1$ and $3$ are the same in $X$ and $Y$, so only row $2$ changed, and $j = 2$.
**Step:** The first entry of row $2$ went from $2$ to $5$. Row $1$ starts with $1$, so $2 + k\cdot 1 = 5$ gives $k = 3$.
**Step:** Check the other columns: $0 + 3\cdot(-1) = -3$ and $1 + 3\cdot 4 = 13$. So the operation is $R_2 := R_2 + 3R_1$.

---

:: role=check kp=determinant-row-operations id=determinant-row-operations-check-5b
? Let $A$ be a $3\times 3$ matrix with $\det(A) = 7$. The matrix $B$ is obtained from $A$ by the column operations $C_2 := C_2 + 3C_1$ and then $C_1 \leftrightarrow C_3$. Find $\det(B)$.

**Answer:** -7

**Solution:**
**Step:** Column operations change the determinant just as row operations do: a swap flips the sign, scaling multiplies by the factor, and adding a multiple of a column changes nothing.
**Step:** $C_2 := C_2 + 3C_1$ adds a multiple of another column, so the determinant stays $7$.
**Step:** $C_1 \leftrightarrow C_3$ swaps two columns, so the sign flips: $\det(B) = -7$.

---

# Lesson: recap
:: id=determinant-row-operations-recap minutes=4

## Method
:: role=tutorial kp=determinant-row-operations

Swapping two rows (or columns) changes the sign of the determinant. Multiplying one row by $k$ multiplies the determinant by $k$. Adding a multiple of one row to another changes nothing. Scaling a whole $n\times n$ matrix gives $\det(kA) = k^n\det(A)$. With several operations, follow them one at a time. Equal determinants mean the operation is $R_j := R_j + kR_i$.

Example: if $\det(A) = 5$ for a $3\times 3$ matrix, then swapping two rows gives $-5$, doubling one row gives $10$, and $\det(2A) = 2^3\cdot 5 = 40$.
