:: id=cramers-rule-2x2-01 kp=cramers-rule-2x2 d=2 section=cramers-rule-2x2-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #33(a).** Use Cramer's rule to solve

$$\begin{cases} 7x_1 - 2x_2 = 3 \\ 3x_1 + x_2 = 5. \end{cases}$$

**Input:** $x_1 =$
**Answer:** 1
**Input:** $x_2 =$
**Answer:** 2

**Solution:**
**Step:** Cramer's rule says that if $D \ne 0$ then $x_1 = D_1 / D$ and $x_2 = D_2 / D$, where $D$ is the coefficient determinant and $D_i$ is $D$ with column $i$ replaced by the right-hand side column. First $D = \begin{vmatrix} 7 & -2 \\ 3 & 1 \end{vmatrix} = 7 + 6 = 13$, which is not $0$.
**Step:** Replace column $1$ by $(3,\ 5)$: $D_1 = \begin{vmatrix} 3 & -2 \\ 5 & 1 \end{vmatrix} = 3 + 10 = 13$, so $x_1 = \dfrac{13}{13} = 1$.
**Step:** Replace column $2$ by $(3,\ 5)$: $D_2 = \begin{vmatrix} 7 & 3 \\ 3 & 5 \end{vmatrix} = 35 - 9 = 26$, so $x_2 = \dfrac{26}{13} = 2$.
**Step:** Check: $7\cdot 1 - 2\cdot 2 = 3$ and $3\cdot 1 + 2 = 5$.

---

:: id=cramers-rule-2x2-02 kp=cramers-rule-2x2 d=2 section=cramers-rule-2x2-sec1
? Use Cramer's rule to solve

$$\begin{cases} 5x + 3y = 1 \\ 2x - y = -4. \end{cases}$$

**Input:** $x =$
**Answer:** -1
**Input:** $y =$
**Answer:** 2

**Solution:**
**Step:** By Cramer's rule, $x = D_x / D$ and $y = D_y / D$ when $D \ne 0$. The coefficient determinant is $D = \begin{vmatrix} 5 & 3 \\ 2 & -1 \end{vmatrix} = -5 - 6 = -11$.
**Step:** Replace column $1$ by the right-hand sides $(1,\ -4)$: $D_x = \begin{vmatrix} 1 & 3 \\ -4 & -1 \end{vmatrix} = -1 + 12 = 11$, so $x = \dfrac{11}{-11} = -1$.
**Step:** Replace column $2$ by $(1,\ -4)$: $D_y = \begin{vmatrix} 5 & 1 \\ 2 & -4 \end{vmatrix} = -20 - 2 = -22$, so $y = \dfrac{-22}{-11} = 2$.
**Step:** Check: $5(-1) + 3\cdot 2 = 1$ and $2(-1) - 2 = -4$.

---

:: id=cramers-rule-2x2-03 kp=cramers-rule-2x2 d=1 section=cramers-rule-2x2-sec2
? According to Cramer's rule, the unknown $y$ in

$$\begin{cases} 4x + 9y = -5 \\ -2x + 3y = 11 \end{cases}$$

is $y = D_y / D$. Find the $2\times 2$ matrix whose determinant is $D_y$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 4 & -5 \\ -2 & 11 \end{pmatrix}

**Solution:**
**Step:** The determinant for an unknown is the coefficient determinant with that unknown's column replaced by the right-hand side column. The coefficient matrix is $\begin{bmatrix} 4 & 9 \\ -2 & 3 \end{bmatrix}$ and the right-hand side column is $(-5,\ 11)$.
**Step:** $y$ is the second unknown, so the second column $(9,\ 3)$ is replaced by $(-5,\ 11)$. The first column $(4,\ -2)$ stays.
**Step:** The matrix is $\begin{bmatrix} 4 & -5 \\ -2 & 11 \end{bmatrix}$. The signs are kept as in the system.

---

:: id=cramers-rule-2x2-04 kp=cramers-rule-2x2 d=1 section=cramers-rule-2x2-sec2
? According to Cramer's rule, the unknown $x$ in

