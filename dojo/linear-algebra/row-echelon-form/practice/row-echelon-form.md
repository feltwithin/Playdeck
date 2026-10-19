:: id=row-echelon-form-01 kp=row-echelon-form d=1 section=row-echelon-form-sec1
? Find the sum of the leading entries of rows $1$, $2$ and $4$ of

$$A = \begin{bmatrix} 0 & 2 & 5 & 1 \\ 0 & 0 & -3 & 4 \\ 1 & 0 & 7 & 0 \\ 0 & 0 & 0 & 6 \end{bmatrix}.$$

**Answer:** 5

**Solution:**
**Step:** The leading entry of a row is its first non-zero entry when you read from the left, and its sign counts.
**Step:** Row 1 starts $0, 2$, so its leading entry is $2$. Row 2 starts $0, 0, -3$, so it is $-3$. Row 4 starts $0, 0, 0, 6$, so it is $6$. Row 3 was not asked for.
**Step:** The sum is $2 + (-3) + 6 = 5$.

---

:: id=row-echelon-form-02 kp=row-echelon-form d=1 section=row-echelon-form-sec1
? Find the sum of the leading entries of rows $1$ and $2$ of

$$A = \begin{bmatrix} 0 & 0 & 4 & 1 \\ 0 & -5 & 0 & 2 \\ 3 & 0 & 0 & 1 \end{bmatrix}.$$

**Answer:** -1

**Solution:**
**Step:** The leading entry is the first non-zero number in a row, counted from the left. Zeros before it are skipped, but the entries after it are irrelevant.
**Step:** Row 1 is $0, 0, 4, 1$, so its leading entry is $4$. Row 2 is $0, -5, 0, 2$, so its leading entry is $-5$.
**Step:** The sum is $4 + (-5) = -1$. Row 3 has leading entry $3$ but it was not part of the question.

---

:: id=row-echelon-form-03 kp=row-echelon-form d=2 section=row-echelon-form-sec1
? Find the sum of all the leading entries of

$$A = \begin{bmatrix} -2 & 1 & 3 \\ 0 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 5 \end{bmatrix}.$$

**Answer:** 7

**Solution:**
**Step:** Every non-zero row has exactly one leading entry, and a zero row has none, so it adds nothing to the sum.
**Step:** Row 1 starts with $-2$. Row 2 is all zeros, so it is skipped. Row 3 is $0, 4, 0$, so its leading entry is $4$. Row 4 is $0, 0, 5$, so its leading entry is $5$.
**Step:** The sum is $-2 + 4 + 5 = 7$.

---

:: id=row-echelon-form-04 kp=row-echelon-form d=1 section=row-echelon-form-sec2
? Which of the following matrices are **not** in row echelon form?

$$A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 4 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 3 & 1 & 2 \\ 0 & 0 & 5 & 0 \\ 0 & 2 & 0 & 2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & 0 & 1 & 5 \\ 0 & 1 & 1 & 0 \\ 0 & 1 & 0 & 3 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $A$ and $C$ only
4. $B$ and $C$ only
5. $A$, $B$ and $C$

**Correct:** 4

**Solution:**
**Step:** A matrix is in REF when (I) zero rows are at the bottom and (II) each leading entry is strictly to the right of the leading entry above it. We find the leading-entry columns for each matrix.
**Step:** $A$: leading entries in columns $1$ and $3$, then a zero row at the bottom. The columns increase and the zero row is last, so $A$ is in REF.
**Step:** $B$: the leading entries are in columns $2$, $3$ and $2$. The third step goes back left from column $3$ to column $2$, so condition II fails and $B$ is not in REF.
**Step:** $C$: the leading entries are in columns $1$, $2$ and $2$. Rows 2 and 3 lead in the same column, so condition II fails and $C$ is not in REF.
**Step:** The matrices that are not in REF are $B$ and $C$.

---

:: id=row-echelon-form-05 kp=row-echelon-form d=1 section=row-echelon-form-sec2
? Which of the following matrices are in row echelon form?

