---
topic: cramers-rule-2x2
title: Cramer's rule for 2×2 systems
order: 410
kps:
  - key: cramers-rule-2x2
    title: "Solving a 2×2 system with Cramer's rule, building D, D_x and D_y, and using the rule to find an unknown coefficient"
    prerequisites: [determinant-2x2/determinant-2x2, systems-as-matrix-equations/system-as-matrix-equation]
---

# Lesson: full
:: id=cramers-rule-2x2-lesson minutes=20 title="Cramer's rule for 2×2 systems"

## Solving with determinants
:: role=tutorial kp=cramers-rule-2x2

Take a system of two equations in two unknowns,

$$\begin{cases} a_{11}x + a_{12}y = b_1 \\ a_{21}x + a_{22}y = b_2. \end{cases}$$

Its **coefficient determinant** is $D = \begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}$. **Cramer's rule** says that if $D \ne 0$, the system has exactly one solution, and it is

$$x = \frac{D_x}{D}, \qquad y = \frac{D_y}{D}.$$

$D_x$ is the determinant $D$ with its **first column** (the $x$ coefficients) replaced by the right-hand side column $(b_1,\ b_2)$. $D_y$ is $D$ with its **second column** replaced by the same column:

$$D_x = \begin{vmatrix} b_1 & a_{12} \\ b_2 & a_{22} \end{vmatrix}, \qquad D_y = \begin{vmatrix} a_{11} & b_1 \\ a_{21} & b_2 \end{vmatrix}.$$

The rule needs $D \ne 0$ because we divide by $D$.

---

## Example: solving a system
:: role=example kp=cramers-rule-2x2 id=cramers-rule-2x2-sec1

Solve

$$\begin{cases} 3x + 2y = 8 \\ x - y = 1. \end{cases}$$

**Step 1: the coefficient determinant.** $D = \begin{vmatrix} 3 & 2 \\ 1 & -1 \end{vmatrix} = 3\cdot(-1) - 2\cdot 1 = -5$. It is not $0$, so Cramer's rule applies.

**Step 2: $D_x$.** Replace the first column by the right-hand sides $(8,\ 1)$: $D_x = \begin{vmatrix} 8 & 2 \\ 1 & -1 \end{vmatrix} = 8\cdot(-1) - 2\cdot 1 = -10$.

**Step 3: $D_y$.** Replace the second column by $(8,\ 1)$: $D_y = \begin{vmatrix} 3 & 8 \\ 1 & 1 \end{vmatrix} = 3\cdot 1 - 8\cdot 1 = -5$.

**Step 4: divide.** $x = \dfrac{-10}{-5} = 2$ and $y = \dfrac{-5}{-5} = 1$.

**Step 5: check.** $3\cdot 2 + 2\cdot 1 = 8$ and $2 - 1 = 1$. Both equations hold.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-1a
? Use Cramer's rule to solve

$$\begin{cases} 4x + 3y = 6 \\ 2x - y = 8. \end{cases}$$

**Input:** $x =$
**Answer:** 3
**Input:** $y =$
**Answer:** -2

**Solution:**
**Step:** Cramer's rule says $x = D_x/D$ and $y = D_y/D$, where $D$ is the coefficient determinant, $D_x$ replaces its first column by the right-hand sides and $D_y$ replaces its second column. First $D = \begin{vmatrix} 4 & 3 \\ 2 & -1 \end{vmatrix} = -4 - 6 = -10$, which is not $0$.
**Step:** $D_x = \begin{vmatrix} 6 & 3 \\ 8 & -1 \end{vmatrix} = -6 - 24 = -30$, so $x = \dfrac{-30}{-10} = 3$.
**Step:** $D_y = \begin{vmatrix} 4 & 6 \\ 2 & 8 \end{vmatrix} = 32 - 12 = 20$, so $y = \dfrac{20}{-10} = -2$.
**Step:** Check: $4\cdot 3 + 3\cdot(-2) = 6$ and $2\cdot 3 - (-2) = 8$.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-1b
? Use Cramer's rule to solve

$$\begin{cases} 3x - y = -9 \\ 2x + 3y = 5. \end{cases}$$

**Input:** $x =$
**Answer:** -2
**Input:** $y =$
**Answer:** 3

