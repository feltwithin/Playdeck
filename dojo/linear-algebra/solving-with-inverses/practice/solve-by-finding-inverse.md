:: id=solving-with-inverses-13 kp=solve-by-finding-inverse d=2 section=solve-by-finding-inverse-sec2
? Solve the system by finding the inverse of the coefficient matrix:
$$\begin{cases} y + x = 4 - z \\ 3z + x = 9 - 2y \\ 2z + 1 = 8 - x - y \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}

**Solution:**
**Step:** First put the system in the form $A\mathbf{x} = \mathbf{b}$: unknowns in the order $x, y, z$ on the left, numbers on the right, equations in the given order. The equations become $x + y + z = 4$, then $x + 2y + 3z = 9$, then $x + y + 2z = 7$. So $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 1 & 1 & 2 \end{bmatrix}$ and $\mathbf{b} = (4, 9, 7)^T$.
**Step:** To find $A^{-1} = \tfrac{1}{\det(A)}C^T$, start with the determinant: $\det(A) = 1(4-3) - 1(2-3) + 1(1-2) = 1 + 1 - 1 = 1$. It is not $0$, so $A$ is invertible.
**Step:** The matrix of minors is $\begin{bmatrix} 1 & -1 & -1 \\ 1 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}$, so the matrix of cofactors (with the checkerboard signs) is $C = \begin{bmatrix} 1 & 1 & -1 \\ -1 & 1 & 0 \\ 1 & -2 & 1 \end{bmatrix}$. Since $\det(A) = 1$, the inverse is just the transpose:
$$A^{-1} = \begin{bmatrix} 1 & -1 & 1 \\ 1 & 1 & -2 \\ -1 & 0 & 1 \end{bmatrix}.$$
**Step:** Now $\mathbf{x} = A^{-1}\mathbf{b}$. Row 1: $4 - 9 + 7 = 2$. Row 2: $4 + 9 - 14 = -1$. Row 3: $-4 + 0 + 7 = 3$.
**Step:** So $x = 2$, $y = -1$, $z = 3$. Check in the original third equation: $2(3) + 1 = 7$ and $8 - 2 + 1 = 7$ ✓.

---

:: id=solving-with-inverses-14 kp=solve-by-finding-inverse d=3 section=solve-by-finding-inverse-sec2
? Solve the system by finding the inverse of the coefficient matrix:
$$\begin{cases} y + x + 1 = 3 \\ z = -1 - y \\ 2z + x - 4 = 2 \end{cases}$$
Find $x + y + z$.

**Answer:** 3

**Solution:**
**Step:** Tidy the system into the form $A\mathbf{x} = \mathbf{b}$, with the unknowns in the order $x, y, z$ and numbers on the right: $x + y = 2$, then $y + z = -1$, then $x + 2z = 6$. A missing unknown gets the coefficient $0$, so $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 2 \end{bmatrix}$ and $\mathbf{b} = (2, -1, 6)^T$.
**Step:** The solution is $\mathbf{x} = A^{-1}\mathbf{b}$ with $A^{-1} = \tfrac{1}{\det(A)}C^T$. The determinant, expanding along the top row, is $\det(A) = 1(2 - 0) - 1(0 - 1) + 0 = 3$, so the inverse exists.
**Step:** The matrix of minors is $\begin{bmatrix} 2 & -1 & -1 \\ 2 & 2 & -1 \\ 1 & 1 & 1 \end{bmatrix}$ and the matrix of cofactors is $C = \begin{bmatrix} 2 & 1 & -1 \\ -2 & 2 & 1 \\ 1 & -1 & 1 \end{bmatrix}$. Transposing and dividing by $3$ gives
$$A^{-1} = \frac13\begin{bmatrix} 2 & -2 & 1 \\ 1 & 2 & -1 \\ -1 & 1 & 1 \end{bmatrix}.$$
**Step:** Multiply by $\mathbf{b}$: the integer matrix gives $(4 + 2 + 6,\ 2 - 2 - 6,\ -2 - 1 + 6) = (12, -6, 3)$, and the factor $\tfrac13$ gives $\mathbf{x} = (4, -2, 1)^T$.
**Step:** The question asks for the sum: $x + y + z = 4 - 2 + 1 = 3$. Check in the third original equation: $2(1) + 4 - 4 = 2$ ✓.

---

:: id=solving-with-inverses-15 kp=solve-by-finding-inverse d=4 section=solve-by-finding-inverse-sec2
? **From Algebra Final Exam WS20/21 Q4(c).** Let
$$A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 1 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (1, 2, 1)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} \frac{1}{20} \\ \frac{7}{10} \\ \frac{1}{10} \end{pmatrix}

