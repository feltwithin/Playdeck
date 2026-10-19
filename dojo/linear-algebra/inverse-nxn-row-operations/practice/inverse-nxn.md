:: id=inverse-nxn-row-operations-01 kp=inverse-nxn d=1 section=inverse-nxn-row-operations-sec1
? The matrix $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 3 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ is turned into $I_4$ by exactly one row operation. Fill it in.

**Template:** $R_{\blank{2}} := R_{\blank{2}} + \left(\blank{-3}\right)R_{\blank{4}}$

**Solution:**
**Step:** Compare $A$ with $I_4$. Only one entry differs: the $3$ in row 2, column 4. So the operation changes row 2, and its helper row must have a $1$ in column 4 and zeros elsewhere, which is row 4.
**Step:** The operation $R_2 := R_2 + kR_4$ changes the $(2,4)$ entry to $3 + k\cdot 1$. We need $0$, so $k = -3$.
**Step:** So the operation is $R_2 := R_2 + (-3)R_4$. Row 4 is $[0\ 0\ 0\ 1]$, so the rest of row 2 is not disturbed.

---

:: id=inverse-nxn-row-operations-02 kp=inverse-nxn d=2 section=inverse-nxn-row-operations-sec1
? The matrix $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & -6 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}$ is turned into $I_4$ by two row operations. Fill them in, in the order of the template.

**Template:** $R_{\blank{3}} \leftrightarrow R_{\blank{4}}, \qquad R_{\blank{2}} := R_{\blank{2}} + \left(\blank{6}\right)R_{\blank{4}}$

**Solution:**
**Step:** Two things differ from $I_4$: rows 3 and 4 are in each other's places, and row 2 has an extra $-6$ in column 4. We fix the swap first.
**Step:** $R_3 \leftrightarrow R_4$ puts $[0\ 0\ 1\ 0]$ in row 3 and $[0\ 0\ 0\ 1]$ in row 4. Now row 4 is the unit row for column 4.
**Step:** To clear the $-6$ in row 2, add $6$ times row 4: $-6 + 6\cdot 1 = 0$. The operation is $R_2 := R_2 + 6R_4$. The order matters here, because before the swap row 4 was $[0\ 0\ 1\ 0]$ and would have been the wrong helper.

---

:: id=inverse-nxn-row-operations-03 kp=inverse-nxn d=2 section=inverse-nxn-row-operations-sec2
? The inverse $B$ of $A = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 2 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{bmatrix}$ is being found. The first step is shown, and the second operation is not:
$$[\,A \mid I\,] \xrightarrow{\;R_3 := R_3 + (-2)R_2\;} \left[\begin{array}{cccc|cccc} 1 & 0 & 0 & 0 & 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 & -2 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_3 \leftrightarrow \;?\;} \cdots$$
Complete the process and find $b_{22} + b_{42} + b_{44}$.

**Input:** $b_{22} + b_{42} + b_{44} =$
**Answer:** -1

**Solution:**
**Step:** In the current left half, rows 3 and 4 are $[0\ 0\ 0\ 1]$ and $[0\ 0\ 1\ 0]$, which are in each other's places. The missing swap is $R_3 \leftrightarrow R_4$, and nothing else is needed.
**Step:** After the swap, row 3 of the right half is $[0\ 0\ 0\ 1]$ and row 4 is $[0\ -2\ 1\ 0]$. The left half is $I_4$, so the right half is $B = A^{-1}$.
**Step:** The entries are $b_{22} = 1$ (row 2 of the right half is $[0\ 1\ 0\ 0]$), $b_{42} = -2$ and $b_{44} = 0$ (row 4 is $[0\ -2\ 1\ 0]$).
**Step:** The sum is $1 + (-2) + 0 = -1$.

---

