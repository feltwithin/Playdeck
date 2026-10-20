:: id=rect-map-01 kp=rect-map d=1 section=rect-map-sec1
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be the linear map given by $T(x, y, z) = (4x - y + 2z,\ x + 5y - z)$. Find the standard matrix of $T$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 4 & -1 & 2 \\ 1 & 5 & -1 \end{pmatrix}

**Solution:**
**Step:** For a linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ the standard matrix $A$ is $m \times n$, with $T(\mathbf{v}) = A\mathbf{v}$. Row $i$ holds the coefficients of the $i$-th output, and column $j$ belongs to the $j$-th input variable.
**Step:** Here the input $(x, y, z)$ has $3$ entries and the output has $2$, so $A$ is $2 \times 3$. The first output $4x - y + 2z$ gives the row $(4, -1, 2)$.
**Step:** The second output $x + 5y - z$ gives the row $(1, 5, -1)$. Stacking the two rows gives $A$. As a check, $A(x, y, z)^T$ reproduces both formulas.

---

:: id=rect-map-02 kp=rect-map d=1 section=rect-map-sec1
? Let $T : \mathbb{R}^2 \to \mathbb{R}^3$ be the linear map given by $T(x, y) = (2x + 5y,\ -x + y,\ 4y)$. Find the standard matrix of $T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & 5 \\ -1 & 1 \\ 0 & 4 \end{pmatrix}

**Solution:**
**Step:** The standard matrix of $T : \mathbb{R}^n \to \mathbb{R}^m$ is $m \times n$. There is one row for each output and one column for each input variable, and a variable that is absent from an output has coefficient $0$.
**Step:** The input has $2$ entries and the output has $3$, so $A$ is $3 \times 2$. The three outputs give the rows $(2, 5)$, $(-1, 1)$ and, since $4y$ has no $x$ term, $(0, 4)$.
**Step:** Check the shape: a $3 \times 2$ matrix times a vector in $\mathbb{R}^2$ gives a vector in $\mathbb{R}^3$, which is what $T$ does.

---

:: id=rect-map-03 kp=rect-map d=2 section=rect-map-sec1
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be the linear map given by $T(x, y, z) = (x + 5z - 2y,\ 3y + z)$. Find the standard matrix of $T$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 5 \\ 0 & 3 & 1 \end{pmatrix}

**Solution:**
**Step:** The standard matrix of $T : \mathbb{R}^3 \to \mathbb{R}^2$ is $2 \times 3$. Its entry in row $i$ and column $j$ is the coefficient of the $j$-th variable in the $i$-th output. The columns follow the order $x, y, z$, **not** the order in which the terms are written.
**Step:** The first output is $x + 5z - 2y$. The coefficient of $x$ is $1$, of $y$ is $-2$ and of $z$ is $5$, so row 1 is $(1, -2, 5)$.
**Step:** The second output is $3y + z$. There is no $x$, so row 2 is $(0, 3, 1)$.
**Step:** The matrix has rows $(1, -2, 5)$ and $(0, 3, 1)$. A common slip is to copy the terms as written, which would put $5$ in the second column.

---

:: id=rect-map-04 kp=rect-map d=3 section=rect-map-sec1
? Let $T : \mathbb{R}^4 \to \mathbb{R}^2$ be the linear map given by $T(x_1, x_2, x_3, x_4) = (x_1 - x_4,\ 2x_2 + x_3 - 3x_4)$. Find the standard matrix of $T$.

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & -1 \\ 0 & 2 & 1 & -3 \end{pmatrix}

**Solution:**
**Step:** The standard matrix of $T : \mathbb{R}^n \to \mathbb{R}^m$ is $m \times n$, with row $i$ listing the coefficients of the $i$-th output in the order of the input variables. A variable that does not occur has coefficient $0$.
**Step:** The input has $4$ entries and the output has $2$, so the matrix is $2 \times 4$. In the first output $x_1 - x_4$ the coefficients of $x_1, x_2, x_3, x_4$ are $1, 0, 0, -1$, because $x_2$ and $x_3$ are missing.
**Step:** In the second output $2x_2 + x_3 - 3x_4$ the coefficients are $0, 2, 1, -3$, because $x_1$ is missing.
**Step:** Stacking the rows gives the matrix. Check by multiplying by $(0, 0, 0, 1)^T$, the fourth standard basis vector: the fourth column of $A$ is $(-1, -3)$, which equals $T(0, 0, 0, 1)$ computed from the formula.

