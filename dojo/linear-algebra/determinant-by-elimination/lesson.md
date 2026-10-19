---
topic: determinant-by-elimination
title: Finding determinants by clearing a row or column
order: 390
kps:
  - key: determinant-by-elimination
    title: "Clearing a row or column with row or column operations, then expanding along it to shrink a determinant"
    prerequisites: [laplace-expansion/laplace-expansion, determinant-row-operations/determinant-row-operations]
---

# Lesson: full
:: id=determinant-by-elimination-lesson minutes=16 title="Finding determinants by clearing a row or column"

## Leave one entry in a line
:: role=tutorial kp=determinant-by-elimination

A Laplace expansion is quick along a line (a row or a column) that holds a single nonzero entry, because every other term is $0$. If the line has one nonzero entry $a_{ij}$, then

$$\det(A) = (-1)^{i+j}\, a_{ij}\,\det(M_{ij}),$$

where $M_{ij}$ is the matrix left after deleting row $i$ and column $j$.

Most matrices do not come with such a line, but we can **make one**. Adding a multiple of one row to another row, or of one column to another column, does **not** change the determinant. So pick an entry, preferably a $1$ or $-1$ so that no fractions appear, and use it to wipe out the rest of its line.

Take $A = \begin{bmatrix} 2 & 3 & -1 \\ 1 & 4 & 2 \\ 5 & -2 & 3 \end{bmatrix}$ and the entry $a_{21} = 1$. We clear the rest of row $2$ with column operations, $C_2 := C_2 - 4C_1$ and $C_3 := C_3 - 2C_1$:

$$\begin{vmatrix} 2 & 3 & -1 \\ 1 & 4 & 2 \\ 5 & -2 & 3 \end{vmatrix} = \begin{vmatrix} 2 & -5 & -5 \\ 1 & 0 & 0 \\ 5 & -22 & -7 \end{vmatrix}.$$

Row $2$ now has one nonzero entry, $1$ in position $(2,1)$, with sign $(-1)^{2+1} = -1$. Expanding along row $2$:

$$\det(A) = -1\cdot\begin{vmatrix} -5 & -5 \\ -22 & -7 \end{vmatrix} = -\big(35 - 110\big) = 75.$$

A $3\times 3$ determinant became a $2\times 2$ one. The same idea turns a $4\times 4$ determinant into a $3\times 3$ one.

---

## Example: clearing a column with row operations
:: role=example kp=determinant-by-elimination id=determinant-by-elimination-sec1

Write a $3\times 3$ matrix $M$ with $\det(A) = \pm\det(M)$, where

$$A = \begin{bmatrix} 1 & 3 & -2 & 4 \\ 3 & 1 & 2 & -1 \\ -2 & 5 & 1 & 3 \\ 4 & -3 & 0 & 2 \end{bmatrix}.$$

Use only operations of the form $R_j := R_j + kR_i$.

**Step 1: choose the entry.** Take $a_{11} = 1$. A $1$ is the best choice, since each multiplier $k$ will be a whole number. We clear the entries below it, in column $1$.

**Step 2: pick the multipliers.** To turn $3$ into $0$ we add $-3$ times row $1$: $R_2 := R_2 - 3R_1$. To turn $-2$ into $0$ we add $2$ times row $1$: $R_3 := R_3 + 2R_1$. To turn $4$ into $0$ we subtract $4$ times row $1$: $R_4 := R_4 - 4R_1$.

**Step 3: apply them.** These operations keep the determinant, so

$$\det(A) = \begin{vmatrix} 1 & 3 & -2 & 4 \\ 0 & -8 & 8 & -13 \\ 0 & 11 & -3 & 11 \\ 0 & -15 & 8 & -14 \end{vmatrix}.$$

**Step 4: expand along column 1.** The only nonzero entry is $a_{11} = 1$ with sign $(-1)^{1+1} = +1$. So $\det(A) = 1\cdot\det(M)$, where $M$ is what is left after deleting row $1$ and column $1$.

**Step 5: answer.**

$$M = \begin{bmatrix} -8 & 8 & -13 \\ 11 & -3 & 11 \\ -15 & 8 & -14 \end{bmatrix}.$$

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-1a
? Row operations $R_j := R_j + kR_1$ clear the entries below $a_{14}$ in the matrix $A$ below. Expanding along column $4$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 3 & -1 & 4 & 2 \\ 1 & 2 & -3 & 6 \\ -2 & 5 & 1 & -4 \\ 4 & 0 & 2 & -2 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -8 & 5 & -15 \\ 4 & 3 & 9 \\ 7 & -1 & 6 \end{pmatrix}

