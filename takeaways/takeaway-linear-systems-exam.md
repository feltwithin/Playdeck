## Welcome

This is the **exam set** for linear systems (TakeAway "Augmented Matrices", Parts 1–3). It collects every question of Dr. Tran's sheet **"Linear Equation Systems"** (#1–#6, which are also "Linear Algebra" #1–#6), the systems on the **"Matrices"** sheet (#22–#24, #29), and the system questions of the past papers, each with a full worked solution.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has four sections: systems as matrices (3 questions), reading solutions from echelon forms (4), Gaussian elimination (9) and parameters and pivots (5). Each section starts with a one-card reminder of the method.

Three keys on the sheets are wrong, and the solutions here say so: "Matrices" #22 (the particular solution), "Linear Equation Systems" #5(c) (one sign) and the Midterm WS23/24 system (the values of $x$ and $y$).

---

## Section 1: Systems as Matrices

**The method.**

- An equation is **linear** when each unknown appears only to the first power, multiplied by a constant: no $\sqrt{x}$, no $x^{-2}$, no $x_1x_2$. The constants themselves may be any real numbers, such as $\pi$ or $\sqrt2$.
- The **coefficient matrix** has one row per equation and one column per unknown. A missing unknown gets a $0$. The **augmented matrix** adds the right-hand sides as a last column.
- **Row echelon form:** zero rows at the bottom, and each leading entry (pivot) is strictly to the right of the pivot above it.

---

## Linear Equation Systems #1

? Which of these are linear equations in $x_1, x_2, x_3$? (a) $x_1 + 5x_2 - \sqrt{x_3} = 1$; (b) $x_1^{-2} + x_2 + 8x_3 = 5$; (c) $\pi x_1 - \sqrt2\,x_2 + \tfrac13x_3 = 7^{1/3}$; (d) $x_1 - 3x_2 + \dfrac{\sqrt4 - \sqrt[3]{2}}{\sqrt5}\,x_3 = 2$.

**Step:** (a) $\sqrt{x_3} = x_3^{1/2}$ is a power other than $1$ of an unknown. Not linear.

**Step:** (b) $x_1^{-2}$ is a power $-2$ of an unknown. Not linear.

**Step:** (c) The roots and $\pi$ are attached to **constants**: $\pi$, $\sqrt2$, $\tfrac13$ and $7^{1/3}$ are just numbers. Each unknown appears to the first power. Linear.

**Step:** (d) $\dfrac{\sqrt4 - \sqrt[3]{2}}{\sqrt5}$ is one (strange-looking) number, the coefficient of $x_3$. Linear.

**Answer:** (c) and (d) are linear; (a) and (b) are not.

---

## Linear Equation Systems #2, Final Exam WS20/21 Q3(a), Practice Test WS19/20 Q2(a)

