## Welcome

Every square matrix has a **determinant** (định thức): one number computed from its entries. This number answers big questions with one calculation. Is the matrix invertible? Does the system $A\mathbf{x} = \mathbf{b}$ have exactly one solution? What area does a parallelogram have? Every final exam of Dr. Tran's course has a determinant question.

This is Part 1 of a three-part series. It teaches how to **compute** a determinant. Part 2 teaches the properties that make the computation fast, and Part 3 uses determinants for areas, volumes and Cramer's rule.

You need: matrix notation (rows, columns, the entry $a_{ij}$) and the $2 \times 2$ determinant from **Matrices, Part 3** (recapped here).

You will learn to:

- compute a $2 \times 2$ determinant, and find an unknown entry from it,
- find the area of a parallelogram or a triangle with a $2 \times 2$ determinant,
- compute a $3 \times 3$ determinant by expanding along the top row,
- use **minors**, **cofactors** and the checkerboard of signs,
- compute a $4 \times 4$ determinant by **Laplace expansion** along the best row or column.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| determinant | định thức |
| square matrix | ma trận vuông |
| main diagonal | đường chéo chính |
| singular / invertible | suy biến / khả nghịch |
| minor | định thức con (phần bù) |
| cofactor | phần bù đại số |
| Laplace (cofactor) expansion | khai triển Laplace |
| parallelogram, parallelepiped | hình bình hành, hình hộp |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **$2 \times 2$ determinant.** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$: main diagonal product minus the other diagonal product.
2. **Area.** Put two vectors of $\mathbb{R}^2$ in the columns of a matrix. The absolute value of its determinant is the area of the parallelogram they span. A triangle is half of that.
3. **Singular.** A square matrix with determinant $0$ is **singular**: it has no inverse. A non-zero determinant means the matrix is invertible.
4. **$3 \times 3$ determinant.** Expand along the top row: each top entry times the $2 \times 2$ determinant left when you delete its row and column, with signs $+, -, +$.
5. **Minors and cofactors.** The **minor** $M_{ij}$ is the smaller determinant left after deleting row $i$ and column $j$. The **cofactor** is $C_{ij} = (-1)^{i+j} M_{ij}$. The signs form a checkerboard.
6. **Laplace expansion.** Along **any** row or column: $\det A$ = sum of (entry $\times$ cofactor). Choose the row or column with the most zeros. A $4 \times 4$ determinant becomes $3 \times 3$ ones, then $2 \times 2$ ones.

---

## The $2 \times 2$ Determinant

The **determinant** of a $2 \times 2$ matrix is

$$\det \begin{bmatrix} a & b \\ c & d \end{bmatrix} = \begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc.$$

Straight bars $|\ |$ around the entries mean "the determinant of". Square brackets mean the matrix itself.

Read the formula in three moves:

1. Multiply the entries on the **main diagonal** (top-left to bottom-right): $ad$.
2. Multiply the entries on the **other diagonal**: $bc$.
3. Subtract the second product from the first.

**Example.** $\begin{vmatrix} 4 & 3 \\ 2 & 5 \end{vmatrix} = 4 \cdot 5 - 3 \cdot 2 = 20 - 6 = 14.$

The common slip is a sign. Put brackets around negative entries, and remember that subtracting a negative product **adds** it. Only square matrices have a determinant: a $2 \times 3$ matrix has none.

---

## Worked Example: A $2 \times 2$ Determinant With an Unknown

? Let $A = \begin{bmatrix} 5 & -2 \\ 3 & k \end{bmatrix}$ with $\det(A) = 11$. Find $k$.

**Step:** Name the entries for $ad - bc$: $a = 5$, $b = -2$, $c = 3$ and $d = k$.

**Step:** Write the determinant as an expression in $k$, with brackets around the negative entry: $\det(A) = 5 \cdot k - (-2) \cdot 3$.

**Step:** Simplify. Subtracting $-6$ means adding $6$: $\det(A) = 5k + 6$.

**Step:** The determinant is given as $11$, so solve $5k + 6 = 11$: $5k = 5$ and $k = 1$.

