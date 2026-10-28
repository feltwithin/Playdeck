## Welcome

You have met many facts about a square matrix $A$: its determinant, its rank, its null space, its pivots, whether $A\mathbf{x} = \mathbf{b}$ can be solved. The **invertible matrix theorem** (định lý ma trận khả nghịch) says that for a square matrix all of these facts are **one fact** in different words. Exam true/false questions test this all the time: "If $\det A = 0$, then $A\mathbf{x} = \mathbf{0}$ has infinitely many solutions. True or false?"

The second half of the lesson looks at any matrix, square or not, through its **four fundamental subspaces**: the column space, the null space, the row space and the left null space. Their dimensions are all fixed by the rank.

You need: rank, nullity, column space, null space and the rank–nullity theorem (**Vector Spaces, Parts 3–5**), and determinants (**Determinants, Parts 1–2**).

You will learn to:

- state the invertible matrix theorem and use it in both directions,
- decide which statements about a square matrix follow from one given fact,
- name the four fundamental subspaces of an $m \times n$ matrix and say where each one lives,
- find all four dimensions from the rank,
- use the left null space to find the condition on $\mathbf{b}$ for $A\mathbf{x} = \mathbf{b}$ to be solvable.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| invertible matrix theorem | định lý ma trận khả nghịch |
| equivalent statements | các mệnh đề tương đương |
| trivial solution | nghiệm tầm thường |
| row space | không gian hàng |
| left null space | không gian không trái |
| orthogonal | trực giao |
| orthogonal complement | phần bù trực giao |
| rank, nullity | hạng, số chiều không gian không |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Recap.** For an $m \times n$ matrix of rank $r$: $r$ = number of pivots $= \dim \operatorname{Col}(A)$, and $\operatorname{nullity} = n - r = \dim \operatorname{Null}(A)$.
2. **The invertible matrix theorem.** For a **square** $n \times n$ matrix, these are all true together or all false together: $A$ is invertible; $\det A \neq 0$; $A$ has $n$ pivots; $\operatorname{rank} A = n$; $\operatorname{nullity} A = 0$; $A\mathbf{x} = \mathbf{0}$ has only $\mathbf{x} = \mathbf{0}$; $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b}$; the columns are independent; the columns span $\mathbb{R}^n$.
3. **Using it.** Find the rank or the nullity, compare with $n$, and every other statement follows.
4. **Four subspaces.** Any $m \times n$ matrix has $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$ in $\mathbb{R}^m$, and the **row space** $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$ in $\mathbb{R}^n$.
5. **Orthogonal pairs.** The two subspaces in the same space are orthogonal complements.
6. **Dimensions.** $r$, $r$, $n - r$, $m - r$.
7. **Solvability.** $A\mathbf{x} = \mathbf{b}$ is solvable exactly when $\mathbf{b}$ is orthogonal to the left null space.

---

## Recap: Rank and Nullity

Let $A$ be an $m \times n$ matrix ($m$ rows, $n$ columns). Row reduce it to an echelon form.

- A **pivot column** is a column that gets a pivot. The **rank** $r$ is the number of pivots.
- The pivot columns of $A$ (the original matrix) form a basis of the **column space** $\operatorname{Col}(A)$, the span of the columns. So $\dim \operatorname{Col}(A) = r$.
- The **null space** $\operatorname{Null}(A)$ is the set of solutions of $A\mathbf{x} = \mathbf{0}$. Each **free** (non-pivot) column gives one parameter, so $\dim \operatorname{Null}(A) = n - r$. This number is the **nullity**.
- **Rank–nullity:** $\operatorname{rank}(A) + \operatorname{nullity}(A) = n$, the number of columns.

**Example.** $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 1 & 3 & 4 \end{bmatrix}$. Row 3 minus row 1 is $(0, 1, 3)$, the same as row 2, so the echelon form has a zero row. There are $2$ pivots: $\operatorname{rank} A = 2$ and $\operatorname{nullity} A = 3 - 2 = 1$. Solving $A\mathbf{x} = \mathbf{0}$ gives $\operatorname{Null}(A) = \{t(5, -3, 1) : t \in \mathbb{R}\}$, a line.

---

## Check: Recap

