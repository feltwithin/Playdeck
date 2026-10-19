:: id=back-substitution-01 kp=back-substitution d=1 section=back-substitution-sec1
? Solve the system and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} x + y + z = 6 \\ y + z = 5 \\ z = 2 \end{cases}$$

**Answer:** \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The system is in row echelon form (each equation has one fewer unknown than the one above it), so we use back substitution: solve the last equation first, then work upwards, substituting what we know.
**Step:** The last equation says $z = 2$. Substitute it into the middle equation: $y + 2 = 5$, so $y = 3$.
**Step:** Substitute $y = 3$ and $z = 2$ into the first equation: $x + 3 + 2 = 6$, so $x = 1$.
**Step:** The solution is $(1, 3, 2)$. Check in the first equation: $1 + 3 + 2 = 6$ ✓. This is one solution, a single vector.

---

:: id=back-substitution-02 kp=back-substitution d=1 section=back-substitution-sec1
? Solve the system and enter the solution as a column vector $(x_1, x_2, x_3)$:

$$\begin{cases} x_1 - x_2 + 2x_3 = 4 \\ x_2 - x_3 = 1 \\ x_3 = 2 \end{cases}$$

**Answer:** \begin{pmatrix} 3 \\ 3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Back substitution: start from the last equation, which already gives a variable, and move upwards one equation at a time.
**Step:** The last equation is $x_3 = 2$. The middle equation becomes $x_2 - 2 = 1$, so $x_2 = 3$.
**Step:** The first equation becomes $x_1 - 3 + 2(2) = 4$, which is $x_1 + 1 = 4$, so $x_1 = 3$.
**Step:** The solution is $(3, 3, 2)$. Check in the middle equation: $3 - 2 = 1$ ✓.

---

:: id=back-substitution-03 kp=back-substitution d=1 section=back-substitution-sec2
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 1 & 1 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Each row of an augmented matrix is one equation. In the variables $x_1, x_2, x_3$ the rows say $x_1 + 2x_2 - x_3 = 3$, $x_2 + x_3 = 2$ and $x_3 = 1$.
**Step:** The last equation gives $x_3 = 1$. The middle equation then gives $x_2 + 1 = 2$, so $x_2 = 1$.
**Step:** The first equation gives $x_1 + 2(1) - 1 = 3$, so $x_1 = 2$.
**Step:** The solution is $(2, 1, 1)$. Check in the first equation: $2 + 2 - 1 = 3$ ✓.

---

:: id=back-substitution-04 kp=back-substitution d=1 section=back-substitution-sec2
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & -1 & 3 & 0 \\ 0 & 1 & 2 & 7 \\ 0 & 0 & 1 & 2 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} -3 \\ 3 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Read the rows as equations: $x_1 - x_2 + 3x_3 = 0$, $x_2 + 2x_3 = 7$ and $x_3 = 2$. The augmented matrix is in row echelon form, so back substitution applies.
**Step:** From the last row, $x_3 = 2$. From the middle row, $x_2 + 4 = 7$, so $x_2 = 3$.
**Step:** From the first row, $x_1 - 3 + 6 = 0$, so $x_1 = -3$. A negative value is fine.
**Step:** The solution is $(-3, 3, 2)$. Check in the middle row: $3 + 4 = 7$ ✓.

---

:: id=back-substitution-05 kp=back-substitution d=2 section=back-substitution-sec3
? Solve the system and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} 2x + y + z = 4 \\ 3y + z = 2 \\ -2z = 2 \end{cases}$$

**Answer:** \begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The system is triangular, so we back-substitute. When a leading coefficient is not $1$, we must divide by it after substituting.
**Step:** The last equation $-2z = 2$ gives $z = \dfrac{2}{-2} = -1$.
**Step:** The middle equation becomes $3y + (-1) = 2$, so $3y = 3$ and $y = 1$.
**Step:** The first equation becomes $2x + 1 + (-1) = 4$, so $2x = 4$ and $x = 2$.
**Step:** The solution is $(2, 1, -1)$. Check: $3(1) + (-1) = 2$ ✓.

---

:: id=back-substitution-06 kp=back-substitution d=2 section=back-substitution-sec3
? Solve the system whose augmented matrix is

$$\left[\begin{array}{ccc|c} 1 & -3 & 1 & -1 \\ 0 & 5 & 2 & 3 \\ 0 & 0 & 4 & -4 \end{array}\right].$$

Enter the solution as a column vector.

**Answer:** \begin{pmatrix} 3 \\ 1 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The rows are $x_1 - 3x_2 + x_3 = -1$, $5x_2 + 2x_3 = 3$ and $4x_3 = -4$. The leading entries $5$ and $4$ are not $1$, so we divide by them as we go.
**Step:** The last row gives $x_3 = \dfrac{-4}{4} = -1$. The middle row gives $5x_2 - 2 = 3$, so $5x_2 = 5$ and $x_2 = 1$.
**Step:** The first row gives $x_1 - 3 - 1 = -1$, so $x_1 = 3$.
**Step:** The solution is $(3, 1, -1)$. Check in the first row: $3 - 3 - 1 = -1$ ✓.

---

:: id=back-substitution-07 kp=back-substitution d=3 section=back-substitution-sec2
? Solve the system whose augmented matrix is

