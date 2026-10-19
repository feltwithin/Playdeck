---
topic: inverse-cofactor-method
title: The inverse of a 3×3 matrix by cofactors
order: 480
kps:
  - key: inverse-by-cofactors
    title: "Finding the inverse of a 3×3 matrix, or one entry of it, from the determinant and the transposed matrix of cofactors"
    prerequisites: [determinant-3x3/determinant-3x3, laplace-expansion/laplace-expansion, matrix-transpose/transpose-matrix, inverse-intro/inverse-by-verification]
---

# Lesson: full
:: id=inverse-cofactor-method-lesson minutes=18 title="The inverse of a 3×3 matrix by cofactors"

## Five steps from a determinant to an inverse
:: role=tutorial kp=inverse-by-cofactors

Row reduction is not the only way to invert a matrix. When the matrix is small, you can build the inverse straight from its **cofactors**. Recall from Laplace expansion that the minor $M_{ij}$ of an entry is the determinant left after deleting its row $i$ and column $j$, and its cofactor is $C_{ij} = (-1)^{i+j}M_{ij}$.

For an invertible $3\times 3$ matrix $A$, the inverse is

$$A^{-1} = \frac{1}{\det(A)}\,C^{T},$$

where $C$ is the **matrix of cofactors**: the matrix whose entry in row $i$, column $j$ is $C_{ij}$. In practice we do it in five steps.

1. Compute $\det(A)$. If it is $0$, there is no inverse and we stop.
2. Replace every entry of $A$ by its minor. This is the **matrix of minors**.
3. Apply the checkerboard of signs $\begin{bmatrix} + & - & + \\ - & + & - \\ + & - & + \end{bmatrix}$ to the minors. This gives $C$.
4. Transpose $C$.
5. Divide every entry of $C^T$ by $\det(A)$.

Why does this work? Multiply row $i$ of $A$ by column $i$ of $C^T$ and you get $a_{i1}C_{i1} + a_{i2}C_{i2} + a_{i3}C_{i3}$, which is exactly the Laplace expansion of $\det(A)$ along row $i$. Multiply row $i$ by a different column $j$ of $C^T$ and you get the expansion of a matrix that has two equal rows, whose determinant is $0$. So $A\,C^T$ has $\det(A)$ on the diagonal and $0$ elsewhere, that is $A\,C^T = \det(A)\,I$.

---

## Example: all five steps
:: role=example kp=inverse-by-cofactors id=inverse-by-cofactors-sec1

Find the inverse of $A = \begin{bmatrix} 1 & 2 & 0 \\ 3 & 1 & -1 \\ 2 & 0 & 1 \end{bmatrix}$.

**Step 1: the determinant.** Expand along the top row, using the minor of each entry:
$$\det(A) = 1\begin{vmatrix} 1 & -1 \\ 0 & 1 \end{vmatrix} - 2\begin{vmatrix} 3 & -1 \\ 2 & 1 \end{vmatrix} + 0 = 1(1) - 2(5) = -9.$$
It is not $0$, so $A$ is invertible.

**Step 2: the matrix of minors.** For each entry, cover its row and column and take the determinant of the $2\times 2$ block that is left. For example, the minor of the entry $3$ (row 2, column 1) uses rows 1 and 3 and columns 2 and 3: $\begin{vmatrix} 2 & 0 \\ 0 & 1 \end{vmatrix} = 2$. Doing this for all nine entries:
$$M = \begin{bmatrix} 1 & 5 & -2 \\ 2 & 1 & -4 \\ -2 & -1 & -5 \end{bmatrix}.$$

**Step 3: the matrix of cofactors.** Change the sign of the entries that sit on a $-$ in the checkerboard: positions $(1,2)$, $(2,1)$, $(2,3)$ and $(3,2)$. The others stay.
$$C = \begin{bmatrix} 1 & -5 & -2 \\ -2 & 1 & 4 \\ -2 & 1 & -5 \end{bmatrix}.$$

**Step 4: transpose.** Rows become columns:
$$C^{T} = \begin{bmatrix} 1 & -2 & -2 \\ -5 & 1 & 1 \\ -2 & 4 & -5 \end{bmatrix}.$$

