---
topic: cramers-rule-3x3
title: Cramer's rule for 3×3 systems
order: 420
kps:
  - key: cramers-rule-3x3
    title: "Solving a 3×3 system with Cramer's rule, building D_x, D_y and D_z, solving for one unknown, and using the rule to find an unknown coefficient"
    prerequisites: [cramers-rule-2x2/cramers-rule-2x2, laplace-expansion/laplace-expansion]
---

# Lesson: full
:: id=cramers-rule-3x3-lesson minutes=20 title="Cramer's rule for 3×3 systems"

## Cramer's rule with three unknowns
:: role=tutorial kp=cramers-rule-3x3

Cramer's rule is not special to $2\times 2$ systems. It works for any square system, and the recipe is the same one you already know. Take

$$\begin{cases} a_{11}x + a_{12}y + a_{13}z = b_1 \\ a_{21}x + a_{22}y + a_{23}z = b_2 \\ a_{31}x + a_{32}y + a_{33}z = b_3. \end{cases}$$

Let $D$ be the determinant of the coefficient matrix. If $D \ne 0$, the system has exactly one solution, given by

$$x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}, \qquad z = \frac{D_z}{D}.$$

To build the determinant of an unknown, **take $D$ and replace that unknown's column by the column of right-hand sides** $(b_1,\ b_2,\ b_3)$. Every other column stays as it is:

$$D_x = \begin{vmatrix} b_1 & a_{12} & a_{13} \\ b_2 & a_{22} & a_{23} \\ b_3 & a_{32} & a_{33} \end{vmatrix}, \quad D_y = \begin{vmatrix} a_{11} & b_1 & a_{13} \\ a_{21} & b_2 & a_{23} \\ a_{31} & b_3 & a_{33} \end{vmatrix}, \quad D_z = \begin{vmatrix} a_{11} & a_{12} & b_1 \\ a_{21} & a_{22} & b_2 \\ a_{31} & a_{32} & b_3 \end{vmatrix}.$$

Solving a $3\times 3$ system this way means computing four $3\times 3$ determinants, so each one is worth doing carefully, for example by Laplace expansion along the first row.

---

## Example: solving a system
:: role=example kp=cramers-rule-3x3 id=cramers-rule-3x3-sec1

Solve

$$\begin{cases} 2x + 2y - z = 13 \\ -2x + 2y - z = 5 \\ x + 2y = 8. \end{cases}$$

**Step 1: the coefficient determinant.** The third equation has no $z$, so its $z$ coefficient is $0$. Expanding along the first row,

$$D = \begin{vmatrix} 2 & 2 & -1 \\ -2 & 2 & -1 \\ 1 & 2 & 0 \end{vmatrix} = 2(0+2) - 2(0+1) + (-1)(-4-2) = 4 - 2 + 6 = 8.$$

$D \ne 0$, so Cramer's rule applies.

**Step 2: $D_x$.** Replace column $1$ by $(13,\ 5,\ 8)$:

$$D_x = \begin{vmatrix} 13 & 2 & -1 \\ 5 & 2 & -1 \\ 8 & 2 & 0 \end{vmatrix} = 13(0+2) - 2(0+8) + (-1)(10-16) = 26 - 16 + 6 = 16.$$

**Step 3: $D_y$.** Replace column $2$ by $(13,\ 5,\ 8)$:

$$D_y = \begin{vmatrix} 2 & 13 & -1 \\ -2 & 5 & -1 \\ 1 & 8 & 0 \end{vmatrix} = 2(0+8) - 13(0+1) + (-1)(-16-5) = 16 - 13 + 21 = 24.$$

**Step 4: $D_z$.** Replace column $3$ by $(13,\ 5,\ 8)$:

$$D_z = \begin{vmatrix} 2 & 2 & 13 \\ -2 & 2 & 5 \\ 1 & 2 & 8 \end{vmatrix} = 2(16-10) - 2(-16-5) + 13(-4-2) = 12 + 42 - 78 = -24.$$

**Step 5: divide.** $x = \dfrac{16}{8} = 2$, $y = \dfrac{24}{8} = 3$, $z = \dfrac{-24}{8} = -3$.

**Step 6: check.** In the first equation, $2\cdot 2 + 2\cdot 3 - (-3) = 4 + 6 + 3 = 13$. In the third, $2 + 2\cdot 3 = 8$. Both hold.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-1a
? Use Cramer's rule to solve

