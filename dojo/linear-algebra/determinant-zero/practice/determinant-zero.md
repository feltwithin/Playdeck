:: id=determinant-zero-01 kp=determinant-zero d=1 section=determinant-zero-sec1
? Find $3\det(A) + 4\det(B)$, where

$$A = \begin{bmatrix} 2 & 0 & 3 & 1 \\ 0 & 1 & 4 & 2 \\ 0 & 0 & 5 & -3 \\ 0 & 0 & 0 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 & 5 & 3 \\ 2 & 0 & 4 & 2 \\ 7 & 5 & 1 & 7 \\ 1 & 8 & 2 & 1 \end{bmatrix}.$$

**Answer:** 60

**Solution:**
**Step:** $A$ is upper triangular, so $\det(A)$ is the product of the diagonal: $2\cdot 1\cdot 5\cdot 2 = 20$.
**Step:** In $B$, columns $1$ and $4$ are both $(3,\ 2,\ 7,\ 1)$. A matrix with two equal columns has determinant $0$, so $\det(B) = 0$.
**Step:** $3\det(A) + 4\det(B) = 3\cdot 20 + 4\cdot 0 = 60$.

---

:: id=determinant-zero-02 kp=determinant-zero d=1 section=determinant-zero-sec1
? Find $6\det(A) + \det(B)$, where

$$A = \begin{bmatrix} \sqrt{5} & 2 & 7 \\ 1 & 3 & 4 \\ \sqrt{5} & 2 & 7 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 5 \end{bmatrix}.$$

**Answer:** -30

**Solution:**
**Step:** Rows $1$ and $3$ of $A$ are both $(\sqrt5,\ 2,\ 7)$. A matrix with two equal rows has determinant $0$, so $\det(A) = 0$. The square root never has to be handled.
**Step:** $B$ is diagonal, so $\det(B)$ is the product of the diagonal: $2\cdot(-3)\cdot 5 = -30$.
**Step:** $6\det(A) + \det(B) = 6\cdot 0 + (-30) = -30$.

---

:: id=determinant-zero-03 kp=determinant-zero d=2 section=determinant-zero-sec1
? Which of these determinants are equal to $0$?

$$|A| = \begin{vmatrix} 2 & -1 & 0 \\ 4 & 3 & 1 \\ 2 & -1 & 0 \end{vmatrix}, \qquad |B| = \begin{vmatrix} 5 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & -1 \end{vmatrix}, \qquad |C| = \begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 10 \end{vmatrix}$$

1. $|A|$ and $|C|$ only
2. $|A|$ only
3. $|B|$ only
4. $|A|$ and $|B|$ only
5. $|A|$, $|B|$ and $|C|$

**Correct:** 2

**Solution:**
**Step:** $|A|$: rows $1$ and $3$ are both $(2,\ -1,\ 0)$. Two equal rows give $|A| = 0$.
**Step:** $|B|$ is diagonal, so $|B| = 5\cdot 2\cdot(-1) = -10$, which is not $0$.
**Step:** $|C|$ has no zero line and no equal or proportional lines. Expanding along row $1$ gives $1(50 - 48) - 2(40 - 42) + 3(32 - 35) = 2 + 4 - 9 = -3$, so $|C| \ne 0$.
**Step:** Only $|A|$ is zero, which is option 2.

---

:: id=determinant-zero-04 kp=determinant-zero d=1 section=determinant-zero-sec2
? Find $5\det(A) + 2\det(B)$, where

$$A = \begin{bmatrix} 4 & -1 \\ 3 & 5 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & -2 & 3 \\ 2 & -4 & 1 \\ 5 & -10 & 4 \end{bmatrix}.$$

**Answer:** 115

**Solution:**
**Step:** For $A$, $\det(A) = 4\cdot 5 - (-1)\cdot 3 = 20 + 3 = 23$.
**Step:** In $B$, column $2$ is $(-2,\ -4,\ -10) = -2\times(1,\ 2,\ 5)$, which is $-2\times$ column $1$. Two proportional columns give $\det(B) = 0$.
**Step:** $5\det(A) + 2\det(B) = 5\cdot 23 + 2\cdot 0 = 115$.

---

:: id=determinant-zero-05 kp=determinant-zero d=2 section=determinant-zero-sec2
? Which of these determinants are equal to $0$?