**Step 5: divide by the determinant.**
$$A^{-1} = \frac{1}{-9}\begin{bmatrix} 1 & -2 & -2 \\ -5 & 1 & 1 \\ -2 & 4 & -5 \end{bmatrix} = \begin{bmatrix} -\tfrac19 & \tfrac29 & \tfrac29 \\ \tfrac59 & -\tfrac19 & -\tfrac19 \\ \tfrac29 & -\tfrac49 & \tfrac59 \end{bmatrix}.$$

**Check.** Row 1 of $A$ times column 1 of $C^T$ is $1\cdot 1 + 2\cdot(-5) + 0\cdot(-2) = -9 = \det(A)$, and row 1 of $A$ times column 2 of $C^T$ is $1\cdot(-2) + 2\cdot 1 + 0 = 0$. These are the entries of $\det(A)\,I$ that we expect.

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-1a
? Find the inverse of
$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{3} & -\frac{2}{3} & \frac{2}{3} \\ -\frac{1}{3} & \frac{2}{3} & \frac{1}{3} \\ \frac{1}{3} & \frac{1}{3} & -\frac{1}{3} \end{pmatrix}

**Solution:**
**Step:** The inverse is $A^{-1} = \tfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = 1(0-1) - 0 + 2(0-1) = -3$, which is not $0$, so the inverse exists.
**Step:** The matrix of minors is $\begin{bmatrix} -1 & -1 & -1 \\ -2 & -2 & 1 \\ -2 & 1 & 1 \end{bmatrix}$. Applying the checkerboard signs gives $C = \begin{bmatrix} -1 & 1 & -1 \\ 2 & -2 & -1 \\ -2 & -1 & 1 \end{bmatrix}$, and transposing gives $C^T = \begin{bmatrix} -1 & 2 & -2 \\ 1 & -2 & -1 \\ -1 & -1 & 1 \end{bmatrix}$.
**Step:** Dividing every entry of $C^T$ by $-3$ gives the matrix shown.

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-1b
? Find the inverse of
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 0 & 1 & 2 \\ 1 & 0 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{3} & -\frac{1}{3} & \frac{1}{3} \\ \frac{2}{3} & \frac{1}{3} & -\frac{4}{3} \\ -\frac{1}{3} & \frac{1}{3} & \frac{2}{3} \end{pmatrix}

**Solution:**
**Step:** Use $A^{-1} = \tfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = 2(1-0) - 1(0-2) + 1(0-1) = 3$, so the inverse exists.
**Step:** The matrix of minors is $\begin{bmatrix} 1 & -2 & -1 \\ 1 & 1 & -1 \\ 1 & 4 & 2 \end{bmatrix}$. With the checkerboard signs the cofactor matrix is $C = \begin{bmatrix} 1 & 2 & -1 \\ -1 & 1 & 1 \\ 1 & -4 & 2 \end{bmatrix}$, so $C^T = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 1 & -4 \\ -1 & 1 & 2 \end{bmatrix}$.
**Step:** Dividing every entry of $C^T$ by $3$ gives the matrix shown.

---

## Reading off a single entry
:: role=tutorial kp=inverse-by-cofactors

Sometimes you need only one entry of the inverse, and building the whole matrix is wasteful. Write $a'_{ij}$ for the entry in row $i$, column $j$ of $A^{-1}$. Since $A^{-1} = \tfrac{1}{\det(A)}C^T$ and the entry in row $i$, column $j$ of $C^T$ is the entry in row $j$, column $i$ of $C$,

$$a'_{ij} = \frac{C_{ji}}{\det(A)}, \qquad C_{ji} = (-1)^{j+i}M_{ji}.$$

**The two indices swap.** To get row $i$, column $j$ of the inverse, you use the cofactor of the entry in row $j$, column $i$ of $A$. This is the transpose at work, and it is the easiest place to slip.

So for one entry you compute only two things: $\det(A)$ and one cofactor.

---

