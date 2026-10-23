## Welcome

A span can carry vectors it does not need (Part 2). This lesson removes them. A **basis** of a subspace is a set of vectors that spans it with nothing wasted. The number of vectors in a basis is the **dimension**: it tells you whether a subspace is a line, a plane or something bigger. "Find a basis and the dimension" is one of the most common exam questions, for a span, for $\operatorname{Col}(A)$ and for $\operatorname{Null}(A)$.

Recap: the **span** is the set of all linear combinations (Part 1). Vectors are **independent** when the test equation has only the trivial solution; with the vectors as columns, that means a pivot in every column (Part 2). $\operatorname{Col}(A)$ is the span of the columns of $A$, and $\operatorname{Null}(A)$ is the solution set of $A\mathbf{x} = \mathbf{0}$ (Part 3).

You will learn to:

- state the definition of a **basis**, and test whether a set is a basis of $\mathbb{R}^n$,
- find a basis of a span with the **pivot columns**,
- write a removed vector as a combination of the basis, using the RREF,
- find a basis of the **column space** $\operatorname{Col}(A)$,
- find a basis of the **null space** $\operatorname{Null}(A)$, one vector per free variable,
- find the **dimension** of a span, of $\operatorname{Col}(A)$, of $\operatorname{Null}(A)$ and of a subspace given by equations.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| basis (plural: bases) | cơ sở |
| dimension, $\dim$ | số chiều |
| spanning set | tập sinh |
| pivot column | cột trụ |
| free variable | ẩn tự do |
| standard basis | cơ sở chính tắc |
| row equivalent | tương đương hàng |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Basis.** A basis of a subspace $U$ is a set of vectors of $U$ that **spans** $U$ and is **independent**.
2. **Basis of a span.** Put the vectors in as columns and reduce. The **pivot columns of the original matrix** are a basis. The other vectors are redundant.
3. **Coefficients.** In the RREF, a non-pivot column lists how to build that vector from the pivot columns.
4. **Column space.** $\operatorname{Col}(A)$ is a span of the columns, so its basis is the pivot columns of $A$.
5. **Null space.** Write the general solution of $A\mathbf{x} = \mathbf{0}$ and split it by the free variables. You get **one basis vector per free variable**.
6. **Dimension.** Every basis of $U$ has the same number of vectors. That number is $\dim U$.

So two counts do most of the work: **pivots** give the dimension of a span or column space, and **free variables** give the dimension of a null space.

---

## What a Basis Is

A **basis** (cơ sở) of a subspace $U$ is a set of vectors in $U$ with two properties:

1. The vectors **span** $U$: every vector of $U$ is a linear combination of them.
2. The vectors are **linearly independent**: none of them is redundant.

So a basis is a spanning set with nothing wasted. Remove any one vector and it no longer spans. Add any vector of $U$ and it is no longer independent.

**Example.** The **standard basis** of $\mathbb{R}^3$ is $\mathbf{e}_1 = (1, 0, 0)$, $\mathbf{e}_2 = (0, 1, 0)$, $\mathbf{e}_3 = (0, 0, 1)$. Every $(a, b, c) = a\mathbf{e}_1 + b\mathbf{e}_2 + c\mathbf{e}_3$, and the three are independent.

**A basis of $\mathbb{R}^n$.** From the counting facts of Part 2: $n$ vectors in $\mathbb{R}^n$ are a basis exactly when the square matrix of columns has a pivot in **every column** (then also in every row). Fewer than $n$ vectors cannot span $\mathbb{R}^n$. More than $n$ vectors cannot be independent.

A basis of $U$ must consist of vectors **in** $U$. And a subspace has many bases. To get one answer, this course uses fixed rules, given below.

---

## Check: What a Basis Is

? Which set is a basis of $\mathbb{R}^2$?

1. $\{(1, 2)\}$
2. $\{(1, 2), (2, 4)\}$
3. $\{(1, 2), (2, 1)\}$
4. $\{(1, 2), (0, 0)\}$
5. $\{(1, 2), (2, 1), (1, 1)\}$

**Correct:** 3

