:: id=determinant-properties-01 kp=determinant-properties d=1 section=determinant-properties-sec4
? **From Algebra Exercise Sheet "Matrices" #16(d).** Let

$$A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$$

and suppose $\det(A) = 7$. Find $\det(A^T)$.

**Answer:** 7

**Solution:**
**Step:** The transpose $A^T$ swaps the rows and columns of $A$. Property III says this does not change the determinant: $\det(A^T) = \det(A)$.
**Step:** We are given $\det(A) = 7$, so $\det(A^T) = 7$.
**Step:** Note that no entry of $A$ was needed: the property holds for every square matrix, whatever its entries.

---

:: id=determinant-properties-02 kp=determinant-properties d=1 section=determinant-properties-sec4
? **From Algebra Practice Test WS19/20 Q1(d).** Let $M$ be a $5 \times 5$ matrix with $\det(M) = 2$. Find $\det(M^T)$.

**Answer:** 2

**Solution:**
**Step:** Property III states that a matrix and its transpose have the same determinant, whatever the size: $\det(M^T) = \det(M)$.
**Step:** Since $\det(M) = 2$, we get $\det(M^T) = 2$.
**Step:** The size $5 \times 5$ plays no role here, and we never needed to see the entries of $M$.

---

:: id=determinant-properties-03 kp=determinant-properties d=1 section=determinant-properties-sec1
? Find

$$\begin{vmatrix} 5 & 0 & 0 & 0 \\ 2 & -3 & 0 & 0 \\ 7 & 1 & \sqrt{2} & 0 \\ 0 & 4 & 8 & \sqrt{2} \end{vmatrix}.$$

**Answer:** -30

**Solution:**
**Step:** Every entry above the main diagonal is $0$, so the matrix is lower triangular. Property II says its determinant is the product of the diagonal entries.
**Step:** The diagonal is $5,\ -3,\ \sqrt{2},\ \sqrt{2}$, so $\det = 5\cdot(-3)\cdot\sqrt{2}\cdot\sqrt{2}$.
**Step:** The two roots multiply to $\sqrt{2}\cdot\sqrt{2} = 2$, so $\det = 5\cdot(-3)\cdot 2 = -30$.

---

:: id=determinant-properties-04 kp=determinant-properties d=2 section=determinant-properties-sec1
? Find

$$\begin{vmatrix} 1 & 4 & -2 & 0 & 7 \\ 0 & -2 & 5 & 3 & 1 \\ 0 & 0 & 3 & 8 & -4 \\ 0 & 0 & 0 & -1 & 6 \\ 0 & 0 & 0 & 0 & 2 \end{vmatrix}.$$

**Answer:** 12

**Solution:**
**Step:** Every entry below the main diagonal is $0$, so the matrix is upper triangular, and Property II applies even though it is $5 \times 5$.
**Step:** The diagonal entries are $1,\ -2,\ 3,\ -1,\ 2$. The other entries, such as $4$, $-2$ or $8$, do not matter.
**Step:** $\det = 1\cdot(-2)\cdot 3\cdot(-1)\cdot 2$. The two negatives give a positive, so $\det = 12$.

---

:: id=determinant-properties-05 kp=determinant-properties d=1 section=determinant-properties-sec1
? Let $A = -2I$, where $I$ is the $4 \times 4$ identity matrix. Find $\det(A)$.

**Answer:** 16

**Solution:**
**Step:** $A = -2I$ is a diagonal matrix with $-2$ in each of the four diagonal places and zeros elsewhere.
**Step:** By Property II, the determinant is the product of the diagonal entries: $(-2)(-2)(-2)(-2)$.
**Step:** An even number of negative factors gives a positive product, so $\det(A) = 16$.

---

:: id=determinant-properties-06 kp=determinant-properties d=2 section=determinant-properties-sec1
? Find

$$\begin{vmatrix} 2 & 0 & 0 \\ 5 & \tfrac12 & 0 \\ -7 & 4 & 6 \end{vmatrix}.$$

**Answer:** 6

