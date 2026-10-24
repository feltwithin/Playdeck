## Welcome

This is the first **exam set** for the series **Determinants**. It collects every question from Dr. Tran's exercise sheets and exams on **computing** determinants and on their **properties**. Each one has a full worked solution. Sources: the sheets **"Matrices"** (#16–#18) and **"Linear Algebra"** (#28–#30), the **Final Exams WS20/21 and WS22/23**, the **Practice Test WS19/20** and the **Midterm WS23/24**.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has three sections: $2 \times 2$ and $3 \times 3$ determinants (7 cards), $4 \times 4$ determinants and patterns (7) and properties (6). Each section starts with a one-card reminder of the method.

One key on the sheet is garbled: for "Matrices" #16(a) the key reads "7.33"; the correct value is $3^3 \cdot 7 = 189$. Exam Set 2 covers zero determinants, areas, Cramer's rule and inverses by cofactors.

---

## Section 1: $2 \times 2$ and $3 \times 3$ Determinants

**The method.**

- $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. Brackets around negative entries.
- $3 \times 3$: expand along the top row with signs $+, -, +$, or along any row or column with the checkerboard signs. Pick the line with the most zeros.
- With letters, keep each minor as an expression, then collect like terms. Look for common factors before you multiply out.
- Invertible $\iff \det \neq 0$.

---

## Final Exam WS22/23 Q1: Invertible?

? True or false: "The matrix $\begin{bmatrix} -2 & 8 \\ 1 & 2 \end{bmatrix}$ is invertible."

**Step:** A square matrix is invertible exactly when its determinant is not $0$.

**Step:** $\det = (-2)(2) - 8 \cdot 1 = -4 - 8 = -12$.

**Step:** $-12 \neq 0$, so the matrix is invertible. Its inverse is $\tfrac{1}{-12}\begin{bmatrix} 2 & -8 \\ -1 & -2 \end{bmatrix}$.

**Answer:** True: $\det = -12 \neq 0$.

---

## Matrices #18(a)

? Calculate $\begin{vmatrix} 0 & -1 & 3 \\ 2 & -6 & 4 \\ 3 & 1 & 2 \end{vmatrix}$.

**Step:** Expand along the top row $0, -1, 3$ with signs $+, -, +$. The first term has entry $0$, so it vanishes.

**Step:** Middle: the minor is $\begin{vmatrix} 2 & 4 \\ 3 & 2 \end{vmatrix} = 4 - 12 = -8$. With the sign $-$ and the entry $-1$: $-(-1)(-8) = -8$.

**Step:** Last: the minor is $\begin{vmatrix} 2 & -6 \\ 3 & 1 \end{vmatrix} = 2 + 18 = 20$. With the sign $+$ and the entry $3$: $3 \cdot 20 = 60$.

**Step:** Add: $0 - 8 + 60 = 52$.

**Answer:** $52$.

---

## Matrices #18(b)

? Calculate $\begin{vmatrix} 7 & 2 & 8 \\ 1 & -5 & 1 \\ 2 & 64 & 4 \end{vmatrix}$.

**Step:** Expand along the top row $7, 2, 8$. The minors: $M_{11} = (-5)(4) - 1 \cdot 64 = -84$, $M_{12} = 1 \cdot 4 - 1 \cdot 2 = 2$, $M_{13} = 1 \cdot 64 - (-5) \cdot 2 = 74$.

**Step:** Combine: $7(-84) - 2 \cdot 2 + 8 \cdot 74 = -588 - 4 + 592 = 0$.

**Step:** Why it is $0$: row 3 is a combination of the other rows, $2\,(7, 2, 8) - 12\,(1, -5, 1) = (2, 64, 4)$. A row that is a combination of the others always gives $\det = 0$.

**Answer:** $0$ (the matrix is singular).

---

## Linear Algebra #30(a) and (b)

? Calculate, by a cofactor expansion of your choice, (a) $\begin{vmatrix} -3 & 0 & 7 \\ 2 & 5 & 1 \\ -1 & 0 & 5 \end{vmatrix}$ and (b) $\begin{vmatrix} 3 & 3 & 1 \\ 1 & 0 & -4 \\ 1 & -3 & 5 \end{vmatrix}$.

**Step:** (a) Column 2 is $0, 5, 0$. Expand down it: only $5$ at $(2, 2)$ survives, sign $+$. So $\det = 5\begin{vmatrix} -3 & 7 \\ -1 & 5 \end{vmatrix} = 5(-15 + 7) = -40$.