**Explain:** $(1, 2)$ and $(2, 1)$ are not parallel (ratios $2$ and $\tfrac12$), so they are independent, and two independent vectors in $\mathbb{R}^2$ give a pivot in both rows, so they span. Option 1 has too few vectors to span $\mathbb{R}^2$. Options 2 and 4 are dependent (parallel, or containing $\mathbf{0}$). Option 5 spans, but three vectors in $\mathbb{R}^2$ are always dependent.

---

## Check: What a Basis Is

? **From Algebra Exercise Sheet "Vector Spaces" #6(a) (also "Linear Algebra" #51).** Is $\{(1, 2, 0),\ (0, 1, -1)\}$ a basis of $\mathbb{R}^3$?

1. Yes, because the two vectors are linearly independent.
2. No, because the two vectors are linearly dependent.
3. Yes, because any two vectors form a basis of $\mathbb{R}^3$.
4. No, because both vectors contain a zero entry.
5. No, because two vectors cannot span $\mathbb{R}^3$.

**Correct:** 5

**Explain:** The two vectors are independent (not parallel), so option 1 gets half of the definition right. But spanning $\mathbb{R}^3$ needs a pivot in each of the $3$ rows, and a matrix with $2$ columns has at most $2$ pivots. So they span only a plane, not $\mathbb{R}^3$. Option 2 is false: they are not parallel. Zero entries (option 4) do not matter.

---

## A Basis of a Span: Pivot Columns

Start with a spanning set $\{\mathbf{a}_1, \dots, \mathbf{a}_n\}$ of $U$. Delete every vector that is a combination of the vectors **before** it. What is left still spans $U$ (Part 2: removing a redundant vector keeps the span) and is independent. So it is a basis.

Row reduction does this deletion for you:

1. Put the vectors in as the **columns** of a matrix.
2. Reduce to echelon form and find the **pivot columns**.
3. A column **without** a pivot is a combination of the columns before it, so it is redundant.
4. The basis is the vectors in the pivot positions, **taken from the original matrix**.

Step 4 matters. Row operations change the columns. The reduced columns are usually not even in $U$.

**How to enter a basis.** In the checks, you type the basis vectors as the **columns of one matrix**, in their original order.

---

## Worked Example: A Basis From the Pivot Columns

? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$ with $\mathbf{a}_1 = (1, 2, 1)$, $\mathbf{a}_2 = (2, 4, 2)$, $\mathbf{a}_3 = (0, 1, 1)$ and $\mathbf{a}_4 = (1, 3, 2)$.

**Step:** Put the vectors in as columns:

$$\begin{bmatrix} 1 & 2 & 0 & 1 \\ 2 & 4 & 1 & 3 \\ 1 & 2 & 1 & 2 \end{bmatrix}$$

**Step:** Clear the first column. $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$, and $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$.

**Step:** $R_3 := R_3 - R_2$ gives a zero row. The echelon form is

$$\begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 1 \\ 0 & 0 & 0 & 0 \end{bmatrix}$$

**Step:** The pivots are in columns $1$ and $3$. Columns $2$ and $4$ have no pivot, so $\mathbf{a}_2$ and $\mathbf{a}_4$ are redundant. (Indeed $\mathbf{a}_2 = 2\mathbf{a}_1$ and $\mathbf{a}_4 = \mathbf{a}_1 + \mathbf{a}_3$.)

**Step:** Take columns $1$ and $3$ from the **original** matrix: $\mathbf{a}_1 = (1, 2, 1)$ and $\mathbf{a}_3 = (0, 1, 1)$.

**Answer:** A basis is $\{\mathbf{a}_1, \mathbf{a}_3\}$, entered as $\begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 1 & 1 \end{pmatrix}$.

---

## Check: A Basis of a Span

? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ with $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$ and $\mathbf{a}_3 = \begin{pmatrix} 0 \\ 3 \end{pmatrix}$. Delete each vector that is a combination of the vectors before it, and enter the remaining vectors as the columns of one matrix.

**Answer:** $\begin{pmatrix} 2 & 0 \\ 1 & 3 \end{pmatrix}$

