---
topic: inverse-3x3-row-operations
title: Inverse of a 3×3 matrix using row operations
order: 450
kps:
  - key: inverse-by-row-ops
    title: "Finding the inverse of a 3×3 matrix by reducing [A | I] to [I | A⁻¹], and reading the row operations of that reduction"
    prerequisites: [reduced-row-echelon-form/rref, elementary-row-operations/choose-row-operation, inverse-intro/inverse-by-verification, determinant-3x3/determinant-3x3]
---

# Lesson: full
:: id=inverse-3x3-row-operations-lesson minutes=22 title="Inverse of a 3×3 matrix using row operations"

## The idea: reduce $[A\,|\,I]$
:: role=tutorial kp=inverse-by-row-ops

There is no short formula for the inverse of a $3\times 3$ matrix, but there is a method that always works: **write $A$ and the identity matrix $I$ side by side, and row reduce until the left half becomes $I$.** The right half has then become $A^{-1}$:
$$[\,A \mid I\,] \;\longrightarrow\; [\,I \mid A^{-1}\,].$$

Why this works: every row operation is the same as multiplying on the left by some matrix. Reducing $A$ to $I$ uses a list of operations $E_1, E_2, \dots, E_k$ with $E_k\cdots E_2E_1A = I$. That product $E_k\cdots E_1$ is therefore $A^{-1}$. The right half started as $I$ and received the same operations, so it ends as $E_k\cdots E_1\,I = A^{-1}$.

The rules are the ones you already know for reduced row echelon form. Work column by column, make each pivot a $1$, clear the rest of its column, and apply **every operation to the whole row, both halves**. We write $R_j := R_j + kR_i$ for "add $k$ times row $i$ to row $j$", $R_i := kR_i$ for scaling, and $R_i \leftrightarrow R_j$ for a swap.

---

## Example: which row operations turn $A$ into $I$?
:: role=example kp=inverse-by-row-ops id=inverse-3x3-row-operations-sec1

Find row operations that transform $A = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{bmatrix}$ into the identity, and use them to find $A^{-1}$.

**Step 1: set up.** Write the augmented matrix $[A \mid I]$.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & -3 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 2 & 0 & 0 & 1 \end{array}\right]$$

**Step 2: fix the pivot in column 3.** The $(3,3)$ entry is $2$, and we need $1$. Scale the row: $R_3 := \tfrac12 R_3$. Both halves of row 3 are halved.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & -3 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & \tfrac12 \end{array}\right]$$

**Step 3: clear the $-3$ above that pivot.** Add $3$ times row 3 to row 1: $R_1 := R_1 + 3R_3$. On the left, $-3 + 3\cdot 1 = 0$. On the right, row 1 becomes $(1,\ 0,\ 0) + 3\left(0,\ 0,\ \tfrac12\right) = \left(1,\ 0,\ \tfrac32\right)$.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & \tfrac32 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & \tfrac12 \end{array}\right]$$

**Step 4: read the answer.** The operations are $R_3 := \tfrac12R_3$ and $R_1 := R_1 + 3R_3$. The left half is $I$, so the right half is the inverse:
$$A^{-1} = \begin{bmatrix} 1 & 0 & \tfrac32 \\ 0 & 1 & 0 \\ 0 & 0 & \tfrac12 \end{bmatrix}.$$
As a check, row 1 of $A$ times column 3 of $A^{-1}$ is $1\cdot\tfrac32 + (-3)\cdot\tfrac12 = 0$, as it should be.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-1a
? The matrix $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -4 & 0 & 1 \end{bmatrix}$ is turned into $I_3$ by exactly one row operation. Fill it in.

**Template:** $R_{\blank{3}} := R_{\blank{3}} + \left(\blank{4}\right)R_{\blank{1}}$

**Solution:**
**Step:** The only entry of $A$ that differs from $I$ is the $-4$ in row 3, column 1, so the operation must change row 3 and use row 1 as the helper. The operation has the form $R_3 := R_3 + kR_1$.
**Step:** In column 1 we need $-4 + k\cdot 1 = 0$, so $k = 4$. The other entries of row 1 are zero, so adding $4R_1$ leaves the rest of row 3 as it was. The operation is $R_3 := R_3 + 4R_1$.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-1b
? The matrix $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ is turned into $I_3$ by exactly one row operation. Fill it in.

**Template:** $R_{\blank{1}} := R_{\blank{1}} + \left(\blank{-2}\right)R_{\blank{2}}$