:: id=inverse-nxn-row-operations-04 kp=inverse-nxn d=2 section=inverse-nxn-row-operations-sec2
? The inverse $B$ of $A = \begin{bmatrix} 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & 3 & 0 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ is being found. The first step is shown, and the second operation is not:
$$[\,A \mid I\,] \xrightarrow{\;R_1 \leftrightarrow R_3\;} \left[\begin{array}{cccc|cccc} 1 & 0 & 3 & 0 & 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 & 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_1 := \;?\;} \cdots$$
Complete the process and find $b_{11} + b_{12} + b_{13}$.

**Input:** $b_{11} + b_{12} + b_{13} =$
**Answer:** -2

**Solution:**
**Step:** The remaining nonzero entry off the diagonal on the left is the $3$ in row 1, column 3. Row 3 has a $1$ in that column, so the missing operation is $R_1 := R_1 + (-3)R_3$.
**Step:** On the right, row 1 becomes $[0\ 0\ 1\ 0] + (-3)[1\ 0\ 0\ 0] = [-3\ \ 0\ \ 1\ \ 0]$. The left half is now $I_4$.
**Step:** The entries $b_{11}$, $b_{12}$, $b_{13}$ are the first three entries of row 1 of the right half: $-3$, $0$ and $1$.
**Step:** Their sum is $-3 + 0 + 1 = -2$.

---

:: id=inverse-nxn-row-operations-05 kp=inverse-nxn d=2 section=inverse-nxn-row-operations-sec3
? Find the inverse of $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & -3 & 1 & 0 \\ 0 & 0 & 4 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 3 & 1 & 0 \\ 0 & -12 & -4 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[B \mid I_4]$. The diagonal is all ones, so only the entries $-3$ in position $(3,2)$ and $4$ in position $(4,3)$ must be cleared, from the top down.
**Step:** $R_3 := R_3 + 3R_2$ clears the $-3$. On the right, row 3 becomes $[0\ 0\ 1\ 0] + 3[0\ 1\ 0\ 0] = [0\ \ 3\ \ 1\ \ 0]$.
**Step:** $R_4 := R_4 + (-4)R_3$ clears the $4$. On the right, row 4 becomes $[0\ 0\ 0\ 1] - 4[0\ 3\ 1\ 0] = [0\ \ -12\ \ -4\ \ 1]$.
**Step:** The left half is $I_4$, so the right half is the inverse shown.

---

