---
topic: row-echelon-form
title: Row echelon form
order: 110
kps:
  - key: row-echelon-form
    title: "Recognising a matrix or augmented matrix in row echelon form"
    prerequisites: [augmented-matrices/augmented-matrix]
---

# Lesson: full
:: id=row-echelon-form-lesson minutes=20 title="Row echelon form"

## Leading entries
:: role=tutorial kp=row-echelon-form

To solve a system, we will turn its augmented matrix into a tidy shape called **row echelon form**. To describe that shape we need one word first.

The **leading entry** of a row is its first non-zero entry, reading from the left. A row that is all zeros has **no** leading entry. For example, in

$$A = \begin{bmatrix} 0 & 5 & 1 \\ 0 & 0 & 0 \\ 3 & 0 & 2 \end{bmatrix}$$

the leading entry of row 1 is $5$ (the first entry, $0$, does not count), row 2 has none, and the leading entry of row 3 is $3$. Always look for the leading entry of each row separately, and write down the **column** it sits in, because the shape depends on where the leading entries are.

---

## Example: finding leading entries
:: role=example kp=row-echelon-form id=row-echelon-form-sec1

Find the sum of the leading entries of rows $1$, $2$ and $4$ of

$$A = \begin{bmatrix} 0 & 5 & 1 & 2 \\ 0 & 0 & -4 & 7 \\ 3 & 0 & 0 & 1 \\ 0 & 0 & 0 & 2 \end{bmatrix}.$$

**Step 1: recall the definition.** The leading entry of a row is the first non-zero number in it when you read from the left.

**Step 2: scan the rows we need.** Row 1 starts $0, 5$, so its leading entry is $5$. Row 2 starts $0, 0, -4$, so its leading entry is $-4$. Row 4 starts $0, 0, 0, 2$, so its leading entry is $2$. Row 3 is not asked for.

**Step 3: add.** $5 + (-4) + 2 = 3$. A negative leading entry counts with its sign.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-1a
? Find the sum of the leading entries of all three rows of

$$A = \begin{bmatrix} 7 & 0 & 1 \\ 0 & 0 & -2 \\ 0 & 5 & 0 \end{bmatrix}.$$

**Answer:** 10

**Solution:**
**Step:** The leading entry of a row is its first non-zero entry from the left. Row 1 starts with $7$. Row 2 starts $0, 0, -2$, so its leading entry is $-2$. Row 3 starts $0, 5$, so its leading entry is $5$.
**Step:** The sum is $7 + (-2) + 5 = 10$.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-1b
? Find the sum of the leading entries of the rows that have one in

$$A = \begin{bmatrix} -3 & 1 & 2 \\ 0 & 0 & 0 \\ 0 & 4 & 6 \end{bmatrix}.$$

**Answer:** 1

**Solution:**
**Step:** Row 2 is all zeros, so it has no leading entry and contributes nothing. This is different from having a leading entry equal to $0$: a leading entry is never $0$.
**Step:** Row 1 has leading entry $-3$ and row 3 has leading entry $4$ (it starts $0, 4$). The sum is $-3 + 4 = 1$.

---

## The two conditions
:: role=tutorial kp=row-echelon-form

A matrix is in **row echelon form** (REF) when it satisfies two conditions:

- **I. Zero rows go last.** Every row of only zeros is below every row that has a non-zero entry.
- **II. Leading entries step to the right.** The leading entry of each row is in a column strictly to the **right** of the leading entry of the row above it.

Picture a staircase going down and to the right: each row starts further along than the one above it, and everything below the staircase is $0$. Each step may be several columns wide, and the numbers on and above the stairs can be anything. Leading entries do **not** have to be $1$ at this stage.

To test a matrix, find the leading entry of every row and note its column. Read the columns from top to bottom. They must keep increasing, and once a zero row appears, only zero rows may follow. Two leading entries in the same column break condition II, and so does a leading entry that is left of the one above.

---

## Example: is it in row echelon form?
:: role=example kp=row-echelon-form id=row-echelon-form-sec2

Which of these matrices are in row echelon form?

$$A = \begin{bmatrix} 4 & 2 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 3 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & 3 & 0 & 2 \\ 0 & 2 & 5 & 1 \\ 0 & 0 & 0 & 4 \end{bmatrix}, \quad C = \begin{bmatrix} 0 & 3 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 0 \end{bmatrix}.$$

**Step 1: recall the conditions.** (I) zero rows are at the bottom; (II) each leading entry is strictly to the right of the leading entry above it.

**Step 2: matrix $A$.** Row 2 is a zero row, but row 3 below it is not. Condition I fails, so $A$ is **not** in REF.

