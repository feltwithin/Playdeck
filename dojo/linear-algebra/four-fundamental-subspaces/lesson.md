---
topic: four-fundamental-subspaces
title: The four fundamental subspaces
order: 650
kps:
  - key: four-fundamental-subspaces
    title: "Using the four subspaces of a matrix: where they live, which are orthogonal, where A and A^T send them, and their dimensions"
    prerequisites: [rank-nullity/rank-nullity, matrix-transpose/transpose-matrix, dot-product/dot-product-components, null-space/null-space, column-space/column-space]
---

# Lesson: full
:: id=four-fundamental-subspaces-lesson minutes=22 title="The four fundamental subspaces"

## Four subspaces, two in each space
:: role=tutorial kp=four-fundamental-subspaces

An $m \times n$ matrix $A$ is a map from $\mathbb{R}^n$ to $\mathbb{R}^m$. Its transpose $A^T$ is an $n \times m$ matrix, so it maps the other way, from $\mathbb{R}^m$ to $\mathbb{R}^n$. Each of the two matrices has a column space and a null space. That gives four subspaces:

- $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ live in $\mathbb{R}^m$.
- $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$ live in $\mathbb{R}^n$.

The column space of $A^T$ is spanned by the columns of $A^T$, which are the rows of $A$. So $\operatorname{Col}(A^T)$ is the **row space** of $A$. The null space of $A^T$ is the **left null space** of $A$. A vector $\mathbf{y}$ is in it exactly when $\mathbf{y}^T A = \mathbf{0}$.

The two subspaces in the same space are not random neighbours. They are **orthogonal**: every vector of one has dot product $0$ with every vector of the other. In fact each one is *all* of what is orthogonal to the other, so $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$ are orthogonal complements in $\mathbb{R}^n$, and $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ are orthogonal complements in $\mathbb{R}^m$.

![Schematic of R^n and R^m: in each space two perpendicular subspaces, the row space and null space of A on the left, the column space and left null space on the right, with arrows A and A^T between the spaces and their dimensions r, n-r, r, m-r](https://posh-nightingale-269.convex.site/dojo/figures/46acbd07ad2e5aff.svg)

Why are they orthogonal? Take $\mathbf{x}$ in $\operatorname{Null}(A)$, so $A\mathbf{x} = \mathbf{0}$. Computing $A\mathbf{x}$ means taking the dot product of $\mathbf{x}$ with each row of $A$, and every one of those dot products is $0$. So $\mathbf{x}$ is orthogonal to every row, and therefore to every combination of rows, which is the row space. The same argument applied to $A^T$ shows that $\operatorname{Null}(A^T)$ is orthogonal to the columns of $A$, and so to $\operatorname{Col}(A)$.

---

## Example: which subspaces are orthogonal to a given one?
:: role=example kp=four-fundamental-subspaces id=four-fundamental-subspaces-sec1

For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Null}(A^T)$?

I. $\operatorname{Col}(A^T)$

II. $\operatorname{Col}(A)$

III. $\operatorname{Null}(A)$

**Step 1: find the pair.** $\operatorname{Null}(A^T)$ lives in $\mathbb{R}^m$, next to $\operatorname{Col}(A)$ and nowhere near the two subspaces of $\mathbb{R}^n$.

**Step 2: why they are orthogonal.** If $A^T\mathbf{y} = \mathbf{0}$, then $\mathbf{y}$ has dot product $0$ with each row of $A^T$. The rows of $A^T$ are the columns of $A$. So $\mathbf{y}$ is orthogonal to every column of $A$, and to every combination of them, which is $\operatorname{Col}(A)$. Statement II is true.

**Step 3: the other two.** Statements I and III name subspaces of $\mathbb{R}^n$, while $\operatorname{Null}(A^T)$ is in $\mathbb{R}^m$. For vectors from different spaces the dot product is not even defined, so they cannot be orthogonal.

**Step 4: answer.** Only statement II.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-1a
? For every matrix $A$, which of the following subspaces must be orthogonal to $\operatorname{Null}(A)$?

I. $\operatorname{Null}(A^T)$

