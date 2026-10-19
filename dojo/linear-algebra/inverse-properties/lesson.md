---
topic: inverse-properties
title: Reasoning about invertibility
order: 500
kps:
  - key: inverse-reasoning
    title: "Deciding whether a matrix is invertible, and showing how inverses behave, by reasoning with rows, sums, products and the definition of the inverse"
    prerequisites: [inverse-intro/inverse-by-verification, determinant-zero/determinant-zero, matrix-transpose/transpose-matrix, solving-with-inverses/solve-given-inverse]
---

# Lesson: full
:: id=inverse-properties-lesson minutes=22 title="Reasoning about invertibility"

## A row that is built from other rows
:: role=tutorial kp=inverse-reasoning

So far we have found inverses by computing. This lesson is about **reasoning**: deciding what must be true without doing the full calculation.

An invertible matrix $A$ can solve $A\mathbf{x} = \mathbf{b}$ for **every** right-hand side $\mathbf{b}$, because $\mathbf{x} = A^{-1}\mathbf{b}$. So if we can find even one $\mathbf{b}$ that has no solution, $A$ is not invertible.

Here is a common way that happens. Suppose row 3 of a $3\times 3$ matrix is the sum of rows 1 and 2. The three entries of $A\mathbf{x}$ are the dot products of the rows with $\mathbf{x}$, and dot products add: $(\text{row 1} + \text{row 2})\cdot\mathbf{x} = \text{row 1}\cdot\mathbf{x} + \text{row 2}\cdot\mathbf{x}$. So **the third entry of $A\mathbf{x}$ is always the sum of the first two**:
$$b_3 = b_1 + b_2.$$
A right-hand side that breaks this rule, such as $(1, 0, 0)$, has no solution. The only right-hand sides that can work are those with $b_3 = b_1 + b_2$.

In elimination the same fact shows up as a **zero row**: subtracting row 1 and row 2 from row 3 turns row 3 into $(0, 0, 0)$, so there is no pivot in the last row and $A$ cannot be reduced to $I$.

---

## Example: row 3 equals row 1 plus row 2
:: role=example kp=inverse-reasoning id=inverse-reasoning-sec1

Let $A = \begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \\ 1 & 3 & 3 \end{bmatrix}$. Show that $A$ is not invertible by answering: (a) can $A\mathbf{x} = (1, 2, 4)^T$ be solved? (b) which $\mathbf{b}$ can be reached? (c) what happens to row 3 in elimination?

**Step 1: spot the relation.** Row 1 plus row 2 is $(1, 2, 0) + (0, 1, 3) = (1, 3, 3)$, which is row 3.

**Step 2, part (a).** For every $\mathbf{x}$, the third entry of $A\mathbf{x}$ equals the first entry plus the second. The right-hand side $(1, 2, 4)$ has third entry $4$, but $1 + 2 = 3$. The rule is broken, so **no solution exists**.

**Step 3, part (b).** A solution can exist only when $b_3 = b_1 + b_2$. (For such $\mathbf{b}$ the third equation says nothing new, so the system is solvable, with infinitely many solutions.)

**Step 4, part (c).** Eliminate with $R_3 \to R_3 - R_1 - R_2$. The new row 3 is $(1, 3, 3) - (1, 2, 0) - (0, 1, 3) = (0, 0, 0)$. A zero row means a missing pivot.

**Conclusion.** An invertible matrix solves every system, and $A$ fails for $(1, 2, 4)$. So $A$ is not invertible. (Consistently, $\det(A) = 1(3-9) - 2(0-3) + 0 = 0$.)

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-1a
? Row 3 of a $3\times 3$ matrix $A$ equals row 1 minus row 2. The system $A\mathbf{x} = (2, 5, c)^T$ has a solution for exactly one value of $c$. Find $c$.

**Answer:** -3

**Solution:**
**Step:** Dot products subtract the same way rows do: if row 3 is row 1 minus row 2, then for every $\mathbf{x}$ the third entry of $A\mathbf{x}$ equals the first entry minus the second.
**Step:** For the right-hand side $(2, 5, c)$ this requires $c = 2 - 5 = -3$. Any other value breaks the rule and gives no solution.

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-1b
? Row 2 of a $3\times 3$ matrix $A$ is $3$ times row 1. What does Gaussian elimination do to row 2?

1. The operation $R_2 \to R_2 - 3R_1$ turns row 2 into a zero row, so $A$ is not invertible.
2. The operation $R_2 \to R_2 - 3R_1$ turns row 2 into $(1, 1, 1)$, so $A$ is invertible.
3. Nothing special happens, since a multiple of a row is a different row.
4. Row 2 becomes a zero row, but $A$ is still invertible because the other two rows are fine.
5. Row 2 becomes a zero row, and $A$ is invertible only if $b_2 = 3b_1$.