## Example: one entry of the inverse
:: role=example kp=inverse-by-cofactors id=inverse-by-cofactors-sec2

Find the entry $a'_{32}$ of the inverse of $A = \begin{bmatrix} 3 & 0 & 1 \\ 2 & -1 & 4 \\ 1 & 2 & -2 \end{bmatrix}$.

**Step 1: the determinant.** Expanding along the top row:
$$\det(A) = 3\begin{vmatrix} -1 & 4 \\ 2 & -2 \end{vmatrix} - 0 + 1\begin{vmatrix} 2 & -1 \\ 1 & 2 \end{vmatrix} = 3(2-8) + (4+1) = -13.$$

**Step 2: pick the cofactor, with the indices swapped.** We want $a'_{32}$, so $i = 3$ and $j = 2$, and the formula needs $C_{ji} = C_{23}$. That is the cofactor of the entry in row 2, column 3 of $A$ (the entry $4$).

**Step 3: compute that cofactor.** Cover row 2 and column 3. What is left is $\begin{bmatrix} 3 & 0 \\ 1 & 2 \end{bmatrix}$, so $M_{23} = 6$. The sign is $(-1)^{2+3} = -1$, so $C_{23} = -6$.

**Step 4: divide.**
$$a'_{32} = \frac{C_{23}}{\det(A)} = \frac{-6}{-13} = \frac{6}{13}.$$

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-2a
? Find the entry $a'_{12}$ of the inverse of
$$A = \begin{bmatrix} 1 & 1 & 0 \\ 2 & 3 & 1 \\ 0 & 1 & 2 \end{bmatrix}.$$

**Answer:** -2

**Solution:**
**Step:** The formula is $a'_{ij} = C_{ji}/\det(A)$, so for $a'_{12}$ we need the cofactor $C_{21}$ (indices swapped). First, $\det(A) = 1(6-1) - 1(4-0) + 0 = 1$.
**Step:** $C_{21}$ is the cofactor of the entry in row 2, column 1. Covering that row and column leaves $\begin{bmatrix} 1 & 0 \\ 1 & 2 \end{bmatrix}$, so $M_{21} = 2$ and $C_{21} = (-1)^{2+1}\cdot 2 = -2$. Therefore $a'_{12} = \dfrac{-2}{1} = -2$.

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-2b
? Find the entry $a'_{21}$ of the inverse of
$$A = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 4 \\ -2 & 1 & 1 \end{bmatrix}.$$

**Answer:** -\frac{9}{4}

**Solution:**
**Step:** The formula is $a'_{ij} = C_{ji}/\det(A)$, so for $a'_{21}$ we need $C_{12}$. The determinant, expanding along the top row, is $\det(A) = 2(0-4) + 1(1+8) + 3(1-0) = -8 + 9 + 3 = 4$.
**Step:** $C_{12}$ is the cofactor of the entry in row 1, column 2. Covering that row and column leaves $\begin{bmatrix} 1 & 4 \\ -2 & 1 \end{bmatrix}$, so $M_{12} = 1 + 8 = 9$ and $C_{12} = (-1)^{1+2}\cdot 9 = -9$. Therefore $a'_{21} = \dfrac{-9}{4}$.

---

## Using one entry to find an unknown
:: role=tutorial kp=inverse-by-cofactors

If a matrix contains an unknown number $k$, the determinant and the cofactors usually contain $k$ too. A single entry of the inverse is then a fraction in $k$. When the problem tells you the value of that entry, you get an equation, and you solve it for $k$.

The plan: compute $\det(A)$ in terms of $k$, compute the one cofactor you need, form $a'_{ij} = C_{ji}/\det(A)$, set it equal to the given value, and solve.

---

## Example: finding $k$ from an entry of the inverse
:: role=example kp=inverse-by-cofactors id=inverse-by-cofactors-sec3

The entry $a'_{21}$ of the inverse of $A = \begin{bmatrix} 1 & 2 & 0 \\ k & 1 & 3 \\ 2 & 0 & 1 \end{bmatrix}$ equals $1$. Find $k$.