**Step:** Check: $5 \cdot 1 - (-2) \cdot 3 = 5 + 6 = 11$ ✓.

**Answer:** $k = 1$.

---

## Check: The $2 \times 2$ Determinant

? Find $\begin{vmatrix} 3 & -2 \\ 4 & 5 \end{vmatrix}$.

**Answer:** $23$

**Explain:** Main diagonal: $3 \cdot 5 = 15$. Other diagonal: $(-2) \cdot 4 = -8$. So the determinant is $15 - (-8) = 15 + 8 = 23$. Reading the formula as $ad + bc$, or forgetting the bracket, gives $7$.

---

## Check: The $2 \times 2$ Determinant

? Let $A = \begin{bmatrix} k & 3 \\ 2 & 4 \end{bmatrix}$ with $\det(A) = 10$. Find $k$.

**Answer:** $4$

**Explain:** $\det(A) = k \cdot 4 - 3 \cdot 2 = 4k - 6$. Set $4k - 6 = 10$, so $4k = 16$ and $k = 4$. Check: $16 - 6 = 10$ ✓.

---

## The Determinant as an Area

Let $\mathbf{u} = (a, b)$ and $\mathbf{v} = (c, d)$ start at the origin. They are two sides of a **parallelogram**; the other two sides are copies of them.

Put the vectors into the **columns** of a matrix. Then the area of the parallelogram is the **absolute value** of the determinant:

$$\text{area} = \left| \det \begin{bmatrix} a & c \\ b & d \end{bmatrix} \right| = |ad - bc|.$$

The absolute value is needed because a determinant can be negative, but an area cannot. Swapping the two columns changes the sign of the determinant, but not the parallelogram.

Two consequences:

- **Triangles.** A diagonal cuts the parallelogram into two equal triangles. So the triangle with sides $\mathbf{u}$ and $\mathbf{v}$ from one corner has area $\tfrac12 |\det|$.
- **Parallel vectors.** If $\mathbf{v}$ is a multiple of $\mathbf{u}$, the parallelogram is flat and its area is $0$. So $\det = 0$ means the columns are parallel.

**A triangle from three corners** $P$, $Q$, $R$: first make the two sides that leave one corner, $\mathbf{u} = Q - P$ and $\mathbf{v} = R - P$. Then use $\tfrac12|\det|$.

---

## Worked Example: A Triangle From Its Corners

? Find the area of the triangle with corners $P = (1, 1)$, $Q = (5, 2)$ and $R = (3, 6)$.

**Step:** A triangle is half of a parallelogram. We need two sides that leave the same corner. Choose the corner $P$.

**Step:** Subtract $P$ from the other corners: $\mathbf{u} = Q - P = (5 - 1,\ 2 - 1) = (4, 1)$ and $\mathbf{v} = R - P = (3 - 1,\ 6 - 1) = (2, 5)$.

**Step:** Put $\mathbf{u}$ and $\mathbf{v}$ in the columns: $\begin{vmatrix} 4 & 2 \\ 1 & 5 \end{vmatrix} = 4 \cdot 5 - 2 \cdot 1 = 18$.

**Step:** The parallelogram has area $|18| = 18$, so the triangle has area $\tfrac12 \cdot 18 = 9$.

**Step:** Sanity check: the triangle fits in the box from $(1, 1)$ to $(5, 6)$, which has area $4 \cdot 5 = 20$. An area of $9$ is a little under half of the box, which is plausible.

**Answer:** The area is $9$.

---

## Check: The Determinant as an Area

? Find the area of the parallelogram spanned by $\mathbf{u} = (5, 2)$ and $\mathbf{v} = (1, 3)$.

**Answer:** $13$

**Explain:** Put the vectors in the columns: $\begin{vmatrix} 5 & 1 \\ 2 & 3 \end{vmatrix} = 5 \cdot 3 - 1 \cdot 2 = 13$. The area is $|13| = 13$.

---

## Check: The Determinant as an Area

? Find the area of the triangle with corners $(1, 0)$, $(4, 2)$ and $(2, 5)$. Enter the exact value.