? Write the coefficient and augmented matrices of: (LS #2(a)) $x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10$, $x_2 - 3x_3 + 3x_4 + x_5 = -5$, $x_4 - x_5 = 4$; (LS #2(b)) $x_1 - 2x_2 - x_3 + 3x_4 = 0$, $x_3 + x_4 = 3$, $x_4 = 5$; (E20) the coefficient matrix of $x + 2y - z + 2t = 0$, $2x + 4y + z - 2t = 0$, $3x + 6y + 2z - 6t = 0$; (PT) $x_1 + 2x_2 + \lambda x_3 = -3$, $-2x_1 + x_2 - 2\lambda x_3 = 6$, $2x_1 + 5x_2 - x_3 = 3$.

**Step:** (LS #2(a)) Five unknowns, so five columns, and a $0$ for each missing unknown:
$$\left[\begin{array}{ccccc|c} 1 & -7 & 2 & -5 & 8 & 10 \\ 0 & 1 & -3 & 3 & 1 & -5 \\ 0 & 0 & 0 & 1 & -1 & 4 \end{array}\right]$$
The coefficient matrix is the part left of the bar.

**Step:** (LS #2(b))
$$\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 1 & 1 & 3 \\ 0 & 0 & 0 & 1 & 5 \end{array}\right]$$

**Step:** (E20) $\begin{bmatrix} 1 & 2 & -1 & 2 \\ 2 & 4 & 1 & -2 \\ 3 & 6 & 2 & -6 \end{bmatrix}$. The system is homogeneous (all right sides $0$), so the augmented matrix only adds a column of zeros.

**Step:** (PT) The parameter $\lambda$ is a number, so it stays inside the matrix:
$$\left[\begin{array}{ccc|c} 1 & 2 & \lambda & -3 \\ -2 & 1 & -2\lambda & 6 \\ 2 & 5 & -1 & 3 \end{array}\right]$$

**Answer:** The four matrices above (coefficient matrix = everything left of the bar).

---

## Linear Equation Systems #3 (and Linear Algebra #3)

? Is the coefficient part (left of the bar) in row echelon form? (a) $\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$, (b) $\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 3 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$, (c) $\left[\begin{array}{ccc|c} 0 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]$, (d) $\left[\begin{array}{cccc|c} 1 & 1 & 0 & 1 & 1 \\ 0 & 2 & 0 & 2 & 2 \\ 0 & 0 & 0 & 3 & 3 \\ 0 & 0 & 0 & 0 & 4 \end{array}\right]$.

**Step:** (a) Left part $\begin{bmatrix} 1 & 0 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 0 \end{bmatrix}$: pivots in columns $1$ and $2$, moving right, and the zero row is at the bottom. Yes.

**Step:** (b) Pivots in columns $1$ and $3$, moving right; the zero row is at the bottom. Yes. (A pivot may skip a column.)

**Step:** (c) The **first** row is a zero row, above non-zero rows. No.

**Step:** (d) Left part has pivots in columns $1$, $2$ and $4$, moving right, and a zero row at the bottom. Yes. (The $4$ right of the bar does not count: it is not in the coefficient part.)

**Answer:** (a) yes, (b) yes, (c) no, (d) yes. "Linear Algebra" #3 has the same four shapes with other numbers on the right of the bar, and the same verdicts.

---

## Section 2: Reading Solutions From Echelon Forms

**The method.**

1. **Inconsistent?** A row $[0\ \cdots\ 0 \mid c]$ with $c \ne 0$ says $0 = c$: no solution. Check this first.
2. **Pivot columns** give the **leading** (basic) variables. Every other variable is **free**: it can be any number.
3. **Back-substitute** from the bottom row up, writing each leading variable in terms of the free ones.

In **reduced** row echelon form (pivots $1$, zeros above and below each pivot), step 3 is only reading off: each row gives one leading variable directly.

---

## Linear Equation Systems #2(a): Solve

? Solve the system $x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10$, $x_2 - 3x_3 + 3x_4 + x_5 = -5$, $x_4 - x_5 = 4$.

**Step:** The matrix is already in echelon form, with pivots in columns $1$, $2$ and $4$. So $x_3$ and $x_5$ are free.

**Step:** Bottom row: $x_4 = 4 + x_5$.

**Step:** Middle row: $x_2 = -5 + 3x_3 - 3x_4 - x_5 = -5 + 3x_3 - 3(4 + x_5) - x_5 = -17 + 3x_3 - 4x_5$.

**Step:** Top row: $x_1 = 10 + 7x_2 - 2x_3 + 5x_4 - 8x_5$. Substitute: $10 + 7(-17 + 3x_3 - 4x_5) - 2x_3 + 5(4 + x_5) - 8x_5 = -89 + 19x_3 - 31x_5$.

**Step:** Write it as a vector with $x_3 = s$, $x_5 = t$: $\mathbf{x} = (-89, -17, 0, 4, 0) + s(19, 3, 1, 0, 0) + t(-31, -4, 0, 1, 1)$.

**Answer:** $x_1 = -89 + 19s - 31t$, $x_2 = -17 + 3s - 4t$, $x_3 = s$, $x_4 = 4 + t$, $x_5 = t$.

---

## Linear Equation Systems #2(b): Solve

? Solve the system $x_1 - 2x_2 - x_3 + 3x_4 = 0$, $x_3 + x_4 = 3$, $x_4 = 5$.

**Step:** Pivots in columns $1$, $3$ and $4$, so $x_2$ is free.

**Step:** Bottom row: $x_4 = 5$. Middle row: $x_3 = 3 - 5 = -2$.

**Step:** Top row: $x_1 = 2x_2 + x_3 - 3x_4 = 2x_2 - 2 - 15 = 2x_2 - 17$.

**Answer:** $\mathbf{x} = (-17, 0, -2, 5) + t(2, 1, 0, 0)$, $t \in \mathbb{R}$.

---

## Linear Equation Systems #3: Solve

? Solve the systems with the augmented matrices (a)–(d) of LS #3 (previous section).

**Step:** (a) The last row is $[0\ 0\ 0 \mid 1]$: $0 = 1$. Inconsistent, no solution.

**Step:** (c) The last row is $[0\ 0\ 0 \mid 1]$ again. (The zero row on top is harmless; the problem is the last row.) Inconsistent.

**Step:** (d) The last row is $[0\ 0\ 0\ 0 \mid 4]$: $0 = 4$. Inconsistent.

**Step:** (b) The zero row says $0 = 0$, so the system is consistent. Pivots in columns $1$ and $3$; $x_2 = y$ and $x_4 = t$ are free. Row 2: $3x_3 + x_4 = 3$, so $x_3 = 1 - \tfrac13t$.

**Step:** Row 1: $x_1 = 2x_2 + x_3 - 3x_4 = 2y + 1 - \tfrac13t - 3t = 1 + 2y - \tfrac{10}{3}t$.

**Answer:** (a), (c), (d) have no solution. (b): $\mathbf{x} = \left(1 + 2y - \tfrac{10}{3}t,\ y,\ 1 - \tfrac13t,\ t\right)$, $y, t \in \mathbb{R}$.

---

## Linear Equation Systems #4

? Each matrix is the reduced row echelon form of an augmented matrix. Solve the system. (a) $\left[\begin{array}{ccc|c} 1 & 0 & 0 & 5 \\ 0 & 1 & 0 & -2 \\ 0 & 0 & 1 & 4 \end{array}\right]$ in $x, y, z$; (b) $\left[\begin{array}{cccc|c} 1 & 0 & 0 & 4 & -1 \\ 0 & 1 & 0 & 2 & 6 \\ 0 & 0 & 1 & 3 & 2 \end{array}\right]$ in $x, y, z, t$; (c) $\left[\begin{array}{ccccc|c} 1 & 6 & 0 & 0 & 4 & -2 \\ 0 & 0 & 1 & 0 & 3 & 1 \\ 0 & 0 & 0 & 1 & 5 & 2 \\ 0 & 0 & 0 & 0 & 0 & 0 \end{array}\right]$ in $x, y, z, w, v$; (d) $\left[\begin{array}{ccccc|c} 1 & 2 & 0 & 3 & 0 & 7 \\ 0 & 0 & 1 & 0 & 0 & 1 \\ 0 & 0 & 0 & 0 & 1 & 2 \end{array}\right]$ in $x, y, z, t, w$.

**Step:** (a) Every column has a pivot: $x = 5$, $y = -2$, $z = 4$.

**Step:** (b) Column $4$ ($t$) has no pivot, so $t$ is free. Each row gives one leading variable: $x = -1 - 4t$, $y = 6 - 2t$, $z = 2 - 3t$.

**Step:** (c) Pivots in columns $1, 3, 4$; $y$ and $v$ are free. Rows: $x = -2 - 6y - 4v$, $z = 1 - 3v$, $w = 2 - 5v$.

**Step:** (d) Pivots in columns $1, 3, 5$; $y$ and $t$ are free. Rows: $x = 7 - 2y - 3t$, $z = 1$, $w = 2$.

**Answer:** (a) $(5, -2, 4)$; (b) $(-1, 6, 2, 0) + t(-4, -2, -3, 1)$; (c) $(-2, 0, 1, 2, 0) + y(-6, 1, 0, 0, 0) + v(-4, 0, -3, -5, 1)$; (d) $(7, 0, 1, 0, 2) + y(-2, 1, 0, 0, 0) + t(-3, 0, 0, 1, 0)$.

---

## Section 3: Gaussian Elimination

**The method.**

1. Write the augmented matrix.
2. Column by column, use a pivot to make zeros **below** it: $R_i := R_i - cR_j$. Swap rows if a pivot position holds $0$.
3. Check the last rows for $[0\ \cdots\ 0 \mid c \ne 0]$.
4. Back-substitute (or keep going to reduced form: **Gauss–Jordan**).

Always check the answer in an equation you did not use last. A wrong sign shows up there at once.

---

## Midterm WS23/24 and Final Exam WS22/23 Q1

? True or false? (MT23) "The system $x - 2y = 5$, $2x - 3y = -3$ has a unique solution." (E22) "The system $2x - y = 0$, $10x - 5y = 0$ is inconsistent."

**Step:** (MT23) $R_2 := R_2 - 2R_1$ gives $[0\ \ 1 \mid -13]$. There is a pivot in both columns, so the solution is unique. **True.**

**Step:** Solve it: $y = -13$ and $x = 5 + 2y = -21$. Check: $2(-21) - 3(-13) = -42 + 39 = -3$ ✓. (The key gives $x = -19$, $y = -12$. That pair passes the first equation but fails the second: $2(-19) - 3(-12) = -2 \ne -3$. The verdict "true" is right either way.)

**Step:** (E22) The second equation is $5$ times the first, so $R_2 := R_2 - 5R_1$ gives $[0\ \ 0 \mid 0]$, which says $0 = 0$.

**Step:** A homogeneous system always has the solution $(0, 0)$, so it can never be inconsistent. Here $y$ is free: $x = \tfrac12y$, for example $(1, 2)$.

**Answer:** MT23: true, $(x, y) = (-21, -13)$. E22: false; there are infinitely many solutions $(\tfrac12t, t)$.

---

## Linear Equation Systems #5(a)

? Solve $x + y + 2z = 0$, $2x + 4y - 3z = 1$, $3x + 6y - 5z = 0$.

**Step:** Augmented matrix $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 0 \\ 2 & 4 & -3 & 1 \\ 3 & 6 & -5 & 0 \end{array}\right]$.

**Step:** Column 1: $R_2 := R_2 - 2R_1$ gives $[0\ \ 2\ \ -7 \mid 1]$; $R_3 := R_3 - 3R_1$ gives $[0\ \ 3\ \ -11 \mid 0]$.

**Step:** Column 2: $R_3 := R_3 - \tfrac32R_2$ gives $[0\ \ 0\ \ -\tfrac12 \mid -\tfrac32]$, since $-11 + \tfrac{21}{2} = -\tfrac12$ and $0 - \tfrac32 = -\tfrac32$.

**Step:** Back-substitute: $z = 3$. Then $2y - 21 = 1$, so $y = 11$. Then $x = -y - 2z = -11 - 6 = -17$.

**Step:** Check in equation 3: $3(-17) + 6(11) - 5(3) = -51 + 66 - 15 = 0$ ✓.

**Answer:** $(x, y, z) = (-17, 11, 3)$.

---

## Matrices #29

? Solve by Gauss–Jordan elimination: $x_1 + 2x_2 + x_3 = 1$, $2x_1 + 2x_2 + 8x_3 = -4$, $x_1 - 2x_2 = 2$.

**Step:** Column 1: $R_2 := R_2 - 2R_1$ gives $[0\ \ -2\ \ 6 \mid -6]$; $R_3 := R_3 - R_1$ gives $[0\ \ -4\ \ -1 \mid 1]$.

**Step:** Column 2: $R_3 := R_3 - 2R_2$ gives $[0\ \ 0\ \ -13 \mid 13]$, so $x_3 = -1$.

**Step:** Gauss–Jordan clears **above** the pivots too. Scale: $R_2 := -\tfrac12R_2$ gives $[0\ \ 1\ \ -3 \mid 3]$, and $R_3 := -\tfrac1{13}R_3$ gives $[0\ \ 0\ \ 1 \mid -1]$.

**Step:** $R_2 := R_2 + 3R_3$ gives $[0\ \ 1\ \ 0 \mid 0]$. $R_1 := R_1 - R_3$ gives $[1\ \ 2\ \ 0 \mid 2]$, then $R_1 := R_1 - 2R_2$ gives $[1\ \ 0\ \ 0 \mid 2]$.

**Step:** Check in equation 3: $2 - 2(0) = 2$ ✓.

**Answer:** $(x_1, x_2, x_3) = (2, 0, -1)$.

---

## Linear Equation Systems #5(b)

? Solve $2x + 2y + 2z = 0$, $-2x + 5y + 2z = 1$, $8x + y + 4z = -1$.

**Step:** Halve row 1: $[1\ \ 1\ \ 1 \mid 0]$.

**Step:** Column 1: $R_2 := R_2 + 2R_1$ gives $[0\ \ 7\ \ 4 \mid 1]$; $R_3 := R_3 - 8R_1$ gives $[0\ \ -7\ \ -4 \mid -1]$.

**Step:** $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0 \mid 0]$. No contradiction, and column 3 has no pivot: $z$ is free.