**Solution:**
**Step:** If $A$ is invertible, the unique solution of $A\mathbf{x} = \mathbf{b}$ is $\mathbf{x} = A^{-1}\mathbf{b}$, and the cofactor method gives $A^{-1} = \tfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = 2(3+1) - 1(0+4) + 2(0-12) = 8 - 4 - 24 = -20$, so $A$ is invertible.
**Step:** The matrix of minors is $\begin{bmatrix} 4 & 4 & -12 \\ -1 & -6 & -2 \\ -7 & -2 & 6 \end{bmatrix}$. Applying the checkerboard signs gives $C = \begin{bmatrix} 4 & -4 & -12 \\ 1 & -6 & 2 \\ -7 & 2 & 6 \end{bmatrix}$, and transposing gives $C^T = \begin{bmatrix} 4 & 1 & -7 \\ -4 & -6 & 2 \\ -12 & 2 & 6 \end{bmatrix}$.
**Step:** So $A^{-1} = -\tfrac{1}{20}C^T$. Multiply $C^T$ by $\mathbf{b} = (1, 2, 1)$ first: Row 1: $4 + 2 - 7 = -1$. Row 2: $-4 - 12 + 2 = -14$. Row 3: $-12 + 4 + 6 = -2$.
**Step:** Multiplying $(-1, -14, -2)$ by $-\tfrac{1}{20}$ gives $\mathbf{x} = \left(\tfrac{1}{20}, \tfrac{14}{20}, \tfrac{2}{20}\right)^T = \left(\tfrac{1}{20}, \tfrac{7}{10}, \tfrac{1}{10}\right)^T$.
**Step:** Check in the second row of $A$: $3\cdot\tfrac{7}{10} - \tfrac{1}{10} = \tfrac{20}{10} = 2$ ✓.

---

:: id=solving-with-inverses-16 kp=solve-by-finding-inverse d=2 section=solve-by-finding-inverse-sec2
? **From Algebra Exercise Sheet "Matrices" #26(a).** Find the inverse of
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{3}{4} & \frac{5}{12} & \frac{1}{12} \\ \frac{1}{2} & -\frac{1}{6} & \frac{1}{6} \\ \frac{3}{4} & -\frac{1}{12} & -\frac{5}{12} \end{pmatrix}

**Solution:**
**Step:** We use $A^{-1} = \tfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = 1(-3 - 6) - 2(-4 - 2) + 1(12 - 3) = -9 + 12 + 9 = 12$. This is not $0$, so the inverse exists.
**Step:** The matrix of minors is $\begin{bmatrix} -9 & -6 & 9 \\ -5 & -2 & 1 \\ 1 & -2 & -5 \end{bmatrix}$, and the checkerboard signs turn it into $C = \begin{bmatrix} -9 & 6 & 9 \\ 5 & -2 & -1 \\ 1 & 2 & -5 \end{bmatrix}$.
**Step:** Transpose and divide by $12$:
$$A^{-1} = \frac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}.$$
Simplifying each entry gives the matrix shown. Check one entry of $AA^{-1}$: row 1 of $A$ times column 1 of $12A^{-1}$ is $-9 + 12 + 9 = 12$, which divided by $12$ is $1$ ✓.

---

:: id=solving-with-inverses-17 kp=solve-by-finding-inverse d=3 section=solve-by-finding-inverse-sec2
? **From Algebra Exercise Sheet "Matrices" #26(a).** Find the inverse of
$$B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix}.$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{5}{6} & \frac{1}{6} & \frac{1}{6} \\ \frac{1}{6} & -\frac{1}{3} & \frac{1}{6} \\ \frac{1}{2} & \frac{1}{6} & -\frac{1}{6} \end{pmatrix}

**Solution:**
**Step:** We use $B^{-1} = \tfrac{1}{\det(B)}C^T$. Expanding along the top row, $\det(B) = 1(18 - 48) - 2(36 - 42) + 3(32 - 14) = -30 + 12 + 54 = 36$, so the inverse exists.
**Step:** The matrix of minors is $\begin{bmatrix} -30 & -6 & 18 \\ -6 & -12 & -6 \\ 6 & -6 & -6 \end{bmatrix}$. With the checkerboard signs, the matrix of cofactors is $C = \begin{bmatrix} -30 & 6 & 18 \\ 6 & -12 & 6 \\ 6 & 6 & -6 \end{bmatrix}$.
**Step:** Transpose, then divide by $36$. All the entries of $C^T$ are multiples of $6$, so we can take that out:
$$B^{-1} = \frac{1}{36}\begin{bmatrix} -30 & 6 & 6 \\ 6 & -12 & 6 \\ 18 & 6 & -6 \end{bmatrix} = \frac16\begin{bmatrix} -5 & 1 & 1 \\ 1 & -2 & 1 \\ 3 & 1 & -1 \end{bmatrix}.$$
**Step:** Check one entry of $BB^{-1}$: row 1 of $B$ times column 1 of $6B^{-1}$ is $-5 + 2 + 9 = 6$, which divided by $6$ is $1$ ✓.

