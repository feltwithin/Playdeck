---
topic: conformability
title: Conformability for matrix multiplication
order: 250
kps:
  - key: conformable-products
    title: "Deciding when a matrix product is defined and finding the size of the product"
    prerequisites: [matrix-times-vector, add-subtract-matrices, transpose-matrix]
---

# Lesson: full
:: id=conformability-lesson minutes=17 title="Conformability for matrix multiplication"

## When can two matrices be multiplied?
:: role=tutorial kp=conformable-products

We saw that a matrix times a column works by dotting each **row** of the matrix with the column. A dot product only makes sense when both lists have the same number of entries. The same requirement decides whether any two matrices can be multiplied.

To form $AB$, each row of $A$ is dotted with each column of $B$. A row of $A$ has as many entries as $A$ has **columns**, and a column of $B$ has as many entries as $B$ has **rows**. So the product $AB$ is defined exactly when

$$\text{number of columns of } A = \text{number of rows of } B.$$

We then say $A$ and $B$ are **conformable** for multiplication, in that order. The order matters: $AB$ can be defined while $BA$ is not.

---

## Example: is the product defined?
:: role=example kp=conformable-products id=conformable-products-sec1

Let

$$A = \begin{bmatrix} 3 & 1 \\ 0 & 2 \\ -1 & 4 \end{bmatrix}, \qquad B = \begin{bmatrix} 1 & 0 & 2 & 5 \\ 2 & -1 & 0 & 3 \end{bmatrix}.$$

Which of the following statements are true?

I. The product $AB$ is defined.

II. The product $BA$ is defined.

**Step 1: read the sizes.** $A$ has 3 rows and 2 columns, so it is $3 \times 2$. $B$ has 2 rows and 4 columns, so it is $2 \times 4$.

**Step 2: test $AB$.** The first matrix $A$ has 2 columns and the second matrix $B$ has 2 rows. These are equal, so $AB$ is defined and statement I is true.

**Step 3: test $BA$.** Now the first matrix is $B$, with 4 columns, and the second is $A$, with 3 rows. Since $4 \neq 3$, a row of $B$ (4 entries) cannot be dotted with a column of $A$ (3 entries). So $BA$ is not defined and statement II is false.

**Conclusion.** Only statement I is true.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-1a
? Let $X$ be a $2 \times 5$ matrix and $Y$ a $5 \times 3$ matrix. Which of the following statements are true?

I. The product $XY$ is defined.

II. The product $YX$ is defined.

1. I only
2. II only
3. I and II
4. Neither I nor II
5. It cannot be decided from the sizes

**Correct:** 1

**Solution:**
**Step:** $XY$ is defined when the columns of $X$ equal the rows of $Y$. $X$ has 5 columns and $Y$ has 5 rows, so statement I is true.
**Step:** $YX$ needs the columns of $Y$ (3) to equal the rows of $X$ (2). They do not, so statement II is false. Only I is true.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-1b
? Let $M$ be $3 \times 3$ and $N$ be $4 \times 3$. Which of the following products is defined?

1. $MN$
2. $NM$
3. both $MN$ and $NM$
4. neither $MN$ nor $NM$
5. $NN$

**Correct:** 2

**Solution:**
**Step:** For $MN$ we compare the columns of $M$ (3) with the rows of $N$ (4). They differ, so $MN$ is not defined.
**Step:** For $NM$ we compare the columns of $N$ (3) with the rows of $M$ (3). They match, so $NM$ is defined, and option 2 is correct. Option 5, $NN$, would need the 3 columns of $N$ to equal its 4 rows, so it is not defined.

---

## The size of a product
:: role=tutorial kp=conformable-products

When $AB$ is defined, write the sizes side by side: $A$ is $m \times n$ and $B$ is $n \times k$. The two inner numbers $n$ must match, and they are used up in the dot products. The outer numbers survive: the product has $m$ rows (one per row of $A$) and $k$ columns (one per column of $B$).

$$\underset{m \times n}{A}\ \underset{n \times k}{B} = \underset{m \times k}{AB}.$$