? A $4 \times 6$ matrix $A$ has an echelon form with $3$ non-zero rows. What is $\operatorname{nullity}(A)$?

**Answer:** $3$

**Explain:** Each non-zero row of an echelon form holds one pivot, so $\operatorname{rank} A = 3$. Rank–nullity counts **columns**: $\operatorname{nullity} A = 6 - 3 = 3$. Using the number of rows instead gives $4 - 3 = 1$, which is the dimension of a different space (you will meet it later in this lesson).

---

## The Invertible Matrix Theorem

Let $A$ be a **square** $n \times n$ matrix. Then the following statements are **equivalent**: either all of them are true, or all of them are false.

1. $A$ is invertible.
2. $\det A \neq 0$.
3. $A$ has $n$ pivot positions; its reduced row echelon form is $I_n$.
4. $\operatorname{rank} A = n$, and $\operatorname{Col}(A) = \mathbb{R}^n$.
5. $\operatorname{nullity} A = 0$, and $\operatorname{Null}(A) = \{\mathbf{0}\}$.
6. $A\mathbf{x} = \mathbf{0}$ has only the **trivial solution** $\mathbf{x} = \mathbf{0}$.
7. $A\mathbf{x} = \mathbf{b}$ has exactly one solution for **every** $\mathbf{b} \in \mathbb{R}^n$.
8. The columns of $A$ are linearly independent.
9. The columns of $A$ span $\mathbb{R}^n$ (they form a basis of $\mathbb{R}^n$).
10. $A^T$ is invertible; the rows of $A$ are linearly independent.

**Why they hang together.** If $A$ is invertible, then $A\mathbf{x} = \mathbf{0}$ gives $\mathbf{x} = A^{-1}\mathbf{0} = \mathbf{0}$, so the nullity is $0$. By rank–nullity the rank is $n$: every column is a pivot column. Then $\operatorname{Col}(A)$ is an $n$-dimensional subspace of $\mathbb{R}^n$, which is all of $\mathbb{R}^n$. And Part 2 of Determinants showed $\det A \neq 0 \iff$ invertible.

**The opposite side.** If any one statement fails, all fail: $\det A = 0$, $\operatorname{rank} A < n$, $\operatorname{nullity} A \geq 1$, $A\mathbf{x} = \mathbf{0}$ has **infinitely many** solutions, the columns are dependent, and some $\mathbf{b}$ make $A\mathbf{x} = \mathbf{b}$ inconsistent.

---

## Check: The Invertible Matrix Theorem

? Let $A$ be an $n \times n$ matrix. Which completes the true statement "$A$ is invertible $\iff \operatorname{Null}(A) = \underline{\qquad}$"?

1. $\mathbb{R}^n$
2. $0$
3. $n$
4. $\{\mathbf{0}\}$
5. $\operatorname{Col}(A)$

**Correct:** 4

**Explain:** $\operatorname{Null}(A)$ is a **set** of vectors, so the blank must be a set; that rules out the numbers $0$ and $n$. For an invertible matrix the only solution of $A\mathbf{x} = \mathbf{0}$ is $\mathbf{0}$, so the null space is the set containing only the zero vector. $\mathbb{R}^n$ is the null space of the zero matrix, and $\operatorname{Col}(A)$ (which is $\mathbb{R}^n$ here) is a different space.

---

## Check: The Invertible Matrix Theorem

? Let $A$ be an $n \times n$ matrix with $\operatorname{rank} A = n$. Which statements must be true?

I. $A\mathbf{x} = \mathbf{0}$ has a non-zero solution.
II. $\det A \neq 0$.
III. $A$ has a pivot in every column.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Explain:** $\operatorname{rank} A = n$ is one of the statements of the theorem, so $A$ is invertible and all the others hold. $\det A \neq 0$ (II is true). The rank counts pivot columns, and it equals the number of columns, so every column has a pivot (III is true). For an invertible matrix $\operatorname{Null}(A) = \{\mathbf{0}\}$, so I is false.

---

## Worked Example: Reading the Theorem From a Null Space

