---
topic: laplace-expansion
title: Laplace expansion along any row or column
order: 340
kps:
  - key: laplace-expansion
    title: "Expanding a determinant along any row or column, with cofactor signs, to reduce it to smaller determinants"
    prerequisites: [determinant-3x3/determinant-3x3]
---

# Lesson: full
:: id=laplace-expansion-lesson minutes=16 title="Laplace expansion along any row or column"

## Expanding along a row of your choice
:: role=tutorial kp=laplace-expansion

Expanding along the top row is not compulsory. You may expand along **any row** and get the same determinant. This is the **Laplace expansion**.

For the entry $a_{ij}$ in row $i$ and column $j$, its **minor** $M_{ij}$ is the determinant left after deleting row $i$ and column $j$. Its **cofactor** is the minor with a sign attached:

$$C_{ij} = (-1)^{i+j} M_{ij}.$$

Expanding along row $i$ of an $n \times n$ matrix means

$$\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in}.$$

The signs $(-1)^{i+j}$ form a checkerboard that starts with $+$ in the top-left corner:

$$\begin{bmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{bmatrix}$$

Every zero entry makes its whole term vanish. So **pick the row with the most zeros**: you only need the cofactors of the non-zero entries.

---

## Example: writing a determinant with a row expansion
:: role=example kp=laplace-expansion id=laplace-expansion-sec1

Expand along row $3$ and write $\det A$ as a combination of $3 \times 3$ determinants, where

$$A = \begin{bmatrix} 4 & -1 & 2 & 0 \\ 1 & 3 & 0 & 5 \\ 2 & 0 & 0 & -3 \\ 0 & 6 & 1 & 2 \end{bmatrix}.$$

**Step 1: the formula.** Along row $3$, $\det A = a_{31}C_{31} + a_{32}C_{32} + a_{33}C_{33} + a_{34}C_{34}$.

**Step 2: drop the zeros.** Row $3$ is $2,\ 0,\ 0,\ -3$. The two zeros kill the terms for $C_{32}$ and $C_{33}$, leaving $\det A = 2\,C_{31} + (-3)\,C_{34}$.

**Step 3: the signs.** $C_{31}$ has sign $(-1)^{3+1} = +1$, and $C_{34}$ has sign $(-1)^{3+4} = -1$. So

$$\det A = 2\,M_{31} - (-3)\,M_{34} = 2\,M_{31} + 3\,M_{34}.$$

**Step 4: the minors.** $M_{31}$ deletes row 3 and column 1, $M_{34}$ deletes row 3 and column 4:

$$\det A = 2\begin{vmatrix} -1 & 2 & 0 \\ 3 & 0 & 5 \\ 6 & 1 & 2 \end{vmatrix} + 3\begin{vmatrix} 4 & -1 & 2 \\ 1 & 3 & 0 \\ 0 & 6 & 1 \end{vmatrix}.$$

**Step 5: check.** The two $3 \times 3$ determinants are $53$ and $25$, so $\det A = 106 + 75 = 181$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-1a
? Expand along row $3$:

$$\begin{vmatrix} 3 & 1 & -2 & 4 \\ 2 & 0 & 5 & 1 \\ 0 & 6 & 0 & 0 \\ 1 & -1 & 2 & 3 \end{vmatrix} = c\begin{vmatrix} 3 & -2 & 4 \\ 2 & 5 & 1 \\ 1 & 2 & 3 \end{vmatrix}.$$

Find $c$.

**Answer:** -6

**Solution:**
**Step:** Row $3$ is $0,\ 6,\ 0,\ 0$, so only $a_{32} = 6$ survives: $\det = 6\,C_{32}$.
**Step:** The sign of $C_{32}$ is $(-1)^{3+2} = -1$, and its minor deletes row 3 and column 2, which is the $3 \times 3$ shown. So $c = 6 \cdot (-1) = -6$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-1b
? Expand along row $2$:

$$\begin{vmatrix} 1 & 2 & 4 & 0 \\ 3 & 0 & 0 & -2 \\ 0 & 1 & 5 & 2 \\ 2 & -1 & 1 & 3 \end{vmatrix} = p\,M_{21} + q\,M_{24},$$

where $M_{21}$ and $M_{24}$ are the minors of the entries $a_{21}$ and $a_{24}$. Find $p$ and $q$.

**Input:** $p =$
**Answer:** -3
**Input:** $q =$
**Answer:** -2

**Solution:**
**Step:** Row $2$ is $3,\ 0,\ 0,\ -2$, so $\det = 3\,C_{21} + (-2)\,C_{24}$.
**Step:** $C_{21}$ has sign $(-1)^{2+1} = -1$, so the first term is $-3\,M_{21}$. $C_{24}$ has sign $(-1)^{2+4} = +1$, so the second term is $-2\,M_{24}$.
**Step:** So $p = -3$ and $q = -2$.

---

## Finishing the calculation
:: role=tutorial kp=laplace-expansion

To get a **number**, expand until the determinants are $2 \times 2$. A $4 \times 4$ determinant becomes $3 \times 3$ determinants, and each of those can be expanded again, along its own best row.

Look for a row **or a column** with the most zeros in every new matrix. With a single non-zero entry in the chosen row, only one cofactor remains and the work is almost one small determinant.

---

## Example: calculating a $4 \times 4$ determinant
:: role=example kp=laplace-expansion id=laplace-expansion-sec2

Calculate

$$\begin{vmatrix} 2 & 1 & 3 & 0 \\ 0 & 0 & 0 & 4 \\ 1 & -2 & 2 & 1 \\ 3 & 0 & 1 & -1 \end{vmatrix}.$$

**Step 1: pick the row.** Row $2$ is $0,\ 0,\ 0,\ 4$: three zeros, more than any other row. Expanding along it leaves a single term, $a_{24}C_{24}$.

**Step 2: its sign.** $(-1)^{2+4} = +1$, so $\det = 4\,M_{24}$.

**Step 3: the minor.** Delete row 2 and column 4:

$$\det = 4\begin{vmatrix} 2 & 1 & 3 \\ 1 & -2 & 2 \\ 3 & 0 & 1 \end{vmatrix}.$$

**Step 4: the $3 \times 3$ by the top row.** It is $2(-2\cdot 1 - 2\cdot 0) - 1(1\cdot 1 - 2\cdot 3) + 3(1\cdot 0 - (-2)\cdot 3) = 2(-2) - 1(-5) + 3(6) = -4 + 5 + 18 = 19$.

**Step 5: finish.** $\det = 4 \cdot 19 = 76$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-2a
? Calculate

$$\begin{vmatrix} 2 & 5 & 1 & 3 \\ 0 & 0 & -3 & 0 \\ 1 & 0 & 2 & 4 \\ 4 & 1 & 0 & 2 \end{vmatrix}.$$

**Answer:** 195

**Solution:**
**Step:** Row $2$ has three zeros, so expand along it: $\det = (-3)\,C_{23}$. The sign is $(-1)^{2+3} = -1$, so $\det = 3\,M_{23}$.
**Step:** Deleting row 2 and column 3 leaves $M_{23} = \begin{vmatrix} 2 & 5 & 3 \\ 1 & 0 & 4 \\ 4 & 1 & 2 \end{vmatrix} = 2(0 - 4) - 5(2 - 16) + 3(1 - 0) = -8 + 70 + 3 = 65$.
**Step:** So $\det = 3 \cdot 65 = 195$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-2b
? Calculate

$$\begin{vmatrix} 0 & 0 & 2 & 0 \\ 3 & 1 & 0 & -2 \\ 1 & 4 & 1 & 5 \\ 2 & 0 & -1 & 1 \end{vmatrix}.$$

**Answer:** 74

**Solution:**
**Step:** Row $1$ has three zeros and one entry, $a_{13} = 2$. Expand along it: $\det = 2\,C_{13}$ with sign $(-1)^{1+3} = +1$.
**Step:** Deleting row 1 and column 3 gives $\begin{vmatrix} 3 & 1 & -2 \\ 1 & 4 & 5 \\ 2 & 0 & 1 \end{vmatrix} = 3(4 - 0) - 1(1 - 10) + (-2)(0 - 8) = 12 + 9 + 16 = 37$.
**Step:** So $\det = 2 \cdot 37 = 74$.

---

## Expanding along a column
:: role=tutorial kp=laplace-expansion

The same works down a **column**. Along column $j$,

$$\det(A) = a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj}.$$

