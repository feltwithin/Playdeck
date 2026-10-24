## Welcome

In Part 1 you computed determinants by cofactor expansion. That works, but a $4 \times 4$ determinant takes many steps, and exam questions often do not even show the matrix: "$\det A = 7$; find $\det(3A)$" or "find $\det(2A^{-1})$". These questions need the **properties** of the determinant.

This is Part 2 of the series **Determinants**. It assumes Part 1: the $2 \times 2$ and $3 \times 3$ formulas, cofactors and Laplace expansion.

You will learn to:

- find the determinant of a **triangular** matrix at a glance, and use $\det(A^T) = \det(A)$,
- predict how each **row or column operation** changes a determinant,
- use $\det(kA) = k^n \det(A)$, $\det(AB) = \det(A)\det(B)$ and $\det(A^{-1}) = 1/\det(A)$,
- spot a zero determinant (zero, equal or proportional lines) and find the **parameter** values that make a matrix singular,
- compute a large determinant by **row reduction**.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| upper / lower triangular matrix | ma trận tam giác trên / dưới |
| diagonal matrix, identity matrix | ma trận đường chéo, ma trận đơn vị |
| transpose | ma trận chuyển vị |
| elementary row operation | phép biến đổi sơ cấp trên hàng |
| swap, scale | đổi chỗ, nhân với một số |
| proportional | tỉ lệ |
| linear combination | tổ hợp tuyến tính |
| parameter | tham số |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Triangular matrices.** The determinant is the product of the main diagonal. So $\det(I) = 1$.
2. **Transpose.** $\det(A^T) = \det(A)$. So every rule for rows also holds for columns.
3. **Row operations.** A swap flips the sign. Scaling one row by $k$ multiplies the determinant by $k$. Adding a multiple of one row to another changes nothing.
4. **Scaling the whole matrix.** $kA$ scales all $n$ rows, so $\det(kA) = k^n \det(A)$.
5. **Products and inverses.** $\det(AB) = \det(A)\det(B)$, and so $\det(A^{-1}) = 1/\det(A)$.
6. **Zero determinants.** A zero line, two equal or proportional lines, or a line that is a combination of the others gives $\det = 0$. So $\det A = 0$ exactly when $A$ is not invertible.
7. **Row reduction.** Reduce to a triangular matrix, keep track of swaps and scalings, then multiply the diagonal. This is the fast way for big matrices.

---

## Triangular Matrices

A square matrix is **upper triangular** if every entry **below** the main diagonal is $0$, and **lower triangular** if every entry **above** it is $0$. A **diagonal** matrix is both.

**Rule.** The determinant of a triangular (or diagonal) matrix is the **product of its main-diagonal entries**:

$$\begin{vmatrix} 2 & 7 & 1 \\ 0 & -3 & 5 \\ 0 & 0 & 4 \end{vmatrix} = 2 \cdot (-3) \cdot 4 = -24.$$

The entries off the diagonal do not matter at all.

**Why.** Expand down the first column of an upper triangular matrix. Only the top entry is non-zero, so $\det = a_{11} \times$ (the determinant of a smaller upper triangular matrix). Repeat, and you collect $a_{11} a_{22} \cdots a_{nn}$.

**The identity.** $I$ is diagonal with $1$s on the diagonal, so $\det(I) = 1$ for every size. A multiple $cI$ of the $n \times n$ identity has determinant $c^n$.

---

## Check: Triangular Matrices

? Find $\begin{vmatrix} -3 & 0 & 0 & 0 \\ 4 & 2 & 0 & 0 \\ 1 & 5 & \sqrt{2} & 0 \\ 7 & 0 & 9 & -\sqrt{2} \end{vmatrix}$.

**Answer:** $12$

**Explain:** Every entry above the main diagonal is $0$, so the matrix is lower triangular, and the determinant is the product of the diagonal: $(-3) \cdot 2 \cdot \sqrt{2} \cdot (-\sqrt{2}) = (-6) \cdot (-2) = 12$. The entries $4, 1, 5, 7, 9$ never enter the calculation.