**Solution:**
**Step:** Adding a multiple of one row to another keeps the determinant. The pivot is $a_{14} = 2$, and the entries below it, $6$, $-4$ and $-2$, are multiples of $2$, so every multiplier is a whole number: $R_2 := R_2 - 3R_1$, $R_3 := R_3 + 2R_1$ and $R_4 := R_4 + R_1$.
**Step:** Row $2$ becomes $(1-9,\ 2+3,\ -3-12,\ 6-6) = (-8,\ 5,\ -15,\ 0)$. Row $3$ becomes $(4,\ 3,\ 9,\ 0)$ and row $4$ becomes $(7,\ -1,\ 6,\ 0)$. Column $4$ is now $(2,\ 0,\ 0,\ 0)$.
**Step:** Expanding along column $4$ gives $(-1)^{1+4}\cdot 2\cdot\det(M) = -2\det(M)$, where $M$ is rows $2$ to $4$ with column $4$ deleted. So $c = -2$.
**Step:** $M$ has rows $(-8,\ 5,\ -15)$, $(4,\ 3,\ 9)$ and $(7,\ -1,\ 6)$.

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-1b
? Row operations $R_j := R_j + kR_4$ clear the entries above $a_{42}$ in the matrix $A$ below. Expanding along column $2$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 2 & -3 & 1 & 5 \\ 4 & 1 & -2 & 3 \\ -1 & 2 & 3 & -2 \\ 3 & 1 & 0 & 4 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 11 & 1 & 17 \\ 1 & -2 & -1 \\ -7 & 3 & -10 \end{pmatrix}

**Solution:**
**Step:** Row operations keep the determinant. The pivot is $a_{42} = 1$, so we clear column $2$ above it with $R_1 := R_1 + 3R_4$, $R_2 := R_2 - R_4$ and $R_3 := R_3 - 2R_4$. The multipliers are the negatives of the entries $-3$, $1$ and $2$ that we want to remove.
**Step:** Row $1$ becomes $(2+9,\ 0,\ 1+0,\ 5+12) = (11,\ 0,\ 1,\ 17)$. Row $2$ becomes $(1,\ 0,\ -2,\ -1)$ and row $3$ becomes $(-7,\ 0,\ 3,\ -10)$. Column $2$ is now $(0,\ 0,\ 0,\ 1)$.
**Step:** The sign of position $(4,2)$ is $(-1)^{4+2} = +1$, so $\det(A) = 1\cdot\det(M)$, with $M$ the matrix left after deleting row $4$ and column $2$.
**Step:** $M$ has rows $(11,\ 1,\ 17)$, $(1,\ -2,\ -1)$ and $(-7,\ 3,\ -10)$.

---

## Example: clearing a row with column operations
:: role=example kp=determinant-by-elimination id=determinant-by-elimination-sec2

A determinant can also be reduced with **column** operations. Write a $3\times 3$ matrix $M$ with $\det(A) = c\cdot\det(M)$, where

$$A = \begin{bmatrix} 2 & 3 & -1 & 4 \\ 1 & 3 & 1 & -2 \\ -3 & 1 & 4 & 2 \\ 5 & -2 & 0 & 3 \end{bmatrix},$$

using column operations that clear the other entries of row $2$ around $a_{23} = 1$.

**Step 1: choose the entry.** $a_{23} = 1$. Its line is row $2$, so we clear the entries to its left and right, using column $3$ as the helper.

**Step 2: pick the multipliers.** To turn $1$ (column $1$) into $0$: $C_1 := C_1 - C_3$. To turn $3$ (column $2$) into $0$: $C_2 := C_2 - 3C_3$. To turn $-2$ (column $4$) into $0$: $C_4 := C_4 + 2C_3$.

**Step 3: apply them.** Column $3$ is unchanged, and

$$\det(A) = \begin{vmatrix} 3 & 6 & -1 & 2 \\ 0 & 0 & 1 & 0 \\ -7 & -11 & 4 & 10 \\ 5 & -2 & 0 & 3 \end{vmatrix}.$$

**Step 4: expand along row 2.** The only nonzero entry is $1$ in position $(2,3)$, with sign $(-1)^{2+3} = -1$. So $\det(A) = -\det(M)$.

**Step 5: answer.** Delete row $2$ and column $3$:

$$M = \begin{bmatrix} 3 & 6 & 2 \\ -7 & -11 & 10 \\ 5 & -2 & 3 \end{bmatrix}, \qquad c = -1.$$

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-2a
? Column operations $C_j := C_j + kC_3$ clear the entries of row $3$ next to $a_{33}$ in the matrix $A$ below. Expanding along row $3$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 3 & 1 & -2 & 5 \\ 4 & -1 & 6 & 2 \\ 4 & -2 & 2 & 6 \\ -5 & 2 & 4 & 1 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 7 & -1 & 11 \\ -8 & 5 & -16 \\ -13 & 6 & -11 \end{pmatrix}

**Solution:**
**Step:** Column operations that add a multiple of one column to another keep the determinant. The pivot is $a_{33} = 2$ and the other entries of row $3$, $4$, $-2$ and $6$, are multiples of $2$: $C_1 := C_1 - 2C_3$, $C_2 := C_2 + C_3$ and $C_4 := C_4 - 3C_3$.
**Step:** Column $1$ becomes $(3+4,\ 4-12,\ 4-4,\ -5-8) = (7,\ -8,\ 0,\ -13)$. Column $2$ becomes $(-1,\ 5,\ 0,\ 6)$ and column $4$ becomes $(11,\ -16,\ 0,\ -11)$. Row $3$ is now $(0,\ 0,\ 2,\ 0)$.
**Step:** Expanding along row $3$ gives $(-1)^{3+3}\cdot 2\cdot\det(M) = 2\det(M)$, so $c = 2$.
**Step:** $M$ is what remains after deleting row $3$ and column $3$: rows $(7,\ -1,\ 11)$, $(-8,\ 5,\ -16)$ and $(-13,\ 6,\ -11)$.

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-2b
? Column operations $C_j := C_j + kC_2$ clear the entries of row $3$ next to $a_{32}$ in the matrix $A$ below. Expanding along row $3$ then gives $\det(A) = c\cdot\det(M)$ for a $3\times 3$ matrix $M$. Find $M$.

$$A = \begin{bmatrix} 1 & -2 & 3 & 4 \\ 2 & 5 & -1 & 0 \\ -4 & 2 & 6 & -2 \\ 4 & 1 & -2 & 3 \end{bmatrix}$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -3 & 9 & 2 \\ 12 & -16 & 5 \\ 6 & -5 & 4 \end{pmatrix}

**Solution:**
**Step:** The pivot is $a_{32} = 2$, and the rest of row $3$ is $-4$, $6$ and $-2$. All are multiples of $2$, so the multipliers are whole numbers: $C_1 := C_1 + 2C_2$, $C_3 := C_3 - 3C_2$ and $C_4 := C_4 + C_2$. Each keeps the determinant.
**Step:** Column $1$ becomes $(1-4,\ 2+10,\ -4+4,\ 4+2) = (-3,\ 12,\ 0,\ 6)$. Column $3$ becomes $(9,\ -16,\ 0,\ -5)$ and column $4$ becomes $(2,\ 5,\ 0,\ 4)$. Row $3$ is now $(0,\ 2,\ 0,\ 0)$.
**Step:** The sign of position $(3,2)$ is $(-1)^{3+2} = -1$, so $\det(A) = -2\det(M)$ and $c = -2$.
**Step:** Delete row $3$ and column $2$. $M$ has rows $(-3,\ 9,\ 2)$, $(12,\ -16,\ 5)$ and $(6,\ -5,\ 4)$.

---

## Example: a whole 4×4 determinant
:: role=example kp=determinant-by-elimination id=determinant-by-elimination-sec3

Reducing once is often not the end. Find

$$\begin{vmatrix} 2 & 5 & -5 & 10 \\ 5 & 5 & -8 & 15 \\ 1 & 1 & -2 & 3 \\ -2 & 1 & 8 & -5 \end{vmatrix}.$$

**Step 1: choose the entry.** $a_{31} = 1$ sits in row $3$. We clear row $3$ with column operations, using column $1$ as the helper: $C_2 := C_2 - C_1$, $C_3 := C_3 + 2C_1$ and $C_4 := C_4 - 3C_1$.

**Step 2: apply them.**

$$\det = \begin{vmatrix} 2 & 3 & -1 & 4 \\ 5 & 0 & 2 & 0 \\ 1 & 0 & 0 & 0 \\ -2 & 3 & 4 & 1 \end{vmatrix}.$$

**Step 3: expand along row 3.** The sign of position $(3,1)$ is $(-1)^{3+1} = +1$ and the entry is $1$, so we get the $3\times 3$ determinant of what remains.

$$\det = \begin{vmatrix} 3 & -1 & 4 \\ 0 & 2 & 0 \\ 3 & 4 & 1 \end{vmatrix}.$$

