---
topic: maps-between-spaces
title: Linear maps between two different vector spaces
order: 770
kps:
  - key: rect-map
    title: "The standard matrix of a map from R^n to R^m: building it from the formula, reading a missing coefficient off it, and finding the image of a vector"
    prerequisites: [standard-matrix/standard-matrix, matrix-times-vector/matrix-times-vector]
  - key: basis-matrix
    title: "Linear maps between polynomial and matrix spaces: judging linearity and writing the matrix of a map in chosen bases"
    prerequisites: [rect-map, linear-transformations/linear-transformation, abstract-bases/abstract-basis, image-and-rank/image]
---

# Lesson: full
:: id=maps-between-spaces-lesson minutes=28 title="Linear maps between two different vector spaces"

## A map can change the size of the vector
:: role=tutorial kp=rect-map

So far a linear map sent $\mathbb{R}^n$ to itself. A linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ is allowed to have an input and an output of **different sizes**. It takes a vector with $n$ entries and returns a vector with $m$ entries. Everything you know still works: $T$ is linear exactly when it can be written as multiplication by a matrix, $T(\mathbf{v}) = A\mathbf{v}$, and that matrix $A$ is the **standard matrix** of $T$.

What changes is the **shape**. The matrix has one column for each input entry and one row for each output entry:

$$A \text{ is an } m \times n \text{ matrix} \qquad (m = \text{number of outputs, } n = \text{number of inputs}).$$

To build $A$ from a formula, read off the **coefficients**. Row $i$ holds the coefficients of the $i$-th output, and column $j$ holds the coefficients of the $j$-th input variable. A variable that does not appear in an output has coefficient $0$.

For example, $S : \mathbb{R}^2 \to \mathbb{R}^3$ with

$$S(x, y) = (4x - y,\ 2y,\ x + 3y)$$

has three outputs and two inputs, so its matrix has three rows and two columns. The second output has no $x$, so its first entry is $0$:

$$\begin{bmatrix} 4 & -1 \\ 0 & 2 \\ 1 & 3 \end{bmatrix}.$$

---

## Example: from the formula to the matrix
:: role=example kp=rect-map id=rect-map-sec1

Find the standard matrix of $T : \mathbb{R}^3 \to \mathbb{R}^2$ given by $T(x, y, z) = (3x + y - 5z,\ -x + 4z)$.

**Step 1: recall the shape rule.** For $T : \mathbb{R}^n \to \mathbb{R}^m$ the standard matrix is $m \times n$, so that $A\mathbf{v}$ makes sense: an $m \times n$ matrix times a vector with $n$ entries gives a vector with $m$ entries.

**Step 2: count.** The input $(x, y, z)$ has $3$ entries and the output has $2$ entries. So $A$ is $2 \times 3$: two rows and three columns.

**Step 3: fill row 1.** The first output is $3x + y - 5z$. The coefficients of $x$, $y$, $z$ are $3$, $1$, $-5$, so the first row is $(3, 1, -5)$.

**Step 4: fill row 2.** The second output is $-x + 4z$. There is no $y$ term, so its coefficient is $0$. The coefficients of $x$, $y$, $z$ are $-1$, $0$, $4$.

**Step 5: assemble and check.**

$$A = \begin{bmatrix} 3 & 1 & -5 \\ -1 & 0 & 4 \end{bmatrix}.$$

Multiplying $A$ by $(x, y, z)^T$ gives $(3x + y - 5z,\ -x + 0y + 4z)$, which is $T(x, y, z)$.

---

:: role=check kp=rect-map id=rect-map-check-1a
? Let $T : \mathbb{R}^2 \to \mathbb{R}^3$ be given by $T(x, y) = (y - 6x,\ 2x,\ 5y + x)$. Find the standard matrix of $T$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} -6 & 1 \\ 2 & 0 \\ 1 & 5 \end{pmatrix}

**Solution:**
**Step:** The matrix has one row per output, so three rows, and one column per input, so two columns. Row by row, the coefficients of $(x, y)$ are $(-6, 1)$ in $y - 6x$, then $(2, 0)$ in $2x$ (no $y$ appears), then $(1, 5)$ in $5y + x$ (the $x$ term comes last, but its coefficient still goes in column 1).

---