? $A$ is a $4 \times 4$ matrix with $\operatorname{Null}(A) = \{(t, 2t, 0, -t) : t \in \mathbb{R}\}$. Which are true? I. $A$ is not invertible. II. $\operatorname{Col}(A) = \mathbb{R}^4$. III. $\operatorname{rank} A = 4$. IV. $\det A = 0$.

**Step:** Find the nullity first. The null space is all multiples of $(1, 2, 0, -1)$: one free parameter, so $\operatorname{nullity} A = 1$.

**Step:** Compare with the theorem. An invertible $4 \times 4$ matrix has nullity $0$. Here it is $1$, so $A$ is **not** invertible, and every statement of the theorem is false for $A$.

**Step:** I says "not invertible": true. IV says $\det A = 0$: true, because "$\det A \neq 0$" is a statement of the theorem and it fails.

**Step:** II and III are statements of the theorem, so they are false. Rank–nullity confirms it: $\operatorname{rank} A = 4 - 1 = 3$, so $\operatorname{Col}(A)$ is a 3-dimensional subspace, not all of $\mathbb{R}^4$.

**Answer:** I and IV are true; II and III are false.

---

## Check: Reading the Theorem

? Let $A = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 1 & 3 \\ 1 & 3 & 4 \end{bmatrix}$. Which statement is true?

1. $A\mathbf{x} = \mathbf{b}$ has exactly one solution for every $\mathbf{b} \in \mathbb{R}^3$.
2. The columns of $A$ span $\mathbb{R}^3$.
3. $\det A = 0$, and $A\mathbf{x} = \mathbf{0}$ has infinitely many solutions.
4. $\operatorname{rank} A = 3$.
5. $A$ is invertible, because no row is a multiple of another row.

**Correct:** 3

**Explain:** Row 3 $=$ row 1 $+$ row 2, so the rows are dependent and $\det A = 0$. By the theorem, $A$ is not invertible, $\operatorname{rank} A < 3$ (it is $2$), and $A\mathbf{x} = \mathbf{0}$ has non-zero solutions, for example $t(5, -3, 1)$: infinitely many. Options 1, 2 and 4 are statements of the theorem, so they are false. Option 5 checks only pairs of rows; a row can be a combination of two others.

---

## Only for Square Matrices

The theorem is about **square** matrices. For a non-square matrix, the statements split apart.

Let $A$ be $m \times n$ with rank $r$. Since there are at most one pivot per row and one per column, $r \leq m$ and $r \leq n$.

- **Wide** ($m < n$, more columns than rows): $r \leq m < n$, so $\operatorname{nullity} = n - r \geq 1$. The columns are **always dependent**, and $A\mathbf{x} = \mathbf{0}$ always has non-zero solutions. The columns **can** still span $\mathbb{R}^m$ (when $r = m$).
- **Tall** ($m > n$, more rows than columns): $r \leq n < m$, so $\operatorname{Col}(A) \neq \mathbb{R}^m$. The columns **never span** $\mathbb{R}^m$, and some $\mathbf{b}$ give no solution. The columns **can** still be independent (when $r = n$).

Only when $m = n$ can "independent columns" and "columns span the space" both hold, and then they hold together. Non-square matrices have no inverse and no determinant.

---

## Check: Only for Square Matrices

? Let $A$ be a $3 \times 5$ matrix. Which statement must be true?

1. The columns of $A$ are linearly independent.
2. $A\mathbf{x} = \mathbf{0}$ has a non-zero solution.
3. $\operatorname{Col}(A) = \mathbb{R}^3$.
4. $\operatorname{rank} A = 5$.
5. $A$ is invertible if its rank is $3$.

**Correct:** 2

**Explain:** The rank is at most $3$ (one pivot per row), so the nullity is at least $5 - 3 = 2$: there are free variables and non-zero solutions of $A\mathbf{x} = \mathbf{0}$. Five vectors in $\mathbb{R}^3$ are always dependent, so option 1 is false, and the rank cannot be $5$. Option 3 holds only if the rank is $3$, which is possible but not forced. A non-square matrix is never invertible.

---

## The Four Fundamental Subspaces

An $m \times n$ matrix $A$ maps $\mathbb{R}^n \to \mathbb{R}^m$ ($\mathbf{x} \mapsto A\mathbf{x}$). Its transpose $A^T$ is $n \times m$ and maps the other way, $\mathbb{R}^m \to \mathbb{R}^n$. Each has a column space and a null space, so we get **four subspaces**:

| Subspace | Other name | Lives in | Made of |
|---|---|---|---|
| $\operatorname{Col}(A)$ | column space | $\mathbb{R}^m$ | combinations of the columns of $A$ |
| $\operatorname{Null}(A)$ | null space | $\mathbb{R}^n$ | solutions of $A\mathbf{x} = \mathbf{0}$ |
| $\operatorname{Col}(A^T)$ | **row space** | $\mathbb{R}^n$ | combinations of the rows of $A$ |
| $\operatorname{Null}(A^T)$ | **left null space** | $\mathbb{R}^m$ | solutions of $A^T\mathbf{y} = \mathbf{0}$ |

The columns of $A^T$ are the rows of $A$, which is why $\operatorname{Col}(A^T)$ is the row space. A vector $\mathbf{y}$ is in the left null space when $A^T\mathbf{y} = \mathbf{0}$, or equivalently $\mathbf{y}^T A = \mathbf{0}^T$: $\mathbf{y}$ multiplies $A$ from the **left**.

**Where they live.** Vectors $\mathbf{x}$ that go **into** $A$ have $n$ components (one per column). Vectors that come **out** have $m$ components (one per row). So the null space and the row space are in $\mathbb{R}^n$, and the column space and the left null space are in $\mathbb{R}^m$.

**A basis of the row space.** Row operations do not change the row space. So the non-zero rows of any echelon form of $A$ are a basis of $\operatorname{Col}(A^T)$.

---

## Check: The Four Fundamental Subspaces

? Let $A$ be a $4 \times 6$ matrix. Which subspaces are subspaces of $\mathbb{R}^4$?

1. $\operatorname{Col}(A)$ and $\operatorname{Null}(A)$
2. $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A)$
3. $\operatorname{Col}(A)$ and $\operatorname{Null}(A^T)$
4. $\operatorname{Col}(A^T)$ and $\operatorname{Null}(A^T)$
5. All four of them

**Correct:** 3

**Explain:** Here $m = 4$ and $n = 6$. The columns of $A$ have $4$ entries, so $\operatorname{Col}(A) \subseteq \mathbb{R}^4$. $A^T$ is $6 \times 4$, so it accepts vectors with $4$ entries: $\operatorname{Null}(A^T) \subseteq \mathbb{R}^4$. The null space of $A$ and the row space (rows with $6$ entries) live in $\mathbb{R}^6$.

---

## Orthogonal Pairs

Two subspaces are **orthogonal** if every vector of one has dot product $0$ with every vector of the other. The two subspaces that live in the same space are orthogonal:

$$\operatorname{Null}(A) \perp \operatorname{Col}(A^T) \ \text{ in } \mathbb{R}^n, \qquad \operatorname{Null}(A^T) \perp \operatorname{Col}(A) \ \text{ in } \mathbb{R}^m.$$

**Why.** Let $A\mathbf{x} = \mathbf{0}$. Each entry of $A\mathbf{x}$ is (a row of $A$) $\cdot\ \mathbf{x}$, so every row of $A$ has dot product $0$ with $\mathbf{x}$. Then every combination of the rows does too. So $\mathbf{x}$ is orthogonal to the whole row space. Apply the same argument to $A^T$: a vector of $\operatorname{Null}(A^T)$ is orthogonal to every column of $A$, so to $\operatorname{Col}(A)$.

More is true: each is **all** of the vectors orthogonal to the other. They are **orthogonal complements**. In size: their dimensions add up to the dimension of the space they live in.

Subspaces in **different** spaces ($\mathbb{R}^n$ and $\mathbb{R}^m$) cannot be compared: their vectors have different lengths, so the dot product is not defined.

---

## Check: Orthogonal Pairs

? For every matrix $A$, which subspace must be orthogonal to $\operatorname{Null}(A^T)$?

1. $\operatorname{Col}(A^T)$
2. $\operatorname{Null}(A)$
3. $\operatorname{Col}(A)$
4. $\operatorname{Null}(A^T)$ itself
5. None of the other three subspaces

**Correct:** 3

