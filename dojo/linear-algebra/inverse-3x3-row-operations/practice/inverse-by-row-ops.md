:: id=inverse-3x3-row-operations-01 kp=inverse-by-row-ops d=1 section=inverse-3x3-row-operations-sec1
? The matrix $A = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$ is turned into $I_3$ by exactly one row operation. Fill it in, writing the smaller row number first.

**Template:** $R_{\blank{1}} \leftrightarrow R_{\blank{3}}$

**Solution:**
**Step:** To turn $A$ into $I_3$ we compare it with the identity row by row. Row 2 of $A$ is $[0\ \ 1\ \ 0]$, which is already row 2 of $I_3$, so it stays.
**Step:** Row 1 of $A$ is $[0\ \ 0\ \ 1]$, which is the row that $I_3$ has in position 3. Row 3 of $A$ is $[1\ \ 0\ \ 0]$, which belongs in position 1. So rows 1 and 3 are in each other's places.
**Step:** Swapping them with $R_1 \leftrightarrow R_3$ puts every row where it belongs, so one swap is enough.

---

:: id=inverse-3x3-row-operations-02 kp=inverse-by-row-ops d=2 section=inverse-3x3-row-operations-sec1
? Which of the following matrices are transformed into the $3\times 3$ identity matrix by applying first $R_1 := R_1 + (-2)R_2$ and then $R_2 := R_2 + 3R_3$?

$$A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & -6 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 1 & 2 & 6 \\ 0 & 1 & -3 \\ 0 & 0 & 1 \end{bmatrix}$$

1. $A$, $B$ and $C$
2. $B$ only
3. $A$ only
4. $A$ and $C$ only
5. $C$ only

**Correct:** 2

**Solution:**
**Step:** We apply the two operations in the order given to each matrix and see whether the result is $I_3$. Only row 1 changes in the first operation and only row 2 in the second, so we can track those rows.
**Step:** For $B$: $R_1 := R_1 + (-2)R_2$ gives $[1\ \ 2\ \ -6] - 2[0\ \ 1\ \ -3] = [1\ \ 0\ \ 0]$. Then $R_2 := R_2 + 3R_3$ gives $[0\ \ 1\ \ -3] + 3[0\ \ 0\ \ 1] = [0\ \ 1\ \ 0]$. Row 3 is $[0\ \ 0\ \ 1]$, so $B$ becomes $I_3$.
**Step:** For $A$: the first operation gives $[1\ \ 2\ \ 0] - 2[0\ \ 1\ \ -3] = [1\ \ 0\ \ 6]$, and the entry $6$ is never removed, so $A$ does not reach $I_3$. For $C$: the first operation gives $[1\ \ 0\ \ 12]$, so $C$ fails too.
**Step:** Only $B$ is transformed into $I_3$, option 2. A shortcut is to undo the operations on $I_3$ in reverse order, which produces exactly $B$.

---

:: id=inverse-3x3-row-operations-03 kp=inverse-by-row-ops d=2 section=inverse-3x3-row-operations-sec2
? The inverse of $A = \begin{bmatrix} -4 & 1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ is being found by row operations. The first step has been done, and the second operation is not shown:
$$\left[\begin{array}{ccc|ccc} -4 & 1 & 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_1 \leftrightarrow R_2\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 0 & 1 & 0 \\ -4 & 1 & 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_2 := \;?\;} \cdots$$
Complete the process and enter $A^{-1}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 0 \\ 1 & 4 & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** In the current matrix, column 1 has a pivot $1$ in row 1, and the $-4$ below it must be cleared. Columns 2 and 3 already have pivots equal to $1$ with zeros around them.
**Step:** The missing operation is $R_2 := R_2 + 4R_1$. On the left, row 2 becomes $[-4\ \ 1\ \ 0] + 4[1\ \ 0\ \ 0] = [0\ \ 1\ \ 0]$.
**Step:** On the right, row 2 becomes $[1\ \ 0\ \ 0] + 4[0\ \ 1\ \ 0] = [1\ \ 4\ \ 0]$. The left half is now $I_3$, so the right half is the inverse.
**Step:** $A^{-1} = \begin{bmatrix} 0 & 1 & 0 \\ 1 & 4 & 0 \\ 0 & 0 & 1 \end{bmatrix}$. As a check, row 1 of $A$ times column 2 of $A^{-1}$ is $-4\cdot 1 + 1\cdot 4 = 0$.