$$\begin{cases} x - 2y + z = 10 \\ x - 3y + 3z = 19 \\ 3y - 2z = -15. \end{cases}$$

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** -3
**Input:** $z =$
**Answer:** 3

**Solution:**
**Step:** Cramer's rule says $x = D_x/D$, $y = D_y/D$ and $z = D_z/D$, where $D$ is the coefficient determinant and each $D_\bullet$ replaces one column by the right-hand sides $(10,\ 19,\ -15)$. The first equation has $x$ with coefficient $1$ and the third has no $x$, so the coefficient matrix is $\begin{bmatrix} 1 & -2 & 1 \\ 1 & -3 & 3 \\ 0 & 3 & -2 \end{bmatrix}$ and $D = 1(6-9) + 2(-2-0) + 1(3-0) = -3 - 4 + 3 = -4$.
**Step:** $D_x = \begin{vmatrix} 10 & -2 & 1 \\ 19 & -3 & 3 \\ -15 & 3 & -2 \end{vmatrix} = 10(6-9) + 2(-38+45) + 1(57-45) = -30 + 14 + 12 = -4$, so $x = \dfrac{-4}{-4} = 1$.
**Step:** $D_y = \begin{vmatrix} 1 & 10 & 1 \\ 1 & 19 & 3 \\ 0 & -15 & -2 \end{vmatrix} = 1(-38+45) - 10(-2-0) + 1(-15-0) = 7 + 20 - 15 = 12$, so $y = \dfrac{12}{-4} = -3$.
**Step:** $D_z = \begin{vmatrix} 1 & -2 & 10 \\ 1 & -3 & 19 \\ 0 & 3 & -15 \end{vmatrix} = 1(45-57) + 2(-15-0) + 10(3-0) = -12 - 30 + 30 = -12$, so $z = \dfrac{-12}{-4} = 3$. Check in the second equation: $x - 3y + 3z = 1 + 9 + 9 = 19$.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-1b
? Use Cramer's rule to solve

$$\begin{cases} -3x - 3y - z = -9 \\ x + y - 2z = 10 \\ -y - 2z = 5. \end{cases}$$

**Input:** $x =$
**Answer:** 3
**Input:** $y =$
**Answer:** 1
**Input:** $z =$
**Answer:** -3

**Solution:**
**Step:** The coefficient matrix is $\begin{bmatrix} -3 & -3 & -1 \\ 1 & 1 & -2 \\ 0 & -1 & -2 \end{bmatrix}$, because the third equation has no $x$. Expanding along the first row, $D = -3(-2-2) + 3(-2-0) - 1(-1-0) = 12 - 6 + 1 = 7$, which is not $0$.
**Step:** Replace column $1$ by $(-9,\ 10,\ 5)$: $D_x = -9(-4) + 3(-20+10) - 1(-10-5) = 36 - 30 + 15 = 21$, so $x = \dfrac{21}{7} = 3$.
**Step:** Replace column $2$ by $(-9,\ 10,\ 5)$: $D_y = -3(-20+10) + 9(-2-0) - 1(5-0) = 30 - 18 - 5 = 7$, so $y = \dfrac{7}{7} = 1$.
**Step:** Replace column $3$ by $(-9,\ 10,\ 5)$: $D_z = -3(5+10) + 3(5-0) - 9(-1-0) = -45 + 15 + 9 = -21$, so $z = \dfrac{-21}{7} = -3$. Check in the first equation: $-9 - 3 + 3 = -9$.

---

## Building $D_x$, $D_y$ and $D_z$
:: role=tutorial kp=cramers-rule-3x3

Most mistakes in Cramer's rule come from writing the determinants, not from computing them. Two habits prevent that.

First, **write the system with every unknown in every equation**, in the same order $x, y, z$. If an unknown is missing from an equation, its coefficient is $0$, and the $0$ must appear in the matrix. Second, **only one column changes**. For $D_x$ it is column $1$, for $D_y$ column $2$, for $D_z$ column $3$. The right-hand sides go in as they are, with their signs, in the order of the equations.

---

## Example: writing out $D_y$
:: role=example kp=cramers-rule-3x3 id=cramers-rule-3x3-sec2

According to Cramer's rule, $y = D_y / D$ for the system