:: id=inverse-nxn-row-operations-06 kp=inverse-nxn d=2 section=inverse-nxn-row-operations-sec3
? Find the inverse of $B = \begin{bmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 4 & 1 & 0 \\ 0 & 0 & -2 & 1 \end{bmatrix}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & -4 & 1 & 0 \\ 0 & -8 & 2 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[B \mid I_4]$. The diagonal is all ones, and the entries to clear are $4$ in position $(3,2)$ and $-2$ in position $(4,3)$.
**Step:** $R_3 := R_3 + (-4)R_2$ clears the $4$. On the right, row 3 becomes $[0\ 0\ 1\ 0] - 4[0\ 1\ 0\ 0] = [0\ \ -4\ \ 1\ \ 0]$.
**Step:** $R_4 := R_4 + 2R_3$ clears the $-2$. On the right, row 4 becomes $[0\ 0\ 0\ 1] + 2[0\ -4\ 1\ 0] = [0\ \ -8\ \ 2\ \ 1]$.
**Step:** The left half is $I_4$, so the right half is the inverse shown. The $-8$ is the product of the two multipliers, $2\cdot(-4)$.

---

:: id=inverse-nxn-row-operations-07 kp=inverse-nxn d=4 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #25(a).** Find the inverse of
$$A = \begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} \frac{4}{5} & \frac{3}{5} & \frac{2}{5} & \frac{1}{5} \\ \frac{3}{5} & \frac{6}{5} & \frac{4}{5} & \frac{2}{5} \\ \frac{2}{5} & \frac{4}{5} & \frac{6}{5} & \frac{3}{5} \\ \frac{1}{5} & \frac{2}{5} & \frac{3}{5} & \frac{4}{5} \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I_4]$ and sweep down the columns, making each pivot $1$ and clearing below it. $R_1 := \tfrac12R_1$ gives row 1 as $\left[1\ \ -\tfrac12\ \ 0\ \ 0 \mid \tfrac12\ \ 0\ \ 0\ \ 0\right]$, and $R_2 := R_2 + R_1$ gives row 2 as $\left[0\ \ \tfrac32\ \ -1\ \ 0 \mid \tfrac12\ \ 1\ \ 0\ \ 0\right]$.
**Step:** $R_2 := \tfrac23R_2$ gives $\left[0\ \ 1\ \ -\tfrac23\ \ 0 \mid \tfrac13\ \ \tfrac23\ \ 0\ \ 0\right]$. Then $R_3 := R_3 + R_2$ gives row 3 as $\left[0\ \ 0\ \ \tfrac43\ \ -1 \mid \tfrac13\ \ \tfrac23\ \ 1\ \ 0\right]$, and $R_3 := \tfrac34R_3$ gives $\left[0\ \ 0\ \ 1\ \ -\tfrac34 \mid \tfrac14\ \ \tfrac12\ \ \tfrac34\ \ 0\right]$.
**Step:** $R_4 := R_4 + R_3$ gives row 4 as $\left[0\ \ 0\ \ 0\ \ \tfrac54 \mid \tfrac14\ \ \tfrac12\ \ \tfrac34\ \ 1\right]$, and $R_4 := \tfrac45R_4$ gives $\left[0\ \ 0\ \ 0\ \ 1 \mid \tfrac15\ \ \tfrac25\ \ \tfrac35\ \ \tfrac45\right]$. The left half is upper triangular with ones on the diagonal.
**Step:** Now clear above the pivots from the bottom. $R_3 := R_3 + \tfrac34R_4$ gives row 3 as $\left[0\ 0\ 1\ 0 \mid \tfrac25\ \ \tfrac45\ \ \tfrac65\ \ \tfrac35\right]$.
**Step:** $R_2 := R_2 + \tfrac23R_3$ gives row 2 as $\left[0\ 1\ 0\ 0 \mid \tfrac35\ \ \tfrac65\ \ \tfrac45\ \ \tfrac25\right]$, and $R_1 := R_1 + \tfrac12R_2$ gives row 1 as $\left[1\ 0\ 0\ 0 \mid \tfrac45\ \ \tfrac35\ \ \tfrac25\ \ \tfrac15\right]$.
**Step:** The left half is $I_4$, so $A^{-1} = \dfrac15\begin{bmatrix} 4 & 3 & 2 & 1 \\ 3 & 6 & 4 & 2 \\ 2 & 4 & 6 & 3 \\ 1 & 2 & 3 & 4 \end{bmatrix}$. The result is symmetric, like $A$.

---

:: id=inverse-nxn-row-operations-08 kp=inverse-nxn d=3 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #27(a).** Find the inverse of
$$A = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 1 & 0 \\ 0 & 1 & -2 & 1 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is upper triangular with ones on the diagonal, so no scaling or swaps are needed. We clear the entries above the diagonal one column at a time, starting from the last column, so each helper row is already finished.
**Step:** Column 4 first. $R_3 := R_3 + (-2)R_4$ gives row 3 as $[0\ 0\ 1\ 0 \mid 0\ 0\ 1\ -2]$. Then $R_2 := R_2 + (-3)R_4$ gives row 2 as $[0\ 1\ 2\ 0 \mid 0\ 1\ 0\ -3]$, and $R_1 := R_1 + (-4)R_4$ gives row 1 as $[1\ 2\ 3\ 0 \mid 1\ 0\ 0\ -4]$.
**Step:** Column 3 next. $R_2 := R_2 + (-2)R_3$ gives row 2 as $[0\ 1\ 0\ 0 \mid 0\ 1\ -2\ 1]$, and $R_1 := R_1 + (-3)R_3$ gives row 1 as $[1\ 2\ 0\ 0 \mid 1\ 0\ -3\ 2]$.
**Step:** Column 2 last. $R_1 := R_1 + (-2)R_2$ gives row 1 as $[1\ 0\ 0\ 0 \mid 1\ -2\ 1\ 0]$. The left half is $I_4$, so the right half is the inverse shown.