---

:: id=inverse-3x3-row-operations-04 kp=inverse-by-row-ops d=2 section=inverse-3x3-row-operations-sec2
? The inverse of $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & -8 & 2 \end{bmatrix}$ is being found by row operations. The first step has been done, and the second operation is not shown:
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & -8 & 2 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;R_3 := R_3 + 8R_2\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & 1 & 0 \\ 0 & 0 & 2 & 0 & 8 & 1 \end{array}\right] \xrightarrow{\;R_3 := \;?\;} \cdots$$
Complete the process and enter $A^{-1}$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 4 & \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** The only thing left on the left half is the pivot $2$ in row 3, which must become $1$. So the missing operation is the scaling $R_3 := \tfrac12R_3$.
**Step:** It halves every entry of row 3, on both sides: $[0\ \ 0\ \ 2 \mid 0\ \ 8\ \ 1]$ becomes $[0\ \ 0\ \ 1 \mid 0\ \ 4\ \ \tfrac12]$.
**Step:** The left half is $I_3$, so $A^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 4 & \tfrac12 \end{bmatrix}$. Check: row 3 of $A$ times column 2 of $A^{-1}$ is $-8\cdot 1 + 2\cdot 4 = 0$ ✓.

---

:: id=inverse-3x3-row-operations-05 kp=inverse-by-row-ops d=2 section=inverse-3x3-row-operations-sec3
? Find the inverse of $A = \begin{bmatrix} 1 & 2 & -3 \\ 0 & 1 & 4 \\ 0 & 0 & -1 \end{bmatrix}$ by performing row operations.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & -11 \\ 0 & 1 & 4 \\ 0 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** $A$ is upper triangular, so we only need to make the last pivot $1$ and then clear the entries above the pivots, working from the right. Write $[A \mid I]$ and apply $R_3 := -R_3$, so row 3 becomes $[0\ \ 0\ \ 1 \mid 0\ \ 0\ \ -1]$.
**Step:** Clear the entries above the pivot in column 3. $R_2 := R_2 + (-4)R_3$ gives row 2 as $[0\ \ 1\ \ 0 \mid 0\ \ 1\ \ 4]$, and $R_1 := R_1 + 3R_3$ gives row 1 as $[1\ \ 2\ \ 0 \mid 1\ \ 0\ \ -3]$.
**Step:** Clear the $2$ above the pivot in column 2: $R_1 := R_1 + (-2)R_2$. On the right, $[1\ \ 0\ \ -3] - 2[0\ \ 1\ \ 4] = [1\ \ -2\ \ -11]$.
**Step:** The left half is $I_3$, so $A^{-1} = \begin{bmatrix} 1 & -2 & -11 \\ 0 & 1 & 4 \\ 0 & 0 & -1 \end{bmatrix}$.

---

:: id=inverse-3x3-row-operations-06 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec3
? The inverse of $Q = \begin{bmatrix} 1 & 0 & 0 \\ 0 & -2 & 0 \\ 3 & 4 & 1 \end{bmatrix}$ is found in three steps. The third step is $R_3 := R_3 + (-4)R_2$. Fill in the first two.
$$\left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & -2 & 0 & 0 & 1 & 0 \\ 3 & 4 & 1 & 0 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & -2 & 0 & 0 & 1 & 0 \\ 0 & 4 & 1 & -3 & 0 & 1 \end{array}\right] \xrightarrow{\;?\;} \left[\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 & -\tfrac12 & 0 \\ 0 & 4 & 1 & -3 & 0 & 1 \end{array}\right]$$

**Template:** $R_{\blank{3}} := R_{\blank{3}} + \left(\blank{-3}\right)R_{\blank{1}}, \qquad R_{\blank{2}} := \left(\blank{-\frac{1}{2}}\right)R_{\blank{2}}$