A good habit is to write the two sizes next to each other and look at the middle pair first.

---

## Example: the size of a product from the sizes
:: role=example kp=conformable-products id=conformable-products-sec2

$P$ is a $2 \times 5$ matrix and $Q$ is a $5 \times 3$ matrix. What is the size of $PQ$?

**Step 1: write the sizes side by side.** $(2 \times 5)(5 \times 3)$.

**Step 2: look at the inner pair.** The inner numbers are $5$ and $5$. They are equal, so the product is defined.

**Step 3: read off the outer pair.** The outer numbers are $2$ and $3$, so $PQ$ is a $2 \times 3$ matrix: two rows from $P$ and three columns from $Q$.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-2a
? $X$ is a $4 \times 6$ matrix and $Y$ is a $6 \times 2$ matrix. What is the size of $XY$?

1. $4 \times 2$
2. $6 \times 6$
3. $2 \times 4$
4. $4 \times 6$
5. the product is undefined

**Correct:** 1

**Solution:**
**Step:** Write the sizes as $(4 \times 6)(6 \times 2)$. The inner numbers are both $6$, so the product is defined.
**Step:** The outer numbers $4$ and $2$ give the size of the product: $4 \times 2$.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-2b
? $U$ is a $3 \times 4$ matrix and $V$ is a $3 \times 4$ matrix. What is the size of $UV$?

1. $3 \times 3$
2. $4 \times 4$
3. $3 \times 4$
4. $4 \times 3$
5. the product is undefined

**Correct:** 5

**Solution:**
**Step:** Write the sizes as $(3 \times 4)(3 \times 4)$. The inner numbers are $4$ and $3$.
**Step:** They differ, so the rows of $U$ (4 entries) cannot be dotted with the columns of $V$ (3 entries) and $UV$ is not defined. Sizes such as $3 \times 3$ only come from products that exist.

---

## Reading sizes from the matrices
:: role=tutorial kp=conformable-products

Often the sizes are not given, only the matrices. Count the rows and the columns of each first, then apply the same check. Be careful with the order: the question may ask for $BA$ while the matrices were introduced as $A$ and $B$, so decide which matrix comes first before you compare.

A column vector is a $k \times 1$ matrix and a row vector is a $1 \times k$ matrix, so they fit the same rule. For instance a $3 \times 1$ column times a $1 \times 3$ row has inner pair $1, 1$ and gives a $3 \times 3$ matrix.

---

## Example: the size of a product of given matrices
:: role=example kp=conformable-products id=conformable-products-sec3

Let

$$C = \begin{bmatrix} 1 & 0 & 2 \\ 4 & -1 & 3 \end{bmatrix}, \qquad D = \begin{bmatrix} 2 & 1 \\ 0 & 5 \\ -3 & 1 \end{bmatrix}.$$

What is the size of $DC$?

**Step 1: count.** $C$ has 2 rows and 3 columns, so it is $2 \times 3$. $D$ has 3 rows and 2 columns, so it is $3 \times 2$.

**Step 2: put them in the asked order.** $DC$ has $D$ first, so the sizes are $(3 \times 2)(2 \times 3)$.

**Step 3: inner pair.** The inner numbers are $2$ and $2$, so the product is defined.

**Step 4: outer pair.** The outer numbers are $3$ and $3$, so $DC$ is a $3 \times 3$ matrix. (The product in the other order, $CD$, would be $2 \times 2$, so $DC$ and $CD$ do not even have the same size.)

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-3a
? Let

$$S = \begin{bmatrix} 5 \\ -1 \\ 2 \end{bmatrix}, \qquad R = \begin{bmatrix} 1 & 0 & 3 \end{bmatrix}.$$

What is the size of $SR$?

1. $1 \times 1$
2. $3 \times 3$
3. $1 \times 3$
4. $3 \times 1$
5. the product is undefined

**Correct:** 2

**Solution:**
**Step:** $S$ is a column with 3 rows and 1 column, so it is $3 \times 1$. $R$ is a row, so it is $1 \times 3$. In the order $SR$ the sizes are $(3 \times 1)(1 \times 3)$.
**Step:** The inner numbers are both $1$, so the product is defined, and the outer numbers give $3 \times 3$.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-3b
? With $S$ and $R$ as in the previous question, what is the size of $RS$?