---

:: id=inverse-nxn-row-operations-09 kp=inverse-nxn d=3 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #27(c).** Find the inverse of
$$A = \begin{bmatrix} 1 & 1 & -1 \\ 1 & -1 & 1 \\ -1 & 1 & 0 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & \frac{1}{2} & 0 \\ \frac{1}{2} & \frac{1}{2} & 1 \\ 0 & 1 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I_3]$. The first pivot is $1$. Clear below it with $R_2 := R_2 + (-1)R_1$ and $R_3 := R_3 + R_1$, which give rows $[0\ -2\ \ 2 \mid -1\ \ 1\ \ 0]$ and $[0\ \ 2\ -1 \mid 1\ \ 0\ \ 1]$.
**Step:** Make the second pivot $1$ with $R_2 := -\tfrac12R_2$, giving $\left[0\ \ 1\ \ -1 \mid \tfrac12\ \ -\tfrac12\ \ 0\right]$. Clear the entry above it with $R_1 := R_1 + (-1)R_2$, giving row 1 as $\left[1\ 0\ 0 \mid \tfrac12\ \ \tfrac12\ \ 0\right]$. The $-1$ in column 3 of row 1 disappears too, because row 2 also has $-1$ there.
**Step:** Clear the entry below the second pivot with $R_3 := R_3 + (-2)R_2$, giving row 3 as $[0\ 0\ 1 \mid 0\ \ 1\ \ 1]$, so the third pivot is already $1$. Finally clear above it with $R_2 := R_2 + R_3$, giving row 2 as $\left[0\ 1\ 0 \mid \tfrac12\ \ \tfrac12\ \ 1\right]$.
**Step:** The left half is $I_3$, so the right half is the inverse shown. Check with row 3 of $A$, $[-1\ \ 1\ \ 0]$, times column 1 of $A^{-1}$: $-\tfrac12 + \tfrac12 + 0 = 0$ ✓.

---

:: id=inverse-nxn-row-operations-10 kp=inverse-nxn d=3 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #27(d).** Is the matrix
$$A = \begin{bmatrix} 1 & -1 & -3 \\ 2 & -2 & -6 \\ 2 & 1 & -3 \end{bmatrix}$$
invertible? Row reduce $[\,A \mid I\,]$ to decide.

1. Yes, and $A^{-1}$ is found by clearing the entries below the first pivot only
2. Yes, because every entry of $A$ is nonzero
3. No, because the reduction produces a zero row in the left half
4. No, because the first two columns are equal
5. No, because $A$ is not symmetric

**Correct:** 3

**Solution:**
**Step:** Write $[A \mid I_3]$. The first pivot is $1$. Clear below it with $R_2 := R_2 + (-2)R_1$ and $R_3 := R_3 + (-2)R_1$.
**Step:** Row 2 becomes $[2\ -2\ -6] - 2[1\ -1\ -3] = [0\ \ 0\ \ 0]$ on the left, with right half $[-2\ \ 1\ \ 0]$. Row 3 becomes $[0\ \ 3\ \ 3]$ with right half $[-2\ \ 0\ \ 1]$.
**Step:** The left half now has a zero row, so it cannot reach $I_3$ and $A$ has no inverse. Row 2 of $A$ is $2$ times row 1, which is the reason. The answer is option 3.
**Step:** Option 1 ignores the zero row. Option 2 is false, since having no zero entries does not guarantee an inverse. Option 4 is false, because the first two columns are not equal. Option 5 mixes up invertibility with symmetry, which are unrelated.