**Solution:**
**Step:** To read an operation off two consecutive matrices, find which row changed. Between the first and second matrices only row 3 changed: $[3\ \ 4\ \ 1 \mid 0\ \ 0\ \ 1]$ became $[0\ \ 4\ \ 1 \mid -3\ \ 0\ \ 1]$.
**Step:** The entry in column 1 went from $3$ to $0$, and row 1 has a $1$ in that column, so a multiple of row 1 was added: $3 + k = 0$ gives $k = -3$. The operation is $R_3 := R_3 + (-3)R_1$. On the right, $[0\ \ 0\ \ 1] + (-3)[1\ \ 0\ \ 0] = [-3\ \ 0\ \ 1]$ ✓.
**Step:** Between the second and third matrices only row 2 changed, from $[0\ \ -2\ \ 0 \mid 0\ \ 1\ \ 0]$ to $[0\ \ 1\ \ 0 \mid 0\ \ -\tfrac12\ \ 0]$. Every entry was multiplied by the same number, $-\tfrac12$, so this was a scaling.
**Step:** So the operations are $R_3 := R_3 + (-3)R_1$ and $R_2 := -\tfrac12R_2$. The third step, $R_3 := R_3 + (-4)R_2$, then makes the $4$ in row 3 disappear.

---

:: id=inverse-3x3-row-operations-07 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Matrices" #20.** Find the inverse of
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ -1 & 0 & 2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 4 & -2 & 1 \\ -5 & 3 & -2 \\ 2 & -1 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$ and work column by column. The $(1,1)$ pivot is already $1$. Clear below it with $R_2 := R_2 + (-1)R_1$ and $R_3 := R_3 + R_1$, which give rows $[0\ \ 1\ \ 2 \mid -1\ \ 1\ \ 0]$ and $[0\ \ 1\ \ 3 \mid 1\ \ 0\ \ 1]$.
**Step:** The second pivot is already $1$. Clear below it with $R_3 := R_3 + (-1)R_2$, which gives row 3 as $[0\ \ 0\ \ 1 \mid 2\ \ -1\ \ 1]$. The third pivot is $1$ too.
**Step:** Now clear above the third pivot. $R_2 := R_2 + (-2)R_3$ gives row 2 as $[0\ \ 1\ \ 0 \mid -5\ \ 3\ \ -2]$, and $R_1 := R_1 + (-1)R_3$ gives row 1 as $[1\ \ 1\ \ 0 \mid -1\ \ 1\ \ -1]$.
**Step:** Clear above the second pivot with $R_1 := R_1 + (-1)R_2$, so row 1 becomes $[1\ \ 0\ \ 0 \mid 4\ \ -2\ \ 1]$. The left half is $I_3$, so $A^{-1} = \begin{bmatrix} 4 & -2 & 1 \\ -5 & 3 & -2 \\ 2 & -1 & 1 \end{bmatrix}$.
**Step:** Check with row 3 of $A$ times column 1 of $A^{-1}$: $(-1)(4) + 0\cdot(-5) + 2\cdot 2 = 0$ ✓, and times column 3: $(-1)(1) + 0 + 2\cdot 1 = 1$ ✓.

---

:: id=inverse-3x3-row-operations-08 kp=inverse-by-row-ops d=2 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(a).** Find the inverse of
$$A = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$
by the Gauss–Jordan method.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The Gauss–Jordan method row reduces $[A \mid I]$ until the left half is $I$. All three pivots of $A$ are already $1$, so only the two off-diagonal entries of row 2 must be cleared.
**Step:** $R_2 := R_2 + (-1)R_1$ removes the $1$ in column 1. On the right, row 2 becomes $[0\ \ 1\ \ 0] - [1\ \ 0\ \ 0] = [-1\ \ 1\ \ 0]$.
**Step:** $R_2 := R_2 + (-1)R_3$ removes the $1$ in column 3. On the right, row 2 becomes $[-1\ \ 1\ \ 0] - [0\ \ 0\ \ 1] = [-1\ \ 1\ \ -1]$.
**Step:** The left half is $I_3$, so $A^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.

---