---

## Check: Triangular Matrices

? Let $I$ be the $4 \times 4$ identity matrix and $A = -2I$. Find $\det(A)$.

**Answer:** $16$

**Explain:** $A = -2I$ is diagonal with $-2$ in each of the $4$ diagonal places. So $\det(A) = (-2)^4 = 16$. A common slip is $-2 \cdot 1 = -2$, as if only one entry were scaled.

---

## The Transpose

The **transpose** $A^T$ turns the rows of $A$ into columns. The determinant does not notice:

$$\det(A^T) = \det(A).$$

For a $2 \times 2$ matrix you can check it directly: $\begin{vmatrix} a & c \\ b & d \end{vmatrix} = ad - cb = \begin{vmatrix} a & b \\ c & d \end{vmatrix}$.

This has a big consequence. **Every rule about rows is also a rule about columns.** In Part 1, Laplace expansion worked down columns as well as along rows; the transpose is the reason. In this lesson, each row operation rule has a column version.

**Example.** Let $\det(A) = -3$. Then $\det(A^T) = -3$, $2\det(A^T) = -6$, and $\det(A^T) - \det(I) = -3 - 1 = -4$.

---

## Check: The Transpose

? Let $A$ be a $3 \times 3$ matrix with $\det(A^T) = 4$. Which statements are true?

I. $5\det(A) = 20$
II. $\det(A) + \det(I) = 4$
III. $\det(A) - \det(I) = 3$

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 5

**Explain:** $\det(A) = \det(A^T) = 4$ and $\det(I) = 1$. I: $5 \cdot 4 = 20$, true. II: $4 + 1 = 5 \neq 4$, false. III: $4 - 1 = 3$, true. So I and III.

---

## Row Operations and the Determinant

Each of the three elementary row operations changes the determinant in its own way:

| Operation | Effect on $\det$ |
|---|---|
| Swap two rows, $R_i \leftrightarrow R_j$ | changes **sign** |
| Scale one row, $R_i := kR_i$ | multiplied by $k$ |
| Add a multiple of another row, $R_j := R_j + kR_i$ | **no change** |

Test on $\begin{vmatrix} 1 & 2 \\ 3 & 4 \end{vmatrix} = -2$:

- Swap the rows: $\begin{vmatrix} 3 & 4 \\ 1 & 2 \end{vmatrix} = 2$. The sign flipped.
- Double row 1: $\begin{vmatrix} 2 & 4 \\ 3 & 4 \end{vmatrix} = -4$. Multiplied by $2$.
- Add $2 \times$ row 1 to row 2: $\begin{vmatrix} 1 & 2 \\ 5 & 8 \end{vmatrix} = -2$. No change.

**Pulling out a factor.** The scaling rule also works backwards: a common factor of **one row** can be taken out in front, $\begin{vmatrix} 3 & 6 \\ 1 & 5 \end{vmatrix} = 3\begin{vmatrix} 1 & 2 \\ 1 & 5 \end{vmatrix}$.

**Columns too.** By the transpose rule, the same three effects hold for column operations ($C_i \leftrightarrow C_j$, $C_i := kC_i$, $C_j := C_j + kC_i$).

---

## Worked Example: Several Operations in a Row

? Let $A$ be a $6 \times 6$ matrix with $\det(A) = 4$. The matrix $B$ is obtained from $A$ by $R_2 \leftrightarrow R_3$, then $R_1 := 3R_1$, then $R_5 := R_5 - 2R_4$. Find $\det(B)$.

**Step:** Keep a running value. Start with $\det(A) = 4$.

**Step:** $R_2 \leftrightarrow R_3$ is a swap, so the sign flips: $4 \to -4$.

**Step:** $R_1 := 3R_1$ scales one row by $3$, so multiply by $3$: $-4 \to -12$.

**Step:** $R_5 := R_5 - 2R_4$ adds a multiple of another row, so nothing changes: the value stays $-12$.

**Step:** The size $6 \times 6$ played no role, because each operation touched at most one row's scale.

