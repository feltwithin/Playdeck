:: id=solving-with-inverses-01 kp=solve-given-inverse d=1 section=solve-given-inverse-sec1
? Consider the system
$$\begin{cases} x + 2y + z = 3 \\ x + 3y + 2z = 5 \\ y + 2z = 5 \end{cases}$$
The coefficient matrix $A$ of this system has inverse
$$A^{-1} = \begin{bmatrix} 4 & -3 & 1 \\ -2 & 2 & -1 \\ 1 & -1 & 1 \end{bmatrix}.$$
Given that the solution $(x, y, z)$ is unique, find $x + y + z$.

**Answer:** 4

**Solution:**
**Step:** A system of three equations can be written $A\mathbf{x} = \mathbf{b}$ with $\mathbf{x} = (x, y, z)^T$. If $A$ is invertible, multiplying both sides on the left by $A^{-1}$ gives $\mathbf{x} = A^{-1}\mathbf{b}$. Here $\mathbf{b} = (3, 5, 5)^T$, the column of constants.
**Step:** Each unknown is a row of $A^{-1}$ dotted with $\mathbf{b}$: $x = 4\cdot 3 - 3\cdot 5 + 1\cdot 5 = 2$, $y = -2\cdot 3 + 2\cdot 5 - 1\cdot 5 = -1$ and $z = 1\cdot 3 - 1\cdot 5 + 1\cdot 5 = 3$.
**Step:** The question asks for the sum: $x + y + z = 2 - 1 + 3 = 4$. Check in the first equation: $2 + 2(-1) + 3 = 3$ ✓.

---

:: id=solving-with-inverses-02 kp=solve-given-inverse d=1 section=solve-given-inverse-sec1
? Consider the system
$$\begin{cases} x + 2y = 7 \\ 2x + y + z = 3 \\ y + 2z = -1 \end{cases}$$
The coefficient matrix $A$ of this system has inverse
$$A^{-1} = -\frac17\begin{bmatrix} 1 & -4 & 2 \\ -4 & 2 & -1 \\ 2 & -1 & -3 \end{bmatrix}.$$
Given that the solution $(x, y, z)$ is unique, find $x + y + z$.

**Answer:** 2

**Solution:**
**Step:** In matrix form the system is $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (7, 3, -1)^T$. Because $A$ is invertible, the unique solution is $\mathbf{x} = A^{-1}\mathbf{b}$.
**Step:** The factor $-\tfrac17$ can wait until the end. Multiply the integer matrix by $\mathbf{b}$: the rows give $7 - 12 - 2 = -7$, then $-28 + 6 + 1 = -21$, then $14 - 3 + 3 = 14$.
**Step:** Multiplying $(-7, -21, 14)^T$ by $-\tfrac17$ gives $\mathbf{x} = (1, 3, -2)^T$. So $x + y + z = 1 + 3 - 2 = 2$. Check in the second equation: $2(1) + 3 + (-2) = 3$ ✓.

---

:: id=solving-with-inverses-03 kp=solve-given-inverse d=1 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(a).** The matrix
$$A_1 = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$$
has inverse
$$A_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}.$$
Solve $A_1\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -1 \\ -4 \\ 7 \end{pmatrix}

**Solution:**
**Step:** For an invertible matrix, $A_1\mathbf{x} = \mathbf{b}$ has the single solution $\mathbf{x} = A_1^{-1}\mathbf{b}$, found by multiplying both sides on the left by the inverse.
**Step:** Dot each row of $A_1^{-1}$ with $\mathbf{b} = (-1, 2, 7)$. Row 1 is $(1, 0, 0)$, which picks out the first entry: $-1$. Row 2 gives $-1\cdot(-1) + 1\cdot 2 - 1\cdot 7 = 1 + 2 - 7 = -4$. Row 3 is $(0, 0, 1)$, which picks out the last entry: $7$.
**Step:** So $\mathbf{x} = (-1, -4, 7)^T$. Check in the second row of $A_1$: $-1 + (-4) + 7 = 2$ ✓.