:: role=check kp=rect-map id=rect-map-check-1b
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ be given by $T(x, y, z) = (y + z - 2x,\ 3z)$. Find the standard matrix of $T$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} -2 & 1 & 1 \\ 0 & 0 & 3 \end{pmatrix}

**Solution:**
**Step:** There are two outputs and three inputs, so the matrix is $2 \times 3$. The first output $y + z - 2x$ has coefficients $-2, 1, 1$ for $x, y, z$ in that order, even though it is written with $x$ last. The second output $3z$ has no $x$ and no $y$, so its row is $(0, 0, 3)$.

---

## Going backwards: reading a coefficient off the matrix
:: role=tutorial kp=rect-map

The same dictionary works in reverse. If you are given the standard matrix $A$ and a formula for $T$ with a **missing coefficient**, you can find it by comparing the two.

The reliable way is to multiply out $A\mathbf{v}$ for $\mathbf{v} = (x, y, \dots)$. The product is a formula for $T$ in terms of $x, y, \dots$. Put it side by side with the given formula. Wherever the given formula has an unknown, the product shows its value. Match them **component by component**, and watch that the formula may list its terms in a different order than the matrix.

---

## Example: finding unknown coefficients
:: role=example kp=rect-map id=rect-map-sec2

The standard matrix of $T : \mathbb{R}^2 \to \mathbb{R}^3$ is

$$A = \begin{bmatrix} 2 & 7 \\ -5 & 1 \\ 3 & -6 \end{bmatrix}, \qquad T(x, y) = (a y + 2x,\ -5x + y,\ c x - 6y).$$

Find $a - c$.

**Step 1: recall the link.** $T(\mathbf{v}) = A\mathbf{v}$, so the formula for $T$ is the product $A\begin{bmatrix} x \\ y \end{bmatrix}$. Corresponding components of the two formulas must agree for every $x$ and $y$.

**Step 2: multiply out.** Row by row:

$$A\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 2x + 7y \\ -5x + y \\ 3x - 6y \end{bmatrix}.$$

**Step 3: match component 1.** The given first component is $ay + 2x$ and the product's is $2x + 7y$. The $x$ terms agree, and the coefficient of $y$ gives $a = 7$.

**Step 4: match component 3.** The given third component is $cx - 6y$ and the product's is $3x - 6y$. The $y$ terms agree, so $c = 3$.

**Step 5: answer.** $a - c = 7 - 3 = 4$. The second component has no unknown, and it matches anyway ($-5x + y$), which is a good sign.

---

:: role=check kp=rect-map id=rect-map-check-2a
? The standard matrix of $T : \mathbb{R}^3 \to \mathbb{R}^2$ is

$$A = \begin{bmatrix} 1 & -2 & 4 \\ 3 & 5 & -6 \end{bmatrix}, \qquad T(x, y, z) = (x + a y + 4z,\ b x + 5y + c z).$$

Find $a + b + c$.

**Answer:** -5

**Solution:**
**Step:** Multiplying out gives $A\mathbf{v} = (x - 2y + 4z,\ 3x + 5y - 6z)$. Matching the first component gives $a = -2$. Matching the second gives $b = 3$ and $c = -6$. So $a + b + c = -2 + 3 - 6 = -5$.

---

:: role=check kp=rect-map id=rect-map-check-2b
? The standard matrix of $T : \mathbb{R}^2 \to \mathbb{R}^3$ is

$$A = \begin{bmatrix} -3 & 8 \\ 4 & 2 \\ 1 & -5 \end{bmatrix}, \qquad T(x, y) = (a x + 8y,\ 2y + 4x,\ -5y + b x).$$

Find $a + b$.

**Answer:** -2

**Solution:**
**Step:** The product $A\mathbf{v}$ is $(-3x + 8y,\ 4x + 2y,\ x - 5y)$. The first component gives $a = -3$ and the third gives $b = 1$. The second component is written as $2y + 4x$, in the opposite order, but it still matches $4x + 2y$. So $a + b = -3 + 1 = -2$.

---

## The image of a vector
:: role=tutorial kp=rect-map

To find where $T$ sends a given vector, multiply: $T(\mathbf{v}) = A\mathbf{v}$. The shapes tell you what to expect. An $m \times n$ matrix times a vector in $\mathbb{R}^n$ gives a vector in $\mathbb{R}^m$, so the image of a vector of $\mathbb{R}^3$ under a map into $\mathbb{R}^2$ has two entries. Each entry of the result is the **dot product of a row of $A$ with $\mathbf{v}$**.