**Explain:** $\mathbf{a}_1$ is not $\mathbf{0}$, so it stays. $\mathbf{a}_2 = 2\mathbf{a}_1$, so it is deleted. $\mathbf{a}_3 = (0, 3)$ is not parallel to $(2, 1)$, so it stays. The basis is $\{\mathbf{a}_1, \mathbf{a}_3\}$. A common slip is to delete $\mathbf{a}_1$ instead: the rule deletes the **later** vector of a parallel pair.

---

## Check: A Basis of a Span

? Find a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$ with $\mathbf{a}_1 = (1, 1, 0)$, $\mathbf{a}_2 = (2, 1, 1)$, $\mathbf{a}_3 = (3, 2, 1)$ and $\mathbf{a}_4 = (0, 1, 2)$. Enter the basis vectors, taken from the original vectors, as the columns of one matrix.

**Answer:** $\begin{pmatrix} 1 & 2 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}$

**Explain:** The matrix of columns has rows $[1\ \ 2\ \ 3\ \ 0]$, $[1\ \ 1\ \ 2\ \ 1]$, $[0\ \ 1\ \ 1\ \ 2]$. $R_2 := R_2 - R_1$ gives $[0\ \ -1\ \ -1\ \ 1]$, then $R_3 := R_3 + R_2$ gives $[0\ \ 0\ \ 0\ \ 3]$. Pivots are in columns $1$, $2$ and $4$. Column $3$ has none, because $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$. So the basis is $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_4\}$.

---

## Coefficients From the RREF

Often the exam asks a second question: write a removed vector as a combination of the basis. The **reduced** row echelon form answers it directly.

Row operations do not change which combinations of columns give $\mathbf{0}$. So a relation between the columns of the RREF is also a relation between the columns of the original matrix.

In the RREF, the pivot columns are $\mathbf{e}_1, \mathbf{e}_2, \dots$ (a $1$ and zeros). So a non-pivot column $(5, 2, 0)$ is plainly $5\mathbf{e}_1 + 2\mathbf{e}_2$. The same relation holds in the original matrix:

$$\mathbf{a}_3 = 5\,\mathbf{a}_1 + 2\,\mathbf{a}_2 \quad\text{(if columns 1 and 2 are the pivot columns).}$$

To decide whether a given set is a basis, compare it with the pivot columns:

- The claimed vectors are **exactly** the pivot columns: a basis.
- A claimed vector has **no pivot**: the set is dependent, not a basis.
- Some **other** column also has a pivot: the set does not span, not a basis.

---

## Worked Example: Is It a Basis, and What Are the Coefficients?

? Let $\mathbf{a}_1 = (1, 0, 2)$, $\mathbf{a}_2 = (0, 1, 1)$, $\mathbf{a}_3 = (1, 1, 0)$ and $\mathbf{a}_4 = (5, 2, 3)$. Is $\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$ a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3, \mathbf{a}_4\}$? If so, find $x_1 + x_2 + x_3$, where $\mathbf{a}_4 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3$.

**Step:** Put all four vectors in one matrix, with $\mathbf{a}_4$ last:

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 5 \\ 0 & 1 & 1 & 2 \\ 2 & 1 & 0 & 3 \end{array}\right]$$

**Step:** $R_3 := R_3 - 2R_1$ gives $[0\ \ 1\ \ -2 \mid -7]$. Then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ -3 \mid -9]$.

**Step:** Make the pivot $1$: $R_3 := -\tfrac13 R_3$ gives $[0\ \ 0\ \ 1 \mid 3]$.

**Step:** Clear above it: $R_1 := R_1 - R_3$ and $R_2 := R_2 - R_3$. The RREF is

$$\left[\begin{array}{ccc|c} 1 & 0 & 0 & 2 \\ 0 & 1 & 0 & -1 \\ 0 & 0 & 1 & 3 \end{array}\right]$$

**Step:** The first three columns all have pivots and the last has none. So the three vectors are independent and $\mathbf{a}_4$ is redundant: they are a basis of the span.

**Step:** Read the last column: $x_1 = 2$, $x_2 = -1$, $x_3 = 3$. Check the first entry: $2 + 0 + 3 = 5$ ✓.

**Answer:** Yes, it is a basis, and $x_1 + x_2 + x_3 = 4$.

---

## Check: Coefficients From the RREF

