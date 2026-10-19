---
topic: determinant-zero
title: When a determinant equals zero
order: 380
kps:
  - key: determinant-zero
    title: "Spotting zero, equal or proportional rows and columns to show a determinant is 0, and using det = 0 to find parameters and test invertibility"
    prerequisites: [determinant-row-operations/determinant-row-operations]
---

# Lesson: full
:: id=determinant-zero-lesson minutes=18 title="When a determinant equals zero"

## Zero lines and equal lines
:: role=tutorial kp=determinant-zero

A **line** means a row or a column. Some determinants can be found at a glance, because they are $0$.

**A zero line.** If a row or column is all zeros, then $\det = 0$. To see why, expand along that line: every term is $0$ times something, so the sum is $0$. The other entries do not matter.

**Two equal lines.** If two rows (or two columns) are identical, then $\det = 0$. Subtract one copy from the other, $R_j := R_j - R_i$. This does not change the determinant, and it makes row $j$ a row of zeros. So $\det = 0$.

---

## Example: zero and equal lines
:: role=example kp=determinant-zero id=determinant-zero-sec1

Find $4\det(A) - \det(B)$, where

$$A = \begin{bmatrix} 2 & 5 & 2 \\ 7 & 1 & 7 \\ 3 & 4 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 4 \end{bmatrix}.$$

**Step 1: look at $A$.** Columns $1$ and $3$ are both $(2,\ 7,\ 3)$, so two columns are equal and $\det(A) = 0$. No calculation is needed.

**Step 2: look at $B$.** It is diagonal, so its determinant is the product of the diagonal: $\det(B) = 2\cdot(-3)\cdot 4 = -24$.

**Step 3: combine.** $4\det(A) - \det(B) = 4\cdot 0 - (-24) = 24$.

---

:: role=check kp=determinant-zero id=determinant-zero-check-1a
? Find $3\det(A) + 5\det(B)$, where

$$A = \begin{bmatrix} 1 & 0 & 2 & 5 \\ 0 & 3 & 1 & 4 \\ 0 & 0 & 2 & -1 \\ 0 & 0 & 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 7 & 1 & 3 \\ 4 & 0 & 6 & 1 \\ 2 & 7 & 1 & 3 \\ 5 & 5 & 2 & 8 \end{bmatrix}.$$

**Answer:** 18

**Solution:**
**Step:** $A$ is upper triangular, so $\det(A)$ is the product of the diagonal: $1\cdot 3\cdot 2\cdot 1 = 6$.
**Step:** In $B$, rows $1$ and $3$ are both $(2,\ 7,\ 1,\ 3)$. A matrix with two equal rows has determinant $0$, so $\det(B) = 0$.
**Step:** $3\det(A) + 5\det(B) = 3\cdot 6 + 5\cdot 0 = 18$.

---

:: role=check kp=determinant-zero id=determinant-zero-check-1b
? Find $\det(A) + \det(B)$, where

$$A = \begin{bmatrix} 2 & 0 & 5 \\ 3 & 0 & 1 \\ 7 & 0 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & -1 \\ 2 & 5 \end{bmatrix}.$$

**Answer:** 17

**Solution:**
**Step:** Column $2$ of $A$ is all zeros. A matrix with a zero column has determinant $0$, because expanding down that column gives only zero terms. So $\det(A) = 0$.
**Step:** For the $2\times 2$ matrix, $\det(B) = 3\cdot 5 - (-1)\cdot 2 = 15 + 2 = 17$.
**Step:** $\det(A) + \det(B) = 0 + 17 = 17$.

---

## Proportional lines
:: role=tutorial kp=determinant-zero

Two lines are **proportional** when one is a multiple of the other, such as $(1,\ 2,\ 1)$ and $(-3,\ -6,\ -3)$. Add the right multiple of one to the other: here $R_3 := R_3 + 3R_1$ turns the second line into zeros. That operation keeps the determinant, so the determinant is $0$.