---

:: id=solving-with-inverses-04 kp=solve-given-inverse d=2 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(b).** The matrix
$$A_2 = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}$$
has inverse
$$A_2^{-1} = \frac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}.$$
Solve $A_2\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 2 \\ 5 \\ 6 \end{pmatrix}

**Solution:**
**Step:** Since $A_2$ is invertible, $A_2\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A_2^{-1}\mathbf{b}$.
**Step:** Multiply the integer matrix by $\mathbf{b} = (-1, 2, 7)$ first and apply the factor $\tfrac14$ last. Row 1: $3(-1) + 2(2) + 1(7) = 8$. Row 2: $2(-1) + 4(2) + 2(7) = 20$. Row 3: $1(-1) + 2(2) + 3(7) = 24$.
**Step:** Multiplying $(8, 20, 24)$ by $\tfrac14$ gives $\mathbf{x} = (2, 5, 6)^T$. Check in the first row of $A_2$: $2(2) - 5 + 0 = -1$ ✓.

---

:: id=solving-with-inverses-05 kp=solve-given-inverse d=2 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(c).** The matrix
$$A_3 = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 3 \end{bmatrix}$$
has inverse
$$A_3^{-1} = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix}.$$
Solve $A_3\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -4 \\ -2 \\ 5 \end{pmatrix}

**Solution:**
**Step:** $A_3$ is invertible, so the system $A_3\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A_3^{-1}\mathbf{b}$.
**Step:** Dot each row of $A_3^{-1}$ with $\mathbf{b} = (-1, 2, 7)$. Row 1: $2(-1) - 1(2) + 0 = -4$. Row 2: $-1(-1) + 2(2) - 1(7) = 1 + 4 - 7 = -2$. Row 3: $0 - 1(2) + 1(7) = 5$.
**Step:** So $\mathbf{x} = (-4, -2, 5)^T$. Check in the third row of $A_3$: $-4 + 2(-2) + 3(5) = -4 - 4 + 15 = 7$ ✓.

---

:: id=solving-with-inverses-06 kp=solve-given-inverse d=2 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(d).** The matrix
$$A_4 = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$$
has inverse
$$A_4^{-1} = \begin{bmatrix} 0 & -1 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}.$$
Solve $A_4\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 5 \\ 3 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The matrix $A_4$ is invertible, so $A_4\mathbf{x} = \mathbf{b}$ is solved by $\mathbf{x} = A_4^{-1}\mathbf{b}$.
**Step:** Dot each row of $A_4^{-1}$ with $\mathbf{b} = (-1, 2, 7)$. Row 1: $0 - 1(2) + 1(7) = 5$. Row 2: $-1(-1) + 1(2) + 0 = 3$. Row 3: $1(-1) + 0 + 0 = -1$.
**Step:** So $\mathbf{x} = (5, 3, -1)^T$. Check in the first row of $A_4$, which reads $z = -1$ ✓, and in the second row: $y + z = 3 - 1 = 2$ ✓.

---

:: id=solving-with-inverses-07 kp=solve-given-inverse d=4 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(e).** The matrix
$$A_5 = \begin{bmatrix} \sqrt2 & 3\sqrt2 & 0 \\ -4\sqrt2 & \sqrt2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$
has inverse
$$A_5^{-1} = \begin{bmatrix} \dfrac{\sqrt2}{26} & -\dfrac{3\sqrt2}{26} & 0 \\ \dfrac{2\sqrt2}{13} & \dfrac{\sqrt2}{26} & 0 \\ 0 & 0 & 1 \end{bmatrix}.$$
Solve $A_5\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -\frac{7\sqrt{2}}{26} \\ -\frac{\sqrt{2}}{13} \\ 7 \end{pmatrix}