---

## Example: the image of a vector
:: role=example kp=rect-map id=rect-map-sec3

Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ have standard matrix $A = \begin{bmatrix} 2 & 0 & -1 \\ 1 & 3 & 4 \end{bmatrix}$. Find $T(\mathbf{v})$ for $\mathbf{v} = (1, -2, 3)$.

**Step 1: recall.** For a linear map with standard matrix $A$, $T(\mathbf{v}) = A\mathbf{v}$. Entry $i$ of $A\mathbf{v}$ is (row $i$ of $A$) $\cdot\ \mathbf{v}$.

**Step 2: shape check.** $A$ is $2 \times 3$ and $\mathbf{v}$ has $3$ entries, so the product is defined and has $2$ entries.

**Step 3: first entry.** Row 1 is $(2, 0, -1)$, so the entry is $2 \cdot 1 + 0 \cdot (-2) + (-1) \cdot 3 = 2 + 0 - 3 = -1$.

**Step 4: second entry.** Row 2 is $(1, 3, 4)$, so the entry is $1 \cdot 1 + 3 \cdot (-2) + 4 \cdot 3 = 1 - 6 + 12 = 7$.

**Step 5: answer.**

$$T(\mathbf{v}) = \begin{bmatrix} -1 \\ 7 \end{bmatrix}.$$

---

:: role=check kp=rect-map id=rect-map-check-3a
? Let $T : \mathbb{R}^2 \to \mathbb{R}^3$ have standard matrix $A = \begin{bmatrix} -1 & 2 \\ 3 & 0 \\ 1 & -4 \end{bmatrix}$. Find $T(\mathbf{v})$ for $\mathbf{v} = (5, 2)$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -1 \\ 15 \\ -3 \end{pmatrix}

**Solution:**
**Step:** Each entry is a row of $A$ dotted with $\mathbf{v} = (5, 2)$. Row 1: $-5 + 4 = -1$. Row 2: $15 + 0 = 15$. Row 3: $5 - 8 = -3$. The input has two entries and the output has three, as the shape of $A$ predicts.

---

:: role=check kp=rect-map id=rect-map-check-3b
? Let $T : \mathbb{R}^3 \to \mathbb{R}^2$ have standard matrix $A = \begin{bmatrix} 2 & -3 & 1 \\ 0 & 4 & -2 \end{bmatrix}$. Find $T(\mathbf{v})$ for $\mathbf{v} = (3, 1, -2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 1 \\ 8 \end{pmatrix}

**Solution:**
**Step:** Row 1 dotted with $(3, 1, -2)$ gives $6 - 3 - 2 = 1$. Row 2 gives $0 + 4 + 4 = 8$. So $T(\mathbf{v}) = (1, 8)$. Take care with the sign in the last term: $(-2)(-2) = +4$.

---

## Linear maps between other spaces
:: role=tutorial kp=basis-matrix

Vectors are not always columns. Polynomials and matrices also form vector spaces, and a map can go from one space to another, say from the polynomials $\mathbb{R}_2[t]$ to $\mathbb{R}^2$, or from $2 \times 3$ matrices to $3 \times 2$ matrices. The definition of linear is unchanged: $L : V \to W$ is linear when, for all $u, v \in V$ and every scalar $k$,

$$L(u + v) = L(u) + L(v), \qquad L(ku) = kL(u).$$

The left side of the first equation adds inside $V$ and the right side adds inside $W$, so the two spaces may be different. A map cannot fail to be linear merely because $V \neq W$.

To test a map, write $L$ on a sum and on a multiple and compare. Evaluating a polynomial at a point, taking a transpose and taking a trace pass the test. Squaring a value, multiplying two entries or taking a determinant fail it. A quick necessary check is $L(\mathbf{0}) = \mathbf{0}$.

---

## Example: is this map linear?
:: role=example kp=basis-matrix id=basis-matrix-sec1

Let $L : \mathbb{R}_2[t] \to \mathbb{R}^2$ be $L(p) = (p(1),\ p(-1))$. Is $L$ linear?

**Step 1: the two conditions.** We need $L(p + q) = L(p) + L(q)$ and $L(kp) = kL(p)$ for all polynomials $p, q$ and all scalars $k$.

**Step 2: additivity.** The polynomial $p + q$ is evaluated pointwise, so $(p + q)(1) = p(1) + q(1)$ and $(p + q)(-1) = p(-1) + q(-1)$. Therefore

$$L(p + q) = (p(1) + q(1),\ p(-1) + q(-1)) = L(p) + L(q).$$

**Step 3: homogeneity.** Likewise $(kp)(1) = k\,p(1)$ and $(kp)(-1) = k\,p(-1)$, so $L(kp) = kL(p)$.

**Step 4: verdict.** Both conditions hold for every $p$, $q$, $k$, so $L$ is **linear**. Note that the input space has dimension $3$ and the output space dimension $2$, which does not matter.

---

:: role=check kp=basis-matrix id=basis-matrix-check-1a
? Let $L : \mathbb{R}^2 \to \mathbb{R}_1[t]$ be $L(x, y) = x + (x + y)t$. Which statement is correct?

1. $L$ is linear
2. $L$ is not linear, because $L(\mathbf{0}) \neq \mathbf{0}$
3. $L$ is not linear, because $L(u + v) \neq L(u) + L(v)$ for $u = (1, 0)$ and $v = (0, 1)$
4. $L$ is not linear, because $L(2u) \neq 2L(u)$ for $u = (1, 1)$
5. $L$ cannot be linear, because $\mathbb{R}^2$ and $\mathbb{R}_1[t]$ are different spaces

**Correct:** 1

**Solution:**
**Step:** Each coordinate of the output, $x$ and $x + y$, is a sum of multiples of the inputs, so $L$ respects sums and scalar multiples, and $L(\mathbf{0}) = 0$. For the witnesses offered: $L(1, 0) + L(0, 1) = 1 + t + t = 1 + 2t$ and $L(1, 1) = 1 + 2t$ agree, and $L(2, 2) = 2 + 4t = 2L(1, 1)$. A different pair of spaces is never a reason for failure, so only option 1 is true.

---

:: role=check kp=basis-matrix id=basis-matrix-check-1b
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}$ be $L(p) = p(1)^2$. Which statement is correct?