? Let $\mathbf{a}_1 = (1, 2)$, $\mathbf{a}_2 = (3, -1)$ and $\mathbf{a}_3 = (-7, 7)$. The set $\{\mathbf{a}_1, \mathbf{a}_2\}$ is a basis of $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3\}$. Find $x_1 \cdot x_2$, where $\mathbf{a}_3 = x_1\mathbf{a}_1 + x_2\mathbf{a}_2$.

**Answer:** $-6$

**Explain:** Reduce $\left[\begin{array}{cc|c} 1 & 3 & -7 \\ 2 & -1 & 7 \end{array}\right]$. $R_2 := R_2 - 2R_1$ gives $[0\ \ -7 \mid 21]$, so $R_2 := -\tfrac17 R_2$ gives $[0\ \ 1 \mid -3]$. Then $R_1 := R_1 - 3R_2$ gives $[1\ \ 0 \mid 2]$. So $x_1 = 2$, $x_2 = -3$. Check: $2(1, 2) - 3(3, -1) = (-7, 7)$ ✓. The product is $-6$.

---

## A Basis of the Column Space

$\operatorname{Col}(A)$ is the span of the columns of $A$. So its basis comes from the method you just learned, with $A$ itself as the matrix:

1. Reduce $A$ to echelon form and find the pivot columns.
2. The basis is the **pivot columns of $A$** (the original columns, not the reduced ones).

The number of basis vectors is the number of pivots.

**Example.** $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 4 & 7 \\ 1 & 2 & 4 \end{bmatrix}$ reduces to $\begin{bmatrix} 1 & 2 & 3 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{bmatrix}$. The pivots are in columns $1$ and $3$. So a basis of $\operatorname{Col}(A)$ is $\{(1, 2, 1), (3, 7, 4)\}$, taken from $A$. The reduced column $(3, 1, 0)$ is **not** a valid answer: it is not even in $\operatorname{Col}(A)$.

A zero column never has a pivot. A column that is a multiple of an earlier column never has a pivot either.

---

## Check: A Basis of the Column Space

? Find a basis of $\operatorname{Col}(A)$ for $A = \begin{bmatrix} 2 & 4 & 1 \\ 1 & 2 & 3 \\ 3 & 6 & 0 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** $\begin{pmatrix} 2 & 1 \\ 1 & 3 \\ 3 & 0 \end{pmatrix}$

**Explain:** Column $2$ is $2 \times$ column $1$, so it cannot have a pivot. Reduce to confirm: swap $R_1$ and $R_2$ to get $[1\ \ 2\ \ 3]$ first; then $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ -5]$ and $R_3 := R_3 - 3R_1$ gives $[0\ \ 0\ \ -9]$, which becomes zero after $R_3 := R_3 - \tfrac95 R_2$. Pivots are in columns $1$ and $3$, so the basis is $(2, 1, 3)$ and $(1, 3, 0)$ from $A$.

---

## Check: A Basis of the Column Space

? Let $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 2 & 4 & 1 & 1 \\ 1 & 2 & 1 & 4 \end{bmatrix}$ with columns $\mathbf{a}_1, \dots, \mathbf{a}_4$. Is $\{\mathbf{a}_1, \mathbf{a}_2\}$ a basis of $\operatorname{Col}(A)$?

1. Yes, because $\mathbf{a}_1$ and $\mathbf{a}_2$ are the first two columns.
2. Yes, because they are both non-zero.
3. No, because $\mathbf{a}_1$ has no pivot.
4. No, because $\mathbf{a}_2 = 2\mathbf{a}_1$ has no pivot, and $\mathbf{a}_3, \mathbf{a}_4$ are needed.
5. No, because a basis of a column space always needs three vectors.

**Correct:** 4

**Explain:** $R_2 := R_2 - 2R_1$ gives $[0\ \ 0\ \ 1\ \ -5]$, $R_3 := R_3 - R_1$ gives $[0\ \ 0\ \ 1\ \ 1]$, and then $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 0\ \ 6]$. The pivot columns are $1$, $3$ and $4$, so a basis is $\{\mathbf{a}_1, \mathbf{a}_3, \mathbf{a}_4\}$. The claimed set has a redundant vector ($\mathbf{a}_2 = 2\mathbf{a}_1$) and misses two pivot columns. Option 5 is false in general: the number of basis vectors is the number of pivots, here $3$ by coincidence.