**Solution:**
**Step:** The entries above the main diagonal are all $0$, so the matrix is lower triangular. Property II says the determinant is the product of the diagonal entries.
**Step:** The diagonal is $2,\ \tfrac12,\ 6$, so $\det = 2\cdot\tfrac12\cdot 6$.
**Step:** $2\cdot\tfrac12 = 1$, and $1\cdot 6 = 6$, so $\det = 6$.

---

:: id=determinant-properties-07 kp=determinant-properties d=2 section=determinant-properties-sec2
? Find the determinant of

$$A = \begin{bmatrix} 1 & 1 & 3 & 0 \\ 0 & 2 & 0 & 0 \\ 3 & 0 & -1 & 0 \\ 2 & 5 & 4 & 2 \end{bmatrix}.$$

**Answer:** -40

**Solution:**
**Step:** Column $4$ is $0,\ 0,\ 0,\ 2$: three zeros. Expand down it: $\det A = 2\,C_{44}$ with sign $(-1)^{4+4} = +1$.
**Step:** Deleting row 4 and column 4 leaves $\begin{vmatrix} 1 & 1 & 3 \\ 0 & 2 & 0 \\ 3 & 0 & -1 \end{vmatrix}$. Row $2$ is $0,\ 2,\ 0$, so expand along it: the entry $2$ in position $(2,2)$ has sign $+$.
**Step:** That gives $2\begin{vmatrix} 1 & 3 \\ 3 & -1 \end{vmatrix} = 2(-1 - 9) = -20$.
**Step:** So $\det A = 2\cdot(-20) = -40$.

---

:: id=determinant-properties-08 kp=determinant-properties d=3 section=determinant-properties-sec2
? Find the determinant of

$$B = \begin{bmatrix} 0 & 0 & 5 & 0 \\ 2 & 1 & 3 & 4 \\ 1 & 0 & 2 & 3 \\ 0 & 0 & -1 & 2 \end{bmatrix}.$$

**Answer:** -10

**Solution:**
**Step:** Column $2$ is $0,\ 1,\ 0,\ 0$, a single non-zero entry $b_{22} = 1$ with sign $(-1)^{2+2} = +1$. So $\det B = 1\cdot M_{22}$.
**Step:** Deleting row 2 and column 2 leaves $\begin{vmatrix} 0 & 5 & 0 \\ 1 & 2 & 3 \\ 0 & -1 & 2 \end{vmatrix}$. Its first row is $0,\ 5,\ 0$, so expand along it.
**Step:** The entry $5$ sits in position $(1,2)$, with sign $(-1)^{1+2} = -1$. This gives $-5\begin{vmatrix} 1 & 3 \\ 0 & 2 \end{vmatrix}$.
**Step:** The $2 \times 2$ determinant is $1\cdot 2 - 3\cdot 0 = 2$, so $\det B = -5\cdot 2 = -10$.

---

:: id=determinant-properties-09 kp=determinant-properties d=1 section=determinant-properties-sec3
? Find the volume of the parallelepiped spanned by

$$\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 3 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 2 \\ -1 \\ 4 \end{bmatrix}.$$

**Answer:** 12

**Solution:**
**Step:** The volume is $|\det M|$, where $M$ has the three vectors as its columns: $M = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & -1 \\ 0 & 0 & 4 \end{bmatrix}$.
**Step:** This matrix is upper triangular, so $\det M$ is the product of its diagonal entries: $1\cdot 3\cdot 4 = 12$.
**Step:** The absolute value of $12$ is $12$, so the volume is $12$.

---

:: id=determinant-properties-10 kp=determinant-properties d=2 section=determinant-properties-sec3
? Find the volume of the parallelepiped spanned by

$$\begin{bmatrix} 2 \\ 1 \\ 0 \\ 5 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 3 \\ 4 \\ 2 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 0 \\ -1 \\ 1 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 0 \\ 0 \\ 2 \end{bmatrix}.$$

**Answer:** 12

**Solution:**
**Step:** Put the vectors as the columns of $M$. Then $M = \begin{bmatrix} 2 & 0 & 0 & 0 \\ 1 & 3 & 0 & 0 \\ 0 & 4 & -1 & 0 \\ 5 & 2 & 1 & 2 \end{bmatrix}$, which has zeros above the main diagonal.
**Step:** So $M$ is lower triangular and $\det M = 2\cdot 3\cdot(-1)\cdot 2 = -12$.
**Step:** A volume is never negative, so $V = |\det M| = |-12| = 12$.