**Step:** Row 2: $7y = 1 - 4z$, so $y = \tfrac17 - \tfrac47z$. Row 1: $x = -y - z = -\tfrac17 + \tfrac47z - z = -\tfrac17 - \tfrac37z$.

**Answer:** $(x, y, z) = \left(-\tfrac17 - \tfrac37t,\ \tfrac17 - \tfrac47t,\ t\right)$, $t \in \mathbb{R}$.

---

## Linear Equation Systems #5(c)

? Solve $x + 2y - t + w = 1$, $3y + z - w = 2$, $z + 7t = 1$ (unknowns $x, y, z, t, w$).

**Step:** In the order $x, y, z, t, w$ the matrix is already in echelon form, with pivots for $x$, $y$ and $z$. So $t$ and $w$ are free.

**Step:** Row 3: $z = 1 - 7t$.

**Step:** Row 2: $3y = 2 - z + w = 2 - (1 - 7t) + w = 1 + 7t + w$, so $y = \tfrac13 + \tfrac73t + \tfrac13w$.

**Step:** Row 1: $x = 1 - 2y + t - w = 1 - \tfrac23 - \tfrac{14}{3}t - \tfrac23w + t - w = \tfrac13 - \tfrac{11}{3}t - \tfrac53w$.

**Step:** Check with $t = 1$, $w = 0$: $x = -\tfrac{10}{3}$, $y = \tfrac83$, $z = -6$. Row 1: $-\tfrac{10}{3} + \tfrac{16}{3} - 1 + 0 = 1$ ✓. (The sheet's key has $+\tfrac{11}{3}t$ in $x$; that sign is wrong.)

**Answer:** $x = \tfrac13 - \tfrac{11}{3}t - \tfrac53w$, $y = \tfrac13 + \tfrac73t + \tfrac13w$, $z = 1 - 7t$, with $t, w$ free.

---

## Linear Equation Systems #5(d)

? Solve $x - 2y + z - 4t = 1$, $x + 3y + 7z + 2t = 2$, $x - 12y - 11z - 16t = 5$.

**Step:** Column 1: $R_2 := R_2 - R_1$ gives $[0\ \ 5\ \ 6\ \ 6 \mid 1]$; $R_3 := R_3 - R_1$ gives $[0\ \ -10\ \ -12\ \ -12 \mid 4]$.

**Step:** Column 2: $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ \ 0 \mid 6]$.

