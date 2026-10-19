:: id=solving-with-inverses-23 kp=solve-matrix-equations d=2 section=solve-matrix-equations-sec3
? A system of $3$ linear equations in $3$ unknowns is written in matrix form as $P\,\mathbf{x} = \mathbf{c}$. Here $P$ is the non-singular coefficient matrix, $\mathbf{x}$ is the column of unknowns and $\mathbf{c}$ is the column of constants. The unique solution is found by the steps below. Fill in the missing letters, in order from top to bottom and left to right.

**Template:** $\begin{aligned} P\,\mathbf{x} &= \mathbf{c} \\ \blank{P}^{-1}P\,\mathbf{x} &= \blank{P}^{-1}\,\mathbf{c} \\ I_3\,\mathbf{x} &= P^{-1}\,\mathbf{c} \\ \blank{x} &= P^{-1}\,\mathbf{c} \end{aligned}$

**Solution:**
**Step:** Since $P$ is non-singular it has an inverse $P^{-1}$. To free $\mathbf{x}$ from $P$ we multiply both sides of the equation by $P^{-1}$, and because $P$ stands to the left of $\mathbf{x}$, the multiplication is on the left of both sides. So the first two blanks are both $P$: the left side becomes $P^{-1}P\,\mathbf{x}$ and the right side $P^{-1}\mathbf{c}$.
**Step:** The product $P^{-1}P$ is the identity matrix $I_3$ (of size $3$, because $P$ is $3\times 3$), which gives the third line, $I_3\,\mathbf{x} = P^{-1}\mathbf{c}$.
**Step:** Multiplying a vector by the identity changes nothing, $I_3\,\mathbf{x} = \mathbf{x}$, so the last blank is $x$, and the solution is $\mathbf{x} = P^{-1}\mathbf{c}$.

---

:: id=solving-with-inverses-24 kp=solve-matrix-equations d=3 section=solve-matrix-equations-sec3
? Let $U$ and $V$ be non-singular $5 \times 5$ matrices, and let $\mathbf{x}$ and $\mathbf{d}$ be column vectors with $5$ entries, so that
$$U^{-1}\mathbf{x} = V^{-1}\mathbf{d}.$$
Solve the equation for $\mathbf{x}$. Fill in the missing letters.

**Template:** $\mathbf{x} = \blank{U}\,\blank{V}^{-1}\,\mathbf{d}$

**Solution:**
**Step:** The unknown $\mathbf{x}$ has the matrix $U^{-1}$ on its left, and the inverse of $U^{-1}$ is $U$. So we multiply both sides on the **left** by $U$: the left side becomes $UU^{-1}\mathbf{x} = I_5\,\mathbf{x} = \mathbf{x}$.
**Step:** The same $U$ goes on the left of the whole right-hand side: $U\,V^{-1}\mathbf{d}$. Nothing else changes in that product, because $V^{-1}\mathbf{d}$ is already the right-hand side as it stood.
**Step:** So $\mathbf{x} = U\,V^{-1}\,\mathbf{d}$, with $U$ first and then $V^{-1}$. Putting $U$ on the right of $V^{-1}$ would be a different product, since matrix multiplication is not commutative.
**Step:** Check by substituting back: $U^{-1}\mathbf{x} = U^{-1}UV^{-1}\mathbf{d} = V^{-1}\mathbf{d}$ ✓.

---

:: id=solving-with-inverses-25 kp=solve-matrix-equations d=1 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(i).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix}.$$
Find the matrix $X$ with $A + X = B$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 & 2 \\ 0 & -1 & 4 \\ 6 & 5 & 10 \end{pmatrix}

**Solution:**
**Step:** The equation has only an addition, so no inverse is needed. To free $X$ we subtract $A$ from both sides, which gives $X = B - A$.
**Step:** Subtract entry by entry. Row 1: $(1-1,\ 2-2,\ 3-1) = (0, 0, 2)$. Row 2: $(4-4,\ 2-3,\ 6-2) = (0, -1, 4)$. Row 3: $(7-1,\ 8-3,\ 9-(-1)) = (6, 5, 10)$.
**Step:** Check: adding $A$ back, the entry $(3,3)$ is $-1 + 10 = 9$ ✓. Inverses are for products, not for sums.

---

:: id=solving-with-inverses-26 kp=solve-matrix-equations d=3 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(ii).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix},$$
where $A^{-1} = \dfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$. Find the matrix $X$ with $AX = B$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{3}{2} & 0 & 1 \\ 1 & 2 & 2 \\ -\frac{5}{2} & -2 & -2 \end{pmatrix}