**Step 4: expand again.** Row $2$ has a single nonzero entry, $2$ in position $(2,2)$, sign $(-1)^{2+2} = +1$. So

$$\det = 2\begin{vmatrix} 3 & 4 \\ 3 & 1 \end{vmatrix} = 2\,(3 - 12) = -18.$$

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-3a
? Find

$$\begin{vmatrix} 3 & 1 & -2 & 4 \\ 6 & 2 & -2 & 13 \\ -3 & -1 & 1 & -1 \\ 13 & 3 & -5 & 14 \end{vmatrix}.$$

*Hint: use row operations to clear column $2$ below $a_{12} = 1$, then expand. The result has a column with one nonzero entry.*

**Answer:** -44

**Solution:**
**Step:** Row operations $R_j := R_j + kR_1$ keep the determinant. To clear column $2$ we use $R_2 := R_2 - 2R_1$, $R_3 := R_3 + R_1$ and $R_4 := R_4 - 3R_1$. The matrix becomes rows $(3,\ 1,\ -2,\ 4)$, $(0,\ 0,\ 2,\ 5)$, $(0,\ 0,\ -1,\ 3)$ and $(4,\ 0,\ 1,\ 2)$.
**Step:** Expand along column $2$. The only nonzero entry is $1$ in position $(1,2)$, with sign $(-1)^{1+2} = -1$. This gives $-\begin{vmatrix} 0 & 2 & 5 \\ 0 & -1 & 3 \\ 4 & 1 & 2 \end{vmatrix}$.
**Step:** In the $3\times 3$ determinant, column $1$ is $(0,\ 0,\ 4)$. Expanding along it, the entry $4$ sits in position $(3,1)$ with sign $+1$, so the determinant is $4\begin{vmatrix} 2 & 5 \\ -1 & 3 \end{vmatrix} = 4\,(6 + 5) = 44$.
**Step:** Combine the two expansions: the answer is $-44$. The minus sign comes from position $(1,2)$, and the $3\times 3$ determinant itself was $+44$.

---

:: role=check kp=determinant-by-elimination id=determinant-by-elimination-check-3b
? Find

$$\begin{vmatrix} 6 & -8 & 11 & 4 \\ 4 & -1 & 4 & 3 \\ 5 & -4 & 3 & 2 \\ -1 & 2 & -2 & -1 \end{vmatrix}.$$

*Hint: use column operations to clear row $4$ next to $a_{44} = -1$, then expand.*

**Answer:** 55

**Solution:**
**Step:** Column operations $C_j := C_j + kC_4$ keep the determinant. To turn the row $4$ entries $-1$, $2$ and $-2$ into zeros we use $C_1 := C_1 - C_4$, $C_2 := C_2 + 2C_4$ and $C_3 := C_3 - 2C_4$.
**Step:** The first three columns become $(2,\ 1,\ 3,\ 0)$, $(0,\ 5,\ 0,\ 0)$ and $(3,\ -2,\ -1,\ 0)$, and column $4$ stays $(4,\ 3,\ 2,\ -1)$. Row $4$ is $(0,\ 0,\ 0,\ -1)$.
**Step:** Expanding along row $4$: the entry $-1$ is in position $(4,4)$ with sign $+1$, so the determinant is $-1\cdot\begin{vmatrix} 2 & 0 & 3 \\ 1 & 5 & -2 \\ 3 & 0 & -1 \end{vmatrix}$.
**Step:** Column $2$ of that $3\times 3$ determinant has one nonzero entry, $5$ in position $(2,2)$, sign $+1$: it equals $5\,(2\cdot(-1) - 3\cdot 3) = 5\cdot(-11) = -55$. So the answer is $-1\cdot(-55) = 55$.

---

# Lesson: recap
:: id=determinant-by-elimination-recap minutes=3

## Method
:: role=tutorial kp=determinant-by-elimination

To shrink a determinant, pick an entry $a_{ij}$, ideally $\pm 1$, and use row or column operations of the form "add a multiple of one line to another" to turn the rest of its row or column into zeros. These operations keep the determinant. Then expand along that line:

$$\det(A) = (-1)^{i+j}\, a_{ij}\,\det(M_{ij}).$$

Repeat while a line with a single nonzero entry can be made.

Example: $\begin{vmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \\ 2 & 6 & 1 \end{vmatrix}$. With $R_2 := R_2 - 3R_1$ and $R_3 := R_3 - 2R_1$ the first column becomes $(1,\ 0,\ 0)$, and the determinant equals $\begin{vmatrix} -11 & -1 \\ -2 & -3 \end{vmatrix} = 33 - 2 = 31$.