**Step:** (b) Row 2 is $1, 0, -4$ (one zero). Expand along it with signs $-, +, -$: $\det = -1 \cdot \begin{vmatrix} 3 & 1 \\ -3 & 5 \end{vmatrix} + 0 - (-4)\begin{vmatrix} 3 & 3 \\ 1 & -3 \end{vmatrix}$.

**Step:** The minors are $15 + 3 = 18$ and $-9 - 3 = -12$. So $\det = -18 + 4(-12) = -18 - 48 = -66$.

**Step:** Check (b) along the top row: $3(0 - 12) - 3(5 + 4) + 1(-3 - 0) = -36 - 27 - 3 = -66$ ✓.

**Answer:** (a) $-40$, (b) $-66$.

---

## Linear Algebra #30(c) and (d)

? (c) Find $\begin{vmatrix} 1 & k & k^2 \\ 1 & k & k^2 \\ 1 & k & k^2 \end{vmatrix}$. (d) Expand $\begin{vmatrix} k+1 & k-1 & 7 \\ 2 & k-3 & 4 \\ 5 & k+1 & k \end{vmatrix}$ as a polynomial in $k$.

**Step:** (c) All three rows are equal. Two equal rows already give $\det = 0$, for every $k$.

**Step:** (d) Expand along the top row. $M_{11} = (k - 3)k - 4(k + 1) = k^2 - 7k - 4$. $M_{12} = 2k - 4 \cdot 5 = 2k - 20$. $M_{13} = 2(k + 1) - 5(k - 3) = -3k + 17$.

**Step:** $\det = (k + 1)(k^2 - 7k - 4) - (k - 1)(2k - 20) + 7(-3k + 17)$.

**Step:** Multiply out: $k^3 - 6k^2 - 11k - 4$, then $-(2k^2 - 22k + 20) = -2k^2 + 22k - 20$, then $-21k + 119$.

**Step:** Collect: $k^3 - 8k^2 + (-11 + 22 - 21)k + (-4 - 20 + 119) = k^3 - 8k^2 - 10k + 95$. Check at $k = 0$: $\begin{vmatrix} 1 & -1 & 7 \\ 2 & -3 & 4 \\ 5 & 1 & 0 \end{vmatrix} = 1(0 - 4) + 1(0 - 20) + 7(2 + 15) = -4 - 20 + 119 = 95$ ✓.

**Answer:** (c) $0$; (d) $k^3 - 8k^2 - 10k + 95$.

---

## Linear Algebra #30(f)

