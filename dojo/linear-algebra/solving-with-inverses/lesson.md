---
topic: solving-with-inverses
title: Solving systems and matrix equations with inverses
order: 490
kps:
  - key: solve-given-inverse
    title: "Solving Ax = b as x = A⁻¹b when the inverse of A is already known"
    prerequisites: [systems-as-matrix-equations/system-as-matrix-equation, inverse-intro/inverse-by-verification, matrix-times-vector/matrix-times-vector]
  - key: solve-by-finding-inverse
    title: "Writing a 3×3 system as Ax = b, finding A⁻¹ and then x"
    prerequisites: [solve-given-inverse, inverse-cofactor-method/inverse-by-cofactors, inverse-3x3-row-operations/inverse-by-row-ops]
  - key: solve-matrix-equations
    title: "Solving matrix equations for a vector or a matrix by multiplying with inverses on the correct side"
    prerequisites: [solve-given-inverse, matrix-multiplication-properties/matrix-product-laws]
---

# Lesson: full
:: id=solving-with-inverses-lesson minutes=24 title="Solving systems and matrix equations with inverses"

## Undoing A with its inverse
:: role=tutorial kp=solve-given-inverse

A system of three linear equations in three unknowns can be written as one matrix equation $A\mathbf{x} = \mathbf{b}$. Here $A$ is the $3\times 3$ matrix of coefficients, $\mathbf{x}$ is the column of unknowns and $\mathbf{b}$ is the column of constants.

If $A$ is invertible, the equation can be solved in one move. **Multiply both sides on the left by $A^{-1}$:**
$$A^{-1}A\,\mathbf{x} = A^{-1}\mathbf{b} \quad\Longrightarrow\quad I\,\mathbf{x} = A^{-1}\mathbf{b} \quad\Longrightarrow\quad \mathbf{x} = A^{-1}\mathbf{b}.$$
This also shows that the solution is **unique**: $\mathbf{x}$ is forced to equal $A^{-1}\mathbf{b}$, and nothing else.

So when you are handed $A^{-1}$ (or have already found it), solving the system is only a matrix times a column: each unknown is a row of $A^{-1}$ dotted with $\mathbf{b}$.

---

## Example: the inverse is given
:: role=example kp=solve-given-inverse id=solve-given-inverse-sec1

Consider the system
$$\begin{cases} x + 2y = 5 \\ y + z = -1 \\ x - z = 5 \end{cases}$$
whose coefficient matrix $A$ has inverse
$$A^{-1} = \begin{bmatrix} -1 & 2 & 2 \\ 1 & -1 & -1 \\ -1 & 2 & 1 \end{bmatrix}.$$
Find $x + y + z$.

**Step 1: write the system as $A\mathbf{x} = \mathbf{b}$.** The coefficients, row by row, give $A$ and the constants give $\mathbf{b}$:
$$\begin{bmatrix} 1 & 2 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & -1 \end{bmatrix}\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 5 \\ -1 \\ 5 \end{bmatrix}.$$
A missing variable gets the coefficient $0$.

**Step 2: apply the solution formula.** Since $A$ is invertible, $\mathbf{x} = A^{-1}\mathbf{b}$.

**Step 3: multiply.** Each entry of $\mathbf{x}$ is a row of $A^{-1}$ dotted with $\mathbf{b}$:
$$\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} -1 & 2 & 2 \\ 1 & -1 & -1 \\ -1 & 2 & 1 \end{bmatrix}\begin{bmatrix} 5 \\ -1 \\ 5 \end{bmatrix} = \begin{bmatrix} -5 - 2 + 10 \\ 5 + 1 - 5 \\ -5 - 2 + 5 \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \\ -2 \end{bmatrix}.$$

**Step 4: answer the question.** $x + y + z = 3 + 1 + (-2) = 2$.

**Check.** Put the solution in the second equation: $y + z = 1 - 2 = -1$ ✓.

---

:: role=check kp=solve-given-inverse id=solve-given-inverse-check-1a
? Consider the system
$$\begin{cases} x + y + z = 1 \\ x + 2y + z = -1 \\ x + y + 2z = 3 \end{cases}$$
whose coefficient matrix has inverse
$$A^{-1} = \begin{bmatrix} 3 & -1 & -1 \\ -1 & 1 & 0 \\ -1 & 0 & 1 \end{bmatrix}.$$
Find $x + y + z$.

**Answer:** 1

**Solution:**
**Step:** The system is $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (1, -1, 3)^T$, and since $A$ is invertible, $\mathbf{x} = A^{-1}\mathbf{b}$. Dotting each row of $A^{-1}$ with $\mathbf{b}$ gives $x = 3 + 1 - 3 = 1$, $y = -1 - 1 + 0 = -2$ and $z = -1 + 0 + 3 = 2$.
**Step:** The question asks for the sum, $x + y + z = 1 - 2 + 2 = 1$. Check in the first equation: $1 - 2 + 2 = 1$ ✓.

