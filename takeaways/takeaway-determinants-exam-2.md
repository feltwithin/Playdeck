## Welcome

This is the second **exam set** for the series **Determinants**. It collects every question from Dr. Tran's exercise sheets and exams on **zero determinants and parameters**, **areas and volumes**, **Cramer's rule** and **inverses by cofactors**. Each one has a full worked solution. Sources: the sheets **"Matrices"** (#19, #21, #28, #30) and **"Linear Algebra"** (#23, #31–#35), the **Final Exam WS20/21**, the **Practice Test WS19/20** and the **Midterm WS23/24**.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has five sections: zero determinants and parameters (4 cards), areas and volumes (3), scaling (2), Cramer's rule (6) and inverses by cofactors (3). Each section starts with a one-card reminder of the method.

Two notes on the sheets: in "Linear Algebra" #33(c) the right-hand side $70$ is printed as is, so the answers are large fractions; and the cofactor method for inverses was not part of the three lessons, so its section explains it in full.

---

## Section 1: Zero Determinants and Parameters

**The method.**

- $\det A = 0 \iff A$ is singular (not invertible) $\iff$ some row (or column) is a combination of the others.
- Quick signs of $\det = 0$: a zero line, two equal lines, two proportional lines.
- "For which values is $A$ not invertible?" or "When does the system **not** have a unique solution?": compute $\det$ as an expression in the parameter, then solve $\det = 0$.
- Make zeros with "add a multiple" operations first, so the expression comes out factored.

---

## Matrices #19

? For which $x, y, z$ is $\begin{vmatrix} 1 & 1 & 1 & 1 \\ 1 & x & 1 & 1 \\ 1 & 1 & y & 1 \\ 1 & 1 & 1 & z \end{vmatrix} = 0$?

**Step:** Subtract row 1 from each other row: $R_2 := R_2 - R_1$, $R_3 := R_3 - R_1$, $R_4 := R_4 - R_1$. No change to $\det$.

**Step:** The rows become $(1, 1, 1, 1)$, $(0, x - 1, 0, 0)$, $(0, 0, y - 1, 0)$, $(0, 0, 0, z - 1)$: an upper triangular matrix.

**Step:** $\det = 1 \cdot (x - 1)(y - 1)(z - 1)$.

**Step:** A product is $0$ when **one** factor is $0$.

**Answer:** The determinant is $0$ exactly when $x = 1$ or $y = 1$ or $z = 1$.

---

## Linear Algebra #23

? For which three values of $c$ is $A = \begin{bmatrix} 2 & c & c \\ c & c & c \\ 8 & 7 & c \end{bmatrix}$ not invertible?

**Step:** Not invertible means $\det A = 0$. Make zeros: $R_1 := R_1 - R_2$ gives row 1 $= (2 - c, 0, 0)$. No change to $\det$.

**Step:** Expand along row 1: $\det A = (2 - c)\begin{vmatrix} c & c \\ 7 & c \end{vmatrix} = (2 - c)(c^2 - 7c)$.

**Step:** Factor: $\det A = (2 - c)\,c\,(c - 7)$.

**Step:** It is $0$ for $c = 2$, $c = 0$ and $c = 7$. Checks: $c = 0$ gives a zero row 2; $c = 2$ makes rows 1 and 2 equal; $c = 7$ makes columns 2 and 3 equal.

**Answer:** $c = 0$, $c = 2$ and $c = 7$.

---

## Midterm WS23/24: Invertible or Not?

? (i) For which $\lambda$ is $\begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 2\lambda \end{bmatrix}$ invertible? (ii) True or false: "$\begin{bmatrix} 2 & 2 & 4 \\ 2 & 3 & 4 \\ 2 & 4 & 4 \end{bmatrix}$ is invertible."

**Step:** (i) Expand down column 1 (entries $2, 0, 4$; signs $+$ at $(1, 1)$ and $+$ at $(3, 1)$): $\det = 2\begin{vmatrix} 3 & -1 \\ 1 & 2\lambda \end{vmatrix} + 4\begin{vmatrix} 1 & 2 \\ 3 & -1 \end{vmatrix}$.

**Step:** The minors are $6\lambda + 1$ and $-1 - 6 = -7$. So $\det = 12\lambda + 2 - 28 = 12\lambda - 26$.

**Step:** Invertible $\iff 12\lambda - 26 \neq 0 \iff \lambda \neq \tfrac{13}{6}$.

**Step:** (ii) Column 3 is $(4, 4, 4) = 2 \times$ column 1. Proportional columns give $\det = 0$, so the matrix is not invertible.

**Answer:** (i) Invertible for every $\lambda \neq \tfrac{13}{6}$. (ii) False.

---

## Practice Test WS19/20 Q2(b)

? For which $\lambda$ does $\begin{cases} x_1 + 2x_2 + \lambda x_3 = -3 \\ -2x_1 + x_2 - 2\lambda x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$ have a unique solution?

**Step:** A square system has a unique solution exactly when its coefficient determinant is not $0$. The coefficient matrix is $\begin{bmatrix} 1 & 2 & \lambda \\ -2 & 1 & -2\lambda \\ 2 & 5 & -1 \end{bmatrix}$.

**Step:** Expand along row 1: $1(-1 + 10\lambda) - 2(2 + 4\lambda) + \lambda(-10 - 2)$.

**Step:** Simplify: $-1 + 10\lambda - 4 - 8\lambda - 12\lambda = -5 - 10\lambda$.

**Step:** $-5 - 10\lambda = 0$ gives $\lambda = -\tfrac12$.

**Answer:** A unique solution for every $\lambda \neq -\tfrac12$.

---

## Section 2: Areas and Volumes

**The method.**

- Parallelogram spanned by $\mathbf{u}, \mathbf{v} \in \mathbb{R}^2$: area $= |\det[\,\mathbf{u}\ \mathbf{v}\,]|$. Triangle with sides $\mathbf{u}, \mathbf{v}$ from one corner: half of that.
- Triangle from three corners $P, Q, R$: use $\mathbf{u} = Q - P$, $\mathbf{v} = R - P$.
- Parallelepiped spanned by $\mathbf{u}, \mathbf{v}, \mathbf{w} \in \mathbb{R}^3$: volume $= |\det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]|$.