II. $\operatorname{Col}(A^T)$

III. $\operatorname{Col}(A)$

1. II only
2. I and III only
3. III only
4. I only
5. I and II only

**Correct:** 1

**Solution:**
**Step:** $\operatorname{Null}(A)$ lives in $\mathbb{R}^n$, together with $\operatorname{Col}(A^T)$. A vector with $A\mathbf{x} = \mathbf{0}$ has dot product $0$ with each row of $A$, so it is orthogonal to the row space $\operatorname{Col}(A^T)$. Statement II is true.
**Step:** $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ are subspaces of $\mathbb{R}^m$, a different space, so statements I and III are false. The answer is option 1.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-1b
? For every pair of compatible matrices $X$ and $Y$, which of the following subspaces must be orthogonal to $\operatorname{Col}(XY)$?

I. $\operatorname{Null}(Y^T X^T)$

II. $\operatorname{Null}(XY)$

III. $\operatorname{Col}(Y^T X^T)$

1. I and II only
2. II and III only
3. I only
4. II only
5. III only

**Correct:** 3

**Solution:**
**Step:** Call the product $M = XY$. Its transpose is $M^T = (XY)^T = Y^T X^T$. The subspace orthogonal to $\operatorname{Col}(M)$ is $\operatorname{Null}(M^T)$, and $M^T = Y^T X^T$, so statement I is true.
**Step:** $\operatorname{Null}(XY)$ and $\operatorname{Col}(Y^T X^T)$ are the two subspaces of $\mathbb{R}^n$, which is not the space $\operatorname{Col}(XY)$ lives in. So statements II and III are false, and the answer is option 3.

---

## Where $A$ and $A^T$ send each subspace
:: role=tutorial kp=four-fundamental-subspaces

The product $A\mathbf{x}$ is a combination of the columns of $A$, with the entries of $\mathbf{x}$ as the weights. So everything $A$ can produce is in $\operatorname{Col}(A)$: the image of $\mathbb{R}^n$ under $A$ is exactly $\operatorname{Col}(A)$. In the same way, the image of $\mathbb{R}^m$ under $A^T$ is $\operatorname{Col}(A^T)$.

Now split $\mathbb{R}^n$ into its two pieces. Every vector of $\operatorname{Null}(A)$ goes to $\mathbf{0}$. So all the output comes from the other piece, $\operatorname{Col}(A^T)$, and $A$ sends $\operatorname{Col}(A^T)$ onto all of $\operatorname{Col}(A)$. In the same way, $A^T$ sends $\operatorname{Null}(A^T)$ to $\mathbf{0}$ and sends $\operatorname{Col}(A)$ onto all of $\operatorname{Col}(A^T)$.

| Start | Matrix | Image |
|---|---|---|
| $\mathbb{R}^n$ | $A$ | $\operatorname{Col}(A)$ |
| $\operatorname{Col}(A^T)$ | $A$ | $\operatorname{Col}(A)$ |
| $\operatorname{Null}(A)$ | $A$ | $\{\mathbf{0}\}$ |
| $\mathbb{R}^m$ | $A^T$ | $\operatorname{Col}(A^T)$ |
| $\operatorname{Col}(A)$ | $A^T$ | $\operatorname{Col}(A^T)$ |
| $\operatorname{Null}(A^T)$ | $A^T$ | $\{\mathbf{0}\}$ |

The matrix $A$ only accepts vectors from $\mathbb{R}^n$, and $A^T$ only accepts vectors from $\mathbb{R}^m$. That is why $A$ is never applied to $\operatorname{Col}(A)$.

---

## Example: find an image
:: role=example kp=four-fundamental-subspaces id=four-fundamental-subspaces-sec2

Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Col}(A)$ under the action of $A^T$?

**Step 1: check which matrix fits.** $A^T$ accepts vectors of $\mathbb{R}^m$, and $\operatorname{Col}(A)$ is a subspace of $\mathbb{R}^m$. So the question makes sense.

**Step 2: what $A^T$ does to the whole space.** The image of $\mathbb{R}^m$ under $A^T$ is $\operatorname{Col}(A^T)$. Inside $\mathbb{R}^m$ there are two pieces, $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$.