$$|A| = \begin{vmatrix} 2 & 1 & 0 \\ 1 & 3 & 1 \\ 0 & 1 & 4 \end{vmatrix}, \qquad |B| = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 0 & 0 \\ 4 & 5 & 6 \end{vmatrix}, \qquad |C| = \begin{vmatrix} 2 & 3 & 1 \\ 6 & 9 & 3 \\ 4 & 0 & 5 \end{vmatrix}$$

1. $|A|$ and $|C|$ only
2. $|B|$ only
3. $|B|$ and $|C|$ only
4. $|A|$ only
5. $|A|$, $|B|$ and $|C|$

**Correct:** 3

**Solution:**
**Step:** $|A|$ has no zero line, no equal lines and no proportional lines, so none of the quick tests applies. Expanding along row $1$ gives $2(12 - 1) - 1(4 - 0) = 22 - 4 = 18$, which is not $0$.
**Step:** $|B|$ has a zero row, so $|B| = 0$.
**Step:** $|C|$: row $2$ is $(6,\ 9,\ 3) = 3\times(2,\ 3,\ 1)$, which is $3\times$ row $1$. Two proportional rows give $|C| = 0$.
**Step:** So $|B|$ and $|C|$ are zero, which is option 3.

---

:: id=determinant-zero-06 kp=determinant-zero d=2 section=determinant-zero-sec3
? Matrix $A$ is given. Which of the reasons below show that $|A| = 0$?

$$A = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 0 & 0 \\ 5 & 2 & 5 \end{bmatrix}$$

I. $A$ has a zero row.

II. $A$ has identical rows.

III. $A$ has identical columns.

1. I and II only
2. II and III only
3. I and III only
4. I only
5. III only

**Correct:** 3

**Solution:**
**Step:** I: row $2$ is $(0,\ 0,\ 0)$, so $A$ has a zero row and I applies.
**Step:** II: the rows are $(1,\ 3,\ 1)$, $(0,\ 0,\ 0)$, $(5,\ 2,\ 5)$. No two are the same, so II does not apply.
**Step:** III: columns $1$ and $3$ are both $(1,\ 0,\ 5)$, so III applies.
**Step:** I and III are valid reasons, which is option 3.

---

:: id=determinant-zero-07 kp=determinant-zero d=3 section=determinant-zero-sec3
? Let $A$ be a $2\times 2$ matrix with $|A| = 0$. Which statements must be true?

I. $A$ has a zero row or a zero column.

II. One row of $A$ is a multiple of the other row (zero times a row counts).

III. One column of $A$ is a multiple of the other column (zero times a column counts).

1. I only
2. II only
3. II and III only
4. I and II only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** For a $2\times 2$ matrix, $\det = 0$ means the rows are proportional, and the columns are proportional too. A $2\times 2$ matrix is the one size where proportional lines and linear combinations are the same condition.
**Step:** II and III are therefore true. Take $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ with $ad = bc$: the second row is a multiple of the first, and the second column is a multiple of the first.
**Step:** I is not forced. $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ has determinant $0$ but no zero row or column.
**Step:** So II and III must be true and I need not be, which is option 3.

---

:: id=determinant-zero-08 kp=determinant-zero d=4 section=determinant-zero-sec3
? **From Algebra Exercise Sheet "Matrices" #19.** Consider

$$\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & x & 1 & 1 \\ 1 & 1 & y & 1 \\ 1 & 1 & 1 & z \end{vmatrix}.$$

For which values of $x$, $y$, $z$ is it equal to $0$?

1. Only when $x = y = z = 1$
2. When $x = 1$ or $y = 1$ or $z = 1$
3. When $x = y = z$
4. When $x + y + z = 3$
5. Never

**Correct:** 2

**Solution:**
**Step:** Use row operations that keep the determinant: subtract row $1$ from each of the rows below it, $R_2 := R_2 - R_1$, $R_3 := R_3 - R_1$ and $R_4 := R_4 - R_1$.
**Step:** The matrix becomes upper triangular with $1$, $x-1$, $y-1$, $z-1$ on the diagonal: row $2$ is $(0,\ x-1,\ 0,\ 0)$, row $3$ is $(0,\ 0,\ y-1,\ 0)$ and row $4$ is $(0,\ 0,\ 0,\ z-1)$.
**Step:** The determinant is the product of the diagonal, $(x-1)(y-1)(z-1)$.
**Step:** A product is $0$ exactly when one of its factors is $0$, so the determinant is $0$ when $x = 1$ or $y = 1$ or $z = 1$. That is option 2. Option 1 is too strict: one factor being $0$ is enough.