**Answer:** $\frac{13}{2}$

**Explain:** From the corner $(1, 0)$, the sides are $\mathbf{u} = (4 - 1,\ 2 - 0) = (3, 2)$ and $\mathbf{v} = (2 - 1,\ 5 - 0) = (1, 5)$. Then $\begin{vmatrix} 3 & 1 \\ 2 & 5 \end{vmatrix} = 15 - 2 = 13$, and the triangle has half that area: $\tfrac{13}{2}$. Forgetting to subtract the corner first gives the wrong vectors.

---

## Check: The Determinant as an Area

? Which pair of vectors spans a parallelogram of area $0$?

1. $(2, 3)$ and $(3, 2)$
2. $(1, 0)$ and $(0, 1)$
3. $(4, -2)$ and $(-6, 3)$
4. $(1, 2)$ and $(2, 1)$
5. $(3, 1)$ and $(-1, 3)$

**Correct:** 3

**Explain:** $\begin{vmatrix} 4 & -6 \\ -2 & 3 \end{vmatrix} = 12 - 12 = 0$. Indeed $(-6, 3) = -\tfrac32 (4, -2)$: the vectors lie on one line, so the "parallelogram" is flat. The other determinants are $-5$, $1$, $-3$ and $10$, all non-zero.

---

## Singular Matrices

A square matrix whose determinant is $0$ is called **singular**. A matrix with a non-zero determinant is **non-singular**.

The key fact, which you will see proved in Part 2 and in the lesson on the invertible matrix theorem:

$$A \text{ is invertible} \iff \det(A) \neq 0.$$

For $2 \times 2$ matrices you have already seen why: the inverse formula $A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$ divides by the determinant, which is impossible when it is $0$.

So "Is $A$ invertible?" is a determinant question. Compute $\det(A)$ and compare it with $0$.

**Example.** $\begin{vmatrix} -2 & 8 \\ 1 & 2 \end{vmatrix} = -4 - 8 = -12 \neq 0$, so this matrix is invertible. $\begin{vmatrix} 3 & 6 \\ 1 & 2 \end{vmatrix} = 6 - 6 = 0$, so this one is singular: its second column is twice the first.

---

## The $3 \times 3$ Determinant

A $3 \times 3$ determinant is built from three $2 \times 2$ determinants, one for each entry of the **top row**:

$$\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}.$$

How to read it:

1. Take a top-row entry.
2. Cross out its row and its column. The $2 \times 2$ determinant that is left is the **minor** of that entry.
3. Multiply the entry by its minor.
4. Combine the three products with the signs $+, -, +$.

The most common slip is to forget the **minus in front of the middle term**.

**Rule of Sarrus (only for $3 \times 3$).** Copy the first two columns to the right of the matrix. Add the three products down to the right, and subtract the three products up to the right. It gives the same number as the expansion. It does **not** work for $4 \times 4$ matrices, so learn the expansion too.

---

## Worked Example: Expanding Along the Top Row

? Find $\begin{vmatrix} 2 & 1 & 3 \\ 0 & 4 & -1 \\ 5 & 2 & 1 \end{vmatrix}$.

**Step:** The top row is $2, 1, 3$, with signs $+, -, +$.

**Step:** Minor of $2$: cross out row 1 and column 1, leaving $\begin{vmatrix} 4 & -1 \\ 2 & 1 \end{vmatrix} = 4 \cdot 1 - (-1) \cdot 2 = 6$.

**Step:** Minor of $1$: cross out row 1 and column 2, leaving $\begin{vmatrix} 0 & -1 \\ 5 & 1 \end{vmatrix} = 0 - (-5) = 5$.

**Step:** Minor of $3$: cross out row 1 and column 3, leaving $\begin{vmatrix} 0 & 4 \\ 5 & 2 \end{vmatrix} = 0 - 20 = -20$.

**Step:** Combine with $+, -, +$: $2 \cdot 6 - 1 \cdot 5 + 3 \cdot (-20) = 12 - 5 - 60 = -53$. Adding the middle term by mistake would give $-43$.

**Answer:** $-53$.