$$\left[\begin{array}{cccc|c} 1 & 2 & 0 & -1 & -1 \\ 0 & 1 & -1 & 2 & 3 \\ 0 & 0 & 2 & 1 & 7 \\ 0 & 0 & 0 & 3 & 9 \end{array}\right].$$

Enter the solution as a column vector $(x_1, x_2, x_3, x_4)$.

**Answer:** \begin{pmatrix} 4 \\ -1 \\ 2 \\ 3 \end{pmatrix}

**Solution:**
**Step:** With four variables the method is the same, just longer: start at the bottom row and work up, substituting everything found so far. The rows are $x_1 + 2x_2 - x_4 = -1$, $x_2 - x_3 + 2x_4 = 3$, $2x_3 + x_4 = 7$ and $3x_4 = 9$.
**Step:** Row 4: $3x_4 = 9$, so $x_4 = 3$.
**Step:** Row 3: $2x_3 + 3 = 7$, so $2x_3 = 4$ and $x_3 = 2$.
**Step:** Row 2: $x_2 - 2 + 6 = 3$, so $x_2 = -1$.
**Step:** Row 1: $x_1 + 2(-1) - 3 = -1$, so $x_1 - 5 = -1$ and $x_1 = 4$.
**Step:** The solution is $(4, -1, 2, 3)$. Check in row 2: $-1 - 2 + 6 = 3$ ✓.

---

:: id=back-substitution-08 kp=back-substitution d=3 section=back-substitution-sec3
? Solve the system and enter the solution as a column vector $(x, y, z)$:

$$\begin{cases} x + 2y - z = 3 \\ 2y + z = 1 \\ 4z = 2 \end{cases}$$

**Answer:** \begin{pmatrix} 3 \\ \frac{1}{4} \\ \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** The system is triangular, so we back-substitute and divide by the coefficient at each step. Fractions will appear, and we keep them exact.
**Step:** The last equation $4z = 2$ gives $z = \dfrac12$.
**Step:** The middle equation becomes $2y + \dfrac12 = 1$, so $2y = \dfrac12$ and $y = \dfrac14$.
**Step:** The first equation becomes $x + 2\cdot\dfrac14 - \dfrac12 = 3$. The two halves cancel: $x + \dfrac12 - \dfrac12 = 3$, so $x = 3$.
**Step:** The solution is $\left(3, \tfrac14, \tfrac12\right)$. Check in the middle equation: $2\cdot\tfrac14 + \tfrac12 = 1$ ✓.

---

:: id=back-substitution-09 kp=back-substitution d=4 section=back-substitution-sec3
? Solve the system and enter the solution as a column vector $(w, x, y, z)$:

$$\begin{cases} 2w + x + y - z = -4 \\ x - 3y + 2z = 10 \\ 2y + z = 0 \\ -3z = -6 \end{cases}$$

**Answer:** \begin{pmatrix} -2 \\ 3 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The system has four variables in the order $w, x, y, z$ and is triangular, so we back-substitute from the last equation. The leading coefficients $2, 1, 2, -3$ are not all $1$, so we divide by them where needed.
**Step:** Equation 4: $-3z = -6$ gives $z = 2$.
**Step:** Equation 3: $2y + 2 = 0$ gives $2y = -2$, so $y = -1$.
**Step:** Equation 2: $x - 3(-1) + 2(2) = 10$, which is $x + 3 + 4 = 10$, so $x = 3$.
**Step:** Equation 1: $2w + 3 + (-1) - 2 = -4$, which is $2w + 0 = -4$, so $w = -2$.
**Step:** The solution is $(-2, 3, -1, 2)$. Check in equation 2: $3 + 3 + 4 = 10$ ✓. Take care with the sign when substituting a negative value such as $y = -1$ into a term like $-3y$.

---

:: id=back-substitution-10 kp=back-substitution d=4 section=back-substitution-sec3
? Solve the system whose augmented matrix is

$$\left[\begin{array}{cccc|c} 3 & 1 & 2 & -1 & 8 \\ 0 & 5 & -1 & 1 & -14 \\ 0 & 0 & 4 & 3 & 9 \\ 0 & 0 & 0 & -2 & 2 \end{array}\right].$$

Enter the solution as a column vector $(x_1, x_2, x_3, x_4)$.

**Answer:** \begin{pmatrix} 1 \\ -2 \\ 3 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The matrix is in row echelon form, so each row is an equation with fewer unknowns than the one above it: $3x_1 + x_2 + 2x_3 - x_4 = 8$, $5x_2 - x_3 + x_4 = -14$, $4x_3 + 3x_4 = 9$ and $-2x_4 = 2$. We work from the bottom row up and divide by each leading entry.
**Step:** Row 4: $-2x_4 = 2$, so $x_4 = -1$.
**Step:** Row 3: $4x_3 + 3(-1) = 9$, so $4x_3 = 12$ and $x_3 = 3$.
**Step:** Row 2: $5x_2 - 3 + (-1) = -14$, so $5x_2 - 4 = -14$, $5x_2 = -10$ and $x_2 = -2$.
**Step:** Row 1: $3x_1 + (-2) + 2(3) - (-1) = 8$. The constants combine to $-2 + 6 + 1 = 5$, so $3x_1 = 3$ and $x_1 = 1$.
**Step:** The solution is $(1, -2, 3, -1)$. Check in row 2: $-10 - 3 - 1 = -14$ ✓.

---