**Step 3: remove the piece that gives nothing.** $A^T$ sends all of $\operatorname{Null}(A^T)$ to $\mathbf{0}$, so every nonzero output comes from $\operatorname{Col}(A)$. Hence $A^T$ sends $\operatorname{Col}(A)$ onto all of $\operatorname{Col}(A^T)$.

**Step 4: answer.** The image is $\operatorname{Col}(A^T)$, the row space of $A$.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-2a
? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Col}(A^T)$ under the action of $A$?

1. $\mathbf{0}$
2. $\operatorname{Null}(A)$
3. $\operatorname{Col}(A)$
4. $\operatorname{Col}(A^T)$
5. $\operatorname{Null}(A^T)$

**Correct:** 3

**Solution:**
**Step:** $\operatorname{Col}(A^T)$ is a subspace of $\mathbb{R}^n$, so $A$ accepts it. The image of all of $\mathbb{R}^n$ under $A$ is $\operatorname{Col}(A)$.
**Step:** $\mathbb{R}^n$ is made of $\operatorname{Null}(A)$, which $A$ sends to $\mathbf{0}$, and $\operatorname{Col}(A^T)$. So $\operatorname{Col}(A^T)$ supplies all of $\operatorname{Col}(A)$, and the image is $\operatorname{Col}(A)$: option 3.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-2b
? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Null}(A^T)$ under the action of $A^T$?

1. $\operatorname{Col}(A)$
2. $\operatorname{Col}(A^T)$
3. $\operatorname{Null}(A)$
4. $\mathbb{R}^n$
5. $\{\mathbf{0}\}$

**Correct:** 5

**Solution:**
**Step:** A vector $\mathbf{y}$ is in $\operatorname{Null}(A^T)$ exactly when $A^T\mathbf{y} = \mathbf{0}$ (this is the definition of that null space).
**Step:** So every vector of $\operatorname{Null}(A^T)$ goes to the zero vector, and the image is just $\{\mathbf{0}\}$: option 5.

---

## The dimensions
:: role=tutorial kp=four-fundamental-subspaces

Let $A$ be $m \times n$ with rank $r$. The dimensions of the four subspaces are:

- $\dim\operatorname{Col}(A) = r$. This is the rank.
- $\dim\operatorname{Col}(A^T) = r$. The row space has the same dimension as the column space, so $\operatorname{rank}(A^T) = \operatorname{rank}(A)$.
- $\dim\operatorname{Null}(A) = n - r$. This is the rank-nullity theorem.
- $\dim\operatorname{Null}(A^T) = m - r$. This is the rank-nullity theorem for $A^T$, which has $m$ columns.

Each pair in the same space adds up to the dimension of that space: $r + (n - r) = n$ in $\mathbb{R}^n$, and $r + (m - r) = m$ in $\mathbb{R}^m$. That is what "orthogonal complements" means in terms of size.

To find all four, find the rank $r$ first. Then read $m$ and $n$ from the size of the matrix.

---

## Example: find a dimension from another one
:: role=example kp=four-fundamental-subspaces id=four-fundamental-subspaces-sec3

Consider a $6 \times 9$ matrix $A$ with $\dim\operatorname{Null}(A) = 5$. Find $\dim\operatorname{Null}(A^T)$.

**Step 1: list what we know.** $m = 6$, $n = 9$ and $n - r = 5$.

**Step 2: find the rank.** From $9 - r = 5$ we get $r = 4$.

**Step 3: pick the right formula.** The null space of $A^T$ has dimension $m - r$, where $m$ is the number of rows of $A$.

**Step 4: substitute.** $\dim\operatorname{Null}(A^T) = 6 - 4 = 2$.

**Step 5: check.** The rank $4$ is at most $6$ and at most $9$, so the data are possible.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-3a
? Consider a $5 \times 7$ matrix $A$. If $\dim\operatorname{Null}(A^T) = 2$, find $\dim\operatorname{Null}(A)$.

**Answer:** 4