---

## A Basis of the Null Space

The null space is the solution set of $A\mathbf{x} = \mathbf{0}$. To get a basis, write the general solution (Part 3) and **split it by the free variables**:

$$\mathbf{x} = s\,\mathbf{v}_1 + t\,\mathbf{v}_2 + \cdots$$

- The vectors $\mathbf{v}_1, \mathbf{v}_2, \dots$ **span** the null space, because every solution has this form.
- They are **independent**: $\mathbf{v}_1$ is the only one with a non-zero entry in the position of the first free variable, $\mathbf{v}_2$ in the position of the second, and so on.

So a basis of $\operatorname{Null}(A)$ has **one vector per free variable**. Put them in the order of the free variables (leftmost free variable first).

**Shortcut in an RREF.** For each free variable, its vector has $1$ in that variable's position, $0$ in the other free positions, and **minus the entries of its column** in the pivot positions.

**No free variable.** Then $\operatorname{Null}(A) = \{\mathbf{0}\}$, and its basis is the **empty set** (zero vectors). The set $\{\mathbf{0}\}$ is not a basis, because a set with the zero vector is dependent.

---

## Worked Example: A Null Space Basis From an RREF

? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & -3 \\ 0 & 0 & 1 & 5 \\ 0 & 0 & 0 & 0 \end{bmatrix}$.

**Step:** $A$ is already in RREF. The pivots are in columns $1$ and $3$, so $x_1, x_3$ are basic and $x_2, x_4$ are free.

**Step:** Write the equations: $x_1 + 2x_2 - 3x_4 = 0$ and $x_3 + 5x_4 = 0$.

**Step:** Solve for the basic variables: $x_1 = -2x_2 + 3x_4$ and $x_3 = -5x_4$.

**Step:** Write the general solution and split it by $x_2$ and $x_4$:

$$\mathbf{x} = \begin{pmatrix} -2x_2 + 3x_4 \\ x_2 \\ -5x_4 \\ x_4 \end{pmatrix} = x_2 \begin{pmatrix} -2 \\ 1 \\ 0 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 3 \\ 0 \\ -5 \\ 1 \end{pmatrix}$$

**Step:** Compare with the shortcut. Column $2$ has entries $2$ and $0$ in the pivot rows, so its vector has $-2$ and $0$ in positions $1$ and $3$ ✓.

**Answer:** A basis, in the order $x_2, x_4$, is $\begin{pmatrix} -2 & 3 \\ 1 & 0 \\ 0 & -5 \\ 0 & 1 \end{pmatrix}$, and $\dim \operatorname{Null}(A) = 2$.

---

## Check: A Basis of the Null Space

? Given that $\operatorname{Null}(A) = \left\{ \begin{pmatrix} -2x_2 + x_3 \\ x_2 \\ x_3 \end{pmatrix} : x_2, x_3 \in \mathbb{R} \right\}$, find a basis. Enter the basis vectors, in the order $x_2, x_3$, as the columns of one matrix.

**Answer:** $\begin{pmatrix} -2 & 1 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}$

**Explain:** Split the vector by the free variables: $\begin{pmatrix} -2x_2 \\ x_2 \\ 0 \end{pmatrix} + \begin{pmatrix} x_3 \\ 0 \\ x_3 \end{pmatrix} = x_2 \begin{pmatrix} -2 \\ 1 \\ 0 \end{pmatrix} + x_3 \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$. These two vectors are the basis.

---

## Check: A Basis of the Null Space

? Find a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 1 & -1 & 0 & 2 \\ 0 & 0 & 1 & -1 \end{bmatrix}$. Enter the basis vectors, in the order of the free variables, as the columns of one matrix.

**Answer:** $\begin{pmatrix} 1 & -2 \\ 1 & 0 \\ 0 & 1 \\ 0 & 1 \end{pmatrix}$

**Explain:** $A$ is in RREF with pivots in columns $1$ and $3$, so $x_2, x_4$ are free. The rows say $x_1 = x_2 - 2x_4$ and $x_3 = x_4$. So $\mathbf{x} = x_2(1, 1, 0, 0) + x_4(-2, 0, 1, 1)$. A common slip is to forget the minus sign: the shortcut takes **minus** the column entries $-1$ and $2$, giving $1$ and $-2$.

