---
topic: standard-matrix
title: The standard matrix of a linear transformation
order: 710
kps:
  - key: standard-matrix
    title: "Finding the standard matrix of a linear map from the images of the standard basis, a diagram, a formula or other known images, and reading the images back from the matrix"
    prerequisites: [linear-transformations/linear-transformation, matrix-times-vector/matrix-times-vector]
---

# Lesson: full
:: id=standard-matrix-lesson minutes=36 title="The standard matrix of a linear transformation"

## A linear map is a matrix in disguise
:: role=tutorial kp=standard-matrix

In the plane, the **standard basis** is the pair $\mathbf{i} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$ and $\mathbf{j} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}$. Every vector is built from them: $\begin{bmatrix} x \\ y \end{bmatrix} = x\mathbf{i} + y\mathbf{j}$. In $\mathbb{R}^3$ there is a third vector $\mathbf{k} = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}$, and in $\mathbb{R}^n$ there are $n$ of them, usually written $\mathbf{e}_1, \dots, \mathbf{e}_n$.

Now let $T$ be a linear map. Linearity lets us apply $T$ to each piece separately:

$$T\begin{bmatrix} x \\ y \end{bmatrix} = T(x\mathbf{i} + y\mathbf{j}) = x\,T(\mathbf{i}) + y\,T(\mathbf{j}).$$

The right-hand side is exactly a matrix times a vector: it is the matrix whose **first column is $T(\mathbf{i})$ and second column is $T(\mathbf{j})$**, multiplied by $(x, y)$. This matrix is the **standard matrix** of $T$, and $T(\mathbf{v}) = A\mathbf{v}$ for every $\mathbf{v}$.

**The rule:** the columns of the standard matrix are the images of the standard basis vectors, in order,

$$A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}.$$

If $T$ takes vectors of $\mathbb{R}^n$ to vectors of $\mathbb{R}^m$, then $A$ has $n$ columns (one per input entry) and $m$ rows (one per output entry), so $A$ is $m \times n$.

For example, let $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 4x + y \\ x - 2y \end{bmatrix}$. Then $T(\mathbf{i}) = \begin{bmatrix} 4 \\ 1 \end{bmatrix}$ (put $x = 1, y = 0$) and $T(\mathbf{j}) = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$ (put $x = 0, y = 1$), so

$$A = \begin{bmatrix} 4 & 1 \\ 1 & -2 \end{bmatrix}.$$

---

:: role=check kp=standard-matrix id=standard-matrix-check-0
? A linear map is given by $T\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} 3x - y \\ 2x + 5y \end{bmatrix}$. Find its standard matrix.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 3 & -1 \\ 2 & 5 \end{pmatrix}

**Solution:**
**Step:** The columns of the standard matrix are $T(\mathbf{i})$ and $T(\mathbf{j})$. Putting $x = 1, y = 0$ gives $T(\mathbf{i}) = (3, 2)$, and putting $x = 0, y = 1$ gives $T(\mathbf{j}) = (-1, 5)$. Placing them as columns gives the matrix with rows $(3, -1)$ and $(2, 5)$.

---

## Example: images of the basis vectors are given
:: role=example kp=standard-matrix id=standard-matrix-sec1

The images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$ under a linear map $T$ are $\begin{bmatrix} 2 \\ 0 \\ -1 \end{bmatrix}$, $\begin{bmatrix} 1 \\ 3 \\ 4 \end{bmatrix}$ and $\begin{bmatrix} -2 \\ 5 \\ 1 \end{bmatrix}$ respectively. Find the standard matrix of $T$.

**Step 1: the rule.** The standard matrix has the images of the standard basis vectors as its columns, in the order $T(\mathbf{i}), T(\mathbf{j}), T(\mathbf{k})$.

**Step 2: the size.** The input has three entries, so there are three columns. Each image has three entries, so there are three rows. The matrix is $3 \times 3$.

**Step 3: place the columns.** The first column is the image of $\mathbf{i}$, the second is the image of $\mathbf{j}$ and the third is the image of $\mathbf{k}$:

$$A = \begin{bmatrix} 2 & 1 & -2 \\ 0 & 3 & 5 \\ -1 & 4 & 1 \end{bmatrix}.$$

**Step 4: a check.** $A\mathbf{j}$ picks out the second column, which is $(1, 3, 4)$, the given image of $\mathbf{j}$. The images stand upright as columns; they are not written along the rows.

---

:: role=check kp=standard-matrix id=standard-matrix-check-1a
? The images of $\mathbf{i}$ and $\mathbf{j}$ under a linear map $T$ are $\begin{bmatrix} 5 \\ -2 \end{bmatrix}$ and $\begin{bmatrix} 0 \\ 4 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 5 & 0 \\ -2 & 4 \end{pmatrix}

**Solution:**
**Step:** The standard matrix has $T(\mathbf{i})$ as its first column and $T(\mathbf{j})$ as its second. So the first column is $(5, -2)$ and the second is $(0, 4)$, giving the matrix with rows $(5, 0)$ and $(-2, 4)$.

---

:: role=check kp=standard-matrix id=standard-matrix-check-1b
? A linear map $T$ takes vectors of $\mathbb{R}^3$ to vectors of $\mathbb{R}^2$. The images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$ are $\begin{bmatrix} 1 \\ -3 \end{bmatrix}$, $\begin{bmatrix} 2 \\ 0 \end{bmatrix}$ and $\begin{bmatrix} -4 \\ 5 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -4 \\ -3 & 0 & 5 \end{pmatrix}

**Solution:**
**Step:** There are three input entries, so three columns, and each image has two entries, so two rows: the matrix is $2 \times 3$. The columns, in order, are $(1, -3)$, $(2, 0)$ and $(-4, 5)$, so the rows are $(1, 2, -4)$ and $(-3, 0, 5)$.

---

## Reading the images from a diagram
:: role=tutorial kp=standard-matrix

A diagram can show the standard basis vectors $\mathbf{i}$ and $\mathbf{j}$ together with their images, written $\mathbf{i}'$ and $\mathbf{j}'$. The arrows start at the origin, so the coordinates of an arrow's tip are the entries of the vector. To read a tip, follow the dashed guide lines to the axes: the $x$-axis gives the first entry and the $y$-axis gives the second, with a negative sign when the tip is left of or below the origin. Once we have $\mathbf{i}' = T(\mathbf{i})$ and $\mathbf{j}' = T(\mathbf{j})$, the standard matrix is built exactly as before.

---

## Example: the images are drawn
:: role=example kp=standard-matrix id=standard-matrix-sec2

The diagram shows $\mathbf{i}$, $\mathbf{j}$ and their images $\mathbf{i}'$ and $\mathbf{j}'$ under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (3, 1) and j' ending at (-1, 2)](https://posh-nightingale-269.convex.site/dojo/figures/806b5090d0a9d822.svg)

**Step 1: read $\mathbf{i}'$.** Its tip is at $x = 3$ and $y = 1$, so $T(\mathbf{i}) = \mathbf{i}' = \begin{bmatrix} 3 \\ 1 \end{bmatrix}$.

**Step 2: read $\mathbf{j}'$.** Its tip is left of the $y$-axis, at $x = -1$, and above the $x$-axis at $y = 2$. So $T(\mathbf{j}) = \mathbf{j}' = \begin{bmatrix} -1 \\ 2 \end{bmatrix}$.

**Step 3: build the matrix.** The columns are $T(\mathbf{i})$ and $T(\mathbf{j})$:

$$A = \begin{bmatrix} 3 & -1 \\ 1 & 2 \end{bmatrix}.$$

**Step 4: a check.** The arrow $\mathbf{i}'$ is the one drawn from the origin to the right and a little up, which matches the first column $(3, 1)$. Each arrow gives one column; the arrows are not rows.

---

:: role=check kp=standard-matrix id=standard-matrix-check-2a
? The diagram shows $\mathbf{i}, \mathbf{j}$ and their images under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (-2, 1) and j' ending at (1, 3)](https://posh-nightingale-269.convex.site/dojo/figures/6ee3dfd7fada44e7.svg)

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -2 & 1 \\ 1 & 3 \end{pmatrix}