---

:: id=determinant-zero-09 kp=determinant-zero d=4 section=determinant-zero-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #23.** For exactly three values of $c$ the matrix

$$A = \begin{bmatrix} 2 & c & c \\ c & c & c \\ 8 & 7 & c \end{bmatrix}$$

is not invertible. Enter the three values, one per box.

**Input:** $c =$
**Answer:** 0
**Input:** $c =$
**Answer:** 2
**Input:** $c =$
**Answer:** 7
**Order:** any

**Solution:**
**Step:** A matrix is not invertible exactly when its determinant is $0$, so we find $\det(A)$ as a function of $c$ and solve $\det(A) = 0$.
**Step:** Apply $C_2 := C_2 - C_3$, which does not change the determinant. Column $2$ becomes $(0,\ 0,\ 7-c)$, so the matrix is $\begin{bmatrix} 2 & 0 & c \\ c & 0 & c \\ 8 & 7-c & c \end{bmatrix}$.
**Step:** Expand down column $2$. Only the entry $7-c$ in position $(3,2)$ survives, with sign $(-1)^{3+2} = -1$, so $\det(A) = -(7-c)\begin{vmatrix} 2 & c \\ c & c \end{vmatrix} = -(7-c)(2c - c^2)$.
**Step:** Factor $2c - c^2 = c(2-c)$, so $\det(A) = -(7-c)\,c\,(2-c)$, which is zero for $c = 7$, $c = 0$ or $c = 2$.
**Step:** So $A$ is not invertible for $c = 0$, $c = 2$ and $c = 7$.

---

:: id=determinant-zero-10 kp=determinant-zero d=3 section=determinant-zero-sec3
? **From Algebra Midterm WS23/24.** The matrix

$$A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 2\lambda \end{bmatrix}$$

is invertible for every real $\lambda$ except one value. Find that value.

**Input:** $\lambda =$

**Answer:** 13/6

**Solution:**
**Step:** A matrix is invertible exactly when its determinant is not $0$, so the exceptional value is the $\lambda$ with $\det(A) = 0$.
**Step:** Expand along column $1$, which has a $0$: $\det(A) = 2\begin{vmatrix} 3 & -1 \\ 1 & 2\lambda \end{vmatrix} + 4\begin{vmatrix} 1 & 2 \\ 3 & -1 \end{vmatrix}$, with signs $+$ for position $(1,1)$ and $+$ for position $(3,1)$.
**Step:** The small determinants are $6\lambda + 1$ and $-1 - 6 = -7$, so $\det(A) = 2(6\lambda + 1) + 4(-7) = 12\lambda - 26$.
**Step:** Setting $12\lambda - 26 = 0$ gives $\lambda = \dfrac{26}{12} = \dfrac{13}{6}$. For every other $\lambda$ the determinant is nonzero and $A$ is invertible.

---

:: id=determinant-zero-11 kp=determinant-zero d=2 section=determinant-zero-sec3
? **From Algebra Midterm WS23/24.** Is the matrix

$$A = \begin{bmatrix} 2 & 2 & 4 \\ 2 & 3 & 4 \\ 2 & 4 & 4 \end{bmatrix}$$

invertible?

1. Yes, because no row of $A$ is all zeros
2. Yes, because $A$ has no two identical rows
3. No, because column $3$ is $2\times$ column $1$
4. No, because $A$ has a zero column
5. Yes, because all the entries are positive

**Correct:** 3

**Solution:**
**Step:** A matrix is invertible exactly when its determinant is not $0$, so we look for a reason for $\det(A) = 0$.
**Step:** Column $1$ is $(2,\ 2,\ 2)$ and column $3$ is $(4,\ 4,\ 4)$, which is $2\times$ column $1$. Two proportional columns give $\det(A) = 0$, so $A$ is not invertible.
**Step:** Options 1, 2 and 5 are wrong: having no zero row, no identical rows or positive entries does not guarantee a nonzero determinant. Option 4 is wrong because there is no zero column.

---

:: id=determinant-zero-12 kp=determinant-zero d=3 section=determinant-zero-sec3
? **From Algebra Practice Test WS19/20 Q2(b).** The system

$$\begin{cases} x_1 + 2x_2 + \lambda x_3 = -3 \\ -2x_1 + x_2 - 2\lambda x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$$

has a unique solution for every real $\lambda$ except one value. Find that value.

**Input:** $\lambda =$

**Answer:** -1/2