**Step 3: matrix $B$.** The leading entries are $1$ (column 1), $2$ (column 2) and $4$ (column 4). The columns $1, 2, 4$ increase, and there is no zero row. Both conditions hold, so $B$ **is** in REF. The $0$ in row 3 above the $4$ and the $5$ in row 2 are just entries and do not matter.

**Step 4: matrix $C$.** Row 1 has leading entry $3$ in column 2, and row 2 has leading entry $1$ also in column 2. The second is not strictly to the right of the first, so condition II fails and $C$ is **not** in REF.

**Step 5: answer.** Only $B$.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-2a
? Is this matrix in row echelon form?

$$M = \begin{bmatrix} 2 & 0 & 1 & 0 \\ 0 & 0 & 3 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

1. No, because a leading entry is not equal to $1$
2. No, because two leading entries are in the same column
3. No, because it has a zero row
4. No, because the matrix has a $0$ in the middle of row 1
5. Yes, because the leading entries are in columns $1$ and $3$ and the zero row is at the bottom

**Correct:** 5

**Solution:**
**Step:** Find the leading entries: row 1 has $2$ in column 1 and row 2 has $3$ in column 3. Row 3 is a zero row. The columns $1 < 3$ increase, so condition II holds.
**Step:** The only zero row is the last one, so condition I holds. The matrix is in REF. A leading entry of $2$ or $3$ is fine, and a zero in the middle of a row does not matter.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-2b
? Is this matrix in row echelon form?

$$M = \begin{bmatrix} 0 & 2 & 1 & 1 \\ 3 & 0 & 0 & 2 \\ 0 & 0 & 0 & 5 \end{bmatrix}$$

1. Yes, because there is no zero row
2. No, because the leading entry of row 2 is in column 1, which is left of the leading entry of row 1
3. Yes, because every row has a leading entry
4. No, because the last row has only one non-zero entry
5. Yes, because the entries below the leading entry of row 1 are not all zero

**Correct:** 2

**Solution:**
**Step:** The leading entries are $2$ in column 2 (row 1), $3$ in column 1 (row 2) and $5$ in column 4 (row 3). The columns read $2, 1, 4$ from the top down.
**Step:** The step from row 1 to row 2 goes from column 2 back to column 1, which is to the left. Condition II fails, so the matrix is not in REF. Having no zero row is not enough.

---

## Augmented matrices
:: role=tutorial kp=row-echelon-form

An **augmented matrix** is in row echelon form when its **coefficient part**, the columns to the left of the bar, is in REF. The last column, with the constants, is ignored when we apply the two conditions.

This has a consequence that surprises people. A row such as $[0\ \ 0\ \ 0 \mid 6]$ has a zero coefficient part, so it counts as a zero row and must sit at the bottom, even though it contains a non-zero number. (As an equation it says $0 = 6$, which we will deal with in a later lesson.)

---

## Example: an augmented matrix
:: role=example kp=row-echelon-form id=row-echelon-form-sec3

Which of these augmented matrices are in row echelon form?

$$P = \left[\begin{array}{ccc|c} 2 & 0 & 1 & 3 \\ 0 & 0 & 5 & 1 \\ 0 & 1 & 0 & 2 \end{array}\right], \qquad Q = \left[\begin{array}{ccc|c} 1 & 4 & 0 & 2 \\ 0 & 3 & 1 & 5 \\ 0 & 0 & 0 & 6 \end{array}\right].$$

**Step 1: restrict to the coefficient part.** We apply conditions I and II to the columns left of the bar only.

**Step 2: matrix $P$.** The leading entries are in columns $1$ (the $2$), $3$ (the $5$) and $2$ (the $1$ in row 3). The columns go $1, 3, 2$, so the last step goes left. Condition II fails: $P$ is **not** in REF.

**Step 3: matrix $Q$.** The coefficient part has leading entries in columns $1$, $2$ and none in row 3 (its coefficients are $0, 0, 0$). The columns increase and the zero coefficient row is at the bottom, so $Q$ **is** in REF. The $6$ in the last column is ignored.

**Step 4: answer.** Only $Q$.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-3a
? Is this augmented matrix in row echelon form?

$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & 3 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 4 & 1 \end{array}\right]$$

1. Yes, because every row has a non-zero entry
2. No, because the leading entry of row 3 is not $1$
3. No, because the zero row is above a non-zero row
4. Yes, because the first column starts with $1$
5. No, because the constants column has a $0$

**Correct:** 3