**Solution:**
**Step:** Since $A_5$ is invertible, $A_5\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A_5^{-1}\mathbf{b}$. The matrix is block diagonal: a $2\times 2$ block in the first two rows and columns, and the entry $1$ alone, so $z$ is separate from $x$ and $y$.
**Step:** Row 3 of $A_5^{-1}$ is $(0, 0, 1)$, so $z = 7$, the third entry of $\mathbf{b}$.
**Step:** Row 1: $x = \dfrac{\sqrt2}{26}(-1) - \dfrac{3\sqrt2}{26}(2) = \dfrac{-\sqrt2 - 6\sqrt2}{26} = -\dfrac{7\sqrt2}{26}$. The common factor $\sqrt2$ is kept, and only the rational numbers in front of it are combined.
**Step:** Row 2: $y = \dfrac{2\sqrt2}{13}(-1) + \dfrac{\sqrt2}{26}(2) = \dfrac{-4\sqrt2 + 2\sqrt2}{26} = -\dfrac{2\sqrt2}{26} = -\dfrac{\sqrt2}{13}$.
**Step:** So $\mathbf{x} = \left(-\tfrac{7\sqrt2}{26},\ -\tfrac{\sqrt2}{13},\ 7\right)^T$. Check in the first row of $A_5$: $\sqrt2\left(-\tfrac{7\sqrt2}{26}\right) + 3\sqrt2\left(-\tfrac{\sqrt2}{13}\right) = -\tfrac{14}{26} - \tfrac{6}{13} = -\tfrac{7}{13} - \tfrac{6}{13} = -1$ ✓.

---

:: id=solving-with-inverses-08 kp=solve-given-inverse d=3 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #19(f).** The matrix
$$A_6 = \begin{bmatrix} \tfrac15 & \tfrac15 & -\tfrac25 \\ \tfrac15 & \tfrac15 & \tfrac1{10} \\ \tfrac15 & -\tfrac45 & \tfrac1{10} \end{bmatrix}$$
has inverse
$$A_6^{-1} = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & -1 \\ -2 & 2 & 0 \end{bmatrix}.$$
Solve $A_6\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (-1, 2, 7)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 12 \\ -5 \\ 6 \end{pmatrix}

**Solution:**
**Step:** Here the matrix has fractions but its inverse has whole numbers, which is a gift: $A_6\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A_6^{-1}\mathbf{b}$ and we never need to touch $A_6$ itself.
**Step:** Dot each row of $A_6^{-1}$ with $\mathbf{b} = (-1, 2, 7)$. Row 1: $1(-1) + 3(2) + 1(7) = 12$. Row 2: $0 + 1(2) - 1(7) = -5$. Row 3: $-2(-1) + 2(2) + 0 = 6$.
**Step:** So $\mathbf{x} = (12, -5, 6)^T$.
**Step:** Check in the first row of $A_6$: $\tfrac15(12) + \tfrac15(-5) - \tfrac25(6) = \tfrac{12 - 5 - 12}{5} = -1$ ✓.

---

:: id=solving-with-inverses-09 kp=solve-given-inverse d=2 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Matrices" #20.** The matrix
$$A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ -1 & 0 & 2 \end{bmatrix}$$
has inverse
$$A^{-1} = \begin{bmatrix} 4 & -2 & 1 \\ -5 & 3 & -2 \\ 2 & -1 & 1 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (1, 2, 3)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 3 \\ -5 \\ 3 \end{pmatrix}

**Solution:**
**Step:** $A$ is invertible, so $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$.
**Step:** Dot each row of $A^{-1}$ with $\mathbf{b} = (1, 2, 3)$. Row 1: $4 - 4 + 3 = 3$. Row 2: $-5 + 6 - 6 = -5$. Row 3: $2 - 2 + 3 = 3$.
**Step:** So $\mathbf{x} = (3, -5, 3)^T$. Check in the third row of $A$: $-3 + 0 + 2(3) = 3$ ✓.

---

:: id=solving-with-inverses-10 kp=solve-given-inverse d=2 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #74.** The matrix
$$A = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}$$
has inverse
$$A^{-1} = \frac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (0, 1, 2)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}