$$\begin{cases} x - 5y = 2 \\ 6x + y = -8 \end{cases}$$

is $x = D_x / D$. Find the $2\times 2$ matrix whose determinant is $D_x$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -5 \\ -8 & 1 \end{pmatrix}

**Solution:**
**Step:** To build $D_x$, replace the $x$ column of the coefficient matrix by the right-hand side column. The coefficient matrix is $\begin{bmatrix} 1 & -5 \\ 6 & 1 \end{bmatrix}$ and the right-hand sides are $2$ and $-8$.
**Step:** $x$ is the first unknown, so column $1$, $(1,\ 6)$, is replaced by $(2,\ -8)$. Column $2$, $(-5,\ 1)$, stays.
**Step:** The matrix is $\begin{bmatrix} 2 & -5 \\ -8 & 1 \end{bmatrix}$.

---

:: id=cramers-rule-2x2-05 kp=cramers-rule-2x2 d=2 section=cramers-rule-2x2-sec3
? Fill in the blanks so that, by Cramer's rule, $x$ is a ratio of two determinants for the system

$$\begin{cases} 2x - 3y = 7 \\ 5x + y = 4. \end{cases}$$

**Template:** $x = \dfrac{\begin{vmatrix} \blank{7} & \blank{-3} \\ \blank{4} & \blank{1} \end{vmatrix}}{\begin{vmatrix} \blank{2} & \blank{-3} \\ \blank{5} & \blank{1} \end{vmatrix}}$

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$. The denominator $D$ is the coefficient determinant: the $x$ coefficients $2$ and $5$ in column $1$, the $y$ coefficients $-3$ and $1$ in column $2$.
**Step:** The numerator $D_x$ replaces column $1$ with the right-hand sides $7$ and $4$. Column $2$, $(-3,\ 1)$, stays.
**Step:** So the numerator is $\begin{vmatrix} 7 & -3 \\ 4 & 1 \end{vmatrix}$ and the denominator is $\begin{vmatrix} 2 & -3 \\ 5 & 1 \end{vmatrix}$.

---

:: id=cramers-rule-2x2-06 kp=cramers-rule-2x2 d=2 section=cramers-rule-2x2-sec3
? Fill in the blanks so that, by Cramer's rule, $y$ is a ratio of two determinants for the system

$$\begin{cases} x + 6y = -3 \\ 4x - 2y = 5. \end{cases}$$

**Template:** $y = \dfrac{\begin{vmatrix} \blank{1} & \blank{-3} \\ \blank{4} & \blank{5} \end{vmatrix}}{\begin{vmatrix} \blank{1} & \blank{6} \\ \blank{4} & \blank{-2} \end{vmatrix}}$

**Solution:**
**Step:** Cramer's rule gives $y = D_y / D$. The denominator is the coefficient determinant, with the $x$ coefficients $1$ and $4$ in column $1$ and the $y$ coefficients $6$ and $-2$ in column $2$.
**Step:** The numerator $D_y$ keeps column $1$, $(1,\ 4)$, and replaces column $2$ with the right-hand sides $-3$ and $5$.
**Step:** So the numerator is $\begin{vmatrix} 1 & -3 \\ 4 & 5 \end{vmatrix}$ and the denominator is $\begin{vmatrix} 1 & 6 \\ 4 & -2 \end{vmatrix}$.

---

:: id=cramers-rule-2x2-07 kp=cramers-rule-2x2 d=3 section=cramers-rule-2x2-sec4
? Let $\langle x,\ 4\rangle$ be the solution of

$$\begin{cases} 2x - 3y = 5 \\ x + ky = 6. \end{cases}$$

Which of these equations can be solved to find $k$?

I. $4\begin{vmatrix} 2 & -3 \\ 1 & k \end{vmatrix} = \begin{vmatrix} 2 & 5 \\ 1 & 6 \end{vmatrix}$

II. $\begin{vmatrix} 2 & -3 \\ 1 & k \end{vmatrix} = 4\begin{vmatrix} 2 & 5 \\ 1 & 6 \end{vmatrix}$