---

## Check: A Basis of the Null Space

? How many vectors are in a basis of $\operatorname{Null}(A)$ for $A = \begin{bmatrix} 2 & 1 \\ 5 & 3 \\ 1 & 1 \end{bmatrix}$?

**Answer:** $0$

**Explain:** The number of basis vectors is the number of free variables. Swap to put $[1\ \ 1]$ first; then $R_2 := R_2 - 5R_1$ gives $[0\ \ -2]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ -1]$, which becomes zero after $R_3 := R_3 - \tfrac12 R_2$. Both columns have pivots, so there is no free variable. $\operatorname{Null}(A) = \{\mathbf{0}\}$, and its basis is the empty set.

---

## Dimension

A subspace has many bases. In $\mathbb{R}^2$, both $\{(1, 0), (0, 1)\}$ and $\{(1, 1), (1, -1)\}$ are bases. But they have the same **number** of vectors. This is a theorem:

> If $U$ has a basis with $k$ vectors, then **every** basis of $U$ has exactly $k$ vectors.

This number is the **dimension** (số chiều) of $U$, written $\dim U$. It describes the space itself, not one basis.

| Subspace | $\dim$ | How to find it |
|---|---|---|
| $\mathbb{R}^n$ | $n$ | the standard basis |
| $\{\mathbf{0}\}$ | $0$ | the empty basis |
| a line / plane through the origin | $1$ / $2$ | |
| $\operatorname{Span}\{\mathbf{v}_1, \dots, \mathbf{v}_k\}$, $\operatorname{Col}(A)$ | number of **pivots** | vectors as columns, reduce |
| $\operatorname{Null}(A)$, a set given by equations "$= 0$" | number of **free variables** | write it as $A\mathbf{x} = \mathbf{0}$ |

Two quick bounds: $k$ vectors in $\mathbb{R}^n$ span a subspace of dimension at most $\min(k, n)$, and the dimension equals $k$ exactly when the vectors are independent.

A set given by equations, like $\{\mathbf{x} \in \mathbb{R}^4 : x_1 = 3x_3\}$, is a null space: move everything to one side ($x_1 - 3x_3 = 0$) and read off the coefficient matrix.

---

## Worked Example: A Subspace Given by an Equation

? Find the dimension of $H = \{ \mathbf{x} \in \mathbb{R}^4 : x_1 = 3x_3 \}$, and a basis.

**Step:** Move everything to one side: $x_1 - 3x_3 = 0$. So $H = \operatorname{Null}\begin{bmatrix} 1 & 0 & -3 & 0 \end{bmatrix}$.

**Step:** The one-row matrix has one pivot, in column $1$. So $x_1$ is basic, and $x_2, x_3, x_4$ are free.

**Step:** Solve: $x_1 = 3x_3$. The general solution is $(3x_3,\ x_2,\ x_3,\ x_4)$.

**Step:** Split by the free variables:

$$\mathbf{x} = x_2 \begin{pmatrix} 0 \\ 1 \\ 0 \\ 0 \end{pmatrix} + x_3 \begin{pmatrix} 3 \\ 0 \\ 1 \\ 0 \end{pmatrix} + x_4 \begin{pmatrix} 0 \\ 0 \\ 0 \\ 1 \end{pmatrix}$$

**Step:** Three free variables give three basis vectors. A check: one equation removes one dimension from $\mathbb{R}^4$, and $4 - 1 = 3$.

**Answer:** $\dim H = 3$, with the three vectors above as a basis.

---

## Check: Dimension

? Find the dimension of $\operatorname{Span}\left\{ \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix} \right\}$.

**Answer:** $3$

**Explain:** The matrix of columns is $\begin{bmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 1\ \ -4]$, and $R_3 := R_3 - R_2$ gives $[0\ \ 0\ \ 5]$. Three pivots, so the dimension is $3$: the vectors are independent and span all of $\mathbb{R}^3$.

---

## Check: Dimension

? Find the dimension of $H = \{ \mathbf{x} \in \mathbb{R}^5 : x_1 + x_2 = 0 \text{ and } x_3 - x_5 = 0 \}$.