**Answer:** $\det(B) = -12$.

---

## Check: Row Operations

? Let $A$ be a $5 \times 5$ matrix with $\det(A) = 10$. The matrix $B$ is obtained from $A$ by $R_1 \leftrightarrow R_5$, then $R_3 := \tfrac12 R_3$, then $R_2 := R_2 - 7R_4$. Find $\det(B)$.

**Answer:** $-5$

**Explain:** The swap flips the sign: $10 \to -10$. Scaling row 3 by $\tfrac12$ halves it: $-10 \to -5$. Adding $-7R_4$ to row 2 changes nothing. So $\det(B) = -5$.

---

## Check: Row Operations

? Let $A$ be a $3 \times 3$ matrix with $\det(A) = 7$. The matrix $B$ is obtained from $A$ by the column operations $C_2 := C_2 + 3C_1$ and then $C_1 \leftrightarrow C_3$. Find $\det(B)$.

**Answer:** $-7$

**Explain:** Column operations act like row operations. Adding $3C_1$ to column 2 keeps the determinant at $7$. Swapping two columns flips the sign, so $\det(B) = -7$.

---

## Scaling the Whole Matrix: $\det(kA) = k^n \det(A)$

Be careful: $kA$ multiplies **every** entry by $k$, so it scales **every row**. An $n \times n$ matrix has $n$ rows, and each row brings out one factor $k$:

$$\det(kA) = k^n \det(A).$$

Compare the two situations:

- **One row** scaled by $k$: the determinant is multiplied by $k$.
- **The whole matrix** scaled by $k$: the determinant is multiplied by $k^n$.

The exponent is the **size** of the matrix, not the number in front.

**Example.** $A$ is $3 \times 3$ with $\det(A) = 6$. Then $\det(4A) = 4^3 \cdot 6 = 384$, and $\det(-A) = (-1)^3 \cdot 6 = -6$.

Watch the sign of $k$: $(-2)^4 = 16$ is positive, but $(-2)^5 = -32$ is negative.

---

## Check: Scaling the Whole Matrix

? Let $A$ be a $4 \times 4$ matrix with $\det(A) = 3$. Find $\det(-2A)$.

**Answer:** $48$

**Explain:** $\det(kA) = k^n \det(A)$ with $k = -2$ and $n = 4$: $(-2)^4 \cdot 3 = 16 \cdot 3 = 48$. The exponent is even, so the sign of $k$ disappears. Using $k$ only once gives $-6$, which is the rule for scaling one row.

---

## Check: Scaling the Whole Matrix

? Let $A$ be a $5 \times 5$ matrix with $\det(A) = 3$. Find $\det(-A)$.

**Answer:** $-3$

**Explain:** $-A = (-1)A$, so $\det(-A) = (-1)^5 \det(A) = -3$. For an odd size, $\det(-A) = -\det(A)$. For an even size, $\det(-A) = \det(A)$.

---

## Products and Inverses

**Product rule.** For square matrices $A$ and $B$ of the same size,

$$\det(AB) = \det(A)\,\det(B).$$

So you never need to multiply the matrices first. Warning: there is **no** sum rule. In general $\det(A + B) \neq \det(A) + \det(B)$.

**Powers.** Apply the product rule repeatedly: $\det(A^2) = \det(A)^2$, and $\det(A^m) = \det(A)^m$.

**Inverse rule.** If $A$ is invertible, take determinants of $AA^{-1} = I$: $\det(A)\det(A^{-1}) = \det(I) = 1$. So

$$\det(A^{-1}) = \frac{1}{\det(A)}.$$

This also proves half of a key fact: if $A$ is invertible, then $\det(A) \neq 0$, because $\det(A)$ times something equals $1$.

**Combining rules.** For an expression such as $\det(2A^{-1})$, peel off one rule at a time. First the scalar: $\det(2A^{-1}) = 2^n \det(A^{-1})$. Then the inverse: $= 2^n / \det(A)$.

---

## Worked Example: Combining the Rules