---

:: id=determinant-properties-11 kp=determinant-properties d=3 section=determinant-properties-sec3
? Find the volume of the parallelepiped spanned by

$$\begin{bmatrix} 1 \\ 0 \\ 2 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 2 \\ 1 \\ 0 \\ 4 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 0 \\ 3 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 3 \\ -1 \\ 0 \\ 2 \end{bmatrix}.$$

**Answer:** 18

**Solution:**
**Step:** The volume is $|\det M|$ with the vectors as columns: $M = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 1 & 0 & -1 \\ 2 & 0 & 3 & 0 \\ 0 & 4 & 0 & 2 \end{bmatrix}$.
**Step:** Column $3$ is $0,\ 0,\ 3,\ 0$, a single entry $3$ in position $(3,3)$, with sign $(-1)^{3+3} = +1$. So $\det M = 3\begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & -1 \\ 0 & 4 & 2 \end{vmatrix}$.
**Step:** The $3 \times 3$ determinant has first column $1,\ 0,\ 0$, so it equals $1\cdot(1\cdot 2 - (-1)\cdot 4) = 6$.
**Step:** So $\det M = 3\cdot 6 = 18$, and the volume is $|18| = 18$.

---

:: id=determinant-properties-12 kp=determinant-properties d=2 section=determinant-properties-sec4
? Given $\det(A^T) = 5$, which statements are true?

I. $4\det(A) = 20$

II. $2\det(A^T) = 25$

III. $\det(A) - 3\det(I) = 2$

1. I only
2. I and III only
3. II only
4. II and III only
5. None of them

**Correct:** 2

**Solution:**
**Step:** By Property III, $\det(A) = \det(A^T) = 5$. By Property I, $\det(I) = 1$.
**Step:** Statement I: $4\cdot 5 = 20$, so it is true. Statement II: $2\cdot 5 = 10$, not $25$, so it is false.
**Step:** Statement III: $5 - 3\cdot 1 = 2$, so it is true.
**Step:** Collecting the verdicts, statements I and III are true and statement II is false, so the answer is option 2: I and III only.

---

:: id=determinant-properties-13 kp=determinant-properties d=3 section=determinant-properties-sec4
? Let $A = -2I$, where $I$ is the $4 \times 4$ identity matrix. Which statements are true?

I. $\det(A) + \det(I) = 17$

II. $\det(A^T) = -16$

III. $\det(A) = 16$

1. I only
2. I and III only
3. II only
4. III only
5. None of them

**Correct:** 2

**Solution:**
**Step:** $A$ is diagonal with four entries equal to $-2$, so $\det(A) = (-2)^4 = 16$. By Property III, $\det(A^T) = 16$ as well, and $\det(I) = 1$.
**Step:** Statement I: $16 + 1 = 17$, so it is true.
**Step:** Statement II: $\det(A^T) = 16$, not $-16$, so it is false. Statement III: $\det(A) = 16$, so it is true.
**Step:** So I and III are true, which is option 2.

---

:: id=determinant-properties-14 kp=determinant-properties d=2 section=determinant-properties-sec1
? Let

$$A = \begin{bmatrix} 2 & 5 & -1 \\ 0 & 3 & 4 \\ 0 & 0 & -2 \end{bmatrix}.$$

Find $\det(A^T)$.

**Answer:** -12

**Solution:**
**Step:** By Property III, $\det(A^T) = \det(A)$, so we can find the determinant of $A$ itself.
**Step:** $A$ is upper triangular, so $\det(A)$ is the product of its diagonal entries: $2\cdot 3\cdot(-2) = -12$.
**Step:** Check: $A^T$ is lower triangular with the same diagonal $2,\ 3,\ -2$, so it gives the same product.

---

:: id=determinant-properties-15 kp=determinant-properties d=4 section=determinant-properties-sec2
? Find

$$\begin{vmatrix} 2 & 1 & 3 & 0 & 4 \\ 0 & 3 & 0 & 0 & 0 \\ 0 & 5 & -1 & 2 & 0 \\ 0 & 1 & 0 & 4 & 7 \\ 0 & 2 & 6 & 0 & 1 \end{vmatrix}.$$