$$\begin{cases} -x + 2y + 3z = -3 \\ x - 3y - 2z = -2 \\ -2y - z = -4. \end{cases}$$

Find the $3\times 3$ matrix whose determinant is $D_y$.

**Step 1: the coefficient matrix.** The third equation has no $x$, so its first entry is $0$:

$$\begin{bmatrix} -1 & 2 & 3 \\ 1 & -3 & -2 \\ 0 & -2 & -1 \end{bmatrix}.$$

**Step 2: the right-hand column.** It is $(-3,\ -2,\ -4)$.

**Step 3: replace column 2.** $y$ is the second unknown, so the middle column $(2,\ -3,\ -2)$ is replaced by $(-3,\ -2,\ -4)$. Columns $1$ and $3$ stay.

**Step 4: answer.**

$$\begin{bmatrix} -1 & -3 & 3 \\ 1 & -2 & -2 \\ 0 & -4 & -1 \end{bmatrix}.$$

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-2a
? According to Cramer's rule, $x = D_x / D$ for the system

$$\begin{cases} -x + y - 3z = 0 \\ -3x + 3y - 2z = -7 \\ x - 2z = 4. \end{cases}$$

Find the $3\times 3$ matrix whose determinant is $D_x$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & -3 \\ -7 & 3 & -2 \\ 4 & 0 & -2 \end{pmatrix}

**Solution:**
**Step:** To build the determinant for an unknown, replace that unknown's column of the coefficient matrix by the right-hand side column. The third equation has no $y$, so the coefficient matrix is $\begin{bmatrix} -1 & 1 & -3 \\ -3 & 3 & -2 \\ 1 & 0 & -2 \end{bmatrix}$, and the right-hand sides are $(0,\ -7,\ 4)$.
**Step:** $x$ is the first unknown, so column $1$ is replaced by $(0,\ -7,\ 4)$ and columns $2$ and $3$, $(1,\ 3,\ 0)$ and $(-3,\ -2,\ -2)$, stay as they are.
**Step:** The matrix is $\begin{bmatrix} 0 & 1 & -3 \\ -7 & 3 & -2 \\ 4 & 0 & -2 \end{bmatrix}$. The $0$ in the first row comes from the right-hand side of the first equation.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-2b
? According to Cramer's rule, $z = D_z / D$ for the system

$$\begin{cases} -x - 2y = -1 \\ 2x - 3y - 3z = 4 \\ 3x + y - 3z = 7. \end{cases}$$

Find the $3\times 3$ matrix whose determinant is $D_z$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -1 & -2 & -1 \\ 2 & -3 & 4 \\ 3 & 1 & 7 \end{pmatrix}

**Solution:**
**Step:** For the unknown $z$ we replace the $z$ column of the coefficient matrix by the right-hand side column. The first equation has no $z$, so the coefficient matrix is $\begin{bmatrix} -1 & -2 & 0 \\ 2 & -3 & -3 \\ 3 & 1 & -3 \end{bmatrix}$ and the right-hand sides are $(-1,\ 4,\ 7)$.
**Step:** $z$ is the third unknown, so column $3$, $(0,\ -3,\ -3)$, is replaced by $(-1,\ 4,\ 7)$, and columns $1$ and $2$ stay.
**Step:** The matrix is $\begin{bmatrix} -1 & -2 & -1 \\ 2 & -3 & 4 \\ 3 & 1 & 7 \end{bmatrix}$.

---

## Solving for one unknown
:: role=tutorial kp=cramers-rule-3x3

Cramer's rule gives every unknown its own formula, so we do not have to solve the whole system to find one unknown. To find $y$, we only need $D$ and $D_y$. We never touch $D_x$ and $D_z$.

Often the problem hands us $D$ already. Then there is a single $3\times 3$ determinant left to compute, $D_y$, and we finish with $y = D_y / D$.

---

## Example: finding one unknown
:: role=example kp=cramers-rule-3x3 id=cramers-rule-3x3-sec3

Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -x + 4y - z = -4 \\ 4x - 2y - z = 7 \\ x - 2y + z = 2. \end{cases}$$

Given that the determinant of the coefficient matrix is $-10$, find $y$.

**Step 1: choose the determinant.** We want $y = D_y / D$ and $D = -10$ is given. We build $D_y$ by replacing column $2$ with $(-4,\ 7,\ 2)$.