? Let $A$ be a $3 \times 3$ matrix with $\det(A) = 5$. Find $\det(2A^{-1})$ and $\det\big((2A)^{-1}\big)$.

**Step:** For $\det(2A^{-1})$, the outside operation is "times $2$". The matrix $A^{-1}$ is $3 \times 3$, so $\det(2A^{-1}) = 2^3 \det(A^{-1}) = 8\det(A^{-1})$.

**Step:** The inverse rule gives $\det(A^{-1}) = \tfrac15$. So $\det(2A^{-1}) = 8 \cdot \tfrac15 = \tfrac85$.

**Step:** For $\det\big((2A)^{-1}\big)$, the outside operation is the inverse: $\det\big((2A)^{-1}\big) = \dfrac{1}{\det(2A)}$.

**Step:** Now the scalar rule inside: $\det(2A) = 2^3 \cdot 5 = 40$. So $\det\big((2A)^{-1}\big) = \tfrac{1}{40}$.

**Step:** The two answers differ: $(2A)^{-1} = \tfrac12 A^{-1}$, not $2A^{-1}$.

**Answer:** $\det(2A^{-1}) = \tfrac85$ and $\det\big((2A)^{-1}\big) = \tfrac{1}{40}$.

---

## Check: Products and Inverses

? Find $\det(A)$ for
$$A = \begin{bmatrix} 3 & 0 & 0 \\ 2 & -1 & 0 \\ 5 & 4 & 2 \end{bmatrix}\begin{bmatrix} 1 & 6 & -3 \\ 0 & 2 & 9 \\ 0 & 0 & -4 \end{bmatrix}.$$

**Answer:** $48$

**Explain:** Use $\det(MN) = \det(M)\det(N)$ instead of multiplying. The first matrix is lower triangular: $3 \cdot (-1) \cdot 2 = -6$. The second is upper triangular: $1 \cdot 2 \cdot (-4) = -8$. So $\det(A) = (-6)(-8) = 48$.

---

## Check: Products and Inverses

? Let $A$ and $B$ be $3 \times 3$ matrices with $\det(A) = 2$ and $\det(B) = -3$. Find $\det(A^2 B^{-1} A^T)$.

**Answer:** $-\frac{8}{3}$

**Explain:** Split the product: $\det(A^2)\,\det(B^{-1})\,\det(A^T) = 2^2 \cdot \left(-\tfrac13\right) \cdot 2 = -\tfrac83$. Each factor uses one rule: power, inverse, transpose.

---

## When Is a Determinant Zero?

A **line** means a row or a column. A square matrix has $\det = 0$ when:

- **I. A zero line.** Expand along it: every term is $0$.
- **II. Two equal lines.** Subtract one from the other ($R_j := R_j - R_i$, no change to $\det$). That makes a zero line.
- **III. Two proportional lines**, such as $(1, 2, 1)$ and $(-3, -6, -3)$. Add the right multiple to make a zero line.
- **IV. A line that is a linear combination of the others**, such as row 3 $= 2\,$row 2 $-$ row 1.

IV includes I, II and III. Each condition is **enough** for $\det = 0$. Only IV is also **necessary**: if $\det = 0$, some line is a combination of the others, but there need not be a zero, equal or proportional line. For example $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$ has $\det = 0$ because row 3 $= 2\,$row 2 $-$ row 1.

**The big fact.** Putting this together with the product rule:

$$A \text{ is invertible} \iff \det(A) \neq 0 \iff \text{the columns (and rows) of } A \text{ are linearly independent}.$$

So "for which values of the parameter is $A$ not invertible?" means "solve $\det(A) = 0$".

---

## Check: When Is a Determinant Zero?