---

## Check: The $3 \times 3$ Determinant

? Find $\begin{vmatrix} 3 & 1 & 2 \\ 0 & -2 & 5 \\ 1 & 4 & 1 \end{vmatrix}$.

**Answer:** $-57$

**Explain:** Expand along the top row $3, 1, 2$. The minors are $\begin{vmatrix} -2 & 5 \\ 4 & 1 \end{vmatrix} = -2 - 20 = -22$, $\begin{vmatrix} 0 & 5 \\ 1 & 1 \end{vmatrix} = 0 - 5 = -5$ and $\begin{vmatrix} 0 & -2 \\ 1 & 4 \end{vmatrix} = 0 + 2 = 2$. So $\det = 3(-22) - 1(-5) + 2(2) = -66 + 5 + 4 = -57$.

---

## Check: The $3 \times 3$ Determinant

? Find $\begin{vmatrix} 2 & 0 & 1 \\ 1 & 3 & -2 \\ 4 & 1 & 0 \end{vmatrix}$.

**Answer:** $-7$

**Explain:** The top row is $2, 0, 1$. The middle term has entry $0$, so it vanishes. The other minors: $\begin{vmatrix} 3 & -2 \\ 1 & 0 \end{vmatrix} = 0 + 2 = 2$ and $\begin{vmatrix} 1 & 3 \\ 4 & 1 \end{vmatrix} = 1 - 12 = -11$. So $\det = 2 \cdot 2 - 0 + 1 \cdot (-11) = -7$.

---

## Check: Singular or Not?

? Let $A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 1 & 0 \\ 1 & -1 & -1 \end{bmatrix}$. Which statement is true?

1. $\det(A) = 2$, so $A$ is invertible.
2. $\det(A) = -6$, so $A$ is invertible.
3. $\det(A) = 0$, so $A$ is invertible.
4. $\det(A) = 0$, so $A$ is singular.
5. $A$ is singular because it has a negative entry.

**Correct:** 4

**Explain:** Along the top row: $1\,(1 \cdot (-1) - 0 \cdot (-1)) - 2\,(2 \cdot (-1) - 0 \cdot 1) + 1\,(2 \cdot (-1) - 1 \cdot 1) = -1 + 4 - 3 = 0$. A zero determinant means singular (not invertible). You can see why: row 2 $-$ row 3 $= (1, 2, 1)$, which is row 1. Option 3 reverses the rule, and the signs of the entries do not decide anything.

---

## Check: An Unknown Entry

? The matrix $\begin{bmatrix} 1 & 2 & 0 \\ 3 & k & 1 \\ 0 & 1 & 2 \end{bmatrix}$ has determinant $5$. Find $k$.

**Answer:** $9$

**Explain:** Expand along the top row with $k$ left in: $1\,(2k - 1) - 2\,(6 - 0) + 0 = 2k - 1 - 12 = 2k - 13$. Set $2k - 13 = 5$, so $2k = 18$ and $k = 9$.

---

## Volume: The $3 \times 3$ Version of Area

The area rule has a 3D version. Three vectors $\mathbf{u}, \mathbf{v}, \mathbf{w}$ in $\mathbb{R}^3$ that start at the origin span a **parallelepiped**: a slanted box whose edges are the three vectors.

Put the vectors in the columns (or the rows; the answer is the same) of a $3 \times 3$ matrix. Then

$$\text{volume} = |\det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]|.$$

If the determinant is $0$, the box is flat: the three vectors lie in one plane.

**Example.** For $\mathbf{u} = (1, 0, 0)$, $\mathbf{v} = (0, 2, 0)$ and $\mathbf{w} = (0, 0, 3)$ the matrix is diagonal with determinant $1 \cdot 2 \cdot 3 = 6$. The box is a rectangular box $1 \times 2 \times 3$, with volume $6$ ✓.

---

## Check: Volume

? Find the volume of the parallelepiped spanned by $(1, 2, -1)$, $(0, 3, 4)$ and $(2, 1, 0)$.

**Answer:** $18$