**Step 2: compute $D_y$.**

$$D_y = \begin{vmatrix} -1 & -4 & -1 \\ 4 & 7 & -1 \\ 1 & 2 & 1 \end{vmatrix} = -1(7+2) + 4(4+1) - 1(8-7) = -9 + 20 - 1 = 10.$$

**Step 3: divide.** $y = \dfrac{10}{-10} = -1$.

**Step 4: note the saving.** We computed one $3\times 3$ determinant instead of three. If $D$ is not given, it costs one more, but $D_x$ and $D_z$ are never needed.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-3a
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} x - y + z = -2 \\ x + 3y - 2z = 4 \\ -3x - 3y + 3z = 0. \end{cases}$$

Given that the determinant of the coefficient matrix is $6$, find $x$.

**Answer:** -1

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$, and $D = 6$ is given, so only $D_x$ is needed. Replace column $1$ by the right-hand sides $(-2,\ 4,\ 0)$.
**Step:** $D_x = \begin{vmatrix} -2 & -1 & 1 \\ 4 & 3 & -2 \\ 0 & -3 & 3 \end{vmatrix} = -2(9-6) + 1(12-0) + 1(-12-0) = -6 + 12 - 12 = -6$.
**Step:** $x = \dfrac{-6}{6} = -1$.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-3b
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -3x + y - 3z = 14 \\ -3y + z = -7 \\ -3x - 4y - 2z = 3. \end{cases}$$

Given that the determinant of the coefficient matrix is $-6$, find $z$.

**Answer:** -1

**Solution:**
**Step:** Cramer's rule gives $z = D_z / D$ with $D = -6$ given. The second equation has no $x$, so the coefficient matrix is $\begin{bmatrix} -3 & 1 & -3 \\ 0 & -3 & 1 \\ -3 & -4 & -2 \end{bmatrix}$. Replace column $3$ by the right-hand sides $(14,\ -7,\ 3)$.
**Step:** $D_z = \begin{vmatrix} -3 & 1 & 14 \\ 0 & -3 & -7 \\ -3 & -4 & 3 \end{vmatrix} = -3(-9-28) - 1(0-21) + 14(0-9) = 111 + 21 - 126 = 6$.
**Step:** $z = \dfrac{6}{-6} = -1$.

---

## Finding an unknown coefficient
:: role=tutorial kp=cramers-rule-3x3

Sometimes a coefficient $k$ is unknown, and we are told the value of one unknown, for example $x = 5$. Cramer's rule turns that into an equation for $k$:

$$x = \frac{D_x}{D} \quad\Longrightarrow\quad 5 = \frac{D_x}{D}.$$

Both $D$ and $D_x$ may contain $k$, or only one of them may. Compute the two determinants with $k$ left in, using the usual expansion, and then solve for $k$. Cross-multiply to clear the fraction: $5D = D_x$.

A useful shortcut: if $k$ sits in the column that Cramer's rule replaces, then that determinant has no $k$ in it.

---

## Example: finding a coefficient
:: role=example kp=cramers-rule-3x3 id=cramers-rule-3x3-sec4

Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} 2x + y - z = 4 \\ kx + 2y + z = 3 \\ x - y + 3z = 1. \end{cases}$$

Given that $x = 5$, find $k$.

**Step 1: the plan.** Cramer's rule says $x = D_x / D$. The unknown $k$ is in column $1$, which $D_x$ replaces, so $D_x$ has no $k$. Only $D$ does.

**Step 2: compute $D$ with $k$ left in.**

$$D = \begin{vmatrix} 2 & 1 & -1 \\ k & 2 & 1 \\ 1 & -1 & 3 \end{vmatrix} = 2(6+1) - 1(3k-1) + (-1)(-k-2) = 14 - 3k + 1 + k + 2 = 17 - 2k.$$

**Step 3: compute $D_x$.** Replace column $1$ by $(4,\ 3,\ 1)$:

$$D_x = \begin{vmatrix} 4 & 1 & -1 \\ 3 & 2 & 1 \\ 1 & -1 & 3 \end{vmatrix} = 4(6+1) - 1(9-1) + (-1)(-3-2) = 28 - 8 + 5 = 25.$$

**Step 4: use $x = 5$.** $5 = \dfrac{25}{17 - 2k}$, so $5(17 - 2k) = 25$, which gives $17 - 2k = 5$ and $k = 6$.