$$A = \begin{bmatrix} 3 & 1 & 0 \\ 0 & 2 & 4 \\ 0 & 0 & 5 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 0 & 1 \\ 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $A$ and $B$ only
4. $B$ and $C$ only
5. $A$ and $C$ only

**Correct:** 5

**Solution:**
**Step:** Recall the two conditions: zero rows at the bottom, and each leading entry strictly to the right of the one above. Write down the leading-entry columns, top to bottom.
**Step:** $A$: columns $1, 2, 3$ increase and there is no zero row, so $A$ is in REF.
**Step:** $B$: the leading entries are in columns $3$, $1$, $2$. The second row leads to the left of the first, so $B$ is not in REF. (It looks tidy because it has many zeros, but the staircase goes the wrong way.)
**Step:** $C$: columns $1$ and $3$ increase, and the only zero row is last, so $C$ is in REF. The matrices in REF are $A$ and $C$.

---

:: id=row-echelon-form-06 kp=row-echelon-form d=1 section=row-echelon-form-sec3
? Which of the following augmented matrices are **not** in row echelon form?

$$A = \left[\begin{array}{ccc|c} 1 & 0 & 2 & 3 \\ 0 & 3 & 1 & 0 \\ 0 & 2 & 5 & 1 \end{array}\right], \quad B = \left[\begin{array}{ccc|c} 2 & 1 & -1 & 4 \\ 0 & 0 & 3 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right], \quad C = \left[\begin{array}{ccc|c} 3 & 0 & 1 & 5 \\ 0 & 4 & 0 & 1 \\ 0 & 0 & 2 & 7 \end{array}\right].$$

1. $A$ only
2. $B$ only
3. $C$ only
4. $A$ and $B$ only
5. $B$ and $C$ only

**Correct:** 1

**Solution:**
**Step:** For an augmented matrix we apply the two REF conditions to the coefficient part, the columns left of the bar. The last column plays no role.
**Step:** $A$: the leading entries are in columns $1$, $2$ and $2$. Rows 2 and 3 both lead in column 2, so condition II fails, and $A$ is not in REF.
**Step:** $B$: the leading entries are in columns $1$ and $3$, and the third row is a zero row at the bottom, so $B$ is in REF.
**Step:** $C$: the leading entries are in columns $1$, $2$, $3$, so $C$ is in REF. The only matrix that is not in REF is $A$.

---

:: id=row-echelon-form-07 kp=row-echelon-form d=2 section=row-echelon-form-sec3
? Which of the following augmented matrices are in row echelon form?

$$A = \left[\begin{array}{ccc|c} 1 & 1 & 2 & 0 \\ 1 & 1 & 0 & 3 \\ 0 & 0 & 1 & 2 \end{array}\right], \quad B = \left[\begin{array}{ccc|c} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 3 \end{array}\right], \quad C = \left[\begin{array}{ccc|c} 2 & -1 & 4 & 0 \\ 0 & 5 & 1 & 2 \\ 0 & 0 & -3 & 1 \end{array}\right].$$

1. $A$ only
2. $B$ only
3. $A$ and $B$ only
4. $B$ and $C$ only
5. $A$, $B$ and $C$

**Correct:** 4

**Solution:**
**Step:** Test only the coefficient part, the columns to the left of the bar. We want zero rows at the bottom and strictly increasing leading-entry columns.
**Step:** $A$: row 1 leads in column 1 and row 2 also leads in column 1, so condition II fails. $A$ is not in REF.
**Step:** $B$: rows 1 and 2 lead in columns $1$ and $3$. Row 3 has coefficients $0, 0, 0$, so it counts as a zero row, and it is at the bottom. The $3$ after the bar is ignored, so $B$ is in REF.
**Step:** $C$: the leading entries are in columns $1, 2, 3$, so $C$ is in REF. The answer is $B$ and $C$ only.

---

