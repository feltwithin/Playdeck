:: id=laplace-expansion-01 kp=laplace-expansion d=3 section=laplace-expansion-sec2
? **From Algebra Exercise Sheet "Matrices" #18(c).** Calculate

$$\begin{vmatrix} 2 & 4 & 0 & 8 \\ 0 & 5 & 2 & 8 \\ 3 & 1 & 1 & 4 \\ 1 & 6 & 1 & 4 \end{vmatrix}.$$

**Answer:** -192

**Solution:**
**Step:** A Laplace expansion along row $i$ is $\det = \sum_j a_{ij}C_{ij}$ with $C_{ij} = (-1)^{i+j}M_{ij}$. No row or column has more than one zero, so take the top row $2,\ 4,\ 0,\ 8$; the zero entry removes one term.
**Step:** The three minors that matter are $3 \times 3$ determinants. $M_{11} = \begin{vmatrix} 5 & 2 & 8 \\ 1 & 1 & 4 \\ 6 & 1 & 4 \end{vmatrix} = 5(4 - 4) - 2(4 - 24) + 8(1 - 6) = 0 + 40 - 40 = 0$.
**Step:** $M_{12} = \begin{vmatrix} 0 & 2 & 8 \\ 3 & 1 & 4 \\ 1 & 1 & 4 \end{vmatrix} = 0 - 2(12 - 4) + 8(3 - 1) = -16 + 16 = 0$, and $M_{14} = \begin{vmatrix} 0 & 5 & 2 \\ 3 & 1 & 1 \\ 1 & 6 & 1 \end{vmatrix} = 0 - 5(3 - 1) + 2(18 - 1) = -10 + 34 = 24$.
**Step:** The signs along row 1 are $+,-,+,-$, so $\det = 2\cdot 0 - 4\cdot 0 + 0 - 8\cdot 24 = -192$.

---

:: id=laplace-expansion-02 kp=laplace-expansion d=3 section=laplace-expansion-sec2
? **From Algebra Exercise Sheet "Matrices" #18(d).** Calculate

$$\begin{vmatrix} 2 & -3 & 0 & 1 \\ 1 & -4 & 1 & 2 \\ 0 & 0 & 2 & 1 \\ 0 & 1 & 3 & -5 \end{vmatrix}.$$

**Answer:** 61

**Solution:**
**Step:** Choose the line with the most zeros. Row $3$ is $0,\ 0,\ 2,\ 1$, so only $a_{33} = 2$ and $a_{34} = 1$ contribute: $\det = 2\,C_{33} + 1\,C_{34}$.
**Step:** The signs are $(-1)^{3+3} = +1$ and $(-1)^{3+4} = -1$, so $\det = 2\,M_{33} - M_{34}$.
**Step:** $M_{33}$ deletes row 3 and column 3: $\begin{vmatrix} 2 & -3 & 1 \\ 1 & -4 & 2 \\ 0 & 1 & -5 \end{vmatrix} = 2(20 - 2) + 3(-5 - 0) + 1(1 - 0) = 36 - 15 + 1 = 22$.
**Step:** $M_{34}$ deletes row 3 and column 4: $\begin{vmatrix} 2 & -3 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 3 \end{vmatrix} = 2(-12 - 1) + 3(3 - 0) + 0 = -26 + 9 = -17$.
**Step:** $\det = 2\cdot 22 - (-17) = 44 + 17 = 61$.

---

:: id=laplace-expansion-03 kp=laplace-expansion d=3 section=laplace-expansion-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #30(e).** Calculate

$$\begin{vmatrix} 3 & 3 & 0 & 5 \\ 2 & 2 & 0 & -2 \\ 4 & 1 & -3 & 0 \\ 2 & 10 & 3 & 2 \end{vmatrix}.$$

**Answer:** -240