**Explain:** Put the vectors in the rows: $\begin{vmatrix} 1 & 2 & -1 \\ 0 & 3 & 4 \\ 2 & 1 & 0 \end{vmatrix} = 1\,(0 - 4) - 2\,(0 - 8) + (-1)(0 - 6) = -4 + 16 + 6 = 18$. The volume is $|18| = 18$.

---

## Minors, Cofactors and the Checkerboard

The top row is not special. To expand along any row or column, we need two words.

- The **minor** $M_{ij}$ of the entry $a_{ij}$ is the determinant left after deleting row $i$ and column $j$.
- The **cofactor** of $a_{ij}$ is the minor with a sign: $C_{ij} = (-1)^{i+j} M_{ij}$.

The sign $(-1)^{i+j}$ is $+$ when $i + j$ is even and $-$ when it is odd. Written in the positions of the matrix, the signs form a **checkerboard** that starts with $+$ in the top-left corner:

$$\begin{bmatrix} + & - & + & - \\ - & + & - & + \\ + & - & + & - \\ - & + & - & + \end{bmatrix}$$

**Example.** In a $4 \times 4$ matrix, the entry in row $2$, column $3$ has sign $(-1)^{2+3} = -1$. The entry in row $3$, column $3$ has sign $(-1)^{6} = +1$.

The top-row rule $+, -, +$ is just the first row of this checkerboard.

---

## Laplace Expansion

**Laplace expansion** (cofactor expansion): for an $n \times n$ matrix, choose **any** row $i$. Then

$$\det(A) = a_{i1}C_{i1} + a_{i2}C_{i2} + \dots + a_{in}C_{in}.$$

The same works down any column $j$: $\det(A) = a_{1j}C_{1j} + a_{2j}C_{2j} + \dots + a_{nj}C_{nj}$. Every row and every column gives the **same** number.

Why this matters: a **zero entry kills its whole term**. So before you start, look at all rows and columns, and pick the one with the most zeros. You then only need the cofactors of the non-zero entries.

The recipe for a $4 \times 4$ determinant:

1. Pick the row or column with the most zeros.
2. For each non-zero entry, find its sign from the checkerboard and its $3 \times 3$ minor.
3. Compute each $3 \times 3$ minor (again choosing a good row), and add up.

---

## Check: Choosing the Line

? You want $\det A$ for $A = \begin{bmatrix} 4 & 0 & 1 & 3 \\ 2 & 0 & 5 & 1 \\ 1 & 6 & 2 & 7 \\ 0 & 0 & 3 & 2 \end{bmatrix}$ with the least work. Along which line should you expand?

1. Row 1
2. Column 2
3. Row 3
4. Column 4
5. Row 4

**Correct:** 2

**Explain:** Column 2 is $0, 0, 6, 0$: three zeros, so only one cofactor is needed, $6\,C_{32}$. Row 4 has two zeros, so it needs two cofactors. Row 1 has one zero, and row 3 and column 4 have none. Every line gives the same determinant; the choice only changes the amount of work.

---

## Worked Example: A $4 \times 4$ Determinant

? Find $\begin{vmatrix} 1 & 0 & -3 & 2 \\ 2 & 3 & -1 & 5 \\ 1 & 0 & 4 & -2 \\ 3 & 0 & 2 & 1 \end{vmatrix}$.

**Step:** Look for zeros. No row has more than one zero, but **column 2** is $0, 3, 0, 0$: three zeros. Expand down column 2.

**Step:** Only $a_{22} = 3$ survives. Its sign is $(-1)^{2+2} = +1$, so $\det = 3\,M_{22}$.

**Step:** Delete row 2 and column 2 to get the minor: $M_{22} = \begin{vmatrix} 1 & -3 & 2 \\ 1 & 4 & -2 \\ 3 & 2 & 1 \end{vmatrix}$.

**Step:** Expand $M_{22}$ along its top row: $1\,(4 + 4) - (-3)(1 + 6) + 2\,(2 - 12) = 8 + 21 - 20 = 9$.

**Step:** Finish: $\det = 3 \cdot 9 = 27$.

**Answer:** $27$.