---

:: id=rect-map-05 kp=rect-map d=4 section=rect-map-sec1
? Let $T : \mathbb{R}^3 \to \mathbb{R}^4$ be the linear map given by $T(x, y, z) = (z,\ x + y,\ 2y - z,\ 3x)$. Find the standard matrix of $T$.

Enter a $4 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 2 & -1 \\ 3 & 0 & 0 \end{pmatrix}

**Solution:**
**Step:** For $T : \mathbb{R}^n \to \mathbb{R}^m$ the standard matrix is $m \times n$, with one row per output and one column per input variable (in the order $x, y, z$). A missing variable means a $0$ entry.
**Step:** The output has $4$ entries and the input has $3$, so the matrix is $4 \times 3$. Because $m > n$, the map takes a plane-like family of inputs into a bigger space: the matrix is **taller** than it is wide.
**Step:** Row by row: $z$ gives $(0, 0, 1)$. Next, $x + y$ gives $(1, 1, 0)$. Then $2y - z$ gives $(0, 2, -1)$. Finally $3x$ gives $(3, 0, 0)$.
**Step:** Check with $T(1, 0, 0)$: the formula gives $(0, 1, 0, 3)$, and the first column of the matrix is $(0, 1, 0, 3)$. A $3 \times 4$ matrix would be wrong, since it would need an input in $\mathbb{R}^4$.

---

:: id=rect-map-06 kp=rect-map d=1 section=rect-map-sec2
? The standard matrix of the linear map $T : \mathbb{R}^2 \to \mathbb{R}^3$ is

$$A = \begin{bmatrix} 5 & -4 \\ 2 & -7 \\ -1 & 3 \end{bmatrix}, \qquad T(x, y) = (a y + 5x,\ 2x - 7y,\ b x + 3y).$$

Find $a + b$.

**Answer:** -5

**Solution:**
**Step:** Since $T(\mathbf{v}) = A\mathbf{v}$, the formula for $T$ is the product $A\begin{bmatrix} x \\ y \end{bmatrix}$, and its components must equal the components of the given formula for all $x$ and $y$.
**Step:** Multiplying out gives $A\mathbf{v} = (5x - 4y,\ 2x - 7y,\ -x + 3y)$.
**Step:** Compare with the formula. In the first component $ay + 5x$ against $5x - 4y$, we get $a = -4$. In the third component $bx + 3y$ against $-x + 3y$, we get $b = -1$.
**Step:** So $a + b = -4 + (-1) = -5$. The second component has no unknown and matches.

---

:: id=rect-map-07 kp=rect-map d=2 section=rect-map-sec2
? The standard matrix of the linear map $T : \mathbb{R}^3 \to \mathbb{R}^2$ is

$$A = \begin{bmatrix} 1 & 6 & -2 \\ -4 & 3 & 5 \end{bmatrix}, \qquad T(x, y, z) = (a y + x - 2z,\ b z - 4x + c y).$$

Find $a + b + c$.

**Answer:** 14

**Solution:**
**Step:** The formula for $T$ is $A\mathbf{v}$ with $\mathbf{v} = (x, y, z)$, so each given component must match the corresponding component of the product.
**Step:** Multiplying out gives $A\mathbf{v} = (x + 6y - 2z,\ -4x + 3y + 5z)$.
**Step:** In the first component, $ay + x - 2z$ against $x + 6y - 2z$ gives $a = 6$. In the second component the terms are written in a different order: $bz - 4x + cy$ against $-4x + 3y + 5z$ gives $b = 5$ (the $z$ term) and $c = 3$ (the $y$ term).
**Step:** Then $a + b + c = 6 + 5 + 3 = 14$. Matching by variable, not by position in the written formula, is what keeps $b$ and $c$ from swapping.

---

:: id=rect-map-08 kp=rect-map d=3 section=rect-map-sec2
? The standard matrix of the linear map $T : \mathbb{R}^4 \to \mathbb{R}^2$ is

