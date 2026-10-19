:: id=cramers-rule-3x3-01 kp=cramers-rule-3x3 d=3 section=cramers-rule-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #28(a).** Use Cramer's rule to solve

$$\begin{cases} x_1 + x_2 + 4x_3 = 1 \\ x_3 = 3 \\ 3x_1 - 3x_2 + 5x_3 = 0. \end{cases}$$

**Input:** $x_1 =$
**Answer:** -8
**Input:** $x_2 =$
**Answer:** -3
**Input:** $x_3 =$
**Answer:** 3

**Solution:**
**Step:** Cramer's rule says that if the coefficient determinant $D$ is not $0$, then $x_i = D_i / D$, where $D_i$ is $D$ with column $i$ replaced by the right-hand side column. Write every equation with all three unknowns. The second equation is $0x_1 + 0x_2 + 1x_3 = 3$, so the coefficient matrix is $\begin{bmatrix} 1 & 1 & 4 \\ 0 & 0 & 1 \\ 3 & -3 & 5 \end{bmatrix}$ and the right-hand sides are $(1,\ 3,\ 0)$.
**Step:** Expand $D$ along the first row: $D = 1(0+3) - 1(0-3) + 4(0-0) = 3 + 3 + 0 = 6$. It is not $0$, so the system has exactly one solution.
**Step:** Replace column $1$ by $(1,\ 3,\ 0)$ and expand: $D_1 = \begin{vmatrix} 1 & 1 & 4 \\ 3 & 0 & 1 \\ 0 & -3 & 5 \end{vmatrix} = 1(0+3) - 1(15-0) + 4(-9-0) = 3 - 15 - 36 = -48$, so $x_1 = \dfrac{-48}{6} = -8$.
**Step:** Replace column $2$: $D_2 = \begin{vmatrix} 1 & 1 & 4 \\ 0 & 3 & 1 \\ 3 & 0 & 5 \end{vmatrix} = 1(15-0) - 1(0-3) + 4(0-9) = 15 + 3 - 36 = -18$, so $x_2 = \dfrac{-18}{6} = -3$.
**Step:** Replace column $3$: $D_3 = \begin{vmatrix} 1 & 1 & 1 \\ 0 & 0 & 3 \\ 3 & -3 & 0 \end{vmatrix} = 1(0+9) - 1(0-9) + 1(0-0) = 18$, so $x_3 = \dfrac{18}{6} = 3$. This agrees with the second equation, which says $x_3 = 3$ directly.
**Step:** Check in the third equation: $3(-8) - 3(-3) + 5\cdot 3 = -24 + 9 + 15 = 0$.

---

:: id=cramers-rule-3x3-02 kp=cramers-rule-3x3 d=4 section=cramers-rule-3x3-sec1
? **From Algebra Exercise Sheet "Matrices" #28(b).** Use Cramer's rule to solve

$$\begin{cases} x_1 + 2x_2 + x_3 = 7 \\ 4x_1 + 3x_2 + 2x_3 = 0 \\ x_1 + 3x_2 - x_3 = -2. \end{cases}$$

**Input:** $x_1 =$
**Answer:** -\frac{65}{12}
**Input:** $x_2 =$
**Answer:** \frac{19}{6}
**Input:** $x_3 =$
**Answer:** \frac{73}{12}