**Solution:**
**Step:** The only entry of $A$ that differs from $I$ is the $2$ in row 1, column 2. So row 1 is the row that changes, and the helper must be row 2, because row 2 has a $1$ in column 2 and zeros elsewhere.
**Step:** The operation $R_1 := R_1 + kR_2$ changes the $(1,2)$ entry from $2$ to $2 + k\cdot 1$. We need $0$, so $k = -2$. The operation is $R_1 := R_1 + (-2)R_2$.

---

## Completing a partly finished reduction
:: role=tutorial kp=inverse-by-row-ops

Often you are given a reduction that is already part of the way. Do not restart. Take the last matrix that was shown, continue with the same two rules (pivot becomes $1$, clear the rest of the column), and read the inverse from the right half at the end. The operations that are already there have already acted on the right half, so you must **not** redo them.

---

## Example: complete the reduction
:: role=example kp=inverse-by-row-ops id=inverse-3x3-row-operations-sec2

The inverse of $K = \begin{bmatrix} 1 & 0 & 0 \\ 4 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ is being found. The first step has been done:
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 4 & 2 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_2 := R_2 + (-4)R_1\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 2 & 0 & -4 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$$
Complete the process and find $K^{-1}$.

**Step 1: read the current matrix.** Column 1 is finished. In column 2 the pivot is $2$ and the entries above and below it are already $0$. Column 3 is finished too. The only thing left is to make the $2$ a $1$.

**Step 2: scale row 2.** $R_2 := \tfrac12R_2$ halves both halves of the row, so $(0,\ 2,\ 0 \mid -4,\ 1,\ 0)$ becomes $\left(0,\ 1,\ 0 \mid -2,\ \tfrac12,\ 0\right)$.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & -2 & \tfrac12 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right]$$

**Step 3: read the answer.** The left half is $I$, so
$$K^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -2 & \tfrac12 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-2a
? The inverse of $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -6 & 3 \end{bmatrix}$ is being found. The first step has been done:
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & -6 & 3 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_3 := R_3 + 6R_2\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 3 & 0 & 6 & 1 \end{array}\right]$$
Complete the process and enter $A^{-1}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 2 & \frac{1}{3} \end{pmatrix}

**Solution:**
**Step:** Columns 1 and 2 are already finished. In column 3 the pivot is $3$, so the one thing left is to scale row 3 by $\tfrac13$.
**Step:** $R_3 := \tfrac13R_3$ turns $(0,\ 0,\ 3 \mid 0,\ 6,\ 1)$ into $\left(0,\ 0,\ 1 \mid 0,\ 2,\ \tfrac13\right)$. The left half is now $I$, so $A^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 2 & \tfrac13 \end{bmatrix}$.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-2b
? The inverse of $A = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 5 \end{bmatrix}$ is being found. The first step has been done:
$$\left[\begin{array}{ccc|ccc} 0 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 1 & 0 & 5 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_1 \leftrightarrow R_3\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 5 & 0 & 0 & 1 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 1 & 0 & 0 \end{array}\right]$$
Complete the process and enter $A^{-1}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -5 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The pivots in columns 2 and 3 are already $1$. The only entry left to clear is the $5$ in row 1, column 3, which sits above the pivot of row 3. So we use $R_1 := R_1 + (-5)R_3$.
**Step:** On the left, $5 + (-5)(1) = 0$. On the right, row 1 becomes $(0,\ 0,\ 1) + (-5)(1,\ 0,\ 0) = (-5,\ 0,\ 1)$.
**Step:** The left half is $I$, so the right half is $A^{-1} = \begin{bmatrix} -5 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$.

---

## Reading the operations off a reduction
:: role=tutorial kp=inverse-by-row-ops

Sometimes the reduction is shown but the operations are hidden, and you must recover them. Compare two consecutive matrices and find the one row that changed: the operation always changes **one** row (or swaps two). Then decide whether it was a scaling or an addition. A scaling multiplies every entry of the row by the same $k$. An addition changes the row by a multiple of another row, which you find by looking at the column where a nonzero entry turned into $0$.

---

## Example: find the operation at each step
:: role=example kp=inverse-by-row-ops id=inverse-3x3-row-operations-sec3

The inverse of $H = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & 0 \\ 4 & 0 & 3 \end{bmatrix}$ is found in three steps. What are the operations, and what is $H^{-1}$?
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 4 & 0 & 3 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & -5 & -4 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 2 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & \tfrac45 & 0 & -\tfrac15 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & -\tfrac35 & 0 & \tfrac25 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & \tfrac45 & 0 & -\tfrac15 \end{array}\right]$$