**Step:** That row says $0 = 6$.

**Answer:** The system is inconsistent: no solution.

---

## Linear Equation Systems #5(e)

? Solve $2I_1 - I_2 + 3I_3 + 4I_4 = 9$, $I_1 - 2I_3 + 7I_4 = 11$, $3I_1 - 3I_2 + I_3 + 5I_4 = 8$, $2I_1 + I_2 + 4I_3 + 4I_4 = 10$.

**Step:** Swap $R_1 \leftrightarrow R_2$ to get a pivot $1$: $R_1 = [1\ \ 0\ \ -2\ \ 7 \mid 11]$.

**Step:** Column 1: $R_2 := R_2 - 2R_1 = [0\ \ -1\ \ 7\ \ -10 \mid -13]$, $R_3 := R_3 - 3R_1 = [0\ \ -3\ \ 7\ \ -16 \mid -25]$, $R_4 := R_4 - 2R_1 = [0\ \ 1\ \ 8\ \ -10 \mid -12]$.

**Step:** Column 2: $R_3 := R_3 - 3R_2 = [0\ \ 0\ \ -14\ \ 14 \mid 14]$, which divides by $-14$ to $[0\ \ 0\ \ 1\ \ -1 \mid -1]$. $R_4 := R_4 + R_2 = [0\ \ 0\ \ 15\ \ -20 \mid -25]$, which divides by $5$ to $[0\ \ 0\ \ 3\ \ -4 \mid -5]$.