:: id=row-echelon-form-08 kp=row-echelon-form d=2 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(a).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. No: two leading entries are in the same column, or one lies left of the entry above it
3. No: the last column breaks the staircase pattern
4. No: some leading entry is not equal to $1$
5. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom

**Correct:** 5

**Solution:**
**Step:** An augmented matrix is in REF when its coefficient part is: (I) zero rows at the bottom, (II) each leading entry strictly to the right of the one above. The column after the bar is not examined.
**Step:** The coefficient part is $[1, 0, 1]$, $[0, 1, 1]$, $[0, 0, 0]$. The leading entries are in columns $1$ and $2$, which increase, and the last row is a zero row at the bottom.
**Step:** So the matrix is in REF. Note that the last full row $[0, 0, 0 \mid 1]$ contains a non-zero number, but it is the constant, which does not count. As an equation that row says $0 = 1$, which has no solution, but that is a separate question from the shape.

---

:: id=row-echelon-form-09 kp=row-echelon-form d=3 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(b).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 3 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. No: some leading entry is not equal to $1$
3. No: the last column breaks the staircase pattern
4. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom
5. No: two leading entries are in the same column, or one lies left of the entry above it

**Correct:** 4

**Solution:**
**Step:** Apply conditions I and II to the coefficient part, the four columns left of the bar: $[1, -2, -1, 3]$, $[0, 0, 3, 1]$, $[0, 0, 0, 0]$.
**Step:** Row 1 leads with $1$ in column 1, and row 2 leads with $3$ in column 3, which is to the right. Row 3 has no leading entry, and it is the last row.
**Step:** Both conditions hold, so the matrix is in REF.
**Step:** Two things may look suspicious but are allowed. The leading entry $3$ is not $1$, since REF does not ask for ones, and the jump from column $1$ to column $3$ is fine, because a step can be several columns wide.

---

:: id=row-echelon-form-10 kp=row-echelon-form d=2 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(c).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{ccc|c} 0 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom
3. No: some leading entry is not equal to $1$
4. No: the last column breaks the staircase pattern
5. No: two leading entries are in the same column, or one lies left of the entry above it

**Correct:** 1

**Solution:**
**Step:** Look at the coefficient part: $[0, 0, 0]$, $[1, 2, 0]$, $[0, 0, 1]$, $[0, 0, 0]$. Condition I says every zero row must be below every non-zero row.
**Step:** Row 1 is a zero row (the coefficients are all $0$), but rows 2 and 3 below it are not. Condition I fails, so the matrix is **not** in REF.
**Step:** Whatever the leading entries do below, one violation is enough. Swapping row 1 to the bottom would repair this, and that is the kind of move we will learn to make in a later lesson.

---

:: id=row-echelon-form-11 kp=row-echelon-form d=4 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(d).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{cccc|c} 1 & 1 & 0 & 1 & 1 \\ 0 & 2 & 0 & 2 & 2 \\ 0 & 0 & 0 & 3 & 3 \\ 0 & 0 & 0 & 0 & 4 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. No: the last column breaks the staircase pattern
3. No: some leading entry is not equal to $1$
4. No: two leading entries are in the same column, or one lies left of the entry above it
5. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom

**Correct:** 5

**Solution:**
**Step:** The test uses only the four columns left of the bar. They give the rows $[1, 1, 0, 1]$, $[0, 2, 0, 2]$, $[0, 0, 0, 3]$ and $[0, 0, 0, 0]$.
**Step:** The leading entries are $1$ (column 1), $2$ (column 2) and $3$ (column 4). The columns $1, 2, 4$ increase. The fourth coefficient row is a zero row, and it is at the bottom.
**Step:** So the coefficient part is in REF. The trap is the last row of the augmented matrix, $[0, 0, 0, 0 \mid 4]$, which contains a non-zero number. That number is a constant, not a coefficient, so it does not count as a leading entry.
**Step:** Option 2 is the misconception: the constants column is never part of the staircase test.

---