**Solution:**
**Step:** $\dim\operatorname{Null}(A^T) = m - r$ with $m = 5$, so $5 - r = 2$ and the rank is $r = 3$.
**Step:** $\dim\operatorname{Null}(A) = n - r$ with $n = 7$, so $\dim\operatorname{Null}(A) = 7 - 3 = 4$.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-3b
? Consider a $4 \times 6$ matrix $A$. If $\dim\operatorname{Col}(A^T) = 3$, find $\dim\operatorname{Null}(A^T)$.

**Answer:** 1

**Solution:**
**Step:** The row space $\operatorname{Col}(A^T)$ has dimension $r$, so the rank is $r = 3$.
**Step:** $A$ has $m = 4$ rows, so $\dim\operatorname{Null}(A^T) = m - r = 4 - 3 = 1$.

---

## When the matrix is given
:: role=tutorial kp=four-fundamental-subspaces

When $A$ is written out, we get the rank by row reducing, and then every dimension follows from $r$, $m$ and $n$. Count the pivots in an echelon form $U$. They give $r$. The nonzero rows of $U$ even span the row space.

---

## Example: the four dimensions of a matrix
:: role=example kp=four-fundamental-subspaces id=four-fundamental-subspaces-sec4

Find the dimensions of the four fundamental subspaces of

$$A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 5 \\ 3 & 6 & 1 & 6 \end{bmatrix}.$$

**Step 1: size.** $A$ is $3 \times 4$, so $m = 3$ and $n = 4$.

**Step 2: row reduce.** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 3]$, and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ 1\ \ 3]$. Then $R_3 := R_3 - R_2$ gives a zero row:

$$U = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}.$$

**Step 3: rank.** There are two pivots, in columns $1$ and $3$, so $r = 2$.

**Step 4: the four dimensions.**

| Subspace | Dimension |
|---|---|
| $\operatorname{Col}(A)$ | $r = 2$ |
| $\operatorname{Col}(A^T)$ | $r = 2$ |
| $\operatorname{Null}(A)$ | $n - r = 4 - 2 = 2$ |
| $\operatorname{Null}(A^T)$ | $m - r = 3 - 2 = 1$ |

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-4a
? Let $B = \begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 5 \\ 3 & 1 & 7 \end{bmatrix}$. Find $\dim\operatorname{Null}(B^T)$.

**Answer:** 1

**Solution:**
**Step:** Row reduce: $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ 1]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 1\ \ 1]$. Then $R_3 := R_3 - R_2$ gives a zero row. There are two pivots, so $r = 2$.
**Step:** $B$ has $m = 3$ rows, so $\dim\operatorname{Null}(B^T) = m - r = 3 - 2 = 1$.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-4b
? Let $C = \begin{bmatrix} 1 & 2 & 3 & 0 \\ 2 & 4 & 6 & 1 \end{bmatrix}$. Find $\dim\operatorname{Null}(C)$.

**Answer:** 2

**Solution:**
**Step:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ 1]$. The echelon form has pivots in columns $1$ and $4$, so $r = 2$.
**Step:** $C$ has $n = 4$ columns, so $\dim\operatorname{Null}(C) = n - r = 4 - 2 = 2$.

---

## Using the left null space
:: role=tutorial kp=four-fundamental-subspaces

The system $A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b}$ is in $\operatorname{Col}(A)$. We know $\operatorname{Col}(A)$ is the orthogonal complement of $\operatorname{Null}(A^T)$. So $\mathbf{b}$ is in $\operatorname{Col}(A)$ exactly when it is orthogonal to every vector of $\operatorname{Null}(A^T)$. This turns "is $\mathbf{b}$ a combination of the columns?" into a short list of dot products: one equation $\mathbf{y} \cdot \mathbf{b} = 0$ for each basis vector $\mathbf{y}$ of $\operatorname{Null}(A^T)$.

---

## Example: a condition on $\mathbf{b}$
:: role=example kp=four-fundamental-subspaces id=four-fundamental-subspaces-sec5

Let $A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = \mathbf{b}$ have a solution when $\mathbf{b} = (3, k, 5)$?