**Answer:** $3$

**Explain:** $H$ is the null space of $\begin{bmatrix} 1 & 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 & -1 \end{bmatrix}$, already in echelon form. The pivots are in columns $1$ and $3$, so $x_2$, $x_4$, $x_5$ are free. Three free variables, so $\dim H = 3$. Two independent equations cut $\mathbb{R}^5$ down by two: $5 - 2 = 3$.

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheets and exams. They use exactly the skills of this lesson. Before you compute, decide which recipe the question needs:

1. **Basis of a span or of $\operatorname{Col}(A)$:** vectors as columns, reduce, take the **pivot columns of the original**.
2. **Basis of $\operatorname{Null}(A)$ or of a set given by equations:** reduce to RREF, solve, split by the **free variables**.
3. **Dimension:** count the basis vectors (pivots or free variables).

Take your time and write the matrix on paper.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #6(d) (also "Linear Algebra" #51).** Is $\{(1, 2, 2),\ (-1, 2, 1),\ (0, 8, 6)\}$ a basis of $\mathbb{R}^3$?

1. No, because the third vector is a combination of the first two.
2. Yes, because there are three vectors in $\mathbb{R}^3$.
3. No, because the vectors are not orthogonal to each other.
4. Yes, because no two of the vectors are parallel.
5. No, because the third vector is a multiple of the second.

**Correct:** 1

**Explain:** The matrix of columns has rows $[1\ \ -1\ \ 0]$, $[2\ \ 2\ \ 8]$, $[2\ \ 1\ \ 6]$. $R_2 := R_2 - 2R_1$ gives $[0\ \ 4\ \ 8]$ and $R_3 := R_3 - 2R_1$ gives $[0\ \ 3\ \ 6]$; then $R_3 := R_3 - \tfrac34 R_2$ gives zeros. Only two pivots, so the set is dependent: indeed $2(1, 2, 2) + 2(-1, 2, 1) = (0, 8, 6)$. Option 2 forgets that three vectors must also be independent. Option 4 checks only pairs.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #10(b).** Find a basis for the space of solutions of $x - 3y + 2z = 0$ in $\mathbb{R}^3$. Enter the basis vectors, in the order $y, z$, as the columns of one matrix.

**Answer:** $\begin{pmatrix} 3 & -2 \\ 1 & 0 \\ 0 & 1 \end{pmatrix}$

**Explain:** The equation is $A\mathbf{x} = \mathbf{0}$ for $A = [1\ \ -3\ \ 2]$, with its pivot in column $1$. So $y, z$ are free and $x = 3y - 2z$. The general solution $(3y - 2z,\ y,\ z)$ splits as $y(3, 1, 0) + z(-2, 0, 1)$. The solution set is a plane, so $\dim = 2$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #73(c).** Find a basis of $\operatorname{col}(A)$ for $A = \begin{bmatrix} 1 & 2 & 0 & 3 \\ 0 & 0 & 0 & 0 \\ 2 & 4 & 0 & 1 \end{bmatrix}$. Enter the basis vectors, taken from $A$, as the columns of one matrix.

**Answer:** $\begin{pmatrix} 1 & 3 \\ 0 & 0 \\ 2 & 1 \end{pmatrix}$

**Explain:** Row 2 is already zero, and $R_3 := R_3 - 2R_1$ gives $[0\ \ 0\ \ 0\ \ -5]$. The pivots are in columns $1$ and $4$. Column $2$ is twice column $1$, and column $3$ is the zero vector, so neither has a pivot. Take columns $1$ and $4$ of the original $A$: $(1, 0, 2)$ and $(3, 0, 1)$. So $\dim \operatorname{col}(A) = 2$.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS22/23 Q3(b).** Let $A = \begin{bmatrix} 1 & 0 & 2 & 0 & -1 \\ 0 & 1 & 3 & 0 & 2 \\ 0 & 0 & 0 & 3 & 9 \\ 1 & 0 & 2 & 0 & -1 \end{bmatrix}$. Find a basis of $\operatorname{Null}(A)$. Enter the basis vectors, in the order $x_3, x_5$, as the columns of one matrix.