:: id=row-echelon-form-12 kp=row-echelon-form d=2 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #3(a).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{cccc|c} 1 & 0 & 1 & 0 & 1 \\ 0 & 1 & 1 & 0 & 2 \\ 0 & 0 & 0 & 1 & 3 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. No: some leading entry is not equal to $1$
3. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom
4. No: the last column breaks the staircase pattern
5. No: two leading entries are in the same column, or one lies left of the entry above it

**Correct:** 3

**Solution:**
**Step:** Restate the conditions: zero rows at the bottom, and each leading entry strictly to the right of the leading entry above it. Only the four columns left of the bar count.
**Step:** The coefficient rows are $[1, 0, 1, 0]$, $[0, 1, 1, 0]$ and $[0, 0, 0, 1]$. Their leading entries are in columns $1$, $2$ and $4$.
**Step:** The columns increase and there is no zero row, so the matrix is in REF. The $1$s in column 3 sit above and to the right of the leading entries and are just ordinary entries.

---

:: id=row-echelon-form-13 kp=row-echelon-form d=3 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #3(b).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{ccccc|c} 1 & -2 & -1 & 3 & 0 & 4 \\ 0 & 0 & 3 & 1 & 3 & 5 \\ 0 & 0 & 0 & 0 & 5 & 6 \end{array}\right]$$

1. No: a zero row is above a non-zero row
2. No: some leading entry is not equal to $1$
3. No: the last column breaks the staircase pattern
4. No: two leading entries are in the same column, or one lies left of the entry above it
5. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom

**Correct:** 5

**Solution:**
**Step:** There are five coefficient columns, because the bar is before the last column. The coefficient rows are $[1, -2, -1, 3, 0]$, $[0, 0, 3, 1, 3]$ and $[0, 0, 0, 0, 5]$.
**Step:** Row 1 leads with $1$ in column 1, row 2 with $3$ in column 3 and row 3 with $5$ in column 5. The columns $1, 3, 5$ increase, and there are no zero rows.
**Step:** Both conditions hold, so the coefficient part is in REF.
**Step:** Leading entries such as $3$ and $5$ are allowed, because REF does not require them to be $1$. The last column, $4, 5, 6$, is ignored as well.

---

:: id=row-echelon-form-14 kp=row-echelon-form d=2 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #3(c).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{cccc|c} 0 & 0 & 0 & 0 & 7 \\ 1 & 2 & 0 & 0 & 8 \\ 0 & 0 & 1 & 0 & 9 \\ 0 & 0 & 0 & 1 & 10 \end{array}\right]$$

1. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom
2. No: some leading entry is not equal to $1$
3. No: the last column breaks the staircase pattern
4. No: two leading entries are in the same column, or one lies left of the entry above it
5. No: a zero row is above a non-zero row

**Correct:** 5

**Solution:**
**Step:** Look at the four columns left of the bar. Row 1 is $[0, 0, 0, 0]$, a zero row, even though the constant $7$ after the bar is not zero. The constant does not make it a non-zero row.
**Step:** Rows 2, 3 and 4 below it are not zero rows, so condition I (zero rows go last) fails.
**Step:** So the matrix is **not** in REF. The leading entries of rows 2, 3 and 4 do form a proper staircase (columns $1, 3, 4$), but a staircase below a zero row is still not REF.

---

:: id=row-echelon-form-15 kp=row-echelon-form d=4 section=row-echelon-form-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #3(d).** Is the coefficient part (left of the bar) of this augmented matrix in row echelon form?

$$\left[\begin{array}{ccccc|c} 1 & 1 & 0 & 1 & 1 & 11 \\ 0 & 2 & 0 & 2 & 2 & 12 \\ 0 & 0 & 0 & 3 & 3 & 13 \\ 0 & 0 & 0 & 0 & 4 & 14 \end{array}\right]$$

1. No: two leading entries are in the same column, or one lies left of the entry above it
2. No: a zero row is above a non-zero row
3. No: some leading entry is not equal to $1$
4. Yes: each leading entry is to the right of the one above it, and every zero row is at the bottom
5. No: the last column breaks the staircase pattern