**Step 1: the determinant in terms of $k$.** Expanding along the top row:
$$\det(A) = 1(1-0) - 2(k-6) + 0 = 13 - 2k.$$

**Step 2: the cofactor we need.** For $a'_{21}$ the formula needs $C_{12}$. Covering row 1 and column 2 leaves $\begin{bmatrix} k & 3 \\ 2 & 1 \end{bmatrix}$, so $M_{12} = k - 6$, and $C_{12} = (-1)^{1+2}(k-6) = 6 - k$.

**Step 3: write the entry as a fraction in $k$.**
$$a'_{21} = \frac{C_{12}}{\det(A)} = \frac{6-k}{13-2k}.$$

**Step 4: use the given value.** The entry equals $1$, so $6 - k = 13 - 2k$. Adding $2k$ to both sides gives $6 + k = 13$, so $k = 7$.

**Check.** With $k = 7$ we get $\det(A) = 13 - 14 = -1$ and $C_{12} = -1$, so $a'_{21} = \frac{-1}{-1} = 1$ as required. Notice also that $\det(A)\ne 0$, so the inverse really exists.

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-3a
? The entry $a'_{11}$ of the inverse of
$$A = \begin{bmatrix} k & 1 & 0 \\ 2 & 1 & 1 \\ 0 & 3 & 1 \end{bmatrix}$$
equals $\dfrac16$. Find $k$.

**Answer:** 5

**Solution:**
**Step:** Expanding along the top row, $\det(A) = k(1-3) - 1(2-0) + 0 = -2k - 2$. For $a'_{11}$ the formula needs $C_{11}$, the cofactor of the top-left entry: covering row 1 and column 1 leaves $\begin{bmatrix} 1 & 1 \\ 3 & 1 \end{bmatrix}$, so $C_{11} = 1 - 3 = -2$.
**Step:** So $a'_{11} = \dfrac{-2}{-2k-2} = \dfrac{1}{k+1}$. Setting this equal to $\dfrac16$ gives $k + 1 = 6$, so $k = 5$. Then $\det(A) = -12 \ne 0$, so the inverse exists.

---

:: role=check kp=inverse-by-cofactors id=inverse-by-cofactors-check-3b
? The entry $a'_{31}$ of the inverse of
$$A = \begin{bmatrix} 1 & 2 & k \\ 0 & 1 & 1 \\ 2 & k & 0 \end{bmatrix}$$
equals $\dfrac25$. Find $k$.

**Answer:** 3

**Solution:**
**Step:** Expanding along the top row, $\det(A) = 1(0-k) - 2(0-2) + k(0-2) = -k + 4 - 2k = 4 - 3k$. For $a'_{31}$ the formula needs $C_{13}$. Covering row 1 and column 3 leaves $\begin{bmatrix} 0 & 1 \\ 2 & k \end{bmatrix}$, so $M_{13} = -2$, and the sign $(-1)^{1+3} = +1$ gives $C_{13} = -2$.
**Step:** So $a'_{31} = \dfrac{-2}{4-3k}$. Setting it equal to $\dfrac25$ gives $-10 = 2(4-3k) = 8 - 6k$, so $6k = 18$ and $k = 3$. Then $\det(A) = -5 \ne 0$, so the inverse exists.

---

# Lesson: recap
:: id=inverse-cofactor-method-recap minutes=4

## Method
:: role=tutorial kp=inverse-by-cofactors

To invert a $3\times 3$ matrix by cofactors: find $\det(A)$ (stop if it is $0$), form the matrix of minors, apply the checkerboard signs to get $C$, transpose, and divide by $\det(A)$:
$$A^{-1} = \frac{1}{\det(A)}\,C^T.$$
For one entry, use $a'_{ij} = C_{ji}/\det(A)$: the indices swap. If the matrix contains an unknown, write the entry as a fraction in it and solve.

Example: for $A = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$ the same recipe gives $\det(A) = 6$ and $C = \begin{bmatrix} 3 & -1 \\ 0 & 2 \end{bmatrix}$, so $A^{-1} = \tfrac16\begin{bmatrix} 3 & 0 \\ -1 & 2 \end{bmatrix}$.