**Solution:**
**Step:** In $AX = B$ the matrix $A$ stands to the **left** of the unknown $X$. So we multiply both sides on the left by $A^{-1}$: $A^{-1}AX = A^{-1}B$, which gives $X = A^{-1}B$, with $A^{-1}$ first.
**Step:** Multiply the integer matrix by $B$ first and apply the factor $\tfrac{1}{12}$ at the end. Row 1 of the product: $(-9 + 20 + 7,\ -18 + 10 + 8,\ -27 + 30 + 9) = (18, 0, 12)$. Row 2: $(6 - 8 + 14,\ 12 - 4 + 16,\ 18 - 12 + 18) = (12, 24, 24)$. Row 3: $(9 - 4 - 35,\ 18 - 2 - 40,\ 27 - 6 - 45) = (-30, -24, -24)$.
**Step:** Multiplying by $\tfrac{1}{12}$ gives $X = \begin{bmatrix} \tfrac32 & 0 & 1 \\ 1 & 2 & 2 \\ -\tfrac52 & -2 & -2 \end{bmatrix}$.
**Step:** Check one entry of $AX$: row 1 of $A$ is $(1, 2, 1)$ and column 1 of $X$ is $\left(\tfrac32, 1, -\tfrac52\right)^T$, so the entry is $\tfrac32 + 2 - \tfrac52 = 1$, the $(1,1)$ entry of $B$ ✓.

---

:: id=solving-with-inverses-27 kp=solve-matrix-equations d=3 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(iii).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix},$$
where $A^{-1} = \dfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$. Find the matrix $X$ with $XA = B$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{5}{2} & -\frac{1}{6} & -\frac{5}{6} \\ \frac{5}{2} & \frac{5}{6} & -\frac{11}{6} \\ \frac{11}{2} & \frac{5}{6} & -\frac{11}{6} \end{pmatrix}

**Solution:**
**Step:** In $XA = B$ the matrix $A$ stands to the **right** of $X$. So we multiply both sides on the right by $A^{-1}$: $XAA^{-1} = BA^{-1}$, which gives $X = BA^{-1}$, with $B$ first. This is not the same as $A^{-1}B$ from the previous exercise.
**Step:** Multiply $B$ by the integer matrix first. Row 1 of the product: $(1, 2, 3)$ times the columns gives $(-9 + 12 + 27,\ 5 - 4 - 3,\ 1 + 4 - 15) = (30, -2, -10)$. Row 2, from $(4, 2, 6)$: $(-36 + 12 + 54,\ 20 - 4 - 6,\ 4 + 4 - 30) = (30, 10, -22)$. Row 3, from $(7, 8, 9)$: $(-63 + 48 + 81,\ 35 - 16 - 9,\ 7 + 16 - 45) = (66, 10, -22)$.
**Step:** Multiplying by $\tfrac{1}{12}$ and simplifying gives the matrix shown, for example $\tfrac{30}{12} = \tfrac52$ and $\tfrac{-22}{12} = -\tfrac{11}{6}$.
**Step:** Check one entry of $XA$: row 1 of $X$ is $\left(\tfrac52, -\tfrac16, -\tfrac56\right)$ and column 1 of $A$ is $(1, 4, 1)^T$, so the entry is $\tfrac52 - \tfrac46 - \tfrac56 = \tfrac52 - \tfrac32 = 1$, the $(1,1)$ entry of $B$ ✓.

---

:: id=solving-with-inverses-28 kp=solve-matrix-equations d=4 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(iv).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix},$$
where $A^{-1} = \dfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$. Find the matrix $X$ with $AX + B = 2A$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & 0 & -1 \\ -1 & 0 & -2 \\ \frac{5}{2} & 2 & 4 \end{pmatrix}