III. $\begin{vmatrix} 2 & -3 \\ 1 & k \end{vmatrix} = \dfrac{4}{7}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** By Cramer's rule $y = D_y / D$ with $y = 4$. Here $D = \begin{vmatrix} 2 & -3 \\ 1 & k \end{vmatrix}$ holds $k$, and $D_y = \begin{vmatrix} 2 & 5 \\ 1 & 6 \end{vmatrix} = 12 - 5 = 7$.
**Step:** So $4 = \dfrac{7}{D}$. Multiplying both sides by $D$ gives $4D = 7$, which is equation I, so $D = \dfrac74$.
**Step:** II says $D = 4D_y$, which multiplies by $y$ instead of dividing. II fails.
**Step:** III says $D = \dfrac47$, which swaps the roles: it is $y/D_y$, not $D_y/y$. III fails. Only I works, which is option 1.

---

:: id=cramers-rule-2x2-08 kp=cramers-rule-2x2 d=3 section=cramers-rule-2x2-sec4
? Let $\langle 2,\ y\rangle$ be the solution of

$$\begin{cases} 3x + 2y = k \\ x - 4y = 10. \end{cases}$$

Which of these equations can be solved to find $k$?

I. $\begin{vmatrix} k & 2 \\ 10 & -4 \end{vmatrix} = \begin{vmatrix} 3 & 2 \\ 1 & -4 \end{vmatrix}$

II. $\begin{vmatrix} k & 2 \\ 10 & -4 \end{vmatrix} = 2\begin{vmatrix} 3 & 2 \\ 1 & -4 \end{vmatrix}$

III. $\begin{vmatrix} k & 2 \\ 10 & -4 \end{vmatrix} = -28$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** By Cramer's rule $x = D_x / D$ with $x = 2$. The coefficient determinant is $D = \begin{vmatrix} 3 & 2 \\ 1 & -4 \end{vmatrix} = -12 - 2 = -14$. $D_x$ replaces column $1$ by the right-hand sides: $D_x = \begin{vmatrix} k & 2 \\ 10 & -4 \end{vmatrix}$, and it is $D_x$ that holds $k$ here.
**Step:** From $2 = \dfrac{D_x}{D}$ we get $D_x = 2D = 2\cdot(-14) = -28$.
**Step:** II says $D_x = 2D$, which is exactly this, so II works. III says $D_x = -28$, the same value, so III works.
**Step:** I says $D_x = D$, which would mean $x = 1$. I fails. II and III work, which is option 5. Solving, $-4k - 20 = -28$ gives $k = 2$.

---

:: id=cramers-rule-2x2-09 kp=cramers-rule-2x2 d=3 section=cramers-rule-2x2-sec1
? Use Cramer's rule to solve

$$\begin{cases} 3x + 4y = 2 \\ 5x - 2y = 7. \end{cases}$$

Give each answer as a fraction.

**Input:** $x =$
**Answer:** 16/13
**Input:** $y =$
**Answer:** -11/26

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$ and $y = D_y / D$ when $D \ne 0$. The coefficient determinant is $D = \begin{vmatrix} 3 & 4 \\ 5 & -2 \end{vmatrix} = -6 - 20 = -26$, which is not $0$.
**Step:** Replace column $1$ by the right-hand sides $(2,\ 7)$: $D_x = \begin{vmatrix} 2 & 4 \\ 7 & -2 \end{vmatrix} = -4 - 28 = -32$, so $x = \dfrac{-32}{-26} = \dfrac{16}{13}$.
**Step:** Replace column $2$ by $(2,\ 7)$: $D_y = \begin{vmatrix} 3 & 2 \\ 5 & 7 \end{vmatrix} = 21 - 10 = 11$, so $y = \dfrac{11}{-26} = -\dfrac{11}{26}$.
**Step:** Check the first equation: $3\cdot\dfrac{16}{13} + 4\cdot\left(-\dfrac{11}{26}\right) = \dfrac{48}{13} - \dfrac{22}{13} = \dfrac{26}{13} = 2$. The answers need not be whole numbers.