**Correct:** 1

**Solution:**
**Step:** Since row 2 is $3\times$ row 1, subtracting $3$ times row 1 from row 2 leaves $3\cdot\text{row 1} - 3\cdot\text{row 1} = (0, 0, 0)$. That is option 1.
**Step:** A zero row means no pivot in that row, so elimination cannot reach $I$ and $A$ is not invertible. One bad row is enough to rule out invertibility, which is why options 2, 4 and 5 are wrong. Option 3 is wrong because a multiple of a row carries no new information, so it is exactly the situation that creates a zero row.

---

## Sums of matrices and inverses
:: role=tutorial kp=inverse-reasoning

Invertibility does **not** behave well with sums. In particular:

- $A$ and $B$ can both be invertible while $A + B$ is **not**. Take $A = I$ and $B = -I$: both are invertible, but $A + B$ is the zero matrix.
- $A$ and $B$ can both be **non**-invertible while $A + B$ is invertible. Take $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ and $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$: each has a zero row, but $A + B = I$.
- There is no formula $(A+B)^{-1} = A^{-1} + B^{-1}$.

There *is* a useful identity when $A$ and $B$ are invertible. Distribute and cancel:
$$A^{-1}(A + B)B^{-1} = (I + A^{-1}B)B^{-1} = B^{-1} + A^{-1}.$$
Now suppose $A$, $B$ and $A + B$ are all invertible. The left side is a product of three invertible matrices, so it is invertible, and therefore so is $C = A^{-1} + B^{-1}$. Taking the inverse of the product (the order reverses) gives
$$C^{-1} = B\,(A + B)^{-1}A.$$

---

## Example: the inverse of $A^{-1} + B^{-1}$
:: role=example kp=inverse-reasoning id=inverse-reasoning-sec2

Let $A = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$. Find $C^{-1}$ for $C = A^{-1} + B^{-1}$, using the formula $C^{-1} = B(A+B)^{-1}A$, and compare with the direct way.

**Step 1: the sum.** $A + B = \begin{bmatrix} 3 & 0 \\ 0 & 4 \end{bmatrix}$ is diagonal with non-zero entries, so $(A+B)^{-1} = \begin{bmatrix} \tfrac13 & 0 \\ 0 & \tfrac14 \end{bmatrix}$.

**Step 2: apply the formula.** Multiply from the right: first $(A+B)^{-1}A = \begin{bmatrix} \tfrac23 & 0 \\ 0 & \tfrac14 \end{bmatrix}$, then multiply on the left by $B$:
$$C^{-1} = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} \tfrac23 & 0 \\ 0 & \tfrac14 \end{bmatrix} = \begin{bmatrix} \tfrac23 & 0 \\ 0 & \tfrac34 \end{bmatrix}.$$

**Step 3: the direct way.** $C = A^{-1} + B^{-1} = \begin{bmatrix} \tfrac12 & 0 \\ 0 & 1 \end{bmatrix} + \begin{bmatrix} 1 & 0 \\ 0 & \tfrac13 \end{bmatrix} = \begin{bmatrix} \tfrac32 & 0 \\ 0 & \tfrac43 \end{bmatrix}$, whose inverse has the reciprocals $\tfrac23$ and $\tfrac34$ on the diagonal. The two answers agree.

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-2a
? Which pair of $2\times 2$ matrices has $A$ and $B$ both invertible, but $A + B$ **not** invertible?

1. $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix},\ B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$
2. $A = \begin{bmatrix} 2 & 0 \\ 0 & 2 \end{bmatrix},\ B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$
3. $A = \begin{bmatrix} 1 & 2 \\ 2 & 4 \end{bmatrix},\ B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
4. $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},\ B = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$
5. $A = \begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix},\ B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$

**Correct:** 4