---

:: id=solving-with-inverses-18 kp=solve-by-finding-inverse d=4 section=solve-by-finding-inverse-sec2
? **From Algebra Midterm WS23/24** (in the exam the last entry of $\mathbf{b}$ was a digit from your student ID; here it is $4$). Let
$$A = \begin{bmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{bmatrix}.$$
Solve $A\mathbf{x} = \mathbf{b}$ for $\mathbf{b} = (1, 2, 4)^T$.

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} -\frac{11}{4} \\ -\frac{9}{2} \\ -\frac{17}{4} \end{pmatrix}

**Solution:**
**Step:** If $A$ is invertible, the unique solution is $\mathbf{x} = A^{-1}\mathbf{b}$, with $A^{-1} = \tfrac{1}{\det(A)}C^T$. Expanding along the top row, $\det(A) = -2(4 - 1) - 1(-2 - 0) + 0 = -6 + 2 = -4$, so $A$ is invertible.
**Step:** The matrix of minors is $\begin{bmatrix} 3 & -2 & 1 \\ -2 & 4 & -2 \\ 1 & -2 & 3 \end{bmatrix}$, so with the checkerboard signs $C = \begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$. This matrix equals its own transpose, because $A$ is symmetric. So $A^{-1} = -\tfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$.
**Step:** Multiply the integer matrix by $\mathbf{b} = (1, 2, 4)$ first. Row 1: $3 + 4 + 4 = 11$. Row 2: $2 + 8 + 8 = 18$. Row 3: $1 + 4 + 12 = 17$.
**Step:** Multiplying $(11, 18, 17)$ by $-\tfrac14$ gives $\mathbf{x} = \left(-\tfrac{11}{4}, -\tfrac{18}{4}, -\tfrac{17}{4}\right)^T = \left(-\tfrac{11}{4}, -\tfrac92, -\tfrac{17}{4}\right)^T$.
**Step:** Check in the first row of $A$: $-2\left(-\tfrac{11}{4}\right) + \left(-\tfrac{9}{2}\right) = \tfrac{11}{2} - \tfrac{9}{2} = 1$ ✓.

---

:: id=solving-with-inverses-19 kp=solve-by-finding-inverse d=3 section=solve-by-finding-inverse-sec2
? **From Algebra Midterm WS23/24.** Let
$$A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 1 \end{bmatrix}$$
and let $(x, y, z)$ satisfy $A\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 1 \\ 3 \\ 1 \end{bmatrix}$. Find $y$.

**Answer:** 1

**Solution:**
**Step:** The system is $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (1, 3, 1)^T$, so $\mathbf{x} = A^{-1}\mathbf{b}$ whenever $A$ is invertible. Expanding along the top row, $\det(A) = 2(3 + 1) - 1(0 + 4) + 2(0 - 12) = -20$, so it is.
**Step:** The matrix of cofactors is $C = \begin{bmatrix} 4 & -4 & -12 \\ 1 & -6 & 2 \\ -7 & 2 & 6 \end{bmatrix}$, so $A^{-1} = -\tfrac{1}{20}C^T$ with $C^T = \begin{bmatrix} 4 & 1 & -7 \\ -4 & -6 & 2 \\ -12 & 2 & 6 \end{bmatrix}$.
**Step:** We need only the second unknown $y$, which is row 2 of $A^{-1}$ dotted with $\mathbf{b}$, so there is no need to compute the other two rows: $y = -\tfrac{1}{20}\left((-4)(1) + (-6)(3) + 2(1)\right) = -\tfrac{1}{20}(-20) = 1$.
**Step:** Check: the full solution turns out to be $(0, 1, 0)$, and indeed $A(0, 1, 0)^T$ is the second column of $A$, which is $(1, 3, 1)^T = \mathbf{b}$ ✓.

---