**Solution:**
**Step:** The coefficient determinant is $D = \begin{vmatrix} 3 & -1 \\ 2 & 3 \end{vmatrix} = 9 + 2 = 11$. It is not $0$, so the system has a unique solution, $x = D_x/D$ and $y = D_y/D$.
**Step:** Replace column $1$ by $(-9,\ 5)$: $D_x = \begin{vmatrix} -9 & -1 \\ 5 & 3 \end{vmatrix} = -27 + 5 = -22$, so $x = \dfrac{-22}{11} = -2$.
**Step:** Replace column $2$ by $(-9,\ 5)$: $D_y = \begin{vmatrix} 3 & -9 \\ 2 & 5 \end{vmatrix} = 15 + 18 = 33$, so $y = \dfrac{33}{11} = 3$.
**Step:** Check: $3(-2) - 3 = -9$ and $2(-2) + 3\cdot 3 = 5$.

---

## Building $D_x$ and $D_y$
:: role=tutorial kp=cramers-rule-2x2

The hardest part of Cramer's rule is building $D_x$ and $D_y$ without a slip. Use one rule: **to build the determinant for an unknown, replace that unknown's column of the coefficient matrix by the column of right-hand sides.** Every other column stays as it is.

The $x$ coefficients make column $1$, the $y$ coefficients make column $2$. So $D_x$ changes column $1$ and $D_y$ changes column $2$. Keep the order of the rows as in the system, and keep the signs: a minus sign in an equation stays in the determinant.

---

## Example: writing out $D_y$
:: role=example kp=cramers-rule-2x2 id=cramers-rule-2x2-sec2

According to Cramer's rule, the unknown $y$ in

$$\begin{cases} 2x - y = 3 \\ 4x + 3y = -1 \end{cases}$$

is $y = D_y / D$. Find the $2\times 2$ matrix whose determinant is $D_y$.

**Step 1: the coefficient matrix.** It is $\begin{bmatrix} 2 & -1 \\ 4 & 3 \end{bmatrix}$. Column $1$ holds the $x$ coefficients and column $2$ holds the $y$ coefficients.

**Step 2: the right-hand column.** The right-hand sides are $3$ and $-1$, so that column is $(3,\ -1)$.

**Step 3: replace column 2.** $y$ is the second unknown, so we replace the second column and keep the first.

**Step 4: answer.** $D_y = \begin{vmatrix} 2 & 3 \\ 4 & -1 \end{vmatrix}$, so the matrix is $\begin{bmatrix} 2 & 3 \\ 4 & -1 \end{bmatrix}$.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-2a
? According to Cramer's rule, the unknown $x$ in

$$\begin{cases} 5x + 2y = -4 \\ -3x + y = 6 \end{cases}$$

is $x = D_x / D$. Find the $2\times 2$ matrix whose determinant is $D_x$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -4 & 2 \\ 6 & 1 \end{pmatrix}

**Solution:**
**Step:** To build the determinant for an unknown, replace that unknown's column of the coefficient matrix by the right-hand side column. The coefficient matrix is $\begin{bmatrix} 5 & 2 \\ -3 & 1 \end{bmatrix}$ and the right-hand side column is $(-4,\ 6)$.
**Step:** $x$ is the first unknown, so we replace the first column of the coefficient matrix and keep the second column $(2,\ 1)$.
**Step:** The matrix is $\begin{bmatrix} -4 & 2 \\ 6 & 1 \end{bmatrix}$, so $D_x = \begin{vmatrix} -4 & 2 \\ 6 & 1 \end{vmatrix}$.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-2b
? According to Cramer's rule, the unknown $y$ in

$$\begin{cases} x - 4y = 7 \\ 2x + 3y = -5 \end{cases}$$

is $y = D_y / D$. Find the $2\times 2$ matrix whose determinant is $D_y$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 7 \\ 2 & -5 \end{pmatrix}

**Solution:**
**Step:** For the unknown $y$ we replace the $y$ column of the coefficient matrix by the right-hand side column. The coefficient matrix is $\begin{bmatrix} 1 & -4 \\ 2 & 3 \end{bmatrix}$ and the right-hand sides are $7$ and $-5$.
**Step:** $y$ is the second unknown, so the second column $(-4,\ 3)$ is replaced by $(7,\ -5)$, and the first column $(1,\ 2)$ stays.
**Step:** The matrix is $\begin{bmatrix} 1 & 7 \\ 2 & -5 \end{bmatrix}$.

---

## Writing an unknown as a ratio
:: role=tutorial kp=cramers-rule-2x2