---

:: id=inverse-nxn-row-operations-11 kp=inverse-nxn d=3 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #27(e).** Find the inverse of
$$A = \begin{bmatrix} 1 & 2 & 4 & 8 \\ 0 & 1 & 2 & 4 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 0 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The matrix is upper triangular with ones on the diagonal. We clear above the diagonal one column at a time from the right, so each helper row is already finished.
**Step:** Column 4: $R_3 := R_3 + (-2)R_4$, $R_2 := R_2 + (-4)R_4$ and $R_1 := R_1 + (-8)R_4$. On the right, the entries in column 4 become $-2$, $-4$ and $-8$, and the left half loses its last-column entries.
**Step:** Column 3: $R_2 := R_2 + (-2)R_3$ gives row 2 as $[0\ 1\ 0\ 0 \mid 0\ 1\ -2\ 0]$, because $-4 - 2(-2) = 0$ in the last place. $R_1 := R_1 + (-4)R_3$ gives $[1\ 2\ 0\ 0 \mid 1\ 0\ -4\ 0]$ for row 1, because $-8 - 4(-2) = 0$ in the last place.
**Step:** Column 2: $R_1 := R_1 + (-2)R_2$ gives row 1 as $[1\ 0\ 0\ 0 \mid 1\ -2\ 0\ 0]$, since $-4 - 2(-2) = 0$. The left half is $I_4$, so the right half is the inverse shown. Many entries cancel because each row is twice the row below it.

---

:: id=inverse-nxn-row-operations-12 kp=inverse-nxn d=4 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #27(f).** Find the inverse of the $4\times 4$ matrix
$$A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{bmatrix}$$
whose entries are all $1$ except for $0$ on the diagonal from row 2 on.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} -2 & 1 & 1 & 1 \\ 1 & -1 & 0 & 0 \\ 1 & 0 & -1 & 0 \\ 1 & 0 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I_4]$. The first pivot is $1$. Clear below it with $R_2 := R_2 + (-1)R_1$, $R_3 := R_3 + (-1)R_1$ and $R_4 := R_4 + (-1)R_1$. Each of these rows becomes a single $-1$ on the diagonal of the left half.
**Step:** The right halves of the three rows are $[-1\ \ 1\ \ 0\ \ 0]$, $[-1\ \ 0\ \ 1\ \ 0]$ and $[-1\ \ 0\ \ 0\ \ 1]$. The left half now has $-1$ in positions $(2,2)$, $(3,3)$ and $(4,4)$, and zeros elsewhere in those rows.
**Step:** Scale rows 2, 3 and 4 by $-1$. The right halves become $[1\ -1\ 0\ 0]$, $[1\ 0\ -1\ 0]$ and $[1\ 0\ 0\ -1]$, and the left half of those rows is the identity.
**Step:** Row 1 is $[1\ 1\ 1\ 1 \mid 1\ 0\ 0\ 0]$. Subtract rows 2, 3 and 4 from it with $R_1 := R_1 + (-1)R_2$, $R_1 := R_1 + (-1)R_3$ and $R_1 := R_1 + (-1)R_4$. The right half becomes $[1 - 3\ \ \ 0 + 1\ \ \ 0 + 1\ \ \ 0 + 1] = [-2\ \ 1\ \ 1\ \ 1]$.
**Step:** The left half is $I_4$, so $A^{-1}$ has first row $(-2,\ 1,\ 1,\ 1)$, first column $(-2,\ 1,\ 1,\ 1)^T$, and $-1$ on the rest of the diagonal. Check: row 1 of $A$ times column 1 of $A^{-1}$ is $-2 + 1 + 1 + 1 = 1$ ✓.

---