**Solution:**
**Step:** Read the tips from the axes: $\mathbf{i}'$ ends at $(-2, 1)$ and $\mathbf{j}'$ ends at $(1, 3)$. These are $T(\mathbf{i})$ and $T(\mathbf{j})$, so they become the first and second columns, giving the matrix with rows $(-2, 1)$ and $(1, 3)$.

---

:: role=check kp=standard-matrix id=standard-matrix-check-2b
? The diagram shows $\mathbf{i}, \mathbf{j}$ and their images under a linear map $T$. Find the standard matrix of $T$.

![The vectors i and j with images i' ending at (1, -2) and j' ending at (2, 2)](https://posh-nightingale-269.convex.site/dojo/figures/6c1cc5cff022714a.svg)

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 \\ -2 & 2 \end{pmatrix}

**Solution:**
**Step:** The tip of $\mathbf{i}'$ is at $(1, -2)$ (right of the origin, below the $x$-axis) and the tip of $\mathbf{j}'$ is at $(2, 2)$. As columns these give the matrix with rows $(1, 2)$ and $(-2, 2)$.

---

## The columns of a matrix are the images
:: role=tutorial kp=standard-matrix

The rule works backwards too. If $T(\mathbf{v}) = A\mathbf{v}$, then $T(\mathbf{e}_k) = A\mathbf{e}_k$, and multiplying a matrix by $\mathbf{e}_k$ picks out its $k$-th column (all the other columns are multiplied by $0$). So **the image of $\mathbf{e}_k$ is the $k$-th column of $A$**. The first column is the image of $\mathbf{i}$, the second is the image of $\mathbf{j}$, the third is the image of $\mathbf{k}$.

---

## Example: the matrix is given
:: role=example kp=standard-matrix id=standard-matrix-sec3

A linear map $T$ has the standard matrix $A = \begin{bmatrix} 2 & -1 & 4 \\ 0 & 3 & -5 \\ 6 & 1 & -2 \end{bmatrix}$. Find the images of $\mathbf{i}, \mathbf{j}, \mathbf{k}$.

**Step 1: the rule.** $T(\mathbf{e}_k) = A\mathbf{e}_k$, which is the $k$-th column of $A$.

**Step 2: $T(\mathbf{i})$.** The first column of $A$ is $(2, 0, 6)$. Check by multiplying: $A\begin{bmatrix} 1 \\ 0 \\ 0 \end{bmatrix} = \begin{bmatrix} 2 \\ 0 \\ 6 \end{bmatrix}$.

**Step 3: $T(\mathbf{j})$ and $T(\mathbf{k})$.** The second column is $(-1, 3, 1)$ and the third column is $(4, -5, -2)$.

**Step 4: write the answer.**

$$T(\mathbf{i}) = \begin{bmatrix} 2 \\ 0 \\ 6 \end{bmatrix},\quad T(\mathbf{j}) = \begin{bmatrix} -1 \\ 3 \\ 1 \end{bmatrix},\quad T(\mathbf{k}) = \begin{bmatrix} 4 \\ -5 \\ -2 \end{bmatrix}.$$

Each image is a column, so we read down the matrix, never along a row.

---

:: role=check kp=standard-matrix id=standard-matrix-check-3a
? A linear map $T$ has the standard matrix $\begin{bmatrix} 4 & -4 \\ 5 & 1 \end{bmatrix}$. Find $T(\mathbf{j})$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -4 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The image of $\mathbf{j}$ is the second column of the standard matrix. The second column is $(-4, 1)$, so $T(\mathbf{j}) = (-4, 1)$.

---

:: role=check kp=standard-matrix id=standard-matrix-check-3b
? A linear map $T$ has the standard matrix $\begin{bmatrix} 1 & 7 & -2 \\ 3 & 0 & 6 \\ -5 & 2 & 8 \end{bmatrix}$. Find $T(\mathbf{k})$.

Enter a $3 \times 1$ matrix.

**Answer:** \begin{pmatrix} -2 \\ 6 \\ 8 \end{pmatrix}

**Solution:**
**Step:** $\mathbf{k}$ is the third standard basis vector, so $T(\mathbf{k})$ is the third column of the matrix: $(-2, 6, 8)$. Reading the third row $(-5, 2, 8)$ instead would be the classic slip.

---

## The matrix of a formula
:: role=tutorial kp=standard-matrix

Often $T$ is given by a formula, such as $T(x, y, z) = (x + 2z,\ 3y - z)$. One way to find its matrix is to compute $T(\mathbf{e}_1), T(\mathbf{e}_2), T(\mathbf{e}_3)$ and use them as columns. There is a shortcut: each output entry is a sum of multiples of the inputs, and **the coefficients in the $r$-th output entry form the $r$-th row** of the matrix. Put $0$ where an input does not appear. Entries that are constant on their own (no input) are not allowed in a linear map.

---

## Example: from a formula to a matrix
:: role=example kp=standard-matrix id=standard-matrix-sec4

Find the standard matrix of $T(x, y, z) = (x + 2z,\ 3y - z)$.

**Step 1: the size.** The input has three entries ($x, y, z$) and the output has two, so the matrix is $2 \times 3$.

**Step 2: the first row.** The first output entry is $x + 2z = 1\cdot x + 0\cdot y + 2\cdot z$, so the first row is $(1, 0, 2)$.

**Step 3: the second row.** The second output entry is $3y - z = 0\cdot x + 3\cdot y + (-1)\cdot z$, so the second row is $(0, 3, -1)$.

**Step 4: the matrix.**

$$A = \begin{bmatrix} 1 & 0 & 2 \\ 0 & 3 & -1 \end{bmatrix}.$$

**Step 5: a check by columns.** $T(\mathbf{i}) = T(1, 0, 0) = (1, 0)$, the first column of $A$. $T(\mathbf{k}) = T(0, 0, 1) = (2, -1)$, the third column. Both agree.

---

:: role=check kp=standard-matrix id=standard-matrix-check-4a
? Find the standard matrix of $L(x, y) = (5x - 2y,\ x,\ 3y)$.

Enter a $3 \times 2$ matrix.

**Answer:** \begin{pmatrix} 5 & -2 \\ 1 & 0 \\ 0 & 3 \end{pmatrix}

**Solution:**
**Step:** The input has two entries and the output has three, so the matrix is $3 \times 2$. The rows are the coefficients of $x$ and $y$ in each output entry: $(5, -2)$ for $5x - 2y$, $(1, 0)$ for $x$ and $(0, 3)$ for $3y$.

---

:: role=check kp=standard-matrix id=standard-matrix-check-4b
? Find the standard matrix of $T(x_1, x_2, x_3, x_4) = (x_1 - x_4,\ 2x_2 + x_3)$.

Enter a $2 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 0 & -1 \\ 0 & 2 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Four inputs and two outputs give a $2 \times 4$ matrix. The first output $x_1 - x_4$ has coefficients $(1, 0, 0, -1)$ and the second output $2x_2 + x_3$ has coefficients $(0, 2, 1, 0)$. Missing variables get a $0$.

---

## Images of other vectors
:: role=tutorial kp=standard-matrix

Sometimes we are told the images of vectors that are **not** the standard basis, for instance $T(1, 1)$ and $T(1, -1)$. We still need $T(\mathbf{i})$ and $T(\mathbf{j})$. The way through is the linearity from the last lesson: write $\mathbf{i}$ and $\mathbf{j}$ as combinations of the vectors whose images we know, then apply $T$ to each part. Once the two images are found, they become the columns of the matrix.

---

## Example: from images of other vectors
:: role=example kp=standard-matrix id=standard-matrix-sec5

A linear map $T$ has $T\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \end{bmatrix}$ and $T\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} 1 \\ 5 \end{bmatrix}$. Find the standard matrix of $T$.