**Solution:**
**Step:** In option 4, $\det(A) = -1$ and $\det(B) = -1$ are not $0$, so both are invertible. The sum is $A + B = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, which has determinant $0$. So option 4 works.
**Step:** The others fail. In option 1 neither matrix is invertible (each has a zero row). In option 2 the sum is $3I$, which is invertible. In option 3, $A$ has determinant $4 - 4 = 0$, so $A$ is not invertible. In option 5 the sum is $\begin{bmatrix} 2 & 1 \\ 0 & 2 \end{bmatrix}$ with determinant $4$, so it is invertible.

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-2b
? Let $A = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$, and let $C = A^{-1} + B^{-1}$. Find $C^{-1}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{3}{4} & 0 \\ 0 & \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** Use $C^{-1} = B(A+B)^{-1}A$. Here $A + B = \begin{bmatrix} 4 & 0 \\ 0 & 2 \end{bmatrix}$, so $(A+B)^{-1} = \begin{bmatrix} \tfrac14 & 0 \\ 0 & \tfrac12 \end{bmatrix}$.
**Step:** Since $B = I$, the formula reduces to $(A+B)^{-1}A = \begin{bmatrix} \tfrac14\cdot 3 & 0 \\ 0 & \tfrac12 \end{bmatrix} = \begin{bmatrix} \tfrac34 & 0 \\ 0 & \tfrac12 \end{bmatrix}$. Check directly: $C = \begin{bmatrix} \tfrac13 + 1 & 0 \\ 0 & 2 \end{bmatrix} = \begin{bmatrix} \tfrac43 & 0 \\ 0 & 2 \end{bmatrix}$, whose inverse is the matrix above.

---

## Squares and products
:: role=tutorial kp=inverse-reasoning

Two facts about squares and products are worth knowing.

**$A^2 = 0$ can happen with $A \ne 0$.** For example $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix}$ gives $A^2 = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. Matrices are not like numbers here: a non-zero matrix can multiply with itself to give zero. (Such an $A$ is not invertible.)

**$A^TA = 0$ forces $A = 0$.** The entry in row $j$, column $j$ of $A^TA$ is column $j$ of $A$ dotted with itself, which is the sum of the squares of its entries:
$$(A^TA)_{jj} = a_{1j}^2 + a_{2j}^2 + \dots + a_{nj}^2.$$
A sum of squares of real numbers is $0$ only when every term is $0$. So if all diagonal entries of $A^TA$ are $0$, every entry of $A$ is $0$.

Finally, a useful way to show a matrix is invertible is to **exhibit its inverse**: find a matrix $X$ with $AX = I$ (for square matrices, one product being $I$ is enough). That is how we handle the statement "if $A^2$ is invertible, then $A$ is".

---

## Example: matrices that square to zero, and $A^TA$
:: role=example kp=inverse-reasoning id=inverse-reasoning-sec3

(a) Is there a non-zero matrix $A$ with $A^2 = 0$? (b) For $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$, find the diagonal entries of $A^TA$ and explain why $A^TA = 0$ is impossible here.

**Step 1, part (a).** Try $A = \begin{bmatrix} 0 & 5 \\ 0 & 0 \end{bmatrix}$. Then $A^2 = \begin{bmatrix} 0\cdot 0 + 5\cdot 0 & 0\cdot 5 + 5\cdot 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$. So yes, $A \ne 0$ and $A^2 = 0$.

**Step 2, part (b).** The diagonal entries of $A^TA$ are the squared lengths of the columns of $A$. Column 1 is $(2, 1)$, so the $(1,1)$ entry is $2^2 + 1^2 = 5$. Column 2 is $(1, 3)$, so the $(2,2)$ entry is $1^2 + 3^2 = 10$.

**Step 3, the reason.** These entries are positive. A column that is not the zero vector has a positive sum of squares. So $A^TA$ has a non-zero diagonal and cannot be $0$ unless every column of $A$ is zero.

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-3a
? Which of the following $2\times 2$ matrices is non-zero and satisfies $A^2 = 0$?

1. $A = \begin{bmatrix} 0 & 2 \\ 0 & 0 \end{bmatrix}$
2. $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$
3. $A = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$
4. $A = \begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix}$
5. $A = \begin{bmatrix} 1 & 1 \\ 1 & 1 \end{bmatrix}$

**Correct:** 1

**Solution:**
**Step:** Square each matrix. For option 1, $A^2 = \begin{bmatrix} 0\cdot 0 + 2\cdot 0 & 0\cdot 2 + 2\cdot 0 \\ 0 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix}$, so it works.
**Step:** The others fail. Option 2 squares to itself. Option 3 squares to $I$. Option 4 squares to $\begin{bmatrix} 1 & 1 \\ 0 & 0 \end{bmatrix} = A$. Option 5 squares to $\begin{bmatrix} 2 & 2 \\ 2 & 2 \end{bmatrix}$, which is not zero.

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-3b
? Let $A = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$. Find the entry in row 2, column 2 of $A^TA$.

**Answer:** 20

