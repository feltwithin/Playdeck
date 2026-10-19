:: id=inverse-2x2-01 kp=inverse-2x2 d=4 section=inverse-2x2-sec4
? **From Algebra Midterm WS23/24.** The matrix $A$ has inverse $A^{-1} = \begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix}$. Solve $Ax = \begin{bmatrix} -2 \\ \lambda \end{bmatrix}$, where $\lambda$ is a number. Give each entry of $x$ as an expression in $\lambda$.

**Input:** $x_1 =$
**Answer:** 2+2\lambda
**Input:** $x_2 =$
**Answer:** -6+4\lambda

**Solution:**
**Step:** If $A^{-1}$ is known, we solve $Ax = b$ by multiplying both sides on the left by $A^{-1}$: $A^{-1}(Ax) = (A^{-1}A)x = Ix = x$. So $x = A^{-1}b$, and we never need $A$ itself.
**Step:** Here $b = (-2,\ \lambda)$, and $\lambda$ is just a number that we keep as a symbol. The product $A^{-1}b$ is computed row by row, with each row of $A^{-1}$ taken times the column $b$.
**Step:** Row $1$ is $(-1)(-2) + 2\lambda = 2 + 2\lambda$. Row $2$ is $3(-2) + 4\lambda = -6 + 4\lambda$.
**Step:** So $x = \begin{bmatrix} 2 + 2\lambda \\ -6 + 4\lambda \end{bmatrix}$. As a check, take $\lambda = 0$: then $b = (-2,\ 0)$ and $x = (2,\ -6)$, which is $-2$ times the first column of $A^{-1}$, as it should be.

---

:: id=inverse-2x2-02 kp=inverse-2x2 d=2 section=inverse-2x2-sec4
? **From Algebra Midterm WS23/24.** The matrix $A$ has inverse $A^{-1} = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}$. Solve $Ax = \begin{bmatrix} -15 \\ 10 \end{bmatrix}$.

**Input:** $x_1 =$
**Answer:** -30
**Input:** $x_2 =$
**Answer:** -20

**Solution:**
**Step:** Multiplying $Ax = b$ on the left by $A^{-1}$ gives $x = A^{-1}b$, because $A^{-1}A = I$. Here $b = (-15,\ 10)$.
**Step:** Compute the product row by row: $x_1 = 4(-15) + 3\cdot 10 = -60 + 30 = -30$.
**Step:** The second row gives $x_2 = 2(-15) + 1\cdot 10 = -30 + 10 = -20$, so $x = (-30,\ -20)$. We never needed to find $A$.

---

:: id=inverse-2x2-03 kp=inverse-2x2 d=4 section=inverse-2x2-sec4
? **From Algebra Midterm WS23/24.** The matrix $A$ has inverse $A^{-1} = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}$. Solve $Ax + \begin{bmatrix} -2 \\ 3 \end{bmatrix} = \begin{bmatrix} -4 \\ 6 \end{bmatrix}$.

**Input:** $x_1 =$
**Answer:** 1
**Input:** $x_2 =$
**Answer:** -1

**Solution:**
**Step:** The inverse solves equations of the form $Ax = b$, and this one has an extra term on the left. First move it to the right side by subtracting $(-2,\ 3)$ from both sides.
**Step:** $Ax = \begin{bmatrix} -4 \\ 6 \end{bmatrix} - \begin{bmatrix} -2 \\ 3 \end{bmatrix} = \begin{bmatrix} -2 \\ 3 \end{bmatrix}$. This is the new right-hand side $b$.
**Step:** Multiply on the left by $A^{-1}$: $x = A^{-1}b = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} -2 \\ 3 \end{bmatrix}$.
**Step:** Row $1$ gives $4(-2) + 3\cdot 3 = -8 + 9 = 1$ and row $2$ gives $2(-2) + 1\cdot 3 = -4 + 3 = -1$. So $x = (1,\ -1)$. A common slip is to multiply $A^{-1}$ by $(-4,\ 6)$ and forget the extra term.

---

:: id=inverse-2x2-04 kp=inverse-2x2 d=1 section=inverse-2x2-sec1
? Calculate $Z^{-1}$ for $Z = \begin{bmatrix} 7 & -3 \\ 2 & -1 \end{bmatrix}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & -3 \\ 2 & -7 \end{pmatrix}

**Solution:**
**Step:** For $Z = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the inverse is $Z^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$, provided $ad - bc \ne 0$. Here $a = 7$, $b = -3$, $c = 2$, $d = -1$.
**Step:** The determinant is $\det(Z) = 7(-1) - (-3)(2) = -7 + 6 = -1$, which is not $0$, so the inverse exists.
**Step:** Swap the diagonal entries and change the signs of the others: $\begin{bmatrix} -1 & 3 \\ -2 & 7 \end{bmatrix}$. Dividing by $-1$ flips every sign, so $Z^{-1} = \begin{bmatrix} 1 & -3 \\ 2 & -7 \end{bmatrix}$.

---

:: id=inverse-2x2-05 kp=inverse-2x2 d=2 section=inverse-2x2-sec1
? Calculate $A^{-1}$ for $A = \begin{bmatrix} 6 & 4 \\ 5 & 3 \end{bmatrix}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -\frac{3}{2} & 2 \\ \frac{5}{2} & -3 \end{pmatrix}