**Step 1: the rank.** Column $3$ is column $1$ plus column $2$, and columns $1$ and $2$ are independent, so $r = 2$. Then $\dim\operatorname{Null}(A^T) = 3 - 2 = 1$.

**Step 2: a vector of $\operatorname{Null}(A^T)$.** We need $\mathbf{y}$ with $\mathbf{y}^T A = \mathbf{0}$, that is $y_1 + 2y_2 = 0$ (columns $1$ and $3$) and $y_3 = 0$ (column $2$). Take $\mathbf{y} = (-2, 1, 0)$. Since the null space is one-dimensional, this vector spans it.

**Step 3: the condition.** $\mathbf{b}$ is in $\operatorname{Col}(A)$ exactly when $\mathbf{y} \cdot \mathbf{b} = 0$:

$$-2(3) + 1(k) + 0(5) = 0 \quad\Longrightarrow\quad k = 6.$$

**Step 4: check.** For $k = 6$, $\mathbf{b} = (3, 6, 5) = 3(1, 2, 0) + 5(0, 0, 1)$, a combination of the columns. So the system is solvable exactly for $k = 6$.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-5a
? Let $A = \begin{bmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = \mathbf{b}$ have a solution when $\mathbf{b} = (2, k, 7)$?

**Answer:** 5

**Solution:**
**Step:** $A$ has rank $2$ and $3$ rows, so $\operatorname{Null}(A^T)$ is one-dimensional. We need $\mathbf{y}$ with $y_1 + y_3 = 0$ and $y_2 + y_3 = 0$. Take $\mathbf{y} = (1, 1, -1)$.
**Step:** The system is solvable exactly when $\mathbf{y} \cdot \mathbf{b} = 0$: $2 + k - 7 = 0$, so $k = 5$. Check: $\mathbf{b} = (2, 5, 7) = 2(1, 0, 1) + 5(0, 1, 1)$.

---

:: role=check kp=four-fundamental-subspaces id=four-fundamental-subspaces-check-5b
? Let $A = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 2 & 1 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = \mathbf{b}$ have a solution when $\mathbf{b} = (4, k, 3)$?

**Answer:** -1

**Solution:**
**Step:** Row $3$ is row $1$ plus row $2$, so the rank is $2$ and $\operatorname{Null}(A^T)$ is one-dimensional. The relation row $1$ + row $2$ - row $3$ = $\mathbf{0}$ says $\mathbf{y}^T A = \mathbf{0}$ for $\mathbf{y} = (1, 1, -1)$.
**Step:** The system is solvable exactly when $\mathbf{y} \cdot \mathbf{b} = 0$: $4 + k - 3 = 0$, so $k = -1$. Check: $(4, -1, 3) = 5(1, 0, 1) - 1(1, 1, 2)$.

---

# Lesson: recap
:: id=four-fundamental-subspaces-recap minutes=4 title="Recap: the four fundamental subspaces"

## The four subspaces in one minute
:: role=tutorial kp=four-fundamental-subspaces

For an $m \times n$ matrix $A$ with rank $r$:

- In $\mathbb{R}^n$: $\operatorname{Col}(A^T)$ (the row space, dimension $r$) and $\operatorname{Null}(A)$ (dimension $n - r$).
- In $\mathbb{R}^m$: $\operatorname{Col}(A)$ (dimension $r$) and $\operatorname{Null}(A^T)$ (dimension $m - r$).
- The two subspaces in the same space are orthogonal complements.
- $A$ sends $\operatorname{Col}(A^T)$ onto $\operatorname{Col}(A)$ and $\operatorname{Null}(A)$ to $\mathbf{0}$. $A^T$ sends $\operatorname{Col}(A)$ onto $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A^T)$ to $\mathbf{0}$.
- $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{y} \cdot \mathbf{b} = 0$ for every $\mathbf{y}$ in $\operatorname{Null}(A^T)$.

**Fresh example.** A $5 \times 8$ matrix with rank $3$ has $\dim\operatorname{Col}(A) = \dim\operatorname{Col}(A^T) = 3$, $\dim\operatorname{Null}(A) = 8 - 3 = 5$, and $\dim\operatorname{Null}(A^T) = 5 - 3 = 2$.