**Solution:**
**Step:** Cramer's rule says that if $D \ne 0$ then $x_i = D_i / D$, where $D$ is the coefficient determinant and $D_i$ replaces column $i$ by the right-hand sides $(7,\ 0,\ -2)$. The answers will be fractions, so keep every determinant exact and only divide at the end.
**Step:** The coefficient determinant is $D = \begin{vmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{vmatrix} = 1(-3-6) - 2(-4-2) + 1(12-3) = -9 + 12 + 9 = 12$.
**Step:** Replace column $1$: $D_1 = \begin{vmatrix} 7 & 2 & 1 \\ 0 & 3 & 2 \\ -2 & 3 & -1 \end{vmatrix} = 7(-3-6) - 2(0+4) + 1(0+6) = -63 - 8 + 6 = -65$, so $x_1 = -\dfrac{65}{12}$.
**Step:** Replace column $2$: $D_2 = \begin{vmatrix} 1 & 7 & 1 \\ 4 & 0 & 2 \\ 1 & -2 & -1 \end{vmatrix} = 1(0+4) - 7(-4-2) + 1(-8-0) = 4 + 42 - 8 = 38$, so $x_2 = \dfrac{38}{12} = \dfrac{19}{6}$.
**Step:** Replace column $3$: $D_3 = \begin{vmatrix} 1 & 2 & 7 \\ 4 & 3 & 0 \\ 1 & 3 & -2 \end{vmatrix} = 1(-6-0) - 2(-8-0) + 7(12-3) = -6 + 16 + 63 = 73$, so $x_3 = \dfrac{73}{12}$.
**Step:** Check in the first equation, writing everything over $12$: $-\dfrac{65}{12} + \dfrac{38}{6} + \dfrac{73}{12} = \dfrac{-65 + 76 + 73}{12} = \dfrac{84}{12} = 7$.

---

:: id=cramers-rule-3x3-03 kp=cramers-rule-3x3 d=4 section=cramers-rule-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #33(b).** Use Cramer's rule to solve

$$\begin{cases} 4x + 5y = 3 \\ 11x + y + 2z = 3 \\ x + 5y + 2z = 1. \end{cases}$$

**Input:** $x =$
**Answer:** \frac{1}{3}
**Input:** $y =$
**Answer:** \frac{1}{3}
**Input:** $z =$
**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Cramer's rule gives $x = D_x/D$, $y = D_y/D$ and $z = D_z/D$ when $D \ne 0$. The first equation has no $z$, so its $z$ coefficient is $0$ and the coefficient matrix is $\begin{bmatrix} 4 & 5 & 0 \\ 11 & 1 & 2 \\ 1 & 5 & 2 \end{bmatrix}$. The right-hand sides are $(3,\ 3,\ 1)$.
**Step:** Expanding along the first row, which has a $0$ in it and so saves work: $D = 4(2-10) - 5(22-2) + 0 = -32 - 100 = -132$.
**Step:** Replace column $1$: $D_x = \begin{vmatrix} 3 & 5 & 0 \\ 3 & 1 & 2 \\ 1 & 5 & 2 \end{vmatrix} = 3(2-10) - 5(6-2) + 0 = -24 - 20 = -44$, so $x = \dfrac{-44}{-132} = \dfrac13$.
**Step:** Replace column $2$: $D_y = \begin{vmatrix} 4 & 3 & 0 \\ 11 & 3 & 2 \\ 1 & 1 & 2 \end{vmatrix} = 4(6-2) - 3(22-2) + 0 = 16 - 60 = -44$, so $y = \dfrac{-44}{-132} = \dfrac13$.
**Step:** Replace column $3$: $D_z = \begin{vmatrix} 4 & 5 & 3 \\ 11 & 1 & 3 \\ 1 & 5 & 1 \end{vmatrix} = 4(1-15) - 5(11-3) + 3(55-1) = -56 - 40 + 162 = 66$, so $z = \dfrac{66}{-132} = -\dfrac12$.
**Step:** Check in the first equation: $4\cdot\dfrac13 + 5\cdot\dfrac13 = \dfrac93 = 3$. In the third: $\dfrac13 + \dfrac53 - 1 = 1$.

---

:: id=cramers-rule-3x3-04 kp=cramers-rule-3x3 d=4 section=cramers-rule-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #33(c).** Use Cramer's rule to solve

$$\begin{cases} 2x_1 + x_2 = 3 \\ x_1 + 2x_2 + x_3 = 70 \\ x_2 + 2x_3 = 0. \end{cases}$$

**Input:** $x_1 =$
**Answer:** -\frac{131}{4}
**Input:** $x_2 =$
**Answer:** \frac{137}{2}
**Input:** $x_3 =$
**Answer:** -\frac{137}{4}

**Solution:**
**Step:** Cramer's rule gives $x_i = D_i / D$ when $D \ne 0$, where $D_i$ replaces column $i$ of the coefficient matrix by the right-hand sides $(3,\ 70,\ 0)$. The first equation has no $x_3$ and the third has no $x_1$, so the coefficient matrix is $\begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix}$.
**Step:** $D = 2(4-1) - 1(2-0) + 0 = 6 - 2 = 4$. It is not $0$, so we can divide by it.
**Step:** Replace column $1$: $D_1 = \begin{vmatrix} 3 & 1 & 0 \\ 70 & 2 & 1 \\ 0 & 1 & 2 \end{vmatrix} = 3(4-1) - 1(140-0) + 0 = 9 - 140 = -131$, so $x_1 = -\dfrac{131}{4}$.
**Step:** Replace column $2$: $D_2 = \begin{vmatrix} 2 & 3 & 0 \\ 1 & 70 & 1 \\ 0 & 0 & 2 \end{vmatrix} = 2(140-0) - 3(2-0) + 0 = 280 - 6 = 274$, so $x_2 = \dfrac{274}{4} = \dfrac{137}{2}$.
**Step:** Replace column $3$: $D_3 = \begin{vmatrix} 2 & 1 & 3 \\ 1 & 2 & 70 \\ 0 & 1 & 0 \end{vmatrix} = 2(0-70) - 1(0-0) + 3(1-0) = -140 + 3 = -137$, so $x_3 = -\dfrac{137}{4}$.
**Step:** Check with the third equation, $x_2 + 2x_3 = \dfrac{137}{2} - \dfrac{137}{2} = 0$. The numbers are large because the right-hand side contains $70$, but the method is unchanged.

---

:: id=cramers-rule-3x3-05 kp=cramers-rule-3x3 d=3 section=cramers-rule-3x3-sec1
? **From Algebra Exercise Sheet "Linear Algebra" #33(d).** Use Cramer's rule to solve

$$\begin{cases} x_1 - 3x_2 + x_3 = 4 \\ 2x_1 - x_2 = -2 \\ 4x_1 - 3x_3 = 0. \end{cases}$$

**Input:** $x_1 =$
**Answer:** -\frac{30}{11}
**Input:** $x_2 =$
**Answer:** -\frac{38}{11}
**Input:** $x_3 =$
**Answer:** -\frac{40}{11}

**Solution:**
**Step:** Cramer's rule gives $x_i = D_i / D$ when $D \ne 0$. Fill in the missing unknowns with $0$: the second equation has no $x_3$ and the third has no $x_2$. The coefficient matrix is $\begin{bmatrix} 1 & -3 & 1 \\ 2 & -1 & 0 \\ 4 & 0 & -3 \end{bmatrix}$ and the right-hand sides are $(4,\ -2,\ 0)$.
**Step:** $D = 1(3-0) + 3(-6-0) + 1(0+4) = 3 - 18 + 4 = -11$.
**Step:** Replace column $1$: $D_1 = \begin{vmatrix} 4 & -3 & 1 \\ -2 & -1 & 0 \\ 0 & 0 & -3 \end{vmatrix} = 4(3-0) + 3(6-0) + 1(0-0) = 12 + 18 = 30$, so $x_1 = \dfrac{30}{-11} = -\dfrac{30}{11}$.
**Step:** Replace column $2$: $D_2 = \begin{vmatrix} 1 & 4 & 1 \\ 2 & -2 & 0 \\ 4 & 0 & -3 \end{vmatrix} = 1(6-0) - 4(-6-0) + 1(0+8) = 6 + 24 + 8 = 38$, so $x_2 = -\dfrac{38}{11}$.
**Step:** Replace column $3$: $D_3 = \begin{vmatrix} 1 & -3 & 4 \\ 2 & -1 & -2 \\ 4 & 0 & 0 \end{vmatrix} = 1(0-0) + 3(0+8) + 4(0+4) = 24 + 16 = 40$, so $x_3 = -\dfrac{40}{11}$.
**Step:** Check in the third equation: $4\left(-\dfrac{30}{11}\right) - 3\left(-\dfrac{40}{11}\right) = \dfrac{-120 + 120}{11} = 0$.

---

:: id=cramers-rule-3x3-06 kp=cramers-rule-3x3 d=3 section=cramers-rule-3x3-sec3
? **From Algebra Practice Test WS19/20 Q2(c).** Take the system

$$\begin{cases} x_1 + 2x_2 + x_3 = -3 \\ -2x_1 + x_2 - 2x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$$

(this is the practice-test system with $\lambda = 1$). Use Cramer's rule to find $x_2$.

**Input:** $x_2 =$
**Answer:** 0

**Solution:**
**Step:** Cramer's rule says $x_2 = D_2 / D$, where $D$ is the coefficient determinant and $D_2$ replaces column $2$ by the right-hand sides $(-3,\ 6,\ 3)$. We only want $x_2$, so we need just these two determinants.
**Step:** The coefficient matrix is $\begin{bmatrix} 1 & 2 & 1 \\ -2 & 1 & -2 \\ 2 & 5 & -1 \end{bmatrix}$, so $D = 1(-1+10) - 2(2+4) + 1(-10-2) = 9 - 12 - 12 = -15$. It is not $0$, so $x_2 = D_2 / D$ makes sense.
**Step:** Replace column $2$: $D_2 = \begin{vmatrix} 1 & -3 & 1 \\ -2 & 6 & -2 \\ 2 & 3 & -1 \end{vmatrix} = 1(-6+6) + 3(2+4) + 1(-6-12) = 0 + 18 - 18 = 0$.
**Step:** So $x_2 = \dfrac{0}{-15} = 0$. A numerator of $0$ is a perfectly good answer, and it does not mean the rule failed: the rule only requires $D \ne 0$.
**Step:** Check with the first equation: $x_1 + x_3 = -3$, and with $x_2 = 0$ the second equation gives $-2x_1 - 2x_3 = 6$, which is the same condition, so $x_2 = 0$ is consistent.

---

:: id=cramers-rule-3x3-07 kp=cramers-rule-3x3 d=1 section=cramers-rule-3x3-sec2
? According to Cramer's rule, $x = D_x / D$ for the system

$$\begin{cases} 4x + 4y = -8 \\ 3x - y + 2z = -22 \\ 4x - 3y + 4z = -38. \end{cases}$$

Find the $3\times 3$ matrix whose determinant is $D_x$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -8 & 4 & 0 \\ -22 & -1 & 2 \\ -38 & -3 & 4 \end{pmatrix}

**Solution:**
**Step:** To build the determinant for an unknown, replace that unknown's column of the coefficient matrix by the right-hand side column and keep the other columns. The first equation has no $z$, so its $z$ coefficient is $0$, and the coefficient matrix is $\begin{bmatrix} 4 & 4 & 0 \\ 3 & -1 & 2 \\ 4 & -3 & 4 \end{bmatrix}$.
**Step:** The right-hand sides are $-8$, $-22$ and $-38$, in the order of the equations, so the right-hand column is $(-8,\ -22,\ -38)$.
**Step:** $x$ is the first unknown, so we replace column $1$ and keep columns $2$ and $3$, $(4,\ -1,\ -3)$ and $(0,\ 2,\ 4)$. The result is $\begin{bmatrix} -8 & 4 & 0 \\ -22 & -1 & 2 \\ -38 & -3 & 4 \end{bmatrix}$.

---

:: id=cramers-rule-3x3-08 kp=cramers-rule-3x3 d=1 section=cramers-rule-3x3-sec2
? According to Cramer's rule, $y = D_y / D$ for the system

$$\begin{cases} -3x + 3y - 4z = 17 \\ 2x + 3y - z = -9 \\ -3y + 3z = -3. \end{cases}$$

Find the $3\times 3$ matrix whose determinant is $D_y$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -3 & 17 & -4 \\ 2 & -9 & -1 \\ 0 & -3 & 3 \end{pmatrix}

**Solution:**
**Step:** For the unknown $y$ we replace the $y$ column of the coefficient matrix by the right-hand side column. The third equation has no $x$, so its $x$ coefficient is $0$ and the coefficient matrix is $\begin{bmatrix} -3 & 3 & -4 \\ 2 & 3 & -1 \\ 0 & -3 & 3 \end{bmatrix}$.
**Step:** The right-hand column is $(17,\ -9,\ -3)$. $y$ is the second unknown, so the middle column $(3,\ 3,\ -3)$ is the one that is replaced.
**Step:** Columns $1$ and $3$ stay, giving $\begin{bmatrix} -3 & 17 & -4 \\ 2 & -9 & -1 \\ 0 & -3 & 3 \end{bmatrix}$. The signs of the right-hand sides are kept.

---

:: id=cramers-rule-3x3-09 kp=cramers-rule-3x3 d=2 section=cramers-rule-3x3-sec3
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -3x - 4y - 4z = 21 \\ 4x + 4y + 3z = -22 \\ -2x - y - 2z = 11. \end{cases}$$

Given that the determinant of the coefficient matrix is $-9$, find $y$.

**Answer:** -1

**Solution:**
**Step:** Cramer's rule gives $y = D_y / D$, and $D = -9$ is given, so only $D_y$ is needed. $D_y$ replaces column $2$ of the coefficient matrix by the right-hand sides $(21,\ -22,\ 11)$.
**Step:** $D_y = \begin{vmatrix} -3 & 21 & -4 \\ 4 & -22 & 3 \\ -2 & 11 & -2 \end{vmatrix}$. Expand along the first row.
**Step:** $D_y = -3(44-33) - 21(-8+6) + (-4)(44-44) = -33 + 42 + 0 = 9$.
**Step:** $y = \dfrac{9}{-9} = -1$. We never needed $D_x$ or $D_z$.

---

:: id=cramers-rule-3x3-10 kp=cramers-rule-3x3 d=2 section=cramers-rule-3x3-sec3
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -4x + y = 17 \\ 2x - 3y - 3z = -14 \\ -3x - y - z = 10. \end{cases}$$

Given that the determinant of the coefficient matrix is $11$, find $x$.

**Answer:** -4

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$ with $D = 11$ given. The first equation has no $z$, so its $z$ coefficient is $0$. Replace column $1$ of the coefficient matrix by the right-hand sides $(17,\ -14,\ 10)$ to get $D_x$.
**Step:** $D_x = \begin{vmatrix} 17 & 1 & 0 \\ -14 & -3 & -3 \\ 10 & -1 & -1 \end{vmatrix}$. The $0$ in the first row makes the expansion short.
**Step:** $D_x = 17(3-3) - 1(14+30) + 0 = 0 - 44 = -44$.
**Step:** $x = \dfrac{-44}{11} = -4$.

---

:: id=cramers-rule-3x3-11 kp=cramers-rule-3x3 d=3 section=cramers-rule-3x3-sec4
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -2x + ky + z = 3 \\ -y + z = -3 \\ -2x - 2y - z = 5. \end{cases}$$

Given that $z = -1$ and that the determinant of the coefficient matrix is $-2k - 8$, find $k$.

**Answer:** -2

**Solution:**
**Step:** Cramer's rule gives $z = D_z / D$. We know $z = -1$ and $D = -2k - 8$, so we need $D_z$ with $k$ left in. The unknown $k$ sits in column $2$, which $D_z$ does not replace, so $D_z$ will contain $k$.
**Step:** Replace column $3$ by the right-hand sides $(3,\ -3,\ 5)$. The second equation has no $x$, so its first entry is $0$: $D_z = \begin{vmatrix} -2 & k & 3 \\ 0 & -1 & -3 \\ -2 & -2 & 5 \end{vmatrix}$.
**Step:** Expanding along the first row, $D_z = -2(-5-6) - k(0-6) + 3(0-2) = 22 + 6k - 6 = 6k + 16$.
**Step:** Substitute into $z = D_z / D$: $-1 = \dfrac{6k + 16}{-2k - 8}$. Cross-multiplying gives $2k + 8 = 6k + 16$, so $4k = -8$ and $k = -2$.
**Step:** Check: with $k = -2$ the given $D$ is $-2(-2) - 8 = -4$ and $D_z = 6(-2) + 16 = 4$, so $z = \dfrac{4}{-4} = -1$.

---

:: id=cramers-rule-3x3-12 kp=cramers-rule-3x3 d=3 section=cramers-rule-3x3-sec4
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -2x + 3y + z = 3 \\ -x - 2y + z = k \\ -x + 3y - z = 6. \end{cases}$$

Given that $x = -1$ and that the determinant of the coefficient matrix is $-9$, find $k$.

**Answer:** -3

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$, with $x = -1$ and $D = -9$ given. Here the unknown $k$ is a right-hand side, so it appears in $D_x$ (which uses the right-hand sides) and not in $D$.
**Step:** Replace column $1$ by the right-hand sides $(3,\ k,\ 6)$: $D_x = \begin{vmatrix} 3 & 3 & 1 \\ k & -2 & 1 \\ 6 & 3 & -1 \end{vmatrix}$.
**Step:** Expanding along the first row, $D_x = 3(2-3) - 3(-k-6) + 1(3k+12) = -3 + 3k + 18 + 3k + 12 = 6k + 27$.
**Step:** From $x = D_x / D$ we get $-1 = \dfrac{6k + 27}{-9}$, so $6k + 27 = 9$, $6k = -18$ and $k = -3$.
**Step:** Check: with $k = -3$ we get $D_x = 6(-3) + 27 = 9$, and $x = \dfrac{9}{-9} = -1$.