$$A = \begin{bmatrix} 2 & 0 & -3 & 1 \\ 5 & -1 & 4 & 0 \end{bmatrix}, \qquad T(x, y, z, w) = (2x + a z + w,\ 5x + b y + 4z + c w).$$

Find $a + b + c$.

**Answer:** -4

**Solution:**
**Step:** The formula for $T$ is the product $A\mathbf{v}$ with $\mathbf{v} = (x, y, z, w)$. Corresponding components must agree for every input, so each unknown equals the matrix entry in its row and its variable's column.
**Step:** Multiplying out gives $A\mathbf{v} = (2x - 3z + w,\ 5x - y + 4z)$.
**Step:** In the first component, $2x + az + w$ against $2x - 3z + w$ gives $a = -3$. In the second component, $5x + by + 4z + cw$ against $5x - y + 4z$ gives $b = -1$.
**Step:** The second component of the product has no $w$ term at all, which means the coefficient of $w$ is $0$. So $c = 0$, even though $cw$ appears in the given formula.
**Step:** Therefore $a + b + c = -3 - 1 + 0 = -4$. The unknown can be zero, and the matrix entry $0$ in the last column of row 2 is what says so.

---

:: id=rect-map-09 kp=rect-map d=4 section=rect-map-sec2
? The standard matrix of the linear map $T : \mathbb{R}^4 \to \mathbb{R}^3$ is

$$A = \begin{bmatrix} 3 & -1 & 0 & 2 \\ -2 & 4 & 5 & -6 \\ 1 & 0 & -3 & 7 \end{bmatrix},$$

$$T(x_1, x_2, x_3, x_4) = (3x_1 + a x_2 + b x_3 + 2x_4,\ c x_1 + 4x_2 + 5x_3 + d x_4,\ x_1 + e x_3 + 7x_4).$$

Find $a + b + c + d + e$.

**Answer:** -12

**Solution:**
**Step:** The formula for $T$ is $A\mathbf{v}$ with $\mathbf{v} = (x_1, x_2, x_3, x_4)$. We read each unknown as the matrix entry in its component's row and its variable's column.
**Step:** Multiplying out the matrix gives $A\mathbf{v} = (3x_1 - x_2 + 2x_4,\ -2x_1 + 4x_2 + 5x_3 - 6x_4,\ x_1 - 3x_3 + 7x_4)$.
**Step:** Component 1 has no $x_3$ term, so $a = -1$ (the coefficient of $x_2$) and $b = 0$ (the coefficient of $x_3$). Component 2 gives $c = -2$ (the coefficient of $x_1$) and $d = -6$ (the coefficient of $x_4$). Component 3 gives $e = -3$ (the coefficient of $x_3$).
**Step:** Adding, $a + b + c + d + e = -1 + 0 - 2 - 6 - 3 = -12$.
**Step:** Check each unknown against its position: $a$ is in row 1, column 2, $b$ in row 1, column 3, $c$ in row 2, column 1, $d$ in row 2, column 4 and $e$ in row 3, column 3. The entries are $-1, 0, -2, -6, -3$.

---

:: id=rect-map-10 kp=rect-map d=1 section=rect-map-sec3
? Let $T : \mathbb{R}^2 \to \mathbb{R}^3$ be the linear map with standard matrix $A = \begin{bmatrix} 2 & -1 \\ 0 & 3 \\ 5 & 4 \end{bmatrix}$. Find $T(\mathbf{v})$ for $\mathbf{v} = (3, -2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} 8 \\ -6 \\ 7 \end{pmatrix}

**Solution:**
**Step:** For a linear map with standard matrix $A$, $T(\mathbf{v}) = A\mathbf{v}$, and entry $i$ of the product is (row $i$ of $A$) $\cdot\ \mathbf{v}$. A $3 \times 2$ matrix times a vector in $\mathbb{R}^2$ gives a vector in $\mathbb{R}^3$.
**Step:** Row 1: $2 \cdot 3 + (-1)(-2) = 6 + 2 = 8$. Row 2: $0 \cdot 3 + 3 \cdot (-2) = -6$.
**Step:** Row 3: $5 \cdot 3 + 4 \cdot (-2) = 15 - 8 = 7$. So $T(\mathbf{v}) = (8, -6, 7)$, a vector in $\mathbb{R}^3$ as expected.