**Step 1: the plan.** Express $\mathbf{i}$ and $\mathbf{j}$ using $\mathbf{v}_1 = (1, 1)$ and $\mathbf{v}_2 = (1, -1)$, then use linearity.

**Step 2: write $\mathbf{i}$.** Adding the two vectors gives $\mathbf{v}_1 + \mathbf{v}_2 = (2, 0)$, so $\mathbf{i} = \tfrac12(\mathbf{v}_1 + \mathbf{v}_2)$. Hence $T(\mathbf{i}) = \tfrac12\big((3, 1) + (1, 5)\big) = \tfrac12(4, 6) = (2, 3)$.

**Step 3: write $\mathbf{j}$.** Subtracting gives $\mathbf{v}_1 - \mathbf{v}_2 = (0, 2)$, so $\mathbf{j} = \tfrac12(\mathbf{v}_1 - \mathbf{v}_2)$. Hence $T(\mathbf{j}) = \tfrac12\big((3, 1) - (1, 5)\big) = \tfrac12(2, -4) = (1, -2)$.

**Step 4: the matrix.** The columns are $T(\mathbf{i})$ and $T(\mathbf{j})$:

$$A = \begin{bmatrix} 2 & 1 \\ 3 & -2 \end{bmatrix}.$$

**Step 5: a check.** $A\begin{bmatrix} 1 \\ 1 \end{bmatrix} = (3, 1)$ and $A\begin{bmatrix} 1 \\ -1 \end{bmatrix} = (1, 5)$, which are the two given images.