The cofactors and their checkerboard signs are the same. Both rows and columns are allowed, so look at **all** the rows and columns and choose the one with the most zeros.

---

## Example: a column expansion
:: role=example kp=laplace-expansion id=laplace-expansion-sec3

Calculate

$$\begin{vmatrix} 1 & 0 & -3 & 2 \\ 2 & 3 & -1 & 5 \\ 1 & 0 & 4 & -2 \\ 3 & 0 & 2 & 1 \end{vmatrix}.$$

**Step 1: pick the line.** No row has more than one zero, but column $2$ is $0,\ 3,\ 0,\ 0$: three zeros. Expand down column $2$.

**Step 2: the only non-zero term.** It is $a_{22} = 3$, with sign $(-1)^{2+2} = +1$, so $\det = 3\,M_{22}$.

**Step 3: the minor.** Delete row 2 and column 2:

$$\det = 3\begin{vmatrix} 1 & -3 & 2 \\ 1 & 4 & -2 \\ 3 & 2 & 1 \end{vmatrix}.$$

**Step 4: the $3 \times 3$.** By the top row, $1(4 + 4) + 3(1 + 6) + 2(2 - 12) = 8 + 21 - 20 = 9$.

**Step 5: finish.** $\det = 3 \cdot 9 = 27$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-3a
? Calculate

