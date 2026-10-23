## Welcome

This is the first of two **exam sets** for the Matrices lessons (TakeAway "Matrices", Parts 1–3). It covers **matrix algebra**: sizes, sums, the transpose, products and the rules of multiplication. The questions come from Dr. Tran's sheets **"Matrices"** (#1–#13) and **"Linear Algebra"** (#7–#17, #27), plus the past papers, each with a full worked solution. Exam Set 2 covers inverses.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has four sections: sizes and sums (3 questions), the transpose (4), products (9) and the rules of multiplication (6). Each section starts with a one-card reminder of the method.

One key on the sheet is wrong, and the solution says so: "Linear Algebra" #7(f) is undefined for the sizes printed on the sheet.

---

## Section 1: Sizes and Sums

**The method.**

- An $m \times n$ matrix has $m$ rows and $n$ columns.
- **Sum** $A + B$: only for the **same size**; add entry by entry. **Scalar multiple** $kA$: multiply every entry.
- **Product** $AB$: only when (columns of $A$) $=$ (rows of $B$). Sizes: $(m \times n)(n \times p) = m \times p$. The inner numbers must match; the outer numbers give the size.

---

## Matrices #1, #2 and Linear Algebra #8(a)

? Calculate where possible: (M #1) $\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} + 3\begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix}$; (M #2) $\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix} + 3\begin{bmatrix} 1 & 1 \\ 2 & 5 \end{bmatrix}$; (LA #8(a)) $2B - C$ with $B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}$.

**Step:** (M #1) Both matrices are $3 \times 2$, so the sum exists. Scale first: $3\begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 6 & 15 \\ 3 & 18 \end{bmatrix}$.

**Step:** Add entry by entry: $\begin{bmatrix} 1 + 3 & 0 + 3 \\ 2 + 6 & 1 + 15 \\ 2 + 3 & 3 + 18 \end{bmatrix} = \begin{bmatrix} 4 & 3 \\ 8 & 16 \\ 5 & 21 \end{bmatrix}$.

**Step:** (M #2) The sizes are $3 \times 2$ and $2 \times 2$. They differ, so the sum is not defined.

**Step:** (LA #8(a)) $2B$ is $2 \times 2$ and $C$ is $2 \times 3$. Different sizes again: not defined.

**Answer:** M #1: $\begin{bmatrix} 4 & 3 \\ 8 & 16 \\ 5 & 21 \end{bmatrix}$. M #2 and LA #8(a): not defined.

---

## Linear Algebra #7 and Matrices #3

? (LA #7) $A$ is $4 \times 5$, $B$ is $4 \times 5$, $C$ is $5 \times 2$, $D$ is $4 \times 2$, $E$ is $5 \times 5$. Find the size of each matrix, or say it is undefined: (a) $BA$ (b) $AC + D$ (c) $AE + B$ (d) $AB + B$ (e) $2E(A + B)$ (f) $E(AC)$ (g) $E^TA$ (h) $(A^T + E)D$. (M #3) Can you compute $\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 2 & 5 \\ 1 & 6 \end{bmatrix}$?

**Step:** (a) $BA = (4 \times 5)(4 \times 5)$: inner $5 \ne 4$. Undefined. (d) $AB$ fails in the same way, so $AB + B$ is undefined.

**Step:** (b) $AC = (4 \times 5)(5 \times 2) = 4 \times 2$, the same size as $D$. So $AC + D$ is $4 \times 2$. (c) $AE = (4 \times 5)(5 \times 5) = 4 \times 5$, the size of $B$. So $AE + B$ is $4 \times 5$.

**Step:** (e) $A + B$ is $4 \times 5$, and $E(A + B) = (5 \times 5)(4 \times 5)$: inner $5 \ne 4$. Undefined. (f) $AC$ is $4 \times 2$, and $E(AC) = (5 \times 5)(4 \times 2)$: undefined. (The sheet's key says $5 \times 2$, which would need $E$ to be $5 \times 4$.)

**Step:** (g) $E^T$ is $5 \times 5$, and $E^TA = (5 \times 5)(4 \times 5)$: undefined. (h) $A^T$ is $5 \times 4$ and $E$ is $5 \times 5$, so $A^T + E$ is already undefined.

**Step:** (M #3) $(3 \times 2)(3 \times 2)$: inner $2 \ne 3$. Not possible.

**Answer:** (a) undefined (b) $4 \times 2$ (c) $4 \times 5$ (d) undefined (e) undefined (f) undefined (g) undefined (h) undefined. M #3: not possible.

---

## Linear Algebra #8(b)

? Let $D = \begin{bmatrix} 1 & 5 & 2 \\ -1 & 0 & 1 \\ 3 & 2 & 4 \end{bmatrix}$ and $E = \begin{bmatrix} 6 & 1 & 3 \\ -1 & 1 & 2 \\ 4 & 1 & 3 \end{bmatrix}$. Compute $3D - 2E$.

**Step:** Scale: $3D = \begin{bmatrix} 3 & 15 & 6 \\ -3 & 0 & 3 \\ 9 & 6 & 12 \end{bmatrix}$ and $2E = \begin{bmatrix} 12 & 2 & 6 \\ -2 & 2 & 4 \\ 8 & 2 & 6 \end{bmatrix}$.

**Step:** Subtract entry by entry. Row 1: $3 - 12 = -9$, $15 - 2 = 13$, $6 - 6 = 0$. Row 2: $-3 + 2 = -1$, $0 - 2 = -2$, $3 - 4 = -1$. Row 3: $9 - 8 = 1$, $6 - 2 = 4$, $12 - 6 = 6$.

**Answer:** $3D - 2E = \begin{bmatrix} -9 & 13 & 0 \\ -1 & -2 & -1 \\ 1 & 4 & 6 \end{bmatrix}$

---

## Section 2: The Transpose

**The method.**

- $A^T$: row $i$ of $A$ becomes column $i$. So $(A^T)_{ij} = A_{ji}$, and an $m \times n$ matrix has an $n \times m$ transpose.
- Rules: $(A + B)^T = A^T + B^T$, $(kA)^T = kA^T$, $(A^T)^T = A$ and $(AB)^T = B^TA^T$ (**order reversed**).
- **Symmetric:** $A^T = A$, that is, $a_{ij} = a_{ji}$: the matrix is a mirror image across its main diagonal.
- **Trace** $\operatorname{tr}(A)$: the sum of the diagonal entries of a square matrix.

---

## Matrices #5, #11 and Final Exam WS20/21 Q2(a)

? (M #5) Find $\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix}^T$. (M #11) For $A = \begin{bmatrix} 3 & 4 & 0 \\ -1 & 5 & 3 \end{bmatrix}$, $B = \begin{bmatrix} -3 & 3 \\ 1 & -1 \\ 0 & 2 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 4 & 0 \\ 2 & 1 & 3 \end{bmatrix}$, find $A^T - 5B + 3C^T$. (E20) For $B = \begin{bmatrix} 1 & 3 \\ 2 & -4 \\ 3 & 5 \end{bmatrix}$, $C = \begin{bmatrix} -1 & 2 & -4 \\ 5 & 3 & -1 \end{bmatrix}$, find $2B - C^T$.

**Step:** (M #5) The rows become columns: $\begin{bmatrix} 1 & 2 & 2 \\ 0 & 1 & 3 \end{bmatrix}$, a $2 \times 3$ matrix.

**Step:** (M #11) All three terms are $3 \times 2$: $A^T = \begin{bmatrix} 3 & -1 \\ 4 & 5 \\ 0 & 3 \end{bmatrix}$, $5B = \begin{bmatrix} -15 & 15 \\ 5 & -5 \\ 0 & 10 \end{bmatrix}$ and $3C^T = \begin{bmatrix} 3 & 6 \\ 12 & 3 \\ 0 & 9 \end{bmatrix}$.

**Step:** Combine entry by entry: $\begin{bmatrix} 3 + 15 + 3 & -1 - 15 + 6 \\ 4 - 5 + 12 & 5 + 5 + 3 \\ 0 - 0 + 0 & 3 - 10 + 9 \end{bmatrix} = \begin{bmatrix} 21 & -10 \\ 11 & 13 \\ 0 & 2 \end{bmatrix}$.

**Step:** (E20) $2B = \begin{bmatrix} 2 & 6 \\ 4 & -8 \\ 6 & 10 \end{bmatrix}$ and $C^T = \begin{bmatrix} -1 & 5 \\ 2 & 3 \\ -4 & -1 \end{bmatrix}$. Subtract: $\begin{bmatrix} 3 & 1 \\ 2 & -11 \\ 10 & 11 \end{bmatrix}$.

**Answer:** M #5: $\begin{bmatrix} 1 & 2 & 2 \\ 0 & 1 & 3 \end{bmatrix}$; M #11: $\begin{bmatrix} 21 & -10 \\ 11 & 13 \\ 0 & 2 \end{bmatrix}$; E20: $\begin{bmatrix} 3 & 1 \\ 2 & -11 \\ 10 & 11 \end{bmatrix}$.

---

## Linear Algebra #8(c)

? With $D$ and $E$ from LA #8(b), compute $3D^T - 2E$ and $\operatorname{tr}(3D - 2E^T)$.

**Step:** $D^T = \begin{bmatrix} 1 & -1 & 3 \\ 5 & 0 & 2 \\ 2 & 1 & 4 \end{bmatrix}$, so $3D^T = \begin{bmatrix} 3 & -3 & 9 \\ 15 & 0 & 6 \\ 6 & 3 & 12 \end{bmatrix}$.

**Step:** Subtract $2E$: $3D^T - 2E = \begin{bmatrix} 3 - 12 & -3 - 2 & 9 - 6 \\ 15 + 2 & 0 - 2 & 6 - 4 \\ 6 - 8 & 3 - 2 & 12 - 6 \end{bmatrix} = \begin{bmatrix} -9 & -5 & 3 \\ 17 & -2 & 2 \\ -2 & 1 & 6 \end{bmatrix}$.

**Step:** For the trace only the diagonal matters, and a transpose does not change the diagonal. So $\operatorname{tr}(3D - 2E^T) = 3\operatorname{tr}(D) - 2\operatorname{tr}(E)$.

**Step:** $\operatorname{tr}(D) = 1 + 0 + 4 = 5$ and $\operatorname{tr}(E) = 6 + 1 + 3 = 10$, so the trace is $15 - 20 = -5$.

**Answer:** $3D^T - 2E = \begin{bmatrix} -9 & -5 & 3 \\ 17 & -2 & 2 \\ -2 & 1 & 6 \end{bmatrix}$ and $\operatorname{tr}(3D - 2E^T) = -5$.

---

## Matrices #10 (also Linear Algebra #14 and Midterm WS23/24)

? Determine $a$, $b$, $c$ so that $\begin{bmatrix} 2 & a - 2b + 2c & 2a + b + c \\ 3 & 5 & a + c \\ 0 & -2 & 0 \end{bmatrix}$ is symmetric.

**Step:** Symmetric means each entry equals its mirror image across the diagonal: $a_{12} = a_{21}$, $a_{13} = a_{31}$ and $a_{23} = a_{32}$.

**Step:** That gives three equations: $a - 2b + 2c = 3$, $2a + b + c = 0$ and $a + c = -2$.

**Step:** From the third, $a = -2 - c$. The second becomes $-4 - 2c + b + c = 0$, so $b = 4 + c$.

**Step:** The first becomes $(-2 - c) - 2(4 + c) + 2c = -10 - c = 3$, so $c = -13$. Then $a = 11$ and $b = -9$.

**Step:** Check: $a - 2b + 2c = 11 + 18 - 26 = 3$ ✓, $2a + b + c = 22 - 9 - 13 = 0$ ✓, $a + c = -2$ ✓.

**Answer:** $a = 11$, $b = -9$, $c = -13$.

---

## Linear Algebra #27

? $A$ and $B$ are symmetric square matrices of the same size. Which of these are certainly symmetric? (a) $A^2 - B^2$ (b) $(A + B)(A - B)$ (c) $ABA$ (d) $ABAB$.

**Step:** The tool: $(XY)^T = Y^TX^T$, and $A^T = A$, $B^T = B$.

**Step:** (a) $(A^2)^T = (AA)^T = A^TA^T = A^2$, and the same for $B^2$. So $(A^2 - B^2)^T = A^2 - B^2$. **Yes.**

**Step:** (b) $((A + B)(A - B))^T = (A - B)^T(A + B)^T = (A - B)(A + B)$. This equals $(A + B)(A - B)$ only when $AB = BA$. **Not certainly.**

**Step:** (c) $(ABA)^T = A^TB^TA^T = ABA$. **Yes.**

**Step:** (d) $(ABAB)^T = B^TA^TB^TA^T = BABA$, which is in general different from $ABAB$. **Not certainly.**

**Answer:** (a) and (c) are always symmetric; (b) and (d) need not be.

---

## Section 3: Products

**The method.**

- Entry $(i, j)$ of $AB$ is **row $i$ of $A$ dotted with column $j$ of $B$**.
- Check the sizes first: $(m \times n)(n \times p) = m \times p$.
- Order matters: in general $AB \ne BA$, and one of them may not even exist.
- For a long product, do one bracket at a time and track the size of each result.

---

## Matrices #4 and #6

? Find (M #4) $\begin{bmatrix} 1 & 0 \\ 2 & 1 \\ 2 & 3 \end{bmatrix}\begin{bmatrix} 1 & 1 & 2 & 1 \\ 2 & 5 & 1 & 0 \end{bmatrix}$ and (M #6) $\begin{bmatrix} 1 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}$.

**Step:** (M #4) Sizes $(3 \times 2)(2 \times 4) = 3 \times 4$.

**Step:** Row 1 is $(1, 0)$, so row 1 of the product is row 1 of the second matrix: $(1, 1, 2, 1)$.

**Step:** Row 2 is $(2, 1)$: $2(1, 1, 2, 1) + 1(2, 5, 1, 0) = (4, 7, 5, 2)$. Row 3 is $(2, 3)$: $2(1, 1, 2, 1) + 3(2, 5, 1, 0) = (8, 17, 7, 2)$.

**Step:** (M #6) $(1 \times 3)(3 \times 1) = 1 \times 1$: one number, the dot product $1 + 0 + 1 = 2$.

**Answer:** M #4: $\begin{bmatrix} 1 & 1 & 2 & 1 \\ 4 & 7 & 5 & 2 \\ 8 & 17 & 7 & 2 \end{bmatrix}$; M #6: $[2]$.

---

## Matrices #7

? Let $A = \begin{bmatrix} 1 & 2 \end{bmatrix}$, $B = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 0 \\ 2 & 3 \end{bmatrix}$, $D = \begin{bmatrix} 2 & 0 & 1 \\ 4 & 1 & 3 \end{bmatrix}$. Compute (a) $AB$ (b) $BA$ (c) $CD$ (d) $DC^T$ (e) $D^TC^T$.

**Step:** (a) $(1 \times 2)(2 \times 1) = 1 \times 1$: $1 + 4 = 5$. (b) $(2 \times 1)(1 \times 2) = 2 \times 2$: each entry is a plain product, $BA = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$. So $AB$ and $BA$ do not even have the same size.

**Step:** (c) $(2 \times 2)(2 \times 3) = 2 \times 3$. Row 1 of $C$ is $(1, 0)$: it copies row 1 of $D$, $(2, 0, 1)$. Row 2 is $(2, 3)$: $2(2, 0, 1) + 3(4, 1, 3) = (16, 3, 11)$.

**Step:** (d) $DC^T = (2 \times 3)(2 \times 2)$: inner $3 \ne 2$. Not possible.

**Step:** (e) $D^TC^T = (CD)^T$ by the reversal rule, so it is the transpose of (c).

**Answer:** (a) $5$ (b) $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ (c) $\begin{bmatrix} 2 & 0 & 1 \\ 16 & 3 & 11 \end{bmatrix}$ (d) not possible (e) $\begin{bmatrix} 2 & 16 \\ 0 & 3 \\ 1 & 11 \end{bmatrix}$.

---

## Matrices #12

? Let $A = \begin{bmatrix} 1 & 4 & -2 \\ 0 & 1 & 1 \\ -3 & 2 & 5 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 0 & 1 \\ -2 & 1 & 5 \\ 2 & 3 & 8 \end{bmatrix}$. Find $(AB)^T$ and $B^TA^T$.

**Step:** Row 1 of $A$ is $(1, 4, -2)$. With the columns of $B$: $3 - 8 - 4 = -9$, $0 + 4 - 6 = -2$, $1 + 20 - 16 = 5$.

**Step:** Row 2 is $(0, 1, 1)$: $-2 + 2 = 0$, $1 + 3 = 4$, $5 + 8 = 13$. Row 3 is $(-3, 2, 5)$: $-9 - 4 + 10 = -3$, $0 + 2 + 15 = 17$, $-3 + 10 + 40 = 47$.

**Step:** So $AB = \begin{bmatrix} -9 & -2 & 5 \\ 0 & 4 & 13 \\ -3 & 17 & 47 \end{bmatrix}$. Transpose it: rows become columns.

**Step:** $B^TA^T = (AB)^T$ by the reversal rule, so it is the same matrix. (Computing it directly gives the same entries, which is a good check.)

**Answer:** $(AB)^T = B^TA^T = \begin{bmatrix} -9 & 0 & -3 \\ -2 & 4 & 17 \\ 5 & 13 & 47 \end{bmatrix}$

---

## Linear Algebra #8(d), (e)

? Let $A = \begin{bmatrix} 3 & 0 \\ -1 & 2 \\ 1 & 1 \end{bmatrix}$, $B = \begin{bmatrix} 4 & -1 \\ 0 & 2 \end{bmatrix}$, $C = \begin{bmatrix} 1 & 4 & 2 \\ 3 & 1 & 5 \end{bmatrix}$. Compute where possible (d) $AB$ and $BA$, (e) $AC$ and $CA$.

**Step:** (d) $AB = (3 \times 2)(2 \times 2) = 3 \times 2$. Rows of $A$ with the columns $(4, 0)$ and $(-1, 2)$: $(12, -3)$, $(-4, 5)$, $(4, 1)$.

**Step:** $BA = (2 \times 2)(3 \times 2)$: inner $2 \ne 3$. Not defined.

**Step:** (e) $AC = (3 \times 2)(2 \times 3) = 3 \times 3$. Row $(3, 0)$ gives $3 \cdot$ row 1 of $C = (3, 12, 6)$. Row $(-1, 2)$ gives $-(1, 4, 2) + 2(3, 1, 5) = (5, -2, 8)$. Row $(1, 1)$ gives $(4, 5, 7)$.

**Step:** $CA = (2 \times 3)(3 \times 2) = 2 \times 2$. Row $(1, 4, 2)$ with the columns $(3, -1, 1)$ and $(0, 2, 1)$: $3 - 4 + 2 = 1$ and $0 + 8 + 2 = 10$. Row $(3, 1, 5)$: $9 - 1 + 5 = 13$ and $0 + 2 + 5 = 7$.

**Answer:** $AB = \begin{bmatrix} 12 & -3 \\ -4 & 5 \\ 4 & 1 \end{bmatrix}$, $BA$ undefined; $AC = \begin{bmatrix} 3 & 12 & 6 \\ 5 & -2 & 8 \\ 4 & 5 & 7 \end{bmatrix}$, $CA = \begin{bmatrix} 1 & 10 \\ 13 & 7 \end{bmatrix}$.

---

## Linear Algebra #8(f), (g), (h)

? With $A, B, C, D, E$ from LA #8, compute (f) $(C^TB)A^T$ and its trace, (g) $\operatorname{tr}(DD^T)$, (h) $D^TE^T - (ED)^T$.

**Step:** (f) The bracket first: $C^T = \begin{bmatrix} 1 & 3 \\ 4 & 1 \\ 2 & 5 \end{bmatrix}$, so $C^TB = \begin{bmatrix} 4 & 5 \\ 16 & -2 \\ 8 & 8 \end{bmatrix}$ ($3 \times 2$).

**Step:** Multiply by $A^T = \begin{bmatrix} 3 & -1 & 1 \\ 0 & 2 & 1 \end{bmatrix}$: row $(4, 5)$ gives $(12, 6, 9)$, row $(16, -2)$ gives $(48, -20, 14)$, row $(8, 8)$ gives $(24, 8, 16)$. The trace is $12 - 20 + 16 = 8$.

**Step:** (g) The diagonal entry $(i, i)$ of $DD^T$ is row $i$ of $D$ dotted with itself, the sum of its squares. Rows: $1 + 25 + 4 = 30$, $1 + 0 + 1 = 2$, $9 + 4 + 16 = 29$. So $\operatorname{tr}(DD^T) = 61$: the sum of the squares of **all** entries of $D$.

**Step:** (h) By the reversal rule, $(ED)^T = D^TE^T$. So the difference is the zero matrix, with no computing at all.

**Answer:** (f) $\begin{bmatrix} 12 & 6 & 9 \\ 48 & -20 & 14 \\ 24 & 8 & 16 \end{bmatrix}$, trace $8$; (g) $61$; (h) the $3 \times 3$ zero matrix.

---

## Linear Algebra #9

? Let $A$ and $B$ be the $2 \times 2$ matrices with entries $a_{ij} = i + j$ and $b_{ij} = (-1)^{i+j}$. Compute $AB$ and $BA$. Is matrix multiplication commutative?

**Step:** Build the matrices entry by entry: $a_{11} = 2$, $a_{12} = a_{21} = 3$, $a_{22} = 4$, so $A = \begin{bmatrix} 2 & 3 \\ 3 & 4 \end{bmatrix}$. And $(-1)^{2} = 1$, $(-1)^3 = -1$, so $B = \begin{bmatrix} 1 & -1 \\ -1 & 1 \end{bmatrix}$.

**Step:** $AB$: row $(2, 3)$ gives $(2 - 3,\ -2 + 3) = (-1, 1)$; row $(3, 4)$ gives $(-1, 1)$.

**Step:** $BA$: row $(1, -1)$ gives $(2 - 3,\ 3 - 4) = (-1, -1)$; row $(-1, 1)$ gives $(1, 1)$.

**Answer:** $AB = \begin{bmatrix} -1 & 1 \\ -1 & 1 \end{bmatrix} \ne BA = \begin{bmatrix} -1 & -1 \\ 1 & 1 \end{bmatrix}$. So multiplication is **not** commutative: one example with $AB \ne BA$ is enough to show it.

---

## Practice Test WS19/20 Q1(b) and Final Exam WS22/23 Q2(a)

? (PT) For $A = \begin{bmatrix} 1 & 2 & -1 \\ 2 & 3 & 0 \\ -1 & 3 & 2 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 0 \\ 1 & -1 \\ 2 & 1 \end{bmatrix}$, $C = \begin{bmatrix} -1 & 2 & 0 \\ 1 & 0 & -3 \end{bmatrix}$, compute $AB + 2C^T$. (E22) For $P = \begin{bmatrix} -1 & 2 & -3 \\ 4 & -5 & 6 \end{bmatrix}$, $Q = \begin{bmatrix} 6 & -5 \\ 4 & -3 \\ 2 & -1 \end{bmatrix}$, compute $PQ$.

**Step:** (PT) $AB$ is $3 \times 2$. Rows of $A$ with the columns $(1, 1, 2)$ and $(0, -1, 1)$: row 1: $1 + 2 - 2 = 1$, $0 - 2 - 1 = -3$; row 2: $2 + 3 + 0 = 5$, $0 - 3 + 0 = -3$; row 3: $-1 + 3 + 4 = 6$, $0 - 3 + 2 = -1$.

**Step:** $2C^T = \begin{bmatrix} -2 & 2 \\ 4 & 0 \\ 0 & -6 \end{bmatrix}$. Add: $\begin{bmatrix} 1 - 2 & -3 + 2 \\ 5 + 4 & -3 + 0 \\ 6 + 0 & -1 - 6 \end{bmatrix} = \begin{bmatrix} -1 & -1 \\ 9 & -3 \\ 6 & -7 \end{bmatrix}$.

**Step:** (E22) $PQ$ is $2 \times 2$. Row $(-1, 2, -3)$: $-6 + 8 - 6 = -4$ and $5 - 6 + 3 = 2$. Row $(4, -5, 6)$: $24 - 20 + 12 = 16$ and $-20 + 15 - 6 = -11$.

**Answer:** PT: $\begin{bmatrix} -1 & -1 \\ 9 & -3 \\ 6 & -7 \end{bmatrix}$; E22: $PQ = \begin{bmatrix} -4 & 2 \\ 16 & -11 \end{bmatrix}$.

---

## Matrices #9 (also Linear Algebra #13)

? Moose eat plants A, B, C. Each year, of the moose eating A, 85% stay with A, 5% move to B, 10% to C. Of those eating B, 75% stay, 15% move to A, 10% to C. Of those eating C, 90% stay, 5% move to A, 5% to B. Today the shares are 40% A, 20% B, 40% C. Write the transition matrix and find the shares after one year.

**Step:** Put one column per **starting** plant, one row per **ending** plant. Column A is $(0.85, 0.05, 0.10)$: it adds up to $1$, since every moose goes somewhere.

**Step:** $T = \begin{bmatrix} 0.85 & 0.15 & 0.05 \\ 0.05 & 0.75 & 0.05 \\ 0.10 & 0.10 & 0.90 \end{bmatrix}$ (columns A, B, C).

**Step:** Next year's shares are $T\mathbf{x}$ with $\mathbf{x} = (0.4, 0.2, 0.4)$. Row A: $0.34 + 0.03 + 0.02 = 0.39$. Row B: $0.02 + 0.15 + 0.02 = 0.19$. Row C: $0.04 + 0.02 + 0.36 = 0.42$.

**Step:** Check: $0.39 + 0.19 + 0.42 = 1$ ✓.

**Answer:** After one year: 39% A, 19% B, 42% C.

---

## Linear Algebra #16

? Write each system as $AX = B$: (a) $x_1 - 3x_2 + 5x_3 = 7$, $9x_1 - x_2 + x_3 = -1$, $x_1 + 5x_2 + 4x_3 = 0$; (b) $x_1 - 3x_3 + x_4 = 7$, $5x_1 + x_2 - 8x_4 = 3$, $2x_1 - 5x_2 + 9x_3 - x_4 = 0$, $3x_2 - x_3 + 7x_4 = 2$.

**Step:** $A$ is the coefficient matrix (one row per equation, one column per unknown), $X$ is the column of unknowns and $B$ the column of right sides. This works because row $i$ of $AX$ is exactly the left side of equation $i$.

**Step:** (a) $\begin{bmatrix} 1 & -3 & 5 \\ 9 & -1 & 1 \\ 1 & 5 & 4 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} 7 \\ -1 \\ 0 \end{bmatrix}$.

**Step:** (b) Missing unknowns get zeros: $\begin{bmatrix} 1 & 0 & -3 & 1 \\ 5 & 1 & 0 & -8 \\ 2 & -5 & 9 & -1 \\ 0 & 3 & -1 & 7 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{bmatrix} = \begin{bmatrix} 7 \\ 3 \\ 0 \\ 2 \end{bmatrix}$.

**Answer:** The two matrix equations above.

---

## Section 4: The Rules of Multiplication

**The method.**

- Brackets expand, but **keep the order**: $(A + B)(C + D) = AC + AD + BC + BD$.
- You may **not** swap $AB$ to $BA$. So $AB + BA \ne 2AB$ in general, and $(AB)^2 = ABAB \ne A^2B^2$.
- **Columns of $AB$** are $A$ times the columns of $B$. **Rows of $AB$** are the rows of $A$ times $B$.
- To show a statement is false, one concrete counterexample is enough.

---

## Matrices #8 and Linear Algebra #11

? (M #8) For square $A, B$ of the same size, expand (a) $(A + B)^2$ (b) $(A - B)^2$ (c) $(A + B)(A - B)$ (d) $(A - B)(A + B)$. (LA #11) Which are guaranteed to equal $(A + B)^2$: $A^2 + 2AB + B^2$; $A(A + B) + B(A + B)$; $(A + B)(B + A)$; $A^2 + AB + BA + B^2$?

**Step:** (a) $(A + B)(A + B) = A^2 + AB + BA + B^2$. (b) $(A - B)(A - B) = A^2 - AB - BA + B^2$.

**Step:** (c) $(A + B)(A - B) = A^2 - AB + BA - B^2$. (d) $(A - B)(A + B) = A^2 + AB - BA - B^2$. In (c) and (d) the middle terms do **not** cancel, unless $AB = BA$.

**Step:** (LA #11) $A^2 + 2AB + B^2$ needs $BA = AB$, so it is **not** guaranteed.

**Step:** $A(A + B) + B(A + B)$ is the distributive law applied to $(A + B)(A + B)$: guaranteed. $(A + B)(B + A)$: since $B + A = A + B$ (addition does commute), it is guaranteed. $A^2 + AB + BA + B^2$ is the full expansion: guaranteed.

**Answer:** M #8 as above. LA #11: all except $A^2 + 2AB + B^2$.

---

## Linear Algebra #10

? True or false? (a) If columns 1 and 3 of $B$ are equal, so are columns 1 and 3 of $AB$. (b) If rows 1 and 3 of $B$ are equal, so are rows 1 and 3 of $AB$. (c) If rows 1 and 3 of $A$ are equal, so are rows 1 and 3 of $AB$. (d) $(AB)^2 = A^2B^2$.

**Step:** (a) Column $j$ of $AB$ is $A\,\mathbf{b}_j$. Equal columns $\mathbf{b}_1 = \mathbf{b}_3$ give $A\mathbf{b}_1 = A\mathbf{b}_3$. **True.**

**Step:** (c) Row $i$ of $AB$ is (row $i$ of $A$)$\,B$. Equal rows of $A$ give equal rows of $AB$. **True.**

**Step:** (b) Rows of $B$ do not control rows of $AB$. Counterexample: $A = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}$. Then $AB = \begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix}$: rows 1 and 3 differ. **False.**

**Step:** (d) $(AB)^2 = ABAB$, and $A^2B^2 = AABB$. They agree only if the middle $BA$ can be swapped to $AB$. Counterexample: $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 1 & 0 \end{bmatrix}$: $AB = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, so $(AB)^2 = AB \ne 0$, but $A^2 = 0$, so $A^2B^2 = 0$. **False.**

**Answer:** (a) true, (b) false, (c) true, (d) false.

---

## Matrices #13

? Let $A = \begin{bmatrix} 2 & 1 \\ 1 & -5 \end{bmatrix}$ and $B = \begin{bmatrix} a & b \\ b & c \end{bmatrix}$. Show that $AB = BA$ exactly when $a - c = 7b$.

**Step:** $AB = \begin{bmatrix} 2a + b & 2b + c \\ a - 5b & b - 5c \end{bmatrix}$.

**Step:** $BA = \begin{bmatrix} 2a + b & a - 5b \\ 2b + c & b - 5c \end{bmatrix}$.

**Step:** The diagonal entries already agree. The off-diagonal entries agree exactly when $2b + c = a - 5b$.

**Step:** Rearrange: $a - c = 7b$. (The other off-diagonal pair gives the same equation.)

**Answer:** $AB = BA \iff 2b + c = a - 5b \iff a - c = 7b$. For example, $b = 2$, $c = -3$ needs $a = 11$.

---

## Linear Algebra #12

? Find $2 \times 2$ examples of: (a) $A^2 = -I$; (b) $B^2 = 0$ with $B \ne 0$; (c) $CD = -DC$ with $CD \ne 0$; (d) $EF = 0$ where no entry of $E$ or $F$ is zero.

**Step:** (a) A quarter turn twice is a half turn: $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ gives $A^2 = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix} = -I$.

**Step:** (b) $B = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$: $B^2 = 0$, but $B \ne 0$. Matrices can have "zero divisors".

**Step:** (c) $C = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$, $D = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$: $CD = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ and $DC = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = -CD$.

**Step:** (d) Make the rows of $E$ orthogonal to the columns of $F$: $E = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$, $F = \begin{bmatrix} 1 & 1 \\ -1 & -1 \end{bmatrix}$. Each entry of $EF$ is $1 - 1 = 0$.

**Answer:** The four examples above (many others work).

---

## Linear Algebra #15

? Show: if $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ commutes with $B_1 = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and with $B_2 = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$, then $b = c = 0$ and $a = d$.

**Step:** $AB_1 = \begin{bmatrix} a & 0 \\ c & 0 \end{bmatrix}$ and $B_1A = \begin{bmatrix} a & b \\ 0 & 0 \end{bmatrix}$. Equal means $b = 0$ and $c = 0$.

**Step:** $AB_2 = \begin{bmatrix} 0 & a \\ 0 & c \end{bmatrix}$ and $B_2A = \begin{bmatrix} c & d \\ 0 & 0 \end{bmatrix}$. Equal means $c = 0$ and $a = d$.

**Step:** Together: $b = c = 0$ and $a = d$, so $A = aI$.

**Answer:** $A = \begin{bmatrix} a & 0 \\ 0 & a \end{bmatrix}$, a multiple of the identity.

---

## Linear Algebra #17

? Let $A = \begin{bmatrix} \frac12 & \frac12 \\ \frac12 & \frac12 \end{bmatrix}$, $B = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ and $C = AB$. Find $A^2, A^3, B^2, B^3, C^2, C^3$, and then $A^k, B^k, C^k$.

**Step:** $A^2$: each entry is $\tfrac14 + \tfrac14 = \tfrac12$, so $A^2 = A$. Then $A^3 = A^2A = AA = A$, and $A^k = A$ for all $k \ge 1$.

**Step:** $B^2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I$, since $(-1)^2 = 1$. Then $B^3 = B$. So $B^k = I$ for even $k$ and $B^k = B$ for odd $k$.

**Step:** $C = AB = \begin{bmatrix} \frac12 & -\frac12 \\ \frac12 & -\frac12 \end{bmatrix}$. $C^2$: the entries are $\tfrac14 - \tfrac14 = 0$ and $-\tfrac14 + \tfrac14 = 0$, so $C^2 = 0$.

**Step:** Then $C^3 = C^2C = 0$, and $C^k = 0$ for every $k \ge 2$.

**Answer:** $A^k = A$; $B^k = I$ ($k$ even), $B$ ($k$ odd); $C^k = 0$ for $k \ge 2$.

---

## Wrap-Up

The patterns of this set:

- **Sizes first:** sums need equal sizes; $(m \times n)(n \times p) = m \times p$. Work inside brackets first.
- **Transpose:** rows become columns; $(AB)^T = B^TA^T$. Symmetric means $a_{ij} = a_{ji}$: one equation per mirrored pair.
- **Trace:** diagonal only; the transpose does not change it; $\operatorname{tr}(DD^T)$ is the sum of all squared entries.
- **Products:** row times column. Rows of $AB$ come from rows of $A$; columns of $AB$ from columns of $B$.
- **No swapping:** $(A + B)^2 = A^2 + AB + BA + B^2$; $AB \ne BA$ in general. A single counterexample disproves a rule.
- **Powers:** compute $A^2$ and $A^3$, spot the pattern ($A^2 = A$, $B^2 = I$, $C^2 = 0$).

Next: **Matrices Exam Set 2** — inverses.