**Solution:**
**Step:** The unknown is tied up in a sum, so first isolate the product that contains it: subtract $B$ from both sides to get $AX = 2A - B$. Only then do we use the inverse.
**Step:** Multiply both sides on the left by $A^{-1}$: $X = A^{-1}(2A - B) = 2A^{-1}A - A^{-1}B = 2I - A^{-1}B$. This form is convenient, because $A^{-1}B$ is the matrix computed in the exercise for $AX = B$.
**Step:** That product is $A^{-1}B = \begin{bmatrix} \tfrac32 & 0 & 1 \\ 1 & 2 & 2 \\ -\tfrac52 & -2 & -2 \end{bmatrix}$. (Row 1: $\tfrac{1}{12}(-9 + 20 + 7,\ -18 + 10 + 8,\ -27 + 30 + 9) = \left(\tfrac32, 0, 1\right)$, and similarly for the others.)
**Step:** Subtract it from $2I$. Only the diagonal of $2I$ is non-zero, so the diagonal entries become $2 - \tfrac32 = \tfrac12$, $2 - 2 = 0$ and $2 - (-2) = 4$, and every other entry just changes sign.
**Step:** So $X = \begin{bmatrix} \tfrac12 & 0 & -1 \\ -1 & 0 & -2 \\ \tfrac52 & 2 & 4 \end{bmatrix}$. Check: the first row of $AX$ is $1\cdot\tfrac12 + 2(-1) + 1\cdot\tfrac52 = 1$ and the first row of $2A - B$ starts with $2 - 1 = 1$ ✓.

---

:: id=solving-with-inverses-29 kp=solve-matrix-equations d=3 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(v).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix},$$
which are both invertible, with $A^{-1} = \dfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$. Find the matrix $X$ with $AXB = B$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -\frac{3}{4} & \frac{5}{12} & \frac{1}{12} \\ \frac{1}{2} & -\frac{1}{6} & \frac{1}{6} \\ \frac{3}{4} & -\frac{1}{12} & -\frac{5}{12} \end{pmatrix}

**Solution:**
**Step:** In $AXB = B$ the unknown $X$ has $A$ on its left and $B$ on its right. We remove them one side at a time, starting with $A$: multiply on the left by $A^{-1}$, giving $XB = A^{-1}B$.
**Step:** Now remove $B$ by multiplying both sides on the **right** by $B^{-1}$, which exists because $B$ is invertible: $XBB^{-1} = A^{-1}BB^{-1}$, so $X = A^{-1}$.
**Step:** The matrix $B$ cancels completely, because it is on the right of both sides. So $X = A^{-1} = \tfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$, which simplifies to the matrix shown.
**Step:** Check: with $X = A^{-1}$ we get $AXB = AA^{-1}B = IB = B$ ✓.

---