**Solution:**
**Step:** The entry $(A^TA)_{22}$ is column 2 of $A$ dotted with itself, that is, the sum of the squares of its entries. Column 2 of $A$ is $(2, 4)$.
**Step:** So the entry is $2^2 + 4^2 = 4 + 16 = 20$. Because a sum of squares is positive unless every term is zero, no non-zero $A$ can make $A^TA = 0$.

---

## Proving a matrix is invertible
:: role=tutorial kp=inverse-reasoning

To show that $A$ is invertible, it is enough to find a matrix $X$ with $AX = I$ (for square matrices, a one-sided inverse is automatically the inverse).

Suppose the inverse of $A^2$ is $B$. That means $A^2B = I$. Regroup the left side using associativity:
$$A\,(AB) = A^2B = I.$$
So $X = AB$ satisfies $AX = I$, which shows that **$A$ is invertible with $A^{-1} = AB$**. In words, if $A^2$ is invertible, so is $A$.

The same idea works for any power: if $A^3$ has inverse $C$, then $A\,(A^2C) = A^3C = I$, so $A^{-1} = A^2C$.

---

## Example: from the inverse of $A^2$ to the inverse of $A$
:: role=example kp=inverse-reasoning id=inverse-reasoning-sec4

The inverse of $A^2$ is $B$. Show that $A$ is invertible and find its inverse in terms of $A$ and $B$. Then check with $A = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$.

**Step 1: what we know.** "The inverse of $A^2$ is $B$" means $A^2B = I$.

**Step 2: regroup.** $A^2B = A(AB)$, so $A(AB) = I$. The matrix $AB$ multiplies $A$ to give the identity, so $AB$ is the inverse of $A$: $A^{-1} = AB$.

**Step 3: the example.** $A^2 = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & 6 \\ 0 & 1 \end{bmatrix}$, and its inverse is $B = \begin{bmatrix} 1 & -6 \\ 0 & 1 \end{bmatrix}$.

**Step 4: check the formula.** $AB = \begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & -6 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$, which is indeed $A^{-1}$ (the $2\times 2$ formula gives $\begin{bmatrix} 1 & -3 \\ 0 & 1 \end{bmatrix}$ too).

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-4a
? The inverse of $A^3$ is $C$. Which matrix is $A^{-1}$?

1. $A^2C$
2. $CA^2$ only, and not $A^2C$
3. $AC$
4. $A^3C$
5. $C^3$

**Correct:** 1

**Solution:**
**Step:** The statement means $A^3C = I$. Regroup the left side as $A\,(A^2C)$, which equals $A^3C = I$. So $A^2C$ multiplies $A$ to give $I$, which means $A^{-1} = A^2C$. That is option 1.
**Step:** Option 3 would give $A\cdot AC = A^2C$, which is not $I$ in general. Option 4 is $I$ itself and not an inverse of $A$. Option 5 is unrelated. Option 2 claims $A^2C$ is wrong, but it is right (and in fact $CA^2$ is the same matrix).

---

:: role=check kp=inverse-reasoning id=inverse-reasoning-check-4b
? Let $A = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ and let $B$ be the inverse of $A^2$. Find the matrix $AB$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** First $A^2 = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$, and the inverse of this matrix is $B = \begin{bmatrix} 1 & -4 \\ 0 & 1 \end{bmatrix}$.
**Step:** Then $AB = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & -4 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -4 + 2 \\ 0 & 1 \end{bmatrix} = \begin{bmatrix} 1 & -2 \\ 0 & 1 \end{bmatrix}$. This is $A^{-1}$, as the rule $A^{-1} = AB$ predicts.

---

# Lesson: recap
:: id=inverse-properties-recap minutes=4

## Method
:: role=tutorial kp=inverse-reasoning

An invertible matrix solves $A\mathbf{x} = \mathbf{b}$ for every $\mathbf{b}$. If a row is built from other rows (row 3 = row 1 + row 2), the matching entries of $A\mathbf{x}$ obey the same relation, so $\mathbf{b}$ must too, and elimination produces a zero row: $A$ is singular. Sums do not preserve invertibility, but $A^{-1}(A+B)B^{-1} = A^{-1} + B^{-1}$ gives $(A^{-1}+B^{-1})^{-1} = B(A+B)^{-1}A$. A non-zero matrix can square to zero, while $A^TA = 0$ forces $A = 0$ (sums of squares). To prove invertibility, exhibit $X$ with $AX = I$: if $A^2B = I$ then $A^{-1} = AB$.

Example: row 3 equals row 1 minus row 2 forces $b_3 = b_1 - b_2$, so $A\mathbf{x} = (4, 1, 1)^T$ has no solution.
