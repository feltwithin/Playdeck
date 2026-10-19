:: id=choose-row-operation-01 kp=choose-row-operation d=3 section=choose-row-operation-sec4
? **From Algebra Practice Test WS19/20 Q3(a).** To reduce

$$A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$$

to an echelon form we need a nonzero entry in the top-left corner. Which operation puts one there?

1. $R_1 := 3R_1$
2. $R_4 := R_4 + R_1$
3. $R_1 \leftrightarrow R_2$
4. $R_2 := \dfrac12 R_2$
5. $R_3 := R_3 + 2R_2$

**Correct:** 3

**Solution:**
**Step:** An echelon form has its leading entries stepping down and to the right, so row 1 must start with a nonzero number. Right now $a_{11} = 0$, and the first column has nonzero entries $2$ and $-4$ lower down.
**Step:** Scaling row 1 (option 1) multiplies $0$ by $3$, which is still $0$. Adding row 1 to row 4 (option 2) leaves $a_{11}$ alone and changes row 4. Halving row 2 (option 4) and adding to row 3 (option 5) never touch row 1.
**Step:** Swapping $R_1 \leftrightarrow R_2$ brings the row $[2\ \ 1\ \ -2\ \ 0\ \ 0]$ to the top, so $a_{11} = 2 \ne 0$. After this swap, adding $2R_1$ to $R_3$ makes row 3 all zeros, and the other rows can be ordered by their leading columns.
**Step:** Check: the swapped matrix has first column $(2, 0, -4, 0)$, which has a nonzero top entry, so the first column is ready to be cleared.

---

:: id=choose-row-operation-02 kp=choose-row-operation d=5 section=choose-row-operation-sec4
? **From Algebra Practice Test WS19/20 Q3(a).** Which matrix is an echelon form of

$$A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}?$$

1. $\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$
2. $\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 0 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 3 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 1 \end{bmatrix}$
4. $\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 0 & 3 & 1 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$
5. $\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 3 & -1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$

**Correct:** 1

**Solution:**
**Step:** Two things must hold. The matrix must be in echelon form: each row's first nonzero entry sits strictly to the right of the one above it, and any zero rows are at the bottom. And it must come from $A$ by row operations, so the rows must really be the rows of $A$ or combinations of them.
**Step:** Start by moving a nonzero entry to the corner: $R_1 \leftrightarrow R_2$. Row 3 is $-2$ times the new row 1, so $R_3 := R_3 + 2R_1$ turns it into the zero row $[0\ \ 0\ \ 0\ \ 0\ \ 0]$. The rows are now $[2\ 1\ -2\ 0\ 0]$, $[0\ 0\ 0\ 3\ 1]$, $[0\ 0\ 0\ 0\ 0]$, $[0\ 0\ 2\ -3\ 0]$.
**Step:** The leading entries are in columns $1$, $4$, none, $3$. They must step to the right, so put the row with leading column $3$ second ($R_2 \leftrightarrow R_4$) and then the zero row last ($R_3 \leftrightarrow R_4$). The result has leading columns $1$, $3$, $4$ and a zero row at the bottom, which is option 1.
**Step:** Option 2 has a zero row in the middle, and option 4 has the leading column $4$ above the leading column $3$, so neither is an echelon form. Options 3 and 5 are echelon but cannot come from $A$: option 3 has an extra $1$ in the last row that $A$'s rows never produce, and option 5 flips the sign of the $1$ in the third row.
**Step:** Check: every row of option 1 is a row of $A$, or the zero row obtained from $R_3 + 2R_1$, so only swaps and one addition were needed.

---

:: id=choose-row-operation-03 kp=choose-row-operation d=1 section=choose-row-operation-sec3
? Exactly one elementary row operation transforms $X$ into $Y$, and it is a swap $R_i \leftrightarrow R_j$.

$$X = \begin{bmatrix} 1 & 6 & 0 \\ 8 & 2 & 5 \\ 3 & 3 & 4 \end{bmatrix}, \qquad Y = \begin{bmatrix} 3 & 3 & 4 \\ 8 & 2 & 5 \\ 1 & 6 & 0 \end{bmatrix}$$

Fill in the operation, writing the smaller row number first.

**Template:** $R_{\blank{1}} \leftrightarrow R_{\blank{3}}$

**Solution:**
**Step:** A swap exchanges two whole rows and leaves every other row alone. To find which rows were exchanged, compare the matrices row by row and look for the rows that are not in the same place.
**Step:** Row 2 is $[8\ \ 2\ \ 5]$ in both matrices, so it stayed. The old row 1, $[1\ \ 6\ \ 0]$, now sits in row 3, and the old row 3, $[3\ \ 3\ \ 4]$, now sits in row 1.
**Step:** So rows 1 and 3 traded places, and the operation is $R_1 \leftrightarrow R_3$, written with the smaller number first.