---

## Matrices #30(a) and #21

? (#30(a)) Find the area of the parallelogram spanned by $(1, 2)$ and $(3, 4)$. (#21) Find the area of the triangle with vertices $(1, 2)$, $(2, 3)$ and $(3, 5)$.

**Step:** (#30(a)) $\begin{vmatrix} 1 & 3 \\ 2 & 4 \end{vmatrix} = 4 - 6 = -2$. The area is $|-2| = 2$.

**Step:** (#21) From the vertex $(1, 2)$, the sides are $(1, 1)$ and $(2, 3)$.

**Step:** $\begin{vmatrix} 1 & 2 \\ 1 & 3 \end{vmatrix} = 3 - 2 = 1$, so the triangle has area $\tfrac12 \cdot 1 = \tfrac12$.

**Answer:** (#30(a)) $2$; (#21) $\tfrac12$.

---

## Linear Algebra #34

? Let $\mathbf{v} = (3, 2)$ and $\mathbf{w} = (1, 4)$. Find the area of (a) the parallelogram with edges $\mathbf{v}$ and $\mathbf{w}$; (b) the triangle with sides $\mathbf{v}$, $\mathbf{w}$ and $\mathbf{v} + \mathbf{w}$; (c) the triangle with sides $\mathbf{v}$, $\mathbf{w}$ and $\mathbf{w} - \mathbf{v}$. (d) Find the area of the triangle with corners $(2, 1)$, $(3, 4)$ and $(0, 5)$. (The sheet also asks for drawings.)

**Step:** (a) $\begin{vmatrix} 3 & 1 \\ 2 & 4 \end{vmatrix} = 12 - 2 = 10$, so the parallelogram has area $10$.

**Step:** (b) Place $\mathbf{v}$ at the origin and $\mathbf{w}$ at its tip: the third side is $\mathbf{v} + \mathbf{w}$. This triangle is half of the parallelogram, cut along the diagonal $\mathbf{v} + \mathbf{w}$. Area $5$.

**Step:** (c) Place both $\mathbf{v}$ and $\mathbf{w}$ at the origin: the third side joins their tips and is $\mathbf{w} - \mathbf{v}$. This is the other half of the parallelogram, cut along the other diagonal. Area $5$.

**Step:** (d) From $(2, 1)$, the sides are $(1, 3)$ and $(-2, 4)$. $\begin{vmatrix} 1 & -2 \\ 3 & 4 \end{vmatrix} = 4 + 6 = 10$, so the area is $\tfrac12 \cdot 10 = 5$.

**Answer:** (a) $10$, (b) $5$, (c) $5$, (d) $5$.

---

## Final Exam WS20/21 Q2(b) and Matrices #30(c)

? (E20 Q2(b)) Find the area of the parallelogram with edges $\mathbf{u} = (2, 3)$ and $\mathbf{v} = (4, 1)$. (#30(c)) Find the volume of the parallelepiped spanned by $(1, 3, 0)$, $(2, -1, -1)$ and $(4, 1, 0)$.

**Step:** (E20) $\begin{vmatrix} 2 & 4 \\ 3 & 1 \end{vmatrix} = 2 - 12 = -10$, so the area is $10$.

**Step:** (#30(c)) Put the vectors in the columns: $M = \begin{bmatrix} 1 & 2 & 4 \\ 3 & -1 & 1 \\ 0 & -1 & 0 \end{bmatrix}$.

**Step:** Row 3 is $0, -1, 0$. Expand along it: only $-1$ at $(3, 2)$ survives, sign $-$. So $\det M = -(-1)\begin{vmatrix} 1 & 4 \\ 3 & 1 \end{vmatrix} = 1 \cdot (1 - 12) = -11$.

**Step:** The volume is $|-11| = 11$.

**Answer:** Area $10$; volume $11$.

---

## Section 3: Scaling

**The method.**

- New edges that are combinations of old ones: put the coefficients of each new edge in a **column** of $C$.
- New area (or volume) $= |\det C| \times$ old area (or volume).
- Adding a multiple of one edge to another (a shear) never changes the area. Scaling one edge by $k$ multiplies it by $|k|$.

---

## Matrices #30(b) and Midterm WS23/24

? The parallelogram spanned by $\mathbf{u}$ and $\mathbf{v}$ has area $10$. Find the area of the parallelogram spanned by (#30(b)) $3\mathbf{u} + \mathbf{v}$ and $\mathbf{u} - 2\mathbf{v}$; (Midterm) $2\mathbf{u}$ and $-2\mathbf{u} + \mathbf{v}$ (in $\text{cm}^2$, when the old area is $10\ \text{cm}^2$).

**Step:** (#30(b)) The coefficient columns are $(3, 1)$ and $(1, -2)$: $C = \begin{bmatrix} 3 & 1 \\ 1 & -2 \end{bmatrix}$, $\det C = -6 - 1 = -7$.

**Step:** The area is $|-7| \cdot 10 = 70$.

**Step:** (Midterm) The columns are $(2, 0)$ and $(-2, 1)$: $C = \begin{bmatrix} 2 & -2 \\ 0 & 1 \end{bmatrix}$, upper triangular, $\det C = 2$.

**Step:** The area is $2 \cdot 10 = 20\ \text{cm}^2$.

**Answer:** $70$ and $20\ \text{cm}^2$.

---

## Linear Algebra #35

? The parallelepiped spanned by $\mathbf{u}, \mathbf{v}, \mathbf{w}$ has volume $10$. Find the volume of the parallelepiped spanned by (a) $\mathbf{u}, \mathbf{v}, 2\mathbf{w}$; (b) $\mathbf{u}, \mathbf{v}, 2\mathbf{w} - 3\mathbf{u} - \mathbf{v}$.

**Step:** (a) Only one edge is scaled, by $2$. So the volume is multiplied by $2$: $20$.

**Step:** (b) Coefficient columns: $(1, 0, 0)$, $(0, 1, 0)$, $(-3, -1, 2)$. So $C = \begin{bmatrix} 1 & 0 & -3 \\ 0 & 1 & -1 \\ 0 & 0 & 2 \end{bmatrix}$.

**Step:** $C$ is upper triangular: $\det C = 1 \cdot 1 \cdot 2 = 2$. The volume is $2 \cdot 10 = 20$.

**Step:** In words: $-3\mathbf{u} - \mathbf{v}$ is a shear and changes nothing; only the factor $2$ on $\mathbf{w}$ counts.

**Answer:** (a) $20$, (b) $20$.

---

## Section 4: Cramer's Rule

**The method.**

- Write every unknown in every equation, zeros included, in a fixed order.
- $D$ = coefficient determinant. If $D \neq 0$: $x_i = D_i / D$, with $D_i$ = $D$ with column $i$ replaced by the right-hand sides.
- Keep the determinants exact (integers); divide only at the end.
- Check the answer in one equation you did not use for the check before.

---

## Linear Algebra #33(a)

? Use Cramer's rule to solve $\begin{cases} 7x_1 - 2x_2 = 3 \\ 3x_1 + x_2 = 5 \end{cases}$.

**Step:** $D = \begin{vmatrix} 7 & -2 \\ 3 & 1 \end{vmatrix} = 7 + 6 = 13 \neq 0$.

**Step:** $D_1 = \begin{vmatrix} 3 & -2 \\ 5 & 1 \end{vmatrix} = 3 + 10 = 13$, so $x_1 = 1$.

**Step:** $D_2 = \begin{vmatrix} 7 & 3 \\ 3 & 5 \end{vmatrix} = 35 - 9 = 26$, so $x_2 = 2$.

**Step:** Check: $7 - 4 = 3$ ✓ and $3 + 2 = 5$ ✓.

**Answer:** $x_1 = 1$, $x_2 = 2$.

---

## Linear Algebra #33(b)

? Use Cramer's rule to solve $\begin{cases} 4x + 5y = 3 \\ 11x + y + 2z = 3 \\ x + 5y + 2z = 1 \end{cases}$.

**Step:** The first equation has no $z$: coefficient matrix $\begin{bmatrix} 4 & 5 & 0 \\ 11 & 1 & 2 \\ 1 & 5 & 2 \end{bmatrix}$, right-hand sides $(3, 3, 1)$. $D = 4(2 - 10) - 5(22 - 2) + 0 = -32 - 100 = -132$.

**Step:** $D_x = \begin{vmatrix} 3 & 5 & 0 \\ 3 & 1 & 2 \\ 1 & 5 & 2 \end{vmatrix} = 3(2 - 10) - 5(6 - 2) = -24 - 20 = -44$, so $x = \tfrac{-44}{-132} = \tfrac13$.

**Step:** $D_y = \begin{vmatrix} 4 & 3 & 0 \\ 11 & 3 & 2 \\ 1 & 1 & 2 \end{vmatrix} = 4(6 - 2) - 3(22 - 2) = 16 - 60 = -44$, so $y = \tfrac13$.

**Step:** $D_z = \begin{vmatrix} 4 & 5 & 3 \\ 11 & 1 & 3 \\ 1 & 5 & 1 \end{vmatrix} = 4(1 - 15) - 5(11 - 3) + 3(55 - 1) = -56 - 40 + 162 = 66$, so $z = \tfrac{66}{-132} = -\tfrac12$.

**Step:** Check the third equation: $\tfrac13 + \tfrac53 - 1 = 2 - 1 = 1$ ✓.

**Answer:** $x = \tfrac13$, $y = \tfrac13$, $z = -\tfrac12$.

---

## Linear Algebra #33(c)

? Use Cramer's rule to solve $\begin{cases} 2x_1 + x_2 = 3 \\ x_1 + 2x_2 + x_3 = 70 \\ x_2 + 2x_3 = 0 \end{cases}$.

**Step:** Coefficient matrix $\begin{bmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2 \end{bmatrix}$, right-hand sides $(3, 70, 0)$. $D = 2(4 - 1) - 1(2 - 0) + 0 = 4$.

**Step:** $D_1 = \begin{vmatrix} 3 & 1 & 0 \\ 70 & 2 & 1 \\ 0 & 1 & 2 \end{vmatrix} = 3(4 - 1) - 1(140 - 0) = 9 - 140 = -131$, so $x_1 = -\tfrac{131}{4}$.

**Step:** $D_2 = \begin{vmatrix} 2 & 3 & 0 \\ 1 & 70 & 1 \\ 0 & 0 & 2 \end{vmatrix}$; along row 3: $2\,(140 - 3) = 274$, so $x_2 = \tfrac{274}{4} = \tfrac{137}{2}$.

**Step:** $D_3 = \begin{vmatrix} 2 & 1 & 3 \\ 1 & 2 & 70 \\ 0 & 1 & 0 \end{vmatrix}$; along row 3 (only $1$ at $(3, 2)$, sign $-$): $-(140 - 3) = -137$, so $x_3 = -\tfrac{137}{4}$.

**Step:** Check the third equation: $\tfrac{137}{2} + 2\left(-\tfrac{137}{4}\right) = 0$ ✓.

**Answer:** $x_1 = -\tfrac{131}{4}$, $x_2 = \tfrac{137}{2}$, $x_3 = -\tfrac{137}{4}$.

---

## Linear Algebra #33(d)

? Use Cramer's rule to solve $\begin{cases} x_1 - 3x_2 + x_3 = 4 \\ 2x_1 - x_2 = -2 \\ 4x_1 - 3x_3 = 0 \end{cases}$.

**Step:** Coefficient matrix $\begin{bmatrix} 1 & -3 & 1 \\ 2 & -1 & 0 \\ 4 & 0 & -3 \end{bmatrix}$, right-hand sides $(4, -2, 0)$. $D = 1(3 - 0) + 3(-6 - 0) + 1(0 + 4) = 3 - 18 + 4 = -11$.

**Step:** $D_1 = \begin{vmatrix} 4 & -3 & 1 \\ -2 & -1 & 0 \\ 0 & 0 & -3 \end{vmatrix}$; along row 3: $-3\,(-4 - 6) = 30$, so $x_1 = -\tfrac{30}{11}$.

**Step:** $D_2 = \begin{vmatrix} 1 & 4 & 1 \\ 2 & -2 & 0 \\ 4 & 0 & -3 \end{vmatrix} = 1(6) - 4(-6) + 1(8) = 38$, so $x_2 = -\tfrac{38}{11}$.

**Step:** $D_3 = \begin{vmatrix} 1 & -3 & 4 \\ 2 & -1 & -2 \\ 4 & 0 & 0 \end{vmatrix}$; along row 3: $4\,(6 + 4) = 40$, so $x_3 = -\tfrac{40}{11}$.

**Step:** Check the third equation: $4\left(-\tfrac{30}{11}\right) - 3\left(-\tfrac{40}{11}\right) = \tfrac{-120 + 120}{11} = 0$ ✓.

**Answer:** $x_1 = -\tfrac{30}{11}$, $x_2 = -\tfrac{38}{11}$, $x_3 = -\tfrac{40}{11}$.

---

## Matrices #28

? Use Cramer's rule to solve (a) $\begin{cases} x_1 + x_2 + 4x_3 = 1 \\ x_3 = 3 \\ 3x_1 - 3x_2 + 5x_3 = 0 \end{cases}$ and (b) $\begin{cases} x_1 + 2x_2 + x_3 = 7 \\ 4x_1 + 3x_2 + 2x_3 = 0 \\ x_1 + 3x_2 - x_3 = -2 \end{cases}$.

**Step:** (a) $D = \begin{vmatrix} 1 & 1 & 4 \\ 0 & 0 & 1 \\ 3 & -3 & 5 \end{vmatrix}$; along row 2 (only $1$ at $(2, 3)$, sign $-$): $D = -(-3 - 3) = 6$.

**Step:** (a) Replacing columns by $(1, 3, 0)$: $D_1 = -48$, $D_2 = -18$, $D_3 = 18$. (For example $D_1 = 1(0 + 3) - 1(15 - 0) + 4(-9 - 0) = -48$.) So $x_1 = -8$, $x_2 = -3$, $x_3 = 3$. Check: $-8 - 3 + 12 = 1$ ✓.

**Step:** (b) $D = 1(-3 - 6) - 2(-4 - 2) + 1(12 - 3) = -9 + 12 + 9 = 12$.

**Step:** (b) With right-hand sides $(7, 0, -2)$: $D_1 = 7(-9) - 2(4) + 1(6) = -65$, $D_2 = 1(4) - 7(-6) + 1(-8) = 38$, $D_3 = 1(-6) - 2(-8) + 7(9) = 73$.

**Step:** (b) So $x_1 = -\tfrac{65}{12}$, $x_2 = \tfrac{38}{12} = \tfrac{19}{6}$, $x_3 = \tfrac{73}{12}$. Check the first equation: $\tfrac{-65 + 76 + 73}{12} = \tfrac{84}{12} = 7$ ✓.

**Answer:** (a) $(-8, -3, 3)$; (b) $\left(-\tfrac{65}{12}, \tfrac{19}{6}, \tfrac{73}{12}\right)$.

---

## Practice Test WS19/20 Q2(c)

? For $\lambda = 1$ the practice-test system is $\begin{cases} x_1 + 2x_2 + x_3 = -3 \\ -2x_1 + x_2 - 2x_3 = 6 \\ 2x_1 + 5x_2 - x_3 = 3 \end{cases}$. Use Cramer's rule to find $x_2$.

**Step:** Only $x_2$ is asked, so we need $D$ and $D_2$.

**Step:** $D = 1(-1 + 10) - 2(2 + 4) + 1(-10 - 2) = 9 - 12 - 12 = -15$. (Also $-5 - 10\lambda$ at $\lambda = 1$, from Q2(b) ✓.)

**Step:** $D_2 = \begin{vmatrix} 1 & -3 & 1 \\ -2 & 6 & -2 \\ 2 & 3 & -1 \end{vmatrix}$. Row 2 $= -2 \times$ row 1, so $D_2 = 0$.

**Step:** $x_2 = \tfrac{0}{-15} = 0$. A zero numerator is fine; only $D$ must be non-zero.

**Answer:** $x_2 = 0$.

---

## Section 5: Inverses by Cofactors

**The method.** For an invertible $n \times n$ matrix $A$:

$$A^{-1} = \frac{1}{\det A}\, C^T,$$

where $C$ is the **matrix of cofactors**, $C_{ij} = (-1)^{i+j} M_{ij}$. The transpose $C^T$ is called the **adjugate** (ma trận phụ hợp), written $\operatorname{adj} A$.

1. Compute $\det A$. If it is $0$, there is no inverse.
2. Compute every minor $M_{ij}$: cover row $i$ and column $j$, take the determinant of what is left.
3. Apply the checkerboard signs to get $C$.
4. **Transpose** $C$ and divide by $\det A$.

For $2 \times 2$ this is the familiar $\tfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. Always check one row of $A$ times one column of $A^{-1}$.

---

## Linear Algebra #31(a)

? Find the inverse of $A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}$ by calculating its cofactors.

**Step:** $\det A = 2(-3 - 0) - 5(-3 - 0) + 5(-4 + 2) = -6 + 15 - 10 = -1$. Not $0$, so the inverse exists.

**Step:** The minors: $M = \begin{bmatrix} -3 & -3 & -2 \\ -5 & -4 & -2 \\ 5 & 5 & 3 \end{bmatrix}$. (For example $M_{21} = \begin{vmatrix} 5 & 5 \\ 4 & 3 \end{vmatrix} = 15 - 20 = -5$.)

**Step:** Checkerboard signs (flip positions $(1,2), (2,1), (2,3), (3,2)$): $C = \begin{bmatrix} -3 & 3 & -2 \\ 5 & -4 & 2 \\ 5 & -5 & 3 \end{bmatrix}$.

**Step:** Transpose and divide by $-1$: $A^{-1} = -\begin{bmatrix} -3 & 5 & 5 \\ 3 & -4 & -5 \\ -2 & 2 & 3 \end{bmatrix} = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}$.

**Step:** Check: row 1 of $A$ times column 1 of $A^{-1}$: $6 - 15 + 10 = 1$ ✓. Row 2 times column 1: $-3 + 3 + 0 = 0$ ✓.

**Answer:** $A^{-1} = \begin{bmatrix} 3 & -5 & -5 \\ -3 & 4 & 5 \\ 2 & -2 & -3 \end{bmatrix}$.

---

## Linear Algebra #31(b)

? Find the inverse of $A = \begin{bmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{bmatrix}$ by calculating its cofactors.

**Step:** Column 2 has two zeros: $\det A = 3\begin{vmatrix} 2 & 3 \\ -2 & -4 \end{vmatrix} = 3(-8 + 6) = -6$ (sign $+$ at $(2, 2)$).

**Step:** The minors: $M = \begin{bmatrix} -12 & 4 & 6 \\ 0 & -2 & 0 \\ -9 & 4 & 6 \end{bmatrix}$.

**Step:** Signs: $C = \begin{bmatrix} -12 & -4 & 6 \\ 0 & -2 & 0 \\ -9 & -4 & 6 \end{bmatrix}$, so $C^T = \begin{bmatrix} -12 & 0 & -9 \\ -4 & -2 & -4 \\ 6 & 0 & 6 \end{bmatrix}$.

**Step:** Divide by $-6$: $A^{-1} = \begin{bmatrix} 2 & 0 & \tfrac32 \\ \tfrac23 & \tfrac13 & \tfrac23 \\ -1 & 0 & -1 \end{bmatrix}$.

**Step:** Check: row 3 of $A$, $(-2, 0, -4)$, times column 1, $(2, \tfrac23, -1)$: $-4 + 0 + 4 = 0$ ✓. Row 1 times column 1: $4 + 0 - 3 = 1$ ✓.

**Answer:** $A^{-1} = \begin{bmatrix} 2 & 0 & \tfrac32 \\ \tfrac23 & \tfrac13 & \tfrac23 \\ -1 & 0 & -1 \end{bmatrix}$.

---

## Linear Algebra #32

? Let $A = \begin{bmatrix} 1 & 3 & 1 & 1 \\ 2 & 5 & 2 & 2 \\ 1 & 3 & 8 & 9 \\ 1 & 3 & 2 & 2 \end{bmatrix}$. Find $A^{-1}$ (a) using cofactors and (b) by elimination.

**Step:** $\det A$: $R_2 - 2R_1 = (0, -1, 0, 0)$, $R_3 - R_1 = (0, 0, 7, 8)$, $R_4 - R_1 = (0, 0, 1, 1)$. Expand down column 1, then along the row $(-1, 0, 0)$: $\det A = 1 \cdot (-1) \cdot \begin{vmatrix} 7 & 8 \\ 1 & 1 \end{vmatrix} = -(7 - 8) = 1$.

**Step:** (a) The sixteen minors are $3 \times 3$ determinants. For example $M_{11} = \begin{vmatrix} 5 & 2 & 2 \\ 3 & 8 & 9 \\ 3 & 2 & 2 \end{vmatrix} = 5(16 - 18) - 2(6 - 27) + 2(6 - 24) = -4$. All of them: $M = \begin{bmatrix} -4 & -2 & -7 & -6 \\ -3 & -1 & 0 & 0 \\ 0 & 0 & -1 & -1 \\ 1 & 0 & -8 & -7 \end{bmatrix}$.

**Step:** (a) Signs give $C = \begin{bmatrix} -4 & 2 & -7 & 6 \\ 3 & -1 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ -1 & 0 & 8 & -7 \end{bmatrix}$. Since $\det A = 1$, $A^{-1} = C^T$.

**Step:** (b) Row-reduce $[A \mid I]$: clear column 1; $R_2 := -R_2$ and $R_1 := R_1 - 3R_2$; swap $R_3, R_4$ and $R_4 := R_4 - 7R_3$; then $R_3 := R_3 - R_4$ and $R_1 := R_1 - R_3 - R_4$. The right half becomes the same matrix as in (a).

**Step:** Check: row 1 of $A$ times column 1 of $A^{-1}$: $-4 + 6 - 7 + 6 = 1$ ✓; row 2 times column 1: $-8 + 10 - 14 + 12 = 0$ ✓.

**Answer:** $A^{-1} = \begin{bmatrix} -4 & 3 & 0 & -1 \\ 2 & -1 & 0 & 0 \\ -7 & 0 & -1 & 8 \\ 6 & 0 & 1 & -7 \end{bmatrix}$, by both methods.

---

## Wrap-Up

The patterns of this set:

- **Parameters:** make zeros, so $\det$ comes out factored; then $\det = 0$ gives the bad values. "Unique solution" and "invertible" both mean $\det \neq 0$.
- **Areas and volumes:** vectors in the columns, absolute value; triangles are halves; triangles from corners need differences first.
- **Scaling:** coefficients of the new edges in the columns of $C$; multiply by $|\det C|$. Shears change nothing.
- **Cramer's rule:** zeros for missing unknowns, exact integers until the last division, and one check equation.
- **Cofactor inverse:** $A^{-1} = \tfrac{1}{\det A}C^T$; don't forget the transpose; check one product.

This completes the determinants material. Next up: **The Invertible Matrix Theorem**, which ties determinants to rank, null spaces and linear independence.