**Step:** Column 3: $R_4 := R_4 - 3R_3 = [0\ \ 0\ \ 0\ \ -1 \mid -2]$, so $I_4 = 2$.

**Step:** Back-substitute: $I_3 = -1 + I_4 = 1$; $-I_2 + 7(1) - 10(2) = -13$ gives $I_2 = 0$; $I_1 = 11 + 2(1) - 7(2) = -1$.

**Step:** Check in equation 4: $2(-1) + 0 + 4(1) + 4(2) = 10$ ✓.

**Answer:** $(I_1, I_2, I_3, I_4) = (-1, 0, 1, 2)$.

---

## Linear Equation Systems #5(f)

? Solve $2u - v = 0$, $-u + 2v - w = 0$, $-v + 2w - z = 0$, $-w + 2z = 5$.

**Step:** Each equation brings in one new unknown, so substitution works well. Equation 1: $v = 2u$.

**Step:** Equation 2: $w = -u + 2v = -u + 4u = 3u$.

**Step:** Equation 3: $z = -v + 2w = -2u + 6u = 4u$.

**Step:** Equation 4: $-3u + 8u = 5$, so $5u = 5$ and $u = 1$.

**Answer:** $(u, v, w, z) = (1, 2, 3, 4)$. Check in equation 4: $-3 + 8 = 5$ ✓.