**Solution:**
**Step:** A square system has a unique solution exactly when its coefficient matrix has a nonzero determinant. The coefficient matrix is $\begin{bmatrix} 1 & 2 & \lambda \\ -2 & 1 & -2\lambda \\ 2 & 5 & -1 \end{bmatrix}$.
**Step:** Expand along row $1$: $\det = 1(-1 + 10\lambda) - 2(2 + 4\lambda) + \lambda(-10 - 2)$.
**Step:** Simplify: $-1 + 10\lambda - 4 - 8\lambda - 12\lambda = -5 - 10\lambda$.
**Step:** The determinant is $0$ when $-5 - 10\lambda = 0$, that is $\lambda = -\dfrac12$. For every other $\lambda$ the system has a unique solution.

---

:: id=determinant-zero-13 kp=determinant-zero d=3 section=determinant-zero-sec3
? **From Algebra Exercise Sheet "Matrices" #17(a).** Let $a$, $b$, $c$ be any numbers. Look at

$$\begin{vmatrix} b + c & c + a & a + b \\ a & b & c \\ 1 & 1 & 1 \end{vmatrix} = 0.$$

Which statement explains why this determinant is $0$ without evaluating it?

1. Row $1$ plus row $2$ equals $(a+b+c)$ times row $3$, so the rows are dependent
2. Row $1$ and row $2$ are proportional
3. The matrix has a zero row
4. Columns $1$ and $2$ are identical
5. The matrix is triangular with a $0$ on the diagonal

**Correct:** 1

**Solution:**
**Step:** To show that a determinant is $0$ we look for a row or column that is a linear combination of the others, or a simpler special case of it.
**Step:** Add row $2$ to row $1$, which does not change the determinant: the new row $1$ is $(b+c+a,\ c+a+b,\ a+b+c) = (a+b+c)\cdot(1,\ 1,\ 1)$.
**Step:** That is $(a+b+c)$ times row $3$, so the new row $1$ is proportional to row $3$ and the determinant is $0$. In words, row $1$ plus row $2$ equals $(a+b+c)$ times row $3$, which is option 1.
**Step:** The other options describe things the matrix does not have: its rows are not proportional or zero, its columns are not identical, and it is not triangular.

---

:: id=determinant-zero-14 kp=determinant-zero d=3 section=determinant-zero-sec3
? Find

$$\begin{vmatrix} 1 & 2 & 3 \\ 4 & 5 & 9 \\ 7 & 8 & 15 \end{vmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** No row or column is zero, and no two lines are equal or proportional, so we look for a line that is a combination of the others.
**Step:** Column $3$ is $(3,\ 9,\ 15)$. Adding columns $1$ and $2$ gives $(1+2,\ 4+5,\ 7+8) = (3,\ 9,\ 15)$, so column $3$ equals column $1$ plus column $2$. This is condition IV: a column that is a combination of the others.
**Step:** Subtract: $C_3 := C_3 - C_1 - C_2$ adds multiples of other columns, so it keeps the determinant, and it makes column $3$ all zeros.
**Step:** A matrix with a zero column has determinant $0$, so the answer is $0$.

---

:: id=determinant-zero-15 kp=determinant-zero d=4 section=determinant-zero-sec3
? For which value of $k$ is the matrix

$$A = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & k \end{bmatrix}$$

not invertible?

**Input:** $k =$

**Answer:** 9

**Solution:**
**Step:** A matrix is not invertible exactly when its determinant is $0$, so we find $\det(A)$ in terms of $k$. Row operations keep it unchanged.
**Step:** Apply $R_3 := R_3 - R_2$ and then $R_2 := R_2 - R_1$. The rows become $(1,\ 2,\ 3)$, $(3,\ 3,\ 3)$ and $(3,\ 3,\ k-6)$.
**Step:** Apply $R_3 := R_3 - R_2$ again. Row $3$ becomes $(0,\ 0,\ k-9)$, so the matrix is $\begin{bmatrix} 1 & 2 & 3 \\ 3 & 3 & 3 \\ 0 & 0 & k-9 \end{bmatrix}$.
**Step:** Expand along row $3$: $\det(A) = (k-9)\begin{vmatrix} 1 & 2 \\ 3 & 3 \end{vmatrix} = (k-9)(3 - 6) = -3(k-9)$.
**Step:** This is $0$ exactly when $k = 9$. For $k = 9$ the third row is $2\,\text{row}_2 - \text{row}_1$.