**Solution:**
**Step:** Column $3$ is $0,\ 0,\ -3,\ 3$: two zeros, the most of any row or column. Expand down it: $\det = a_{33}C_{33} + a_{43}C_{43}$.
**Step:** The signs are $(-1)^{3+3} = +1$ and $(-1)^{4+3} = -1$, so $\det = (-3)M_{33} - 3\,M_{43}$.
**Step:** $M_{33} = \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 2 & 10 & 2 \end{vmatrix} = 3(4 + 20) - 3(4 + 4) + 5(20 - 4) = 72 - 24 + 80 = 128$.
**Step:** $M_{43} = \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 4 & 1 & 0 \end{vmatrix} = 3(0 + 2) - 3(0 + 8) + 5(2 - 8) = 6 - 24 - 30 = -48$.
**Step:** $\det = (-3)(128) - 3(-48) = -384 + 144 = -240$.

---

:: id=laplace-expansion-04 kp=laplace-expansion d=2 section=laplace-expansion-sec3
? **From Algebra Exercise Sheet "Linear Algebra" #30(g).** Calculate

$$\begin{vmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 \end{vmatrix}.$$

**Answer:** 0

**Solution:**
**Step:** Column $3$ is $0,\ 1,\ 0,\ 0$, with a single non-zero entry $a_{23} = 1$. Expanding down it leaves one term: $\det = a_{23}C_{23}$.
**Step:** The sign is $(-1)^{2+3} = -1$, so $\det = -M_{23}$, where $M_{23}$ deletes row 2 and column 3: $\begin{vmatrix} 1 & 0 & 1 \\ 1 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix}$.
**Step:** Expanding that by the top row gives $1(1 - 0) - 0 + 1(0 - 1) = 1 - 1 = 0$, so $\det = 0$.
**Step:** This is no accident: rows $1$ and $4$ of the original matrix are equal, and a matrix with two equal rows always has determinant $0$.

---

:: id=laplace-expansion-05 kp=laplace-expansion d=3 section=laplace-expansion-sec2
? **From Algebra Final Exam WS22/23 Q4(a).** Calculate

$$\begin{vmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{vmatrix}.$$

**Answer:** 5

**Solution:**
**Step:** Expand along the top row $2,\ -1,\ 0,\ 0$: two zeros, so $\det = 2\,M_{11} - (-1)\,M_{12} = 2\,M_{11} + M_{12}$, with signs $+$ and $-$ for columns $1$ and $2$.
**Step:** $M_{11}$ deletes row 1 and column 1: $\begin{vmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix} = 2(4 - 1) + 1(-2 - 0) + 0 = 6 - 2 = 4$.
**Step:** $M_{12}$ deletes row 1 and column 2: $\begin{vmatrix} -1 & -1 & 0 \\ 0 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix} = -1(4 - 1) + 1(0 - 0) + 0 = -3$.
**Step:** So $\det = 2\cdot 4 + (-3) = 8 - 3 = 5$.

---

:: id=laplace-expansion-06 kp=laplace-expansion d=5 section=laplace-expansion-sec2
? **From Algebra Final Exam WS22/23 Q4(b).** (Bonus.) Let $D_n$ be the determinant of the $n \times n$ matrix with $2$ on the main diagonal, $-1$ directly above and below it, and $0$ everywhere else (the matrix of part (a) is the case $n = 4$). Find $D_n$ as an expression in $n$.

**Answer:** n+1