**Correct:** 4

**Solution:**
**Step:** The coefficient part is the five columns left of the bar: $[1, 1, 0, 1, 1]$, $[0, 2, 0, 2, 2]$, $[0, 0, 0, 3, 3]$ and $[0, 0, 0, 0, 4]$.
**Step:** Their leading entries are $1$ in column 1, $2$ in column 2, $3$ in column 4 and $4$ in column 5. The columns $1, 2, 4, 5$ strictly increase.
**Step:** There is no zero row, so both conditions hold. The staircase skips column 3, and that is allowed: columns without a leading entry are simply not stepped on.
**Step:** The zeros in column 3 above the leading entries, and the non-zero constants $11, 12, 13, 14$ in the last column, have no effect on whether the matrix is in REF.

---

:: id=row-echelon-form-16 kp=row-echelon-form d=2 section=row-echelon-form-sec4
? Which entries of $A$ must be replaced by $0$ to make it a matrix in row echelon form, changing as few entries as possible?

$$A = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 2 & 5 & 1 & 4 \\ 0 & 0 & 6 & 1 \\ 0 & 0 & 2 & 7 \end{bmatrix}$$

1. $a_{21}$ only
2. $a_{43}$ only
3. $a_{22}$ and $a_{33}$ only
4. $a_{21}$ and $a_{43}$ only
5. $a_{21}$, $a_{33}$ and $a_{44}$ only

**Correct:** 4

**Solution:**
**Step:** In REF the leading entry of each row must be strictly to the right of the leading entry above it. So we find the leading entries and look for rows that line up or step left.
**Step:** The leading entries are $1$ (row 1, column 1), $2$ (row 2, column 1), $6$ (row 3, column 3) and $2$ (row 4, column 3). Rows 1 and 2 share column 1, and rows 3 and 4 share column 3.
**Step:** Replacing $a_{21}$ by $0$ makes row 2 equal $[0, 5, 1, 4]$, which leads in column 2. Replacing $a_{43}$ by $0$ makes row 4 equal $[0, 0, 0, 7]$, which leads in column 4.
**Step:** Now the leading columns are $1, 2, 3, 4$, which increase, so the matrix is in REF. Both replacements are needed, since each repairs a different pair of rows.

---

:: id=row-echelon-form-17 kp=row-echelon-form d=4 section=row-echelon-form-sec4
? Which entries of $A$ must be replaced by $0$ to make it a matrix in row echelon form, changing as few entries as possible?

$$A = \begin{bmatrix} 0 & 1 & 2 & 3 \\ 0 & 2 & 1 & 4 \\ 0 & 5 & 3 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

1. $a_{22}$ and $a_{32}$ only
2. $a_{22}$, $a_{32}$ and $a_{33}$ only
3. $a_{32}$ and $a_{33}$ only
4. $a_{22}$, $a_{23}$ and $a_{32}$ only
5. $a_{22}$ and $a_{33}$ only

**Correct:** 2

**Solution:**
**Step:** Find the leading entries: row 1 has $1$ in column 2, row 2 has $2$ in column 2 and row 3 has $5$ in column 2. All three lead in column 2, so rows 2 and 3 must be pushed to the right. Row 4 is a zero row at the bottom, which is fine.
**Step:** Replace $a_{22}$ and $a_{32}$ by $0$. Now row 2 is $[0, 0, 1, 4]$, leading in column 3, and row 3 is $[0, 0, 3, 2]$, also leading in column 3. We fixed one problem and the rows still line up.
**Step:** Replace $a_{33}$ by $0$ as well. Row 3 becomes $[0, 0, 0, 2]$, which leads in column 4, to the right of row 2's column 3.
**Step:** The leading columns are now $2, 3, 4$ and the zero row is last, so the matrix is in REF. Option 1 stops one step too early, and option 4 zeroes $a_{23}$, which would push row 2 past row 3 and break the order.

---