Sometimes we only want the **form** of the answer, before any arithmetic: the unknown written as a ratio of two determinants. Write $D_y$ in the numerator and $D$ in the denominator, each as a $2\times 2$ determinant with its numbers filled in.

$$y = \frac{\begin{vmatrix} a_{11} & b_1 \\ a_{21} & b_2 \end{vmatrix}}{\begin{vmatrix} a_{11} & a_{12} \\ a_{21} & a_{22} \end{vmatrix}}.$$

The denominator is the same for every unknown. Only the numerator changes.

---

## Example: an unknown as a ratio of determinants
:: role=example kp=cramers-rule-2x2 id=cramers-rule-2x2-sec3

Write $y$ as a ratio of two $2\times 2$ determinants for the system

$$\begin{cases} 3x - 2y = 5 \\ x + 4y = -2. \end{cases}$$

**Step 1: the denominator.** It is the coefficient determinant, built from the numbers in front of $x$ and $y$: $D = \begin{vmatrix} 3 & -2 \\ 1 & 4 \end{vmatrix}$.

**Step 2: the numerator.** For $y$, replace column $2$ by the right-hand sides $5$ and $-2$: $D_y = \begin{vmatrix} 3 & 5 \\ 1 & -2 \end{vmatrix}$.

**Step 3: write the ratio.**

$$y = \frac{\begin{vmatrix} 3 & 5 \\ 1 & -2 \end{vmatrix}}{\begin{vmatrix} 3 & -2 \\ 1 & 4 \end{vmatrix}}.$$

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-3a
? Fill in the blanks so that, by Cramer's rule, $x$ is a ratio of two determinants for the system

$$\begin{cases} 2x + 5y = 9 \\ -x + 3y = 4. \end{cases}$$

**Template:** $x = \dfrac{\begin{vmatrix} \blank{9} & \blank{5} \\ \blank{4} & \blank{3} \end{vmatrix}}{\begin{vmatrix} \blank{2} & \blank{5} \\ \blank{-1} & \blank{3} \end{vmatrix}}$

**Solution:**
**Step:** Cramer's rule gives $x = D_x / D$. The denominator $D$ is the coefficient determinant, with the $x$ coefficients $2$ and $-1$ in column $1$ and the $y$ coefficients $5$ and $3$ in column $2$.
**Step:** The numerator $D_x$ replaces column $1$ with the right-hand sides $9$ and $4$. Column $2$ stays $(5,\ 3)$.
**Step:** So the numerator is $\begin{vmatrix} 9 & 5 \\ 4 & 3 \end{vmatrix}$ and the denominator is $\begin{vmatrix} 2 & 5 \\ -1 & 3 \end{vmatrix}$. Mind the sign: the $-1$ stays negative, as in the second equation.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-3b
? Fill in the blanks so that, by Cramer's rule, $y$ is a ratio of two determinants for the system

$$\begin{cases} 4x - y = 7 \\ 3x + 2y = -1. \end{cases}$$

**Template:** $y = \dfrac{\begin{vmatrix} \blank{4} & \blank{7} \\ \blank{3} & \blank{-1} \end{vmatrix}}{\begin{vmatrix} \blank{4} & \blank{-1} \\ \blank{3} & \blank{2} \end{vmatrix}}$

**Solution:**
**Step:** For $y$ we use $y = D_y / D$. The denominator is the coefficient determinant, with column $1$ holding the $x$ coefficients $4$ and $3$ and column $2$ holding the $y$ coefficients $-1$ and $2$.
**Step:** The numerator $D_y$ keeps column $1$, $(4,\ 3)$, and replaces column $2$ with the right-hand sides $7$ and $-1$.
**Step:** So the numerator is $\begin{vmatrix} 4 & 7 \\ 3 & -1 \end{vmatrix}$ and the denominator is $\begin{vmatrix} 4 & -1 \\ 3 & 2 \end{vmatrix}$.

---

## Using one known value
:: role=tutorial kp=cramers-rule-2x2

Cramer's rule is also an equation. If we are told one component of the solution, say $y = 3$, then $y = D_y / D$ becomes $3 = D_y / D$, so $D = D_y / 3$. When a coefficient $k$ is unknown, $D$ contains $k$ and $D_y$ may not, so this equation can be solved for $k$.

Be careful about which determinant goes where. If $y = c$, then $D = D_y / c$, not $D_y = D / c$.

---

## Example: finding a coefficient
:: role=example kp=cramers-rule-2x2 id=cramers-rule-2x2-sec4