---

:: role=check kp=solve-given-inverse id=solve-given-inverse-check-1b
? Consider the system
$$\begin{cases} 2x + y = 4 \\ x + z = 0 \\ y + z = 1 \end{cases}$$
whose coefficient matrix $A$ has inverse
$$A^{-1} = \frac13\begin{bmatrix} 1 & 1 & -1 \\ 1 & -2 & 2 \\ -1 & 2 & 1 \end{bmatrix}.$$
Find $x + y + z$.

**Answer:** 2

**Solution:**
**Step:** In matrix form $A\mathbf{x} = \mathbf{b}$ with $\mathbf{b} = (4, 0, 1)^T$, so $\mathbf{x} = A^{-1}\mathbf{b}$. The common factor $\tfrac13$ can be applied at the end: the product of the integer matrix with $\mathbf{b}$ is $(4 + 0 - 1,\ 4 - 0 + 2,\ -4 + 0 + 1)^T = (3, 6, -3)^T$.
**Step:** Multiplying by $\tfrac13$ gives $\mathbf{x} = (1, 2, -1)^T$. So $x + y + z = 1 + 2 - 1 = 2$. Check in the first equation: $2(1) + 2 = 4$ ✓.

---

## Setting up the system, then finding the inverse
:: role=tutorial kp=solve-by-finding-inverse

Often the inverse is not given. Then the work has three parts.

**Part 1: put the system in the form $A\mathbf{x} = \mathbf{b}$.** Equations in exam questions are rarely tidy. Rewrite each one so that the unknowns appear in the order $x, y, z$ on the left and the number is alone on the right. Move terms across the equals sign with the opposite sign, and write $0$ for a missing unknown. Keep the equations in the order they were given, since swapping two equations would swap two rows of $A$ and $\mathbf{b}$ together.

**Part 2: find $A^{-1}$.** Use whichever method you like, row operations on $[A \mid I]$ or the cofactor formula $A^{-1} = \frac{1}{\det(A)}C^T$. If $\det(A) = 0$, there is no inverse and this method cannot be used.

**Part 3: multiply.** $\mathbf{x} = A^{-1}\mathbf{b}$.

---

## Example: a system that needs tidying
:: role=example kp=solve-by-finding-inverse id=solve-by-finding-inverse-sec2

Solve by finding the inverse of the coefficient matrix:
$$\begin{cases} z = 1 - x \\ y + x - 2 = 1 \\ 2z + y + 1 = 0 \end{cases}$$

**Step 1: tidy the equations.** Order the unknowns, move constants to the right, and write the missing coefficients as $0$:
$$\begin{cases} x + 0y + z = 1 \\ x + y + 0z = 3 \\ 0x + y + 2z = -1 \end{cases} \qquad\text{so}\qquad A = \begin{bmatrix} 1 & 0 & 1 \\ 1 & 1 & 0 \\ 0 & 1 & 2 \end{bmatrix},\quad \mathbf{b} = \begin{bmatrix} 1 \\ 3 \\ -1 \end{bmatrix}.$$

**Step 2: the determinant.** Expanding along the top row: $\det(A) = 1(2 - 0) - 0 + 1(1 - 0) = 3$. It is not $0$, so $A$ is invertible.

**Step 3: the cofactors.** The matrix of minors is $\begin{bmatrix} 2 & 2 & 1 \\ -1 & 2 & 1 \\ -1 & -1 & 1 \end{bmatrix}$. After the checkerboard signs, the matrix of cofactors is $C = \begin{bmatrix} 2 & -2 & 1 \\ 1 & 2 & -1 \\ -1 & 1 & 1 \end{bmatrix}$.

**Step 4: the inverse.** Transpose $C$ and divide by $\det(A)$:
$$A^{-1} = \frac13\begin{bmatrix} 2 & 1 & -1 \\ -2 & 2 & 1 \\ 1 & -1 & 1 \end{bmatrix}.$$

**Step 5: multiply.**
$$\mathbf{x} = A^{-1}\mathbf{b} = \frac13\begin{bmatrix} 2 + 3 + 1 \\ -2 + 6 - 1 \\ 1 - 3 - 1 \end{bmatrix} = \frac13\begin{bmatrix} 6 \\ 3 \\ -3 \end{bmatrix} = \begin{bmatrix} 2 \\ 1 \\ -1 \end{bmatrix}.$$
So $x = 2$, $y = 1$, $z = -1$.

**Check.** The original first equation: $z = 1 - x$ gives $-1 = 1 - 2$ ✓.

---

:: role=check kp=solve-by-finding-inverse id=solve-by-finding-inverse-check-2a
? Solve by finding the inverse of the coefficient matrix:
$$\begin{cases} 2y + x = 1 \\ x + y + z = 4 \\ z + y - 1 = 0 \end{cases}$$