So **two proportional rows (or columns) give $\det = 0$**. Equal lines are the special case with factor $1$.

Before you decide that a determinant is not zero, check every pair of rows and every pair of columns for a multiple.

---

## Example: which determinants are zero?
:: role=example kp=determinant-zero id=determinant-zero-sec2

Which of these determinants are equal to $0$?

$$|A| = \begin{vmatrix} 2 & 1 & 5 \\ 1 & 3 & 2 \\ 3 & 9 & 6 \end{vmatrix}, \qquad |B| = \begin{vmatrix} -2 & 0 & 0 \\ 1 & 5 & 0 \\ 4 & 7 & 3 \end{vmatrix}, \qquad |C| = \begin{vmatrix} 3 & 1 & 2 \\ 0 & 0 & 0 \\ 5 & 2 & 1 \end{vmatrix}$$

**Step 1: $|A|$.** Row $3$ is $(3,\ 9,\ 6)$ and row $2$ is $(1,\ 3,\ 2)$. Row $3 = 3\times$ row $2$, so two rows are proportional and $|A| = 0$.

**Step 2: $|B|$.** It is lower triangular, so $|B| = (-2)\cdot 5\cdot 3 = -30$, which is not $0$.

**Step 3: $|C|$.** Row $2$ is all zeros, so $|C| = 0$.

**Step 4: answer.** Exactly $|A|$ and $|C|$ are zero.

---

:: role=check kp=determinant-zero id=determinant-zero-check-2a
? Find $3\det(A) + \det(B)$, where

$$A = \begin{bmatrix} 2 & -6 \\ -1 & 3 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 4 \\ 0 & 3 & 5 \\ 0 & 0 & 2 \end{bmatrix}.$$

**Answer:** 6

**Solution:**
**Step:** In $A$, row $1$ is $-2$ times row $2$, so the rows are proportional and $\det(A) = 0$. Directly: $2\cdot 3 - (-6)(-1) = 6 - 6 = 0$.
**Step:** $B$ is upper triangular, so $\det(B)$ is the product of the diagonal: $1\cdot 3\cdot 2 = 6$.
**Step:** $3\det(A) + \det(B) = 3\cdot 0 + 6 = 6$.

---

:: role=check kp=determinant-zero id=determinant-zero-check-2b
? Which of these determinants are equal to $0$?

$$|A| = \begin{vmatrix} 2 & 5 \\ 4 & 10 \end{vmatrix}, \qquad |B| = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 5 \end{vmatrix}, \qquad |C| = \begin{vmatrix} 3 & 1 & 7 \\ 6 & 2 & 14 \\ 1 & 0 & 2 \end{vmatrix}$$

1. $|B|$ only
2. $|A|$ and $|B|$ only
3. $|A|$ and $|C|$ only
4. $|C|$ only
5. $|A|$, $|B|$ and $|C|$

**Correct:** 3

**Solution:**
**Step:** $|A|$: row $2 = 2\times$ row $1$, since $(4,\ 10) = 2(2,\ 5)$. Two proportional rows give $|A| = 0$.
**Step:** $|B|$ is upper triangular, so $|B| = 1\cdot 1\cdot 5 = 5$, which is not $0$.
**Step:** $|C|$: row $2 = (6,\ 2,\ 14) = 2(3,\ 1,\ 7) = 2\times$ row $1$, so two rows are proportional and $|C| = 0$.
**Step:** So $|A|$ and $|C|$ are zero, which is option 3.

---

## All the conditions together
:: role=tutorial kp=determinant-zero

A square matrix has $\det = 0$ whenever one of these holds:

- I. a row or column is all zeros;
- II. two rows or columns are identical;
- III. two rows or columns are proportional;
- IV. a row or column is a **linear combination** of the other rows or columns (a sum of multiples of them).