**Solution:**
**Step:** Expand along the top row, which has only two non-zero entries, $2$ and $-1$. This gives $D_n = 2\,D_{n-1} + M_{12}$, where $D_{n-1}$ is the same kind of determinant, one size smaller, and $M_{12}$ is the minor of the $-1$.
**Step:** In $M_{12}$ the first column is $-1,\ 0,\ 0,\ \dots$, a single non-zero entry. Expanding down it gives $M_{12} = (-1)\,D_{n-2}$, again the same kind of determinant, two sizes smaller.
**Step:** So the recurrence is $D_n = 2D_{n-1} - D_{n-2}$. The small cases are $D_1 = 2$ and $D_2 = 4 - 1 = 3$.
**Step:** Then $D_3 = 2\cdot 3 - 2 = 4$ and $D_4 = 2\cdot 4 - 3 = 5$, which matches part (a). The pattern is $D_n = n + 1$.
**Step:** Check that $n + 1$ satisfies the recurrence: $2n - (n - 1) = n + 1$ ✓, and it gives $2$ and $3$ for $n = 1, 2$. So $D_n = n + 1$.

---

:: id=laplace-expansion-07 kp=laplace-expansion d=3 section=laplace-expansion-sec3
? **From Algebra Midterm WS23/24.** Let

$$A = \begin{bmatrix} -2 & 1 & 0 & 0 \\ 1 & -2 & 1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 1 & -2 \end{bmatrix}.$$

Find $\det(A)$.

**Answer:** 8