---

:: id=choose-row-operation-04 kp=choose-row-operation d=2 section=choose-row-operation-sec3
? Exactly one elementary row operation transforms $A$ into $B$, and it adds a multiple of one row to another row.

$$A = \begin{bmatrix} 1 & 3 & -2 \\ 5 & 2 & 1 \\ 0 & 4 & 6 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 3 & -2 \\ 0 & -13 & 11 \\ 0 & 4 & 6 \end{bmatrix}$$

Fill in the operation.

**Template:** $R_{\blank{2}} := R_{\blank{2}} + \left(\blank{-5}\right)R_{\blank{1}}$

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ changes only row $j$, so we first find the row that differs. Rows 1 and 3 are the same in $A$ and $B$. Only row 2 changed, from $[5\ \ 2\ \ 1]$ to $[0\ \ -13\ \ 11]$, so $j = 2$.
**Step:** Find the helper row and the multiplier from the first column. The entry went from $5$ to $0$, so $5 + k \cdot a_{i1} = 0$. Row 1 has $a_{11} = 1$, which gives $k = -5$.
**Step:** Check the other two columns with $i = 1$ and $k = -5$: $2 + (-5)(3) = -13$ ✓ and $1 + (-5)(-2) = 11$ ✓. So the operation is $R_2 := R_2 + (-5)R_1$.
**Step:** Row 3 could not be the helper: its first entry is $0$, so adding any multiple of it would leave the $5$ in place.

---

:: id=choose-row-operation-05 kp=choose-row-operation d=2 section=choose-row-operation-sec3
? Exactly one elementary row operation transforms $A$ into $B$, and it multiplies one row by a nonzero number.

$$A = \begin{bmatrix} 3 & 1 & -2 \\ 4 & -8 & 12 \\ 0 & 5 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 & -2 \\ 1 & -2 & 3 \\ 0 & 5 & 1 \end{bmatrix}$$

Fill in the operation.

**Template:** $R_{\blank{2}} := \left(\blank{\frac{1}{4}}\right)R_{\blank{2}}$

**Solution:**
**Step:** The operation $R_i := kR_i$ multiplies every entry of row $i$ by the same number $k$ and changes nothing else. So we look for the one row that changed: rows 1 and 3 are identical, and only row 2 differs, so $i = 2$.
**Step:** To find $k$, divide the new entries by the old ones: $1 \div 4 = \tfrac14$, $-2 \div (-8) = \tfrac14$ and $3 \div 12 = \tfrac14$. All three give the same number, which confirms a scaling by $k = \tfrac14$.
**Step:** So the operation is $R_2 := \tfrac14 R_2$. If the three ratios had disagreed, the row would have been changed by an addition instead.

---

:: id=choose-row-operation-06 kp=choose-row-operation d=3 section=choose-row-operation-sec4
? The operation $R_2 := R_2 + kR_1$ makes $a_{21} = 0$ in

$$X = \begin{bmatrix} 2 & -3 & 1 \\ 6 & 4 & -5 \\ 1 & 0 & 7 \end{bmatrix}.$$

Find $k$.

**Answer:** -3

**Solution:**
**Step:** After the operation the entry in row 2, column 1 is the old entry plus $k$ times the entry above it in row 1: $a_{21} + k\,a_{11}$. We need this to be $0$, so $k = -\dfrac{a_{21}}{a_{11}}$.
**Step:** Here $a_{21} = 6$ and $a_{11} = 2$, so $k = -\dfrac62 = -3$.
**Step:** Check: $6 + (-3)(2) = 0$ ✓. A common slip is the sign. Using $k = +3$ would give $6 + 6 = 12$, which is farther from zero, not closer.
**Step:** The rest of row 2 changes too, to $[0\ \ 4 + (-3)(-3)\ \ -5 + (-3)(1)] = [0\ \ 13\ \ -8]$, but the question only asks for $k$.

---

:: id=choose-row-operation-07 kp=choose-row-operation d=3 section=choose-row-operation-sec4
? The operation $R_2 := R_2 + kR_3$ makes $a_{22} = 0$ in

$$C = \begin{bmatrix} 5 & 4 & -1 \\ 2 & 6 & 4 \\ 1 & -2 & 0 \end{bmatrix}.$$

Find $k$.

**Answer:** 3