**Solution:**
**Step:** The inverse of $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ is $\dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. Here $a = 6$, $b = 4$, $c = 5$, $d = 3$.
**Step:** The determinant is $\det(A) = 6\cdot 3 - 4\cdot 5 = 18 - 20 = -2$. It is not $0$, so $A$ is invertible.
**Step:** Swap the diagonal entries and change the signs of the others: $\begin{bmatrix} 3 & -4 \\ -5 & 6 \end{bmatrix}$.
**Step:** Divide every entry by $-2$: $A^{-1} = \begin{bmatrix} -\tfrac32 & 2 \\ \tfrac52 & -3 \end{bmatrix}$. Check the first entry of $AA^{-1}$: $6\left(-\tfrac32\right) + 4\left(\tfrac52\right) = -9 + 10 = 1$.

---

:: id=inverse-2x2-06 kp=inverse-2x2 d=3 section=inverse-2x2-sec1
? Calculate $B^{-1}$ for $B = \begin{bmatrix} 3 & -6 \\ -2 & 5 \end{bmatrix}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{5}{3} & 2 \\ \frac{2}{3} & 1 \end{pmatrix}

**Solution:**
**Step:** The $2\times 2$ inverse formula is $B^{-1} = \dfrac{1}{\det(B)}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ for $B = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Here $a = 3$, $b = -6$, $c = -2$, $d = 5$.
**Step:** The determinant is $\det(B) = 3\cdot 5 - (-6)(-2) = 15 - 12 = 3$. The two minus signs in the product $(-6)(-2)$ give $+12$, which is subtracted.
**Step:** Swap the diagonal entries and change the signs of $b$ and $c$. The off-diagonal entries are $-b = 6$ and $-c = 2$, so the swapped matrix is $\begin{bmatrix} 5 & 6 \\ 2 & 3 \end{bmatrix}$.
**Step:** Divide by $3$: $B^{-1} = \begin{bmatrix} \tfrac53 & 2 \\ \tfrac23 & 1 \end{bmatrix}$. Check the second row of $BB^{-1}$ against the first column: $-2\cdot\tfrac53 + 5\cdot\tfrac23 = \tfrac{-10 + 10}{3} = 0$.

---

:: id=inverse-2x2-07 kp=inverse-2x2 d=1 section=inverse-2x2-sec2
? Which of the matrices below are singular?

$$A = \begin{bmatrix} 0 & 3 \\ 3 & 0 \end{bmatrix}, \quad B = \begin{bmatrix} 5 \\ 2 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $C$ only
4. $A$ and $C$ only
5. $B$ and $C$ only

**Correct:** 3

**Solution:**
**Step:** A square matrix is singular when it has no inverse, which for a $2\times 2$ matrix means $\det = 0$. A matrix that is not square is not called singular.
**Step:** $A$ is square with $\det(A) = 0\cdot 0 - 3\cdot 3 = -9 \ne 0$, so $A$ is invertible. $B$ is $2\times 1$, so it is not square and not singular, even though it has no inverse.
**Step:** $C$ is square with $\det(C) = 2\cdot 0 - 0\cdot 0 = 0$, so $C$ is singular. Only $C$ is singular, option 3.

---

:: id=inverse-2x2-08 kp=inverse-2x2 d=1 section=inverse-2x2-sec2
? Which of the matrices below do not have an inverse?

$$A = \begin{bmatrix} 2 & 3 \\ 4 & 6 \end{bmatrix}, \quad B = \begin{bmatrix} 1 & -1 \\ 2 & 3 \end{bmatrix}, \quad C = \begin{bmatrix} 3 & 1 \\ 6 & 2 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $C$ only
4. $A$ and $C$ only
5. $A$, $B$ and $C$

**Correct:** 4

**Solution:**
**Step:** A $2\times 2$ matrix has an inverse exactly when its determinant is not $0$. All three matrices are square, so we only need the three determinants.
**Step:** $\det(A) = 2\cdot 6 - 3\cdot 4 = 0$, so $A$ has no inverse. $\det(B) = 1\cdot 3 - (-1)\cdot 2 = 5 \ne 0$, so $B$ has an inverse.
**Step:** $\det(C) = 3\cdot 2 - 1\cdot 6 = 0$, so $C$ has no inverse. The matrices with no inverse are $A$ and $C$, option 4. In each case the second row is a multiple of the first row, which is a quick way to spot a zero determinant.

---

:: id=inverse-2x2-09 kp=inverse-2x2 d=2 section=inverse-2x2-sec3
? The matrix $A = \begin{bmatrix} 2k & 6 \\ 3 & k \end{bmatrix}$ is singular for exactly two values of $k$. Enter them, one per box.

**Input:** $k =$
**Answer:** 3
**Input:** $k =$
**Answer:** -3
**Order:** any

**Solution:**
**Step:** A square matrix is singular exactly when its determinant is $0$, so we compute $\det(A)$ and set it equal to $0$.
**Step:** $\det(A) = 2k\cdot k - 6\cdot 3 = 2k^2 - 18$.
**Step:** Setting $2k^2 - 18 = 0$ gives $k^2 = 9$, so $k = 3$ or $k = -3$.
**Step:** Check $k = 3$: $A = \begin{bmatrix} 6 & 6 \\ 3 & 3 \end{bmatrix}$, whose rows are proportional, and $\det(A) = 18 - 18 = 0$.

---

:: id=inverse-2x2-10 kp=inverse-2x2 d=1 section=inverse-2x2-sec3
? The matrix $A = \begin{bmatrix} k+1 & 6 \\ 1 & 2 \end{bmatrix}$ is singular. Find the value of $k$.

**Input:** $k =$
**Answer:** 2

**Solution:**
**Step:** $A$ is singular exactly when $\det(A) = 0$, so we compute the determinant and solve for $k$.
**Step:** $\det(A) = (k+1)\cdot 2 - 6\cdot 1 = 2k + 2 - 6 = 2k - 4$.
**Step:** Setting $2k - 4 = 0$ gives $k = 2$. Check: $A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}$ has $\det(A) = 6 - 6 = 0$.
