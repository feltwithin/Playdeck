---
topic: inverse-2x2
title: Inverses of 2×2 matrices
order: 440
kps:
  - key: inverse-2x2
    title: "The 2×2 inverse formula, invertible versus singular matrices, finding a parameter that makes a matrix singular, and using a known inverse"
    prerequisites: [inverse-intro/inverse-by-verification, determinant-2x2/determinant-2x2, matrix-times-vector/matrix-times-vector]
---

# Lesson: full
:: id=inverse-2x2-lesson minutes=20 title="Inverses of 2×2 matrices"

## The formula
:: role=tutorial kp=inverse-2x2

For a $2\times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the inverse can be written down directly:
$$A^{-1} = \frac{1}{\det(A)}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}, \qquad \det(A) = ad - bc.$$
In words: **swap the two diagonal entries, change the sign of the two off-diagonal entries, then divide everything by the determinant.**

Why it works: multiply $A$ by the swapped matrix,
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = \begin{bmatrix} ad - bc & -ab + ab \\ cd - cd & -bc + ad \end{bmatrix} = (ad - bc)\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
The result is $\det(A)$ times the identity, so dividing the swapped matrix by $\det(A)$ gives exactly $I$. The same happens in the other order. The division only works when $\det(A) \ne 0$.

---

## Example: calculating an inverse
:: role=example kp=inverse-2x2 id=inverse-2x2-sec1

Find $A^{-1}$ for $A = \begin{bmatrix} 4 & 1 \\ 6 & 2 \end{bmatrix}$.

**Step 1: the determinant.** Here $a = 4$, $b = 1$, $c = 6$, $d = 2$, so $\det(A) = 4\cdot 2 - 1\cdot 6 = 2$. It is not $0$, so the inverse exists.

**Step 2: swap and change signs.** Swap $a$ and $d$ to get $2$ and $4$ on the diagonal. Change the signs of $b$ and $c$ to get $-1$ and $-6$:
$$\begin{bmatrix} 2 & -1 \\ -6 & 4 \end{bmatrix}.$$

**Step 3: divide by the determinant.**
$$A^{-1} = \frac12\begin{bmatrix} 2 & -1 \\ -6 & 4 \end{bmatrix} = \begin{bmatrix} 1 & -\tfrac12 \\ -3 & 2 \end{bmatrix}.$$

**Step 4: check.** The first row of $A$ times the first column of $A^{-1}$ is $4\cdot 1 + 1\cdot(-3) = 1$, and times the second column is $4\left(-\tfrac12\right) + 1\cdot 2 = 0$. The first row of $AA^{-1}$ is $(1,\ 0)$, as it should be.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-1a
? Find $A^{-1}$ for $A = \begin{bmatrix} 5 & 2 \\ 3 & 1 \end{bmatrix}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & 2 \\ 3 & -5 \end{pmatrix}

**Solution:**
**Step:** For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ the inverse is $\dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. Here $\det(A) = 5\cdot 1 - 2\cdot 3 = -1$, which is not $0$.
**Step:** Swap the diagonal entries and change the signs of the others to get $\begin{bmatrix} 1 & -2 \\ -3 & 5 \end{bmatrix}$. Dividing by $-1$ changes every sign, so $A^{-1} = \begin{bmatrix} -1 & 2 \\ 3 & -5 \end{bmatrix}$.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-1b
? Find $A^{-1}$ for $A = \begin{bmatrix} 3 & -2 \\ 4 & -1 \end{bmatrix}$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -\frac{1}{5} & \frac{2}{5} \\ -\frac{4}{5} & \frac{3}{5} \end{pmatrix}

**Solution:**
**Step:** The determinant is $\det(A) = 3(-1) - (-2)(4) = -3 + 8 = 5$, which is not $0$, so $A$ has an inverse.
**Step:** Swap $3$ and $-1$ on the diagonal, and change the signs of $-2$ and $4$: the swapped matrix is $\begin{bmatrix} -1 & 2 \\ -4 & 3 \end{bmatrix}$.
**Step:** Divide by $5$: $A^{-1} = \dfrac15\begin{bmatrix} -1 & 2 \\ -4 & 3 \end{bmatrix} = \begin{bmatrix} -\tfrac15 & \tfrac25 \\ -\tfrac45 & \tfrac35 \end{bmatrix}$.

---

## Invertible and singular matrices
:: role=tutorial kp=inverse-2x2

The formula divides by $\det(A)$, so it breaks down when $\det(A) = 0$. In fact:

> A $2\times 2$ matrix $A$ has an inverse **if and only if** $\det(A) \ne 0$.

A matrix with an inverse is **invertible**. A square matrix with no inverse is **singular**, so for a square matrix, *singular* means $\det(A) = 0$. A matrix that is not square, for example $2\times 3$, is not invertible either, but it is not called singular, because singular is a word for square matrices.

---

## Example: singular or not?
:: role=example kp=inverse-2x2 id=inverse-2x2-sec2