? Which of these determinants are equal to $0$?
$$|A| = \begin{vmatrix} 2 & 5 \\ 4 & 10 \end{vmatrix}, \qquad |B| = \begin{vmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 0 & 0 & 5 \end{vmatrix}, \qquad |C| = \begin{vmatrix} 3 & 1 & 7 \\ 6 & 2 & 14 \\ 1 & 0 & 2 \end{vmatrix}$$

1. $|B|$ only
2. $|A|$ and $|B|$ only
3. $|A|$ and $|C|$ only
4. $|C|$ only
5. $|A|$, $|B|$ and $|C|$

**Correct:** 3

**Explain:** In $|A|$, row 2 $= 2 \times$ row 1, so $|A| = 0$. In $|C|$, row 2 $= (6, 2, 14) = 2 \times$ row 1, so $|C| = 0$. $|B|$ is upper triangular with diagonal $1, 1, 5$, so $|B| = 5 \neq 0$.

---

## Check: When Is a Determinant Zero?

? Let $A$ be a $3 \times 3$ matrix with $\det(A) = 0$. Which statement **must** be true?

1. $A$ has a row of zeros.
2. $A$ has two equal rows.
3. One row of $A$ is a linear combination of the other rows.
4. $A$ has two proportional columns.
5. $A$ has a zero entry.

**Correct:** 3

**Explain:** Only condition IV is necessary: a zero determinant forces some row to be a combination of the others. The matrix $\begin{bmatrix} 1 & 2 & 3 \\ 4 & 5 & 6 \\ 7 & 8 & 9 \end{bmatrix}$ has $\det = 0$ but no zero row, no equal rows, no proportional columns and no zero entry. So options 1, 2, 4 and 5 are not forced.

---

## Worked Example: A Parameter That Makes a Matrix Singular

? For which $k$ is $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & k & 1 \\ 1 & 1 & k \end{bmatrix}$ not invertible?

**Step:** $A$ is not invertible exactly when $\det(A) = 0$. So find $\det(A)$ as an expression in $k$.

**Step:** Make zeros with operations that do not change the determinant: $R_2 := R_2 - R_1$ and $R_3 := R_3 - R_1$. This gives $\begin{vmatrix} 1 & 1 & 1 \\ 0 & k - 1 & 0 \\ 0 & 0 & k - 1 \end{vmatrix}$.

**Step:** The new matrix is upper triangular, so $\det(A) = 1 \cdot (k - 1) \cdot (k - 1) = (k - 1)^2$.

**Step:** Solve $(k - 1)^2 = 0$: the only solution is $k = 1$.

**Step:** Check: with $k = 1$ all three rows are $(1, 1, 1)$, so they are equal and $\det = 0$ ✓.

**Answer:** $A$ is not invertible only for $k = 1$; for every other $k$ it is invertible.

---

## Check: A Parameter That Makes a Matrix Singular

? The matrix $\begin{bmatrix} 1 & 2 & 3 \\ 2 & k & 6 \\ 0 & 1 & k \end{bmatrix}$ is singular for $k = 0$ and for one other value of $k$. Find that other value.

**Answer:** $4$

**Explain:** Expand along the top row: $1\,(k^2 - 6) - 2\,(2k - 0) + 3\,(2 - 0) = k^2 - 6 - 4k + 6 = k^2 - 4k = k(k - 4)$. This is $0$ for $k = 0$ and $k = 4$.

---

## Determinants by Row Reduction

For a big matrix, row reduction beats cofactor expansion. The recipe:

1. Use row operations to reach an **upper triangular** matrix, as in Gaussian elimination.
2. Keep a record: each **swap** flips the sign, and each **scaling** $R_i := kR_i$ multiplies the determinant by $k$. Adding multiples of rows changes nothing.
3. Multiply the diagonal of the triangular matrix, then undo the record.

Most of the time you only need "add a multiple of a row" plus maybe a swap. Then

$$\det(A) = (-1)^{\text{number of swaps}} \times (\text{product of the diagonal}).$$

You can also mix methods: clear one column with row operations, then expand along that column.

---

## Worked Example: A $4 \times 4$ Determinant by Row Reduction

? Find $\det A$ for $A = \begin{bmatrix} 1 & 2 & -1 & 3 \\ 2 & 5 & 1 & 4 \\ -1 & 0 & 4 & 2 \\ 3 & 6 & -2 & 10 \end{bmatrix}$.

**Step:** Clear column 1 below the pivot $1$: $R_2 := R_2 - 2R_1$, $R_3 := R_3 + R_1$, $R_4 := R_4 - 3R_1$. No change to $\det$. The rows become $(1, 2, -1, 3)$, $(0, 1, 3, -2)$, $(0, 2, 3, 5)$, $(0, 0, 1, 1)$.

**Step:** Clear column 2 below the pivot $1$: $R_3 := R_3 - 2R_2$ gives $(0, 0, -3, 9)$. No change to $\det$.

**Step:** Rows 3 and 4 are now $(0, 0, -3, 9)$ and $(0, 0, 1, 1)$. Swap them to get the pivot $1$ on top: $R_3 \leftrightarrow R_4$. **One swap**, so record a sign change.

**Step:** Clear below the new pivot: $R_4 := R_4 + 3R_3$ turns $(0, 0, -3, 9)$ into $(0, 0, 0, 12)$. The matrix is now upper triangular with diagonal $1, 1, 1, 12$.

**Step:** The triangular matrix has determinant $1 \cdot 1 \cdot 1 \cdot 12 = 12$. One swap was made, so $\det A = -12$.

**Answer:** $\det A = -12$.

---

## Check: Determinants by Row Reduction

? Find $\begin{vmatrix} 0 & 1 & 2 \\ 1 & 0 & 3 \\ 4 & -3 & 8 \end{vmatrix}$ by row reduction.

**Answer:** $-2$

**Explain:** The top-left entry is $0$, so swap: $R_1 \leftrightarrow R_2$ (one sign change). Then $R_3 := R_3 - 4R_1$ gives $(0, -3, -4)$, and $R_3 := R_3 + 3R_2$ gives $(0, 0, 2)$. The triangular matrix has diagonal $1, 1, 2$, so its determinant is $2$. With the one swap, the answer is $-2$.

---

## Exam Warm-up

The next checks are from Dr. Tran's sheets and exams. They all use the rules, not the entries:

1. Write down $n$, the size of the matrix, first: you need it for $\det(kA) = k^n \det A$.
2. Peel the expression from the outside in: scalar, inverse, transpose, product.
3. "Not invertible" or "singular" means: solve $\det = 0$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #16(a) (also "Linear Algebra" #28).** Let $A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ with $\det(A) = 7$. Find $\det(3A)$.

**Answer:** $189$

**Explain:** $A$ is $3 \times 3$, so $\det(3A) = 3^3 \det(A) = 27 \cdot 7 = 189$. Using $3 \cdot 7 = 21$ forgets that all three rows are scaled.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #16(f) (also "Linear Algebra" #28).** Let $A = \begin{bmatrix} a & b & c \\ d & e & f \\ g & h & i \end{bmatrix}$ with $\det(A) = 7$. Find $\begin{vmatrix} a & g & d \\ b & h & e \\ c & i & f \end{vmatrix}$.

**Answer:** $-7$

**Explain:** The columns of the new matrix are the rows of $A$ in the order row 1, row 3, row 2. So it is $A^T$ with columns 2 and 3 swapped. The transpose keeps $7$, and one column swap flips the sign: $-7$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Matrices" #16(c) (also "Linear Algebra" #28).** Let $A$ be a $3 \times 3$ matrix with $\det(A) = 7$. Find $\det\big((2A)^{-1}\big)$.

**Answer:** $\frac{1}{56}$

**Explain:** Outside first: $\det\big((2A)^{-1}\big) = 1 / \det(2A)$. Then $\det(2A) = 2^3 \cdot 7 = 56$. So the answer is $\tfrac{1}{56}$. (For comparison, #16(b) asks for $\det(2A^{-1}) = 2^3 / 7 = \tfrac87$.)

---

## Check: Exam Warm-up

? **From Algebra Practice Test WS19/20 Q1(d).** Let $M$ be a $5 \times 5$ matrix with $\det(M) = 2$. Find $\det(-2M^2)$.

**Answer:** $-128$

**Explain:** Scalar first: $\det(-2M^2) = (-2)^5 \det(M^2) = -32 \det(M^2)$. Then the power: $\det(M^2) = 2^2 = 4$. So the answer is $-32 \cdot 4 = -128$.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** Let $A$ be a $5 \times 5$ matrix with $\det(A) = 2$. Find $\det\!\left(\tfrac12 A^T\right)$.

**Answer:** $\frac{1}{16}$

**Explain:** $\det\!\left(\tfrac12 A^T\right) = \left(\tfrac12\right)^5 \det(A^T) = \tfrac{1}{32} \cdot 2 = \tfrac{1}{16}$. The transpose does not change the determinant.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** For which value of $\lambda$ is the matrix $\begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 2\lambda \end{bmatrix}$ **not** invertible? (For every other $\lambda$ it is invertible.)

**Answer:** $\frac{13}{6}$

**Explain:** Expand down column 1, which has a zero: $2\,(3 \cdot 2\lambda - (-1) \cdot 1) + 4\,(1 \cdot (-1) - 2 \cdot 3) = 2\,(6\lambda + 1) + 4\,(-7) = 12\lambda - 26$. (The entry $4$ is in position $(3, 1)$, sign $+$.) Not invertible means $12\lambda - 26 = 0$, so $\lambda = \tfrac{26}{12} = \tfrac{13}{6}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #23.** For exactly three values of $c$ the matrix $\begin{bmatrix} 2 & c & c \\ c & c & c \\ 8 & 7 & c \end{bmatrix}$ is not invertible. Which are they?

1. $c = 0, 2, 7$
2. $c = 0, 2, 8$
3. $c = 2, 7, 8$
4. $c = 0, -2, -7$
5. $c = 1, 2, 7$

**Correct:** 1

**Explain:** Subtract row 2 from row 1 (no change to $\det$): row 1 becomes $(2 - c, 0, 0)$. Expand along it: $\det = (2 - c)\begin{vmatrix} c & c \\ 7 & c \end{vmatrix} = (2 - c)(c^2 - 7c) = (2 - c)\,c\,(c - 7)$. This is $0$ for $c = 0$, $c = 2$ and $c = 7$. Check $c = 7$: columns 2 and 3 become equal ✓.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Triangular / diagonal:** $\det$ = product of the diagonal. $\det(I) = 1$, $\det(cI_n) = c^n$.
- **Transpose:** $\det(A^T) = \det(A)$. Row rules = column rules.
- **Row (or column) operations:** swap $\to$ sign flips; scale one line by $k$ $\to$ times $k$; add a multiple of another line $\to$ no change.
- **Whole matrix:** $\det(kA) = k^n \det(A)$ for $n \times n$.
- **Product, power, inverse:** $\det(AB) = \det A \det B$, $\det(A^m) = (\det A)^m$, $\det(A^{-1}) = 1/\det A$. No rule for sums.
- **Peel from outside in:** $\det(2A^{-1}) = 2^n/\det A$, but $\det((2A)^{-1}) = 1/(2^n \det A)$.
- **Zero determinant:** a zero line, equal or proportional lines, or a line that is a combination of others. $\det A = 0 \iff A$ not invertible.
- **Parameters:** "singular / not invertible for which $k$?" means solve $\det = 0$.
- **Row reduction:** reduce to triangular; $\det = (-1)^{\text{swaps}} \times$ diagonal product (divide out any scalings).

Next up: **Determinants, Part 3: Areas, Volumes and Cramer's Rule.**

---

## Check: Final

? Let $A$ be a $4 \times 4$ matrix with $\det(A) = -2$. Find $\det(4A^{-1})$.

**Answer:** $-128$

**Explain:** Scalar first: $\det(4A^{-1}) = 4^4 \det(A^{-1}) = 256 \det(A^{-1})$. Then the inverse: $\det(A^{-1}) = \tfrac{1}{-2}$. So $\det(4A^{-1}) = 256 \cdot \left(-\tfrac12\right) = -128$. (This is from the Midterm WS23/24.)