1. $3 \times 3$
2. $1 \times 3$
3. $3 \times 1$
4. $1 \times 1$
5. the product is undefined

**Correct:** 4

**Solution:**
**Step:** Now $R$ comes first, so the sizes are $(1 \times 3)(3 \times 1)$. The inner numbers are $3$ and $3$, so the product is defined.
**Step:** The outer numbers are $1$ and $1$, so $RS$ is a $1 \times 1$ matrix, a single number. This is the row-times-column product, so the order of the factors changed the size completely.

---

## Sizes of longer expressions
:: role=tutorial kp=conformable-products

Longer expressions are handled one operation at a time, from the inside out, keeping track of the size at each stage.

- $A + B$ and $A - B$ are defined only when $A$ and $B$ have the **same size**, and the result has that size.
- A scalar multiple $cA$ has the same size as $A$.
- The transpose of an $m \times n$ matrix is $n \times m$.
- A product follows the inner-and-outer rule above.

If any step is not defined, the whole expression is undefined.

---

## Example: the size of an expression
:: role=example kp=conformable-products id=conformable-products-sec4

$A$ is $3 \times 4$, $B$ is $3 \times 4$, $C$ is $4 \times 2$ and $D$ is $2 \times 3$. Find the size of $(A + B)C$, and of $B^T A$, if they are defined.

**Step 1: the sum $A + B$.** Both are $3 \times 4$, so the sum is defined and is $3 \times 4$.

**Step 2: $(A + B)C$.** The sizes are $(3 \times 4)(4 \times 2)$. The inner numbers match, so it is defined, and its size is $3 \times 2$.

**Step 3: $B^T$.** Transposing the $3 \times 4$ matrix $B$ gives a $4 \times 3$ matrix.

**Step 4: $B^T A$.** The sizes are $(4 \times 3)(3 \times 4)$. The inner numbers are both $3$, so it is defined, and its size is $4 \times 4$.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-4a
? Using the sizes in the example above ($A$ is $3 \times 4$, $B$ is $3 \times 4$, $C$ is $4 \times 2$, $D$ is $2 \times 3$), what is the size of $CD$?

1. $4 \times 3$
2. $2 \times 2$
3. $4 \times 4$
4. $3 \times 2$
5. the product is undefined

**Correct:** 1

**Solution:**
**Step:** The sizes in order are $(4 \times 2)(2 \times 3)$. The inner numbers are both $2$, so $CD$ is defined.
**Step:** The outer numbers $4$ and $3$ give a $4 \times 3$ matrix.

---

:: role=check kp=conformable-products id=conformable-products-lesson-check-4b
? Using the same sizes, what is the size of $AC + D^T$?

1. $3 \times 4$
2. $3 \times 2$
3. $2 \times 3$
4. $4 \times 2$
5. the expression is undefined

**Correct:** 2

**Solution:**
**Step:** First $AC$: the sizes are $(3 \times 4)(4 \times 2)$, so it is defined and is $3 \times 2$. Next $D^T$: $D$ is $2 \times 3$, so $D^T$ is $3 \times 2$.
**Step:** The sum of two $3 \times 2$ matrices is defined, and it is $3 \times 2$.

---

# Lesson: recap
:: id=conformability-recap minutes=4 title="Recap: conformability"

## Conformability in one minute
:: role=tutorial kp=conformable-products

$AB$ is defined exactly when the number of columns of $A$ equals the number of rows of $B$. Then an $m \times n$ matrix times an $n \times k$ matrix is $m \times k$: inner numbers match, outer numbers give the size. The order matters. For longer expressions, work from the inside out: sums need equal sizes, scalars keep the size, transposing swaps the numbers.

**Fresh example.** $(5 \times 2)(2 \times 4)$ has inner pair $2, 2$ and is $5 \times 4$, while $(2 \times 4)(5 \times 2)$ has inner pair $4, 5$ and is undefined.