IV covers I, II and III. All four are **enough** for $\det = 0$, but only IV is **necessary**: if $\det(A) = 0$, then IV must hold, while I, II and III may all fail. For example, in $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$ no line is zero or proportional to another, yet row $3 = 2\,\text{row}_2 - \text{row}_1$, so $\det = 0$. For a $2\times 2$ matrix only, III and IV say the same thing.

A matrix is invertible exactly when $\det \neq 0$, so any of these conditions shows that the matrix is **not invertible**.

Geometrically, $|\det|$ is the volume of the box spanned by the columns. If a column is a combination of the others, the box lies flat in a lower dimension and has volume $0$.

---

## Example: all the reasons
:: role=example kp=determinant-zero id=determinant-zero-sec3

Matrix $A$ is given. Which of the reasons below show that $|A| = 0$?

$$A = \begin{bmatrix} 3 & 1 & 0 \\ 6 & 2 & 0 \\ 1 & 5 & 0 \end{bmatrix}$$

I. $A$ has a zero column.

II. $A$ has proportional rows.

III. $A$ has identical columns.

**Step 1: I.** Column $3$ is $(0,\ 0,\ 0)$, so I applies.

**Step 2: II.** Row $2$ is $(6,\ 2,\ 0) = 2\times(3,\ 1,\ 0)$, which is $2\times$ row $1$, so II applies.

**Step 3: III.** The columns are $(3,\ 6,\ 1)$, $(1,\ 2,\ 5)$ and $(0,\ 0,\ 0)$. No two are the same, so III does not apply.

**Step 4: answer.** I and II are valid reasons.

---

:: role=check kp=determinant-zero id=determinant-zero-check-3a
? Matrix $A$ is given. Which of the reasons below show that $|A| = 0$?

$$A = \begin{bmatrix} 4 & 0 & 4 \\ 2 & 1 & 2 \\ 9 & 7 & 9 \end{bmatrix}$$

I. $A$ has a zero row.

II. $A$ has identical columns.

III. $A$ has proportional rows.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** I: no row is all zeros, so I does not apply.
**Step:** II: columns $1$ and $3$ are both $(4,\ 2,\ 9)$, so $A$ has identical columns and II applies.
**Step:** III: the rows are $(4,\ 0,\ 4)$, $(2,\ 1,\ 2)$, $(9,\ 7,\ 9)$. Row $1$ over row $2$ gives $2, 0, 2$, which is not one constant, and the other pairs fail as well, so III does not apply.
**Step:** Only II is a valid reason, which is option 2.

---

:: role=check kp=determinant-zero id=determinant-zero-check-3b
? Let $A$ be a $3\times 3$ matrix with $|A| = 0$. Which statements must be true?

I. One row or column of $A$ is a linear combination of the other rows or columns.

II. $A$ has two identical rows.

III. $A$ has a zero row or a zero column.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Condition IV is the only one that is both enough and necessary. If $|A| = 0$, then some row or column must be a linear combination of the others, so I is true.
**Step:** II is not forced. The matrix $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$ has determinant $0$ and no two equal rows.
**Step:** III is not forced either. The same matrix has no row or column of zeros.
**Step:** Only I must be true, which is option 1.

---

# Lesson: recap
:: id=determinant-zero-recap minutes=3

## Method
:: role=tutorial kp=determinant-zero

A determinant is $0$ when a row or column is zero, when two rows or columns are equal or proportional, or, in general, when a row or column is a linear combination of the others. Only the last condition always holds when $\det = 0$, so a matrix can have $\det = 0$ with no equal or proportional lines. A matrix with $\det = 0$ is not invertible. To find the parameter that makes a determinant zero, simplify with row operations, then set the result equal to $0$.

Example: $\begin{vmatrix} 2 & 3 \\ 4 & 6 \end{vmatrix} = 0$, because row $2$ is twice row $1$, so $\begin{bmatrix} 2 & 3 \\ 4 & 6 \end{bmatrix}$ is not invertible.