**Solution:**
**Step:** $A$ is invertible, so $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$.
**Step:** Multiply the integer matrix by $\mathbf{b} = (0, 1, 2)$ first and apply the factor $\tfrac14$ at the end. Row 1: $0 + 2 + 2 = 4$. Row 2: $0 + 4 + 4 = 8$. Row 3: $0 + 2 + 6 = 8$.
**Step:** Multiplying $(4, 8, 8)$ by $\tfrac14$ gives $\mathbf{x} = (1, 2, 2)^T$. Check in the second row of $A$: $-1 + 4 - 2 = 1$ ✓.

---

:: id=solving-with-inverses-11 kp=solve-given-inverse d=4 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Matrices" #25(b).** The matrix
$$A = \begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}$$
has inverse
$$A^{-1} = \frac15\begin{bmatrix} 4 & 3 & 2 & 1 \\ 3 & 6 & 4 & 2 \\ 2 & 4 & 6 & 3 \\ 1 & 2 & 3 & 4 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (3, 0, 3, 0)^T$.

Enter the solution as a column vector $(x_1, x_2, x_3, x_4)$.

**Answer:** \begin{pmatrix} \frac{18}{5} \\ \frac{21}{5} \\ \frac{24}{5} \\ \frac{12}{5} \end{pmatrix}

**Solution:**
**Step:** $A$ is a $4\times 4$ invertible matrix, and the method does not change with the size: $A\mathbf{x} = \mathbf{b}$ has the unique solution $\mathbf{x} = A^{-1}\mathbf{b}$.
**Step:** Multiply the integer matrix by $\mathbf{b} = (3, 0, 3, 0)$ first. Row 1: $12 + 0 + 6 + 0 = 18$. Row 2: $9 + 0 + 12 + 0 = 21$. Row 3: $6 + 0 + 18 + 0 = 24$. Row 4: $3 + 0 + 9 + 0 = 12$.
**Step:** The factor $\tfrac15$ gives $\mathbf{x} = \left(\tfrac{18}{5}, \tfrac{21}{5}, \tfrac{24}{5}, \tfrac{12}{5}\right)^T$. Notice that the zeros in $\mathbf{b}$ made the dot products shorter.
**Step:** Check in the first row of $A$: $2\cdot\tfrac{18}{5} - \tfrac{21}{5} = \tfrac{15}{5} = 3$ ✓, and in the last row: $-\tfrac{24}{5} + 2\cdot\tfrac{12}{5} = 0$ ✓.

---

:: id=solving-with-inverses-12 kp=solve-given-inverse d=4 section=solve-given-inverse-sec1
? **From Algebra Exercise Sheet "Matrices" #25(c).** The matrix
$$A = \begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}$$
has inverse
$$A^{-1} = \frac15\begin{bmatrix} 4 & 3 & 2 & 1 \\ 3 & 6 & 4 & 2 \\ 2 & 4 & 6 & 3 \\ 1 & 2 & 3 & 4 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (10, 5, -5, -5)^T$.

Enter the solution as a column vector $(x_1, x_2, x_3, x_4)$.

**Answer:** \begin{pmatrix} 8 \\ 6 \\ -1 \\ -3 \end{pmatrix}

**Solution:**
**Step:** The matrix is the same as in the previous exercise, so the same inverse works. For a new right-hand side $\mathbf{b}$ we only recompute the product $\mathbf{x} = A^{-1}\mathbf{b}$, which is a real saving over redoing elimination.
**Step:** Multiply the integer matrix by $\mathbf{b} = (10, 5, -5, -5)$ first. Row 1: $40 + 15 - 10 - 5 = 40$. Row 2: $30 + 30 - 20 - 10 = 30$. Row 3: $20 + 20 - 30 - 15 = -5$. Row 4: $10 + 10 - 15 - 20 = -15$.
**Step:** Applying the factor $\tfrac15$ gives $\mathbf{x} = (8, 6, -1, -3)^T$.
**Step:** Check in the last row of $A$: $-x_3 + 2x_4 = 1 - 6 = -5$ ✓, and in the second row: $-8 + 12 + 1 = 5$ ✓.
