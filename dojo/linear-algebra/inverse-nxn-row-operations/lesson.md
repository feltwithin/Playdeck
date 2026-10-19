---
topic: inverse-nxn-row-operations
title: Inverse of an n×n matrix using row operations
order: 460
kps:
  - key: inverse-nxn
    title: "Finding the inverse of a 4×4 (or larger) matrix by reducing [A | I], reading its row operations, and recognising when no inverse exists"
    prerequisites: [inverse-3x3-row-operations/inverse-by-row-ops, gaussian-elimination-nxm/gaussian-nxm]
---

# Lesson: full
:: id=inverse-nxn-row-operations-lesson minutes=22 title="Inverse of an n×n matrix using row operations"

## The same method in any size
:: role=tutorial kp=inverse-nxn

Nothing about the method for $3\times 3$ matrices depends on the size. For a square $n\times n$ matrix $A$, write $A$ next to the $n\times n$ identity matrix and row reduce:
$$[\,A \mid I\,] \;\longrightarrow\; [\,I \mid A^{-1}\,].$$
The left half is driven to $I$ by row operations, and the right half receives **exactly the same operations**, so it ends as $A^{-1}$. The only thing that changes is the amount of bookkeeping: a $4\times 4$ matrix gives an array with $4$ rows and $8$ columns.

Two habits keep the bookkeeping safe. Name every operation, such as $R_3 := R_3 + 2R_2$, and apply it to **whole** rows, both halves. And change **one row per step**, so that you can always compare two consecutive matrices and see what happened.

A matrix with many zeros, such as a triangular one, needs only a few steps, because you only have to clear the entries that are not zero.

---

## Example: which operations turn $A$ into $I$?
:: role=example kp=inverse-nxn id=inverse-nxn-row-operations-sec1

Find row operations that transform
$$A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ -6 & 0 & 0 & 1 \end{bmatrix}$$
into the identity matrix, and give $A^{-1}$.

**Step 1: compare with $I_4$.** Row 1 is already right. Rows 2 and 3 are the rows $[0\ 0\ 1\ 0]$ and $[0\ 1\ 0\ 0]$, which are in each other's places. Row 4 is $[-6\ 0\ 0\ 1]$ and has an extra $-6$ in column 1.

**Step 2: fix the extra entry.** The entry $-6$ is in column 1, and row 1 has a $1$ there. Add $6$ times row 1 to row 4: $R_4 := R_4 + 6R_1$. Then $-6 + 6\cdot 1 = 0$, and the other entries of row 4 are unchanged because row 1 is zero elsewhere.

**Step 3: fix the swapped rows.** $R_2 \leftrightarrow R_3$ puts both rows where they belong. The operations are therefore $R_4 := R_4 + 6R_1$ and $R_2 \leftrightarrow R_3$, in either order, since they touch different rows.

**Step 4: the inverse.** Apply the same two operations to $I_4$. Adding $6R_1$ to row 4 gives the row $[6\ 0\ 0\ 1]$, and swapping rows 2 and 3 exchanges $[0\ 1\ 0\ 0]$ and $[0\ 0\ 1\ 0]$:
$$A^{-1} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 6 & 0 & 0 & 1 \end{bmatrix}.$$

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-1a
? The matrix $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & -2 & 1 \end{bmatrix}$ is turned into $I_4$ by exactly one row operation. Fill it in.

**Template:** $R_{\blank{4}} := R_{\blank{4}} + \left(\blank{2}\right)R_{\blank{3}}$

**Solution:**
**Step:** The only entry of $A$ that differs from the identity is the $-2$ in row 4, column 3. So row 4 is the row to change, and the helper row must have a $1$ in column 3 and zeros elsewhere, which is row 3.
**Step:** In column 3 we need $-2 + k\cdot 1 = 0$, so $k = 2$. The operation is $R_4 := R_4 + 2R_3$.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-1b
? The matrix $A = \begin{bmatrix} 1 & 0 & 4 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & -1 & 0 & 1 \end{bmatrix}$ is turned into $I_4$ by two row operations. Fill them in, in the order of the template.