Let $\langle x,\ 3\rangle$ be the solution of

$$\begin{cases} 3x + y = 3 \\ 2x + ky = 6. \end{cases}$$

Which of these equations can be solved to find $k$?

I. $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 12$

II. $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 4$

III. $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 36$

**Step 1: the two determinants.** $D = \begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix}$ contains $k$. $D_y = \begin{vmatrix} 3 & 3 \\ 2 & 6 \end{vmatrix} = 18 - 6 = 12$ does not.

**Step 2: use the known value.** Cramer's rule gives $y = D_y / D$, and $y = 3$. So $3 = \dfrac{12}{D}$, which gives $D = 4$.

**Step 3: compare.** The equation is $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 4$, which is II. I sets $D = D_y$, and III sets $D = 3D_y$. Both mix up the division.

**Step 4: answer.** II only. It gives $3k - 2 = 4$, so $k = 2$.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-4a
? Let $\langle x,\ 2\rangle$ be the solution of

$$\begin{cases} 3x + y = 2 \\ 2x + ky = 6. \end{cases}$$

Which of these equations can be solved to find $k$?

I. $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 7$

II. $\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = 28$

III. $2\begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix} = \begin{vmatrix} 3 & 2 \\ 2 & 6 \end{vmatrix}$

1. I only
2. III only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** By Cramer's rule $y = D_y / D$ with $y = 2$. Here $D = \begin{vmatrix} 3 & 1 \\ 2 & k \end{vmatrix}$ holds $k$, and $D_y = \begin{vmatrix} 3 & 2 \\ 2 & 6 \end{vmatrix} = 18 - 4 = 14$.
**Step:** So $2 = \dfrac{14}{D}$, which gives $D = 7$. That is equation I, so I works.
**Step:** II sets $D = 28 = 2\cdot D_y$, which multiplies by $y$ instead of dividing. II fails.
**Step:** III says $2D = D_y$. That is the same as $D = D_y / 2 = 7$, just with the division cleared, so III works. I and III are correct, which is option 3.

---

:: role=check kp=cramers-rule-2x2 id=cramers-rule-2x2-check-4b
? Let $\langle 2,\ y\rangle$ be the solution of

$$\begin{cases} kx + 2y = 8 \\ 3x - y = 5. \end{cases}$$

Which of these equations can be solved to find $k$?

I. $\begin{vmatrix} k & 2 \\ 3 & -1 \end{vmatrix} = -36$

II. $\begin{vmatrix} k & 2 \\ 3 & -1 \end{vmatrix} = -9$

III. $2\begin{vmatrix} k & 2 \\ 3 & -1 \end{vmatrix} = \begin{vmatrix} 8 & 2 \\ 5 & -1 \end{vmatrix}$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 5

**Solution:**
**Step:** By Cramer's rule $x = D_x / D$ with $x = 2$. Now $D = \begin{vmatrix} k & 2 \\ 3 & -1 \end{vmatrix}$ holds $k$, and $D_x = \begin{vmatrix} 8 & 2 \\ 5 & -1 \end{vmatrix} = -8 - 10 = -18$.
**Step:** So $2 = \dfrac{-18}{D}$, which gives $D = -9$. That is equation II, so II works.
**Step:** I sets $D = -36 = 2\cdot D_x$, which multiplies by $x$ instead of dividing. I fails.
**Step:** III says $2D = D_x$, which means $D = D_x / 2 = -9$. It is II with the division cleared, so III works. II and III are correct, which is option 5.

---

# Lesson: recap
:: id=cramers-rule-2x2-recap minutes=4

## Method
:: role=tutorial kp=cramers-rule-2x2

For a $2\times 2$ system with coefficient determinant $D \ne 0$, Cramer's rule gives $x = D_x / D$ and $y = D_y / D$. $D_x$ replaces the $x$ column of the coefficient matrix by the right-hand side column, and $D_y$ replaces the $y$ column. If one component of the solution is known, the equation $x = D_x / D$ (or $y = D_y / D$) can be solved for an unknown coefficient.

Example: $\begin{cases} x + 2y = 7 \\ 3x - y = 7 \end{cases}$ has $D = -1 - 6 = -7$, $D_x = \begin{vmatrix} 7 & 2 \\ 7 & -1 \end{vmatrix} = -21$ and $D_y = \begin{vmatrix} 1 & 7 \\ 3 & 7 \end{vmatrix} = -14$, so $x = 3$ and $y = 2$.