:: id=inverse-3x3-row-operations-09 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(b) (also #74).** Find the inverse of
$$A = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{3}{4} & \frac{1}{2} & \frac{1}{4} \\ \frac{1}{2} & 1 & \frac{1}{2} \\ \frac{1}{4} & \frac{1}{2} & \frac{3}{4} \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. Make the first pivot $1$ with $R_1 := \tfrac12R_1$, giving row 1 as $[1\ \ -\tfrac12\ \ 0 \mid \tfrac12\ \ 0\ \ 0]$. Clear below it with $R_2 := R_2 + R_1$, giving row 2 as $[0\ \ \tfrac32\ \ -1 \mid \tfrac12\ \ 1\ \ 0]$.
**Step:** Make the second pivot $1$ with $R_2 := \tfrac23R_2$, giving $[0\ \ 1\ \ -\tfrac23 \mid \tfrac13\ \ \tfrac23\ \ 0]$. Clear below it with $R_3 := R_3 + R_2$, giving row 3 as $[0\ \ 0\ \ \tfrac43 \mid \tfrac13\ \ \tfrac23\ \ 1]$.
**Step:** Make the third pivot $1$ with $R_3 := \tfrac34R_3$, giving $[0\ \ 0\ \ 1 \mid \tfrac14\ \ \tfrac12\ \ \tfrac34]$.
**Step:** Clear above the third pivot with $R_2 := R_2 + \tfrac23R_3$, giving row 2 as $[0\ \ 1\ \ 0 \mid \tfrac12\ \ 1\ \ \tfrac12]$. Then clear above the second pivot with $R_1 := R_1 + \tfrac12R_2$, giving row 1 as $[1\ \ 0\ \ 0 \mid \tfrac34\ \ \tfrac12\ \ \tfrac14]$.
**Step:** The left half is $I_3$, so $A^{-1} = \dfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$. The result is symmetric, as $A$ is.

---

:: id=inverse-3x3-row-operations-10 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(c).** Find the inverse of
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 3 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. The first pivot is $1$. Clear below it with $R_2 := R_2 + (-1)R_1$ and $R_3 := R_3 + (-1)R_1$, which give rows $[0\ \ 1\ \ 1 \mid -1\ \ 1\ \ 0]$ and $[0\ \ 1\ \ 2 \mid -1\ \ 0\ \ 1]$.
**Step:** The second pivot is $1$. Clear below it with $R_3 := R_3 + (-1)R_2$, giving row 3 as $[0\ \ 0\ \ 1 \mid 0\ \ -1\ \ 1]$. The third pivot is $1$ as well, so no scaling is needed.
**Step:** Clear above the third pivot with $R_2 := R_2 + (-1)R_3$ and $R_1 := R_1 + (-1)R_3$. Row 2 becomes $[0\ \ 1\ \ 0 \mid -1\ \ 2\ \ -1]$ and row 1 becomes $[1\ \ 1\ \ 0 \mid 1\ \ 1\ \ -1]$.
**Step:** Clear above the second pivot with $R_1 := R_1 + (-1)R_2$, giving row 1 as $[1\ \ 0\ \ 0 \mid 2\ \ -1\ \ 0]$. The left half is $I_3$, so the right half is $A^{-1}$.

---

:: id=inverse-3x3-row-operations-11 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(d).** Find the inverse of
$$A = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & -1 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** The $(1,1)$ entry is $0$, so we cannot use row 1 as the first pivot row. Swap rows 1 and 3 with $R_1 \leftrightarrow R_3$. This gives $[1\ \ 1\ \ 1 \mid 0\ \ 0\ \ 1]$ in row 1 and $[0\ \ 0\ \ 1 \mid 1\ \ 0\ \ 0]$ in row 3. Column 1 is now finished, and so is column 2, since the $(2,2)$ entry is $1$ and the entry below it is $0$.
**Step:** The third pivot is already $1$. Clear above it with $R_2 := R_2 + (-1)R_3$, giving row 2 as $[0\ \ 1\ \ 0 \mid -1\ \ 1\ \ 0]$. Then $R_1 := R_1 + (-1)R_3$ gives row 1 as $[1\ \ 1\ \ 0 \mid -1\ \ 0\ \ 1]$.
**Step:** Clear above the second pivot with $R_1 := R_1 + (-1)R_2$, so row 1 becomes $[1\ \ 0\ \ 0 \mid 0\ \ -1\ \ 1]$.
**Step:** The left half is $I_3$, so the right half is the inverse. Check with row 1 of $A$, $[0\ \ 0\ \ 1]$, times column 1 of $A^{-1}$: this picks the third entry of that column, $1$ ✓.

---

:: id=inverse-3x3-row-operations-12 kp=inverse-by-row-ops d=4 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(e).** Find the inverse of
$$A = \begin{bmatrix} \sqrt2 & 3\sqrt2 & 0 \\ -4\sqrt2 & \sqrt2 & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{\sqrt{2}}{26} & -\frac{3\sqrt{2}}{26} & 0 \\ \frac{2\sqrt{2}}{13} & \frac{\sqrt{2}}{26} & 0 \\ 0 & 0 & 1 \end{pmatrix}

**Solution:**
**Step:** Row 3 and column 3 are already those of the identity, so the third pivot is finished and only the upper left $2\times 2$ block needs reducing. Write $[A \mid I]$ and make the first pivot $1$ with $R_1 := \tfrac{1}{\sqrt2}R_1$. Row 1 becomes $\left[1\ \ 3\ \ 0 \mid \tfrac{1}{\sqrt2}\ \ 0\ \ 0\right]$, and $\tfrac{1}{\sqrt2} = \tfrac{\sqrt2}{2}$.
**Step:** Clear below it with $R_2 := R_2 + 4\sqrt2\,R_1$. On the left, $-4\sqrt2 + 4\sqrt2 = 0$ and $\sqrt2 + 12\sqrt2 = 13\sqrt2$. On the right, $[0\ \ 1\ \ 0] + 4\sqrt2\left[\tfrac{\sqrt2}{2}\ \ 0\ \ 0\right] = [4\ \ 1\ \ 0]$, because $4\sqrt2\cdot\tfrac{\sqrt2}{2} = 4$.
**Step:** Make the second pivot $1$ with $R_2 := \tfrac{1}{13\sqrt2}R_2$. Row 2 becomes $\left[0\ \ 1\ \ 0 \mid \tfrac{4}{13\sqrt2}\ \ \tfrac{1}{13\sqrt2}\ \ 0\right]$, and $\tfrac{4}{13\sqrt2} = \tfrac{2\sqrt2}{13}$ and $\tfrac{1}{13\sqrt2} = \tfrac{\sqrt2}{26}$.
**Step:** Clear above it with $R_1 := R_1 + (-3)R_2$. The first two right-hand entries of row 1 are $\tfrac{\sqrt2}{2} - 3\cdot\tfrac{2\sqrt2}{13} = \tfrac{13\sqrt2 - 12\sqrt2}{26} = \tfrac{\sqrt2}{26}$ and $0 - 3\cdot\tfrac{\sqrt2}{26} = -\tfrac{3\sqrt2}{26}$.
**Step:** The left half is $I_3$, so $A^{-1} = \begin{bmatrix} \tfrac{\sqrt2}{26} & -\tfrac{3\sqrt2}{26} & 0 \\ \tfrac{2\sqrt2}{13} & \tfrac{\sqrt2}{26} & 0 \\ 0 & 0 & 1 \end{bmatrix}$. Check: row 1 of $A$ times column 1 is $\sqrt2\cdot\tfrac{\sqrt2}{26} + 3\sqrt2\cdot\tfrac{2\sqrt2}{13} = \tfrac{2}{26} + \tfrac{12}{13} = 1$ ✓.

---

:: id=inverse-3x3-row-operations-13 kp=inverse-by-row-ops d=4 section=inverse-3x3-row-operations-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #19(f).** Find the inverse of
$$A = \begin{bmatrix} \tfrac15 & \tfrac15 & -\tfrac25 \\ \tfrac15 & \tfrac15 & \tfrac1{10} \\ \tfrac15 & -\tfrac45 & \tfrac1{10} \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 3 & 1 \\ 0 & 1 & -1 \\ -2 & 2 & 0 \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. Make the first pivot $1$ with $R_1 := 5R_1$, giving row 1 as $[1\ \ 1\ \ -2 \mid 5\ \ 0\ \ 0]$. Clear below it with $R_2 := R_2 + \left(-\tfrac15\right)R_1$ and $R_3 := R_3 + \left(-\tfrac15\right)R_1$.
**Step:** Row 2 becomes $\left[0\ \ 0\ \ \tfrac12 \mid -1\ \ 1\ \ 0\right]$, since $\tfrac1{10} + \tfrac25 = \tfrac12$. Row 3 becomes $\left[0\ \ -1\ \ \tfrac12 \mid -1\ \ 0\ \ 1\right]$, since $-\tfrac45 - \tfrac15 = -1$.
**Step:** The $(2,2)$ entry is now $0$, so swap rows 2 and 3 with $R_2 \leftrightarrow R_3$. Then $R_2 := -R_2$ gives $\left[0\ \ 1\ \ -\tfrac12 \mid 1\ \ 0\ \ -1\right]$, and $R_3 := 2R_3$ gives $[0\ \ 0\ \ 1 \mid -2\ \ 2\ \ 0]$.
**Step:** Clear above the third pivot. $R_2 := R_2 + \tfrac12R_3$ gives row 2 as $[0\ \ 1\ \ 0 \mid 0\ \ 1\ \ -1]$, and $R_1 := R_1 + 2R_3$ gives row 1 as $[1\ \ 1\ \ 0 \mid 1\ \ 4\ \ 0]$.
**Step:** Clear above the second pivot with $R_1 := R_1 + (-1)R_2$, so row 1 becomes $[1\ \ 0\ \ 0 \mid 1\ \ 3\ \ 1]$. The left half is $I_3$, so $A^{-1} = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & -1 \\ -2 & 2 & 0 \end{bmatrix}$. This matrix has integer entries even though $A$ has fractions.

---

:: id=inverse-3x3-row-operations-14 kp=inverse-by-row-ops d=3 section=inverse-3x3-row-operations-sec4
? **From Algebra Final Exam WS20/21 Q4(a).** To show that
$$A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 1 \end{bmatrix}$$
is invertible, compute its determinant.

**Input:** $\det(A) =$
**Answer:** -20

**Solution:**
**Step:** A square matrix is invertible exactly when its determinant is not $0$. So computing $\det(A)$ and finding a nonzero number proves that $A$ is invertible, without computing the inverse.
**Step:** Expand along row 2, which contains a $0$. The cofactor signs of row 2 are $-,\ +,\ -$, so $\det(A) = -0\cdot M_{21} + 3\,M_{22} - (-1)\,M_{23}$, where each $M$ is a $2\times 2$ minor.
**Step:** The minors are $M_{22} = \begin{vmatrix} 2 & 2 \\ 4 & 1 \end{vmatrix} = 2 - 8 = -6$ and $M_{23} = \begin{vmatrix} 2 & 1 \\ 4 & 1 \end{vmatrix} = 2 - 4 = -2$.
**Step:** $\det(A) = 3(-6) + 1\cdot(-2) = -18 - 2 = -20$. This is not $0$, so $A$ is invertible.

---

:: id=inverse-3x3-row-operations-15 kp=inverse-by-row-ops d=4 section=inverse-3x3-row-operations-sec4
? **From Algebra Final Exam WS20/21 Q4(b).** Find the inverse of
$$A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{1}{5} & -\frac{1}{20} & \frac{7}{20} \\ \frac{1}{5} & \frac{3}{10} & -\frac{1}{10} \\ \frac{3}{5} & -\frac{1}{10} & -\frac{3}{10} \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$. Make the first pivot $1$ with $R_1 := \tfrac12R_1$, giving $\left[1\ \ \tfrac12\ \ 1 \mid \tfrac12\ \ 0\ \ 0\right]$. Clear below it with $R_3 := R_3 + (-4)R_1$, giving $[0\ \ -1\ \ -3 \mid -2\ \ 0\ \ 1]$.
**Step:** Make the second pivot $1$ with $R_2 := \tfrac13R_2$, giving $\left[0\ \ 1\ \ -\tfrac13 \mid 0\ \ \tfrac13\ \ 0\right]$. Clear below it with $R_3 := R_3 + R_2$, giving $\left[0\ \ 0\ \ -\tfrac{10}{3} \mid -2\ \ \tfrac13\ \ 1\right]$.
**Step:** Make the third pivot $1$ with $R_3 := -\tfrac{3}{10}R_3$, giving $\left[0\ \ 0\ \ 1 \mid \tfrac35\ \ -\tfrac1{10}\ \ -\tfrac3{10}\right]$.
**Step:** Clear above it. $R_2 := R_2 + \tfrac13R_3$ gives row 2 as $\left[0\ \ 1\ \ 0 \mid \tfrac15\ \ \tfrac3{10}\ \ -\tfrac1{10}\right]$, and $R_1 := R_1 + (-1)R_3$ gives row 1 as $\left[1\ \ \tfrac12\ \ 0 \mid -\tfrac1{10}\ \ \tfrac1{10}\ \ \tfrac3{10}\right]$.
**Step:** Clear above the second pivot with $R_1 := R_1 + \left(-\tfrac12\right)R_2$. The right half of row 1 becomes $\left[-\tfrac1{10} - \tfrac1{10}\ \ \ \tfrac1{10} - \tfrac3{20}\ \ \ \tfrac3{10} + \tfrac1{20}\right] = \left[-\tfrac15\ \ -\tfrac1{20}\ \ \tfrac7{20}\right]$.
**Step:** The left half is $I_3$, so the right half is $A^{-1}$. A check with row 2 of $A$ times column 2: $0\cdot\left(-\tfrac1{20}\right) + 3\cdot\tfrac3{10} + (-1)\left(-\tfrac1{10}\right) = \tfrac9{10} + \tfrac1{10} = 1$ ✓.

---

:: id=inverse-3x3-row-operations-16 kp=inverse-by-row-ops d=4 section=inverse-3x3-row-operations-sec4
? **From Algebra Midterm WS23/24.** Find the inverse of
$$A = \begin{bmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{3}{4} & -\frac{1}{2} & -\frac{1}{4} \\ -\frac{1}{2} & -1 & -\frac{1}{2} \\ -\frac{1}{4} & -\frac{1}{2} & -\frac{3}{4} \end{pmatrix}

**Solution:**
**Step:** Write $[A \mid I]$ and make the first pivot $1$ with $R_1 := -\tfrac12R_1$, giving $\left[1\ \ -\tfrac12\ \ 0 \mid -\tfrac12\ \ 0\ \ 0\right]$. Clear below it with $R_2 := R_2 + (-1)R_1$, giving $\left[0\ \ -\tfrac32\ \ 1 \mid \tfrac12\ \ 1\ \ 0\right]$.
**Step:** Make the second pivot $1$ with $R_2 := -\tfrac23R_2$, giving $\left[0\ \ 1\ \ -\tfrac23 \mid -\tfrac13\ \ -\tfrac23\ \ 0\right]$. Clear below it with $R_3 := R_3 + (-1)R_2$, giving $\left[0\ \ 0\ \ -\tfrac43 \mid \tfrac13\ \ \tfrac23\ \ 1\right]$.
**Step:** Make the third pivot $1$ with $R_3 := -\tfrac34R_3$, giving $\left[0\ \ 0\ \ 1 \mid -\tfrac14\ \ -\tfrac12\ \ -\tfrac34\right]$.
**Step:** Clear above it. $R_2 := R_2 + \tfrac23R_3$ gives row 2 as $\left[0\ \ 1\ \ 0 \mid -\tfrac12\ \ -1\ \ -\tfrac12\right]$. Then $R_1 := R_1 + \tfrac12R_2$ gives row 1 as $\left[1\ \ 0\ \ 0 \mid -\tfrac34\ \ -\tfrac12\ \ -\tfrac14\right]$.
**Step:** The left half is $I_3$, so $A^{-1} = -\dfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$. This is the negative of the inverse of the tridiagonal matrix with $2$ on the diagonal and $-1$ beside it, because $A$ is that matrix times $-1$, and $(-T)^{-1} = -T^{-1}$.