**Template:** $R_{\blank{1}} := R_{\blank{1}} + \left(\blank{-4}\right)R_{\blank{3}}, \qquad R_{\blank{4}} := R_{\blank{4}} + \left(\blank{1}\right)R_{\blank{2}}$

**Solution:**
**Step:** There are two entries that differ from $I_4$: the $4$ in row 1, column 3 and the $-1$ in row 4, column 2. Each needs its own operation, on its own row.
**Step:** For the $4$ in column 3, the helper is row 3, which has a $1$ in that column: $4 + k = 0$ gives $k = -4$, so $R_1 := R_1 + (-4)R_3$.
**Step:** For the $-1$ in column 2, the helper is row 2: $-1 + k = 0$ gives $k = 1$, so $R_4 := R_4 + R_2$. The two operations change different rows, so they do not disturb each other.

---

## Completing a reduction and reading the inverse
:: role=tutorial kp=inverse-nxn

You are often asked for only part of the inverse, such as a single entry or the sum of a few entries. You still have to finish the reduction, but then you only read those entries. We name an entry of $B = A^{-1}$ by its position: $b_{ij}$ is in row $i$ and column $j$. The right half of $[\,I \mid B\,]$ is $B$ itself, so $b_{ij}$ is the entry in row $i$ of the right half, counting from the left of that half.

---

## Example: finish and read entries
:: role=example kp=inverse-nxn id=inverse-nxn-row-operations-sec2

The inverse $B$ of $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 2 & 1 & 0 & 0 \\ 0 & -5 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ is being found. The first step is shown:
$$[\,A \mid I\,] \xrightarrow{\;R_2 := R_2 + (-2)R_1\;} \left[\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & -2 & 1 & 0 & 0 \\ 0 & -5 & 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1 \end{array}\right]$$
Complete the process and find $b_{11} + b_{21} + b_{31}$.

**Step 1: what is left.** The left half still has a $-5$ in row 3, column 2. Row 2 has a pivot $1$ in that column, so we add $5$ times row 2 to row 3: $R_3 := R_3 + 5R_2$. Everything else on the left is already the identity.

**Step 2: apply it to both halves.** Row 3 is $[0\ -5\ 1\ 0 \mid 0\ 0\ 1\ 0]$ and $5R_2 = [0\ 5\ 0\ 0 \mid -10\ 5\ 0\ 0]$. Their sum is $[0\ 0\ 1\ 0 \mid -10\ 5\ 1\ 0]$. The left half is now $I_4$.

**Step 3: read the inverse.**
$$B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ -2 & 1 & 0 & 0 \\ -10 & 5 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

**Step 4: the requested sum.** The entries $b_{11}$, $b_{21}$ and $b_{31}$ form the first column: $1 + (-2) + (-10) = -11$.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-2a
? The inverse $B$ of $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 3 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ is being found. The first step is shown:
$$[\,A \mid I\,] \xrightarrow{\;R_2 := R_2 + (-3)R_1\;} \left[\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & -3 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1 \end{array}\right]$$
Complete the process and find $b_{11} + b_{21} + b_{31}$.

**Input:** $b_{11} + b_{21} + b_{31} =$
**Answer:** 4

**Solution:**
**Step:** The only entry left to clear on the left is the $2$ in row 3, column 2. Use $R_3 := R_3 + (-2)R_2$.
**Step:** On the right, row 3 becomes $[0\ \ 0\ \ 1\ \ 0] + (-2)[-3\ \ 1\ \ 0\ \ 0] = [6\ \ -2\ \ 1\ \ 0]$. The left half is now $I_4$, so the first column of $B$ is $(1,\ -3,\ 6,\ 0)$.
**Step:** $b_{11} + b_{21} + b_{31} = 1 - 3 + 6 = 4$.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-2b
? The inverse $B$ of $A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 1 \end{bmatrix}$ is being found. The first step is shown:
$$[\,A \mid I\,] \xrightarrow{\;R_1 \leftrightarrow R_2\;} \left[\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 1 & 0 & 0 & 0 & 1 \end{array}\right]$$
Complete the process and find $b_{12} + b_{21} + b_{43}$.

**Input:** $b_{12} + b_{21} + b_{43} =$
**Answer:** -1