1. $L$ is linear
2. $L$ is not linear, because $L(\mathbf{0}) \neq \mathbf{0}$
3. $L$ is not linear, because for $p = 1$ we get $L(2p) = 4$ but $2L(p) = 2$
4. $L$ is not linear, because for $p = t - 1$ we get $L(2p) \neq 2L(p)$
5. $L$ cannot be linear, because $\mathbb{R}_2[t]$ and $\mathbb{R}$ are different spaces

**Correct:** 3

**Solution:**
**Step:** For $p = 1$ (the constant polynomial) $L(p) = 1^2 = 1$, and $2p$ is the constant $2$, so $L(2p) = 2^2 = 4 \neq 2 = 2L(p)$. Squaring multiplies a scalar factor by $k^2$, not $k$. Option 4 is a trap: for $p = t - 1$ we have $p(1) = 0$, so both sides are $0$ and this particular $p$ shows nothing. Option 2 is false because $L(\mathbf{0}) = 0$.

---

## The matrix of a map in chosen bases
:: role=tutorial kp=basis-matrix

A polynomial or a matrix is not a column, but once we fix a **basis** it has a column of **coordinates**. In $\mathbb{R}_2[t]$ with basis $\{1, t, t^2\}$, the polynomial $a + bt + ct^2$ has coordinates $(a, b, c)$. In $M_{2 \times 2}$ with basis $E_{11}, E_{12}, E_{21}, E_{22}$ (where $E_{ij}$ has a $1$ in row $i$, column $j$ and $0$ elsewhere), the matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ has coordinates $(a, b, c, d)$.

Let $L : V \to W$ be linear, with an input basis $b_1, \dots, b_n$ of $V$ and an output basis $c_1, \dots, c_m$ of $W$. The **matrix of $L$ in these bases** is the $m \times n$ matrix whose $j$-th column is the **coordinate vector of $L(b_j)$** in the output basis:

$$A = \begin{bmatrix} [L(b_1)] & [L(b_2)] & \cdots & [L(b_n)] \end{bmatrix}.$$

So the recipe is: apply $L$ to each input basis vector, write each result in the output basis, and stand the results up as columns. It is the same idea as "the columns are the images of the standard basis vectors", with a different basis. The matrix then does the work of $L$ on coordinates: if $v$ has coordinates $\mathbf{x}$, then $L(v)$ has coordinates $A\mathbf{x}$.