---

## Matrices #22

? Solve $x_1 + 2x_2 + 3x_3 - 4x_4 = 2$, $x_1 - 2x_2 + x_3 - 2x_4 = -2$, $3x_1 - 2x_2 + 5x_3 - 8x_4 = -2$, $3x_1 + 2x_2 + 7x_3 - 10x_4 = 2$.

**Step:** Column 1: $R_2 := R_2 - R_1 = [0\ \ -4\ \ -2\ \ 2 \mid -4]$, $R_3 := R_3 - 3R_1 = [0\ \ -8\ \ -4\ \ 4 \mid -8]$, $R_4 := R_4 - 3R_1 = [0\ \ -4\ \ -2\ \ 2 \mid -4]$.

**Step:** Column 2: $R_3 := R_3 - 2R_2$ and $R_4 := R_4 - R_2$ both give zero rows. So $x_3 = s$ and $x_4 = t$ are free.

**Step:** Row 2: $-4x_2 - 2s + 2t = -4$, so $x_2 = 1 - \tfrac12s + \tfrac12t$.

**Step:** Row 1: $x_1 = 2 - 2x_2 - 3s + 4t = 2 - 2 + s - t - 3s + 4t = -2s + 3t$.

**Step:** Check with $s = t = 0$: $(0, 1, 0, 0)$ gives $2 = 2$, $-2 = -2$, $-2 = -2$, $2 = 2$ ✓. (The sheet's key starts from $(0, \tfrac12, 0, 0)$, which fails the first equation: $1 \ne 2$. Its two direction vectors are right.)

**Answer:** $\mathbf{x} = (0, 1, 0, 0) + s\left(-2, -\tfrac12, 1, 0\right) + t\left(3, \tfrac12, 0, 1\right)$.

---

## Section 4: Parameters and Pivots

**The method.** With a parameter ($a$, $\lambda$) in the system:

1. Eliminate as usual, keeping the parameter in the entries. Do **not** divide by an expression that could be $0$.
2. The last row looks like $[0\ \cdots\ 0\ \ p(a) \mid q(a)]$.
3. Read the cases:

| last row | solutions |
|---|---|
| $p(a) \ne 0$ | exactly one |
| $p(a) = 0$ and $q(a) \ne 0$ | none |
| $p(a) = 0$ and $q(a) = 0$ | infinitely many |

---

## Linear Equation Systems #6

? For which $a$ does $x + 2y - 3z = 4$, $3x - y + 5z = 2$, $4x + y + (a^2 - 14)z = a + 2$ have no solution, exactly one solution, infinitely many solutions?

**Step:** Column 1: $R_2 := R_2 - 3R_1$ gives $[0\ \ -7\ \ 14 \mid -10]$; $R_3 := R_3 - 4R_1$ gives $[0\ \ -7\ \ a^2 - 2 \mid a - 14]$.

**Step:** Column 2: $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ a^2 - 16 \mid a - 4]$.