**Step 5: check.** With $k = 6$ we get $D = 5$, so $x = 25/5 = 5$ as required.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-4a
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} x + y - z = 0 \\ kx + 4y - 2z = -1 \\ -2x - y + z = -5. \end{cases}$$

Given that $z = 2$, find $k$.

**Answer:** 3

**Solution:**
**Step:** Cramer's rule gives $z = D_z / D$, and we know $z = 2$. Both determinants may contain $k$, so compute each with $k$ left in. First $D = \begin{vmatrix} 1 & 1 & -1 \\ k & 4 & -2 \\ -2 & -1 & 1 \end{vmatrix} = 1(4-2) - 1(k-4) - 1(-k+8) = 2 - k + 4 + k - 8 = -2$, so $D$ has no $k$ at all.
**Step:** Replace column $3$ by $(0,\ -1,\ -5)$: $D_z = \begin{vmatrix} 1 & 1 & 0 \\ k & 4 & -1 \\ -2 & -1 & -5 \end{vmatrix} = 1(-20-1) - 1(-5k-2) + 0 = -21 + 5k + 2 = 5k - 19$.
**Step:** From $z = D_z / D$ we get $2 = \dfrac{5k - 19}{-2}$, so $5k - 19 = -4$ and $k = 3$.

---

:: role=check kp=cramers-rule-3x3 id=cramers-rule-3x3-check-4b
? Let $\langle x,\ y,\ z\rangle$ be the solution of

$$\begin{cases} -x + 2y - 2z = 2 \\ 2x + ky + z = -2 \\ -2x + y - 3z = 2. \end{cases}$$

Given that $z = 2$, find $k$.

**Answer:** 2

**Solution:**
**Step:** Cramer's rule gives $z = D_z / D$ with $z = 2$. Here $k$ is in column $2$, which neither determinant replaces, so both contain $k$. Compute $D = \begin{vmatrix} -1 & 2 & -2 \\ 2 & k & 1 \\ -2 & 1 & -3 \end{vmatrix} = -1(-3k-1) - 2(-6+2) - 2(2+2k) = 3k + 1 + 8 - 4 - 4k = 5 - k$.
**Step:** Replace column $3$ by $(2,\ -2,\ 2)$: $D_z = \begin{vmatrix} -1 & 2 & 2 \\ 2 & k & -2 \\ -2 & 1 & 2 \end{vmatrix} = -1(2k+2) - 2(4-4) + 2(2+2k) = -2k - 2 + 0 + 4 + 4k = 2k + 2$.
**Step:** $z = 2$ gives $\dfrac{2k+2}{5-k} = 2$, so $2k + 2 = 10 - 2k$, $4k = 8$ and $k = 2$.

---

# Lesson: recap
:: id=cramers-rule-3x3-recap minutes=4

## Method
:: role=tutorial kp=cramers-rule-3x3

For a $3\times 3$ system with coefficient determinant $D \ne 0$, Cramer's rule gives $x = D_x / D$, $y = D_y / D$ and $z = D_z / D$. $D_x$, $D_y$ and $D_z$ replace the column of that unknown by the right-hand side column, keeping every missing coefficient as a $0$. To find one unknown, compute only $D$ and that unknown's determinant. If a coefficient $k$ is unknown and one component is given, write the component as a ratio of determinants and solve the resulting equation for $k$.

Example: $\begin{cases} x + y = 3 \\ y + z = 5 \\ x + z = 4 \end{cases}$ has $D = \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} = 1(1) - 1(0-1) + 0 = 2$, $D_x = \begin{vmatrix} 3 & 1 & 0 \\ 5 & 1 & 1 \\ 4 & 0 & 1 \end{vmatrix} = 3(1) - 1(5-4) + 0 = 2$, $D_y = \begin{vmatrix} 1 & 3 & 0 \\ 0 & 5 & 1 \\ 1 & 4 & 1 \end{vmatrix} = 1(5-4) - 3(0-1) + 0 = 4$, $D_z = \begin{vmatrix} 1 & 1 & 3 \\ 0 & 1 & 5 \\ 1 & 0 & 4 \end{vmatrix} = 1(4) - 1(0-5) + 3(0-1) = 6$, so $x = 1$, $y = 2$, $z = 3$.