---

:: id=cramers-rule-2x2-10 kp=cramers-rule-2x2 d=4 section=cramers-rule-2x2-sec1
? Cramer's rule gives a unique solution of

$$\begin{cases} ax + 2y = 3 \\ 8x + ay = 5 \end{cases}$$

for every $a$ except two values. Enter the two values, one per box.

**Input:** $a =$
**Answer:** 4
**Input:** $a =$
**Answer:** -4
**Order:** any

**Solution:**
**Step:** Cramer's rule divides by the coefficient determinant $D$, so it needs $D \ne 0$. The exceptional values of $a$ are the ones that make $D = 0$.
**Step:** $D = \begin{vmatrix} a & 2 \\ 8 & a \end{vmatrix} = a\cdot a - 2\cdot 8 = a^2 - 16$.
**Step:** Set $a^2 - 16 = 0$, which gives $a^2 = 16$, so $a = 4$ or $a = -4$.
**Step:** For these two values $D = 0$, and the rule does not apply: the system then has no solution or infinitely many. For every other $a$, $D \ne 0$ and there is exactly one solution.

---

:: id=cramers-rule-2x2-11 kp=cramers-rule-2x2 d=4 section=cramers-rule-2x2-sec4
? The system

$$\begin{cases} 2x - y = 4 \\ x + ky = 7 \end{cases}$$

has a solution with $y = 2$. Use Cramer's rule to find $k$.

**Input:** $k =$

**Answer:** 2

**Solution:**
**Step:** Cramer's rule gives $y = D_y / D$. The coefficient determinant is $D = \begin{vmatrix} 2 & -1 \\ 1 & k \end{vmatrix} = 2k + 1$, which holds $k$. $D_y$ replaces column $2$ by $(4,\ 7)$: $D_y = \begin{vmatrix} 2 & 4 \\ 1 & 7 \end{vmatrix} = 14 - 4 = 10$.
**Step:** Put in the known value $y = 2$: $2 = \dfrac{10}{2k + 1}$.
**Step:** Multiply both sides by $2k + 1$: $2(2k + 1) = 10$, so $4k + 2 = 10$ and $k = 2$.
**Step:** Check: with $k = 2$ we have $D = 5 \ne 0$, so the rule applies, and $y = 10/5 = 2$ as required. The second equation then gives $x + 2\cdot 2 = 7$, so $x = 3$, and $2\cdot 3 - 2 = 4$ holds.

---

:: id=cramers-rule-2x2-12 kp=cramers-rule-2x2 d=3 section=cramers-rule-2x2-sec1
? A student tries Cramer's rule on

$$\begin{cases} 2x + 4y = 6 \\ x + 2y = 5. \end{cases}$$

Which statement is correct?

1. Cramer's rule does not apply, since $D = 0$. Here the two equations contradict each other, so there is no solution.
2. Cramer's rule gives $x = 0$ and $y = 0$, because $D = 0$.
3. Cramer's rule applies and gives $x = -8/0$, so $x$ is infinite.
4. Cramer's rule does not apply, since $D = 0$. Here the two equations say the same thing, so there are infinitely many solutions.
5. Cramer's rule applies, because $D_x$ and $D_y$ are not zero.

**Correct:** 1

**Solution:**
**Step:** Cramer's rule needs $D \ne 0$, since it divides by $D$. Here $D = \begin{vmatrix} 2 & 4 \\ 1 & 2 \end{vmatrix} = 4 - 4 = 0$, so the rule does not apply. That rules out options 2, 3 and 5. Dividing by $0$ gives no number, not $0$ and not "infinite".
**Step:** $D = 0$ alone does not say whether there are no solutions or infinitely many, so we look at the equations. Multiplying the second by $2$ gives $2x + 4y = 10$, while the first says $2x + 4y = 6$.
**Step:** The same expression cannot be both $6$ and $10$, so the equations contradict each other and there is no solution. That is option 1.
**Step:** Option 4 would need the second equation to be a multiple of the first on the right-hand side as well, that is $x + 2y = 3$. As written it is not.