**Answer:** $\begin{pmatrix} -2 & 1 \\ -3 & -2 \\ 1 & 0 \\ 0 & -3 \\ 0 & 1 \end{pmatrix}$

**Explain:** Row 4 equals row 1, so $R_4 := R_4 - R_1$ gives a zero row; $R_3 := \tfrac13 R_3$ gives $[0\ \ 0\ \ 0\ \ 1\ \ 3]$. Now the matrix is in RREF with pivots in columns $1$, $2$, $4$, so $x_3, x_5$ are free. The rows give $x_1 = -2x_3 + x_5$, $x_2 = -3x_3 - 2x_5$ and $x_4 = -3x_5$. Split: $x_3(-2, -3, 1, 0, 0) + x_5(1, -2, 0, -3, 1)$. So $\dim \operatorname{Null}(A) = 2$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Algebra" #71(c).** Find the dimension of $\operatorname{Span}\left\{ \begin{pmatrix} 1 \\ 1 \\ 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ 2 \\ 3 \\ 4 \end{pmatrix}, \begin{pmatrix} 2 \\ 3 \\ 4 \\ 5 \end{pmatrix} \right\}$.

**Answer:** $2$

**Explain:** Put the vectors in as columns of a $4 \times 3$ matrix. Subtracting $R_1$ from the other rows gives $[0\ \ 1\ \ 1]$, $[0\ \ 2\ \ 2]$, $[0\ \ 3\ \ 3]$, and then rows 3 and 4 become zero. Pivots are in columns $1$ and $2$ only, so the dimension is $2$. Check: $(1, 1, 1, 1) + (1, 2, 3, 4) = (2, 3, 4, 5)$, so the third vector is redundant.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Basis of $U$:** vectors of $U$ that span $U$ and are independent. $n$ vectors in $\mathbb{R}^n$: a basis ⇔ a pivot in every column.
- **Basis of a span:** vectors as columns, reduce; take the **pivot columns of the original matrix**. Non-pivot columns are redundant.
- **Coefficients:** in the RREF, a non-pivot column lists its coefficients on the earlier pivot columns. A claimed set is a basis only if it is **exactly** the pivot columns.
- **Basis of $\operatorname{Col}(A)$:** the pivot columns of $A$ itself, never the reduced columns.
- **Basis of $\operatorname{Null}(A)$:** RREF, solve, split the general solution by the free variables; one vector per free variable, in their order. No free variable → empty basis.
- **Dimension:** the number of vectors in any basis. $\dim(\text{span}) = \dim \operatorname{Col}(A)$ = number of pivots; $\dim \operatorname{Null}(A)$ = number of free variables.
- **Sets given by equations "$= 0$":** write as $A\mathbf{x} = \mathbf{0}$; dimension = unknowns − independent equations.

Next up: **Vector Spaces, Part 5: Rank, Nullity and the Solutions of $A\mathbf{x} = \mathbf{b}$.** You will give the two counts names (rank and nullity) and see why they always add up to the number of columns.

---

## Check: Final

? Let $A = \begin{bmatrix} 1 & 2 & 0 & 1 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{bmatrix}$. Which statement is correct?

1. $\dim \operatorname{Col}(A) = 3$ and $\dim \operatorname{Null}(A) = 1$.
2. $\dim \operatorname{Col}(A) = 2$ and $\dim \operatorname{Null}(A) = 2$.
3. $\dim \operatorname{Col}(A) = 2$ and $\dim \operatorname{Null}(A) = 1$.
4. $\dim \operatorname{Col}(A) = 4$ and $\dim \operatorname{Null}(A) = 0$.
5. $\dim \operatorname{Col}(A) = 1$ and $\dim \operatorname{Null}(A) = 3$.

**Correct:** 2

**Explain:** $A$ is in echelon form with pivots in columns $1$ and $3$. So a basis of $\operatorname{Col}(A)$ is columns $1$ and $3$, and $\dim \operatorname{Col}(A) = 2$. Columns $2$ and $4$ have no pivot, so $x_2$ and $x_4$ are free, and $\dim \operatorname{Null}(A) = 2$. Option 1 counts the rows as pivots. Notice $2 + 2 = 4$, the number of columns. That is no accident, and it is the main fact of Part 5.