---

## Check: Laplace Expansion

? Expanding along row 2 gives
$$\begin{vmatrix} 3 & 1 & -2 & 4 \\ 0 & 0 & 7 & 0 \\ 1 & 5 & 2 & 1 \\ 2 & -1 & 0 & 3 \end{vmatrix} = c \begin{vmatrix} 3 & 1 & 4 \\ 1 & 5 & 1 \\ 2 & -1 & 3 \end{vmatrix}.$$
Find $c$.

**Answer:** $-7$

**Explain:** Row 2 is $0, 0, 7, 0$, so only $a_{23} = 7$ survives: $\det = 7\,C_{23}$. The sign of position $(2, 3)$ is $(-1)^{2+3} = -1$, and its minor (delete row 2 and column 3) is the $3 \times 3$ shown. So $c = 7 \cdot (-1) = -7$. Forgetting the checkerboard sign gives $7$.

---

## Check: Laplace Expansion

? Find $\begin{vmatrix} 3 & 0 & 2 & 1 \\ 1 & 0 & -1 & 4 \\ 2 & 5 & 3 & 0 \\ 0 & 0 & 1 & 2 \end{vmatrix}$.

**Answer:** $105$

**Explain:** Column 2 is $0, 0, 5, 0$. Expand down it: $\det = 5\,C_{32}$, with sign $(-1)^{3+2} = -1$. Delete row 3 and column 2: $M_{32} = \begin{vmatrix} 3 & 2 & 1 \\ 1 & -1 & 4 \\ 0 & 1 & 2 \end{vmatrix} = 3(-2 - 4) - 2(2 - 0) + 1(1 - 0) = -18 - 4 + 1 = -21$. So $\det = 5 \cdot (-1) \cdot (-21) = 105$.

---

## Exam Warm-up

The next checks are from Dr. Tran's exercise sheets and exams. Before each one:

1. Look at **all** rows and columns. Expand along the one with the most zeros.
2. Write the checkerboard sign of each surviving entry before you compute its minor.
3. Put brackets around negative entries.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS22/23 Q1.** True or false: "The matrix $\begin{bmatrix} -2 & 8 \\ 1 & 2 \end{bmatrix}$ is invertible."

1. False, because $\det = -4 + 8 = 4$ and the matrix has a negative entry.
2. False, because $\det = 0$.
3. True, because $\det = -4 - 8 = -12 \neq 0$.
4. True, because $\det = -4 + 8 = 4 \neq 0$.
5. True, because every $2 \times 2$ matrix is invertible.

**Correct:** 3

**Explain:** $\det = (-2)(2) - 8 \cdot 1 = -4 - 8 = -12$. It is not $0$, so the matrix is invertible. Options 1 and 4 add the second product instead of subtracting it. Option 5 is false: $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ has determinant $0$ and no inverse.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q2(b).** Find the area of the parallelogram with edges $\mathbf{u} = (2, 3)$ and $\mathbf{v} = (4, 1)$.

**Answer:** $10$

**Explain:** $\begin{vmatrix} 2 & 4 \\ 3 & 1 \end{vmatrix} = 2 - 12 = -10$. The area is the absolute value: $|-10| = 10$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #21.** Find the area of the triangle with vertices $(1, 2)$, $(2, 3)$ and $(3, 5)$. Enter the exact value.

**Answer:** $\frac{1}{2}$

**Explain:** From the vertex $(1, 2)$, the sides are $(2 - 1,\ 3 - 2) = (1, 1)$ and $(3 - 1,\ 5 - 2) = (2, 3)$. Then $\begin{vmatrix} 1 & 2 \\ 1 & 3 \end{vmatrix} = 3 - 2 = 1$, and the triangle has area $\tfrac12 \cdot 1 = \tfrac12$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #18(a).** Calculate $\begin{vmatrix} 0 & -1 & 3 \\ 2 & -6 & 4 \\ 3 & 1 & 2 \end{vmatrix}$.

**Answer:** $52$