**Solution:**
**Step:** The only entry left to clear on the left is the $3$ in row 4, column 3. Row 3 has a $1$ in that column, so use $R_4 := R_4 + (-3)R_3$.
**Step:** On the right, row 4 becomes $[0\ \ 0\ \ 0\ \ 1] + (-3)[0\ \ 0\ \ 1\ \ 0] = [0\ \ 0\ \ -3\ \ 1]$. The left half is now $I_4$.
**Step:** So $B$ has $b_{12} = 1$ (row 1 of the right half is $[0\ 1\ 0\ 0]$), $b_{21} = 1$ (row 2 is $[1\ 0\ 0\ 0]$) and $b_{43} = -3$. The sum is $1 + 1 - 3 = -1$.

---

## Inverting a triangular matrix from scratch
:: role=tutorial kp=inverse-nxn

A matrix that is already lower triangular with ones on the diagonal needs no scaling and no swaps. Go down the columns: use each pivot row to clear the nonzero entries **below** it, one operation per entry. Every operation uses a row that is already finished, so each one is easy to compute, and the right half is read off at the end.

---

## Example: a lower triangular $4\times 4$
:: role=example kp=inverse-nxn id=inverse-nxn-row-operations-sec3

Find the inverse of $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & -4 & 1 \end{bmatrix}$.

**Step 1: set up.** The diagonal is all ones. The only entries to clear are $2$ in position $(3,2)$ and $-4$ in position $(4,3)$.

**Step 2: clear the $2$.** $R_3 := R_3 + (-2)R_2$. On the right, row 3 becomes $[0\ 0\ 1\ 0] + (-2)[0\ 1\ 0\ 0] = [0\ -2\ 1\ 0]$.

**Step 3: clear the $-4$.** $R_4 := R_4 + 4R_3$. Row 3 is now finished, so we can use it. On the right, row 4 becomes $[0\ 0\ 0\ 1] + 4[0\ -2\ 1\ 0] = [0\ -8\ 4\ 1]$.

**Step 4: read the answer.** The left half is $I_4$, so
$$B^{-1} = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & -2 & 1 & 0 \\ 0 & -8 & 4 & 1 \end{bmatrix}.$$
Notice that $-8$ appears because the $-2$ in row 3 was passed on to row 4 by the second operation.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-3a
? Find the inverse of $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 2 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ -2 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & -3 & 1 \end{pmatrix}

**Solution:**
**Step:** The diagonal is all ones, so we only clear the $2$ in position $(2,1)$ and the $3$ in position $(4,3)$. The two operations act on different rows and different helper rows, so they do not interact.
**Step:** $R_2 := R_2 + (-2)R_1$ turns row 2 of the right half into $[-2\ \ 1\ \ 0\ \ 0]$, and $R_4 := R_4 + (-3)R_3$ turns row 4 into $[0\ \ 0\ \ -3\ \ 1]$. The inverse is the matrix shown, which has the same shape as $B$ with the signs of the two entries changed.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-3b
? Find the inverse of $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ -1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 2 & 0 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 1 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ -2 & -2 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The entries to clear are $-1$ in position $(2,1)$ and $2$ in position $(4,2)$. First use row 1: $R_2 := R_2 + R_1$. On the right, row 2 becomes $[0\ 1\ 0\ 0] + [1\ 0\ 0\ 0] = [1\ \ 1\ \ 0\ \ 0]$.
**Step:** Now row 2 is finished, so use it: $R_4 := R_4 + (-2)R_2$. On the right, row 4 becomes $[0\ 0\ 0\ 1] - 2[1\ 1\ 0\ 0] = [-2\ \ -2\ \ 0\ \ 1]$.
**Step:** The inverse is the matrix shown. The $-2$ in column 1 of row 4 appears because row 2 had already picked up a $1$ in column 1.

---

## When there is no inverse
:: role=tutorial kp=inverse-nxn

The method also tells you when **no** inverse exists. If, while reducing $[\,A \mid I\,]$, a row of the **left** half becomes all zeros, then $A$ cannot be reduced to $I$, and $A$ is **singular**: it has no inverse. This is the same thing as a column with no pivot, which you saw in elimination for systems. Do not keep going: no choice of operations can repair a zero row.