**Explain:** $\operatorname{Null}(A^T)$ lives in $\mathbb{R}^m$, next to $\operatorname{Col}(A)$. If $A^T\mathbf{y} = \mathbf{0}$, then $\mathbf{y}$ has dot product $0$ with every row of $A^T$, which are the columns of $A$; so $\mathbf{y} \perp \operatorname{Col}(A)$. Options 1 and 2 live in $\mathbb{R}^n$, so the question does not even make sense for them. A non-zero subspace is never orthogonal to itself ($\mathbf{y} \cdot \mathbf{y} > 0$ for $\mathbf{y} \neq \mathbf{0}$).

---

## The Four Dimensions

Let $A$ be $m \times n$ with rank $r$. Then:

| Subspace | Dimension | Why |
|---|---|---|
| $\operatorname{Col}(A)$ | $r$ | one basis vector per pivot column |
| $\operatorname{Col}(A^T)$ | $r$ | one basis vector per non-zero row of the echelon form |
| $\operatorname{Null}(A)$ | $n - r$ | rank–nullity for $A$ ($n$ columns) |
| $\operatorname{Null}(A^T)$ | $m - r$ | rank–nullity for $A^T$ ($m$ columns) |

Two consequences:

- **Row rank = column rank:** $\operatorname{rank}(A^T) = \operatorname{rank}(A)$.
- The pairs fill their spaces: $r + (n - r) = n$ and $r + (m - r) = m$.

**Recipe.** Read $m$ and $n$ from the size. Find $r$ (row reduce, or use a given dimension). Then fill in the table.

---

## Worked Example: The Four Dimensions of a Matrix

? Find the dimensions of the four fundamental subspaces of $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 5 \\ 3 & 6 & 1 & 6 \end{bmatrix}$, and a basis of the row space.

**Step:** Size: $A$ is $3 \times 4$, so $m = 3$ and $n = 4$.

**Step:** Row reduce: $R_2 := R_2 - 2R_1$ and $R_3 := R_3 - 3R_1$ both give $(0, 0, 1, 3)$. Then $R_3 := R_3 - R_2$ gives a zero row. So $U = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 3 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

**Step:** There are $2$ pivots (columns 1 and 3), so $r = 2$.

**Step:** Dimensions: $\dim \operatorname{Col}(A) = 2$, $\dim \operatorname{Col}(A^T) = 2$, $\dim \operatorname{Null}(A) = 4 - 2 = 2$, $\dim \operatorname{Null}(A^T) = 3 - 2 = 1$.

**Step:** Row space basis: the non-zero rows of $U$, $(1, 2, 0, 1)$ and $(0, 0, 1, 3)$. Check the sizes: $2 + 2 = 4 = n$ and $2 + 1 = 3 = m$ ✓.

**Answer:** Dimensions $2, 2, 2, 1$ (column space, row space, null space, left null space); row space basis $\{(1, 2, 0, 1), (0, 0, 1, 3)\}$.

---

## Check: The Four Dimensions

? A $6 \times 9$ matrix $A$ has $\dim \operatorname{Null}(A) = 5$. Find $\dim \operatorname{Null}(A^T)$.

**Answer:** $2$

**Explain:** $n - r = 5$ with $n = 9$ gives $r = 4$. The left null space has dimension $m - r = 6 - 4 = 2$. A common slip is to use $n$ instead of $m$: $A^T$ has $m = 6$ columns.

---

## Check: The Four Dimensions

? A $5 \times 7$ matrix $A$ has a row space of dimension $3$. What is $\dim \operatorname{Null}(A) + \dim \operatorname{Null}(A^T)$?

**Answer:** $6$

**Explain:** The row space has dimension $r$, so $r = 3$. Then $\dim \operatorname{Null}(A) = 7 - 3 = 4$ and $\dim \operatorname{Null}(A^T) = 5 - 3 = 2$. The sum is $6$.

---

## Where $A$ and $A^T$ Send Each Subspace

$A\mathbf{x}$ is a combination of the columns of $A$ with weights from $\mathbf{x}$. So every output of $A$ is in $\operatorname{Col}(A)$, and every vector of $\operatorname{Col}(A)$ is an output. The **image** of $\mathbb{R}^n$ under $A$ is $\operatorname{Col}(A)$.