**Step 1: first arrow.** Only row 3 changed, from $(4,\ 0,\ 3 \mid 0,\ 0,\ 1)$ to $(0,\ 0,\ -5 \mid -4,\ 0,\ 1)$. The $4$ became $0$, and row 1 has a $1$ in that column, so we added $-4$ times row 1: $R_3 := R_3 + (-4)R_1$. Check the next entry: $3 + (-4)(2) = -5$ ✓.

**Step 2: second arrow.** Only row 3 changed again, and every entry was multiplied by the same number: $-5 \to 1$ and $-4 \to \tfrac45$, so the factor is $-\tfrac15$. The operation is $R_3 := -\tfrac15R_3$.

**Step 3: third arrow.** Only row 1 changed. The $2$ above the pivot became $0$, so we added $-2$ times row 3: $R_1 := R_1 + (-2)R_3$. Check the right half: $1 + (-2)\cdot\tfrac45 = -\tfrac35$ ✓ and $0 + (-2)\left(-\tfrac15\right) = \tfrac25$ ✓.

**Step 4: the inverse.** The left half is $I$, so
$$H^{-1} = \begin{bmatrix} -\tfrac35 & 0 & \tfrac25 \\ 0 & 1 & 0 \\ \tfrac45 & 0 & -\tfrac15 \end{bmatrix}.$$

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-3a
? The inverse of $Q = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 4 & 0 \\ 2 & -3 & 1 \end{bmatrix}$ is found in three steps. The third step is $R_3 := R_3 + 3R_2$. Fill in the first two.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 4 & 0 & 0 & 1 & 0 \\ 2 & -3 & 1 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 4 & 0 & 0 & 1 & 0 \\ 0 & -3 & 1 & -2 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & \tfrac14 & 0 \\ 0 & -3 & 1 & -2 & 0 & 1 \end{array}\right]$$

**Template:** $R_{\blank{3}} := R_{\blank{3}} + \left(\blank{-2}\right)R_{\blank{1}}, \qquad R_{\blank{2}} := \left(\blank{\frac{1}{4}}\right)R_{\blank{2}}$

**Solution:**
**Step:** In the first arrow only row 3 changed, and its first entry went from $2$ to $0$. Row 1 has a $1$ in that column, so the operation is $R_3 := R_3 + (-2)R_1$. Check the right half: $(0,\ 0,\ 1) + (-2)(1,\ 0,\ 0) = (-2,\ 0,\ 1)$ ✓.
**Step:** In the second arrow only row 2 changed, and every entry was multiplied by $\tfrac14$: $4 \to 1$ and $1 \to \tfrac14$. So the operation is $R_2 := \tfrac14R_2$.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-3b
? Find $D^{-1}$ for $D = \begin{bmatrix} 1 & 0 & -2 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{bmatrix}$ by row operations.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[D \mid I]$. Every pivot is already $1$, so we only need to clear the entries above the pivot in column 3, which are $-2$ in row 1 and $3$ in row 2.
**Step:** Apply $R_1 := R_1 + 2R_3$ and $R_2 := R_2 + (-3)R_3$. On the right, row 1 becomes $(1,\ 0,\ 0) + 2(0,\ 0,\ 1) = (1,\ 0,\ 2)$ and row 2 becomes $(0,\ 1,\ 0) + (-3)(0,\ 0,\ 1) = (0,\ 1,\ -3)$.
**Step:** The left half is $I$, so $D^{-1} = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}$.

---

## A full reduction from scratch
:: role=tutorial kp=inverse-by-row-ops

Now there are no hints. The plan is the usual Gauss–Jordan sweep, with the identity along for the ride:

1. Work from the left: in each column make the pivot a $1$ (swap rows if the entry is $0$, scale otherwise), then clear the entries **below** it.
2. Once the left half is upper triangular with ones on the diagonal, work from the right: clear the entries **above** each pivot.
3. Read $A^{-1}$ from the right half.

If a pivot cannot be found, because the column has only zeros from the diagonal down, then $A$ has no inverse. A quick way to know this in advance is the determinant, since $\det(A) \neq 0$ exactly when $A$ is invertible.

---

## Example: an inverse from scratch
:: role=example kp=inverse-by-row-ops id=inverse-3x3-row-operations-sec4

Find $A^{-1}$ for $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.

**Step 1: set up.** The $(1,1)$ pivot is already $1$.
$$\left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 1 & 3 & 1 & 0 & 1 & 0 \\ 0 & 1 & 2 & 0 & 0 & 1 \end{array}\right]$$