**Step:** $a^2 - 16 = (a - 4)(a + 4)$. If $a \ne \pm4$, the last pivot is non-zero: exactly one solution.

**Step:** $a = -4$: the row is $[0\ 0\ 0 \mid -8]$, so $0 = -8$: no solution.

**Step:** $a = 4$: the row is $[0\ 0\ 0 \mid 0]$, and $z$ is free: infinitely many solutions.

**Answer:** No solution for $a = -4$; exactly one for $a \ne \pm4$; infinitely many for $a = 4$.

---

## Matrices #23

? For which $a$ is $x_1 + 2x_2 + 3x_3 = 2$, $x_1 - 2x_2 + x_3 = 2$, $x_1 + 2x_3 = a$ solvable? Solve it for that $a$.

**Step:** Column 1: $R_2 := R_2 - R_1$ gives $[0\ \ -4\ \ -2 \mid 0]$; $R_3 := R_3 - R_1$ gives $[0\ \ -2\ \ -1 \mid a - 2]$.

**Step:** Column 2: $R_3 := R_3 - \tfrac12R_2$ gives $[0\ \ 0\ \ 0 \mid a - 2]$.

**Step:** The row says $0 = a - 2$. So the system is solvable only for $a = 2$, and then $x_3 = t$ is free.

**Step:** Row 2: $-4x_2 - 2t = 0$, so $x_2 = -\tfrac12t$. Row 1: $x_1 = 2 - 2x_2 - 3t = 2 + t - 3t = 2 - 2t$.

**Answer:** Only $a = 2$; then $\mathbf{x} = \left(2 - 2t,\ -\tfrac12t,\ t\right)$.

---

## Matrices #24

? Solve $x - y + z = a$, $x + y + 3z = a + 2$, $2x - 2y + (a + 1)z = a + 1$ for every value of $a$.

**Step:** Column 1: $R_2 := R_2 - R_1$ gives $[0\ \ 2\ \ 2 \mid 2]$; $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ a - 1 \mid 1 - a]$.

**Step:** Case $a \ne 1$: divide row 3 by $a - 1$: $z = \tfrac{1 - a}{a - 1} = -1$.

**Step:** Then row 2 gives $y = 1 - z = 2$, and row 1 gives $x = a + y - z = a + 3$.

**Step:** Case $a = 1$: row 3 is $[0\ 0\ 0 \mid 0]$, so $z = t$ is free. Row 2: $y = 1 - t$. Row 1: $x = 1 + y - z = 2 - 2t$.