Which of the matrices below are singular?
$$P = \begin{bmatrix} 2 & 4 \\ 1 & 2 \end{bmatrix}, \quad Q = \begin{bmatrix} 1 & 0 & 2 \\ 3 & 1 & 1 \end{bmatrix}, \quad R = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}.$$

**Step 1: $P$.** It is square, so we test the determinant: $\det(P) = 2\cdot 2 - 4\cdot 1 = 0$. So $P$ has no inverse, and being square, it is singular.

**Step 2: $Q$.** It is $2\times 3$, not square. It has no inverse, but we do not call it singular.

**Step 3: $R$.** $\det(R) = 1\cdot 4 - 2\cdot 3 = -2 \ne 0$, so $R$ is invertible.

**Step 4: answer.** Only $P$ is singular.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-2a
? Which of the matrices below are singular?

$$A = \begin{bmatrix} 3 & 6 \\ 1 & 2 \end{bmatrix}, \quad B = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}, \quad C = \begin{bmatrix} 1 \\ 2 \\ 3 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $C$ only
4. $A$ and $C$ only
5. $B$ and $C$ only

**Correct:** 1

**Solution:**
**Step:** A square matrix is singular exactly when its determinant is $0$. A matrix that is not square has no inverse but is not called singular.
**Step:** $A$ is square with $\det(A) = 3\cdot 2 - 6\cdot 1 = 0$, so $A$ is singular. $B$ is square with $\det(B) = 0\cdot 0 - 1\cdot 1 = -1 \ne 0$, so $B$ is invertible.
**Step:** $C$ is $3\times 1$, so it is not square. It is not invertible, but it is not singular either. Only $A$ is singular, option 1.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-2b
? Which of the matrices below do not have an inverse?

$$A = \begin{bmatrix} 1 & 3 & 0 \\ -2 & 1 & 5 \end{bmatrix}, \quad B = \begin{bmatrix} 4 & 6 \\ 2 & 3 \end{bmatrix}, \quad C = \begin{bmatrix} 2 & -1 \\ 3 & 5 \end{bmatrix}.$$

1. $A$ only
2. $B$ only
3. $C$ only
4. $A$ and $B$ only
5. $A$, $B$ and $C$

**Correct:** 4

**Solution:**
**Step:** A matrix has an inverse only if it is square and its determinant is not $0$. $A$ is $2\times 3$, so it is not square and has no inverse.
**Step:** $B$ is square with $\det(B) = 4\cdot 3 - 6\cdot 2 = 0$, so $B$ has no inverse. $C$ is square with $\det(C) = 2\cdot 5 - (-1)\cdot 3 = 13 \ne 0$, so $C$ has an inverse.
**Step:** The matrices with no inverse are $A$ and $B$, option 4. Notice that the question asks about having no inverse, which includes the non-square matrix $A$, unlike the question about singular matrices.

---

## A parameter that makes a matrix singular
:: role=tutorial kp=inverse-2x2

If a matrix contains an unknown $k$, we can ask for which $k$ it is singular. Since singular means $\det = 0$, the recipe is: compute the determinant, which is an expression in $k$, set it equal to $0$, and solve. A quadratic expression can give two values of $k$ and a linear one gives a single value.

---

## Example: finding $k$
:: role=example kp=inverse-2x2 id=inverse-2x2-sec3

For which values of $k$ is $A = \begin{bmatrix} k-1 & 4 \\ 4 & k-1 \end{bmatrix}$ singular?

**Step 1: set up.** $A$ is singular exactly when $\det(A) = 0$.

**Step 2: the determinant.** $\det(A) = (k-1)(k-1) - 4\cdot 4 = (k-1)^2 - 16$.

**Step 3: solve.** $(k-1)^2 = 16$, so $k - 1 = 4$ or $k - 1 = -4$. That gives $k = 5$ or $k = -3$.

**Step 4: check one value.** For $k = 5$, $A = \begin{bmatrix} 4 & 4 \\ 4 & 4 \end{bmatrix}$ and $\det(A) = 16 - 16 = 0$.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-3a
? The matrix $A = \begin{bmatrix} k & 9 \\ 1 & k \end{bmatrix}$ is singular for exactly two values of $k$. Enter them, one per box.

**Input:** $k =$
**Answer:** 3
**Input:** $k =$
**Answer:** -3
**Order:** any

**Solution:**
**Step:** $A$ is singular exactly when $\det(A) = 0$, so we compute the determinant: $\det(A) = k\cdot k - 9\cdot 1 = k^2 - 9$.
**Step:** Setting $k^2 - 9 = 0$ gives $k^2 = 9$, so $k = 3$ or $k = -3$. Check $k = 3$: $A = \begin{bmatrix} 3 & 9 \\ 1 & 3 \end{bmatrix}$, and $\det(A) = 9 - 9 = 0$.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-3b
? The matrix $A = \begin{bmatrix} k & 4 \\ 3 & k+1 \end{bmatrix}$ is singular for exactly two values of $k$. Enter them, one per box.