---

## Example: the derivative on polynomials
:: role=example kp=basis-matrix id=basis-matrix-sec2

Let $D : \mathbb{R}_3[t] \to \mathbb{R}_2[t]$ be $D(p) = p'$. Find its matrix in the bases $\{1, t, t^2, t^3\}$ and $\{1, t, t^2\}$.

**Step 1: the shape.** The input basis has $4$ vectors and the output basis has $3$, so the matrix is $3 \times 4$. Column $j$ is the coordinate vector of $D(b_j)$ in $\{1, t, t^2\}$.

**Step 2: apply $D$ to each input basis vector.** $D(1) = 0$, $D(t) = 1$, $D(t^2) = 2t$ and $D(t^3) = 3t^2$.

**Step 3: write each result in the output basis.** The coordinates are $D(1) = 0 \cdot 1 + 0t + 0t^2 \to (0, 0, 0)$, $D(t) = 1 \to (1, 0, 0)$, $D(t^2) = 2t \to (0, 2, 0)$, and $D(t^3) = 3t^2 \to (0, 0, 3)$.

**Step 4: stand them up as columns.**

$$A = \begin{bmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 3 \end{bmatrix}.$$

**Step 5: check.** Take $p = 2 + t + 5t^3$, with coordinates $(2, 1, 0, 5)$. Then $A(2, 1, 0, 5)^T = (1, 0, 15)$, which are the coordinates of $1 + 15t^2 = p'$.

---

:: role=check kp=basis-matrix id=basis-matrix-check-2a
? Let $L : \mathbb{R}_1[t] \to \mathbb{R}_2[t]$ be $L(p) = t \cdot p$. Find the matrix of $L$ in the bases $\{1, t\}$ and $\{1, t, t^2\}$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 0 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** There are $2$ input basis vectors and $3$ output basis vectors, so the matrix is $3 \times 2$. Column 1 is $L(1) = t$, with coordinates $(0, 1, 0)$ in $\{1, t, t^2\}$. Column 2 is $L(t) = t^2$, with coordinates $(0, 0, 1)$. Standing them up gives the matrix above.

---

:: role=check kp=basis-matrix id=basis-matrix-check-2b
? Let $L : \mathbb{R}_2[t] \to \mathbb{R}^2$ be $L(p) = (p(0) + p(1),\ p(1) - p(0))$. Find the matrix of $L$ in the bases $\{1, t, t^2\}$ and the standard basis of $\mathbb{R}^2$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & 1 & 1 \\ 0 & 1 & 1 \end{pmatrix}

**Solution:**
**Step:** The output basis is standard, so the coordinates of a result are its entries. For $p = 1$: $p(0) = 1$ and $p(1) = 1$, giving $(2, 0)$. For $p = t$: $p(0) = 0$ and $p(1) = 1$, giving $(1, 1)$. For $p = t^2$: again $p(0) = 0$ and $p(1) = 1$, giving $(1, 1)$. These three are the columns.

---

## A basis of matrices
:: role=tutorial kp=basis-matrix

The recipe is the same when the vectors are matrices. Order the basis $E_{11}, E_{12}, E_{21}, E_{22}$ as above, and remember that a result matrix $\begin{bmatrix} a & b \\ c & d \end{bmatrix}$ has the coordinates $(a, b, c, d)$, read **along the rows**. For a map from $M_{2 \times 2}$ to itself, the matrix is $4 \times 4$. Each column tells you what the map does to one position.

---

## Example: a map on 2 × 2 matrices
:: role=example kp=basis-matrix id=basis-matrix-sec3

Let $L : M_{2 \times 2} \to M_{2 \times 2}$ be $L(A) = A + A^T$. Find its matrix in the basis $E_{11}, E_{12}, E_{21}, E_{22}$.

**Step 1: the shape.** The space has dimension $4$, so the matrix is $4 \times 4$. Column $j$ holds the coordinates $(a, b, c, d)$ of $L(E_j)$.

**Step 2: apply $L$ to each basis matrix.** Recall that transposing swaps the off-diagonal positions.

$$L(E_{11}) = E_{11} + E_{11} = \begin{bmatrix} 2 & 0 \\ 0 & 0 \end{bmatrix}, \qquad L(E_{12}) = E_{12} + E_{21} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$

$$L(E_{21}) = E_{21} + E_{12} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \qquad L(E_{22}) = \begin{bmatrix} 0 & 0 \\ 0 & 2 \end{bmatrix}.$$

**Step 3: read the coordinates.** They are $(2, 0, 0, 0)$, $(0, 1, 1, 0)$, $(0, 1, 1, 0)$ and $(0, 0, 0, 2)$.

**Step 4: stand them up as columns.**

$$\begin{bmatrix} 2 & 0 & 0 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 2 \end{bmatrix}.$$

**Step 5: interpret.** The two middle columns are equal, so $L$ crushes $E_{12} - E_{21}$ to $0$: the skew-symmetric matrices are in its kernel.

---

:: role=check kp=basis-matrix id=basis-matrix-check-3a
? Let $L : M_{2 \times 2} \to M_{2 \times 2}$ be $L(A) = A\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$.

Enter a $4 \times 4$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 0 & 0 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Multiplying on the right by the swap matrix exchanges the two columns of $A$. So $L(E_{11}) = E_{12}$ with coordinates $(0, 1, 0, 0)$, $L(E_{12}) = E_{11}$ with $(1, 0, 0, 0)$, $L(E_{21}) = E_{22}$ with $(0, 0, 0, 1)$, and $L(E_{22}) = E_{21}$ with $(0, 0, 1, 0)$. These are the four columns, so the matrix has rows $(0, 1, 0, 0)$, $(1, 0, 0, 0)$, $(0, 0, 0, 1)$ and $(0, 0, 1, 0)$.

---

:: role=check kp=basis-matrix id=basis-matrix-check-3b
? Let $L : M_{2 \times 2} \to \mathbb{R}$ be $L(A) = a_{11} + 2a_{22}$. Find the matrix of $L$ in the basis $E_{11}, E_{12}, E_{21}, E_{22}$ and the basis $\{1\}$ of $\mathbb{R}$.

Enter a $1 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & 2 \end{pmatrix}

**Solution:**
**Step:** The output space $\mathbb{R}$ has dimension $1$ and the input has dimension $4$, so the matrix is $1 \times 4$. Its entries are the values of $L$ on the basis matrices: $L(E_{11}) = 1$, $L(E_{12}) = 0$, $L(E_{21}) = 0$ and $L(E_{22}) = 2$. Each value is a $1 \times 1$ column of coordinates, laid side by side.

---

# Lesson: recap
:: id=maps-between-spaces-recap minutes=5 title="Recap: linear maps between two different vector spaces"

## Maps from R^n to R^m
:: role=tutorial kp=rect-map

A linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ has an $m \times n$ standard matrix $A$ with $T(\mathbf{v}) = A\mathbf{v}$: one row per output, one column per input. Row $i$ holds the coefficients of the $i$-th output, with $0$ for a missing variable. To find an unknown coefficient, multiply out $A\mathbf{v}$ and match components. To find the image of $\mathbf{v}$, dot each row of $A$ with $\mathbf{v}$.

**Fresh example.** For $T(x, y, z) = (x - 3z,\ 2y + z)$ the standard matrix is $\begin{bmatrix} 1 & 0 & -3 \\ 0 & 2 & 1 \end{bmatrix}$, and $T(2, 1, 1) = (2 - 3, 2 + 1) = (-1, 3)$.

---

## Maps between polynomials and matrices
:: role=tutorial kp=basis-matrix

A map $L : V \to W$ is linear when $L(u + v) = L(u) + L(v)$ and $L(ku) = kL(u)$, whether or not $V = W$. In chosen bases, the matrix of $L$ is $\dim W \times \dim V$ and its $j$-th column is the coordinate vector of $L(b_j)$ in the output basis. Coordinates of a polynomial are its coefficients in order, and coordinates of a $2 \times 2$ matrix are its entries read along the rows.

**Fresh example.** For $L : \mathbb{R}_1[t] \to \mathbb{R}_2[t]$, $L(p) = (t + 2)p$, we get $L(1) = 2 + t$ and $L(t) = 2t + t^2$, so the matrix in the bases $\{1, t\}$ and $\{1, t, t^2\}$ has columns $(2, 1, 0)$ and $(0, 2, 1)$.