**Answer:** $a \ne 1$: the unique solution $(a + 3,\ 2,\ -1)$. $a = 1$: $(2 - 2t,\ 1 - t,\ t)$, $t \in \mathbb{R}$.

---

## Practice Test WS19/20 Q2(b)

? For the system $x_1 + 2x_2 + \lambda x_3 = -3$, $-2x_1 + x_2 - 2\lambda x_3 = 6$, $2x_1 + 5x_2 - x_3 = 3$, find the determinant of the coefficient matrix. For which $\lambda$ is there a unique solution?

**Step:** Eliminate. $R_2 := R_2 + 2R_1$ gives $[0\ \ 5\ \ 0 \mid 0]$; $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ -1 - 2\lambda \mid 9]$.

**Step:** $R_3 := R_3 - \tfrac15R_2$ gives $[0\ \ 0\ \ -1 - 2\lambda \mid 9]$.

**Step:** These row operations do not change the determinant, so it is the product of the pivots: $\det = 1 \cdot 5 \cdot (-1 - 2\lambda) = -10\lambda - 5$.

**Step:** A unique solution needs a non-zero last pivot: $-1 - 2\lambda \ne 0$, that is, $\lambda \ne -\tfrac12$. For $\lambda = -\tfrac12$ the last row says $0 = 9$: no solution.

**Step:** For $\lambda \ne -\tfrac12$: $x_2 = 0$, $x_3 = \tfrac{-9}{2\lambda + 1}$ and $x_1 = -3 - \lambda x_3 = \tfrac{3\lambda - 3}{2\lambda + 1}$.

**Answer:** $\det = -10\lambda - 5$; a unique solution exactly when $\lambda \ne -\tfrac12$.

---

## Practice Test WS19/20 Q3(a), (b)

? Reduce $A = \begin{bmatrix} 0 & 0 & 0 & 3 & 1 \\ 2 & 1 & -2 & 0 & 0 \\ -4 & -2 & 4 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \end{bmatrix}$ to an echelon form. How many pivots does it have?

**Step:** Row 1 starts with $0$, so swap $R_1 \leftrightarrow R_2$ to bring a non-zero entry to the top: $R_1 = [2\ \ 1\ \ -2\ \ 0\ \ 0]$.

**Step:** Column 1: $R_3 := R_3 + 2R_1$ gives the zero row $[0\ \ 0\ \ 0\ \ 0\ \ 0]$.

**Step:** Columns 2 and 3: below row 1, column 2 is all zeros, so the next pivot is in column 3. Move the row $[0\ \ 0\ \ 2\ \ -3\ \ 0]$ up to row 2, and $[0\ \ 0\ \ 0\ \ 3\ \ 1]$ to row 3. The zero row goes to the bottom.

**Step:** The result is in echelon form:
$$\begin{bmatrix} 2 & 1 & -2 & 0 & 0 \\ 0 & 0 & 2 & -3 & 0 \\ 0 & 0 & 0 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$$

**Answer:** Pivots in columns $1$, $3$ and $4$: **3 pivots**, so $\operatorname{rank} A = 3$. (Part (c), bases of the column and null space, is in Vector Spaces Exam Set 2.)

---

## Wrap-Up

The patterns of this set:

- **Linear equation:** unknowns only to the first power, times constants. Odd-looking constants ($\pi$, $\sqrt[3]2$) are fine.
- **Matrices:** one column per unknown (zeros for missing ones); the right sides form the last column.
- **Echelon form:** zero rows at the bottom; pivots move strictly right.
- **Reading solutions:** first look for $[0 \cdots 0 \mid c \ne 0]$. Pivot columns are leading variables; the rest are free. Back-substitute from the bottom.
- **Elimination:** zeros below each pivot, swap when a pivot is $0$, and check in an unused equation.
- **Parameters:** last row $[0 \cdots 0\ \ p(a) \mid q(a)]$: $p \ne 0$ one solution; $p = 0,\ q \ne 0$ none; $p = q = 0$ infinitely many.
- **Determinant from elimination:** without swaps or scaling, it is the product of the pivots.

Next: the **Matrices Exam Sets**.