**Solution:**
**Step:** The entry to clear is $a_{22} = 6$, in column 2, and the helper row is row 3. After the operation that entry is $a_{22} + k\,a_{32}$, and we need it to be $0$, so $k = -\dfrac{a_{22}}{a_{32}}$.
**Step:** Read both numbers from column 2: $a_{22} = 6$ and $a_{32} = -2$. Then $k = -\dfrac{6}{-2} = 3$.
**Step:** Check: $6 + 3(-2) = 0$ ✓. The two minus signs cancel, so $k$ is positive here. The sign of $k$ is opposite to the sign of the ratio $a_{22} / a_{32}$, and that ratio is $-3$.
**Step:** Row 3 is only used, not changed. It stays $[1\ \ -2\ \ 0]$, while the new row 2 is $[2 + 3 \cdot 1,\ 0,\ 4 + 0] = [5\ \ 0\ \ 4]$.

---

:: id=choose-row-operation-08 kp=choose-row-operation d=4 section=choose-row-operation-sec4
? The operation $R_1 := R_1 + kR_3$ makes $a_{12} = 0$ in

$$M = \begin{bmatrix} 4 & 6 & -2 \\ 10 & 3 & 0 \\ 6 & -4 & 5 \end{bmatrix}.$$

Find $k$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** The entry to clear is $a_{12}$, in row 1, column 2, and the helper row is row 3. After the operation the entry is $a_{12} + k\,a_{32}$, and we need it to be $0$, so $k = -\dfrac{a_{12}}{a_{32}}$.
**Step:** The entries come from column 2: $a_{12} = 6$ and $a_{32} = -4$. So $k = -\dfrac{6}{-4}$.
**Step:** Simplify: $k = \dfrac64 = \dfrac32$. Check: $6 + \dfrac32 \cdot (-4) = 6 - 6 = 0$ ✓.
**Step:** Notice that $k$ need not be a whole number, and that the target here is in row 1 while the helper is row 3. The row that changes is always the one named on the left of $:=$, and it is not always row 2.

---

:: id=choose-row-operation-09 kp=choose-row-operation d=4 section=choose-row-operation-sec4
? The operation $R_3 := R_3 + kR_2$ makes $a_{32} = 0$ in

$$M = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 4 & -1 \\ 5 & 7 & 3 \end{bmatrix}.$$

Find $k$.

**Answer:** -\frac{7}{4}

**Solution:**
**Step:** The entry to clear is $a_{32}$, in row 3, column 2, and the helper row is row 2. After the operation the entry is $a_{32} + k\,a_{22}$, and we need it to be $0$, so $k = -\dfrac{a_{32}}{a_{22}}$.
**Step:** Here the entries are in column 2: $a_{32} = 7$ and $a_{22} = 4$. So $k = -\dfrac74$.
**Step:** Check: $7 + \left(-\dfrac74\right)(4) = 7 - 7 = 0$ ✓.
**Step:** Be careful to read the entries from column 2, not column 1. The first column has $a_{31} = 5$ and $a_{21} = 0$, and a zero in the helper row could never cancel anything.

---

:: id=choose-row-operation-10 kp=choose-row-operation d=5 section=choose-row-operation-sec4
? In

$$A = \begin{bmatrix} 6 & -3 & 2 \\ 4 & 9 & -1 \\ 5 & 2 & 7 \end{bmatrix}$$

we want to make both $a_{21} = 0$ and $a_{31} = 0$ using row 1. Fill in the two operations.

**Template:** $R_2 := R_2 + \left(\blank{-\frac{2}{3}}\right)R_1, \qquad R_3 := R_3 + \left(\blank{-\frac{5}{6}}\right)R_1$

**Solution:**
**Step:** For each row $j$ below row 1 we use $R_j := R_j + kR_1$ with $k = -\dfrac{a_{j1}}{a_{11}}$, so that $a_{j1} + k\,a_{11} = 0$. The helper entry is $a_{11} = 6$ for both.
**Step:** For row 2: $a_{21} = 4$, so $k = -\dfrac46 = -\dfrac23$. Check: $4 + \left(-\dfrac23\right)(6) = 4 - 4 = 0$ ✓.
**Step:** For row 3: $a_{31} = 5$, so $k = -\dfrac56$. Check: $5 + \left(-\dfrac56\right)(6) = 5 - 5 = 0$ ✓.
**Step:** The two operations do not disturb each other, because each one changes only its own row and only reads row 1, which is never changed. So the order does not matter.
**Step:** The multipliers are fractions because $6$ does not divide $4$ or $5$. We can always avoid them by first scaling row 1 to start with a $1$, but they are allowed.