**Step 2: clear below the first pivot.** $R_2 := R_2 + (-1)R_1$ turns row 2 into $(0,\ 1,\ 1 \mid -1,\ 1,\ 0)$. Row 3 already has a $0$ in column 1.

**Step 3: clear below the second pivot.** The $(2,2)$ entry is $1$. $R_3 := R_3 + (-1)R_2$ gives row 3 as $(0,\ 0,\ 1 \mid 1,\ -1,\ 1)$. The third pivot is already $1$.
$$\left[\begin{array}{ccc|ccc} 1 & 2 & 0 & 1 & 0 & 0 \\ 0 & 1 & 1 & -1 & 1 & 0 \\ 0 & 0 & 1 & 1 & -1 & 1 \end{array}\right]$$

**Step 4: clear above the third pivot.** $R_2 := R_2 + (-1)R_3$ gives row 2 as $(0,\ 1,\ 0 \mid -2,\ 2,\ -1)$. Row 1 already has $0$ in column 3.

**Step 5: clear above the second pivot.** $R_1 := R_1 + (-2)R_2$ gives row 1 as $(1,\ 0,\ 0 \mid 1 + 4,\ 0 - 4,\ 0 + 2) = (1,\ 0,\ 0 \mid 5,\ -4,\ 2)$.

**Step 6: read the answer.**
$$A^{-1} = \begin{bmatrix} 5 & -4 & 2 \\ -2 & 2 & -1 \\ 1 & -1 & 1 \end{bmatrix}.$$
Check: row 1 of $A$ times column 1 of $A^{-1}$ is $1\cdot 5 + 2\cdot(-2) + 0 = 1$ ✓.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-4a
? Find $A^{-1}$ for $A = \begin{bmatrix} 2 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -1 & 0 \\ -1 & 2 & 0 \\ 1 & -2 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. The $(1,1)$ entry is $2$, so swap rows 1 and 2 to get a $1$ there without fractions: $R_1 \leftrightarrow R_2$. Then clear below it with $R_2 := R_2 + (-2)R_1$, giving row 2 as $(0,\ -1,\ 0 \mid 1,\ -2,\ 0)$.
**Step:** Scale $R_2 := -R_2$ to get $(0,\ 1,\ 0 \mid -1,\ 2,\ 0)$. Clear below with $R_3 := R_3 + (-1)R_2$, so row 3 becomes $(0,\ 0,\ 1 \mid 1,\ -2,\ 1)$.
**Step:** Clear above the second pivot with $R_1 := R_1 + (-1)R_2$, which gives row 1 as $(1,\ 0,\ 0 \mid 1,\ -1,\ 0)$. The left half is $I$, so $A^{-1} = \begin{bmatrix} 1 & -1 & 0 \\ -1 & 2 & 0 \\ 1 & -2 & 1 \end{bmatrix}$.

---

:: role=check kp=inverse-by-row-ops id=inverse-3x3-row-operations-check-4b
? Find $A^{-1}$ for $A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. The pivots are all already $1$. The only entries to clear are the $1$ in row 2, column 1 and the $1$ in row 2, column 3.
**Step:** Apply $R_2 := R_2 + (-1)R_1$ and then $R_2 := R_2 + (-1)R_3$. On the right, row 2 starts as $(0,\ 1,\ 0)$. After the first operation it is $(-1,\ 1,\ 0)$, and after the second it is $(-1,\ 1,\ -1)$.
**Step:** The left half is $I$, so $A^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.

---

# Lesson: recap
:: id=inverse-3x3-row-operations-recap minutes=4

## Method
:: role=tutorial kp=inverse-by-row-ops

To find $A^{-1}$, row reduce $[A \mid I]$ to $[I \mid A^{-1}]$ and apply every operation to both halves. Work column by column: make the pivot $1$, clear below it, then clear above each pivot from the right. If a pivot cannot be made, $A$ has no inverse. To read an operation off two consecutive matrices, find the one row that changed and decide whether it was scaled or had a multiple of another row added.

Example: $A = \begin{bmatrix} 1 & 0 & 4 \\ 0 & 2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Apply $R_2 := \tfrac12R_2$ and $R_1 := R_1 + (-4)R_3$, which turn $[A \mid I]$ into $[I \mid A^{-1}]$ with $A^{-1} = \begin{bmatrix} 1 & 0 & -4 \\ 0 & \tfrac12 & 0 \\ 0 & 0 & 1 \end{bmatrix}$.