Enter the solution as a column vector $(x, y, z)$.

**Answer:** \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** Tidy the system into $A\mathbf{x} = \mathbf{b}$ with the unknowns in the order $x, y, z$: the equations become $x + 2y = 1$, $x + y + z = 4$ and $y + z = 1$. So $A = \begin{bmatrix} 1 & 2 & 0 \\ 1 & 1 & 1 \\ 0 & 1 & 1 \end{bmatrix}$ and $\mathbf{b} = (1, 4, 1)^T$.
**Step:** Expanding along the top row, $\det(A) = 1(1-1) - 2(1-0) + 0 = -2$. The matrix of cofactors is $C = \begin{bmatrix} 0 & -1 & 1 \\ -2 & 1 & -1 \\ 2 & -1 & -1 \end{bmatrix}$, so $A^{-1} = -\tfrac12 C^T = -\tfrac12\begin{bmatrix} 0 & -2 & 2 \\ -1 & 1 & -1 \\ 1 & -1 & -1 \end{bmatrix}$.
**Step:** Multiply: $C^T\mathbf{b} = (0 - 8 + 2,\ -1 + 4 - 1,\ 1 - 4 - 1)^T = (-6, 2, -4)^T$, and multiplying by $-\tfrac12$ gives $\mathbf{x} = (3, -1, 2)^T$. Check in the second equation: $3 - 1 + 2 = 4$ ✓.

---

:: role=check kp=solve-by-finding-inverse id=solve-by-finding-inverse-check-2b
? Solve by finding the inverse of the coefficient matrix:
$$\begin{cases} z + 2x = 5 \\ x + y = 1 \\ x + 2y + z - 1 = 0 \end{cases}$$
Find $x + y + z$.

**Answer:** 2

**Solution:**
**Step:** Tidy: $2x + 0y + z = 5$, $x + y + 0z = 1$ and $x + 2y + z = 1$. So $A = \begin{bmatrix} 2 & 0 & 1 \\ 1 & 1 & 0 \\ 1 & 2 & 1 \end{bmatrix}$ and $\mathbf{b} = (5, 1, 1)^T$. Expanding along the top row, $\det(A) = 2(1-0) - 0 + 1(2-1) = 3$.
**Step:** The matrix of cofactors is $C = \begin{bmatrix} 1 & -1 & 1 \\ 2 & 1 & -4 \\ -1 & 1 & 2 \end{bmatrix}$, so $A^{-1} = \tfrac13\begin{bmatrix} 1 & 2 & -1 \\ -1 & 1 & 1 \\ 1 & -4 & 2 \end{bmatrix}$. Multiplying by $\mathbf{b}$ gives $\mathbf{x} = \tfrac13(5 + 2 - 1,\ -5 + 1 + 1,\ 5 - 4 + 2)^T = (2, -1, 1)^T$.
**Step:** So $x + y + z = 2 - 1 + 1 = 2$. Check in the third equation: $2 - 2 + 1 - 1 = 0$ ✓.

---

## Solving for a vector or a matrix
:: role=tutorial kp=solve-matrix-equations

The same trick solves equations written with several matrices. To free $\mathbf{x}$ from a matrix $M$ that multiplies it, multiply by $M^{-1}$. But matrix multiplication is **not commutative**, so the side matters:

- If $M$ stands to the **left** of the unknown, as in $M\mathbf{x} = \mathbf{c}$, multiply **both sides on the left**: $\mathbf{x} = M^{-1}\mathbf{c}$.
- If $M$ stands to the **right** of the unknown, as in $XM = B$, multiply **both sides on the right**: $X = BM^{-1}$.

The same multiplier goes on both sides, in the same place. When the right-hand side is itself a product, the new factor goes in front of the whole thing: from $M\mathbf{x} = N^{-1}\mathbf{d}$ we get $\mathbf{x} = M^{-1}N^{-1}\mathbf{d}$, with $M^{-1}$ first.

The unknown may also be a whole matrix $X$. For $AX = B$ the answer is $X = A^{-1}B$. If other terms are added, first move them across (add or subtract the same matrix on both sides), then multiply by the inverse.

---

## Example: solving for a vector
:: role=example kp=solve-matrix-equations id=solve-matrix-equations-sec3

Let $M$ and $N$ be invertible $8\times 8$ matrices and $\mathbf{x}$, $\mathbf{d}$ column vectors with $8$ entries. Solve $M\mathbf{x} = N^{-1}\mathbf{d}$ for $\mathbf{x}$.

**Step 1: find what stands in the way.** The unknown $\mathbf{x}$ has $M$ on its **left**, so to remove it we multiply by $M^{-1}$ on the left of both sides.