**Solution:**
**Step:** Look for the line with the most zeros. Column $4$ is $0,\ 0,\ 0,\ -2$, a single non-zero entry $a_{44} = -2$. Expand down it: $\det A = a_{44}C_{44}$.
**Step:** The sign is $(-1)^{4+4} = +1$, so $\det A = -2\,M_{44}$, with $M_{44} = \begin{vmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{vmatrix}$.
**Step:** By the top row, $M_{44} = -2(4 - 1) - 1(-2 - 0) + 0 = -6 + 2 = -4$.
**Step:** So $\det A = (-2)(-4) = 8$.

---

:: id=laplace-expansion-08 kp=laplace-expansion d=2 section=laplace-expansion-sec3
? **From Algebra Midterm WS23/24.** (We will prove later that a square matrix is invertible exactly when its determinant is not zero.) Is the matrix

$$A = \begin{bmatrix} -2 & 1 & 0 & 0 \\ 1 & -2 & 1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 1 & -2 \end{bmatrix}$$

invertible?

1. Yes, because $\det(A) = 8 \ne 0$
2. No, because $\det(A) = 8$ is not equal to $1$
3. No, because $A$ has some zero entries
4. Yes, because every square matrix is invertible
5. No, because $\det(A) = 0$

**Correct:** 1

**Solution:**
**Step:** The test is: invertible exactly when $\det \ne 0$. So we need $\det(A)$.
**Step:** Expanding down column $4$, which has the single entry $-2$, gives $\det(A) = (-2)\cdot\begin{vmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{vmatrix} = (-2)(-4) = 8$.
**Step:** Since $8 \ne 0$, the matrix is invertible, which is option 1.
**Step:** The other options fail. The determinant only needs to differ from $0$, not equal $1$ (option 2), zero entries do not prevent invertibility (option 3), not every square matrix is invertible (option 4), and $\det(A)$ is $8$, not $0$ (option 5).

---

:: id=laplace-expansion-09 kp=laplace-expansion d=2 section=laplace-expansion-sec1
? Expand along row $3$:

$$\begin{vmatrix} 2 & 1 & 0 & 3 \\ 1 & 0 & 4 & -2 \\ 0 & 3 & -1 & 0 \\ 5 & 2 & 1 & 1 \end{vmatrix} = p\,M_{32} + q\,M_{33},$$

where $M_{32}$ and $M_{33}$ are the minors of the entries $a_{32}$ and $a_{33}$. Find $p$ and $q$.

**Input:** $p =$
**Answer:** -3
**Input:** $q =$
**Answer:** -1

**Solution:**
**Step:** Along row $3$ the formula is $\det = a_{31}C_{31} + a_{32}C_{32} + a_{33}C_{33} + a_{34}C_{34}$. Row $3$ is $0,\ 3,\ -1,\ 0$, so only the middle two terms survive.
**Step:** The sign of $C_{32}$ is $(-1)^{3+2} = -1$, so $a_{32}C_{32} = 3\cdot(-1)\,M_{32} = -3\,M_{32}$.
**Step:** The sign of $C_{33}$ is $(-1)^{3+3} = +1$, so $a_{33}C_{33} = (-1)\cdot(+1)\,M_{33} = -M_{33}$.
**Step:** So $p = -3$ and $q = -1$.

---

:: id=laplace-expansion-10 kp=laplace-expansion d=1 section=laplace-expansion-sec1
? Expand along row $4$:

$$\begin{vmatrix} 3 & 2 & 1 & -1 \\ 4 & 1 & 0 & 2 \\ 1 & 0 & 5 & 3 \\ 0 & 0 & 0 & -2 \end{vmatrix} = c\begin{vmatrix} 3 & 2 & 1 \\ 4 & 1 & 0 \\ 1 & 0 & 5 \end{vmatrix}.$$

Find $c$.

**Answer:** -2

**Solution:**
**Step:** Row $4$ is $0,\ 0,\ 0,\ -2$, so the expansion has a single term: $\det = a_{44}C_{44}$.
**Step:** The sign of $C_{44}$ is $(-1)^{4+4} = +1$, so $C_{44} = M_{44}$, the $3 \times 3$ determinant left after deleting row 4 and column 4, which is the one shown.
**Step:** So $\det = (-2)\cdot M_{44}$ and $c = -2$.

---

:: id=laplace-expansion-11 kp=laplace-expansion d=2 section=laplace-expansion-sec2
? Calculate

$$\begin{vmatrix} 3 & 1 & 0 & 2 \\ 0 & 2 & 0 & 0 \\ 1 & 4 & 2 & 5 \\ 2 & 0 & 0 & -1 \end{vmatrix}.$$

**Answer:** -28

**Solution:**
**Step:** Row $2$ is $0,\ 2,\ 0,\ 0$, three zeros. Expanding along it leaves one term: $\det = a_{22}C_{22}$.
**Step:** The sign is $(-1)^{2+2} = +1$, so $\det = 2\,M_{22}$, with $M_{22}$ the determinant after deleting row 2 and column 2.
**Step:** $M_{22} = \begin{vmatrix} 3 & 0 & 2 \\ 1 & 2 & 5 \\ 2 & 0 & -1 \end{vmatrix} = 3(-2 - 0) - 0 + 2(0 - 4) = -6 - 8 = -14$.
**Step:** So $\det = 2 \cdot (-14) = -28$.

---

:: id=laplace-expansion-12 kp=laplace-expansion d=3 section=laplace-expansion-sec3
? Calculate

$$\begin{vmatrix} 2 & 1 & 0 & 3 \\ 1 & 0 & 0 & 2 \\ 4 & 2 & 1 & -1 \\ 0 & 3 & 0 & 1 \end{vmatrix}.$$

**Answer:** -4

**Solution:**
**Step:** Column $3$ is $0,\ 0,\ 1,\ 0$, three zeros and a single non-zero entry $a_{33} = 1$. Expand down it: $\det = a_{33}C_{33}$.
**Step:** The sign is $(-1)^{3+3} = +1$, so $\det = 1 \cdot M_{33}$ with $M_{33} = \begin{vmatrix} 2 & 1 & 3 \\ 1 & 0 & 2 \\ 0 & 3 & 1 \end{vmatrix}$.
**Step:** By the top row, $M_{33} = 2(0 - 6) - 1(1 - 0) + 3(3 - 0) = -12 - 1 + 9 = -4$.
**Step:** So the whole $4 \times 4$ determinant equals this single minor, $\det = -4$.

---

:: id=laplace-expansion-13 kp=laplace-expansion d=3 section=laplace-expansion-sec3
? Calculate

$$\begin{vmatrix} 1 & 2 & 0 & -1 \\ 3 & 0 & 0 & 4 \\ 2 & 1 & 2 & 1 \\ 0 & -2 & 0 & 5 \end{vmatrix}.$$

**Answer:** -32

**Solution:**
**Step:** Column $3$ is $0,\ 0,\ 2,\ 0$, the single non-zero entry $a_{33} = 2$. Expand down it: $\det = 2\,C_{33}$, with sign $(-1)^{3+3} = +1$.
**Step:** Delete row 3 and column 3 to get $M_{33} = \begin{vmatrix} 1 & 2 & -1 \\ 3 & 0 & 4 \\ 0 & -2 & 5 \end{vmatrix}$.
**Step:** By the top row, $M_{33} = 1(0 + 8) - 2(15 - 0) + (-1)(-6 - 0) = 8 - 30 + 6 = -16$.
**Step:** So $\det = 2 \cdot (-16) = -32$.

---

:: id=laplace-expansion-14 kp=laplace-expansion d=2 section=laplace-expansion-sec3
? Calculate

$$\begin{vmatrix} 0 & 2 & 1 & 0 \\ 3 & 1 & 0 & 2 \\ 1 & 0 & 0 & -4 \\ 2 & 5 & 0 & 1 \end{vmatrix}.$$

**Answer:** 61

**Solution:**
**Step:** Column $3$ is $1,\ 0,\ 0,\ 0$, a single non-zero entry $a_{13} = 1$. Expand down it: $\det = a_{13}C_{13}$.
**Step:** The sign is $(-1)^{1+3} = +1$, so $\det = M_{13} = \begin{vmatrix} 3 & 1 & 2 \\ 1 & 0 & -4 \\ 2 & 5 & 1 \end{vmatrix}$ (delete row 1 and column 3).
**Step:** By the top row, $M_{13} = 3(0 + 20) - 1(1 + 8) + 2(5 - 0) = 60 - 9 + 10 = 61$.
**Step:** So the whole $4 \times 4$ determinant equals this single minor, $\det = 61$.

---

:: id=laplace-expansion-15 kp=laplace-expansion d=3 section=laplace-expansion-sec3
? Calculate

$$\begin{vmatrix} 2 & 0 & 3 & 1 \\ 1 & 0 & -2 & 4 \\ 5 & 3 & 1 & 2 \\ -1 & 0 & 2 & 2 \end{vmatrix}.$$

**Answer:** 126

**Solution:**
**Step:** Column $2$ is $0,\ 0,\ 3,\ 0$: the single non-zero entry is $a_{32} = 3$. Expand down the column: $\det = 3\,C_{32}$.
**Step:** The sign is $(-1)^{3+2} = -1$, so $\det = -3\,M_{32}$, with $M_{32} = \begin{vmatrix} 2 & 3 & 1 \\ 1 & -2 & 4 \\ -1 & 2 & 2 \end{vmatrix}$ (delete row 3 and column 2).
**Step:** By the top row, $M_{32} = 2(-4 - 8) - 3(2 + 4) + 1(2 - 2) = -24 - 18 + 0 = -42$.
**Step:** So $\det = -3 \cdot (-42) = 126$. The sign of the cofactor is what turns the negative minor into a positive answer.

---

:: id=laplace-expansion-16 kp=laplace-expansion d=2 section=laplace-expansion-sec3
? Expand along column $2$:

$$\begin{vmatrix} 1 & 4 & 0 & 2 \\ 3 & 0 & 1 & -1 \\ 2 & 0 & 5 & 0 \\ 0 & 1 & 2 & 3 \end{vmatrix} = p\,M_{12} + q\,M_{42},$$

where $M_{12}$ and $M_{42}$ are the minors of the entries $a_{12}$ and $a_{42}$. Find $p$ and $q$.

**Input:** $p =$
**Answer:** -4
**Input:** $q =$
**Answer:** 1

**Solution:**
**Step:** Along column $2$ the formula is $\det = a_{12}C_{12} + a_{22}C_{22} + a_{32}C_{32} + a_{42}C_{42}$. Column $2$ is $4,\ 0,\ 0,\ 1$, so only the first and last terms survive.
**Step:** The sign of $C_{12}$ is $(-1)^{1+2} = -1$, so $a_{12}C_{12} = 4\cdot(-1)\,M_{12} = -4\,M_{12}$.
**Step:** The sign of $C_{42}$ is $(-1)^{4+2} = +1$, so $a_{42}C_{42} = 1\cdot(+1)\,M_{42} = M_{42}$.
**Step:** Reading off the coefficients of $M_{12}$ and $M_{42}$ gives $p = -4$ and $q = 1$.

---

:: id=laplace-expansion-17 kp=laplace-expansion d=4 section=laplace-expansion-sec2
? The determinant of

$$\begin{bmatrix} 2 & 0 & 1 & 0 \\ 1 & k & 3 & 0 \\ 0 & 5 & 1 & 2 \\ 4 & 0 & -1 & 3 \end{bmatrix}$$

is $15$. Find $k$.

**Answer:** 5

**Solution:**
**Step:** Expand along the top row $2,\ 0,\ 1,\ 0$, keeping $k$ as a letter. Only $a_{11} = 2$ and $a_{13} = 1$ contribute, with signs $+$ and $+$ (since $(-1)^{1+3} = +1$): $\det = 2\,M_{11} + M_{13}$.
**Step:** $M_{11} = \begin{vmatrix} k & 3 & 0 \\ 5 & 1 & 2 \\ 0 & -1 & 3 \end{vmatrix} = k(3 + 2) - 3(15 - 0) + 0 = 5k - 45$.
**Step:** $M_{13} = \begin{vmatrix} 1 & k & 0 \\ 0 & 5 & 2 \\ 4 & 0 & 3 \end{vmatrix} = 1(15 - 0) - k(0 - 8) + 0 = 15 + 8k$.
**Step:** So $\det = 2(5k - 45) + 15 + 8k = 18k - 75$.
**Step:** Set $18k - 75 = 15$, so $18k = 90$ and $k = 5$.

---

:: id=laplace-expansion-18 kp=laplace-expansion d=1 section=laplace-expansion-sec2
? To find the determinant of

$$\begin{bmatrix} 3 & 0 & 2 & 1 \\ 0 & 0 & 5 & 0 \\ 1 & 4 & 0 & 2 \\ 2 & 1 & 3 & 0 \end{bmatrix}$$

by Laplace expansion with the least work, along which line should you expand?

1. Row 1
2. Row 2
3. Column 2
4. Column 4
5. Row 4

**Correct:** 2

**Solution:**
**Step:** Each zero entry removes one cofactor from the expansion, so the best line is the one with the most zeros.
**Step:** Row 1 has one zero, row 2 has three, row 4 has one. Column 2 has two zeros and column 4 has two.
**Step:** Row 2 is $0,\ 0,\ 5,\ 0$, with a single non-zero entry, so expanding along it needs just one $3 \times 3$ determinant. The answer is option 2.
**Step:** Any other line needs at least two $3 \times 3$ determinants.

---

:: id=laplace-expansion-19 kp=laplace-expansion d=1 section=laplace-expansion-sec1
? In a Laplace expansion, the cofactor of the entry in row $4$ and column $3$ is $C_{43} = (\pm 1)\,M_{43}$. What is the sign, $(-1)^{4+3}$?

**Answer:** -1

**Solution:**
**Step:** The cofactor of the entry in row $i$ and column $j$ is $C_{ij} = (-1)^{i+j}M_{ij}$, so the sign depends only on the position.
**Step:** Here $i = 4$ and $j = 3$, so $i + j = 7$, which is odd.
**Step:** An odd exponent gives $(-1)^7 = -1$. In the checkerboard of signs, row $4$ and column $3$ is a minus square.