:: id=inverse-nxn-row-operations-13 kp=inverse-nxn d=4 section=inverse-nxn-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #22(c) (with $k = 2$).** Find the inverse of
$$A = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 1 & 2 \end{bmatrix}.$$

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & 0 & 0 & 0 \\ -\frac{1}{4} & \frac{1}{2} & 0 & 0 \\ \frac{1}{8} & -\frac{1}{4} & \frac{1}{2} & 0 \\ -\frac{1}{16} & \frac{1}{8} & -\frac{1}{4} & \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** The matrix is lower triangular, so we work down the columns. Make the first pivot $1$ with $R_1 := \tfrac12R_1$, giving $\left[1\ 0\ 0\ 0 \mid \tfrac12\ 0\ 0\ 0\right]$. Clear below it with $R_2 := R_2 + (-1)R_1$, giving $\left[0\ 2\ 0\ 0 \mid -\tfrac12\ \ 1\ \ 0\ \ 0\right]$.
**Step:** Scale $R_2 := \tfrac12R_2$ to get $\left[0\ 1\ 0\ 0 \mid -\tfrac14\ \ \tfrac12\ \ 0\ \ 0\right]$. Clear below with $R_3 := R_3 + (-1)R_2$, giving $\left[0\ 0\ 2\ 0 \mid \tfrac14\ \ -\tfrac12\ \ 1\ \ 0\right]$.
**Step:** Scale $R_3 := \tfrac12R_3$ to get $\left[0\ 0\ 1\ 0 \mid \tfrac18\ \ -\tfrac14\ \ \tfrac12\ \ 0\right]$. Clear below with $R_4 := R_4 + (-1)R_3$, giving $\left[0\ 0\ 0\ 2 \mid -\tfrac18\ \ \tfrac14\ \ -\tfrac12\ \ 1\right]$.
**Step:** Scale $R_4 := \tfrac12R_4$ to get $\left[0\ 0\ 0\ 1 \mid -\tfrac1{16}\ \ \tfrac18\ \ -\tfrac14\ \ \tfrac12\right]$. No entries above the diagonal remain, so the left half is $I_4$ and the right half is the inverse shown.
**Step:** The entries on each diagonal of the inverse are constant, with values $\tfrac12$, $-\tfrac14$, $\tfrac18$, $-\tfrac1{16}$. This pattern is a quick check.

---

:: id=inverse-nxn-row-operations-14 kp=inverse-nxn d=3 section=inverse-nxn-row-operations-sec4
? **From Algebra Midterm WS23/24 (with $k = 2$).** Solve $Ax = b$ by row reduction, where
$$A = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 1 & 2 & 0 \\ 0 & 0 & 1 & 2 \end{bmatrix}, \qquad b = \begin{bmatrix} 4 \\ 0 \\ 2 \\ 0 \end{bmatrix}.$$

**Input:** $x_1 =$
**Answer:** 2
**Input:** $x_2 =$
**Answer:** -1
**Input:** $x_3 =$
**Answer:** 3/2
**Input:** $x_4 =$
**Answer:** -3/4

**Solution:**
**Step:** The row reduction of $[\,A \mid I\,]$ that finds $A^{-1}$ can carry the right-hand side $b$ along as one more column. Since $A$ is lower triangular, the reduction turns each row into one equation with one new unknown, from the top down.
**Step:** Row 1 reads $2x_1 = 4$, so $x_1 = 2$. Row 2 reads $x_1 + 2x_2 = 0$, so $2x_2 = -2$ and $x_2 = -1$.
**Step:** Row 3 reads $x_2 + 2x_3 = 2$, so $2x_3 = 2 - (-1) = 3$ and $x_3 = \tfrac32$.
**Step:** Row 4 reads $x_3 + 2x_4 = 0$, so $2x_4 = -\tfrac32$ and $x_4 = -\tfrac34$. This agrees with $x = A^{-1}b$ using the inverse of the previous exercise, for example $x_4 = -\tfrac1{16}\cdot 4 - \tfrac14\cdot 2 = -\tfrac34$.