**Input:** $k =$
**Answer:** 3
**Input:** $k =$
**Answer:** -4
**Order:** any

**Solution:**
**Step:** $A$ is singular exactly when $\det(A) = 0$. The determinant is $\det(A) = k(k+1) - 4\cdot 3 = k^2 + k - 12$.
**Step:** Factor the quadratic: $k^2 + k - 12 = (k+4)(k-3)$. It equals $0$ when $k = -4$ or $k = 3$.
**Step:** Check $k = 3$: $A = \begin{bmatrix} 3 & 4 \\ 3 & 4 \end{bmatrix}$ has two equal rows, so its determinant is $12 - 12 = 0$.

---

## Solving with a known inverse
:: role=tutorial kp=inverse-2x2

An inverse is useful. If $A^{-1}$ is known and $Ax = b$, multiply both sides on the **left** by $A^{-1}$:
$$A^{-1}(Ax) = A^{-1}b \quad\Longrightarrow\quad (A^{-1}A)x = A^{-1}b \quad\Longrightarrow\quad x = A^{-1}b.$$
So the solution is the matrix-times-vector product $A^{-1}b$. If the equation is not in the form $Ax = b$, first rearrange it so that $Ax$ is alone on one side.

---

## Example: solving $Ax = b$
:: role=example kp=inverse-2x2 id=inverse-2x2-sec4

The matrix $A$ has $A^{-1} = \begin{bmatrix} 2 & -1 \\ -3 & 2 \end{bmatrix}$. Solve $Ax = \begin{bmatrix} 4 \\ 1 \end{bmatrix}$.

**Step 1: the method.** Multiplying on the left by $A^{-1}$ gives $x = A^{-1}b$ with $b = (4,\ 1)$.

**Step 2: compute the product.** Row by row:
$$x = \begin{bmatrix} 2 & -1 \\ -3 & 2 \end{bmatrix}\begin{bmatrix} 4 \\ 1 \end{bmatrix} = \begin{bmatrix} 2\cdot 4 - 1\cdot 1 \\ -3\cdot 4 + 2\cdot 1 \end{bmatrix} = \begin{bmatrix} 7 \\ -10 \end{bmatrix}.$$

**Step 3: answer.** $x = (7,\ -10)$. We never needed $A$ itself.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-4a
? The matrix $A$ has $A^{-1} = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}$. Solve $Ax = \begin{bmatrix} -2 \\ 4 \end{bmatrix}$.

**Input:** $x_1 =$
**Answer:** 10
**Input:** $x_2 =$
**Answer:** 16

**Solution:**
**Step:** Multiply both sides of $Ax = b$ on the left by $A^{-1}$ to get $x = A^{-1}b$, here with $b = (-2,\ 4)$.
**Step:** $x = \begin{bmatrix} 1 & 3 \\ 2 & 5 \end{bmatrix}\begin{bmatrix} -2 \\ 4 \end{bmatrix} = \begin{bmatrix} -2 + 12 \\ -4 + 20 \end{bmatrix} = \begin{bmatrix} 10 \\ 16 \end{bmatrix}$.

---

:: role=check kp=inverse-2x2 id=inverse-2x2-check-4b
? The matrix $A$ has $A^{-1} = \begin{bmatrix} -2 & 1 \\ 5 & -3 \end{bmatrix}$. Solve $Ax + \begin{bmatrix} 1 \\ -2 \end{bmatrix} = \begin{bmatrix} 5 \\ 3 \end{bmatrix}$.

**Input:** $x_1 =$
**Answer:** -3
**Input:** $x_2 =$
**Answer:** 5

**Solution:**
**Step:** The equation is not yet of the form $Ax = b$. Subtract $(1,\ -2)$ from both sides: $Ax = (5-1,\ 3+2) = (4,\ 5)$.
**Step:** Now $x = A^{-1}b$ with $b = (4,\ 5)$: $x = \begin{bmatrix} -2 & 1 \\ 5 & -3 \end{bmatrix}\begin{bmatrix} 4 \\ 5 \end{bmatrix} = \begin{bmatrix} -8 + 5 \\ 20 - 15 \end{bmatrix} = \begin{bmatrix} -3 \\ 5 \end{bmatrix}$.

---

# Lesson: recap
:: id=inverse-2x2-recap minutes=4

## Method
:: role=tutorial kp=inverse-2x2

For $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$ with $\det(A) = ad - bc \ne 0$, the inverse is $A^{-1} = \dfrac{1}{\det(A)}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$. A square matrix is singular, with no inverse, exactly when $\det(A) = 0$. To find the $k$ that makes a matrix singular, set its determinant equal to $0$ and solve. If $A^{-1}$ is known, then $Ax = b$ gives $x = A^{-1}b$.

Example: $A = \begin{bmatrix} 3 & 5 \\ 1 & 2 \end{bmatrix}$ has $\det(A) = 1$, so $A^{-1} = \begin{bmatrix} 2 & -5 \\ -1 & 3 \end{bmatrix}$.