Now split $\mathbb{R}^n$ into its two pieces:

- $A$ sends every vector of $\operatorname{Null}(A)$ to $\mathbf{0}$.
- So all the output comes from the other piece: $A$ sends the row space $\operatorname{Col}(A^T)$ onto all of $\operatorname{Col}(A)$.

The same for $A^T$: it sends $\operatorname{Null}(A^T)$ to $\mathbf{0}$, and sends $\operatorname{Col}(A)$ onto all of $\operatorname{Col}(A^T)$.

A matrix only accepts vectors of the right length: $A$ takes vectors of $\mathbb{R}^n$, and $A^T$ takes vectors of $\mathbb{R}^m$.

---

## Check: Where $A$ and $A^T$ Send Each Subspace

? Let $A$ be an $m \times n$ matrix. What is the image of $\operatorname{Col}(A)$ under $A^T$?

1. $\{\mathbf{0}\}$
2. $\operatorname{Col}(A)$
3. $\operatorname{Null}(A^T)$
4. $\mathbb{R}^m$
5. $\operatorname{Col}(A^T)$

**Correct:** 5

**Explain:** $A^T$ accepts vectors of $\mathbb{R}^m$, and $\operatorname{Col}(A) \subseteq \mathbb{R}^m$, so the question makes sense. All outputs of $A^T$ are in $\operatorname{Col}(A^T)$. The other piece of $\mathbb{R}^m$, $\operatorname{Null}(A^T)$, goes to $\mathbf{0}$, so $\operatorname{Col}(A)$ must produce all of $\operatorname{Col}(A^T)$, the row space. Option 1 is the image of $\operatorname{Null}(A^T)$.

---

## Solvability and the Left Null Space

$A\mathbf{x} = \mathbf{b}$ has a solution exactly when $\mathbf{b} \in \operatorname{Col}(A)$. Since $\operatorname{Col}(A)$ is the orthogonal complement of $\operatorname{Null}(A^T)$:

$$A\mathbf{x} = \mathbf{b} \text{ is solvable} \iff \mathbf{y} \cdot \mathbf{b} = 0 \text{ for every } \mathbf{y} \in \operatorname{Null}(A^T).$$

It is enough to check the **basis vectors** of $\operatorname{Null}(A^T)$: one equation per basis vector, $m - r$ equations in total.

**Two ways to get the condition.**

- Find a basis of $\operatorname{Null}(A^T)$ by solving $A^T\mathbf{y} = \mathbf{0}$, then dot with $\mathbf{b}$.
- Or row reduce the augmented matrix $[A \mid \mathbf{b}]$. Each zero row of $A$'s part gives one condition "(expression in $b$) $= 0$". The coefficients of that expression are exactly a vector of the left null space.

---

## Worked Example: A Condition on $\mathbf{b}$

? Let $A = \begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 3 \\ 0 & 1 & -1 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = \mathbf{b}$ have a solution when $\mathbf{b} = (1, k, 3)$?

**Step:** Find the rank. Column 3 $= 2 \cdot$ column 1 $-$ column 2: $(2, 4 - 1, 0 - 1) = (2, 3, -1)$ ✓. Columns 1 and 2 are independent, so $r = 2$ and $\dim \operatorname{Null}(A^T) = 3 - 2 = 1$.

**Step:** Find $\mathbf{y}$ with $A^T\mathbf{y} = \mathbf{0}$: each column of $A$ dotted with $\mathbf{y}$ is $0$. Column 1: $y_1 + 2y_2 = 0$. Column 2: $y_2 + y_3 = 0$. (Column 3 then follows.)

**Step:** Take $y_2 = -1$: then $y_1 = 2$ and $y_3 = 1$. So $\mathbf{y} = (2, -1, 1)$ spans the left null space.

**Step:** The condition: $\mathbf{y} \cdot \mathbf{b} = 0$, so $2(1) - k + 3 = 0$, which gives $k = 5$.

**Step:** Check: $\mathbf{b} = (1, 5, 3) = 1 \cdot (1, 2, 0) + 3 \cdot (0, 1, 1)$, a combination of columns 1 and 2 ✓.