:: id=solving-with-inverses-20 kp=solve-by-finding-inverse d=2 section=solve-by-finding-inverse-sec2
? Solve the system by finding the inverse of the coefficient matrix:
$$\begin{cases} 2x + y = 0 \\ z + y - 1 = 0 \\ 4 - z = x \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Tidy the system into $A\mathbf{x} = \mathbf{b}$: the equations are $2x + y = 0$, then $y + z = 1$, then $x + z = 4$. With the missing unknowns written as $0$, $A = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{bmatrix}$ and $\mathbf{b} = (0, 1, 4)^T$.
**Step:** The determinant, expanding along the top row, is $\det(A) = 2(1 - 0) - 1(0 - 1) + 0 = 3$. The matrix of cofactors is $C = \begin{bmatrix} 1 & 1 & -1 \\ -1 & 2 & 1 \\ 1 & -2 & 2 \end{bmatrix}$, so $A^{-1} = \tfrac13C^T = \tfrac13\begin{bmatrix} 1 & -1 & 1 \\ 1 & 2 & -2 \\ -1 & 1 & 2 \end{bmatrix}$.
**Step:** Multiply the integer matrix by $\mathbf{b} = (0, 1, 4)$: Row 1: $0 - 1 + 4 = 3$. Row 2: $0 + 2 - 8 = -6$. Row 3: $0 + 1 + 8 = 9$. Then the factor $\tfrac13$ gives $\mathbf{x} = (1, -2, 3)^T$.
**Step:** Check in the third original equation: $4 - z = 4 - 3 = 1 = x$ ✓.

---

:: id=solving-with-inverses-21 kp=solve-by-finding-inverse d=3 section=solve-by-finding-inverse-sec2
? Consider the system
$$\begin{cases} x + y + z = 1 \\ x + 2y + 3z = 2 \\ 2x + 3y + 4z = 3 \end{cases}$$
A student wants to solve it as $\mathbf{x} = A^{-1}\mathbf{b}$. What is true?

1. $\det(A) = 0$, so $A^{-1}$ does not exist and this method cannot be used.
2. $\det(A) = 0$, so $A^{-1}$ exists but has fractions in it.
3. $\det(A) \ne 0$, so the method works and gives a unique solution.
4. $\det(A) = 0$, so the system has no solution at all.
5. The method fails because the system has more unknowns than equations.

**Correct:** 1

**Solution:**
**Step:** The method needs $A^{-1}$, and $A^{-1}$ exists only when $\det(A) \ne 0$. So the first job is to compute the determinant of $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ 2 & 3 & 4 \end{bmatrix}$.
**Step:** Row 3 equals row 1 plus row 2, since $(1,1,1) + (1,2,3) = (2,3,4)$. A matrix with a row that is a combination of the others has determinant $0$. Direct expansion agrees: $\det(A) = 1(8 - 9) - 1(4 - 6) + 1(3 - 4) = -1 + 2 - 1 = 0$.
**Step:** So $A$ is not invertible and the method cannot be used. This is option 1.
**Step:** The other options fail. Option 2 is false, because a matrix with zero determinant has no inverse at all. Option 3 contradicts the determinant. Option 4 is also false: a zero determinant means the system has either no solution or infinitely many, and here the third equation is the sum of the first two, so it is consistent with infinitely many. Option 5 is false: there are three equations and three unknowns.

---

:: id=solving-with-inverses-22 kp=solve-by-finding-inverse d=4 section=solve-by-finding-inverse-sec2
? Solve the system by finding the inverse of the coefficient matrix:
$$\begin{cases} 3y + x = 2 - 2z \\ y - z = 4 - 2x \\ 3z + x + 3 = y \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 1 \\ 1 \\ -1 \end{pmatrix}

**Solution:**
**Step:** Tidy the system into $A\mathbf{x} = \mathbf{b}$ with the unknowns in the order $x, y, z$: the equations are $x + 3y + 2z = 2$, then $2x + y - z = 4$, then $x - y + 3z = -3$. So $A = \begin{bmatrix} 1 & 3 & 2 \\ 2 & 1 & -1 \\ 1 & -1 & 3 \end{bmatrix}$ and $\mathbf{b} = (2, 4, -3)^T$.
**Step:** The determinant, expanding along the top row, is $\det(A) = 1(3 - 1) - 3(6 + 1) + 2(-2 - 1) = 2 - 21 - 6 = -25$, so $A$ is invertible.
**Step:** The matrix of minors is $\begin{bmatrix} 2 & 7 & -3 \\ 11 & 1 & -4 \\ -5 & -5 & -5 \end{bmatrix}$, so the matrix of cofactors is $C = \begin{bmatrix} 2 & -7 & -3 \\ -11 & 1 & 4 \\ -5 & 5 & -5 \end{bmatrix}$ and $C^T = \begin{bmatrix} 2 & -11 & -5 \\ -7 & 1 & 5 \\ -3 & 4 & -5 \end{bmatrix}$. Therefore $A^{-1} = -\tfrac{1}{25}C^T$.
**Step:** Multiply $C^T$ by $\mathbf{b} = (2, 4, -3)$ first. Row 1: $4 - 44 + 15 = -25$. Row 2: $-14 + 4 - 15 = -25$. Row 3: $-6 + 16 + 15 = 25$.
**Step:** Multiplying $(-25, -25, 25)$ by $-\tfrac{1}{25}$ gives $\mathbf{x} = (1, 1, -1)^T$. Check in the third original equation: $3(-1) + 1 + 3 = 1 = y$ ✓.