**Explain:** Along the top row $0, -1, 3$, the first term vanishes. Middle: $-(-1) \cdot \begin{vmatrix} 2 & 4 \\ 3 & 2 \end{vmatrix} = +1 \cdot (4 - 12) = -8$. Last: $+3 \cdot \begin{vmatrix} 2 & -6 \\ 3 & 1 \end{vmatrix} = 3\,(2 + 18) = 60$. So $\det = 0 - 8 + 60 = 52$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #30(a).** Calculate $\begin{vmatrix} -3 & 0 & 7 \\ 2 & 5 & 1 \\ -1 & 0 & 5 \end{vmatrix}$ by a cofactor expansion of your choice.

**Answer:** $-40$

**Explain:** Column 2 is $0, 5, 0$, so expand down it: $\det = 5\,C_{22}$ with sign $(-1)^{2+2} = +1$. Delete row 2 and column 2: $\begin{vmatrix} -3 & 7 \\ -1 & 5 \end{vmatrix} = -15 + 7 = -8$. So $\det = 5 \cdot (-8) = -40$.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS22/23 Q4(a).** Calculate $\begin{vmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{vmatrix}$.

**Answer:** $5$

**Explain:** Expand along row 1, which has two zeros: $\det = 2\,M_{11} - (-1)\,M_{12} = 2\,M_{11} + M_{12}$. $M_{11} = \begin{vmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix} = 2(4 - 1) + 1(-2 - 0) = 4$. $M_{12} = \begin{vmatrix} -1 & -1 & 0 \\ 0 & 2 & -1 \\ 0 & -1 & 2 \end{vmatrix}$; down column 1 only $-1$ survives: $-1 \cdot (4 - 1) = -3$. So $\det = 2 \cdot 4 + (-3) = 5$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **$2 \times 2$:** $\begin{vmatrix} a & b \\ c & d \end{vmatrix} = ad - bc$. Brackets around negatives.
- **Area:** vectors in the columns; parallelogram $= |\det|$, triangle $= \tfrac12|\det|$. Triangle from corners: subtract one corner first. $\det = 0$ means parallel vectors.
- **Volume:** three vectors of $\mathbb{R}^3$ in the columns; parallelepiped $= |\det|$.
- **Singular:** $\det A = 0$. $A$ is invertible exactly when $\det A \neq 0$.
- **$3 \times 3$ by the top row:** $a(ei - fh) - b(di - fg) + c(dh - eg)$. Don't drop the minus on the middle term. Sarrus works only for $3 \times 3$.
- **Minor** $M_{ij}$: delete row $i$, column $j$. **Cofactor** $C_{ij} = (-1)^{i+j}M_{ij}$. Checkerboard of signs, $+$ in the top-left.
- **Laplace expansion:** along any row or column, $\det = \sum (\text{entry}) \times (\text{cofactor})$. Choose the line with the most zeros.

Next up: **Determinants, Part 2: Properties.** You will learn rules like $\det(AB) = \det A \det B$ and $\det(kA) = k^n \det A$, and how row operations make a large determinant easy.

---

## Check: Final

? Find $\begin{vmatrix} 2 & -3 & 0 & 1 \\ 1 & -4 & 1 & 2 \\ 0 & 0 & 2 & 1 \\ 0 & 1 & 3 & -5 \end{vmatrix}$.

**Answer:** $61$

**Explain:** Column 1 is $2, 1, 0, 0$: two zeros. Expand down it: $\det = 2\,M_{11} - 1\,M_{21}$ (signs $+$ and $-$). $M_{11} = \begin{vmatrix} -4 & 1 & 2 \\ 0 & 2 & 1 \\ 1 & 3 & -5 \end{vmatrix} = -4(-10 - 3) - 1(0 - 1) + 2(0 - 2) = 52 + 1 - 4 = 49$. $M_{21} = \begin{vmatrix} -3 & 0 & 1 \\ 0 & 2 & 1 \\ 1 & 3 & -5 \end{vmatrix} = -3(-10 - 3) - 0 + 1(0 - 2) = 39 - 2 = 37$. So $\det = 2 \cdot 49 - 37 = 61$. (This is "Matrices" #18(d).)