---

:: id=rect-map-11 kp=rect-map d=1 section=rect-map-sec3
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be the linear map with standard matrix $A = \begin{bmatrix} 1 & 4 & -2 \\ -3 & 0 & 5 \end{bmatrix}$. Find $T(\mathbf{v})$ for $\mathbf{v} = (2, 1, -1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 8 \\ -11 \end{pmatrix}

**Solution:**
**Step:** The image of $\mathbf{v}$ is $A\mathbf{v}$: each entry is a row of $A$ dotted with $\mathbf{v}$. The matrix is $2 \times 3$ and $\mathbf{v}$ has $3$ entries, so the result has $2$ entries.
**Step:** Row 1: $1 \cdot 2 + 4 \cdot 1 + (-2)(-1) = 2 + 4 + 2 = 8$.
**Step:** Row 2: $(-3) \cdot 2 + 0 \cdot 1 + 5 \cdot (-1) = -6 + 0 - 5 = -11$. So $T(\mathbf{v}) = (8, -11)$.

---

:: id=rect-map-12 kp=rect-map d=3 section=rect-map-sec3
? Let $T : \mathbb{R}^3 \to \mathbb{R}^4$ be the linear map with standard matrix

$$A = \begin{bmatrix} 2 & 0 & -1 \\ 1 & 3 & 2 \\ -4 & 1 & 0 \\ 0 & 5 & -3 \end{bmatrix}.$$

Find $T(\mathbf{v})$ for $\mathbf{v} = (2, -1, 4)$.

Enter a $4 \times 1$ matrix.

**Answer:** \begin{pmatrix} 0 \\ 7 \\ -9 \\ -17 \end{pmatrix}

**Solution:**
**Step:** The image of $\mathbf{v}$ is $T(\mathbf{v}) = A\mathbf{v}$, and each entry is a row of $A$ dotted with $\mathbf{v} = (2, -1, 4)$. The matrix is $4 \times 3$, so the output lies in $\mathbb{R}^4$.
**Step:** Row 1: $2 \cdot 2 + 0 \cdot (-1) + (-1) \cdot 4 = 4 - 4 = 0$. Row 2: $1 \cdot 2 + 3 \cdot (-1) + 2 \cdot 4 = 2 - 3 + 8 = 7$.
**Step:** Row 3: $(-4) \cdot 2 + 1 \cdot (-1) + 0 \cdot 4 = -8 - 1 = -9$. Row 4: $0 \cdot 2 + 5 \cdot (-1) + (-3) \cdot 4 = -5 - 12 = -17$.
**Step:** So $T(\mathbf{v}) = (0, 7, -9, -17)$. A check is to recompute through the columns: $2 \cdot (2, 1, -4, 0) - 1 \cdot (0, 3, 1, 5) + 4 \cdot (-1, 2, 0, -3)$ gives the same four numbers.

---

:: id=rect-map-13 kp=rect-map d=4 section=rect-map-sec3
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be the linear map with standard matrix

$$A = \begin{bmatrix} \tfrac12 & -1 & 3 \\ 2 & \tfrac13 & -\tfrac16 \end{bmatrix}.$$

Find $T(\mathbf{v})$ for $\mathbf{v} = (4, -6, 6)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 26 \\ 5 \end{pmatrix}

**Solution:**
**Step:** The image is $T(\mathbf{v}) = A\mathbf{v}$, and each entry is a row of $A$ dotted with $\mathbf{v} = (4, -6, 6)$. Here the entries of $A$ are fractions, so we handle each product on its own and let the fractions cancel against the integers in $\mathbf{v}$.
**Step:** Row 1: $\tfrac12 \cdot 4 + (-1)(-6) + 3 \cdot 6 = 2 + 6 + 18 = 26$.
**Step:** Row 2: $2 \cdot 4 + \tfrac13 \cdot (-6) + \left(-\tfrac16\right) \cdot 6 = 8 - 2 - 1 = 5$.
**Step:** So $T(\mathbf{v}) = (26, 5)$. A sanity check is the size of the answer: the first row has a large coefficient $3$ on the largest entry $6$, so a result in the twenties is plausible.