**Solution:**
**Step:** The coefficient part has rows $[1, 0, 2]$, $[0, 0, 0]$ and $[0, 0, 4]$. Row 2 is a zero row, and row 3 below it is not. Condition I fails.
**Step:** So the matrix is not in REF. The constant $0$ in row 2 is irrelevant to the test, and a leading entry of $4$ is allowed, so options 2 and 5 are not the reason.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-3b
? Is this augmented matrix in row echelon form?

$$\left[\begin{array}{ccc|c} 4 & 1 & 0 & 1 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 7 \end{array}\right]$$

1. No, because the last row contains a non-zero number
2. No, because the second row has a zero in its constants column
3. Yes, because the coefficient part has leading entries in columns $1$ and $3$ and a zero row at the bottom
4. No, because two rows have leading entries in the same column
5. Yes, because every leading entry is greater than $1$

**Correct:** 3

**Solution:**
**Step:** Ignore the last column. The coefficient part is $[4, 1, 0]$, $[0, 0, 2]$, $[0, 0, 0]$. The leading entries are in columns $1$ and $3$, which increase, and the last row is a zero row at the bottom.
**Step:** Both conditions hold, so the matrix is in REF. The $7$ in the constants column does not matter for this test.

---

## Which entries must change?
:: role=example kp=row-echelon-form id=row-echelon-form-sec4

Which entries of $A$ must be replaced by $0$ to make it a matrix in row echelon form, changing as few entries as possible?

$$A = \begin{bmatrix} 2 & 5 & 1 & 3 \\ 0 & 1 & 4 & 2 \\ 0 & 3 & 6 & 1 \\ 0 & 0 & 0 & 7 \end{bmatrix}$$

**Step 1: find the leading entries.** They are $2$ (column 1), $1$ (column 2), $3$ (column 2) and $7$ (column 4).

**Step 2: find the violation.** Rows 2 and 3 both have their leading entry in column 2, so condition II fails between them. Row 3 must start further right.

**Step 3: fix it.** Replacing the $3$ in row 3 (entry $a_{32}$) by $0$ makes row 3 equal $[0, 0, 6, 1]$, whose leading entry is the $6$ in column 3.

**Step 4: re-check everything.** The leading entries are now in columns $1, 2, 3, 4$, which increase, and there is no zero row. So replacing only $a_{32}$ is enough.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-4a
? Which entries of $A$ must be replaced by $0$ to make it a matrix in row echelon form, changing as few as possible?

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 0 & 0 & 7 \end{bmatrix}$$

1. $a_{21}$ only
2. $a_{22}$ only
3. $a_{21}$ and $a_{33}$ only
4. $a_{12}$ and $a_{13}$ only
5. $a_{31}$ only

**Correct:** 1

**Solution:**
**Step:** The leading entries are $1$ (column 1, row 1), $4$ (column 1, row 2) and $7$ (column 3, row 3). Rows 1 and 2 both lead in column 1, so condition II fails there.
**Step:** Replacing $a_{21}$ by $0$ makes row 2 equal $[0, 5, 6]$, with leading entry in column 2. Now the columns are $1, 2, 3$, so the matrix is in REF. The entries above the leading entries ($2, 3$) are allowed to be non-zero.

---

:: role=check kp=row-echelon-form id=row-echelon-form-lesson-check-4b
? Which entries of $A$ must be replaced by $0$ to make it a matrix in row echelon form, changing as few as possible?

$$A = \begin{bmatrix} 2 & 1 \\ 0 & 3 \\ 0 & 5 \end{bmatrix}$$

1. $a_{12}$ only
2. $a_{22}$ and $a_{32}$
3. $a_{32}$ only
4. $a_{11}$ only
5. $a_{21}$ only

**Correct:** 3

**Solution:**
**Step:** Rows 2 and 3 both have their leading entry in column 2 ($3$ and $5$), so condition II fails between them.
**Step:** Replacing $a_{32}$ by $0$ makes row 3 a zero row. It is at the bottom, so condition I holds, and the leading entries are in columns $1$ and $2$. This is the smallest change.

---

# Lesson: recap
:: id=row-echelon-form-recap minutes=4 title="Recap: row echelon form"

## Row echelon form in one minute
:: role=tutorial kp=row-echelon-form

The leading entry of a row is its first non-zero entry. A matrix is in row echelon form when (I) all zero rows are at the bottom and (II) each leading entry is strictly to the right of the leading entry above it. For an augmented matrix, test the coefficient part (left of the bar) only.

**Fresh example.** $\begin{bmatrix} 3 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{bmatrix}$ is in REF (columns $1, 3$, zero row last), but $\begin{bmatrix} 3 & 1 & 0 \\ 0 & 2 & 2 \\ 0 & 4 & 1 \end{bmatrix}$ is not (rows 2 and 3 both lead in column 2).