:: id=solving-with-inverses-30 kp=solve-matrix-equations d=5 section=solve-matrix-equations-sec3
? **From Algebra Exercise Sheet "Matrices" #26(b)(vi).** Let
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix},$$
with $A^{-1} = \dfrac{1}{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$ and $B^{-1} = \dfrac16\begin{bmatrix} -5 & 1 & 1 \\ 1 & -2 & 1 \\ 3 & 1 & -1 \end{bmatrix}$. Find the matrix $X$ with $AXB + A = B$.

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{12} & \frac{1}{4} & -\frac{1}{12} \\ \frac{1}{3} & \frac{1}{6} & 0 \\ \frac{1}{4} & -\frac{1}{4} & -\frac{1}{4} \end{pmatrix}

**Solution:**
**Step:** First isolate the product that contains $X$: subtract $A$ from both sides to get $AXB = B - A$. Then remove $A$ from the left by multiplying on the left by $A^{-1}$, and remove $B$ from the right by multiplying on the right by $B^{-1}$. This gives $X = A^{-1}(B - A)B^{-1}$, with $A^{-1}$ on the left and $B^{-1}$ on the right.
**Step:** Compute $B - A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & 4 \\ 6 & 5 & 10 \end{bmatrix}$.
**Step:** Multiply on the left by $A^{-1}$, with the factor $\tfrac1{12}$ applied at the end. Row 1: $(-9, 5, 1)$ times the columns of $B - A$ gives $(6,\ 0,\ 12)$. Row 2: $(6, -2, 2)$ gives $(12,\ 12,\ 24)$. Row 3: $(9, -1, -5)$ gives $(-30,\ -24,\ -36)$. Dividing by $12$: $A^{-1}(B - A) = \begin{bmatrix} \tfrac12 & 0 & 1 \\ 1 & 1 & 2 \\ -\tfrac52 & -2 & -3 \end{bmatrix}$.
**Step:** Now multiply on the right by $B^{-1}$, with the factor $\tfrac16$ applied at the end. Row 1, from $\left(\tfrac12, 0, 1\right)$: $\left(-\tfrac52 + 3,\ \tfrac12 + 1,\ \tfrac12 - 1\right) = \left(\tfrac12, \tfrac32, -\tfrac12\right)$. Row 2, from $(1, 1, 2)$: $(-5 + 1 + 6,\ 1 - 2 + 2,\ 1 + 1 - 2) = (2, 1, 0)$. Row 3, from $\left(-\tfrac52, -2, -3\right)$: $\left(\tfrac{25}{2} - 2 - 9,\ -\tfrac52 + 4 - 3,\ -\tfrac52 - 2 + 3\right) = \left(\tfrac32, -\tfrac32, -\tfrac32\right)$.
**Step:** Dividing every entry by $6$ gives $X = \begin{bmatrix} \tfrac1{12} & \tfrac14 & -\tfrac1{12} \\ \tfrac13 & \tfrac16 & 0 \\ \tfrac14 & -\tfrac14 & -\tfrac14 \end{bmatrix}$. As a check, $AXB + A$ would have to equal $B$; for instance the $(1,1)$ entry of $AX$ is $\tfrac1{12} + \tfrac23 + \tfrac14 = 1$, and so on.

---

:: id=solving-with-inverses-31 kp=solve-matrix-equations d=3 section=solve-matrix-equations-sec3
? Let $A$ and $B$ be invertible $4\times 4$ matrices and $X$ a $4\times 4$ matrix with
$$XA = B.$$
Which of the following gives $X$?

1. $X = BA^{-1}$
2. $X = A^{-1}B$
3. $X = B^{-1}A$
4. $X = AB^{-1}$
5. $X = \dfrac{B}{A}$

**Correct:** 1

**Solution:**
**Step:** In $XA = B$ the matrix $A$ stands to the **right** of $X$. To cancel it we multiply both sides on the **right** by $A^{-1}$, because $AA^{-1} = I$ and $A$ and $A^{-1}$ must touch.
**Step:** Doing this: $XAA^{-1} = BA^{-1}$, so $X = BA^{-1}$. That is option 1.
**Step:** Why option 2 fails. It multiplies on the left, which gives $A^{-1}XA = A^{-1}B$, and $A^{-1}$ does not cancel with the $A$ on the right of $X$. The two products $BA^{-1}$ and $A^{-1}B$ are different matrices in general, so the order cannot be swapped.
**Step:** Why options 3, 4 and 5 fail. Options 3 and 4 invert the wrong matrix, $B$, which has nothing to do with the matrix we need to cancel. Option 5 is not defined at all: there is no division of matrices.

---

:: id=solving-with-inverses-32 kp=solve-matrix-equations d=4 section=solve-matrix-equations-sec3
? Let
$$A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}, \qquad B = \begin{bmatrix} 2 & 0 \\ 1 & 1 \end{bmatrix}, \qquad C = \begin{bmatrix} 5 & 5 \\ 1 & 3 \end{bmatrix}.$$
Find the matrix $X$ with $AXB = C$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 \\ -1 & 3 \end{pmatrix}

**Solution:**
**Step:** The unknown $X$ has $A$ on its left and $B$ on its right. To remove them, multiply both sides on the left by $A^{-1}$ and on the right by $B^{-1}$: $A^{-1}AXBB^{-1} = A^{-1}CB^{-1}$, so $X = A^{-1}CB^{-1}$. Each inverse stays on its own side.
**Step:** The $2\times 2$ inverses come from $\dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. For $A$, $\det(A) = 1$, so $A^{-1} = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}$. For $B$, $\det(B) = 2$, so $B^{-1} = \tfrac12\begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}$.
**Step:** First $A^{-1}C = \begin{bmatrix} 1 & -1 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 5 & 5 \\ 1 & 3 \end{bmatrix} = \begin{bmatrix} 4 & 2 \\ 1 & 3 \end{bmatrix}$.
**Step:** Then multiply on the right by $B^{-1}$: $\begin{bmatrix} 4 & 2 \\ 1 & 3 \end{bmatrix}\cdot\tfrac12\begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix} = \tfrac12\begin{bmatrix} 4 - 2 & 4 \\ 1 - 3 & 6 \end{bmatrix} = \begin{bmatrix} 1 & 2 \\ -1 & 3 \end{bmatrix}$.
**Step:** Check: $AX = \begin{bmatrix} 0 & 5 \\ -1 & 3 \end{bmatrix}$, and $(AX)B = \begin{bmatrix} 5 & 5 \\ 1 & 3 \end{bmatrix} = C$ ✓.