**Answer:** The system is solvable exactly when $k = 5$.

---

## Check: A Condition on $\mathbf{b}$

? Let $A = \begin{bmatrix} 1 & 0 & 1 \\ 2 & 0 & 2 \\ 0 & 1 & 1 \end{bmatrix}$. For which $k$ does $A\mathbf{x} = (3, k, 5)$ have a solution?

**Answer:** $6$

**Explain:** Column 3 $=$ column 1 $+$ column 2, so $r = 2$ and the left null space is a line. $\mathbf{y}^T A = \mathbf{0}$ needs $y_1 + 2y_2 = 0$ and $y_3 = 0$; take $\mathbf{y} = (-2, 1, 0)$. Then $\mathbf{y} \cdot \mathbf{b} = -6 + k = 0$ gives $k = 6$. In words: the second entry of every column is twice the first, so $\mathbf{b}$ must have $b_2 = 2b_1$.

---

## Exam Warm-up

The next checks are from Dr. Tran's exams and exercise sheets.

1. For a square matrix, turn every statement into "invertible or not", using the theorem.
2. $A\mathbf{x} = \mathbf{0}$ **always** has the solution $\mathbf{x} = \mathbf{0}$: a homogeneous system is never inconsistent.
3. For the four subspaces, find $m$, $n$ and $r$ first.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q1.** True or false: "If $A$ is a square matrix with $\det A = 0$, then the system $A\mathbf{x} = \mathbf{0}$ is inconsistent."

1. True, because $\det A = 0$ means $A$ has no inverse, so the system has no solution.
2. True, because a zero determinant gives a row $0 = 1$.
3. False, because $\det A = 0$ means $A\mathbf{x} = \mathbf{0}$ has exactly one solution.
4. False, because $\mathbf{x} = \mathbf{0}$ is always a solution; in fact there are infinitely many.
5. False, because $\det A = 0$ only happens for non-square matrices.

**Correct:** 4

**Explain:** $A\mathbf{0} = \mathbf{0}$ for every matrix, so a homogeneous system always has the trivial solution and is never inconsistent. With $\det A = 0$ the invertible matrix theorem adds more: the nullity is at least $1$, so there are infinitely many solutions. Option 1 confuses "no inverse" with "no solution". Option 3 states the case $\det A \neq 0$.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** True or false: "If $A$ is a square matrix and $\det A = 0$, then $A\mathbf{x} = \mathbf{0}$ has infinitely many solutions."

1. True: $\det A = 0$ means $\operatorname{nullity} A \geq 1$, so there are free variables.
2. True, but only if $A$ has a zero row.
3. False: the only solution is $\mathbf{x} = \mathbf{0}$.
4. False: the system has no solution.
5. False: the number of solutions depends on the right-hand side.

**Correct:** 1

**Explain:** By the theorem, $\det A = 0$ is equivalent to "not invertible", which is equivalent to $\operatorname{nullity} A \geq 1$. A null space of dimension at least $1$ contains a line through $\mathbf{0}$, so infinitely many vectors. No zero row is needed: $\begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix}$ has none. The right-hand side here is fixed at $\mathbf{0}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #72.** Let $A = \begin{bmatrix} 1 & 2 & 0 & 2 & 1 \\ -1 & -2 & 1 & 1 & 0 \\ 1 & 2 & -3 & -7 & -2 \end{bmatrix}$. Find $\dim \operatorname{Null}(A)$.

**Answer:** $3$

**Explain:** Row reduce: $R_2 := R_2 + R_1$ gives $(0, 0, 1, 3, 1)$; $R_3 := R_3 - R_1$ gives $(0, 0, -3, -9, -3)$; then $R_3 := R_3 + 3R_2$ gives a zero row. So $U = \begin{bmatrix} 1 & 2 & 0 & 2 & 1 \\ 0 & 0 & 1 & 3 & 1 \\ 0 & 0 & 0 & 0 & 0 \end{bmatrix}$ with $r = 2$. With $m = 3$, $n = 5$: the row space and column space have dimension $2$, $\dim \operatorname{Null}(A) = 5 - 2 = 3$, and $\dim \operatorname{Null}(A^T) = 3 - 2 = 1$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #73(a).** Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Under which condition on $\mathbf{b} = (b_1, b_2, b_3)$ does $A\mathbf{x} = \mathbf{b}$ have a solution?