$$\begin{vmatrix} 2 & 1 & 0 & 3 \\ 0 & 4 & 0 & 1 \\ 3 & -2 & 5 & 0 \\ 1 & 0 & 0 & 2 \end{vmatrix}.$$

**Answer:** 25

**Solution:**
**Step:** Column $3$ is $0,\ 0,\ 5,\ 0$, three zeros. Expand down it: $\det = 5\,C_{33}$, and $(-1)^{3+3} = +1$.
**Step:** Delete row 3 and column 3: $\begin{vmatrix} 2 & 1 & 3 \\ 0 & 4 & 1 \\ 1 & 0 & 2 \end{vmatrix} = 2(8 - 0) - 1(0 - 1) + 3(0 - 4) = 16 + 1 - 12 = 5$.
**Step:** So $\det = 5 \cdot 5 = 25$.

---

:: role=check kp=laplace-expansion id=laplace-expansion-check-3b
? Calculate

$$\begin{vmatrix} 1 & 2 & 3 & 0 \\ 0 & 1 & -1 & 4 \\ 2 & 0 & 5 & 0 \\ 3 & -1 & 2 & 0 \end{vmatrix}.$$

**Answer:** 84

**Solution:**
**Step:** Column $4$ is $0,\ 4,\ 0,\ 0$. Expand down it: $\det = 4\,C_{24}$, with sign $(-1)^{2+4} = +1$.
**Step:** Delete row 2 and column 4: $\begin{vmatrix} 1 & 2 & 3 \\ 2 & 0 & 5 \\ 3 & -1 & 2 \end{vmatrix} = 1(0 + 5) - 2(4 - 15) + 3(-2 - 0) = 5 + 22 - 6 = 21$.
**Step:** So $\det = 4 \cdot 21 = 84$.

---

# Lesson: recap
:: id=laplace-expansion-recap minutes=3

## Method
:: role=tutorial kp=laplace-expansion

Along row $i$ or column $j$, $\det(A)$ is the sum of (entry) $\times$ (cofactor), with $C_{ij} = (-1)^{i+j}M_{ij}$ and the checkerboard signs $+\ -\ +\ -\ \dots$ starting from the top-left. Choose the row or column with the most zeros: those terms vanish. Repeat until the determinants are $2 \times 2$.

Example: a column $0,\ 0,\ 7,\ 0$ in position $(3, 1)$ gives $\det = 7\,C_{31} = +7\,M_{31}$, because $(-1)^{3+1} = +1$.