---

:: role=check kp=standard-matrix id=standard-matrix-check-5a
? A linear map $T$ has $T\begin{bmatrix} 2 \\ 0 \end{bmatrix} = \begin{bmatrix} 6 \\ -2 \end{bmatrix}$ and $T\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 5 \\ 1 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 3 & 2 \\ -1 & 2 \end{pmatrix}

**Solution:**
**Step:** Since $(2, 0) = 2\mathbf{i}$, we get $T(\mathbf{i}) = \tfrac12(6, -2) = (3, -1)$. Then $\mathbf{j} = (1, 1) - \mathbf{i}$, so $T(\mathbf{j}) = (5, 1) - (3, -1) = (2, 2)$. The columns $(3, -1)$ and $(2, 2)$ give the matrix with rows $(3, 2)$ and $(-1, 2)$.

---

:: role=check kp=standard-matrix id=standard-matrix-check-5b
? A linear map $T$ has $T\begin{bmatrix} 1 \\ 1 \end{bmatrix} = \begin{bmatrix} 1 \\ 4 \end{bmatrix}$ and $T\begin{bmatrix} 2 \\ 3 \end{bmatrix} = \begin{bmatrix} 3 \\ 5 \end{bmatrix}$. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 \\ 7 & -3 \end{pmatrix}

**Solution:**
**Step:** Here $(2, 3) - 2(1, 1) = (0, 1) = \mathbf{j}$, so $T(\mathbf{j}) = (3, 5) - 2(1, 4) = (1, -3)$. Then $\mathbf{i} = (1, 1) - \mathbf{j}$, so $T(\mathbf{i}) = (1, 4) - (1, -3) = (0, 7)$. The columns $(0, 7)$ and $(1, -3)$ form the matrix with rows $(0, 1)$ and $(7, -3)$.

---

# Lesson: recap
:: id=standard-matrix-recap minutes=4 title="Recap: the standard matrix"

## The standard matrix in one minute
:: role=tutorial kp=standard-matrix

For a linear map $T : \mathbb{R}^n \to \mathbb{R}^m$, the standard matrix $A$ is $m \times n$, with $T(\mathbf{v}) = A\mathbf{v}$, and its **columns are $T(\mathbf{e}_1), \dots, T(\mathbf{e}_n)$**. From the images (given, or read off a diagram) place them as columns. From a formula, the coefficients of each output entry form a row. From images of other vectors, write $\mathbf{e}_k$ as a combination of them and use linearity first. Going backwards, $T(\mathbf{e}_k)$ is the $k$-th column of $A$.

**Fresh example.** If $T(\mathbf{i}) = (2, -3)$ and $T(\mathbf{j}) = (0, 5)$, then $A = \begin{bmatrix} 2 & 0 \\ -3 & 5 \end{bmatrix}$, and $T(\mathbf{j})$ is its second column $(0, 5)$.