1. $b_1 = b_3$
2. $b_2 = 0$
3. $b_3 = 2b_1$
4. $b_1 + b_2 + b_3 = 0$
5. It always has a solution.

**Correct:** 2

**Explain:** Every column of $A$ has second entry $0$, so every combination of columns does too: $b_2 = 0$ is needed. It is also enough: columns 1 and 4, $(1, 0, 2)$ and $(3, 0, 1)$, are independent, so they span the whole plane $\{b_2 = 0\}$. In the language of the lesson: $r = 2$, the left null space is spanned by $\mathbf{y} = (0, 1, 0)$, and $\mathbf{y} \cdot \mathbf{b} = b_2 = 0$. Option 3 would force $\mathbf{b}$ onto column 1's direction only.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #73(d).** For the same $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$, find $\operatorname{rank}(A^T)$.

**Answer:** $2$

**Explain:** Row rank equals column rank, so $\operatorname{rank}(A^T) = \operatorname{rank}(A)$. The non-zero rows $(1, 2, 0, 3)$ and $(2, 4, 0, 1)$ are not multiples of each other, so $\operatorname{rank}(A) = 2$, and $\operatorname{rank}(A^T) = 2$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Invertible matrix theorem** ($n \times n$ only): invertible $\iff \det \neq 0 \iff n$ pivots $\iff \operatorname{rank} = n \iff \operatorname{nullity} = 0 \iff A\mathbf{x} = \mathbf{0}$ only trivially $\iff A\mathbf{x} = \mathbf{b}$ uniquely solvable for all $\mathbf{b} \iff$ columns independent $\iff$ columns span $\mathbb{R}^n$.
- **Not invertible:** all of those fail. In particular $\det = 0 \iff A\mathbf{x} = \mathbf{0}$ has infinitely many solutions. Homogeneous systems are never inconsistent.
- **Non-square:** wide $\Rightarrow$ columns dependent; tall $\Rightarrow$ columns don't span.
- **Four subspaces** of $m \times n$ $A$ with rank $r$: $\operatorname{Col}(A) \subseteq \mathbb{R}^m$ (dim $r$), row space $\operatorname{Col}(A^T) \subseteq \mathbb{R}^n$ (dim $r$), $\operatorname{Null}(A) \subseteq \mathbb{R}^n$ (dim $n - r$), $\operatorname{Null}(A^T) \subseteq \mathbb{R}^m$ (dim $m - r$).
- **Orthogonal complements:** row space $\perp$ null space; column space $\perp$ left null space.
- **Images:** $A$ sends the row space onto $\operatorname{Col}(A)$ and the null space to $\mathbf{0}$; $A^T$ likewise.
- **Solvability:** $A\mathbf{x} = \mathbf{b}$ solvable $\iff \mathbf{b} \perp$ every basis vector of $\operatorname{Null}(A^T)$.

Next up: **Linear Maps, Part 1**, where the matrix becomes a function $\mathbf{x} \mapsto A\mathbf{x}$ and the null space and column space get new names, kernel and image.

---

## Check: Final

? Let $A$ be a $3 \times 3$ matrix such that $A\mathbf{x} = (1, 2, 3)$ has **no** solution. Which statement must be true?

1. $\det A \neq 0$
2. $A\mathbf{x} = \mathbf{0}$ has only the trivial solution.
3. $\operatorname{Null}(A^T)$ contains a non-zero vector.
4. The columns of $A$ are linearly independent.
5. $\operatorname{rank} A = 3$

**Correct:** 3

**Explain:** If $A$ were invertible, $A\mathbf{x} = \mathbf{b}$ would have a solution for every $\mathbf{b}$. So $A$ is not invertible, and every statement of the theorem fails: options 1, 2, 4 and 5 are all false. Then $\operatorname{rank} A \leq 2$, so $\dim \operatorname{Null}(A^T) = 3 - \operatorname{rank} A \geq 1$: the left null space contains a non-zero vector $\mathbf{y}$, and $\mathbf{y} \cdot (1, 2, 3) \neq 0$ explains why there is no solution.