---

## Example: a full $4\times 4$ inverse
:: role=example kp=inverse-nxn id=inverse-nxn-row-operations-sec4

Find the inverse of $A = \begin{bmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.

**Step 1: plan.** The matrix is upper triangular with ones on the diagonal, so the pivots are already $1$ and nothing is below them. We only have to clear the entries **above** the diagonal, working from the bottom up so that each operation uses a finished row.

**Step 2: clear column 4.** $R_3 := R_3 + (-1)R_4$ gives row 3 as $[0\ 0\ 1\ 0 \mid 0\ 0\ 1\ -1]$.

**Step 3: clear column 3.** $R_2 := R_2 + (-1)R_3$ gives row 2 as $[0\ 1\ 0\ 0 \mid 0\ 1\ -1\ 1]$.

**Step 4: clear column 2.** $R_1 := R_1 + (-1)R_2$ gives row 1 as $[1\ 0\ 0\ 0 \mid 1\ -1\ 1\ -1]$.

**Step 5: read the answer.**
$$A^{-1} = \begin{bmatrix} 1 & -1 & 1 & -1 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 1 & -1 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$
The signs alternate because each operation passes on the previous row with the sign changed.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-4a
? Find the inverse of $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 2 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 2 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ -2 & 1 & 0 & 0 \\ 4 & -2 & 1 & 0 \\ -8 & 4 & -2 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is lower triangular with ones on the diagonal, so we clear the three $2$'s below the diagonal from the top down, using a finished row each time.
**Step:** $R_2 := R_2 + (-2)R_1$ makes row 2 of the right half $[-2\ \ 1\ \ 0\ \ 0]$. Then $R_3 := R_3 + (-2)R_2$ makes row 3 $[0\ 0\ 1\ 0] - 2[-2\ 1\ 0\ 0] = [4\ \ -2\ \ 1\ \ 0]$.
**Step:** Finally $R_4 := R_4 + (-2)R_3$ makes row 4 $[0\ 0\ 0\ 1] - 2[4\ -2\ 1\ 0] = [-8\ \ 4\ \ -2\ \ 1]$. The right half is the inverse shown.

---

:: role=check kp=inverse-nxn id=inverse-nxn-row-operations-check-4b
? You row reduce $[\,A \mid I\,]$ for $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 6 \\ 1 & 0 & 1 \end{bmatrix}$. After $R_2 := R_2 + (-2)R_1$, row 2 of the left half is $[0\ \ 0\ \ 0]$. What does this tell you?

1. $A$ is invertible, and the right half of row 2 gives its inverse
2. $A$ is invertible, but a row swap is needed first
3. $A$ is singular, so it has no inverse
4. $A$ is invertible if and only if $\det(A) = 0$
5. $A$ is singular, but it still has an inverse

**Correct:** 3

**Solution:**
**Step:** If $A$ had an inverse, row reduction would reach $I$ on the left. Every row of $I$ has a $1$ in it, so no row of the left half can be all zeros at the end.
**Step:** A zero row in the left half cannot be repaired. It appears because one row of $A$ is a combination of the others, here row 2 is $2$ times row 1, and row operations are reversible, so that dependence cannot be removed. The identity has no such dependence, so $A$ can never reach it.
**Step:** So $A$ is singular and has no inverse, option 3. Options 1 and 2 claim an inverse, option 4 reverses the determinant test, and option 5 contradicts the meaning of singular.

---

# Lesson: recap
:: id=inverse-nxn-row-operations-recap minutes=4

## Method
:: role=tutorial kp=inverse-nxn

For any square $A$, row reduce $[\,A \mid I\,]$ to $[\,I \mid A^{-1}\,]$, applying every operation to both halves. Triangular matrices need only the operations that clear the off-diagonal entries, one per entry, always using a finished row. To read an entry $b_{ij}$ of the inverse, finish the reduction and take row $i$, column $j$ of the right half. A zero row in the left half means $A$ is singular and has no inverse.

Example: $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 5 & 0 & 1 \end{bmatrix}$ needs only $R_4 := R_4 + (-5)R_2$, so $A^{-1}$ is $A$ with the $5$ replaced by $-5$.