? Show that $\begin{vmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{vmatrix} = (b - a)(c - a)(c - b)$.

**Step:** Clear column 1 with $R_2 := R_2 - R_1$ and $R_3 := R_3 - R_1$ (no change to $\det$). The rows become $(1, a, a^2)$, $(0, b - a, b^2 - a^2)$, $(0, c - a, c^2 - a^2)$.

**Step:** Expand down column 1: $\det = \begin{vmatrix} b - a & b^2 - a^2 \\ c - a & c^2 - a^2 \end{vmatrix}$.

**Step:** Factor $b^2 - a^2 = (b - a)(b + a)$ and $c^2 - a^2 = (c - a)(c + a)$. Pull $(b - a)$ out of row 1 and $(c - a)$ out of row 2.

**Step:** What is left: $\begin{vmatrix} 1 & b + a \\ 1 & c + a \end{vmatrix} = (c + a) - (b + a) = c - b$.

**Answer:** $\det = (b - a)(c - a)(c - b)$. It is $0$ exactly when two of $a, b, c$ are equal (two equal rows).

---

## Matrices #18(e)

? Calculate $\begin{vmatrix} a & b & c \\ b & c & a \\ c & a & b \end{vmatrix}$.

**Step:** Expand along the top row $a, b, c$ with signs $+, -, +$.

**Step:** The minors: $M_{11} = cb - a^2$, $M_{12} = b^2 - ac$, $M_{13} = ab - c^2$.

**Step:** $\det = a(bc - a^2) - b(b^2 - ac) + c(ab - c^2) = abc - a^3 - b^3 + abc + abc - c^3$.

**Step:** Collect the three $abc$ terms.

**Answer:** $3abc - a^3 - b^3 - c^3$.

---

## Section 2: $4 \times 4$ Determinants and Patterns

**The method.**

- **Laplace expansion** along the row or column with the most zeros; checkerboard signs $(-1)^{i+j}$.
- **Make zeros first**: adding a multiple of one row (or column) to another does not change $\det$. Clear a line around a $1$, then expand.
- **Equal or proportional lines** give $0$ at once.
- **Patterns of size $n$** (tridiagonal, Vandermonde): expand along the first row to get a **recurrence** $D_n$ in terms of $D_{n-1}$ and $D_{n-2}$, compute small cases, and guess and check the formula.

---

## Matrices #18(c)

? Calculate $\begin{vmatrix} 2 & 4 & 0 & 8 \\ 0 & 5 & 2 & 8 \\ 3 & 1 & 1 & 4 \\ 1 & 6 & 1 & 4 \end{vmatrix}$.

**Step:** No line has more than one zero, so make zeros. Row 3 and row 4 differ only in their first two entries: $R_3 := R_3 - R_4$ gives row 3 $= (2, -5, 0, 0)$. No change to $\det$.

**Step:** Row 3 now has two zeros: $\det = 2\,C_{31} + (-5)\,C_{32} = 2\,M_{31} + 5\,M_{32}$ (signs $+$ and $-$).

**Step:** $M_{31} = \begin{vmatrix} 4 & 0 & 8 \\ 5 & 2 & 8 \\ 6 & 1 & 4 \end{vmatrix} = 4(8 - 8) - 0 + 8(5 - 12) = -56$. $M_{32} = \begin{vmatrix} 2 & 0 & 8 \\ 0 & 2 & 8 \\ 1 & 1 & 4 \end{vmatrix} = 2(8 - 8) - 0 + 8(0 - 2) = -16$.

**Step:** $\det = 2(-56) + 5(-16) = -112 - 80 = -192$.

**Answer:** $-192$.

---

## Matrices #18(d)

? Calculate $\begin{vmatrix} 2 & -3 & 0 & 1 \\ 1 & -4 & 1 & 2 \\ 0 & 0 & 2 & 1 \\ 0 & 1 & 3 & -5 \end{vmatrix}$.

**Step:** Row 3 is $0, 0, 2, 1$. Expand along it: $\det = 2\,C_{33} + 1\,C_{34} = 2\,M_{33} - M_{34}$ (signs $+$ and $-$).

**Step:** $M_{33} = \begin{vmatrix} 2 & -3 & 1 \\ 1 & -4 & 2 \\ 0 & 1 & -5 \end{vmatrix} = 2(20 - 2) + 3(-5 - 0) + 1(1 - 0) = 36 - 15 + 1 = 22$.

**Step:** $M_{34} = \begin{vmatrix} 2 & -3 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 3 \end{vmatrix} = 2(-12 - 1) + 3(3 - 0) + 0 = -26 + 9 = -17$.

**Step:** $\det = 2 \cdot 22 - (-17) = 44 + 17 = 61$.

**Answer:** $61$.

---

## Linear Algebra #30(e) and (g)

? Calculate (e) $\begin{vmatrix} 3 & 3 & 0 & 5 \\ 2 & 2 & 0 & -2 \\ 4 & 1 & -3 & 0 \\ 2 & 10 & 3 & 2 \end{vmatrix}$ and (g) $\begin{vmatrix} 1 & 0 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 0 & 0 & 1 \end{vmatrix}$.

**Step:** (e) Column 3 is $0, 0, -3, 3$. Expand down it: $\det = (-3)\,C_{33} + 3\,C_{43} = -3\,M_{33} - 3\,M_{43}$ (signs $+$ and $-$).

**Step:** $M_{33} = \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 2 & 10 & 2 \end{vmatrix} = 3(4 + 20) - 3(4 + 4) + 5(20 - 4) = 72 - 24 + 80 = 128$.

**Step:** $M_{43} = \begin{vmatrix} 3 & 3 & 5 \\ 2 & 2 & -2 \\ 4 & 1 & 0 \end{vmatrix} = 3(0 + 2) - 3(0 + 8) + 5(2 - 8) = 6 - 24 - 30 = -48$.

**Step:** $\det = -3 \cdot 128 - 3 \cdot (-48) = -384 + 144 = -240$.

**Step:** (g) Rows 1 and 4 are both $(1, 0, 0, 1)$. Two equal rows give $\det = 0$; no calculation is needed.

**Answer:** (e) $-240$, (g) $0$.

---

## Final Exam WS22/23 Q4

? (a) Calculate $\begin{vmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{vmatrix}$. (b) (Bonus.) Let $D_n$ be the $n \times n$ determinant with $2$ on the diagonal, $-1$ directly above and below it, and $0$ elsewhere. Find $D_n$.

**Step:** (a) Expand along row 1 ($2, -1, 0, 0$): $\det = 2\,M_{11} + M_{12}$. $M_{11} = \begin{vmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix} = 2(4 - 1) + 1(-2) = 4$. $M_{12} = \begin{vmatrix} -1 & -1 & 0 \\ 0 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix} = -1 \cdot (4 - 1) = -3$. So $\det = 8 - 3 = 5$.

**Step:** (b) The same expansion works for every $n$. Deleting row 1 and column 1 leaves the same pattern one size smaller, so the first term is $2D_{n-1}$.

**Step:** The minor $M_{12}$ has first column $(-1, 0, \dots, 0)$; expanding down it gives $-D_{n-2}$. With the sign $-$ and the entry $-1$: the second term is $-(-1)(-D_{n-2}) = -D_{n-2}$. So $D_n = 2D_{n-1} - D_{n-2}$.

**Step:** Start values: $D_1 = 2$, $D_2 = 4 - 1 = 3$. Then $D_3 = 6 - 2 = 4$, $D_4 = 8 - 3 = 5$ (matches (a)). The pattern is $D_n = n + 1$.

**Step:** Check that $n + 1$ fits the recurrence: $2n - (n - 1) = n + 1$ ✓.

**Answer:** (a) $5$; (b) $D_n = n + 1$.

---

## Midterm WS23/24: A $4 \times 4$ Determinant

? Let $A = \begin{bmatrix} -2 & 1 & 0 & 0 \\ 1 & -2 & 1 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 1 & -2 \end{bmatrix}$. Find $\det A$. Is $A$ invertible?

**Step:** Column 4 is $0, 0, 0, -2$. Expand down it: only $-2$ at $(4, 4)$ survives, sign $+$. So $\det A = -2\,M_{44}$.

**Step:** $M_{44} = \begin{vmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{vmatrix} = -2(4 - 1) - 1(-2 - 0) + 0 = -6 + 2 = -4$.

**Step:** $\det A = (-2)(-4) = 8$.

**Step:** $8 \neq 0$, so $A$ is invertible. (The determinant must only differ from $0$; it does not need to be $1$.)

**Answer:** $\det A = 8$; $A$ is invertible.

---

## Matrices #18(f)

? Find $D_n$, the $n \times n$ determinant with $1$ on the diagonal, $1$ directly above it, $-1$ directly below it, and $0$ elsewhere. (For $n = 4$: rows $(1, 1, 0, 0)$, $(-1, 1, 1, 0)$, $(0, -1, 1, 1)$, $(0, 0, -1, 1)$.)

**Step:** Expand along row 1, which has two non-zero entries: $D_n = 1 \cdot M_{11} - 1 \cdot M_{12}$.

**Step:** Deleting row 1 and column 1 leaves the same pattern of size $n - 1$: $M_{11} = D_{n-1}$.

**Step:** $M_{12}$ has first column $(-1, 0, \dots, 0)$; expanding down it gives $M_{12} = -D_{n-2}$. So $D_n = D_{n-1} + D_{n-2}$.

**Step:** Start values: $D_1 = 1$, $D_2 = 1 - (1)(-1) = 2$. Then $D_3 = 3$, $D_4 = 5$, $D_5 = 8$, $D_6 = 13$: the Fibonacci numbers.

**Answer:** $D_n = D_{n-1} + D_{n-2}$ with $D_1 = 1$, $D_2 = 2$, so $D_n = F_{n+1}$ (Fibonacci): $1, 2, 3, 5, 8, 13, \dots$

---

## Matrices #18(g)

? Find the Vandermonde determinant $\begin{vmatrix} 1 & x_1 & x_1^2 & \cdots & x_1^{n-1} \\ \vdots & & & & \vdots \\ 1 & x_n & x_n^2 & \cdots & x_n^{n-1} \end{vmatrix}$. Check it for $n = 4$ with $x = 1, 2, 3, 5$.

**Step:** For $n = 3$ you saw (Linear Algebra #30(f)) that it is $(x_2 - x_1)(x_3 - x_1)(x_3 - x_2)$. The general answer is the product of all differences "later minus earlier": $\prod_{i > j}(x_i - x_j)$.

**Step:** Why: the determinant is a polynomial that becomes $0$ whenever two $x$'s are equal (two equal rows), so it contains every factor $x_i - x_j$. Comparing degrees and one coefficient shows nothing else is left.

**Step:** For $x = 1, 2, 3, 5$ the formula gives $(2-1)(3-1)(5-1)(3-2)(5-2)(5-3) = 1 \cdot 2 \cdot 4 \cdot 1 \cdot 3 \cdot 2 = 48$.

**Step:** Check by elimination. $R_i := R_i - R_1$ and expand down column 1: $\begin{vmatrix} 1 & 3 & 7 \\ 2 & 8 & 26 \\ 4 & 24 & 124 \end{vmatrix}$. Again $R_2 := R_2 - 2R_1$, $R_3 := R_3 - 4R_1$ and expand: $\begin{vmatrix} 2 & 12 \\ 12 & 96 \end{vmatrix} = 192 - 144 = 48$ ✓.

**Answer:** $\prod_{i > j}(x_i - x_j)$; for $1, 2, 3, 5$ it is $48$.

---

## Section 3: Properties

**The method.**

- $\det(A^T) = \det A$. $\det(AB) = \det A \det B$. $\det(A^{-1}) = 1/\det A$. $\det(kA) = k^n \det A$ for $n \times n$.
- **Peel from the outside in.** $\det(2A^{-1}) = 2^n/\det A$, but $\det((2A)^{-1}) = 1/(2^n \det A)$.
- **Operations:** swap $\to$ sign flips; scale one line by $k$ $\to$ times $k$; add a multiple of another line $\to$ no change. The same for columns.
- **"Without evaluating"** means: find the operations that turn one matrix into the other.

---

## Matrices #16 (also Linear Algebra #28)

? Let $A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ with $\det A = 7$. Find (a) $\det(3A)$, (b) $\det(2A^{-1})$, (c) $\det((2A)^{-1})$, (d) $\det(A^T)$, (e) $\det(A^2)$.

**Step:** (a) $A$ is $3 \times 3$: $\det(3A) = 3^3 \cdot 7 = 189$. (The sheet's key "7.33" is garbled.)

**Step:** (b) Scalar first, then inverse: $\det(2A^{-1}) = 2^3 \cdot \tfrac17 = \tfrac87$.

**Step:** (c) Inverse first, then scalar: $\det((2A)^{-1}) = \dfrac{1}{2^3 \cdot 7} = \tfrac{1}{56}$.

**Step:** (d) $\det(A^T) = \det A = 7$. (e) $\det(A^2) = (\det A)^2 = 49$.

**Answer:** (a) $189$, (b) $\tfrac87$, (c) $\tfrac{1}{56}$, (d) $7$, (e) $49$.

---

## Matrices #16(f) (also Linear Algebra #28)

? With $\det A = 7$ as above, find $\begin{vmatrix} a & g & d \\ b & h & e \\ c & i & f \end{vmatrix}$.

**Step:** Transpose the given matrix (this does not change the determinant). Its rows become $(a, b, c)$, $(g, h, i)$, $(d, e, f)$.

**Step:** Compare with $A$, whose rows are $(a, b, c)$, $(d, e, f)$, $(g, h, i)$: rows 2 and 3 are swapped.

**Step:** One swap flips the sign: $-7$.

**Answer:** $-7$.

---

## Practice Test WS19/20 Q1(d)

? Let $M$ be a $5 \times 5$ matrix with $\det M = 2$. Find $\det(M^T)$ and $\det(-2M^2)$.

**Step:** $\det(M^T) = \det M = 2$.

**Step:** $-2M^2$ is the scalar $-2$ times $M^2$, and $M^2$ is $5 \times 5$: $\det(-2M^2) = (-2)^5 \det(M^2)$.

**Step:** $\det(M^2) = 2 \cdot 2 = 4$, and $(-2)^5 = -32$ (odd power, so negative).

**Step:** $\det(-2M^2) = -32 \cdot 4 = -128$.

**Answer:** $\det(M^T) = 2$ and $\det(-2M^2) = -128$.

---

## Midterm WS23/24: Scalars, Transposes and Inverses

? (i) $A$ is $5 \times 5$ with $\det A = 2$. Find $\det\!\left(\tfrac12 A^T\right)$. (ii) $A$ is $k \times k$ with $\det A = -2$. Find $\det(kA)$ and $\det(kA^{-1})$, in general and for $k = 4$.

**Step:** (i) $\det\!\left(\tfrac12 A^T\right) = \left(\tfrac12\right)^5 \det(A^T) = \tfrac{1}{32} \cdot 2 = \tfrac{1}{16}$.

**Step:** (ii) The matrix is $k \times k$, so the exponent is $k$ itself: $\det(kA) = k^k \det A = -2k^k$. For $k = 4$: $-2 \cdot 256 = -512$.

**Step:** $\det(kA^{-1}) = k^k \det(A^{-1}) = k^k \cdot \tfrac{1}{-2} = -\tfrac{k^k}{2}$. For $k = 4$: $-\tfrac{256}{2} = -128$.

**Step:** Note the double role of $k$: it is the scalar **and** the size. Both enter $k^k$.

**Answer:** (i) $\tfrac{1}{16}$; (ii) $\det(kA) = -2k^k$ ($-512$ for $k = 4$) and $\det(kA^{-1}) = -\tfrac{k^k}{2}$ ($-128$ for $k = 4$).

---

## Matrices #17(a) (also Linear Algebra #29)

? Show, without evaluating, that $\begin{vmatrix} b + c & c + a & a + b \\ a & b & c \\ 1 & 1 & 1 \end{vmatrix} = 0$.

**Step:** Add row 2 to row 1. This does not change the determinant.

**Step:** The new row 1 is $(b + c + a,\ c + a + b,\ a + b + c) = (a + b + c)(1, 1, 1)$.

**Step:** That is $(a + b + c)$ times row 3. Two proportional rows give $\det = 0$.

**Answer:** $R_1 + R_2 = (a + b + c) R_3$, so the rows are dependent and the determinant is $0$.

---

## Matrices #17(b) and (c) (also Linear Algebra #29)

? Let $\mathbf{a}, \mathbf{b}, \mathbf{c}$ be the columns of a $3 \times 3$ matrix. Show without evaluating: (b) $\det[\,\mathbf{a}\ \ \mathbf{b}\ \ \mathbf{a} + \mathbf{b} + \mathbf{c}\,] = \det[\,\mathbf{a}\ \ \mathbf{b}\ \ \mathbf{c}\,]$; (c) $\det[\,\mathbf{a} + \mathbf{b}\ \ \mathbf{a} - \mathbf{b}\ \ \mathbf{c}\,] = -2\det[\,\mathbf{a}\ \ \mathbf{b}\ \ \mathbf{c}\,]$.

**Step:** (b) Apply $C_3 := C_3 - C_1 - C_2$. Adding multiples of other columns does not change the determinant, and column 3 becomes $\mathbf{c}$. So the two determinants are equal.

**Step:** (c) Apply $C_2 := C_2 - C_1$ (no change). Column 2 becomes $(\mathbf{a} - \mathbf{b}) - (\mathbf{a} + \mathbf{b}) = -2\mathbf{b}$.

**Step:** Apply $C_1 := C_1 + \tfrac12 C_2$ (no change). Column 1 becomes $(\mathbf{a} + \mathbf{b}) - \mathbf{b} = \mathbf{a}$. The columns are now $\mathbf{a}, -2\mathbf{b}, \mathbf{c}$.

**Step:** Pull the factor $-2$ out of column 2: the determinant is $-2\det[\,\mathbf{a}\ \ \mathbf{b}\ \ \mathbf{c}\,]$.

**Answer:** (b) $C_3 - C_1 - C_2$ gives equality; (c) $C_2 - C_1$, then $C_1 + \tfrac12 C_2$, then the factor $-2$.

---

## Wrap-Up

The patterns of this set:

- **Small determinants:** $ad - bc$; $3 \times 3$ along the best line. With letters, factor before you expand.
- **$4 \times 4$:** make zeros with "add a multiple" operations, then expand along the line with the most zeros. Spot equal or proportional lines first.
- **Patterns in $n$:** expand along row 1 to get a recurrence, compute $D_1, D_2, \dots$, guess the formula and check it in the recurrence.
- **Properties:** $\det(kA) = k^n \det A$ (the size is the exponent), $\det(AB) = \det A\det B$, $\det(A^{-1}) = 1/\det A$, $\det(A^T) = \det A$. Peel from the outside in.
- **"Without evaluating":** find the column or row operations, and track only swaps and scalings.

Next: **Exam Set 2: Determinants** (zero determinants, areas, Cramer's rule, inverses by cofactors).