**Step 2: do it, in order.**
$$\begin{aligned} M\mathbf{x} &= N^{-1}\mathbf{d} \\ M^{-1}M\mathbf{x} &= M^{-1}N^{-1}\mathbf{d} \\ I_8\,\mathbf{x} &= M^{-1}N^{-1}\mathbf{d} \\ \mathbf{x} &= M^{-1}N^{-1}\mathbf{d}. \end{aligned}$$

**Step 3: read off the answer.** $\mathbf{x} = M^{-1}N^{-1}\mathbf{d}$. Notice that $M^{-1}$ ends up in front of $N^{-1}$: it was multiplied on the left of the whole right-hand side. Writing $N^{-1}M^{-1}$ instead would be a different matrix in general.

---

:: role=check kp=solve-matrix-equations id=solve-matrix-equations-check-3a
? Let $K$ and $L$ be invertible $5\times 5$ matrices and $\mathbf{x}$, $\mathbf{d}$ column vectors with $5$ entries, with
$$K^{-1}\mathbf{x} = L\,\mathbf{d}.$$
Which of the following is $\mathbf{x}$?

1. $\mathbf{x} = K L\,\mathbf{d}$
2. $\mathbf{x} = L\,\mathbf{d}\,K$
3. $\mathbf{x} = K^{-1}L\,\mathbf{d}$
4. $\mathbf{x} = L K\,\mathbf{d}$
5. $\mathbf{x} = K^{-1}L^{-1}\mathbf{d}$

**Correct:** 1

**Solution:**
**Step:** Here $\mathbf{x}$ has $K^{-1}$ on its left, and the inverse of $K^{-1}$ is $K$. So multiply both sides on the **left** by $K$: $K K^{-1}\mathbf{x} = K L\,\mathbf{d}$, which gives $\mathbf{x} = KL\,\mathbf{d}$. That is option 1.
**Step:** The others fail. Option 2 puts $K$ on the right of $\mathbf{d}$, which is not even a valid product of a column by a matrix. Option 3 does not remove $K^{-1}$. Option 4 reverses the order of $K$ and $L$. Option 5 inverts the wrong matrices.

---

:: role=check kp=solve-matrix-equations id=solve-matrix-equations-check-3b
? Let $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$ and $B = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}$. Find the matrix $X$ with $XA = B$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 \\ -2 & 4 \end{pmatrix}

**Solution:**
**Step:** $A$ stands on the **right** of $X$, so we multiply both sides on the right by $A^{-1}$: $X = BA^{-1}$. The inverse of the $2\times 2$ matrix $A$ is $\dfrac{1}{2\cdot 1 - 1\cdot 1}\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix}$.
**Step:** Multiply, with $B$ first: $X = \begin{bmatrix} 3 & 1 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} 3 - 1 & -3 + 2 \\ -2 & 4 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ -2 & 4 \end{bmatrix}$. Check: the first row of $XA$ is $(2\cdot 2 - 1,\ 2 - 1) = (3, 1)$, the first row of $B$ ✓.

---

# Lesson: recap
:: id=solving-with-inverses-recap minutes=5

## Given the inverse
:: role=tutorial kp=solve-given-inverse

If $A$ is invertible, $A\mathbf{x} = \mathbf{b}$ has exactly one solution, $\mathbf{x} = A^{-1}\mathbf{b}$. With $A^{-1}$ in hand, each unknown is a row of $A^{-1}$ dotted with $\mathbf{b}$.

Example: $A^{-1} = \begin{bmatrix} 1 & 1 \\ 0 & 2 \end{bmatrix}$ and $\mathbf{b} = (3, 1)^T$ give $\mathbf{x} = (4, 2)^T$.

---

## Finding the inverse first
:: role=tutorial kp=solve-by-finding-inverse

Tidy each equation (unknowns in order, constants on the right, $0$ for a missing unknown), keep the equations in the given order, find $A^{-1}$ by row operations or cofactors (check $\det(A) \ne 0$), then compute $A^{-1}\mathbf{b}$.

Example: $x + y = 3$ and $y - 1 = 2x$ become $x + y = 3$ and $-2x + y = 1$, so $A = \begin{bmatrix} 1 & 1 \\ -2 & 1 \end{bmatrix}$ and $\mathbf{b} = (3, 1)^T$.

---

## Matrix equations
:: role=tutorial kp=solve-matrix-equations

Multiply by the inverse on the same side as the matrix you want to remove, on both sides of the equation: $M\mathbf{x} = \mathbf{c}$ gives $\mathbf{x} = M^{-1}\mathbf{c}$, and $XM = B$ gives $X = BM^{-1}$.

Example: from $P\,\mathbf{x} = Q\,\mathbf{y}$ with $P$ invertible we get $\mathbf{x} = P^{-1}Q\,\mathbf{y}$, with $P^{-1}$ on the left.