**Answer:** 480

**Solution:**
**Step:** Column $1$ is $2,\ 0,\ 0,\ 0,\ 0$ and row $2$ is $0,\ 3,\ 0,\ 0,\ 0$. Expand down column $1$: $\det = 2\,C_{11}$ with sign $+$, leaving a $4 \times 4$ determinant.
**Step:** The $4 \times 4$ matrix is $\begin{bmatrix} 3 & 0 & 0 & 0 \\ 5 & -1 & 2 & 0 \\ 1 & 0 & 4 & 7 \\ 2 & 6 & 0 & 1 \end{bmatrix}$. Its first row is $3,\ 0,\ 0,\ 0$, so expanding gives $3\begin{vmatrix} -1 & 2 & 0 \\ 0 & 4 & 7 \\ 6 & 0 & 1 \end{vmatrix}$.
**Step:** By the top row, the $3 \times 3$ determinant is $-1(4 - 0) - 2(0 - 42) + 0 = -4 + 84 = 80$.
**Step:** So the $4 \times 4$ determinant is $3\cdot 80 = 240$.
**Step:** Finally $\det = 2\cdot 240 = 480$.

---

:: id=determinant-properties-16 kp=determinant-properties d=5 section=determinant-properties-sec3
? Find the volume of the $5$-dimensional parallelepiped spanned by

$$\begin{bmatrix} 2 \\ 1 \\ 3 \\ 0 \\ 4 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 3 \\ 0 \\ 0 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 5 \\ -1 \\ 2 \\ 0 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 1 \\ 0 \\ 4 \\ 7 \end{bmatrix},\quad \begin{bmatrix} 0 \\ 2 \\ 6 \\ 0 \\ 1 \end{bmatrix}.$$

**Answer:** 480

**Solution:**
**Step:** The volume is $|\det M|$ with the five vectors as columns.
**Step:** Expand $M = \begin{bmatrix} 2 & 0 & 0 & 0 & 0 \\ 1 & 3 & 5 & 1 & 2 \\ 3 & 0 & -1 & 0 & 6 \\ 0 & 0 & 2 & 4 & 0 \\ 4 & 0 & 0 & 7 & 1 \end{bmatrix}$ along row $1$, which has a single entry $2$ with sign $+$.
**Step:** That leaves $2\begin{vmatrix} 3 & 5 & 1 & 2 \\ 0 & -1 & 0 & 6 \\ 0 & 2 & 4 & 0 \\ 0 & 0 & 7 & 1 \end{vmatrix}$. Its first column is $3,\ 0,\ 0,\ 0$, so expanding down it gives $2\cdot 3\begin{vmatrix} -1 & 0 & 6 \\ 2 & 4 & 0 \\ 0 & 7 & 1 \end{vmatrix}$.
**Step:** By the top row, $\begin{vmatrix} -1 & 0 & 6 \\ 2 & 4 & 0 \\ 0 & 7 & 1 \end{vmatrix} = -1(4 - 0) - 0 + 6(14 - 0) = -4 + 84 = 80$, so $\det M = 6\cdot 80 = 480$.
**Step:** The volume is $|480| = 480$. (By Property III this is also the determinant of the transpose, which has the vectors as rows.)

---

:: id=determinant-properties-17 kp=determinant-properties d=4 section=determinant-properties-sec1
? The determinant of

$$\begin{bmatrix} x & 3 & 1 \\ 0 & 2 & 5 \\ 0 & 0 & x \end{bmatrix}$$

is $18$. Find both possible values of $x$.

**Input:**
**Answer:** 3
**Input:**
**Answer:** -3
**Order:** any

**Solution:**
**Step:** The matrix is upper triangular, so by Property II its determinant is the product of the diagonal entries, even when they contain a letter.
**Step:** The diagonal is $x,\ 2,\ x$, so $\det = x\cdot 2\cdot x = 2x^2$.
**Step:** Set $2x^2 = 18$, which gives $x^2 = 9$.
**Step:** So $x = 3$ or $x = -3$. Both work, because $x$ appears twice and the product depends only on $x^2$.
